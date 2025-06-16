"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { fr } from "date-fns/locale";

interface DatePickerProps {
  className?: string;
  onDateChange: (date: Date | undefined) => void;
  selectedDate?: Date;
}

export function DatePicker({ onDateChange, selectedDate }: DatePickerProps) {
  return (
    <div>
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={onDateChange}
        numberOfMonths={1}
        locale={fr}
      />
    </div>
  );
}
