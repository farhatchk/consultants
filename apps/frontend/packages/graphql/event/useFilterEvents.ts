import { gql, useQuery } from "@apollo/client";
import { Event } from "@generatedTypes";
import dayjs from "dayjs";
import { FilterEventsInput } from "@generatedTypes";

export const FILTER_EVENTS = gql`
  query FilterEvents($filter: FilterEventsInput!) {
    filterEvents(filter: $filter) {
      id
      title
      description
      start
      end
      status
      type
      participants {
        id
        firstname
        lastname
        email
        picture
      }
    }
  }
`;

interface FilterEventsQueryResult {
  filterEvents: Event[];
}

interface UseFilterEventsProps {
  filter: FilterEventsInput;
}

export const useFilterEvents = ({ filter }: UseFilterEventsProps) => {
  const { data, loading, error } = useQuery<FilterEventsQueryResult>(
    FILTER_EVENTS,
    {
      variables: { filter },
    }
  );

  return {
    events: data?.filterEvents || [],
    loading,
    error,
  };
};
