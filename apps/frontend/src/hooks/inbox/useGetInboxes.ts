import { gql, useQuery } from "@apollo/client";
import type { Inbox, PaginatedInboxes } from "@generatedTypes";

export const GET_INBOXES = gql`
  query GetInboxes($page: Float, $limit: Float) {
    myInboxes(page: $page, limit: $limit) {
      result {
        id
        title
        isGroup
        isPublic
        image
        lastMessage
        lastMessageDate
        updatedAt
        creator {
          id
          firstname
          lastname
          picture
        }
        members {
          id
          firstname
          lastname
          picture
        }
      }
      count
    }
  }
`;

export interface GetInboxesQueryResult {
  myInboxes: PaginatedInboxes;
}

export const useGetInboxes = (page: number = 1, limit: number = 20) => {
  const { data, loading, error, refetch } = useQuery<GetInboxesQueryResult>(
    GET_INBOXES,
    {
      variables: { page, limit },
    }
  );

  return {
    inboxes: data?.myInboxes.result ?? [],
    count: data?.myInboxes.count ?? 0,
    loading,
    error,
    refetch,
  };
};
