import { gql, useQuery } from "@apollo/client";
import { Client } from "@generatedTypes";

const GET_CLIENT = gql`
  query Query($getClientId: String!) {
    getClient(id: $getClientId) {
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
      userId
      valableAu
      valableDu
    }
  }
`;

interface GetClientQueryResult {
  getClient: Client;
}

interface GetClientQueryVariables {
  getClientId: string;
}

export const useGetClient = (getClientId: string) => {
  const { data, loading, error } = useQuery<
    GetClientQueryResult,
    GetClientQueryVariables
  >(GET_CLIENT, {
    variables: { getClientId },
  });

  return { client: data?.getClient, loading, error };
};
