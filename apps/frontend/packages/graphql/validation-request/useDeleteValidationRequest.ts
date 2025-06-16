import { gql, useMutation } from "@apollo/client";
import { ValidationRequest } from "@generatedTypes";
import { GET_TASKS } from "../task/useGetTasks";
import { FILTER_TASKS } from "../task/useFilterTasks";

const DELETE_VALIDATION_REQUEST = gql`
  mutation DeleteValidationRequest($id: String!) {
    deleteValidationRequest(id: $id) {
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

interface DeleteValidationRequestMutationResult {
  deleteValidationRequest: ValidationRequest;
}

interface DeleteValidationRequestMutationVariables {
  id: string;
}

export const useDeleteValidationRequest = () => {
  const [deleteValidationRequest, { loading, error }] = useMutation<
    DeleteValidationRequestMutationResult,
    DeleteValidationRequestMutationVariables
  >(DELETE_VALIDATION_REQUEST, {
    refetchQueries: [GET_TASKS, FILTER_TASKS],
  });

  return { deleteValidationRequest, loading, error };
};
