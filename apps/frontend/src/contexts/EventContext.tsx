"use client";

import { EventResizeDoneArg } from "@fullcalendar/interaction/index.js";
import { EventDragStopArg } from "@fullcalendar/interaction";
import React, {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { useCreateEvent } from "@consultant/operations/event/useCreateEvent";
import { useDeleteEvent } from "@consultant/operations/event/useDeleteEvent";
import { useUpdateEvent } from "@consultant/operations/event/useUpdateEvent";
import { useFilterEvents } from "@consultant/operations/event/useFilterEvents";
import { CreateEventInput, Event } from "@generatedTypes";
import dayjs from "dayjs";

interface EventContextType {
  events: Event[];
  timesheets: Event[];
  timesheetsLoading: boolean;
  handleDelete: (clickInfo: Event) => void;
  handleEventDrop: (dropInfo: EventDragStopArg) => void;
  handleEventResize: (resizeInfo: EventResizeDoneArg) => void;
  handleAddEvent: (event: CreateEventInput) => void;
  handleUpdateEvent: (id: string, event: CreateEventInput) => void;
  setDateRange: (startDate: Date, endDate: Date) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [dateRange, setDateRange] = useState<{
    startDate: Date;
    endDate: Date;
  }>({
    startDate: dayjs().startOf("day").toDate(),
    endDate: dayjs().endOf("day").toDate(),
  });

  const { events, loading, error } = useFilterEvents({
    filter: {
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
      type: "regular",
    },
  });

  const { events: timesheets, loading: timesheetsLoading } = useFilterEvents({
    filter: {
      startDate: dayjs().startOf("day").toDate(),
      endDate: dayjs().endOf("day").add(1, "hour").toDate(),
      type: "timesheet",
    },
  });

  const { createEvent } = useCreateEvent({
    dateRange: {
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
    },
  });
  const { updateEvent } = useUpdateEvent({
    dateRange: {
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
    },
  });
  const { deleteEvent } = useDeleteEvent({
    dateRange: {
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
    },
  });

  const handleAddEvent = async (event: CreateEventInput) => {
    return await createEvent({
      variables: {
        data: {
          ...event,
          status: "maybe",
          type: event?.type || "regular",
        },
      },
    });
  };

  const handleUpdateEvent = async (id: string, event: CreateEventInput) => {
    try {
      await updateEvent({
        variables: {
          id: id,
          data: {
            title: event.title,
            description: event.description,
            start: event.start,
            end: event.end,
            clientId: event.clientId,
            status: event.status || "maybe",
            type: "regular",
          },
        },
      });
    } catch (error) {
      console.error("Error updating event:", error);
    }
  };

  const handleDelete = async (event: Event) => {
    if (
      confirm(`Are you sure you want to delete the event '${event.title}'?`)
    ) {
      try {
        await deleteEvent({
          variables: {
            id: event.id,
          },
        });
      } catch (error) {
        console.error("Error deleting event:", error);
      }
    }
  };

  const handleEventDrop = async (dropInfo: EventDragStopArg) => {
    const updatedEvent: Event = {
      id: dropInfo.event.id,
      title: dropInfo.event.title,
      start: dayjs(dropInfo.event.startStr).toDate(),
      end: dayjs(dropInfo.event.endStr).toDate(),
      type: "regular",
    };

    // Get the existing event from the cache to access participants
    const existingEvent = events?.find((event) => event.id === updatedEvent.id);
    if (!existingEvent || !existingEvent.participants) return;

    try {
      await handleUpdateEvent(updatedEvent.id, {
        title: updatedEvent.title,
        start: updatedEvent.start,
        end: updatedEvent.end,
        status: existingEvent.status || "maybe",
        description: existingEvent.description,
      });
    } catch (error) {
      console.error("Error updating event:", error);
    }
  };

  const handleEventResize = async (resizeInfo: EventResizeDoneArg) => {
    const updatedEvent: Event = {
      id: resizeInfo.event.id,
      title: resizeInfo.event.title,
      start: dayjs(resizeInfo.event.startStr).toDate(),
      end: dayjs(resizeInfo.event.endStr).toDate(),
      type: "regular",
    };

    // Get the existing event from the cache to access participants
    const existingEvent = events?.find((event) => event.id === updatedEvent.id);
    if (!existingEvent || !existingEvent.participants) return;

    try {
      await handleUpdateEvent(updatedEvent.id, {
        title: updatedEvent.title,
        start: updatedEvent.start,
        end: updatedEvent.end,
        status: existingEvent.status || "maybe",
        description: existingEvent.description,
      });
    } catch (error) {
      console.error("Error updating event:", error);
    }
  };

  const handleSetDateRange = (startDate: Date, endDate: Date) => {
    setDateRange({ startDate, endDate });
  };

  return (
    <EventContext.Provider
      value={{
        events: events || [],
        timesheets: timesheets || [],
        timesheetsLoading,
        handleDelete,
        handleEventDrop,
        handleEventResize,
        handleAddEvent,
        handleUpdateEvent,
        setDateRange: handleSetDateRange,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEventContext = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEventContext must be used within EventProvider");
  }
  return context;
};
