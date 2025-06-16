import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { useMask } from "@react-input/mask";
import { FormSectionProps } from "./BusinessInfo";

function ContactInfo({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };

  const phoneRef = useMask({
    mask: "+216 __ ___ ___",
    replacement: { _: /\d/ },
  });

  return (
    <FormSection title="Informations de Contact / معلومات الاتصال">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BilingualInput
          name="langueContact"
          type="select"
          frenchLabel="Langue de contact"
          arabicLabel="لغة الاتصال"
          options={["Français", "Arabe", "Anglais"]}
          {...communProps}
        />
        <BilingualInput
          name="contact1"
          type="text"
          frenchLabel="Contact 1"
          arabicLabel="جهة الاتصال 1"
          {...communProps}
        />
        <BilingualInput
          name="fonction1"
          type="text"
          frenchLabel="Fonction"
          arabicLabel="الوظيفة"
          {...communProps}
        />
        <BilingualInput
          name="contact2"
          type="text"
          frenchLabel="Contact 2"
          arabicLabel="جهة الاتصال 2"
          {...communProps}
        />
        <BilingualInput
          name="fonction2"
          type="text"
          frenchLabel="Fonction"
          arabicLabel="الوظيفة"
          {...communProps}
        />
        <BilingualInput
          name="tel1"
          type="tel"
          frenchLabel="Tél. 1"
          arabicLabel="الهاتف 1"
          ref={phoneRef}
          {...communProps}
        />
        <BilingualInput
          name="tel2"
          type="tel"
          frenchLabel="Tél. 2"
          arabicLabel="الهاتف 2"
          ref={phoneRef}
          {...communProps}
        />
        <BilingualInput
          name="fax1"
          type="tel"
          frenchLabel="Fax 1"
          arabicLabel="الفاكس 1"
          {...communProps}
        />
        <BilingualInput
          name="fax2"
          type="tel"
          frenchLabel="Fax 2"
          arabicLabel="الفاكس 2"
          {...communProps}
        />
        <BilingualInput
          name="gsm1"
          type="tel"
          frenchLabel="GSM 1"
          arabicLabel="الجوال 1"
          {...communProps}
        />
        <BilingualInput
          name="gsm2"
          type="tel"
          frenchLabel="GSM 2"
          arabicLabel="الجوال 2"
          {...communProps}
        />
        <BilingualInput
          name="emailInstitutionnel1"
          type="email"
          frenchLabel="Email institutionnel 1"
          arabicLabel="البريد المؤسسي 1"
          {...communProps}
        />
        <BilingualInput
          name="emailInstitutionnel2"
          type="email"
          frenchLabel="Email institutionnel 2"
          arabicLabel="البريد المؤسسي 2"
          {...communProps}
        />
      </div>
    </FormSection>
  );
}

export default ContactInfo;
