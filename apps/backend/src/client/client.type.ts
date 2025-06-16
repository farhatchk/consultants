import { Field, ObjectType, Float, Int } from '@nestjs/graphql';
import { UserType } from 'src/user/user.type';

@ObjectType()
class OtherInfoItem {
  @Field()
  name: string;

  @Field()
  value: string;
}

@ObjectType()
export class Client {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field(() => String, { nullable: true })
  denominationEntreprise?: string;

  @Field(() => String, { nullable: true })
  codeClient?: string;

  @Field(() => String, { nullable: true })
  matriculeFiscal?: string;

  @Field(() => String, { nullable: true })
  matriculeFiscal2?: string;

  @Field(() => String, { nullable: true })
  identifiantUnique?: string;

  @Field(() => String, { nullable: true })
  formeJuridique?: string;

  @Field(() => Float, { nullable: true })
  capitalSocial?: number;

  @Field(() => String, { nullable: true })
  rne?: string;

  @Field(() => String, { nullable: true })
  adresseSiege?: string;

  @Field(() => String, { nullable: true })
  adresseUsine?: string;

  @Field(() => String, { nullable: true })
  secteur?: string;

  @Field(() => String, { nullable: true })
  activite?: string;

  @Field(() => String, { nullable: true })
  secteurActivite?: string;

  @Field(() => String, { nullable: true })
  avantagesFiscaux?: string;

  @Field(() => String, { nullable: true })
  natureFiscale?: string;

  @Field(() => String, { nullable: true })
  organismeOctroi?: string;

  @Field(() => Date, { nullable: true })
  dateOctroi?: Date;

  @Field(() => Date, { nullable: true })
  dateEntreeActivite?: Date;

  @Field(() => String, { nullable: true })
  regimeSecuSociale?: string;

  @Field(() => String, { nullable: true })
  numeroSecuriteSociale?: string;

  @Field(() => Float, { nullable: true })
  tauxCnss?: number;

  @Field(() => Float, { nullable: true })
  tauxAccidentTravail?: number;

  @Field(() => String, { nullable: true })
  affiliationSociale?: string;

  @Field(() => Date, { nullable: true })
  dateAffiliationSecuriteSociale?: Date;

  @Field(() => String, { nullable: true })
  avantagesSociaux?: string;

  @Field(() => String, { nullable: true })
  natureSociale?: string;

  @Field(() => Date, { nullable: true })
  dateDepartSociale?: Date;

  @Field(() => Date, { nullable: true })
  dateFinSociale?: Date;

  @Field(() => String, { nullable: true })
  dirigeantsSociaux?: string;

  @Field(() => String, { nullable: true })
  nomDirigeant?: string;

  @Field(() => String, { nullable: true })
  prenomDirigeant?: string;

  @Field(() => String, { nullable: true })
  fonctionDirigeant?: string;

  @Field(() => String, { nullable: true })
  pieceID?: string;

  @Field(() => String, { nullable: true })
  numeroPieceID?: string;

  @Field(() => String, { nullable: true })
  telDirigeant?: string;

  @Field(() => String, { nullable: true })
  faxDirigeant?: string;

  @Field(() => String, { nullable: true })
  gsmDirigeant?: string;

  @Field(() => Date, { nullable: true })
  dateNaissance?: Date;

  @Field(() => String, { nullable: true })
  dureeMandat?: string;

  @Field(() => String, { nullable: true })
  langueContact?: string;

  @Field(() => String, { nullable: true })
  contact1?: string;

  @Field(() => String, { nullable: true })
  fonction1?: string;

  @Field(() => String, { nullable: true })
  tel1?: string;

  @Field(() => String, { nullable: true })
  fax1?: string;

  @Field(() => String, { nullable: true })
  gsm1?: string;

  @Field(() => String, { nullable: true })
  emailInstitutionnel1?: string;

  @Field(() => String, { nullable: true })
  contact2?: string;

  @Field(() => String, { nullable: true })
  fonction2?: string;

  @Field(() => String, { nullable: true })
  tel2?: string;

  @Field(() => String, { nullable: true })
  fax2?: string;

  @Field(() => String, { nullable: true })
  gsm2?: string;

  @Field(() => String, { nullable: true })
  emailInstitutionnel2?: string;

  @Field(() => String, { nullable: true })
  natureAutorisation?: string;

  @Field(() => Date, { nullable: true })
  dateOctroiAutorisation?: Date;

  @Field(() => Date, { nullable: true })
  valableDu?: Date;

  @Field(() => Date, { nullable: true })
  valableAu?: Date;

  @Field(() => String, { nullable: true })
  regimeChange?: string;

  @Field(() => Date, { nullable: true })
  dateDemarrage?: Date;

  @Field(() => String, { nullable: true })
  ficheInvestissement?: string;

  @Field(() => String, { nullable: true })
  autorisationBCT?: string;

  @Field(() => String, { nullable: true })
  natureMission?: string;

  @Field(() => Date, { nullable: true })
  dateConclusion?: Date;

  @Field(() => Date, { nullable: true })
  dateDepartAffaire?: Date;

  @Field(() => Date, { nullable: true })
  dateFinAffaire?: Date;

  @Field(() => String, { nullable: true })
  renouvellement?: string;

  @Field(() => [String], { nullable: true })
  documentsAssocies?: string[];

  @Field(() => [OtherInfoItem], { nullable: true })
  otherInfo?: OtherInfoItem[];

  @Field(() => String, { nullable: true })
  phone?: string;

  @Field(() => String, { nullable: true })
  nature?: string;

  @Field(() => UserType)
  user: UserType;

  @Field()
  userId: string;

  @Field(() => Int, { nullable: true })
  nombreEtablissements?: number;

  @Field(() => String, { nullable: true })
  attestation?: string;

  @Field(() => Date, { nullable: true })
  dateDepart?: Date;

  @Field(() => Date, { nullable: true })
  dateFin?: Date;

  @Field(() => UserType, { nullable: true })
  collaborator?: UserType;
}
