"use client";

import React from "react";
import { Controller, Control } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import { Textarea } from "./textarea";
import DateInput from "./dateInput";
import { AutoCompleteInput } from "./autoComplete";
import { UserType as User } from "@generatedTypes";
import { WorkTimeInput } from "./hoursAndMinutesInput";
import { CustomSelect } from "./customSelect";
import { Option } from "types";
import PasswordInput from "./PasswordInput";
import { FileUpload } from "./fileUploader";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export interface InputProps {
  name: string;
  type?: string;
  label?: string;
  control: Control;
  defaultValue?: string | number | undefined;
  helperText?: React.ReactNode;
  error?: boolean;
  isBigger?: boolean;
  options?: string[] | Option[];
  required?: boolean;
  ref?: React.Ref<HTMLInputElement | HTMLTextAreaElement>;
  className?: string;
  placeholder?: string;
  users?: User[];
  multiSelect?: boolean;
  withTime?: boolean;
  minDate?: Date;
  minTime?: Date;
  disabled?: boolean;
  addButton?: boolean;
  onAddButtonClick?: () => void;
}

export const Input: React.FC<InputProps> = ({
  name,
  type = "text",
  label,
  control,
  defaultValue,
  helperText,
  error,
  isBigger,
  options,
  required,
  ref,
  className,
  placeholder,
  users,
  multiSelect,
  withTime,
  minDate,
  minTime,
  disabled,
  addButton = false,
  onAddButtonClick,
  ...props
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between w-full mb-1">
        {label && (
          <label
            htmlFor={name}
            className={twMerge(
              "block text-sm font-medium text-gray-700",
              error && "text-red-500"
            )}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        {addButton && (
          <Button
            type="button"
            onClick={onAddButtonClick}
            variant="outline"
            size="sm"
            className="h-7 px-2"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Ajouter
          </Button>
        )}
      </div>
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        rules={{
          required: required,
        }}
        render={({ field, fieldState: { error } }) => (
          <div className="relative">
            {(() => {
              switch (type) {
                case "select":
                  return options ? (
                    <select
                      {...field}
                      ref={ref as React.Ref<HTMLSelectElement>}
                      className={twMerge(
                        "w-full p-2 text-sm rounded-md appearance-none",
                        error
                          ? "border border-red-500 focus:border-red-600"
                          : "border border-gray-300 focus:border-black focus:border-2",
                        isBigger ? "h-12" : "h-9",
                        "bg-transparent focus:outline-none",
                        className
                      )}
                      {...props}
                    >
                      {options.map((option) =>
                        typeof option === "string" ? (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ) : (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        )
                      )}
                    </select>
                  ) : (
                    <div>No options available</div>
                  );
                case "customSelect":
                  return (
                    <CustomSelect
                      options={options as Option[]}
                      placeholder={placeholder}
                      error={error}
                      {...field}
                      {...props}
                    />
                  );
                case "textarea":
                  return (
                    <Textarea
                      {...field}
                      ref={ref as React.RefObject<HTMLTextAreaElement>}
                      {...props}
                      placeholder={placeholder}
                    />
                  );

                case "datePicker":
                  return (
                    <DateInput
                      value={field.value}
                      onChange={field.onChange}
                      placeholder={placeholder}
                      withTime={withTime}
                      minDate={minDate}
                      minTime={minTime}
                      disabled={disabled}
                      error={error}
                    />
                  );

                case "autoCompleteUsers":
                  return (
                    <AutoCompleteInput
                      users={users as User[]}
                      value={field.value}
                      onChange={field.onChange}
                      multiSelect={multiSelect}
                      placeholder={placeholder}
                      error={error}
                    />
                  );

                case "workTime":
                  return (
                    <WorkTimeInput
                      value={field.value}
                      onChange={field.onChange}
                      error={error}
                    />
                  );

                case "password":
                  return (
                    <PasswordInput
                      control={control}
                      type={type}
                      placeholder={placeholder}
                      {...field}
                      {...props}
                    />
                  );

                case "file":
                  return (
                    <FileUpload
                      maxFiles={5}
                      maxFileSize={5000000}
                      onFilesChange={(files) => field.onChange(files)}
                    />
                  );

                default:
                  return (
                    <input
                      {...field}
                      type={type}
                      ref={ref as React.RefObject<HTMLInputElement>}
                      className={twMerge(
                        "w-full p-2 text-sm border rounded-md appearance-none",
                        error
                          ? "border-red-500 focus:border-red-500"
                          : "border border-gray-300 focus:border-black focus:border-2",
                        isBigger ? "h-12" : "h-9",
                        type === "number"
                          ? "appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          : ""
                      )}
                      placeholder={placeholder}
                      {...props}
                    />
                  );
              }
            })()}
            {helperText && (
              <p
                className={twMerge(
                  "mt-2 text-sm",
                  error ? "text-red-600" : "text-gray-500"
                )}
              >
                {helperText}
              </p>
            )}
          </div>
        )}
      />
    </div>
  );
};
