"use client";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, MenuElement } from "@/components/ui/dropdown";
import { Client } from "@generatedTypes";
import { ColumnDef, Row } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import React from "react";
import TableUserName from "../TableUserName";

function Columns({
  menuElements,
  isStaff,
}: {
  menuElements: (row: Row<Client>) => MenuElement[];
  isStaff: boolean;
}) {
  const columns: ColumnDef<Client>[] = [
    {
      accessorKey: "name",
      header: "Nom",
      cell: ({ row }) => {
        return (
          <div className="flex items-center">
            <Avatar
              src={row.original?.user.picture as string}
              firstName={row?.original?.user?.firstname}
              lastName={row?.original?.user?.lastname}
              className="mr-2 h-8 w-8"
            />
            <span>{row.original?.name ?? "-"}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "collaborator",
      header: "Collaborateur en charge",
      cell: ({ row }) => (
        <div>
          {row.original.collaborator ? (
            <TableUserName
              image={row?.original?.collaborator?.picture as string}
              firstName={row?.original?.collaborator?.firstname}
              lastName={row?.original?.collaborator?.lastname}
            />
          ) : (
            "Non assigné"
          )}
        </div>
      ),
    },
    {
      accessorKey: "user.email",
      header: "Email",
    },

    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) => {
        return (
          <div className="flex items-center">
            <span>{row.original?.phone ?? "-"}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "rne",
      header: "Matricule fiscale",
    },
    // {
    //   accessorKey: "staff",
    //   header: "tâches en attente",
    //   cell: ({ row }) => {
    //     return (
    //       <div className="flex items-center">
    //         {/* <span>{row.original?.pendingTasks ?? "-"}</span> */}
    //       </div>
    //     );
    //   },
    // },
    // {
    //   accessorKey: "clients",
    //   header: "tâches terminées",
    //   cell: ({ row }) => {
    //     return (
    //       <div className="flex items-center">
    //         {/* <span>{row.original?.finisedTasks ?? "-"}</span> */}
    //       </div>
    //     );
    //   },
    // },
    {
      id: "actions",
      cell: ({ row }) => {
        return (
          <div className="flex justify-end">
            {!isStaff && (
              <DropdownMenu
                trigger={
                  <Button variant="ghost" className="h-8 w-8 p-0 rotate-90">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                }
                menuElements={menuElements(row)}
              />
            )}
          </div>
        );
      },
    },
  ];
  return columns;
}

export default Columns;
