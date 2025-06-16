"use client";

import * as React from "react";
import { DayPicker, DayPickerSingleProps, PropsSingle } from "react-day-picker";
import "react-day-picker/style.css";
import { twMerge } from "tailwind-merge";
import {
  format,
  setHours,
  setMinutes,
  setSeconds,
  setMilliseconds,
  Locale,
  isBefore,
} from "date-fns";
import { fr } from "date-fns/locale";

export interface CalendarProps extends Partial<PropsSingle> {
  withTime?: boolean;
  onSelect?: (date: Date | undefined) => void;
  className?: string;
  classNames?: Record<string, string>;
  numberOfMonths?: number;
  locale?: Partial<Locale>;
  minDate?: Date;
  disabled?: boolean;
  navigationMode?: "arrows" | "dropdown" | "both";
  fromYear?: number;
  toYear?: number;
}

function Calendar({
  className,
  classNames,
  withTime = false,
  selected,
  onSelect,
  numberOfMonths = 1,
  locale = fr,
  minDate,
  disabled = false,
  navigationMode = "dropdown",
  fromYear = 1900,
  toYear = 2100,
  ...props
}: CalendarProps) {
  const [selectedHour, setSelectedHour] = React.useState<number | null>(
    selected instanceof Date ? selected.getHours() : null
  );

  const hours = React.useMemo(
    () => Array.from({ length: 24 }, (_, i) => i),
    []
  );

  const handleDaySelect = (day: Date | undefined) => {
    if (!day || disabled) {
      onSelect?.(undefined);
      return;
    }

    // Check if selected date is before minDate
    if (minDate && isBefore(day, minDate)) {
      return;
    }

    if (withTime && selectedHour !== null) {
      const dateWithHour = setHours(
        setMinutes(setSeconds(setMilliseconds(day, 0), 0), 0),
        selectedHour
      );
      onSelect?.(dateWithHour);
    } else {
      const dateWithoutTime = setHours(
        setMinutes(setSeconds(setMilliseconds(day, 0), 0), 0),
        0
      );
      onSelect?.(dateWithoutTime);
    }
  };

  const handleHourSelect = (hour: number) => {
    if (disabled) return;

    // If the selected date is today, check if the hour is in the past
    if (selected instanceof Date && isSameDay(selected, new Date())) {
      const now = new Date();
      const selectedTime = new Date(selected);
      selectedTime.setHours(hour, 0, 0, 0);

      if (isBefore(selectedTime, now)) {
        return;
      }
    }

    setSelectedHour(hour);
    if (selected instanceof Date) {
      const dateWithNewHour = setHours(
        setMinutes(setSeconds(setMilliseconds(selected, 0), 0), 0),
        hour
      );

      // Check if new hour would make the date before minDate
      if (minDate && isBefore(dateWithNewHour, minDate)) {
        return;
      }

      onSelect?.(dateWithNewHour);
    }
  };

  // Function to disable dates before minDate
  const disabledDays = React.useMemo(() => {
    if (!minDate) return undefined;
    return [{ before: minDate }];
  }, [minDate]);

  return (
    <div className="flex rounded-lg">
      {withTime && (
        <div className="border-r border-border w-20 py-3 h-[300px] overflow-y-auto">
          <div className="space-y-1 px-1.5">
            {hours.map((hour) => {
              const isDisabledHour =
                minDate &&
                selected &&
                isBefore(setHours(new Date(selected), hour), minDate);

              // If the selected date is today, disable past hours
              const isPastHour =
                selected instanceof Date &&
                isSameDay(selected, new Date()) &&
                isBefore(
                  setHours(
                    setMinutes(
                      setSeconds(setMilliseconds(new Date(selected), 0), 0),
                      0
                    ),
                    hour
                  ),
                  new Date()
                );

              return (
                <button
                  key={hour}
                  onClick={() => handleHourSelect(hour)}
                  disabled={disabled || isDisabledHour || isPastHour}
                  className={twMerge(
                    "w-full text-sm rounded px-2 py-1 text-center",
                    selectedHour === hour && "bg-black text-white",
                    (disabled || isDisabledHour || isPastHour) &&
                      "opacity-50 cursor-not-allowed"
                  )}
                >
                  {format(
                    setHours(
                      setMinutes(
                        setSeconds(setMilliseconds(new Date(), 0), 0),
                        0
                      ),
                      hour
                    ),
                    "HH:mm"
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <DayPicker
        mode="single"
        hideNavigation={navigationMode === "dropdown"}
        selected={selected}
        onSelect={handleDaySelect}
        numberOfMonths={numberOfMonths}
        locale={locale}
        showOutsideDays
        disabled={disabled || disabledDays}
        fromYear={fromYear}
        toYear={toYear}
        className={twMerge("p-3", className)}
        classNames={{
          chevron: "fill-black",
          selected:
            "bg-white rounded-full text-[#3788d8] border-2 border-[#3788d8] font-bold italic overflow-hidden absolute",
          day: "p-0 m-0",
          today: "font-bold text-black",
          outside: "text-black/50 p-0",
          ...classNames,
        }}
        captionLayout={navigationMode === "arrows" ? "label" : "dropdown"}
        {...props}
      />
    </div>
  );
}

// Helper function to check if two dates are on the same day
function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

Calendar.displayName = "Calendar";

export { Calendar };
