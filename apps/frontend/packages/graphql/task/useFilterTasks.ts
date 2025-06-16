import { gql, useQuery } from "@apollo/client";
import { FilterTasksInput, Task } from "@generatedTypes";

export const FILTER_TASKS = gql`
  query FilterTasks($filter: FilterTasksInput) {
    filterTasks(filter: $filter) {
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
      validationRequest {
        createdAt
        id
        reason
        status
        subTaskId
        updatedAt
        validationDate
        supervisor {
          id
          firstname
          lastname
          email
          picture
        }
      }
      subtasks {
        id
        order
        files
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
          consultantId
        }
        validationRequest {
          createdAt
          id
          reason
          status
          subTaskId
          updatedAt
          validationDate
          supervisor {
            id
            firstname
            lastname
            email
            picture
          }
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

interface FilterTasksQueryResult {
  filterTasks: Task[];
}

interface FilterTasksVariables {
  filter?: FilterTasksInput;
}

export const useFilterTasks = (variables?: FilterTasksVariables) => {
  const { data, loading, error, refetch } = useQuery<FilterTasksQueryResult>(
    FILTER_TASKS,
    {
      variables,
    }
  );

  return { tasks: data?.filterTasks, loading, error, refetch };
};
