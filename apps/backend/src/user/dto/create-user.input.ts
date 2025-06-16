import { InputType, Field } from '@nestjs/graphql';
import { FileUpload, GraphQLUpload } from 'graphql-upload';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

@InputType()
export class LocationInput {
  @Field()
  latitude: number;

  @Field()
  longitude: number;
}

@InputType()
export class CreateUserInput {
  @Field()
  @IsString()
  firstname: string;

  @Field()
  @IsString()
  lastname: string;

  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  @MinLength(8)
  password: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  consultantId?: string;

  @Field(() => LocationInput, { nullable: true })
  @IsOptional()
  location?: LocationInput;

  @Field(() => GraphQLUpload, { nullable: true })
  picture?: FileUpload;

  @Field(() => String, { nullable: true })
  role?: string;
}
