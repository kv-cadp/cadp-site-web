import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import TallyEmbed from "@/components/TallyEmbed";

/**
 * Autorisation d'utilisation de l'image (photos et vidéos de la cérémonie de
 * remise des diplômes). Page hors menu, hors plan du site et non indexée. Le
 * choix est enregistré dans Tally : la page ne stocke rien.
 */
export const metadata = {
  ...createPageMetadata({
    title: "Autorisation d'utilisation de votre image",
    description:
      "Autorisation facultative d'utilisation de votre image par le Campus Alternance Drôme Provence.",
    path: "/questionnaires/image",
  }),
  robots: { index: false, follow: false },
};

/** Identifiant du formulaire Tally publié (adresse tally.so/r/<identifiant>). */
const TALLY_FORM_ID = "ArdVae";

const INTRO =
  "Lors de la cérémonie de remise des diplômes, nous prenons des photographies et des vidéos. Dites-nous en un instant si nous pouvons les utiliser pour présenter nos formations. Votre choix est libre et sans conséquence.";

export default function QuestionnaireImagePage() {
  return (
    <>
      <section className="bg-navy-deep py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-5 leading-tight">
            Votre image
          </h1>
          <p className="text-cream/80 text-base sm:text-lg leading-relaxed">{INTRO}</p>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <TallyEmbed
            formId={TALLY_FORM_ID}
            title="Autorisation d'utilisation de l'image"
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
