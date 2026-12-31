import Link from "next/link";
import type { Formation } from "@/types/formation";
import { JsonLd, generateBreadcrumbJsonLd, generateCourseJsonLd, generateFAQJsonLd } from "@/lib/structured-data";
import { getPole } from "@/data/poles";
import FormationHero from "@/components/formations/FormationHero";
import GratuiteBlock from "@/components/formations/GratuiteBlock";
import CompetenceBlocks from "@/components/formations/CompetenceBlocks";
import ProgramSection from "@/components/formations/ProgramSection";
import CareerOutcomes from "@/components/formations/CareerOutcomes";
import FurtherStudies from "@/components/formations/FurtherStudies";
import FormationFAQ from "@/components/formations/FormationFAQ";
import FormationCTA from "@/components/formations/FormationCTA";
import SectionTitle from "@/components/ui/SectionTitle";

/**
 * Fiche d'une formation annoncée pour 2027 (src/data/formations-a-venir.ts).
 * Pas de semaine type tant que le rythme n'est pas fixé : un encadré
 * « Organisation » le remplace. `vous` : fiche au vouvoiement (titres
 * professionnels, public surtout adulte).
 */
export default function FormationAVenir({ formation, vous = false }: { formation: Formation; vous?: boolean }) {
  const pole = formation.pole ? getPole(formation.pole) : undefined;
  const code = formation.candidatureCode ?? formation.code.toLowerCase();
  const t = (tu: string, v: string) => (vous ? v : tu);

  return (
    <article>
      <JsonLd data={generateCourseJsonLd(formation)} />
      <JsonLd data={generateFAQJsonLd(formation.faq)} />
      <JsonLd
        data={generateBreadcrumbJsonLd([
          ...(pole ? [{ name: pole.name, path: `/poles/${pole.slug}` }] : [{ name: "Formations", path: "/formations" }]),
          { name: formation.shortName, path: `/formations/${formation.slug}` },
        ])}
      />
      <FormationHero formation={formation} />
      <GratuiteBlock />
      <CompetenceBlocks
        blocks={formation.competenceBlocks}
        subtitle={t("Les compétences que tu vas acquérir, bloc par bloc.", "Les compétences que vous allez acquérir, bloc par bloc.")}
      />
      <ProgramSection
        program={formation.program}
        subtitle={t("Ce que tu vas apprendre.", "Ce que vous allez apprendre.")}
      />

      {/* ORGANISATION : remplace la semaine type tant que le rythme n'est pas fixé */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Une formation en apprentissage, avec le CFA IFIR.">Organisation</SectionTitle>
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-3 text-gray-mid leading-relaxed">
            <p>
              <strong className="text-navy-deep">Durée :</strong> {formation.duration} en alternance.
            </p>
            <p>
              <strong className="text-navy-deep">Entrée :</strong>{" "}rentrée 2027, date à venir, sous réserve d&apos;habilitation.
            </p>
            <p>
              <strong className="text-navy-deep">Lieux :</strong> {formation.rhythm.description}
            </p>
            <p>
              <strong className="text-navy-deep">Accompagnement :</strong>{" "}
              {t(
                "on t'aide à trouver ton entreprise (Alternance Dating, ateliers CV, coaching) et on peut te prêter un ordinateur pendant la formation.",
                "nous vous aidons à trouver votre entreprise (Alternance Dating, ateliers CV, coaching) et pouvons vous prêter un ordinateur pendant la formation."
              )}
            </p>
            <p>
              <strong className="text-navy-deep">Situation de handicap :</strong>{" "}
              <Link href="/handicap" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4">
                {t("ton parcours peut être aménagé", "votre parcours peut être aménagé")}
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CareerOutcomes
        careers={formation.careers}
        subtitle={t("Les métiers qui t'attendent après ton diplôme.", "Les métiers qui vous attendent après votre titre.")}
      />
      <FurtherStudies
        studies={formation.furtherStudies}
        prerequisites={formation.prerequisites}
        studiesSubtitle={t("Les portes qui s'ouvrent ensuite.", "Les portes qui s'ouvrent ensuite.")}
        prerequisitesTitle="Conditions d'accès"
        prerequisitesSubtitle="Qui peut entrer en formation."
      />

      {pole && (
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-mid">
              Cette formation fait partie du{" "}
              <Link
                href={`/poles/${pole.slug}`}
                className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4"
              >
                pôle {pole.name.toLowerCase()}
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      <FormationFAQ
        faq={formation.faq}
        formationName={formation.shortName}
        subtitle={t(
          `Toutes les réponses à tes questions sur le ${formation.shortName}.`,
          `Toutes les réponses à vos questions sur le ${formation.shortName}.`
        )}
      />
      <FormationCTA
        formationName={formation.shortName}
        formationCode={code}
        {...(vous
          ? {
              title: `Le ${formation.shortName} vous intéresse ?`,
              text: "L'ouverture est prévue à la rentrée 2027, date à venir, sous réserve d'habilitation, avec 12 places par promotion. Déposez votre candidature ou contactez-nous pour en savoir plus.",
            }
          : {
              text: "L'ouverture est prévue à la rentrée 2027, date à venir, sous réserve d'habilitation, avec 12 places par promo. Dépose ta candidature ou contacte-nous pour en savoir plus.",
            })}
      />
    </article>
  );
}
