import type { Formation } from "@/types/formation";

/**
 * Formations annoncées pour 2027, pas encore ouvertes (décision de la direction
 * du 28/11/2026). Hors du tableau `formations` : elles ne comptent ni dans le
 * nombre de formations affiché ni dans la grille de l'accueil.
 *
 * Toutes en apprentissage avec le CFA IFIR. Date d'entrée pas encore fixée
 * (décision du 14/12/2026) : ne pas en annoncer une. Rythme et jours de cours
 * pas encore fixés : la fiche n'affiche pas de semaine type. Cours au campus de
 * Pierrelatte, pratique sur les plateaux techniques d'entreprises partenaires.
 *
 * Montants de rémunération : SMIC du 01/12/2026 (1 897,35 € brut mensuel).
 * À revoir à chaque revalorisation, comme dans src/data/formations.ts.
 */

const ouverture = "rentrée 2027, date à venir, sous réserve d'habilitation";
const entree = "rentrée 2027, date à venir";
const rythmeNonFixe = {
  schoolDays: 0,
  companyDays: 0,
  campusDays: [],
  horaires: "",
  description:
    "Cours au campus de Pierrelatte et pratique sur les plateaux techniques de nos entreprises partenaires. Le rythme précis est communiqué à l'inscription.",
};

export const formationsAVenir: Formation[] = [
  {
    slug: "cap-cshcr",
    code: "CSHCR",
    candidatureCode: "cshcr",
    pole: "hotellerie-restauration-tourisme",
    apprentissageIfir: true,
    ouverture,
    entree,
    fullName: "CAP Commercialisation et services en hôtel-café-restaurant",
    shortName: "CAP CSHCR",
    seoH1: "CAP CSHCR en alternance à Pierrelatte",
    heroTitle: "Accueillir, servir, faire revenir les clients.",
    heroSubtitle:
      "Le CAP CSHCR te forme au service en salle, au bar et à l'accueil en hôtel. Un métier de contact, dans un secteur qui recrute en saison comme à l'année en Drôme provençale et en Ardèche.",
    shortDescription:
      "Service en salle, bar, accueil et étages en hôtel : le CAP CSHCR en alternance, dès la sortie de 3e. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    duration: "2 ans",
    level: "Niveau 3 (CAP)",
    rncp: "RNCP38424",
    rhythm: rythmeNonFixe,
    competenceBlocks: [
      {
        title: "Organiser les prestations en hôtel-café-restaurant",
        competences: [
          "Préparer la salle, le bar et l'office avant le service",
          "Réceptionner et ranger les marchandises",
          "Respecter les règles d'hygiène et de sécurité",
        ],
      },
      {
        title: "Accueillir, commercialiser et assurer le service",
        competences: [
          "Accueillir les clients, français et étrangers, et prendre les commandes",
          "Conseiller et vendre les plats, les boissons et les prestations de l'hôtel",
          "Servir en salle et au bar, préparer les chambres",
        ],
      },
    ],
    program: [
      {
        title: "Enseignements professionnels",
        modules: [
          { name: "Techniques de service en salle et au bar" },
          { name: "Accueil et commercialisation" },
          { name: "Service des étages en hôtellerie" },
          { name: "Hygiène, sécurité et prévention" },
        ],
      },
      {
        title: "Enseignements généraux",
        modules: [
          { name: "Français, histoire-géographie, enseignement moral et civique" },
          { name: "Mathématiques et physique-chimie" },
          { name: "Langue vivante étrangère" },
          { name: "Prévention-santé-environnement" },
        ],
      },
    ],
    careers: [
      { title: "Serveur ou serveuse en restaurant", description: "Restaurants traditionnels, brasseries, restaurants d'hôtel." },
      { title: "Employé de café-brasserie ou barman débutant", description: "Service au comptoir et en terrasse, préparation des boissons." },
      { title: "Employé d'étage", description: "Préparation des chambres et service des petits déjeuners en hôtel ou résidence de tourisme." },
    ],
    furtherStudies: [
      "TP Réceptionniste hôtellerie et hôtellerie de plein air (niveau 4) au CADP",
      "Brevet professionnel ou bac professionnel des métiers de la restauration",
      "Mention complémentaire ou certificat de spécialisation en service",
    ],
    prerequisites: [
      "Avoir terminé la classe de 3e",
      "Avoir au moins 15 ans révolus à la signature du contrat, et 29 ans au plus (pas de limite d'âge avec une RQTH)",
      "Aimer le contact avec les clients et le travail en équipe",
    ],
    faq: [
      {
        question: "Peut-on entrer en CAP CSHCR juste après la 3e ?",
        answer:
          "Oui. Le contrat d'apprentissage peut être signé dès 15 ans révolus si tu as terminé la classe de 3e. Ton représentant légal signe le contrat avec toi et reste informé tout au long de la formation.",
      },
      {
        question: "Quel est le salaire d'un apprenti en CAP CSHCR ?",
        answer:
          "La rémunération dépend de ton âge et de l'année de contrat. En première année, un apprenti de 16-17 ans perçoit au moins 512,28 € brut par mois (27 % du SMIC) et un apprenti de 18-20 ans au moins 815,86 € brut (43 % du SMIC).",
      },
      {
        question: "Où se passent les cours pratiques ?",
        answer:
          "Les cours ont lieu au campus de Pierrelatte. La pratique du service se fait sur les plateaux techniques d'entreprises partenaires du CADP, et bien sûr chez ton employeur.",
      },
      {
        question: "Combien de temps dure le CAP CSHCR ?",
        answer:
          "Deux ans en apprentissage. La durée peut être réduite à un an si tu as déjà un diplôme de niveau CAP ou plus.",
      },
      {
        question: "Quand commence la formation ?",
        answer:
          "L'ouverture est prévue à la rentrée 2027, date à venir, sous réserve d'habilitation, en apprentissage avec le CFA IFIR. Tu peux déjà candidater ou venir aux journées portes ouvertes.",
      },
    ],
    metaTitle: "CAP CSHCR en alternance à Pierrelatte, dès 2027",
    metaDescription:
      "CAP Commercialisation et services en hôtel-café-restaurant en apprentissage à Pierrelatte. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    definition:
      "Le CAP Commercialisation et services en hôtel-café-restaurant (CSHCR) en alternance au Campus Alternance Drôme Provence (CADP) à Pierrelatte (Drôme) est un diplôme d'État de niveau 3 préparé en 2 ans, accessible après la 3e. Cours au campus, pratique chez l'employeur et sur les plateaux techniques d'entreprises partenaires.",
  },
  {
    slug: "cap-psr",
    code: "PSR",
    candidatureCode: "psr",
    pole: "hotellerie-restauration-tourisme",
    apprentissageIfir: true,
    ouverture,
    entree,
    fullName: "CAP Production et service en restaurations (rapide, collective, cafétéria)",
    shortName: "CAP PSR",
    seoH1: "CAP PSR en alternance à Pierrelatte",
    heroTitle: "Préparer, servir, nourrir chaque jour des centaines de personnes.",
    heroSubtitle:
      "Le CAP PSR te forme à la production et au service en restauration rapide, collective et en cafétéria. Cantines, restaurants d'entreprise, établissements de santé : des postes partout, avec des horaires souvent réguliers.",
    shortDescription:
      "Production de plats simples et service en restauration rapide, collective et en cafétéria : le CAP PSR en alternance, dès la sortie de 3e. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    duration: "2 ans",
    level: "Niveau 3 (CAP)",
    rncp: "RNCP42120",
    rhythm: rythmeNonFixe,
    competenceBlocks: [
      {
        title: "Production alimentaire",
        competences: [
          "Réceptionner, contrôler et stocker les produits",
          "Préparer, cuire et assembler des plats simples",
          "Conditionner et remettre en température en respectant l'hygiène",
        ],
      },
      {
        title: "Service en restauration",
        competences: [
          "Mettre en place et réapprovisionner les espaces de distribution",
          "Accueillir, conseiller et servir les clients ou les convives",
          "Encaisser et entretenir les locaux et le matériel",
        ],
      },
    ],
    program: [
      {
        title: "Enseignements professionnels",
        modules: [
          { name: "Production culinaire et assemblage" },
          { name: "Distribution, vente et service" },
          { name: "Hygiène alimentaire et sécurité" },
        ],
      },
      {
        title: "Enseignements généraux",
        modules: [
          { name: "Français, histoire-géographie, enseignement moral et civique" },
          { name: "Mathématiques et physique-chimie" },
          { name: "Langue vivante étrangère" },
          { name: "Prévention-santé-environnement" },
        ],
      },
    ],
    careers: [
      { title: "Agent polyvalent de restauration", description: "Restauration collective : cantines scolaires, restaurants d'entreprise, hôpitaux, EHPAD." },
      { title: "Employé de restauration rapide", description: "Préparation et vente sur place ou à emporter." },
      { title: "Employé de cafétéria", description: "Préparation, mise en valeur des plats et service en libre-service." },
    ],
    furtherStudies: [
      "Un second CAP du secteur (cuisine ou service) en un an",
      "Brevet professionnel ou bac professionnel des métiers de la restauration",
    ],
    prerequisites: [
      "Avoir terminé la classe de 3e",
      "Avoir au moins 15 ans révolus à la signature du contrat, et 29 ans au plus (pas de limite d'âge avec une RQTH)",
      "Être organisé et à l'aise avec le travail en équipe",
    ],
    faq: [
      {
        question: "Quelle différence entre le CAP PSR et le CAP CSHCR ?",
        answer:
          "Le CAP PSR prépare à la production de plats simples et au service en restauration rapide, collective ou en cafétéria. Le CAP CSHCR prépare au service en salle, au bar et à l'accueil en hôtel et en restaurant traditionnel.",
      },
      {
        question: "Quel est le salaire d'un apprenti en CAP PSR ?",
        answer:
          "En première année, un apprenti de 16-17 ans perçoit au moins 512,28 € brut par mois (27 % du SMIC) et un apprenti de 18-20 ans au moins 815,86 € brut (43 % du SMIC). Le montant augmente chaque année de contrat.",
      },
      {
        question: "Où se passent les cours pratiques ?",
        answer:
          "Au campus de Pierrelatte pour les cours, et sur les plateaux techniques d'entreprises partenaires du CADP pour la production et le service, en plus du travail chez ton employeur.",
      },
      {
        question: "Quand commence la formation ?",
        answer:
          "L'ouverture est prévue à la rentrée 2027, date à venir, sous réserve d'habilitation, en apprentissage avec le CFA IFIR. Tu peux déjà candidater.",
      },
    ],
    metaTitle: "CAP PSR en alternance à Pierrelatte, dès 2027",
    metaDescription:
      "CAP Production et service en restaurations en apprentissage au CADP à Pierrelatte. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    definition:
      "Le CAP Production et service en restaurations (PSR) en alternance au Campus Alternance Drôme Provence (CADP) à Pierrelatte (Drôme) est un diplôme d'État de niveau 3 préparé en 2 ans, accessible après la 3e. Cours au campus, pratique chez l'employeur et sur les plateaux techniques d'entreprises partenaires.",
  },
  {
    slug: "tp-receptionniste",
    code: "Réceptionniste",
    candidatureCode: "recep",
    pole: "hotellerie-restauration-tourisme",
    apprentissageIfir: true,
    ouverture,
    entree,
    fullName: "Titre professionnel Réceptionniste hôtellerie et hôtellerie de plein air",
    shortName: "TP Réceptionniste",
    seoH1: "TP Réceptionniste en alternance à Pierrelatte",
    heroTitle: "Le premier visage que voient les clients.",
    heroSubtitle:
      "Le TP Réceptionniste vous forme à l'accueil et au suivi des clients d'un hôtel, d'un camping ou d'un village vacances, y compris en anglais. Un métier clé du tourisme, en Drôme provençale comme en Ardèche.",
    shortDescription:
      "Accueil, réservations, suivi des séjours et de l'activité en hôtel ou camping : le titre professionnel de niveau 4 en alternance. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    duration: "12 mois",
    level: "Niveau 4 (Bac)",
    rncp: "RNCP38870",
    rhythm: rythmeNonFixe,
    competenceBlocks: [
      {
        title: "CCP 1 : Assurer les opérations relatives au séjour des clients",
        competences: [
          "Accueillir, informer et conseiller les clients, y compris en anglais",
          "Traiter les demandes de réservation",
          "Gérer les arrivées, le suivi du séjour et les départs",
        ],
      },
      {
        title: "CCP 2 : Assurer les opérations relatives au suivi de l'activité de l'établissement touristique",
        competences: [
          "Suivre l'activité de la journée, contrôler les comptes des clients et clôturer la caisse",
          "Contribuer au développement commercial de l'établissement",
          "Contribuer au suivi des avis clients et de l'e-réputation",
        ],
      },
    ],
    program: [
      {
        title: "Programme",
        modules: [
          { name: "Accueil, réservation et suivi du séjour" },
          { name: "Anglais professionnel du tourisme" },
          { name: "Logiciels de gestion hôtelière" },
          { name: "Facturation, clôture et suivi de l'activité" },
          { name: "Développement commercial et e-réputation" },
        ],
      },
    ],
    careers: [
      { title: "Réceptionniste en hôtel", description: "Hôtels, résidences de tourisme et résidences hôtelières." },
      { title: "Réceptionniste de camping ou de village vacances", description: "Hôtellerie de plein air, très présente en Ardèche et en Drôme provençale." },
      { title: "Réceptionniste de nuit", description: "Accueil de nuit et clôture de la journée (night audit)." },
    ],
    furtherStudies: [
      "BTS du tourisme ou de l'hôtellerie, selon le dossier",
      "Évolution vers un poste de chef de réception ou d'assistant de direction en hôtellerie",
    ],
    prerequisites: [
      "Niveau 3 (CAP ou équivalent) conseillé",
      "Bases d'anglais",
      "Apprentissage de 16 à 29 ans révolus ; pas de limite d'âge avec une RQTH",
    ],
    faq: [
      {
        question: "Faut-il le bac pour le TP Réceptionniste ?",
        answer:
          "Non. Le titre est de niveau 4, équivalent au bac. Un niveau CAP est conseillé, ainsi que des bases d'anglais, que la formation renforce.",
      },
      {
        question: "Le TP Réceptionniste convient-il à une reconversion ?",
        answer:
          "Oui. Le titre se prépare en 12 mois et s'adresse aussi aux adultes. En apprentissage, la limite est de 29 ans révolus, sans limite d'âge avec une RQTH. Au-delà, contactez-nous : nous étudions votre situation.",
      },
      {
        question: "Quel salaire pendant la formation ?",
        answer:
          "En apprentissage, la rémunération dépend de l'âge : au moins 815,86 € brut par mois de 18 à 20 ans en première année (43 % du SMIC), et au moins le SMIC, soit 1 897,35 € brut, à partir de 26 ans.",
      },
      {
        question: "Quand commence la formation ?",
        answer:
          "L'ouverture est prévue à la rentrée 2027, date à venir, sous réserve d'habilitation, en apprentissage avec le CFA IFIR, qui a l'agrément pour organiser l'examen du titre.",
      },
    ],
    metaTitle: "TP Réceptionniste en alternance à Pierrelatte",
    metaDescription:
      "Titre pro Réceptionniste hôtellerie et plein air (niveau 4) en apprentissage à Pierrelatte. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    definition:
      "Le titre professionnel Réceptionniste hôtellerie et hôtellerie de plein air en alternance au Campus Alternance Drôme Provence (CADP) à Pierrelatte (Drôme) est une certification du ministère du Travail de niveau 4, préparée en 12 mois. Il s'adresse aux jeunes comme aux adultes en reconversion.",
  },
  {
    slug: "tp-asms",
    code: "ASMS",
    candidatureCode: "asms",
    pole: "sanitaire-social",
    apprentissageIfir: true,
    ouverture,
    entree,
    fullName: "Titre professionnel Agent de service médico-social",
    shortName: "TP ASMS",
    seoH1: "TP ASMS en alternance à Pierrelatte",
    heroTitle: "Un rôle essentiel auprès des résidents.",
    heroSubtitle:
      "Le TP ASMS vous forme au nettoyage et au bionettoyage des locaux, au service du linge et des repas, et à l'accompagnement des résidents au quotidien, en EHPAD comme en établissement pour personnes handicapées.",
    shortDescription:
      "Bionettoyage, linge et repas, accompagnement des résidents en EHPAD ou établissement médico-social : le titre de niveau 3 en alternance. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    duration: "12 mois",
    level: "Niveau 3 (CAP/BEP)",
    rncp: "RNCP41365",
    rhythm: rythmeNonFixe,
    competenceBlocks: [
      {
        title: "CCP 1 : Réaliser le nettoyage et le bionettoyage des locaux en s'adaptant à la présence des résidents",
        competences: [
          "Nettoyer les locaux et les sanitaires communs selon les modes opératoires",
          "Appliquer les protocoles de bionettoyage et de prévention des infections",
          "Assurer la traçabilité de ses interventions",
        ],
      },
      {
        title: "CCP 2 : Contribuer aux prestations du service hôtelier (linge et repas des résidents)",
        competences: [
          "Participer au service du linge des résidents et de l'établissement",
          "Contribuer au service des repas en chambre ou en salle à manger",
          "Respecter les standards de qualité de l'établissement",
        ],
      },
      {
        title: "CCP 3 : Contribuer à l'accompagnement du résident dans sa vie quotidienne, en tenant compte de son projet personnalisé",
        competences: [
          "Communiquer avec le résident de manière adaptée et bienveillante",
          "Aider le résident dans ses déplacements et ses repas, selon les consignes de l'équipe soignante",
          "Transmettre ses observations à l'équipe",
        ],
      },
    ],
    program: [
      {
        title: "Programme",
        modules: [
          { name: "Hygiène, bionettoyage et prévention des infections" },
          { name: "Service du linge et des repas" },
          { name: "Communication avec les résidents et l'équipe" },
          { name: "Gestes et postures, prévention des risques professionnels" },
        ],
      },
    ],
    careers: [
      { title: "Agent de service en hébergement pour personnes âgées", description: "EHPAD, EHPA, résidences autonomie, petites unités de vie." },
      { title: "Agent de service hospitalier qualifié", description: "En appui de l'équipe soignante, dans le respect de sa fiche de poste." },
      { title: "Agent de service en établissement pour personnes handicapées", description: "Foyers et maisons d'accueil spécialisées." },
    ],
    furtherStudies: [
      "TP Assistant de vie aux familles (ADVF) au CADP",
      "Formations d'aide-soignant ou d'accompagnant éducatif et social, selon le projet",
    ],
    prerequisites: [
      "Aucun diplôme exigé",
      "Sens du contact et du respect des personnes âgées ou fragiles",
      "Apprentissage de 16 à 29 ans révolus ; pas de limite d'âge avec une RQTH",
    ],
    faq: [
      {
        question: "Quelle différence entre le TP ASMS et le TP ADVF ?",
        answer:
          "L'agent de service médico-social travaille en établissement (EHPAD, structure pour personnes handicapées) : entretien des locaux, linge, repas, aide au quotidien. L'assistant de vie aux familles intervient surtout au domicile des personnes. Les deux titres sont de niveau 3.",
      },
      {
        question: "Le TP ASMS est-il accessible en reconversion ?",
        answer:
          "Oui, aucun diplôme n'est exigé et le titre se prépare en 12 mois. En apprentissage, la limite est de 29 ans révolus, sans limite d'âge avec une RQTH. Au-delà, contactez-nous pour étudier votre situation.",
      },
      {
        question: "Quel salaire pendant la formation ?",
        answer:
          "En apprentissage, au moins 815,86 € brut par mois de 18 à 20 ans en première année (43 % du SMIC), et au moins le SMIC, soit 1 897,35 € brut, à partir de 26 ans.",
      },
      {
        question: "Quand commence la formation ?",
        answer:
          "L'ouverture est prévue à la rentrée 2027, date à venir, sous réserve d'habilitation, en apprentissage avec le CFA IFIR, qui a l'agrément pour organiser l'examen du titre.",
      },
    ],
    metaTitle: "TP ASMS en alternance à Pierrelatte, dès 2027",
    metaDescription:
      "Titre professionnel Agent de service médico-social en apprentissage au CADP à Pierrelatte. Rentrée 2027, date à venir, sous réserve d'habilitation.",
    definition:
      "Le titre professionnel Agent de service médico-social (ASMS) en alternance au Campus Alternance Drôme Provence (CADP) à Pierrelatte (Drôme) est une certification du ministère du Travail de niveau 3, préparée en 12 mois, sans diplôme exigé. Il mène aux postes d'agent de service en EHPAD et en établissement médico-social.",
  },
];

export function getFormationAVenir(slug: string): Formation | undefined {
  return formationsAVenir.find((f) => f.slug === slug);
}
