"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Focus sur le contenu principal après un changement de page (lot V3, 01/12/2026).
 * Depuis Next 16.3, la navigation remonte en haut mais laisse le focus sur le lien
 * cliqué : au clavier, la tabulation suivante repartait de l'ancienne position.
 * Rien au premier chargement, rien quand l'adresse vise une ancre (#…), aucun
 * défilement provoqué. Le <main> porte tabIndex -1 et n'affiche pas de contour.
 */
export default function FocusApresNavigation() {
  const pathname = usePathname();
  const premier = useRef(true);

  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    if (window.location.hash) return;
    document.getElementById("contenu")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
