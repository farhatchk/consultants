import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Control, useFormContext } from "react-hook-form";
import { TaskFormData } from "./types";
import { Plus, Trash2, LinkIcon, Paperclip } from "lucide-react";

interface LinksFilesSectionProps {
  control: Control<TaskFormData>;
}

export function LinksFilesSection({ control }: LinksFilesSectionProps) {
  const [newLink, setNewLink] = useState("");
  const [newFile, setNewFile] = useState("");
  const { getValues, setValue } = useFormContext<TaskFormData>();

  const addLink = () => {
    if (newLink.trim()) {
      const links = getValues("links");
      setValue("links", [...links, newLink]);
      setNewLink("");
    }
  };

  const removeLink = (index: number) => {
    const links = getValues("links");
    setValue(
      "links",
      links.filter((_, i) => i !== index)
    );
  };

  const addFile = () => {
    if (newFile.trim()) {
      const files = getValues("files");
      setValue("files", [...files, newFile]);
      setNewFile("");
    }
  };

  const removeFile = (index: number) => {
    const files = getValues("files");
    setValue(
      "files",
      files.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Links */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Liens</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addLink}
            className="h-7 px-2"
            disabled={!newLink.trim()}
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Ajouter
          </Button>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <input
            type="text"
            value={newLink}
            onChange={(e) => setNewLink(e.target.value)}
            placeholder="https://example.com"
            className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div className="space-y-2 max-h-[150px] overflow-y-auto pr-1">
          {getValues("links")?.map((link, index) => (
            <div
              key={index}
              className="flex items-center gap-2 border rounded-md p-2"
            >
              <LinkIcon className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                value={link}
                onChange={(e) => {
                  const links = [...getValues("links")];
                  links[index] = e.target.value;
                  setValue("links", links);
                }}
                className="flex-1 bg-transparent border-none text-sm focus:outline-none p-0"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeLink(index)}
                className="h-6 w-6 flex-shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5 text-destructive" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Files */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Fichiers</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addFile}
            className="h-7 px-2"
            disabled={!newFile.trim()}
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Ajouter
          </Button>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <input
            type="text"
            value={newFile}
            onChange={(e) => setNewFile(e.target.value)}
            placeholder="Nom du fichier"
            className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div className="space-y-2 max-h-[150px] overflow-y-auto pr-1">
          {getValues("files")?.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-2 border rounded-md p-2"
            >
              <Paperclip className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                value={file}
                onChange={(e) => {
                  const files = [...getValues("files")];
                  files[index] = e.target.value;
                  setValue("files", files);
                }}
                className="flex-1 bg-transparent border-none text-sm focus:outline-none p-0"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeFile(index)}
                className="h-6 w-6 flex-shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5 text-destructive" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
