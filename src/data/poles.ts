/**
 * Les 5 pôles du CADP (décision de la direction du 28/11/2026). Source unique
 * pour les pages /poles/<slug>, le menu Formations, le pied de page et la page
 * /formations. Une formation annoncée (2027) porte `aVenir: true`.
 */
export interface PoleFormation {
  slug: string;
  label: string;
  fullName: string;
  niveau: string;
  aVenir?: boolean;
}

export interface Pole {
  slug: string;
  name: string;
  /** Une phrase pour les cartes et le menu. */
  accroche: string;
  /** Introduction propre à la page du pôle. */
  intro: string;
  metiers: string[];
  employeurs: string;
  /** Comment on progresse d'une formation à l'autre dans ce pôle. */
  passerelles: string;
  formations: PoleFormation[];
  /** Vouvoiement pour les pôles à public surtout adulte. */
  vous?: boolean;
  metaTitle: string;
  metaDescription: string;
}

export const POLES: Pole[] = [
  {
    slug: "commerce-relation-client",
    name: "Commerce et relation client",
    accroche: "Vendre, conseiller, manager une équipe commerciale.",
    intro:
      "Le pôle commerce forme aux métiers de la vente en magasin, du conseil et de la prospection. Deux BTS, deux façons d'exercer : diriger un point de vente ou développer un portefeuille de clients, sur le terrain comme à distance.",
    metiers: [
      "Manager adjoint ou responsable de rayon",
      "Conseiller de vente",
      "Commercial terrain ou sédentaire",
      "Chargé de clientèle",
    ],
    employeurs:
      "Grandes surfaces et commerces spécialisés de la vallée du Rhône, concessions, agences, entreprises de services et PME qui prospectent en Drôme, Ardèche, Vaucluse et Gard.",
    passerelles:
      "Après le BTS, tu peux entrer dans la vie active ou poursuivre en Bachelor. Au CADP, le Bachelor RQSE est accessible après n'importe quel BTS : un parcours en 3 ans vers la qualité, la sécurité et l'environnement.",
    formations: [
      { slug: "bts-mco", label: "BTS MCO", fullName: "Management commercial opérationnel", niveau: "Bac+2" },
      { slug: "bts-ndrc", label: "BTS NDRC", fullName: "Négociation et digitalisation de la relation client", niveau: "Bac+2" },
    ],
    metaTitle: "Pôle commerce et relation client en alternance",
    metaDescription:
      "BTS MCO et BTS NDRC en alternance au CADP à Pierrelatte : vente, management de point de vente, prospection et relation client. Promos de 12.",
  },
  {
    slug: "gestion-administration-rh",
    name: "Gestion, administration et RH",
    accroche: "Faire tourner l'entreprise : chiffres, dossiers, personnel.",
    intro:
      "Le pôle gestion prépare aux fonctions qui font fonctionner une entreprise au quotidien : comptabilité, gestion d'une PME, administration et ressources humaines. Des métiers présents dans toutes les entreprises, quel que soit le secteur.",
    metiers: [
      "Assistant de gestion de PME",
      "Comptable ou collaborateur de cabinet",
      "Assistant de direction ou office manager",
      "Assistant RH ou gestionnaire paie",
    ],
    employeurs:
      "PME et TPE du territoire, cabinets d'expertise comptable, entreprises industrielles du Tricastin, associations et collectivités.",
    passerelles:
      "Les trois BTS du pôle partagent une culture économique, juridique et managériale commune. Après le BTS, le Bachelor RQSE du CADP ouvre un parcours en 3 ans : le BTS GPME y prépare directement avec son bloc consacré à la démarche qualité et à la gestion des risques. Une licence professionnelle ou un Bachelor en gestion ou en RH sont aussi possibles.",
    formations: [
      { slug: "bts-gpme", label: "BTS GPME", fullName: "Gestion de la PME", niveau: "Bac+2" },
      { slug: "bts-cg", label: "BTS CG", fullName: "Comptabilité et gestion", niveau: "Bac+2" },
      { slug: "bts-amrh", label: "BTS AMRH", fullName: "Administration, management et ressources humaines", niveau: "Bac+2" },
    ],
    metaTitle: "Pôle gestion, administration et RH en alternance",
    metaDescription:
      "BTS GPME, BTS CG et BTS AMRH en alternance au CADP à Pierrelatte : gestion de PME, comptabilité, administration et ressources humaines.",
  },
  {
    slug: "securite-qualite-environnement",
    name: "Sécurité, qualité, environnement",
    accroche: "Protéger les personnes, les sites et la conformité.",
    intro:
      "Le pôle sécurité et qualité répond aux besoins d'un territoire industriel, autour du Tricastin et de la vallée du Rhône. Du BTS MOS au Bachelor RQSE, il forme à la sûreté des sites, à la prévention des risques et au pilotage de la qualité.",
    metiers: [
      "Agent ou chef d'équipe de sécurité",
      "Responsable de site de sûreté",
      "Animateur ou responsable QSE",
      "Chargé de prévention des risques",
    ],
    employeurs:
      "Sites industriels du Tricastin, entreprises de sécurité privée, sociétés de services à l'industrie, établissements recevant du public, PME engagées dans une démarche ISO.",
    passerelles:
      "Parcours en 3 ans : un BTS du CADP puis le Bachelor RQSE (titre de niveau 6) en 12 mois. Le BTS MOS et le BTS GPME, avec son bloc qualité et gestion des risques, y mènent naturellement, mais tous les BTS du campus donnent accès au Bachelor.",
    formations: [
      { slug: "bts-mos", label: "BTS MOS", fullName: "Management opérationnel de la sécurité", niveau: "Bac+2" },
      { slug: "bachelor-rqse", label: "Bachelor RQSE", fullName: "Responsable qualité, sécurité, environnement", niveau: "Bac+3" },
    ],
    metaTitle: "Pôle sécurité, qualité, environnement en alternance",
    metaDescription:
      "BTS MOS et Bachelor RQSE en alternance au CADP à Pierrelatte, près du Tricastin : sûreté, prévention des risques et qualité. Parcours en 3 ans.",
  },
  {
    slug: "hotellerie-restauration-tourisme",
    name: "Hôtellerie, restauration, tourisme",
    accroche: "Accueillir et servir, dans un territoire très touristique.",
    intro:
      "Nouveau en 2027 : le pôle hôtellerie, restauration et tourisme ouvre l'alternance dès la sortie de 3e. Drôme provençale, gorges de l'Ardèche, vallée du Rhône : hôtels, campings et restaurants recrutent, en saison comme à l'année.",
    metiers: [
      "Serveur en restaurant ou en brasserie",
      "Employé d'étage en hôtel",
      "Agent polyvalent de restauration collective ou rapide",
      "Réceptionniste d'hôtel, de camping ou de village vacances",
    ],
    employeurs:
      "Hôtels, campings et villages vacances, restaurants traditionnels, brasseries, restauration collective (cantines, restaurants d'entreprise, établissements de santé) et restauration rapide.",
    passerelles:
      "On commence par un CAP (niveau 3), en service avec le CAP CSHCR ou en production et service avec le CAP PSR. Le TP Réceptionniste (niveau 4) permet ensuite de monter d'un niveau, ou d'entrer directement dans le métier pour un adulte en reconversion.",
    formations: [
      { slug: "cap-cshcr", label: "CAP CSHCR", fullName: "Commercialisation et services en hôtel-café-restaurant", niveau: "Niveau 3", aVenir: true },
      { slug: "cap-psr", label: "CAP PSR", fullName: "Production et service en restaurations", niveau: "Niveau 3", aVenir: true },
      { slug: "tp-receptionniste", label: "TP Réceptionniste", fullName: "Réceptionniste hôtellerie et hôtellerie de plein air", niveau: "Niveau 4", aVenir: true },
    ],
    metaTitle: "Pôle hôtellerie, restauration, tourisme en alternance",
    metaDescription:
      "CAP CSHCR, CAP PSR et TP Réceptionniste en alternance à Pierrelatte, dès la 3e ou en reconversion. Rentrée 2027, date à venir, sous réserve d'habilitation.",
  },
  {
    slug: "sanitaire-social",
    name: "Sanitaire et social",
    accroche: "Prendre soin des personnes, à domicile ou en établissement.",
    intro:
      "Le pôle sanitaire et social forme aux métiers de l'aide et du service aux personnes âgées, malades ou en situation de handicap. Des métiers qui recrutent partout, accessibles sans diplôme et très ouverts aux adultes en reconversion.",
    metiers: [
      "Assistant de vie aux familles",
      "Aide à domicile",
      "Agent de service en EHPAD ou en résidence autonomie",
      "Agent de service en établissement médico-social",
    ],
    employeurs:
      "Services d'aide à domicile, particuliers employeurs, EHPAD et résidences autonomie, établissements pour personnes handicapées.",
    passerelles:
      "Le TP ADVF prépare au travail au domicile des personnes, le TP ASMS au travail en établissement. Les deux titres sont de niveau 3 et se complètent.",
    formations: [
      { slug: "tp-advf", label: "TP ADVF", fullName: "Assistant de vie aux familles", niveau: "Niveau 3" },
      { slug: "tp-asms", label: "TP ASMS", fullName: "Agent de service médico-social", niveau: "Niveau 3", aVenir: true },
    ],
    vous: true,
    metaTitle: "Pôle sanitaire et social en alternance",
    metaDescription:
      "TP ADVF et TP ASMS en alternance au CADP à Pierrelatte : aide à domicile, EHPAD et établissements médico-sociaux. Accessible sans diplôme.",
  },
];

export function getPole(slug: string): Pole | undefined {
  return POLES.find((p) => p.slug === slug);
}

export function getPoleOfFormation(formationSlug: string): Pole | undefined {
  return POLES.find((p) => p.formations.some((f) => f.slug === formationSlug));
}
