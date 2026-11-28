import { writeFileSync } from "node:fs";
import { expect, test } from "vitest";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { buildTermPdf } from "./term-pdf.ts";
import type { TermStudentData } from "./term-report.ts";

const concept = (id: string, title: string, mastery: number) => ({
  conceptId: id as Id<"concepts">,
  title,
  attempted: 3,
  latestCorrect: 2,
  mastery,
  accuracy: 66,
  lastAttemptAt: "2026-09-15T00:00:00Z",
});

const student = (name: string): TermStudentData => ({
  title: "Autumn 2026 mid-term",
  kind: "midterm",
  startDate: "2026-09-01",
  endDate: "2026-10-31",
  className: "10B Mathematics",
  orgName: "Northside High",
  teacherName: "Tara Teacher",
  studentName: name,
  comment: "Zoë has worked hard this term. ".repeat(40),
  courses: ["mathematics:10", "biology:10"].map((courseId, ci) => ({
    courseId,
    practisedInTerm: 12,
    concepts: Array.from({ length: 8 }, (_, i) =>
      concept(`c${ci}-${i}`, `Concept ${i + 1}`, (i * 13 + ci * 7) % 100),
    ),
  })),
  sets: Array.from({ length: 12 }, (_, i) => ({
    title: `Set ${i + 1}`,
    kind: i % 3 ? ("assignment" as const) : ("exam" as const),
    createdAt: "2026-09-10T09:00:00Z",
    totalMarks: 10,
    status: (i % 4 ? "marked" : "marking") as "marked" | "marking",
    marks: i % 10,
  })),
});

test("builds a multi-page PDF per student with long content", () => {
  const doc = buildTermPdf([student("Zoë Brontë"), student("Sam Student")]);
  expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(4);
  const out = doc.output("arraybuffer");
  expect(out.byteLength).toBeGreaterThan(5000);
  // Opt-in preview for layout review: TERM_PDF_OUT=/tmp/x.pdf
  const target = process.env.TERM_PDF_OUT;
  if (target) writeFileSync(target, Buffer.from(out));
});
