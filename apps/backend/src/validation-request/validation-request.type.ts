import { Field, ID, ObjectType } from '@nestjs/graphql';
import { UserType } from '../user/user.type';
import { Task } from '../task/task.type';
import { Subtask } from '../task/subtask.type';

@ObjectType()
export class ValidationRequest {
  @Field(() => ID)
  id: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => UserType, { nullable: true })
  requester: UserType;

  @Field({ nullable: true })
  requesterId: string;

  @Field(() => UserType, { nullable: true })
  supervisor: UserType;

  @Field({ nullable: true })
  supervisorId: string;

  @Field(() => Task, { nullable: true })
  task?: Task;

  @Field({ nullable: true })
  taskId?: string;

  @Field(() => Subtask, { nullable: true })
  subTask?: Subtask;

  @Field({ nullable: true })
  subTaskId?: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  reason?: string;

  @Field({ nullable: true })
  validationDate?: Date;
}
