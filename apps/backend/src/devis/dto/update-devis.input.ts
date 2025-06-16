import {
  InputType,
  Field,
  Float,
  GraphQLISODateTime,
  Int,
} from '@nestjs/graphql';

@InputType()
export class UpdateDevisExtraInput {
  @Field(() => String, { nullable: true })
  id?: string;

  @Field({ nullable: true })
  designation?: string;

  @Field(() => Int, { nullable: true })
  qte?: number;

  @Field(() => Float, { nullable: true })
  price?: number;

  @Field(() => Int, { nullable: true })
  tva?: number;
}

@InputType()
export class UpdateDevisInput {
  @Field({ nullable: true })
  clientId: string;

  @Field({ nullable: true })
  devisId: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  dateValidation: Date;

  @Field({ nullable: true })
  conditionDeReglement: string;

  @Field({ nullable: true })
  modeDeReglement: string;

  @Field(() => Int, { nullable: true })
  delaiLivraison?: number;

  @Field(() => GraphQLISODateTime, { nullable: true })
  dateLivraison?: Date;

  @Field({ nullable: true })
  privateNote?: string;

  @Field({ nullable: true })
  publicNote?: string;

  @Field({ nullable: true })
  status?: string;

  @Field({ nullable: true })
  devise?: string;

  @Field(() => Float, { nullable: true })
  price?: number;

  @Field(() => Float, { nullable: true })
  priceBeforeTax?: number;

  @Field(() => Float, { nullable: true })
  priceTax?: number;

  @Field(() => [UpdateDevisExtraInput], { nullable: true })
  devisExtra?: UpdateDevisExtraInput[];
}
