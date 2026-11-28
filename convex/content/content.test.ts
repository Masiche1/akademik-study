import { describe, expect, it } from "vitest";
import katex from "katex";
import { ALL_GRADES } from "./all.ts";

/** Sums "M1 A1", "B2", "M1A1" style mark codes. */
function sumMarks(code: string): number {
  const matches = code.match(/[MABmab]\s*(\d+)/g) ?? [];
  return matches.reduce((t, m) => t + Number(m.replace(/\D/g, "")), 0);
}

function mathSegments(text: string): string[] {
  return text.split("$").filter((_, i) => i % 2 === 1);
}

const questions = ALL_GRADES.flatMap((g) =>
  g.strands.flatMap((s) =>
    s.subStrands.flatMap((sub) =>
      sub.concepts.flatMap((c) =>
        c.questions.map((q) => ({ grade: g.grade, concept: c.slug, q })),
      ),
    ),
  ),
);

const allStrings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : Array.isArray(value)
      ? value.flatMap(allStrings)
      : value && typeof value === "object"
        ? Object.values(value).flatMap(allStrings)
        : [];

describe("curated content", () => {
  it("has content", () => {
    expect(questions.length).toBeGreaterThan(0);
  });

  it("uses globally unique question keys", () => {
    const keys = questions.map((x) => x.q.key);
    const seen = new Set<string>();
    const dupes = keys.filter((k) => (seen.has(k) ? true : (seen.add(k), false)));
    expect(dupes).toEqual([]);
  });

  it("has valid answers", () => {
    const bad = questions.filter(({ q }) => {
      if (q.answer.type === "mcq") {
        const { options, correctIndex } = q.answer;
        return (
          options.length < 2 ||
          correctIndex < 0 ||
          correctIndex >= options.length ||
          new Set(options).size !== options.length
        );
      }
      if (q.answer.type === "numeric") return !Number.isFinite(q.answer.value);
      return q.answer.accepted.length === 0;
    });
    expect(bad.map((x) => x.q.key)).toEqual([]);
  });

  it("has markscheme marks that sum to the question total", () => {
    const bad = questions
      .map(({ q }) => ({
        key: q.key,
        marks: q.marks,
        awarded: q.markscheme.steps.reduce((t, s) => t + sumMarks(s.marks), 0),
      }))
      .filter((x) => x.awarded !== x.marks);
    expect(bad).toEqual([]);
  });

  it("has complete markschemes", () => {
    const bad = questions.filter(
      ({ q }) =>
        q.markscheme.principles.length === 0 ||
        q.markscheme.steps.length === 0 ||
        q.markscheme.finalAnswer.trim() === "",
    );
    expect(bad.map((x) => x.q.key)).toEqual([]);
  });

  it("has valid, balanced KaTeX everywhere", { timeout: 20000 }, () => {
    const errors: string[] = [];
    for (const g of ALL_GRADES) {
      for (const text of allStrings(g)) {
        // A single backslash before t/f/n/r/b/v in source becomes a control character
        if (/[\t\f\r\b\v]/.test(text)) {
          errors.push(
            `Control character (single backslash) in grade ${g.grade}: ${text.slice(0, 80)}`,
          );
          continue;
        }
        if ((text.split("$").length - 1) % 2 !== 0) {
          errors.push(`Unbalanced $ in grade ${g.grade}: ${text.slice(0, 80)}`);
          continue;
        }
        for (const tex of mathSegments(text)) {
          try {
            katex.renderToString(tex, { throwOnError: true });
          } catch (e) {
            errors.push(
              `Grade ${g.grade}: ${tex} -> ${(e as Error).message.slice(0, 80)}`,
            );
          }
        }
      }
    }
    expect(errors).toEqual([]);
  });
});
