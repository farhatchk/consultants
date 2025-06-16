import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_USER_VALIDATION_REQUESTS = gql`
  query GetUserValidationRequests($userId: String!) {
    validationRequests(filter: { requesterId: $userId }) {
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

interface GetUserValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

interface GetUserValidationRequestsVariables {
  userId: string;
}

export const useGetUserValidationRequests = (userId: string) => {
  const { data, loading, error, refetch } = useQuery<
    GetUserValidationRequestsQueryResult,
    GetUserValidationRequestsVariables
  >(GET_USER_VALIDATION_REQUESTS, {
    variables: { userId },
  });

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
