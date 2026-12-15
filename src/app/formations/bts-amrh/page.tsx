import { createPageMetadata } from "@/lib/metadata";
import {
  JsonLd,
  generateCourseJsonLd,
  generateFAQJsonLd,
} from "@/lib/structured-data";
import type { Formation } from "@/types/formation";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import Accordion from "@/components/ui/Accordion";
import GratuiteBlock from "@/components/formations/GratuiteBlock";
import ResultatsBlock from "@/components/formations/ResultatsBlock";
import FormationStickyBar from "@/components/formations/FormationStickyBar";
import { candidatureUrl } from "@/lib/inscription";
import { faqLieu } from "@/data/faq-lieu";

/**
 * BTS Administration, management et ressources humaines (AMRH), rentrée 2027.
 * Référentiel : arrêté du 9 octobre 2026 (JO du 05/11/2026). Remplace le BTS SAM
 * (dernière session en 2028) ; première session d'examen en 2029. Certif Info
 * 121976. Code RNCP non trouvé au 30/11/2026 : à ajouter ici et dans
 * schema-cadp.json dès sa publication.
 * Ouvre à la place du BTS GTLA (décision de la direction du 27/11/2026).
 */
export const metadata = createPageMetadata({
  title: "BTS AMRH en alternance à Pierrelatte, rentrée 2027",
  description:
    "BTS Administration, management et ressources humaines en alternance au CADP à Pierrelatte. Rentrée 2027, cours le jeudi et le vendredi, promo de 12.",
  path: "/formations/bts-amrh",
});

const blocs = [
  {
    title: "Gérer les activités et les processus",
    text: "Tu coordonnes l'action administrative d'un service, tu facilites la gestion des données et de l'information, tu optimises les processus administratifs et tu prends en charge un dossier en responsabilité.",
  },
  {
    title: "Gérer les ressources humaines",
    text: "Tu contribues au recrutement et à l'intégration, tu participes à la gestion des emplois et des parcours professionnels, tu assures la gestion administrative du personnel et tu prépares les éléments de la paie.",
  },
  {
    title: "Communiquer au service de la performance collective",
    text: "Tu communiques dans un contexte professionnel, en travail collaboratif, dans un projet événementiel et en situation de crise, pour aider le manager à faire avancer l'équipe dans le même sens.",
  },
  {
    title: "Culture économique, juridique et managériale",
    text: "Tu comprends comment fonctionne une entreprise, ses règles de droit et ses choix de gestion. C'est la base commune à tous les BTS tertiaires.",
  },
];

const debouches = [
  "Assistant de direction",
  "Office manager",
  "Assistant de manager",
  "Assistant administratif",
  "Assistant RH",
  "Gestionnaire paie",
  "Chargé de recrutement",
  "Gestionnaire administratif",
  "Technicien administratif",
];

const faq = [
  {
    question: "Quelle différence entre le BTS AMRH et le BTS SAM ?",
    answer:
      "Le BTS Administration, management et ressources humaines, créé par l'arrêté du 9 octobre 2026, remplace le BTS Support à l'action managériale (SAM). Il garde l'assistanat de direction et la gestion administrative, et donne une place plus large aux ressources humaines : recrutement, formation, administration du personnel, paie. La première session d'examen du nouveau diplôme a lieu en 2029 : c'est celle de la promo qui entre en septembre 2027.",
  },
  {
    question: "Le BTS AMRH est-il fait pour moi ?",
    answer:
      "Oui si tu aimes organiser, que tu as le sens du contact et que tu veux travailler au cœur d'une entreprise, aux côtés de la direction ou du service RH. Le diplôme est accessible après un bac général, technologique (STMG en particulier) ou professionnel.",
  },
  {
    question: "Quels métiers après un BTS AMRH ?",
    answer:
      "Assistant de direction, office manager, assistant de manager, assistant administratif, assistant RH, gestionnaire paie, chargé de recrutement, gestionnaire ou technicien administratif, y compris dans la fonction publique. Dans le privé, ces postes se trouvent surtout dans les structures de taille importante ; dans le public, dans toutes les structures.",
  },
  {
    question: "Quel est le salaire en alternance en BTS AMRH ?",
    answer:
      "La rémunération dépend de ton âge et de l'année de contrat. Un alternant de 18-20 ans perçoit 802,82 € brut par mois en première année (43 % du SMIC) et 952,18 € brut en deuxième année (51 % du SMIC).",
  },
  {
    question: "Peut-on continuer après le BTS AMRH ?",
    answer:
      "Oui. Au CADP, tu peux enchaîner sur le Bachelor RQSE (titre de niveau 6, Bac+3) : BTS puis titre RQSE, un parcours en 3 ans vers les métiers de la qualité, de la sécurité et de l'environnement. Tu peux aussi viser une licence professionnelle ou un Bachelor en ressources humaines.",
  },
  {
    question: "Comment s'inscrire au BTS AMRH au CADP ?",
    answer:
      "Les candidatures pour la rentrée de septembre 2027 sont ouvertes sur ce site. Tu peux aussi venir aux journées portes ouvertes ou appeler le 04 75 00 34 56. Les places sont limitées à 12 par promo.",
  },
  faqLieu({
    intitule: "BTS AMRH",
    phrasePropre: "Tu viens au campus deux jours par semaine, le jeudi et le vendredi.",
    candidature: "Tu peux déjà candidater sur cadp.pro pour la rentrée de septembre 2027.",
  }),
];

const infos = [
  ["Diplôme", "BTS Administration, management et ressources humaines, diplôme d'État (remplace le BTS SAM)"],
  ["Niveau", "Bac+2 (niveau 5)"],
  ["Référentiel", "Arrêté du 9 octobre 2026, première session d'examen en 2029"],
  ["Durée", "2 ans en alternance"],
  ["Rythme", "Jeudi et vendredi au campus, lundi à mercredi en entreprise"],
  ["Coût pour l'alternant", "Gratuit, formation financée par l'OPCO de l'entreprise"],
  ["Prérequis", "Bac général, technologique ou professionnel"],
  ["Ouverture", "Rentrée de septembre 2027"],
  ["Places", "12 étudiants maximum"],
];

const formationStub = { slug: "bts-amrh" } as Formation;

export default function BTSAMRHPage() {
  return (
    <article>
      <JsonLd data={generateCourseJsonLd(formationStub)} />
      <JsonLd data={generateFAQJsonLd(faq)} />

      {/* HERO */}
      <section id="formation-hero" className="bg-navy-deep py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gold font-semibold text-sm uppercase tracking-widest mb-6">
            BTS AMRH en alternance à Pierrelatte
          </h1>

          <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
            Organiser, recruter, faire avancer l&apos;équipe.
            <br />
            Au cœur de l&apos;entreprise.
          </p>

          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-6">
            Le BTS AMRH te forme à l&apos;assistanat de direction, à la gestion administrative et aux ressources humaines. En alternance, tu apprends le métier aux côtés d&apos;un manager.
          </p>

          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold/20 border border-gold/40 rounded-full mb-8">
            <span className="size-2.5 rounded-full bg-gold animate-pulse" aria-hidden="true" />
            <span className="text-gold font-semibold text-sm">Nouveau : rentrée de septembre 2027</span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">Bac+2, niveau 5</span>
            <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">2 ans en alternance</span>
            <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">Jeudi et vendredi au campus</span>
          </div>

          <p className="text-cream/60 text-sm max-w-3xl mx-auto leading-relaxed">
            Le BTS Administration, management et ressources humaines en alternance au Campus Alternance Drôme Provence (CADP) à Pierrelatte (Drôme) est une formation Bac+2 sur 2 ans, en promos de 12 étudiants maximum. Il remplace le BTS SAM à partir de la rentrée 2027.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button href={candidatureUrl("amrh", "site_fiche_hero")} variant="gold" className="text-lg px-8 py-4">
              Je candidate
            </Button>
            <Button href="/entreprises" variant="white-outline" className="text-lg px-8 py-4">
              Espace entreprises
            </Button>
          </div>
        </div>
      </section>

      <GratuiteBlock />

      {/* LE MÉTIER */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Celui ou celle sur qui la direction et l'équipe peuvent compter.">
            Le métier en un mot
          </SectionTitle>
          <p className="text-gray-mid text-center max-w-3xl mx-auto leading-relaxed">
            Le titulaire du BTS AMRH organise le travail d&apos;un service, gère les dossiers administratifs et prend en charge une partie de la gestion du personnel : recrutement, intégration, formation, suivi des absences et de la paie. Il travaille aux côtés d&apos;un dirigeant, d&apos;un manager ou d&apos;un responsable RH, surtout dans des entreprises de taille importante, des administrations et des collectivités.
          </p>
        </div>
      </section>

      {/* COMPÉTENCES */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Les compétences que tu vas acquérir.">
            Ce que tu apprendras
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blocs.map((b) => (
              <div key={b.title} className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-gold">
                <h3 className="font-semibold text-navy-deep mb-3 text-sm">{b.title}</h3>
                <p className="text-gray-mid text-sm leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-mid text-sm text-center mt-8">
            S&apos;y ajoutent la culture générale et expression, l&apos;anglais et une seconde langue vivante.
          </p>
        </div>
      </section>

      {/* DÉBOUCHÉS */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Toutes les entreprises ont besoin d'organisation et de gestion du personnel : le métier s'exerce partout.">
            Les débouchés
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-cream rounded-lg p-5">
              <h3 className="font-semibold text-navy-deep text-sm mb-2">Assistanat de direction</h3>
              <p className="text-gray-mid text-xs">Groupes industriels du Tricastin, entreprises de taille importante, cabinets, associations</p>
            </div>
            <div className="bg-cream rounded-lg p-5">
              <h3 className="font-semibold text-navy-deep text-sm mb-2">Ressources humaines</h3>
              <p className="text-gray-mid text-xs">Services RH, agences d&apos;emploi, cabinets de recrutement et de paie</p>
            </div>
            <div className="bg-cream rounded-lg p-5">
              <h3 className="font-semibold text-navy-deep text-sm mb-2">Gestion administrative</h3>
              <p className="text-gray-mid text-xs">Entreprises privées, collectivités, établissements publics</p>
            </div>
          </div>

          <div className="bg-gold/10 border border-gold/20 rounded-xl p-6">
            <h3 className="font-semibold text-navy-deep mb-3">Postes accessibles dès le BTS</h3>
            <ul className="flex flex-wrap gap-2">
              {debouches.map((d) => (
                <li key={d} className="px-3 py-1.5 bg-white rounded-full text-sm text-navy-deep font-medium">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INFORMATIONS PRATIQUES */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle>Informations pratiques</SectionTitle>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {infos.map(([label, value], i) => (
              <div key={label} className={`flex flex-col sm:flex-row sm:items-center px-5 py-3.5 ${i % 2 === 0 ? "bg-white" : "bg-cream/30"}`}>
                <span className="font-semibold text-navy-deep text-sm sm:w-1/3">{label}</span>
                <span className="text-gray-mid text-sm sm:w-2/3">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POURSUITES D'ÉTUDES */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl text-navy-deep mb-6 text-center">Poursuites d&apos;études</h2>
          <ul className="space-y-3 max-w-md mx-auto">
            {[
              "Bachelor RQSE au CADP (titre de niveau 6) : un parcours en 3 ans, BTS puis titre RQSE",
              "Licence professionnelle ou Bachelor en ressources humaines",
              "École de commerce (admission parallèle)",
            ].map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm">
                <div className="shrink-0 mt-1 size-5 rounded-full bg-gold/10 flex items-center justify-center">
                  <svg className="size-3 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-dark">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Toutes les réponses à tes questions sur le BTS AMRH.">
            Questions fréquentes
          </SectionTitle>
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
            <Accordion items={faq} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="formation-cta" className="py-16 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 border border-gold/40 rounded-full mb-6">
            <span className="size-2 rounded-full bg-gold animate-pulse" aria-hidden="true" />
            <span className="text-gold font-semibold text-xs">Rentrée 2027</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-4">
            Intéressé par le BTS AMRH ?
          </h2>
          <p className="text-cream/70 mb-8 max-w-lg mx-auto">
            Les candidatures pour la rentrée de septembre 2027 sont ouvertes. Viens nous rencontrer aux journées portes ouvertes ou appelle-nous.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={candidatureUrl("amrh", "site_fiche")} variant="gold" className="px-8">
              Je candidate
            </Button>
            <a
              href="tel:+33475003456"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-navy-deep transition-all"
            >
              04 75 00 34 56
            </a>
          </div>
        </div>
      </section>

      <FormationStickyBar href={candidatureUrl("amrh", "site_fiche_barre")} label="Je candidate" />

      <ResultatsBlock />
    </article>
  );
}
