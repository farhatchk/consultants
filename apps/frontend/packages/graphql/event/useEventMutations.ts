import { useCreateEvent } from "./useCreateEvent";
import { useUpdateEvent } from "./useUpdateEvent";
import { useDeleteEvent } from "./useDeleteEvent";
import { FILTER_EVENTS } from "./useFilterEvents";
import { CreateEventInput, Event } from "@generatedTypes";
import { EventDragStopArg } from "@fullcalendar/interaction";
import { EventResizeDoneArg } from "@fullcalendar/interaction/index.js";

interface DateRange {
  startDate: Date;
  endDate: Date;
}

export const useEventMutations = (dateRange: DateRange) => {
  // Get the current date range for refetching
  const getRefetchQueries = () => {
    return [
      {
        query: FILTER_EVENTS,
        variables: {
          filter: {
            startDate: dateRange.startDate,
            endDate: dateRange.endDate,
          },
        },
      },
    ];
  };

  // Use the original hooks but override the refetchQueries
  const {
    createEvent: originalCreateEvent,
    loading: createLoading,
    error: createError,
  } = useCreateEvent();
  const {
    updateEvent: originalUpdateEvent,
    loading: updateLoading,
    error: updateError,
  } = useUpdateEvent();
  const {
    deleteEvent: originalDeleteEvent,
    loading: deleteLoading,
    error: deleteError,
  } = useDeleteEvent();

  // Create wrapped versions of the mutation functions
  const createEvent = async (variables: { data: CreateEventInput }) => {
    return originalCreateEvent({
      ...variables,
      refetchQueries: getRefetchQueries(),
    });
  };

  const updateEvent = async (variables: {
    id: string;
    data: CreateEventInput;
  }) => {
    return originalUpdateEvent({
      ...variables,
      refetchQueries: getRefetchQueries(),
    });
  };

  const deleteEvent = async (variables: { id: string }) => {
    return originalDeleteEvent({
      ...variables,
      refetchQueries: getRefetchQueries(),
    });
  };

  return {
    createEvent,
    updateEvent,
    deleteEvent,
    loading: createLoading || updateLoading || deleteLoading,
    error: createError || updateError || deleteError,
  };
};
