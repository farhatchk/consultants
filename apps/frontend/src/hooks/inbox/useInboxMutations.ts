import { gql, useMutation } from "@apollo/client";
import type { Inbox, Message } from "@generatedTypes";

export const SEND_MESSAGE = gql`
  mutation SendMessage($data: CreateMessageInput!) {
    sendMessage(data: $data) {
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

export const CREATE_INBOX = gql`
  mutation CreateInbox($createInboxInput: CreateInboxInput!) {
    createInbox(createInboxInput: $createInboxInput) {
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

interface SendMessageResult {
  sendMessage: {
    message: Message;
    inbox: Inbox;
  };
}

interface CreateInboxResult {
  createInbox: Inbox;
}

export const useInboxMutations = () => {
  const [sendMessageMutation, { loading: sendingMessage }] = useMutation<
    SendMessageResult,
    {
      data: {
        content?: string;
        files?: File[];
        inboxId?: string;
        receiverId?: string;
      };
    }
  >(SEND_MESSAGE);

  const [createInboxMutation, { loading: creatingInbox }] = useMutation<
    CreateInboxResult,
    {
      createInboxInput: {
        title: string;
        isGroup: boolean;
        isPublic: boolean;
        image?: string;
        members: string[];
      };
    }
  >(CREATE_INBOX);

  const sendMessage = async (
    content: string,
    files: File[],
    inboxId?: string,
    receiverId?: string
  ) => {
    const { data } = await sendMessageMutation({
      variables: {
        data: {
          content,
          files,
          inboxId,
          receiverId,
        },
      },
    });
    return data?.sendMessage;
  };

  const createInbox = async (
    title: string,
    isGroup: boolean,
    isPublic: boolean,
    image?: string,
    members: string[] = []
  ) => {
    const { data } = await createInboxMutation({
      variables: {
        createInboxInput: {
          title,
          isGroup,
          isPublic,
          image,
          members,
        },
      },
    });
    return data?.createInbox;
  };

  return {
    sendMessage,
    createInbox,
    sendingMessage,
    creatingInbox,
  };
};
