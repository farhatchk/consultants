"use client";

import { useState } from "react";
import dayjs from "dayjs";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";
import type { ValidationRequest as ValidationRequestType } from "@generatedTypes";

interface ValidationRequestProps {
  request: ValidationRequestType;
  onApprove: (id: string) => Promise<void>;
  onReject: (id: string, reason: string) => Promise<void>;
  readOnly?: boolean;
}

export function ValidationRequest({
  request,
  onApprove,
  onReject,
  readOnly = false,
}: ValidationRequestProps) {
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    "approve" | "reject" | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleApproveClick = () => {
    setConfirmAction("approve");
    setIsConfirmDialogOpen(true);
  };

  const handleRejectClick = () => {
    setIsRejectDialogOpen(true);
  };

  const handleConfirmApprove = async () => {
    try {
      setIsLoading(true);
      await onApprove(request.id);
      setIsConfirmDialogOpen(false);
    } catch (error) {
      console.error("Error approving request:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmReject = async () => {
    if (rejectionReason.trim()) {
      try {
        setIsLoading(true);
        await onReject(request.id, rejectionReason);
        setRejectionReason("");
        setIsRejectDialogOpen(false);
      } catch (error) {
        console.error("Error rejecting request:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const getStatusBadge = () => {
    switch (request.status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-green-200">
            <CheckCircle className="h-3.5 w-3.5 mr-1" />
            Approuvé
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-red-200">
            <XCircle className="h-3.5 w-3.5 mr-1" />
            Rejeté
          </Badge>
        );
      default:
        return (
          <Badge
            variant="outline"
            className="bg-yellow-50 text-yellow-800 hover:bg-yellow-100 border-yellow-200"
          >
            <AlertCircle className="h-3.5 w-3.5 mr-1" />
            En attente
          </Badge>
        );
    }
  };

  const formattedDate = dayjs(request.createdAt).format("D MMM YYYY [à] HH:mm");

  return (
    <>
      <Card className="mb-4 shadow-md shadow-gray-100">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl m-0 p-0">
                {(request.subTask || request.task)?.title || "Tâche sans titre"}
              </CardTitle>
              <div className="text-sm text-muted-foreground mt-1">
                Soumis par{" "}
                <span className="font-medium">
                  {request?.requester?.firstname} {request?.requester?.lastname}
                </span>{" "}
                le {formattedDate}
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-1">
              {getStatusBadge()}
              <Badge variant="outline" className="capitalize">
                {request.subTaskId ? "Sous-tâche" : "Tâche"}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm">
            {(request.subTask || request.task)?.description ||
              "Pas de description"}
          </p>
          {request.reason && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm font-medium text-red-800">
                Motif du rejet :
              </p>
              <p className="text-sm text-red-700 mt-1">{request.reason}</p>
            </div>
          )}
        </CardContent>
        {!readOnly && request.status === "pending" && (
          <CardFooter className="flex justify-end space-x-2 pt-0">
            <Button
              variant="outline"
              onClick={handleRejectClick}
              disabled={isLoading}
            >
              Rejeter
            </Button>
            <Button onClick={handleApproveClick} disabled={isLoading}>
              Approuver
            </Button>
          </CardFooter>
        )}
      </Card>

      {/* Rejection Dialog */}
      <Dialog open={isRejectDialogOpen} onOpenChange={setIsRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rejeter la demande de validation</DialogTitle>
            <DialogDescription>
              Veuillez fournir une raison pour le rejet de cette demande. Ce
              commentaire sera envoyé au demandeur.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              placeholder="Entrez la raison du rejet..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="min-h-[120px]"
              disabled={isLoading}
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsRejectDialogOpen(false)}
              disabled={isLoading}
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmReject}
              disabled={!rejectionReason.trim() || isLoading}
            >
              {isLoading ? "Traitement..." : "Rejeter la demande"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {confirmAction === "approve"
                ? "Approuver la demande de validation"
                : "Rejeter la demande de validation"}
            </DialogTitle>
            <DialogDescription>
              {confirmAction === "approve"
                ? "Êtes-vous sûr de vouloir approuver cette demande ? Cette action ne peut pas être annulée."
                : "Êtes-vous sûr de vouloir rejeter cette demande ? Cette action ne peut pas être annulée."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsConfirmDialogOpen(false)}
              disabled={isLoading}
            >
              Annuler
            </Button>
            {confirmAction === "approve" && (
              <Button onClick={handleConfirmApprove} disabled={isLoading}>
                {isLoading ? "Traitement..." : "Confirmer l'approbation"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
