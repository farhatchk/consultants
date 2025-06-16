import { gql, useQuery } from "@apollo/client";
import { Staff } from "@generatedTypes";

const GET_STAFF_BY_ID = gql`
  query GetStaffById($id: ID!) {
    staff(id: $id) {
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
      role {
        id
        name
        permissions
      }
    }
  }
`;

interface GetStaffByIdQueryResult {
  staff: Staff;
}

interface GetStaffByIdQueryVariables {
  id: string;
}

export const useGetStaffById = (id: string) => {
  const { data, loading, error } = useQuery<
    GetStaffByIdQueryResult,
    GetStaffByIdQueryVariables
  >(GET_STAFF_BY_ID, {
    variables: { id },
    skip: !id, // Skip the query if no ID is provided
  });

  return { staff: data?.staff, loading, error };
};
