import { describe, expect, it } from "vitest";
import { checkAnswer, normaliseText, parseNumber } from "./check-answer.ts";

describe("parseNumber", () => {
  it("handles commas, currency and units", () => {
    expect(parseNumber("1,250")).toBe(1250);
    expect(parseNumber("KSh 1 250")).toBe(1250);
    expect(parseNumber("12.5 cm")).toBe(12.5);
    expect(parseNumber("45°")).toBe(45);
    expect(parseNumber("24 cm²")).toBe(24);
  });
  it("handles fractions and negatives", () => {
    expect(parseNumber("3/4")).toBe(0.75);
    expect(parseNumber("-2")).toBe(-2);
    expect(parseNumber("1/0")).toBeNull();
  });
  it("rejects nonsense", () => {
    expect(parseNumber("")).toBeNull();
    expect(parseNumber("abc12")).toBeNull();
  });
});

describe("checkAnswer", () => {
  it("checks numeric answers with tolerance", () => {
    const answer = { type: "numeric" as const, value: 3.14, tolerance: 0.01 };
    expect(checkAnswer(answer, { type: "numeric", raw: "3.142" })).toBe(true);
    expect(checkAnswer(answer, { type: "numeric", raw: "3.2" })).toBe(false);
  });
  it("checks exact numeric answers", () => {
    const answer = { type: "numeric" as const, value: 0.3 };
    expect(checkAnswer(answer, { type: "numeric", raw: "0.3" })).toBe(true);
    expect(checkAnswer(answer, { type: "numeric", raw: "0.31" })).toBe(false);
  });
  it("checks mcq answers", () => {
    const answer = { type: "mcq" as const, options: ["a", "b"], correctIndex: 1 };
    expect(checkAnswer(answer, { type: "mcq", index: 1 })).toBe(true);
    expect(checkAnswer(answer, { type: "mcq", index: 0 })).toBe(false);
    expect(checkAnswer(answer, { type: "mcq", index: null })).toBe(false);
  });
  it("normalises text answers", () => {
    expect(normaliseText("  Acute   Angle. ")).toBe("acute angle");
    const answer = { type: "text" as const, accepted: ["acute angle", "acute"] };
    expect(checkAnswer(answer, { type: "text", raw: "ACUTE" })).toBe(true);
    expect(checkAnswer(answer, { type: "text", raw: "obtuse" })).toBe(false);
  });
  it("ignores spacing and digit grouping in text answers", () => {
    const answer = { type: "text" as const, accepted: ["80,000 + 4,000 + 300 + 6"] };
    expect(checkAnswer(answer, { type: "text", raw: "80000+4000+300+6" })).toBe(true);
    expect(checkAnswer(answer, { type: "text", raw: "80 000 + 4 000 + 300 + 6" })).toBe(true);
    expect(checkAnswer(answer, { type: "text", raw: "80000+400+300+6" })).toBe(false);
  });
});
