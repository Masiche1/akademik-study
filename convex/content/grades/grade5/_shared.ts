import type { ConceptSeed, QuestionSeed } from "../../types.ts";

export type Principle = {
  kind:
    "formula" | "law" | "principle" | "definition" | "property" | "convention";
  title: string;
  statement: string;
};

type MarkStep = {
  working: string;
  reasoning: string;
  marks: "M1" | "A1" | "B1";
};

type QuestionInput = Omit<QuestionSeed, "markscheme"> & {
  steps: MarkStep[];
  finalAnswer: string;
  examinerNotes?: string[];
};

type ConceptInput = Omit<ConceptSeed, "questions"> & {
  principles: Principle[];
  questions: QuestionInput[];
};

export function concept(input: ConceptInput): ConceptSeed {
  return {
    slug: input.slug,
    title: input.title,
    summary: input.summary,
    lesson: input.lesson,
    questions: input.questions.map(
      ({ steps, finalAnswer, examinerNotes, ...question }) => ({
        ...question,
        markscheme: {
          principles: input.principles,
          steps,
          finalAnswer,
          ...(examinerNotes ? { examinerNotes } : {}),
        },
      }),
    ),
  };
}
