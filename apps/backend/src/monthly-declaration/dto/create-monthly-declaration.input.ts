import { InputType, Field } from '@nestjs/graphql';
import { InvoiceRowInput } from './invoice-row.input';

@InputType()
export class CreateMonthlyDeclarationInput {
  @Field(() => String)
  status: string;

  @Field(() => [InvoiceRowInput], { nullable: true })
  invoiceRows?: InvoiceRowInput[];
}
