import {
  Resolver,
  Query,
  Mutation,
  Args,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from 'src/auth/jwt-auth.guard';
import { UserService } from './user.service';
import { UserType } from './user.type';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { LogAction } from 'src/logs/enums/log-action.enum';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
@Resolver(() => UserType)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Query(() => [UserType])
  async users() {
    return this.userService.findAll();
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Query(() => UserType)
  async userByEmail(@Args('email') email: string) {
    return this.userService.findUserByEmail(email);
  }

  @Mutation(() => UserType)
  @LogActionDecorator(LogAction.CREATE_USER)
  async createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.userService.createUser(createUserInput);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Mutation(() => UserType)
  @LogActionDecorator(LogAction.UPDATE_USER)
  async updateUser(
    @Args('id') id: string,
    @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ) {
    return this.userService.updateUser(id, updateUserInput);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Query(() => UserType)
  async getUserById(@Args('id') id: string) {
    return this.userService.getUserById(id);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Query(() => UserType)
  async me(@CurrentUser() user) {
    return this.userService.getUserById(user.userId);
  }

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Query(() => [UserType])
  async getClients(@CurrentUser() user) {
    return this.userService.getClients(user.userId);
  }

  @ResolveField(() => [UserType])
  async clients(@Parent() user: UserType) {
    const { id } = user;
    return this.userService.getClients(id);
  }
}
