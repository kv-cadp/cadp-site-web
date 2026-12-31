import { createPageMetadata } from "@/lib/metadata";
import CandidaterForm from "./CandidaterForm";

export const metadata = createPageMetadata({
  title: "Je candidate en alternance à Pierrelatte",
  description:
    "Candidate en alternance à Pierrelatte : 6 BTS dont l'AMRH en 2027, Bachelor RQSE, TP ADVF. CAP et TP : rentrée 2027, date à venir, sous réserve d'habilitation.",
  path: "/candidater",
});

type CandidaterPageProps = {
  searchParams: Promise<{ formation?: string | string[]; source?: string | string[] }>;
};

const premier = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function CandidaterPage({ searchParams }: CandidaterPageProps) {
  // ?formation=mco&source=site_fiche_hero : liens « Je candidate » des fiches (lib/inscription.ts)
  const { formation, source } = await searchParams;
  return <CandidaterForm formationInitiale={premier(formation)} source={premier(source)} />;
}
