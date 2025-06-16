import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateValidationRequestInput {
  @Field({ nullable: true })
  supervisorId: string;

  @Field({ nullable: true })
  taskId?: string;

  @Field({ nullable: true })
  subTaskId?: string;

  @Field({ nullable: true })
  reason?: string;
}
