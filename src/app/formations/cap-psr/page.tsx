import { getFormationAVenir } from "@/data/formations-a-venir";
import { createPageMetadata } from "@/lib/metadata";
import FormationAVenir from "@/components/formations/FormationAVenir";

const formation = getFormationAVenir("cap-psr")!;

export const metadata = createPageMetadata({
  title: formation.metaTitle,
  description: formation.metaDescription,
  path: "/formations/cap-psr",
});

export default function CapPsrPage() {
  return <FormationAVenir formation={formation} />;
}
