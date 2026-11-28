import { query } from "./_generated/server";
import { v } from "convex/values";
import type { Answer } from "./schema/content.ts";
import type { Doc } from "./_generated/dataModel";
import type { QueryCtx } from "./_generated/server";

/* Past-paper queries. A "paper" is a deterministic sample of curriculum
 * questions for one subject (and grade range), seeded by the paper year so
 * each year yields a different but reproducible paper. `paper` hides the
 * answers; `review` returns the same sample with answers and markschemes. */

const MAX_CONCEPTS_PER_GRADE = 80;
const MAX_QUESTIONS_PER_CONCEPT = 4;
const DEFAULT_PAPER_SIZE = 15;
const MAX_PAPER_SIZE = 30;

/** mulberry32 — tiny seeded PRNG so sampling is stable across calls. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sample<T>(items: T[], seed: number, count: number): T[] {
  const rng = mulberry32(seed);
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr.slice(0, count);
}

async function candidateQuestions(
  ctx: QueryCtx,
  subject: string,
  grades: number[],
): Promise<Doc<"questions">[]> {
  const candidates: Doc<"questions">[] = [];
  for (const grade of grades) {
    const concepts = await ctx.db
      .query("concepts")
      .withIndex("by_subject_and_grade_and_order", (q) =>
        q.eq("subject", subject).eq("grade", grade),
      )
      .take(MAX_CONCEPTS_PER_GRADE);
    for (const concept of concepts) {
      const questions = await ctx.db
        .query("questions")
        .withIndex("by_concept_and_order", (q) =>
          q.eq("conceptId", concept._id),
        )
        .take(MAX_QUESTIONS_PER_CONCEPT);
      candidates.push(...questions);
    }
  }
  return candidates;
}

async function samplePaper(
  ctx: QueryCtx,
  args: { subject: string; grades: number[]; seed: number; count?: number },
) {
  const count = Math.min(
    Math.max(args.count ?? DEFAULT_PAPER_SIZE, 1),
    MAX_PAPER_SIZE,
  );
  const candidates = await candidateQuestions(ctx, args.subject, args.grades);
  return sample(candidates, args.seed, count);
}

/** Strips the marking data so the exam can be sat without leaking answers. */
function publicAnswer(answer: Answer): Answer {
  if (answer.type === "mcq") {
    return { type: "mcq", options: answer.options, correctIndex: -1 };
  }
  if (answer.type === "numeric") {
    return { type: "numeric", value: 0, unit: answer.unit };
  }
  return { type: "text", accepted: [] };
}

const paperArgs = {
  subject: v.string(),
  grades: v.array(v.number()),
  seed: v.number(),
  count: v.optional(v.number()),
};

/** The exam paper: prompts and answer inputs only, no correct answers. */
export const paper = query({
  args: paperArgs,
  handler: async (ctx, args) => {
    const questions = await samplePaper(ctx, args);
    return questions.map((q, i) => ({
      index: i,
      questionId: q._id,
      prompt: q.prompt,
      diagram: q.diagram ?? null,
      marks: q.marks,
      difficulty: q.difficulty,
      answer: publicAnswer(q.answer),
    }));
  },
});

/** The same paper with answers and markschemes, for the results review. */
export const review = query({
  args: paperArgs,
  handler: async (ctx, args) => {
    const questions = await samplePaper(ctx, args);
    return questions.map((q, i) => ({
      index: i,
      questionId: q._id,
      prompt: q.prompt,
      diagram: q.diagram ?? null,
      marks: q.marks,
      difficulty: q.difficulty,
      answer: q.answer,
      markscheme: q.markscheme,
    }));
  },
});
