"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface ChangeInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function ChangeInfoCard({
  client,
  onUpdateClient,
}: ChangeInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    regimeChange: sanitizeValue(client.regimeChange),
    dateDemarrage: sanitizeValue(client.dateDemarrage),
    ficheInvestissement: sanitizeValue(client.ficheInvestissement),
    autorisationBCT: sanitizeValue(client.autorisationBCT),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Change Info", {
      regimeChange: (updatedInfo.regimeChange as string) || undefined,
      dateDemarrage: (updatedInfo.dateDemarrage as string) || undefined,
      ficheInvestissement:
        (updatedInfo.ficheInvestissement as string) || undefined,
      autorisationBCT: (updatedInfo.autorisationBCT as string) || undefined,
    });
  };

  return (
    <EditableCard
      title="Change Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
