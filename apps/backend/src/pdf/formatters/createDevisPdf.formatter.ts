import { Devis } from 'src/devis/devis.type';

export function createDevisPdfFormatter(devis: Devis) {
  return {
    devis: devis,
    title:
      devis.type === 'bdc'
        ? 'Bon de commande'
        : devis.type === 'devis'
          ? 'Devis'
          : devis.type === 'invoice'
            ? 'Facture'
            : 'Facture avoir',
  };
}
