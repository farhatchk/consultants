"use client";

import React from "react";
import { InputBlock } from "@/components/ui/inputBlock";
import { useFormContext } from "react-hook-form";
import { useMask } from "@react-input/mask";

const ClientForm: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const inputRef = useMask({
    mask: "_______A",
    replacement: { _: /\d/, A: /[A-Za-z]/ },
  });
  const phoneRef = useMask({
    mask: "+216 (__) ___-___",
    replacement: { _: /\d/ },
  });
  const ribRef = useMask({
    mask: "_____________________",
    replacement: { _: /\d/ },
  });
  const postRef = useMask({
    mask: "____",
    replacement: { _: /\d/ },
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Nom Commerciale"
          name="nomCommerciale"
          type="text"
          control={control}
          errors={errors}
          placeholder="Enter your first name"
          required={true}
        />
        <InputBlock
          label="Email"
          name="email"
          type="email"
          control={control}
          errors={errors}
          placeholder="entrer votre email"
          required
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Adresse"
          name="adresse"
          type="text"
          control={control}
          errors={errors}
          placeholder="Entrer votre adresse"
          required
        />
        <InputBlock
          label="Code Postal"
          name="codePostal"
          type="text"
          control={control}
          errors={errors}
          ref={postRef}
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Type de societe"
          name="lastName"
          type="select"
          control={control}
          errors={errors}
          placeholder="Type de societe"
          options={["SARL", "SA", "SNC", "SARLAU"]}
          required
        />
        <InputBlock
          label="Telephone"
          name="phone"
          type="tel"
          control={control}
          errors={errors}
          required
          placeholder="+216 99 999 999"
          ref={phoneRef}
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="RNE"
          name="lastName"
          type="text"
          control={control}
          errors={errors}
          placeholder="Exemple: 9999999A"
          required
          ref={inputRef}
        />
        <InputBlock
          label="RIB"
          name="rib"
          type="text"
          control={control}
          errors={errors}
          placeholder="Exemple: 99999999999999999999"
          required
          ref={ribRef}
        />
      </div>
      <InputBlock
        label="Site Web"
        name="siteWeb"
        type="text"
        control={control}
        errors={errors}
        placeholder="Exemple: www.example.com"
      />
    </div>
  );
};

export default ClientForm;
