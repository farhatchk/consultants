import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  CalendarDays,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table";

export default function FullPageDashboard() {
  // Static data for demonstration
  const pendingDemands = 3;
  const completedDemands = 12;
  const declarationProgress = 65;
  const isDeclarationDue = new Date().getDate() >= 22;
  const upcomingSession = {
    date: "2024-01-25",
    time: "14:00",
    consultant: "Marie Dupont",
  };

  return (
    <div className="p-6 space-y-6 h-auto ">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Demandes en Attente
            </CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingDemands}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Demandes Complétées
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedDemands}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Clients Actifs
            </CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Documents en Attente
            </CardTitle>
            <FileText className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex h-full border-box  items-start gap-6">
        <div className="flex-1 h-full  flex flex-col space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Progression de la Déclaration Mensuelle</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={declarationProgress} className="w-full" />
              <p className="mt-2 text-sm text-gray-600">
                {declarationProgress}% complété
              </p>
              {isDeclarationDue && (
                <Alert variant="destructive" className="mt-4">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Attention: Complétez votre déclaration avant le 22 du mois.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          <Card className="flex-1">
            <CardHeader>
              <CardTitle>Activité Récente</CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={[
                  {
                    accessorKey: "date",
                    header: "Date",
                  },
                  {
                    accessorKey: "action",
                    header: "Action",
                  },
                  {
                    accessorKey: "status",
                    header: "Statut",
                  },
                ]}
                data={[
                  {
                    date: "2024-01-20",
                    action: "Soumission de déclaration",
                    status: "En cours",
                  },
                  {
                    date: "2024-01-18",
                    action: "Mise à jour du profil",
                    status: "Complété",
                  },
                  {
                    date: "2024-01-15",
                    action: "Nouvelle demande",
                    status: "En attente",
                  },
                  {
                    date: "2024-01-12",
                    action: "Téléchargement de document",
                    status: "Complété",
                  },
                  {
                    date: "2024-01-10",
                    action: "Consultation avec expert",
                    status: "Complété",
                  },
                ]}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6 h-full">
          <Card>
            <CardHeader>
              <CardTitle>Prochaine Session</CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingSession ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CalendarDays className="h-5 w-5 text-blue-500" />
                    <span>
                      Le{" "}
                      {new Date(upcomingSession.date).toLocaleDateString(
                        "fr-FR"
                      )}{" "}
                      à {upcomingSession.time}
                    </span>
                  </div>
                  <div>Consultant: {upcomingSession.consultant}</div>
                  <Button className="w-full mt-2">Rejoindre la session</Button>
                </div>
              ) : (
                <div className="text-center">
                  <p className="mb-2">Aucune session prévue</p>
                  <Button>Planifier une session</Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions Rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full">Nouvelle Demande</Button>
              <Button className="w-full" variant="outline">
                Télécharger un Document
              </Button>
              <Button className="w-full" variant="outline">
                Contacter le Support
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span>Nouveau message du consultant</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  <span>Rappel: Mise à jour de profil</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Demande approuvée</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
