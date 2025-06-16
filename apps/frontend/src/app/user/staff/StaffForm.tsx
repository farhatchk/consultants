"use client";

import React from "react";
import { InputBlock } from "@/components/ui/inputBlock";
import { useFormContext } from "react-hook-form";
import { useMask } from "@react-input/mask";
import { Staff, UserType } from "@generatedTypes";

const StaffForm: React.FC<{ staff: Staff[]; error?: string | null }> = ({
  staff,
  error,
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const phoneRef = useMask({
    mask: "+216 (__) ___-___",
    replacement: { _: /\d/ },
  });
  const proRef = useMask({
    mask: "+216 (__) ___-___",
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
          label="Nom"
          name="lastname"
          type="text"
          control={control}
          errors={errors}
          required={true}
        />
        <InputBlock
          label="Prenom"
          name="firstname"
          type="text"
          control={control}
          errors={errors}
          required
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Genre"
          name="gender"
          type="customSelect"
          options={[
            { value: "male", label: "Homme" },
            {
              value: "female",
              label: "Femme",
            },
            {
              value: "other",
              label: "Autre",
            },
          ]}
          control={control}
          errors={errors}
          required
        />
        <InputBlock
          label="Titre de civilité"
          name="title"
          type="customSelect"
          options={[
            { value: "mr", label: "Monsieur" },
            { value: "mrs", label: "Madame" },
            { value: "ms", label: "Mademoiselle" },
          ]}
          control={control}
          errors={errors}
          required
        />
      </div>
      <div style={{ marginTop: "3rem" }} />
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Tel pro"
          name="phonePro"
          type="text"
          control={control}
          errors={errors}
          required
          placeholder="+216 99 999 999"
          ref={proRef}
        />
        <InputBlock
          label="Tel potable"
          name="phone"
          type="text"
          control={control}
          errors={errors}
          placeholder="+216 99 999 999"
          ref={phoneRef}
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Email"
          name="email"
          type="email"
          control={control}
          errors={errors}
          required={true}
        />
        <InputBlock
          label="Fax"
          name="fax"
          type="text"
          control={control}
          errors={errors}
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="mot de passe"
          name="password"
          type="password"
          placeholder="********"
          control={control}
          errors={errors}
          required={true}
        />
        <InputBlock
          label="Role"
          name="role"
          type="customSelect"
          options={[
            { value: "admin", label: "Admin" },
            { value: "expertComptable", label: "Expert Comptable" },
            { value: "comptable", label: "comptable" },
            { value: "collaborateur", label: "Collaborateur" },
          ]}
          control={control}
          errors={errors}
          required
        />
      </div>
      <div style={{ marginTop: "3rem" }} />
      <InputBlock
        type="autoCompleteUsers"
        control={control}
        name="manager"
        label="Responsable hiérarchique"
        multiSelect={false}
        users={staff.map((s) => s.user as UserType)}
      />
      <div style={{ marginTop: "3rem" }} />
      <InputBlock
        label="Adresse"
        name="address"
        type="text"
        className="mt-8"
        control={control}
        errors={errors}
        required
      />
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Ville"
          name="ville"
          type="text"
          control={control}
          errors={errors}
          required
        />
        <InputBlock
          label="Pays"
          name="country"
          type="text"
          control={control}
          errors={errors}
          required
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <InputBlock
          label="Departement / canton"
          name="departement"
          type="text"
          control={control}
          errors={errors}
          ref={postRef}
        />
        <InputBlock
          label="Code Postal"
          name="postalCode"
          type="text"
          control={control}
          errors={errors}
          ref={postRef}
        />
      </div>
      <div className="flex justify-end">
        <span className="text-red-500">{error}</span>
      </div>
    </div>
  );
};

export default StaffForm;
