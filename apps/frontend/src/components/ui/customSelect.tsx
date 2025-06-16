"use client";

import React, { useState, useRef, useEffect } from "react";
import { FieldError } from "react-hook-form";
import { twMerge } from "tailwind-merge";

interface Option {
  label: string;
  value: string;
  custom?: React.FC<{ option: string }>;
}

interface CustomSelectProps {
  name: string;
  value?: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  error?: FieldError | boolean | undefined;
  isBigger?: boolean;
  className?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  name,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  error = false,
  isBigger = false,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<"top" | "bottom">(
    "bottom"
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setOpen((prev) => !prev);
  const closeDropdown = () => setOpen(false);

  const handleOptionClick = (selectedValue: string) => {
    onChange(selectedValue);
    closeDropdown();
  };

  const selectedLabel = options.find((option) => option.value === value)?.label;

  useEffect(() => {
    if (open && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (rect.bottom + 200 > viewportHeight && rect.top > 200) {
        setDropdownPosition("top");
      } else {
        setDropdownPosition("bottom");
      }
    }
  }, [open]);

  return (
    <div className="relative w-full" ref={containerRef}>
      <div
        tabIndex={0}
        className={twMerge(
          "w-full p-2 text-sm border rounded-md bg-white cursor-pointer",
          error
            ? "border border-red-500 focus:border-red-600"
            : "border border-gray-300 focus:border-black focus:border-2"
        )}
        onClick={toggleDropdown}
        onBlur={closeDropdown}
      >
        {selectedLabel || placeholder}
      </div>
      {open && (
        <div
          className={twMerge(
            "absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg",
            dropdownPosition === "top" ? "bottom-full mb-1" : "top-full mt-1"
          )}
        >
          {options.map((option) => (
            <div
              key={option.value}
              className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-100"
              onMouseDown={() => handleOptionClick(option.value)}
            >
              {option.custom ? (
                <option.custom option={option.value} />
              ) : (
                option.label
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
