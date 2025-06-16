import { Field, InputType, Float, Int } from '@nestjs/graphql';
import {
  IsOptional,
  IsDate,
  IsNumber,
  IsInt,
  IsString,
  IsEmail,
  MinLength,
} from 'class-validator';
import { FileUpload, GraphQLUpload } from 'graphql-upload';

// id           String   @id @default(cuid())
//   title        String
//   description  String?
//   start        DateTime
//   end          DateTime
//   createdAt    DateTime @default(now())
//   updatedAt    DateTime @updatedAt
//   participants User[] @relation("EventParticipants")

@InputType()
export class CreateEventInput {
  @Field()
  @IsString()
  title: string;

  @Field({ nullable: true })
  @IsOptional()
  description?: string;

  @Field()
  @IsDate()
  start: Date;

  @Field()
  @IsDate()
  end: Date;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  clientId: string;

  @Field(() => String, { nullable: true })
  status: 'YES' | 'NO' | 'MAYBE';

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  type?: string;
}
