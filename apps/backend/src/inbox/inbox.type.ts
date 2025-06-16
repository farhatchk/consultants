// src/inbox/models/inbox.model.ts

import { ObjectType, Field } from '@nestjs/graphql';
import { UserType } from 'src/user/user.type';
import { Message } from 'src/message/message.type';

@ObjectType()
export class Inbox {
  @Field()
  id: string;

  @Field()
  isGroup: boolean;

  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  image?: string;

  @Field({ nullable: true })
  isPublic?: boolean;

  @Field(() => [UserType])
  members: UserType[]; // Members of the inbox

  @Field(() => UserType)
  creator: UserType; // The user who created the inbox

  @Field(() => [UserType], { nullable: true })
  adminUsers?: UserType[]; // Users with admin privileges

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field({ nullable: true })
  lastMessage?: string;

  @Field({ nullable: true })
  lastMessageDate?: Date;

  @Field(() => UserType, { nullable: true })
  lastMessageSender?: UserType;

  @Field(() => [Message], { nullable: true })
  messages?: Message[];
}

@ObjectType()
export class PaginatedInboxes {
  @Field(() => [Inbox])
  result: Inbox[];

  @Field()
  count: number;
}
