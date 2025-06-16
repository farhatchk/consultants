import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { DemandService } from './demand.service';
import { Demand } from './demand.type';
import { CreateDemandInput } from './dto/create-demand.input';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { LogAction } from 'src/logs/enums/log-action.enum';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
@Resolver(() => Demand)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class DemandResolver {
  constructor(private readonly demandService: DemandService) {}

  @Mutation(() => Demand)
  @LogActionDecorator(LogAction.CREATE_DEMAND)
  async createDemand(
    @Args('input') input: CreateDemandInput,
    @Context('user') user: any,
  ) {
    return this.demandService.create(input, user.id);
  }

  @Query(() => [Demand])
  async demands() {
    return this.demandService.findAll();
  }

  @Query(() => Demand)
  async demand(@Args('id') id: string) {
    return this.demandService.findOne(id);
  }

  @Query(() => [Demand])
  async demandsByCreator(@Context('user') user: any) {
    return this.demandService.findByCreatorId(user.id);
  }

  @Query(() => [Demand])
  async demandsByReceiver(@Context('user') user: any) {
    return this.demandService.findByReceiverId(user.id);
  }

  @Mutation(() => Demand)
  @LogActionDecorator(LogAction.UPDATE_DEMAND)
  async updateDemand(
    @Args('id') id: string,
    @Args('input') input: CreateDemandInput,
  ) {
    return this.demandService.update(id, input);
  }

  @Mutation(() => Demand)
  @LogActionDecorator(LogAction.DELETE_DEMAND)
  async removeDemand(@Args('id') id: string) {
    return this.demandService.remove(id);
  }
}
