import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_SUBTASK_VALIDATION_REQUESTS = gql`
  query GetSubtaskValidationRequests($subTaskId: String!) {
    validationRequests(filter: { subTaskId: $subTaskId }) {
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

interface GetSubtaskValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

interface GetSubtaskValidationRequestsVariables {
  subTaskId: string;
}

export const useGetSubtaskValidationRequests = (subTaskId: string) => {
  const { data, loading, error, refetch } = useQuery<
    GetSubtaskValidationRequestsQueryResult,
    GetSubtaskValidationRequestsVariables
  >(GET_SUBTASK_VALIDATION_REQUESTS, {
    variables: { subTaskId },
  });

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
