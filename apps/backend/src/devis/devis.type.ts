import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Client } from '../client/client.type';
import { UserType } from '../user/user.type';

@ObjectType()
export class DevisExtra {
  @Field(() => String)
  id: string;

  @Field({ nullable: true })
  designation?: string;

  @Field(() => Int, { nullable: true })
  qte?: number;

  @Field(() => Float, { nullable: true })
  price?: number;

  @Field(() => Int, { nullable: true })
  tva?: number;

  @Field(() => String, { nullable: true })
  devisId?: string;
}

@ObjectType()
export class Devis {
  @Field(() => String)
  id: string;

  @Field(() => String)
  ref: string;

  @Field(() => String)
  clientId: string;

  @Field(() => Client)
  client: Client;

  @Field(() => String)
  creatorId: string;

  @Field(() => UserType)
  creator: UserType;

  @Field(() => Date)
  dateValidation: Date;

  @Field()
  conditionDeReglement: string;

  @Field()
  modeDeReglement: string;

  @Field(() => Int, { nullable: true })
  delaiLivraison?: number;

  @Field(() => Date, { nullable: true })
  dateLivraison?: Date;

  @Field({ nullable: true })
  type?: string;

  @Field({ nullable: true })
  devise?: string;

  @Field({ nullable: true })
  privateNote?: string;

  @Field({ nullable: true })
  publicNote?: string;

  @Field(() => [DevisExtra], { nullable: 'itemsAndList' })
  devisExtra?: DevisExtra[];

  @Field(() => Devis, { nullable: true })
  devisBC?: Devis;

  @Field(() => Float, { nullable: true })
  price?: number;

  @Field(() => Float, { nullable: true })
  priceBeforeTax?: number;

  @Field(() => Float, { nullable: true })
  priceTax?: number;

  @Field({ nullable: true })
  status?: string;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
