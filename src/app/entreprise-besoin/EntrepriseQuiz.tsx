"use client";

import { useState, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  entrepriseSecteurs,
  missionCommerciales,
  missionAdministratives,
  missionSpecifiques,
  calculateEntrepriseScores,
  simulateCost,
  getAide,
  entrepriseFormations,
} from "@/data/orientation-entreprise";
import NewTabHint from "@/components/ui/NewTabHint";
import { transmettreDemandeEntreprise } from "@/lib/entreprise/actions";
import { estCodeFormation } from "@/lib/entreprise/codes";
import { envoyerParEmail } from "@/lib/preinscription/secours-email";

type Phase = "quiz" | "results";

const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR") + " €";

const EFFECTIF_LIBELLE: Record<string, string> = {
  "1-10": "1 à 10 salariés", "11-49": "11 à 49 salariés", "50-249": "50 à 249 salariés", "250+": "250 salariés et plus",
};

const SLUG_BY_KEY: Record<string, string> = {
  mco: "bts-mco", ndrc: "bts-ndrc", gpme: "bts-gpme", cg: "bts-cg", mos: "bts-mos",
  advf: "tp-advf", rqse: "bachelor-rqse", amrh: "bts-amrh",
  cshcr: "cap-cshcr", psr: "cap-psr", recep: "tp-receptionniste", asms: "tp-asms",
};

export default function EntrepriseQuiz() {
  const [phase, setPhase] = useState<Phase>("quiz");
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  // Step 1
  const [secteur, setSecteur] = useState("");
  const [effectif, setEffectif] = useState("11-49");
  const [dejaAlternant, setDejaAlternant] = useState("non");

  // Step 2
  const [missionsComm, setMissionsComm] = useState<Set<string>>(new Set());
  const [missionsAdmin, setMissionsAdmin] = useState<Set<string>>(new Set());
  const [missionsSpec, setMissionsSpec] = useState<Set<string>>(new Set());

  // Step 3
  const [niveaux, setNiveaux] = useState<Set<string>>(new Set());
  const [quand, setQuand] = useState("");
  const [rythme, setRythme] = useState("");
  const [permisReq, setPermisReq] = useState("");
  const [samedi, setSamedi] = useState("");

  // Results
  const [results, setResults] = useState<{ key: string; formation: typeof entrepriseFormations[string]; points: number }[]>([]);

  // Simulator
  const [simAge, setSimAge] = useState(20);
  const [simFormation, setSimFormation] = useState("bts-24");
  const [simHandicap, setSimHandicap] = useState("non");

  // Contact
  const [showContact, setShowContact] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    entreprise: "", commune: "", nom: "", prenom: "", email: "", telephone: "", fonction: "", commentaire: "",
  });
  const [contactEnvoi, setContactEnvoi] = useState<"idle" | "submitting" | "error">("idle");
  // Motif d'une demande refusée pour ses données (400)
  const [contactRefus, setContactRefus] = useState<string | null>(null);
  // Message de CADP Connect quand trop de demandes sont envoyées (429), affiché tel quel
  const [contactLimite, setContactLimite] = useState<string | null>(null);
  // Saisie incomplète ou invalide, signalée dans la page (lot V3 : plus d'alert() du navigateur)
  const [contactSaisie, setContactSaisie] = useState<{ message: string; champs: string[] } | null>(null);

  const progress = phase === "results" ? 100 : (step / totalSteps) * 100;
  const next = () => { if (step < totalSteps) { setStep(step + 1); window.scrollTo(0, 0); } };
  const prev = () => { if (step > 1) { setStep(step - 1); window.scrollTo(0, 0); } };

  const toggle = (set: Set<string>, val: string, setter: (s: Set<string>) => void) => {
    const n = new Set(set);
    if (n.has(val)) n.delete(val); else n.add(val);
    setter(n);
  };

  const calculate = useCallback(() => {
    const res = calculateEntrepriseScores(
      secteur,
      Array.from(missionsComm),
      Array.from(missionsAdmin),
      Array.from(missionsSpec),
      Array.from(niveaux),
      samedi
    );
    setResults(res);

    // Auto-select simulator formation
    if (res.length > 0) {
      const top = res[0].formation;
      if (top.nc <= 4) setSimFormation(top.dm === 24 ? "cap-24" : "tp-12");
      else if (top.nc === 5) setSimFormation("bts-24");
      else setSimFormation("bachelor-12");
    }

    setPhase("results");
    window.scrollTo(0, 0);
  }, [secteur, missionsComm, missionsAdmin, missionsSpec, niveaux, samedi]);

  const sim = useMemo(
    () => simulateCost(simAge, simFormation, effectif, simHandicap === "oui"),
    [simAge, simFormation, effectif, simHandicap]
  );

  const restart = () => {
    setPhase("quiz"); setStep(1); setSecteur(""); setEffectif("11-49");
    setMissionsComm(new Set()); setMissionsAdmin(new Set()); setMissionsSpec(new Set());
    setNiveaux(new Set()); setQuand(""); setRythme(""); setPermisReq(""); setSamedi("");
    setResults([]); setShowContact(false); setContactSent(false);
    setContactForm({ entreprise: "", commune: "", nom: "", prenom: "", email: "", telephone: "", fonction: "", commentaire: "" });
    setContactEnvoi("idle"); setContactRefus(null); setContactLimite(null); setContactSaisie(null);
    window.scrollTo(0, 0);
  };

  const submitContact = async () => {
    const f = contactForm;
    // Message dans la page, champs marqués invalides, focus sur le premier d'entre eux
    const signaler = (message: string, champs: string[]) => {
      setContactSaisie({ message, champs });
      document.getElementById(`contact-${champs[0]}`)?.focus();
    };
    const manquants = (["entreprise", "commune", "prenom", "nom", "email", "telephone"] as const).filter(
      (k) => !f[k].trim(),
    );
    if (manquants.length > 0) {
      signaler("Merci de remplir au minimum\u00a0: entreprise, commune, prénom, nom, email et téléphone.", [...manquants]);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
      signaler("L'email n'est pas valide.", ["email"]);
      return;
    }
    const tel = f.telephone.trim();
    if (tel.length < 6 || tel.length > 30) {
      signaler("Le numéro de téléphone n'est pas valide.", ["telephone"]);
      return;
    }
    setContactSaisie(null);
    setContactEnvoi("submitting");
    setContactRefus(null);
    setContactLimite(null);

    // Libellés lisibles des missions cochées (12 au plus)
    const libelles = [
      ...missionCommerciales.filter((m) => missionsComm.has(m.value)),
      ...missionAdministratives.filter((m) => missionsAdmin.has(m.value)),
      ...missionSpecifiques.filter((m) => missionsSpec.has(m.value)),
    ].map((m) => m.label.slice(0, 60)).slice(0, 12);
    const top3 = results.slice(0, 3);
    const secteurLibelle = entrepriseSecteurs.find((x) => x.value === secteur)?.label;
    const effectifLibelle = EFFECTIF_LIBELLE[effectif];

    try {
      const r = await transmettreDemandeEntreprise({
        raison_sociale: f.entreprise,
        commune: f.commune,
        prenom: f.prenom,
        nom: f.nom,
        fonction: f.fonction.trim() || undefined,
        email: f.email,
        telephone: f.telephone,
        effectif: effectifLibelle,
        secteur: secteurLibelle,
        missions: libelles,
        formations: top3.map((x) => x.key).filter(estCodeFormation),
        commentaire: f.commentaire.trim() || undefined,
        source: "site_questionnaire_entreprise",
        url_source: "site_entreprise_besoin",
      });
      if (r.ok) {
        setContactSent(true);
        setContactEnvoi("idle");
        return;
      }
      if (r.limite !== undefined || r.refus !== undefined) {
        setContactLimite(r.limite ?? null);
        setContactRefus(r.limite !== undefined ? null : r.refus ?? "");
        setContactEnvoi("error");
        return;
      }
    } catch {
      // Action serveur injoignable : envoi de secours ci-dessous
    }

    // Secours : la demande part par e-mail à l'équipe
    const envoye = await envoyerParEmail({
      subject: `[CADP Entreprise] ${f.entreprise} (${f.commune})`,
      from_name: `${f.prenom} ${f.nom}`,
      email: f.email,
      telephone: f.telephone,
      entreprise: f.entreprise,
      commune: f.commune,
      fonction: f.fonction || "-",
      effectif: effectifLibelle || "-",
      secteur: secteurLibelle || "-",
      missions: libelles.join(", ") || "-",
      formations: top3.map((x, i) => `${i + 1}. ${x.formation.name} — ${x.formation.full}`).join("\n") || "-",
      commentaire: f.commentaire || "-",
      source: "site_entreprise_besoin",
    });
    if (envoye) {
      setContactSent(true);
      setContactEnvoi("idle");
    } else {
      setContactEnvoi("error");
    }
  };

  const exportPDF = async () => {
    const { generateEntreprisePDF } = await import("@/lib/generate-pdf-entreprise");
    generateEntreprisePDF({
      entreprise: contactForm.entreprise,
      nom: contactForm.nom,
      prenom: contactForm.prenom,
      fonction: contactForm.fonction,
      secteur,
      missionsComm: Array.from(missionsComm),
      missionsAdmin: Array.from(missionsAdmin),
      missionsSpec: Array.from(missionsSpec),
      results,
      sim,
      effectif,
    });
  };

  const stepLabels = ["Activité", "·", "Missions", "·", "Critères"];

  return (
    <div className="min-h-screen bg-navy-deep/95 py-5 px-4">
      <div className="max-w-[880px] mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-navy-deep to-navy-light text-white px-6 py-7 text-center">
          <h1 className="font-serif text-xl md:text-2xl text-gold mb-1">Quel alternant pour votre entreprise ?</h1>
          <p className="text-sm text-cream/70">
            Décrivez vos besoins en quelques clics. On vous recommande le profil et la formation adaptés, avec simulation du coût.
          </p>
          {phase === "quiz" && (
            <>
              <div className="flex justify-center gap-1.5 mt-4 text-xs font-semibold uppercase tracking-wider">
                {stepLabels.map((label, i) => (
                  <span key={i} aria-hidden={label === "·" || undefined} aria-current={i === (step - 1) * 2 ? "step" : undefined} className={i === (step - 1) * 2 ? "text-gold" : "text-white/60"}>{label}</span>
                ))}
              </div>
              <div role="progressbar" aria-label="Progression du questionnaire" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} className="w-full h-1 bg-white/15 rounded mt-2.5 overflow-hidden">
                <div className="h-full bg-gold rounded transition-all duration-400" style={{ width: `${progress}%` }} />
              </div>
            </>
          )}
        </div>

        <div className="p-6 md:p-9">
          {/* ==================== STEP 1 — ACTIVITÉ ==================== */}
          {phase === "quiz" && step === 1 && (
            <div className="animate-fade-in">
              <h2 className="font-serif text-xl text-navy-deep mb-1">Votre activité</h2>
              <p className="text-gray-mid text-sm mb-6">Dans quel secteur exerce votre entreprise ?</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {entrepriseSecteurs.map((s) => (
                  <button key={s.value} type="button" onClick={() => setSecteur(s.value)} aria-pressed={secteur === s.value}
                    className={`text-left px-4 py-3 rounded-lg border-2 transition-all ${secteur === s.value ? "border-gold bg-gold/5" : "border-gray-200 hover:border-gray-300"}`}>
                    <span className="text-sm font-semibold text-gray-dark block">{s.label}</span>
                    <span className="text-xs text-gray-mid">{s.desc}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="effectif" className="block text-xs font-semibold text-gray-mid mb-1">Effectif de l&apos;entreprise</label>
                  <select id="effectif" value={effectif} onChange={(e) => setEffectif(e.target.value)}
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-navy-deep">
                    <option value="1-10">1 à 10 salariés</option>
                    <option value="11-49">11 à 49 salariés</option>
                    <option value="50-249">50 à 249 salariés</option>
                    <option value="250+">250 salariés et plus</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="deja-alternant" className="block text-xs font-semibold text-gray-mid mb-1">Déjà eu un alternant ?</label>
                  <select id="deja-alternant" value={dejaAlternant} onChange={(e) => setDejaAlternant(e.target.value)}
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-navy-deep">
                    <option value="oui-cadp">Oui, via le CADP</option>
                    <option value="oui-autre">Oui, via un autre CFA</option>
                    <option value="non">Non</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end mt-8 pt-4 border-t border-gray-200">
                <button onClick={next} className="px-6 py-3 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-all">
                  Suivant →
                </button>
              </div>
            </div>
          )}

          {/* ==================== STEP 2 — MISSIONS ==================== */}
          {phase === "quiz" && step === 2 && (
            <div className="animate-fade-in">
              <h2 className="font-serif text-xl text-navy-deep mb-1">Les missions du poste</h2>
              <p className="text-gray-mid text-sm mb-6">Cochez toutes les missions que vous souhaitez confier à l&apos;alternant.</p>

              {[
                { title: "Missions commerciales", items: missionCommerciales, set: missionsComm, setter: setMissionsComm },
                { title: "Missions administratives et gestion", items: missionAdministratives, set: missionsAdmin, setter: setMissionsAdmin },
                { title: "Missions spécifiques", items: missionSpecifiques, set: missionsSpec, setter: setMissionsSpec },
              ].map((section) => (
                <div key={section.title} className="mb-6">
                  <p className="text-sm font-semibold text-gray-dark mb-3">{section.title}</p>
                  <div className="flex flex-col gap-2">
                    {section.items.map((m) => (
                      <button key={m.value} type="button" onClick={() => toggle(section.set, m.value, section.setter)} aria-pressed={section.set.has(m.value)}
                        className={`text-left px-4 py-3 rounded-lg border-2 transition-all flex items-start gap-3 ${section.set.has(m.value) ? "border-gold bg-gold/5" : "border-gray-200 hover:border-gray-300"}`}>
                        <div className={`size-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${section.set.has(m.value) ? "bg-gold border-gold" : "border-gray-300"}`}>
                          {section.set.has(m.value) && (
                            <svg aria-hidden="true" focusable="false" className="size-3 text-navy-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-gray-dark block">{m.label}</span>
                          <span className="text-xs text-gray-mid">{m.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex justify-between mt-8 pt-4 border-t border-gray-200">
                <button onClick={prev} className="px-6 py-3 bg-gray-200 text-gray-dark rounded-lg font-semibold text-sm hover:bg-gray-300 transition-all">← Précédent</button>
                <button onClick={next} className="px-6 py-3 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-all">Suivant →</button>
              </div>
            </div>
          )}

          {/* ==================== STEP 3 — CRITÈRES ==================== */}
          {phase === "quiz" && step === 3 && (
            <div className="animate-fade-in">
              <h2 className="font-serif text-xl text-navy-deep mb-1">Vos critères</h2>
              <p className="text-gray-mid text-sm mb-6">Quelques précisions pour affiner la recommandation.</p>

              <div className="mb-5">
                <p className="text-sm font-semibold text-gray-dark mb-2.5">Niveau de formation recherché (plusieurs choix possibles)</p>
                <div className="flex flex-col gap-2">
                  {[
                    { v: "tp", l: "Niveau CAP / Bac (CAP ou titre professionnel)", d: "12 à 24 mois, missions d'exécution et d'assistance" },
                    { v: "bts", l: "Niveau Bac+2 (BTS)", d: "24 mois, technicien supérieur polyvalent" },
                    { v: "bachelor", l: "Niveau Bac+3 (Bachelor)", d: "12 mois, cycle court après un Bac+2" },
                    { v: "indifferent", l: "Indifférent, conseillez-moi", d: "Le profil compte plus que le diplôme" },
                  ].map((opt) => (
                    <button key={opt.v} type="button" onClick={() => toggle(niveaux, opt.v, setNiveaux)} aria-pressed={niveaux.has(opt.v)}
                      className={`text-left px-4 py-3 rounded-lg border-2 transition-all flex items-start gap-3 ${niveaux.has(opt.v) ? "border-gold bg-gold/5" : "border-gray-200 hover:border-gray-300"}`}>
                      <div className={`size-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 ${niveaux.has(opt.v) ? "bg-gold border-gold" : "border-gray-300"}`}>
                        {niveaux.has(opt.v) && <svg aria-hidden="true" focusable="false" className="size-3 text-navy-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-gray-dark block">{opt.l}</span>
                        <span className="text-xs text-gray-mid">{opt.d}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm font-semibold text-gray-dark mb-2">Travail le samedi ?</p>
                  <div className="flex gap-2">
                    {[{ v: "oui", l: "Oui" }, { v: "non", l: "Non" }].map((o) => (
                      <button key={o.v} type="button" onClick={() => setSamedi(o.v)} aria-pressed={samedi === o.v}
                        className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-semibold transition-all ${samedi === o.v ? "border-gold bg-gold/5" : "border-gray-200 hover:border-gray-300"}`}>
                        {o.l}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-dark mb-2">Permis requis ?</p>
                  <div className="flex gap-2">
                    {[{ v: "oui", l: "Oui" }, { v: "non", l: "Non" }].map((o) => (
                      <button key={o.v} type="button" onClick={() => setPermisReq(o.v)} aria-pressed={permisReq === o.v}
                        className={`flex-1 px-4 py-2.5 rounded-lg border-2 text-sm font-semibold transition-all ${permisReq === o.v ? "border-gold bg-gold/5" : "border-gray-200 hover:border-gray-300"}`}>
                        {o.l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8 pt-4 border-t border-gray-200">
                <button onClick={prev} className="px-6 py-3 bg-gray-200 text-gray-dark rounded-lg font-semibold text-sm hover:bg-gray-300 transition-all">← Précédent</button>
                <button onClick={calculate} className="px-6 py-3 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-all">Voir les recommandations →</button>
              </div>
            </div>
          )}

          {/* ==================== RESULTS ==================== */}
          {phase === "results" && (
            <div className="animate-fade-in">
              <div className="text-center mb-6">
                <h2 className="font-serif text-xl text-navy-deep mb-1">Nos recommandations</h2>
                <p className="text-gray-mid text-sm">Voici les profils d&apos;alternants adaptés à vos besoins.</p>
              </div>

              {/* Top 3 */}
              <div className="space-y-3 mb-8">
                {results.slice(0, 3).map((r, i) => {
                  const f = r.formation;
                  const maxPts = results[0]?.points || 1;
                  const pct = Math.round((r.points / maxPts) * 100);
                  const aide = getAide(f.nc, effectif, false);
                  const rankLabel = i === 0 ? "Meilleure correspondance" : i === 1 ? "Très adapté" : "Adapté";

                  return (
                    <div key={f.key} className={`p-5 rounded-lg border-l-4 ${i === 0 ? "border-l-success bg-success/5" : i === 1 ? "border-l-gold bg-gold/5" : "border-l-gray-300 bg-gray-50"}`}>
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded mb-2 text-white ${i === 0 ? "bg-success" : i === 1 ? "bg-gold text-navy-deep" : "bg-gray-mid"}`}>
                        {rankLabel} ({pct}%)
                      </span>
                      {f.aVenir && (
                        <span className="ml-2 inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-navy-deep/10 text-navy-deep">
                          Nouveau : {f.aVenir}
                        </span>
                      )}
                      <h3 className="font-serif text-lg text-navy-deep">{f.name}</h3>
                      <p className="text-xs text-gray-mid mb-2">{f.full} · {f.niveau} · {f.duree} · Aide employeur&nbsp;: {aide.toLocaleString("fr-FR")} €</p>
                      <p className="text-gray-mid text-sm mb-3">{f.desc}</p>
                      <div className="bg-white p-3 rounded-lg text-xs text-gray-mid">
                        <strong className="text-gray-dark block mb-1">Missions confiables à ce profil :</strong>
                        <ul className="list-disc list-inside space-y-0.5">
                          {f.missions.map((m) => <li key={m}>{m}</li>)}
                        </ul>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Link href={`/formations/${SLUG_BY_KEY[f.key] ?? f.key}`}
                          className="px-4 py-2 bg-gold text-navy-deep rounded-lg font-semibold text-xs hover:bg-gold-light transition-colors">
                          Voir la fiche formation
                        </Link>
                        <Link href="/contact" className="px-4 py-2 border border-gold text-navy-deep rounded-lg font-semibold text-xs hover:bg-gold hover:text-navy-deep transition-colors">
                          Nous contacter
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Estimation de coût */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                <h3 className="font-serif text-navy-deep text-lg mb-1">
                  Estimation du coût sur {sim.duree === 12 ? "1 an" : `${sim.duree / 12} ans`}
                </h3>
                <p className="text-xs text-gray-mid mb-5">
                  Montants calculés sur la durée totale du contrat ({sim.duree} mois), à temps de présence en entreprise identique ({Math.round(sim.hEnt)}h).
                  Base de calcul : SMIC brut mensuel en vigueur = 1 867,02&nbsp;€. Aides : barème en vigueur (décret du
                  6&nbsp;mars 2026), mis à jour dès la publication des montants 2027.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label htmlFor="sim-age" className="block text-xs font-semibold text-gray-mid mb-1">Âge de l&apos;alternant</label>
                    <select id="sim-age" value={simAge} onChange={(e) => setSimAge(Number(e.target.value))}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-navy-deep">
                      <option value={17}>16-17 ans</option>
                      <option value={20}>18-20 ans</option>
                      <option value={23}>21-25 ans</option>
                      <option value={28}>26 ans et +</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="sim-formation" className="block text-xs font-semibold text-gray-mid mb-1">Type de formation</label>
                    <select id="sim-formation" value={simFormation} onChange={(e) => setSimFormation(e.target.value)}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-navy-deep">
                      <option value="cap-24">CAP (24 mois)</option>
                      <option value="tp-12">Titre pro (12 mois)</option>
                      <option value="bts-24">BTS (24 mois)</option>
                      <option value="bachelor-12">Bachelor (12 mois)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="sim-rqth" className="block text-xs font-semibold text-gray-mid mb-1">RQTH</label>
                    <select id="sim-rqth" value={simHandicap} onChange={(e) => setSimHandicap(e.target.value)}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-navy-deep">
                      <option value="non">Non</option>
                      <option value="oui">Oui</option>
                    </select>
                  </div>
                </div>

                <div className="text-center text-xs text-gray-mid mb-4">
                  {sim.tranche} : {Math.round(sim.taux * 100)}% du SMIC ({Math.round(sim.brutMens)} € brut/mois)
                </div>

                <div className="grid grid-cols-3 gap-4 text-center mb-6">
                  <div className="bg-white rounded-xl p-4">
                    <p className="text-xs text-gray-mid mb-1">Coût CDI équivalent</p>
                    <p className="text-lg font-bold text-gray-dark">{fmt(sim.coutCDI)}</p>
                    <p className="text-[10px] text-gray-mid">sur {sim.duree} mois, {Math.round(sim.hEnt)}h en entreprise</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <p className="text-xs text-gray-mid mb-1">Coût alternant</p>
                    <p className="text-lg font-bold text-navy-deep">{fmt(sim.coutNet)}</p>
                    <p className="text-[10px] text-gray-mid">sur {sim.duree} mois, aide de {fmt(sim.aide)} déduite</p>
                  </div>
                  <div className="bg-success/5 rounded-xl p-4">
                    <p className="text-xs text-gray-mid mb-1">Économie estimée</p>
                    <p className="text-lg font-bold text-success">{fmt(sim.eco)}</p>
                    <p className="text-[10px] text-success">soit {Math.round(sim.ecoPct)}% sur {sim.duree} mois</p>
                  </div>
                </div>

                {sim.type === "bachelor" && (
                  <div className="bg-cream border-l-4 border-gold rounded-lg p-3 mb-4 text-center">
                    <p className="text-sm text-gray-dark">
                      Participation employeur à la formation : <strong>750&nbsp;€</strong> (contrats Bac+3, facturée par le CFA après 45 jours de présence). À ajouter au coût ci-dessus.
                    </p>
                  </div>
                )}
                {/* Encadré avertissement */}
                <div className="bg-cream border-l-4 border-gold rounded-lg p-4 mb-5">
                  <p className="text-gray-dark text-sm italic leading-relaxed">
                    Cette estimation est fournie à titre indicatif. Le coût réel dépend de la convention collective applicable, de l&apos;âge de l&apos;alternant et de sa situation. Pour un calcul précis et personnalisé, contactez le CADP.
                  </p>
                </div>

                {/* CTA */}
                <div className="text-center">
                  <a
                    href="tel:+33475003456"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-all"
                  >
                    <svg aria-hidden="true" focusable="false" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    Obtenir un calcul précis
                  </a>
                </div>
              </div>

              {/* CTA Box */}
              <div className="bg-gradient-to-br from-navy-deep to-navy-light rounded-2xl p-7 text-center text-white mb-8">
                <h3 className="font-serif text-gold text-lg mb-2">Prêt à recruter votre alternant ?</h3>
                <p className="text-sm text-white/70 mb-4">Un conseiller CADP vous accompagne dans le recrutement et les démarches administratives.</p>
                <div className="flex gap-3 justify-center flex-wrap">
                  <a
                    href={(() => {
                      const params = new URLSearchParams();
                      params.set("source", "site_questionnaire");
                      if (results[0]) params.set("formation", results[0].key);
                      return `https://app.cadp.pro/entreprise/inscription?${params.toString()}`;
                    })()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-all"
                  >
                    Créer mon espace entreprise
                    <NewTabHint />
                  </a>
                  <a
                    href="https://app.cadp.pro/connexion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-gold text-gold rounded-lg font-semibold text-sm hover:bg-gold hover:text-navy-deep transition-all"
                  >
                    Déjà partenaire ? Mon espace
                    <NewTabHint />
                  </a>
                </div>
                <div className="flex gap-3 justify-center flex-wrap mt-3">
                  <button onClick={() => setShowContact(true)} className="px-5 py-2 bg-white/10 text-white border border-white/20 rounded-lg font-semibold text-xs hover:bg-white/20 transition-all">
                    Être recontacté(e)
                  </button>
                  <button onClick={exportPDF} className="px-5 py-2 bg-white/10 text-white border border-white/20 rounded-lg font-semibold text-xs hover:bg-white/20 transition-all">
                    Télécharger le PDF
                  </button>
                  <button onClick={restart} className="px-5 py-2 bg-gray-200/20 text-white/70 rounded-lg font-semibold text-xs hover:bg-white/10 transition-all">
                    Recommencer
                  </button>
                </div>
              </div>

              {/* Contact */}
              {showContact && !contactSent && (
                <div className="border-t-2 border-gold pt-6 animate-fade-in">
                  <h3 className="font-serif text-lg text-navy-deep mb-4">Vos coordonnées</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    {[
                      { id: "entreprise", label: "Entreprise", required: true, max: 120, auto: "organization" },
                      { id: "commune", label: "Commune", required: true, max: 80, auto: "address-level2" },
                      { id: "prenom", label: "Prénom", required: true, max: 80, auto: "given-name" },
                      { id: "nom", label: "Nom", required: true, max: 80, auto: "family-name" },
                      { id: "fonction", label: "Fonction", max: 80, auto: "organization-title" },
                      { id: "email", label: "Email", required: true, type: "email", max: 254, auto: "email" },
                      { id: "telephone", label: "Téléphone", required: true, type: "tel", max: 30, auto: "tel" },
                    ].map((field) => (
                      <div key={field.id}>
                        <label htmlFor={`contact-${field.id}`} className="block text-xs font-semibold text-gray-mid mb-1">
                          {field.label} {field.required && <span className="text-navy-deep" aria-hidden="true">*</span>}
                        </label>
                        <input id={`contact-${field.id}`} type={field.type || "text"} maxLength={field.max}
                          autoComplete={field.auto} required={field.required}
                          aria-invalid={contactSaisie?.champs.includes(field.id) || undefined}
                          aria-describedby={contactSaisie?.champs.includes(field.id) ? "contact-saisie" : undefined}
                          value={contactForm[field.id as keyof typeof contactForm]}
                          onChange={(e) => setContactForm({ ...contactForm, [field.id]: e.target.value })}
                          className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy-deep aria-invalid:border-error" />
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label htmlFor="contact-commentaire" className="block text-xs font-semibold text-gray-mid mb-1">Commentaire</label>
                    <textarea id="contact-commentaire" rows={3} maxLength={2000} value={contactForm.commentaire}
                      onChange={(e) => setContactForm({ ...contactForm, commentaire: e.target.value })}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy-deep resize-none" />
                  </div>
                  {contactSaisie && (
                    <div id="contact-saisie" role="alert" className="bg-error/10 border border-error/20 rounded-lg p-4 text-error text-sm mb-4">
                      {contactSaisie.message}
                    </div>
                  )}
                  {contactEnvoi === "error" && (
                    <div role="alert" className="bg-error/10 border border-error/20 rounded-lg p-4 text-error text-sm mb-4">
                      {contactLimite !== null
                        ? `${contactLimite} Vous pouvez aussi nous appeler au`
                        : contactRefus !== null
                          ? `Votre demande n'a pas pu être enregistrée${contactRefus ? ` : ${contactRefus}` : ". Vérifiez les informations saisies"}. Si le problème continue, appelez-nous au`
                          : "Une erreur est survenue. Appelez-nous directement au"}{" "}
                      <a href="tel:+33475003456" className="font-semibold underline">04 75 00 34 56</a>.
                    </div>
                  )}
                  <button onClick={submitContact} disabled={contactEnvoi === "submitting"}
                    className="px-6 py-3 bg-success text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                    {contactEnvoi === "submitting" ? "Envoi en cours..." : "Envoyer ma demande"}
                  </button>
                  <p className="mt-3 text-xs text-gray-mid">
                    Vos informations sont transmises au campus pour vous recontacter.{" "}
                    <Link href="/politique-de-confidentialite" className="underline">Politique de confidentialité</Link>.
                  </p>
                </div>
              )}

              {contactSent && (
                <div className="text-center py-10 animate-fade-in">
                  <div className="size-14 rounded-full bg-success/10 inline-flex items-center justify-center mb-4">
                    <svg aria-hidden="true" focusable="false" className="size-7 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-navy-deep text-lg mb-2">Demande bien reçue !</h3>
                  <p className="text-gray-mid text-sm">L&apos;équipe de direction du campus vous rappellera rapidement.</p>
                  <p className="text-xs text-gray-mid mt-2">04 75 00 34 56 · contact@cadp.pro</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="text-center text-xs text-gray-mid py-4 px-6 border-t border-gray-200">
          CADP · Campus Alternance Drôme Provence · Données confidentielles
        </div>
      </div>
    </div>
  );
}
