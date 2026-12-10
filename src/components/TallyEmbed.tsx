"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const TALLY_ORIGIN = "https://tally.so";
const WIDGET_SRC = `${TALLY_ORIGIN}/widgets/embed.js`;

interface TallyEmbedProps {
  formId: string;
  title: string;
}

/** Charge les cadres Tally de la page ; à défaut du script, pose l'adresse directement. */
function chargerCadres() {
  if (window.Tally) {
    window.Tally.loadEmbeds();
    return;
  }
  document
    .querySelectorAll<HTMLIFrameElement>("iframe[data-tally-src]:not([src])")
    .forEach((cadre) => {
      if (cadre.dataset.tallySrc) cadre.src = cadre.dataset.tallySrc;
    });
}

/**
 * Formulaire Tally intégré. La hauteur du cadre suit chaque page du
 * questionnaire (dynamicHeight=1). Au changement de page, on remonte en haut
 * du cadre s'il est sorti de l'écran (utile sur téléphone). Aucune donnée
 * n'est lue, enregistrée ni comptée par le site.
 */
export default function TallyEmbed({ formId, title }: TallyEmbedProps) {
  const cadreRef = useRef<HTMLIFrameElement>(null);
  const embedSrc = `${TALLY_ORIGIN}/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;
  const pageSrc = `${TALLY_ORIGIN}/r/${formId}`;

  useEffect(() => {
    let premiereVue = true;
    function surMessage(e: MessageEvent) {
      if (e.origin !== TALLY_ORIGIN || typeof e.data !== "string") return;
      if (!e.data.includes("Tally.FormPageView")) return;
      if (premiereVue) {
        premiereVue = false;
        return;
      }
      // Après le défilement propre au script Tally, qui place le cadre sous l'en-tête fixe.
      window.setTimeout(() => {
        const cadre = cadreRef.current;
        if (!cadre) return;
        // Marge sous l'en-tête fixe (scroll-mt-*) : en deçà, le haut du cadre est caché.
        const marge = parseFloat(getComputedStyle(cadre).scrollMarginTop) || 0;
        if (cadre.getBoundingClientRect().top < marge) {
          cadre.scrollIntoView({ block: "start" });
        }
      }, 200);
    }
    window.addEventListener("message", surMessage);
    return () => window.removeEventListener("message", surMessage);
  }, []);

  return (
    <>
      <iframe
        ref={cadreRef}
        data-tally-src={embedSrc}
        loading="lazy"
        width="100%"
        height="500"
        title={title}
        className="block w-full border-0 scroll-mt-32 md:scroll-mt-36"
      />
      <Script src={WIDGET_SRC} onReady={chargerCadres} onError={chargerCadres} />
      <p className="mt-6 text-sm text-gray-mid">
        Le questionnaire ne s&apos;affiche pas ?{" "}
        <a
          href={pageSrc}
          target="_blank"
          rel="noopener noreferrer"
          className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep"
        >
          Ouvrez-le dans une nouvelle page
        </a>
        .
      </p>
    </>
  );
}
