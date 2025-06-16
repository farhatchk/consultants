import { useCallback, useEffect, useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";
import { useClientContext } from "@/contexts/ClientContext";
import { useCreateDevis } from "@consultant/operations/devis/useCreateDevis";
import { useUpdateDevis } from "@consultant/operations/devis/useUpdateDevis";
import { DevisType } from "types";
import { useGenerateDevisPdf } from "@consultant/operations/devis/useGenerateDevisPdf";
import { Devis, DevisExtra } from "@generatedTypes";
import { IRow, defaultRow, DevisModalProps } from "./types";

export const useDevisForm = ({
  initialData,
  viewMode,
  editMode,
  onClose,
  onCreate,
  type,
}: DevisModalProps) => {
  const [step, setStep] = useState(1);
  const [createdDevis, setCreatedDevis] = useState<Devis | null>(null);
  const [rows, setRows] = useState<IRow[]>([{ ...defaultRow, id: "" }]);
  const { clients } = useGetMyClient();
  const { setIsModalOpen, setIsEditMode } = useClientContext();
  const { createDevis, loading } = useCreateDevis();
  const { updateDevis, loading: updateLoading } = useUpdateDevis();
  const [devisId, setDevisId] = useState<string | null>(null);
  const { generateDevisPdf, loading: loadingPdf } = useGenerateDevisPdf();

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    watch,
  } = useForm<FieldValues>();

  const addClient = async () => {
    setIsModalOpen(true);
    setIsEditMode(false);
  };

  const handleInitiation = (initiationDevis: Devis) => {
    const { devisExtra } = initiationDevis;
    reset({
      clientId: initiationDevis.client.user,
      dateValidation: initiationDevis.dateValidation,
      conditionDeReglement: initiationDevis.conditionDeReglement,
      modeDeReglement: initiationDevis.modeDeReglement,
      delaiLivraison: initiationDevis.delaiLivraison,
      dateLivraison: initiationDevis.dateLivraison,
      privateNote: initiationDevis.privateNote,
      publicNote: initiationDevis.publicNote,
      devise: initiationDevis.devise,
    });
    setRows(
      (devisExtra as DevisExtra[]).map((item) => {
        const qteNum = item.qte ?? 0;
        const priceNum = item.price ?? 0;
        const tvaNum = item.tva ?? 0;
        const priceBeforeTax = qteNum * priceNum;
        const priceTotal = priceBeforeTax * (1 + tvaNum / 100);
        const priceTax = priceTotal - priceBeforeTax;
        return {
          id: item.id,
          designation: item.designation ?? "",
          qte: item.qte ?? 0,
          price: item.price ?? 0,
          tva: item.tva ?? 0,
          priceBeforeTax: priceBeforeTax,
          priceTotal: priceTotal,
          priceTax: priceTax,
        };
      })
    );
  };

  useEffect(() => {
    if (!!initialData) {
      handleInitiation(initialData);
    }
  }, [initialData, handleInitiation]);

  useEffect(() => {
    const devise = watch("devise");
    if (devise !== "TND") {
      setRows((prevRows) =>
        prevRows.map((row) => ({
          ...row,
          tva: 0,
          priceTax: 0,
          priceTotal: row.priceBeforeTax,
        }))
      );
    }
  }, [watch]);

  useEffect(() => {
    setStep(viewMode ? 2 : 1);
    setCreatedDevis(initialData as Devis);
  }, [viewMode, initialData]);

  const calculateSubtotal = () => {
    return rows.reduce((sum, item) => {
      return sum + item.priceBeforeTax;
    }, 0);
  };

  const calculateTaxes = () => {
    return rows.reduce((sum, item) => {
      return sum + item.priceTax;
    }, 0);
  };

  const calculateTotal = () => {
    if (
      createdDevis?.type === DevisType.INVOICE ||
      initialData?.type === DevisType.INVOICE
    ) {
      return calculateSubtotal() + calculateTaxes() + 1;
    }
    return calculateSubtotal() + calculateTaxes();
  };

  const addRow = useCallback(() => {
    setRows((prevRows) => {
      const maxId = prevRows.reduce((max, r) => {
        const n = parseInt(r.id, 10) || 0;
        return n > max ? n : max;
      }, 0);
      const newId = String(maxId + 1);
      return [...prevRows, { ...defaultRow, id: newId }];
    });
  }, []);

  const removeRow = useCallback((id: string) => {
    if (rows.length <= 1) return;
    setRows((prevRows) => prevRows.filter((r) => r.id !== id));
  }, []);

  const updateRow = useCallback((id: string, field: IRow) => {
    setRows((prevRows) =>
      prevRows.map((r) => {
        if (r.id !== id) return r;

        const qteNum = field.qte ?? 0;
        const priceNum = field.price ?? 0;
        const tvaNum = field.tva ?? 0;

        field.priceTotal = field.priceBeforeTax * (1 + tvaNum / 100);
        field.priceBeforeTax = qteNum * priceNum;
        field.priceTax = field.priceTotal - field.priceBeforeTax;

        return field;
      })
    );
  }, []);

  const saveExtraItems = async () => {
    try {
      const data = {
        devisExtra: rows.map((item) => ({
          designation: item.designation,
          qte: item.qte,
          price: item.price,
          tva: item.tva,
        })),
        price: calculateTotal(),
        priceBeforeTax: calculateSubtotal(),
        priceTax: calculateTaxes(),
        status: "open",
      };
      await updateDevis({
        variables: {
          updateDevisId: createdDevis?.id as string,
          data: {
            ...data,
          },
        },
      }).then(() => {
        onClose();
      });
    } catch (error) {
      console.error("Error saving extra items:", error);
    }
  };

  const handleSign = async (isSigned: boolean) => {
    await updateDevis({
      variables: {
        updateDevisId: initialData?.id as string,
        data: {
          devisExtra: rows.map((item) => ({
            designation: item.designation,
            qte: item.qte,
            price: item.price,
            tva: item.tva,
          })),
          status: isSigned ? "signed" : "canceled",
        },
      },
    }).then(() => {
      onClose();
    });
  };

  const handleCreation = (id: string, createType: DevisType) => {
    setDevisId(id);
    onCreate(createType);
  };

  const handleDownload = async () => {
    const data = await generateDevisPdf({
      variables: {
        id: initialData?.id as string,
      },
    }).catch((error) => {
      console.error("Error generating PDF:", error);
      return null;
    });
    return data?.data?.generateDevisPdf;
  };

  return {
    step,
    createdDevis,
    rows,
    clients,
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
  };
};
