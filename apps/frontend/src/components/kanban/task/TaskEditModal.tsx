"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useForm, FormProvider, Control } from "react-hook-form";
import { useUpdateTask } from "@consultant/operations/task/useUpdateTask";
import { useGetMyStaff } from "@consultant/operations/staff/useGetMyStaff";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";
import { useAuth } from "@/contexts/AuthContext";
import dayjs from "dayjs";
import PrioBadge from "../../prioBadge";
import type { UserType, Subtask, Task } from "@generatedTypes";

// Import the smaller components
import { BasicInfoSection } from "./BasicInfoSection";
import { DatesPrioritySection } from "./DatesPrioritySection";
import { AssignmentSection } from "./AssignmentSection";
import { SubtasksSection } from "./SubtasksSection";
import { LinksFilesSection } from "./LinksFilesSection";
import { TaskViewMode } from "./TaskViewMode";
import { FormActions } from "./FormActions";
import { TaskFormData, TaskModalProps } from "./types";
import { InputBlock } from "@/components/ui/inputBlock";

export function TaskModal({
  isOpen,
  onClose,
  task,
  isDisabled,
}: {
  isOpen: boolean;
  onClose: () => void;
  task: Task;
  isDisabled: boolean;
}) {
  const [mode, setMode] = useState<"view" | "edit">("view");
  const { updateTask: updateTaskMutation, loading } = useUpdateTask();
  const { staff } = useGetMyStaff();
  const { clients } = useGetMyClient();
  const { user } = useAuth();

  const methods = useForm<TaskFormData>({});

  const { control, watch, setValue, reset, handleSubmit, getValues, register } =
    methods;
  const startDate = watch("startDate");

  useEffect(() => {
    reset({
      title: task.title,
      description: task.description || "",
      startDate: task.startDate
        ? dayjs(task.startDate).format("YYYY-MM-DD")
        : undefined,
      dueDate: task.dueDate
        ? dayjs(task.dueDate).format("YYYY-MM-DD")
        : undefined,
      estimatedTime: task.estimatedTime ?? undefined,
      importance: (task.importance || "low") as "high" | "medium" | "low",
      assignedUsers:
        task.assignedUsers?.map((user: UserType) => ({
          id: user.id,
          firstname: user.firstname,
          lastname: user.lastname,
          email: user.email,
          role: user.role,
        })) || [],
      client: task.client
        ? {
            id: task.client.id,
            firstname: task.client.firstname,
            lastname: task.client.lastname,
            email: task.client.email,
            role: task.client.role,
          }
        : undefined,
      validator: task.validator
        ? {
            id: task.validator.id,
            firstname: task.validator.firstname,
            lastname: task.validator.lastname,
            email: task.validator.email,
            role: task.validator.role,
          }
        : undefined,
      validationType: (task.validationType || "none") as
        | "none"
        | "each_step"
        | "final"
        | "on_demand",
      requiresValidation: task.requiresValidation ? "true" : "false",
      isCalendarEvent: task.isCalendarEvent ? "true" : "false",
      feeEstimate: task.feeEstimate ?? undefined,
      billableFee: task.billableFee ?? undefined,
      costEstimate: task.costEstimate ?? undefined,
      files: task.files || [],
      links: task.links || [],
      subtasks: task.subtasks.map((subtask: Subtask, index) => ({
        title: subtask.title,
        order: subtask.order,
        description: subtask.description || "",
        completed: subtask.completed,
        assignedUser: subtask.assignedUser
          ? {
              id: subtask.assignedUser.id,
              firstname: subtask.assignedUser.firstname,
              lastname: subtask.assignedUser.lastname,
              email: subtask.assignedUser.email,
              role: subtask.assignedUser.role,
            }
          : undefined,
        isValidated: subtask.isValidated,
        validationDate: subtask.validationDate
          ? dayjs(subtask.validationDate).format("YYYY-MM-DD")
          : undefined,
      })),
    });
  }, [task, reset]);

  useEffect(() => {
    if (isOpen) {
      setMode("view");
    }
  }, [isOpen]);

  const onSubmit = async (data: TaskFormData) => {
    try {
      const result = await updateTaskMutation({
        variables: {
          id: task.id,
          data: {
            title: data.title,
            description: data.description,
            startDate: data.startDate,
            dueDate: data.dueDate,
            estimatedTime: data.estimatedTime,
            importance: data.importance,
            progress: task.progress,
            assignedUserIds: data.subtasks
              ? data.subtasks
                  .map((t) => t?.assignedUser?.id)
                  .filter((id): id is string => !!id)
              : undefined,
            clientId: data.client?.id,
            validatorId: data.validator?.id,
            validationType: data.validationType,
            requiresValidation: data.requiresValidation === "true",
            isCalendarEvent: data.isCalendarEvent === "true",
            feeEstimate: data.feeEstimate,
            billableFee: data.billableFee,
            costEstimate: data.costEstimate,
            files: data.files,
            links: data.links,
            subtasks: data.subtasks.map((subtask, index) => ({
              title: subtask.title,
              description: subtask.description || "",
              completed: subtask.completed,
              assignedUserId: subtask.assignedUser?.id,
              isValidated: subtask.isValidated,
              order: subtask.order || index,
            })),
          },
        },
      });

      if (result.data?.updateTask) {
        onClose();
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const toggleSubtask = (subtaskOrder: number, notValid?: boolean) => {
    const subtasks = getValues("subtasks");
    const updatedSubtasks = subtasks.map((subtask) =>
      subtask.order === subtaskOrder
        ? { ...subtask, completed: !subtask.completed }
        : subtask
    );
    setValue("subtasks", updatedSubtasks);

    if (mode === "view") {
      const updatedSubtasks = task.subtasks.map((subtask) => {
        if (subtask.order === subtaskOrder) {
          return {
            title: subtask.title,
            description: subtask.description || "",
            completed: !subtask.completed,
            assignedUserId: subtask.assignedUser?.id,
            isValidated: notValid ? subtask.isValidated : !subtask.isValidated,
            order: subtask.order,
          };
        }
        return {
          title: subtask.title,
          description: subtask.description || "",
          completed: subtask.completed,
          assignedUserId: subtask.assignedUser?.id,
          isValidated: subtask.isValidated,
          order: subtask.order,
        };
      });

      const taskData = {
        title: task.title,
        description: task.description,
        startDate: task.startDate,
        dueDate: task.dueDate,
        estimatedTime: task.estimatedTime,
        importance: task.importance,
        progress: task.progress,
        assignedUserIds: task.assignedUsers?.map((user) => user.id) || [],
        clientId: task.client?.id,
        files: task.files || [],
        links: task.links || [],
        subtasks: updatedSubtasks,
      };

      const variables = {
        id: task.id,
        data: taskData,
      };

      updateTaskMutation({
        variables,
      });
    }
  };

  const validateSubtask = (subtaskIndex: number) => {
    const subtasks = getValues("subtasks");
    const subtask = subtasks[subtaskIndex];

    if (subtask.assignedUser?.id !== user?.sub) {
      alert(
        "Vous ne pouvez valider que les sous-tâches qui vous sont assignées."
      );
      return;
    }

    const updatedSubtasks = subtasks.map((subtask, i) =>
      i === subtaskIndex
        ? {
            ...subtask,
            isValidated: !subtask.isValidated,
            validationDate: !subtask.isValidated
              ? dayjs().format("YYYY-MM-DD")
              : undefined,
          }
        : subtask
    );
    setValue("subtasks", updatedSubtasks);

    if (mode === "view") {
      const originalSubtask = task.subtasks[subtaskIndex];
      if (!originalSubtask) return;

      const updatedSubtasks = task.subtasks.map((subtask) => {
        if (subtask.id === originalSubtask.id) {
          return {
            ...subtask,
            isValidated: !subtask.isValidated,
            validationDate: !subtask.isValidated ? new Date() : undefined,
          };
        }
        return subtask;
      });

      updateTaskMutation({
        variables: {
          id: task.id,
          data: {
            title: task.title,
            description: task.description,
            startDate: task.startDate,
            dueDate: task.dueDate,
            estimatedTime: task.estimatedTime,
            importance: task.importance,
            progress: task.progress,
            assignedUserIds: task.assignedUsers?.map((user) => user.id) || [],
            clientId: task.client?.id,
            files: task.files || [],
            links: task.links || [],
            subtasks: updatedSubtasks.map((subtask) => ({
              title: subtask.title,
              description: subtask.description || "",
              completed: subtask.completed,
              assignedUserId: subtask.assignedUser?.id,
              isValidated: subtask.isValidated,
              order: subtask.order,
            })),
          },
        },
      });
    }
  };

  const toggleMode = () => {
    setMode(mode === "view" ? "edit" : "view");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[60vw] w-[60vw] max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="px-6 pt-6 pb-2 sticky top-0 bg-background z-10 border-b">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl flex items-center gap-2">
              {mode === "edit" ? "Modifier la tâche" : "Détails de la tâche"}
              <PrioBadge
                option={watch("importance") || "low"}
                className="ml-1"
              />
            </DialogTitle>
            {mode === "view" && task.creatorId === user?.sub && (
              <Button variant="outline" size="sm" onClick={toggleMode}>
                Modifier
              </Button>
            )}
          </div>
        </DialogHeader>

        <FormProvider {...methods}>
          <div
            className="overflow-y-auto px-6 py-4"
            style={{ maxHeight: "calc(85vh - 140px)" }}
          >
            {mode === "edit" ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <BasicInfoSection control={control} />

                <Separator />

                <DatesPrioritySection control={control} startDate={startDate} />

                <Separator />

                {/* Financial Information */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">
                    Informations financières
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <InputBlock
                      control={control as unknown as Control}
                      type="number"
                      label="Devis"
                      {...register("feeEstimate", {
                        setValueAs: (value) =>
                          value === "" ? undefined : Number(value),
                      })}
                    />
                    <InputBlock
                      control={control as unknown as Control}
                      type="number"
                      label="À facturer"
                      {...register("billableFee", {
                        setValueAs: (value) =>
                          value === "" ? undefined : Number(value),
                      })}
                    />
                    <InputBlock
                      control={control as unknown as Control}
                      type="number"
                      label="Coût de revient"
                      {...register("costEstimate", {
                        setValueAs: (value) =>
                          value === "" ? undefined : Number(value),
                      })}
                    />
                  </div>
                </div>

                <Separator />

                {/* Validation Settings */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">
                    Paramètres de validation
                  </h3>

                  <InputBlock
                    name="requiresValidation"
                    control={control as unknown as Control}
                    label="Nécessite une validation"
                    type="customSelect"
                    options={[
                      { label: "Oui", value: "true" },
                      { label: "Non", value: "false" },
                    ]}
                  />
                  {watch("requiresValidation") !== "false" && (
                    <InputBlock
                      name="validationType"
                      control={control as unknown as Control}
                      label="Type de validation"
                      type="customSelect"
                      options={[
                        {
                          label: "Validation à chaque étape",
                          value: "each_step",
                        },
                        { label: "Validation à la fin", value: "final" },
                        {
                          label: "Validation à la demande",
                          value: "on_demand",
                        },
                      ]}
                    />
                  )}
                </div>

                <Separator />

                <AssignmentSection
                  control={control}
                  staff={staff
                    ?.filter((s) => s.user)
                    .map((s) => ({ user: s.user! }))}
                  clients={clients}
                />

                <Separator />

                <SubtasksSection
                  control={control}
                  staff={staff
                    ?.filter((s) => s.user)
                    .map((s) => ({ user: s.user! }))}
                  toggleSubtask={toggleSubtask}
                  validateSubtask={validateSubtask}
                  mode={mode}
                  currentUserId={user?.sub}
                  getValues={getValues}
                />

                <Separator />

                <LinksFilesSection control={control} />
              </form>
            ) : (
              <TaskViewMode
                task={task}
                toggleSubtask={toggleSubtask}
                currentUserId={user?.sub}
                isDisabled={isDisabled}
              />
            )}
          </div>

          <DialogFooter className="px-6 py-4 border-t">
            <FormActions
              mode={mode}
              loading={loading}
              onClose={onClose}
              onToggleMode={toggleMode}
              onReset={reset}
              onSubmit={handleSubmit(onSubmit)}
            />
          </DialogFooter>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
