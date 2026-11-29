"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { CODES_FORMATIONS } from "./codes";

/**
 * Transmission des demandes du questionnaire entreprise (/entreprise-besoin)
 * à CADP Connect. La clé partagée SITE_PREINSCRIPTION_KEY ne quitte jamais le
 * serveur du site. Une demande refusée pour ses données (400) est signalée à
 * l'employeur ; pour toute autre réponse, ou sans réponse, `{ ok: false }`
 * invite le formulaire à l'envoyer par e-mail : aucune demande n'est perdue.
 */

// Adresse de l'application : variable Vercel CADP_CONNECT_URL, propre à chaque environnement.
const CADP_CONNECT_URL = process.env.CADP_CONNECT_URL?.trim().replace(/\/+$/, "");
const TIMEOUT_MS = 8_000;
// Message du plafond de CADP Connect (429), repris tel quel pour le limiteur du site.
const MESSAGE_LIMITE = "Trop de demandes, réessayez plus tard.";

const RATE_LIMIT_WINDOW_MS = 10 * 60_000;
const RATE_LIMIT_MAX = 10;
const rateLimitStore = new Map<string, { windowStart: number; count: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore) {
    if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) rateLimitStore.delete(key);
  }
  const current = rateLimitStore.get(ip);
  if (!current) {
    rateLimitStore.set(ip, { windowStart: now, count: 1 });
    return false;
  }
  if (current.count >= RATE_LIMIT_MAX) return true;
  current.count += 1;
  return false;
}

// Règles des champs du formulaire
const code = z.string().regex(/^[a-z0-9_]{1,40}$/);
const facultatif = (max: number) => z.string().trim().max(max).optional();

const demandeSchema = z
  .object({
    raison_sociale: z.string().trim().min(1).max(120),
    commune: z.string().trim().min(1).max(80),
    prenom: z.string().trim().min(1).max(80),
    nom: z.string().trim().min(1).max(80),
    fonction: facultatif(80),
    email: z.string().trim().email().max(254),
    telephone: z.string().trim().min(6).max(30),
    effectif: facultatif(40),
    secteur: facultatif(80),
    missions: z.array(z.string().trim().min(1).max(60)).max(12),
    formations: z.array(z.enum(CODES_FORMATIONS)).max(3),
    commentaire: facultatif(2000),
    source: code.optional(),
    url_source: code.optional(),
    botcheck: z.boolean().optional(),
  })
  .refine((d) => d.missions.length + d.formations.length > 0);

export type DemandeEntreprise = z.input<typeof demandeSchema>;

export type ResultatDemandeEntreprise =
  | { ok: true; statut: "cree" | "existant" }
  // limite : trop de demandes (429 ou limiteur du site), message montré tel quel.
  // refus : demande refusée pour ses données (400) ; motif montré à l'employeur, sans secours.
  | { ok: false; limite?: string; refus?: string };

export async function transmettreDemandeEntreprise(payload: DemandeEntreprise): Promise<ResultatDemandeEntreprise> {
  const parsed = demandeSchema.safeParse(payload);
  if (!parsed.success) return { ok: false };
  const { botcheck, ...demande } = parsed.data;

  if (botcheck) return { ok: true, statut: "cree" };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) return { ok: false, limite: MESSAGE_LIMITE };

  const cle = process.env.SITE_PREINSCRIPTION_KEY;
  if (!CADP_CONNECT_URL) {
    console.error("[entreprise] CADP_CONNECT_URL is missing. Set it in Vercel project environment variables.");
    return { ok: false };
  }
  if (!cle) {
    console.error("[entreprise] SITE_PREINSCRIPTION_KEY is missing. Set it in Vercel project environment variables.");
    return { ok: false };
  }

  try {
    const response = await fetch(`${CADP_CONNECT_URL}/api/portail/entreprise/demande`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-cadp-site-key": cle },
      body: JSON.stringify(demande),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    const body = (await response.json().catch(() => ({}))) as { statut?: string; error?: string; message?: string };
    if (response.ok && (body.statut === "cree" || body.statut === "existant")) {
      return { ok: true, statut: body.statut };
    }
    if (response.status === 429) {
      return { ok: false, limite: (body.error ?? MESSAGE_LIMITE).toString().slice(0, 300) };
    }
    if (response.status === 400) {
      console.error("[entreprise] refus 400:", body.error ?? body.message);
      return { ok: false, refus: (body.error ?? body.message ?? "").toString().slice(0, 300) };
    }
    console.error(`[entreprise] CADP Connect ${response.status}:`, body.error ?? "réponse inattendue");
  } catch (error) {
    console.error("[entreprise] CADP Connect injoignable:", error);
  }
  return { ok: false };
}
