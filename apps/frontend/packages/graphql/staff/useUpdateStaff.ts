import { gql, useMutation } from "@apollo/client";
import { Staff, UpdateStaffInput } from "@generatedTypes";

const UPDATE_STAFF = gql`
  mutation updateStaff($id: String!, $input: UpdateStaffInput!) {
    updateStaff(id: $id, input: $input) {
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

interface UpdateStaffMutationResult {
  updateStaff: Staff;
}

interface UpdateStaffMutationVariables {
  id: string;
  input: UpdateStaffInput;
}

export const useUpdateStaff = () => {
  const [updateStaff, { loading, error }] = useMutation<
    UpdateStaffMutationResult,
    UpdateStaffMutationVariables
  >(UPDATE_STAFF);

  return { updateStaff, loading, error };
};
