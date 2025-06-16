import { InputType, Field } from '@nestjs/graphql';
import { GraphQLUpload, FileUpload } from 'graphql-upload';

@InputType()
export class SearchInboxInput {
  @Field({ nullable: true })
  receiverId?: string;
}
