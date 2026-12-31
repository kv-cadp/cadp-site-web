import { getFormationBySlug } from "@/data/formations";
import { RENTREE } from "@/data/rentree";
import { parisTodayIso } from "@/lib/paris-time";

/** Formation du menu mobile : sigle et domaine en clair. */
export interface MenuFormation {
  href: string;
  label: string;
  domaine: string;
}

/** Intitulés courts validés par la direction le 25/10/2026. */
const MENU = [
  { slug: "bts-mco", label: "BTS MCO", domaine: "Commerce et relation client" },
  { slug: "bts-ndrc", label: "BTS NDRC", domaine: "Commerce et relation client" },
  { slug: "bts-gpme", label: "BTS GPME", domaine: "Gestion, administration et RH" },
  { slug: "bts-cg", label: "BTS CG", domaine: "Gestion, administration et RH" },
  { slug: "bts-amrh", label: "BTS AMRH", domaine: "Gestion, administration et RH" },
  { slug: "bts-mos", label: "BTS MOS", domaine: "Sécurité, qualité, environnement" },
  { slug: "bachelor-rqse", label: "Bachelor RQSE", domaine: "Sécurité, qualité, environnement · Bac+3" },
  { slug: "cap-cshcr", label: "CAP CSHCR", domaine: "Hôtellerie, restauration, tourisme · rentrée 2027, date à venir, sous réserve d'habilitation" },
  { slug: "cap-psr", label: "CAP PSR", domaine: "Hôtellerie, restauration, tourisme · rentrée 2027, date à venir, sous réserve d'habilitation" },
  { slug: "tp-receptionniste", label: "TP Réceptionniste", domaine: "Hôtellerie, restauration, tourisme · rentrée 2027, date à venir, sous réserve d'habilitation" },
  { slug: "tp-advf", label: "TP ADVF", domaine: "Sanitaire et social" },
  { slug: "tp-asms", label: "TP ASMS", domaine: "Sanitaire et social · rentrée 2027, date à venir, sous réserve d'habilitation" },
];

/**
 * Liste du menu mobile, calculée côté serveur (pages régénérées toutes les
 * heures) : la prochaine entrée du TP ADVF et les nouveautés de la rentrée
 * viennent des données et disparaissent d'elles-mêmes.
 */
export function getMenuFormations(now: Date = new Date()): MenuFormation[] {
  const intake = getFormationBySlug("tp-advf")?.nextIntake;
  const advf = intake && parisTodayIso(now) < intake.until ? intake.label : undefined;
  const nouveaux = new Set(RENTREE.formations.filter((f) => f.nouveau).map((f) => f.slug));

  return MENU.map(({ slug, label, domaine }) => ({
    href: `/formations/${slug}`,
    label,
    domaine:
      slug === "tp-advf" && advf
        ? `${domaine} · entrée ${advf}`
        : nouveaux.has(slug)
          ? `${domaine} · rentrée ${RENTREE.annee}`
          : domaine,
  }));
}
