"use client";

import { gql, useQuery } from "@apollo/client";
import { UserType } from "@generatedTypes";

const GET_USER_BY_ID = gql`
  query {
    me {
      id
      role
      firstname
      lastname
      picture
    }
  }
`;

export const useGetMe = () => {
  const { data, loading, error } = useQuery(GET_USER_BY_ID, {});

  return {
    user: (data?.me || null) as UserType | null,
    loading,
    error,
  };
};
