import type { Formation } from "@/types/formation";
import { faqLieu, candidatureParcoursup } from "@/data/faq-lieu";

export const formations: Formation[] = [
  // ============================================================
  // BTS MCO — Management Commercial Opérationnel
  // ============================================================
  {
    slug: "bts-mco",
    apprentissageIfir: true,
    code: "MCO",
    fullName: "BTS Management Commercial Opérationnel",
    shortName: "BTS MCO",
    heroTitle: "Pilote une unité commerciale. Pour de vrai.",
    heroSubtitle:
      "Le BTS MCO te forme au management d'équipe, à la gestion commerciale et à l'animation de point de vente. En alternance, tu apprends sur le terrain dès le premier jour.",
    shortDescription:
      "Manage une équipe, anime un point de vente, développe ton sens commercial. Le BTS MCO t'ouvre les portes du retail, de l'e-commerce et du management.",
    duration: "2 ans",
    level: "Bac+2 — Niveau 5",
    rncp: "RNCP38362",
    rhythm: {
      schoolDays: 2,
      companyDays: 3,
      campusDays: [0, 1], // lun-mar
      horaires: "8h-12h / 13h-17h",
      description:
        "Deux jours au campus, trois en entreprise. Toutes les semaines. Le mercredi en entreprise.\n\nCours : 8h-12h / 13h-17h.\n\nPas de semaine A, pas de semaine B. Tu t'installes dans l'équipe.",
    },
    competenceBlocks: [
      {
        title: "Développement de la relation client et vente conseil",
        competences: [
          "Assurer la veille informationnelle",
          "Réaliser des études commerciales",
          "Vendre",
          "Entretenir la relation client",
        ],
      },
      {
        title: "Animation, dynamisation de l'offre commerciale",
        competences: [
          "Élaborer et adapter en continu l'offre de produits et de services",
          "Organiser l'espace commercial",
          "Développer les performances de l'espace commercial",
          "Concevoir et mettre en place la communication commerciale",
          "Évaluer l'action commerciale",
        ],
      },
      {
        title: "Gestion opérationnelle",
        competences: [
          "Gérer les opérations courantes",
          "Prévoir et budgétiser l'activité",
          "Analyser les performances",
        ],
      },
      {
        title: "Management de l'équipe commerciale",
        competences: [
          "Organiser le travail de l'équipe commerciale",
          "Recruter des collaborateurs",
          "Animer l'équipe commerciale",
          "Évaluer les performances de l'équipe commerciale",
        ],
      },
    ],
    program: [
      {
        title: "Année 1 : les fondamentaux",
        modules: [
          { name: "Développement de la relation client et vente conseil" },
          { name: "Animation, dynamisation de l'offre commerciale" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
        ],
      },
      {
        title: "Année 2 : l'approfondissement",
        modules: [
          { name: "Gestion opérationnelle" },
          { name: "Management de l'équipe commerciale" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
          { name: "Préparation à l'examen et dossiers professionnels" },
        ],
      },
    ],
    careers: [
      {
        title: "Manageur(euse) adjoint(e)",
        description: "Tu secondes le responsable d'un magasin ou d'un espace commercial : équipe, stock, chiffre d'affaires, mise en valeur de l'offre.",
      },
      {
        title: "Second(e) de rayon",
        description: "Tu aides le chef de rayon à animer le rayon, à suivre les ventes et à organiser le travail de l'équipe.",
      },
      {
        title: "Manageur(euse) d'une unité commerciale de proximité",
        description: "Tu prends en charge une petite unité commerciale : accueil, approvisionnement, équipe et résultats.",
      },
      {
        title: "Chargé(e) de clientèle",
        description: "Tu accompagnes les clients dans leurs projets et développes un portefeuille fidèle.",
      },
      {
        title: "Vendeur(euse)-conseiller(ère) e-commerce",
        description: "Tu conseilles les clients en ligne et suis leurs commandes, du premier contact à la fidélisation.",
      },
    ],
    furtherStudies: [
      "Bachelor RQSE au CADP : un parcours en 3 ans, BTS puis titre RQSE de niveau 6 (Bac+3)",
      "Licence professionnelle Commerce, Distribution, Management",
      "Bachelor Responsable de développement commercial",
      "Licence professionnelle Management des activités commerciales",
      "École de commerce (admissions parallèles)",
      "Licence 3 Gestion / Management (sous conditions)",
    ],
    prerequisites: [
      "Baccalauréat général (toutes spécialités)",
      "Baccalauréat technologique STMG (spécialité Mercatique recommandée)",
      "Baccalauréat professionnel Métiers du commerce et de la vente ou Métiers de l'accueil",
      "Réorientation post-bac / reconversion professionnelle",
    ],
    faq: [
      {
        question: "Quel est le salaire en alternance en BTS MCO ?",
        answer:
          "La rémunération dépend de ton âge et de l'année de contrat. Un alternant de 18-20 ans perçoit 802,82\u00a0€ brut par mois en première année (43\u00a0% du SMIC) et 952,18\u00a0€ brut en deuxième année (51\u00a0% du SMIC). Pour les moins de 26 ans rémunérés sous le seuil de 50\u00a0% du SMIC, le net est très proche du brut grâce à l'exonération de cotisations salariales.",
      },
      {
        question: "Quels métiers après un BTS MCO ?",
        answer:
          "Dès l'obtention du BTS, tu peux devenir manageur adjoint, second de rayon, manageur d'une unité commerciale de proximité, chargé de clientèle ou vendeur-conseiller e-commerce. Avec de l'expérience, la fiche officielle du diplôme cite notamment chef de rayon, responsable e-commerce et manageur d'une unité commerciale.",
      },
      {
        question: "Peut-on poursuivre ses études après un BTS MCO ?",
        answer:
          "Oui. Tu peux intégrer une licence professionnelle commerce ou management, un Bachelor en école de commerce, ou préparer un titre professionnel de niveau Bac+3. Certains diplômés choisissent aussi un Master en management ou marketing.",
      },
      {
        question: "Le BTS MCO est-il difficile ?",
        answer:
          "Le BTS MCO demande de la régularité et de l'organisation, surtout en alternance. Au CADP, les promos sont limitées à 12 étudiants pour garantir un accompagnement personnalisé. Tu n'es jamais seul face à tes difficultés, et l'alternance rend la formation concrète et motivante.",
      },
      {
        question: "Comment trouver une entreprise pour l'alternance en BTS MCO ?",
        answer:
          "Au CADP, on t'accompagne activement. On organise des Alternance Dating pour te mettre en contact direct avec nos 50+ entreprises partenaires. On t'aide aussi à rédiger ton CV, ta lettre de motivation et à préparer tes entretiens.",
      },
      {
        question: "Quelle est la différence entre le BTS MCO et le BTS NDRC ?",
        answer:
          "Le BTS MCO forme au management d'une unité commerciale (magasin, rayon, e-commerce). Le BTS NDRC est orienté vers la prospection, la négociation et la vente en B2B ou B2C. Si tu veux manager un point de vente, c'est le MCO. Si tu veux prospecter et négocier, c'est le NDRC.",
      },
      {
        question: "Quel est le rythme de l'alternance en BTS MCO au CADP ?",
        answer:
          "Au CADP, le rythme est de 2 jours au campus (lundi-mardi) et 3 jours en entreprise (mercredi, jeudi, vendredi), toutes les semaines, sans alternance entre semaines A et B. Cours de 8h à 12h et de 13h à 17h. Ce format te permet de t'installer dans l'équipe tout en suivant un programme structuré au campus.",
      },
      faqLieu({
        intitule: "BTS MCO",
        phrasePropre: "Tu viens au campus deux jours par semaine, le lundi et le mardi.",
        candidature: candidatureParcoursup("BTS MCO"),
      }),
      {
        question: "Quelles entreprises recrutent des alternants en BTS MCO ?",
        answer:
          "Les grandes surfaces, enseignes de retail, magasins spécialisés, agences bancaires, concessions automobiles et sites e-commerce recherchent activement des alternants MCO. Au CADP, nos partenaires couvrent la Drôme, l'Ardèche, le Vaucluse et le Gard.",
      },
      {
        question: "Quel est le taux de réussite du BTS MCO au CADP ?",
        answer:
          "Le BTS MCO a ouvert au CADP en septembre 2026. La première promotion passera l'examen à l'été 2028. Les résultats ne sont donc pas encore disponibles. Cependant, l'accompagnement individualisé en petites promos de 12 étudiants est conçu pour maximiser tes chances de réussite.",
      },
      {
        question: "Comment s'inscrire au BTS MCO au CADP ?",
        answer:
          "L'inscription se fait en plusieurs étapes : tu formules un vœu sur Parcoursup ou tu remplis le formulaire de candidature sur notre site, tu passes un entretien de motivation, puis on t'accompagne dans la recherche d'entreprise. Les inscriptions sont ouvertes toute l'année, mais les places sont limitées à 12 par promo.",
      },
      {
        question: "Le BTS MCO est-il reconnu par l'État ?",
        answer:
          "Oui. Le BTS MCO est un diplôme national de l'enseignement supérieur, délivré par le ministère de l'Enseignement supérieur et inscrit au RNCP (niveau 5). Au CADP, tu le prépares en apprentissage, en partenariat avec le CFA IFIR (www.ifir.fr).",
      },
      {
        question: "Quels sont les prérequis pour intégrer le BTS MCO ?",
        answer:
          "Tu peux intégrer le BTS MCO avec un baccalauréat général (toutes spécialités), un bac STMG (spécialité Mercatique recommandée), un bac professionnel Métiers du commerce et de la vente ou Métiers de l'accueil. Les candidats en réorientation ou reconversion sont aussi les bienvenus.",
      },
    ],
    testimonial: {
      name: "F. D.",
      formation: "Alternant·e CADP",
      year: "Promo 2024-2026",
      quote:
        "Clairement, quitter mon ancien organisme de formation pour rejoindre ce campus a été l'une des meilleures décisions ! Merci à tous les formateurs pour votre énergie, votre patience et votre bienveillance.",
    },
    metaTitle: "BTS MCO en alternance à Pierrelatte",
    metaDescription:
      "BTS MCO en alternance à Pierrelatte, entre Drôme, Ardèche, Gard et Vaucluse : vente, animation commerciale, management. Promos de 12. Sur Parcoursup.",
  },

  // ============================================================
  // BTS NDRC — Négociation et Digitalisation de la Relation Client
  // ============================================================
  {
    slug: "bts-ndrc",
    apprentissageIfir: true,
    code: "NDRC",
    fullName: "BTS Négociation et Digitalisation de la Relation Client",
    shortName: "BTS NDRC",
    heroTitle: "Négocie, convaincs, signe. C'est ton terrain de jeu.",
    heroSubtitle:
      "Le BTS NDRC te forme à la prospection, la négociation commerciale et la relation client digitale. Tu deviens l'expert qui transforme un contact en client fidèle.",
    shortDescription:
      "Prospecte, négocie, digitalise la relation client. Le BTS NDRC fait de toi un commercial nouvelle génération, aussi à l'aise en face-à-face que derrière un écran.",
    duration: "2 ans",
    level: "Bac+2 — Niveau 5",
    rncp: "RNCP38368",
    rhythm: {
      schoolDays: 2,
      companyDays: 3,
      campusDays: [3, 4], // jeu-ven
      horaires: "8h-12h / 13h-17h",
      description:
        "Deux jours au campus, trois en entreprise. Toutes les semaines. Le mercredi en entreprise.\n\nCours : 8h-12h / 13h-17h.\n\nPas de semaine A, pas de semaine B. Tu t'installes dans l'équipe.",
    },
    competenceBlocks: [
      {
        title: "Relation client et négociation-vente",
        competences: [
          "Cibler et prospecter la clientèle",
          "Négocier et accompagner la relation client",
          "Organiser et animer un évènement commercial",
          "Exploiter et mutualiser l'information commerciale",
        ],
      },
      {
        title: "Relation client à distance et digitalisation",
        competences: [
          "Maîtriser la relation omnicanale",
          "Animer la relation client digitale",
          "Développer la relation client en e-commerce",
        ],
      },
      {
        title: "Relation client et animation de réseaux",
        competences: [
          "Implanter et promouvoir l'offre chez des distributeurs",
          "Développer et animer un réseau de partenaires",
          "Créer et animer un réseau de vente directe",
        ],
      },
    ],
    program: [
      {
        title: "Année 1 : les fondamentaux",
        modules: [
          { name: "Relation client et négociation-vente" },
          { name: "Relation client à distance et digitalisation" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
          { name: "Atelier de professionnalisation" },
        ],
      },
      {
        title: "Année 2 : l'approfondissement",
        modules: [
          { name: "Relation client et animation de réseaux" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
          { name: "Atelier de professionnalisation" },
          { name: "Préparation à l'examen et dossiers professionnels" },
        ],
      },
    ],
    careers: [
      {
        title: "Négociateur(trice) ou délégué(e) commercial(e)",
        description: "Tu prospectes de nouveaux clients, présentes l'offre et négocies les contrats.",
      },
      {
        title: "Commercial(e) terrain",
        description: "Tu vas à la rencontre des clients, présentes les solutions et négocies les contrats.",
      },
      {
        title: "Chargé(e) d'affaires ou de clientèle",
        description: "Tu gères un portefeuille de clients et construis des relations durables.",
      },
      {
        title: "Animateur(trice) commercial(e) e-commerce",
        description: "Tu animes la relation client d'un site marchand : offres, contacts, suivi et fidélisation.",
      },
      {
        title: "Conseiller(ère) commercial(e)",
        description: "Tu accueilles, conseilles et orientes les clients vers les solutions adaptées à leurs besoins.",
      },
    ],
    furtherStudies: [
      "Bachelor RQSE au CADP : un parcours en 3 ans, BTS puis titre RQSE de niveau 6 (Bac+3)",
      "Licence professionnelle Commerce, Distribution",
      "Licence professionnelle E-commerce et marketing numérique",
      "Bachelor Responsable de développement commercial",
      "École de commerce (admissions parallèles)",
      "Licence 3 en Marketing / Communication commerciale",
    ],
    prerequisites: [
      "Baccalauréat général (toutes spécialités)",
      "Baccalauréat technologique STMG",
      "Baccalauréat professionnel Métiers du commerce et de la vente ou Métiers de l'accueil",
      "Réorientation post-bac / reconversion",
    ],
    faq: [
      {
        question: "Quel est le salaire en alternance en BTS NDRC ?",
        answer:
          "La rémunération dépend de ton âge et de l'année de contrat. Un alternant de 18-20 ans perçoit 802,82\u00a0€ brut par mois en première année (43\u00a0% du SMIC) et 952,18\u00a0€ brut en deuxième année (51\u00a0% du SMIC). Pour les moins de 26 ans rémunérés sous le seuil de 50\u00a0% du SMIC, le net est très proche du brut grâce à l'exonération de cotisations salariales. Certains contrats prévoient des commissions sur les ventes, ce qui peut augmenter ta rémunération.",
      },
      {
        question: "Quels métiers après un BTS NDRC ?",
        answer:
          "Dès l'obtention du BTS : commercial terrain, négociateur, délégué commercial, chargé d'affaires ou de clientèle, technico-commercial, conseiller client à distance, animateur commercial e-commerce ou animateur réseau. Avec de l'expérience, la fiche officielle du diplôme cite notamment superviseur, responsable d'équipe, responsable e-commerce, responsable de secteur et chef de réseau.",
      },
      {
        question: "Quelle est la différence entre BTS NDRC et BTS MCO ?",
        answer:
          "Le BTS NDRC est centré sur la prospection, la négociation et la digitalisation de la relation client. Le BTS MCO forme au management d'un point de vente. Si tu veux convaincre et vendre, c'est le NDRC. Si tu veux manager une équipe commerciale, c'est le MCO.",
      },
      {
        question: "Le BTS NDRC est-il fait pour moi ?",
        answer:
          "Si tu es à l'aise à l'oral, que tu aimes convaincre et que tu n'as pas peur d'aller vers les autres, le BTS NDRC est fait pour toi. La curiosité, le goût du challenge et l'aisance relationnelle sont des atouts majeurs dans cette formation.",
      },
      {
        question: "Comment trouver une entreprise pour l'alternance en BTS NDRC ?",
        answer:
          "Le CADP organise des Alternance Dating pour te connecter avec nos entreprises partenaires. On t'accompagne aussi avec des ateliers CV, du coaching entretien et la transmission directe de ton profil à notre réseau de 50+ entreprises.",
      },
      {
        question: "Quelles entreprises recrutent des alternants en BTS NDRC ?",
        answer:
          "Les agences immobilières, assurances, banques, entreprises de services B2B, startups et cabinets de conseil recherchent des profils NDRC. Au CADP, nos partenaires couvrent la Drôme, l'Ardèche, le Vaucluse et le Gard.",
      },
      {
        question: "Peut-on faire du BTS NDRC en e-commerce ?",
        answer:
          "Oui. Le bloc « Relation client à distance et digitalisation » t'apprend à maîtriser la relation omnicanale, à animer la relation client digitale et à développer la relation client en e-commerce : des compétences directement utiles sur un site marchand.",
      },
      {
        question: "Quel est le rythme de l'alternance au CADP ?",
        answer:
          "Le rythme est de 2 jours au campus (jeudi-vendredi) et 3 jours en entreprise (lundi, mardi, mercredi), toutes les semaines, sans alternance entre semaines A et B. Cours de 8h à 12h et de 13h à 17h. Ce format te permet de négocier et vendre en conditions réelles tout en consolidant tes acquis en formation.",
      },
      faqLieu({
        intitule: "BTS NDRC",
        phrasePropre: "Tu viens au campus deux jours par semaine, le jeudi et le vendredi.",
        candidature: candidatureParcoursup("BTS NDRC"),
      }),
      {
        question: "Le BTS NDRC est-il reconnu par l'État ?",
        answer:
          "Oui, le BTS NDRC est un diplôme national inscrit au RNCP (niveau 5, Bac+2). Au CADP, tu le prépares en apprentissage, en partenariat avec le CFA IFIR (www.ifir.fr).",
      },
      {
        question: "Quel est le taux de réussite du BTS NDRC au CADP ?",
        answer:
          "La première promotion (2024-2026) a obtenu 86\u00a0% de réussite à l'examen : 6 admis sur 7 présentés. Un résultat porté par l'accompagnement individualisé en promo de 12 étudiants. Le BTS NDRC est un diplôme national, préparé au CADP en apprentissage, en partenariat avec le CFA IFIR (www.ifir.fr).",
      },
      {
        question: "Comment s'inscrire au BTS NDRC au CADP ?",
        answer:
          "Candidature sur Parcoursup ou en ligne sur notre site, entretien de motivation, puis accompagnement dans ta recherche d'entreprise. Les inscriptions sont ouvertes toute l'année, mais les places sont limitées à 12 par promo pour garantir un suivi individualisé.",
      },
    ],
    testimonial: {
      name: "Léo B.",
      formation: "BTS NDRC",
      year: "Promo 2024-2026",
      quote:
        "Je recommande fortement le campus. La vie y est parfaite, les cours sont intéressants et diversifiés, et les intervenants sont à l'écoute et nous aident énormément.",
    },
    metaTitle: "BTS NDRC en alternance à Pierrelatte",
    metaDescription:
      "BTS NDRC en alternance à Pierrelatte, entre Drôme, Ardèche, Gard et Vaucluse : négociation, vente, relation client digitale. Promos de 12. Sur Parcoursup.",
  },

  // ============================================================
  // BTS GPME — Gestion de la PME
  // ============================================================
  {
    slug: "bts-gpme",
    apprentissageIfir: true,
    code: "GPME",
    fullName: "BTS Gestion de la PME",
    shortName: "BTS GPME",
    heroTitle: "Le bras droit dont chaque PME a besoin. C'est toi.",
    heroSubtitle:
      "Le BTS GPME te forme à la relation clients et fournisseurs, à la démarche qualité, à la gestion des risques et aux ressources humaines d'une petite ou moyenne entreprise. Tu deviens le couteau suisse indispensable au dirigeant.",
    shortDescription:
      "Gère, organise, administre. Le BTS GPME te rend indispensable dans une PME : clients et fournisseurs, qualité, RH, communication. Le poste polyvalent par excellence.",
    duration: "2 ans",
    level: "Bac+2 — Niveau 5",
    rncp: "RNCP38363",
    rhythm: {
      schoolDays: 2,
      companyDays: 3,
      campusDays: [0, 1], // lun-mar
      horaires: "8h-12h / 13h-17h",
      description:
        "Deux jours au campus, trois en entreprise. Toutes les semaines. Le mercredi en entreprise.\n\nCours : 8h-12h / 13h-17h.\n\nPas de semaine A, pas de semaine B. Tu t'installes dans l'équipe.",
    },
    competenceBlocks: [
      {
        title: "Gérer la relation clients et fournisseurs de la PME",
        competences: [
          "Rechercher la clientèle par prospection ou par réponse à un appel d'offres",
          "Administrer les ventes de la PME",
          "Maintenir et développer la relation avec les clients de la PME",
          "Rechercher et choisir des fournisseurs pour la PME",
          "Suivre et contrôler les opérations d'achats de la PME",
          "Suivre les opérations commerciales en comptabilité et suivre la trésorerie",
        ],
      },
      {
        title: "Participer à la démarche qualité et à la gestion des risques de la PME",
        competences: [
          "Conduire une veille au service de la démarche qualité et de la gestion des risques",
          "Participer à la mise en place d'un travail en mode projet",
          "Contribuer à la mise en place d'une démarche qualité au sein de la PME",
          "Contribuer à la mise en place ou au renouvellement d'une certification, d'une norme ou d'un label",
          "Prévenir les risques liés à la santé, à la sécurité et aux conditions de travail",
          "Protéger les données et sensibiliser à la cybersécurité",
          "Accompagner la transition écologique dans la PME",
        ],
      },
      {
        title: "Participer au fonctionnement et au développement de la PME",
        competences: [
          "Organiser les activités de la PME avec des outils adaptés",
          "Participer au développement commercial de la PME",
          "Contribuer à la mise en œuvre de la communication stratégique de la PME",
          "Participer à l'analyse de l'activité de la PME",
          "Participer au diagnostic financier de la PME",
          "Participer à l'élaboration de tableaux de bord de la PME",
        ],
      },
      {
        title: "Contribuer à la gestion des ressources humaines de la PME",
        competences: [
          "Recruter et intégrer les salariés",
          "Prendre en charge la gestion administrative des ressources humaines et les données associées",
          "Accompagner le développement des compétences et le parcours professionnel",
          "Contribuer aux relations collectives et au dialogue social",
        ],
      },
    ],
    program: [
      {
        title: "Année 1 : les fondamentaux",
        modules: [
          { name: "Gérer la relation clients et fournisseurs de la PME" },
          { name: "Participer à la démarche qualité et à la gestion des risques de la PME" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
        ],
      },
      {
        title: "Année 2 : l'approfondissement",
        modules: [
          { name: "Participer au fonctionnement et au développement de la PME" },
          { name: "Contribuer à la gestion des ressources humaines de la PME" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
          { name: "Préparation à l'examen et dossiers professionnels" },
        ],
      },
    ],
    careers: [
      {
        title: "Assistant(e) de gestion",
        description: "Tu gères l'administratif, le commercial et le suivi des clients et des fournisseurs d'une PME au quotidien.",
      },
      {
        title: "Assistant(e) administratif(ve) et commercial(e)",
        description: "Tu suis les devis, les commandes, la facturation et les relances, en lien avec les clients et les fournisseurs.",
      },
      {
        title: "Assistant(e) qualité",
        description: "Tu participes à la démarche qualité de la PME : procédures, suivi des améliorations, préparation d'une certification ou d'un label.",
      },
      {
        title: "Assistant(e) de direction",
        description: "Tu assistes le dirigeant dans l'organisation, la communication et le suivi des projets.",
      },
      {
        title: "Coordinateur(trice) administratif(ve)",
        description: "Tu organises les dossiers administratifs de l'entreprise et fais le lien entre les services et la direction.",
      },
    ],
    furtherStudies: [
      "Bachelor RQSE au CADP : un parcours Qualité en 3 ans, BTS puis titre RQSE de niveau 6 (Bac+3), que le bloc qualité et gestion des risques du BTS GPME prépare directement",
      "Licence professionnelle Métiers de la GRH",
      "Licence professionnelle Management et gestion des organisations",
      "Bachelor Chargé de gestion et management",
      "DCG (Diplôme de Comptabilité et de Gestion) — passerelle",
      "Licence 3 Gestion / AES",
    ],
    prerequisites: [
      "Baccalauréat général (toutes spécialités)",
      "Baccalauréat technologique STMG (toutes spécialités)",
      "Baccalauréat professionnel AGOrA (Assistance à la gestion des organisations et de leurs activités)",
      "Réorientation post-bac / reconversion",
    ],
    faq: [
      {
        question: "Quel est le salaire en alternance en BTS GPME ?",
        answer:
          "La rémunération dépend de ton âge et de l'année de contrat. Un alternant de 18-20 ans perçoit 802,82\u00a0€ brut par mois en première année (43\u00a0% du SMIC) et 952,18\u00a0€ brut en deuxième année (51\u00a0% du SMIC). Pour les moins de 26 ans rémunérés sous le seuil de 50\u00a0% du SMIC, le net est très proche du brut grâce à l'exonération de cotisations salariales.",
      },
      {
        question: "Quels métiers après un BTS GPME ?",
        answer:
          "Le référentiel du diplôme cite notamment : assistant de gestion, assistant polyvalent, assistant administratif et commercial, assistant commercial, assistant achat, assistant qualité, chargé de clientèle ou d'administration des ventes, coordinateur administratif, assistant de direction et secrétaire de direction. Tu peux aussi poursuivre vers une licence pro RH, management ou comptabilité.",
      },
      {
        question: "Quelle est la différence entre BTS GPME et BTS CG ?",
        answer:
          "Le BTS GPME est polyvalent : relation clients et fournisseurs, qualité et gestion des risques, RH, communication. Le BTS CG est spécialisé en comptabilité et finance. Si tu veux toucher à tout dans une PME, c'est le GPME. Si tu veux te concentrer sur les chiffres, c'est le CG.",
      },
      {
        question: "Le BTS GPME est-il difficile ?",
        answer:
          "Le BTS GPME est accessible si tu es organisé et polyvalent. Au CADP, les promos de 12 étudiants permettent un suivi personnalisé. Les formateurs s'assurent que chaque apprenant progresse à son rythme, avec un accompagnement concret.",
      },
      {
        question: "Comment trouver une entreprise pour l'alternance en BTS GPME ?",
        answer:
          "Au CADP, on t'accompagne avec des Alternance Dating, des ateliers CV et du coaching. Notre réseau de 50+ entreprises partenaires en Drôme, Ardèche, Vaucluse et Gard est activement sollicité pour placer nos candidats.",
      },
      {
        question: "Quelles entreprises recrutent des alternants en BTS GPME ?",
        answer:
          "Les PME de tous secteurs recherchent des profils GPME : artisanat, services, commerce, industrie, BTP, cabinets comptables, associations. La polyvalence du diplôme ouvre les portes de structures très variées.",
      },
      {
        question: "Le BTS GPME permet-il de travailler en RH ?",
        answer:
          "Oui. Un bloc entier du BTS GPME porte sur les ressources humaines : recruter et intégrer les salariés, gérer l'administration du personnel, accompagner le développement des compétences, contribuer au dialogue social. C'est une bonne porte d'entrée vers les métiers RH, surtout en PME où le poste est souvent polyvalent.",
      },
      {
        question: "Quel est le rythme de l'alternance au CADP en BTS GPME ?",
        answer:
          "Le rythme est de 2 jours au campus (lundi-mardi) et 3 jours en entreprise (mercredi, jeudi, vendredi), toutes les semaines, sans alternance entre semaines A et B. Cours de 8h à 12h et de 13h à 17h. En PME, tu es rapidement impliqué dans toutes les missions de l'entreprise, ce qui accélère ta montée en compétences.",
      },
      faqLieu({
        intitule: "BTS GPME",
        phrasePropre: "Tu viens au campus deux jours par semaine, le lundi et le mardi.",
        candidature: candidatureParcoursup("BTS GPME"),
      }),
      {
        question: "Le BTS GPME change-t-il pour la rentrée 2027 ?",
        answer:
          "Oui. Un nouveau référentiel, fixé par l'arrêté du 9 octobre 2026, s'applique aux étudiants qui entrent en septembre 2027 : leur examen aura lieu en 2029. Il compte quatre blocs professionnels, dont un bloc consacré à la démarche qualité et à la gestion des risques (santé et sécurité au travail, cybersécurité, transition écologique). Les blocs présentés sur cette page sont ceux du nouveau BTS.",
      },
      {
        question: "Peut-on poursuivre ses études après un BTS GPME ?",
        answer:
          "Oui. Au CADP, tu peux enchaîner sur le Bachelor RQSE (titre de niveau 6, Bac+3) : le bloc du BTS consacré à la démarche qualité et à la gestion des risques en est une bonne préparation, pour un parcours Qualité en 3 ans. Tu peux aussi intégrer une licence professionnelle en management, RH, comptabilité ou administration, ou un Bachelor en école de commerce.",
      },
      {
        question: "Quel est le taux de réussite du BTS GPME au CADP ?",
        answer:
          "La première promotion (2024-2026) a obtenu 100\u00a0% de réussite à l'examen : 12 admis sur 12 présentés. Un résultat porté par l'accompagnement individualisé en promo de 12 étudiants. Le BTS GPME est un diplôme national, préparé au CADP en apprentissage, en partenariat avec le CFA IFIR (www.ifir.fr).",
      },
      {
        question: "Comment s'inscrire au BTS GPME au CADP ?",
        answer:
          "Formule un vœu sur Parcoursup ou remplis le formulaire de candidature sur notre site, passe un entretien de motivation, et on t'accompagne dans la recherche d'entreprise. Places limitées à 12 par promo pour un accompagnement individualisé.",
      },
    ],
    testimonial: {
      name: "Dyane R.",
      formation: "BTS GPME",
      year: "Promo 2024-2026",
      quote: "Campus à taille humaine, familial et plein d'entrain !",
    },
    metaTitle: "BTS GPME en alternance à Pierrelatte",
    metaDescription:
      "BTS GPME en alternance à Pierrelatte, entre Drôme, Ardèche, Gard et Vaucluse : gestion, qualité, RH en PME. Promos de 12. Sur Parcoursup.",
  },

  // ============================================================
  // BTS CG — Comptabilité et Gestion
  // ============================================================
  {
    slug: "bts-cg",
    apprentissageIfir: true,
    code: "CG",
    fullName: "BTS Comptabilité et Gestion",
    shortName: "BTS CG",
    heroTitle: "Les chiffres parlent. Toi, tu les fais parler.",
    heroSubtitle:
      "Le BTS CG te forme à la comptabilité, la fiscalité et la gestion financière. Tu deviens le pilier qui permet à l'entreprise de prendre les bonnes décisions.",
    shortDescription:
      "Comptabilité, fiscalité, paie, gestion financière. Le BTS CG te donne les clés pour maîtriser les chiffres et piloter la performance d'une entreprise.",
    duration: "2 ans",
    level: "Bac+2 — Niveau 5",
    rncp: "RNCP39159",
    rhythm: {
      schoolDays: 2,
      companyDays: 3,
      campusDays: [3, 4], // jeu-ven
      horaires: "8h-12h / 13h-17h",
      description:
        "Deux jours au campus, trois en entreprise. Toutes les semaines. Le mercredi en entreprise.\n\nCours : 8h-12h / 13h-17h.\n\nPas de semaine A, pas de semaine B. Tu t'installes dans l'équipe.",
    },
    competenceBlocks: [
      {
        title: "Analyse comptable, fiscale et sociale",
        competences: [
          "Comprendre le système d'information comptable et son contexte professionnel",
          "Effectuer les traitements liés aux obligations comptables, fiscales et sociales",
          "Appliquer les procédures de travail et de contrôle",
          "Utiliser une documentation de référence et justifier ses choix",
        ],
      },
      {
        title: "Pratiques comptables fiscales et sociales",
        competences: [
          "S'approprier un contexte professionnel et ses procédures",
          "Utiliser les ressources du système d'information comptable pour gagner en efficacité",
          "Expliquer et justifier les productions réalisées et la démarche suivie",
        ],
      },
      {
        title: "Analyse de gestion et analyse financière",
        competences: [
          "Calculer et analyser les coûts de revient",
          "Assurer la prévision et le suivi de l'activité, mettre en place une gestion budgétaire",
          "Élaborer des tableaux de bord opérationnels",
          "Analyser la performance, la rentabilité d'un investissement et l'équilibre financier",
          "Analyser la trésorerie, la solvabilité et les modalités de financement",
        ],
      },
      {
        title: "Organisation du système d'information comptable",
        competences: [
          "Analyser le système d'information comptable",
          "Contribuer à la performance et à la sécurisation du traitement des opérations",
          "Assurer une veille réglementaire, fiscale et sociale",
          "Rechercher et gérer les informations de l'organisation",
          "Contribuer à la qualité du système d'information",
        ],
      },
    ],
    program: [
      {
        title: "Année 1 : les fondamentaux",
        modules: [
          { name: "Analyse comptable, fiscale et sociale" },
          { name: "Pratiques comptables fiscales et sociales" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
          { name: "Mathématiques" },
        ],
      },
      {
        title: "Année 2 : l'approfondissement",
        modules: [
          { name: "Analyse de gestion et analyse financière" },
          { name: "Organisation du système d'information comptable" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
          { name: "Mathématiques" },
          { name: "Préparation à l'examen et dossiers professionnels" },
        ],
      },
    ],
    careers: [
      {
        title: "Assistant(e) comptable ou comptable unique",
        description: "Tu tiens la comptabilité courante, prépares les déclarations fiscales et participes aux travaux de fin d'exercice.",
      },
      {
        title: "Collaborateur(trice) comptable en cabinet",
        description: "Tu gères un portefeuille de clients, de la saisie comptable jusqu'à la révision des comptes.",
      },
      {
        title: "Gestionnaire de paie",
        description: "Tu établis les bulletins de salaire, gères les déclarations sociales et le suivi des absences.",
      },
      {
        title: "Assistant(e) en gestion financière et comptable",
        description: "Tu participes au suivi budgétaire, à la trésorerie et au reporting financier de l'entreprise.",
      },
      {
        title: "Assistant(e) contrôleur(euse) de gestion",
        description: "Tu analyses les coûts, construis des tableaux de bord et aides à la prise de décision.",
      },
    ],
    furtherStudies: [
      "Bachelor RQSE au CADP : un parcours en 3 ans, BTS puis titre RQSE de niveau 6 (Bac+3)",
      "DCG (Diplôme de Comptabilité et de Gestion) — voie royale, dispenses d'épreuves",
      "Licence professionnelle Métiers de la comptabilité",
      "Licence CCA (Comptabilité, Contrôle, Audit)",
      "Bachelor Comptabilité / Finance",
    ],
    prerequisites: [
      "Baccalauréat général (spécialité Mathématiques recommandée)",
      "Baccalauréat technologique STMG (spécialité Gestion-Finance recommandée)",
      "Baccalauréat professionnel AGOrA (Assistance à la gestion des organisations et de leurs activités)",
      "Réorientation post-bac / reconversion",
    ],
    faq: [
      {
        question: "Quel est le salaire en alternance en BTS CG ?",
        answer:
          "La rémunération dépend de ton âge et de l'année de contrat. Un alternant de 18-20 ans perçoit 802,82\u00a0€ brut par mois en première année (43\u00a0% du SMIC) et 952,18\u00a0€ brut en deuxième année (51\u00a0% du SMIC). Pour les moins de 26 ans rémunérés sous le seuil de 50\u00a0% du SMIC, le net est très proche du brut grâce à l'exonération de cotisations salariales.",
      },
      {
        question: "Quels métiers après un BTS CG ?",
        answer:
          "Le BTS CG mène aux métiers de la comptabilité et de la gestion : assistant comptable, comptable unique, collaborateur comptable en cabinet, gestionnaire comptable, comptable clients ou fournisseurs, gestionnaire de paie, assistant contrôleur de gestion ou assistant en gestion financière et comptable. Avec une poursuite d'études (DCG, puis DSCG), tu peux viser des postes à plus grandes responsabilités.",
      },
      {
        question: "Peut-on devenir expert-comptable avec un BTS CG ?",
        answer:
          "Le BTS CG est la première marche vers l'expertise comptable. Tu peux poursuivre en DCG (Diplôme de Comptabilité et de Gestion), puis en DSCG et enfin passer le DEC. C'est un parcours long (8 ans après le bac) mais le BTS CG en pose les bases solides.",
      },
      {
        question: "Quelle est la différence entre BTS CG et BTS GPME ?",
        answer:
          "Le BTS CG est spécialisé en comptabilité, fiscalité et gestion financière. Le BTS GPME est polyvalent : gestion, RH, commercial, administratif. Si tu veux te concentrer sur les chiffres et la compta, c'est le CG. Si tu préfères la polyvalence en PME, c'est le GPME.",
      },
      {
        question: "Le BTS CG est-il difficile ?",
        answer:
          "Le BTS CG demande de la rigueur et un goût pour les chiffres. Au CADP, les promos sont limitées à 12 étudiants pour garantir un accompagnement personnalisé. Si tu es sérieux et organisé, les formateurs s'adaptent à ton rythme pour t'amener à la réussite.",
      },
      {
        question: "Comment trouver une entreprise pour l'alternance en BTS CG ?",
        answer:
          "Au CADP, on t'accompagne activement : Alternance Dating avec nos entreprises partenaires, ateliers CV, coaching entretien. Les cabinets comptables et les services comptabilité d'entreprise recrutent beaucoup d'alternants CG.",
      },
      {
        question: "Quelles entreprises recrutent des alternants en BTS CG ?",
        answer:
          "Les cabinets d'expertise comptable, les services comptables d'entreprises (PME, ETI, grands groupes), les cabinets d'audit, les associations et les administrations. Le bassin d'emploi couvre la Drôme, l'Ardèche, le Vaucluse et le Gard.",
      },
      {
        question: "Faut-il être bon en maths pour le BTS CG ?",
        answer:
          "Il faut être à l'aise avec les chiffres, mais pas besoin d'être un génie en maths. La comptabilité, c'est surtout de la logique, de la rigueur et de la méthode. Les maths appliquées du BTS CG sont accessibles si tu travailles régulièrement.",
      },
      {
        question: "Quel est le rythme de l'alternance en BTS CG au CADP ?",
        answer:
          "Le rythme est de 2 jours au campus (jeudi-vendredi) et 3 jours en entreprise ou en cabinet (lundi, mardi, mercredi), toutes les semaines, sans alternance entre semaines A et B. Cours de 8h à 12h et de 13h à 17h. Tu vis les échéances comptables en conditions réelles : déclarations de TVA, clôtures, bilans.",
      },
      faqLieu({
        intitule: "BTS CG",
        phrasePropre: "Tu viens au campus deux jours par semaine, le jeudi et le vendredi.",
        candidature: candidatureParcoursup("BTS CG"),
      }),
      {
        question: "Quel est le taux de réussite du BTS CG au CADP ?",
        answer:
          "Le BTS CG a ouvert au CADP en septembre 2026. La première promotion passera l'examen à l'été 2028. Les résultats ne sont donc pas encore disponibles. Cependant, l'accompagnement individualisé en petites promos de 12 étudiants est conçu pour maximiser tes chances de réussite.",
      },
      {
        question: "Comment s'inscrire au BTS CG au CADP ?",
        answer:
          "Candidature sur Parcoursup ou en ligne sur notre site, entretien de motivation, puis accompagnement dans ta recherche d'entreprise. Les inscriptions sont ouvertes toute l'année, places limitées à 12 par promo.",
      },
    ],
    testimonial: {
      name: "L. L.",
      formation: "Alternant·e CADP",
      year: "Promo 2024-2026",
      quote:
        "Merci à l'ensemble de la direction pour votre gentillesse et vos compétences. Sans vous, je n'aurais jamais pu faire ce que je voulais faire à cause des établissements pas sérieux de la région.",
    },
    metaTitle: "BTS CG en alternance à Pierrelatte",
    metaDescription:
      "BTS Comptabilité et Gestion en alternance à Pierrelatte, entre Drôme, Ardèche, Gard et Vaucluse : comptabilité, fiscalité, gestion financière. Sur Parcoursup.",
  },

  // ============================================================
  // BTS MOS — Management Opérationnel de la Sécurité
  // ============================================================
  {
    slug: "bts-mos",
    apprentissageIfir: true,
    code: "MOS",
    fullName: "BTS Management Opérationnel de la Sécurité",
    shortName: "BTS MOS",
    heroTitle: "Protéger, organiser, diriger. La sécurité, c'est un métier.",
    heroSubtitle:
      "Le BTS MOS te forme au management des équipes de sécurité, à la gestion des risques et à la réglementation. Tu deviens le responsable qui sécurise les personnes et les biens.",
    shortDescription:
      "Manage des équipes de sécurité, gère les risques, pilote les opérations. Le BTS MOS te prépare aux premiers postes d'encadrement de la sécurité privée.",
    duration: "2 ans",
    level: "Bac+2 — Niveau 5",
    rncp: "RNCP41000",
    rhythm: {
      schoolDays: 2,
      companyDays: 3,
      campusDays: [0, 1], // lun-mar
      horaires: "8h-12h / 13h-17h",
      description:
        "Deux jours au campus, trois en entreprise. Toutes les semaines. Le mercredi en entreprise.\n\nCours : 8h-12h / 13h-17h.\n\nPas de semaine A, pas de semaine B. Tu t'installes dans l'équipe.",
    },
    competenceBlocks: [
      {
        title: "Préparer et mettre en œuvre une prestation de sécurité",
        competences: [
          "Prendre en compte les besoins du client",
          "Analyser les risques propres au site et à l'activité",
          "Déterminer les moyens techniques et humains nécessaires",
          "Établir une proposition de prestation et un dossier de sécurité",
          "Construire des rétro-plannings",
          "Mettre en œuvre une démarche qualité pour la prestation",
        ],
      },
      {
        title: "Manager des ressources humaines",
        competences: [
          "Recenser les ressources humaines disponibles et évaluer les besoins en compétences",
          "Répartir les missions et planifier les activités",
          "Transmettre les consignes et conduire une réunion de service",
          "Participer au recrutement et établir des contrats de travail adaptés",
          "Motiver les équipes, évaluer les salariés et gérer les conflits",
          "Analyser, prévenir et gérer les risques au travail",
        ],
      },
      {
        title: "Gérer la relation client",
        competences: [
          "Élaborer une offre commerciale et la présenter avec des arguments",
          "Mettre en place des outils de suivi de la prestation",
          "Conduire une réunion avec le client",
          "Gérer les relations avec les autres prestataires",
          "Identifier les incidents et gérer leurs conséquences",
          "Proposer des améliorations de la prestation",
        ],
      },
      {
        title: "Participer à la sécurité globale",
        competences: [
          "Identifier les risques liés au site ou à l'événement",
          "Clarifier les responsabilités et la coordination avec les services de l'État",
          "Appliquer les procédures et réglementations des partenaires institutionnels",
          "Organiser des exercices de sécurité et de sûreté",
          "Évaluer un risque ou une menace et mettre en œuvre les procédures adaptées",
          "Analyser une situation d'accident et rédiger un rapport",
        ],
      },
    ],
    program: [
      {
        title: "Année 1 : les fondamentaux",
        modules: [
          { name: "Préparer et mettre en œuvre une prestation de sécurité" },
          { name: "Manager des ressources humaines" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
        ],
      },
      {
        title: "Année 2 : l'approfondissement",
        modules: [
          { name: "Gérer la relation client" },
          { name: "Participer à la sécurité globale" },
          { name: "Culture générale et expression" },
          { name: "Langue vivante étrangère (anglais)" },
          { name: "Culture économique, juridique et managériale" },
          { name: "Préparation à l'examen et dossiers professionnels" },
        ],
      },
    ],
    careers: [
      {
        title: "Chef de site ou chef de secteur",
        description: "Tu encadres les agents d'un ou de plusieurs sites : plannings, consignes, contrôle de la prestation.",
      },
      {
        title: "Chef de site nucléaire",
        description: "Tu coordonnes la sécurité d'un site nucléaire, dans un cadre réglementaire strict.",
      },
      {
        title: "Chef d'équipe en télésurveillance ou vidéoprotection",
        description: "Tu encadres une équipe d'opérateurs et organises le traitement des alarmes et des images.",
      },
      {
        title: "Assistant(e) ou responsable d'exploitation",
        description: "Tu suis l'exploitation de plusieurs sites, les contrats clients et la qualité des prestations.",
      },
      {
        title: "Chargé(e) d'affaires en sécurité privée",
        description: "Tu développes le portefeuille clients et proposes des prestations de sécurité adaptées.",
      },
    ],
    furtherStudies: [
      "Bachelor RQSE au CADP : un parcours en 3 ans, BTS puis titre RQSE de niveau 6 (Bac+3)",
      "Licence professionnelle Sécurité des biens et des personnes",
      "Licence professionnelle Management et gestion des organisations",
      "Bachelor Responsable sécurité",
    ],
    prerequisites: [
      "Baccalauréat général ou technologique",
      "Baccalauréat professionnel Métiers de la Sécurité",
      "CQP Agent de sécurité + expérience",
      "Réorientation / reconversion",
    ],
    faq: [
      {
        question: "Quel est le salaire en alternance en BTS MOS ?",
        answer:
          "La rémunération dépend de ton âge et de l'année de contrat. Un alternant de 18-20 ans perçoit 802,82\u00a0€ brut par mois en première année (43\u00a0% du SMIC) et 952,18\u00a0€ brut en deuxième année (51\u00a0% du SMIC). Pour les moins de 26 ans rémunérés sous le seuil de 50\u00a0% du SMIC, le net est très proche du brut grâce à l'exonération de cotisations salariales. Certaines entreprises de sécurité ajoutent des primes de nuit ou de week-end.",
      },
      {
        question: "Quels métiers après un BTS MOS ?",
        answer:
          "Dès l'obtention du BTS, la fiche officielle du diplôme cite notamment : chef de site ou de secteur, chef de site nucléaire, chef d'équipe en télésurveillance ou en vidéoprotection, assistant ou responsable d'exploitation, chargé d'affaires ou de clientèle, coordinateur de sites. Avec de l'expérience : chef de service de sécurité incendie, chef ou directeur d'agence, responsable régional.",
      },
      {
        question: "Le BTS MOS donne-t-il la carte professionnelle de sécurité ?",
        answer:
          "Pas à lui seul, mais au CADP tu peux la préparer dès le début de ta formation. On te propose de passer le titre à finalité professionnelle Agent de prévention et de sécurité (TFP APS) avec un organisme partenaire habilité, avec une prise en charge par le campus sous conditions. Ce titre permet de demander au CNAPS la carte professionnelle, obligatoire pour exercer comme agent dans la sécurité privée, et on t'accompagne dans les formalités.",
      },
      {
        question: "Faut-il avoir un casier judiciaire vierge pour le BTS MOS ?",
        answer:
          "Pas forcément vierge, mais compatible avec le métier. Le CNAPS vérifie le bulletin n° 2 du casier judiciaire : une condamnation qui y figure et qui est incompatible avec l'exercice des fonctions peut entraîner un refus. Ce contrôle a lieu avant l'entrée dans une formation qui donne l'aptitude professionnelle d'agent (autorisation préalable), puis lors de la demande de carte professionnelle. Au CADP, on t'accompagne dans ces formalités.",
      },
      {
        question: "Où travaille-t-on après un BTS MOS ?",
        answer:
          "La fiche officielle du diplôme cite trois types d'employeurs : les entreprises de sécurité privée, les services internes de sécurité des grandes entreprises (grande distribution, sites industriels, sites touristiques, sites tertiaires) et les services de sécurité des administrations, des hôpitaux et des collectivités. Autour de Pierrelatte, le bassin du Tricastin réunit de nombreux sites industriels.",
      },
      {
        question: "Comment trouver une entreprise pour l'alternance en BTS MOS ?",
        answer:
          "Au CADP, on t'aide avec les Alternance Dating, les ateliers CV et notre réseau d'entreprises partenaires. Les sociétés de sécurité privée, les sites industriels et les collectivités recherchent activement des alternants MOS.",
      },
      {
        question: "Le BTS MOS est-il reconnu par l'État ?",
        answer:
          "Oui, le BTS MOS est un diplôme national inscrit au RNCP (niveau 5, Bac+2). Au CADP, tu le prépares en apprentissage, en partenariat avec le CFA IFIR (www.ifir.fr). Pour la carte professionnelle, le CADP te propose de passer le TFP Agent de prévention et de sécurité en début de formation.",
      },
      {
        question: "Peut-on poursuivre ses études après un BTS MOS ?",
        answer:
          "Oui. Tu peux intégrer une licence professionnelle sécurité des biens et des personnes, un Bachelor management de la sécurité, ou passer des certifications spécialisées (SSIAP, SST). Certains poursuivent aussi en management.",
      },
      {
        question: "Quel est le rythme de l'alternance en BTS MOS au CADP ?",
        answer:
          "Le rythme est de 2 jours au campus (lundi-mardi) et 3 jours en entreprise (mercredi, jeudi, vendredi), toutes les semaines, sans alternance entre semaines A et B. Cours de 8h à 12h et de 13h à 17h. Tu vis le quotidien opérationnel : gestion d'équipe, plannings, incidents, relation client.",
      },
      faqLieu({
        intitule: "BTS MOS",
        phrasePropre: "Tu viens au campus deux jours par semaine, le lundi et le mardi.",
        candidature: candidatureParcoursup("BTS MOS"),
      }),
      {
        question: "Quel est le taux de réussite du BTS MOS au CADP ?",
        answer:
          "La première promotion (2024-2026) a obtenu 100\u00a0% de réussite à l'examen : 6 admis sur 6 présentés. Un résultat porté par l'accompagnement individualisé en petite promo. Le BTS MOS est un diplôme national, préparé au CADP en apprentissage, en partenariat avec le CFA IFIR (www.ifir.fr).",
      },
      {
        question: "Comment s'inscrire au BTS MOS au CADP ?",
        answer:
          "Candidature sur Parcoursup ou en ligne sur notre site, entretien de motivation, puis accompagnement dans ta recherche d'entreprise. Pour passer le TFP Agent de prévention et de sécurité, il faut obtenir une autorisation préalable du CNAPS : on t'accompagne dans la démarche. Places limitées à 12 par promo.",
      },
    ],
    testimonial: {
      name: "Lucas L.",
      formation: "BTS MOS",
      year: "Promo 2024-2026",
      quote:
        "Campus agréable et convivial, tout en restant professionnel, avec des intervenants de qualité. Je recommande.",
    },
    metaTitle: "BTS MOS en alternance à Pierrelatte",
    metaDescription:
      "BTS MOS en alternance à Pierrelatte, entre Drôme, Ardèche, Gard et Vaucluse : management d'équipes de sécurité, TFP Agent de prévention et de sécurité.",
  },

  // ============================================================
  // TP ADVF — Assistant de vie aux familles
  // ============================================================
  {
    slug: "tp-advf",
    apprentissageIfir: true,
    code: "ADVF",
    fullName: "Titre Professionnel Assistant de vie aux familles",
    shortName: "TP ADVF",
    seoH1: "TP ADVF en alternance à Pierrelatte et Guilherand-Granges",
    heroTitle: "Prendre soin des autres. Le plus beau des métiers.",
    heroSubtitle:
      "Le TP ADVF vous forme à l'accompagnement des personnes âgées, des personnes en situation de handicap et des familles au quotidien. Un métier humain, concret et essentiel.",
    shortDescription:
      "Accompagnez les personnes fragiles au quotidien : aide à domicile, garde d'enfants, soutien aux personnes âgées et en situation de handicap. Le TP ADVF vous forme à un métier essentiel et porteur.",
    duration: "12 mois",
    level: "Niveau 3 (CAP/BEP)",
    rncp: "RNCP37715",
    rhythm: {
      schoolDays: 2,
      companyDays: 3,
      campusDays: [], // jours propres à chaque lieu : voir sites
      sites: [
        { city: "Pierrelatte", department: "Drôme", campusDays: [3, 4] }, // jeu-ven
        { city: "Guilherand-Granges", department: "Ardèche", campusDays: [0, 1] }, // lun-mar
      ],
      horaires: "8h-12h / 13h-16h",
      description:
        "En moyenne 2 jours par semaine au campus, hors vacances scolaires, avec des semaines sans cours : 450 heures de formation sur l'année. Le reste du temps, vous êtes en entreprise, et à temps plein pendant les vacances scolaires.\n\nLe calendrier détaillé vous est remis avant la signature du contrat.",
    },
    competenceBlocks: [
      {
        title: "CCP 1 — Entretenir le logement et le linge d'un particulier",
        competences: [
          "Établir une relation professionnelle dans le cadre d'une prestation d'entretien chez un particulier",
          "Entretenir le logement avec les techniques et les gestes professionnels appropriés",
          "Entretenir le linge avec les techniques et les gestes professionnels appropriés",
        ],
      },
      {
        title: "CCP 2 — Accompagner la personne dans ses activités essentielles du quotidien et dans ses projets",
        competences: [
          "Établir une relation professionnelle avec la personne et son entourage",
          "Prévenir les risques, mettre en place un relais et faire face aux situations d'urgence",
          "Aider la personne dans la réalisation de ses projets et à maintenir un lien social",
          "Aider la personne à faire sa toilette, à s'habiller et à se déplacer",
          "Aider la personne lors des courses, de la préparation et de la prise des repas",
          "Adapter son intervention à la personne en situation de handicap",
        ],
      },
      {
        title: "CCP 3 — Assurer le relai du parent dans la garde de l'enfant à domicile",
        competences: [
          "Définir avec le parent le cadre de l'intervention auprès de l'enfant",
          "Prévenir les risques et assurer la sécurité de l'enfant",
          "Accompagner l'enfant dans ses apprentissages de base, dans sa socialisation et lors de ses activités",
          "Mettre en œuvre les gestes et techniques professionnels lors des levers/couchers, toilette, habillage et repas",
        ],
      },
    ],
    program: [
      {
        title: "CCP 1 — Entretien du logement et du linge",
        modules: [
          { name: "Relation professionnelle dans le cadre de l'entretien chez un particulier" },
          { name: "Techniques et gestes professionnels d'entretien du logement" },
          { name: "Techniques et gestes professionnels d'entretien du linge" },
          { name: "Écogestes et produits d'entretien" },
        ],
      },
      {
        title: "CCP 2 — Accompagnement de la personne",
        modules: [
          { name: "Relation professionnelle avec la personne aidée et son entourage" },
          { name: "Prévention des risques et gestion des situations d'urgence" },
          { name: "Aide à la toilette, à l'habillage et aux déplacements" },
          { name: "Aide aux courses, préparation des repas adaptés" },
          { name: "Accompagnement de la personne en situation de handicap" },
          { name: "Maintien du lien social et de l'autonomie" },
        ],
      },
      {
        title: "CCP 3 — Garde d'enfants à domicile",
        modules: [
          { name: "Cadre de l'intervention auprès de l'enfant" },
          { name: "Sécurité de l'enfant et prévention des risques" },
          { name: "Accompagnement dans les apprentissages et la socialisation" },
          { name: "Gestes de puériculture : levers, couchers, toilette, repas" },
        ],
      },
    ],
    careers: [
      // Planchers au SMIC à temps plein (1 867,02 € brut par mois au 01/06/2026, soit 22 404 € par an).
      {
        title: "Assistant(e) de vie aux familles",
        description: "Vous accompagnez les personnes fragiles dans les gestes du quotidien : repas, toilette, courses, lien social.",
        salary: "22 400 - 24 000\u00a0€ brut/an",
      },
      {
        title: "Agent(e) à domicile",
        description: "Vous intervenez chez les personnes âgées ou en situation de handicap pour l'entretien du logement et l'accompagnement.",
        salary: "22 400 - 24 000\u00a0€ brut/an",
      },
      {
        title: "Garde d'enfants à domicile",
        description: "Vous prenez en charge les enfants au domicile des parents : repas, devoirs, activités, sécurité.",
        salary: "22 400 - 23 000\u00a0€ brut/an",
      },
      {
        title: "Auxiliaire de vie",
        description: "Vous accompagnez les personnes dépendantes dans le maintien de leur autonomie et de leur vie sociale.",
        salary: "22 400 - 25 000\u00a0€ brut/an",
      },
    ],
    furtherStudies: [
      "DEAES (Diplôme d'État d'Accompagnant Éducatif et Social)",
      "DEAS (Diplôme d'État d'Aide-Soignant), avec allègements de formation",
      "Titre professionnel ASMS (Agent de Service Médico-Social)",
      "CAP AEPE (Accompagnant Éducatif Petite Enfance)",
      "Bac pro ASSP (Accompagnement, Soins et Services à la Personne)",
    ],
    prerequisites: [
      "Aucun diplôme, aucun niveau scolaire exigé",
      "Parler français et savoir lire quelques lignes en français",
      "Jeunes et adultes en reconversion, en contrat d'apprentissage : de 16 à 29 ans, au-delà sur dérogation (sans limite d'âge avec une RQTH)",
      "Permis B et véhicule demandés par la plupart des employeurs",
    ],
    faq: [
      {
        question: "Quel diplôme obtient-on avec le TP ADVF ?",
        answer:
          "Vous obtenez un Titre Professionnel de niveau 3 (équivalent CAP/BEP) délivré par le Ministère du Travail, inscrit au RNCP. Ce titre est reconnu par les employeurs du secteur de l'aide à domicile et des services à la personne.",
      },
      {
        question: "Quel est le salaire d'un assistant de vie aux familles ?",
        answer:
          "En début de carrière, un ADVF touche environ le SMIC, soit environ 1 478\u00a0€ net par mois. Avec l'expérience et des certifications complémentaires (comme le DEAES), la rémunération peut évoluer. Le secteur offre aussi la stabilité de l'emploi.",
      },
      {
        question: "Faut-il un diplôme pour entrer en formation TP ADVF ?",
        answer:
          "Non. Aucun diplôme ni niveau scolaire n'est exigé. Il faut parler français et savoir lire quelques lignes en français, avoir au moins 16 ans, être motivé(e) par l'aide aux personnes et avoir un bon relationnel. Un entretien permet de vérifier votre projet.",
      },
      {
        question: "Le secteur de l'aide à domicile recrute-t-il ?",
        answer:
          "Oui, très fortement. Le vieillissement de la population crée une demande massive de professionnels qualifiés. Le secteur de l'aide à domicile fait partie des métiers en tension, avec des milliers de postes non pourvus chaque année en France.",
      },
      {
        question: "Combien de temps dure la formation TP ADVF ?",
        answer:
          "12 mois en alternance, avec 450 heures de formation sur l'année : en moyenne 2 jours par semaine au campus, hors vacances scolaires, avec des semaines sans cours. Les cours ont lieu de 8h à 12h et de 13h à 16h, le jeudi et le vendredi à Pierrelatte, le lundi et le mardi à Guilherand-Granges. Le reste du temps, vous êtes en entreprise, et à temps plein pendant les vacances scolaires.",
      },
      {
        question: "Où se déroule la formation TP ADVF ?",
        answer:
          "Sur deux lieux : à Pierrelatte (Drôme), au campus du CADP, 2 boulevard Frédéric Mistral, le jeudi et le vendredi ; à Guilherand-Granges (Ardèche), au C2A, antenne du CADP, le lundi et le mardi. Le programme et le titre préparé sont les mêmes.",
      },
      {
        question: "Peut-on poursuivre après un TP ADVF ?",
        answer:
          "Oui. Vous pouvez préparer le DEAES (Diplôme d'État d'Accompagnant Éducatif et Social), entrer en formation d'aide-soignant (DEAS) avec des allègements de formation, préparer un CAP AEPE pour la petite enfance, ou un bac pro ASSP. Le TP ADVF est un vrai tremplin.",
      },
      {
        question: "Le TP ADVF se fait-il en alternance ?",
        answer:
          "Oui, uniquement en contrat d'apprentissage. Vous êtes salarié(e) d'un service d'aide à domicile, d'une association, d'une entreprise de services à la personne ou d'un particulier employeur, payé(e) chaque mois, et la formation est gratuite pour vous. Le contrat d'apprentissage est ouvert de 16 à 29 ans. Au-delà, des dérogations existent, notamment pour les personnes reconnues travailleurs handicapés (RQTH), pour qui il n'y a pas de limite d'âge : nous étudions votre situation avec vous.",
      },
      {
        question: "Quelles qualités faut-il pour être ADVF ?",
        answer:
          "L'empathie, la patience, le sens de l'écoute et l'autonomie sont essentiels. Il faut aussi être physiquement apte (le métier est physique) et savoir garder son calme dans les situations délicates. La bienveillance est la qualité numéro un.",
      },
      {
        question: "Faut-il un certificat SST pour passer l'examen ADVF ?",
        answer:
          "Oui, c'est obligatoire. Pour vous présenter à l'examen du TP ADVF, vous devez détenir un certificat SST (Sauveteur Secouriste du Travail) ou APS-ASD (Acteur Prévention Secours) en cours de validité. La formation SST est intégrée au parcours au CADP.",
      },
      {
        question: "Comment se déroule l'examen du TP ADVF ?",
        answer:
          "L'examen dure 2h20 et comprend une mise en situation professionnelle (1h15), un entretien technique (50 min) et un entretien final (15 min) sur votre dossier professionnel.",
      },
      {
        question: "Comment s'inscrire au TP ADVF au CADP ?",
        answer:
          "Candidature en ligne sur notre site, entretien pour vérifier votre projet professionnel, puis accompagnement dans votre recherche d'employeur, notamment lors de nos Alternance Dating. Aucun diplôme n'est demandé.",
      },
      {
        question: "Le TP ADVF est-il reconnu par l'État ?",
        answer:
          "Oui. Le TP ADVF est un titre professionnel du Ministère du Travail (code TP-00391), inscrit au RNCP (niveau 3). À Pierrelatte comme à Guilherand-Granges, vous le préparez en apprentissage, en partenariat avec le CFA IFIR (www.ifir.fr).",
      },
    ],
    metaTitle: "TP ADVF en alternance, Pierrelatte et Guilherand",
    metaDescription:
      "Titre Professionnel ADVF en 12 mois, en apprentissage, à Pierrelatte (Drôme) et Guilherand-Granges (Ardèche). Aucun diplôme exigé, formation gratuite.",
    definition:
      "Le Titre Professionnel Assistant de vie aux familles (TP ADVF) se prépare en 12 mois, en contrat d'apprentissage, au Campus Alternance Drôme Provence (CADP) à Pierrelatte (Drôme) et dans son antenne de Guilherand-Granges (Ardèche), le C2A. C'est un titre de niveau 3 (équivalent CAP/BEP), préparé en promotions de 12 personnes maximum, avec un accompagnement individualisé (Alternance Dating, ateliers CV, coaching).",
    nextIntake: { label: "février 2027", until: "2027-02-01" },
  },
];

export function getFormationBySlug(slug: string): Formation | undefined {
  return formations.find((f) => f.slug === slug);
}
