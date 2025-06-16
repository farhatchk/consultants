import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import React from "react";
import { FormSectionProps } from "./BusinessInfo";
import { useGetMyStaff } from "@consultant/operations/staff/useGetMyStaff";
import { UserType } from "@generatedTypes";
import { useAuth } from "@/contexts/AuthContext";

function Identifier({ control, errors, register }: FormSectionProps) {
  const communProps = {
    control,
    errors,
  };
  const { staff } = useGetMyStaff();
  const { user } = useAuth();

  const staffList = [
    {
      id: user?.sub,
      firstname: user?.firstname,
      lastname: user?.lastname,
      picture: user?.picture,
    },
    ...(staff?.map((staff) => staff.user as UserType) || []),
  ];
  return (
    <FormSection title="Identifier / المعرف">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <BilingualInput
          name="email"
          type="email"
          required
          frenchLabel="Email"
          arabicLabel="البريد الإلكتروني"
          {...communProps}
        />
        <BilingualInput
          name="firstname"
          type="text"
          required
          frenchLabel="Prénom"
          arabicLabel="الاسم"
          {...communProps}
        />
        <BilingualInput
          name="lastname"
          type="text"
          required
          frenchLabel="Nom"
          arabicLabel="اللقب"
          {...communProps}
        />
        <BilingualInput
          name="password"
          type="password"
          required
          frenchLabel="Mot de passe"
          arabicLabel="كلمة المرور"
          {...communProps}
        />
      </div>
      <BilingualInput
        name="collaboratorId"
        type="autoCompleteUsers"
        users={staffList as UserType[]}
        multiSelect={false}
        frenchLabel="Collaborateur en charge"
        arabicLabel="المتعاون المسؤول"
        {...communProps}
      />
    </FormSection>
  );
}

export default Identifier;
