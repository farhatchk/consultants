import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_TASK_VALIDATION_REQUESTS = gql`
  query GetTaskValidationRequests($taskId: String!) {
    validationRequests(filter: { taskId: $taskId }) {
      id
      status
      reason
      validationDate
      requester {
        id
        firstname
        lastname
        email
        picture
        role
      }
      supervisor {
        id
        firstname
        lastname
        email
        picture
        role
      }
      task {
        id
        title
        isValidated
        validationDate
      }
      subTask {
        id
        title
        isValidated
        validationDate
      }
    }
  }
`;

interface GetTaskValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

interface GetTaskValidationRequestsVariables {
  taskId: string;
}

export const useGetTaskValidationRequests = (taskId: string) => {
  const { data, loading, error, refetch } = useQuery<
    GetTaskValidationRequestsQueryResult,
    GetTaskValidationRequestsVariables
  >(GET_TASK_VALIDATION_REQUESTS, {
    variables: { taskId },
  });

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
