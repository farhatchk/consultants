"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface LegalInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function LegalInfoCard({
  client,
  onUpdateClient,
}: LegalInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    codeClient: sanitizeValue(client.codeClient),
    denominationEntreprise: sanitizeValue(client.denominationEntreprise),
    matriculeFiscal: sanitizeValue(client.matriculeFiscal),
    identifiantUnique: sanitizeValue(client.identifiantUnique),
    formeJuridique: sanitizeValue(client.formeJuridique),
    activite: sanitizeValue(client.activite),
    secteur: sanitizeValue(client.secteur),
    adresseSiege: sanitizeValue(client.adresseSiege),
    adresseUsine: sanitizeValue(client.adresseUsine),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Legal Info", {
      codeClient: (updatedInfo.codeClient as string) || undefined,
      denominationEntreprise:
        (updatedInfo.denominationEntreprise as string) || undefined,
      matriculeFiscal: (updatedInfo.matriculeFiscal as string) || undefined,
      identifiantUnique: (updatedInfo.identifiantUnique as string) || undefined,
      formeJuridique: (updatedInfo.formeJuridique as string) || undefined,
      activite: (updatedInfo.activite as string) || undefined,
      secteur: (updatedInfo.secteur as string) || undefined,
      adresseSiege: (updatedInfo.adresseSiege as string) || undefined,
      adresseUsine: (updatedInfo.adresseUsine as string) || undefined,
    });
  };

  return (
    <EditableCard
      title="Legal Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
