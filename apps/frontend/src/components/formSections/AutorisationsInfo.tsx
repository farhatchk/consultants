import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { FormSectionProps } from "./BusinessInfo";

function AutorisationsInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  return (
    <FormSection title="Informations sur les autorisations / معلومات عن التراخيص">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BilingualInput
          name="natureAutorisation"
          type="text"
          frenchLabel="Nature Autorisation"
          arabicLabel="طبيعة الترخيص"
          {...communProps}
        />
        <BilingualInput
          name="dateOctroiAutorisation"
          type="datePicker"
          frenchLabel="Date d'octroi"
          arabicLabel="تاريخ المنح"
          {...communProps}
        />
        <BilingualInput
          name="valableDu"
          type="datePicker"
          frenchLabel="Valable du"
          arabicLabel="صالح من"
          {...communProps}
        />
        <BilingualInput
          name="valableAu"
          type="datePicker"
          frenchLabel="Au"
          arabicLabel="إلى"
          {...communProps}
        />
      </div>
    </FormSection>
  );
}

export default AutorisationsInfo;
