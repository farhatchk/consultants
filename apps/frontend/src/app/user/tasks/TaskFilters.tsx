"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/defaultSelect";
import { Badge } from "@/components/ui/badge";
import { Filter, RotateCcw, X, Search } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { FilterFormData } from "@/components/tasks/TaskPage";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";
import { useGetMyStaff } from "@consultant/operations/staff/useGetMyStaff";
import { useAuth } from "@/contexts/AuthContext";

type TaskFiltersProps = {
  onResetFilters: () => void;
  onSubmit: (data: FilterFormData) => void;
};

const PRIORITIES = [
  { value: "high", label: "Haute" },
  { value: "medium", label: "Moyenne" },
  { value: "low", label: "Basse" },
];

const STATUSES = [
  { value: "todo", label: "À faire" },
  { value: "in-progress", label: "En cours" },
  { value: "done", label: "Terminé" },
];

export function TaskFilters({ onResetFilters, onSubmit }: TaskFiltersProps) {
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const { register, watch, setValue, handleSubmit } =
    useFormContext<FilterFormData>();
  const { clients, loading: clientsLoading } = useGetMyClient();
  const { staff, loading: staffLoading } = useGetMyStaff();
  const { user } = useAuth();
  const isStaff = user?.role === "staff";

  const [clientOpen, setClientOpen] = useState(false);
  const [staffOpen, setStaffOpen] = useState(false);

  const selectedClient = watch("client");
  const selectedStaff = watch("staff");
  const selectedPriority = watch("priority");
  const selectedStatus = watch("status");
  const searchQuery = watch("search");

  const getActiveFilterCount = () => {
    let count = 0;
    if (selectedClient) count++;
    if (selectedStaff) count++;
    if (selectedPriority) count++;
    if (selectedStatus) count++;
    if (searchQuery) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  const resetFilters = () => {
    setValue("client", null);
    setValue("staff", null);
    setValue("priority", null);
    setValue("status", null);
    setValue("search", "");
    onResetFilters();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-6 w-full">
        <div className="flex w-full">
          <div className="flex flex-row items-center gap-2 mb-4 justify-between w-full">
            <h1 className="text-2xl font-bold mb-4">Tâches</h1>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsFiltersVisible(!isFiltersVisible)}
              className="flex items-center gap-1"
            >
              <Filter className="h-4 w-4" />
              Filtres
              {activeFilterCount > 0 && (
                <Badge
                  variant="secondary"
                  className="ml-1 bg-primary-foreground text-primary"
                >
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {isFiltersVisible && (
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex flex-col gap-1.5 ">
              <label className="text-sm font-medium">Recherche</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  {...register("search")}
                  type="text"
                  placeholder="Rechercher une tâche..."
                  className="pl-10 pr-10 py-2 border rounded-md w-[300px] focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setValue("search", "")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Client</label>
              <Select
                value={selectedClient || "all"}
                onValueChange={(value: string) =>
                  setValue("client", value === "all" ? null : value)
                }
                disabled={clientsLoading}
              >
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Tous les clients" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les clients</SelectItem>
                  {clients?.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedClient && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-5 w-5 p-0 absolute mt-[38px] ml-[170px]"
                  onClick={() => setValue("client", null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>

            {!isStaff && (
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium">Collaborateur</label>
                <Select
                  value={selectedStaff || "all"}
                  onValueChange={(value: string) =>
                    setValue("staff", value === "all" ? null : value)
                  }
                  disabled={staffLoading}
                >
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Tout le collaborateur" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tout le collaborateur</SelectItem>
                    {staff?.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.user?.firstname} {user.user?.lastname}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedStaff && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-5 w-5 p-0 absolute mt-[38px] ml-[170px]"
                    onClick={() => setValue("staff", null)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Priorité</label>
              <Select
                value={selectedPriority || "all"}
                onValueChange={(value: string) =>
                  setValue("priority", value === "all" ? null : value)
                }
              >
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Toutes priorités" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes priorités</SelectItem>
                  {PRIORITIES.map((priority) => (
                    <SelectItem key={priority.value} value={priority.value}>
                      {priority.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedPriority && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-5 w-5 p-0 absolute mt-[38px] ml-[120px]"
                  onClick={() => setValue("priority", null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">État</label>
              <Select
                value={selectedStatus || "all"}
                onValueChange={(value: string) =>
                  setValue("status", value === "all" ? null : value)
                }
              >
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Tous états" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous états</SelectItem>
                  {STATUSES.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedStatus && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-5 w-5 p-0 absolute mt-[38px] ml-[120px]"
                  onClick={() => setValue("status", null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>

            <div className="flex items-center gap-2 ml-auto mt-5">
              {activeFilterCount > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={resetFilters}
                  className="flex items-center gap-1"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Réinitialiser
                </Button>
              )}
              <Button type="submit" size="sm">
                Appliquer
              </Button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
