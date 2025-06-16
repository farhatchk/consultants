import { InputType, Field, ID } from '@nestjs/graphql';
import { IsUUID, IsBoolean, IsString, IsEmail } from 'class-validator';

@InputType()
export class CreateStaffInput {
  // User fields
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
  password: string;

  @Field(() => String, { nullable: true })
  gender?: string;

  // Staff fields
  @Field(() => ID, { nullable: true })
  @IsUUID()
  managerId?: string;

  @Field(() => ID, { nullable: true })
  @IsUUID()
  roleId?: string;

  @Field({ nullable: true })
  @IsBoolean()
  isEnabled?: boolean;

  @Field(() => String)
  title: string;

  @Field(() => String)
  phonePro: string;

  @Field(() => String, { nullable: true })
  phone?: string;

  @Field(() => String, { nullable: true })
  fax?: string;

  @Field(() => String)
  address: string;

  @Field(() => String)
  country: string;

  @Field(() => String)
  ville: string;

  @Field(() => String, { nullable: true })
  departement?: string;

  @Field(() => String, { nullable: true })
  postalCode?: string;
}

@InputType()
export class UpdateStaffInput {
  // User fields
  @Field(() => String, { nullable: true })
  @IsString()
  firstname?: string;

  @Field(() => String, { nullable: true })
  @IsString()
  lastname?: string;

  @Field(() => String, { nullable: true })
  @IsEmail()
  email?: string;

  @Field(() => String, { nullable: true })
  @IsString()
  password?: string;

  // Staff fields
  @Field(() => ID, { nullable: true })
  @IsUUID()
  managerId?: string;

  @Field(() => ID, { nullable: true })
  @IsUUID()
  roleId?: string;

  @Field({ nullable: true })
  @IsBoolean()
  isEnabled?: boolean;

  @Field(() => String, { nullable: true })
  title: string;

  @Field(() => String, { nullable: true })
  gender?: string;

  @Field(() => String, { nullable: true })
  phonePro: string;

  @Field(() => String, { nullable: true })
  phone?: string;

  @Field(() => String, { nullable: true })
  fax?: string;

  @Field(() => String, { nullable: true })
  address: string;

  @Field(() => String, { nullable: true })
  country: string;

  @Field(() => String, { nullable: true })
  ville: string;

  @Field(() => String, { nullable: true })
  departement?: string;

  @Field(() => String, { nullable: true })
  postalCode?: string;
}
