"use client";

import React, { useRef, useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useEventContext } from "@/contexts/EventContext";
import Sidebar from "./Sidebar";
import Header from "./Header";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Plus } from "lucide-react";
import Popover from "../ui/customPopover";
import EventPopover from "./EventDetails";
import { Modal } from "../ui/modal";
import EventModal from "./EventModal";
import { Event, UserType } from "@generatedTypes";
import dayjs from "dayjs";
import { EventClickArg } from "@fullcalendar/core";

interface ISubmit extends Event {
  client: UserType;
}

const FullCalendarComponent: React.FC = () => {
  const calendarRef = useRef<FullCalendar>(null);
  const {
    events,
    handleEventDrop,
    handleEventResize,
    handleDelete,
    handleAddEvent,
    handleUpdateEvent,
    setDateRange,
  } = useEventContext();

  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [editMode, setEditMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = React.useState<{
    name: string;
    value: "dayGridMonth" | "timeGridWeek" | "timeGridDay";
  }>({
    name: "Semaine",
    value: "timeGridWeek",
  });
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null);

  const handleNavigate = (direction: "TODAY" | "PREV" | "NEXT") => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      if (direction === "TODAY") calendarApi.today();
      else if (direction === "PREV") calendarApi.prev();
      else if (direction === "NEXT") calendarApi.next();
      setCurrentDate(calendarApi.getDate());
      updateDateRange(calendarApi.getDate());
    }
  };

  useEffect(() => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.changeView(view.value);
      updateDateRange(calendarApi.getDate());
    }
  }, [view]);

  // Function to update date range based on current view
  const updateDateRange = (date: Date) => {
    const calendarApi = calendarRef.current?.getApi();
    if (!calendarApi) return;

    let startDate: Date;
    let endDate: Date;

    if (view.value === "dayGridMonth") {
      // For month view, get the first and last day of the month
      startDate = dayjs(date).startOf("month").toDate();
      endDate = dayjs(date).endOf("month").add(1, "day").toDate();
    } else if (view.value === "timeGridWeek") {
      // For week view, get the first and last day of the week
      startDate = dayjs(date).startOf("week").toDate();
      endDate = dayjs(date).endOf("week").add(1, "day").toDate();
    } else {
      // For day view, get the start and end of the day
      startDate = dayjs(date).startOf("day").toDate();
      endDate = dayjs(date).endOf("day").add(1, "day").toDate();
    }

    setDateRange(startDate, endDate);
  };

  // Update date range when the calendar view changes
  useEffect(() => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.on("datesSet", () => {
        updateDateRange(calendarApi.getDate());
      });
    }
  }, []);

  const handleEventClick = (clickInfo: EventClickArg) => {
    setSelectedEvent({
      ...clickInfo.event.extendedProps,
      id: clickInfo.event.id,
      title: clickInfo.event.title,
      start: dayjs(clickInfo.event.start).toDate(),
      end: dayjs(clickInfo.event.end).toDate(),
      type: "regular",
    });
    setAnchorElement(clickInfo.el);
  };

  const handleOpen = () => {
    const now = new Date();
    const defaultStartDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      now.getHours(),
      0,
      0,
      0
    );
    setSelectedEvent({
      id: "",
      title: "",
      start: defaultStartDate,
      end: new Date(defaultStartDate.getTime() + 60 * 60 * 1000),
      type: "regular",
    });
    setIsOpen(true);
    setEditMode(false);
  };

  const handleDeleteEvent = (event: Event) => {
    handleDelete(event);
    setAnchorElement(null);
  };

  const handleDateSelect = (selectInfo: {
    startStr: string;
    endStr: string;
  }) => {
    // Round dates to the nearest hour, removing minutes and seconds
    const startDate = dayjs(selectInfo.startStr).startOf("hour").toDate();
    const endDate = dayjs(selectInfo.endStr).startOf("hour").toDate();

    setSelectedEvent({
      id: "",
      title: "",
      start: startDate,
      end: endDate,
      type: "regular",
    });
    setIsOpen(true);
    setEditMode(false);
  };

  const handleSubmit = (data: ISubmit) => {
    const { client, ...rest } = data;
    if (editMode) {
      handleUpdateEvent(selectedEvent?.id ?? "", {
        ...rest,
        clientId: client.id,
      });
    } else {
      handleAddEvent({
        ...rest,
        clientId: client.id,
      });
    }
    setIsOpen(false);
  };
  const formProps = {
    defaultValues: {
      title: selectedEvent?.title ?? "",
      description: selectedEvent?.description ?? "",
      start: selectedEvent?.start ?? dayjs().startOf("hour").toDate(),
      end:
        selectedEvent?.end ?? dayjs().startOf("hour").add(1, "hour").toDate(),
      client: selectedEvent?.participants?.find((p) => p.role === "client"),
    } as Partial<Event>,
  };
  return (
    <div className="flex w-full relative">
      <Button
        className="absolute bottom-0 right-4 bg-black min-h-[3rem] min-w-[3rem] z-10 hover:bg-black/90"
        onClick={handleOpen}
      >
        <Plus />
      </Button>
      <Sidebar
        onDateChange={(date) => {
          const calendarApi = calendarRef.current?.getApi();
          if (calendarApi) calendarApi.gotoDate(date);
          setCurrentDate(date);
        }}
        selectedDate={currentDate}
      />
      <div className="flex-1 p-4">
        <div className="flex justify-between items-center mb-4">
          <Header
            view={view}
            currentDate={currentDate}
            handleNavigate={handleNavigate}
          />
          <div className="flex items-center space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  {view.name}
                  <MoreHorizontal className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem
                  onSelect={() =>
                    setView({ name: "Mois", value: "dayGridMonth" })
                  }
                >
                  Mois
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() =>
                    setView({ name: "Semaine", value: "timeGridWeek" })
                  }
                >
                  Semaine
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() =>
                    setView({ name: "Jour", value: "timeGridDay" })
                  }
                >
                  Jour
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={view.value}
          initialDate={currentDate}
          editable
          headerToolbar={false}
          firstDay={1}
          locale={"fr"}
          slotDuration="01:00:00"
          selectable
          events={events}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          eventResize={handleEventResize}
          dayMaxEvents
          expandRows
          weekends
          height="calc(100vh - 12rem)"
          allDaySlot={false}
          dayCellDidMount={(args) => {
            if (args.date.toDateString() === new Date().toDateString()) {
              args.el.style.backgroundColor = "#f3f4f6";
              args.el.style.color = "#111827";
            }
          }}
        />
      </div>
      <Popover
        open={!!anchorElement}
        anchor={anchorElement}
        position="right-end"
        className="w-[14rem] p-0 overflow-hidden"
        onOpenChange={(open) => {
          if (!open) {
            setAnchorElement(null);
          }
        }}
      >
        <EventPopover
          event={selectedEvent as Event}
          onClose={() => {
            setAnchorElement(null);
          }}
          handleEdit={() => {
            setIsOpen(true);
            setEditMode(true);
            setAnchorElement(null);
          }}
          handleDelete={() => {
            handleDeleteEvent(selectedEvent as Event);
          }}
        />
      </Popover>
      <Modal
        title={editMode ? "Modifier un evenement" : "Ajouter un evenement"}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
        isForm
        formProps={formProps}
        isSlider
        className="w-[40rem] max-w-full"
      >
        <EventModal />
      </Modal>
    </div>
  );
};

export default FullCalendarComponent;
