import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, generateWebApplicationJsonLd } from "@/lib/structured-data";
import OrientationQuiz from "./OrientationQuiz";

export const metadata = createPageMetadata({
  title: "Test d'orientation gratuit : quel BTS pour toi ?",
  description:
    "Test RIASEC gratuit : découvre en quelques minutes quelle formation en alternance du CADP à Pierrelatte correspond à ton profil.",
  path: "/orientation",
});

export default function OrientationPage() {
  return (
    <>
      <JsonLd
        data={generateWebApplicationJsonLd(
          "Test d'orientation RIASEC — CADP",
          "Test d'orientation gratuit basé sur le profil RIASEC pour découvrir quelle formation en alternance correspond à votre profil.",
          "/orientation"
        )}
      />
      <OrientationQuiz />
    </>
  );
}
