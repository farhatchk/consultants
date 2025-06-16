import { InputBlock } from "@/components/ui/inputBlock";
import { Control } from "react-hook-form";
import { TaskFormData } from "./types";

interface BasicInfoSectionProps {
  control: Control<TaskFormData>;
}

export function BasicInfoSection({ control }: BasicInfoSectionProps) {
  return (
    <div className="space-y-4">
      <InputBlock
        control={control as unknown as Control}
        name="title"
        type="text"
        label="Titre"
      />

      <InputBlock
        control={control as unknown as Control}
        name="description"
        type="textarea"
        label="Description"
      />
    </div>
  );
}
