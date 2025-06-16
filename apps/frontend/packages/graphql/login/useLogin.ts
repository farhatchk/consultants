import { gql, useMutation } from "@apollo/client";

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password)
  }
`;

export const useLogin = () => {
  const [login, { data, loading, error }] = useMutation(LOGIN_MUTATION);
  return { login, data, loading, error };
};
