import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { IRequest } from "types";

export default function RequestDetails({
  request,
  onClose,
}: {
  request: IRequest;
  onClose: () => void;
}) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{request.title}</DialogTitle>
          <DialogDescription>{request.description}</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">Statut</h3>
            <Badge
              variant={request.status === "Terminé" ? "default" : "secondary"}
            >
              {request.status}
            </Badge>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Progression</h3>
            <Progress value={request.progress} className="w-[60%]" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Date de Soumission</h3>
            <p>{request.dateSubmitted}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Fichiers Soumis</h3>
            <ul className="list-disc list-inside">
              {request?.files &&
                request?.files?.map((file: string, index: number) => (
                  <li key={index}>{file}</li>
                ))}
            </ul>
          </div>
          {request.returnedFiles.length > 0 && (
            <div className="col-span-2">
              <h3 className="font-semibold mb-2">Fichiers Retournés</h3>
              <ul className="list-disc list-inside">
                {request?.returnedFiles &&
                  request?.returnedFiles?.map(
                    (
                      file: {
                        name: string;
                        url: string;
                      },
                      index: number
                    ) => (
                      <li key={index}>
                        <a
                          href={file.url}
                          download
                          className="text-blue-600 hover:underline"
                        >
                          {file.name}
                        </a>
                      </li>
                    )
                  )}
              </ul>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
