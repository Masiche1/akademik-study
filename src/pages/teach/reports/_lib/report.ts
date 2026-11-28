import { masteryLevel, type MasteryLevel } from "@/lib/mastery.ts";

/** One concept in a course, from teachCatalog.courseConcepts. */
export type CourseConcept = {
  conceptId: string;
  title: string;
  questionCount: number;
};

export type StudentConceptTotals = {
  userId: string;
  name: string;
  concepts: {
    conceptId: string;
    title: string;
    attempted: number;
    latestCorrect: number;
    mastery: number;
    accuracy: number;
    lastAttemptAt: string;
  }[];
};

export type ConceptCell = {
  level: MasteryLevel;
  percent: number;
  attempted: number;
};

export type ConceptRow = {
  conceptId: string;
  title: string;
  questionCount: number;
  /** Mean of every student's mastery percent (students who have not started count as 0). */
  classPercent: number;
  counts: Record<MasteryLevel, number>;
};

export type ConceptReport = {
  concepts: ConceptRow[];
  /** cells[studentIndex][conceptIndex], in the same order as students and concepts. */
  cells: ConceptCell[][];
};

const emptyCounts = (): Record<MasteryLevel, number> => ({
  notStarted: 0,
  learning: 0,
  developing: 0,
  mastered: 0,
});

/** Concept mastery for every student in a class, using the same levels as the student's own progress page. */
export function buildConceptReport(
  concepts: CourseConcept[],
  students: StudentConceptTotals[],
): ConceptReport {
  const lookups = students.map(
    (s) => new Map(s.concepts.map((t) => [t.conceptId, t])),
  );
  const cells = lookups.map((map) =>
    concepts.map((c) => {
      const t = map.get(c.conceptId);
      const attempted = t?.attempted ?? 0;
      const percent = t ? t.mastery : 0;
      return { level: masteryLevel(percent, attempted), percent, attempted };
    }),
  );
  const rows = concepts.map((c, i) => {
    const counts = emptyCounts();
    let sum = 0;
    for (const row of cells) {
      counts[row[i].level] += 1;
      sum += row[i].percent;
    }
    return {
      conceptId: c.conceptId,
      title: c.title,
      questionCount: c.questionCount,
      classPercent: cells.length > 0 ? Math.round(sum / cells.length) : 0,
      counts,
    };
  });
  return { concepts: rows, cells };
}

/** Escapes one CSV field so commas, quotes and line breaks survive in Excel. */
export const csvField = (value: string | number) => {
  const s = String(value);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function toCsv(rows: (string | number)[][]): string {
  return rows.map((r) => r.map(csvField).join(",")).join("\r\n");
}

/** Starts a CSV download in the browser. The BOM lets Excel read accented names correctly. */
export function downloadCsv(filename: string, rows: (string | number)[][]) {
  const blob = new Blob(["﻿", toCsv(rows)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export const safeFilename = (s: string) =>
  s
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase() || "report";
