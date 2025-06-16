"use client";

import React from "react";
import { useMask } from "@react-input/mask";
import { Input } from "./input";
import { FieldError } from "react-hook-form";

interface WorkTimeInputProps {
  value: string | null | undefined;
  onChange: (value: string | null | undefined) => void;
  error: FieldError | boolean | undefined;
}

export function WorkTimeInput({ value, onChange, error }: WorkTimeInputProps) {
  const inputRef = useMask({
    mask: "__:__", // Define the mask for hh:mm format
    replacement: {
      _: /\d/, // Allow only digits
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  React.useEffect(() => {
    if (value) {
      inputRef.current.value = value;
    } else {
      inputRef.current.value = "";
    }
  }, [value]);

  return (
    <Input
      ref={inputRef}
      placeholder="hh:mm"
      maxLength={5}
      onChange={handleChange}
      className={
        error
          ? "border border-red-500 focus:border-red-600"
          : "border border-gray-300 focus:border-black focus:border-2"
      }
    />
  );
}
