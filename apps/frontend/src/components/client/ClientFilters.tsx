"use client";

import { useForm, FormProvider } from "react-hook-form";
import { GenericFilter, FilterField } from "../filters/GenericFilter";
// import { useGetMyClient } from "@/hooks/useGetMyClient";

type ClientFiltersProps = {
  onFilterChange: (filters: Record<string, unknown>) => void;
};

export function ClientFilters({ onFilterChange }: ClientFiltersProps) {
  const methods = useForm();
  // const { data: clients } = useGetMyClient(); // Commented out as requested

  const filterFields: FilterField[] = [
    {
      name: "search",
      label: "Rechercher",
      type: "search",
      placeholder: "Rechercher un client...",
    },
    {
      name: "type",
      label: "Type",
      type: "select",
      placeholder: "Type de client",
      options: [
        { value: "entreprise", label: "Entreprise" },
        { value: "particulier", label: "Particulier" },
      ],
    },
    {
      name: "status",
      label: "Statut",
      type: "select",
      placeholder: "Statut du client",
      options: [
        { value: "active", label: "Actif" },
        { value: "inactive", label: "Inactif" },
      ],
    },
  ];

  const handleSubmit = (data: Record<string, unknown>) => {
    onFilterChange(data);
  };

  const handleReset = () => {
    methods.reset();
    onFilterChange({});
  };

  return (
    <FormProvider {...methods}>
      <GenericFilter
        title="Clients"
        fields={filterFields}
        onResetFilters={handleReset}
        onSubmit={handleSubmit}
      />
    </FormProvider>
  );
}
