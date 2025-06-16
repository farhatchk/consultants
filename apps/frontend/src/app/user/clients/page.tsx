"use client";

import ClientsPage from "@/components/client/ClientsPage";
import { ClientProvider } from "@/contexts/ClientContext";

export default function StaffClientsPage() {
  return (
    <ClientProvider>
      <ClientsPage isStaff={false} />
    </ClientProvider>
  );
}
