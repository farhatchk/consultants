"use client";

import { useState } from "react";
import { ValidationRequest } from "./validationRequest";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { ValidationRequest as ValidationRequestType } from "@generatedTypes";
import { useGetTaskSupervisorValidationRequests } from "@consultant/operations/validation-request/useGetTaskSupervisorValidationRequests";
import { useUpdateValidationRequest } from "@consultant/operations/validation-request/useUpdateValidationRequest";
import Loading from "../LoadingPage";

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("pending");

  const { validationRequests, loading, error, refetch } =
    useGetTaskSupervisorValidationRequests();
  const { updateValidationRequest } = useUpdateValidationRequest();

  const handleApprove = async (id: string) => {
    try {
      await updateValidationRequest({
        variables: {
          id,
          input: {
            status: "approved",
            validationDate: new Date(),
          },
        },
      });
      refetch();
    } catch (error) {
      console.error("Error approving validation request:", error);
    }
  };

  const handleReject = async (id: string, reason: string) => {
    try {
      await updateValidationRequest({
        variables: {
          id,
          input: {
            status: "rejected",
            reason,
            validationDate: new Date(),
          },
        },
      });
      refetch();
    } catch (error) {
      console.error("Error rejecting validation request:", error);
    }
  };

  const filteredRequests = (validationRequests || []).filter(
    (request: ValidationRequestType) => {
      const searchLower = searchQuery.toLowerCase();
      const titleMatch =
        (request.task ?? request.subTask)?.title
          ?.toLowerCase()
          .includes(searchLower) || false;
      const nameMatch =
        `${request?.requester?.firstname} ${request?.requester?.lastname}`
          .toLowerCase()
          .includes(searchLower);
      const descriptionMatch =
        request.task?.description?.toLowerCase().includes(searchLower) || false;

      return titleMatch || nameMatch || descriptionMatch;
    }
  );

  const pendingRequests = filteredRequests.filter(
    (r: ValidationRequestType) => r.status === "pending"
  );
  const approvedRequests = filteredRequests.filter(
    (r: ValidationRequestType) => r.status === "approved"
  );
  const rejectedRequests = filteredRequests.filter(
    (r: ValidationRequestType) => r.status === "rejected"
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center flex-1">
        <Loading />
      </div>
    );
  }

  if (error) {
    return <div>Error loading validation requests</div>;
  }

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      {/* Fixed header with search */}
      <div className="flex flex-col space-y-6 px-6 pt-6 pb-4">
        <div className="flex items-center space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher des demandes de validation..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-sm">
              {pendingRequests.length} En attente
            </Badge>
            <Badge
              variant="outline"
              className="bg-green-50 text-green-700 hover:bg-green-100 border-green-200 text-sm"
            >
              {approvedRequests.length} Approuvées
            </Badge>
            <Badge
              variant="outline"
              className="bg-red-50 text-red-700 hover:bg-red-100 border-red-200 text-sm"
            >
              {rejectedRequests.length} Rejetées
            </Badge>
          </div>
        </div>
      </div>

      {/* Tabs with scrollable content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full flex flex-col flex-1 overflow-hidden"
        >
          <div className="px-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pending">En attente</TabsTrigger>
              <TabsTrigger value="approved">Approuvées</TabsTrigger>
              <TabsTrigger value="rejected">Rejetées</TabsTrigger>
            </TabsList>
          </div>

          {/* Scrollable tab content */}
          <div className="flex-1 overflow-hidden px-6">
            <TabsContent
              value="pending"
              className="space-y-4 mt-4 px-2 h-full overflow-y-auto pb-6"
            >
              {pendingRequests.length > 0 ? (
                pendingRequests.map((request: ValidationRequestType) => (
                  <ValidationRequest
                    key={request.id}
                    request={request}
                    onApprove={handleApprove}
                    onReject={handleReject}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Aucune demande de validation en attente
                </div>
              )}
            </TabsContent>

            <TabsContent
              value="approved"
              className="space-y-4 mt-4 px-2 h-full overflow-y-auto pb-6"
            >
              {approvedRequests.length > 0 ? (
                approvedRequests.map((request: ValidationRequestType) => (
                  <ValidationRequest
                    key={request.id}
                    request={request}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    readOnly
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Aucune demande de validation approuvée
                </div>
              )}
            </TabsContent>

            <TabsContent
              value="rejected"
              className="space-y-4 mt-4 px-2 h-full overflow-y-auto pb-6"
            >
              {rejectedRequests.length > 0 ? (
                rejectedRequests.map((request: ValidationRequestType) => (
                  <ValidationRequest
                    key={request.id}
                    request={request}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    readOnly
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Aucune demande de validation rejetée
                </div>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
