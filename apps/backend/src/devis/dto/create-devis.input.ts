import {
  InputType,
  Field,
  Float,
  GraphQLISODateTime,
  Int,
} from '@nestjs/graphql';

@InputType()
export class CreateDevisExtraInput {
  @Field()
  designation: string;

  @Field()
  qte: number;

  @Field(() => Float, { nullable: true })
  price?: number;

  @Field()
  tva: number;
}

@InputType()
export class CreateDevisInput {
  @Field()
  clientId: string;

  @Field({ nullable: true })
  devisId: string;

  @Field(() => GraphQLISODateTime)
  dateValidation: Date;

  @Field()
  conditionDeReglement: string;

  @Field()
  modeDeReglement: string;

  @Field(() => Int, { nullable: true })
  delaiLivraison?: number;

  @Field(() => GraphQLISODateTime, { nullable: true })
  dateLivraison?: Date;

  @Field({ nullable: true })
  type?: string;

  @Field({ nullable: true })
  devise?: string;

  @Field({ nullable: true })
  privateNote?: string;

  @Field({ nullable: true })
  publicNote?: string;

  @Field(() => Float, { nullable: true })
  price?: number;

  @Field(() => Float, { nullable: true })
  priceBeforeTax?: number;

  @Field(() => Float, { nullable: true })
  priceTax?: number;

  @Field(() => [CreateDevisExtraInput], { nullable: true })
  devisExtra?: CreateDevisExtraInput[];
}
