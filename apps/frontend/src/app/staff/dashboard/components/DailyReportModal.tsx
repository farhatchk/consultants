import { Button } from "@/components/ui/button";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { DateSelectArg } from "@fullcalendar/core";
import { useRef, useEffect } from "react";

interface DailyWorkEntry {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  date: string;
  durationInHours: number;
  linkedTaskId?: string;
}

interface DailyReportModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  selectedDate: Date;
  isViewMode: boolean;
  dailyWorkEntries: DailyWorkEntry[];
  onDateSelect: (info: DateSelectArg) => void;
  onSaveDay: () => void;
}

export function DailyReportModal({
  isOpen,
  onOpenChange,
  selectedDate,
  isViewMode,
  dailyWorkEntries,
  onDateSelect,
  onSaveDay,
}: DailyReportModalProps) {
  const calendarRef = useRef<FullCalendar>(null);

  useEffect(() => {
    if (isOpen && calendarRef.current) {
      const calendar = calendarRef.current.getApi();
      calendar.updateSize();
    }
  }, [isOpen, dailyWorkEntries]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/50"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-5xl h-[90vh] mx-4">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold">
            Daily Timesheet –{" "}
            {selectedDate.toLocaleDateString("fr-FR", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </h2>
        </div>

        <div className="p-4 h-[calc(90vh-120px)]">
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="timeGridDay"
            initialDate={selectedDate}
            headerToolbar={false}
            locale={"fr"}
            slotDuration="01:00:00"
            editable={!isViewMode}
            selectable={!isViewMode}
            events={dailyWorkEntries.map((entry) => ({
              id: entry.id,
              title: entry.title,
              start: entry.startTime,
              end: entry.endTime,
            }))}
            select={onDateSelect}
            dayMaxEvents
            expandRows
            weekends
            height="100%"
            windowResizeDelay={100}
            allDaySlot={false}
            dayCellDidMount={(args) => {
              if (args.date.toDateString() === new Date().toDateString()) {
                args.el.style.backgroundColor = "#f3f4f6";
                args.el.style.color = "#111827";
              }
            }}
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            {!isViewMode && <Button onClick={onSaveDay}>Save Day</Button>}
          </div>
        </div>
      </div>
    </div>
  );
}
