// ============================================================
// Données du questionnaire entreprise — CADP
// Fidèle à questionnaire_entreprises_source.html
// ============================================================

export interface EntrepriseFormation {
  key: string;
  name: string;
  full: string;
  niveau: string;
  nc: number;
  duree: string;
  dm: number;
  desc: string;
  missions: string[];
  aVenir?: string; // formation annoncée : mention affichée sur le résultat
}

const A2027 = "rentrée 2027, date à venir, sous réserve d'habilitation";

export const entrepriseFormations: Record<string, EntrepriseFormation> = {
  gpme: {
    key: "gpme", name: "BTS GPME", full: "Gestion de la PME", niveau: "Bac+2", nc: 5,
    duree: "24 mois", dm: 24,
    desc: "Profil polyvalent : bras droit du dirigeant. Administration, gestion, RH, relation clients et fournisseurs.",
    missions: ["Gérer la relation clients et fournisseurs", "Assurer le suivi comptable et financier", "Participer à la gestion RH (contrats, paie, planning)", "Contribuer au développement commercial", "Organiser et planifier les activités de la PME"],
  },
  ndrc: {
    key: "ndrc", name: "BTS NDRC", full: "Négociation et Digitalisation de la Relation Client", niveau: "Bac+2", nc: 5,
    duree: "24 mois", dm: 24,
    desc: "Profil commercial terrain avec forte dimension digitale. Prospection, négociation, fidélisation.",
    missions: ["Prospecter et développer le portefeuille clients", "Négocier et conclure des ventes", "Animer la relation client digitale", "Fidéliser et développer les partenariats", "Analyser les performances commerciales"],
  },
  mco: {
    key: "mco", name: "BTS MCO", full: "Management Commercial Opérationnel", niveau: "Bac+2", nc: 5,
    duree: "24 mois", dm: 24,
    desc: "Profil manager de point de vente. Animation d'équipe, gestion de rayon, pilotage des résultats.",
    missions: ["Accueillir, conseiller et vendre", "Manager et animer l'équipe commerciale", "Gérer et mettre en valeur l'offre produits", "Analyser les indicateurs de performance", "Organiser les opérations commerciales"],
  },
  cg: {
    key: "cg", name: "BTS CG", full: "Comptabilité et Gestion", niveau: "Bac+2", nc: 5,
    duree: "24 mois", dm: 24,
    desc: "Profil comptable et gestionnaire. Saisie, déclarations fiscales, contrôle de gestion.",
    missions: ["Réaliser les opérations comptables courantes", "Établir et contrôler les déclarations fiscales", "Produire les états financiers", "Assurer le suivi de trésorerie", "Participer au contrôle de gestion"],
  },
  mos: {
    key: "mos", name: "BTS MOS", full: "Management Opérationnel de la Sécurité", niveau: "Bac+2", nc: 5,
    duree: "24 mois", dm: 24,
    desc: "Profil responsable sécurité et sûreté. Management d'équipe, gestion des risques, conformité.",
    missions: ["Manager les équipes de sécurité", "Piloter la qualité et la conformité", "Gérer les ressources humaines et le matériel", "Assurer la relation client et les reporting", "Analyser les risques et améliorer les processus"],
  },
  advf: {
    key: "advf", name: "TP ADVF", full: "Assistant(e) De Vie aux Familles", niveau: "Niveau 3 (CAP)", nc: 3,
    duree: "12 mois", dm: 12,
    desc: "Profil aide à domicile. Accompagnement personnes fragiles, garde d'enfants, entretien du cadre de vie.",
    missions: ["Accompagner les personnes dans les actes du quotidien", "Aider au maintien à domicile", "Assurer la garde et l'éveil des enfants", "Entretenir le domicile", "Préparer les repas"],
  },
  rqse: {
    key: "rqse", name: "Bachelor RQSE", full: "Responsable Qualité Sécurité Environnement", niveau: "Bac+3", nc: 6,
    duree: "12 mois", dm: 12,
    desc: "Profil pilote QSE. Conformité réglementaire, audits ISO, prévention des risques, performance d'une organisation.",
    missions: ["Conduire la veille réglementaire et normative", "Préparer et mener les audits internes et externes", "Déployer et faire vivre le système de management QSE", "Cartographier et piloter les risques (DUERP)", "Construire les indicateurs et tableaux de bord"],
  },
  amrh: {
    key: "amrh", name: "BTS AMRH", full: "Administration, Management et Ressources Humaines", niveau: "Bac+2", nc: 5,
    duree: "24 mois", dm: 24,
    desc: "Profil administratif et RH, rentrée 2027. Gestion du personnel, recrutement, organisation du travail, appui à la direction. Au campus le jeudi et le vendredi.",
    missions: ["Gérer l'administration du personnel (contrats, absences, dossiers)", "Préparer les éléments de paie", "Participer au recrutement et à l'intégration", "Organiser les plannings et la vie du service", "Assister la direction dans le suivi des projets"],
  },
  cshcr: {
    key: "cshcr", name: "CAP CSHCR", full: "Commercialisation et Services en Hôtel-Café-Restaurant", niveau: "Niveau 3 (CAP)", nc: 3,
    duree: "24 mois", dm: 24,
    desc: "Profil service en salle et accueil, accessible dès la sortie de 3e. Pour les hôtels, cafés, brasseries et restaurants.",
    missions: ["Accueillir et installer les clients", "Prendre les commandes et conseiller", "Assurer le service en salle et au bar", "Préparer la salle et les mises en place", "Encaisser et entretenir les espaces"],
    aVenir: A2027,
  },
  psr: {
    key: "psr", name: "CAP PSR", full: "Production et Service en Restaurations", niveau: "Niveau 3 (CAP)", nc: 3,
    duree: "24 mois", dm: 24,
    desc: "Profil polyvalent de restauration rapide, collective ou cafétéria, accessible dès la sortie de 3e.",
    missions: ["Préparer les produits et les plats simples", "Assembler et dresser les préparations", "Servir et vendre au comptoir ou en self", "Appliquer les règles d'hygiène et de sécurité", "Entretenir les locaux et le matériel"],
    aVenir: A2027,
  },
  recep: {
    key: "recep", name: "TP Réceptionniste", full: "Réceptionniste en hôtellerie et hôtellerie de plein air", niveau: "Niveau 4 (Bac)", nc: 4,
    duree: "12 mois", dm: 12,
    desc: "Profil accueil et réservations pour les hôtels, campings et villages vacances. Bases d'anglais.",
    missions: ["Accueillir les clients à l'arrivée et au départ", "Gérer les réservations et le planning des chambres ou emplacements", "Suivre le séjour et traiter les demandes", "Contribuer au développement commercial de l'établissement", "Suivre les avis clients et l'e-réputation"],
    aVenir: A2027,
  },
  asms: {
    key: "asms", name: "TP ASMS", full: "Agent de Service Médico-Social", niveau: "Niveau 3 (CAP)", nc: 3,
    duree: "12 mois", dm: 12,
    desc: "Profil entretien, linge et repas en EHPAD ou en établissement médico-social. Aucun diplôme exigé.",
    missions: ["Assurer le nettoyage et le bionettoyage des locaux", "Distribuer les repas et entretenir le linge", "Accompagner les résidents dans les gestes du quotidien", "Appliquer les protocoles d'hygiène", "Transmettre les informations à l'équipe soignante"],
    aVenir: A2027,
  },
};

export const entrepriseSecteurs = [
  { value: "commerce", label: "Commerce et Distribution", desc: "Magasins, grandes surfaces, boutiques, e-commerce" },
  { value: "medical", label: "Médical et médico-social", desc: "EHPAD, établissements pour personnes handicapées, structures de soins" },
  { value: "banque", label: "Banque et Assurance", desc: "Agences bancaires, courtage, mutuelles" },
  { value: "services", label: "Services aux particuliers", desc: "Aide à domicile, garde d'enfants, ménage" },
  { value: "pme", label: "PME et Gestion", desc: "Administration, comptabilité, polyvalence" },
  { value: "industrie", label: "Industrie et Qualité", desc: "Production, qualité, QHSE, sécurité" },
  { value: "btp", label: "BTP et Construction", desc: "Bâtiment, travaux publics, immobilier" },
  { value: "hotellerie", label: "Hôtellerie, restauration, tourisme", desc: "Hôtels, restaurants, campings, villages vacances" },
  { value: "transport", label: "Transport et Logistique", desc: "Transport routier, logistique, supply chain" },
  { value: "agri", label: "Agriculture et Agroalimentaire", desc: "Exploitations, coopératives, IAA" },
];

export const missionCommerciales = [
  { value: "vente", label: "Vente et conseil client", desc: "Accueil, conseil, conclusion des ventes" },
  { value: "prospection", label: "Prospection et développement", desc: "Trouver nouveaux clients, phoning, terrain" },
  { value: "negociation", label: "Négociation commerciale", desc: "Contrats, tarifs, appels d'offres" },
  { value: "digital", label: "Communication digitale", desc: "Réseaux sociaux, site web, e-commerce" },
  { value: "management", label: "Management d'équipe commerciale", desc: "Animation, encadrement, objectifs" },
];

export const missionAdministratives = [
  { value: "accueil", label: "Accueil et standard", desc: "Accueil physique/téléphonique, orientation" },
  { value: "secretariat", label: "Secrétariat et gestion documentaire", desc: "Rédaction, classement, courriers" },
  { value: "compta", label: "Comptabilité et facturation", desc: "Saisie comptable, factures, trésorerie, déclarations" },
  { value: "rh", label: "Gestion RH et paie", desc: "Contrats, plannings, paie, recrutement" },
  { value: "stock", label: "Gestion des stocks", desc: "Commandes, réception, inventaires, logistique" },
];

export const missionSpecifiques = [
  { value: "aide_personne", label: "Accompagnement de personnes", desc: "Aide quotidienne, maintien à domicile, garde enfants" },
  { value: "banque_conseil", label: "Conseil bancaire ou assurance", desc: "Produits financiers, crédit, patrimoine" },
  { value: "qhse", label: "Qualité, Sécurité, Environnement", desc: "Conformité, prévention, audits, QHSE" },
  { value: "rh_dev", label: "Développement RH et formation", desc: "GPEC, plan de formation, entretiens pro, QVT" },
  { value: "service_salle", label: "Service en salle et au bar", desc: "Accueil des clients, commandes, service" },
  { value: "cuisine", label: "Production en restauration", desc: "Préparations simples, restauration rapide ou collective" },
  { value: "reception", label: "Réception et réservations", desc: "Hôtel, camping, accueil des clients en séjour" },
  { value: "service_etab", label: "Entretien, linge et repas en établissement médico-social", desc: "Bionettoyage, repas, linge, aide aux résidents" },
];

// ============================================================
// Algorithme de scoring — fidèle à l'original
// ============================================================

export function calculateEntrepriseScores(
  secteur: string,
  missionsComm: string[],
  missionsAdmin: string[],
  missionsSpec: string[],
  niveaux: string[],
  samedi: string
): { key: string; formation: EntrepriseFormation; points: number }[] {
  const points: Record<string, number> = {};
  Object.keys(entrepriseFormations).forEach((k) => { points[k] = 0; });

  // 1. Secteur
  if (secteur === "commerce") { points.mco += 40; points.ndrc += 25; }
  else if (secteur === "medical") { points.asms += 50; points.advf += 30; }
  else if (secteur === "banque") { points.ndrc += 10; }
  else if (secteur === "services") { points.advf += 50; points.mos += 15; }
  else if (secteur === "pme") { points.gpme += 45; points.cg += 25; }
  else if (secteur === "industrie") { points.rqse += 20; points.mos += 30; points.gpme += 15; }
  else if (secteur === "btp") { points.rqse += 10; points.gpme += 30; points.mos += 20; }
  else if (secteur === "hotellerie") { points.cshcr += 40; points.psr += 35; points.recep += 35; points.mco += 10; }
  else if (secteur === "transport") { points.gpme += 25; points.mos += 25; }
  else if (secteur === "agri") { points.gpme += 35; points.cg += 20; }

  // 2. Missions commerciales
  missionsComm.forEach((v) => {
    if (v === "vente") { points.mco += 30; points.ndrc += 20; }
    else if (v === "prospection") { points.ndrc += 40; }
    else if (v === "negociation") { points.ndrc += 35; }
    else if (v === "digital") { points.ndrc += 30; points.mco += 10; }
    else if (v === "management") { points.mco += 35; points.mos += 30; }
  });

  // 3. Missions administratives
  missionsAdmin.forEach((v) => {
    if (v === "accueil") { points.gpme += 25; points.recep += 15; }
    else if (v === "secretariat") { points.gpme += 30; points.amrh += 15; }
    else if (v === "compta") { points.cg += 50; points.gpme += 15; }
    else if (v === "rh") { points.amrh += 40; points.gpme += 15; }
    else if (v === "stock") { points.mco += 20; }
  });

  // 4. Missions spécifiques
  missionsSpec.forEach((v) => {
    if (v === "aide_personne") { points.advf += 55; points.asms += 25; }
    else if (v === "qhse") { points.rqse += 55; points.mos += 10; }
    else if (v === "rh_dev") { points.amrh += 35; points.gpme += 5; }
    else if (v === "service_salle") { points.cshcr += 55; }
    else if (v === "cuisine") { points.psr += 55; }
    else if (v === "reception") { points.recep += 55; }
    else if (v === "service_etab") { points.asms += 55; }
  });

  // 5. Niveaux
  niveaux.forEach((v) => {
    if (v === "tp") {
      Object.keys(entrepriseFormations).forEach((k) => {
        if (entrepriseFormations[k].nc <= 4) points[k] += 20;
      });
    }
    else if (v === "bts") {
      Object.keys(entrepriseFormations).forEach((k) => {
        if (entrepriseFormations[k].nc === 5) points[k] += 12;
      });
    }
    else if (v === "bachelor") { points.rqse += 15; }
    else if (v === "indifferent") {
      Object.keys(entrepriseFormations).forEach((k) => { points[k] += 5; });
    }
  });

  // 6. Samedi
  if (samedi === "oui") { points.mco += 10; }

  return Object.entries(points)
    .map(([k, p]) => ({ key: k, formation: entrepriseFormations[k], points: p }))
    .filter((r) => r.points > 0)
    .sort((a, b) => b.points - a.points);
}

// Aide employeur : aide unique jusqu'au niveau 4 ; au-delà, aide exceptionnelle du décret n° 2026-168 du
// 6 mars 2026, prolongée par le décret n° 2026-1306 aux contrats qui commencent avant le 01/01/2028, 6 000 € pour un apprenti reconnu travailleur handicapé.
export function getAide(nc: number, effectif: string, rqth: boolean): number {
  if (rqth) return 6000;
  const grand = effectif === "250+";
  if (!grand) {
    if (nc <= 4) return 5000;
    if (nc === 5) return 4500;
    return 2000;
  } else {
    if (nc <= 4) return 2000;
    if (nc === 5) return 1500;
    return 750;
  }
}

// Simulateur de coût
export function simulateCost(age: number, formationType: string, effectif: string, rqth: boolean) {
  const SMIC_M = 1897.35;
  const H_AN = 1820;

  const [type, dureeStr] = formationType.split("-");
  const duree = parseInt(dureeStr);
  let nc: number;
  if (type === "tp") nc = 4;
  else if (type === "cap") nc = 3;
  else if (type === "bts") nc = 5;
  else nc = 6;

  let taux: number, tranche: string;
  if (type === "bachelor") {
    // Bachelor : remuneration sur la base de la 3e annee d'execution du contrat
    if (age < 21) { taux = 0.67; tranche = "18-20 ans"; }
    else if (age < 26) { taux = 0.78; tranche = "21-25 ans"; }
    else { taux = 1.00; tranche = "26 ans et +"; }
  } else {
    if (age < 18) { taux = 0.27; tranche = "16-17 ans"; }
    else if (age < 21) { taux = 0.43; tranche = "18-20 ans"; }
    else if (age < 26) { taux = 0.53; tranche = "21-25 ans"; }
    else { taux = 1.00; tranche = "26 ans et +"; }
  }

  const aide = getAide(nc, effectif, rqth);
  const chTaux = (effectif === "250+" || effectif === "50-249") ? 0.077 : 0.016;
  const hFormAn = type === "bts" ? 675 : type === "bachelor" ? 600 : 450; // CAP et titre pro : même base
  const hEnt = (H_AN - hFormAn) * (duree / 12);

  const brutCDI = 12.51 * hEnt;
  const chargesCDI = brutCDI * 0.25;
  const coutCDI = brutCDI + chargesCDI;

  const brutMens = SMIC_M * taux;
  const brutApp = brutMens * duree;
  const chargesApp = brutApp * chTaux;
  const coutBrut = brutApp + chargesApp;
  const coutNet = coutBrut - aide;

  const eco = coutCDI - coutNet;
  const ecoPct = coutCDI > 0 ? (eco / coutCDI * 100) : 0;

  return {
    type, tranche, taux, brutMens, aide, hEnt, hFormAn, duree,
    brutCDI, chargesCDI, coutCDI,
    brutApp, chargesApp, coutBrut, coutNet,
    eco, ecoPct,
  };
}
