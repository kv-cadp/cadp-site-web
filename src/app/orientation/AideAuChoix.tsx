"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  decline,
  propositions,
  salairePremiereAnnee,
  scenes,
  type Decline,
  type Entreprise,
  type Niveau,
  type Permis,
  type Proposition,
  type Public,
  type Quand,
  type Reaction,
  type TrancheAge,
} from "@/data/aide-au-choix";
import { getUpcomingEvents } from "@/data/events";
import NewTabHint from "@/components/ui/NewTabHint";
import FormPrivacyNotice from "@/components/ui/FormPrivacyNotice";
import { candidatureUrl } from "@/lib/inscription";
import { transmettreDemande } from "@/lib/preinscription/actions";
import { envoyerParEmail } from "@/lib/preinscription/secours-email";

type Qui = "college" | "lycee" | "adulte" | "parent";

interface Option<T extends string> {
  v: T;
  l: string;
}

const QUI: Option<Qui>[] = [
  { v: "college", l: "Je suis au collège (en 3e)" },
  { v: "lycee", l: "Je suis au lycée ou étudiant(e)" },
  { v: "adulte", l: "Je suis adulte : reconversion, recherche d'emploi" },
  { v: "parent", l: "Je suis parent et je cherche pour mon enfant" },
];
const NIVEAUX: Option<Niveau>[] = [
  { v: "aucun", l: "Aucun diplôme, brevet ou classe de 3e" },
  { v: "cap", l: "CAP ou BEP" },
  { v: "bac", l: "Bac général, technologique ou professionnel" },
  { v: "bac2", l: "Bac+2 (BTS, BUT, DEUST…)" },
  { v: "bac3", l: "Bac+3 ou plus" },
];
const AGES: Option<TrancheAge>[] = [
  { v: "moins16", l: "Moins de 16 ans" },
  { v: "16-17", l: "16 ou 17 ans" },
  { v: "18-20", l: "18 à 20 ans" },
  { v: "21-25", l: "21 à 25 ans" },
  { v: "26-29", l: "26 à 29 ans" },
  { v: "30plus", l: "30 ans ou plus" },
];
const PERMIS: Option<Permis>[] = [
  { v: "vehicule", l: "Oui, avec une voiture" },
  { v: "permis", l: "Oui, sans voiture" },
  { v: "encours", l: "En cours" },
  { v: "non", l: "Non" },
];
const QUAND: Option<Quand>[] = [
  { v: "avril", l: "Dès avril 2027" },
  { v: "septembre", l: "En septembre 2027" },
  { v: "vite", l: "Le plus tôt possible" },
  { v: "nsp", l: "Je ne sais pas encore" },
];
const ENTREPRISE: Option<Entreprise>[] = [
  { v: "oui", l: "Oui" },
  { v: "cherche", l: "Je cherche" },
  { v: "non", l: "Pas encore, je ne sais pas comment faire" },
];
const REACTIONS: { v: Reaction; tu: string; parent: string }[] = [
  { v: 2, tu: "Ça me plairait", parent: "Ça lui plairait" },
  { v: 1, tu: "Pourquoi pas", parent: "Pourquoi pas" },
  { v: 0, tu: "Pas pour moi", parent: "Pas pour lui ou elle" },
];

const libelle = <T extends string>(opts: Option<T>[], v: T | "") => opts.find((o) => o.v === v)?.l ?? "-";
const euros = (n: number) => `${n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;

type Ecran =
  | { type: "qui" }
  | { type: "niveau" }
  | { type: "age" }
  | { type: "permis" }
  | { type: "scene"; i: number }
  | { type: "quand" }
  | { type: "entreprise" }
  | { type: "resultat" };

export default function AideAuChoix() {
  const [qui, setQui] = useState<Qui | "">("");
  const [niveau, setNiveau] = useState<Niveau | "">("");
  const [age, setAge] = useState<TrancheAge | "">("");
  const [permis, setPermis] = useState<Permis | "">("");
  const [reactions, setReactions] = useState<Record<string, Reaction>>({});
  const [quand, setQuand] = useState<Quand | "">("");
  const [entreprise, setEntreprise] = useState<Entreprise | "">("");
  const [index, setIndex] = useState(0);
  const titreRef = useRef<HTMLHeadingElement>(null);
  const premierRendu = useRef(true);
  // Heure du dernier changement d'écran : un double clic juste après ne sélectionne pas le texte
  const dernierChangement = useRef(0);

  const pub: Public = qui === "adulte" ? "adulte" : qui === "parent" ? "parent" : "jeune";
  const d = (t: Decline) => decline(t, pub);

  // Collégien : diplôme connu et pas de permis, deux questions en moins
  const ecrans: Ecran[] = useMemo(() => {
    const liste: Ecran[] = [{ type: "qui" }];
    if (qui !== "college") liste.push({ type: "niveau" });
    liste.push({ type: "age" });
    if (qui !== "college") liste.push({ type: "permis" });
    scenes.forEach((_, i) => liste.push({ type: "scene", i }));
    liste.push({ type: "quand" }, { type: "entreprise" }, { type: "resultat" });
    return liste;
  }, [qui]);

  const ecran = ecrans[Math.min(index, ecrans.length - 1)];
  const nbQuestions = ecrans.length - 1;

  // Focus sur le titre de chaque nouvel écran (clavier et lecteur d'écran)
  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false;
      return;
    }
    dernierChangement.current = Date.now();
    window.getSelection()?.removeAllRanges();
    titreRef.current?.focus();
    window.scrollTo({ top: 0 });
  }, [index]);

  const eviterSelection = (e: React.MouseEvent) => {
    if (e.detail > 1 && Date.now() - dernierChangement.current < 800) e.preventDefault();
  };

  const suivant = () => setIndex((i) => Math.min(i + 1, ecrans.length - 1));
  const precedent = () => setIndex((i) => Math.max(i - 1, 0));
  const recommencer = () => {
    setQui(""); setNiveau(""); setAge(""); setPermis(""); setReactions({}); setQuand(""); setEntreprise("");
    setIndex(0);
  };

  const choisirQui = (v: Qui) => {
    setQui(v);
    if (v === "college") {
      setNiveau("aucun");
      setPermis("non");
    }
    suivant();
  };

  const niveauRetenu: Niveau = niveau || "aucun";
  const props = useMemo(() => propositions(reactions, niveauRetenu), [reactions, niveauRetenu]);
  const plairait = props.filter((p) => p.accessible && p.reaction === 2);
  const explorer = props.filter((p) => p.accessible && p.reaction === 1);
  const plusTard = props.filter((p) => !p.accessible);

  return (
    <div className="min-h-screen bg-navy-deep/95 py-5 px-4" onMouseDown={eviterSelection}>
      <div className="max-w-[760px] mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-br from-navy-deep to-navy-light text-white px-6 py-7 text-center">
          <h1 className="font-serif text-xl md:text-2xl text-gold mb-1">
            {d({ tu: "Quel métier pourrait te plaire ?", vous: "Quel métier pourrait vous plaire ?", enfant: "Quel métier pourrait plaire à votre enfant ?" })}
          </h1>
          <p className="text-sm text-cream/80 max-w-xl mx-auto">
            {d({
              tu: "Douze situations de travail réelles. Tu dis ce qui te plaît, on te montre les formations qui y mènent, avec ce qu'il faut savoir. Environ 3 minutes, sans inscription.",
              vous: "Douze situations de travail réelles. Vous dites ce qui vous plaît, nous vous montrons les formations qui y mènent, avec ce qu'il faut savoir. Environ 3 minutes, sans inscription.",
              enfant: "Douze situations de travail réelles. Vous dites ce qui plairait à votre enfant, nous vous montrons les formations qui y mènent, avec ce qu'il faut savoir. Environ 3 minutes, sans inscription.",
            })}
          </p>
          {ecran.type !== "resultat" && (
            <div
              role="progressbar"
              aria-label="Progression"
              aria-valuemin={0}
              aria-valuemax={nbQuestions}
              aria-valuenow={index}
              className="w-full h-1 bg-white/15 rounded mt-4 overflow-hidden"
            >
              <div className="h-full bg-gold rounded transition-all" style={{ width: `${(index / nbQuestions) * 100}%` }} />
            </div>
          )}
        </div>

        <div className="p-6 md:p-9">
          {ecran.type === "qui" && (
            <Question titreRef={titreRef} titre="Pour commencer, qui êtes-vous ?">
              <Choix options={QUI} valeur={qui} onChoix={choisirQui} />
            </Question>
          )}

          {ecran.type === "niveau" && (
            <Question
              titreRef={titreRef}
              titre={d({
                tu: "Quel est ton dernier diplôme, obtenu ou en cours ?",
                vous: "Quel est votre dernier diplôme, obtenu ou en cours ?",
                enfant: "Quel est le dernier diplôme de votre enfant, obtenu ou en cours ?",
              })}
              onRetour={precedent}
            >
              <Choix options={NIVEAUX} valeur={niveau} onChoix={(v) => { setNiveau(v); suivant(); }} />
            </Question>
          )}

          {ecran.type === "age" && (
            <Question
              titreRef={titreRef}
              titre={d({ tu: "Quel âge as-tu ?", vous: "Quel âge avez-vous ?", enfant: "Quel âge a votre enfant ?" })}
              aide="L'apprentissage est ouvert de 16 à 29 ans, dès 15 ans après la 3e, et sans limite d'âge avec une reconnaissance de handicap (RQTH)."
              onRetour={precedent}
            >
              <Choix options={AGES} valeur={age} onChoix={(v) => { setAge(v); suivant(); }} />
            </Question>
          )}

          {ecran.type === "permis" && (
            <Question
              titreRef={titreRef}
              titre={d({
                tu: "As-tu le permis de conduire ?",
                vous: "Avez-vous le permis de conduire ?",
                enfant: "Votre enfant a-t-il ou elle le permis de conduire ?",
              })}
              aide="Il n'est pas obligatoire, mais il compte pour certains métiers."
              onRetour={precedent}
            >
              <Choix options={PERMIS} valeur={permis} onChoix={(v) => { setPermis(v); suivant(); }} />
            </Question>
          )}

          {ecran.type === "scene" && (
            <SceneEcran
              titreRef={titreRef}
              numero={ecran.i + 1}
              total={scenes.length}
              texte={d(scenes[ecran.i].texte)}
              aussi={scenes[ecran.i].aussi}
              consigne={d({
                tu: "Est-ce que ça te plairait ?",
                vous: "Est-ce que ça vous plairait ?",
                enfant: "Est-ce que ça plairait à votre enfant ?",
              })}
              valeur={reactions[scenes[ecran.i].code]}
              parent={pub === "parent"}
              onChoix={(v) => { setReactions((r) => ({ ...r, [scenes[ecran.i].code]: v })); suivant(); }}
              onRetour={precedent}
            />
          )}

          {ecran.type === "quand" && (
            <Question
              titreRef={titreRef}
              titre={d({
                tu: "Quand voudrais-tu commencer ?",
                vous: "Quand voudriez-vous commencer ?",
                enfant: "Quand votre enfant voudrait-il ou elle commencer ?",
              })}
              onRetour={precedent}
            >
              <Choix options={QUAND} valeur={quand} onChoix={(v) => { setQuand(v); suivant(); }} />
            </Question>
          )}

          {ecran.type === "entreprise" && (
            <Question
              titreRef={titreRef}
              titre={d({
                tu: "As-tu déjà trouvé une entreprise pour ton alternance ?",
                vous: "Avez-vous déjà trouvé une entreprise pour votre alternance ?",
                enfant: "Votre enfant a-t-il ou elle déjà trouvé une entreprise ?",
              })}
              onRetour={precedent}
            >
              <Choix options={ENTREPRISE} valeur={entreprise} onChoix={(v) => { setEntreprise(v); suivant(); }} />
            </Question>
          )}

          {ecran.type === "resultat" && (
            <Resultat
              titreRef={titreRef}
              pub={pub}
              qui={qui}
              niveau={niveauRetenu}
              age={age}
              permis={permis}
              quand={quand}
              entreprise={entreprise}
              plairait={plairait}
              explorer={explorer}
              plusTard={plusTard}
              onRetour={precedent}
              onRecommencer={recommencer}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Écrans
// ============================================================

function Question({
  titreRef, titre, aide, onRetour, children,
}: {
  titreRef: React.RefObject<HTMLHeadingElement | null>;
  titre: string;
  aide?: string;
  onRetour?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="animate-fade-in">
      <h2 ref={titreRef} tabIndex={-1} className="font-serif text-xl text-navy-deep mb-2 focus:outline-none">
        {titre}
      </h2>
      {aide && <p className="text-sm text-gray-mid mb-5">{aide}</p>}
      <div className={aide ? "" : "mt-5"}>{children}</div>
      {onRetour && <BoutonRetour onClick={onRetour} />}
    </div>
  );
}

function Choix<T extends string>({ options, valeur, onChoix }: { options: Option<T>[]; valeur: T | ""; onChoix: (v: T) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          aria-pressed={valeur === o.v}
          onClick={() => onChoix(o.v)}
          className={`text-left px-5 py-4 rounded-xl border-2 text-base transition-colors ${
            valeur === o.v ? "border-gold bg-gold/5 font-semibold" : "border-gray-200 hover:border-navy-deep/40"
          }`}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

function BoutonRetour({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="mt-6 text-sm text-gray-mid underline underline-offset-2 hover:text-navy-deep">
      ← Question précédente
    </button>
  );
}

function SceneEcran({
  titreRef, numero, total, texte, aussi, consigne, valeur, parent, onChoix, onRetour,
}: {
  titreRef: React.RefObject<HTMLHeadingElement | null>;
  numero: number;
  total: number;
  texte: string;
  aussi: string;
  consigne: string;
  valeur: Reaction | undefined;
  parent: boolean;
  onChoix: (v: Reaction) => void;
  onRetour: () => void;
}) {
  return (
    <div className="animate-fade-in">
      <h2 ref={titreRef} tabIndex={-1} className="text-sm font-semibold uppercase tracking-wider text-gray-mid mb-3 focus:outline-none">
        Situation {numero} sur {total}
      </h2>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-3">
        <p className="text-lg md:text-xl text-navy-deep leading-relaxed">{texte}</p>
      </div>
      <p className="text-sm text-gray-mid mb-6">Le même métier existe aussi dans : {aussi}.</p>
      <p className="font-semibold text-gray-dark mb-3">{consigne}</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {REACTIONS.map((r) => (
          <button
            key={r.v}
            type="button"
            aria-pressed={valeur === r.v}
            onClick={() => onChoix(r.v)}
            className={`px-4 py-4 rounded-xl border-2 text-base font-semibold transition-colors ${
              valeur === r.v ? "border-gold bg-gold/5" : "border-gray-200 hover:border-navy-deep/40"
            }`}
          >
            {parent ? r.parent : r.tu}
          </button>
        ))}
      </div>
      <BoutonRetour onClick={onRetour} />
    </div>
  );
}

function Resultat({
  titreRef, pub, qui, niveau, age, permis, quand, entreprise, plairait, explorer, plusTard, onRetour, onRecommencer,
}: {
  titreRef: React.RefObject<HTMLHeadingElement | null>;
  pub: Public;
  qui: Qui | "";
  niveau: Niveau;
  age: TrancheAge | "";
  permis: Permis | "";
  quand: Quand | "";
  entreprise: Entreprise | "";
  plairait: Proposition[];
  explorer: Proposition[];
  plusTard: Proposition[];
  onRetour: () => void;
  onRecommencer: () => void;
}) {
  const d = (t: Decline) => decline(t, pub);
  const jpo = useMemo(() => getUpcomingEvents().find((e) => e.category === "jpo" && e.date), []);
  const jpoTexte = jpo?.date
    ? new Date(`${jpo.date}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })
    : null;
  const rien = plairait.length === 0 && explorer.length === 0;

  return (
    <div className="animate-fade-in">
      <h2 ref={titreRef} tabIndex={-1} className="font-serif text-2xl text-navy-deep mb-2 focus:outline-none">
        {rien
          ? d({ tu: "Rien ne t'a vraiment parlé ? C'est normal.", vous: "Rien ne vous a vraiment parlé ? C'est normal.", enfant: "Rien ne semble lui correspondre ? C'est normal." })
          : d({ tu: "Voici ce qui pourrait te plaire", vous: "Voici ce qui pourrait vous plaire", enfant: "Voici ce qui pourrait plaire à votre enfant" })}
      </h2>
      <p className="text-sm text-gray-mid mb-6">
        {rien
          ? d({
              tu: "Choisir un métier sans l'avoir vu, c'est difficile. Le mieux est d'en parler avec nous ou de venir voir.",
              vous: "Choisir un métier sans l'avoir vu, c'est difficile. Le mieux est d'en parler avec nous ou de venir voir.",
              enfant: "Choisir un métier sans l'avoir vu, c'est difficile. Le mieux est d'en parler avec nous ou de venir voir, ensemble.",
            })
          : d({
              tu: "Ces formations apparaissent uniquement parce qu'elles correspondent à tes réponses et à ton diplôme. Pas de classement caché.",
              vous: "Ces formations apparaissent uniquement parce qu'elles correspondent à vos réponses et à votre diplôme. Pas de classement caché.",
              enfant: "Ces formations apparaissent uniquement parce qu'elles correspondent à vos réponses et au diplôme de votre enfant. Pas de classement caché.",
            })}
      </p>

      {age === "30plus" && (
        <Encart>
          {d({
            tu: "À partir de 30 ans, l'apprentissage reste possible dans certains cas, notamment avec une reconnaissance de handicap (RQTH). Appelle-nous, on regarde ta situation.",
            vous: "À partir de 30 ans, l'apprentissage reste possible dans certains cas, notamment avec une reconnaissance de handicap (RQTH). Appelez-nous, nous regardons votre situation.",
            enfant: "À partir de 30 ans, l'apprentissage reste possible dans certains cas, notamment avec une reconnaissance de handicap (RQTH). Appelez-nous, nous regardons la situation.",
          })}{" "}
          <a href="tel:+33475003456" className="font-semibold underline">04 75 00 34 56</a>.
        </Encart>
      )}
      {age === "moins16" && (
        <Encart>
          Le contrat d&apos;apprentissage peut commencer dès 15 ans, une fois la classe de 3e terminée.
        </Encart>
      )}

      {plairait.length > 0 && (
        <Groupe titre={d({ tu: "Ça te plairait", vous: "Ça vous plairait", enfant: "Ça lui plairait" })}>
          {plairait.map((p) => <Carte key={p.formation.code} p={p} pub={pub} age={age} permis={permis} />)}
        </Groupe>
      )}
      {explorer.length > 0 && (
        <Groupe titre="À explorer">
          {explorer.map((p) => <Carte key={p.formation.code} p={p} pub={pub} age={age} permis={permis} />)}
        </Groupe>
      )}
      {plusTard.length > 0 && (
        <Groupe titre="Pas encore accessible">
          <ul className="space-y-2 text-sm text-gray-mid">
            {plusTard.map((p) => (
              <li key={p.formation.code}>
                <Link href={`/formations/${p.formation.slug}`} className="font-semibold text-navy-deep underline decoration-gold underline-offset-2">
                  {p.formation.nom}
                </Link>{" "}
                : {p.formation.raisonAcces}.
              </li>
            ))}
          </ul>
        </Groupe>
      )}

      {rien && (
        <div className="grid sm:grid-cols-2 gap-3 mb-8">
          {jpoTexte && (
            <div className="rounded-xl border-2 border-gray-200 p-5">
              <p className="font-semibold text-navy-deep mb-1">Journée portes ouvertes</p>
              <p className="text-sm text-gray-mid">Le {jpoTexte}, de 9 h à 16 h, au campus de Pierrelatte. Parents bienvenus.</p>
            </div>
          )}
          <div className="rounded-xl border-2 border-gray-200 p-5">
            <p className="font-semibold text-navy-deep mb-1">D&apos;autres pistes</p>
            <p className="text-sm text-gray-mid">
              L&apos;Onisep présente tous les métiers et les formations, en dehors du CADP aussi :{" "}
              <a href="https://www.onisep.fr" target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-deep underline decoration-gold underline-offset-2">
                onisep.fr<NewTabHint />
              </a>.
            </p>
          </div>
        </div>
      )}

      {entreprise && (
        <div className="bg-navy-deep/5 rounded-xl p-5 mb-8">
          <p className="font-semibold text-navy-deep mb-1">La suite</p>
          <p className="text-sm text-gray-dark">
            {entreprise === "oui"
              ? d({
                  tu: "Tu as déjà une entreprise : c'est un vrai atout. Candidate, et nous préparons le contrat avec elle.",
                  vous: "Vous avez déjà une entreprise : c'est un vrai atout. Candidatez, et nous préparons le contrat avec elle.",
                  enfant: "Votre enfant a déjà une entreprise : c'est un vrai atout. Il ou elle peut candidater, et nous préparons le contrat avec l'entreprise.",
                })
              : d({
                  tu: "Pas encore d'entreprise ? C'est le cas de la plupart des candidats. Le campus t'accompagne dans ta recherche d'employeur.",
                  vous: "Pas encore d'entreprise ? C'est le cas de la plupart des candidats. Le campus vous accompagne dans votre recherche d'employeur.",
                  enfant: "Pas encore d'entreprise ? C'est le cas de la plupart des candidats. Le campus accompagne votre enfant dans sa recherche d'employeur.",
                })}
          </p>
        </div>
      )}

      <Rappel
        pub={pub}
        qui={qui}
        niveau={niveau}
        age={age}
        permis={permis}
        quand={quand}
        entreprise={entreprise}
        plairait={plairait}
        explorer={explorer}
      />

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <button type="button" onClick={onRetour} className="text-gray-mid underline underline-offset-2 hover:text-navy-deep">
          ← Revenir à la dernière question
        </button>
        <button type="button" onClick={onRecommencer} className="text-gray-mid underline underline-offset-2 hover:text-navy-deep">
          Recommencer
        </button>
      </div>
    </div>
  );
}

function Encart({ children }: { children: React.ReactNode }) {
  return <div className="bg-gray-50 border-l-4 border-navy-deep rounded-lg p-4 text-sm text-gray-dark mb-6">{children}</div>;
}

function Groupe({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h3 className="font-serif text-lg text-navy-deep mb-3">{titre}</h3>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Carte({ p, pub, age, permis }: { p: Proposition; pub: Public; age: TrancheAge | ""; permis: Permis | "" }) {
  const f = p.formation;
  const reponse = p.reaction === 2 ? (pub === "parent" ? "« Ça lui plairait »" : "« Ça me plairait »") : "« Pourquoi pas »";
  const pourquoi = decline(
    {
      tu: `Tu as répondu ${reponse} à la situation : ${p.scene.lieu}.`,
      vous: `Vous avez répondu ${reponse} à la situation : ${p.scene.lieu}.`,
      enfant: `Vous avez répondu ${reponse} à la situation : ${p.scene.lieu}.`,
    },
    pub,
  );
  const aSavoir = [...f.contraintes];
  if (f.permisUtile && (permis === "non" || permis === "encours")) aSavoir.push("Le permis de conduire est très utile pour ce métier");

  return (
    <article className="rounded-xl border-2 border-gray-200 p-5">
      {f.aVenir && (
        <p className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-navy-deep/10 text-navy-deep mb-2">
          Nouveau : {f.aVenir}
        </p>
      )}
      <h4 className="font-serif text-lg text-navy-deep">
        {f.nom} <span className="font-sans text-sm text-gray-mid font-normal">· {f.intitule}</span>
      </h4>
      <p className="text-sm text-gray-mid mt-1 mb-3">{pourquoi}</p>
      <ul className="text-sm text-gray-dark space-y-1 mb-3">
        <li><strong>Niveau :</strong> {f.niveau}, {f.duree} en alternance</li>
        <li><strong>Entrée :</strong> {f.entree}</li>
        {age && (
          <li>
            <strong>Salaire minimum en 1re année :</strong> {euros(salairePremiereAnnee(age))} brut par mois
          </li>
        )}
      </ul>
      {aSavoir.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-dark mb-3">
          <strong className="block mb-1">Bon à savoir</strong>
          <ul className="list-disc list-inside space-y-0.5">
            {aSavoir.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <Link href={`/formations/${f.slug}`} className="px-4 py-2 border-2 border-navy-deep text-navy-deep rounded-lg font-semibold text-sm hover:bg-navy-deep hover:text-white transition-colors">
          Voir la fiche
        </Link>
        <a
          href={candidatureUrl(f.code, "site_aide_choix")}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-colors"
        >
          {pub === "parent" ? "Voir comment candidater" : "Candidater"}
          <NewTabHint />
        </a>
      </div>
    </article>
  );
}

// ============================================================
// Demande de rappel
// ============================================================

function Rappel({
  pub, qui, niveau, age, permis, quand, entreprise, plairait, explorer,
}: {
  pub: Public;
  qui: Qui | "";
  niveau: Niveau;
  age: TrancheAge | "";
  permis: Permis | "";
  quand: Quand | "";
  entreprise: Entreprise | "";
  plairait: Proposition[];
  explorer: Proposition[];
}) {
  const [ouvert, setOuvert] = useState(false);
  const [champs, setChamps] = useState({ prenom: "", nom: "", email: "", telephone: "", ville: "", commentaire: "" });
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [etat, setEtat] = useState<"idle" | "envoi" | "envoye" | "erreur">("idle");
  const [refus, setRefus] = useState<string | null>(null);
  const vous = pub !== "jeune";

  const valider = () => {
    const e: Record<string, string> = {};
    if (!champs.prenom.trim()) e.prenom = "Le prénom est requis";
    if (!champs.nom.trim()) e.nom = "Le nom est requis";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(champs.email.trim())) e.email = "L'email n'est pas valide";
    const tel = champs.telephone.trim();
    if (tel.length < 6 || tel.length > 30) e.telephone = "Le numéro de téléphone n'est pas valide";
    setErreurs(e);
    return Object.keys(e).length === 0;
  };

  const envoyer = async () => {
    if (!valider()) return;
    setEtat("envoi");
    setRefus(null);
    const retenues = [...plairait, ...explorer];
    const resume = [
      `Aide au choix. Profil : ${libelle(QUI, qui)}. Diplôme : ${libelle(NIVEAUX, niveau)}. Âge : ${libelle(AGES, age)}.`,
      `Permis : ${libelle(PERMIS, permis)}. Entrée souhaitée : ${libelle(QUAND, quand)}. Entreprise : ${libelle(ENTREPRISE, entreprise)}.`,
      `Ça plairait : ${plairait.map((p) => p.formation.nom).join(", ") || "-"}.`,
      `Pourquoi pas : ${explorer.map((p) => p.formation.nom).join(", ") || "-"}.`,
      champs.commentaire.trim() ? `Commentaire : ${champs.commentaire.trim()}` : "",
    ].filter(Boolean).join("\n").slice(0, 2000);

    try {
      const r = await transmettreDemande({
        intention: "orientation",
        prenom: champs.prenom,
        nom: champs.nom,
        email: champs.email,
        telephone: champs.telephone,
        formations: retenues.map((p) => p.formation.code).slice(0, 8),
        recommandations: retenues.slice(0, 5).map((p) => `${p.formation.nom} : ${p.formation.intitule}`.slice(0, 120)),
        situation: libelle(QUI, qui).slice(0, 80),
        ville: champs.ville.trim() || undefined,
        message: resume,
        source: "site_aide_choix",
        url_source: "site_orientation",
      });
      if (r.ok) {
        setEtat("envoye");
        return;
      }
      if (r.limite || r.refus !== undefined) {
        setRefus(r.limite ? "limite" : r.refus ?? "");
        setEtat("erreur");
        return;
      }
    } catch {
      // Action serveur injoignable : envoi de secours ci-dessous
    }
    const ok = await envoyerParEmail({
      subject: `Aide au choix : ${champs.prenom} ${champs.nom}`,
      from_name: `${champs.prenom} ${champs.nom}`,
      email: champs.email,
      telephone: champs.telephone,
      ville: champs.ville || "-",
      resume,
      source: "site_orientation",
    });
    setEtat(ok ? "envoye" : "erreur");
  };

  if (etat === "envoye") {
    return (
      <div role="status" className="bg-success/10 rounded-xl p-5">
        <p className="font-semibold text-navy-deep">Demande bien reçue.</p>
        <p className="text-sm text-gray-dark">
          {vous ? "Un conseiller du campus vous rappelle rapidement." : "Un conseiller du campus te rappelle rapidement."}
        </p>
      </div>
    );
  }

  if (!ouvert) {
    return (
      <div className="bg-gradient-to-br from-navy-deep to-navy-light rounded-2xl p-6 text-center text-white">
        <p className="font-serif text-lg text-gold mb-2">Envie d&apos;en parler ?</p>
        <p className="text-sm text-white/80 mb-4">
          {vous
            ? "Un conseiller du campus vous rappelle pour faire le point, sans engagement."
            : "Un conseiller du campus te rappelle pour faire le point, sans engagement."}
        </p>
        <button type="button" onClick={() => setOuvert(true)} className="px-6 py-3 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-colors">
          Être rappelé(e)
        </button>
      </div>
    );
  }

  const champ = (id: keyof typeof champs, label: string, opts: { type?: string; max: number; auto: string; requis?: boolean }) => (
    <div>
      <label htmlFor={`rappel-${id}`} className="block text-sm font-medium text-gray-dark mb-1">
        {label} {opts.requis && <span className="text-navy-deep" aria-hidden="true">*</span>}
      </label>
      <input
        id={`rappel-${id}`}
        type={opts.type ?? "text"}
        maxLength={opts.max}
        autoComplete={opts.auto}
        required={opts.requis}
        value={champs[id]}
        aria-invalid={erreurs[id] ? true : undefined}
        aria-describedby={erreurs[id] ? `rappel-${id}-erreur` : undefined}
        onChange={(e) => setChamps({ ...champs, [id]: e.target.value })}
        className={`w-full px-3 py-2.5 border-2 rounded-lg text-sm focus:outline-none focus:border-navy-deep ${erreurs[id] ? "border-error" : "border-gray-200"}`}
      />
      {erreurs[id] && <p id={`rappel-${id}-erreur`} className="text-error text-xs mt-1">{erreurs[id]}</p>}
    </div>
  );

  return (
    <div className="border-t-2 border-gold pt-6">
      <h3 className="font-serif text-lg text-navy-deep mb-4">{vous ? "Vos coordonnées" : "Tes coordonnées"}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {champ("prenom", "Prénom", { max: 80, auto: "given-name", requis: true })}
        {champ("nom", "Nom", { max: 80, auto: "family-name", requis: true })}
        {champ("email", "Email", { type: "email", max: 254, auto: "email", requis: true })}
        {champ("telephone", "Téléphone", { type: "tel", max: 30, auto: "tel", requis: true })}
        {champ("ville", "Ville", { max: 80, auto: "address-level2" })}
      </div>
      <div className="mb-4">
        <label htmlFor="rappel-commentaire" className="block text-sm font-medium text-gray-dark mb-1">Commentaire</label>
        <textarea
          id="rappel-commentaire"
          rows={3}
          maxLength={1500}
          value={champs.commentaire}
          onChange={(e) => setChamps({ ...champs, commentaire: e.target.value })}
          className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy-deep resize-none"
        />
      </div>
      {etat === "erreur" && (
        <div role="alert" className="bg-error/10 border border-error/20 rounded-lg p-4 text-error text-sm mb-4">
          {refus === "limite"
            ? "Trop de demandes ont été envoyées depuis cette connexion. Réessayez dans quelques minutes, ou appelez-nous au"
            : refus !== null
              ? `La demande n'a pas pu être enregistrée${refus ? ` : ${refus}` : ". Vérifiez les informations saisies"}. Si le problème continue, appelez-nous au`
              : "Une erreur est survenue. Appelez-nous directement au"}{" "}
          <a href="tel:+33475003456" className="font-semibold underline">04 75 00 34 56</a>.
        </div>
      )}
      <button
        type="button"
        onClick={envoyer}
        disabled={etat === "envoi"}
        className="px-6 py-3 bg-success text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {etat === "envoi" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
      <div className="mt-4">
        <FormPrivacyNotice vous={vous} />
      </div>
    </div>
  );
}
