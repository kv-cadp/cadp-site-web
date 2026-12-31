import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

/**
 * Questions fréquentes de l'accueil (lot GEO-1, 30/11/2026).
 * Réponses courtes et vérifiables, reprises telles quelles en données
 * structurées FAQPage par la page d'accueil. Accès au campus confirmés par
 * Kévin le 30/11 (gare à 10 minutes à pied, aligné sur la page de l'IFIR) ; communes reprises de la fiche Google de l'établissement.
 */
export const HOME_FAQ = [
  {
    question: "Y a-t-il un CFA à Pierrelatte ?",
    answer:
      "Le Campus Alternance Drôme Provence (CADP) est un organisme de formation installé à Pierrelatte, 2 boulevard Frédéric Mistral. Ses formations en apprentissage sont proposées en partenariat avec le CFA IFIR, et les cours ont lieu au campus de Pierrelatte. Le TP ADVF est aussi proposé à Guilherand-Granges.",
  },
  {
    question: "Quelles formations en alternance à Pierrelatte ?",
    answer:
      "Pour la rentrée de septembre 2027 : les BTS MCO, NDRC, GPME, CG, MOS et le nouveau BTS AMRH, le Bachelor RQSE (Bac+3) et le titre professionnel ADVF. Rentrée 2027, date à venir, sous réserve d'habilitation : CAP CSHCR, CAP PSR, TP Réceptionniste et TP ASMS. Chaque promo compte 12 places.",
  },
  {
    question: "Combien coûte la formation ?",
    answer:
      "Rien pour l'apprenti : la formation est financée par l'OPCO de l'entreprise qui l'emploie. L'apprenti est salarié et touche un salaire chaque mois.",
  },
  {
    question: "Comment venir au campus ?",
    answer:
      "Le campus est à 10 minutes à pied de la gare de Pierrelatte et à 20 minutes de Montélimar. Un parking gratuit se trouve devant le campus. Accueil du lundi au vendredi, de 8 h à 17 h.",
  },
  {
    question: "D'où viennent les apprenants et les entreprises ?",
    answer:
      "Pierrelatte est au carrefour de la Drôme, de l'Ardèche, du Gard et du Vaucluse. Les apprenants viennent notamment de Pierrelatte, Montélimar, Donzère, Saint-Paul-Trois-Châteaux, Bollène, Orange, Valréas et Bagnols-sur-Cèze. Plus de 50 entreprises partenaires sont installées dans ces quatre départements.",
  },
  {
    question: "Comment candidater ?",
    answer:
      "Les BTS MCO, NDRC, GPME, CG et MOS sont sur Parcoursup, en apprentissage avec le CFA IFIR. Tu peux aussi candidater directement sur cadp.pro, sans attendre d'avoir trouvé une entreprise : le CADP t'accompagne dans ta recherche.",
  },
];

export default function HomeFaq() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>Se former en alternance à Pierrelatte</SectionTitle>
        <dl className="space-y-6">
          {HOME_FAQ.map((q) => (
            <div key={q.question}>
              <dt className="font-semibold text-navy-deep mb-1">{q.question}</dt>
              <dd className="text-gray-mid leading-relaxed">{q.answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-center">
          <Link
            href="/candidater"
            className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4"
          >
            Je candidate
          </Link>
        </p>
      </div>
    </section>
  );
}
