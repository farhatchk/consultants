import { gql, useMutation } from "@apollo/client";
import { GET_DEVIS } from "./useGetDevis";

const DELETE_DEVIS = gql`
  mutation Mutation($id: String!) {
    generateDevisPdf(id: $id)
  }
`;

interface GenerateDevisPdfMutationResult {
  generateDevisPdf: string;
}

interface GenerateDevisPdfMutationVariables {
  id: string;
}

export const useGenerateDevisPdf = () => {
  const [generateDevisPdf, { loading, error }] = useMutation<
    GenerateDevisPdfMutationResult,
    GenerateDevisPdfMutationVariables
  >(DELETE_DEVIS);

  return { generateDevisPdf, loading, error };
};
