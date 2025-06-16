import { gql, useMutation } from "@apollo/client";
import { Event, CreateEventInput } from "@generatedTypes";
import { FILTER_EVENTS } from "./useFilterEvents";
import dayjs from "dayjs";

const Update_EVENT = gql`
  mutation Mutation($id: String!, $data: CreateEventInput!) {
    updateEvent(id: $id, data: $data) {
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

interface UpdateEventMutationResult {
  updateEvent: Event;
}

interface UpdateEventMutationVariables {
  id: string;
  data: CreateEventInput;
}

interface UseUpdateEventProps {
  dateRange?: {
    startDate: Date;
    endDate: Date;
  };
}

export const useUpdateEvent = ({ dateRange }: UseUpdateEventProps = {}) => {
  const [updateEvent, { loading, error }] = useMutation<
    UpdateEventMutationResult,
    UpdateEventMutationVariables
  >(Update_EVENT, {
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
          },
        },
      },
    ],
  });

  return { updateEvent, loading, error };
};
