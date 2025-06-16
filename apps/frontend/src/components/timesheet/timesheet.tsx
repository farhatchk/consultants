import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { Card, CardContent } from "@/components/ui/card";
import {
  startOfWeek,
  endOfWeek,
  addWeeks,
  isSameDay,
  format,
  addDays,
  parseISO,
} from "date-fns";
import Header from "./TimesheetHeader";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { isHoliday, isWeekend } from "@/utils/holidays";
import { useFilterEvents } from "../../../packages/graphql/event/useFilterEvents";
import { Button } from "@/components/ui/button";

interface Task {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  status: "completed" | "in-progress" | "overdue";
}

interface DayData {
  date: Date;
  tasks: Task[];
  status: "working" | "holiday" | "day-off" | "weekend";
  holidayName?: string;
}

interface EnhancedEmployeeTimesheetProps {
  employeeId: string;
}

const EnhancedEmployeeTimesheet: React.FC<EnhancedEmployeeTimesheetProps> = ({
  employeeId,
}) => {
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(
    startOfWeek(new Date())
  );
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [expandedDay, setExpandedDay] = useState<DayData | null>(null);

  const currentWeekEnd = endOfWeek(currentWeekStart);
  const { events, loading, error } = useFilterEvents({
    filter: {
      startDate: currentWeekStart,
      endDate: currentWeekEnd,
      type: "timesheet",
      userId: employeeId,
    },
  });

  const generateWeekData = (): DayData[] => {
    return Array.from({ length: 7 }).map((_, index) => {
      const date = addDays(currentWeekStart, index);
      const holiday = isHoliday(date);
      const weekend = isWeekend(date);

      let status: DayData["status"] = "working";
      if (holiday) {
        status = "holiday";
      } else if (weekend) {
        status = "weekend";
      }

      // Filter events for this day
      const dayEvents =
        events?.filter((event) => isSameDay(parseISO(event.start), date)) || [];

      return {
        date,
        tasks: dayEvents.map((event) => ({
          id: event.id,
          name: event.title,
          startTime: event.start,
          endTime: event.end,
          status: event.status as Task["status"],
        })),
        status,
        holidayName: holiday?.name,
      };
    });
  };

  const currentWeekData = generateWeekData();

  const navigateWeek = (direction: "prev" | "next") => {
    const newWeekStart = addWeeks(
      currentWeekStart,
      direction === "next" ? 1 : -1
    );
    setCurrentWeekStart(newWeekStart);
    setSelectedDate(newWeekStart);
  };

  const jumpToDate = (date: Date | undefined) => {
    if (date) {
      const weekStart = startOfWeek(date);
      setSelectedDate(date);
      setCurrentWeekStart(weekStart);
    }
  };

  const handleDayClick = (day: DayData) => {
    setExpandedDay(day);
  };

  const closeModal = () => {
    setExpandedDay(null);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <Card className="w-full">
      <Header
        navigateWeek={navigateWeek}
        currentWeekStart={currentWeekStart}
        currentWeekEnd={currentWeekEnd}
        selectedDate={selectedDate}
        jumpToDate={jumpToDate}
      />
      <CardContent>
        <div className="grid grid-cols-7 gap-1">
          {currentWeekData.map((day, index) => (
            <div
              key={index}
              className={`border rounded p-1 ${
                day.status === "working"
                  ? "bg-white"
                  : day.status === "holiday"
                    ? "bg-purple-100"
                    : day.status === "day-off"
                      ? "bg-red-100"
                      : "bg-gray-100"
              } cursor-pointer transition-colors hover:border-primary`}
              onClick={() => handleDayClick(day)}
            >
              <div className="text-sm font-medium mb-1">
                {format(day.date, "MMM dd")}
              </div>
              {day?.holidayName}
              <div className="flex-1 flex items-center justify-between">
                <div className="text-xs text-gray-500 mb-1">
                  {day.tasks
                    .reduce((total, task) => {
                      const start = new Date(task.startTime);
                      const end = new Date(task.endTime);
                      const hours =
                        (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                      return total + hours;
                    }, 0)
                    .toFixed(1)}{" "}
                  hrs/8
                </div>
                <div className="text-xs text-gray-500 mb-1">
                  {(
                    (day.tasks.reduce((total, task) => {
                      const start = new Date(task.startTime);
                      const end = new Date(task.endTime);
                      const hours =
                        (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                      return total + hours;
                    }, 0) /
                      8) *
                    100
                  ).toFixed(0)}
                  %
                </div>
              </div>
              <div className="h-32">
                {day.tasks.map((task, taskIndex) => (
                  <div
                    key={taskIndex}
                    className={`text-xs p-1 mb-1 rounded bg-green-200`}
                  >
                    {task.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      {expandedDay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-5xl h-[90vh] mx-4">
            <div className="p-4 border-b">
              <h2 className="text-xl font-semibold">
                Day View - {format(expandedDay.date, "MMMM dd, yyyy")}
              </h2>
            </div>

            <div className="p-4 h-[calc(90vh-120px)]">
              <FullCalendar
                plugins={[timeGridPlugin]}
                initialView="timeGridDay"
                initialDate={expandedDay.date}
                allDaySlot={false}
                headerToolbar={false}
                events={expandedDay.tasks.map((task) => ({
                  title: task.name,
                  start: task.startTime,
                  end: task.endTime,
                }))}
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
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default EnhancedEmployeeTimesheet;
