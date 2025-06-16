import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { MessageItem } from "./MessageItem";
import type { Message, UserType } from "@generatedTypes";
import { useEffect, useRef, memo, useState } from "react";
import { ChevronDown } from "lucide-react";

export type { Message };

interface MessageListProps {
  messages: Message[];
  currentUserId: string;
  onLoadMore: () => void;
}

// Memoize the MessageItem component to prevent unnecessary re-renders
const MemoizedMessageItem = memo(MessageItem);

export function MessageList({
  messages,
  currentUserId,
  onLoadMore,
}: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showNewMessageButton, setShowNewMessageButton] = useState(false);
  const lastMessageCount = useRef(messages.length);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
          setShowNewMessageButton(false);
        }
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length]);

  // Handle new message scroll behavior
  useEffect(() => {
    if (scrollRef.current && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      const isCurrentUserMessage = lastMessage.senderId === currentUserId;
      const isNearBottom =
        scrollRef.current.scrollHeight - scrollRef.current.scrollTop <=
        scrollRef.current.clientHeight + 100;

      // Auto-scroll if it's the current user's message or if we're already near bottom
      if (isCurrentUserMessage || isNearBottom) {
        scrollToBottom();
      }
      // Show button if new messages arrived and we're not at bottom
      else if (messages.length > lastMessageCount.current && !isNearBottom) {
        setShowNewMessageButton(true);
      }
    }
    lastMessageCount.current = messages.length;
  }, [messages, currentUserId]);

  return (
    <div className="relative flex-1 h-full flex flex-col">
      <ScrollArea ref={scrollRef} className="flex-1">
        <div className="p-4 space-y-4">
          {/* Load More Button */}
          {messages.length > 0 && (
            <div className="flex justify-center">
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-gray-50"
                onClick={onLoadMore}
              >
                Load more messages
              </Button>
            </div>
          )}

          {messages.map((message, index) => (
            <MemoizedMessageItem
              key={message.id}
              message={message}
              currentUserId={currentUserId}
              sender={message?.sender as UserType}
            />
          ))}
        </div>
      </ScrollArea>

      {/* New Message Button */}
      {showNewMessageButton && (
        <Button
          onClick={scrollToBottom}
          className="absolute bottom-4 right-4 rounded-full shadow-lg hover:scale-105 transition-transform"
          size="sm"
        >
          <ChevronDown className="h-4 w-4 mr-1" />
          New Message
        </Button>
      )}
    </div>
  );
}
