import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { FormSectionProps } from "./BusinessInfo";
import { useMask } from "@react-input/mask";

function LegalInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  const inputRef = useMask({
    mask: "_______A",
    replacement: { _: /\d/, A: /[A-Za-z]/ },
  });
  return (
    <FormSection title="Informations légales / المعلومات القانونية">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BilingualInput
          name="codeClient"
          type="text"
          frenchLabel="Code Client"
          arabicLabel="رمز العميل"
          {...communProps}
        />
        <BilingualInput
          name="denominationEntreprise"
          type="text"
          frenchLabel="Dénomination de l'entreprise"
          arabicLabel="اسم الشركة"
          {...communProps}
        />
        <BilingualInput
          name="matriculeFiscal"
          type="text"
          frenchLabel="Matricule Fiscal"
          arabicLabel="الرقم الضريبي"
          ref={inputRef}
          {...communProps}
        />
        <BilingualInput
          name="identifiantUnique"
          type="text"
          frenchLabel="Identifiant Unique"
          arabicLabel="المعرف الفريد"
          {...communProps}
        />
        <BilingualInput
          name="formeJuridique"
          type="select"
          frenchLabel="Forme juridique"
          arabicLabel="الشكل القانوني"
          options={["SARL", "SA", "SNC", "SARLAU", "SAS", "Autre"]}
          {...communProps}
        />
        <BilingualInput
          name="capitalSocial"
          type="number"
          frenchLabel="Capital social"
          arabicLabel="رأس المال"
          {...communProps}
        />
        <BilingualInput
          name="adresseSiege"
          type="text"
          frenchLabel="Adresse Siège"
          arabicLabel="عنوان المقر"
          {...communProps}
        />
        <BilingualInput
          name="adresseUsine"
          type="text"
          frenchLabel="Adresse Usine"
          arabicLabel="عنوان المصنع"
          {...communProps}
        />
        <BilingualInput
          name="activite"
          type="text"
          frenchLabel="Activité"
          arabicLabel="النشاط"
          {...communProps}
        />
        <BilingualInput
          name="secteur"
          type="text"
          frenchLabel="Secteur"
          arabicLabel="القطاع"
          {...communProps}
        />
      </div>
    </FormSection>
  );
}

export default LegalInfo;
