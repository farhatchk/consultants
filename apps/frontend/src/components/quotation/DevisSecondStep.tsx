import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Plus, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DevisType } from "types";
import { DevisModalProps } from "./types";
import QuotationTable from "./quotationTable";
import { IRow } from "./types";
import { Devis } from "@generatedTypes";

interface DevisSecondStepProps extends DevisModalProps {
  createdDevis: Devis | null;
  rows: IRow[];
  viewMode?: boolean;
  updateLoading: boolean;
  loadingPdf: boolean;
  addRow: () => void;
  updateRow: (id: string, field: IRow) => void;
  removeRow: (id: string) => void;
  calculateSubtotal: () => number;
  calculateTaxes: () => number;
  calculateTotal: () => number;
  saveExtraItems: () => void;
  handleSign: (isSigned: boolean) => void;
  handleCreation: (id: string, createType: DevisType) => void;
  handleDownload: () => Promise<void>;
  onUpdate: () => void;
  onClone: () => void;
  onDelete: () => void;
}

export const DevisSecondStep = ({
  createdDevis,
  rows,
  viewMode,
  updateLoading,
  loadingPdf,
  addRow,
  updateRow,
  removeRow,
  calculateSubtotal,
  calculateTaxes,
  calculateTotal,
  saveExtraItems,
  handleSign,
  handleCreation,
  handleDownload,
  onUpdate,
  onClone,
  onDelete,
  onClose,
  initialData,
}: DevisSecondStepProps) => {
  const getType = (type: string) => {
    switch (type) {
      case "TND":
        return "TND";
      case "Euro":
        return "£";
      default:
        return "$";
    }
  };

  return (
    <div className="h-full flex flex-col justify-between">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold mb-2">Informations</h3>
              <div className="space-y-1">
                <p>
                  <span className="font-medium">Référence:</span>{" "}
                  {createdDevis?.ref}
                </p>
                <p>
                  <span className="font-medium">Date:</span>{" "}
                  {format(
                    new Date(createdDevis?.createdAt ?? new Date()),
                    "PPP",
                    {
                      locale: fr,
                    }
                  )}
                </p>
                <p>
                  <span className="font-medium">Condition:</span>{" "}
                  {createdDevis?.conditionDeReglement}
                </p>
                <p>
                  <span className="font-medium">Mode:</span>{" "}
                  {createdDevis?.modeDeReglement}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold mb-2">Client</h3>
              <div className="space-y-1">
                <p>
                  <span className="font-medium">Nom:</span>{" "}
                  {createdDevis?.client.user?.firstname}{" "}
                  {createdDevis?.client.user?.lastname}
                </p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {createdDevis?.client?.user?.email}
                </p>
                <p>
                  <span className="font-medium">Adresse:</span>{" "}
                  {createdDevis?.client?.adresseSiege ??
                    createdDevis?.client?.adresseSiege}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Articles</h3>
            {!viewMode && (
              <Button onClick={addRow} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Ajouter un article
              </Button>
            )}
          </div>

          <QuotationTable
            rows={rows}
            updateRow={updateRow}
            removeRow={removeRow}
            viewMode={viewMode}
          />

          {rows.length > 0 && (
            <div className="mt-4 flex flex-col items-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between">
                  <span>Sous-total HT:</span>
                  <span className="font-medium">
                    {(initialData?.type === DevisType.FACTURE_AVOIRE ||
                      createdDevis?.type === DevisType.FACTURE_AVOIRE) &&
                      "- "}
                    {calculateSubtotal().toFixed(
                      createdDevis?.devise === "TND" ? 3 : 2
                    )}{" "}
                    {getType(createdDevis?.devise ?? "")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total TVA:</span>
                  <span className="font-medium">
                    {(initialData?.type === DevisType.FACTURE_AVOIRE ||
                      createdDevis?.type === DevisType.FACTURE_AVOIRE) &&
                      "- "}
                    {calculateTaxes().toFixed(
                      createdDevis?.devise === "TND" ? 3 : 2
                    )}{" "}
                    {getType(createdDevis?.devise ?? "")}
                  </span>
                </div>
                {(initialData?.type === DevisType.INVOICE ||
                  createdDevis?.type === DevisType.INVOICE ||
                  initialData?.type === DevisType.FACTURE_AVOIRE ||
                  createdDevis?.type === DevisType.FACTURE_AVOIRE) && (
                  <div className="flex justify-between">
                    <span>Timbre:</span>
                    <span className="font-medium">
                      {(initialData?.type === DevisType.FACTURE_AVOIRE ||
                        createdDevis?.type === DevisType.FACTURE_AVOIRE) &&
                        "- "}
                      1.000 {getType(createdDevis?.devise ?? "")}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold">
                  <span>Total TTC:</span>
                  <span>
                    {(initialData?.type === DevisType.FACTURE_AVOIRE ||
                      createdDevis?.type === DevisType.FACTURE_AVOIRE) &&
                      "- "}
                    {calculateTotal().toFixed(
                      createdDevis?.devise === "TND" ? 3 : 2
                    )}{" "}
                    {getType(createdDevis?.devise ?? "")}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {viewMode ? (
        <div className="flex-col flex gap-4">
          <div className="mt-auto flex items-center justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSign(true)}
            >
              {initialData?.type != DevisType.DEVIS ? "Validé" : "Signé"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSign(false)}
            >
              {initialData?.type != DevisType.DEVIS
                ? "non validé"
                : "non signé"}
            </Button>
            {initialData?.type === DevisType.DEVIS &&
              initialData?.status != "canceled" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    handleCreation(initialData?.id as string, DevisType.BDC)
                  }
                >
                  Créer bon de commande
                </Button>
              )}
            {initialData?.type === DevisType.BDC_ACHAT &&
              initialData?.status != "canceled" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    handleCreation(
                      initialData?.id as string,
                      DevisType.FACTURE_ACHAT
                    )
                  }
                >
                  Créer facture achat
                </Button>
              )}
            {initialData?.type != DevisType.INVOICE &&
              initialData?.type != DevisType.FACTURE_AVOIRE &&
              initialData?.type != DevisType.BDC_ACHAT &&
              initialData?.type != DevisType.FACTURE_ACHAT &&
              initialData?.status != "canceled" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    handleCreation(initialData?.id as string, DevisType.INVOICE)
                  }
                >
                  Créer facture
                </Button>
              )}
          </div>
          <div className="mt-auto flex items-center justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => onUpdate()}>
              Modifier
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleDownload}
              loading={loadingPdf}
            >
              Imprimer
            </Button>
            <Button type="button" variant="outline" onClick={() => onClone()}>
              Cloner
            </Button>
            <Button type="button" variant="outline" onClick={() => onDelete()}>
              Supprimer
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-auto flex items-center justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => onClose()}>
            Retour
          </Button>
          <Button onClick={saveExtraItems} disabled={updateLoading}>
            {updateLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Save className="mr-2 h-4 w-4" />
            Enregistrer le devis
          </Button>
        </div>
      )}
    </div>
  );
};
