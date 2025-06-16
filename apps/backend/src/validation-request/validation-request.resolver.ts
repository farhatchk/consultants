import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from '../auth/jwt-auth.guard';
import { LastConnectionGuard } from '../guards/last-connection.guard';
import { ValidationRequestService } from './validation-request.service';
import { CreateValidationRequestInput } from './dto/create-validation-request.input';
import { UpdateValidationRequestInput } from './dto/update-validation-request.input';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ValidationRequest } from './validation-request.type';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
import { LogAction } from 'src/logs/enums/log-action.enum';

@Resolver(() => ValidationRequest)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class ValidationRequestResolver {
  constructor(
    private readonly validationRequestService: ValidationRequestService,
  ) {}

  @Query(() => [ValidationRequest])
  async validationRequests() {
    return this.validationRequestService.findAll();
  }

  @Query(() => ValidationRequest)
  async validationRequest(@Args('id') id: string) {
    return this.validationRequestService.findOne(id);
  }

  @Query(() => [ValidationRequest])
  async myValidationRequests(@CurrentUser() user) {
    return this.validationRequestService.findByRequesterId(user.userId);
  }

  @Query(() => [ValidationRequest])
  async receivedValidationRequests(@CurrentUser() user) {
    return this.validationRequestService.findBySupervisorId(user.userId);
  }

  @Mutation(() => ValidationRequest)
  @LogActionDecorator(LogAction.CREATE_VALIDATION_REQUEST)
  async createValidationRequest(
    @Args('input') createValidationRequestInput: CreateValidationRequestInput,
    @CurrentUser() user,
  ) {
    return this.validationRequestService.create(
      createValidationRequestInput,
      user.userId,
    );
  }

  @Mutation(() => ValidationRequest)
  @LogActionDecorator(LogAction.UPDATE_VALIDATION_REQUEST)
  async updateValidationRequest(
    @Args('id') id: string,
    @Args('input') updateValidationRequestInput: UpdateValidationRequestInput,
  ) {
    return this.validationRequestService.update(
      id,
      updateValidationRequestInput,
    );
  }

  @Mutation(() => ValidationRequest)
  @LogActionDecorator(LogAction.DELETE_VALIDATION_REQUEST)
  async deleteValidationRequest(@Args('id') id: string) {
    return this.validationRequestService.remove(id);
  }
}
