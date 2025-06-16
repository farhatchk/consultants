import { InputType, Field, Float } from '@nestjs/graphql';
import {
  IsOptional,
  IsString,
  IsInt,
  IsArray,
  IsBoolean,
} from 'class-validator';
import { FileUpload, GraphQLUpload } from 'graphql-upload';
import { LocationInput } from './create-user.input';

@InputType()
export class CareerPathInput {
  @Field()
  title: string;

  @Field()
  location: string;

  @Field()
  fromDate: string;

  @Field()
  toDate: string;
}

@InputType()
export class TarificationInput {
  @Field(() => Float)
  price: number;

  @Field()
  unit: string;

  @Field(() => [String])
  acceptedPaymentMethods: string[];
}

@InputType()
export class UpdateUserInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  consultantId?: string;

  @Field(() => LocationInput, { nullable: true })
  @IsOptional()
  location?: LocationInput;

  @Field(() => [CareerPathInput], { nullable: true })
  @IsOptional()
  professionalCareer?: CareerPathInput[];

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  email?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  firstname?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  lastname?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  role?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  password?: string;

  @IsOptional()
  @Field(() => GraphQLUpload, { nullable: true })
  picture?: FileUpload;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  disponability?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  history?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsInt()
  numberOfKids?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  kidsSchool?: string;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  preferredActivities?: string[];

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  enterprise?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  licenceNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsInt()
  yearsOfExperience?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @Field(() => TarificationInput, { nullable: true })
  @IsOptional()
  tarification?: TarificationInput;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  languages?: string[];

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsString()
  lastConnected?: Date;
}
