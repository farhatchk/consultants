import { ColumnDef } from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { Select } from "../ui/select";
import { Trash2 } from "lucide-react";
import { DevisExtra } from "@generatedTypes";

const formatNumber = (num: number) => {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(num);
};

export interface IRow extends DevisExtra {
  amountBeforeTax: number;
  totalAmount: number;
}

export const getDevisColumns = (
  updateRow: (
    id: number | string,
    field: keyof IRow,
    value: Date | string | number
  ) => void,
  removeRow: (id: number | string) => void
): ColumnDef<IRow>[] => [
  {
    accessorKey: "designation",
    header: "Désignation",
    cell: ({ row }) => (
      <Input
        placeholder="Description de l'article"
        value={row.original.designation || ""}
        onChange={(e) => {
          e.preventDefault();
          updateRow(row.original.id, "designation", e.target.value);
        }}
        className="w-20"
      />
    ),
  },
  {
    accessorKey: "qte",
    header: "Quantité",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.qte || 0}
        step={1}
        onChange={(e) =>
          updateRow(row.original.id, "qte", parseInt(e.target.value) || 0)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "price",
    header: "price",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.price || 0}
        step={0.01}
        min={0}
        onChange={(e) =>
          updateRow(row.original.id, "price", parseFloat(e.target.value) || 0)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "tva",
    header: "tva (%)",
    cell: ({ row }) => (
      <Select
        options={[
          { value: "19", label: "19%" },
          { value: "13", label: "13%" },
          { value: "7", label: "7%" },
          { value: "0", label: "0%" },
        ]}
        value={row?.original?.tva?.toString() || "0"}
        onChange={(value: string) =>
          updateRow(row.original.id, "tva", parseInt(value))
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "amountBeforeTax",
    header: "Mt HT",
    cell: ({ row }) => formatNumber(row.original.amountBeforeTax),
  },
  {
    accessorKey: "totalAmount",
    header: "Mt TTC",
    cell: ({ row }) => formatNumber(row.original.totalAmount),
  },
  {
    accessorKey: "actions",
    header: "",
    cell: ({ row }) => (
      <div className="px-3">
        <Trash2
          onClick={() => removeRow(row.original.id)}
          className="cursor-pointer"
        />
      </div>
    ),
  },
];
