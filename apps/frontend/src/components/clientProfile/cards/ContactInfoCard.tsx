"use client";

import { Client } from "@generatedTypes";
import EditableCard from "./EditableCard";
import { sanitizeValue } from "@/utils/otherUtils";

interface ContactInfoCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function ContactInfoCard({
  client,
  onUpdateClient,
}: ContactInfoCardProps) {
  const clientInfo: Record<string, string | number> = {
    langueContact: sanitizeValue(client.langueContact),
    contact1: sanitizeValue(client.contact1),
    fonction1: sanitizeValue(client.fonction1),
    contact2: sanitizeValue(client.contact2),
    fonction2: sanitizeValue(client.fonction2),
    tel1: sanitizeValue(client.tel1),
    tel2: sanitizeValue(client.tel2),
    fax1: sanitizeValue(client.fax1),
    fax2: sanitizeValue(client.fax2),
    gsm1: sanitizeValue(client.gsm1),
    gsm2: sanitizeValue(client.gsm2),
    emailInstitutionnel1: sanitizeValue(client.emailInstitutionnel1),
    emailInstitutionnel2: sanitizeValue(client.emailInstitutionnel2),
  };

  const handleSave = async (updatedInfo: Record<string, string | number>) => {
    await onUpdateClient("Contact Info", {
      langueContact: updatedInfo.langueContact as string,
      contact1: updatedInfo.contact1 as string,
      fonction1: updatedInfo.fonction1 as string,
      contact2: updatedInfo.contact2 as string,
      fonction2: updatedInfo.fonction2 as string,
      tel1: updatedInfo.tel1 as string,
      tel2: updatedInfo.tel2 as string,
      fax1: updatedInfo.fax1 as string,
      fax2: updatedInfo.fax2 as string,
      gsm1: updatedInfo.gsm1 as string,
      gsm2: updatedInfo.gsm2 as string,
      emailInstitutionnel1: updatedInfo.emailInstitutionnel1 as string,
      emailInstitutionnel2: updatedInfo.emailInstitutionnel2 as string,
    });
  };

  return (
    <EditableCard
      title="Contact Info"
      clientInfo={clientInfo}
      onSave={handleSave}
    />
  );
}
