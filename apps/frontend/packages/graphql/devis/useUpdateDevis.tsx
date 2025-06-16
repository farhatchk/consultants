import { gql, useMutation } from "@apollo/client";
import { Devis, UpdateDevisInput } from "@generatedTypes";
import { GET_DEVIS } from "./useGetDevis";

const UPDATE_DEVIS = gql`
  mutation Mutation($data: UpdateDevisInput!, $updateDevisId: String!) {
    updateDevis(data: $data, id: $updateDevisId) {
      type
      devise
      client {
        id
        user {
          firstname
          lastname
          picture
          email
        }
      }
      clientId
      conditionDeReglement
      updatedAt
      createdAt
      creator {
        id
        firstname
        lastname
        email
        picture
      }
      creatorId
      dateLivraison
      dateValidation
      delaiLivraison
      devisExtra {
        designation
        devisId
        id
        price
        qte
        tva
      }
      id
      modeDeReglement
      privateNote
      publicNote
      ref
    }
  }
`;

interface UpdateDevisMutationResult {
  updateDevis: Devis;
}

interface UpdateDevisMutationVariables {
  data: UpdateDevisInput;
  updateDevisId: string;
}

export const useUpdateDevis = () => {
  const [updateDevis, { loading, error }] = useMutation<
    UpdateDevisMutationResult,
    UpdateDevisMutationVariables
  >(UPDATE_DEVIS, {
    refetchQueries: [GET_DEVIS],
  });

  return { updateDevis, loading, error };
};
