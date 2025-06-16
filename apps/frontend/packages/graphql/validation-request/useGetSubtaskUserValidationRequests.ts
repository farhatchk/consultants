import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_SUBTASK_USER_VALIDATION_REQUESTS = gql`
  query GetSubtaskUserValidationRequests(
    $subTaskId: String!
    $userId: String!
  ) {
    validationRequests(
      filter: { subTaskId: $subTaskId, requesterId: $userId }
    ) {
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

interface GetSubtaskUserValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

interface GetSubtaskUserValidationRequestsVariables {
  subTaskId: string;
  userId: string;
}

export const useGetSubtaskUserValidationRequests = (
  subTaskId: string,
  userId: string
) => {
  const { data, loading, error, refetch } = useQuery<
    GetSubtaskUserValidationRequestsQueryResult,
    GetSubtaskUserValidationRequestsVariables
  >(GET_SUBTASK_USER_VALIDATION_REQUESTS, {
    variables: { subTaskId, userId },
  });

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
