import { Devis, DevisExtra } from "@generatedTypes";
import { DevisType } from "types";

export enum DevisStatus {
  OPEN = "open",
  SIGNED = "signed",
  CANCELED = "canceled",
  DRAFT = "draft",
}

export type DevisModalProps = {
  onClose: () => void;
  initialData?: Devis;
  viewMode?: boolean;
  editMode?: boolean;
  onUpdate: () => void;
  onClone: () => void;
  onCreate: (type: DevisType) => void;
  onDelete: () => void;
  type?: DevisType | null;
};

export interface IRow extends DevisExtra {
  priceBeforeTax: number;
  priceTotal: number;
  priceTax: number;
}

export const defaultRow: Omit<IRow, "id"> = {
  designation: "",
  qte: 0,
  price: 0,
  tva: 0,
  priceTax: 0,
  priceBeforeTax: 0,
  priceTotal: 0,
};
