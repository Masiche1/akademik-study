import { describe, expect, test } from "vitest";
import { buildConceptReport, toCsv } from "./report.ts";

const concepts = [
  { conceptId: "c1", title: "Fractions", questionCount: 5 },
  { conceptId: "c2", title: "Decimals", questionCount: 4 },
];

const student = (
  userId: string,
  name: string,
  rows: { conceptId: string; attempted: number; mastery: number }[],
) => ({
  userId,
  name,
  concepts: rows.map((r) => ({
    conceptId: r.conceptId,
    title: r.conceptId === "c1" ? "Fractions" : "Decimals",
    attempted: r.attempted,
    latestCorrect: r.attempted,
    mastery: r.mastery,
    accuracy: 100,
    lastAttemptAt: "2026-09-01T00:00:00Z",
  })),
});

describe("buildConceptReport", () => {
  test("uses each student's stored mastery and counts not-started students as 0", () => {
    const report = buildConceptReport(concepts, [
      student("a", "Ann", [{ conceptId: "c1", attempted: 5, mastery: 100 }]),
      student("b", "Ben", []),
    ]);
    expect(report.cells[0][0]).toEqual({
      level: "mastered",
      percent: 100,
      attempted: 5,
    });
    expect(report.cells[1][0]).toEqual({
      level: "notStarted",
      percent: 0,
      attempted: 0,
    });
    expect(report.concepts[0]).toMatchObject({
      conceptId: "c1",
      classPercent: 50,
      counts: { mastered: 1, notStarted: 1, learning: 0, developing: 0 },
    });
  });

  test("maps stored mastery to the app's mastery levels", () => {
    const report = buildConceptReport(concepts, [
      student("a", "Ann", [
        { conceptId: "c1", attempted: 3, mastery: 60 },
        { conceptId: "c2", attempted: 2, mastery: 20 },
      ]),
    ]);
    expect(report.cells[0][0].level).toBe("developing");
    expect(report.cells[0][1].level).toBe("learning");
  });
});

test("CSV escapes commas, quotes and line breaks", () => {
  expect(toCsv([["Smith, Jo", 'Say "hi"', "a\nb", 5]])).toBe(
    '"Smith, Jo","Say ""hi""","a\nb",5',
  );
});
