import { gql, useMutation } from "@apollo/client";
import { Staff, CreateStaffInput } from "@generatedTypes";
import { GET_STAFF } from "./useGetMyStaff";

interface CreateStaffMutationResult {
  createStaff: Staff;
}

interface CreateStaffMutationVariables {
  createStaff: CreateStaffInput;
}

const CREATE_STAFF = gql`
  mutation createStaff($createStaff: CreateStaffInput!) {
    createStaff(input: $createStaff) {
      id
      isEnabled
      gender
      address
      postalCode
      title
      ville
      phone
      phonePro
      fax
      country
      departement
      manager {
        firstname
        lastname
        email
        picture
      }
      user {
        firstname
        lastname
        email
        id
        picture
        lastConnected
      }
    }
  }
`;

export const useCreateStaff = () => {
  const [createStaff, { loading, error }] = useMutation<
    CreateStaffMutationResult,
    CreateStaffMutationVariables
  >(CREATE_STAFF, {
    refetchQueries: [
      {
        query: GET_STAFF,
      },
    ],
  });

  return { createStaff, loading, error };
};
