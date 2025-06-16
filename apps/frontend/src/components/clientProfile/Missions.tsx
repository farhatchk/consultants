"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CustomAlertDialog } from "@/components/ui/alert-dialog";

interface Mission {
  id: string;
  description: string;
  status: "pending" | "approved" | "removed";
}

interface MissionsProps {
  clientId: string;
}

export default function Missions({ clientId }: MissionsProps) {
  const [missions, setMissions] = useState<Mission[]>([]);

  useEffect(() => {
    // Fetch missions from API
    // This is a placeholder, replace with actual API call
    const fetchMissions = async () => {
      const response = await fetch(`/api/clients/${clientId}/missions`);
      const data = await response.json();
      setMissions(data);
    };

    fetchMissions();
  }, [clientId]);

  const approuverMission = async (missionId: string) => {
    // Mettre à jour le statut de la mission à 'approuvée'
    // Ceci est un placeholder, à remplacer par un vrai appel API
    const response = await fetch(`/api/missions/${missionId}/approuver`, {
      method: "POST",
    });
    if (response.ok) {
      setMissions(
        missions.map((mission) =>
          mission.id === missionId
            ? { ...mission, status: "approved" }
            : mission
        )
      );
    }
  };

  const supprimerMission = async (missionId: string) => {
    // Mettre à jour le statut de la mission à 'supprimée'
    // Ceci est un placeholder, à remplacer par un vrai appel API
    const response = await fetch(`/api/missions/${missionId}/supprimer`, {
      method: "POST",
    });
    if (response.ok) {
      setMissions(
        missions.map((mission) =>
          mission.id === missionId ? { ...mission, status: "removed" } : mission
        )
      );
    }
  };

  return (
    <div className="space-y-4">
      {missions.map((mission) => (
        <Card
          key={mission.id}
          className={mission.status === "removed" ? "bg-red-100" : ""}
        >
          <CardContent className="p-4 flex justify-between items-center">
            <p>{mission.description}</p>
            {mission.status === "pending" && (
              <div className="space-x-2">
                <Button onClick={() => approuverMission(mission.id)}>
                  Approuver
                </Button>
                <CustomAlertDialog
                  trigger={<Button variant="destructive">Supprimer</Button>}
                  title="Êtes-vous sûr ?"
                  description="Cette action ne peut pas être annulée. Cela supprimera définitivement la mission."
                  cancelText="Annuler"
                  actionText="Supprimer"
                  onAction={() => supprimerMission(mission.id)}
                />
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
