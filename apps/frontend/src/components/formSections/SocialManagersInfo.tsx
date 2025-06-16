import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { FormSectionProps } from "./BusinessInfo";
import { useMask } from "@react-input/mask";

function SocialManagersInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  const phoneRef = useMask({
    mask: "+216 __ ___ ___",
    replacement: { _: /\d/ },
  });
  return (
    <FormSection
      title="Informations sur les Dirigeants sociaux / معلومات عن المديرين
الاجتماعيين"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BilingualInput
          name="dirigeantsSociaux"
          type="text"
          frenchLabel="Dirigeants sociaux"
          arabicLabel="المديرون الاجتماعيون"
          {...communProps}
        />
        <BilingualInput
          name="nomDirigeant"
          type="text"
          frenchLabel="Nom"
          arabicLabel="الاسم"
          {...communProps}
        />
        <BilingualInput
          name="prenomDirigeant"
          type="text"
          frenchLabel="Prénom"
          arabicLabel="اللقب"
          {...communProps}
        />
        <BilingualInput
          name="fonctionDirigeant"
          type="text"
          frenchLabel="Fonction"
          arabicLabel="الوظيفة"
          {...communProps}
        />
        <BilingualInput
          name="dureeMandat"
          type="text"
          frenchLabel="Durée du mandat"
          arabicLabel="مدة الولاية"
          {...communProps}
        />
        <BilingualInput
          name="pieceID"
          type="text"
          frenchLabel="Pièce ID"
          arabicLabel="وثيقة الهوية"
          {...communProps}
        />
        <BilingualInput
          name="numeroPieceID"
          type="text"
          frenchLabel="N° Pièce ID"
          arabicLabel="رقم وثيقة الهوية"
          {...communProps}
        />
        <BilingualInput
          name="dateNaissance"
          type="datePicker"
          frenchLabel="Date de naissance"
          arabicLabel="تاريخ الميلاد"
          {...communProps}
        />
        <BilingualInput
          name="affiliationSociale"
          type="text"
          frenchLabel="Affiliation Sociale"
          arabicLabel="الانتماء الاجتماعي"
          {...communProps}
        />
        <BilingualInput
          name="telDirigeant"
          type="tel"
          frenchLabel="Tél."
          arabicLabel="الهاتف"
          ref={phoneRef}
          {...communProps}
        />
        <BilingualInput
          name="faxDirigeant"
          type="tel"
          frenchLabel="Fax"
          arabicLabel="الفاكس"
          {...communProps}
        />
        <BilingualInput
          name="gsmDirigeant"
          type="tel"
          frenchLabel="GSM"
          arabicLabel="الجوال"
          {...communProps}
        />
      </div>
    </FormSection>
  );
}

export default SocialManagersInfo;
