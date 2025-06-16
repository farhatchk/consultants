"use client";

import { CreateDevisInput, UserType, Devis } from "@generatedTypes";
import { FetchResult } from "@apollo/client";
import { FieldValues } from "react-hook-form";
import { IRow } from "./types";
import { DevisType } from "types";
import { downloadBase64Pdf } from "@/lib/utils";
import { DevisModalProps } from "./types";
import { useDevisForm } from "./useDevisForm";
import { DevisFirstStep } from "./DevisFirstStep";
import { DevisSecondStep } from "./DevisSecondStep";

export function DevisForm(props: DevisModalProps) {
  const {
    step,
    createdDevis,
    rows,
    control,
    errors,
    loading,
    updateLoading,
    loadingPdf,
    addClient,
    handleSubmit,
    addRow,
    removeRow,
    updateRow,
    calculateSubtotal,
    calculateTaxes,
    calculateTotal,
    saveExtraItems,
    handleSign,
    handleCreation,
    handleDownload,
    createDevis,
    updateDevis,
    setCreatedDevis,
    setStep,
    devisId,
  } = useDevisForm(props);

  const onSubmit = (data: CreateDevisInput) => {
    const {
      clientId,
      delaiLivraison,
      devisExtra,
      devisId: notNeeded,
      ...rest
    } = data;

    try {
      const devisData = {
        ...rest,
        clientId: (clientId as unknown as UserType)?.id as string,
        delaiLivraison: delaiLivraison
          ? parseInt(delaiLivraison as unknown as string)
          : undefined,
      };

      if (props.editMode) {
        updateDevis({
          variables: {
            updateDevisId: props.initialData?.id as string,
            data: {
              devisExtra: rows.map((item) => ({
                designation: item.designation,
                qte: item.qte,
                price: item.price,
                tva: item.tva,
              })),
              ...devisData,
            },
          },
        }).then((response: FetchResult<{ updateDevis: Devis }>) => {
          const newDevis = response?.data?.updateDevis;
          if (newDevis) {
            setCreatedDevis(newDevis);
            setStep(2);
          }
        });
      } else {
        createDevis({
          variables: {
            data: {
              type: props.type ?? "devis",
              devisId: props.type != DevisType.DEVIS ? devisId : undefined,
              ...devisData,
            },
          },
        }).then((response: FetchResult<{ createDevis: Devis }>) => {
          const newDevis = response?.data?.createDevis;
          if (newDevis) {
            setCreatedDevis(newDevis);
            setStep(2);
          }
        });
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  const handleDownloadPdf = async () => {
    const base64String = await handleDownload();
    if (base64String) {
      downloadBase64Pdf(
        base64String,
        getTitle(props.initialData?.type as DevisType) + ".pdf"
      );
    }
  };

  const getTitle = (type: DevisType) => {
    switch (type) {
      case DevisType.DEVIS:
        return "Devis";
      case DevisType.BDC:
        return "Bon de commande";
      case DevisType.INVOICE:
        return "Facture";
      case DevisType.FACTURE_AVOIRE:
        return "Facture d'avoir";
      case DevisType.BDC_ACHAT:
        return "Bon de commande achat";
      case DevisType.FACTURE_ACHAT:
        return "Facture achat";
      default:
        return "Document";
    }
  };

  return (
    <div className="h-full w-full px-4">
      {step === 1 ? (
        <DevisFirstStep
          {...props}
          control={control}
          errors={errors}
          loading={loading}
          addClient={addClient}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
        />
      ) : (
        <DevisSecondStep
          {...props}
          createdDevis={createdDevis}
          rows={rows}
          updateLoading={updateLoading}
          loadingPdf={loadingPdf}
          addRow={addRow}
          updateRow={updateRow}
          removeRow={removeRow}
          calculateSubtotal={calculateSubtotal}
          calculateTaxes={calculateTaxes}
          calculateTotal={calculateTotal}
          saveExtraItems={saveExtraItems}
          handleSign={handleSign}
          handleCreation={handleCreation}
          handleDownload={handleDownloadPdf}
        />
      )}
    </div>
  );
}
