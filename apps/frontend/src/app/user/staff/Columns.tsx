"use client";

import TableUserName from "@/components/TableUserName";
import { Button } from "@/components/ui/button";
import { DropdownMenu, MenuElement } from "@/components/ui/dropdown";
import { ColumnDef, Row } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import React from "react";
import { Staff } from "@generatedTypes";

function Columns({
  menuElements,
}: {
  menuElements: (row: Row<Staff>) => MenuElement[];
}) {
  const columns: ColumnDef<Staff>[] = [
    {
      accessorKey: "identifier",
      header: "nom et prénom",
      cell: ({ row }) => (
        <TableUserName
          image={undefined}
          firstName={row?.original?.user?.firstname || ""}
          lastName={row?.original?.user?.lastname || ""}
        />
      ),
    },
    {
      accessorKey: "responsible",
      header: "Responsable hiérarchique",
      cell: ({ row }) => (
        <div>
          {row.original.manager ? (
            <TableUserName
              image={row?.original?.manager?.picture as string}
              firstName={row?.original?.manager?.firstname}
              lastName={row?.original?.manager?.lastname}
            />
          ) : (
            "Non assigné"
          )}
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "company",
      header: "Société",
    },
    {
      accessorKey: "lastConnection",
      header: "Dernière connexion",
      cell: ({ row }) => (
        <span>
          {row?.original?.user?.lastConnected
            ? new Date(row?.original?.user?.lastConnected).toLocaleString()
            : "-"}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "État",
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 rounded-full text-white ${
            row.original.isEnabled ? "bg-green-500" : "bg-red-600"
          }`}
        >
          {row.original.isEnabled ? "Actif" : "Inactif"}
        </span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <div className="flex justify-end">
          <DropdownMenu
            trigger={
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            }
            menuElements={menuElements(row)}
          />
        </div>
      ),
    },
  ];
  return columns;
}

export default Columns;
