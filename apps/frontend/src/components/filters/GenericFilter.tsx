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

export type FilterOption = {
  value: string;
  label: string;
};

export type FilterField = {
  name: string;
  label: string;
  type: "search" | "select" | "multiSelect";
  placeholder?: string;
  options?: FilterOption[];
  width?: string;
  disabled?: boolean;
};

type GenericFilterProps = {
  title: string;
  fields: FilterField[];
  onResetFilters: () => void;
  onSubmit: (data: Record<string, unknown>) => void;
};

export function GenericFilter({
  title,
  fields,
  onResetFilters,
  onSubmit,
}: GenericFilterProps) {
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const { register, watch, setValue, handleSubmit } = useFormContext();

  // Watch all field values to count active filters
  const fieldValues = fields.reduce(
    (acc, field) => {
      acc[field.name] = watch(field.name);
      return acc;
    },
    {} as Record<string, unknown>
  );

  const getActiveFilterCount = () => {
    return Object.values(fieldValues).filter(
      (value) =>
        value !== null && value !== undefined && value !== "" && value !== "all"
    ).length;
  };

  const activeFilterCount = getActiveFilterCount();

  const resetFilters = () => {
    fields.forEach((field) => {
      setValue(field.name, field.type === "search" ? "" : null);
    });
    onResetFilters();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-6 w-full">
        <div className="flex w-full">
          <div className="flex flex-row items-center gap-2 mb-4 justify-between w-full">
            <h1 className="text-2xl font-bold mb-4">{title}</h1>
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
            {fields.map((field) => (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium">{field.label}</label>
                {field.type === "search" && (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      {...register(field.name)}
                      type="text"
                      placeholder={field.placeholder || `Rechercher...`}
                      className="pl-10 pr-10 py-2 border rounded-md w-[300px] focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {Boolean(fieldValues[field.name]) && (
                      <button
                        type="button"
                        onClick={() => setValue(field.name, "")}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
                {field.type === "select" && (
                  <div className="relative">
                    <Select
                      value={(fieldValues[field.name] as string) || "all"}
                      onValueChange={(value: string) =>
                        setValue(field.name, value === "all" ? null : value)
                      }
                      disabled={field.disabled}
                    >
                      <SelectTrigger
                        className={
                          field.width ? `w-[${field.width}]` : "w-[200px]"
                        }
                      >
                        <SelectValue
                          placeholder={field.placeholder || "Tous"}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          {field.placeholder || "Tous"}
                        </SelectItem>
                        {field.options?.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {Boolean(fieldValues[field.name]) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-5 w-5 p-0 absolute mt-[38px] ml-[170px]"
                        onClick={() => setValue(field.name, null)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ))}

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
