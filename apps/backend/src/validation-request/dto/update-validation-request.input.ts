import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateValidationRequestInput {
  @Field()
  status: string;

  @Field({ nullable: true })
  reason?: string;

  @Field({ nullable: true })
  validationDate?: Date;
}
