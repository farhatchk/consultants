import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { RoleService } from './role.service';
import { Role } from './role.type';
import { CreateRoleInput, UpdateRoleInput } from './dto/create-role.input';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';

@Resolver(() => Role)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class RoleResolver {
  constructor(private readonly roleService: RoleService) {}

  @Query(() => [Role])
  async roles() {
    return this.roleService.findAll();
  }

  @Query(() => Role)
  async role(@Args('id', { type: () => ID }) id: string) {
    return this.roleService.findOne(id);
  }

  @Mutation(() => Role)
  async createRole(
    @Args('input') createRoleInput: CreateRoleInput,
    @CurrentUser() user: any,
  ) {
    return this.roleService.create(createRoleInput, user.id);
  }

  @Mutation(() => Role)
  async updateRole(@Args('input') updateRoleInput: UpdateRoleInput) {
    return this.roleService.update(updateRoleInput.id, updateRoleInput);
  }

  @Mutation(() => Role)
  async deleteRole(@Args('id', { type: () => ID }) id: string) {
    return this.roleService.remove(id);
  }
}
