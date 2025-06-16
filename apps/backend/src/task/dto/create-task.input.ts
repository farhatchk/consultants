import { Field, InputType } from '@nestjs/graphql';
import { FileUpload, GraphQLUpload } from 'graphql-upload';
import { CreateSubtaskInput } from 'src/subtask/dto/create-subtask.input';

@InputType()
export class CreateTaskInput {
  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  status?: string;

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

  @Field(() => [GraphQLUpload], { nullable: true })
  files?: FileUpload[];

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

  @Field({ nullable: true })
  requiresValidation?: boolean;

  @Field({ nullable: true })
  isValidated?: boolean;

  @Field({ nullable: true })
  isCalendarEvent?: boolean;

  @Field({ nullable: true })
  calendarEventId?: string;

  @Field({ nullable: true })
  missionId?: string;

  @Field({ nullable: true })
  clientId?: string;

  @Field(() => [String], { nullable: true })
  assignedUserIds?: string[];

  @Field({ nullable: true })
  validatorId?: string;

  @Field(() => [CreateSubtaskInput], { nullable: true })
  subtasks?: CreateSubtaskInput[];
}
