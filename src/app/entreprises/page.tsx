import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import Button from "@/components/ui/Button";
import CTADating from "@/components/dating/CTADating";

export const metadata = createPageMetadata({
  title: "Recrutez un alternant à Pierrelatte, du CAP au Bac+3",
  description:
    "Recrutez un alternant du CAP au Bac+3 à Pierrelatte : commerce, gestion et RH, sécurité, hôtellerie-restauration, médico-social. Formation financée par l'OPCO.",
  path: "/entreprises",
});

type Profil = {
  besoin: string;
  formation: string;
  desc: string;
  secteurs: string;
  slug: string;
  /** Formation pas encore ouverte : date d'entrée affichée sur la carte. */
  ouverture?: string;
};

// Classées par pôle : commerce ; gestion, administration, RH ; sécurité, qualité,
// environnement ; hôtellerie, restauration, tourisme ; sanitaire et social.
const profils: Profil[] = [
  {
    besoin: "un commercial",
    formation: "BTS NDRC",
    desc: "Il prospecte, négocie et développe votre portefeuille clients.",
    secteurs: "Agences, assurances, B2B, services.",
    slug: "bts-ndrc",
  },
  {
    besoin: "un manager de point de vente",
    formation: "BTS MCO",
    desc: "Il anime votre équipe, gère le rayon, pilote les ventes.",
    secteurs: "Retail, grande distribution, e-commerce.",
    slug: "bts-mco",
  },
  {
    besoin: "un assistant de direction polyvalent",
    formation: "BTS GPME",
    desc: "Il suit clients et fournisseurs, gère l'administratif et le personnel, et aide le dirigeant à piloter l'activité.",
    secteurs: "PME tous secteurs, artisans, TPE en croissance.",
    slug: "bts-gpme",
  },
  {
    besoin: "un comptable junior",
    formation: "BTS CG",
    desc: "Il tient les comptes, prépare les déclarations, assiste le DAF ou l'expert-comptable.",
    secteurs: "Cabinets comptables, PME, associations.",
    slug: "bts-cg",
  },
  {
    besoin: "un assistant RH ou un assistant de manager",
    formation: "BTS AMRH",
    desc: "Il appuie les managers (dossiers, plannings, réunions) et suit l'administration du personnel\u00a0: recrutement, formation, paie.",
    secteurs: "Toute organisation, privée ou publique, dans tous les secteurs.",
    slug: "bts-amrh",
    ouverture: "Rentrée de septembre 2027",
  },
  {
    besoin: "un chef d'équipe sécurité",
    formation: "BTS MOS",
    desc: "Il prépare les prestations de sécurité, encadre les agents et gère les incidents. Le CADP lui propose de passer sa carte professionnelle d'agent dès le début de sa formation.",
    secteurs: "Sécurité privée, sites industriels dont le Tricastin, grande distribution, hôpitaux, collectivités.",
    slug: "bts-mos",
  },
  {
    besoin: "un responsable QSE",
    formation: "Bachelor RQSE",
    desc: "Il déploie votre système de management QSE, prépare les audits et pilote la prévention des risques.",
    secteurs: "Industrie, énergie, BTP, agroalimentaire, sites du Tricastin.",
    slug: "bachelor-rqse",
  },
  {
    besoin: "un serveur ou un barman",
    formation: "CAP CSHCR",
    desc: "Il accueille et conseille les clients, assure le service en salle et au bar, réceptionne et range les marchandises.",
    secteurs: "Restaurants, cafés-brasseries, hôtels, villages vacances, campings.",
    slug: "cap-cshcr",
    ouverture: "Rentrée 2027, date à venir, sous réserve d'habilitation",
  },
  {
    besoin: "un employé polyvalent de restauration",
    formation: "CAP PSR",
    desc: "Il prépare et cuit des plats simples, conditionne les repas, sert les clients, tient la caisse et assure le nettoyage.",
    secteurs: "Restauration collective (cantines, hôpitaux, EHPAD), restauration rapide, cafétérias.",
    slug: "cap-psr",
    ouverture: "Rentrée 2027, date à venir, sous réserve d'habilitation",
  },
  {
    besoin: "un réceptionniste",
    formation: "TP Réceptionniste",
    desc: "Il accueille vos clients en français et en anglais, traite les réservations, gère arrivées et départs, tient la caisse et suit les avis en ligne.",
    secteurs: "Hôtels, campings, villages vacances, résidences de tourisme, locations saisonnières.",
    slug: "tp-receptionniste",
    ouverture: "Rentrée 2027, date à venir, sous réserve d'habilitation",
  },
  {
    besoin: "une aide à domicile",
    formation: "TP ADVF",
    desc: "Elle accompagne les personnes fragiles, garde les enfants, intervient à domicile.",
    secteurs: "Associations et entreprises d'aide à domicile, particuliers employeurs, structures d'accueil spécialisées.",
    slug: "tp-advf",
  },
  {
    besoin: "un agent de service médico-social",
    formation: "TP ASMS",
    desc: "Il assure le bionettoyage des locaux, le linge et le service des repas, et accompagne les résidents au quotidien.",
    secteurs: "EHPAD, résidences autonomie, établissements pour personnes handicapées, entreprises de propreté du secteur.",
    slug: "tp-asms",
    ouverture: "Rentrée 2027, date à venir, sous réserve d'habilitation",
  },
];

const avantages = [
  {
    title: "Vous connaissez chaque alternant qu'on vous envoie",
    text: "On ne transmet pas des CV au hasard. Nos promos font 12 étudiants : on connaît leurs forces, leurs faiblesses, leur projet. Quand on vous recommande quelqu'un, c'est parce qu'on pense que ça peut marcher.",
  },
  {
    title: "Un interlocuteur, pas un standard",
    text: "Laurent Aubret, co-directeur, est votre contact direct du premier appel jusqu'à la fin du contrat. Pas de plateforme, pas de ticket : un numéro de téléphone et quelqu'un qui décroche.",
  },
  {
    title: "On gère l'administratif avec vous",
    text: "Contrat d'apprentissage, convention de formation, transmission OPCO, aide ASP : on vous accompagne sur chaque étape. Si c'est votre premier alternant, on vous guide de A à Z.",
  },
  {
    title: "On ne disparaît pas après la signature",
    text: "Suivi pédagogique régulier, visites en entreprise, point avec le maître d'apprentissage. Si un problème se pose, vous nous appelez et on le règle ensemble.",
  },
];

export default function EntreprisesPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-navy-deep py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-4">
            Entreprises
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
            Décrivez votre besoin.
            <br />
            On vous envoie le bon profil.
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Pas besoin de connaître les diplômes. Dites-nous quel poste vous cherchez à pourvoir, on s&apos;occupe du reste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/entreprise-besoin" variant="gold" className="text-lg px-8 py-4">
              Décrire mon besoin (2 min)
            </Button>
            <a
              href="tel:+33475003456"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-navy-deep transition-all"
            >
              <span>Appeler Laurent au <span className="whitespace-nowrap">04 75 00 34 56</span></span>
            </a>
          </div>
        </div>
      </section>

      {/* BANDEAU ALTERNANCE DATING */}
      <CTADating variant="banniere" />

      {/* QUEL PROFIL */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl text-navy-deep mb-4 text-center">
            Vous cherchez…
          </h2>
          <div className="w-16 h-1 mx-auto bg-gold rounded-full mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profils.map((p) => (
              <Link key={p.slug} href={`/formations/${p.slug}`}>
                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group h-full">
                  <p className="text-navy-deep font-serif text-lg mb-1">…{p.besoin}</p>
                  <p className="text-navy-deep font-bold text-sm mb-2">{p.formation}</p>
                  {p.ouverture && (
                    <p className="text-xs font-semibold text-navy-deep bg-cream rounded px-2 py-1 mb-3 inline-block">
                      {p.ouverture}
                    </p>
                  )}
                  <p className="text-gray-mid text-sm leading-relaxed mb-3">{p.desc}</p>
                  <p className="text-xs text-gray-mid italic">{p.secteurs}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COÛT ET AIDES */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl text-navy-deep mb-4 text-center">
            Ce que ça coûte (vraiment)
          </h2>
          <div className="w-16 h-1 mx-auto bg-gold rounded-full mb-10" />

          <p className="text-gray-mid text-center mb-10 max-w-2xl mx-auto leading-relaxed">
            Pour une PME de moins de 250 salariés qui recrute un alternant en BTS de 20 ans : le coût net est d&apos;environ{" "}
            <strong className="text-navy-deep">500&nbsp;€ par mois</strong>{" "}la première année, aide de l&apos;État déduite.
            Pour un BTS, la formation est financée par votre OPCO : le CADP ne vous facture rien. Pour un Bac+3, une participation de{" "}
            750&nbsp;€ par contrat est due depuis juillet 2025.
          </p>

          {/* Tableau */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy-deep text-gold">
                  <th className="text-left px-5 py-3 font-semibold">Votre formation</th>
                  <th className="text-right px-5 py-3 font-semibold">Aide 1ère année (PME &lt; 250 sal.)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="px-5 py-4 text-gray-dark">TP ADVF, TP ASMS, CAP CSHCR, CAP PSR (niveau 3), TP Réceptionniste (niveau 4)</td>
                  <td className="px-5 py-4 text-right font-bold text-navy-deep text-lg">5 000 €</td>
                </tr>
                <tr className="bg-cream/30 border-b border-gray-100">
                  <td className="px-5 py-4 text-gray-dark">BTS MCO, NDRC, GPME, CG, MOS, AMRH (niveau 5)</td>
                  <td className="px-5 py-4 text-right font-bold text-navy-deep text-lg">4 500 €</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="px-5 py-4 text-gray-dark">Bachelor RQSE (niveau 6)</td>
                  <td className="px-5 py-4 text-right font-bold text-navy-deep text-lg">2 000 €</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 text-gray-dark">Apprenti reconnu travailleur handicapé</td>
                  <td className="px-5 py-4 text-right font-bold text-navy-deep text-lg">6 000 €</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-mid text-center italic mb-6">
            Barème de l&apos;aide exceptionnelle (BTS et Bachelor ; tous niveaux à partir de 250 salariés) maintenu pour les contrats qui commencent avant le 1er janvier 2028 : décret n°2026-168 du 6 mars 2026, prolongé par le décret n°2026-1306 du 28 décembre 2026. Montants maximum, versés chaque mois par l&apos;ASP la 1ère année du contrat.
          </p>

          <p className="text-xs text-gray-mid text-center italic mb-6">
            À noter : pour un contrat de niveau 6 ou 7, l&apos;employeur verse une participation forfaitaire de 750&nbsp;€ (depuis le 1er juillet 2025).
          </p>

          <div className="text-center mb-8">
            <Link
              href="/blog/combien-coute-un-alternant-entreprise"
              className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep text-sm transition-colors"
            >
              Voir la simulation complète du coût →
            </Link>
          </div>

          <p className="text-xs text-gray-mid text-center">
            Entreprises de 250 salariés et plus : aide de 2 000&nbsp;€ (niv. 3-4), 1 500&nbsp;€ (niv. 5) ou 750&nbsp;€ (niv. 6-7), sous condition de seuil de 5&nbsp;% de contrats en alternance.
          </p>
        </div>
      </section>

      {/* POURQUOI LE CADP */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl text-navy-deep mb-4 text-center">
            Ce qui change avec nous
          </h2>
          <div className="w-16 h-1 mx-auto bg-gold rounded-full mb-12" />

          <div className="space-y-8">
            {avantages.map((a) => (
              <div key={a.title}>
                <h3 className="font-semibold text-navy-deep mb-2">{a.title}</h3>
                <p className="text-gray-mid text-sm leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-navy-deep py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-gold mb-4">
            Essayez. Ça prend 2 minutes.
          </h2>
          <p className="text-cream/70 mb-10 max-w-lg mx-auto">
            Décrivez votre besoin via notre formulaire. On vous rappelle sous 48h avec une recommandation de profil adaptée à votre activité.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button href="/entreprise-besoin" variant="gold" className="px-8 py-4">
              Décrire mon besoin
            </Button>
            <a
              href="tel:+33475003456"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-navy-deep transition-all"
            >
              <span>Appeler Laurent au <span className="whitespace-nowrap">04 75 00 34 56</span></span>
            </a>
          </div>
          <p className="text-cream/70 text-sm">
            Ou écrivez-nous : <a href="mailto:contact@cadp.pro" className="text-gold hover:text-gold-light">contact@cadp.pro</a>
          </p>
        </div>
      </section>
    </>
  );
}
