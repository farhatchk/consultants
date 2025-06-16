import { useState } from "react";
import { Devis } from "@generatedTypes";
import { DevisType } from "types"; // or export from a shared enum file
import { useDeleteDevis } from "@consultant/operations/devis/useDeleteDevis";

export const useDevisManager = (pageType: DevisType) => {
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [viewMode, setViewMode] = useState(false);
  const [currentDevis, setCurrentDevis] = useState<Devis | null>(null);
  const [type, setType] = useState<DevisType | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const { deleteDevis } = useDeleteDevis();

  const handleClose = () => {
    setOpen(false);
    setEditMode(false);
    setViewMode(false);
    setCurrentDevis(null);
    setType(null);
  };

  const handleRowClick = (devis: Devis) => {
    setCurrentDevis(devis);
    setType(pageType);
    setEditMode(false);
    setViewMode(true);
    setOpen(true);
  };

  const handleEdit = (devis: Devis) => {
    setCurrentDevis(devis);
    setEditMode(true);
    setOpen(true);
  };

  const handleDelete = (devis: Devis) => {
    setCurrentDevis(devis);
    setDeleteOpen(true);
  };

  const handleRemoveDevis = () => {
    deleteDevis({
      variables: { removeDevisId: currentDevis?.id as string },
    }).then(handleClose);
  };

  const handleClone = (devis: Devis) => {
    setCurrentDevis(devis);
    setType(pageType);
    setEditMode(false);
    setOpen(true);
  };

  const onUpdate = () => {
    setEditMode(true);
    setViewMode(false);
  };

  const onClone = () => {
    setEditMode(false);
    setViewMode(false);
  };

  const onCreate = (createType: DevisType) => {
    setType(createType);
    setCurrentDevis(null);
    setEditMode(false);
    setViewMode(false);
    setOpen(true);
  };

  const handleOpen = () => {
    setType(pageType);
    setViewMode(false);
    setEditMode(false);
    setCurrentDevis(null);
    setOpen(true);
  };

  const modalTitle = (): string => {
    switch (type) {
      case DevisType.BDC:
        return viewMode
          ? "Bon de commande"
          : editMode
            ? "Édition du bon de commande"
            : "Création du bon de commande";
      case DevisType.INVOICE:
        return viewMode
          ? "Facture"
          : editMode
            ? "Édition de la facture"
            : "Création de la facture";
      case DevisType.FACTURE_AVOIRE:
        return viewMode
          ? "Facture d'avoir"
          : editMode
            ? "Édition de la facture d'avoir"
            : "Création de la facture d'avoir";
      case DevisType.BDC_ACHAT:
        return viewMode
          ? "Bon de commande achat"
          : editMode
            ? "Édition du bon de commande achat"
            : "Création du bon de commande achat";
      case DevisType.FACTURE_ACHAT:
        return viewMode
          ? "Facture achat"
          : editMode
            ? "Édition de la facture achat"
            : "Création de la facture achat";
      default:
        return viewMode
          ? "Devis"
          : editMode
            ? "Édition du devis"
            : "Création du devis";
    }
  };

  const getPageText = () => {
    switch (pageType) {
      case DevisType.BDC:
        return {
          title: "Mes bons de commande",
          buttonText: "Ajouter un bon de commande",
          modal: modalTitle(),
        };
      case DevisType.INVOICE:
        return {
          title: "Mes factures",
          buttonText: "Ajouter une facture",
          modal: modalTitle(),
        };
      case DevisType.FACTURE_AVOIRE:
        return {
          title: "Mes factures d'avoir",
          buttonText: "Ajouter une facture d'avoir",
          modal: modalTitle(),
        };
      case DevisType.BDC_ACHAT:
        return {
          title: "Mes bons de commande achat",
          buttonText: "Ajouter un bon de commande achat",
          modal: modalTitle(),
        };
      case DevisType.FACTURE_ACHAT:
        return {
          title: "Mes factures achat",
          buttonText: "Ajouter une facture achat",
          modal: modalTitle(),
        };
      default:
        return {
          title: "Mes devis",
          buttonText: "Ajouter un devis",
          modal: modalTitle(),
        };
    }
  };

  return {
    open,
    editMode,
    viewMode,
    currentDevis,
    type,
    deleteOpen,
    handleOpen,
    setDeleteOpen,
    handleRowClick,
    handleEdit,
    handleDelete,
    handleClone,
    onCreate,
    onUpdate,
    onClone,
    handleClose,
    handleRemoveDevis,
    getPageText,
  };
};
