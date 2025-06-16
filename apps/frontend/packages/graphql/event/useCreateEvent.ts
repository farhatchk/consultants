import { gql, useMutation } from "@apollo/client";
import { Event, CreateEventInput } from "@generatedTypes";
import { FILTER_EVENTS } from "./useFilterEvents";

const CREATE_EVENT = gql`
  mutation Mutation($data: CreateEventInput!) {
    createEvent(data: $data) {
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

interface CreateEventMutationResult {
  createEvent: Event;
}

interface CreateEventMutationVariables {
  data: CreateEventInput;
}

interface UseCreateEventProps {
  dateRange?: {
    startDate: Date;
    endDate: Date;
  };
}

export const useCreateEvent = ({ dateRange }: UseCreateEventProps = {}) => {
  const [createEvent, { loading, error }] = useMutation<
    CreateEventMutationResult,
    CreateEventMutationVariables
  >(CREATE_EVENT, {
    refetchQueries: [
      {
        query: FILTER_EVENTS,
        variables: {
          filter: {
            // Send dates as Date objects
            startDate:
              dateRange?.startDate ||
              new Date(new Date().setMonth(new Date().getMonth() - 1)),
            endDate:
              dateRange?.endDate ||
              new Date(new Date().setMonth(new Date().getMonth() + 1)),
            type: "regular",
          },
        },
      },
    ],
  });

  return { createEvent, loading, error };
};
