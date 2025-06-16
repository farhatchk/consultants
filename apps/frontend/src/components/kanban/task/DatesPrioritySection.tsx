import { InputBlock } from "@/components/ui/inputBlock";
import { Control } from "react-hook-form";
import { TaskFormData } from "./types";
import PrioBadge from "../../prioBadge";

interface DatesPrioritySectionProps {
  control: Control<TaskFormData>;
  startDate: string | undefined;
}

export function DatesPrioritySection({
  control,
  startDate,
}: DatesPrioritySectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">Planification</h3>
      <div className="grid grid-cols-2 gap-4">
        <InputBlock
          control={control as unknown as Control}
          name="startDate"
          type="datePicker"
          label="Date de début"
          minDate={new Date(new Date().setHours(0, 0, 0, 0))}
          minTime={new Date()}
        />

        <InputBlock
          control={control as unknown as Control}
          name="dueDate"
          type="datePicker"
          label="Date d'échéance"
          minDate={
            startDate
              ? new Date(startDate)
              : new Date(new Date().setHours(0, 0, 0, 0))
          }
          minTime={new Date()}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputBlock
          control={control as unknown as Control}
          name="estimatedTime"
          type="workTime"
          label="Temps estimé"
        />

        <InputBlock
          control={control as unknown as Control}
          name="importance"
          type="customSelect"
          label="Importance"
          options={[
            { label: "Haute", value: "high", custom: PrioBadge },
            { label: "Moyenne", value: "medium", custom: PrioBadge },
            { label: "Basse", value: "low", custom: PrioBadge },
          ]}
        />
      </div>
    </div>
  );
}
