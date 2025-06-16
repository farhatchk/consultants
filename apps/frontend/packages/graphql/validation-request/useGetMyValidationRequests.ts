import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_MY_VALIDATION_REQUESTS = gql`
  query GetMyValidationRequests {
    myValidationRequests {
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

interface GetMyValidationRequestsQueryResult {
  myValidationRequests: ValidationRequest[];
}

export const useGetMyValidationRequests = () => {
  const { data, loading, error, refetch } =
    useQuery<GetMyValidationRequestsQueryResult>(GET_MY_VALIDATION_REQUESTS);

  return {
    validationRequests: data?.myValidationRequests,
    loading,
    error,
    refetch,
  };
};
