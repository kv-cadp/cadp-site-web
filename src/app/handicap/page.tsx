import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, generateBreadcrumbJsonLd, generateFAQJsonLd } from "@/lib/structured-data";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata = createPageMetadata({
  title: "Handicap et alternance : un parcours aménagé",
  description:
    "Jeune ou adulte en reconversion, en situation de handicap : le CADP vous accompagne en alternance. Sans limite d'âge avec une RQTH, parcours aménagé.",
  path: "/handicap",
});

/**
 * Règles vérifiées le 28/11/2026 (service-public, monparcourshandicap.gouv.fr,
 * Agefiph). Référent : Laurent Aubret ; Maëvane Laval deviendra référente
 * handicap quand le CADP sera CFA (décision de la direction du 28/11/2026).
 */
const faq = [
  {
    question: "Y a-t-il une limite d'âge pour l'apprentissage avec un handicap ?",
    answer:
      "Non. Avec une reconnaissance de la qualité de travailleur handicapé (RQTH), le contrat d'apprentissage est accessible sans limite d'âge maximale, dès 16 ans, ou 15 ans révolus après la classe de 3e.",
  },
  {
    question: "La formation peut-elle durer plus longtemps ?",
    answer:
      "Oui. La durée du contrat d'apprentissage peut être portée jusqu'à 4 ans pour une personne en situation de handicap, afin d'aménager le temps de formation.",
  },
  {
    question: "Dois-je déclarer mon handicap ?",
    answer:
      "Ce n'est pas une obligation. En nous en parlant, vous nous permettez de mettre en place les aménagements utiles. Ce que vous nous confiez reste confidentiel et n'est partagé qu'avec votre accord.",
  },
  {
    question: "Comment obtenir une RQTH ?",
    answer:
      "La demande se fait auprès de la maison départementale des personnes handicapées (MDPH) de votre département. Nous pouvons vous aider à préparer la démarche.",
  },
  {
    question: "Quelles aides pour l'employeur ?",
    answer:
      "L'Agefiph verse à l'employeur privé une aide à l'embauche en contrat d'apprentissage d'une personne en situation de handicap, de 500 € à 3 000 € selon la durée du contrat, cumulable avec les aides de l'État à l'apprentissage.",
  },
];

const referents = [
  { nom: "Laurent Aubret", role: "Référent handicap", email: "laurent.aubret@cadp.pro" },
  { nom: "Maëvane Laval", role: "Contact handicap", email: "maevane.laval@cadp.pro" },
];

export default function HandicapPage() {
  return (
    <article>
      <JsonLd data={generateBreadcrumbJsonLd([{ name: "Handicap", path: "/handicap" }])} />
      <JsonLd data={generateFAQJsonLd(faq)} />

      <section className="bg-navy-deep py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gold font-semibold text-sm uppercase tracking-widest mb-6">
            Handicap et alternance au CADP
          </h1>
          <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
            Votre handicap n&apos;est pas un frein. Votre projet compte.
          </p>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Jeune en sortie de collège ou de lycée, adulte en reconversion : le CADP veut accompagner en alternance chaque personne en situation de handicap, avec un parcours construit avec elle.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Le contrat d'apprentissage aménagé.">Ce que la loi prévoit</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ["Sans limite d'âge", "Avec une RQTH, l'apprentissage reste ouvert à tout âge : une vraie voie de reconversion."],
              ["Jusqu'à 4 ans", "La durée du contrat peut être allongée pour aménager le temps de formation."],
              ["Parcours adapté", "Aménagement du temps de formation, de travail et des épreuves d'examen, matériel adapté selon vos besoins."],
            ].map(([titre, texte]) => (
              <div key={titre} className="bg-cream rounded-xl p-6 border-t-4 border-gold">
                <h3 className="font-serif text-xl text-navy-deep mb-2">{titre}</h3>
                <p className="text-gray-mid text-sm leading-relaxed">{texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Un accompagnement personnel, du premier échange à la fin de la formation.">
            Comment nous vous accompagnons
          </SectionTitle>
          <ol className="space-y-4">
            {[
              "Un premier échange, confidentiel, pour comprendre votre projet et vos besoins.",
              "Le choix de la formation et du rythme, avec le CFA IFIR, et la recherche d'un employeur.",
              "La mise en place des aménagements : temps de formation, poste de travail, examens.",
              "Un suivi tout au long du parcours, avec votre employeur si vous le souhaitez.",
            ].map((etape, i) => (
              <li key={etape} className="flex gap-4 bg-white rounded-xl p-5 shadow-sm">
                <span className="shrink-0 size-8 rounded-full bg-navy-deep text-white font-semibold flex items-center justify-center" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="text-gray-dark leading-relaxed">{etape}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-serif text-2xl text-navy-deep mb-4">Vos interlocuteurs</h2>
            <ul className="space-y-4">
              {referents.map((r) => (
                <li key={r.email} className="bg-cream rounded-xl p-5">
                  <span className="block font-semibold text-navy-deep">{r.nom}</span>
                  <span className="block text-gray-mid text-sm mb-1">{r.role}</span>
                  <a
                    href={`mailto:${r.email}`}
                    className="text-navy-deep text-sm font-semibold underline decoration-gold decoration-2 underline-offset-4"
                  >
                    {r.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-navy-deep mb-4">Accessibilité du campus</h2>
            <ul className="space-y-2 text-gray-dark">
              {[
                "Place de stationnement réservée",
                "Salles de cours de plain-pied",
                "Ascenseur pour l'étage",
                "Sanitaires accessibles aux personnes à mobilité réduite",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-gray-mid text-sm mt-4">2 boulevard Frédéric Mistral, 26700 Pierrelatte.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream">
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
            Vous êtes adulte et envisagez de changer de métier ?{" "}
            <Link href="/reconversion" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Voir la page reconversion
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-4">Parlons de votre projet</h2>
          <p className="text-cream/70 mb-8 max-w-lg mx-auto">Écrivez-nous ou candidatez : nous vous recontactons pour un premier échange.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="mailto:laurent.aubret@cadp.pro" variant="gold" className="px-8">Écrire au référent handicap</Button>
            <Button href="/candidater" variant="white-outline" className="px-8">Je candidate</Button>
          </div>
        </div>
      </section>
    </article>
  );
}
