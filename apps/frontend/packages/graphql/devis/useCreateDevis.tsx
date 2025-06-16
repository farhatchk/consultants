import { gql, useMutation } from "@apollo/client";
import { Devis, CreateDevisInput } from "@generatedTypes";
import { GET_DEVIS } from "./useGetDevis";

const CREATE_DEVIS = gql`
  mutation CreateDevis($data: CreateDevisInput!) {
    createDevis(data: $data) {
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
      updatedAt
    }
  }
`;

interface CreateDevisMutationResult {
  createDevis: Devis;
}

interface CreateDevisMutationVariables {
  data: CreateDevisInput;
}

export const useCreateDevis = () => {
  const [createDevis, { loading, error }] = useMutation<
    CreateDevisMutationResult,
    CreateDevisMutationVariables
  >(CREATE_DEVIS, {
    refetchQueries: [GET_DEVIS],
  });

  return { createDevis, loading, error };
};
