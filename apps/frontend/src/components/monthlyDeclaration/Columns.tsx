"use client";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, MenuElement } from "@/components/ui/dropdown";
import { MonthlyDeclarationType } from "@generatedTypes";
import { ColumnDef, Row } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import React from "react";
import TableUserName from "../TableUserName";

function Columns({
  menuElements,
}: {
  menuElements: (row: Row<MonthlyDeclarationType>) => MenuElement[];
}) {
  const columns: ColumnDef<MonthlyDeclarationType>[] = [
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
            <span>{row.original?.status ?? "-"}</span>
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
        return <div className="flex justify-end"></div>;
      },
    },
  ];
  return columns;
}

export default Columns;
