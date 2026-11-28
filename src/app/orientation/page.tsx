import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, generateWebApplicationJsonLd } from "@/lib/structured-data";
import AideAuChoix from "./AideAuChoix";

export const metadata = createPageMetadata({
  title: "Aide au choix : quel métier en alternance pour toi ?",
  description:
    "12 situations de travail réelles pour trouver ta formation en alternance au CADP à Pierrelatte, du CAP au Bac+3. Gratuit, 3 minutes, sans inscription.",
  path: "/orientation",
});

export default function OrientationPage() {
  return (
    <>
      <JsonLd
        data={generateWebApplicationJsonLd(
          "Aide au choix de formation en alternance du CADP",
          "Douze situations de travail réelles pour découvrir quelles formations en alternance du CADP correspondent à ce qui vous plaît, avec les conditions d'accès et les contraintes de chaque métier.",
          "/orientation"
        )}
      />
      <AideAuChoix />
    </>
  );
}
