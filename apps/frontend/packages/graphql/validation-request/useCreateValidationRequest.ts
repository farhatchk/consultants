import { gql, useMutation } from "@apollo/client";
import {
  CreateValidationRequestInput,
  ValidationRequest,
} from "@generatedTypes";
import { GET_TASKS } from "../task/useGetTasks";
import { FILTER_TASKS } from "../task/useFilterTasks";

const CREATE_VALIDATION_REQUEST = gql`
  mutation CreateValidationRequest($input: CreateValidationRequestInput!) {
    createValidationRequest(input: $input) {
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

interface CreateValidationRequestMutationResult {
  createValidationRequest: ValidationRequest;
}

interface CreateValidationRequestMutationVariables {
  input: CreateValidationRequestInput;
}

export const useCreateValidationRequest = () => {
  const [createValidationRequest, { loading, error }] = useMutation<
    CreateValidationRequestMutationResult,
    CreateValidationRequestMutationVariables
  >(CREATE_VALIDATION_REQUEST, {
    refetchQueries: [GET_TASKS, FILTER_TASKS],
  });

  return { createValidationRequest, loading, error };
};
