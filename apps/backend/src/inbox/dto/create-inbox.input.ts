// src/inbox/dto/create-inbox.input.ts

import { InputType, Field } from '@nestjs/graphql';
import { GraphQLUpload, FileUpload } from 'graphql-upload'; // For file upload support

@InputType()
export class CreateInboxInput {
  @Field()
  isGroup: boolean;

  @Field({ nullable: true })
  title?: string;

  @Field(() => GraphQLUpload, { nullable: true }) // Accepts file uploads
  image?: FileUpload;

  @Field({ nullable: true })
  isPublic?: boolean;

  @Field(() => [String]) // Array of member IDs
  members: string[];

  @Field(() => [String], { nullable: true }) // Array of admin user IDs
  adminIds?: string[];
}

@InputType()
export class UpdateInboxInput {
  @Field({ nullable: true })
  title?: string;

  @Field(() => GraphQLUpload, { nullable: true }) // Accepts file uploads
  image?: FileUpload;
}
