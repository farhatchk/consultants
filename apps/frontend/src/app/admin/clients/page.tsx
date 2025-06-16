"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { useState } from "react";
import { clients } from "./constants";
import ClientForm from "./ClientForm";
import Columns from "./Columns";
import { AdminClient, Client } from "types";
import { Row } from "@tanstack/react-table";

const menuElements = [
  {
    title: "Edit",
    onClick: () => console.log("Edit"),
  },
  {
    title: "Delete",
    onClick: () => console.log("Delete"),
  },
];

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleRowClick = (e: Row<AdminClient>) => {
    console.log(e);
  };
  const columns = Columns({ menuElements });

  return (
    <div className="px-4 pt-6">
      <div className="flex justify-between items-center mb-4 box-border">
        <h2 className="text-2xl font-bold">Clients</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Client
        </Button>
      </div>
      <DataTable columns={columns} data={clients} onRowClick={handleRowClick} />
      <Modal
        title="Add client"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isSlider
        isForm
        onSubmit={() => {}}
        className="w-[700px]"
      >
        <ClientForm />
      </Modal>
    </div>
  );
}
