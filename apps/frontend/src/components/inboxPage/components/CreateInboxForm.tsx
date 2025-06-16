import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Users } from "lucide-react";
import { useState } from "react";
import { InputBlock } from "@/components/ui/inputBlock";
import { useGetMyStaff } from "@consultant/operations/staff/useGetMyStaff";
import type { UserType } from "@generatedTypes";
import { useForm } from "react-hook-form";
import { Control } from "react-hook-form";
import { useInbox } from "@/contexts/InboxContext";

interface FormData {
  members: string[];
  title: string;
}

interface CreateInboxFormProps {
  onCancel: () => void;
}

export function CreateInboxForm({ onCancel }: CreateInboxFormProps) {
  const [newInboxType, setNewInboxType] = useState<"group" | "private">(
    "private"
  );
  const { createInbox } = useInbox();

  const { staff } = useGetMyStaff();
  const { control, watch, handleSubmit, setValue } = useForm<FormData>();

  const availableUsers = staff?.map((s) => s.user as UserType) || [];
  const watchedMembers = watch("members") as unknown as UserType | UserType[];
  const watchedTitle = watch("title");

  const selectedMembers = Array.isArray(watchedMembers)
    ? watchedMembers
    : watchedMembers
      ? [watchedMembers]
      : [];

  const onSubmitForm = async (formData: FormData) => {
    if (selectedMembers.length === 0 || !formData.title) return;

    await createInbox(
      formData.title,
      newInboxType === "group",
      newInboxType === "private",
      undefined,
      selectedMembers.map((m) => m.id)
    );
    onCancel();
  };
  const handleTypeChange = async (type: "group" | "private") => {
    await setValue("members", null as unknown as string[]);
    setNewInboxType(type);
  };
  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4 p-4">
      <div>
        <Label>Type</Label>
        <div className="flex gap-2 mt-2">
          <Button
            type="button"
            variant={newInboxType === "private" ? "default" : "outline"}
            size="sm"
            onClick={() => handleTypeChange("private")}
          >
            <User className="h-4 w-4 mr-2" />
            Privé
          </Button>
          <Button
            type="button"
            variant={newInboxType === "group" ? "default" : "outline"}
            size="sm"
            onClick={() => handleTypeChange("group")}
          >
            <Users className="h-4 w-4 mr-2" />
            Groupe
          </Button>
        </div>
      </div>

      <InputBlock
        type="text"
        name="title"
        control={control as unknown as Control}
        label="Nom"
        placeholder={
          newInboxType === "private"
            ? "Entrez le nom de la conversation"
            : "Entrez le nom du groupe"
        }
      />

      <div>
        <InputBlock
          control={control as unknown as Control}
          type="autoCompleteUsers"
          name="members"
          label={newInboxType === "private" ? "Destinataire" : "Membres"}
          users={availableUsers}
          multiSelect={newInboxType === "group"}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button
          type="submit"
          disabled={selectedMembers.length === 0 || !watchedTitle}
        >
          Créer
        </Button>
      </div>
    </form>
  );
}
