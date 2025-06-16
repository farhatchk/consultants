import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_SUBTASK_SUPERVISOR_VALIDATION_REQUESTS = gql`
  query GetSubtaskSupervisorValidationRequests(
    $subTaskId: String!
    $supervisorId: String!
  ) {
    validationRequests(
      filter: { subTaskId: $subTaskId, supervisorId: $supervisorId }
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

interface GetSubtaskSupervisorValidationRequestsQueryResult {
  validationRequests: ValidationRequest[];
}

interface GetSubtaskSupervisorValidationRequestsVariables {
  subTaskId: string;
  supervisorId: string;
}

export const useGetSubtaskSupervisorValidationRequests = (
  subTaskId: string,
  supervisorId: string
) => {
  const { data, loading, error, refetch } = useQuery<
    GetSubtaskSupervisorValidationRequestsQueryResult,
    GetSubtaskSupervisorValidationRequestsVariables
  >(GET_SUBTASK_SUPERVISOR_VALIDATION_REQUESTS, {
    variables: { subTaskId, supervisorId },
  });

  return {
    validationRequests: data?.validationRequests,
    loading,
    error,
    refetch,
  };
};
