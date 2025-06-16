import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { MonthlyDeclarationService } from './monthly-declaration.service';
import { MonthlyDeclarationType } from './monthly-declaration.type';
import { CreateMonthlyDeclarationInput } from './dto/create-monthly-declaration.input';
import { UpdateMonthlyDeclarationInput } from './dto/update-monthly-declaration.input';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
import { LogAction } from 'src/logs/enums/log-action.enum';

@Resolver(() => MonthlyDeclarationType)
export class MonthlyDeclarationResolver {
  constructor(private readonly service: MonthlyDeclarationService) {}

  // Get all monthly declarations
  @Query(() => [MonthlyDeclarationType])
  async getMonthlyDeclarations() {
    return this.service.getMonthlyDeclarations();
  }

  // Get a single monthly declaration by ID
  @Query(() => MonthlyDeclarationType, { nullable: true })
  async getMonthlyDeclaration(@Args('id') id: string) {
    return this.service.getMonthlyDeclaration(id);
  }

  // Get monthly declarations by user ID
  @Query(() => [MonthlyDeclarationType])
  async getUserMonthlyDeclarations(@Args('userId') userId: string) {
    return this.service.getUserMonthlyDeclarations(userId);
  }

  // Get monthly declarations by status
  @Query(() => [MonthlyDeclarationType])
  async getDeclarationsByStatus(@Args('status') status: string) {
    return this.service.getDeclarationsByStatus(status);
  }

  // Create a new monthly declaration
  @Mutation(() => MonthlyDeclarationType)
  @LogActionDecorator(LogAction.CREATE_MONTHLY_DECLARATION)
  async createMonthlyDeclaration(
    @Args('userId') userId: string,
    @Args('input') input: CreateMonthlyDeclarationInput,
  ) {
    return this.service.createMonthlyDeclaration(userId, input);
  }

  // Update a monthly declaration
  @Mutation(() => MonthlyDeclarationType)
  @LogActionDecorator(LogAction.UPDATE_MONTHLY_DECLARATION)
  async updateMonthlyDeclaration(
    @Args('input') input: UpdateMonthlyDeclarationInput,
  ) {
    return this.service.updateMonthlyDeclaration(input);
  }
}
