"use client";

import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import type { Subtask, Task } from "@generatedTypes";
import { useCreateValidationRequest } from "@consultant/operations/validation-request/useCreateValidationRequest";
import { useUpdateValidationRequest } from "@consultant/operations/validation-request/useUpdateValidationRequest";
import { useState } from "react";
import { TaskDetails } from "./TaskDetails";
import { SubtaskList } from "./SubtaskList";
import { TaskAttachments } from "./TaskAttachments";
import { CheckCircle2 } from "lucide-react";

interface TaskViewModeProps {
  task: Task;
  toggleSubtask: (index: number, notValid?: boolean) => void;
  currentUserId?: string | null;
  isDisabled?: boolean;
}

export function TaskViewMode({
  task,
  toggleSubtask,
  currentUserId,
  isDisabled = false,
}: TaskViewModeProps) {
  const { createValidationRequest } = useCreateValidationRequest();
  const { updateValidationRequest } = useUpdateValidationRequest();
  const [finalValidationRequested, setFinalValidationRequested] =
    useState(false);

  const canToggleSubtask = (subtask: Subtask) => {
    if (!currentUserId) return false;

    if (task.creator?.id === currentUserId) return true;

    if (subtask.isValidated) return false;

    if (subtask.validationRequest?.status === "pending") return false;

    const isAssignedUser =
      subtask.assignedUser?.id === currentUserId ||
      (!subtask.assignedUser &&
        (task.assignedUsers?.some((u) => u.id === currentUserId) ||
          task.validator?.id === currentUserId ||
          task.creator?.id === currentUserId));

    if (!isAssignedUser) return false;

    if (task.validationType === "none" || task.validationType === "on_demand")
      return true;

    if (task.validationType === "each_step" && subtask.order > 0) {
      const previousSubtask = task.subtasks.find(
        (st) => st.order === subtask.order - 1
      );
      if (
        !previousSubtask ||
        !previousSubtask.isValidated ||
        !previousSubtask.completed
      ) {
        return false;
      }
    }

    return true;
  };

  const handleValidationRequest = async (subtask: Subtask) => {
    try {
      const existingRequest = subtask.validationRequest;

      if (existingRequest) {
        await updateValidationRequest({
          variables: {
            id: existingRequest.id,
            input: {
              status: "pending",
            },
          },
        });
      } else {
        await createValidationRequest({
          variables: {
            input: {
              subTaskId: subtask.id,
              supervisorId: task.validator?.id ?? undefined,
            },
          },
        });
      }
    } catch (error) {
      console.error("Failed to handle validation request:", error);
    }
  };

  const handleSubtaskToggle = async (subtask: Subtask, index: number) => {
    if (!canToggleSubtask(subtask)) return;

    if (
      task.validationType === "none" ||
      task.validationType === "on_demand" ||
      currentUserId === task.creator?.id
    ) {
      toggleSubtask(index, task.validationType === "on_demand");
    } else {
      await handleValidationRequest(subtask);
    }
  };

  const handleManualValidationRequest = async (subtask: Subtask) => {
    try {
      const existingRequest = subtask.validationRequest;

      if (existingRequest) {
        await updateValidationRequest({
          variables: {
            id: existingRequest.id,
            input: {
              status: "pending",
            },
          },
        });
      } else {
        await createValidationRequest({
          variables: {
            input: {
              subTaskId: subtask.id,
              supervisorId: task.validator?.id ?? undefined,
            },
          },
        });
      }
    } catch (error) {
      console.error("Failed to handle validation request:", error);
    }
  };

  // --- Handle final validation request ---
  const handleFinalTaskValidation = async () => {
    try {
      const existingRequest = task.validationRequest;

      if (existingRequest) {
        await updateValidationRequest({
          variables: {
            id: existingRequest.id,
            input: {
              status: "pending",
            },
          },
        });
      } else {
        await createValidationRequest({
          variables: {
            input: {
              taskId: task.id,
              supervisorId: task.validator?.id ?? undefined,
            },
          },
        });
      }
      setFinalValidationRequested(true);
    } catch (error) {
      console.error("Failed to handle final validation request:", error);
    }
  };

  const doesTaskHaveValidation =
    !!!task.validationRequest || task.validationRequest.status === "rejected";

  const shouldShowFinalValidationButton =
    task.validationType === "final" &&
    task.subtasks.every((st) => st.completed) &&
    doesTaskHaveValidation &&
    !finalValidationRequested;

  console.log(
    task?.title,
    `${task?.validationRequest?.supervisor?.firstname}{" "}
                ${task?.validationRequest?.supervisor?.lastname}{" "}`
  );
  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <TaskDetails task={task} />

      <div className="flex-1 space-y-8">
        <SubtaskList
          task={task}
          subtasks={task.subtasks}
          onToggle={handleSubtaskToggle}
          onValidationRequest={handleManualValidationRequest}
          canToggleSubtask={canToggleSubtask}
          isDisabled={isDisabled}
          currentUserId={currentUserId}
        />

        {shouldShowFinalValidationButton && (
          <Button
            variant="default"
            className="w-full"
            onClick={handleFinalTaskValidation}
          >
            Valider la tâche
          </Button>
        )}

        {task?.validationRequest?.status === "pending" && (
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-amber-500" />
            <p className="text-sm text-muted-foreground text-amber-500">
              Une demande de validation est en cours pour cette tâche.
            </p>
          </div>
        )}

        {task?.validationRequest?.status === "rejected" && (
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-red-500" />
              <p className="text-sm text-muted-foreground text-red-500">
                La demande de validation a été refusée.
              </p>
            </div>
            <p className="text-sm text-muted-foreground text-red-500">
              Reason: {task?.validationRequest?.reason}
            </p>
          </div>
        )}

        {task?.validationRequest?.status === "approved" && (
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            <p className="text-sm text-muted-foreground text-green-500">
              La demande de validation a été acceptée par{" "}
              <strong>
                {task?.validationRequest?.supervisor?.firstname}{" "}
                {task?.validationRequest?.supervisor?.lastname}{" "}
              </strong>
              le{" "}
              {new Date(task?.validationRequest?.updatedAt).toLocaleDateString(
                "fr-FR"
              )}
              .
            </p>
          </div>
        )}

        <Separator />

        <TaskAttachments task={task} />
      </div>
    </div>
  );
}
