"use client";

import { QuotationPage } from "@/components/quotation/QuotationPage";
import { ClientProvider } from "@/contexts/ClientContext";
import { DevisType } from "types";

export default function Devis({ pageType }: { pageType: DevisType }) {
  return (
    <ClientProvider>
      <QuotationPage pageType={pageType} />
    </ClientProvider>
  );
}
