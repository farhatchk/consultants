import { Message } from '../message/message.type';
import { Inbox } from '../inbox/inbox.type';

export interface MessageAddedPayload {
  messageAdded: Message & { receivers: string[] };
}

export interface InboxUpdatedPayload {
  inboxUpdated: Inbox & { receivers: string[] };
}

export interface MessageRemovedPayload {
  messageRemoved: Message;
}

export type PubSubPayload =
  | MessageAddedPayload
  | InboxUpdatedPayload
  | MessageRemovedPayload;

export type PubSubEvent = 'messageAdded' | 'inboxUpdated' | 'messageRemoved';

export interface PubSubEventMap {
  messageAdded: MessageAddedPayload;
  inboxUpdated: InboxUpdatedPayload;
  messageRemoved: MessageRemovedPayload;
}
