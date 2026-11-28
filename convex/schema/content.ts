import { defineTable } from "convex/server";
import { v, type Infer } from "convex/values";
import { diagramValidator } from "./diagram.ts";

export const difficultyValidator = v.union(
  v.literal("foundation"),
  v.literal("standard"),
  v.literal("advanced"),
);

export const answerValidator = v.union(
  v.object({
    type: v.literal("mcq"),
    options: v.array(v.string()),
    correctIndex: v.number(),
  }),
  v.object({
    type: v.literal("numeric"),
    value: v.number(),
    tolerance: v.optional(v.number()),
    unit: v.optional(v.string()),
  }),
  v.object({
    type: v.literal("text"),
    accepted: v.array(v.string()),
  }),
);

export const principleValidator = v.object({
  kind: v.union(
    v.literal("formula"),
    v.literal("law"),
    v.literal("principle"),
    v.literal("definition"),
    v.literal("property"),
    v.literal("convention"),
  ),
  title: v.string(),
  statement: v.string(),
});

export const markschemeValidator = v.object({
  principles: v.array(principleValidator),
  steps: v.array(
    v.object({
      working: v.string(),
      reasoning: v.string(),
      marks: v.string(),
    }),
  ),
  finalAnswer: v.string(),
  examinerNotes: v.optional(v.array(v.string())),
  // A solution diagram, e.g. the correctly drawn graph or construction
  diagram: v.optional(diagramValidator),
});

export const lessonValidator = v.object({
  objectives: v.array(v.string()),
  explanation: v.array(v.string()),
  keyFacts: v.array(v.object({ title: v.string(), statement: v.string() })),
  workedExample: v.object({
    problem: v.string(),
    steps: v.array(v.string()),
    answer: v.string(),
    diagram: v.optional(diagramValidator),
  }),
  commonMistakes: v.array(v.string()),
  realLifeLink: v.optional(v.string()),
  // Shown after the explanation paragraphs
  diagrams: v.optional(v.array(diagramValidator)),
  // Step-by-step constructions: one picture per step, new marks highlighted
  constructions: v.optional(
    v.array(
      v.object({
        title: v.string(),
        steps: v.array(
          v.object({ text: v.string(), diagram: diagramValidator }),
        ),
      }),
    ),
  ),
});

export const REPORT_STATUS = v.union(
  v.literal("open"),
  v.literal("resolved"),
  v.literal("dismissed"),
);

export type Difficulty = Infer<typeof difficultyValidator>;
export type Answer = Infer<typeof answerValidator>;
export type Markscheme = Infer<typeof markschemeValidator>;
export type Lesson = Infer<typeof lessonValidator>;

export const contentTables = {
  // `subject` is optional only so pre-subject rows stay valid; seeding always sets it
  strands: defineTable({
    subject: v.optional(v.string()),
    grade: v.number(),
    slug: v.string(),
    title: v.string(),
    order: v.number(),
  })
    .index("by_grade_and_order", ["grade", "order"])
    .index("by_grade_and_slug", ["grade", "slug"])
    .index("by_subject_and_grade_and_order", ["subject", "grade", "order"])
    .index("by_subject_and_grade_and_slug", ["subject", "grade", "slug"]),

  subStrands: defineTable({
    subject: v.optional(v.string()),
    grade: v.number(),
    strandId: v.id("strands"),
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    order: v.number(),
  })
    .index("by_grade_and_order", ["grade", "order"])
    .index("by_subject_and_grade_and_order", ["subject", "grade", "order"])
    .index("by_strand_and_order", ["strandId", "order"])
    .index("by_strand_and_slug", ["strandId", "slug"]),

  concepts: defineTable({
    subject: v.optional(v.string()),
    grade: v.number(),
    strandId: v.id("strands"),
    subStrandId: v.id("subStrands"),
    slug: v.string(),
    title: v.string(),
    summary: v.string(),
    order: v.number(),
    lesson: lessonValidator,
    questionCount: v.number(),
  })
    .index("by_grade_and_order", ["grade", "order"])
    .index("by_subject_and_grade_and_order", ["subject", "grade", "order"])
    .index("by_subStrand_and_order", ["subStrandId", "order"])
    .index("by_subStrand_and_slug", ["subStrandId", "slug"]),

  questions: defineTable({
    grade: v.number(),
    conceptId: v.id("concepts"),
    subStrandId: v.id("subStrands"),
    key: v.string(),
    order: v.number(),
    difficulty: difficultyValidator,
    marks: v.number(),
    prompt: v.string(),
    diagram: v.optional(diagramValidator),
    answer: answerValidator,
    markscheme: markschemeValidator,
    source: v.union(v.literal("curated"), v.literal("ai")),
  })
    .index("by_grade", ["grade"])
    .index("by_key", ["key"])
    .index("by_concept_and_order", ["conceptId", "order"])
    .index("by_subStrand", ["subStrandId"]),

  questionReports: defineTable({
    questionId: v.id("questions"),
    userId: v.id("users"),
    reason: v.union(
      v.literal("wrong_answer"),
      v.literal("unclear"),
      v.literal("typo"),
      v.literal("off_curriculum"),
      v.literal("other"),
    ),
    details: v.string(),
    status: v.union(
      v.literal("open"),
      v.literal("resolved"),
      v.literal("dismissed"),
    ),
    /** Set when a platform admin reviews the report. */
    reviewedBy: v.optional(v.id("users")),
    reviewedAt: v.optional(v.string()),
    reviewNote: v.optional(v.string()),
  })
    .index("by_question", ["questionId"])
    .index("by_status", ["status"])
    .index("by_question_and_status", ["questionId", "status"]),
};
