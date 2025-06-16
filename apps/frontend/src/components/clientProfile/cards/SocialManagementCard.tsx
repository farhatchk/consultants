"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface SocialManagersInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function SocialManagersInfoCard({
  client,
  onUpdateClient,
}: SocialManagersInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    dirigeantsSociaux: sanitizeValue(client.dirigeantsSociaux),
    prenomDirigeant: sanitizeValue(client.prenomDirigeant),
    nomDirigeant: sanitizeValue(client.nomDirigeant),
    fonctionDirigeant: sanitizeValue(client.fonctionDirigeant),
    dureeMandat: sanitizeValue(client.dureeMandat),
    pieceID: sanitizeValue(client.pieceID),
    numeroPieceID: sanitizeValue(client.numeroPieceID),
    dateNaissance: sanitizeValue(client.dateNaissance),
    affiliationSociale: sanitizeValue(client.affiliationSociale),
    telDirigeant: sanitizeValue(client.telDirigeant),
    faxDirigeant: sanitizeValue(client.faxDirigeant),
    gsmDirigeant: sanitizeValue(client.gsmDirigeant),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Social Managers Info", {
      dirigeantsSociaux: (updatedInfo.dirigeantsSociaux as string) || undefined,
      prenomDirigeant: (updatedInfo.prenomDirigeant as string) || undefined,
      nomDirigeant: (updatedInfo.nomDirigeant as string) || undefined,
      fonctionDirigeant: (updatedInfo.fonctionDirigeant as string) || undefined,
      dureeMandat: (updatedInfo.dureeMandat as string) || undefined,
      pieceID: (updatedInfo.pieceID as string) || undefined,
      numeroPieceID: (updatedInfo.numeroPieceID as string) || undefined,
      dateNaissance: (updatedInfo.dateNaissance as string) || undefined,
      affiliationSociale:
        (updatedInfo.affiliationSociale as string) || undefined,
      telDirigeant: (updatedInfo.telDirigeant as string) || undefined,
      faxDirigeant: (updatedInfo.faxDirigeant as string) || undefined,
      gsmDirigeant: (updatedInfo.gsmDirigeant as string) || undefined,
    });
  };

  return (
    <EditableCard
      title="Social Managers Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
