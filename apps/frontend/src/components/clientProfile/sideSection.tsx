"use client";

import { Client } from "@generatedTypes";
import FilesCard from "./cards/FilesCard";
import IdentifierCard from "./cards/IdentifierCard";
import FiscalInfoCard from "./cards/FiscalInfoCard";
import ContactInfoCard from "./cards/ContactInfoCard";
import ChangeInfoCard from "./cards/ChangeInfoCard";
import SocialInfoCard from "./cards/SocialInfoCard";
import BusinessInfoCard from "./cards/BusinessInfoCard";
import AutorisationsInfoCard from "./cards/AuthorisationInfoCard";
import SocialManagersInfoCard from "./cards/SocialManagementCard";
import LegalInfoCard from "./cards/LegalInfoCard";

interface SideSectionProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => Promise<void>;
}

export default function SideSection({
  client,
  onUpdateClient,
}: SideSectionProps) {
  return (
    <div className="h-full flex flex-col space-y-4 overflow-y-auto sidebar-scrollbar p-4">
      <IdentifierCard client={client} onUpdateClient={onUpdateClient} />
      <LegalInfoCard client={client} onUpdateClient={onUpdateClient} />
      <FiscalInfoCard client={client} onUpdateClient={onUpdateClient} />
      <ContactInfoCard client={client} onUpdateClient={onUpdateClient} />
      <AutorisationsInfoCard client={client} onUpdateClient={onUpdateClient} />
      <ChangeInfoCard client={client} onUpdateClient={onUpdateClient} />
      <SocialManagersInfoCard client={client} onUpdateClient={onUpdateClient} />
      <SocialInfoCard client={client} onUpdateClient={onUpdateClient} />
      <BusinessInfoCard client={client} onUpdateClient={onUpdateClient} />
      <FilesCard client={client} onUpdateClient={onUpdateClient} />
    </div>
  );
}
