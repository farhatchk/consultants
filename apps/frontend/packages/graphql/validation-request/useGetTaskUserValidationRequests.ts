import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_TASK_USER_VALIDATION_REQUESTS = gql`
  query GetTaskUserValidationRequests($taskId: String!, $userId: String!) {
    validationRequests(filter: { taskId: $taskId, requesterId: $userId }) {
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

interface GetTaskUserValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

interface GetTaskUserValidationRequestsVariables {
  taskId: string;
  userId: string;
}

export const useGetTaskUserValidationRequests = (
  taskId: string,
  userId: string
) => {
  const { data, loading, error, refetch } = useQuery<
    GetTaskUserValidationRequestsQueryResult,
    GetTaskUserValidationRequestsVariables
  >(GET_TASK_USER_VALIDATION_REQUESTS, {
    variables: { taskId, userId },
  });

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
