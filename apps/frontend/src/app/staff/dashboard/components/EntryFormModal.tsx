import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Clock } from "lucide-react";
import { Task } from "@generatedTypes";

interface EntryFormData {
  title: string;
  description: string;
  startTime: string;
  durationInHours: number;
  linkedTaskId: string;
}

interface EntryFormModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  entry: EntryFormData;
  onEntryChange: (entry: EntryFormData) => void;
  onAddEntry: () => void;
  tasks: Task[];
}

export function EntryFormModal({
  isOpen,
  onOpenChange,
  entry,
  onEntryChange,
  onAddEntry,
  tasks,
}: EntryFormModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md h-auto overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Time Entry</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Title</Label>
            <Input
              value={entry.title}
              onChange={(e) =>
                onEntryChange({ ...entry, title: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={entry.description}
              onChange={(e) =>
                onEntryChange({ ...entry, description: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Duration (hours)</Label>
            <Input
              type="number"
              step={0.25}
              min={0.25}
              value={entry.durationInHours}
              onChange={(e) =>
                onEntryChange({
                  ...entry,
                  durationInHours: parseFloat(e.target.value),
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Link to Task (optional)</Label>
            <select
              value={entry.linkedTaskId}
              onChange={(e) =>
                onEntryChange({ ...entry, linkedTaskId: e.target.value })
              }
              className="w-full rounded-md border border-input px-3 py-2"
            >
              <option value="">Select task</option>
              {tasks.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 p-2 rounded-md">
            <Clock className="w-4 h-4" />
            <span>
              {new Date(entry.startTime).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <span>→</span>
            <span>
              {new Date(
                new Date(entry.startTime).getTime() +
                  entry.durationInHours * 60 * 60 * 1000
              ).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onAddEntry}>Add</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
