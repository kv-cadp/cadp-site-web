import FormationHeroActions from "@/components/formations/FormationHeroActions";
import NewTabHint from "@/components/ui/NewTabHint";
import { candidatureUrl } from "@/lib/inscription";
import { parisTodayIso } from "@/lib/paris-time";
import type { Formation } from "@/types/formation";

interface FormationHeroProps {
  formation: Formation;
}

export default function FormationHero({ formation }: FormationHeroProps) {
  const sites = formation.rhythm.sites ?? [];
  // Annonce retirée d'elle-même à la date prévue (pages régénérées toutes les heures).
  const intake =
    formation.nextIntake && parisTodayIso() < formation.nextIntake.until
      ? formation.nextIntake
      : undefined;

  const entree = intake?.label ?? formation.entree;

  return (
    <section id="formation-hero" className="bg-navy-deep py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-gold font-semibold text-sm uppercase tracking-widest mb-6">
          {formation.seoH1 ?? `BTS ${formation.code} en alternance à Pierrelatte`}
        </h1>
        <p className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
          {formation.heroTitle}
        </p>
        <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
          {formation.heroSubtitle}
        </p>
        {formation.ouverture && (
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold/20 border border-gold/40 rounded-full mb-8">
            <span className="size-2.5 rounded-full bg-gold animate-pulse" aria-hidden="true" />
            <span className="text-gold font-semibold text-sm">Nouveau : {formation.ouverture}</span>
          </div>
        )}
        <FormationHeroActions href={candidatureUrl(formation.candidatureCode ?? formation.code.toLowerCase(), "site_fiche_hero")} />
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">
            {formation.level}
          </span>
          <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">
            {formation.duration} en alternance
          </span>
          <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">
            {formation.rncp}
          </span>
          {sites.length > 0 && (
            <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">
              {sites.map((site) => site.city).join(" · ")}
            </span>
          )}
          {entree && (
            <span className="px-4 py-2 bg-navy-light rounded-lg text-cream text-sm font-medium">
              Entrée en formation : {entree}
            </span>
          )}
        </div>

        {/* Définition AEO — paragraphe structuré pour les moteurs de recherche et IA */}
        <p className="text-cream/60 text-sm max-w-3xl mx-auto leading-relaxed">
          {formation.definition ?? (
            <>
              Le {formation.fullName} en alternance au Campus Alternance Drôme Provence (CADP) à Pierrelatte (Drôme) est une formation {formation.level.toLowerCase()} sur {formation.duration}, en promos de 12 étudiants maximum, avec accompagnement individualisé (Alternance Dating, ateliers CV, coaching).
            </>
          )}
        </p>
        {formation.apprentissageIfir && (
          <p className="mt-4 text-cream/80 text-sm max-w-3xl mx-auto">
            La formation est proposée en apprentissage en partenariat avec le CFA IFIR{" "}
            (
            <a href="https://www.ifir.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold transition-colors">
              www.ifir.fr
              <NewTabHint />
            </a>
            ).
          </p>
        )}
      </div>
    </section>
  );
}
