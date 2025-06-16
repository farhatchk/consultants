"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface FiscalInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function FiscalInfoCard({
  client,
  onUpdateClient,
}: FiscalInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    matriculeFiscal2: sanitizeValue(client.matriculeFiscal2),
    nombreEtablissements: sanitizeValue(client.nombreEtablissements),
    secteurActivite: sanitizeValue(client.secteurActivite),
    dateEntreeActivite: sanitizeValue(client.dateEntreeActivite),
    attestation: sanitizeValue(client.attestation),
    organismeOctroi: sanitizeValue(client.organismeOctroi),
    dateOctroi: sanitizeValue(client.dateOctroi),
    avantagesFiscaux: sanitizeValue(client.avantagesFiscaux),
    natureFiscale: sanitizeValue(client.natureFiscale),
    dateDepart: sanitizeValue(client.dateDepart),
    dateFin: sanitizeValue(client.dateFin),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Fiscal Info", {
      matriculeFiscal2: (updatedInfo.matriculeFiscal2 as string) || undefined,
      nombreEtablissements:
        updatedInfo.nombreEtablissements === ""
          ? undefined
          : Number(updatedInfo.nombreEtablissements),
      secteurActivite: (updatedInfo.secteurActivite as string) || undefined,
      dateEntreeActivite:
        (updatedInfo.dateEntreeActivite as string) || undefined,
      attestation: (updatedInfo.attestation as string) || undefined,
      organismeOctroi: (updatedInfo.organismeOctroi as string) || undefined,
      dateOctroi: (updatedInfo.dateOctroi as string) || undefined,
      avantagesFiscaux: (updatedInfo.avantagesFiscaux as string) || undefined,
      natureFiscale: (updatedInfo.natureFiscale as string) || undefined,
      dateDepart: (updatedInfo.dateDepart as string) || undefined,
      dateFin: (updatedInfo.dateFin as string) || undefined,
    });
  };

  return (
    <EditableCard
      title="Fiscal Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
