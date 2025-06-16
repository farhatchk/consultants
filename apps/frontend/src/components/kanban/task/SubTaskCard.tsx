"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn, extractFileName, getFiles } from "@/lib/utils";
import { User, CheckCircle2, Check, AlertCircle, X } from "lucide-react";
import dayjs from "dayjs";
import type { CreateEventInput, Subtask } from "@generatedTypes";
import TimesheetPopup from "./ValidateTimesheet";
import { useState } from "react";
import { TimeEntry } from "types";
import { format } from "date-fns";
import { useCreateEvent } from "@consultant/operations/event/useCreateEvent";
import { FileUploadModal } from "@/components/ui/fileUploadModal";
import { useUploadFiles } from "@consultant/operations/subtask/useUploadFiles";
import { useRemoveFile } from "@consultant/operations/subtask/useRemoveFile";
import { DeleteModal } from "@/components/ui/deleteModal";

export default function SubtaskItem({
  subtask,
  index,
  onToggle,
  onValidationRequest,
  canToggle,
  isDisabled,
  showValidationButton = false,
  isCreator = false,
  currentUserId,
}: {
  subtask: Subtask;
  index: number;
  onToggle: (s: Subtask, index: number) => void;
  onValidationRequest: (s: Subtask) => void;
  canToggle: boolean;
  isDisabled: boolean;
  showValidationButton?: boolean;
  isCreator?: boolean;
  currentUserId?: string | null | undefined;
}) {
  const [open, setOpen] = useState(false);
  const [openUpload, setOpenUpload] = useState(false);
  const [task, setTask] = useState<Subtask | null>();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { createEvent } = useCreateEvent();
  const { uploadFiles, loading } = useUploadFiles();
  const { removeFile } = useRemoveFile();

  const showUploadButton =
    isCreator ||
    !subtask.assignedUser ||
    subtask.assignedUser?.id === currentUserId;
  const getValidationStatusColor = (subtask: Subtask) => {
    if (!subtask.validationRequest) return "border-gray-200";

    switch (subtask.validationRequest.status) {
      case "pending":
        return "border-yellow-400";
      case "approved":
        return "border-green-500";
      case "rejected":
        return "border-red-500";
      default:
        return "border-gray-200";
    }
  };

  const validationColor = getValidationStatusColor(subtask);

  const handleCheck = (subtask: Subtask, order: number) => {
    setTask(subtask);
    if (isCreator) {
      return onToggle(subtask, order);
    }
    return setOpen(true);
  };

  const handleClick = (timeEntries?: TimeEntry[]) => {
    if (task) onToggle(task, task.order);
    if (timeEntries) handleSubmit(timeEntries);
  };

  const handleSubmit = async (timeEntries: TimeEntry[]) => {
    const valid = timeEntries.every(
      (entry) => entry.date && entry.from && entry.to
    );
    if (!valid) {
      console.warn("Please fill out all date and time fields.");
      return;
    }

    try {
      for (const entry of timeEntries) {
        const date = entry.date!;
        const [fromHour, fromMinute] = entry.from.split(":").map(Number);
        const [toHour, toMinute] = entry.to.split(":").map(Number);

        const start = new Date(date);
        start.setHours(fromHour, fromMinute);

        const end = new Date(date);
        end.setHours(toHour, toMinute);

        const eventInput: CreateEventInput = {
          title: `${task?.title}`,
          description: "",
          start,
          end,
          type: "timesheet",
          status: "YES",
        };

        await createEvent({
          variables: { data: eventInput },
        });
      }
      setOpen(false);
    } catch (error) {
      console.error("Error submitting time entries:", error);
    }
  };

  const handleOpenUpload = async (subtask: Subtask) => {
    setTask(subtask);
    setOpenUpload(true);
  };

  const handleSubmitUpload = async (files: File[]) => {
    if (!files || files.length === 0) {
      return;
    }
    console.log("Files to upload:", files);
    const filesToUpload = await getFiles(files);
    try {
      uploadFiles({
        variables: {
          subtaskId: task?.id ?? "",
          files: filesToUpload,
        },
      });
    } catch (error) {
      console.error("Error uploading files:", error);
    }
  };

  const removeFileFromSubtask = async (file: string, subtaskId: string) => {
    try {
      await removeFile({
        variables: {
          subtaskId: subtaskId,
          fileUrl: file,
        },
      });
    } catch (error) {
      console.error("Error removing file:", error);
    }
  };

  return (
    <div
      key={subtask.id}
      className={cn(
        "flex items-start gap-3 p-3 border rounded-md",
        validationColor
      )}
    >
      <Checkbox
        id={`view-subtask-${index}`}
        checked={subtask.completed}
        onCheckedChange={() => handleCheck(subtask, subtask.order)}
        className="mt-1"
        disabled={isDisabled || !canToggle}
      />
      <div className="flex-1">
        <p
          className={cn(
            "font-medium",
            subtask.completed ? "line-through text-muted-foreground" : ""
          )}
        >
          {subtask.title}
        </p>
        {subtask.description && (
          <p className="text-sm text-muted-foreground">{subtask.description}</p>
        )}

        {subtask.files && subtask.files.length > 0 && (
          <div className="flex-col items-center gap-1 mt-2">
            <span className="text-sm text-muted-foreground">Fichiers:</span>
            <div className="flex-col gap-2">
              {subtask.files.map((file, index) => (
                <li className="flex items-center gap-2" key={index}>
                  <span
                    key={index}
                    className="text-sm text-muted-foreground cursor-pointer"
                    onClick={() => window.open(file)}
                  >
                    {extractFileName(file)}
                  </span>
                  <X
                    color="red"
                    onClick={() => setDeleteOpen(true)}
                    cursor="pointer"
                  />
                  <DeleteModal
                    isOpen={deleteOpen}
                    onClose={() => setDeleteOpen(false)}
                    onConfirm={() => removeFileFromSubtask(file, subtask.id)}
                  />
                </li>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-2 text-xs">
          {subtask.assignedUser && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <User className="h-3 w-3" />
              {subtask.assignedUser.firstname} {subtask.assignedUser.lastname}
            </div>
          )}
          {subtask.validationDate && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <CheckCircle2 className="h-3 w-3" />
              {dayjs(subtask.validationDate).format("DD/MM/YYYY")}
            </div>
          )}

          {subtask.isValidated && (
            <div className="flex items-center gap-1 text-green-500">
              <Check className="h-3 w-3" />
              Validé
            </div>
          )}
          {subtask.validationRequest?.status === "rejected" && (
            <div className="flex items-center gap-1 text-red-500">
              <AlertCircle className="h-3 w-3" />
              Rejeté
            </div>
          )}
          {subtask.validationRequest?.status === "pending" && (
            <div className="flex items-center gap-1 text-yellow-500">
              <AlertCircle className="h-3 w-3" />
              En attente
            </div>
          )}
        </div>
        {subtask.validationRequest?.status === "rejected" && (
          <div className="flex text-sm mt-1 items-center gap-1 text-red-500">
            Raison: {subtask.validationRequest?.reason}
          </div>
        )}
        <div className="flex justify-between ">
          {showUploadButton && (
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => handleOpenUpload(subtask)}
              className="bg-transparent border border-black text-black hover:bg-gray-100 h-7 text-xs mt-2"
            >
              Ajouter des fichiers
            </Button>
          )}
          {showValidationButton &&
            !subtask.isValidated &&
            subtask.validationRequest?.status != "pending" && (
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={() => onValidationRequest(subtask)}
                className="h-7 text-xs mt-2"
              >
                Demander validation
              </Button>
            )}
        </div>
      </div>
      <TimesheetPopup open={open} setOpen={setOpen} onClick={handleClick} />
      <FileUploadModal
        open={openUpload}
        setOpen={setOpenUpload}
        onSubmit={handleSubmitUpload}
        loading={loading}
      />
    </div>
  );
}
