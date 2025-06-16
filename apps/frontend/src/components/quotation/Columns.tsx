"use client";

import TableUserName from "@/components/TableUserName";
import { Button } from "@/components/ui/button";
import { DropdownMenu, MenuElement } from "@/components/ui/dropdown";
import { ColumnDef, Row } from "@tanstack/react-table";
import {
  AlertCircle,
  CheckCircle,
  MoreHorizontal,
  XCircle,
} from "lucide-react";
import React from "react";
import { Devis } from "@generatedTypes";
import { Badge } from "../ui/badge";
import dayjs from "dayjs";
import { DevisType } from "types";

const getStatus = (status: string, type: string) => {
  switch (status) {
    case "open":
      return (
        <Badge
          variant="outline"
          className="bg-yellow-50 text-yellow-800 hover:bg-yellow-100 border-yellow-200"
        >
          <AlertCircle className="h-3.5 w-3.5 mr-1" />
          Overt
        </Badge>
      );
    case "signed":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-green-200">
          <CheckCircle className="h-3.5 w-3.5 mr-1" />
          {type === "bdc" ? "Validé" : "Signé"}
        </Badge>
      );
    case "canceled":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-red-200">
          <XCircle className="h-3.5 w-3.5 mr-1" />
          {type === "bdc" ? "Non validé" : "Non signé"}
        </Badge>
      );
    default:
      return (
        <Badge variant="outline">
          <AlertCircle className="h-3.5 w-3.5 mr-1" />
          Bruillon
        </Badge>
      );
  }
};

function Columns({
  menuElements,
  type,
}: {
  menuElements: (row: Row<Devis>) => MenuElement[];
  type: DevisType;
}) {
  const columns: ColumnDef<Devis>[] = [
    {
      accessorKey: "ref",
      header: "Ref",
    },
    {
      accessorKey: "createdAt",
      header: "Date",
      cell: ({ row }) => {
        return dayjs(row?.original?.createdAt).format("DD/MM/YYYY HH:mm");
      },
    },
    ...(type === DevisType.INVOICE
      ? [
          {
            accessorKey: "devisBC",
            header: "Ref bon de commande",
            cell: ({ row }: { row: Row<Devis> }) =>
              row?.original?.devisBC &&
              row?.original?.devisBC?.type === DevisType.BDC &&
              row?.original?.devisBC?.ref
                ? row?.original?.devisBC?.ref
                : "N/A",
          },
        ]
      : []),
    ...(type === DevisType.FACTURE_AVOIRE
      ? [
          {
            accessorKey: "devisBC",
            header: "Ref facture",
            cell: ({ row }: { row: Row<Devis> }) =>
              row?.original?.devisBC?.ref || "Non applicable",
          },
        ]
      : []),
    ...(type != DevisType.DEVIS && type != DevisType.FACTURE_AVOIRE
      ? [
          {
            accessorKey: "devisBC",
            header: "Ref devis",
            cell: ({ row }: { row: Row<Devis> }) =>
              row?.original?.devisBC?.type === DevisType.DEVIS
                ? row.original.devisBC.ref
                : row?.original?.devisBC?.type === DevisType.BDC &&
                    !!row.original.devisBC.devisBC
                  ? row.original.devisBC.devisBC.ref
                  : "N/A",
          },
        ]
      : []),
    {
      accessorKey: "ref",
      header: "Client",
      cell: ({ row }) => (
        <TableUserName
          image={undefined}
          firstName={row?.original?.client?.user?.firstname || ""}
          lastName={row?.original?.client?.user?.lastname || ""}
        />
      ),
    },
    {
      accessorKey: "price",
      header: "Montant TTC",
      cell: ({ row }) => {
        return `${row?.original?.type === "facture_avoire" ? "-" : ""}${(
          row?.original?.price ?? 0.0
        )?.toFixed(row?.original?.devise === "TND" ? 3 : 2)}`;
      },
    },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => {
        return getStatus(row?.original?.status ?? "", type);
      },
    },
    {
      accessorKey: "devise",
      header: "Devise",
    },
    {
      accessorKey: "ref",
      header: "Crée par",
      cell: ({ row }) => (
        <TableUserName
          image={undefined}
          firstName={row?.original?.creator?.firstname || ""}
          lastName={row?.original?.creator?.lastname || ""}
        />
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
