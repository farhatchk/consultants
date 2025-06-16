import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { ChevronRight, ChevronUp, ChevronDown } from "lucide-react";
import { Demand, DemandStatus } from "./index";

interface ClientDemandsProps {
  demands: Demand[];
  onOpenMission: (demandId: string) => void;
}

type SortField = "status" | "createdAt";
type SortOrder = "asc" | "desc";

export default function ClientDemands({
  demands,
  onOpenMission,
}: ClientDemandsProps) {
  const [statusFilter, setStatusFilter] = useState<DemandStatus | "all">("all");
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const getStatusColor = (status: DemandStatus): string => {
    switch (status) {
      case "pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "in progress":
        return "bg-sky-100 text-sky-800 border-sky-200";
      case "finished":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredAndSortedDemands = useMemo(() => {
    return demands
      .filter(
        (demand) => statusFilter === "all" || demand.status === statusFilter
      )
      .sort((a, b) => {
        if (sortField === "status") {
          return sortOrder === "asc"
            ? a.status.localeCompare(b.status)
            : b.status.localeCompare(a.status);
        } else {
          return sortOrder === "asc"
            ? a.createdAt.getTime() - b.createdAt.getTime()
            : b.createdAt.getTime() - a.createdAt.getTime();
        }
      });
  }, [demands, statusFilter, sortField, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <Select
          value={statusFilter}
          onChange={(value) => setStatusFilter(value as DemandStatus | "all")}
          className="w-[180px]"
          placeholder="Filter by status"
          options={[
            { value: "all", label: "All" },
            { value: "pending", label: "Pending" },
            { value: "in progress", label: "In Progress" },
            { value: "finished", label: "Finished" },
          ]}
        />
        <div className="flex items-center space-x-2">
          <Select
            value={sortField}
            onChange={(value) => setSortField(value as SortField)}
            className="w-[180px]"
            placeholder="Sort by"
            options={[
              { value: "status", label: "Status" },
              { value: "createdAt", label: "Created At" },
            ]}
          />

          <Button variant="outline" size="icon" onClick={toggleSortOrder}>
            {sortOrder === "asc" ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
      <div className="space-y-2 px-4 overflow-y-auto flex-1">
        {filteredAndSortedDemands.map((demand) => (
          <div
            key={demand.id}
            className="flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm"
          >
            <div className="flex-grow mr-4">
              <h3 className="text-sm font-medium text-gray-900 mb-1">
                Demand #{demand.id.slice(0, 8)}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2">
                {demand.text}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Created: {demand.createdAt.toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusColor(demand.status)}`}
              >
                {demand.status}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenMission(demand.id)}
                className="text-gray-500 hover:text-gray-700"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
