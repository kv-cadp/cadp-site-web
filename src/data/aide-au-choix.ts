// ============================================================
// Aide au choix (/orientation) : scènes de métier et règles d'accès
// Scènes validées par la direction le 28/11/2026. Une scène par formation,
// en trois versions : « tu » (jeune), « vous » (adulte), « votre enfant » (parent).
// ============================================================

import { RENTREE } from "@/data/rentree";
import { formations } from "@/data/formations";

export type Public = "jeune" | "adulte" | "parent";
export type Niveau = "aucun" | "cap" | "bac" | "bac2" | "bac3";
export type TrancheAge = "moins16" | "16-17" | "18-20" | "21-25" | "26-29" | "30plus";
export type Permis = "vehicule" | "permis" | "encours" | "non";
export type Quand = "septembre" | "vite" | "nsp";
export type Entreprise = "oui" | "cherche" | "non";
/** 2 : ça me plairait ; 1 : pourquoi pas ; 0 : pas pour moi */
export type Reaction = 0 | 1 | 2;

/** Texte décliné selon la personne qui répond. */
export interface Decline {
  tu: string;
  vous: string;
  enfant: string;
}

export function decline(texte: Decline, pub: Public): string {
  return pub === "jeune" ? texte.tu : pub === "adulte" ? texte.vous : texte.enfant;
}

export interface Scene {
  code: string;
  /** Lieu court, repris dans le résultat (« tu as choisi la scène de la brasserie »). */
  lieu: string;
  texte: Decline;
  /** Le même métier existe aussi dans… */
  aussi: string;
}

export interface FormationChoix {
  code: string;
  slug: string;
  nom: string;
  intitule: string;
  niveau: string;
  duree: string;
  entree: string;
  /** Diplômes qui donnent accès à la formation. */
  acces: Niveau[];
  /** Raison affichée quand le diplôme ne suffit pas encore. */
  raisonAcces?: string;
  contraintes: string[];
  /** Le permis compte pour ce métier : rappel si la personne ne l'a pas. */
  permisUtile?: boolean;
  /** Formation annoncée : mention d'ouverture. */
  aVenir?: string;
}

const TOUS: Niveau[] = ["aucun", "cap", "bac", "bac2", "bac3"];
const APRES_BAC: Niveau[] = ["bac", "bac2", "bac3"];
const OUVERTURE_2027 = "rentrée 2027, date à venir, sous réserve d'habilitation";
const RENTREE_BTS = `septembre ${RENTREE.annee}`;

function entreeAdvf(): string {
  const advf = formations.find((f) => f.slug === "tp-advf");
  const prochaine = advf?.nextIntake;
  if (prochaine && prochaine.until > new Date().toISOString().slice(0, 10)) return prochaine.label;
  return "plusieurs entrées dans l'année, nous consulter";
}

export const formationsChoix: Record<string, FormationChoix> = {
  cshcr: {
    code: "cshcr", slug: "cap-cshcr", nom: "CAP CSHCR",
    intitule: "Commercialisation et services en hôtel-café-restaurant",
    niveau: "CAP (niveau 3)", duree: "2 ans", entree: "rentrée 2027, date à venir",
    acces: TOUS, contraintes: ["Service le midi, le soir et le week-end"], aVenir: OUVERTURE_2027,
  },
  mco: {
    code: "mco", slug: "bts-mco", nom: "BTS MCO",
    intitule: "Management commercial opérationnel",
    niveau: "Bac+2 (niveau 5)", duree: "2 ans", entree: RENTREE_BTS,
    acces: APRES_BAC, raisonAcces: "accessible après le bac", contraintes: ["Travail le samedi fréquent"],
  },
  asms: {
    code: "asms", slug: "tp-asms", nom: "TP ASMS",
    intitule: "Agent de service médico-social",
    niveau: "Niveau 3 (CAP)", duree: "12 mois", entree: "rentrée 2027, date à venir",
    acces: TOUS, contraintes: ["Travail un week-end sur deux possible"], aVenir: OUVERTURE_2027,
  },
  gpme: {
    code: "gpme", slug: "bts-gpme", nom: "BTS GPME",
    intitule: "Gestion de la PME",
    niveau: "Bac+2 (niveau 5)", duree: "2 ans", entree: RENTREE_BTS,
    acces: APRES_BAC, raisonAcces: "accessible après le bac", contraintes: [],
  },
  recep: {
    code: "recep", slug: "tp-receptionniste", nom: "TP Réceptionniste",
    intitule: "Réceptionniste en hôtellerie et hôtellerie de plein air",
    niveau: "Niveau 4 (bac)", duree: "12 mois", entree: "rentrée 2027, date à venir",
    acces: TOUS, contraintes: ["Bases d'anglais", "Saison d'été chargée, travail le week-end", "Niveau CAP conseillé"],
    aVenir: OUVERTURE_2027,
  },
  ndrc: {
    code: "ndrc", slug: "bts-ndrc", nom: "BTS NDRC",
    intitule: "Négociation et digitalisation de la relation client",
    niveau: "Bac+2 (niveau 5)", duree: "2 ans", entree: RENTREE_BTS,
    acces: APRES_BAC, raisonAcces: "accessible après le bac", contraintes: ["Déplacements chez les clients"],
    permisUtile: true,
  },
  psr: {
    code: "psr", slug: "cap-psr", nom: "CAP PSR",
    intitule: "Production et service en restaurations",
    niveau: "CAP (niveau 3)", duree: "2 ans", entree: "rentrée 2027, date à venir",
    acces: TOUS, contraintes: ["Horaires décalés : midi, soir et week-end"], aVenir: OUVERTURE_2027,
  },
  cg: {
    code: "cg", slug: "bts-cg", nom: "BTS CG",
    intitule: "Comptabilité et gestion",
    niveau: "Bac+2 (niveau 5)", duree: "2 ans", entree: RENTREE_BTS,
    acces: APRES_BAC, raisonAcces: "accessible après le bac", contraintes: [],
  },
  advf: {
    code: "advf", slug: "tp-advf", nom: "TP ADVF",
    intitule: "Assistant de vie aux familles",
    niveau: "Niveau 3 (CAP)", duree: "12 mois", entree: entreeAdvf(),
    acces: TOUS, contraintes: ["Déplacements entre les domiciles", "Cours à Pierrelatte ou à Guilherand-Granges"],
    permisUtile: true,
  },
  mos: {
    code: "mos", slug: "bts-mos", nom: "BTS MOS",
    intitule: "Management opérationnel de la sécurité",
    niveau: "Bac+2 (niveau 5)", duree: "2 ans", entree: RENTREE_BTS,
    acces: APRES_BAC, raisonAcces: "accessible après le bac", contraintes: ["Horaires décalés possibles"],
  },
  amrh: {
    code: "amrh", slug: "bts-amrh", nom: "BTS AMRH",
    intitule: "Administration, management et ressources humaines",
    niveau: "Bac+2 (niveau 5)", duree: "2 ans", entree: "septembre 2027",
    acces: APRES_BAC, raisonAcces: "accessible après le bac", contraintes: ["Nouveau BTS, première rentrée en septembre 2027"],
  },
  rqse: {
    code: "rqse", slug: "bachelor-rqse", nom: "Bachelor RQSE",
    intitule: "Responsable qualité sécurité environnement",
    niveau: "Bac+3 (niveau 6)", duree: "12 mois", entree: RENTREE_BTS,
    acces: ["bac2", "bac3"],
    raisonAcces: "accessible après un Bac+2 : avec le bac, on commence par un BTS du CADP (le GPME et le MOS y préparent le plus directement), puis le Bachelor (parcours Qualité en 3 ans)",
    contraintes: [],
  },
};

/** Ordre de présentation : les niveaux et les secteurs sont mélangés. */
export const scenes: Scene[] = [
  {
    code: "cshcr", lieu: "la brasserie",
    texte: {
      tu: "Midi, dans une brasserie de centre-ville. Tu as dressé les tables, tu accueilles une famille, tu conseilles le plat du jour et tu sers trois tables en même temps, toujours avec le sourire.",
      vous: "Midi, dans une brasserie de centre-ville. Vous avez dressé les tables, vous accueillez une famille, vous conseillez le plat du jour et vous servez trois tables en même temps, toujours avec le sourire.",
      enfant: "Midi, dans une brasserie de centre-ville. Votre enfant a dressé les tables, accueille une famille, conseille le plat du jour et sert trois tables en même temps, toujours avec le sourire.",
    },
    aussi: "un restaurant d'hôtel, un café, le restaurant d'un camping l'été",
  },
  {
    code: "mco", lieu: "le magasin de téléphones",
    texte: {
      tu: "Samedi, 10 h, dans un magasin de téléphones. Une cliente hésite entre deux modèles pour son fils : tu lui expliques les différences, elle repart avec le bon. Ensuite, tu installes la vitrine des promos de Noël.",
      vous: "Samedi, 10 h, dans un magasin de téléphones. Une cliente hésite entre deux modèles pour son fils : vous lui expliquez les différences, elle repart avec le bon. Ensuite, vous installez la vitrine des promos de Noël.",
      enfant: "Samedi, 10 h, dans un magasin de téléphones. Une cliente hésite entre deux modèles pour son fils : votre enfant lui explique les différences, elle repart avec le bon. Ensuite, il ou elle installe la vitrine des promos de Noël.",
    },
    aussi: "un magasin de sport, de bricolage, un supermarché",
  },
  {
    code: "asms", lieu: "la maison de retraite",
    texte: {
      tu: "Dans une maison de retraite (EHPAD) de 80 résidents, tu nettoies et désinfectes les chambres, tu sers le petit-déjeuner et tu aides M. Durand à couper sa viande au repas.",
      vous: "Dans une maison de retraite (EHPAD) de 80 résidents, vous nettoyez et désinfectez les chambres, vous servez le petit-déjeuner et vous aidez M. Durand à couper sa viande au repas.",
      enfant: "Dans une maison de retraite (EHPAD) de 80 résidents, votre enfant nettoie et désinfecte les chambres, sert le petit-déjeuner et aide M. Durand à couper sa viande au repas.",
    },
    aussi: "une clinique, un foyer pour personnes handicapées",
  },
  {
    code: "gpme", lieu: "l'entreprise de cuisines",
    texte: {
      tu: "Tu es le bras droit du patron d'une entreprise de huit salariés qui pose des cuisines. Tu réponds au téléphone, tu relances un client qui n'a pas payé, tu commandes les plans de travail et tu prépares le planning de la semaine.",
      vous: "Vous êtes le bras droit du patron d'une entreprise de huit salariés qui pose des cuisines. Vous répondez au téléphone, vous relancez un client qui n'a pas payé, vous commandez les plans de travail et vous préparez le planning de la semaine.",
      enfant: "Votre enfant est le bras droit du patron d'une entreprise de huit salariés qui pose des cuisines. Il ou elle répond au téléphone, relance un client qui n'a pas payé, commande les plans de travail et prépare le planning de la semaine.",
    },
    aussi: "un garage, une agence immobilière, une entreprise du bâtiment",
  },
  {
    code: "recep", lieu: "l'accueil du camping",
    texte: {
      tu: "Juillet, à l'accueil d'un camping au bord de l'Ardèche. Une famille arrive des Pays-Bas : tu l'accueilles en anglais, tu lui donnes son emplacement et tu réponds aux avis laissés en ligne.",
      vous: "Juillet, à l'accueil d'un camping au bord de l'Ardèche. Une famille arrive des Pays-Bas : vous l'accueillez en anglais, vous lui donnez son emplacement et vous répondez aux avis laissés en ligne.",
      enfant: "Juillet, à l'accueil d'un camping au bord de l'Ardèche. Une famille arrive des Pays-Bas : votre enfant l'accueille en anglais, lui donne son emplacement et répond aux avis laissés en ligne.",
    },
    aussi: "un hôtel, un village vacances, une résidence de tourisme",
  },
  {
    code: "ndrc", lieu: "l'entreprise de panneaux solaires",
    texte: {
      tu: "Tu travailles pour une entreprise qui installe des panneaux solaires. Le matin, tu appelles des artisans et des agriculteurs du coin, et deux acceptent un rendez-vous. L'après-midi, tu vas chez l'un d'eux et tu prépares son devis.",
      vous: "Vous travaillez pour une entreprise qui installe des panneaux solaires. Le matin, vous appelez des artisans et des agriculteurs du coin, et deux acceptent un rendez-vous. L'après-midi, vous allez chez l'un d'eux et vous préparez son devis.",
      enfant: "Votre enfant travaille pour une entreprise qui installe des panneaux solaires. Le matin, il ou elle appelle des artisans et des agriculteurs du coin, et deux acceptent un rendez-vous. L'après-midi, il ou elle va chez l'un d'eux et prépare son devis.",
    },
    aussi: "la vente de matériel agricole, d'assurances, d'informatique pour les entreprises",
  },
  {
    code: "psr", lieu: "le restaurant rapide",
    texte: {
      tu: "11 h 30, dans un restaurant rapide de zone commerciale. Tu prépares les burgers et les salades à la commande, tu sers au comptoir et au drive pendant le coup de feu de midi, puis tu remets ton poste en ordre.",
      vous: "11 h 30, dans un restaurant rapide de zone commerciale. Vous préparez les burgers et les salades à la commande, vous servez au comptoir et au drive pendant le coup de feu de midi, puis vous remettez votre poste en ordre.",
      enfant: "11 h 30, dans un restaurant rapide de zone commerciale. Votre enfant prépare les burgers et les salades à la commande, sert au comptoir et au drive pendant le coup de feu de midi, puis remet son poste en ordre.",
    },
    aussi: "une cafétéria, la cuisine d'un restaurant, un restaurant d'entreprise",
  },
  {
    code: "cg", lieu: "le cabinet comptable",
    texte: {
      tu: "Dans un cabinet comptable, tu t'occupes des comptes d'une boulangerie et d'un garage. Tu enregistres leurs factures du mois, tu vérifies que tout tombe juste et tu prépares leur déclaration de TVA.",
      vous: "Dans un cabinet comptable, vous vous occupez des comptes d'une boulangerie et d'un garage. Vous enregistrez leurs factures du mois, vous vérifiez que tout tombe juste et vous préparez leur déclaration de TVA.",
      enfant: "Dans un cabinet comptable, votre enfant s'occupe des comptes d'une boulangerie et d'un garage. Il ou elle enregistre leurs factures du mois, vérifie que tout tombe juste et prépare leur déclaration de TVA.",
    },
    aussi: "le service comptable d'une entreprise ou d'une association",
  },
  {
    code: "advf", lieu: "la matinée chez Mme Martin",
    texte: {
      tu: "Tu passes la matinée chez Mme Martin, 84 ans, qui vit seule. Tu l'aides à se lever et à s'habiller, tu prépares son déjeuner, tu fais ses courses et tu prends le temps de discuter.",
      vous: "Vous passez la matinée chez Mme Martin, 84 ans, qui vit seule. Vous l'aidez à se lever et à s'habiller, vous préparez son déjeuner, vous faites ses courses et vous prenez le temps de discuter.",
      enfant: "Votre enfant passe la matinée chez Mme Martin, 84 ans, qui vit seule. Il ou elle l'aide à se lever et à s'habiller, prépare son déjeuner, fait ses courses et prend le temps de discuter.",
    },
    aussi: "la garde d'enfants à domicile, l'aide aux personnes handicapées",
  },
  {
    code: "mos", lieu: "le centre commercial",
    texte: {
      tu: "Tu es chef d'équipe sécurité dans un centre commercial. Tu organises les rondes de tes agents. Une alarme se déclenche dans la réserve : tu coordonnes la vérification, puis tu rédiges le rapport.",
      vous: "Vous êtes chef d'équipe sécurité dans un centre commercial. Vous organisez les rondes de vos agents. Une alarme se déclenche dans la réserve : vous coordonnez la vérification, puis vous rédigez le rapport.",
      enfant: "Votre enfant est chef d'équipe sécurité dans un centre commercial. Il ou elle organise les rondes des agents. Une alarme se déclenche dans la réserve : il ou elle coordonne la vérification, puis rédige le rapport.",
    },
    aussi: "un site industriel, un hôpital, un grand événement sportif",
  },
  {
    code: "amrh", lieu: "l'usine de 120 salariés",
    texte: {
      tu: "Dans une usine de 120 salariés, deux personnes commencent lundi. Tu prépares leurs contrats et leurs badges, tu organises leur accueil. L'après-midi, tu tries les candidatures pour un poste de cariste.",
      vous: "Dans une usine de 120 salariés, deux personnes commencent lundi. Vous préparez leurs contrats et leurs badges, vous organisez leur accueil. L'après-midi, vous triez les candidatures pour un poste de cariste.",
      enfant: "Dans une usine de 120 salariés, deux personnes commencent lundi. Votre enfant prépare leurs contrats et leurs badges et organise leur accueil. L'après-midi, il ou elle trie les candidatures pour un poste de cariste.",
    },
    aussi: "un hôpital, une chaîne de magasins, une mairie",
  },
  {
    code: "rqse", lieu: "l'atelier agroalimentaire",
    texte: {
      tu: "Dans une entreprise agroalimentaire, tu fais le tour de l'atelier : un salarié ne porte pas ses protections, un bac de produit n'est pas étiqueté. Tu corriges avec l'équipe et tu prépares l'audit du mois prochain.",
      vous: "Dans une entreprise agroalimentaire, vous faites le tour de l'atelier : un salarié ne porte pas ses protections, un bac de produit n'est pas étiqueté. Vous corrigez avec l'équipe et vous préparez l'audit du mois prochain.",
      enfant: "Dans une entreprise agroalimentaire, votre enfant fait le tour de l'atelier : un salarié ne porte pas ses protections, un bac de produit n'est pas étiqueté. Il ou elle corrige avec l'équipe et prépare l'audit du mois prochain.",
    },
    aussi: "un site industriel, le bâtiment, la logistique",
  },
];

/** SMIC brut mensuel au 01/12/2026, inchangé au 01/01/2027. */
export const SMIC_MENSUEL = 1897.35;

/** Minimum légal en 1re année d'apprentissage, selon l'âge (part du SMIC). */
export function salairePremiereAnnee(age: TrancheAge): number {
  const taux = age === "moins16" || age === "16-17" ? 0.27 : age === "18-20" ? 0.43 : age === "21-25" ? 0.53 : 1;
  return Math.round(SMIC_MENSUEL * taux * 100) / 100;
}

export interface Proposition {
  formation: FormationChoix;
  scene: Scene;
  reaction: Reaction;
  accessible: boolean;
}

/**
 * Formations retenues : réaction « ça me plairait » ou « pourquoi pas », dans l'ordre des scènes.
 * Aucune pondération cachée : le résultat ne dépend que des réponses et des règles d'accès.
 */
export function propositions(reactions: Record<string, Reaction>, niveau: Niveau): Proposition[] {
  return scenes
    .filter((s) => (reactions[s.code] ?? 0) > 0)
    .map((s) => {
      const formation = formationsChoix[s.code];
      return { formation, scene: s, reaction: reactions[s.code], accessible: formation.acces.includes(niveau) };
    });
}
