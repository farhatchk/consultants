"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DeleteModalProps {
  title?: string;
  description?: string;
  itemName?: string;
  onConfirm: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export function DeleteModal({
  title = "Confirmer la suppression",
  description = "Êtes-vous sûr de vouloir effectuer cette action ? Cette action est irréversible.",
  itemName,
  onConfirm,
  isOpen,
  onClose,
}: DeleteModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-destructive">{title}</DialogTitle>
          <DialogDescription>
            {itemName
              ? `Êtes-vous sûr de vouloir supprimer "${itemName}" ? Cette action est irréversible.`
              : description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose}>
            Annuler
          </Button>
          <Button variant="destructive" onClick={handleConfirm}>
            Confirmer la suppression
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
