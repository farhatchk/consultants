"use client";

import { EventResizeDoneArg } from "@fullcalendar/interaction/index.js";
import { EventDragStopArg } from "@fullcalendar/interaction";
import React, { createContext, useContext, ReactNode, useState } from "react";
import { CreateEventInput, Event } from "@generatedTypes";
import { Modal } from "@/components/ui/modal";
import { Client, CreateClientInput, UserType } from "@generatedTypes";
import ClientForm from "@/components/client/ClientForm";
import { useCreateClient } from "@consultant/operations/client/useCreateClient";
import { useRouter } from "next/navigation";
import { useUpdateClient } from "@consultant/operations/client/useUpdateClient";
import { useGetMyClient } from "@consultant/operations/client/useGetuserClients";
import { removeKeys } from "@/lib/utils";

interface ClientContextType {
  clientList: Client[];
  setClientList: React.Dispatch<React.SetStateAction<Client[]>>;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentClient: React.Dispatch<React.SetStateAction<Client | null>>;
}

const ClientContext = createContext<ClientContextType | undefined>(undefined);

export const ClientProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [clientList, setClientList] = useState<Client[] | []>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentClient, setCurrentClient] = useState<Client | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { createClient, loading } = useCreateClient();
  const { updateClient, loading: updateLoading } = useUpdateClient();
  const { clients } = useGetMyClient();

  const handleSubmit = async (formData: CreateClientInput) => {
    const transformedData: CreateClientInput = {
      ...Object.fromEntries(
        Object.entries(formData).filter(([_, value]) => value !== "")
      ),
      email: formData.email,
      password: formData.password,
      firstname: formData.firstname,
      lastname: formData.lastname || "",
      collaboratorId:
        (formData?.collaboratorId as UserType | undefined)?.id ?? undefined,
      capitalSocial: formData.capitalSocial
        ? parseFloat(formData.capitalSocial.toString())
        : undefined,
      nombreEtablissements: formData.nombreEtablissements
        ? parseFloat(formData.nombreEtablissements.toString())
        : undefined,
      tauxCnss: formData.tauxCnss
        ? parseFloat(formData.tauxCnss.toString())
        : undefined,
      tauxAccidentTravail: formData.tauxAccidentTravail
        ? parseFloat(formData.tauxAccidentTravail.toString())
        : undefined,

      documentsAssocies: formData.documentsAssocies?.length
        ? formData.documentsAssocies
        : undefined,
    };
    if (isEditMode) {
      updateClient({
        variables: {
          updateClientId: currentClient?.id || "",
          updateClientInput: transformedData,
        },
      })
        .then((response) => {
          const updatedClient = response?.data?.updateClient;
          if (updatedClient) {
            setClientList((prev) =>
              prev.map((c) => (c.id === updatedClient.id ? updatedClient : c))
            );
            setError(null);
            setIsModalOpen(false);
            setCurrentClient(null);
            setIsEditMode(false);
          }
        })
        .catch((err) => {
          setError(err.message);
        });
    } else {
      createClient({
        variables: {
          createClient: transformedData,
        },
      })
        .then((response) => {
          const newClient = response?.data?.createClient;
          if (newClient) {
            setClientList((prev) => [...prev, newClient as Client]);
            setError(null);
            setIsModalOpen(false);
            setCurrentClient(null);
            setIsEditMode(false);
          }
        })
        .catch((err) => {
          setError(err.message);
        });
    }
  };

  const cleanedClient = removeKeys(currentClient, [
    "__typename",
    "name",
    "userId",
    "id",
    "collaborator",
    "user",
  ]) as Client | null;

  const formProps = {
    defaultValues: cleanedClient
      ? {
          firstname: currentClient?.user?.firstname || "",
          lastname: currentClient?.user?.lastname || "",
          email: currentClient?.user?.email || "",
          collaboratorId: currentClient?.collaborator,
          rne: cleanedClient?.rne || "",
          phone: cleanedClient?.phone,
          ...cleanedClient,
        }
      : {},
  };

  return (
    <ClientContext.Provider
      value={{
        clientList,
        setClientList,
        setIsModalOpen,
        setIsEditMode,
        setCurrentClient,
      }}
    >
      {children}
      <Modal
        title={isEditMode ? "modifier un client" : "Ajouter un client"}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setCurrentClient(null);
          setIsEditMode(false);
          setError(null);
        }}
        isSlider
        isForm
        onSubmit={handleSubmit}
        className="w-[900px]"
        formProps={formProps}
        loading={loading || updateLoading}
        closeOnSubmit={false}
        preserveForm={true}
      >
        <ClientForm error={error} />
      </Modal>
    </ClientContext.Provider>
  );
};

export const useClientContext = () => {
  const context = useContext(ClientContext);
  if (!context) {
    throw new Error("useClientContext must be used within ClientProvider");
  }
  return context;
};
