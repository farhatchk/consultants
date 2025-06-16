"use client";

import React, { useState, useRef, useEffect } from "react";
import { X, Upload, File as FileIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface IModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  onSubmit: (files: File[]) => void;
  loading: boolean;
}

export function FileUploadModal({
  open,
  setOpen,
  onSubmit,
  loading,
}: IModalProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (selected: FileList | null) => {
    if (!selected) return;
    setFiles((prev) => [...prev, ...Array.from(selected)]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  const removeFile = (index: number) =>
    setFiles((prev) => prev.filter((_, i) => i !== index));

  const handleUpload = () => {
    if (files.length === 0 || loading) return;
    setSubmitted(true);
    onSubmit(files);
  };

  // When loading turns false after submit, clear and close
  useEffect(() => {
    if (submitted && !loading) {
      setFiles([]);
      setSubmitted(false);
      setOpen(false);
    }
  }, [loading, submitted, setOpen]);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
  };

  const getFileTypeIcon = (file: File) =>
    file.type.startsWith("image/") ? (
      <div className="w-10 h-10 rounded bg-muted flex items-center justify-center overflow-hidden">
        <img
          src={URL.createObjectURL(file)}
          alt={file.name}
          className="w-full h-full object-cover"
        />
      </div>
    ) : (
      <div className="w-10 h-10 rounded bg-muted flex items-center justify-center">
        <FileIcon className="h-5 w-5" />
      </div>
    );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload files</DialogTitle>
          <DialogDescription>
            Drag and drop files or click to browse
          </DialogDescription>
        </DialogHeader>

        <div
          className={cn(
            "mt-4 border-2 border-dashed rounded-lg p-6 transition-colors",
            isDragging
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25",
            files.length > 0 ? "h-auto" : "h-32"
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          {files.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <Upload className="h-10 w-10 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                Drag files here or click to browse
              </p>
            </div>
          ) : (
            <div className="space-y-4" onClick={(e) => e.stopPropagation()}>
              {files.map((file, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  {getFileTypeIcon(file)}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div className="truncate pr-4">
                        <p className="text-sm font-medium truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFile(idx)}
                        disabled={loading}
                        className="text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remove file</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                className="mt-2"
                disabled={loading}
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
                Add more files
              </Button>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files)}
            multiple
            disabled={loading}
          />
        </div>

        <DialogFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => {
              setFiles([]);
              setOpen(false);
            }}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            disabled={files.length === 0 || loading}
          >
            {loading
              ? "Uploading..."
              : `Upload${files.length > 0 ? ` (${files.length})` : ""}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
