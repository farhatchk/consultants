"use client";

import * as React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  Row,
  useReactTable,
} from "@tanstack/react-table";

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data?: TData[];
  onRowClick?: (row: Row<TData>) => void;
  onRowHover?: (row: Row<TData>) => void;
  page?: number;
  limit?: number;
  count?: number;
  setPage?: (page: number) => void;
  serverPagination?: boolean;
}

export function DataTable<TData>({
  columns,
  data = [],
  onRowClick,
  onRowHover,
  page = 1,
  limit = 10,
  count,
  setPage,
  serverPagination = false,
}: DataTableProps<TData>) {
  const [currentPage, setCurrentPage] = React.useState(page);
  const totalPages = !!count
    ? Math.ceil(count / limit)
    : Math.ceil(data.length / limit);

  const paginatedData = React.useMemo(
    () =>
      serverPagination
        ? data
        : data.slice(
            (currentPage - 1) * limit,
            Math.min(currentPage * limit, data.length)
          ),
    [data, currentPage, limit, serverPagination]
  );
  const memoizedColumns = React.useMemo(() => columns, [columns]);
  const table = useReactTable({
    data: paginatedData,
    columns: memoizedColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleRowHover = (row: Row<TData>) => {
    if (onRowHover) onRowHover(row);
  };

  const handleRowClick = (row: Row<TData>) => {
    if (onRowClick) onRowClick(row);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (setPage) {
      setPage(newPage);
    }
  };

  const headerGroups = React.useMemo(() => table.getHeaderGroups(), [table]);

  return (
    <div>
      <div className="overflow-x-auto border rounded-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            {headerGroups.map((headerGroup, i) => (
              <tr key={i} className="border-b">
                {headerGroup.headers.map((header, index) => (
                  <th
                    key={index}
                    className="p-2 font-medium text-sm text-gray-600"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row, i) => (
                <tr
                  key={i}
                  className={`hover:bg-gray-50 ${
                    row.getIsSelected() ? "bg-gray-200" : ""
                  }`}
                  onClick={() => handleRowClick(row)}
                  onMouseEnter={() => handleRowHover(row)}
                >
                  {row.getVisibleCells().map((cell, index) => (
                    <td key={index} className="p-2 text-sm">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="p-4 text-center text-sm text-gray-500"
                >
                  No results.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="text-sm text-gray-500">
        Showing {(currentPage - 1) * limit + 1}-
        {Math.min(currentPage * limit, !!count ? count : data.length)} of{" "}
        {count} results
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
}
