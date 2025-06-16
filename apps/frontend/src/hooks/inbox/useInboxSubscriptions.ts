import { gql, useSubscription } from "@apollo/client";
import type { Inbox, Message } from "@generatedTypes";

export const INBOX_UPDATED_SUBSCRIPTION = gql`
  subscription OnInboxUpdated {
    inboxUpdated {
      id
      title
      isGroup
      isPublic
      image
      lastMessage
      lastMessageDate
      updatedAt
      creator {
        id
        firstname
        lastname
        picture
      }
      members {
        id
        firstname
        lastname
        picture
      }
    }
  }
`;

export const MESSAGE_ADDED_SUBSCRIPTION = gql`
  subscription OnMessageAdded {
    messageAdded {
      id
      content
      createdAt
      senderId
      sender {
        id
        firstname
        lastname
        picture
      }
      files
      inboxId
    }
  }
`;

export interface InboxUpdatedSubscriptionResult {
  inboxUpdated: Inbox;
}

export interface MessageAddedSubscriptionResult {
  messageAdded: Message;
}

export const useInboxSubscriptions = (
  onInboxUpdated?: (inbox: Inbox) => void,
  onMessageAdded?: (message: Message) => void
) => {
  useSubscription<InboxUpdatedSubscriptionResult>(INBOX_UPDATED_SUBSCRIPTION, {
    onData: ({ data }) => {
      if (data?.data?.inboxUpdated && onInboxUpdated) {
        onInboxUpdated(data.data.inboxUpdated);
      }
    },
    skip: !onInboxUpdated,
  });

  const {
    data: messageData,
    loading: messageLoading,
    error: messageError,
  } = useSubscription<MessageAddedSubscriptionResult>(
    MESSAGE_ADDED_SUBSCRIPTION,
    {
      onData: ({ data }) => {
        console.log("asssddd", data);
        if (data?.data?.messageAdded && onMessageAdded) {
          onMessageAdded(data.data.messageAdded);
        }
      },
      skip: !onMessageAdded,
    }
  );

  console.log(
    "Message Subscription Status - Loading:",
    messageLoading,
    "Error:",
    messageError,
    "Data:",
    messageData
  );

  const {
    data: inboxData,
    loading: inboxLoading,
    error: inboxError,
  } = useSubscription<InboxUpdatedSubscriptionResult>(
    INBOX_UPDATED_SUBSCRIPTION,
    {
      onData: ({ data }) => {
        if (data?.data?.inboxUpdated && onInboxUpdated) {
          onInboxUpdated(data.data.inboxUpdated);
        }
      },
      skip: !onInboxUpdated,
    }
  );

  console.log(
    "Inbox Subscription Status - Loading:",
    inboxLoading,
    "Error:",
    inboxError,
    "Data:",
    inboxData
  );
};
