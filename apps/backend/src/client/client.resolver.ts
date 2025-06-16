import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { ClientService } from './client.service';
import { Client } from './client.type';
import { CreateClientInput } from './dto/create-client.input';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { FilterClientsInput } from './dto/filter-clients.input';
import { LogAction } from 'src/logs/enums/log-action.enum';
import { LogActionDecorator } from '../logs/log-action.decorator';

@Resolver(() => Client)
export class ClientResolver {
  constructor(private readonly clientService: ClientService) {}

  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @Mutation(() => Client)
  @LogActionDecorator(LogAction.CREATE_CLIENT)
  createClient(
    @Args('createClientInput') createClientInput: CreateClientInput,
    @CurrentUser() user,
  ) {
    return this.clientService.create(createClientInput, user.userId);
  }

  @Query(() => Client)
  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  getClient(@Args('id') id: string) {
    return this.clientService.findOne(id);
  }

  @Mutation(() => Client)
  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  @LogActionDecorator(LogAction.UPDATE_CLIENT)
  updateClient(
    @Args('id') id: string,
    @Args('updateClientInput') updateClientInput: CreateClientInput,
  ) {
    return this.clientService.update(id, updateClientInput);
  }

  @Query(() => Client)
  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  getClientByUserId(@Args('userId') userId: string) {
    return this.clientService.findByUserId(userId);
  }

  @Query(() => [Client])
  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  clients() {
    return this.clientService.findAll();
  }

  @Query(() => [Client])
  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  myClients(@CurrentUser() userInfo) {
    return this.clientService.findByConsultantId(userInfo.userId);
  }

  @Query(() => [Client])
  @UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
  filterClients(
    @Args('filter') filter: FilterClientsInput,
    @CurrentUser() user,
  ) {
    return this.clientService.filterClients(filter, user.userId);
  }
}
