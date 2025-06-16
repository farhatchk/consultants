import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { FormSectionProps } from "./BusinessInfo";

function SocialInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  return (
    <FormSection title="Informations sociales / المعلومات الاجتماعية">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BilingualInput
          name="regimeSecuSociale"
          type="text"
          frenchLabel="Régime Sécu. Sociale"
          arabicLabel="نظام الضمان الاجتماعي"
          {...communProps}
        />
        <BilingualInput
          name="numeroSecuriteSociale"
          type="text"
          frenchLabel="N° Sécurité Sociale"
          arabicLabel="رقم الضمان الاجتماعي"
          {...communProps}
        />
        <BilingualInput
          name="dateAffiliationSecuriteSociale"
          type="datePicker"
          frenchLabel="Date Affiliation Sécurité Sociale"
          arabicLabel="تاريخ الانضمام للضمان الاجتماعي"
          {...communProps}
        />
        <BilingualInput
          name="tauxCnss"
          type="number"
          frenchLabel="Taux CNSS"
          arabicLabel="نسبة الضمان الاجتماعي"
          {...communProps}
        />
        <BilingualInput
          name="tauxAccidentTravail"
          type="number"
          frenchLabel="Taux Accident travail"
          arabicLabel="نسبة حوادث العمل"
          {...communProps}
        />
        <BilingualInput
          name="avantagesSociaux"
          type="text"
          frenchLabel="Avantages Sociaux"
          arabicLabel="المزايا الاجتماعية"
          {...communProps}
        />
        <BilingualInput
          name="natureSociale"
          type="text"
          frenchLabel="Nature"
          arabicLabel="الطبيعة"
          {...communProps}
        />
        <BilingualInput
          name="dateDepartSociale"
          type="datePicker"
          frenchLabel="Date de départ"
          arabicLabel="تاريخ البدء"
          {...communProps}
        />
        <BilingualInput
          name="dateFinSociale"
          type="datePicker"
          frenchLabel="Date de Fin"
          arabicLabel="تاريخ الانتهاء"
          {...communProps}
        />
      </div>
    </FormSection>
  );
}

export default SocialInfo;
