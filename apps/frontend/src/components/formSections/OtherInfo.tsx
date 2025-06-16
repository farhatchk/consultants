import FormSection from "@/components/formSection";
import { BilingualInput } from "@/components/ui/BilingualInput";
import { PlusCircle } from "lucide-react";
import React, { useState } from "react";
import { FieldValues, UseFormSetValue } from "react-hook-form";
import { FormSectionProps } from "./BusinessInfo";

interface OtherInfoProps extends FormSectionProps {
  setValue: UseFormSetValue<FieldValues>;
}

function OtherInfo({ setValue, control, errors, register }: OtherInfoProps) {
  const [otherInformation, setOtherInformation] = useState<
    { name: string; value: string }[]
  >([{ name: "", value: "" }]);

  const addOtherInformation = () => {
    const newInfo = { name: "", value: "" };
    const updatedInfo = [...otherInformation, newInfo];

    setOtherInformation(updatedInfo);
    setValue("otherInfo", updatedInfo);
  };

  const updateOtherInformation = (
    index: number,
    field: "name" | "value",
    value: string
  ) => {
    const updatedInfo = [...otherInformation];
    updatedInfo[index][field] = value;

    setOtherInformation(updatedInfo);
    setValue("otherInfo", updatedInfo);
  };
  const communProps = {
    control,
    errors,
  };
  return (
    <FormSection title="Autres informations / معلومات أخرى">
      <div className="space-y-4">
        {otherInformation.map((info, index) => (
          <div key={index} className="flex-1 flex space-x-4">
            <BilingualInput
              name={`otherInfoName${index}`}
              type="text"
              frenchLabel="Nom de l'information"
              arabicLabel="اسم المعلومة"
              value={info.name}
              onChange={(e) =>
                updateOtherInformation(index, "name", e.target.value)
              }
              {...communProps}
            />
            <BilingualInput
              name={`otherInfoValue${index}`}
              type="text"
              frenchLabel="Valeur de l'information"
              arabicLabel="قيمة المعلومة"
              value={info.value}
              onChange={(e) =>
                updateOtherInformation(index, "value", e.target.value)
              }
              {...communProps}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={addOtherInformation}
          className="flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          <span>Ajouter une information / إضافة معلومة</span>
        </button>
      </div>
    </FormSection>
  );
}

export default OtherInfo;
