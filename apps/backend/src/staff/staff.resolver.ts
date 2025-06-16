import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { StaffService } from './staff.service';
import { Staff } from './staff.type';
import { CreateStaffInput, UpdateStaffInput } from './dto/create-staff.input';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { LogAction } from 'src/logs/enums/log-action.enum';
import { LogActionDecorator } from 'src/logs/log-action.decorator';

@Resolver(() => Staff)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class StaffResolver {
  constructor(private readonly staffService: StaffService) {}

  @Query(() => [Staff])
  async allStaff() {
    return this.staffService.findAll();
  }

  @Query(() => Staff)
  async staff(@Args('id', { type: () => ID }) id: string) {
    return this.staffService.findOne(id);
  }

  @Query(() => [Staff])
  async staffByManager(
    @Args('managerId', { type: () => ID }) managerId: string,
  ) {
    return this.staffService.findByManagerId(managerId);
  }

  @Query(() => [Staff])
  async myStaff(@CurrentUser() user) {
    return this.staffService.findByOwnerId(user.userId);
  }

  @Mutation(() => Staff)
  @LogActionDecorator(LogAction.CREATE_STAFF)
  async createStaff(
    @Args('input') createStaffInput: CreateStaffInput,
    @CurrentUser() user,
  ) {
    return this.staffService.create(createStaffInput, user.userId);
  }

  @Mutation(() => Staff)
  @LogActionDecorator(LogAction.UPDATE_STAFF)
  async updateStaff(
    @Args('input') updateStaffInput: UpdateStaffInput,
    @Args('id') id: string,
  ) {
    return this.staffService.update(id, updateStaffInput);
  }

  @Mutation(() => Staff)
  @LogActionDecorator(LogAction.DELETE_STAFF)
  async deleteStaff(@Args('id', { type: () => ID }) id: string) {
    return this.staffService.remove(id);
  }
}
