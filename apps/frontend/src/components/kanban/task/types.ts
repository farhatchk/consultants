import type { UserType, Subtask, Task, Client } from "@generatedTypes";
import { Control } from "react-hook-form";

export type SafeUserType = {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  password?: string;
  consultantId?: string;
};

export interface SubtaskFormData {
  id?: string;
  title: string;
  description: string;
  completed: boolean;
  assignedUser?: {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    role: string;
  } | null;
  isValidated: boolean;
  validationDate?: string;
  createdAt?: string;
  updatedAt?: string;
  task?: string;
  validator?: string;
  order?: number;
}

export interface TaskFormData {
  title: string;
  description?: string;
  startDate?: string;
  dueDate?: string;
  estimatedTime?: string;
  importance?: "high" | "medium" | "low";
  progress?: number;
  assignedUsers: {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    role: string;
  }[];
  client?: {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    role: string;
  };
  validator?: {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    role: string;
  };
  validationType?: "none" | "each_step" | "final" | "on_demand";
  requiresValidation?: "true" | "false";
  isCalendarEvent?: "true" | "false";
  feeEstimate?: number;
  billableFee?: number;
  costEstimate?: number;
  files: string[];
  links: string[];
  subtasks: SubtaskFormData[];
}

export interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task;
}

export interface BasicInfoSectionProps {
  control: Control<TaskFormData>;
}

export interface DatesPrioritySectionProps {
  control: Control<TaskFormData>;
  startDate: string;
}

export interface AssignmentSectionProps {
  control: Control<TaskFormData>;
  staff: { user: UserType }[];
  clients: Client[]; // Replace with proper Client type
}

export interface SubtasksSectionProps {
  control: Control<TaskFormData>;
  staff: { user: UserType }[];
  toggleSubtask: (index: number) => void;
  validateSubtask: (index: number) => void;
  mode: "view" | "edit";
  currentUserId?: string;
}

export interface LinksFilesSectionProps {
  control: Control<TaskFormData>;
}

export interface TaskViewModeProps {
  task: Task;
  toggleSubtask: (index: number) => void;
  validateSubtask: (index: number) => void;
  currentUserId?: string;
}

export interface FormActionsProps {
  mode: "view" | "edit";
  loading: boolean;
  onClose: () => void;
  onToggleMode: () => void;
  onReset: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export interface TaskDialogHeaderProps {
  mode: "view" | "edit";
  importance: "high" | "medium" | "low";
  canEdit: boolean;
  toggleMode: () => void;
}

export interface CreateTaskInput {
  title: string;
  description: string;
  startDate: string;
  dueDate: string;
  estimatedTime: string;
  importance: "high" | "medium" | "low";
  progress: number;
  assignedUserIds: string[];
  clientId?: string;
  validatorId?: string;
  files: string[];
  links: string[];
  subtasks: Subtask[];
}
