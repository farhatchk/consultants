import { InputType, Field } from '@nestjs/graphql';
import { FileUpload, GraphQLUpload } from 'graphql-upload';

@InputType()
export class CreateDemandInput {
  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => [GraphQLUpload], { nullable: true })
  files?: FileUpload[];

  @Field()
  receiverId: string;
}
