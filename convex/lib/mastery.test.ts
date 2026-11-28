import { describe, expect, it } from "vitest";
import {
  accuracyPercent,
  applyAttempt,
  EMPTY_COUNTS,
  isWeak,
  masteryLevel,
  masteryPercent,
} from "./mastery.ts";

describe("applyAttempt", () => {
  it("counts a first correct try", () => {
    expect(applyAttempt(EMPTY_COUNTS, null, true)).toEqual({
      attempted: 1,
      latestCorrect: 1,
      attemptCount: 1,
      correctAttempts: 1,
    });
  });
  it("counts a first wrong try as attempted but not correct", () => {
    expect(applyAttempt(EMPTY_COUNTS, null, false)).toEqual({
      attempted: 1,
      latestCorrect: 0,
      attemptCount: 1,
      correctAttempts: 0,
    });
  });
  it("raises latest correct when a mistake is fixed, without a new attempted question", () => {
    const after = applyAttempt(
      { attempted: 1, latestCorrect: 0, attemptCount: 1, correctAttempts: 0 },
      false,
      true,
    );
    expect(after).toEqual({
      attempted: 1,
      latestCorrect: 1,
      attemptCount: 2,
      correctAttempts: 1,
    });
  });
  it("lowers latest correct when a right answer later goes wrong", () => {
    const after = applyAttempt(
      { attempted: 1, latestCorrect: 1, attemptCount: 1, correctAttempts: 1 },
      true,
      false,
    );
    expect(after.latestCorrect).toBe(0);
  });
  it("does not double count repeated correct answers", () => {
    const after = applyAttempt(
      { attempted: 1, latestCorrect: 1, attemptCount: 1, correctAttempts: 1 },
      true,
      true,
    );
    expect(after.latestCorrect).toBe(1);
    expect(after.attemptCount).toBe(2);
  });
});

describe("percentages", () => {
  it("measures mastery against the whole concept", () => {
    expect(masteryPercent(3, 6)).toBe(50);
    expect(masteryPercent(7, 6)).toBe(100);
    expect(masteryPercent(1, 0)).toBe(0);
  });
  it("measures accuracy against tried questions", () => {
    expect(accuracyPercent(1, 3)).toBe(33);
    expect(accuracyPercent(0, 0)).toBe(0);
  });
});

describe("levels and weak areas", () => {
  it("assigns levels at the thresholds", () => {
    expect(masteryLevel(0, 0)).toBe("notStarted");
    expect(masteryLevel(0, 1)).toBe("learning");
    expect(masteryLevel(50, 3)).toBe("developing");
    expect(masteryLevel(80, 5)).toBe("mastered");
  });
  it("needs at least two tries before calling a concept weak", () => {
    expect(isWeak(1, 0)).toBe(false);
    expect(isWeak(2, 50)).toBe(true);
    expect(isWeak(3, 67)).toBe(false);
  });
});
