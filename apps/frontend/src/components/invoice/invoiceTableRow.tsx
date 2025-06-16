import React, { useCallback, useMemo } from "react";
import { InvoiceRow } from "types";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import DateInput from "../ui/dateInput";
import dayjs from "dayjs";

interface InvoiceTableRowProps {
  row: InvoiceRow;
  updateRow: (id: number, updatedRow: InvoiceRow) => void;
  removeRow: (id: number) => void;
}

export const InvoiceTableRow: React.FC<InvoiceTableRowProps> = React.memo(
  ({ row, updateRow, removeRow }) => {
    const handleInputChange = useCallback(
      (field: keyof InvoiceRow, value: Date | string | number) => {
        const updatedRow = { ...row, [field]: value };

        if (
          [
            "amount",
            "vatRate",
            "rs",
            "expenseReimbursement",
            "stamp",
            "advance",
          ].includes(field)
        ) {
          updatedRow.amountBeforeTax = updatedRow.amount;
          updatedRow.vat =
            (updatedRow.amountBeforeTax * updatedRow.vatRate) / 100;
          updatedRow.totalAmount = updatedRow.amountBeforeTax + updatedRow.vat;
          updatedRow.netAmount =
            updatedRow.totalAmount -
            updatedRow.rs -
            updatedRow.expenseReimbursement -
            updatedRow.stamp;
          updatedRow.total = updatedRow.netAmount - updatedRow.advance;
        }

        updateRow(row.id, updatedRow);
      },
      [row, updateRow]
    );

    const formatNumber = useCallback((num: number) => {
      return new Intl.NumberFormat("fr-FR", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      }).format(num);
    }, []);

    const renderCell = useCallback(
      (key: keyof InvoiceRow) => {
        switch (key) {
          case "currency":
            return (
              <Select
                options={[
                  { value: "TND", label: "TND" },
                  { value: "EUR", label: "EUR" },
                  { value: "USD", label: "USD" },
                ]}
                value={row[key]}
                onChange={(value) => handleInputChange(key, value)}
                className="w-full"
              />
            );
          case "vatRate":
            return (
              <Select
                options={[
                  { value: "19", label: "19%" },
                  { value: "13", label: "13%" },
                  { value: "7", label: "7%" },
                  { value: "0", label: "0%" },
                ]}
                value={row[key].toString()}
                onChange={(value) => handleInputChange(key, parseInt(value))}
                className="w-full"
              />
            );
          case "request":
            return (
              <Select
                options={[
                  { value: "Non", label: "Non" },
                  { value: "Oui", label: "Oui" },
                ]}
                value={row[key]}
                onChange={(value) => handleInputChange(key, value)}
                className="w-full"
              />
            );
          case "date":
          case "authorizationDate":
          case "collectionDate":
            return (
              <DateInput
                value={dayjs(row[key]).toDate()}
                onChange={(e) => handleInputChange(key, e as Date)}
              />
            );
          case "exchangeRate":
          case "amount":
          case "rs":
          case "expenseReimbursement":
          case "stamp":
          case "advance":
          case "month":
            return (
              <Input
                type="number"
                value={row[key]}
                onChange={(e) =>
                  handleInputChange(key, parseFloat(e.target.value) || 0)
                }
                className="w-full"
              />
            );
          case "amountBeforeTax":
          case "vat":
          case "totalAmount":
          case "netAmount":
          case "total":
            return formatNumber(row[key]);

          default:
            return (
              <Input
                value={row[key] as string}
                onChange={(e) => handleInputChange(key, e.target.value)}
                className="w-full"
              />
            );
        }
      },
      [row, handleInputChange, formatNumber]
    );

    return (
      <tr>
        {Object.keys(row)
          .filter((key) => key !== "id")
          .map((key) => (
            <td key={key} className="p-2 min-w-[80px] border">
              {renderCell(key as keyof InvoiceRow)}
            </td>
          ))}
        <td className="p-2 border flex items-center justify-center">
          <Button
            onClick={() => removeRow(row.id)}
            variant="destructive"
            size="sm"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </td>
      </tr>
    );
  }
);

InvoiceTableRow.displayName = "InvoiceTableRow";
