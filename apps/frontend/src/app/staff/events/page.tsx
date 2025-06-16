"use client";

import React from "react";
import { EventProvider } from "@/contexts/EventContext";
import FullCalendarComponent from "@/components/calendar/ImprovedCalendar";

const Page: React.FC = () => {
  return (
    <EventProvider>
      <div>
        <FullCalendarComponent />
      </div>
    </EventProvider>
  );
};

export default Page;
