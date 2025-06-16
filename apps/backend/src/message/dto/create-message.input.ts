import { InputType, Field } from '@nestjs/graphql';
import { FileUpload, GraphQLUpload } from 'graphql-upload';

@InputType()
export class CreateMessageInput {
  @Field(() => String, { nullable: true })
  content: string;

  @Field(() => [GraphQLUpload], { nullable: true })
  files?: FileUpload[];

  @Field({ nullable: true })
  inboxId?: string;

  @Field({ nullable: true })
  receiverId?: string;
}
