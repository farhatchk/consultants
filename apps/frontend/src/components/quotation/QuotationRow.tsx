import React, { useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { IRow } from "./types";

interface QuotationRowProps {
  row: IRow;
  updateRow: (id: string, updatedRow: IRow) => void;
  removeRow: (id: string) => void;
  viewMode?: boolean;
}

export const QuotationRow: React.FC<QuotationRowProps> = React.memo(
  ({ row, updateRow, removeRow, viewMode }) => {
    const handleInputChange = useCallback(
      (field: keyof IRow, value: string | number) => {
        // start from existing row
        const updated: IRow = { ...row, [field]: value } as IRow;

        // if quantity, price or tva changes, recalculate derived fields
        if (["qte", "price", "tva"].includes(field)) {
          const qteNum = Number(updated.qte) || 0;
          const priceNum = Number(updated.price) || 0;
          const tvaNum = Number(updated.tva) || 0;

          updated.priceBeforeTax = qteNum * priceNum;
          updated.priceTotal = updated.priceBeforeTax * (1 + tvaNum / 100);
          updated.priceTax = updated.priceTotal - updated.priceBeforeTax;
        }

        updateRow(row.id, updated);
      },
      [row, updateRow]
    );

    const formatNumber = useCallback((num: number) => {
      return new Intl.NumberFormat("fr-FR", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      }).format(num);
    }, []);

    return (
      <tr>
        {/* Désignation */}
        <td className="p-2 border">
          {viewMode ? (
            <p className="text-center">
              {row.designation ? row.designation : "-"}
            </p>
          ) : (
            <Input
              placeholder="Description de l'article"
              value={row.designation || ""}
              onChange={(e) => handleInputChange("designation", e.target.value)}
              className="w-40"
            />
          )}
        </td>

        {/* Quantité */}
        <td className="p-2 border">
          {viewMode ? (
            <p className="text-center">{row.qte ? row.qte : "-"}</p>
          ) : (
            <Input
              disabled={viewMode}
              type="number"
              value={row.qte || 0}
              step={1}
              onChange={(e) =>
                handleInputChange("qte", parseInt(e.target.value) || 0)
              }
              className="w-24"
            />
          )}
        </td>

        {/* Prix unitaire */}
        <td className="p-2 border">
          {viewMode ? (
            <p className="text-center">{row.price ? row.price : "-"}</p>
          ) : (
            <Input
              type="number"
              value={row.price || 0}
              step={0.01}
              min={0}
              onChange={(e) =>
                handleInputChange("price", parseFloat(e.target.value) || 0)
              }
              className="w-24"
            />
          )}
        </td>

        {/* TVA % */}
        <td className="p-2 border">
          {viewMode ? (
            <p className="text-center">{row?.tva?.toString()}%</p>
          ) : (
            <Select
              options={[
                { value: "19", label: "19%" },
                { value: "13", label: "13%" },
                { value: "7", label: "7%" },
                { value: "0", label: "0%" },
              ]}
              value={row?.tva?.toString() || "0"}
              onChange={(v) => handleInputChange("tva", parseInt(v) || 0)}
              className="w-24"
            />
          )}
        </td>

        <td className="p-2 border text-right">{formatNumber(row.priceTax)}</td>

        {/* Mt HT */}
        <td className="p-2 border text-right">
          {formatNumber(row.priceBeforeTax)}
        </td>

        {/* Mt TTC */}
        <td className="p-2 border text-right">
          {formatNumber(row.priceTotal)}
        </td>

        {!viewMode && (
          <td className="p-2 border text-center">
            <Button
              onClick={() => removeRow(row.id)}
              variant="destructive"
              size="sm"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </td>
        )}
      </tr>
    );
  }
);

QuotationRow.displayName = "QuotationRow";
