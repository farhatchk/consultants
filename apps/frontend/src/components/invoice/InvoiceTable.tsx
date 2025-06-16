import React, { useState } from "react";
import { InvoiceTableRow } from "./invoiceTableRow";
import { InvoiceRow } from "types";

interface InvoiceTableProps {
  defaultRow: Omit<InvoiceRow, "id">;
  rows: InvoiceRow[];
  updateRow: (id: number, updatedRow: InvoiceRow) => void;
  removeRow: (id: number) => void;
  maxRows?: number;
}

const InvoiceTable = ({
  defaultRow,
  rows,
  updateRow,
  removeRow,
  maxRows = 5,
}: InvoiceTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate total pages
  const totalPages = Math.ceil(rows.length / maxRows);

  // Slice rows to only show those for the current page
  const currentRows = rows.slice(
    (currentPage - 1) * maxRows,
    currentPage * maxRows
  );

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };
  return (
    <div>
      <div className="w-full border-collapse overflow-x-auto border rounded-md">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr className="bg-gray-100">
              {Object.keys(defaultRow).map((key) => (
                <th key={key} className="p-2 text-left border">
                  {key}
                </th>
              ))}
              <th className="p-2 text-left border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((row) => {
              return (
                <InvoiceTableRow
                  key={row.id}
                  row={row}
                  updateRow={updateRow}
                  removeRow={removeRow}
                />
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="text-sm text-gray-500">
        Showing {(currentPage - 1) * maxRows + 1}-
        {Math.min(currentPage * maxRows, rows.length)} of {rows.length} results
      </div>
      <div className="flex items-center justify-center mt-4">
        <div className="flex items-center space-x-2">
          <button
            className="px-3 py-1 text-sm border rounded-md text-gray-500 hover:bg-gray-100"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`px-3 py-1 text-sm border rounded-md ${
                currentPage === i + 1
                  ? "bg-gray-200 text-gray-700 font-bold"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
              onClick={() => handlePageChange(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="px-3 py-1 text-sm border rounded-md text-gray-500 hover:bg-gray-100"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTable;
