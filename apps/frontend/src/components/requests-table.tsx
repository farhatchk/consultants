"use client";

import { DataTable } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { Request } from "types";
import { Dispatch, SetStateAction } from "react";

interface RequestsTableProps {
  requests: Request[];
  onRequestSelect: Dispatch<SetStateAction<Request | null>>;
}

export default function RequestsTable({
  requests,
  onRequestSelect,
}: RequestsTableProps) {
  const columns: ColumnDef<Request>[] = [
    {
      header: "Titre",
      accessorKey: "title",
    },
    {
      header: "Statut",
      accessorKey: "status",
      cell({ row }) {
        return (
          <Badge
            variant={
              row?.original?.status === "Terminé" ? "default" : "secondary"
            }
          >
            {row?.original?.status}
          </Badge>
        );
      },
    },
    {
      header: "Progression",
      accessorKey: "progress",
      cell({ row }) {
        return <Progress value={row?.original?.progress} className="w-[60%]" />;
      },
    },
    {
      header: "Date de Soumission",
      accessorKey: "dateSubmitted",
    },
    {
      header: "Action",
      accessorKey: "action",
      cell({ row }) {
        return (
          <Button
            variant="outline"
            onClick={() => {
              console.log(row);
              onRequestSelect(row?.original);
            }}
          >
            Voir les Détails
          </Button>
        );
      },
    },
  ];

  return <DataTable columns={columns} data={requests} />;
}
