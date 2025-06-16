"use client";

import { useForm, FormProvider } from "react-hook-form";
import { GenericFilter, FilterField } from "../filters/GenericFilter";
// import { useGetMyStaff } from "@/hooks/useGetMyStaff"; // Commented out as requested

type StaffFiltersProps = {
  onFilterChange: (filters: Record<string, unknown>) => void;
};

export function StaffFilters({ onFilterChange }: StaffFiltersProps) {
  const methods = useForm();
  // const { data: staff } = useGetMyStaff(); // Commented out as requested

  const filterFields: FilterField[] = [
    {
      name: "search",
      label: "Rechercher",
      type: "search",
      placeholder: "Rechercher un membre...",
    },
    {
      name: "role",
      label: "Rôle",
      type: "select",
      placeholder: "Rôle du membre",
      options: [
        { value: "admin", label: "Administrateur" },
        { value: "manager", label: "Manager" },
        { value: "employee", label: "Employé" },
      ],
    },
    {
      name: "status",
      label: "Statut",
      type: "select",
      placeholder: "Statut du membre",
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
        title="Membres"
        fields={filterFields}
        onResetFilters={handleReset}
        onSubmit={handleSubmit}
      />
    </FormProvider>
  );
}
