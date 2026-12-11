import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import TallyEmbed from "@/components/TallyEmbed";

/**
 * Questionnaire annuel de devenir et de satisfaction des diplômés (suivi des
 * résultats, Qualiopi). Page hors menu, hors plan du site et non indexée. Les
 * réponses restent dans Tally : la page ne stocke rien. Pour une nouvelle
 * promotion, changer l'identifiant Tally ci-dessous.
 */
export const metadata = {
  ...createPageMetadata({
    title: "Votre avenir après le CADP",
    description:
      "Questionnaire de suivi des diplômés du Campus Alternance Drôme Provence.",
    path: "/questionnaires/poursuite",
  }),
  robots: { index: false, follow: false },
};

/** Identifiant du formulaire Tally publié (adresse tally.so/r/<identifiant>). */
const TALLY_FORM_ID = "M1b96E";

const INTRO =
  "Félicitations pour votre diplôme. Prenez quelques minutes pour nous dire où vous en êtes aujourd'hui et ce que vous avez pensé de votre formation. Vos réponses nous aident à suivre le devenir de nos apprenants et à améliorer nos formations. Vous ne laissez vos coordonnées que si vous acceptez d'être recontacté.";

export default function QuestionnairePoursuitePage() {
  return (
    <>
      <section className="bg-navy-deep py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-5 leading-tight">
            Votre avenir après le CADP
          </h1>
          <p className="text-cream/80 text-base sm:text-lg leading-relaxed">{INTRO}</p>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <TallyEmbed
            formId={TALLY_FORM_ID}
            title="Questionnaire de suivi des diplômés"
          />
          <p className="mt-3 text-sm">
            <Link
              href="/questionnaires/image"
              className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep"
            >
              Autorisation d&apos;utilisation de votre image (facultatif, une minute)
            </Link>
          </p>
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
