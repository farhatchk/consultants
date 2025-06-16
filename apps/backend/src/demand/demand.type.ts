import { Field, ObjectType } from '@nestjs/graphql';
import { UserType } from '../user/user.type';
import { Mission } from '../mission/mission.type';

@ObjectType()
export class Demand {
  @Field()
  id: string;

  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => [String])
  files: string[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => UserType)
  creator: UserType;

  @Field(() => UserType)
  receiver: UserType;

  @Field(() => [Mission])
  missions: Mission[];
}
