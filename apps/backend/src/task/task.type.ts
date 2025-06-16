import { Field, ID, ObjectType } from '@nestjs/graphql';
import { UserType } from '../user/user.type';
import { Mission } from '../mission/mission.type';
import { Subtask } from './subtask.type';
import { ValidationRequest } from '../validation-request/validation-request.type';

@ObjectType()
export class Task {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  startDate?: Date;

  @Field({ nullable: true })
  dueDate?: Date;

  @Field({ nullable: true })
  estimatedTime?: string;

  @Field({ nullable: true })
  importance?: string;

  @Field()
  progress: number;

  @Field(() => [String])
  files: string[];

  @Field(() => [String])
  links: string[];

  @Field({ nullable: true })
  feeEstimate?: number;

  @Field({ nullable: true })
  billableFee?: number;

  @Field({ nullable: true })
  costEstimate?: number;

  @Field({ nullable: true })
  validationType?: string;

  @Field()
  requiresValidation: boolean;

  @Field()
  isValidated: boolean;

  @Field({ nullable: true })
  validationDate?: Date;

  @Field(() => ValidationRequest, { nullable: true })
  validationRequest?: ValidationRequest;

  @Field()
  isCalendarEvent: boolean;

  @Field({ nullable: true })
  calendarEventId?: string;

  @Field(() => Mission, { nullable: true })
  mission?: Mission;

  @Field(() => UserType)
  creator: UserType;

  @Field()
  creatorId: string;

  @Field(() => UserType, { nullable: true })
  client: UserType;

  @Field(() => UserType, { nullable: true })
  validator: UserType;

  @Field(() => [UserType], { nullable: true })
  assignedUsers: UserType[];

  @Field(() => [Subtask])
  subtasks: Subtask[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
