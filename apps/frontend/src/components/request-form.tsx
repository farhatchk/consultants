"use client";

import { useState } from "react";
import { FileUpload } from "./ui/fileUploader";
import { InputBlock } from "./ui/inputBlock";
import { useFormContext } from "react-hook-form";

export default function RequestForm() {
  const {
    control,
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();
  const [files, setFiles] = useState<File[]>([]);

  const handleFilesChange = (newFiles: File[]) => {
    setFiles(newFiles);
  };
  const communProps = { control, register, errors };
  return (
    <div className="space-y-2">
      <InputBlock
        label="Titre de la demande"
        name="title"
        type="text"
        required
        {...communProps}
      />
      <InputBlock
        label="Type de demande"
        name="type"
        type="text"
        required
        {...communProps}
      />
      <InputBlock
        label="n° de facture"
        name="invoiceNumber"
        type="text"
        required
        {...communProps}
      />
      <InputBlock
        label="Montant a payer"
        name="amount"
        type="number"
        required
        {...communProps}
      />

      <InputBlock
        type="textarea"
        label="Description"
        name="description"
        {...communProps}
      />

      <div className="pt-8">
        <FileUpload
          maxFiles={5}
          maxFileSize={5000000}
          onFilesChange={handleFilesChange}
        />
      </div>
    </div>
  );
}
