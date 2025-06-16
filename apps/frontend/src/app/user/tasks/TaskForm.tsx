"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import { useFormContext } from "react-hook-form";
import { InputBlock } from "@/components/ui/inputBlock";
import { useEffect, useState } from "react";
import { FileUpload } from "@/components/ui/fileUploader";
import PrioBadge from "@/components/prioBadge";
import type { UserType, Subtask } from "@generatedTypes";
import { useGetMyStaff } from "@consultant/operations/staff/useGetMyStaff";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";
import { useAuth } from "@/contexts/AuthContext";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2 } from "lucide-react";
import { useClientContext } from "@/contexts/ClientContext";

const TaskForm = () => {
  const { control, register, watch, setValue, getValues } = useFormContext();
  const { staff } = useGetMyStaff();
  const { clients } = useGetMyClient();
  const { user } = useAuth();
  const isStaff = user?.role === "staff";

  const { setIsModalOpen, setIsEditMode } = useClientContext();

  const addClient = async () => {
    setIsModalOpen(true);
    setIsEditMode(false);
  };

  const subtasks = watch("subtasks") || [""];
  const links = watch("links") || [""];
  const requiresValidation = watch("requiresValidation") || false;

  const addLink = () => {
    const newLinks = [...links, ""];
    setValue("links", newLinks);
  };

  const addSubtask = () => {
    const newSubtasks = [
      ...subtasks,
      { title: "", description: "", progress: 0, completed: false },
    ];
    setValue("subtasks", newSubtasks);
  };

  const updateLink = (index: number, value: string) => {
    const updatedLinks = [...links];
    updatedLinks[index] = value;
    setValue("links", updatedLinks);
  };

  const removeLink = (index: number) => {
    if (links.length === 1) {
      return;
    }
    const updatedLinks = links.filter((_: unknown, i: number) => i !== index);
    setValue("links", updatedLinks);
  };

  const removeSubtask = (index: number) => {
    if (subtasks.length === 1) {
      return;
    }
    const updatedSubtasks = subtasks.filter(
      (_: unknown, i: number) => i !== index
    );
    setValue("subtasks", updatedSubtasks);
  };

  const updateSubtask = (
    index: number,
    field: keyof Subtask,
    value: string | number | boolean
  ) => {
    const updatedSubtasks = [...subtasks];
    updatedSubtasks[index] = {
      ...updatedSubtasks[index],
      [field]: value,
    };
    setValue("subtasks", updatedSubtasks);
  };

  const [files, setFiles] = useState<File[]>([]);

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
    setValue("files", newFiles);
  };

  const startDate = watch("startdate");

  // Set default start date to today's date and current hour if no value is provided
  useEffect(() => {
    if (!startDate) {
      const now = new Date();
      const defaultStartDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        now.getHours(),
        0,
        0,
        0
      );
      setValue("startdate", defaultStartDate);
    }
  }, [startDate, setValue]);

  // Function to ensure end date is at least 1 hour after start date
  const updateEndDate = (start: Date) => {
    const minEndTime = new Date(start.getTime() + 60 * 60 * 1000);
    const currentEnd = getValues("duedate");

    // If end date exists and is less than minimum end time, update it
    if (!currentEnd || new Date(currentEnd) < minEndTime) {
      setValue("duedate", minEndTime);
    }
  };

  // Watch for changes in start date
  useEffect(() => {
    if (startDate) {
      updateEndDate(new Date(startDate));
    }
  }, [startDate, updateEndDate]);

  // Calculate minEndDate as startDate + 1 hour
  const minEndDate = startDate ? new Date(startDate) : undefined;

  return (
    <div className="space-y-4 px-1 ">
      {/* Basic Task Information */}
      <div className="space-y-3">
        <InputBlock
          control={control}
          type="text"
          label="Titre de la tâche"
          {...register("title", { required: true })}
        />
        <InputBlock
          control={control}
          label="Description de la tâche"
          type="textarea"
          {...register("description")}
        />
      </div>

      {/* Dates and Priority */}
      <div className="grid grid-cols-2 gap-2">
        <InputBlock
          control={control}
          label="Date de début"
          type="datePicker"
          minDate={new Date(new Date().setHours(0, 0, 0, 0))}
          {...register("startdate")}
        />
        <InputBlock
          control={control}
          label="Date d'échéance"
          type="datePicker"
          minDate={
            startDate
              ? new Date(
                  new Date(startDate).getFullYear(),
                  new Date(startDate).getMonth(),
                  new Date(startDate).getDate()
                )
              : undefined
          }
          {...register("duedate")}
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <InputBlock
          type="workTime"
          control={control}
          name="estimatedTime"
          label="Charge de travail prévue"
        />
        <InputBlock
          name="priority"
          control={control}
          label="Priorité"
          type="customSelect"
          options={[
            { label: "Haute", value: "high", custom: PrioBadge },
            { label: "Moyenne", value: "medium", custom: PrioBadge },
            { label: "Basse", value: "low", custom: PrioBadge },
          ]}
        />
      </div>

      {/* Fee estimates and billing section */}
      <Separator className="my-3" />
      <h3 className="text-sm font-medium mb-2">Informations financières</h3>
      <div className="grid grid-cols-3 gap-2">
        <InputBlock
          control={control}
          type="number"
          label="Devis"
          {...register("feeEstimate", {
            setValueAs: (value) => (value === "" ? undefined : Number(value)),
          })}
        />
        <InputBlock
          control={control}
          type="number"
          label="À facturer"
          {...register("billableFee", {
            setValueAs: (value) => (value === "" ? undefined : Number(value)),
          })}
        />
        <InputBlock
          control={control}
          type="number"
          label="Coût de revient"
          {...register("costEstimate", {
            setValueAs: (value) => (value === "" ? undefined : Number(value)),
          })}
        />
      </div>

      <Separator className="my-3" />
      <h3 className="text-sm font-medium mb-2">Paramètres de validation</h3>
      <InputBlock
        name="requiresValidation"
        control={control}
        label="Nécessite une validation"
        type="customSelect"
        options={[
          { label: "Oui", value: "true" },
          { label: "Non", value: "false" },
        ]}
      />
      {requiresValidation !== "false" && (
        <InputBlock
          name="validationType"
          control={control}
          label="Type de validation"
          type="customSelect"
          options={[
            { label: "Validation à chaque étape", value: "each_step" },
            { label: "Validation à la fin", value: "final" },
            { label: "Validation à la demande", value: "on_demand" },
          ]}
        />
      )}

      {/* Calendar integration */}
      <InputBlock
        name="isCalendarEvent"
        control={control}
        label="Ajouter au calendrier"
        type="customSelect"
        options={[
          { label: "Oui", value: "true" },
          { label: "Non", value: "false" },
        ]}
      />

      {/* Assignment */}
      <Separator className="my-3" />
      <h3 className="text-sm font-medium mb-2">Assignation</h3>
      {!isStaff && (
        <InputBlock
          type="autoCompleteUsers"
          control={control}
          name="validator"
          label="Validateur"
          users={staff?.map((staff) => staff.user as UserType) || []}
          multiSelect={false}
        />
      )}
      <div className="flex flex-1 items-end w-full gap-2">
        <InputBlock
          type="autoCompleteUsers"
          control={control}
          name="client"
          label="Client"
          multiSelect={false}
          users={clients?.map((client) => client.user as UserType) || []}
          addButton={!isStaff}
          onAddButtonClick={addClient}
        />
      </div>

      {/* Links */}
      <Separator className="my-3" />
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium">Liens</h3>
      </div>
      <div className="space-y-2">
        {links.map((link: string, index: number) => (
          <div
            key={index}
            className="flex items-center gap-2 border rounded-md p-2"
          >
            <div className="flex-1">
              <InputBlock
                name={`links[${index}]`}
                control={control}
                type="text"
                placeholder="https://example.com"
                value={link}
                onChange={(e) => updateLink(index, e.target.value)}
                className="m-0"
              />
            </div>
            <Button
              type="button"
              onClick={() => removeLink(index)}
              variant="ghost"
              size="icon"
              className="h-8 w-8 flex-shrink-0"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          onClick={addLink}
          variant="outline"
          size="sm"
          className="h-7 px-2"
        >
          <Plus className="h-3.5 w-3.5 mr-1" />
          Ajouter
        </Button>
      </div>

      {/* Subtasks */}
      <Separator className="my-3" />
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium">Sous-tâches</h3>
      </div>
      <div className="space-y-3">
        {subtasks.map((subtask: Subtask, index: number) => (
          <div key={index} className="border rounded-md p-3 space-y-2">
            <div className="flex justify-between items-start">
              <h4 className="text-xs font-medium text-muted-foreground">
                Sous-tâche {index + 1}
              </h4>
              <Button
                type="button"
                onClick={() => removeSubtask(index)}
                variant="ghost"
                size="icon"
                className="h-6 w-6 -mt-1 -mr-1"
              >
                <Trash2 className="h-3.5 w-3.5 text-destructive" />
              </Button>
            </div>
            <InputBlock
              name={`subtasks[${index}].title`}
              control={control}
              label="Titre"
              type="text"
              value={subtask.title}
              onChange={(e) => updateSubtask(index, "title", e.target.value)}
            />
            <InputBlock
              name={`subtasks[${index}].description`}
              control={control}
              label="Description"
              type="textarea"
              value={subtask.description || ""}
              onChange={(e) =>
                updateSubtask(index, "description", e.target.value)
              }
            />

            {/* Subtask assignment */}
            {!isStaff && (
              <InputBlock
                type="autoCompleteUsers"
                control={control}
                name={`subtasks[${index}].assignedUser`}
                label="Assigner à"
                users={staff?.map((staff) => staff.user as UserType) || []}
                multiSelect={false}
                value={subtask.assignedUser?.id || ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const userId = e.target.value;
                  // Find the user object
                  const selectedUser = staff?.find(
                    (s) => s.user && s.user.id === userId
                  )?.user;
                  if (selectedUser) {
                    // We need to cast the type since updateSubtask expects string | number | boolean
                    // but we're passing a UserType object
                    const subtaskCopy = { ...subtasks[index] };
                    subtaskCopy.assignedUser = selectedUser;
                    const updatedSubtasks = [...subtasks];
                    updatedSubtasks[index] = subtaskCopy;
                    setValue("subtasks", updatedSubtasks);
                  }
                }}
              />
            )}
          </div>
        ))}
        <Button
          type="button"
          onClick={addSubtask}
          variant="outline"
          size="sm"
          className="h-7 px-2"
        >
          <Plus className="h-3.5 w-3.5 mr-1" />
          Ajouter
        </Button>
      </div>

      {/* File Upload */}
      <Separator className="my-3" />
      <h3 className="text-sm font-medium mb-2">Pièces jointes</h3>
      <FileUpload
        maxFiles={5}
        maxFileSize={5000000}
        onFilesChange={handleFilesChange}
      />
    </div>
  );
};

export default TaskForm;
