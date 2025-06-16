import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { JwtGraphQLAuthGuard } from 'src/auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { DevisService } from './devis.service';
import { Devis } from './devis.type';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
import { CreateDevisInput } from './dto/create-devis.input';
import { LogAction } from 'src/logs/enums/log-action.enum';
import { UpdateDevisInput } from './dto/update-devis.input';

@Resolver(() => Devis)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class DevisResolver {
  constructor(private readonly devisService: DevisService) {}

  @Query(() => [Devis])
  async devisByCreator(@CurrentUser() user, @Args('type') type: string) {
    return this.devisService.getDevisByCreatorId(user.userId, type);
  }
  @Query(() => [Devis])
  async allDevis() {
    return this.devisService.getAllDevis();
  }

  @Mutation(() => String)
  async generateDevisPdf(@Args('id') id: string) {
    return this.devisService.generateDevisPdf(id);
  }

  @Mutation(() => Devis)
  @LogActionDecorator(LogAction.CREATE_DEVIS)
  async createDevis(@CurrentUser() user, @Args('data') data: CreateDevisInput) {
    return this.devisService.createDevis(user.userId, data);
  }

  @Mutation(() => Devis)
  @LogActionDecorator(LogAction.UPDATE_DEVIS)
  async updateDevis(
    @Args('id') id: string,
    @Args('data') data: UpdateDevisInput,
  ) {
    return this.devisService.updateDevis(id, data);
  }

  @Mutation(() => Devis)
  @LogActionDecorator(LogAction.DELETE_DEVIS)
  async removeDevis(@Args('id') id: string) {
    return this.devisService.removeDevis(id);
  }
}
