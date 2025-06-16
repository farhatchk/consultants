import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class FilterClientsInput {
  @Field({ nullable: true })
  search?: string;
}
