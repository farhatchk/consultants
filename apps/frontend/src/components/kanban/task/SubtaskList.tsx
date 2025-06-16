import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { User, CheckCircle2, Check, AlertCircle } from "lucide-react";
import dayjs from "dayjs";
import type { Subtask, Task } from "@generatedTypes";
import SubtaskItem from "./SubTaskCard";
import { useMemo } from "react";

interface SubtaskListProps {
  task: Task;
  subtasks: Subtask[];
  onToggle: (subtask: Subtask, index: number) => void;
  onValidationRequest: (subtask: Subtask) => void;
  canToggleSubtask: (subtask: Subtask) => boolean;
  isDisabled?: boolean;
  currentUserId?: string | null | undefined;
}

export function SubtaskList({
  task,
  subtasks,
  onToggle,
  onValidationRequest,
  canToggleSubtask,
  isDisabled = false,
  currentUserId,
}: SubtaskListProps) {
  const sortedSubtasks = useMemo(() => {
    return [...subtasks].sort((a, b) => a.order - b.order);
  }, [subtasks]);

  return (
    <div className="space-y-4">
      <Label className="text-lg">Sous-tâches</Label>
      {subtasks?.length ? (
        <div className="space-y-3 max-h-[320px] overflow-y-auto pr-2">
          {sortedSubtasks.map((subtask, index) => (
            <SubtaskItem
              key={subtask.id}
              subtask={subtask}
              index={index}
              onToggle={onToggle}
              onValidationRequest={onValidationRequest}
              canToggle={canToggleSubtask(subtask)}
              isDisabled={isDisabled}
              showValidationButton={
                task.validationType === "on_demand" &&
                task.creatorId !== currentUserId
              }
              isCreator={task.creatorId === currentUserId}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Aucune sous-tâche</p>
      )}
    </div>
  );
}
