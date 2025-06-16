import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Role } from '../role/role.type';
import { UserType } from '../user/user.type';

@ObjectType()
export class Staff {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  title: string;

  @Field(() => String, { nullable: true })
  phonePro: string;

  @Field(() => String, { nullable: true })
  phone?: string;

  @Field(() => String, { nullable: true })
  fax?: string;

  @Field(() => String, { nullable: true })
  address: string;

  @Field(() => String, { nullable: true })
  gender?: string;

  @Field(() => String, { nullable: true })
  country: string;

  @Field(() => String, { nullable: true })
  ville: string;

  @Field(() => String, { nullable: true })
  departement?: string;

  @Field(() => String, { nullable: true })
  postalCode?: string;

  @Field(() => UserType, { nullable: true })
  user: UserType;

  @Field(() => UserType, { nullable: true })
  manager: UserType;

  @Field(() => String, { nullable: true })
  userId?: string;

  @Field(() => Role, { nullable: true })
  role?: Role;

  @Field()
  isEnabled: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
