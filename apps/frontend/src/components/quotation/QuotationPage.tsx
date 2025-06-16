"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { DevisForm } from "./DevisModal";
import { Plus } from "lucide-react";
import { DataTable } from "../ui/table";
import Columns from "./Columns";
import { useGetDevis } from "@consultant/operations/devis/useGetDevis";
import { Row } from "@tanstack/react-table";
import { Devis } from "@generatedTypes";
import { MenuElement } from "../ui/dropdown";
import { useDeleteDevis } from "@consultant/operations/devis/useDeleteDevis";
import { DeleteModal } from "../ui/deleteModal";
import { DevisType } from "types";
import { useDevisManager } from "@/hooks/useDevisManager";

export function QuotationPage({ pageType }: { pageType: DevisType }) {
  const { devis } = useGetDevis(pageType);

  const {
    open,
    editMode,
    viewMode,
    currentDevis,
    type,
    deleteOpen,
    setDeleteOpen,
    handleRowClick,
    handleEdit,
    handleDelete,
    handleClone,
    onCreate,
    onUpdate,
    onClone,
    handleClose,
    handleOpen,
    handleRemoveDevis,
    getPageText,
  } = useDevisManager(pageType);

  const menuElements = (row: Row<Devis>): MenuElement[] => [
    {
      title: "Modifier",
      onClick: () => handleEdit(row.original),
    },
    {
      title: "supprimer",
      onClick: () => handleDelete(row.original),
    },
    {
      title: "cloner",
      onClick: () => handleClone(row.original),
    },
  ];

  const columns = Columns({
    menuElements: menuElements,
    type: pageType,
  });

  return (
    <div className="px-4 pt-6">
      <div className="flex justify-between items-center mb-4 box-border">
        <h2 className="text-2xl font-bold">{getPageText().title} </h2>
        <Button onClick={handleOpen}>
          <Plus className="mr-2 h-4 w-4" />
          {getPageText().buttonText}
        </Button>
      </div>
      <DataTable
        columns={columns}
        data={devis}
        onRowClick={(row: Row<Devis>) => handleRowClick(row.original)}
      />
      <Modal
        isSlider
        isOpen={open}
        onClose={handleClose}
        onSubmit={() => {}}
        title={getPageText().modal}
        className="min-w-[40vw] w-auto"
      >
        <DevisForm
          viewMode={viewMode}
          editMode={editMode}
          onClose={handleClose}
          onUpdate={onUpdate}
          onClone={onClone}
          onCreate={onCreate}
          onDelete={() => setDeleteOpen(true)}
          type={type}
          initialData={currentDevis as Devis}
        />
      </Modal>
      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => handleRemoveDevis()}
      />
    </div>
  );
}
