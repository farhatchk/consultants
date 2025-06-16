import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_VALIDATION_REQUEST = gql`
  query GetValidationRequest($id: String!) {
    validationRequest(id: $id) {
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

interface GetValidationRequestQueryResult {
  validationRequest: ValidationRequest;
}

interface GetValidationRequestVariables {
  id: string;
}

export const useGetValidationRequest = (id: string) => {
  const { data, loading, error, refetch } = useQuery<
    GetValidationRequestQueryResult,
    GetValidationRequestVariables
  >(GET_VALIDATION_REQUEST, {
    variables: { id },
  });

  return {
    validationRequest: data?.validationRequest,
    loading,
    error,
    refetch,
  };
};
