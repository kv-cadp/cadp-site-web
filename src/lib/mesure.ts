import { track } from "@vercel/analytics";

/**
 * Étapes clés des formulaires, comptées sans donnée personnelle
 * (nom d'étape et, au plus, un code de formation).
 */
export type EtapeMesuree =
  | "orientation_debut"
  | "orientation_resultat"
  | "orientation_rappel"
  | "entreprise_resultat"
  | "candidature_envoyee";

export function mesurer(etape: EtapeMesuree, detail?: Record<string, string>) {
  try {
    track(etape, detail);
  } catch {
    // La mesure ne doit jamais bloquer le parcours
  }
}
