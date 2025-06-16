import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { FormSectionProps } from "./BusinessInfo";

function ChangeInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  return (
    <FormSection title="Informations de change / معلومات الصرف">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <BilingualInput
          name="regimeChange"
          type="text"
          frenchLabel="Régime de change"
          arabicLabel="نظام الصرف"
          {...communProps}
        />
        <BilingualInput
          name="dateDemarrage"
          type="datePicker"
          frenchLabel="Date de démarrage"
          arabicLabel="تاريخ البدء"
          {...communProps}
        />
        <BilingualInput
          name="ficheInvestissement"
          type="text"
          frenchLabel="Fiche d'investissement"
          arabicLabel="بطاقة الاستثمار"
          {...communProps}
        />
        <BilingualInput
          name="autorisationBCT"
          type="text"
          frenchLabel="Autorisation BCT"
          arabicLabel="ترخيص البنك المركزي"
          {...communProps}
        />
      </div>
      <BilingualInput
        name="documentsAssocies"
        type="file"
        frenchLabel="Documents associés"
        arabicLabel="الوثائق المرتبطة"
        {...communProps}
      />
    </FormSection>
  );
}

export default ChangeInfo;
