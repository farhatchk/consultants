"use client";

import { Button } from "@/components/ui/button";
import { DropdownMenu, MenuElement } from "@/components/ui/dropdown";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import React from "react";
import { AdminClient } from "types";

function Columns({ menuElements }: { menuElements: MenuElement[] }) {
  const columns: ColumnDef<AdminClient>[] = [
    {
      accessorKey: "name",
      header: "Nom de fournisseur",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "rne",
      header: "Matricule fiscale",
    },
    {
      accessorKey: "phone",
      header: "Phone",
    },
    {
      accessorKey: "staff",
      header: "Nombre de staff",
      cell: ({ row }) => {
        return (
          <div className="flex items-center">
            <span>{row.original.staff.length}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "clients",
      header: "Nombre de clients",
      cell: ({ row }) => {
        return (
          <div className="flex items-center">
            <span>{row.original.clients.length}</span>
          </div>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        return (
          <div className="flex justify-end">
            <DropdownMenu
              trigger={
                <Button variant="ghost" className="h-8 w-8 p-0 rotate-90">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              }
              menuElements={menuElements}
            />
          </div>
        );
      },
    },
  ];
  return columns;
}

export default Columns;
