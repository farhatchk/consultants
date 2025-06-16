import { Field, InputType, Float, Int } from '@nestjs/graphql';
import {
  IsOptional,
  IsDate,
  IsNumber,
  IsInt,
  IsString,
  IsEmail,
  MinLength,
} from 'class-validator';
import { FileUpload, GraphQLUpload } from 'graphql-upload';

@InputType()
class OtherInfoItemInput {
  @Field()
  name: string;

  @Field()
  value: string;
}

@InputType()
export class CreateClientInput {
  @Field()
  @IsString()
  firstname: string;

  @Field()
  @IsString()
  lastname: string;

  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  @MinLength(8)
  password: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  denominationEntreprise?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  codeClient?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  matriculeFiscal?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  matriculeFiscal2?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  identifiantUnique?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  formeJuridique?: string;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  capitalSocial?: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  rne?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  adresseSiege?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  adresseUsine?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  secteur?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  activite?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  secteurActivite?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  dateEntreeActivite?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  organismeOctroi?: string;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateOctroi?: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  avantagesFiscaux?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  natureFiscale?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  regimeSecuSociale?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  numeroSecuriteSociale?: string;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  tauxCnss?: number;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  tauxAccidentTravail?: number;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateAffiliationSecuriteSociale?: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  avantagesSociaux?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  natureSociale?: string;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateDepartSociale?: Date;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateFinSociale?: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  langueContact?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  contact1?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  fonction1?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  contact2?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  fonction2?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  tel1?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  tel2?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  fax1?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  fax2?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  gsm1?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  gsm2?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  emailInstitutionnel1?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  emailInstitutionnel2?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  natureMission?: string;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateConclusion?: Date;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateDepartAffaire?: Date;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateFinAffaire?: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  renouvellement?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  dirigeantsSociaux?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  nomDirigeant?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  prenomDirigeant?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  phone?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  fonctionDirigeant?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  dureeMandat?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  pieceID?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  numeroPieceID?: string;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateNaissance?: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  affiliationSociale?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  telDirigeant?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  faxDirigeant?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  gsmDirigeant?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  natureAutorisation?: string;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateOctroiAutorisation?: Date;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  valableDu?: Date;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  valableAu?: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  regimeChange?: string;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateDemarrage?: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  ficheInvestissement?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  autorisationBCT?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  nombreEtablissements?: number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  attestation?: string;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateDepart?: Date;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  @IsDate()
  dateFin?: Date;

  @Field(() => [GraphQLUpload], { nullable: true })
  documentsAssocies?: FileUpload[];

  @Field(() => [OtherInfoItemInput], { nullable: true })
  @IsOptional()
  otherInfo?: OtherInfoItemInput[];

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  nature?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  collaboratorId?: string;
}
