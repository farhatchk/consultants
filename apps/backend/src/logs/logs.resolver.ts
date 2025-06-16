import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { LastConnectionGuard } from '../guards/last-connection.guard';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { LogsService } from './logs.service';
import { Log } from './log.type';

@Resolver(() => Log)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class LogsResolver {
  constructor(private readonly logsService: LogsService) {}

  @Query(() => [Log])
  async myLogs(@CurrentUser() user) {
    return this.logsService.getUserLogs(user.id);
  }

  @Query(() => [Log])
  async staffLogs(@CurrentUser() user) {
    return this.logsService.getStaffLogs(user.id);
  }

  @Query(() => [Log])
  async clientLogs(@CurrentUser() user) {
    return this.logsService.getClientLogs(user.id);
  }
}
