import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, generateBreadcrumbJsonLd, generateFAQJsonLd } from "@/lib/structured-data";
import { getUpcomingEvents } from "@/data/events";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata = createPageMetadata({
  title: "Parents : l'alternance de votre enfant au CADP",
  description:
    "Coût, salaire de l'apprenti, statut, mineurs, accompagnement : ce que les parents doivent savoir sur l'alternance au CADP à Pierrelatte.",
  path: "/parents",
});

/** Montants au SMIC du 01/12/2026 (1 897,35 € brut mensuel), à revoir à chaque revalorisation. */
const SALAIRES = [
  { age: "16-17 ans", a1: "512,28 € (27 %)", a2: "739,97 € (39 %)", a3: "1 043,54 € (55 %)" },
  { age: "18-20 ans", a1: "815,86 € (43 %)", a2: "967,65 € (51 %)", a3: "1 271,22 € (67 %)" },
  { age: "21-25 ans", a1: "1 005,60 € (53 %)", a2: "1 157,38 € (61 %)", a3: "1 479,93 € (78 %)" },
  { age: "26 ans et plus", a1: "1 897,35 € (100 %)", a2: "1 897,35 € (100 %)", a3: "1 897,35 € (100 %)" },
];

const faq = [
  {
    question: "L'alternance coûte-t-elle quelque chose à la famille ?",
    answer:
      "Non. La formation est financée par l'OPCO de l'entreprise qui emploie votre enfant : aucun frais d'inscription ni de scolarité. Votre enfant est salarié et perçoit un salaire chaque mois.",
  },
  {
    question: "Mon enfant peut-il entrer en apprentissage avant 16 ans ?",
    answer:
      "Oui, dès 15 ans révolus s'il a terminé la classe de 3e. C'est le cas des CAP du pôle hôtellerie-restauration. Pour un mineur, le représentant légal signe le contrat d'apprentissage et reste informé pendant toute la formation.",
  },
  {
    question: "Quel est le statut d'un apprenti ?",
    answer:
      "L'apprenti signe un contrat de travail avec son entreprise. Il est salarié, avec un salaire, des congés payés et une protection sociale, et il prépare en même temps un diplôme ou un titre reconnu par l'État.",
  },
  {
    question: "Et si mon enfant ne trouve pas d'entreprise ?",
    answer:
      "Le CADP l'accompagne dans sa recherche : présentation de son profil aux entreprises partenaires, Alternance Dating, ateliers CV et préparation aux entretiens. Il est recommandé de candidater tôt, avant même d'avoir trouvé une entreprise.",
  },
  {
    question: "Comment se passent les candidatures pour un BTS ?",
    answer:
      "Les BTS du CADP sont sur Parcoursup, en apprentissage avec le CFA IFIR. Votre enfant peut aussi candidater directement sur cadp.pro. Les deux démarches se complètent.",
  },
];

export default function ParentsPage() {
  const jpo = getUpcomingEvents().filter((e) => e.category === "jpo" && e.date);

  return (
    <article>
      <JsonLd data={generateBreadcrumbJsonLd([{ name: "Parents", path: "/parents" }])} />
      <JsonLd data={generateFAQJsonLd(faq)} />

      <section className="bg-navy-deep py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gold font-semibold text-sm uppercase tracking-widest mb-6">
            Parents : l&apos;alternance de votre enfant au CADP
          </h1>
          <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
            Un diplôme, un salaire, une première expérience.
          </p>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Votre enfant envisage l&apos;alternance ? Voici l&apos;essentiel : ce que ça coûte, ce que ça rapporte, comment le CADP l&apos;accompagne et ce qui change pour un mineur.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ["Zéro frais", "La formation est financée par l'OPCO de l'entreprise. Rien à payer pour la famille."],
            ["Un vrai salaire", "Votre enfant est salarié : salaire chaque mois, congés payés, protection sociale."],
            ["96 % de réussite", "Résultat à l'examen de la promo 2024-2026 du CADP : 24 admis sur 25 présentés."],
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
          <SectionTitle subtitle="Salaire brut mensuel minimal, en pourcentage du SMIC, selon l'âge et l'année de contrat.">
            Combien gagne un apprenti ?
          </SectionTitle>
          <div className="overflow-x-auto bg-white rounded-xl shadow-sm">
            <table className="w-full text-sm">
              <caption className="sr-only">Salaire minimal d&apos;un apprenti selon son âge et l&apos;année de contrat</caption>
              <thead>
                <tr className="bg-navy-deep text-white">
                  <th scope="col" className="text-left px-4 py-3">Âge</th>
                  <th scope="col" className="text-left px-4 py-3">1re année</th>
                  <th scope="col" className="text-left px-4 py-3">2e année</th>
                  <th scope="col" className="text-left px-4 py-3">3e année</th>
                </tr>
              </thead>
              <tbody>
                {SALAIRES.map((l, i) => (
                  <tr key={l.age} className={i % 2 ? "bg-cream/40" : ""}>
                    <th scope="row" className="text-left px-4 py-3 font-semibold text-navy-deep">{l.age}</th>
                    <td className="px-4 py-3 text-gray-dark">{l.a1}</td>
                    <td className="px-4 py-3 text-gray-dark">{l.a2}</td>
                    <td className="px-4 py-3 text-gray-dark">{l.a3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-mid text-xs mt-3">
            Base : SMIC de 1 897,35 € brut par mois au 1er décembre 2026. À partir de 21 ans, le salaire minimal de la convention collective s&apos;applique s&apos;il est plus favorable.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-serif text-2xl text-navy-deep mb-4">Si votre enfant est mineur</h2>
            <ul className="space-y-3 text-gray-mid leading-relaxed">
              <li>Il peut signer un contrat d&apos;apprentissage dès 15 ans révolus s&apos;il a terminé la 3e.</li>
              <li>Vous signez le contrat avec lui, comme représentant légal.</li>
              <li>Une fois vos coordonnées indiquées dans son espace candidat, vous recevez copie des messages que le campus lui adresse.</li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-navy-deep mb-4">Ce que fait le CADP</h2>
            <ul className="space-y-3 text-gray-mid leading-relaxed">
              <li>Il aide votre enfant à trouver son entreprise : Alternance Dating, ateliers CV, préparation aux entretiens.</li>
              <li>Il peut lui prêter un ordinateur pendant la formation.</li>
              <li>Il le suit en promo de 12 étudiants au plus.</li>
            </ul>
          </div>
        </div>
      </section>

      {jpo.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-2xl text-navy-deep mb-4">Venez avec votre enfant aux portes ouvertes</h2>
            <p className="text-gray-mid mb-6">
              {jpo
                .map((e) =>
                  new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Paris" }).format(
                    new Date(`${e.date}T12:00:00`)
                  )
                )
                .join(", ")}
              , au campus de Pierrelatte.
            </p>
            <Link href="/rentree" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Toutes les dates de la rentrée
            </Link>
          </div>
        </section>
      )}

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle>Questions fréquentes des parents</SectionTitle>
          <dl className="space-y-6">
            {faq.map((q) => (
              <div key={q.question}>
                <dt className="font-semibold text-navy-deep mb-1">{q.question}</dt>
                <dd className="text-gray-mid leading-relaxed">{q.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 bg-navy-deep">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-8">Une question ? Parlons-en.</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="gold" className="px-8">Nous contacter</Button>
            <Button href="/formations" variant="white-outline" className="px-8">Voir les formations</Button>
          </div>
        </div>
      </section>
    </article>
  );
}
