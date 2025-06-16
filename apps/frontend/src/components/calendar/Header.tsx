"use strict";

import React from "react";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "moment/locale/fr";

moment.locale("fr");

interface HeaderProps {
  view: {
    name: string;
    value: "dayGridMonth" | "timeGridWeek" | "timeGridDay";
  };
  currentDate: Date;
  handleNavigate: (direction: "TODAY" | "PREV" | "NEXT") => void;
}

function Header({ view, currentDate, handleNavigate }: HeaderProps) {
  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleNavigate("TODAY")}
      >
        Today
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleNavigate("PREV")}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleNavigate("NEXT")}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
      <h2 className="text-xl font-semibold text-gray-800">
        {view.value === "dayGridMonth"
          ? moment(currentDate).locale("fr").format("MMMM YYYY")
          : moment(currentDate).locale("fr").format("MMMM D, YYYY")}
      </h2>
    </div>
  );
}

export default Header;
