import type { FAQItem } from "@/types/formation";

/**
 * Question de FAQ « où se former près de chez soi » des fiches formation (lot GEO-2, 15/12/2026).
 * Pierrelatte est présentée au carrefour des quatre départements, sans en privilégier un (Kévin, 15/12/2026).
 * Faits repris de la FAQ de l'accueil (GEO-1) : accès, entreprises partenaires. Communes d'origine des apprenants :
 * confirmées par Kévin le 15/12/2026. Relecture indépendante du 15/12 appliquée (réponse autonome, trajet, Ardèche).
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
      `Où faire un ${intitule} en alternance près de Montélimar, d'Orange ou de Bagnols-sur-Cèze ?`,
    answer:
      `Tu peux préparer le ${intitule} en alternance au Campus Alternance Drôme Provence (CADP), à Pierrelatte. ` +
      "La ville est au carrefour de la Drôme, de l'Ardèche, du Gard et du Vaucluse, entre Montélimar, Orange et " +
      "Bagnols-sur-Cèze, face à Bourg-Saint-Andéol de l'autre côté du Rhône. " +
      `${phrasePropre} ` +
      "Le campus est à 10 minutes à pied de la gare de Pierrelatte et à 20 minutes de Montélimar, avec un parking " +
      "gratuit devant. Les apprenants du CADP viennent notamment de Pierrelatte, Montélimar, Donzère, " +
      "Saint-Paul-Trois-Châteaux, Bollène, Orange, Valréas et Bagnols-sur-Cèze, et ses 50+ entreprises partenaires " +
      "sont dans ces quatre départements. " +
      candidature,
  };
}

/** Phrase de candidature des BTS présents sur Parcoursup. */
export const candidatureParcoursup = (intitule: string) =>
  `Le ${intitule} est sur Parcoursup. Tu peux aussi candidater directement sur cadp.pro.`;
