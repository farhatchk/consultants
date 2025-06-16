import { ObjectType, Field, ID, Float, Int } from '@nestjs/graphql';

@ObjectType()
export class MonthlyDeclarationType {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  status: string;

  @Field(() => String)
  userId: string;

  @Field(() => [InvoiceRowType])
  invoiceRows: InvoiceRowType[];

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
@ObjectType()
export class InvoiceRowType {
  @Field(() => String)
  id: string;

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
