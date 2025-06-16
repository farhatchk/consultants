import { Resolver, Mutation, Args, Query, Subscription } from '@nestjs/graphql';
import { MessageService } from './message.service';
import { CreateMessageInput } from './dto/create-message.input';
import { Message, PaginatedMessage } from './message.type';
import { PubSubService } from 'src/pubsub/pubsub.service';
import { JwtGraphQLAuthGuard } from 'src/auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { Inbox } from 'src/inbox/inbox.type';
import { PubSubEvent as PubSubEventDecorator } from 'src/pubsub/pubsub.decorator';

@Resolver(() => Message)
export class MessageResolver {
  constructor(
    private messageService: MessageService,
    private pubSubService: PubSubService,
  ) {}

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Mutation(() => Message)
  @PubSubEventDecorator('messageAdded', 'inboxUpdated')
  async sendMessage(
    @Args('data') data: CreateMessageInput,
    @CurrentUser() user,
  ): Promise<Message> {
    return await this.messageService.sendMessage(data, user.userId);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Mutation(() => Message)
  @PubSubEventDecorator('messageRemoved')
  async deleteMessage(
    @Args('messageId') messageId: string,
    @Args('userId') userId: string,
  ): Promise<Message> {
    return this.messageService.deleteMessage(messageId, userId);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Mutation(() => Message)
  async removeMessage(@Args('messageId') messageId: string): Promise<Message> {
    return this.messageService.removeMessage(messageId);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Query(() => PaginatedMessage)
  async getMessages(
    @Args('inboxId') inboxId: string,
    @Args('page', { nullable: true, type: () => Number }) page?: number,
    @Args('limit', { nullable: true, type: () => Number }) limit?: number,
  ): Promise<PaginatedMessage> {
    return this.messageService.getMessages(inboxId, page, limit);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Subscription(() => Message, {
    filter: (payload, _, context) => {
      const userId: string = context.req.user.userId;
      return payload.messageAdded.receivers.some((r) => r === userId);
    },
    resolve: (payload) => payload.messageAdded,
  })
  messageAdded() {
    return this.pubSubService.asyncIterator('messageAdded');
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Subscription(() => Inbox, {
    filter: (payload, _, context) => {
      const userId: string = context.req.user.userId;
      return payload.inboxUpdated.receivers.some((r) => r === userId);
    },
    resolve: (payload) => payload.inboxUpdated,
  })
  inboxUpdated() {
    return this.pubSubService.asyncIterator('inboxUpdated');
  }
}
