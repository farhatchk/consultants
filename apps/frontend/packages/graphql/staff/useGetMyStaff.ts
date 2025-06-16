import { gql, useQuery } from "@apollo/client";
import { Staff } from "@generatedTypes";

const GET_STAFF = gql`
  query Query {
    myStaff {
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

interface GetStaffQueryResult {
  myStaff: Staff[];
}

const useGetMyStaff = () => {
  const { data, loading, error } = useQuery<GetStaffQueryResult>(GET_STAFF);

  return { staff: data?.myStaff, loading, error };
};

export { GET_STAFF, useGetMyStaff };
