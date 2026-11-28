/* Pure progress rules (unit tested). A question counts by its LATEST result, so fixing a
 * mistake raises mastery and a later slip lowers it again. */

export type ConceptCounts = {
  /** Distinct questions tried at least once */
  attempted: number;
  /** Distinct questions whose latest attempt was correct */
  latestCorrect: number;
  /** Every submission, including retries */
  attemptCount: number;
  correctAttempts: number;
};

export const EMPTY_COUNTS: ConceptCounts = {
  attempted: 0,
  latestCorrect: 0,
  attemptCount: 0,
  correctAttempts: 0,
};

/** Counts after one submission. `previous` is the question's last result, or null if first try. */
export function applyAttempt(
  counts: ConceptCounts,
  previous: boolean | null,
  correct: boolean,
): ConceptCounts {
  const firstTry = previous === null;
  const delta = (correct ? 1 : 0) - (previous === true ? 1 : 0);
  return {
    attempted: counts.attempted + (firstTry ? 1 : 0),
    latestCorrect: Math.max(0, counts.latestCorrect + delta),
    attemptCount: counts.attemptCount + 1,
    correctAttempts: counts.correctAttempts + (correct ? 1 : 0),
  };
}

/** Share of the whole concept answered correctly (0-100). */
export function masteryPercent(
  latestCorrect: number,
  questionCount: number,
): number {
  if (questionCount <= 0) return 0;
  return Math.min(100, Math.round((100 * latestCorrect) / questionCount));
}

/** Share of the tried questions currently correct (0-100). */
export function accuracyPercent(
  latestCorrect: number,
  attempted: number,
): number {
  if (attempted <= 0) return 0;
  return Math.round((100 * latestCorrect) / attempted);
}

export type MasteryLevel =
  "notStarted" | "learning" | "developing" | "mastered";

export const MASTERED_AT = 80;
export const DEVELOPING_AT = 50;
/** A concept is weak when at least this many questions were tried and accuracy is below WEAK_BELOW. */
export const WEAK_MIN_ATTEMPTED = 2;
export const WEAK_BELOW = 60;

export function masteryLevel(mastery: number, attempted: number): MasteryLevel {
  if (attempted === 0) return "notStarted";
  if (mastery >= MASTERED_AT) return "mastered";
  if (mastery >= DEVELOPING_AT) return "developing";
  return "learning";
}

export function isWeak(attempted: number, accuracy: number): boolean {
  return attempted >= WEAK_MIN_ATTEMPTED && accuracy < WEAK_BELOW;
}
