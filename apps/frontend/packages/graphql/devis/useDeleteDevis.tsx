import { gql, useMutation } from "@apollo/client";
import { Devis } from "@generatedTypes";
import { GET_DEVIS } from "./useGetDevis";

const DELETE_DEVIS = gql`
  mutation Mutation($removeDevisId: String!) {
    removeDevis(id: $removeDevisId) {
      id
    }
  }
`;

interface DeleteDevisMutationResult {
  removeDevis: Devis;
}

interface DeleteDevisMutationVariables {
  removeDevisId: string;
}

export const useDeleteDevis = () => {
  const [deleteDevis, { loading, error }] = useMutation<
    DeleteDevisMutationResult,
    DeleteDevisMutationVariables
  >(DELETE_DEVIS, {
    refetchQueries: [GET_DEVIS],
  });

  return { deleteDevis, loading, error };
};
