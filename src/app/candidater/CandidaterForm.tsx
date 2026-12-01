"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormPrivacyNotice from "@/components/ui/FormPrivacyNotice";
import { scrollBehavior } from "@/lib/utils";
import NewTabHint from "@/components/ui/NewTabHint";
import ConsentCheckbox from "@/components/ui/ConsentCheckbox";
import { transmettreDemande } from "@/lib/preinscription/actions";
import { envoyerParEmail } from "@/lib/preinscription/secours-email";

type Intention = "candidater" | "info" | "orientation" | null;
type Status = "idle" | "submitting" | "success" | "error";
/** cree / existant : enregistrée dans CADP Connect ; email : envoi de secours par Web3Forms */
type Resultat = "cree" | "existant" | "email";

const formationsList = [
  { code: "mco", label: "BTS MCO\u00a0: Management Commercial Opérationnel" },
  { code: "ndrc", label: "BTS NDRC\u00a0: Négociation et Digitalisation de la Relation Client" },
  { code: "gpme", label: "BTS GPME\u00a0: Gestion de la PME" },
  { code: "cg", label: "BTS CG\u00a0: Comptabilité et Gestion" },
  { code: "mos", label: "BTS MOS\u00a0: Management Opérationnel de la Sécurité" },
  { code: "rqse", label: "Bachelor RQSE\u00a0: Responsable Qualité Sécurité Environnement" },
  { code: "advf", label: "TP ADVF\u00a0: Assistant de vie aux familles" },
  { code: "amrh", label: "BTS AMRH\u00a0: Administration, management et ressources humaines (rentrée 2027)" },
  { code: "cshcr", label: "CAP CSHCR\u00a0: Commercialisation et services en hôtel-café-restaurant (avril 2027)" },
  { code: "psr", label: "CAP PSR\u00a0: Production et service en restaurations (avril 2027)" },
  { code: "recep", label: "TP Réceptionniste hôtellerie et hôtellerie de plein air (avril 2027)" },
  { code: "asms", label: "TP ASMS\u00a0: Agent de service médico-social (avril 2027)" },
];

const inputClass =
  "w-full px-4 py-3 rounded-lg border-2 border-gray-200 text-base sm:text-sm transition-all focus:outline-none focus:border-navy-deep";

interface CandidaterFormProps {
  /** ?formation= : arrivée depuis le bouton « Je candidate » d'une fiche */
  formationInitiale?: string;
  /** ?source= : bouton du site à l'origine de la demande, enregistré en url_source */
  source?: string;
}

/** Date AAAA-MM-JJ réelle, entre 1930 et aujourd'hui. */
function dateNaissanceValide(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== iso) return false;
  return iso >= "1930-01-01" && d.getTime() <= Date.now();
}

const MAX_FORMATIONS = 8;

export default function CandidaterForm({ formationInitiale, source }: CandidaterFormProps) {
  const depuisFiche = formationsList.some((f) => f.code === formationInitiale);
  const urlSource = source && /^[a-z0-9_]{1,40}$/.test(source) ? source : "site_candidater";
  const [intention, setIntention] = useState<Intention>(depuisFiche ? "candidater" : null);
  const [step, setStep] = useState(depuisFiche ? 2 : 1);
  const [selectedFormations, setSelectedFormations] = useState<Set<string>>(
    new Set(depuisFiche && formationInitiale ? [formationInitiale] : []),
  );
  const [question, setQuestion] = useState("");
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [dateNaissance, setDateNaissance] = useState("");
  const [refus, setRefus] = useState<string | null>(null);
  const [situation, setSituation] = useState("");
  const [consentement, setConsentement] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [resultat, setResultat] = useState<Resultat | null>(null);
  const [limite, setLimite] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const successRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (status === "success") {
      successRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    }
  }, [status]);

  function chooseIntention(i: Intention) {
    if (i === "orientation") {
      router.push("/orientation");
      return;
    }
    setIntention(i);
    setStep(2);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }

  function toggleFormation(code: string) {
    const next = new Set(selectedFormations);
    if (next.has(code)) next.delete(code);
    else next.add(code);
    setSelectedFormations(next);
  }

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!prenom.trim()) e.prenom = "Le prénom est requis";
    if (!nom.trim()) e.nom = "Le nom est requis";
    if (!email.trim()) e.email = "L'email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "L'email n'est pas valide";
    const tel = telephone.trim();
    if (!tel) e.telephone = "Le téléphone est requis";
    else if (tel.length < 6 || tel.length > 30) e.telephone = "Le numéro de téléphone n'est pas valide";
    if (dateNaissance && !dateNaissanceValide(dateNaissance)) e.dateNaissance = "La date de naissance n'est pas valide";
    if (intention === "candidater" && selectedFormations.size === 0) e.formations = "Sélectionne au moins une formation";
    else if (selectedFormations.size > MAX_FORMATIONS) e.formations = `Sélectionne ${MAX_FORMATIONS} formations au plus`;
    if (intention === "info" && !question.trim()) e.question = "Dis-nous ce que tu veux savoir";
    if (intention === "candidater" && !consentement) e.consentement = "Coche cette case pour envoyer ta candidature";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const botcheck = (ev.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked ?? false;
    if (!validate()) return;

    setStatus("submitting");
    setLimite(false);
    setRefus(null);
    const candidature = intention === "candidater";

    // 1. CADP Connect : prospect créé, lien d'accès à l'espace envoyé pour une candidature
    try {
      const r = await transmettreDemande({
        intention: candidature ? "candidature" : "information",
        prenom, nom, email, telephone,
        date_naissance: dateNaissance || undefined,
        formations: Array.from(selectedFormations),
        situation: situation || undefined,
        message: question.trim() || undefined,
        url_source: urlSource,
        consentement_rgpd: candidature ? true : undefined,
        botcheck,
      });
      if (r.ok) {
        setResultat(r.statut);
        setStatus("success");
        return;
      }
      if (r.limite) {
        setLimite(true);
        setStatus("error");
        return;
      }
      if (r.refus !== undefined) {
        // Demande refusée par CADP Connect : on l'affiche, sans envoi de secours
        setRefus(r.refus);
        setStatus("error");
        return;
      }
    } catch {
      // Action serveur injoignable : envoi de secours ci-dessous
    }

    // 2. Secours : la demande part par e-mail à l'équipe, comme avant CADP Connect
    const formationsText = Array.from(selectedFormations)
      .map((c) => formationsList.find((f) => f.code === c)?.label || c)
      .join(", ");
    const envoye = await envoyerParEmail({
      subject: `[CADP ${candidature ? "Candidature" : "Demande d'info"}] ${prenom} ${nom}`,
      from_name: `${prenom} ${nom}`,
      email,
      telephone,
      situation,
      intention: candidature ? "Candidature" : "Demande d'information",
      formations: formationsText || "Non précisé",
      question: question || "-",
      source: urlSource,
    });
    if (envoye) {
      setResultat("email");
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  // Envoi de secours : lien vers l'inscription CADP Connect (sans données personnelles dans l'URL)
  function buildInscriptionUrl(): string {
    const params = new URLSearchParams();
    params.set("source", urlSource);
    const firstFormation = Array.from(selectedFormations)[0];
    if (firstFormation) params.set("formation", firstFormation);
    return `https://app.cadp.pro/inscription?${params.toString()}`;
  }

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <>
      {/* HERO */}
      <section className="bg-navy-deep py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-white mb-4">
            Parlons de ton projet
          </h1>
          <p className="text-cream/70 max-w-lg mx-auto">
            Que tu saches exactement ce que tu veux ou que tu hésites encore, on est là pour t&apos;aider.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">

          {/* ==================== SUCCESS ==================== */}
          {status === "success" && (
            <div ref={successRef} className="scroll-mt-48 bg-[#E8F5E9] border border-[#2E7D4F]/20 rounded-xl p-8 text-center animate-fade-in">
              <div className="size-14 rounded-full bg-[#2E7D4F]/10 inline-flex items-center justify-center mb-4">
                <svg aria-hidden="true" focusable="false" className="size-7 text-[#2E7D4F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-serif text-xl text-navy-deep mb-2">C&apos;est envoyé !</h2>
              <p className="text-[#2E7D4F] font-medium mb-1">
                On te recontacte sous 48h.
              </p>
              {resultat === "email" ? (
                intention === "candidater" && (
                  <>
                    <p className="text-gray-mid text-sm mb-6">
                      En attendant, tu peux créer ton espace candidat pour avancer sur ton dossier.
                    </p>
                    <a
                      href={buildInscriptionUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-colors"
                    >
                      Créer mon espace candidat →
                      <NewTabHint />
                    </a>
                  </>
                )
              ) : (
                <p className="text-gray-mid text-sm max-w-md mx-auto">
                  {intention !== "candidater"
                    ? "Tu vas recevoir un e-mail qui confirme la réception de ta question."
                    : resultat === "existant"
                      ? "Tu as déjà un espace candidat : on vient de t'envoyer par e-mail un lien pour t'y connecter, valable 24 heures."
                      : "Ta candidature est enregistrée. Tu vas recevoir un e-mail avec un lien pour ouvrir ton espace candidat, sans mot de passe, valable 3 jours."}
                  {" "}Pense à regarder dans tes courriers indésirables.
                </p>
              )}
            </div>
          )}

          {/* ==================== STEP 1 — INTENTION ==================== */}
          {status !== "success" && step === 1 && (
            <div className="animate-fade-in">
              <h2 className="font-serif text-2xl text-navy-deep mb-2 text-center">
                Par où veux-tu commencer ?
              </h2>
              <div className="w-16 h-1 mx-auto bg-gold rounded-full mb-10" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Candidater */}
                <button
                  type="button"
                  onClick={() => chooseIntention("candidater")}
                  className="bg-navy-medium rounded-2xl p-6 text-left hover:bg-navy-light transition-colors group"
                >
                  <div className="size-12 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <svg aria-hidden="true" focusable="false" className="size-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-lg text-gold mb-2">Je veux candidater</h3>
                  <p className="text-cream/60 text-sm">
                    J&apos;ai choisi ma ou mes formations et je veux démarrer mon inscription.
                  </p>
                </button>

                {/* Info */}
                <button
                  type="button"
                  onClick={() => chooseIntention("info")}
                  className="bg-navy-medium rounded-2xl p-6 text-left hover:bg-navy-light transition-colors group"
                >
                  <div className="size-12 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <svg aria-hidden="true" focusable="false" className="size-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-lg text-gold mb-2">Je veux des informations</h3>
                  <p className="text-cream/60 text-sm">
                    Je m&apos;intéresse au CADP mais j&apos;ai encore des questions avant de me décider.
                  </p>
                </button>

                {/* Orientation */}
                <button
                  type="button"
                  onClick={() => chooseIntention("orientation")}
                  className="bg-navy-medium rounded-2xl p-6 text-left hover:bg-navy-light transition-colors group"
                >
                  <div className="size-12 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <svg aria-hidden="true" focusable="false" className="size-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-lg text-gold mb-2">Je ne sais pas encore</h3>
                  <p className="text-cream/60 text-sm">
                    Je ne sais pas quelle formation me correspond.
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* ==================== STEP 2 — FORMULAIRE ==================== */}
          {status !== "success" && step === 2 && intention && (
            <div className="animate-fade-in">
              {/* Retour */}
              <button
                type="button"
                onClick={() => { setStep(1); setIntention(null); }}
                className="text-gray-mid hover:text-navy-deep text-sm font-medium transition-colors flex items-center gap-1 mb-8"
              >
                <svg aria-hidden="true" focusable="false" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Retour
              </button>

              <h2 className="font-serif text-2xl text-navy-deep mb-2">
                {intention === "candidater" ? "Ta candidature" : "Ta question"}
              </h2>
              <div className="w-16 h-1 bg-gold rounded-full mb-8" />

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                <p className="text-xs text-gray-mid">Les champs marqués d&apos;un astérisque (*) sont obligatoires.</p>

                {/* Formations */}
                <div>
                  <p id="formations-label" className="text-sm font-medium text-gray-dark mb-1">
                    {intention === "candidater"
                      ? <>Formation(s) souhaitée(s) <span className="text-navy-deep" aria-hidden="true">*</span></>
                      : "Formation(s) qui t'intéresse(nt)"}
                  </p>
                  {intention === "candidater" && (
                    <p className="text-xs text-gray-mid mb-3">Tu peux en sélectionner plusieurs si tu hésites entre deux formations.</p>
                  )}
                  <div
                    role="group"
                    aria-labelledby="formations-label"
                    aria-describedby={errors.formations ? "formations-error" : undefined}
                    className="space-y-2"
                  >
                    {formationsList.map((f) => (
                      <button
                        key={f.code}
                        type="button"
                        aria-pressed={selectedFormations.has(f.code)}
                        onClick={() => toggleFormation(f.code)}
                        className={`w-full text-left px-4 py-3 rounded-lg border-2 text-sm transition-all flex items-center gap-3 ${
                          selectedFormations.has(f.code)
                            ? "border-gold bg-gold/5"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className={`size-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                            selectedFormations.has(f.code) ? "bg-gold border-gold" : "border-gray-300"
                          }`}
                        >
                          {selectedFormations.has(f.code) && (
                            <svg aria-hidden="true" focusable="false" className="size-3 text-navy-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className="text-gray-dark font-medium">{f.label}</span>
                      </button>
                    ))}
                  </div>
                  {errors.formations && <p id="formations-error" className="text-error text-xs mt-1">{errors.formations}</p>}
                </div>

                {/* Question (info only) */}
                {intention === "info" && (
                  <div>
                    <label htmlFor="question" className="block text-sm font-medium text-gray-dark mb-1.5">
                      Ta question <span className="text-navy-deep" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="question"
                      name="question"
                      required
                      aria-invalid={errors.question ? true : undefined}
                      aria-describedby={errors.question ? "question-error" : undefined}
                      rows={4}
                      maxLength={2000}
                      value={question}
                      onChange={(e) => { setQuestion(e.target.value); if (errors.question) setErrors({ ...errors, question: "" }); }}
                      className={`${inputClass} resize-none ${errors.question ? "border-error" : ""}`}
                      placeholder="Dis-nous ce que tu veux savoir..."
                    />
                    {errors.question && <p id="question-error" className="text-error text-xs mt-1">{errors.question}</p>}
                  </div>
                )}

                {/* Coordonnées */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="prenom" className="block text-sm font-medium text-gray-dark mb-1.5">
                      Prénom <span className="text-navy-deep" aria-hidden="true">*</span>
                    </label>
                    <input type="text" id="prenom" name="prenom" autoComplete="given-name" required maxLength={80} value={prenom}
                      aria-invalid={errors.prenom ? true : undefined}
                      aria-describedby={errors.prenom ? "prenom-error" : undefined}
                      onChange={(e) => { setPrenom(e.target.value); if (errors.prenom) setErrors({ ...errors, prenom: "" }); }}
                      className={`${inputClass} ${errors.prenom ? "border-error" : ""}`}
                      placeholder="Ton prénom" />
                    {errors.prenom && <p id="prenom-error" className="text-error text-xs mt-1">{errors.prenom}</p>}
                  </div>
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-gray-dark mb-1.5">
                      Nom <span className="text-navy-deep" aria-hidden="true">*</span>
                    </label>
                    <input type="text" id="nom" name="nom" autoComplete="family-name" required maxLength={80} value={nom}
                      aria-invalid={errors.nom ? true : undefined}
                      aria-describedby={errors.nom ? "nom-error" : undefined}
                      onChange={(e) => { setNom(e.target.value); if (errors.nom) setErrors({ ...errors, nom: "" }); }}
                      className={`${inputClass} ${errors.nom ? "border-error" : ""}`}
                      placeholder="Ton nom" />
                    {errors.nom && <p id="nom-error" className="text-error text-xs mt-1">{errors.nom}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-dark mb-1.5">
                    Email <span className="text-navy-deep" aria-hidden="true">*</span>
                  </label>
                  <input type="email" id="email" name="email" autoComplete="email" required maxLength={254} value={email}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors({ ...errors, email: "" }); }}
                    className={`${inputClass} ${errors.email ? "border-error" : ""}`}
                    placeholder="ton.email@example.com" />
                  {errors.email && <p id="email-error" className="text-error text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="telephone" className="block text-sm font-medium text-gray-dark mb-1.5">
                    Téléphone <span className="text-navy-deep" aria-hidden="true">*</span>
                  </label>
                  <input type="tel" id="telephone" name="telephone" autoComplete="tel" required minLength={6} maxLength={30} value={telephone}
                    aria-invalid={errors.telephone ? true : undefined}
                    aria-describedby={errors.telephone ? "telephone-error" : undefined}
                    onChange={(e) => { setTelephone(e.target.value); if (errors.telephone) setErrors({ ...errors, telephone: "" }); }}
                    className={`${inputClass} ${errors.telephone ? "border-error" : ""}`}
                    placeholder="06 XX XX XX XX" />
                  {errors.telephone && <p id="telephone-error" className="text-error text-xs mt-1">{errors.telephone}</p>}
                </div>

                <div>
                  <label htmlFor="date_naissance" className="block text-sm font-medium text-gray-dark mb-1.5">
                    Date de naissance <span className="font-normal text-gray-mid">(facultatif)</span>
                  </label>
                  <input type="date" id="date_naissance" name="date_naissance" autoComplete="bday" value={dateNaissance}
                    min="1930-01-01" max={new Date().toISOString().slice(0, 10)}
                    aria-invalid={errors.dateNaissance ? true : undefined}
                    aria-describedby={errors.dateNaissance ? "date_naissance-aide date_naissance-error" : "date_naissance-aide"}
                    onChange={(e) => { setDateNaissance(e.target.value); if (errors.dateNaissance) setErrors({ ...errors, dateNaissance: "" }); }}
                    className={`${inputClass} ${errors.dateNaissance ? "border-error" : ""}`} />
                  <p id="date_naissance-aide" className="text-gray-mid text-xs mt-1">
                    Utile si tu as moins de 18 ans : les coordonnées de ton représentant légal te seront demandées ensuite, dans ton espace candidat.
                  </p>
                  {errors.dateNaissance && <p id="date_naissance-error" className="text-error text-xs mt-1">{errors.dateNaissance}</p>}
                </div>

                <div>
                  <label htmlFor="situation" className="block text-sm font-medium text-gray-dark mb-1.5">
                    Situation actuelle
                  </label>
                  <select id="situation" name="situation" value={situation}
                    onChange={(e) => setSituation(e.target.value)}
                    className={`${inputClass} bg-white`}>
                    <option value="">Sélectionne</option>
                    <option value="Lycéen(ne)">Lycéen(ne)</option>
                    <option value="Étudiant(e)">Étudiant(e)</option>
                    <option value="Salarié(e)">Salarié(e)</option>
                    <option value="Demandeur d'emploi">Demandeur d&apos;emploi</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                {/* Accord de présentation aux entreprises : candidature seulement */}
                {intention === "candidater" && (
                  <ConsentCheckbox
                    id="consentement"
                    checked={consentement}
                    onChange={(c) => { setConsentement(c); if (errors.consentement) setErrors({ ...errors, consentement: "" }); }}
                    error={errors.consentement}
                  />
                )}

                {/* Error */}
                {status === "error" && (
                  <div role="alert" className="bg-error/10 border border-error/20 rounded-lg p-4 text-error text-sm">
                    {refus !== null
                      ? `Ta demande n'a pas pu être enregistrée${refus ? ` : ${refus}` : ". Vérifie les informations saisies"}. Si le problème continue, appelle-nous au`
                      : limite
                        ? "Trop de demandes envoyées depuis ta connexion. Réessaie dans quelques minutes ou appelle-nous au"
                        : "Une erreur est survenue. Appelle-nous directement au"}{" "}
                    <a href="tel:+33475003456" className="font-semibold underline">04 75 00 34 56</a>.
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full px-6 py-3.5 bg-gold text-navy-deep rounded-lg font-semibold text-base hover:bg-gold-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting"
                    ? "Envoi en cours..."
                    : intention === "candidater" ? "Envoyer ma candidature" : "Envoyer ma question"}
                </button>

                <FormPrivacyNotice candidature={intention === "candidater"} />
              </form>
            </div>
          )}

          {/* Lien orientation en bas */}
          {status !== "success" && step === 2 && (
            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <Link
                href="/orientation"
                className="inline-flex items-center gap-2 text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep text-sm transition-colors"
              >
                Pas encore sûr de ta formation ? Fais le test d&apos;orientation
                <svg aria-hidden="true" focusable="false" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
