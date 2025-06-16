import { Task } from "@generatedTypes";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  picture?: string;
}

export interface AdminClient {
  name: string;
  email: string;
  phone: string;
  rne: string;
  staff: {
    name: string;
    email: string;
    phone: string;
  }[];
  clients: {
    name: string;
    email: string;
    phone: string;
  }[];
}
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  rne: string;
  pendingTasks: number;
  finisedTasks: number;
  password?: string;
}
export interface TaskColumnProps {
  title: string;
  tasks: Task[];
  moveTask: (dragIndex: number, hoverIndex: number) => void;
  updateTask: (task: Task) => void;
  columnId: string;
  addTaskToColumn: (
    dragIndex: number,
    sourceColumnId: string,
    targetColumnId: string
  ) => void;
}
export interface TaskFormProps {
  onSubmit: (task: Task) => void;
  onCancel: () => void;
}
export interface IKanbanProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export interface Option {
  label: string;
  value: string;
  custom?: React.FC<{ option: string }>;
}
export interface Staff {
  lastName: string;
  firstName: string;
  gender: "male" | "female" | "other";
  title: "mr" | "mrs" | "ms";
  phonePro: string;
  phone: string;
  email: string;
  fax?: string;
  password: string;
  role: "admin" | "expertComptable" | "comptable" | "collaborateur";
  responsible?: User;
  adresse: string;
  ville: string;
  country: string;
  departement: string;
  codePostal: string;
  lastConnection?: string | Date;
  status: "active" | "inactive";
}
export interface MonthlyDeclarationFormData {
  date: string;
  clientReference: string;
  invoiceNumber: string;
  clientName: string;
  fiscalNumber: string;
  amountToPay: string;
  file: FileList;
}
export interface IRequest {
  title: string;
  description: string;
  status: string;
  progress: number;
  dateSubmitted: string;
  files: string[];
  returnedFiles: { name: string; url: string }[];
}

export interface Request {
  id: string;
  title: string;
  description: string;
  status: string;
  progress: number;
  dateSubmitted: string;
  files: string[];
  returnedFiles: { name: string; url: string }[];
}

export interface CompletedDeclaration {
  id: string;
  date: string;
  clientReference: string;
  invoiceNumber: string;
  clientName: string;
  fiscalNumber: string;
  amountToPay: string;
  returnedFiles?: file[];
}
interface file {
  name: string;
  url: string;
}

export interface InvoiceRow {
  id: number;
  invoiceNumber: string;
  date: string | Date;
  currency: string;
  exchangeRate: number;
  amount: number;
  amountBeforeTax: number;
  vatRate: number;
  vat: number;
  totalAmount: number;
  rs: number;
  expenseReimbursement: number;
  stamp: number;
  netAmount: number;
  advance: number;
  total: number;
  client: string;
  observations: string;
  bcUsed: string;
  authorizationNumber: string;
  authorizationDate: string | Date;
  request: string;
  attRs: string;
  collectionDate: string | Date;
  regulationNature: string;
  regulationRef: string;
  clientCode: string;
  month: number;
}
export interface Event {
  id?: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
  status?: "YES" | "NO" | "MAYBE";
  participants?: { user: User; status: "YES" | "NO" | "MAYBE" }[];
}

export interface TaskTest {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  status: "completed" | "in-progress" | "overdue";
}

export interface DayData {
  date: Date;
  tasks: Task[];
  status: "working" | "holiday" | "day-off" | "weekend";
  holidayName?: string;
}

export interface EnhancedEmployeeTimesheetProps {
  employeeId: string;
}

export interface TimeEntry {
  date: Date | undefined;
  from: string;
  to: string;
}

export enum DevisType {
  DEVIS = "devis",
  BDC = "bdc",
  INVOICE = "invoice",
  FACTURE_AVOIRE = "facture_avoire",
  BDC_ACHAT = "bdc_achat",
  FACTURE_ACHAT = "facture_achat",
}
