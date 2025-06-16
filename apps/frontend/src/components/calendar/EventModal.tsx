import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { InputBlock } from "../ui/inputBlock";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";

const EventModal: React.FC = () => {
  const {
    control,
    register,
    formState: { errors },
    watch,
    setValue,
    getValues,
  } = useFormContext();
  const communProps = { control, errors };
  const { clients } = useGetMyClient();

  const startDate = watch("start");

  // Set default start date to today's date and current hour if no value is provided
  useEffect(() => {
    if (!startDate) {
      const now = new Date();
      const defaultStartDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        now.getHours(),
        0,
        0,
        0
      );
      setValue("start", defaultStartDate);
    }
  }, [startDate, setValue]);

  // Function to ensure end date is at least 1 hour after start date
  const updateEndDate = (start: Date) => {
    const minEndTime = new Date(start.getTime() + 60 * 60 * 1000);
    const currentEnd = getValues("end");

    // If end date exists and is less than minimum end time, update it
    if (!currentEnd || new Date(currentEnd) < minEndTime) {
      setValue("end", minEndTime);
    }
  };

  // Watch for changes in start date
  useEffect(() => {
    if (startDate) {
      updateEndDate(new Date(startDate));
    }
  }, [startDate, updateEndDate]);

  // Calculate minEndDate as startDate + 1 hour
  const minEndDate = startDate
    ? new Date(new Date(startDate).getTime() + 60 * 60 * 1000)
    : undefined;

  return (
    <div className="space-y-2">
      <InputBlock label="Titre" name="title" {...communProps} />
      <div className="flex flex-row gap-2">
        <InputBlock
          control={control}
          label="date de début"
          type="datePicker"
          withTime
          minDate={new Date(new Date().setHours(0, 0, 0, 0))}
          minTime={new Date()}
          {...register("start", {
            onChange: (e) => {
              const date = e.target.value;
              if (date) {
                const newStartDate = new Date(date);
                const currentEndDate = getValues("end");

                // If end date exists and is less than new start date + 1 hour
                if (currentEndDate) {
                  const minEndTime = new Date(
                    newStartDate.getTime() + 60 * 60 * 1000
                  );
                  if (new Date(currentEndDate) < minEndTime) {
                    setValue("end", minEndTime);
                  }
                } else {
                  // If no end date, set it to start date + 1 hour
                  setValue(
                    "end",
                    new Date(newStartDate.getTime() + 60 * 60 * 1000)
                  );
                }
              }
            },
          })}
        />

        <InputBlock
          control={control}
          label="date d'échéance"
          type="datePicker"
          withTime
          disabled={!startDate}
          minDate={minEndDate}
          {...register("end", {
            onChange: (e) => {
              const date = e.target.value;
              if (date && startDate) {
                const selectedDate = new Date(date);
                const minEndTime = new Date(
                  new Date(startDate).getTime() + 60 * 60 * 1000
                );

                if (selectedDate < minEndTime) {
                  setValue("end", minEndTime);
                }
              }
            },
          })}
        />
      </div>

      <InputBlock
        type="autoCompleteUsers"
        control={control}
        name="client"
        label="Client"
        multiSelect={false}
        users={clients?.map((client) => client?.user)}
      />

      <InputBlock
        control={control}
        label="Description"
        type="textarea"
        {...register("description")}
      />
    </div>
  );
};

export default EventModal;
