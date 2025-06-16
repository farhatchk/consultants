"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp, Edit2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface EditableCardProps {
  title: string;
  clientInfo: Record<string, string | number>;
  onSave?: (updatedInfo: Record<string, string | number>) => void;
}

// French labels mapping
const getFrenchLabel = (key: string): string => {
  const labels: Record<string, string> = {
    // Legal Info
    codeClient: "Code Client",
    denominationEntreprise: "Dénomination de l'entreprise",
    matriculeFiscal: "Matricule Fiscal",
    identifiantUnique: "Identifiant Unique",
    formeJuridique: "Forme juridique",
    capitalSocial: "Capital social",
    adresseSiege: "Adresse Siège",
    adresseUsine: "Adresse Usine",
    activite: "Activité",
    secteur: "Secteur",

    // Fiscal Info
    nombreEtablissements: "Nombre d'établissements",
    secteurActivite: "Secteur d'activité",
    dateEntreeActivite: "Date Entrée en Activité",
    attestation: "Attestation",
    organismeOctroi: "Organisme d'octroi",
    dateOctroi: "Date octroi",
    avantagesFiscaux: "Avantages Fiscaux",
    natureFiscale: "Nature",
    dateDepart: "Date de départ",
    dateFin: "Date de Fin",

    // Social Info
    regimeSecuSociale: "Régime Sécu. Sociale",
    numeroSecuriteSociale: "N° Sécurité Sociale",
    dateAffiliationSecuriteSociale: "Date Affiliation Sécurité Sociale",
    tauxCnss: "Taux CNSS",
    tauxAccidentTravail: "Taux Accident travail",
    avantagesSociaux: "Avantages Sociaux",
    natureSociale: "Nature",
    dateDepartSociale: "Date de départ",
    dateFinSociale: "Date de Fin",

    // Contact Info
    langueContact: "Langue de contact",
    contact1: "Contact 1",
    contact2: "Contact 2",
    fonction1: "Fonction",
    fonction2: "Fonction",
    tel1: "Tél. 1",
    tel2: "Tél. 2",
    fax1: "Fax 1",
    fax2: "Fax 2",
    gsm1: "GSM 1",
    gsm2: "GSM 2",
    emailInstitutionnel1: "Email institutionnel 1",
    emailInstitutionnel2: "Email institutionnel 2",

    // Identifier
    email: "Email",
    firstname: "Prénom",
    lastname: "Nom",
    password: "Mot de passe",

    // Default
    default: key,
  };

  return labels[key] || labels.default;
};

// Helper function to get select options based on field name
const getSelectOptions = (key: string): string[] | undefined => {
  const options: Record<string, string[]> = {
    formeJuridique: ["SARL", "SA", "SNC", "SARLAU", "SAS", "Autre"],
    langueContact: ["Français", "Arabe", "Anglais"],
  };
  return options[key];
};

// Helper function to determine input type based on field name
const getInputType = (key: string): string => {
  // Select fields
  if (getSelectOptions(key)) {
    return "select";
  }

  // Number fields
  if (
    [
      "nombreEtablissements",
      "capitalSocial",
      "tauxCnss",
      "tauxAccidentTravail",
    ].includes(key)
  ) {
    return "number";
  }

  // Date fields
  if (key.toLowerCase().includes("date")) {
    return "datePicker";
  }

  // Email fields
  if (key.toLowerCase().includes("email")) {
    return "email";
  }

  // Phone/Fax/GSM fields
  if (
    key.toLowerCase().includes("tel") ||
    key.toLowerCase().includes("fax") ||
    key.toLowerCase().includes("gsm")
  ) {
    return "tel";
  }

  // Default to text
  return "text";
};

// Helper function to format value based on type
const formatValue = (value: string | number, type: string): string => {
  if (!value) return "";

  if (type === "datePicker" && value) {
    return new Date(value as string).toLocaleDateString("fr-FR");
  }

  if (type === "number") {
    return value.toString();
  }

  return value.toString();
};

// Helper function to parse value based on type
const parseValue = (value: string, type: string): string | number => {
  if (type === "number") {
    const num = parseFloat(value);
    return isNaN(num) ? "" : num;
  }

  if (type === "datePicker") {
    return value ? new Date(value).toISOString() : "";
  }

  return value;
};

export default function EditableCard({
  title,
  clientInfo,
  onSave,
}: EditableCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [editedInfo, setEditedInfo] = useState(clientInfo);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleEdit = () => {
    setIsEditing(true);
    setIsExpanded(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    if (onSave) {
      // Convert values to appropriate types before saving
      const processedInfo = Object.entries(editedInfo).reduce(
        (acc, [key, value]) => ({
          ...acc,
          [key]: parseValue(value.toString(), getInputType(key)),
        }),
        {}
      );
      onSave(processedInfo);
    }
  };

  const handleChange = (key: string, value: string) => {
    setEditedInfo((prev) => ({ ...prev, [key]: value }));
  };

  const handleExpandToggle = () => {
    setIsExpanded((prev) => !prev);
    setIsEditing(false);
    setEditedInfo(clientInfo);
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
      setIsExpanded(false);
      setIsEditing(false);
      setEditedInfo(clientInfo);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [clientInfo]);

  const displayedInfo = isExpanded
    ? Object.entries(editedInfo)
    : Object.entries(editedInfo).slice(0, 3);

  const isExpandable = Object.keys(editedInfo).length > 3;

  return (
    <Card ref={cardRef} className="relative">
      {isExpandable && (
        <Button
          onClick={handleExpandToggle}
          className="absolute right-2 bottom-0 p-0 m-0 bg-transparent hover:bg-transparent"
        >
          {isExpanded ? (
            <ChevronUp className="text-black" />
          ) : (
            <ChevronDown className="text-black" />
          )}
        </Button>
      )}
      <CardHeader className="flex items-center justify-between py-2 px-4">
        <CardTitle>{title}</CardTitle>
        <div className="flex space-x-2">
          {isEditing ? (
            <Button onClick={handleSave} size="sm">
              <Save className="w-4 h-4 mr-2" />
              Enregistrer
            </Button>
          ) : (
            <Button onClick={handleEdit} size="sm" variant="outline">
              <Edit2 className="w-4 h-4 mr-2" />
              Modifier
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-0">
        {displayedInfo.map(([key, value]) => {
          const inputType = getInputType(key);
          const formattedValue = formatValue(value, inputType);
          const frenchLabel = getFrenchLabel(key);
          const selectOptions = getSelectOptions(key);

          return (
            <div
              key={key}
              className={`flex flex-row items-center gap-4 mb-${isEditing ? 4 : 0}`}
            >
              <label
                className={`p-0 text-sm font-medium text-gray-700 whitespace-${
                  isEditing ? "nowrap" : "normal"
                } self-center`}
              >
                {frenchLabel}:
              </label>
              {isEditing ? (
                inputType === "select" && selectOptions ? (
                  <select
                    value={formattedValue}
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="flex-1 p-2 text-sm border rounded-md"
                  >
                    {selectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    type={inputType}
                    value={formattedValue}
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="flex-1"
                  />
                )
              ) : (
                <p>{formattedValue || "-"}</p>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
