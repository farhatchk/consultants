import { useState, useEffect } from "react";
import { InputBlock } from "@/components/ui/inputBlock";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Control, useFieldArray } from "react-hook-form";
import { TaskFormData } from "./types";
import { Plus, Trash2, Check, User } from "lucide-react";
import type { UserType } from "@generatedTypes";

interface SubtasksSectionProps {
  control: Control<TaskFormData>;
  staff: { user: UserType }[] | undefined;
  toggleSubtask: (index: number) => void;
  validateSubtask: (index: number) => void;
  mode: "view" | "edit";
  currentUserId?: string | null;
  getValues: () => TaskFormData;
}

export function SubtasksSection({
  control,
  staff,
  toggleSubtask,
  validateSubtask,
  mode,
  currentUserId,
  getValues,
}: SubtasksSectionProps) {
  const [newSubtask, setNewSubtask] = useState("");

  const {
    fields: subtaskFields,
    append: appendSubtask,
    remove: removeSubtask,
    update: updateSubtask,
  } = useFieldArray({
    control,
    name: "subtasks",
    keyName: "id",
  });

  // Debug the form state with more details
  useEffect(() => {
    // Get the current form values
    const formValues = getValues();
    console.log(
      "Form subtasks:",
      formValues.subtasks?.map((st) => ({
        order: st.order,
        title: st.title,
      }))
    );
  }, [subtaskFields, getValues]);

  const addSubtask = () => {
    if (newSubtask.trim()) {
      const currentSubtasks = subtaskFields;
      const maxOrder = Math.max(
        ...currentSubtasks.map((st) => st.order || 0),
        0
      );

      appendSubtask(
        {
          title: newSubtask,
          description: "",
          completed: false,
          isValidated: false,
          assignedUser: undefined,
          validationDate: undefined,
          order: maxOrder + 1,
        },
        {
          shouldFocus: false,
        }
      );
      setNewSubtask("");
    }
  };

  const sortedSubtasks = subtaskFields
    .map((field, index) => ({ subtask: field, originalIndex: index }))
    .sort((a, b) => (a.subtask.order || 0) - (b.subtask.order || 0));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Sous-tâches</h3>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newSubtask}
            onChange={(e) => setNewSubtask(e.target.value)}
            placeholder="Nouvelle sous-tâche"
            className="flex h-8 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addSubtask}
            className="h-8"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Ajouter
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {sortedSubtasks.map(({ subtask: field, originalIndex: index }) => (
          <div key={field.id} className="border rounded-md p-3 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id={`subtask-${index}`}
                  checked={field.completed}
                  onCheckedChange={() => toggleSubtask(field.order || index)}
                />
                <Label
                  htmlFor={`subtask-${index}`}
                  className="text-xs font-medium text-muted-foreground"
                >
                  Sous-tâche {field.order ? field.order + 1 : index}
                </Label>
              </div>
              <div className="flex items-center gap-2">
                {field.assignedUser && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>
                      {field.assignedUser.firstname}{" "}
                      {field.assignedUser.lastname}
                    </span>
                  </div>
                )}
                {field.isValidated && (
                  <div className="flex items-center gap-1 text-xs text-green-500">
                    <Check className="h-3 w-3" />
                    <span>Validé</span>
                  </div>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSubtask(index)}
                  className="h-6 w-6"
                >
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </Button>
              </div>
            </div>

            <InputBlock
              control={control as unknown as Control}
              name={`subtasks.${index}.title`}
              type="text"
              label="Titre"
            />

            <InputBlock
              control={control as unknown as Control}
              name={`subtasks.${index}.description`}
              type="textarea"
              label="Description"
            />

            <InputBlock
              control={control as unknown as Control}
              type="autoCompleteUsers"
              name={`subtasks.${index}.assignedUser`}
              label="Assigner à"
              users={staff?.map((s) => s.user as UserType) || []}
              multiSelect={false}
            />

            {field.assignedUser && field.assignedUser.id === currentUserId && (
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant={field.isValidated ? "outline" : "default"}
                  size="sm"
                  onClick={() => validateSubtask(index)}
                  className="h-8"
                >
                  {field.isValidated ? "Annuler la validation" : "Valider"}
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
