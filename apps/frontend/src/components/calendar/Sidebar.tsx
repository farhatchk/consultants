"use client";

import React from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { twMerge } from "tailwind-merge";

interface SidebarProps {
  onDateChange: (date: Date) => void;
  selectedDate?: Date;
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  onDateChange,
  className,
  selectedDate,
}) => {
  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      onDateChange(date);
    }
  };

  return (
    <div className={twMerge("sidebar p-4 bg-white h-full", className)}>
      <h2 className="text-xl font-semibold mb-4">Evenements</h2>
      <DatePicker onDateChange={handleDateChange} selectedDate={selectedDate} />
      <div className="mt-6"></div>
    </div>
  );
};

export default Sidebar;
