"use client";

import React, { useRef, useState } from "react";
import { Edit, Trash, X } from "lucide-react";
import { Event } from "@generatedTypes";
import { useEventContext } from "@/contexts/EventContext";
import { Avatar } from "@/components/ui/avatar";

const EventPopover: React.FC<{
  event: Event;
  onClose: () => void;
  handleDelete: () => void;
  handleEdit: () => void;
}> = ({ event, onClose, handleDelete, handleEdit }) => {
  const { handleUpdateEvent } = useEventContext();
  const { status } = event;
  const handleStatusChange = async (newStatus: "YES" | "NO" | "MAYBE") => {
    try {
      const clientParticipant = event.participants?.find(
        (p) => p.role === "client"
      );
      if (!clientParticipant) return;

      await handleUpdateEvent(event.id, {
        title: event.title,
        start: event.start,
        end: event.end,
        description: event.description,
        clientId: clientParticipant.id,
        status: newStatus,
      });
      onClose();
    } catch (error) {
      console.error("Error updating event status:", error);
    }
  };

  const buttonStyle = "rounded-full border-2 px-3 overflow-hidden";
  return (
    <div className="flex-1 flex flex-col">
      <div className="px-4 py-2 flex gap-2 items-center justify-between border-b">
        <div className="flex gap-4 items-center">
          <Edit
            className="w-[18px] h-[18px] cursor-pointer"
            onClick={handleEdit}
          />
          <Trash
            className="w-[18px] h-[18px] cursor-pointer"
            onClick={handleDelete}
          />
        </div>
        <X className="w-[18px] h-[18px] cursor-pointer" onClick={onClose} />
      </div>
      <div className="flex-1 flex flex-col p-4">
        <h3 className="text-xl font-bold">{event?.title}</h3>
        <p className="text-lg text-gray-500 mb-2 text-wrap break-words flex-1">
          {event?.description}
        </p>
        <div className="mb-4">
          <h4 className="font-medium">Participants</h4>
          {event?.participants?.map((p) => (
            <div key={p.id} className="flex gap-2 items-center mt-2">
              <Avatar
                style={{
                  width: "2rem",
                  height: "2rem",
                }}
                src={p.picture}
                firstName={p.firstname}
                lastName={p.lastname}
              />

              <p key={p.id}>
                {p.firstname} {p.lastname}
              </p>
            </div>
          ))}
        </div>
        <div>
          <h4 className="font-medium mb-2">Are you going?</h4>
          <div className="flex space-x-2">
            <button
              className={`${buttonStyle} border-blue-500 text-blue-500 ${status === "YES" && "bg-blue-500 text-white"}`}
              onClick={() => handleStatusChange("YES")}
            >
              Yes
            </button>
            <button
              className={`${buttonStyle} border-red-500 text-red-500 ${status === "NO" && "bg-red-500 text-white"}`}
              onClick={() => handleStatusChange("NO")}
            >
              No
            </button>
            <button
              className={`${buttonStyle} border-[orange] text-${status === "MAYBE" ? "white" : "[orange]"} ${status === "MAYBE" && "bg-[orange]"}`}
              onClick={() => handleStatusChange("MAYBE")}
            >
              Maybe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventPopover;
