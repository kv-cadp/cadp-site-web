import { getFormationAVenir } from "@/data/formations-a-venir";
import { createPageMetadata } from "@/lib/metadata";
import FormationAVenir from "@/components/formations/FormationAVenir";

const formation = getFormationAVenir("cap-cshcr")!;

export const metadata = createPageMetadata({
  title: formation.metaTitle,
  description: formation.metaDescription,
  path: "/formations/cap-cshcr",
});

export default function CapCshcrPage() {
  return <FormationAVenir formation={formation} />;
}
