import { Label } from "@/components/ui/label";
import { LinkIcon, Paperclip } from "lucide-react";
import type { Task } from "@generatedTypes";

interface TaskAttachmentsProps {
  task: Task;
}

export function TaskAttachments({ task }: TaskAttachmentsProps) {
  return (
    <>
      {/* Links */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <LinkIcon className="h-4 w-4 text-muted-foreground" />
          <Label className="text-lg">Liens</Label>
        </div>
        {task.links?.length ? (
          <div className="space-y-2">
            {task.links.map((link, index) => (
              <a
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:underline block"
              >
                {link}
              </a>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Aucun lien</p>
        )}
      </div>

      {/* Files */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Paperclip className="h-4 w-4 text-muted-foreground" />
          <Label className="text-lg">Fichiers</Label>
        </div>
        {task.files?.length ? (
          <div className="space-y-2">
            {task.files.map((file, index) => (
              <a
                key={index}
                href={file}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:underline block"
              >
                {file.split("/").pop() || file}
              </a>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Aucun fichier</p>
        )}
      </div>
    </>
  );
}
