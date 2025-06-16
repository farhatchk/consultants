import { gql, useQuery } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";

const GET_RECEIVED_VALIDATION_REQUESTS = gql`
  query GetReceivedValidationRequests {
    receivedValidationRequests {
      id
      status
      reason
      validationDate
      createdAt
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
      taskId
      subTaskId
      subTask {
        id
        title
        isValidated
        validationDate
      }
    }
  }
`;

interface GetReceivedValidationRequestsQueryResult {
  receivedValidationRequests: ValidationRequest[];
}

export const useGetTaskSupervisorValidationRequests = () => {
  const { data, loading, error, refetch } =
    useQuery<GetReceivedValidationRequestsQueryResult>(
      GET_RECEIVED_VALIDATION_REQUESTS
    );

  return {
    validationRequests: data?.receivedValidationRequests,
    loading,
    error,
    refetch,
  };
};
