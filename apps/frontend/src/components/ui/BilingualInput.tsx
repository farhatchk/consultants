import React from "react";
import { InputBlock, InputBlockProps } from "@/components/ui/inputBlock";

interface BilingualInputProps extends InputBlockProps {
  frenchLabel: string;
  arabicLabel: string;
  ref?: React.Ref<HTMLInputElement | HTMLTextAreaElement>;
}

export const BilingualInput: React.FC<BilingualInputProps> = ({
  frenchLabel,
  arabicLabel,
  name,
  ref,
  ...props
}) => {
  return (
    <div className="flex flex-col space-y-1 flex-1 ">
      <div className="flex justify-between">
        <label htmlFor={name} className="text-sm font-medium text-gray-700">
          {frenchLabel}
          {props.required && <span className="text-red-600">*</span>}
        </label>
        <label
          htmlFor={name}
          className="text-sm font-medium text-gray-700 text-right"
        >
          {props.required && <span className="text-red-600">*</span>}
          {arabicLabel}
        </label>
      </div>
      <InputBlock name={name} ref={ref} {...props} />
    </div>
  );
};
