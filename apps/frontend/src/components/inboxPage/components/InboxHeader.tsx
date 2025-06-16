import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { CreateInboxForm } from "./CreateInboxForm";

export function InboxHeader() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Inbox</h1>
        <Button
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => setIsCreateModalOpen(true)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={() => {}}
        title="Create New Inbox"
        className="w-auto min-w-[25vw] h-auto max-h-[90vh] overflow-visible"
      >
        <CreateInboxForm onCancel={() => setIsCreateModalOpen(false)} />
      </Modal>
    </div>
  );
}
