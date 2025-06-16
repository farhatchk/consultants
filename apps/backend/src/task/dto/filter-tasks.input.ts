import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class FilterTasksInput {
  @Field({ nullable: true })
  search?: string;

  @Field({ nullable: true })
  clientId?: string;

  @Field({ nullable: true })
  staffId?: string;

  @Field({ nullable: true })
  priority?: string;

  @Field({ nullable: true })
  status?: string;

  @Field({ nullable: true })
  requiresValidation?: boolean;

  @Field({ nullable: true })
  isValidated?: boolean;
}
