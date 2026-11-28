/** Codes des formations acceptés dans une demande entreprise. */
export const CODES_FORMATIONS = [
  "mco", "ndrc", "gpme", "cg", "mos", "rqse", "advf", "amrh", "cshcr", "psr", "recep", "asms",
] as const;

export type CodeFormation = (typeof CODES_FORMATIONS)[number];

export function estCodeFormation(k: string): k is CodeFormation {
  return (CODES_FORMATIONS as readonly string[]).includes(k);
}
