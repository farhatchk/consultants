import { gql, useMutation } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";
import { GET_TASKS } from "../task/useGetTasks";
import { FILTER_TASKS } from "../task/useFilterTasks";

const UPDATE_VALIDATION_REQUEST = gql`
  mutation UpdateValidationRequest(
    $id: String!
    $input: UpdateValidationRequestInput!
  ) {
    updateValidationRequest(id: $id, input: $input) {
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

interface UpdateValidationRequestMutationResult {
  updateValidationRequest: ValidationRequest;
}

interface UpdateValidationRequestMutationVariables {
  id: string;
  input: {
    status: string;
    reason?: string;
    validationDate?: Date;
  };
}

export const useUpdateValidationRequest = () => {
  const [updateValidationRequest, { loading, error }] = useMutation<
    UpdateValidationRequestMutationResult,
    UpdateValidationRequestMutationVariables
  >(UPDATE_VALIDATION_REQUEST, {
    refetchQueries: [GET_TASKS, FILTER_TASKS],
  });

  return { updateValidationRequest, loading, error };
};
