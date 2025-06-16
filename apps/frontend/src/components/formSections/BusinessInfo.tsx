import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import {
  Control,
  FieldErrors,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

export interface FormSectionProps {
  control: Control;
  errors: FieldErrors<FieldValues>;
  register: UseFormRegister<FieldValues>;
}

function BusinessInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  return (
    <FormSection title="Informations d'affaire / معلومات الأعمال">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BilingualInput
          name="natureMission"
          type="text"
          frenchLabel="Nature de la mission"
          arabicLabel="طبيعة المهمة"
          {...communProps}
        />
        <BilingualInput
          name="dateConclusion"
          type="datePicker"
          frenchLabel="Date de conclusion"
          arabicLabel="تاريخ الإبرام"
          {...communProps}
        />
        <BilingualInput
          name="dateDepartAffaire"
          type="datePicker"
          frenchLabel="Date de départ"
          arabicLabel="تاريخ البدء"
          {...communProps}
        />
        <BilingualInput
          name="dateFinAffaire"
          type="datePicker"
          frenchLabel="Date de fin"
          arabicLabel="تاريخ الانتهاء"
          {...communProps}
        />
        <BilingualInput
          name="renouvellement"
          type="text"
          frenchLabel="Renouvellement"
          arabicLabel="التجديد"
          {...communProps}
        />
      </div>
    </FormSection>
  );
}

export default BusinessInfo;
