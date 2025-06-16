import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { LastConnectionGuard } from '../guards/last-connection.guard';
import { TaskService } from './task.service';
import { Task } from './task.type';
import { CreateTaskInput } from './dto/create-task.input';
import { FilterTasksInput } from './dto/filter-tasks.input';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { LogActionDecorator } from '../logs/log-action.decorator';
import { LogAction } from '../logs/enums/log-action.enum';

@Resolver(() => Task)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class TaskResolver {
  constructor(private readonly taskService: TaskService) {}

  @Query(() => [Task])
  async tasks() {
    return this.taskService.findAll();
  }

  @Query(() => [Task])
  async filterTasks(
    @Args('filter', { nullable: true }) filter: FilterTasksInput,
    @CurrentUser() user,
  ) {
    return this.taskService.filterTasks(filter, user.userId);
  }

  @Query(() => Task)
  async task(@Args('id') id: string) {
    return this.taskService.findOne(id);
  }

  @Query(() => [Task])
  async myTasks(@CurrentUser() user) {
    return this.taskService.findByCreatorId(user.userId);
  }

  @Query(() => [Task])
  async assignedTasks(@CurrentUser() user) {
    return this.taskService.findByAssignedUserId(user.userId);
  }

  @Query(() => [Task])
  async clientTasks(@Args('clientId') clientId: string) {
    return this.taskService.findByClientId(clientId);
  }

  @Query(() => [Task])
  async missionTasks(@Args('missionId') missionId: string) {
    return this.taskService.findByMissionId(missionId);
  }

  @LogActionDecorator(LogAction.CREATE_TASK)
  @Mutation(() => Task)
  async createTask(
    @Args('input') createTaskInput: CreateTaskInput,
    @CurrentUser() user,
  ) {
    return this.taskService.create(createTaskInput, user.userId);
  }

  @LogActionDecorator(LogAction.UPDATE_TASK)
  @Mutation(() => Task)
  async updateTask(
    @Args('id') id: string,
    @Args('input') updateTaskInput: CreateTaskInput,
  ) {
    return this.taskService.update(id, updateTaskInput);
  }

  @LogActionDecorator(LogAction.DELETE_TASK)
  @Mutation(() => Task)
  async deleteTask(@Args('id') id: string) {
    return this.taskService.remove(id);
  }

  @Mutation(() => Task)
  async createCalendarEvent(
    @Args('taskId') taskId: string,
    @Args('eventId') eventId: string,
  ) {
    return this.taskService.createCalendarEvent(taskId, eventId);
  }
}
