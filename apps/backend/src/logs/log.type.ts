import { ObjectType, Field, ID } from '@nestjs/graphql';
import { UserType } from '../user/user.type';

@ObjectType()
export class Log {
  @Field(() => ID)
  id: string;

  @Field()
  action: string;

  @Field()
  message: string;

  @Field(() => UserType)
  actor: UserType;

  @Field(() => [UserType], { nullable: true })
  targets?: UserType[];

  @Field(() => Date)
  createdAt: Date;

  @Field(() => String, { nullable: true })
  metadata?: string;
}
