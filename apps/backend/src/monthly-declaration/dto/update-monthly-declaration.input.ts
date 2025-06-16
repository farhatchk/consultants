import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateMonthlyDeclarationInput } from './create-monthly-declaration.input';

@InputType()
export class UpdateMonthlyDeclarationInput extends PartialType(
  CreateMonthlyDeclarationInput,
) {
  @Field(() => String)
  id: string;
}
