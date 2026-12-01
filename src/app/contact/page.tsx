import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import { JsonLd, generateContactJsonLd } from "@/lib/structured-data";
import NewTabHint from "@/components/ui/NewTabHint";

export const metadata = createPageMetadata({
  title: "Contacter le Campus Alternance Drôme Provence (CADP)",
  description:
    "Contacter le Campus Alternance Drôme Provence à Pierrelatte : formulaire, 04 75 00 34 56, contact@cadp.pro. Renseignements sur nos formations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={generateContactJsonLd()} />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* H1 */}
          <div className="text-center mb-12">
            <h1 className="font-serif text-3xl md:text-4xl text-navy-deep mb-4">
              Nous contacter
            </h1>
            <p className="text-lg text-gray-mid max-w-2xl mx-auto">
              Une question ? Un projet d&apos;alternance ? On est l&agrave; pour en parler.
            </p>
            <div className="w-16 h-1 mx-auto mt-6 rounded-full bg-gold" />
          </div>

          {/* Moyens de contact + carte Maps (pleine largeur au-dessus) */}
          <div className="mb-14">
            <ContactInfo />
          </div>

          {/* Formulaire */}
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-xl text-navy-deep mb-6">
              Envoyer un message
            </h2>
            <ContactForm />

            {/* Lien orientation */}
            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <Link
                href="/orientation"
                className="inline-flex items-center gap-2 text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep text-sm transition-colors"
              >
                Pas encore s&ucirc;r de ta formation ? Fais le test d&apos;orientation
                <svg aria-hidden="true" focusable="false" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Lien espaces CADP Connect */}
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-mid text-sm mb-3">Déjà candidat ou entreprise partenaire ?</p>
              <div className="flex gap-4 justify-center">
                <a
                  href="https://app.cadp.pro/connexion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep text-sm transition-colors"
                >
                  Espace candidat
                  <NewTabHint />
                </a>
                <span className="text-gray-mid/30" aria-hidden="true">|</span>
                <a
                  href="https://app.cadp.pro/connexion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep text-sm transition-colors"
                >
                  Espace entreprise
                  <NewTabHint />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
