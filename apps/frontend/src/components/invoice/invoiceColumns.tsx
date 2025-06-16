import { ColumnDef } from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { Select } from "../ui/select";
import { InvoiceRow } from "types";
import DateInput from "../ui/dateInput";
import dayjs from "dayjs";
import { Trash2 } from "lucide-react";

const formatNumber = (num: number) => {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(num);
};

export const getInvoiceColumns = (
  updateRow: (
    id: number,
    field: keyof InvoiceRow,
    value: Date | string | number
  ) => void,
  removeRow: (id: number) => void
): ColumnDef<InvoiceRow>[] => [
  {
    accessorKey: "invoiceNumber",
    header: "N° Fact.",
    cell: ({ row }) => (
      <Input
        value={row.original.invoiceNumber}
        onChange={(e) => {
          e.preventDefault();
          updateRow(row.original.id, "invoiceNumber", e.target.value);
        }}
        className="w-20"
      />
    ),
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => (
      <DateInput
        value={dayjs(row.original.date).toDate()}
        onChange={(e) => updateRow(row.original.id, "date", e as Date)}
      />
    ),
  },
  {
    accessorKey: "currency",
    header: "Devise",
    cell: ({ row }) => (
      <Select
        options={[
          { value: "TND", label: "TND" },
          { value: "EUR", label: "EUR" },
          { value: "USD", label: "USD" },
        ]}
        value={row.original.currency}
        onChange={(value: string) =>
          updateRow(row.original.id, "currency", value)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "exchangeRate",
    header: "Cours",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.exchangeRate}
        onChange={(e) =>
          updateRow(
            row.original.id,
            "exchangeRate",
            parseFloat(e.target.value) || 0
          )
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "amount",
    header: "Montant Devise",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.amount}
        onChange={(e) =>
          updateRow(row.original.id, "amount", parseFloat(e.target.value) || 0)
        }
        className="w-32"
      />
    ),
  },
  {
    accessorKey: "amountBeforeTax",
    header: "Mt HT",
    cell: ({ row }) => formatNumber(row.original.amountBeforeTax),
  },
  {
    accessorKey: "vatRate",
    header: "Tx TVA",
    cell: ({ row }) => (
      <Select
        options={[
          { value: "19", label: "19%" },
          { value: "13", label: "13%" },
          { value: "7", label: "7%" },
          { value: "0", label: "0%" },
        ]}
        value={row.original.vatRate.toString()}
        onChange={(value: string) =>
          updateRow(row.original.id, "vatRate", parseInt(value))
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "vat",
    header: "TVA",
    cell: ({ row }) => formatNumber(row.original.vat),
  },
  {
    accessorKey: "totalAmount",
    header: "Mt TTC",
    cell: ({ row }) => formatNumber(row.original.totalAmount),
  },
  {
    accessorKey: "rs",
    header: "R/S",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.rs}
        onChange={(e) =>
          updateRow(row.original.id, "rs", parseFloat(e.target.value) || 0)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "expenseReimbursement",
    header: "Remb. Frais",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.expenseReimbursement}
        onChange={(e) =>
          updateRow(
            row.original.id,
            "expenseReimbursement",
            parseFloat(e.target.value) || 0
          )
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "stamp",
    header: "Timbre",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.stamp}
        onChange={(e) =>
          updateRow(row.original.id, "stamp", parseFloat(e.target.value) || 0)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "netAmount",
    header: "Mt Net",
    cell: ({ row }) => formatNumber(row.original.netAmount),
  },
  {
    accessorKey: "advance",
    header: "Avance RAS 1%",
    cell: ({ row }) => (
      <Input
        type="number"
        value={row.original.advance}
        onChange={(e) =>
          updateRow(row.original.id, "advance", parseFloat(e.target.value) || 0)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({ row }) => formatNumber(row.original.total),
  },
  {
    accessorKey: "client",
    header: "CLIENT",
    cell: ({ row }) => (
      <Input
        value={row.original.client}
        onChange={(e) => updateRow(row.original.id, "client", e.target.value)}
        className="w-32"
      />
    ),
  },
  {
    accessorKey: "observations",
    header: "Observations",
    cell: ({ row }) => (
      <Input
        value={row.original.observations}
        onChange={(e) =>
          updateRow(row.original.id, "observations", e.target.value)
        }
        className="w-40"
      />
    ),
  },
  {
    accessorKey: "bcUsed",
    header: "BC Usé",
    cell: ({ row }) => (
      <Input
        value={row.original.bcUsed}
        onChange={(e) => updateRow(row.original.id, "bcUsed", e.target.value)}
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "authorizationNumber",
    header: "N° Autorisation",
    cell: ({ row }) => (
      <Input
        value={row.original.authorizationNumber}
        onChange={(e) =>
          updateRow(row.original.id, "authorizationNumber", e.target.value)
        }
        className="w-32"
      />
    ),
  },
  {
    accessorKey: "authorizationDate",
    header: "Date Autor.",
    cell: ({ row }) => (
      <DateInput
        value={dayjs(row.original.authorizationDate).toDate()}
        onChange={(e) =>
          updateRow(row.original.id, "authorizationDate", e as Date)
        }
      />
    ),
  },
  {
    accessorKey: "request",
    header: "Rques",
    cell: ({ row }) => (
      <Select
        options={[
          { value: "Non", label: "Non" },
          { value: "Oui", label: "Oui" },
        ]}
        value={row.original.request}
        onChange={(value: string) =>
          updateRow(row.original.id, "request", value)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "attRs",
    header: "ATT_RS",
    cell: ({ row }) => (
      <Input
        value={row.original.attRs}
        onChange={(e) => updateRow(row.original.id, "attRs", e.target.value)}
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "collectionDate",
    header: "Date Encaissement",
    cell: ({ row }) => {
      return (
        <DateInput
          value={dayjs(row.original.collectionDate).toDate()}
          onChange={(e) =>
            updateRow(row.original.id, "collectionDate", e as Date)
          }
        />
      );
    },
  },
  {
    accessorKey: "regulationNature",
    header: "Nature règlement",
    cell: ({ row }) => (
      <Input
        value={row.original.regulationNature}
        onChange={(e) =>
          updateRow(row.original.id, "regulationNature", e.target.value)
        }
        className="w-32"
      />
    ),
  },
  {
    accessorKey: "regulationRef",
    header: "Réf. Règlement",
    cell: ({ row }) => (
      <Input
        value={row.original.regulationRef}
        onChange={(e) =>
          updateRow(row.original.id, "regulationRef", e.target.value)
        }
        className="w-32"
      />
    ),
  },
  {
    accessorKey: "clientCode",
    header: "Code Client",
    cell: ({ row }) => (
      <Input
        value={row.original.clientCode}
        onChange={(e) =>
          updateRow(row.original.id, "clientCode", e.target.value)
        }
        className="w-24"
      />
    ),
  },
  {
    accessorKey: "month",
    header: "Mois",
    cell: ({ row }) => (
      <Input
        type="number"
        min={1}
        max={12}
        value={row.original.month}
        onChange={(e) =>
          updateRow(row.original.id, "month", parseInt(e.target.value) || 1)
        }
        className="w-20"
      />
    ),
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
