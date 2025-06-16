import { gql, useMutation } from "@apollo/client";
import { Task, CreateTaskInput } from "@generatedTypes";
import { GET_TASKS } from "./useGetTasks";
import { FILTER_TASKS } from "./useFilterTasks";

const CREATE_TASK = gql`
  mutation CreateTask($data: CreateTaskInput!) {
    createTask(input: $data) {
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
      creatorId
    }
  }
`;

interface CreateTaskMutationResult {
  createTask: Task;
}

interface CreateTaskMutationVariables {
  data: CreateTaskInput;
}

export const useCreateTask = () => {
  const [createTask, { loading, error }] = useMutation<
    CreateTaskMutationResult,
    CreateTaskMutationVariables
  >(CREATE_TASK, {
    refetchQueries: [GET_TASKS, FILTER_TASKS],
  });

  return { createTask, loading, error };
};
