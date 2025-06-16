import { InputBlock } from "@/components/ui/inputBlock";
import { Control } from "react-hook-form";
import { TaskFormData } from "./types";
import type { UserType } from "@generatedTypes";

interface AssignmentSectionProps {
  control: Control<TaskFormData>;
  staff: { user: UserType }[] | undefined;
  clients: { user: UserType }[] | undefined;
}

export function AssignmentSection({
  control,
  staff,
  clients,
}: AssignmentSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Assignation</h3>
      <InputBlock
        control={control as unknown as Control}
        type="autoCompleteUsers"
        name="assignedUsers"
        label="Utilisateurs assignés"
        users={staff?.map((s) => s.user as UserType) || []}
        multiSelect={true}
      />

      <InputBlock
        control={control as unknown as Control}
        type="autoCompleteUsers"
        name="validator"
        label="Validateur"
        users={staff?.map((s) => s.user as UserType) || []}
        multiSelect={false}
      />

      <InputBlock
        control={control as unknown as Control}
        type="autoCompleteUsers"
        name="client"
        label="Client"
        users={clients?.map((c) => c.user as UserType) || []}
        multiSelect={false}
      />
    </div>
  );
}
