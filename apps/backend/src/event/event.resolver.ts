import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from 'src/auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { EventService } from './event.service';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { CreateEventInput } from './dto/create-event.input';
import { Event } from './event.type';
import { FilterEventsInput } from './dto/filter-events.input';
import { LogAction } from 'src/logs/enums/log-action.enum';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
@Resolver()
export class EventResolver {
  constructor(private eventService: EventService) {}

  @Query(() => [Event])
  async events() {
    return this.eventService.getEvents();
  }

  @Query(() => Event)
  async event(@Args('id') id: string) {
    return this.eventService.getEventById(id);
  }

  @Mutation(() => Event)
  @LogActionDecorator(LogAction.CREATE_EVENT)
  async createEvent(@Args('data') data: CreateEventInput, @CurrentUser() user) {
    return this.eventService.createEvent(data, user.userId);
  }

  @Mutation(() => Event)
  @LogActionDecorator(LogAction.UPDATE_EVENT)
  async updateEvent(
    @Args('id') id: string,
    @Args('data') data: CreateEventInput,
    @CurrentUser() user,
  ) {
    return this.eventService.updateEvent(id, data, user.userId);
  }

  @Mutation(() => Event)
  @LogActionDecorator(LogAction.DELETE_EVENT)
  async deleteEvent(@Args('id') id: string) {
    return this.eventService.deleteEvent(id);
  }

  @Query(() => [Event])
  async myEvents(@CurrentUser() user) {
    return this.eventService.getEventsByUserId(user.userId);
  }

  @Query(() => [Event])
  userEvents(@Args('userId') userId: string) {
    return this.eventService.getEventsByUserId(userId);
  }

  @Query(() => [Event])
  async filterEvents(
    @Args('filter') filter: FilterEventsInput,
    @CurrentUser() user,
  ) {
    return this.eventService.filterEvents(filter, user.userId);
  }
}
