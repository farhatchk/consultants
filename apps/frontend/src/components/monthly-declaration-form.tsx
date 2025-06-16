"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Save } from "lucide-react";
import { InvoiceRow } from "types";
import InvoiceTable from "./invoice/InvoiceTable";

const defaultRow: Omit<InvoiceRow, "id"> = {
  invoiceNumber: "",
  date: new Date().toISOString().split("T")[0],
  currency: "TND",
  exchangeRate: 1,
  amount: 0,
  amountBeforeTax: 0,
  vatRate: 19,
  vat: 0,
  totalAmount: 0,
  rs: 0,
  expenseReimbursement: 0,
  stamp: 0,
  netAmount: 0,
  advance: 0,
  total: 0,
  client: "",
  observations: "",
  bcUsed: "",
  authorizationNumber: "",
  authorizationDate: new Date().toISOString().split("T")[0],
  request: "Non",
  attRs: "",
  collectionDate: new Date(),
  regulationNature: "",
  regulationRef: "",
  clientCode: "",
  month: new Date().getMonth() + 1,
};

export function InvoiceTableDialog() {
  const [rows, setRows] = useState<InvoiceRow[]>([{ ...defaultRow, id: 1 }]);

  const addRow = useCallback(() => {
    const newId = Math.max(...rows.map((row) => row.id), 0) + 1;
    setRows((prevRows) => [...prevRows, { ...defaultRow, id: newId }]);
  }, [rows]);

  const removeRow = useCallback((id: number) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== id));
  }, []);

  const updateRow = useCallback((id: number, updatedRow: InvoiceRow) => {
    setRows((prevRows) =>
      prevRows.map((row) => (row.id === id ? updatedRow : row))
    );
  }, []);

  const handleSubmit = () => {
    console.log("Submitted rows:", rows);
    // Handle form submission here
  };

  return (
    <div className="flex flex-col items-between justify-between p-4 h-full">
      <div>
        <InvoiceTable
          defaultRow={defaultRow}
          rows={rows}
          updateRow={updateRow}
          removeRow={removeRow}
        />
      </div>
      <div className="flex justify-between">
        <Button onClick={addRow} variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          Add Row
        </Button>
        <Button onClick={handleSubmit}>
          <Save className="h-4 w-4 mr-2" />
          Save
        </Button>
      </div>
    </div>
  );
}
