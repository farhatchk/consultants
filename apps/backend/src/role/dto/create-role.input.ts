import { InputType, Field, ID } from '@nestjs/graphql';
import { IsString, IsArray, IsUUID } from 'class-validator';

@InputType()
export class CreateRoleInput {
  @Field()
  @IsString()
  name: string;

  @Field(() => [String])
  @IsArray()
  @IsString({ each: true })
  permissions: string[];
}

@InputType()
export class UpdateRoleInput {
  @Field(() => ID)
  @IsUUID()
  id: string;

  @Field({ nullable: true })
  @IsString()
  name?: string;

  @Field(() => [String], { nullable: true })
  @IsArray()
  @IsString({ each: true })
  permissions?: string[];
}
