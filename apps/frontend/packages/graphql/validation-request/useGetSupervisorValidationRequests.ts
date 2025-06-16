import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_SUPERVISOR_VALIDATION_REQUESTS = gql`
  query GetSupervisorValidationRequests($supervisorId: String!) {
    validationRequests(filter: { supervisorId: $supervisorId }) {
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

interface GetSupervisorValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

interface GetSupervisorValidationRequestsVariables {
  supervisorId: string;
}

export const useGetSupervisorValidationRequests = (supervisorId: string) => {
  const { data, loading, error, refetch } = useQuery<
    GetSupervisorValidationRequestsQueryResult,
    GetSupervisorValidationRequestsVariables
  >(GET_SUPERVISOR_VALIDATION_REQUESTS, {
    variables: { supervisorId },
  });

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
