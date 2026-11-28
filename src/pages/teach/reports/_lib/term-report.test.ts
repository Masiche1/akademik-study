import { describe, expect, test } from "vitest";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { buildTermSummary, termWindow } from "./term-report.ts";

const concept = (
  id: string,
  title: string,
  mastery: number,
  attempted: number,
) => ({
  conceptId: id as Id<"concepts">,
  title,
  attempted,
  latestCorrect: attempted,
  mastery,
  accuracy: 100,
  lastAttemptAt: "2026-09-15T00:00:00Z",
});

const data = {
  courses: [
    {
      courseId: "mathematics:10",
      practisedInTerm: 3,
      concepts: [
        concept("c1", "Algebra", 100, 4),
        concept("c2", "Geometry", 30, 2),
        concept("c3", "Trigonometry", 0, 0),
      ],
    },
  ],
  sets: [
    {
      title: "A",
      kind: "assignment" as const,
      createdAt: "2026-09-02T00:00:00Z",
      totalMarks: 10,
      status: "marked" as const,
      marks: 8,
    },
    {
      title: "B",
      kind: "exam" as const,
      createdAt: "2026-09-09T00:00:00Z",
      totalMarks: 20,
      status: "marking" as const,
      marks: 5,
    },
    {
      title: "C",
      kind: "assignment" as const,
      createdAt: "2026-09-10T00:00:00Z",
      totalMarks: 5,
      status: "not-done" as const,
      marks: null,
    },
  ],
};

describe("buildTermSummary", () => {
  test("strengths, next steps and the set average use only marked work", () => {
    const summary = buildTermSummary(data);
    const c = summary.courses[0];
    expect(c.title).toBe("Mathematics · Grade 10");
    expect(c.conceptsMastered).toBe(1);
    expect(c.strengths).toEqual(["Algebra"]);
    expect(c.nextSteps).toEqual(["Geometry"]);
    expect(summary.setAverage).toBe(80);
    expect(summary.setsDone).toBe(2);
    expect(summary.sets.map((s) => s.result)).toEqual([
      "8/10 (80%)",
      "Being marked",
      "Not completed",
    ]);
  });

  test("no courses or sets produces empty sections", () => {
    const summary = buildTermSummary({ courses: [], sets: [] });
    expect(summary.courses).toEqual([]);
    expect(summary.setAverage).toBeNull();
  });
});

test("the term window spans whole local days", () => {
  const { startsAt, endsAt } = termWindow("2026-09-01", "2026-09-01");
  expect(Date.parse(endsAt) - Date.parse(startsAt)).toBe(86_400_000 - 1);
});
