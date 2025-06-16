"use client";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useFilterTasks } from "@consultant/operations/task/useFilterTasks";
import { useFilterEvents } from "@consultant/operations/event/useFilterEvents";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";
import { EventProvider, useEventContext } from "@/contexts/EventContext";
import { Button } from "@/components/ui/button";
import { FileText, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { DailyReportModal } from "./components/DailyReportModal";
import { EntryFormModal } from "./components/EntryFormModal";
import { UpcomingEventCard } from "./components/UpcomingEventCard";
import { ActiveClientsCard } from "./components/ActiveClientsCard";
import { TasksCard } from "./components/TasksCard";
import { DateSelectArg } from "@fullcalendar/core";
import { CreateEventInput } from "@generatedTypes";
import { redirect } from "next/navigation";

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

interface EntryFormData {
  title: string;
  description: string;
  startTime: string;
  durationInHours: number;
  linkedTaskId: string;
}

function StaffDashboardContent() {
  const router = useRouter();
  const { handleAddEvent, timesheets, timesheetsLoading } = useEventContext();
  const [showDailyReport, setShowDailyReport] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [dailyWorkEntries, setDailyWorkEntries] = useState<DailyWorkEntry[]>(
    []
  );
  // const [isViewMode, setIsViewMode] = useState(false);
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [newEntry, setNewEntry] = useState<EntryFormData>({
    title: "",
    description: "",
    startTime: new Date().toISOString(),
    durationInHours: 1,
    linkedTaskId: "",
  });

  const isViewMode = false;

  useEffect(() => {
    if (!timesheetsLoading && timesheets.length > 0) {
      const existingEntries: DailyWorkEntry[] = timesheets.map((event) => ({
        id: event.id,
        title: event.title,
        description: event.description || "",
        startTime: event.start,
        endTime: event.end,
        date: event.start,
        durationInHours:
          (new Date(event.end).getTime() - new Date(event.start).getTime()) /
          (1000 * 60 * 60),
      }));
      setDailyWorkEntries(existingEntries);
      // setIsViewMode(true);
    }
  }, [timesheets, timesheetsLoading]);

  const {
    tasks,
    loading: tasksLoading,
    error: tasksError,
  } = useFilterTasks({
    filter: { status: "in-progress" },
  });

  const {
    events,
    loading: eventsLoading,
    error: eventsError,
  } = useFilterEvents({
    filter: {
      status: "UPCOMING",
      type: "regular",
    },
  });

  const {
    clients,
    loading: clientsLoading,
    error: clientsError,
  } = useGetMyClient();

  const earliestEvent =
    events && events.length > 0
      ? events.reduce(
          (earliest, current) =>
            new Date(current.start) < new Date(earliest.start)
              ? current
              : earliest,
          events[0]
        )
      : null;

  const handleDateSelect = (info: DateSelectArg) => {
    if (isViewMode) return;
    setNewEntry({
      title: "",
      description: "",
      startTime: info.startStr,
      durationInHours:
        (new Date(info.endStr).getTime() - new Date(info.startStr).getTime()) /
        (1000 * 60 * 60),
      linkedTaskId: "",
    });
    setShowEntryForm(true);
  };

  const handleAddEntry = () => {
    if (!newEntry.title) return;

    const entry: DailyWorkEntry = {
      id: Date.now().toString(),
      ...newEntry,
      endTime: new Date(
        new Date(newEntry.startTime).getTime() +
          newEntry.durationInHours * 60 * 60 * 1000
      ).toISOString(),
      date: selectedDate.toISOString(),
    };

    setDailyWorkEntries([...dailyWorkEntries, entry]);
    setShowEntryForm(false);
  };

  const handleSaveDay = async () => {
    for (const entry of dailyWorkEntries) {
      const eventInput: CreateEventInput = {
        title: entry.title,
        description: entry.description,
        start: new Date(entry.startTime),
        end: new Date(entry.endTime),
        type: "timesheet",
        status: "YES",
      };
      await handleAddEvent(eventInput);
    }

    setDailyWorkEntries([]);
    setShowDailyReport(false);
    // setIsViewMode(true);
  };

  const handleOpenReport = () => {
    setShowDailyReport(true);
  };

  const handleStartNewReport = () => {
    setSelectedDate(new Date());
    setDailyWorkEntries([]);
    setShowDailyReport(true);
    // setIsViewMode(false);
  };

  if (tasksLoading || eventsLoading || clientsLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (tasksError || eventsError || clientsError) {
    return (
      <div className="h-full flex items-center justify-center text-red-500">
        Error:{" "}
        {tasksError?.message || eventsError?.message || clientsError?.message}
      </div>
    );
  }

  return (
    <div>
      <main className="flex-1 container mx-auto p-4 md:p-6 space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Staff Dashboard</h1>
          {/* {isViewMode ? (
            <Button onClick={handleOpenReport}>
              <FileText className="w-4 h-4 mr-2" />
              View Report
            </Button>
          ) : (
            <Button onClick={handleStartNewReport}>
              <FileText className="w-4 h-4 mr-2" />
              New Daily Report
            </Button>
          )} */}
          <Button onClick={handleOpenReport}>
            <FileText className="w-4 h-4 mr-2" />
            View Report
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <UpcomingEventCard event={earliestEvent} />
          <ActiveClientsCard
            clients={clients || []}
            onManageClients={() => router.push("/staff/clients")}
          />
        </div>

        <TasksCard
          tasks={tasks || []}
          onViewAllTasks={() => router.push("/staff/tasks")}
        />
      </main>

      <DailyReportModal
        isOpen={showDailyReport}
        onOpenChange={setShowDailyReport}
        selectedDate={selectedDate}
        isViewMode={isViewMode}
        dailyWorkEntries={dailyWorkEntries}
        onDateSelect={handleDateSelect}
        onSaveDay={handleSaveDay}
      />

      <EntryFormModal
        isOpen={showEntryForm}
        onOpenChange={setShowEntryForm}
        entry={newEntry}
        onEntryChange={setNewEntry}
        onAddEntry={handleAddEntry}
        tasks={tasks || []}
      />
    </div>
  );
}

export default function StaffDashboardPage() {
  return (
    <EventProvider>
      <StaffDashboardContent />
    </EventProvider>
  );
}
