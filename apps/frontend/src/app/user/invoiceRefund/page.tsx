"use client";

import Devis from "@/components/quotation/page";
import { DevisType } from "types";

export default function Page() {
  return <Devis pageType={DevisType.FACTURE_AVOIRE} />;
}
