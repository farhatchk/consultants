import { Label } from "@/components/ui/label";
import { AvatarGroup } from "../../ui/avatar-group";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, CalendarClock, User, Users } from "lucide-react";
import dayjs from "dayjs";
import type { Task } from "@generatedTypes";

interface TaskDetailsProps {
  task: Task;
}

export function TaskDetails({ task }: TaskDetailsProps) {
  return (
    <div className="flex-1 space-y-6">
      <h2 className="text-2xl font-semibold">{task.title}</h2>
      <p className="text-muted-foreground">
        {task.description || "Aucune description"}
      </p>

      <Separator />

      {/* Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <Label>Date de début</Label>
          </div>
          <p className="text-sm">
            {task.startDate
              ? dayjs(task.startDate).format("DD/MM/YYYY")
              : "Non définie"}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
            <Label>Date d'échéance</Label>
          </div>
          <p className="text-sm">
            {task.dueDate
              ? dayjs(task.dueDate).format("DD/MM/YYYY")
              : "Non définie"}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <Label>Temps estimé</Label>
          </div>
          <p className="text-sm">{task.estimatedTime ?? "Non défini"}</p>
        </div>
      </div>

      <Separator />

      {/* Assigned users */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <Label>Utilisateurs assignés</Label>
        </div>
        {task.assignedUsers?.length ? (
          <AvatarGroup users={task.assignedUsers} />
        ) : (
          <p className="text-sm text-muted-foreground">
            Aucun utilisateur assigné
          </p>
        )}
      </div>

      {/* Client */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <Label>Client</Label>
        </div>
        {task.client ? (
          <p className="text-sm">
            {task.client.firstname} {task.client.lastname}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">Aucun client assigné</p>
        )}
      </div>

      {/* Validator */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <Label>Validateur</Label>
        </div>
        {task.validator ? (
          <p className="text-sm">
            {task.validator.firstname} {task.validator.lastname}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Aucun validateur assigné
          </p>
        )}
      </div>
    </div>
  );
}
