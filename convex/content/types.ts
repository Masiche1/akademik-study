import type {
  Answer,
  Difficulty,
  Lesson,
  Markscheme,
} from "../schema/content.ts";
import type { Diagram } from "../schema/diagram.ts";

/**
 * Authoring types for curated curriculum content.
 * Math is written in KaTeX between single dollar signs: "$\\frac{3}{4}$".
 * Never use a literal dollar sign for currency; write "KSh 250".
 */
export type QuestionSeed = {
  key: string;
  difficulty: Difficulty;
  marks: number;
  prompt: string;
  diagram?: Diagram;
  answer: Answer;
  markscheme: Markscheme;
};

export type ConceptSeed = {
  slug: string;
  title: string;
  summary: string;
  lesson: Lesson;
  questions: QuestionSeed[];
};

export type SubStrandSeed = {
  slug: string;
  title: string;
  description: string;
  concepts: ConceptSeed[];
};

export type StrandSeed = {
  slug: string;
  title: string;
  subStrands: SubStrandSeed[];
};

export type GradeSeed = {
  /** Subject slug; defaults to "mathematics". */
  subject?: string;
  grade: number;
  strands: StrandSeed[];
};

/**
 * Additional content merged into an existing grade, keyed by strand slug.
 * `concepts` appends concepts to existing sub-strands (keyed by sub-strand slug);
 * `subStrands` appends whole new sub-strands to the strand.
 * Appending keeps the order of already-seeded content stable.
 */
export type GradeExtras = Record<
  string,
  {
    concepts?: Record<string, ConceptSeed[]>;
    subStrands?: SubStrandSeed[];
  }
>;
