import { gql, useMutation } from "@apollo/client";
import { Event } from "@generatedTypes";
import { FILTER_EVENTS } from "./useFilterEvents";
import dayjs from "dayjs";

const DELETE_EVENT = gql`
  mutation Mutation($id: String!) {
    deleteEvent(id: $id) {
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

interface DeleteEventMutationResult {
  deleteEvent: Event;
}

interface DeleteEventMutationVariables {
  id: string;
}

interface UseDeleteEventProps {
  dateRange?: {
    startDate: Date;
    endDate: Date;
  };
}

export const useDeleteEvent = ({ dateRange }: UseDeleteEventProps = {}) => {
  const [deleteEvent, { loading, error }] = useMutation<
    DeleteEventMutationResult,
    DeleteEventMutationVariables
  >(DELETE_EVENT, {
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

  return { deleteEvent, loading, error };
};
