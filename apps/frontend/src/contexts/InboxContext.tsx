"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
  useMemo,
} from "react";
import type { Inbox, Message, UserType } from "@generatedTypes";
import { useGetInboxes } from "@/hooks/inbox/useGetInboxes";
import { useGetMessages } from "@/hooks/inbox/useGetMessages";
import { useInboxSubscriptions } from "@/hooks/inbox/useInboxSubscriptions";
import { useInboxMutations } from "@/hooks/inbox/useInboxMutations";
import { useAuth } from "./AuthContext";

interface InboxContextType {
  inboxes: Inbox[];
  selectedInbox: Inbox | null;
  messages: Message[];
  loading: boolean;
  error: Error | null;
  selectInbox: (inbox: Inbox) => void;
  sendMessage: (content: string, files: File[]) => Promise<void>;
  createInbox: (
    title: string,
    isGroup: boolean,
    isPublic: boolean,
    image?: string,
    members?: string[]
  ) => Promise<void>;
  currentUserId: string;
}

const InboxContext = createContext<InboxContextType | undefined>(undefined);

export function InboxProvider({ children }: { children: React.ReactNode }) {
  const [selectedInbox, setSelectedInbox] = useState<Inbox | null>(null);
  const [localMessages, setLocalMessages] = useState<Message[]>([]);
  const [localInboxes, setLocalInboxes] = useState<Inbox[]>([]);

  // Track optimistic messages separately
  const [optimisticMessages, setOptimisticMessages] = useState<Message[]>([]);

  // Refs to prevent unnecessary re-renders
  const inboxesInitialized = useRef(false);
  const currentInboxId = useRef<string | null>(null);

  const {
    inboxes: initialInboxes,
    loading: inboxesLoading,
    error: inboxesError,
  } = useGetInboxes();

  const {
    messages: initialMessages,
    loading: messagesLoading,
    error: messagesError,
  } = useGetMessages(selectedInbox?.id ?? "", 1, 20, {
    skip: !selectedInbox?.id,
  });

  const {
    sendMessage: sendMessageMutation,
    createInbox: createInboxMutation,
    sendingMessage,
    creatingInbox,
  } = useInboxMutations();

  // Helper function to sort inboxes
  const sortInboxes = useCallback((inboxes: Inbox[]) => {
    return [...inboxes].sort((a, b) => {
      const dateA = new Date(a.lastMessageDate || a.updatedAt).getTime();
      const dateB = new Date(b.lastMessageDate || b.updatedAt).getTime();
      return dateB - dateA;
    });
  }, []);

  // Initialize inboxes only once
  useEffect(() => {
    if (initialInboxes.length > 0 && !inboxesInitialized.current) {
      setLocalInboxes(sortInboxes(initialInboxes));
      inboxesInitialized.current = true;

      // Select first inbox if none selected
      if (!selectedInbox) {
        setSelectedInbox(initialInboxes[0]);
      }
    }
  }, [initialInboxes.length, selectedInbox, sortInboxes]);

  // Handle inbox selection change
  useEffect(() => {
    if (selectedInbox?.id !== currentInboxId.current) {
      currentInboxId.current = selectedInbox?.id || null;
      setLocalMessages([]);
      setOptimisticMessages([]); // Clear optimistic messages when switching
    }
  }, [selectedInbox?.id]);

  // Initialize messages for selected inbox
  useEffect(() => {
    if (selectedInbox?.id && initialMessages && initialMessages.length > 0) {
      setLocalMessages(initialMessages);
    }
  }, [selectedInbox?.id, initialMessages]);

  const handleInboxUpdate = useCallback(
    (updatedInbox: Inbox) => {
      setLocalInboxes((prevInboxes) => {
        const index = prevInboxes.findIndex(
          (inbox) => inbox.id === updatedInbox.id
        );
        let newInboxes;
        if (index === -1) {
          newInboxes = [...prevInboxes, updatedInbox];
        } else {
          newInboxes = [...prevInboxes];
          newInboxes[index] = updatedInbox;
        }
        return sortInboxes(newInboxes);
      });
    },
    [sortInboxes]
  );

  const handleNewMessage = useCallback(
    (newMessage: Message) => {
      setOptimisticMessages((prev) =>
        prev.filter(
          (msg) =>
            !msg.id.startsWith("temp-") || msg.content !== newMessage.content
        )
      );

      // Only add message if it belongs to the currently selected inbox
      if (newMessage.inboxId === selectedInbox?.id) {
        setLocalMessages((prevMessages) => {
          // Check if message already exists to prevent duplicates
          if (prevMessages.some((msg) => msg.id === newMessage.id)) {
            return prevMessages;
          }
          return [...prevMessages, newMessage];
        });
      }

      // Update inbox last message for all inboxes
      setLocalInboxes((prevInboxes) => {
        const updatedInboxes = prevInboxes.map((inbox) => {
          if (inbox.id === newMessage.inboxId) {
            return {
              ...inbox,
              lastMessage: newMessage.content,
              lastMessageDate: newMessage.createdAt,
              updatedAt: newMessage.createdAt,
            };
          }
          return inbox;
        });
        return sortInboxes(updatedInboxes);
      });
    },
    [selectedInbox?.id, sortInboxes]
  );

  useInboxSubscriptions(handleInboxUpdate, handleNewMessage);

  const { user } = useAuth();

  const currentUserId = user?.sub;

  const handleSendMessage = useCallback(
    async (content: string, files: File[]) => {
      if (!selectedInbox) return;

      // Create optimistic message immediately
      const optimisticMessage: Message = {
        id: `temp-${Date.now()}-${Math.random()}`,
        content,
        inboxId: selectedInbox.id,
        senderId: currentUserId as string, // Use current user ID
        createdAt: new Date().toISOString(),
        sender: {
          id: user?.sub as string,
          firstname: user?.firstname as string,
          lastname: user?.lastname as string,
          picture: user?.picture,
        } as UserType, // Add sender info
        // Add any other required Message properties with default values
      };

      // Add optimistic message immediately
      setOptimisticMessages((prev) => [...prev, optimisticMessage]);

      // Update inbox last message optimistically
      setLocalInboxes((prev) =>
        prev.map((inbox) =>
          inbox.id === selectedInbox.id
            ? {
                ...inbox,
                lastMessage: content,
                updatedAt: new Date().toISOString(),
              }
            : inbox
        )
      );

      try {
        await sendMessageMutation(content, files, selectedInbox.id);
      } catch (error) {
        // Remove optimistic message on error
        setOptimisticMessages((prev) =>
          prev.filter((msg) => msg.id !== optimisticMessage.id)
        );

        // Revert inbox last message
        setLocalInboxes((prev) =>
          prev.map((inbox) =>
            inbox.id === selectedInbox.id
              ? {
                  ...inbox,
                  lastMessage: inbox.lastMessage, // Keep original
                }
              : inbox
          )
        );

        console.error("Error sending message:", error);
        throw error;
      }
    },
    [selectedInbox, sendMessageMutation]
  );

  const handleCreateInbox = useCallback(
    async (
      title: string,
      isGroup: boolean,
      isPublic: boolean,
      image?: string,
      members: string[] = []
    ) => {
      try {
        const newInbox = await createInboxMutation(
          title,
          isGroup,
          isPublic,
          image,
          members
        );

        if (newInbox) {
          setLocalInboxes((prev) => {
            const newInboxes = prev.some((inbox) => inbox.id === newInbox.id)
              ? prev
              : [...prev, newInbox];
            return sortInboxes(newInboxes);
          });
        }
      } catch (error) {
        console.error("Error creating inbox:", error);
      }
    },
    [createInboxMutation, sortInboxes]
  );

  const selectInbox = useCallback((inbox: Inbox) => {
    setSelectedInbox(inbox);
  }, []);

  // Combine real messages with optimistic messages
  const allMessages = useMemo(() => {
    return [...localMessages, ...optimisticMessages].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }, [localMessages, optimisticMessages]);

  const value: InboxContextType = useMemo(
    () => ({
      inboxes: localInboxes,
      selectedInbox,
      messages: allMessages,
      loading:
        inboxesLoading || messagesLoading || sendingMessage || creatingInbox,
      error: inboxesError || messagesError || null,
      selectInbox,
      sendMessage: handleSendMessage,
      createInbox: handleCreateInbox,
      currentUserId: currentUserId ?? "",
    }),
    [
      localInboxes,
      selectedInbox,
      allMessages,
      inboxesLoading,
      messagesLoading,
      sendingMessage,
      creatingInbox,
      inboxesError,
      messagesError,
      selectInbox,
      handleSendMessage,
      handleCreateInbox,
      currentUserId,
    ]
  );

  return (
    <InboxContext.Provider value={value}>{children}</InboxContext.Provider>
  );
}

export function useInbox() {
  const context = useContext(InboxContext);
  if (context === undefined) {
    throw new Error("useInbox must be used within an InboxProvider");
  }
  return context;
}
