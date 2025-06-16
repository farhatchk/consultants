import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList } from "lucide-react";
import type { Client } from "@generatedTypes";

interface ActiveClientsCardProps {
  clients: Client[];
  onManageClients: () => void;
}

export function ActiveClientsCard({
  clients,
  onManageClients,
}: ActiveClientsCardProps) {
  return (
    <Card className="bg-white shadow-md border-0">
      <CardHeader className="flex flex-row justify-between bg-slate-50 border-b">
        <CardTitle className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-emerald-600" />
          Clients actifs
        </CardTitle>
        <CardDescription>Aperçu de vos clients</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-slate-700">Total des clients</span>
            <span className="font-semibold text-lg">{clients.length}</span>
          </div>
          {/* You could add more client stats here */}
          {clients.length === 0 && (
            <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-lg border border-slate-200">
              Aucun client actif
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="bg-slate-50 border-t p-4">
        <Button
          variant="outline"
          className="w-full bg-white hover:bg-slate-100 border-slate-200"
          onClick={onManageClients}
        >
          Gérer les clients
        </Button>
      </CardFooter>
    </Card>
  );
}
