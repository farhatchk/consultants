import { gql, useQuery } from "@apollo/client";
import { Client } from "@generatedTypes";

const GET_CLIENT = gql`
  query Query {
    myClients {
      activite
      adresseSiege
      adresseUsine
      affiliationSociale
      attestation
      autorisationBCT
      avantagesFiscaux
      avantagesSociaux
      capitalSocial
      codeClient
      contact1
      contact2
      dateAffiliationSecuriteSociale
      dateConclusion
      dateDemarrage
      dateDepart
      dateDepartAffaire
      dateDepartSociale
      dateEntreeActivite
      dateFin
      dateFinAffaire
      dateFinSociale
      dateNaissance
      dateOctroi
      dateOctroiAutorisation
      denominationEntreprise
      dirigeantsSociaux
      documentsAssocies
      dureeMandat
      emailInstitutionnel1
      emailInstitutionnel2
      fax1
      fax2
      faxDirigeant
      ficheInvestissement
      fonction1
      fonction2
      fonctionDirigeant
      formeJuridique
      gsm1
      gsm2
      gsmDirigeant
      id
      identifiantUnique
      langueContact
      matriculeFiscal
      matriculeFiscal2
      name
      nature
      natureAutorisation
      natureFiscale
      natureMission
      natureSociale
      nomDirigeant
      nombreEtablissements
      numeroPieceID
      numeroSecuriteSociale
      organismeOctroi
      otherInfo {
        name
        value
      }
      phone
      pieceID
      prenomDirigeant
      regimeChange
      regimeSecuSociale
      renouvellement
      rne
      secteur
      secteurActivite
      tauxAccidentTravail
      tauxCnss
      tel1
      tel2
      telDirigeant
      user {
        firstname
        lastname
        email
        id
        picture
      }
      collaborator {
        firstname
        lastname
        email
        id
        picture
      }
      userId
      valableAu
      valableDu
    }
  }
`;

interface GetClientQueryResult {
  myClients: Client[];
}

export const useGetMyClient = () => {
  const { data, loading, error } = useQuery<GetClientQueryResult>(GET_CLIENT);

  return { clients: data?.myClients, loading, error };
};
