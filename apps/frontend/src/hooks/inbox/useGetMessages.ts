import { gql, useQuery } from "@apollo/client";
import type { Message, PaginatedMessage } from "@generatedTypes";

export const GET_MESSAGES = gql`
  query GetMessages($inboxId: String!, $page: Float, $limit: Float) {
    getMessages(inboxId: $inboxId, page: $page, limit: $limit) {
      result {
        id
        content
        createdAt
        senderId
        sender {
          id
          firstname
          lastname
          picture
        }
        files
        inboxId
      }
      count
    }
  }
`;

export interface GetMessagesQueryResult {
  getMessages: PaginatedMessage;
}

interface UseGetMessagesOptions {
  skip?: boolean;
}

export const useGetMessages = (
  inboxId: string,
  page: number = 1,
  limit: number = 20,
  options: UseGetMessagesOptions = {}
) => {
  const { data, loading, error, refetch } = useQuery<GetMessagesQueryResult>(
    GET_MESSAGES,
    {
      variables: { inboxId, page, limit },
      skip: !inboxId || options.skip,
    }
  );

  return {
    messages: data?.getMessages.result ?? [],
    count: data?.getMessages.count ?? 0,
    loading,
    error,
    refetch,
  };
};
