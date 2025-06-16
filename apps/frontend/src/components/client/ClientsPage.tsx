"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table";
import { useEffect } from "react";
import Columns from "./Columns";
import { Row } from "@tanstack/react-table";
import { MenuElement } from "@/components/ui/dropdown";
import { Client, UserType } from "@generatedTypes";
import { useRouter } from "next/navigation";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";
import { useClientContext } from "@/contexts/ClientContext";

export default function ClientPage({ isStaff }: { isStaff: boolean }) {
  const {
    setIsModalOpen,
    setIsEditMode,
    setCurrentClient,
    setClientList,
    clientList,
  } = useClientContext();
  const router = useRouter();
  const { clients } = useGetMyClient();

  useEffect(() => {
    if (clients) {
      setClientList(clients);
    }
  }, [clients]);

  const handleRowClick = (e: Row<Client>) => {
    router.push(`client/${e.original.id}`);
  };

  const handleDelete = (client: Client) => {
    const confirmDelete = confirm(
      `Are you sure you want to delete client: ${client.name}?`
    );
    if (confirmDelete) {
      setClientList((prev) => prev.filter((c) => c.id !== client.id));
    }
  };

  const handleEdit = async (client: Client) => {
    await setCurrentClient(client);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const menuElements = (row: Row<Client>): MenuElement[] => [
    {
      title: "Edit",
      onClick: () => handleEdit(row.original),
    },
    {
      title: "Delete",
      onClick: () => handleDelete(row.original),
    },
  ];
  const columns = Columns({
    menuElements: menuElements,
    isStaff,
  });

  return (
    <div className="px-4 pt-6">
      <div className="flex justify-between items-center mb-4 box-border">
        <h2 className="text-2xl font-bold">Clients</h2>
        {!isStaff && (
          <Button
            onClick={() => {
              setIsEditMode(false);
              setCurrentClient(null);
              setIsModalOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" /> Ajouter un client
          </Button>
        )}
      </div>
      <DataTable
        columns={columns}
        data={clientList}
        onRowClick={handleRowClick}
      />
    </div>
  );
}
