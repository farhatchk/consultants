"use client";

import Devis from "@/components/quotation/page";
import { DevisType } from "types";

export default function Page() {
  return <Devis pageType={DevisType.BDC_ACHAT} />;
}
