import type { ConceptSeed, QuestionSeed } from "../../types.ts";
import type { Markscheme } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";

export type Principle = Markscheme["principles"][number];
export type MarkStep = Markscheme["steps"][number];

export type QuestionDraft = Omit<QuestionSeed, "markscheme"> & {
  steps: MarkStep[];
  finalAnswer: string;
  examinerNotes?: string[];
  // Shown inside the markscheme, e.g. the correctly drawn graph
  solutionDiagram?: Diagram;
};

export type ConceptDraft = Omit<ConceptSeed, "questions"> & {
  principles: Principle[];
  questions: QuestionDraft[];
};

type QuestionInput = Omit<QuestionSeed, "marks" | "markscheme"> & {
  finalAnswer: string;
  workings: MarkStep[];
  examinerNotes?: string[];
};

export function makeQuestion(input: QuestionInput): QuestionDraft {
  const { workings, finalAnswer, examinerNotes, ...question } = input;
  return {
    ...question,
    marks: workings.length,
    steps: workings,
    finalAnswer,
    ...(examinerNotes ? { examinerNotes } : {}),
  };
}

export function makeConcept(input: ConceptDraft): ConceptSeed {
  const { principles, questions, ...concept } = input;
  return {
    ...concept,
    questions: questions.map(
      ({
        steps,
        finalAnswer,
        examinerNotes,
        solutionDiagram,
        ...question
      }) => ({
        ...question,
        markscheme: {
          principles,
          steps,
          finalAnswer,
          ...(examinerNotes ? { examinerNotes } : {}),
          ...(solutionDiagram ? { diagram: solutionDiagram } : {}),
        },
      }),
    ),
  };
}
