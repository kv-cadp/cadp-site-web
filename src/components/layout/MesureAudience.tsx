"use client";

import { Analytics } from "@vercel/analytics/next";

/**
 * Mesure d'audience Vercel Web Analytics : sans cookie, statistiques agrégées.
 * Les paramètres d'adresse sont retirés avant envoi : seule la page vue est comptée.
 */
export default function MesureAudience() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      }}
    />
  );
}
