import { Button } from "@/components/ui/button";

interface FormActionsProps {
  mode: "view" | "edit";
  loading: boolean;
  onClose: () => void;
  onToggleMode: () => void;
  onReset: () => void;
  onSubmit: () => void;
}

export function FormActions({
  mode,
  loading,
  onClose,
  onToggleMode,
  onReset,
  onSubmit,
}: FormActionsProps) {
  return (
    <>
      {mode === "edit" ? (
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              onToggleMode();
              onReset(); // Reset form when canceling edit
            }}
          >
            Annuler
          </Button>
          <Button type="button" onClick={onSubmit} disabled={loading}>
            {loading ? "Enregistrement..." : "Enregistrer"}
          </Button>
        </>
      ) : (
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            Fermer
          </Button>
        </>
      )}
    </>
  );
}
