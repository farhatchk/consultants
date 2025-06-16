import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
};

export type CareerPathInput = {
  fromDate: Scalars['String']['input'];
  location: Scalars['String']['input'];
  title: Scalars['String']['input'];
  toDate: Scalars['String']['input'];
};

export type Client = {
  __typename?: 'Client';
  activite?: Maybe<Scalars['String']['output']>;
  adresseSiege?: Maybe<Scalars['String']['output']>;
  adresseUsine?: Maybe<Scalars['String']['output']>;
  affiliationSociale?: Maybe<Scalars['String']['output']>;
  attestation?: Maybe<Scalars['String']['output']>;
  autorisationBCT?: Maybe<Scalars['String']['output']>;
  avantagesFiscaux?: Maybe<Scalars['String']['output']>;
  avantagesSociaux?: Maybe<Scalars['String']['output']>;
  capitalSocial?: Maybe<Scalars['Float']['output']>;
  codeClient?: Maybe<Scalars['String']['output']>;
  collaborator?: Maybe<UserType>;
  contact1?: Maybe<Scalars['String']['output']>;
  contact2?: Maybe<Scalars['String']['output']>;
  dateAffiliationSecuriteSociale?: Maybe<Scalars['DateTime']['output']>;
  dateConclusion?: Maybe<Scalars['DateTime']['output']>;
  dateDemarrage?: Maybe<Scalars['DateTime']['output']>;
  dateDepart?: Maybe<Scalars['DateTime']['output']>;
  dateDepartAffaire?: Maybe<Scalars['DateTime']['output']>;
  dateDepartSociale?: Maybe<Scalars['DateTime']['output']>;
  dateEntreeActivite?: Maybe<Scalars['DateTime']['output']>;
  dateFin?: Maybe<Scalars['DateTime']['output']>;
  dateFinAffaire?: Maybe<Scalars['DateTime']['output']>;
  dateFinSociale?: Maybe<Scalars['DateTime']['output']>;
  dateNaissance?: Maybe<Scalars['DateTime']['output']>;
  dateOctroi?: Maybe<Scalars['DateTime']['output']>;
  dateOctroiAutorisation?: Maybe<Scalars['DateTime']['output']>;
  denominationEntreprise?: Maybe<Scalars['String']['output']>;
  dirigeantsSociaux?: Maybe<Scalars['String']['output']>;
  documentsAssocies?: Maybe<Array<Scalars['String']['output']>>;
  dureeMandat?: Maybe<Scalars['String']['output']>;
  emailInstitutionnel1?: Maybe<Scalars['String']['output']>;
  emailInstitutionnel2?: Maybe<Scalars['String']['output']>;
  fax1?: Maybe<Scalars['String']['output']>;
  fax2?: Maybe<Scalars['String']['output']>;
  faxDirigeant?: Maybe<Scalars['String']['output']>;
  ficheInvestissement?: Maybe<Scalars['String']['output']>;
  fonction1?: Maybe<Scalars['String']['output']>;
  fonction2?: Maybe<Scalars['String']['output']>;
  fonctionDirigeant?: Maybe<Scalars['String']['output']>;
  formeJuridique?: Maybe<Scalars['String']['output']>;
  gsm1?: Maybe<Scalars['String']['output']>;
  gsm2?: Maybe<Scalars['String']['output']>;
  gsmDirigeant?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  identifiantUnique?: Maybe<Scalars['String']['output']>;
  langueContact?: Maybe<Scalars['String']['output']>;
  matriculeFiscal?: Maybe<Scalars['String']['output']>;
  matriculeFiscal2?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  nature?: Maybe<Scalars['String']['output']>;
  natureAutorisation?: Maybe<Scalars['String']['output']>;
  natureFiscale?: Maybe<Scalars['String']['output']>;
  natureMission?: Maybe<Scalars['String']['output']>;
  natureSociale?: Maybe<Scalars['String']['output']>;
  nomDirigeant?: Maybe<Scalars['String']['output']>;
  nombreEtablissements?: Maybe<Scalars['Int']['output']>;
  numeroPieceID?: Maybe<Scalars['String']['output']>;
  numeroSecuriteSociale?: Maybe<Scalars['String']['output']>;
  organismeOctroi?: Maybe<Scalars['String']['output']>;
  otherInfo?: Maybe<Array<OtherInfoItem>>;
  phone?: Maybe<Scalars['String']['output']>;
  pieceID?: Maybe<Scalars['String']['output']>;
  prenomDirigeant?: Maybe<Scalars['String']['output']>;
  regimeChange?: Maybe<Scalars['String']['output']>;
  regimeSecuSociale?: Maybe<Scalars['String']['output']>;
  renouvellement?: Maybe<Scalars['String']['output']>;
  rne?: Maybe<Scalars['String']['output']>;
  secteur?: Maybe<Scalars['String']['output']>;
  secteurActivite?: Maybe<Scalars['String']['output']>;
  tauxAccidentTravail?: Maybe<Scalars['Float']['output']>;
  tauxCnss?: Maybe<Scalars['Float']['output']>;
  tel1?: Maybe<Scalars['String']['output']>;
  tel2?: Maybe<Scalars['String']['output']>;
  telDirigeant?: Maybe<Scalars['String']['output']>;
  user: UserType;
  userId: Scalars['String']['output'];
  valableAu?: Maybe<Scalars['DateTime']['output']>;
  valableDu?: Maybe<Scalars['DateTime']['output']>;
};

export type CreateClientInput = {
  activite?: InputMaybe<Scalars['String']['input']>;
  adresseSiege?: InputMaybe<Scalars['String']['input']>;
  adresseUsine?: InputMaybe<Scalars['String']['input']>;
  affiliationSociale?: InputMaybe<Scalars['String']['input']>;
  attestation?: InputMaybe<Scalars['String']['input']>;
  autorisationBCT?: InputMaybe<Scalars['String']['input']>;
  avantagesFiscaux?: InputMaybe<Scalars['String']['input']>;
  avantagesSociaux?: InputMaybe<Scalars['String']['input']>;
  capitalSocial?: InputMaybe<Scalars['Float']['input']>;
  codeClient?: InputMaybe<Scalars['String']['input']>;
  collaboratorId?: InputMaybe<Scalars['String']['input']>;
  contact1?: InputMaybe<Scalars['String']['input']>;
  contact2?: InputMaybe<Scalars['String']['input']>;
  dateAffiliationSecuriteSociale?: InputMaybe<Scalars['DateTime']['input']>;
  dateConclusion?: InputMaybe<Scalars['DateTime']['input']>;
  dateDemarrage?: InputMaybe<Scalars['DateTime']['input']>;
  dateDepart?: InputMaybe<Scalars['DateTime']['input']>;
  dateDepartAffaire?: InputMaybe<Scalars['DateTime']['input']>;
  dateDepartSociale?: InputMaybe<Scalars['DateTime']['input']>;
  dateEntreeActivite?: InputMaybe<Scalars['String']['input']>;
  dateFin?: InputMaybe<Scalars['DateTime']['input']>;
  dateFinAffaire?: InputMaybe<Scalars['DateTime']['input']>;
  dateFinSociale?: InputMaybe<Scalars['DateTime']['input']>;
  dateNaissance?: InputMaybe<Scalars['DateTime']['input']>;
  dateOctroi?: InputMaybe<Scalars['DateTime']['input']>;
  dateOctroiAutorisation?: InputMaybe<Scalars['DateTime']['input']>;
  denominationEntreprise?: InputMaybe<Scalars['String']['input']>;
  dirigeantsSociaux?: InputMaybe<Scalars['String']['input']>;
  documentsAssocies?: InputMaybe<Array<Scalars['Upload']['input']>>;
  dureeMandat?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  emailInstitutionnel1?: InputMaybe<Scalars['String']['input']>;
  emailInstitutionnel2?: InputMaybe<Scalars['String']['input']>;
  fax1?: InputMaybe<Scalars['String']['input']>;
  fax2?: InputMaybe<Scalars['String']['input']>;
  faxDirigeant?: InputMaybe<Scalars['String']['input']>;
  ficheInvestissement?: InputMaybe<Scalars['String']['input']>;
  firstname: Scalars['String']['input'];
  fonction1?: InputMaybe<Scalars['String']['input']>;
  fonction2?: InputMaybe<Scalars['String']['input']>;
  fonctionDirigeant?: InputMaybe<Scalars['String']['input']>;
  formeJuridique?: InputMaybe<Scalars['String']['input']>;
  gsm1?: InputMaybe<Scalars['String']['input']>;
  gsm2?: InputMaybe<Scalars['String']['input']>;
  gsmDirigeant?: InputMaybe<Scalars['String']['input']>;
  identifiantUnique?: InputMaybe<Scalars['String']['input']>;
  langueContact?: InputMaybe<Scalars['String']['input']>;
  lastname: Scalars['String']['input'];
  matriculeFiscal?: InputMaybe<Scalars['String']['input']>;
  matriculeFiscal2?: InputMaybe<Scalars['String']['input']>;
  nature?: InputMaybe<Scalars['String']['input']>;
  natureAutorisation?: InputMaybe<Scalars['String']['input']>;
  natureFiscale?: InputMaybe<Scalars['String']['input']>;
  natureMission?: InputMaybe<Scalars['String']['input']>;
  natureSociale?: InputMaybe<Scalars['String']['input']>;
  nomDirigeant?: InputMaybe<Scalars['String']['input']>;
  nombreEtablissements?: InputMaybe<Scalars['Int']['input']>;
  numeroPieceID?: InputMaybe<Scalars['String']['input']>;
  numeroSecuriteSociale?: InputMaybe<Scalars['String']['input']>;
  organismeOctroi?: InputMaybe<Scalars['String']['input']>;
  otherInfo?: InputMaybe<Array<OtherInfoItemInput>>;
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  pieceID?: InputMaybe<Scalars['String']['input']>;
  prenomDirigeant?: InputMaybe<Scalars['String']['input']>;
  regimeChange?: InputMaybe<Scalars['String']['input']>;
  regimeSecuSociale?: InputMaybe<Scalars['String']['input']>;
  renouvellement?: InputMaybe<Scalars['String']['input']>;
  rne?: InputMaybe<Scalars['String']['input']>;
  secteur?: InputMaybe<Scalars['String']['input']>;
  secteurActivite?: InputMaybe<Scalars['String']['input']>;
  tauxAccidentTravail?: InputMaybe<Scalars['Float']['input']>;
  tauxCnss?: InputMaybe<Scalars['Float']['input']>;
  tel1?: InputMaybe<Scalars['String']['input']>;
  tel2?: InputMaybe<Scalars['String']['input']>;
  telDirigeant?: InputMaybe<Scalars['String']['input']>;
  valableAu?: InputMaybe<Scalars['DateTime']['input']>;
  valableDu?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CreateDemandInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  files?: InputMaybe<Array<Scalars['Upload']['input']>>;
  receiverId: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type CreateDevisExtraInput = {
  designation: Scalars['String']['input'];
  price?: InputMaybe<Scalars['Float']['input']>;
  qte: Scalars['Float']['input'];
  tva: Scalars['Float']['input'];
};

export type CreateDevisInput = {
  clientId: Scalars['String']['input'];
  conditionDeReglement: Scalars['String']['input'];
  dateLivraison?: InputMaybe<Scalars['DateTime']['input']>;
  dateValidation: Scalars['DateTime']['input'];
  delaiLivraison?: InputMaybe<Scalars['Int']['input']>;
  devisExtra?: InputMaybe<Array<CreateDevisExtraInput>>;
  devisId?: InputMaybe<Scalars['String']['input']>;
  devise?: InputMaybe<Scalars['String']['input']>;
  modeDeReglement: Scalars['String']['input'];
  price?: InputMaybe<Scalars['Float']['input']>;
  priceBeforeTax?: InputMaybe<Scalars['Float']['input']>;
  priceTax?: InputMaybe<Scalars['Float']['input']>;
  privateNote?: InputMaybe<Scalars['String']['input']>;
  publicNote?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEventInput = {
  clientId?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  end: Scalars['DateTime']['input'];
  start: Scalars['DateTime']['input'];
  status?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  type?: InputMaybe<Scalars['String']['input']>;
};

export type CreateInboxInput = {
  adminIds?: InputMaybe<Array<Scalars['String']['input']>>;
  image?: InputMaybe<Scalars['Upload']['input']>;
  isGroup: Scalars['Boolean']['input'];
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  members: Array<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type CreateMessageInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  files?: InputMaybe<Array<Scalars['Upload']['input']>>;
  inboxId?: InputMaybe<Scalars['String']['input']>;
  receiverId?: InputMaybe<Scalars['String']['input']>;
};

export type CreateMissionInput = {
  clientId: Scalars['String']['input'];
  cost?: InputMaybe<Scalars['Float']['input']>;
  demandId: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  files?: InputMaybe<Array<Scalars['Upload']['input']>>;
  progress?: InputMaybe<Scalars['Float']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  type: MissionType;
};

export type CreateMonthlyDeclarationInput = {
  invoiceRows?: InputMaybe<Array<InvoiceRowInput>>;
  status: Scalars['String']['input'];
};

export type CreateRoleInput = {
  name: Scalars['String']['input'];
  permissions: Array<Scalars['String']['input']>;
};

export type CreateStaffInput = {
  address: Scalars['String']['input'];
  country: Scalars['String']['input'];
  departement?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  fax?: InputMaybe<Scalars['String']['input']>;
  firstname: Scalars['String']['input'];
  gender?: InputMaybe<Scalars['String']['input']>;
  isEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  lastname: Scalars['String']['input'];
  managerId?: InputMaybe<Scalars['ID']['input']>;
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  phonePro: Scalars['String']['input'];
  postalCode?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['ID']['input']>;
  title: Scalars['String']['input'];
  ville: Scalars['String']['input'];
};

export type CreateTaskInput = {
  assignedUserIds?: InputMaybe<Array<Scalars['String']['input']>>;
  billableFee?: InputMaybe<Scalars['Float']['input']>;
  calendarEventId?: InputMaybe<Scalars['String']['input']>;
  clientId?: InputMaybe<Scalars['String']['input']>;
  costEstimate?: InputMaybe<Scalars['Float']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  dueDate?: InputMaybe<Scalars['DateTime']['input']>;
  estimatedTime?: InputMaybe<Scalars['String']['input']>;
  feeEstimate?: InputMaybe<Scalars['Float']['input']>;
  files?: InputMaybe<Array<Scalars['Upload']['input']>>;
  importance?: InputMaybe<Scalars['String']['input']>;
  isCalendarEvent?: InputMaybe<Scalars['Boolean']['input']>;
  isValidated?: InputMaybe<Scalars['Boolean']['input']>;
  links: Array<Scalars['String']['input']>;
  missionId?: InputMaybe<Scalars['String']['input']>;
  progress: Scalars['Float']['input'];
  requiresValidation?: InputMaybe<Scalars['Boolean']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  subtasks?: InputMaybe<Array<SubtaskInput>>;
  title: Scalars['String']['input'];
  validationType?: InputMaybe<Scalars['String']['input']>;
  validatorId?: InputMaybe<Scalars['String']['input']>;
};

export type CreateUserInput = {
  consultantId?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  firstname: Scalars['String']['input'];
  lastname: Scalars['String']['input'];
  location?: InputMaybe<LocationInput>;
  password: Scalars['String']['input'];
  picture?: InputMaybe<Scalars['Upload']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
};

export type CreateValidationRequestInput = {
  reason?: InputMaybe<Scalars['String']['input']>;
  subTaskId?: InputMaybe<Scalars['String']['input']>;
  supervisorId?: InputMaybe<Scalars['String']['input']>;
  taskId?: InputMaybe<Scalars['String']['input']>;
};

export type Demand = {
  __typename?: 'Demand';
  createdAt: Scalars['DateTime']['output'];
  creator: UserType;
  description?: Maybe<Scalars['String']['output']>;
  files: Array<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  missions: Array<Mission>;
  receiver: UserType;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Devis = {
  __typename?: 'Devis';
  client: Client;
  clientId: Scalars['String']['output'];
  conditionDeReglement: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  creator: UserType;
  creatorId: Scalars['String']['output'];
  dateLivraison?: Maybe<Scalars['DateTime']['output']>;
  dateValidation: Scalars['DateTime']['output'];
  delaiLivraison?: Maybe<Scalars['Int']['output']>;
  devisBC?: Maybe<Devis>;
  devisExtra?: Maybe<Array<Maybe<DevisExtra>>>;
  devise?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  modeDeReglement: Scalars['String']['output'];
  price?: Maybe<Scalars['Float']['output']>;
  priceBeforeTax?: Maybe<Scalars['Float']['output']>;
  priceTax?: Maybe<Scalars['Float']['output']>;
  privateNote?: Maybe<Scalars['String']['output']>;
  publicNote?: Maybe<Scalars['String']['output']>;
  ref: Scalars['String']['output'];
  status?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type DevisExtra = {
  __typename?: 'DevisExtra';
  designation?: Maybe<Scalars['String']['output']>;
  devisId?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  price?: Maybe<Scalars['Float']['output']>;
  qte?: Maybe<Scalars['Int']['output']>;
  tva?: Maybe<Scalars['Int']['output']>;
};

export type Event = {
  __typename?: 'Event';
  description?: Maybe<Scalars['String']['output']>;
  end: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  participants?: Maybe<Array<UserType>>;
  start: Scalars['DateTime']['output'];
  status?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type FilterClientsInput = {
  search?: InputMaybe<Scalars['String']['input']>;
};

export type FilterEventsInput = {
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type FilterTasksInput = {
  clientId?: InputMaybe<Scalars['String']['input']>;
  isValidated?: InputMaybe<Scalars['Boolean']['input']>;
  priority?: InputMaybe<Scalars['String']['input']>;
  requiresValidation?: InputMaybe<Scalars['Boolean']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  staffId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export type Inbox = {
  __typename?: 'Inbox';
  adminUsers?: Maybe<Array<UserType>>;
  createdAt: Scalars['DateTime']['output'];
  creator: UserType;
  id: Scalars['String']['output'];
  image?: Maybe<Scalars['String']['output']>;
  isGroup: Scalars['Boolean']['output'];
  isPublic?: Maybe<Scalars['Boolean']['output']>;
  lastMessage?: Maybe<Scalars['String']['output']>;
  lastMessageDate?: Maybe<Scalars['DateTime']['output']>;
  lastMessageSender?: Maybe<UserType>;
  members: Array<UserType>;
  messages?: Maybe<Array<Message>>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type InvoiceRowInput = {
  advance: Scalars['Float']['input'];
  amount: Scalars['Float']['input'];
  amountBeforeTax: Scalars['Float']['input'];
  attRs?: InputMaybe<Scalars['String']['input']>;
  authorizationDate: Scalars['String']['input'];
  authorizationNumber: Scalars['String']['input'];
  bcUsed: Scalars['String']['input'];
  client: Scalars['String']['input'];
  clientCode: Scalars['String']['input'];
  collectionDate: Scalars['String']['input'];
  currency: Scalars['String']['input'];
  date: Scalars['String']['input'];
  exchangeRate: Scalars['Float']['input'];
  expenseReimbursement: Scalars['Float']['input'];
  invoiceNumber: Scalars['String']['input'];
  month: Scalars['Int']['input'];
  netAmount: Scalars['Float']['input'];
  observations: Scalars['String']['input'];
  regulationNature: Scalars['String']['input'];
  regulationRef: Scalars['String']['input'];
  request: Scalars['String']['input'];
  rs: Scalars['Float']['input'];
  stamp: Scalars['Float']['input'];
  total: Scalars['Float']['input'];
  totalAmount: Scalars['Float']['input'];
  vat: Scalars['Float']['input'];
  vatRate: Scalars['Float']['input'];
};

export type InvoiceRowType = {
  __typename?: 'InvoiceRowType';
  advance: Scalars['Float']['output'];
  amount: Scalars['Float']['output'];
  amountBeforeTax: Scalars['Float']['output'];
  attRs?: Maybe<Scalars['String']['output']>;
  authorizationDate: Scalars['String']['output'];
  authorizationNumber: Scalars['String']['output'];
  bcUsed: Scalars['String']['output'];
  client: Scalars['String']['output'];
  clientCode: Scalars['String']['output'];
  collectionDate: Scalars['String']['output'];
  currency: Scalars['String']['output'];
  date: Scalars['String']['output'];
  exchangeRate: Scalars['Float']['output'];
  expenseReimbursement: Scalars['Float']['output'];
  id: Scalars['String']['output'];
  invoiceNumber: Scalars['String']['output'];
  month: Scalars['Int']['output'];
  netAmount: Scalars['Float']['output'];
  observations: Scalars['String']['output'];
  regulationNature: Scalars['String']['output'];
  regulationRef: Scalars['String']['output'];
  request: Scalars['String']['output'];
  rs: Scalars['Float']['output'];
  stamp: Scalars['Float']['output'];
  total: Scalars['Float']['output'];
  totalAmount: Scalars['Float']['output'];
  vat: Scalars['Float']['output'];
  vatRate: Scalars['Float']['output'];
};

export type LocationInput = {
  latitude: Scalars['Float']['input'];
  longitude: Scalars['Float']['input'];
};

export type Log = {
  __typename?: 'Log';
  action: Scalars['String']['output'];
  actor: UserType;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message: Scalars['String']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  targets?: Maybe<Array<UserType>>;
};

export type Message = {
  __typename?: 'Message';
  content?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  files?: Maybe<Array<Scalars['String']['output']>>;
  id: Scalars['String']['output'];
  inboxId: Scalars['String']['output'];
  sender?: Maybe<UserType>;
  senderId: Scalars['String']['output'];
};

export type Mission = {
  __typename?: 'Mission';
  client: UserType;
  cost?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  demand: Demand;
  description?: Maybe<Scalars['String']['output']>;
  files: Array<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  progress: Scalars['Float']['output'];
  status: Scalars['String']['output'];
  tasks: Array<Task>;
  title: Scalars['String']['output'];
  type: MissionType;
  updatedAt: Scalars['DateTime']['output'];
  user: UserType;
};

export enum MissionType {
  Other = 'OTHER',
  Permanente = 'PERMANENTE',
  Ponctuelle = 'PONCTUELLE'
}

export type MonthlyDeclarationType = {
  __typename?: 'MonthlyDeclarationType';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  invoiceRows: Array<InvoiceRowType>;
  status: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createCalendarEvent: Task;
  createClient: Client;
  createDemand: Demand;
  createDevis: Devis;
  createEvent: Event;
  createInbox: Inbox;
  createMission: Mission;
  createMonthlyDeclaration: MonthlyDeclarationType;
  createRole: Role;
  createStaff: Staff;
  createTask: Task;
  createUser: UserType;
  createValidationRequest: ValidationRequest;
  deleteEvent: Event;
  deleteInbox: Inbox;
  deleteMessage: Message;
  deleteRole: Role;
  deleteStaff: Staff;
  deleteTask: Task;
  deleteValidationRequest: ValidationRequest;
  generateDevisPdf: Scalars['String']['output'];
  joinInbox: Inbox;
  login: Scalars['String']['output'];
  removeDemand: Demand;
  removeDevis: Devis;
  removeInbox: Inbox;
  removeMessage: Message;
  removeSubtaskFiles: Subtask;
  removeUser: Inbox;
  sendMessage: Message;
  updateClient: Client;
  updateDemand: Demand;
  updateDevis: Devis;
  updateEvent: Event;
  updateInbox: Inbox;
  updateMission: Mission;
  updateMonthlyDeclaration: MonthlyDeclarationType;
  updateRole: Role;
  updateStaff: Staff;
  updateTask: Task;
  updateUser: UserType;
  updateValidationRequest: ValidationRequest;
  uploadFile: Scalars['String']['output'];
  uploadSubtaskFiles: Subtask;
};


export type MutationCreateCalendarEventArgs = {
  eventId: Scalars['String']['input'];
  taskId: Scalars['String']['input'];
};


export type MutationCreateClientArgs = {
  createClientInput: CreateClientInput;
};


export type MutationCreateDemandArgs = {
  input: CreateDemandInput;
};


export type MutationCreateDevisArgs = {
  data: CreateDevisInput;
};


export type MutationCreateEventArgs = {
  data: CreateEventInput;
};


export type MutationCreateInboxArgs = {
  createInboxInput: CreateInboxInput;
};


export type MutationCreateMissionArgs = {
  input: CreateMissionInput;
};


export type MutationCreateMonthlyDeclarationArgs = {
  input: CreateMonthlyDeclarationInput;
  userId: Scalars['String']['input'];
};


export type MutationCreateRoleArgs = {
  input: CreateRoleInput;
};


export type MutationCreateStaffArgs = {
  input: CreateStaffInput;
};


export type MutationCreateTaskArgs = {
  input: CreateTaskInput;
};


export type MutationCreateUserArgs = {
  createUserInput: CreateUserInput;
};


export type MutationCreateValidationRequestArgs = {
  input: CreateValidationRequestInput;
};


export type MutationDeleteEventArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteInboxArgs = {
  inboxId: Scalars['String']['input'];
};


export type MutationDeleteMessageArgs = {
  messageId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};


export type MutationDeleteRoleArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteStaffArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteTaskArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteValidationRequestArgs = {
  id: Scalars['String']['input'];
};


export type MutationGenerateDevisPdfArgs = {
  id: Scalars['String']['input'];
};


export type MutationJoinInboxArgs = {
  inboxId: Scalars['String']['input'];
};


export type MutationLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationRemoveDemandArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveDevisArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveInboxArgs = {
  inboxId: Scalars['String']['input'];
};


export type MutationRemoveMessageArgs = {
  messageId: Scalars['String']['input'];
};


export type MutationRemoveSubtaskFilesArgs = {
  fileUrl: Scalars['String']['input'];
  subtaskId: Scalars['String']['input'];
};


export type MutationRemoveUserArgs = {
  inboxId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};


export type MutationSendMessageArgs = {
  data: CreateMessageInput;
};


export type MutationUpdateClientArgs = {
  id: Scalars['String']['input'];
  updateClientInput: CreateClientInput;
};


export type MutationUpdateDemandArgs = {
  id: Scalars['String']['input'];
  input: CreateDemandInput;
};


export type MutationUpdateDevisArgs = {
  data: UpdateDevisInput;
  id: Scalars['String']['input'];
};


export type MutationUpdateEventArgs = {
  data: CreateEventInput;
  id: Scalars['String']['input'];
};


export type MutationUpdateInboxArgs = {
  inboxId: Scalars['String']['input'];
  input: UpdateInboxInput;
};


export type MutationUpdateMissionArgs = {
  input: CreateMissionInput;
  missionId: Scalars['String']['input'];
};


export type MutationUpdateMonthlyDeclarationArgs = {
  input: UpdateMonthlyDeclarationInput;
};


export type MutationUpdateRoleArgs = {
  input: UpdateRoleInput;
};


export type MutationUpdateStaffArgs = {
  id: Scalars['String']['input'];
  input: UpdateStaffInput;
};


export type MutationUpdateTaskArgs = {
  id: Scalars['String']['input'];
  input: CreateTaskInput;
};


export type MutationUpdateUserArgs = {
  id: Scalars['String']['input'];
  updateUserInput: UpdateUserInput;
};


export type MutationUpdateValidationRequestArgs = {
  id: Scalars['String']['input'];
  input: UpdateValidationRequestInput;
};


export type MutationUploadFileArgs = {
  file: Scalars['Upload']['input'];
};


export type MutationUploadSubtaskFilesArgs = {
  files: Array<Scalars['Upload']['input']>;
  subtaskId: Scalars['String']['input'];
};

export type OtherInfoItem = {
  __typename?: 'OtherInfoItem';
  name: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type OtherInfoItemInput = {
  name: Scalars['String']['input'];
  value: Scalars['String']['input'];
};

export type PaginatedInboxes = {
  __typename?: 'PaginatedInboxes';
  count: Scalars['Float']['output'];
  result: Array<Inbox>;
};

export type PaginatedMessage = {
  __typename?: 'PaginatedMessage';
  count: Scalars['Float']['output'];
  result: Array<Message>;
};

export type Query = {
  __typename?: 'Query';
  allDevis: Array<Devis>;
  allStaff: Array<Staff>;
  assignedTasks: Array<Task>;
  clientLogs: Array<Log>;
  clientTasks: Array<Task>;
  clients: Array<Client>;
  demand: Demand;
  demands: Array<Demand>;
  demandsByCreator: Array<Demand>;
  demandsByReceiver: Array<Demand>;
  devisByCreator: Array<Devis>;
  event: Event;
  events: Array<Event>;
  filterClients: Array<Client>;
  filterEvents: Array<Event>;
  filterTasks: Array<Task>;
  getClient: Client;
  getClientByUserId: Client;
  getClients: Array<UserType>;
  getDeclarationsByStatus: Array<MonthlyDeclarationType>;
  getInboxes: PaginatedInboxes;
  getMessages: PaginatedMessage;
  getMissionById: Mission;
  getMissionsByUser: Array<Mission>;
  getMonthlyDeclaration?: Maybe<MonthlyDeclarationType>;
  getMonthlyDeclarations: Array<MonthlyDeclarationType>;
  getUserById: UserType;
  getUserMonthlyDeclarations: Array<MonthlyDeclarationType>;
  inbox: Inbox;
  inboxes: PaginatedInboxes;
  me: UserType;
  missionTasks: Array<Task>;
  myClients: Array<Client>;
  myEvents: Array<Event>;
  myInboxes: PaginatedInboxes;
  myLogs: Array<Log>;
  myStaff: Array<Staff>;
  myTasks: Array<Task>;
  myValidationRequests: Array<ValidationRequest>;
  ourInbox?: Maybe<Inbox>;
  privateInboxes: PaginatedInboxes;
  receivedValidationRequests: Array<ValidationRequest>;
  role: Role;
  roles: Array<Role>;
  searchInbox?: Maybe<Inbox>;
  searchInboxByTitle: PaginatedInboxes;
  staff: Staff;
  staffByManager: Array<Staff>;
  staffLogs: Array<Log>;
  task: Task;
  tasks: Array<Task>;
  userByEmail: UserType;
  userEvents: Array<Event>;
  users: Array<UserType>;
  validationRequest: ValidationRequest;
  validationRequests: Array<ValidationRequest>;
};


export type QueryClientTasksArgs = {
  clientId: Scalars['String']['input'];
};


export type QueryDemandArgs = {
  id: Scalars['String']['input'];
};


export type QueryDevisByCreatorArgs = {
  type: Scalars['String']['input'];
};


export type QueryEventArgs = {
  id: Scalars['String']['input'];
};


export type QueryFilterClientsArgs = {
  filter: FilterClientsInput;
};


export type QueryFilterEventsArgs = {
  filter: FilterEventsInput;
};


export type QueryFilterTasksArgs = {
  filter?: InputMaybe<FilterTasksInput>;
};


export type QueryGetClientArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetClientByUserIdArgs = {
  userId: Scalars['String']['input'];
};


export type QueryGetDeclarationsByStatusArgs = {
  status: Scalars['String']['input'];
};


export type QueryGetInboxesArgs = {
  limit: Scalars['Float']['input'];
  page: Scalars['Float']['input'];
};


export type QueryGetMessagesArgs = {
  inboxId: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};


export type QueryGetMissionByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetMissionsByUserArgs = {
  userId: Scalars['String']['input'];
};


export type QueryGetMonthlyDeclarationArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetUserByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetUserMonthlyDeclarationsArgs = {
  userId: Scalars['String']['input'];
};


export type QueryInboxArgs = {
  inboxId: Scalars['String']['input'];
};


export type QueryInboxesArgs = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};


export type QueryMissionTasksArgs = {
  missionId: Scalars['String']['input'];
};


export type QueryMyInboxesArgs = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};


export type QueryOurInboxArgs = {
  receiverId: Scalars['String']['input'];
};


export type QueryPrivateInboxesArgs = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};


export type QueryRoleArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySearchInboxArgs = {
  input: SearchInboxInput;
};


export type QuerySearchInboxByTitleArgs = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
  title: Scalars['String']['input'];
};


export type QueryStaffArgs = {
  id: Scalars['ID']['input'];
};


export type QueryStaffByManagerArgs = {
  managerId: Scalars['ID']['input'];
};


export type QueryTaskArgs = {
  id: Scalars['String']['input'];
};


export type QueryUserByEmailArgs = {
  email: Scalars['String']['input'];
};


export type QueryUserEventsArgs = {
  userId: Scalars['String']['input'];
};


export type QueryValidationRequestArgs = {
  id: Scalars['String']['input'];
};

export type Role = {
  __typename?: 'Role';
  createdBy: UserType;
  createdById: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  permissions: Array<Scalars['String']['output']>;
  staff?: Maybe<Array<Staff>>;
};

export type SearchInboxInput = {
  receiverId?: InputMaybe<Scalars['String']['input']>;
};

export type Staff = {
  __typename?: 'Staff';
  address?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  departement?: Maybe<Scalars['String']['output']>;
  fax?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isEnabled: Scalars['Boolean']['output'];
  manager?: Maybe<UserType>;
  phone?: Maybe<Scalars['String']['output']>;
  phonePro?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Role>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  user?: Maybe<UserType>;
  userId?: Maybe<Scalars['String']['output']>;
  ville?: Maybe<Scalars['String']['output']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  inboxUpdated: Inbox;
  messageAdded: Message;
};

export type Subtask = {
  __typename?: 'Subtask';
  assignedUser?: Maybe<UserType>;
  completed: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  files: Array<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isValidated: Scalars['Boolean']['output'];
  order: Scalars['Float']['output'];
  task: Task;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  validationDate?: Maybe<Scalars['DateTime']['output']>;
  validationRequest?: Maybe<ValidationRequest>;
};

export type SubtaskInput = {
  assignedUserId?: InputMaybe<Scalars['String']['input']>;
  completed: Scalars['Boolean']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  files?: InputMaybe<Array<Scalars['Upload']['input']>>;
  isValidated?: InputMaybe<Scalars['Boolean']['input']>;
  order?: InputMaybe<Scalars['Float']['input']>;
  title: Scalars['String']['input'];
};

export type TarificationInput = {
  acceptedPaymentMethods: Array<Scalars['String']['input']>;
  price: Scalars['Float']['input'];
  unit: Scalars['String']['input'];
};

export type TarificationType = {
  __typename?: 'TarificationType';
  acceptedPaymentMethods: Array<Scalars['String']['output']>;
  price: Scalars['Float']['output'];
  unit: Scalars['String']['output'];
};

export type Task = {
  __typename?: 'Task';
  assignedUsers?: Maybe<Array<UserType>>;
  billableFee?: Maybe<Scalars['Float']['output']>;
  calendarEventId?: Maybe<Scalars['String']['output']>;
  client?: Maybe<UserType>;
  costEstimate?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  creator: UserType;
  creatorId: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  dueDate?: Maybe<Scalars['DateTime']['output']>;
  estimatedTime?: Maybe<Scalars['String']['output']>;
  feeEstimate?: Maybe<Scalars['Float']['output']>;
  files: Array<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  importance?: Maybe<Scalars['String']['output']>;
  isCalendarEvent: Scalars['Boolean']['output'];
  isValidated: Scalars['Boolean']['output'];
  links: Array<Scalars['String']['output']>;
  mission?: Maybe<Mission>;
  progress: Scalars['Float']['output'];
  requiresValidation: Scalars['Boolean']['output'];
  startDate?: Maybe<Scalars['DateTime']['output']>;
  status: Scalars['String']['output'];
  subtasks: Array<Subtask>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  validationDate?: Maybe<Scalars['DateTime']['output']>;
  validationRequest?: Maybe<ValidationRequest>;
  validationType?: Maybe<Scalars['String']['output']>;
  validator?: Maybe<UserType>;
};

export type UpdateDevisExtraInput = {
  designation?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  qte?: InputMaybe<Scalars['Int']['input']>;
  tva?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateDevisInput = {
  clientId?: InputMaybe<Scalars['String']['input']>;
  conditionDeReglement?: InputMaybe<Scalars['String']['input']>;
  dateLivraison?: InputMaybe<Scalars['DateTime']['input']>;
  dateValidation?: InputMaybe<Scalars['DateTime']['input']>;
  delaiLivraison?: InputMaybe<Scalars['Int']['input']>;
  devisExtra?: InputMaybe<Array<UpdateDevisExtraInput>>;
  devisId?: InputMaybe<Scalars['String']['input']>;
  devise?: InputMaybe<Scalars['String']['input']>;
  modeDeReglement?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  priceBeforeTax?: InputMaybe<Scalars['Float']['input']>;
  priceTax?: InputMaybe<Scalars['Float']['input']>;
  privateNote?: InputMaybe<Scalars['String']['input']>;
  publicNote?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateInboxInput = {
  image?: InputMaybe<Scalars['Upload']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateMonthlyDeclarationInput = {
  id: Scalars['String']['input'];
  invoiceRows?: InputMaybe<Array<InvoiceRowInput>>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateRoleInput = {
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  permissions?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type UpdateStaffInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  departement?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  fax?: InputMaybe<Scalars['String']['input']>;
  firstname?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  isEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  lastname?: InputMaybe<Scalars['String']['input']>;
  managerId?: InputMaybe<Scalars['ID']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  phonePro?: InputMaybe<Scalars['String']['input']>;
  postalCode?: InputMaybe<Scalars['String']['input']>;
  roleId?: InputMaybe<Scalars['ID']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  ville?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserInput = {
  consultantId?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  disponability?: InputMaybe<Scalars['Boolean']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  enterprise?: InputMaybe<Scalars['String']['input']>;
  firstname?: InputMaybe<Scalars['String']['input']>;
  history?: InputMaybe<Scalars['String']['input']>;
  kidsSchool?: InputMaybe<Scalars['String']['input']>;
  languages?: InputMaybe<Array<Scalars['String']['input']>>;
  lastConnected?: InputMaybe<Scalars['DateTime']['input']>;
  lastname?: InputMaybe<Scalars['String']['input']>;
  licenceNumber?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<LocationInput>;
  numberOfKids?: InputMaybe<Scalars['Float']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  picture?: InputMaybe<Scalars['Upload']['input']>;
  preferredActivities?: InputMaybe<Array<Scalars['String']['input']>>;
  professionalCareer?: InputMaybe<Array<CareerPathInput>>;
  role?: InputMaybe<Scalars['String']['input']>;
  tarification?: InputMaybe<TarificationInput>;
  yearsOfExperience?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateValidationRequestInput = {
  reason?: InputMaybe<Scalars['String']['input']>;
  status: Scalars['String']['input'];
  validationDate?: InputMaybe<Scalars['DateTime']['input']>;
};

export type UserType = {
  __typename?: 'UserType';
  clients: Array<UserType>;
  consultant?: Maybe<UserType>;
  consultantId?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  disponability: Scalars['Boolean']['output'];
  email: Scalars['String']['output'];
  enterprise?: Maybe<Scalars['String']['output']>;
  firstname: Scalars['String']['output'];
  history?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  kidsSchool?: Maybe<Scalars['String']['output']>;
  languages?: Maybe<Array<Scalars['String']['output']>>;
  lastConnected?: Maybe<Scalars['DateTime']['output']>;
  lastname: Scalars['String']['output'];
  licenceNumber?: Maybe<Scalars['String']['output']>;
  numberOfKids?: Maybe<Scalars['Float']['output']>;
  password: Scalars['String']['output'];
  picture?: Maybe<Scalars['String']['output']>;
  preferredActivities?: Maybe<Array<Scalars['String']['output']>>;
  role: Scalars['String']['output'];
  tarification?: Maybe<TarificationType>;
  yearsOfExperience?: Maybe<Scalars['Float']['output']>;
};

export type ValidationRequest = {
  __typename?: 'ValidationRequest';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  reason?: Maybe<Scalars['String']['output']>;
  requester?: Maybe<UserType>;
  requesterId?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  subTask?: Maybe<Subtask>;
  subTaskId?: Maybe<Scalars['String']['output']>;
  supervisor?: Maybe<UserType>;
  supervisorId?: Maybe<Scalars['String']['output']>;
  task?: Maybe<Task>;
  taskId?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  validationDate?: Maybe<Scalars['DateTime']['output']>;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = {}, TContext = {}, TArgs = {}> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = {}, TParent = {}, TContext = {}, TArgs = {}> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;



/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CareerPathInput: CareerPathInput;
  Client: ResolverTypeWrapper<Client>;
  CreateClientInput: CreateClientInput;
  CreateDemandInput: CreateDemandInput;
  CreateDevisExtraInput: CreateDevisExtraInput;
  CreateDevisInput: CreateDevisInput;
  CreateEventInput: CreateEventInput;
  CreateInboxInput: CreateInboxInput;
  CreateMessageInput: CreateMessageInput;
  CreateMissionInput: CreateMissionInput;
  CreateMonthlyDeclarationInput: CreateMonthlyDeclarationInput;
  CreateRoleInput: CreateRoleInput;
  CreateStaffInput: CreateStaffInput;
  CreateTaskInput: CreateTaskInput;
  CreateUserInput: CreateUserInput;
  CreateValidationRequestInput: CreateValidationRequestInput;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Demand: ResolverTypeWrapper<Demand>;
  Devis: ResolverTypeWrapper<Devis>;
  DevisExtra: ResolverTypeWrapper<DevisExtra>;
  Event: ResolverTypeWrapper<Event>;
  FilterClientsInput: FilterClientsInput;
  FilterEventsInput: FilterEventsInput;
  FilterTasksInput: FilterTasksInput;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Inbox: ResolverTypeWrapper<Inbox>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  InvoiceRowInput: InvoiceRowInput;
  InvoiceRowType: ResolverTypeWrapper<InvoiceRowType>;
  LocationInput: LocationInput;
  Log: ResolverTypeWrapper<Log>;
  Message: ResolverTypeWrapper<Message>;
  Mission: ResolverTypeWrapper<Mission>;
  MissionType: MissionType;
  MonthlyDeclarationType: ResolverTypeWrapper<MonthlyDeclarationType>;
  Mutation: ResolverTypeWrapper<{}>;
  OtherInfoItem: ResolverTypeWrapper<OtherInfoItem>;
  OtherInfoItemInput: OtherInfoItemInput;
  PaginatedInboxes: ResolverTypeWrapper<PaginatedInboxes>;
  PaginatedMessage: ResolverTypeWrapper<PaginatedMessage>;
  Query: ResolverTypeWrapper<{}>;
  Role: ResolverTypeWrapper<Role>;
  SearchInboxInput: SearchInboxInput;
  Staff: ResolverTypeWrapper<Staff>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<{}>;
  Subtask: ResolverTypeWrapper<Subtask>;
  SubtaskInput: SubtaskInput;
  TarificationInput: TarificationInput;
  TarificationType: ResolverTypeWrapper<TarificationType>;
  Task: ResolverTypeWrapper<Task>;
  UpdateDevisExtraInput: UpdateDevisExtraInput;
  UpdateDevisInput: UpdateDevisInput;
  UpdateInboxInput: UpdateInboxInput;
  UpdateMonthlyDeclarationInput: UpdateMonthlyDeclarationInput;
  UpdateRoleInput: UpdateRoleInput;
  UpdateStaffInput: UpdateStaffInput;
  UpdateUserInput: UpdateUserInput;
  UpdateValidationRequestInput: UpdateValidationRequestInput;
  Upload: ResolverTypeWrapper<Scalars['Upload']['output']>;
  UserType: ResolverTypeWrapper<UserType>;
  ValidationRequest: ResolverTypeWrapper<ValidationRequest>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Boolean: Scalars['Boolean']['output'];
  CareerPathInput: CareerPathInput;
  Client: Client;
  CreateClientInput: CreateClientInput;
  CreateDemandInput: CreateDemandInput;
  CreateDevisExtraInput: CreateDevisExtraInput;
  CreateDevisInput: CreateDevisInput;
  CreateEventInput: CreateEventInput;
  CreateInboxInput: CreateInboxInput;
  CreateMessageInput: CreateMessageInput;
  CreateMissionInput: CreateMissionInput;
  CreateMonthlyDeclarationInput: CreateMonthlyDeclarationInput;
  CreateRoleInput: CreateRoleInput;
  CreateStaffInput: CreateStaffInput;
  CreateTaskInput: CreateTaskInput;
  CreateUserInput: CreateUserInput;
  CreateValidationRequestInput: CreateValidationRequestInput;
  DateTime: Scalars['DateTime']['output'];
  Demand: Demand;
  Devis: Devis;
  DevisExtra: DevisExtra;
  Event: Event;
  FilterClientsInput: FilterClientsInput;
  FilterEventsInput: FilterEventsInput;
  FilterTasksInput: FilterTasksInput;
  Float: Scalars['Float']['output'];
  ID: Scalars['ID']['output'];
  Inbox: Inbox;
  Int: Scalars['Int']['output'];
  InvoiceRowInput: InvoiceRowInput;
  InvoiceRowType: InvoiceRowType;
  LocationInput: LocationInput;
  Log: Log;
  Message: Message;
  Mission: Mission;
  MonthlyDeclarationType: MonthlyDeclarationType;
  Mutation: {};
  OtherInfoItem: OtherInfoItem;
  OtherInfoItemInput: OtherInfoItemInput;
  PaginatedInboxes: PaginatedInboxes;
  PaginatedMessage: PaginatedMessage;
  Query: {};
  Role: Role;
  SearchInboxInput: SearchInboxInput;
  Staff: Staff;
  String: Scalars['String']['output'];
  Subscription: {};
  Subtask: Subtask;
  SubtaskInput: SubtaskInput;
  TarificationInput: TarificationInput;
  TarificationType: TarificationType;
  Task: Task;
  UpdateDevisExtraInput: UpdateDevisExtraInput;
  UpdateDevisInput: UpdateDevisInput;
  UpdateInboxInput: UpdateInboxInput;
  UpdateMonthlyDeclarationInput: UpdateMonthlyDeclarationInput;
  UpdateRoleInput: UpdateRoleInput;
  UpdateStaffInput: UpdateStaffInput;
  UpdateUserInput: UpdateUserInput;
  UpdateValidationRequestInput: UpdateValidationRequestInput;
  Upload: Scalars['Upload']['output'];
  UserType: UserType;
  ValidationRequest: ValidationRequest;
};

export type ClientResolvers<ContextType = any, ParentType extends ResolversParentTypes['Client'] = ResolversParentTypes['Client']> = {
  activite?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  adresseSiege?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  adresseUsine?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  affiliationSociale?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  attestation?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  autorisationBCT?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  avantagesFiscaux?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  avantagesSociaux?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  capitalSocial?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  codeClient?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  collaborator?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  contact1?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  contact2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  dateAffiliationSecuriteSociale?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateConclusion?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateDemarrage?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateDepart?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateDepartAffaire?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateDepartSociale?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateEntreeActivite?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateFin?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateFinAffaire?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateFinSociale?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateNaissance?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateOctroi?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateOctroiAutorisation?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  denominationEntreprise?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  dirigeantsSociaux?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  documentsAssocies?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  dureeMandat?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  emailInstitutionnel1?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  emailInstitutionnel2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fax1?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fax2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  faxDirigeant?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  ficheInvestissement?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fonction1?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fonction2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fonctionDirigeant?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  formeJuridique?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  gsm1?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  gsm2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  gsmDirigeant?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  identifiantUnique?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  langueContact?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  matriculeFiscal?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  matriculeFiscal2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  nature?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  natureAutorisation?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  natureFiscale?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  natureMission?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  natureSociale?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  nomDirigeant?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  nombreEtablissements?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  numeroPieceID?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  numeroSecuriteSociale?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organismeOctroi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  otherInfo?: Resolver<Maybe<Array<ResolversTypes['OtherInfoItem']>>, ParentType, ContextType>;
  phone?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  pieceID?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  prenomDirigeant?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  regimeChange?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  regimeSecuSociale?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  renouvellement?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  rne?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  secteur?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  secteurActivite?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  tauxAccidentTravail?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  tauxCnss?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  tel1?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  tel2?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  telDirigeant?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  user?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  valableAu?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  valableDu?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type DemandResolvers<ContextType = any, ParentType extends ResolversParentTypes['Demand'] = ResolversParentTypes['Demand']> = {
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  creator?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  files?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  missions?: Resolver<Array<ResolversTypes['Mission']>, ParentType, ContextType>;
  receiver?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type DevisResolvers<ContextType = any, ParentType extends ResolversParentTypes['Devis'] = ResolversParentTypes['Devis']> = {
  client?: Resolver<ResolversTypes['Client'], ParentType, ContextType>;
  clientId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  conditionDeReglement?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  creator?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  creatorId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  dateLivraison?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  dateValidation?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  delaiLivraison?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  devisBC?: Resolver<Maybe<ResolversTypes['Devis']>, ParentType, ContextType>;
  devisExtra?: Resolver<Maybe<Array<Maybe<ResolversTypes['DevisExtra']>>>, ParentType, ContextType>;
  devise?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  modeDeReglement?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  price?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  priceBeforeTax?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  priceTax?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  privateNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  publicNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  ref?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  type?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type DevisExtraResolvers<ContextType = any, ParentType extends ResolversParentTypes['DevisExtra'] = ResolversParentTypes['DevisExtra']> = {
  designation?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  devisId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  price?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  qte?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  tva?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Event'] = ResolversParentTypes['Event']> = {
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  end?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  participants?: Resolver<Maybe<Array<ResolversTypes['UserType']>>, ParentType, ContextType>;
  start?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  status?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  type?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type InboxResolvers<ContextType = any, ParentType extends ResolversParentTypes['Inbox'] = ResolversParentTypes['Inbox']> = {
  adminUsers?: Resolver<Maybe<Array<ResolversTypes['UserType']>>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  creator?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  image?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  isGroup?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  isPublic?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  lastMessage?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  lastMessageDate?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  lastMessageSender?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  members?: Resolver<Array<ResolversTypes['UserType']>, ParentType, ContextType>;
  messages?: Resolver<Maybe<Array<ResolversTypes['Message']>>, ParentType, ContextType>;
  title?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type InvoiceRowTypeResolvers<ContextType = any, ParentType extends ResolversParentTypes['InvoiceRowType'] = ResolversParentTypes['InvoiceRowType']> = {
  advance?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  amount?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  amountBeforeTax?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  attRs?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  authorizationDate?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  authorizationNumber?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  bcUsed?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  client?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  clientCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  collectionDate?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  currency?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  date?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  exchangeRate?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  expenseReimbursement?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  invoiceNumber?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  month?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  netAmount?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  observations?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  regulationNature?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  regulationRef?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  request?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  rs?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  stamp?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  total?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  totalAmount?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  vat?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  vatRate?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type LogResolvers<ContextType = any, ParentType extends ResolversParentTypes['Log'] = ResolversParentTypes['Log']> = {
  action?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  actor?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  metadata?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  targets?: Resolver<Maybe<Array<ResolversTypes['UserType']>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MessageResolvers<ContextType = any, ParentType extends ResolversParentTypes['Message'] = ResolversParentTypes['Message']> = {
  content?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  files?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  inboxId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  sender?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  senderId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MissionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mission'] = ResolversParentTypes['Mission']> = {
  client?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  cost?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  demand?: Resolver<ResolversTypes['Demand'], ParentType, ContextType>;
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  files?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  progress?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  tasks?: Resolver<Array<ResolversTypes['Task']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  type?: Resolver<ResolversTypes['MissionType'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  user?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MonthlyDeclarationTypeResolvers<ContextType = any, ParentType extends ResolversParentTypes['MonthlyDeclarationType'] = ResolversParentTypes['MonthlyDeclarationType']> = {
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  invoiceRows?: Resolver<Array<ResolversTypes['InvoiceRowType']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  createCalendarEvent?: Resolver<ResolversTypes['Task'], ParentType, ContextType, RequireFields<MutationCreateCalendarEventArgs, 'eventId' | 'taskId'>>;
  createClient?: Resolver<ResolversTypes['Client'], ParentType, ContextType, RequireFields<MutationCreateClientArgs, 'createClientInput'>>;
  createDemand?: Resolver<ResolversTypes['Demand'], ParentType, ContextType, RequireFields<MutationCreateDemandArgs, 'input'>>;
  createDevis?: Resolver<ResolversTypes['Devis'], ParentType, ContextType, RequireFields<MutationCreateDevisArgs, 'data'>>;
  createEvent?: Resolver<ResolversTypes['Event'], ParentType, ContextType, RequireFields<MutationCreateEventArgs, 'data'>>;
  createInbox?: Resolver<ResolversTypes['Inbox'], ParentType, ContextType, RequireFields<MutationCreateInboxArgs, 'createInboxInput'>>;
  createMission?: Resolver<ResolversTypes['Mission'], ParentType, ContextType, RequireFields<MutationCreateMissionArgs, 'input'>>;
  createMonthlyDeclaration?: Resolver<ResolversTypes['MonthlyDeclarationType'], ParentType, ContextType, RequireFields<MutationCreateMonthlyDeclarationArgs, 'input' | 'userId'>>;
  createRole?: Resolver<ResolversTypes['Role'], ParentType, ContextType, RequireFields<MutationCreateRoleArgs, 'input'>>;
  createStaff?: Resolver<ResolversTypes['Staff'], ParentType, ContextType, RequireFields<MutationCreateStaffArgs, 'input'>>;
  createTask?: Resolver<ResolversTypes['Task'], ParentType, ContextType, RequireFields<MutationCreateTaskArgs, 'input'>>;
  createUser?: Resolver<ResolversTypes['UserType'], ParentType, ContextType, RequireFields<MutationCreateUserArgs, 'createUserInput'>>;
  createValidationRequest?: Resolver<ResolversTypes['ValidationRequest'], ParentType, ContextType, RequireFields<MutationCreateValidationRequestArgs, 'input'>>;
  deleteEvent?: Resolver<ResolversTypes['Event'], ParentType, ContextType, RequireFields<MutationDeleteEventArgs, 'id'>>;
  deleteInbox?: Resolver<ResolversTypes['Inbox'], ParentType, ContextType, RequireFields<MutationDeleteInboxArgs, 'inboxId'>>;
  deleteMessage?: Resolver<ResolversTypes['Message'], ParentType, ContextType, RequireFields<MutationDeleteMessageArgs, 'messageId' | 'userId'>>;
  deleteRole?: Resolver<ResolversTypes['Role'], ParentType, ContextType, RequireFields<MutationDeleteRoleArgs, 'id'>>;
  deleteStaff?: Resolver<ResolversTypes['Staff'], ParentType, ContextType, RequireFields<MutationDeleteStaffArgs, 'id'>>;
  deleteTask?: Resolver<ResolversTypes['Task'], ParentType, ContextType, RequireFields<MutationDeleteTaskArgs, 'id'>>;
  deleteValidationRequest?: Resolver<ResolversTypes['ValidationRequest'], ParentType, ContextType, RequireFields<MutationDeleteValidationRequestArgs, 'id'>>;
  generateDevisPdf?: Resolver<ResolversTypes['String'], ParentType, ContextType, RequireFields<MutationGenerateDevisPdfArgs, 'id'>>;
  joinInbox?: Resolver<ResolversTypes['Inbox'], ParentType, ContextType, RequireFields<MutationJoinInboxArgs, 'inboxId'>>;
  login?: Resolver<ResolversTypes['String'], ParentType, ContextType, RequireFields<MutationLoginArgs, 'email' | 'password'>>;
  removeDemand?: Resolver<ResolversTypes['Demand'], ParentType, ContextType, RequireFields<MutationRemoveDemandArgs, 'id'>>;
  removeDevis?: Resolver<ResolversTypes['Devis'], ParentType, ContextType, RequireFields<MutationRemoveDevisArgs, 'id'>>;
  removeInbox?: Resolver<ResolversTypes['Inbox'], ParentType, ContextType, RequireFields<MutationRemoveInboxArgs, 'inboxId'>>;
  removeMessage?: Resolver<ResolversTypes['Message'], ParentType, ContextType, RequireFields<MutationRemoveMessageArgs, 'messageId'>>;
  removeSubtaskFiles?: Resolver<ResolversTypes['Subtask'], ParentType, ContextType, RequireFields<MutationRemoveSubtaskFilesArgs, 'fileUrl' | 'subtaskId'>>;
  removeUser?: Resolver<ResolversTypes['Inbox'], ParentType, ContextType, RequireFields<MutationRemoveUserArgs, 'inboxId' | 'userId'>>;
  sendMessage?: Resolver<ResolversTypes['Message'], ParentType, ContextType, RequireFields<MutationSendMessageArgs, 'data'>>;
  updateClient?: Resolver<ResolversTypes['Client'], ParentType, ContextType, RequireFields<MutationUpdateClientArgs, 'id' | 'updateClientInput'>>;
  updateDemand?: Resolver<ResolversTypes['Demand'], ParentType, ContextType, RequireFields<MutationUpdateDemandArgs, 'id' | 'input'>>;
  updateDevis?: Resolver<ResolversTypes['Devis'], ParentType, ContextType, RequireFields<MutationUpdateDevisArgs, 'data' | 'id'>>;
  updateEvent?: Resolver<ResolversTypes['Event'], ParentType, ContextType, RequireFields<MutationUpdateEventArgs, 'data' | 'id'>>;
  updateInbox?: Resolver<ResolversTypes['Inbox'], ParentType, ContextType, RequireFields<MutationUpdateInboxArgs, 'inboxId' | 'input'>>;
  updateMission?: Resolver<ResolversTypes['Mission'], ParentType, ContextType, RequireFields<MutationUpdateMissionArgs, 'input' | 'missionId'>>;
  updateMonthlyDeclaration?: Resolver<ResolversTypes['MonthlyDeclarationType'], ParentType, ContextType, RequireFields<MutationUpdateMonthlyDeclarationArgs, 'input'>>;
  updateRole?: Resolver<ResolversTypes['Role'], ParentType, ContextType, RequireFields<MutationUpdateRoleArgs, 'input'>>;
  updateStaff?: Resolver<ResolversTypes['Staff'], ParentType, ContextType, RequireFields<MutationUpdateStaffArgs, 'id' | 'input'>>;
  updateTask?: Resolver<ResolversTypes['Task'], ParentType, ContextType, RequireFields<MutationUpdateTaskArgs, 'id' | 'input'>>;
  updateUser?: Resolver<ResolversTypes['UserType'], ParentType, ContextType, RequireFields<MutationUpdateUserArgs, 'id' | 'updateUserInput'>>;
  updateValidationRequest?: Resolver<ResolversTypes['ValidationRequest'], ParentType, ContextType, RequireFields<MutationUpdateValidationRequestArgs, 'id' | 'input'>>;
  uploadFile?: Resolver<ResolversTypes['String'], ParentType, ContextType, RequireFields<MutationUploadFileArgs, 'file'>>;
  uploadSubtaskFiles?: Resolver<ResolversTypes['Subtask'], ParentType, ContextType, RequireFields<MutationUploadSubtaskFilesArgs, 'files' | 'subtaskId'>>;
};

export type OtherInfoItemResolvers<ContextType = any, ParentType extends ResolversParentTypes['OtherInfoItem'] = ResolversParentTypes['OtherInfoItem']> = {
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  value?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type PaginatedInboxesResolvers<ContextType = any, ParentType extends ResolversParentTypes['PaginatedInboxes'] = ResolversParentTypes['PaginatedInboxes']> = {
  count?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  result?: Resolver<Array<ResolversTypes['Inbox']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type PaginatedMessageResolvers<ContextType = any, ParentType extends ResolversParentTypes['PaginatedMessage'] = ResolversParentTypes['PaginatedMessage']> = {
  count?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  result?: Resolver<Array<ResolversTypes['Message']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  allDevis?: Resolver<Array<ResolversTypes['Devis']>, ParentType, ContextType>;
  allStaff?: Resolver<Array<ResolversTypes['Staff']>, ParentType, ContextType>;
  assignedTasks?: Resolver<Array<ResolversTypes['Task']>, ParentType, ContextType>;
  clientLogs?: Resolver<Array<ResolversTypes['Log']>, ParentType, ContextType>;
  clientTasks?: Resolver<Array<ResolversTypes['Task']>, ParentType, ContextType, RequireFields<QueryClientTasksArgs, 'clientId'>>;
  clients?: Resolver<Array<ResolversTypes['Client']>, ParentType, ContextType>;
  demand?: Resolver<ResolversTypes['Demand'], ParentType, ContextType, RequireFields<QueryDemandArgs, 'id'>>;
  demands?: Resolver<Array<ResolversTypes['Demand']>, ParentType, ContextType>;
  demandsByCreator?: Resolver<Array<ResolversTypes['Demand']>, ParentType, ContextType>;
  demandsByReceiver?: Resolver<Array<ResolversTypes['Demand']>, ParentType, ContextType>;
  devisByCreator?: Resolver<Array<ResolversTypes['Devis']>, ParentType, ContextType, RequireFields<QueryDevisByCreatorArgs, 'type'>>;
  event?: Resolver<ResolversTypes['Event'], ParentType, ContextType, RequireFields<QueryEventArgs, 'id'>>;
  events?: Resolver<Array<ResolversTypes['Event']>, ParentType, ContextType>;
  filterClients?: Resolver<Array<ResolversTypes['Client']>, ParentType, ContextType, RequireFields<QueryFilterClientsArgs, 'filter'>>;
  filterEvents?: Resolver<Array<ResolversTypes['Event']>, ParentType, ContextType, RequireFields<QueryFilterEventsArgs, 'filter'>>;
  filterTasks?: Resolver<Array<ResolversTypes['Task']>, ParentType, ContextType, Partial<QueryFilterTasksArgs>>;
  getClient?: Resolver<ResolversTypes['Client'], ParentType, ContextType, RequireFields<QueryGetClientArgs, 'id'>>;
  getClientByUserId?: Resolver<ResolversTypes['Client'], ParentType, ContextType, RequireFields<QueryGetClientByUserIdArgs, 'userId'>>;
  getClients?: Resolver<Array<ResolversTypes['UserType']>, ParentType, ContextType>;
  getDeclarationsByStatus?: Resolver<Array<ResolversTypes['MonthlyDeclarationType']>, ParentType, ContextType, RequireFields<QueryGetDeclarationsByStatusArgs, 'status'>>;
  getInboxes?: Resolver<ResolversTypes['PaginatedInboxes'], ParentType, ContextType, RequireFields<QueryGetInboxesArgs, 'limit' | 'page'>>;
  getMessages?: Resolver<ResolversTypes['PaginatedMessage'], ParentType, ContextType, RequireFields<QueryGetMessagesArgs, 'inboxId'>>;
  getMissionById?: Resolver<ResolversTypes['Mission'], ParentType, ContextType, RequireFields<QueryGetMissionByIdArgs, 'id'>>;
  getMissionsByUser?: Resolver<Array<ResolversTypes['Mission']>, ParentType, ContextType, RequireFields<QueryGetMissionsByUserArgs, 'userId'>>;
  getMonthlyDeclaration?: Resolver<Maybe<ResolversTypes['MonthlyDeclarationType']>, ParentType, ContextType, RequireFields<QueryGetMonthlyDeclarationArgs, 'id'>>;
  getMonthlyDeclarations?: Resolver<Array<ResolversTypes['MonthlyDeclarationType']>, ParentType, ContextType>;
  getUserById?: Resolver<ResolversTypes['UserType'], ParentType, ContextType, RequireFields<QueryGetUserByIdArgs, 'id'>>;
  getUserMonthlyDeclarations?: Resolver<Array<ResolversTypes['MonthlyDeclarationType']>, ParentType, ContextType, RequireFields<QueryGetUserMonthlyDeclarationsArgs, 'userId'>>;
  inbox?: Resolver<ResolversTypes['Inbox'], ParentType, ContextType, RequireFields<QueryInboxArgs, 'inboxId'>>;
  inboxes?: Resolver<ResolversTypes['PaginatedInboxes'], ParentType, ContextType, Partial<QueryInboxesArgs>>;
  me?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  missionTasks?: Resolver<Array<ResolversTypes['Task']>, ParentType, ContextType, RequireFields<QueryMissionTasksArgs, 'missionId'>>;
  myClients?: Resolver<Array<ResolversTypes['Client']>, ParentType, ContextType>;
  myEvents?: Resolver<Array<ResolversTypes['Event']>, ParentType, ContextType>;
  myInboxes?: Resolver<ResolversTypes['PaginatedInboxes'], ParentType, ContextType, Partial<QueryMyInboxesArgs>>;
  myLogs?: Resolver<Array<ResolversTypes['Log']>, ParentType, ContextType>;
  myStaff?: Resolver<Array<ResolversTypes['Staff']>, ParentType, ContextType>;
  myTasks?: Resolver<Array<ResolversTypes['Task']>, ParentType, ContextType>;
  myValidationRequests?: Resolver<Array<ResolversTypes['ValidationRequest']>, ParentType, ContextType>;
  ourInbox?: Resolver<Maybe<ResolversTypes['Inbox']>, ParentType, ContextType, RequireFields<QueryOurInboxArgs, 'receiverId'>>;
  privateInboxes?: Resolver<ResolversTypes['PaginatedInboxes'], ParentType, ContextType, Partial<QueryPrivateInboxesArgs>>;
  receivedValidationRequests?: Resolver<Array<ResolversTypes['ValidationRequest']>, ParentType, ContextType>;
  role?: Resolver<ResolversTypes['Role'], ParentType, ContextType, RequireFields<QueryRoleArgs, 'id'>>;
  roles?: Resolver<Array<ResolversTypes['Role']>, ParentType, ContextType>;
  searchInbox?: Resolver<Maybe<ResolversTypes['Inbox']>, ParentType, ContextType, RequireFields<QuerySearchInboxArgs, 'input'>>;
  searchInboxByTitle?: Resolver<ResolversTypes['PaginatedInboxes'], ParentType, ContextType, RequireFields<QuerySearchInboxByTitleArgs, 'title'>>;
  staff?: Resolver<ResolversTypes['Staff'], ParentType, ContextType, RequireFields<QueryStaffArgs, 'id'>>;
  staffByManager?: Resolver<Array<ResolversTypes['Staff']>, ParentType, ContextType, RequireFields<QueryStaffByManagerArgs, 'managerId'>>;
  staffLogs?: Resolver<Array<ResolversTypes['Log']>, ParentType, ContextType>;
  task?: Resolver<ResolversTypes['Task'], ParentType, ContextType, RequireFields<QueryTaskArgs, 'id'>>;
  tasks?: Resolver<Array<ResolversTypes['Task']>, ParentType, ContextType>;
  userByEmail?: Resolver<ResolversTypes['UserType'], ParentType, ContextType, RequireFields<QueryUserByEmailArgs, 'email'>>;
  userEvents?: Resolver<Array<ResolversTypes['Event']>, ParentType, ContextType, RequireFields<QueryUserEventsArgs, 'userId'>>;
  users?: Resolver<Array<ResolversTypes['UserType']>, ParentType, ContextType>;
  validationRequest?: Resolver<ResolversTypes['ValidationRequest'], ParentType, ContextType, RequireFields<QueryValidationRequestArgs, 'id'>>;
  validationRequests?: Resolver<Array<ResolversTypes['ValidationRequest']>, ParentType, ContextType>;
};

export type RoleResolvers<ContextType = any, ParentType extends ResolversParentTypes['Role'] = ResolversParentTypes['Role']> = {
  createdBy?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  createdById?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  permissions?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  staff?: Resolver<Maybe<Array<ResolversTypes['Staff']>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type StaffResolvers<ContextType = any, ParentType extends ResolversParentTypes['Staff'] = ResolversParentTypes['Staff']> = {
  address?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  country?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  departement?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fax?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  gender?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  isEnabled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  manager?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  phone?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  phonePro?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  postalCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  role?: Resolver<Maybe<ResolversTypes['Role']>, ParentType, ContextType>;
  title?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  user?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  userId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  ville?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type SubscriptionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = {
  inboxUpdated?: SubscriptionResolver<ResolversTypes['Inbox'], "inboxUpdated", ParentType, ContextType>;
  messageAdded?: SubscriptionResolver<ResolversTypes['Message'], "messageAdded", ParentType, ContextType>;
};

export type SubtaskResolvers<ContextType = any, ParentType extends ResolversParentTypes['Subtask'] = ResolversParentTypes['Subtask']> = {
  assignedUser?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  completed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  files?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  isValidated?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  order?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  task?: Resolver<ResolversTypes['Task'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  validationDate?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  validationRequest?: Resolver<Maybe<ResolversTypes['ValidationRequest']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type TarificationTypeResolvers<ContextType = any, ParentType extends ResolversParentTypes['TarificationType'] = ResolversParentTypes['TarificationType']> = {
  acceptedPaymentMethods?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  price?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  unit?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type TaskResolvers<ContextType = any, ParentType extends ResolversParentTypes['Task'] = ResolversParentTypes['Task']> = {
  assignedUsers?: Resolver<Maybe<Array<ResolversTypes['UserType']>>, ParentType, ContextType>;
  billableFee?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  calendarEventId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  client?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  costEstimate?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  creator?: Resolver<ResolversTypes['UserType'], ParentType, ContextType>;
  creatorId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  dueDate?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  estimatedTime?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  feeEstimate?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  files?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  importance?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  isCalendarEvent?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  isValidated?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  links?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  mission?: Resolver<Maybe<ResolversTypes['Mission']>, ParentType, ContextType>;
  progress?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  requiresValidation?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  startDate?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  subtasks?: Resolver<Array<ResolversTypes['Subtask']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  validationDate?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  validationRequest?: Resolver<Maybe<ResolversTypes['ValidationRequest']>, ParentType, ContextType>;
  validationType?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  validator?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export interface UploadScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Upload'], any> {
  name: 'Upload';
}

export type UserTypeResolvers<ContextType = any, ParentType extends ResolversParentTypes['UserType'] = ResolversParentTypes['UserType']> = {
  clients?: Resolver<Array<ResolversTypes['UserType']>, ParentType, ContextType>;
  consultant?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  consultantId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  disponability?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  enterprise?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  firstname?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  history?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kidsSchool?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  languages?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  lastConnected?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  lastname?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  licenceNumber?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  numberOfKids?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  password?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  picture?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  preferredActivities?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  role?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  tarification?: Resolver<Maybe<ResolversTypes['TarificationType']>, ParentType, ContextType>;
  yearsOfExperience?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type ValidationRequestResolvers<ContextType = any, ParentType extends ResolversParentTypes['ValidationRequest'] = ResolversParentTypes['ValidationRequest']> = {
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  reason?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  requester?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  requesterId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  subTask?: Resolver<Maybe<ResolversTypes['Subtask']>, ParentType, ContextType>;
  subTaskId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  supervisor?: Resolver<Maybe<ResolversTypes['UserType']>, ParentType, ContextType>;
  supervisorId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  task?: Resolver<Maybe<ResolversTypes['Task']>, ParentType, ContextType>;
  taskId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  validationDate?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Resolvers<ContextType = any> = {
  Client?: ClientResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  Demand?: DemandResolvers<ContextType>;
  Devis?: DevisResolvers<ContextType>;
  DevisExtra?: DevisExtraResolvers<ContextType>;
  Event?: EventResolvers<ContextType>;
  Inbox?: InboxResolvers<ContextType>;
  InvoiceRowType?: InvoiceRowTypeResolvers<ContextType>;
  Log?: LogResolvers<ContextType>;
  Message?: MessageResolvers<ContextType>;
  Mission?: MissionResolvers<ContextType>;
  MonthlyDeclarationType?: MonthlyDeclarationTypeResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  OtherInfoItem?: OtherInfoItemResolvers<ContextType>;
  PaginatedInboxes?: PaginatedInboxesResolvers<ContextType>;
  PaginatedMessage?: PaginatedMessageResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Role?: RoleResolvers<ContextType>;
  Staff?: StaffResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  Subtask?: SubtaskResolvers<ContextType>;
  TarificationType?: TarificationTypeResolvers<ContextType>;
  Task?: TaskResolvers<ContextType>;
  Upload?: GraphQLScalarType;
  UserType?: UserTypeResolvers<ContextType>;
  ValidationRequest?: ValidationRequestResolvers<ContextType>;
};

