import { gql, useMutation } from "@apollo/client";
import { Task, CreateTaskInput } from "@generatedTypes";
import { GET_TASKS } from "./useGetTasks";
import { FILTER_TASKS } from "./useFilterTasks";

const UPDATE_TASK = gql`
  mutation UpdateTask($id: String!, $data: CreateTaskInput!) {
    updateTask(id: $id, input: $data) {
      id
      title
      description
      status
      startDate
      dueDate
      estimatedTime
      importance
      progress
      files
      links
      feeEstimate
      billableFee
      costEstimate
      validationType
      requiresValidation
      isValidated
      validationDate
      isCalendarEvent
      calendarEventId
      mission {
        id
        title
      }
      creator {
        id
        firstname
        lastname
        email
        picture
        role
      }
      client {
        id
        firstname
        lastname
        email
        picture
        role
      }
      assignedUsers {
        id
        firstname
        lastname
        email
        picture
        role
      }
      validator {
        id
        firstname
        lastname
        email
        picture
        role
      }
      subtasks {
        id
        title
        description
        completed
        isValidated
        validationDate
        assignedUser {
          id
          firstname
          lastname
          email
          picture
          role
        }
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
  }
`;

interface UpdateTaskMutationResult {
  updateTask: Task;
}

interface UpdateTaskMutationVariables {
  id: string;
  data: CreateTaskInput;
}

export const useUpdateTask = () => {
  const [updateTask, { loading, error }] = useMutation<
    UpdateTaskMutationResult,
    UpdateTaskMutationVariables
  >(UPDATE_TASK, {
    refetchQueries: [GET_TASKS, FILTER_TASKS],
  });

  return { updateTask, loading, error };
};
