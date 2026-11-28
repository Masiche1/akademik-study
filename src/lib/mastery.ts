/* Client-side mastery display helpers. The thresholds match convex/lib/mastery.ts
 * so teachers see the same levels learners see on their own progress page. */

export type MasteryLevel =
  "notStarted" | "learning" | "developing" | "mastered";

export const MASTERED_AT = 80;
export const DEVELOPING_AT = 50;

export const MASTERY_LABEL: Record<MasteryLevel, string> = {
  notStarted: "Not started",
  learning: "Learning",
  developing: "Developing",
  mastered: "Mastered",
};

export const MASTERY_STYLE: Record<
  MasteryLevel,
  { text: string; bar: string }
> = {
  notStarted: { text: "text-muted-foreground", bar: "bg-muted-foreground/30" },
  learning: { text: "text-destructive", bar: "bg-destructive" },
  developing: { text: "text-chart-1", bar: "bg-chart-1" },
  mastered: { text: "text-chart-3", bar: "bg-chart-3" },
};

/** Whole-number share of marks earned; 0 when nothing is available. */
export const markPercent = (earned: number, available: number) =>
  available > 0 ? Math.round((earned / available) * 100) : 0;

/** Level for a concept given its stored mastery percent and how many questions were tried. */
export function masteryLevel(mastery: number, attempted: number): MasteryLevel {
  if (attempted === 0) return "notStarted";
  if (mastery >= MASTERED_AT) return "mastered";
  if (mastery >= DEVELOPING_AT) return "developing";
  return "learning";
}

/** Level for a percent computed from raw marks, when no stored mastery exists. */
export function levelFromPercent(
  percent: number,
  attempted: number,
): MasteryLevel {
  return masteryLevel(percent, attempted);
}
