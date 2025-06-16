import { gql, useMutation } from "@apollo/client";
import { Client, CreateClientInput } from "@generatedTypes";

const UPDATE_CLIENT = gql`
  mutation Mutation(
    $updateClientId: String!
    $updateClientInput: CreateClientInput!
  ) {
    updateClient(id: $updateClientId, updateClientInput: $updateClientInput) {
      name
      user {
        email
        firstname
        lastname
      }
      id
    }
  }
`;

interface UpdateClientMutationResult {
  updateClient: Client;
}

interface UpdateClientMutationVariables {
  updateClientId: string;
  updateClientInput: CreateClientInput;
}

export const useUpdateClient = () => {
  const [updateClient, { loading, error }] = useMutation<
    UpdateClientMutationResult,
    UpdateClientMutationVariables
  >(UPDATE_CLIENT);

  return { updateClient, loading, error };
};
