import { getFormationAVenir } from "@/data/formations-a-venir";
import { createPageMetadata } from "@/lib/metadata";
import FormationAVenir from "@/components/formations/FormationAVenir";

const formation = getFormationAVenir("tp-asms")!;

export const metadata = createPageMetadata({
  title: formation.metaTitle,
  description: formation.metaDescription,
  path: "/formations/tp-asms",
});

export default function TpAsmsPage() {
  return <FormationAVenir formation={formation} vous />;
}
