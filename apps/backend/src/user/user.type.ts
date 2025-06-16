import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
class TarificationType {
  @Field(() => Float)
  price: number;

  @Field()
  unit: string;

  @Field(() => [String])
  acceptedPaymentMethods: string[];
}

@ObjectType()
export class UserType {
  @Field(() => ID)
  id: string;

  @Field()
  firstname: string;

  @Field()
  lastname: string;

  @Field()
  email: string;

  @Field()
  password: string;

  @Field({ nullable: true })
  picture?: string;

  @Field()
  disponability: boolean;

  @Field({ nullable: true })
  history?: string;

  @Field({ nullable: true })
  numberOfKids?: number;

  @Field({ nullable: true })
  kidsSchool?: string;

  @Field(() => [String], { nullable: true })
  preferredActivities?: string[];

  @Field({ nullable: true })
  enterprise?: string;

  @Field({ nullable: true })
  licenceNumber?: string;

  @Field({ nullable: true })
  yearsOfExperience?: number;

  @Field()
  role: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TarificationType, { nullable: true })
  tarification?: TarificationType;

  @Field(() => [String], { nullable: true })
  languages?: string[];

  @Field(() => UserType, { nullable: true })
  consultant?: UserType;

  @Field({ nullable: true })
  consultantId: string;

  @Field({ nullable: true })
  lastConnected: Date;
}
