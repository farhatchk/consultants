"use client";

import { useState } from "react";
import type {
  Task,
  CreateTaskInput,
  UserType,
  SubtaskInput,
  FilterTasksInput,
} from "@generatedTypes";
import { KanbanBoard } from "@/components/kanban/kanban";
import TaskForm from "@/app/user/tasks/TaskForm";
import { TaskFilters } from "@/app/user/tasks/TaskFilters";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useCreateTask } from "@consultant/operations/task/useCreateTask";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Modal } from "@/components/ui/modal";
import { useForm, FormProvider } from "react-hook-form";
import { useFilterTasks } from "@consultant/operations/task/useFilterTasks";
import Loading from "@/components/LoadingPage";
import { useAuth } from "@/contexts/AuthContext";

export type TaskFormData = {
  title: string;
  description?: string;
  startdate?: string;
  duedate?: string;
  estimatedTime?: string;
  priority?: string;
  validator: UserType;
  client: UserType;
  files: File[];
  links: string[];
  subtasks: Array<{
    title: string;
    description?: string;
    assignedUser?: UserType;
    completed?: boolean;
    isValidated?: boolean;
    validationDate?: string;
  }>;
  feeEstimate?: string | number;
  billableFee?: string | number;
  costEstimate?: string | number;
  validationType?: "none" | "each_step" | "final" | "on_demand";
  requiresValidation?: string;
  isCalendarEvent?: string;
};

export type FilterFormData = {
  search: string;
  client: string | null;
  staff: string | null;
  priority: string | null;
  status: string | null;
};

interface TaskPageProps {
  showAddButton?: boolean;
}

export function TaskPage({ showAddButton = true }: TaskPageProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterVariables, setFilterVariables] = useState<FilterTasksInput>({});
  const { user } = useAuth();
  const isStaff = user?.role === "staff";

  // Use different filter based on user role
  const { tasks, loading, error } = useFilterTasks({
    filter: {
      ...filterVariables,
      ...(isStaff ? { staffId: user?.sub } : {}),
    },
  });

  const { createTask } = useCreateTask();

  const defaultFormValues: Partial<TaskFormData> = {
    links: [""],
    subtasks: [
      {
        title: "",
        description: "",
        completed: false,
        isValidated: false,
      },
    ],
    files: [],
    validationType: "none",
    requiresValidation: "false",
    isCalendarEvent: "false",
  };

  const filterForm = useForm<FilterFormData>({
    defaultValues: {
      search: "",
      client: null,
      staff: null,
      priority: null,
      status: null,
    },
  });

  const handleCreateTask = async (data: TaskFormData) => {
    try {
      // Extract assigned user IDs from subtasks
      const assignedUserIds = data.subtasks
        .filter((subtask) => subtask.assignedUser?.id)
        .map((subtask) => subtask.assignedUser!.id);

      const taskInput: CreateTaskInput = {
        title: data.title,
        description: data.description,
        startDate: data.startdate,
        dueDate: data.duedate,
        estimatedTime: data.estimatedTime,
        importance: data.priority,
        assignedUserIds: assignedUserIds,
        clientId: data.client.id,
        validatorId: data.validator?.id,
        files: data.files.map((file) => file.name),
        links: data.links,
        progress: 0,
        feeEstimate: data.feeEstimate
          ? parseFloat(data.feeEstimate as string)
          : undefined,
        billableFee: data.billableFee
          ? parseFloat(data.billableFee as string)
          : undefined,
        costEstimate: data.costEstimate
          ? parseFloat(data.costEstimate as string)
          : undefined,
        validationType:
          data.requiresValidation === "false" ? "none" : data.validationType,
        requiresValidation: Boolean(data.requiresValidation === "true"),
        isCalendarEvent: Boolean(data.isCalendarEvent === "true"),
        subtasks: data.subtasks.map(
          (subtask, index): SubtaskInput => ({
            title: subtask.title,
            description: subtask.description,
            completed: subtask.completed || false,
            assignedUserId: subtask.assignedUser?.id,
            isValidated: subtask.isValidated || false,
            order: index,
          })
        ),
      };
      console.log(taskInput);
      await createTask({
        variables: {
          data: taskInput,
        },
      });
      setIsFormOpen(false);
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  const handleFilterSubmit = (data: FilterFormData) => {
    setFilterVariables({
      search: data.search || undefined,
      clientId: data.client || undefined,
      staffId: data.staff || undefined,
      priority: data.priority || undefined,
      status: data.status || undefined,
    });
  };

  const handleResetFilters = () => {
    filterForm.reset();
    setFilterVariables({});
    handleFilterSubmit({
      search: "",
      client: null,
      staff: null,
      priority: null,
      status: null,
    });
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <main className="container mx-auto p-4 h-full flex flex-col">
        <FormProvider {...filterForm}>
          <TaskFilters
            onResetFilters={handleResetFilters}
            onSubmit={handleFilterSubmit}
          />
        </FormProvider>

        <Modal
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          isForm
          isSlider
          preserveForm
          onSubmit={handleCreateTask}
          title="Ajouter une tâche"
          className="w-[500px]"
          formProps={{
            defaultValues: defaultFormValues,
          }}
        >
          <TaskForm />
        </Modal>
        <div className="flex-1 overflow-hidden">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <Loading />
            </div>
          ) : error ? (
            <div className="h-full flex items-center justify-center text-red-500">
              Error: {error.message}
            </div>
          ) : (
            <KanbanBoard tasks={tasks || []} setTasks={() => {}} />
          )}
        </div>

        {showAddButton && (
          <Button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="fixed bottom-8 right-8 rounded-full w-14 h-14 shadow-lg"
          >
            <PlusCircle className="h-6 w-6" />
          </Button>
        )}
      </main>
    </DndProvider>
  );
}
