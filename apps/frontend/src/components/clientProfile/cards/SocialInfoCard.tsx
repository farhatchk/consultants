"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface SocialInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function SocialInfoCard({
  client,
  onUpdateClient,
}: SocialInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    regimeSecuSociale: sanitizeValue(client.regimeSecuSociale),
    numeroSecuriteSociale: sanitizeValue(client.numeroSecuriteSociale),
    dateAffiliationSecuriteSociale: sanitizeValue(
      client.dateAffiliationSecuriteSociale
    ),
    tauxCnss: sanitizeValue(client.tauxCnss),
    tauxAccidentTravail: sanitizeValue(client.tauxAccidentTravail),
    avantagesSociaux: sanitizeValue(client.avantagesSociaux),
    natureSociale: sanitizeValue(client.natureSociale),
    dateDepartSociale: sanitizeValue(client.dateDepartSociale),
    dateFinSociale: sanitizeValue(client.dateFinSociale),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Social Info", {
      regimeSecuSociale: (updatedInfo.regimeSecuSociale as string) || undefined,
      numeroSecuriteSociale:
        (updatedInfo.numeroSecuriteSociale as string) || undefined,
      dateAffiliationSecuriteSociale:
        (updatedInfo.dateAffiliationSecuriteSociale as string) || undefined,
      tauxCnss:
        updatedInfo.tauxCnss === "" ? undefined : Number(updatedInfo.tauxCnss),
      tauxAccidentTravail:
        updatedInfo.tauxAccidentTravail === ""
          ? undefined
          : Number(updatedInfo.tauxAccidentTravail),
      avantagesSociaux: (updatedInfo.avantagesSociaux as string) || undefined,
      natureSociale: (updatedInfo.natureSociale as string) || undefined,
      dateDepartSociale: (updatedInfo.dateDepartSociale as string) || undefined,
      dateFinSociale: (updatedInfo.dateFinSociale as string) || undefined,
    });
  };

  return (
    <EditableCard
      title="Social Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
