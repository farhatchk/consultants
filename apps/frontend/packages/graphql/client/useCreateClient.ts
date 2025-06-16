import { gql, useMutation } from "@apollo/client";
import { Client, CreateClientInput } from "@generatedTypes";

interface CreateClientMutationResult {
  createClient: Client;
}

interface CreateClientMutationVariables {
  createClient: CreateClientInput;
}

const CREATE_CLIENT = gql`
  mutation createClient($createClient: CreateClientInput!) {
    createClient(createClientInput: $createClient) {
      id
      name
      user {
        firstname
        lastname
        email
      }
    }
  }
`;

export const useCreateClient = () => {
  const [createClient, { loading, error }] = useMutation<
    CreateClientMutationResult,
    CreateClientMutationVariables
  >(CREATE_CLIENT, {
    update(cache, { data }) {
      if (!data) return;

      cache.modify({
        fields: {
          myClients(existingClients = []) {
            return [...existingClients, data.createClient];
          },
        },
      });
    },
  });

  return { createClient, loading, error };
};
