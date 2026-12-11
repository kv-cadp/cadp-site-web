import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import TallyEmbed from "@/components/TallyEmbed";

/**
 * Questionnaire des besoins des entreprises de Guilherand-Granges (v1.1 du
 * 29/11/2026), diffusé par la mairie. Page hors menu, hors plan du site et non
 * indexée. Les réponses restent dans Tally : la page ne stocke rien.
 */
export const metadata = {
  ...createPageMetadata({
    title: "Vos besoins d'abord · Guilherand-Granges",
    description: "Le Campus Alternance Drôme Provence ouvre à Guilherand-Granges.",
    path: "/guilherand-granges",
  }),
  robots: { index: false, follow: false },
};

/** Identifiant du formulaire Tally publié (adresse tally.so/r/<identifiant>). */
const TALLY_FORM_ID = "DqzyBj";

const INTRO =
  "Le Campus Alternance Drôme Provence ouvre à Guilherand-Granges. Avant de décider ce que nous y proposerons, nous voulons partir de vos besoins à vous, quel que soit votre métier. Quelques minutes, aucune réponse n'est obligatoire sauf la première. Vous ne laissez vos coordonnées que si vous souhaitez un échange.";

export default function GuilherandGrangesPage() {
  return (
    <>
      <section className="bg-navy-deep py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-5 leading-tight">
            Vos besoins d&apos;abord
          </h1>
          <p className="text-cream/80 text-base sm:text-lg leading-relaxed">{INTRO}</p>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <TallyEmbed
            formId={TALLY_FORM_ID}
            title="Questionnaire des besoins de formation des entreprises"
          />
          <p className="mt-3 text-sm">
            <Link
              href="/politique-de-confidentialite"
              className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep"
            >
              Politique de confidentialité
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
