"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RequestForm from "@/components/request-form";
import RequestsTable from "@/components/requests-table";
import RequestDetails from "@/components/request-details";
import { Modal } from "@/components/ui/modal";
import { Bell } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InvoiceTableDialog } from "@/components/monthly-declaration-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompletedDeclaration, Request } from "types";

export default function ClientDashboard() {
  const [isMonthlyDeclarationModalOpen, setIsMonthlyDeclarationModalOpen] =
    useState(false);
  const [showMonthlyReminder, setShowMonthlyReminder] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [requests, setRequests] = useState<Request[]>([
    {
      id: "1",
      title: "Déclaration Fiscale Annuelle 2022",
      description:
        "Soumission des documents pour la déclaration fiscale annuelle",
      status: "En cours",
      progress: 60,
      dateSubmitted: "2023-05-15",
      files: ["bilan_2022.pdf", "compte_resultat_2022.xlsx"],
      returnedFiles: [],
    },
    {
      id: "2",
      title: "Rapport Financier Trimestriel Q1 2023",
      description: "Préparation des états financiers du Q1 2023",
      status: "Terminé",
      progress: 100,
      dateSubmitted: "2023-04-02",
      files: ["transactions_q1_2023.csv", "releves_bancaires_q1_2023.pdf"],
      returnedFiles: [
        {
          name: "rapport_financier_q1_2023.pdf",
          url: "/dummy-files/rapport_financier_q1_2023.pdf",
        },
        {
          name: "analyse_q1_2023.docx",
          url: "/dummy-files/analyse_q1_2023.docx",
        },
      ],
    },
  ]);
  const [completedDeclarations, setCompletedDeclarations] = useState<
    CompletedDeclaration[]
  >([
    {
      id: "1",
      date: "2023-05-01",
      clientReference: "REF001",
      invoiceNumber: "INV001",
      clientName: "Société A",
      fiscalNumber: "MF001",
      amountToPay: "1000.00",
      returnedFiles: [
        {
          name: "declaration_mai_2023.pdf",
          url: "/dummy-files/declaration_mai_2023.pdf",
        },
      ],
    },
    {
      id: "2",
      date: "2023-06-01",
      clientReference: "REF002",
      invoiceNumber: "INV002",
      clientName: "Société B",
      fiscalNumber: "MF002",
      amountToPay: "1500.00",
      returnedFiles: [
        {
          name: "declaration_juin_2023.pdf",
          url: "/dummy-files/declaration_juin_2023.pdf",
        },
      ],
    },
  ]);

  useEffect(() => {
    const today = new Date();
    if (today.getDate() === 28) {
      setShowMonthlyReminder(true);
    }
  }, []);

  const handleMonthlyDeclaration = (declarationData: CompletedDeclaration) => {
    console.log("Monthly Declaration Submitted:", declarationData);
    setIsMonthlyDeclarationModalOpen(false);
    setShowMonthlyReminder(false);
  };

  const handleNewRequest = (newRequest: Request) => {
    setRequests([
      ...requests,
      {
        ...newRequest,
        id: `${requests.length + 1}`,
        status: "En attente",
        progress: 0,
        dateSubmitted: new Date().toISOString().split("T")[0],
        returnedFiles: [],
      },
    ]);
    setIsModalOpen(false);
  };

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const today = new Date();
      const targetDate = new Date(today.getFullYear(), today.getMonth(), 22);

      // If today is after the 22nd, target the 22nd of the next month
      if (today > targetDate) {
        targetDate.setMonth(targetDate.getMonth() + 1);
      }

      targetDate.setHours(0, 0, 0, 0);

      const timeDifference = targetDate.getTime() - today.getTime();

      const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );

      setTimeLeft({ days, hours });
    };

    calculateTimeLeft();

    const intervalId = setInterval(calculateTimeLeft, 60000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="space-y-6 pt-6 px-6">
      {showMonthlyReminder && (
        <Alert>
          <Bell className="h-4 w-4" />
          <AlertTitle>Rappel</AlertTitle>
          <AlertDescription>
            C'est le moment de soumettre votre déclaration mensuelle.
            <Button
              variant="link"
              onClick={() => setIsMonthlyDeclarationModalOpen(true)}
            >
              Soumettre maintenant
            </Button>
          </AlertDescription>
        </Alert>
      )}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Vos Demandes</h2>
        <div className="flex gap-2 items-center">
          <Button onClick={() => setIsModalOpen(true)}>Nouvelle Demande</Button>
          <Button
            variant="outline"
            style={{
              backgroundColor:
                timeLeft.days <= 2
                  ? "red"
                  : timeLeft.days <= 5
                    ? "orange"
                    : "black",
              borderColor:
                timeLeft.days <= 2
                  ? "red"
                  : timeLeft.days <= 5
                    ? "orange"
                    : "black",

              color: "white",

              fontWeight: 600,
            }}
            onClick={() => setIsMonthlyDeclarationModalOpen(true)}
          >
            Déclaration Mensuelle {timeLeft.days} jours, {timeLeft.hours} heurs
            restants
          </Button>
        </div>
        <Modal
          title="Nouvelle Demande"
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          isForm
          isSlider
          onSubmit={handleNewRequest}
        >
          <RequestForm />
        </Modal>
        <Modal
          title="Déclaration Mensuelle"
          isOpen={isMonthlyDeclarationModalOpen}
          onClose={() => setIsMonthlyDeclarationModalOpen(false)}
          onSubmit={handleMonthlyDeclaration}
          className="max-h-[700px] max-w-[80vw] w-[80vw] overflow-y-auto"
        >
          <InvoiceTableDialog />
        </Modal>
      </div>

      <div className="flex flex-row items-start justify-between gap-6">
        <div className="flex-1">
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">Toutes les Demandes</TabsTrigger>
              <TabsTrigger value="in-progress">En Cours</TabsTrigger>
              <TabsTrigger value="completed">Terminées</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <RequestsTable
                requests={requests}
                onRequestSelect={setSelectedRequest}
              />
            </TabsContent>
            <TabsContent value="in-progress">
              <RequestsTable
                requests={requests.filter((r) => r.status !== "Terminé")}
                onRequestSelect={setSelectedRequest}
              />
            </TabsContent>
            <TabsContent value="completed">
              <RequestsTable
                requests={requests.filter((r) => r.status === "Terminé")}
                onRequestSelect={setSelectedRequest}
              />
            </TabsContent>
          </Tabs>
        </div>
        <div className=" max-w-50">
          <Card>
            <CardHeader>
              <CardTitle>Déclarations Complétées</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {completedDeclarations.map((declaration) => (
                  <li key={declaration.id} className="text-sm">
                    <p>
                      <strong>{declaration.date}</strong> -{" "}
                      {declaration.clientName}
                    </p>
                    <p>Montant: {declaration.amountToPay} €</p>
                    {declaration?.returnedFiles?.map((file, index) => (
                      <a
                        key={index}
                        href={file.url}
                        download
                        className="text-blue-600 hover:underline block"
                      >
                        {file.name}
                      </a>
                    ))}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
      {selectedRequest && (
        <RequestDetails
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </div>
  );
}
