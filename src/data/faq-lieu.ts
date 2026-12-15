import type { FAQItem } from "@/types/formation";

/**
 * Question de FAQ « où se former près de chez soi » des fiches formation (lot GEO-2, 15/12/2026).
 * Pierrelatte est présentée au carrefour des quatre départements, sans en privilégier un (Kévin, 15/12/2026).
 * Faits repris de la FAQ de l'accueil (GEO-1) : accès, communes, entreprises partenaires.
 */
export function faqLieu({
  intitule,
  question,
  phrasePropre,
  candidature,
}: {
  /** Nom court de la formation, par exemple « BTS GPME ». */
  intitule: string;
  /** Question complète, si elle diffère du modèle des BTS. */
  question?: string;
  /** Phrase propre à la fiche (jours au campus, organisation). */
  phrasePropre: string;
  /** Phrase de candidature (Parcoursup ou candidature directe). */
  candidature: string;
}): FAQItem {
  return {
    question:
      question ??
      `Où faire un ${intitule} en alternance près de Montélimar, Orange ou Bagnols-sur-Cèze ?`,
    answer:
      "Au CADP, à Pierrelatte, au carrefour de la Drôme, de l'Ardèche, du Gard et du Vaucluse. " +
      "Le campus est à 10 minutes à pied de la gare, à 20 minutes de Montélimar, avec un parking gratuit devant. " +
      `${phrasePropre} ` +
      "Les apprenants viennent aussi de Donzère, Saint-Paul-Trois-Châteaux, Bollène, Orange, Valréas ou " +
      "Bagnols-sur-Cèze, et nos 50+ entreprises partenaires sont dans ces quatre départements. " +
      candidature,
  };
}

/** Phrase de candidature des BTS présents sur Parcoursup. */
export const candidatureParcoursup = (intitule: string) =>
  `Le ${intitule} est sur Parcoursup ; tu peux aussi candidater directement sur cadp.pro.`;
