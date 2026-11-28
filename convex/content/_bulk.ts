import type { Answer, Difficulty } from "../schema/content.ts";
import type { Diagram } from "../schema/diagram.ts";
import {
  IMG,
  makeConcept,
  s,
  vq,
  table,
  flow,
  ring,
  net,
  img,
  sim,
  foodWeb,
} from "./science/_helpers.ts";
import { rect, p, hp } from "./visual/_helpers.ts";
import {
  mcq,
  text,
  passage,
  tenseSim,
  ngeliSim,
  kauliSim,
  sentenceSim,
  LANG_IMG,
} from "./languages/_helpers.ts";
import type {
  MarkStep,
  QuestionDraft,
} from "./grades/grade9/_shared.ts";

/**
 * Bulk authoring helpers for curriculum expansion.
 * One file per expansion strand; questions are written compactly with `q1`/`bq`.
 */

export {
  IMG,
  makeConcept,
  s,
  vq,
  table,
  flow,
  ring,
  net,
  img,
  sim,
  foodWeb,
  rect,
  p,
  hp,
  mcq,
  text,
  passage,
  tenseSim,
  ngeliSim,
  kauliSim,
  sentenceSim,
  LANG_IMG,
};
export type { MarkStep, QuestionDraft };

/** Numeric answer with optional unit and tolerance. */
export const num = (
  value: number,
  unit?: string,
  tolerance?: number,
): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});

export type BulkStep = [
  working: string,
  reasoningOrMarks?: string,
  marks?: string,
];

export type BulkQuestion = {
  key: string;
  difficulty: Difficulty;
  prompt: string;
  answer: Answer;
  finalAnswer: string;
  /** [working, reasoning, markCode] tuples; total marks are summed from the codes. */
  steps: BulkStep[];
  notes?: string[];
  diagram?: Diagram;
  solution?: Diagram;
};

/** Compact question: marks are derived from the KNEC-style codes in `steps`. */
export const bq = (q: BulkQuestion): QuestionDraft =>
  vq({
    key: q.key,
    difficulty: q.difficulty,
    prompt: q.prompt,
    ...(q.diagram ? { diagram: q.diagram } : {}),
    answer: q.answer,
    finalAnswer: q.finalAnswer,
    steps: q.steps.map(([working, second, third]) => {
      // Accept [working, reasoning, marks], [working, reasoning] and
      // [working, marks] (when the second element is a bare mark code).
      if (third !== undefined) return s(working, second ?? working, third);
      if (second !== undefined && /^[A-Z]{1,2}\d+(\.\d+)?$/.test(second)) {
        return s(working, working, second);
      }
      return s(working, second ?? working, "B1");
    }),
    ...(q.notes ? { notes: q.notes } : {}),
    ...(q.solution ? { solution: q.solution } : {}),
  });

/**
 * One-mark question shortcut. `step` is [working, reasoning]; the mark code is "B1".
 * Use `bq` for multi-mark questions (e.g. steps with "M1" and "A1").
 */
export const q1 = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  step: [working: string, reasoning?: string],
  diagram?: Diagram,
): QuestionDraft =>
  bq({
    key,
    difficulty,
    prompt,
    answer,
    finalAnswer,
    steps: [[step[0], step[1] ?? step[0], "B1"]],
    ...(diagram ? { diagram } : {}),
  });
