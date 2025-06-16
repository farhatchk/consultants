import { gql, useQuery } from "@apollo/client";
import { Task } from "@generatedTypes";

export const GET_TASKS = gql`
  query Query {
    tasks {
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
        order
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

export interface GetTasksQueryResult {
  tasks: Task[];
}

export const useGetTasks = () => {
  const { data, loading, error, refetch } =
    useQuery<GetTasksQueryResult>(GET_TASKS);

  return { tasks: data?.tasks, loading, error, refetch };
};
