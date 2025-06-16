import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Users, User } from "lucide-react";
import type { Inbox } from "@generatedTypes";
import Dayjs from "dayjs";

interface InboxListProps {
  inboxes: Inbox[];
  selectedInbox: Inbox | null;
  onSelectInbox: (inbox: Inbox) => void;
}

export function InboxList({
  inboxes,
  selectedInbox,
  onSelectInbox,
}: InboxListProps) {
  return (
    <ScrollArea className="flex-1">
      <div className="p-2">
        {inboxes.map((inbox) => (
          <div
            key={inbox.id}
            className={`p-3 rounded-lg cursor-pointer mb-1 transition-colors ${
              selectedInbox?.id === inbox.id
                ? "bg-blue-50 border border-blue-200"
                : "hover:bg-gray-50"
            }`}
            onClick={() => onSelectInbox(inbox)}
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={inbox.image || "/placeholder.svg"} />
                <AvatarFallback>
                  {inbox.isGroup ? (
                    <Users className="h-5 w-5" />
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-sm truncate">
                    {inbox.title || "Untitled Chat"}
                  </h3>
                  {inbox.isGroup && (
                    <Badge variant="secondary" className="text-xs">
                      <Users className="h-3 w-3 mr-1" />
                      Group
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-gray-500 truncate">
                  {inbox.lastMessage || "No messages yet"}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-400">
                    {inbox.lastMessageDate
                      ? Dayjs(new Date(inbox.lastMessageDate)).format(
                          "DD/MM/YYYY HH:mm"
                        )
                      : Dayjs(new Date(inbox.updatedAt)).format(
                          "DD/MM/YYYY HH:mm"
                        )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
