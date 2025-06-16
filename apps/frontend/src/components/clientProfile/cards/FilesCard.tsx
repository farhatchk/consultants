"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Client } from "@generatedTypes";
import { Upload, File, Save } from "lucide-react";

interface FilesCardProps {
  client: Client;
  onUpdateClient: (
    section: string,
    updatedData: Record<string, string | number>
  ) => Promise<void>;
}

export default function FilesCard({ client, onUpdateClient }: FilesCardProps) {
  const [files, setFiles] = useState<string[]>(client.documentsAssocies || []);
  const [hasChanges, setHasChanges] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map((file) => file.name);
      setFiles([...files, ...newFiles]);
      setHasChanges(true);
    }
  };

  const handleSave = async () => {
    await onUpdateClient("Files", {
      documentsAssocies: JSON.stringify(files),
    });
    setHasChanges(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Fichiers</CardTitle>
        {hasChanges && (
          <Button onClick={handleSave} size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {files.map((file, index) => (
            <div key={index} className="flex items-center">
              <File className="w-4 h-4 mr-2" />
              <span>{file}</span>
            </div>
          ))}
        </div>
        <label htmlFor="file-upload" className="mt-4 cursor-pointer">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Télécharger un fichier
          </Button>
          <Input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleFileUpload}
            multiple
          />
        </label>
      </CardContent>
    </Card>
  );
}
