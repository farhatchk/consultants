"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table";
import { useEffect } from "react";
import Columns from "./Columns";
import { Row } from "@tanstack/react-table";
import { MenuElement } from "@/components/ui/dropdown";
import { MonthlyDeclarationType } from "@generatedTypes";
import { useRouter } from "next/navigation";
import { useGetMyMonthlyDeclaration } from "@consultant/operations/monthly-declaration/useGetMonthlyDeclaration";

export default function MonthlyDeclarationPage() {
  const router = useRouter();
  const { monthlyDeclarations } = useGetMyMonthlyDeclaration();

  const handleRowClick = (e: Row<MonthlyDeclarationType>) => {
    router.push(`client/${e.original.id}`);
  };

  const menuElements = (row: Row<MonthlyDeclarationType>): MenuElement[] => [
    {
      title: "Edit",
      onClick: () => console.log(row.original),
    },
    {
      title: "Delete",
      onClick: () => console.log(row.original),
    },
  ];
  const columns = Columns({
    menuElements: menuElements,
  });

  return (
    <div className="px-4 pt-6">
      <DataTable
        columns={columns}
        data={monthlyDeclarations}
        onRowClick={handleRowClick}
      />
    </div>
  );
}
