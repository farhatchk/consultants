"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface AutorisationsInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function AutorisationsInfoCard({
  client,
  onUpdateClient,
}: AutorisationsInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    natureAutorisation: sanitizeValue(client.natureAutorisation),
    dateOctroiAutorisation: sanitizeValue(client.dateOctroiAutorisation),
    valableDu: sanitizeValue(client.valableDu),
    valableAu: sanitizeValue(client.valableAu),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Authorization Info", {
      natureAutorisation:
        (updatedInfo.natureAutorisation as string) || undefined,
      dateOctroiAutorisation:
        (updatedInfo.dateOctroiAutorisation as string) || undefined,
      valableDu: (updatedInfo.valableDu as string) || undefined,
      valableAu: (updatedInfo.valableAu as string) || undefined,
    });
  };

  return (
    <EditableCard
      title="Authorization Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
