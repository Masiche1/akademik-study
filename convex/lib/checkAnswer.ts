import type { Answer } from "../schema/content.ts";

/* Shared by the browser (instant feedback) and the backend (trusted marking for progress). */

export type Response =
  | { type: "mcq"; index: number | null }
  | { type: "numeric"; raw: string }
  | { type: "text"; raw: string };

/** Normalises free text so "  Acute Angle. " matches "acute angle". */
export function normaliseText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.,;:!?]+$/g, "")
    .trim();
}

/** Spacing- and digit-grouping-insensitive form: "80,000 + 6" equals "80000+6". */
function compactText(raw: string): string {
  return normaliseText(raw)
    .replace(/(\d)[,\s](?=\d{3}\b)/g, "$1")
    .replace(/\s+/g, "");
}

/** Parses "1,250", "KSh 1 250", "12.5 cm", "3/4" or "-2" into a number. */
export function parseNumber(raw: string): number | null {
  const cleaned = raw
    .toLowerCase()
    .replace(/ksh\.?|sh\.?/g, "")
    .replace(/,/g, "")
    .replace(/\s+/g, "")
    .replace(/[a-z°%²³]+$/g, "");
  if (cleaned === "") return null;
  const fraction = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(cleaned);
  if (fraction) {
    const den = Number(fraction[2]);
    return den === 0 ? null : Number(fraction[1]) / den;
  }
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function isAnswerEmpty(response: Response): boolean {
  return response.type === "mcq"
    ? response.index === null
    : response.raw.trim() === "";
}

export function checkAnswer(answer: Answer, response: Response): boolean {
  if (answer.type === "mcq" && response.type === "mcq") {
    return response.index === answer.correctIndex;
  }
  if (answer.type === "numeric" && response.type === "numeric") {
    const n = parseNumber(response.raw);
    if (n === null) return false;
    // Default tolerance absorbs floating point noise only
    const tolerance = answer.tolerance ?? 1e-9;
    return Math.abs(n - answer.value) <= tolerance;
  }
  if (answer.type === "text" && response.type === "text") {
    const given = compactText(response.raw);
    return answer.accepted.some((a) => compactText(a) === given);
  }
  return false;
}

export function emptyResponse(answer: Answer): Response {
  return answer.type === "mcq"
    ? { type: "mcq", index: null }
    : { type: answer.type, raw: "" };
}
