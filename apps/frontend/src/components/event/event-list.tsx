import { Event } from "@generatedTypes";
import { DataTable } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ColumnDef } from "@tanstack/react-table";

interface EventListProps {
  events: Event[];
  setEvents: (events: Event[]) => void;
}

export function EventList({ events, setEvents }: EventListProps) {
  const columns: ColumnDef<Event>[] = [
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => {
        const description = row.getValue("description") as string;
        return description ? (
          <div className="max-w-[300px] truncate">{description}</div>
        ) : (
          "N/A"
        );
      },
    },
    {
      accessorKey: "startDate",
      header: "Start Date",
      cell: ({ row }) => {
        const date = row.getValue("startDate") as string;
        return date ? format(new Date(date), "PPP") : "N/A";
      },
    },
    {
      accessorKey: "endDate",
      header: "End Date",
      cell: ({ row }) => {
        const date = row.getValue("endDate") as string;
        return date ? format(new Date(date), "PPP") : "N/A";
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return (
          <Badge
            variant={
              status === "COMPLETED"
                ? "default"
                : status === "UPCOMING"
                  ? "outline"
                  : "secondary"
            }
          >
            {status || "N/A"}
          </Badge>
        );
      },
    },
  ];

  return (
    <div className="rounded-md border">
      <DataTable columns={columns} data={events} />
    </div>
  );
}
