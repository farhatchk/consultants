"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TimeEntry } from "types";

interface IProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  onClick: (timeEntries?: TimeEntry[]) => void;
}

export default function TimesheetPopup({ open, setOpen, onClick }: IProps) {
  const [showForm, setShowForm] = useState(false);
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([
    { date: undefined, from: "", to: "" },
  ]);

  const handleAccept = () => {
    setShowForm(true);
  };

  const handleDecline = () => {
    setOpen(false);
    setShowForm(false);
    onClick();
    setTimeEntries([{ date: undefined, from: "", to: "" }]);
  };

  const handleAddDay = () => {
    setTimeEntries([...timeEntries, { date: undefined, from: "", to: "" }]);
  };

  const handleRemoveDay = (index: number) => {
    if (timeEntries.length > 1) {
      const newEntries = [...timeEntries];
      newEntries.splice(index, 1);
      setTimeEntries(newEntries);
    }
  };

  const updateEntry = (
    index: number,
    field: keyof TimeEntry,
    value: string | Date | undefined
  ) => {
    const newEntries = [...timeEntries];
    newEntries[index] = { ...newEntries[index], [field]: value };
    //if date in index
    setTimeEntries(newEntries);
  };

  const handleSubmit = async () => {
    try {
      await onClick(timeEntries);
      setOpen(false);
      setShowForm(false);
      setTimeEntries([{ date: undefined, from: "", to: "" }]);
    } catch (error) {
      console.error("Error submitting time entries:", error);
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className={`sm:max-w-[425px] ${showForm ? "h-[70vh]" : "h-auto"} max-h-[70vh] px-0`}
        >
          <DialogHeader className="px-4">
            <DialogTitle>
              {showForm
                ? "Ajouter à la feuille de temps"
                : "Confirmation de la feuille de temps"}
            </DialogTitle>
            <DialogDescription>
              {showForm
                ? "Veuillez saisir les détails de temps ci-dessous."
                : "Voulez-vous ajouter cette tâche à votre feuille de temps?"}
            </DialogDescription>
          </DialogHeader>

          {!showForm ? (
            <DialogFooter className="gap-2 sm:gap-0 px-4">
              <Button variant="outline" onClick={handleDecline}>
                Refuser
              </Button>
              <Button onClick={handleAccept}>Accepter</Button>
            </DialogFooter>
          ) : (
            <div className=" h-full flex flex-col overflow-hidden">
              <div className="space-y-4 py-4 flex-1 h-full overflow-y-auto px-4">
                {timeEntries.map((entry, index) => (
                  <div
                    key={index}
                    className="space-y-2 border p-3 rounded-md relative"
                  >
                    {timeEntries.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 h-6 w-6"
                        onClick={() => handleRemoveDay(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}

                    <div className="space-y-1">
                      <Label htmlFor={`date-${index}`}>Jour</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            id={`date-${index}`}
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !entry.date ? "text-muted-foreground" : ""
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {entry.date
                              ? format(entry.date, "PPP")
                              : "Sélectionner une date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={entry.date}
                            onSelect={(date) =>
                              updateEntry(index, "date", date)
                            }
                            minDate={timeEntries[index - 1]?.date}
                            // initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label htmlFor={`from-${index}`}>De</Label>
                        <Input
                          id={`from-${index}`}
                          type="time"
                          value={entry.from}
                          onChange={(e) =>
                            updateEntry(index, "from", e.target.value)
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor={`to-${index}`}>À</Label>
                        <Input
                          id={`to-${index}`}
                          type="time"
                          value={entry.to}
                          onChange={(e) =>
                            updateEntry(index, "to", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={handleAddDay}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter un autre jour
                </Button>
              </div>

              <DialogFooter className="px-4 border-t border-gray-300 pt-2">
                <Button variant="outline" onClick={handleDecline}>
                  Annuler
                </Button>
                <Button onClick={handleSubmit}>Soumettre</Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
