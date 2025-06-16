import { Field, ObjectType, Float, Int } from '@nestjs/graphql';
import { UserType } from 'src/user/user.type';

@ObjectType()
export class Event {
  @Field()
  id: string;

  @Field()
  title: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field()
  start: Date;

  @Field()
  end: Date;

  @Field()
  type: string;

  @Field(() => [UserType], { nullable: true })
  participants: UserType[];

  @Field(() => String, { nullable: true })
  status: 'YES' | 'NO' | 'MAYBE';
}
