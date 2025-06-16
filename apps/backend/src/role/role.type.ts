import { ObjectType, Field, ID } from '@nestjs/graphql';
import { UserType as User } from '../user/user.type';
import { Staff } from '../staff/staff.type';

@ObjectType()
export class Role {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field(() => [String])
  permissions: string[];

  @Field(() => User)
  createdBy: User;

  @Field(() => [Staff], { nullable: true })
  staff?: Staff[];

  @Field()
  createdById: string;
}
