import { gql, useQuery } from "@apollo/client";
import { Event } from "@generatedTypes";

export const GET_EVENT = gql`
  query Query {
    myEvents {
      description
      end
      id
      participants {
        id
        firstname
        lastname
        email
        picture
        role
      }
      start
      title
    }
  }
`;

export interface GetEventQueryResult {
  myEvents: Event[];
}

export const useGetMyEvent = () => {
  const { data, loading, error, refetch } =
    useQuery<GetEventQueryResult>(GET_EVENT);

  return { Events: data?.myEvents, loading, error, refetch };
};
