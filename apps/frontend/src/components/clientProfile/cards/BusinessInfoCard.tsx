"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface BusinessInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number>
  ) => Promise<void>;
}

export default function BusinessInfoCard({
  client,
  onUpdateClient,
}: BusinessInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    "Mission Nature": sanitizeValue(client.natureMission),
    "Conclusion Date": sanitizeValue(client.dateConclusion),
    "Start Date": sanitizeValue(client.dateDepartAffaire),
    "End Date": sanitizeValue(client.dateFinAffaire),
    Renewal: sanitizeValue(client.renouvellement),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Business Info", {
      natureMission: updatedInfo["Mission Nature"] as string,
      dateConclusion: updatedInfo["Conclusion Date"] as string,
      dateDepartAffaire: updatedInfo["Start Date"] as string,
      dateFinAffaire: updatedInfo["End Date"] as string,
      renouvellement: updatedInfo.Renewal as string,
    });
  };

  return (
    <EditableCard
      title="Business Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
