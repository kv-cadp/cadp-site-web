import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, generateBreadcrumbJsonLd, generateFAQJsonLd } from "@/lib/structured-data";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata = createPageMetadata({
  title: "Reconversion : se former en alternance à Pierrelatte",
  description:
    "Changer de métier en alternance au CADP : titres en 12 mois, salaire au SMIC dès 26 ans en apprentissage, sans limite d'âge avec une RQTH.",
  path: "/reconversion",
});

/**
 * Règles vérifiées le 28/11/2026 (service-public, France Travail). La Pro-A ne
 * peut plus être conclue depuis 2026 : la « période de reconversion » la
 * remplace depuis le 01/02/2026. SMIC du 01/12/2026 : 1 897,35 € brut.
 */
const formationsCourtes = [
  { href: "/formations/tp-advf", label: "TP ADVF", detail: "Assistant de vie aux familles, 12 mois, sans diplôme exigé" },
  { href: "/formations/tp-asms", label: "TP ASMS", detail: "Agent de service médico-social, 12 mois, rentrée 2027, date à venir, sous réserve d'habilitation" },
  { href: "/formations/tp-receptionniste", label: "TP Réceptionniste", detail: "Hôtellerie et hôtellerie de plein air, 12 mois, rentrée 2027, date à venir, sous réserve d'habilitation" },
  { href: "/formations/bachelor-rqse", label: "Bachelor RQSE", detail: "Qualité, sécurité, environnement, 12 mois après un Bac+2" },
];

const faq = [
  {
    question: "Jusqu'à quel âge peut-on faire un apprentissage ?",
    answer:
      "Jusqu'à 29 ans révolus en règle générale. Il n'y a pas de limite d'âge pour une personne qui a une reconnaissance de la qualité de travailleur handicapé (RQTH), et d'autres exceptions existent. Appelez-nous pour étudier votre situation.",
  },
  {
    question: "Quel salaire en apprentissage après 26 ans ?",
    answer:
      "À partir de 26 ans, l'apprenti perçoit au moins le SMIC, soit 1 897,35 € brut par mois, ou le salaire minimal de sa convention collective s'il est plus élevé.",
  },
  {
    question: "J'ai plus de 29 ans, quelles solutions ?",
    answer:
      "Selon votre situation, d'autres dispositifs existent : le contrat de professionnalisation, ouvert notamment aux demandeurs d'emploi de 26 ans et plus, ou la période de reconversion pour les salariés, qui remplace la Pro-A depuis le 1er février 2026. Nous vous orientons vers celui qui vous correspond.",
  },
  {
    question: "Faut-il un diplôme pour se reconvertir au CADP ?",
    answer:
      "Pas toujours. Le TP ADVF et le TP ASMS n'exigent aucun diplôme. Les BTS demandent le bac, et le Bachelor RQSE un Bac+2 ou un bac avec 3 ans d'expérience professionnelle.",
  },
  {
    question: "Le CADP m'aide-t-il à trouver un employeur ?",
    answer:
      "Oui. Nous présentons votre profil aux entreprises partenaires, nous organisons des Alternance Dating et nous vous préparons aux entretiens. Votre expérience passée est un atout pour les employeurs.",
  },
];

export default function ReconversionPage() {
  return (
    <article>
      <JsonLd data={generateBreadcrumbJsonLd([{ name: "Reconversion", path: "/reconversion" }])} />
      <JsonLd data={generateFAQJsonLd(faq)} />

      <section className="bg-navy-deep py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gold font-semibold text-sm uppercase tracking-widest mb-6">
            Reconversion en alternance à Pierrelatte
          </h1>
          <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
            Changer de métier sans perdre votre salaire.
          </p>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
            L&apos;alternance n&apos;est pas réservée aux jeunes. Vous vous formez à un nouveau métier, vous êtes salarié pendant la formation et vous repartez avec un diplôme ou un titre reconnu par l&apos;État.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ["Un salaire", "En apprentissage, au moins le SMIC à partir de 26 ans, soit 1 897,35 € brut par mois."],
            ["Une formation gratuite", "Financée par l'OPCO de l'entreprise qui vous emploie : rien à payer."],
            ["Un diplôme reconnu", "BTS, Bachelor ou titre professionnel du ministère du Travail, enregistrés au RNCP."],
          ].map(([titre, texte]) => (
            <div key={titre} className="bg-cream rounded-xl p-6 border-t-4 border-gold">
              <h2 className="font-serif text-xl text-navy-deep mb-2">{titre}</h2>
              <p className="text-gray-mid text-sm leading-relaxed">{texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Des formations en 12 mois, pensées aussi pour les adultes.">
            Les formations courtes
          </SectionTitle>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formationsCourtes.map((f) => (
              <li key={f.href}>
                <Link href={f.href} className="block h-full bg-white rounded-xl p-5 shadow-sm border-l-4 border-gold hover:shadow-md transition-shadow">
                  <span className="block font-semibold text-navy-deep">{f.label}</span>
                  <span className="block text-gray-mid text-sm mt-1">{f.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-gray-mid text-sm mt-6 text-center">
            Les BTS, en 2 ans, sont aussi ouverts aux adultes titulaires du bac.{" "}
            <Link href="/formations" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Toutes les formations
            </Link>
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle>Questions fréquentes</SectionTitle>
          <dl className="space-y-6">
            {faq.map((q) => (
              <div key={q.question}>
                <dt className="font-semibold text-navy-deep mb-1">{q.question}</dt>
                <dd className="text-gray-mid leading-relaxed">{q.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="text-gray-mid text-sm mt-8">
            Vous êtes en situation de handicap ?{" "}
            <Link href="/handicap" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Votre parcours peut être aménagé
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-4">Votre projet de reconversion</h2>
          <p className="text-cream/70 mb-8 max-w-lg mx-auto">Racontez-nous votre parcours : nous vous disons quelle formation et quel contrat vous correspondent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/candidater" variant="gold" className="px-8">Je candidate</Button>
            <Button href="/contact" variant="white-outline" className="px-8">Nous contacter</Button>
          </div>
        </div>
      </section>
    </article>
  );
}
