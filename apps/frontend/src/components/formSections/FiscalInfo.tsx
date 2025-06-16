import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { FormSectionProps } from "./BusinessInfo";
import { useMask } from "@react-input/mask";

function FiscalInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  const inputRef = useMask({
    mask: "_______A",
    replacement: { _: /\d/, A: /[A-Za-z]/ },
  });
  return (
    <FormSection title="Informations Fiscales / المعلومات الضريبية">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BilingualInput
          name="matriculeFiscal2"
          type="text"
          frenchLabel="Matricule Fiscal"
          arabicLabel="الرقم الضريبي"
          ref={inputRef}
          {...communProps}
        />
        <BilingualInput
          name="nombreEtablissements"
          type="number"
          frenchLabel="Nombre d'établissements"
          arabicLabel="عدد المؤسسات"
          {...communProps}
        />
        <BilingualInput
          name="secteurActivite"
          type="text"
          frenchLabel="Secteur d'activité"
          arabicLabel="قطاع النشاط"
          {...communProps}
        />
        <BilingualInput
          name="dateEntreeActivite"
          type="datePicker"
          frenchLabel="Date Entrée en Activité"
          arabicLabel="تاريخ بدء النشاط"
          {...communProps}
        />
        <BilingualInput
          name="attestation"
          type="text"
          frenchLabel="Attestation"
          arabicLabel="الشهادة"
          {...communProps}
        />
        <BilingualInput
          name="organismeOctroi"
          type="text"
          frenchLabel="Organisme d'octroi"
          arabicLabel="الجهة المانحة"
          {...communProps}
        />
        <BilingualInput
          name="dateOctroi"
          type="datePicker"
          frenchLabel="Date octroi"
          arabicLabel="تاريخ المنح"
          {...communProps}
        />
        <BilingualInput
          name="avantagesFiscaux"
          type="text"
          frenchLabel="Avantages Fiscaux"
          arabicLabel="المزايا الضريبية"
          {...communProps}
        />
        <BilingualInput
          name="natureFiscale"
          type="text"
          frenchLabel="Nature"
          arabicLabel="الطبيعة"
          {...communProps}
        />
        <BilingualInput
          name="dateDepart"
          type="datePicker"
          frenchLabel="Date de départ"
          arabicLabel="تاريخ البدء"
          {...communProps}
        />
        <BilingualInput
          name="dateFin"
          type="datePicker"
          frenchLabel="Date de Fin"
          arabicLabel="تاريخ الانتهاء"
          {...communProps}
        />
      </div>
    </FormSection>
  );
}

export default FiscalInfo;
