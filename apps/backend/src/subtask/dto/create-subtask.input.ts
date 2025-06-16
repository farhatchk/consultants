import { Field, InputType } from '@nestjs/graphql';
import { GraphQLUpload, FileUpload } from 'graphql-upload';

@InputType('SubtaskInput')
export class CreateSubtaskInput {
  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  completed: boolean;

  @Field({ nullable: true })
  assignedUserId?: string;

  @Field({ nullable: true })
  isValidated?: boolean;

  @Field({ nullable: true })
  order?: number;

  @Field(() => [GraphQLUpload], { nullable: true })
  files?: FileUpload[];
}
