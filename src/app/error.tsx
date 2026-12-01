"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";
import { SITE } from "@/data/site";

/**
 * Page d'erreur en français (lot V3, 01/12/2026). Remplace le message anglais
 * par défaut de Next pour toute erreur levée sous la mise en page racine.
 * Next 16 : `retry()` relance le rendu (node_modules/next/dist/docs, error.md).
 */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-32 bg-white text-center">
      <div className="mx-auto max-w-lg px-4">
        <h1 className="font-serif text-2xl text-navy-deep mb-4">Un problème est survenu</h1>
        <p className="text-gray-mid mb-8">
          Cette page n&apos;a pas pu s&apos;afficher. Tu peux réessayer ou revenir à l&apos;accueil.
          Si le problème continue, appelle-nous au{" "}
          <a
            href={SITE.phoneHref}
            className="font-semibold text-navy-deep underline decoration-gold decoration-2 underline-offset-4 whitespace-nowrap"
          >
            {SITE.phone}
          </a>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="gold" onClick={() => retry()}>
            Réessayer
          </Button>
          <Button href="/" variant="navy">
            Retour à l&apos;accueil
          </Button>
        </div>
      </div>
    </section>
  );
}
