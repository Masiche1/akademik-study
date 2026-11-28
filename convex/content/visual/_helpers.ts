import type { Answer } from "../../schema/content.ts";
import type { Diagram } from "../../schema/diagram.ts";
import {
  makeConcept,
  type MarkStep,
  type QuestionDraft,
} from "../grades/grade9/_shared.ts";
import { markTotal, s } from "../grades/grade9/extras_b_measurements.ts";

export { makeConcept, s };

type VisualQuestion = {
  key: string;
  difficulty: QuestionDraft["difficulty"];
  prompt: string;
  diagram?: Diagram;
  answer: Answer;
  finalAnswer: string;
  steps: MarkStep[];
  notes?: string[];
  solution?: Diagram;
};

/** A question with a diagram. Marks are the sum of the mark codes in its steps. */
export function vq(q: VisualQuestion): QuestionDraft {
  return {
    key: q.key,
    difficulty: q.difficulty,
    prompt: q.prompt,
    ...(q.diagram ? { diagram: q.diagram } : {}),
    answer: q.answer,
    marks: markTotal(q.steps),
    steps: q.steps,
    finalAnswer: q.finalAnswer,
    ...(q.notes ? { examinerNotes: q.notes } : {}),
    ...(q.solution ? { solutionDiagram: q.solution } : {}),
  };
}

/** Rectangle on a square grid. */
export const rect = (row: number, col: number, w: number, h: number) => ({
  row,
  col,
  w,
  h,
});

/** Geometry point shorthand: p("A", 0, 0, "sw"). */
export const p = (
  id: string,
  x: number,
  y: number,
  labelPos?: "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw",
  label: string = id,
) => ({ id, x, y, label, ...(labelPos ? { labelPos } : {}) });

/** Hidden construction point (no dot, no label). */
export const hp = (id: string, x: number, y: number) => ({
  id,
  x,
  y,
  hidden: true,
});
