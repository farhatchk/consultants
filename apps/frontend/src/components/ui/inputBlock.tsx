"use client";

import React from "react";
import { Control, FieldErrors } from "react-hook-form";
import { Input } from "./controlledInput";
import { Option } from "types";
import { UserType } from "@generatedTypes";

export interface InputBlockProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  type?:
    | "text"
    | "email"
    | "password"
    | "number"
    | "tel"
    | "url"
    | "datePicker"
    | "select"
    | "radio"
    | "checkbox"
    | "textarea"
    | "autoCompleteUsers"
    | "file"
    | "workTime"
    | "customSelect";

  control: Control;
  errors?: FieldErrors;
  defaultValue?: string | number | undefined;
  editMode?: boolean;
  options?: string[] | Option[];
  ref?: React.Ref<HTMLInputElement | HTMLTextAreaElement>;
  users?: UserType[];
  multiSelect?: boolean;
  withTime?: boolean;
  minDate?: Date;
  minTime?: Date;
  disabled?: boolean;
  addButton?: boolean;
  onAddButtonClick?: () => void;
}

export const InputBlock: React.FC<InputBlockProps> = ({
  name,
  label,
  type = "text",
  control,
  errors,
  defaultValue,
  editMode,
  options,
  required,
  ref,
  multiSelect,
  users,
  withTime = false,
  minDate,
  minTime,
  disabled,
  ...props
}) => {
  const errorMessage = errors?.[name]?.message as string;
  return (
    <div className="flex-1">
      <Input
        name={name}
        type={type}
        label={label}
        control={control}
        defaultValue={editMode ? defaultValue : ""}
        helperText={errorMessage && <span>{errorMessage}</span>}
        error={!!errorMessage}
        options={options}
        required={required}
        ref={ref}
        users={users}
        multiSelect={multiSelect}
        withTime={withTime}
        minDate={minDate}
        minTime={minTime}
        disabled={disabled}
        {...props}
      />
    </div>
  );
};
