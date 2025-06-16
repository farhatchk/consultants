"use client";

import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { BilingualInput } from "@/components/ui/BilingualInput";
import { PlusCircle } from "lucide-react";
import Identifier from "@/components/formSections/Identifier";
import LegalInfo from "@/components/formSections/LegalInfo";
import FiscalInfo from "@/components/formSections/FiscalInfo";
import SocialInfo from "@/components/formSections/SocialInfo";
import ContactInfo from "@/components/formSections/ContactInfo";
import BusinessInfo from "@/components/formSections/BusinessInfo";
import SocialManagersInfo from "@/components/formSections/SocialManagersInfo";
import AutorisationsInfo from "@/components/formSections/AutorisationsInfo";
import ChangeInfo from "@/components/formSections/ChangeInfo";
import OtherInfo from "@/components/formSections/OtherInfo";

interface ClientFormProps {
  error?: string | null;
}

const ClientForm: React.FC<ClientFormProps> = ({ error }) => {
  const {
    control,
    register,
    formState: { errors },
    setValue,
  } = useFormContext();
  return (
    <div className="space-y-8 pb-4 pt-8">
      <Identifier control={control} register={register} errors={errors} />
      <LegalInfo control={control} register={register} errors={errors} />
      <FiscalInfo control={control} register={register} errors={errors} />
      <SocialInfo control={control} register={register} errors={errors} />
      <ContactInfo control={control} register={register} errors={errors} />
      <BusinessInfo control={control} register={register} errors={errors} />
      <SocialManagersInfo
        control={control}
        register={register}
        errors={errors}
      />
      <AutorisationsInfo
        control={control}
        register={register}
        errors={errors}
      />
      <ChangeInfo control={control} register={register} errors={errors} />
      <OtherInfo
        control={control}
        register={register}
        errors={errors}
        setValue={setValue}
      />
      <div className="flex justify-end">
        <span className="text-red-500">{error}</span>
      </div>
    </div>
  );
};

export default ClientForm;
