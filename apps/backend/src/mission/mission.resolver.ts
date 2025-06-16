import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { MissionService } from './mission.service';
import { Mission } from './mission.type';
import { CreateMissionInput } from './dto/create-mission.input';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
import { LogAction } from 'src/logs/enums/log-action.enum';

@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
@Resolver(() => Mission)
export class MissionResolver {
  constructor(private readonly missionService: MissionService) {}

  @Query(() => [Mission])
  async getMissionsByUser(@Args('userId') userId: string) {
    return this.missionService.getMissionsByUser(userId);
  }

  @Query(() => Mission)
  async getMissionById(@Args('id') id: string) {
    return this.missionService.getMissionById(id);
  }

  @Mutation(() => Mission)
  @LogActionDecorator(LogAction.CREATE_MISSION)
  async createMission(
    @Args('input') input: CreateMissionInput,
    @CurrentUser() user,
  ) {
    return this.missionService.createMission(input, user.userId);
  }

  @Mutation(() => Mission)
  @LogActionDecorator(LogAction.UPDATE_MISSION)
  async updateMission(
    @Args('input') input: CreateMissionInput,
    @Args('missionId') missionId: string,
  ) {
    return this.missionService.updateMission(input, missionId);
  }
}
