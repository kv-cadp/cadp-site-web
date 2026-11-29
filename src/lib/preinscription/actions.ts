"use server";

import { headers } from "next/headers";
import { z } from "zod";

/**
 * Transmission des candidatures, demandes d'information et demandes du test
 * d'orientation à CADP Connect (POST /api/portail/candidat/pre-inscription).
 *
 * La clé partagée SITE_PREINSCRIPTION_KEY ne quitte jamais le serveur du site.
 * Une demande refusée pour ses données (400) est signalée au candidat. Pour toute
 * autre réponse, ou sans réponse, `{ ok: false }` invite le formulaire à l'envoyer
 * par e-mail (Web3Forms) : aucune demande n'est perdue.
 */

// Adresse de l'application : variable Vercel CADP_CONNECT_URL, propre à chaque environnement.
const CADP_CONNECT_URL = process.env.CADP_CONNECT_URL?.trim().replace(/\/+$/, "");
const TIMEOUT_MS = 8_000;

const RATE_LIMIT_WINDOW_MS = 10 * 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, { windowStart: number; count: number }>();

function getClientIp(forwardedFor: string | null): string {
  if (!forwardedFor) return "unknown";
  return forwardedFor.split(",")[0]?.trim() || "unknown";
}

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
const demandeSchema = z.object({
  intention: z.enum(["candidature", "information", "orientation"]),
  prenom: z.string().trim().min(1).max(80),
  nom: z.string().trim().min(1).max(80),
  email: z.string().trim().max(254),
  telephone: z.string().trim().min(6).max(30),
  formations: z.array(code).max(8),
  profil: z.string().max(3).optional(),
  recommandations: z.array(z.string().trim().max(120)).max(5).optional(),
  situation: z.string().trim().max(80).optional(),
  ville: z.string().trim().max(80).optional(),
  // Facultative, AAAA-MM-JJ
  date_naissance: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  message: z.string().trim().max(2000).optional(),
  source: code.optional(),
  url_source: code.optional(),
  // Accord de présentation aux entreprises : candidature seulement
  consentement_rgpd: z.literal(true).optional(),
  botcheck: z.boolean().optional(),
});

export type DemandeCadpConnect = z.input<typeof demandeSchema>;

export type ResultatDemande =
  | { ok: true; statut: "cree" | "existant" }
  // refus : demande refusée pour ses données (400) ; le motif est montré au candidat,
  // sans envoi de secours (une demande refusée ne doit pas afficher de remerciement).
  | { ok: false; limite?: true; refus?: string };

export async function transmettreDemande(payload: DemandeCadpConnect): Promise<ResultatDemande> {
  const parsed = demandeSchema.safeParse(payload);
  if (!parsed.success) return { ok: false };
  const { botcheck, ...demande } = parsed.data;

  // Honeypot : robot détecté, succès simulé sans transmission
  if (botcheck) return { ok: true, statut: "cree" };

  const h = await headers();
  if (isRateLimited(getClientIp(h.get("x-forwarded-for")))) return { ok: false, limite: true };

  const cle = process.env.SITE_PREINSCRIPTION_KEY;
  if (!CADP_CONNECT_URL) {
    console.error("[preinscription] CADP_CONNECT_URL is missing. Set it in Vercel project environment variables.");
    return { ok: false };
  }
  if (!cle) {
    console.error("[preinscription] SITE_PREINSCRIPTION_KEY is missing. Set it in Vercel project environment variables.");
    return { ok: false };
  }

  try {
    const response = await fetch(`${CADP_CONNECT_URL}/api/portail/candidat/pre-inscription`, {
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
    if (response.status === 429) return { ok: false, limite: true };
    // Données refusées : motif affiché au candidat. Tout autre code part en secours.
    if (response.status === 400) {
      console.error(`[preinscription] refus 400 (${demande.intention}):`, body.error ?? body.message);
      return { ok: false, refus: (body.error ?? body.message ?? "").toString().slice(0, 300) };
    }
    console.error(`[preinscription] CADP Connect ${response.status} (${demande.intention}):`, body.error ?? "réponse inattendue");
  } catch (error) {
    console.error(`[preinscription] CADP Connect injoignable (${demande.intention}):`, error);
  }
  return { ok: false };
}
