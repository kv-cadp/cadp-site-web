import { getFormationAVenir } from "@/data/formations-a-venir";
import { createPageMetadata } from "@/lib/metadata";
import FormationAVenir from "@/components/formations/FormationAVenir";

const formation = getFormationAVenir("tp-receptionniste")!;

export const metadata = createPageMetadata({
  title: formation.metaTitle,
  description: formation.metaDescription,
  path: "/formations/tp-receptionniste",
});

export default function TpReceptionnistePage() {
  return <FormationAVenir formation={formation} vous />;
}
