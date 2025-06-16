"use client";

import React, { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "./avatar";
import Image from "next/image";

interface FileUploadProps {
  maxFiles: number;
  maxFileSize: number; // in bytes
  onFilesChange?: (files: File[]) => void;
}

export function FileUpload({
  maxFiles,
  maxFileSize,
  onFilesChange,
}: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (inputFiles: FileList) => {
    const newFiles = Array.from(inputFiles).filter((file) => {
      if (file.size > maxFileSize) {
        alert(
          `File ${file.name} is too large. Max size is ${
            maxFileSize / 1000000
          }MB.`
        );
        return false;
      }
      return true;
    });

    if (files.length + newFiles.length > maxFiles) {
      alert(`You can only upload a maximum of ${maxFiles} files.`);
      return;
    }

    setFiles((prevFiles) => {
      const updatedFiles = [...prevFiles, ...newFiles];
      if (onFilesChange) onFilesChange(updatedFiles);
      return updatedFiles;
    });
  };

  const removeFile = (index: number) => {
    setFiles((prevFiles) => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);
      if (onFilesChange) onFilesChange(updatedFiles);
      return updatedFiles;
    });
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };
  return (
    <div className="w-full">
      <div
        className={`p-4 border-2 border-dashed rounded-lg ${
          dragActive ? "border-primary" : "border-gray-300"
        } transition-colors duration-300 ease-in-out`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          onChange={handleChange}
          className="hidden"
        />
        <div className="flex flex-col items-center justify-center space-y-2">
          <Upload className="w-8 h-8 text-gray-400" />
          <p className="text-sm text-gray-500 text-center">
            Faites glisser et déposez les fichiers ici ou cliquez pour
            sélectionner les fichiers
          </p>
          <Button onClick={onButtonClick} variant="outline">
            Sélectionner des fichiers
          </Button>
        </div>
      </div>
      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 bg-gray-100 rounded"
            >
              <div className="flex items-center space-x-2">
                {file.type.startsWith("image/") ? (
                  <Image
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    className="w-8 h-8 rounded object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                    <span className="text-xs font-medium">
                      {file.name.split(".").pop()}
                    </span>
                  </div>
                )}

                <div>
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-gray-500">
                    {(file.size / 1000000).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeFile(index)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
