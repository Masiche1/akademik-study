import type { FunctionReturnType } from "convex/server";
import type { api } from "@/convex/_generated/api.js";
import { courseTitle, plainPreview } from "@/lib/teach-courses.ts";
import { masteryLevel, type MasteryLevel } from "@/lib/mastery.ts";

export type TermStudentData = NonNullable<
  FunctionReturnType<typeof api.termReports.student>
>;
export type TermKind = TermStudentData["kind"];

export const TERM_KIND_LABEL: Record<TermKind, string> = {
  midterm: "Mid-term report",
  endterm: "End-of-term report",
};

export const termReportPath = (reportId: string) =>
  `/teach/term-reports/${reportId}`;

type Score = { percent: number; level: MasteryLevel };
export type CourseSummary = Score & {
  title: string;
  conceptsMastered: number;
  conceptCount: number;
  practisedInTerm: number;
  /** Highest-mastery concepts, for the strengths list. */
  strengths: string[];
  /** Lowest-mastery practised concepts, for next steps. */
  nextSteps: string[];
};
export type SetSummary = {
  title: string;
  kind: "assignment" | "exam";
  date: string;
  result: string;
  percent: number | null;
};

export type TermSummary = {
  courses: CourseSummary[];
  sets: SetSummary[];
  /** Mean percent over marked sets in the term, or null when none are marked. */
  setAverage: number | null;
  setsDone: number;
};

const clean = (title: string) => plainPreview(title, 200);

/** Turns raw report data into the parent-facing summary: course mastery, strengths, next steps and set scores. */
export function buildTermSummary(
  data: Pick<TermStudentData, "courses" | "sets">,
): TermSummary {
  const courses = data.courses.flatMap((row): CourseSummary[] => {
    if (row.concepts.length === 0) return [];
    const concepts = row.concepts.map((c) => ({
      title: clean(c.title),
      percent: c.mastery,
      level: masteryLevel(c.mastery, c.attempted),
      attempted: c.attempted,
    }));
    // Mastery already counts unattempted questions as zero, so the course percent is the mean.
    const percent = Math.round(
      concepts.reduce((n, c) => n + c.percent, 0) / concepts.length,
    );
    const attempted = concepts.reduce((n, c) => n + c.attempted, 0);
    const started = concepts.filter((c) => c.attempted > 0);
    return [
      {
        title: courseTitle(row.courseId),
        percent,
        level: masteryLevel(percent, attempted),
        conceptsMastered: concepts.filter((c) => c.level === "mastered").length,
        conceptCount: concepts.length,
        practisedInTerm: row.practisedInTerm,
        strengths: [...started]
          .filter((c) => c.level === "mastered")
          .sort((a, b) => b.percent - a.percent)
          .slice(0, 3)
          .map((c) => c.title),
        nextSteps: [...started]
          .filter((c) => c.level !== "mastered")
          .sort((a, b) => a.percent - b.percent)
          .slice(0, 3)
          .map((c) => c.title),
      },
    ];
  });

  const sets = data.sets.map((s): SetSummary => {
    const percent =
      s.status === "marked" && s.marks !== null
        ? Math.round((100 * s.marks) / s.totalMarks)
        : null;
    const result =
      s.status === "marked"
        ? `${s.marks ?? 0}/${s.totalMarks} (${percent ?? 0}%)`
        : s.status === "marking"
          ? "Being marked"
          : s.status === "in-progress"
            ? "Not yet handed in"
            : "Not completed";
    return { title: s.title, kind: s.kind, date: s.createdAt, result, percent };
  });
  const marked = sets.filter(
    (s): s is SetSummary & { percent: number } => s.percent !== null,
  );
  return {
    courses,
    sets,
    setAverage:
      marked.length > 0
        ? Math.round(marked.reduce((n, s) => n + s.percent, 0) / marked.length)
        : null,
    setsDone: data.sets.filter(
      (s) => s.status === "marked" || s.status === "marking",
    ).length,
  };
}

/** Local calendar day as YYYY-MM-DD. */
export function localDay(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** UTC instants for the start of the first day and end of the last day, in the viewer's time zone. */
export function termWindow(startDate: string, endDate: string) {
  const [sy, sm, sd] = startDate.split("-").map(Number);
  const [ey, em, ed] = endDate.split("-").map(Number);
  return {
    startsAt: new Date(sy, sm - 1, sd, 0, 0, 0, 0).toISOString(),
    endsAt: new Date(ey, em - 1, ed, 23, 59, 59, 999).toISOString(),
  };
}

/** Parses a YYYY-MM-DD calendar day as a local date, for display. */
export const parseDay = (day: string) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d);
};
