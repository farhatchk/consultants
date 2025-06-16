"use client";

"use client";

import React from "react";
import { CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { ChevronLeft, ChevronRight, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Avatar } from "../ui/avatar";

interface headerProps {
  navigateWeek: (direction: "prev" | "next") => void;
  currentWeekStart: Date;
  currentWeekEnd: Date;
  selectedDate: Date;
  jumpToDate: (date: Date | undefined) => void;
}

function header({
  navigateWeek,
  currentWeekStart,
  currentWeekEnd,
  selectedDate,
  jumpToDate,
}: headerProps) {
  return (
    <CardHeader>
      <div className="flex-1 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateWeek("prev")}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="min-w-[200px] justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(currentWeekStart, "MMM dd")} -{" "}
                {format(currentWeekEnd, "MMM dd, yyyy")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={jumpToDate}
              />
            </PopoverContent>
          </Popover>
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateWeek("next")}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </CardHeader>
  );
}

export default header;
