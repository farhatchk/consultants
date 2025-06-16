// src/inbox/inbox.resolver.ts

import { Resolver, Mutation, Args, Query, Subscription } from '@nestjs/graphql';
import { InboxService } from './inbox.service';
import { CreateInboxInput, UpdateInboxInput } from './dto/create-inbox.input';
import { Inbox, PaginatedInboxes } from './inbox.type';
import { JwtGraphQLAuthGuard } from 'src/auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { SearchInboxInput } from './dto/search-inbox.input';
import { PubSubEvent as PubSubEventDecorator } from 'src/pubsub/pubsub.decorator';

@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
@Resolver(() => Inbox)
export class InboxResolver {
  constructor(private inboxService: InboxService) {}

  @Mutation(() => Inbox)
  @PubSubEventDecorator('inboxUpdated')
  async createInbox(
    @Args('createInboxInput') createInboxInput: CreateInboxInput,
    @CurrentUser() user,
  ) {
    return this.inboxService.createGroupInbox(createInboxInput, user.userId);
  }

  @Query(() => PaginatedInboxes)
  async inboxes(
    @Args('page', { nullable: true, type: () => Number }) page?: number,
    @Args('limit', { nullable: true, type: () => Number }) limit?: number,
  ) {
    return this.inboxService.inboxes(page, limit);
  }

  @Query(() => PaginatedInboxes)
  async myInboxes(
    @CurrentUser() user,
    @Args('page', { nullable: true, type: () => Number }) page?: number,
    @Args('limit', { nullable: true, type: () => Number }) limit?: number,
  ) {
    return this.inboxService.getUserInboxes(user.userId, page, limit);
  }

  @Mutation(() => Inbox)
  async deleteInbox(@Args('inboxId') inboxId: string, @CurrentUser() user) {
    return this.inboxService.deleteInbox(inboxId, user.userId);
  }

  @Mutation(() => Inbox)
  async removeInbox(@Args('inboxId') inboxId: string) {
    return this.inboxService.removeInbox(inboxId);
  }

  @Mutation(() => Inbox)
  async removeUser(
    @Args('inboxId') inboxId: string,
    @Args('userId') userId: string,
  ) {
    return this.inboxService.deleteInbox(inboxId, userId);
  }

  @Mutation(() => Inbox)
  @PubSubEventDecorator('inboxUpdated')
  async updateInbox(
    @Args('inboxId') inboxId: string,
    @Args('input') input: UpdateInboxInput,
  ) {
    return this.inboxService.updateInbox(inboxId, input);
  }

  @Query(() => PaginatedInboxes)
  async privateInboxes(
    @CurrentUser() user,
    @Args('page', { nullable: true, type: () => Number }) page?: number,
    @Args('limit', { nullable: true, type: () => Number }) limit?: number,
  ) {
    return this.inboxService.privateInboxes(user.userId, page, limit);
  }

  @Query(() => Inbox, { nullable: true })
  async ourInbox(@Args('receiverId') receiverId: string, @CurrentUser() user) {
    return this.inboxService.ourConversation(user.userId, receiverId);
  }

  @Query(() => Inbox, { nullable: true })
  async searchInbox(
    @Args('input') input: SearchInboxInput,
    @CurrentUser() user,
  ) {
    return this.inboxService.searchInbox(user.userId, input);
  }

  @Mutation(() => Inbox)
  @PubSubEventDecorator('inboxUpdated')
  async joinInbox(@Args('inboxId') inboxId: string, @CurrentUser() user) {
    return this.inboxService.joinInbox(inboxId, user.userId);
  }

  @Query(() => PaginatedInboxes)
  async searchInboxByTitle(
    @Args('title') title: string,
    @CurrentUser() user,
    @Args('page', { nullable: true, type: () => Number }) page?: number,
    @Args('limit', { nullable: true, type: () => Number }) limit?: number,
  ) {
    return this.inboxService.searchInboxByTitle(
      title,
      user.userId,
      page,
      limit,
    );
  }

  @Query(() => Inbox)
  async inbox(@Args('inboxId') inboxId: string) {
    return this.inboxService.inboxById(inboxId);
  }

  @Query(() => PaginatedInboxes)
  async getInboxes(
    @Args('page', { type: () => Number }) page: number,
    @Args('limit', { type: () => Number }) limit: number,
  ) {
    return this.inboxService.getInboxes(page, limit);
  }
}
