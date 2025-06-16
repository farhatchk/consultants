"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Clock } from "lucide-react";
import type { Event, UserType } from "@generatedTypes";

interface UpcomingEventCardProps {
  event: Event | null;
  onViewAllEvents?: () => void;
}

export function UpcomingEventCard({
  event,
  onViewAllEvents,
}: UpcomingEventCardProps) {
  return (
    <Card className="lg:col-span-2 bg-white shadow-md border-0">
      <CardHeader className="flex flex-row justify-between bg-slate-50 border-b">
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-emerald-600" />
          Prochain événement
        </CardTitle>
        <CardDescription>Votre événement le plus proche</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        {event ? (
          <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-800">
                  {event.title}
                </h3>
                {event.description && (
                  <p className="text-slate-600 mt-1">{event.description}</p>
                )}

                {event.participants && event.participants.length > 0 && (
                  <div className="mt-3 space-y-1">
                    <p className="text-sm text-slate-500">Participants:</p>
                    <div className="flex flex-wrap gap-1">
                      {event.participants.map((participant: UserType) => (
                        <Badge
                          key={participant.id}
                          variant="outline"
                          className="bg-blue-50 text-blue-700 border-blue-200"
                        >
                          {participant.firstname + " " + participant.lastname}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-start md:items-end gap-2 mt-3 md:mt-0">
                <div className="flex items-center gap-2 text-emerald-600 font-medium">
                  <CalendarIcon className="h-4 w-4" />
                  <span>
                    {new Date(event.start).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="h-4 w-4" />
                  <span>
                    {new Date(event.start).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    {event.end &&
                      ` - ${new Date(event.end).toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-lg border border-slate-200">
            Aucun événement à venir
          </div>
        )}
      </CardContent>
      {event && onViewAllEvents && (
        <CardFooter className="bg-slate-50 border-t p-4">
          <Button
            variant="outline"
            className="w-full bg-white hover:bg-slate-100 border-slate-200"
            onClick={onViewAllEvents}
          >
            Voir tous les événements
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
