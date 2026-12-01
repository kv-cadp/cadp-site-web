import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, generateWebApplicationJsonLd } from "@/lib/structured-data";
import EntrepriseQuiz from "./EntrepriseQuiz";

export const metadata = createPageMetadata({
  title: "Quel alternant pour votre entreprise ?",
  description:
    "Décrivez les missions de votre futur alternant en 2 minutes : le CADP vous recommande la formation adaptée et simule le coût employeur.",
  path: "/entreprise-besoin",
});

export default function EntrepriseBesoinPage() {
  return (
    <>
      <JsonLd
        data={generateWebApplicationJsonLd(
          "Outil de matching alternant-entreprise du CADP",
          "Décrivez vos missions en quelques clics. Le CADP vous recommande le profil d'alternant et la formation adaptés, avec estimation du coût employeur.",
          "/entreprise-besoin"
        )}
      />
      <EntrepriseQuiz />
    </>
  );
}
