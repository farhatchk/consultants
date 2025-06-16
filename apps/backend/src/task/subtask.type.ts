import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Task } from './task.type';
import { UserType } from '../user/user.type';
import { ValidationRequest } from '../validation-request/validation-request.type';

@ObjectType()
export class Subtask {
  @Field(() => ID)
  id: string;

  @Field()
  order: number;

  @Field()
  title: string;

  @Field(() => [String])
  files: string[];

  @Field({ nullable: true })
  description?: string;

  @Field()
  completed: boolean;

  @Field(() => Task)
  task: Task;

  @Field(() => UserType, { nullable: true })
  assignedUser?: UserType;

  @Field()
  isValidated: boolean;

  @Field({ nullable: true })
  validationDate?: Date;

  @Field(() => ValidationRequest, { nullable: true })
  validationRequest?: ValidationRequest;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
