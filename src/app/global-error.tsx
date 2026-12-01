"use client";

import { useEffect } from "react";

/**
 * Erreur dans la mise en page racine (lot V3, 01/12/2026). Ce fichier remplace
 * tout le document : ni styles globaux ni polices du site, d'où les styles en
 * ligne (couleurs du socle v2.4). Next 16 : `retry()` relance le rendu.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FAF7EE",
          color: "#141E3C",
          fontFamily: "system-ui, Arial, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <title>Un problème est survenu | CADP</title>
        <main style={{ maxWidth: "32rem" }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "1.75rem", margin: "0 0 1rem" }}>
            Un problème est survenu
          </h1>
          <p style={{ lineHeight: 1.6, margin: "0 0 2rem" }}>
            Le site n&apos;a pas pu s&apos;afficher. Tu peux réessayer, ou nous appeler au{" "}
            <a href="tel:+33475003456" style={{ color: "#141E3C", fontWeight: 600 }}>
              04 75 00 34 56
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              background: "#141E3C",
              color: "#FFFFFF",
              border: 0,
              borderRadius: "0.5rem",
              padding: "0.75rem 1.5rem",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Réessayer
          </button>
        </main>
      </body>
    </html>
  );
}
