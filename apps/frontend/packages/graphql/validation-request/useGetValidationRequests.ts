import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_VALIDATION_REQUESTS = gql`
  query GetValidationRequests {
    validationRequests {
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

interface GetValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

export const useGetValidationRequests = () => {
  const { data, loading, error, refetch } =
    useQuery<GetValidationRequestsQueryResult>(GET_VALIDATION_REQUESTS);

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
