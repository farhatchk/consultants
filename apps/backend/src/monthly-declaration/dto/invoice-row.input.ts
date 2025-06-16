import { InputType, Field, Float, Int } from '@nestjs/graphql';

@InputType()
export class InvoiceRowInput {
  @Field(() => String)
  invoiceNumber: string;

  @Field(() => String)
  date: string;

  @Field(() => String)
  currency: string;

  @Field(() => Float)
  exchangeRate: number;

  @Field(() => Float)
  amount: number;

  @Field(() => Float)
  amountBeforeTax: number;

  @Field(() => Float)
  vatRate: number;

  @Field(() => Float)
  vat: number;

  @Field(() => Float)
  totalAmount: number;

  @Field(() => Float)
  rs: number;

  @Field(() => Float)
  expenseReimbursement: number;

  @Field(() => Float)
  stamp: number;

  @Field(() => Float)
  netAmount: number;

  @Field(() => Float)
  advance: number;

  @Field(() => Float)
  total: number;

  @Field(() => String)
  client: string;

  @Field(() => String)
  observations: string;

  @Field(() => String)
  bcUsed: string;

  @Field(() => String)
  authorizationNumber: string;

  @Field(() => String)
  authorizationDate: string;

  @Field(() => String)
  request: string;

  @Field(() => String, { nullable: true })
  attRs?: string;

  @Field(() => String)
  collectionDate: string;

  @Field(() => String)
  regulationNature: string;

  @Field(() => String)
  regulationRef: string;

  @Field(() => String)
  clientCode: string;

  @Field(() => Int)
  month: number;
}
