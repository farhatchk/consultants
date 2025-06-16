"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, User } from "lucide-react";
import { InboxList } from "./components/InboxList";
import { InboxHeader } from "./components/InboxHeader";
import { MessageList } from "./components/MessageList";
import { MessageInput } from "./components/MessageInput";
import { useInbox } from "@/contexts/InboxContext";
import type { Inbox, Message, UserType } from "@generatedTypes";
import { useMemo } from "react";

export function InboxPage() {
  const {
    inboxes,
    selectedInbox,
    messages,
    loading,
    error,
    selectInbox,
    currentUserId,
  } = useInbox();

  return (
    <div className="flex h-full bg-gray-100 gap-2">
      <div className="w-80 flex flex-col bg-white rounded-lg overflow-hidden shadow-sm">
        <InboxHeader />
        <InboxList
          inboxes={inboxes}
          selectedInbox={selectedInbox}
          onSelectInbox={selectInbox}
        />
      </div>
      <div className="flex-1 flex flex-col bg-white rounded-lg overflow-hidden shadow-sm">
        {selectedInbox ? (
          <div className="h-full flex flex-col">
            <div className="flex-none border-b p-4">
              <h2 className="font-semibold">
                {selectedInbox.title || "Untitled Chat"}
              </h2>
              {selectedInbox.isGroup && (
                <p className="text-sm text-gray-500">
                  {selectedInbox.members?.length || 0} members
                </p>
              )}
            </div>
            <div className="flex-1 min-h-0">
              <MessageList
                messages={messages}
                currentUserId={currentUserId as string}
                onLoadMore={() => {}}
              />
            </div>
            <div className="flex-none">
              <MessageInput />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            Select a conversation to start messaging
          </div>
        )}
      </div>
    </div>
  );
}
