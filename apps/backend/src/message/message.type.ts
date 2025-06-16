// src/messages/models/message.model.ts

import { ObjectType, Field } from '@nestjs/graphql';
import { UserType } from 'src/user/user.type';

@ObjectType()
export class Message {
  @Field()
  id: string;

  @Field(() => String, { nullable: true })
  content: string;

  @Field(() => [String], { nullable: true })
  files?: string[];

  @Field()
  senderId: string;

  @Field(() => UserType, { nullable: true })
  sender?: UserType;

  @Field()
  inboxId: string;

  @Field()
  createdAt: Date;
}

@ObjectType()
export class PaginatedMessage {
  @Field(() => [Message])
  result: Message[];

  @Field(() => Number)
  count: number;
}
