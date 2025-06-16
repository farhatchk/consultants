import {
  FieldValues,
  SubmitHandler,
  Control,
  FieldErrors,
} from "react-hook-form";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputBlock } from "../ui/inputBlock";
import { DevisModalProps } from "./types";
import { CreateDevisInput } from "@generatedTypes";

interface DevisFirstStepProps extends DevisModalProps {
  control: Control<FieldValues>;
  errors: FieldErrors<FieldValues>;
  loading: boolean;
  addClient: () => void;
  handleSubmit: (
    onSubmit: SubmitHandler<FieldValues>
  ) => (e?: React.BaseSyntheticEvent) => Promise<void>;
  onSubmit: (data: CreateDevisInput) => void;
}

export const DevisFirstStep = ({
  control,
  errors,
  loading,
  addClient,
  handleSubmit,
  onSubmit,
  onClose,
}: DevisFirstStepProps) => {
  const commonProps = { control, errors };

  return (
    <form
      onSubmit={handleSubmit(onSubmit as SubmitHandler<FieldValues>)}
      className="h-full w-full flex flex-col justify-between"
    >
      <div className="flex flex-col space-y-6 pt-4">
        <InputBlock
          name="clientId"
          type="autoCompleteUsers"
          label="Client"
          users={[]}
          multiple={false}
          multiSelect={false}
          onAddButtonClick={addClient}
          required
          addButton
          {...commonProps}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputBlock
            name="dateValidation"
            type="datePicker"
            required
            label="Date de devis"
            {...commonProps}
          />
          <InputBlock
            name="devise"
            type="customSelect"
            label="Devise"
            options={[
              {
                value: "Euro",
                label: "Euro",
              },
              {
                value: "TND",
                label: "TND",
              },
              {
                value: "USD",
                label: "USD",
              },
            ]}
            required
            {...commonProps}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputBlock
            name="conditionDeReglement"
            type="customSelect"
            label="Condition de règlement"
            options={[
              {
                value: "reception",
                label: "À réception",
              },
              {
                value: "30",
                label: "30 jours",
              },
              {
                value: "60",
                label: "60 jours",
              },
              {
                value: "90",
                label: "90 jours",
              },
            ]}
            required
            {...commonProps}
          />

          <InputBlock
            name="modeDeReglement"
            type="customSelect"
            label="Mode de règlement"
            options={[
              {
                value: "Virement bancaire",
                label: "Virement bancaire",
              },
              {
                value: "Chèque",
                label: "Chèque",
              },
              {
                value: "Carte bancaire",
                label: "Carte bancaire",
              },
              {
                value: "Espèces",
                label: "Espèces",
              },
            ]}
            required
            {...commonProps}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputBlock
            name="delaiLivraison"
            type="number"
            label="Délai de livraison (jours)"
            required
            {...commonProps}
          />

          <InputBlock
            name="dateLivraison"
            type="datePicker"
            label="Date de livraison"
            required
            {...commonProps}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputBlock
            name="privateNote"
            type="textarea"
            label="Note privée"
            placeholder="Notes internes (non visibles par le client)"
            {...commonProps}
          />
          <InputBlock
            name="publicNote"
            type="textarea"
            label="Note publique"
            placeholder="Notes visibles par le client"
            {...commonProps}
          />
        </div>
      </div>
      <div className="flex justify-end mt-auto gap-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Annuler
        </Button>
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Continuer
        </Button>
      </div>
    </form>
  );
};
