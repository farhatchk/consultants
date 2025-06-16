"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cva } from "class-variance-authority";
import { Progress } from "../ui/progress";
import PrioBadge from "../prioBadge";
import type { Task } from "@generatedTypes";
import { AvatarGroup } from "../ui/avatar-group";
import { Calendar, Clock, Edit, User } from "lucide-react";
import dayjs from "dayjs";
import { ConfirmationModal } from "./confirmationModal";
import { TaskModal } from "./task";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useUpdateTask } from "@consultant/operations/task/useUpdateTask";

interface TaskCardProps {
  task: Task;
  isOverlay?: boolean;
  columnId: string;
}

export type TaskType = "Task";

export interface TaskDragData {
  type: TaskType;
  task: Task;
}

export function TaskCard({ task, isOverlay, columnId }: TaskCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<"start" | "end" | null>(
    null
  );
  const { updateTask: updateTaskMutation } = useUpdateTask();

  const { setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    } satisfies TaskDragData,
    attributes: {
      roleDescription: "Task",
    },
  });

  const style = {
    transition,
    transform: CSS.Translate.toString(transform),
  };

  const variants = cva("", {
    variants: {
      dragging: {
        over: "ring-2 opacity-30",
        overlay: "ring-2 ring-primary",
      },
    },
  });

  const subTaskProgress = () => {
    if (!task.subtasks || task.subtasks.length === 0) return 0;
    const completedSubtasks = task.subtasks.filter(
      (subtask) => subtask.completed
    );
    return (completedSubtasks.length / task.subtasks.length) * 100;
  };

  const handleActionClick = (action: "start" | "end") => {
    setSelectedAction(action);
    setIsModalOpen(true);
  };

  const handleConfirmAction = () => {
    if (selectedAction === "start") {
      updateTaskMutation({
        variables: {
          id: task.id,
          data: {
            status: "in-progress",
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
            subtasks: task.subtasks.map((subtask) => ({
              title: subtask.title,
              description: subtask.description,
              completed: subtask.completed,
              assignedUserId: subtask.assignedUser?.id,
              isValidated: subtask.isValidated,
              order: subtask.order,
            })),
          },
        },
      });
    } else if (selectedAction === "end") {
      updateTaskMutation({
        variables: {
          id: task.id,
          data: {
            status: "done",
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
            subtasks: task.subtasks.map((subtask) => ({
              title: subtask.title,
              description: subtask.description,
              completed: subtask.completed,
              assignedUserId: subtask.assignedUser?.id,
              isValidated: subtask.isValidated,
              order: subtask.order,
            })),
          },
        },
      });
    }
    setIsModalOpen(false);
  };

  const renderActionButton = () => {
    if (columnId === "todo") {
      return (
        <Button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            handleActionClick("start");
          }}
          variant="outline"
          size="sm"
          className="h-8"
        >
          Démarrer
        </Button>
      );
    } else if (columnId === "in-progress") {
      return (
        <Button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            handleActionClick("end");
          }}
          variant="outline"
          size="sm"
          className="h-8"
        >
          Terminer
        </Button>
      );
    }
    return null;
  };

  // Calculate completion percentage for the badge
  const completionPercentage = Math.round(subTaskProgress());

  // Determine badge color based on completion
  const getBadgeVariant = () => {
    if (completionPercentage === 100) return "default";
    if (completionPercentage > 50) return "default";
    if (completionPercentage > 0) return "secondary";
    return "outline";
  };

  return (
    <>
      <Card
        ref={setNodeRef}
        style={style}
        className={`${variants({
          dragging: isOverlay ? "overlay" : isDragging ? "over" : undefined,
        })} hover:shadow-md transition-shadow duration-200 cursor-pointer overflow-hidden`}
        onClick={() => setIsEditModalOpen(true)}
      >
        <CardHeader className="px-3 py-2 flex flex-row items-center justify-between border-b bg-white">
          <div className="flex items-center gap-2">
            <PrioBadge option={task?.importance || "low"} />
            <Badge variant={getBadgeVariant()} className="text-xs h-5">
              {completionPercentage}%
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditModalOpen(true);
            }}
          >
            <Edit className="h-3.5 w-3.5" />
            <span className="sr-only">Modifier</span>
          </Button>
        </CardHeader>

        <CardContent className="p-3 space-y-3">
          <div>
            <h3 className="font-medium line-clamp-2">{task.title}</h3>
            {task.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {task.description}
              </p>
            )}
          </div>

          <Progress value={subTaskProgress()} className="h-1.5" />

          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">
                {dayjs(task?.dueDate ?? new Date()).format(
                  "DD/MM/YYYY hh:mm:ss"
                )}
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">
                {task?.estimatedTime && task?.estimatedTime.length > 0
                  ? `${task?.estimatedTime} h`
                  : "Non défini"}
              </span>
            </div>
          </div>
        </CardContent>

        <Separator />

        <CardFooter className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {task.assignedUsers && task.assignedUsers.length > 0 ? (
              <AvatarGroup users={task.assignedUsers} className="w-8 h-8" />
            ) : (
              <div className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Non assigné
                </span>
              </div>
            )}
          </div>

          {renderActionButton()}
        </CardFooter>
      </Card>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmAction}
        title={
          selectedAction === "start" ? "Démarrer la tâche" : "Terminer la tâche"
        }
        description={`Etes-vous sûr de vouloir ${selectedAction === "start" ? "démarrer" : "terminer"} cette tâche ?`}
      />

      <TaskModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        task={task}
        isDisabled={columnId === "todo"}
      />
    </>
  );
}
