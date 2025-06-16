"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";

interface IdentifierCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function IdentifierCard({
  client,
  onUpdateClient,
}: IdentifierCardProps) {
  const clientInfo = {
    email: client.user.email,
    firstname: client.user.firstname,
    lastname: client.user.lastname,
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Identifier", {
      email: (updatedInfo.email as string) || undefined,
      firstname: (updatedInfo.firstname as string) || undefined,
      lastname: (updatedInfo.lastname as string) || undefined,
    });
  };

  return (
    <EditableCard
      title="Identifier"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
