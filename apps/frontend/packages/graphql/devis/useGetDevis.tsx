import { DevisType } from "types";
import { gql, useQuery } from "@apollo/client";
import { Devis } from "@generatedTypes";

export const GET_DEVIS = gql`
  query DevisByCreator($type: String!) {
    devisByCreator(type: $type) {
      type
      devise
      devisBC {
        id
        type
        ref
        devisBC {
          id
          ref
        }
      }
      client {
        id
        user {
          id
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
      status
      price
      priceBeforeTax
      priceTax
      updatedAt
    }
  }
`;

export interface GetDevisQueryResult {
  devisByCreator: Devis[];
}

export const useGetDevis = (type: DevisType, enabled: boolean = true) => {
  const { data, loading, error, refetch } = useQuery<GetDevisQueryResult>(
    GET_DEVIS,
    {
      variables: { type },
      skip: !enabled, // <-- Apollo's way of conditionally skipping a query
    }
  );

  return { devis: data?.devisByCreator, loading, error, refetch };
};
