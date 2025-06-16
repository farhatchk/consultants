"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { FieldError } from "react-hook-form";
import { twMerge } from "tailwind-merge";

interface DateInputProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  withTime?: boolean;
  minDate?: Date;
  minTime?: Date;
  disabled?: boolean;
  error?: FieldError | boolean | undefined;
}

const DateInput: React.FC<DateInputProps> = ({
  value,
  onChange,
  placeholder,
  withTime = false,
  minDate,
  minTime,
  disabled = false,
  error = false,
}) => {
  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      // If minTime is provided and the selected date is today, validate the time
      if (minTime && isSameDay(date, new Date())) {
        const selectedTime = new Date(date);
        const minTimeDate = new Date(minTime);

        // If selected time is before minTime, set it to minTime
        if (selectedTime < minTimeDate) {
          date = new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate(),
            minTimeDate.getHours(),
            minTimeDate.getMinutes()
          );
        }
      }
    }
    onChange(date ?? null);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={twMerge(
            "w-full justify-start text-left font-normal",
            !value &&
              "text-muted-foreground focus:ring-0 focus:border-2 focus:border-black",
            error
              ? "border border-red-500 focus:border-red-600"
              : "border border-gray-300 focus:border-black focus:border-2",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? (
            format(value, withTime ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy")
          ) : (
            <span>{placeholder}</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          withTime={withTime}
          selected={value ?? undefined}
          onSelect={handleDateChange}
          minDate={minDate}
          disabled={disabled}
          navigationMode="dropdown"
        />
      </PopoverContent>
    </Popover>
  );
};

// Helper function to check if two dates are on the same day
function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

export default DateInput;
