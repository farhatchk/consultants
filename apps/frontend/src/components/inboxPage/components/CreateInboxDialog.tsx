import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Users } from "lucide-react";
import { useState } from "react";

interface CreateInboxDialogProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateInbox: (
    title: string,
    isGroup: boolean,
    isPublic: boolean,
    image?: string,
    members?: string[]
  ) => Promise<void>;
}

export function CreateInboxDialog({
  children,
  open,
  onOpenChange,
  onCreateInbox,
}: CreateInboxDialogProps) {
  const [newInboxName, setNewInboxName] = useState("");
  const [newInboxType, setNewInboxType] = useState<"group" | "private">(
    "private"
  );

  const handleCreate = () => {
    if (!newInboxName.trim()) return;
    onCreateInbox(
      newInboxName,
      newInboxType === "group",
      newInboxType === "private",
      undefined,
      undefined
    );
    setNewInboxName("");
    setNewInboxType("private");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Inbox</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="inbox-name">Name</Label>
            <Input
              id="inbox-name"
              value={newInboxName}
              onChange={(e) => setNewInboxName(e.target.value)}
              placeholder="Enter inbox name"
            />
          </div>
          <div>
            <Label>Type</Label>
            <div className="flex gap-2 mt-2">
              <Button
                variant={newInboxType === "private" ? "default" : "outline"}
                size="sm"
                onClick={() => setNewInboxType("private")}
              >
                <User className="h-4 w-4 mr-2" />
                Private
              </Button>
              <Button
                variant={newInboxType === "group" ? "default" : "outline"}
                size="sm"
                onClick={() => setNewInboxType("group")}
              >
                <Users className="h-4 w-4 mr-2" />
                Group
              </Button>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>Create</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
