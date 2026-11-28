import { v } from "convex/values";
import { query } from "./_generated/server";
import { parseCourseId } from "./lib/teach.ts";

const MAX_CONCEPTS_SCANNED = 2000;
const MAX_QUESTIONS_PER_CONCEPT = 60;
const MAX_COURSES = 200;
const MAX_QUESTIONS_RETURNED = 400;

/**
 * Every subject+grade pair that has curriculum content, for the class
 * course picker. courseId looks like "mathematics:10".
 */
export const courses = query({
  args: {},
  handler: async (ctx) => {
    const concepts = await ctx.db
      .query("concepts")
      .take(MAX_CONCEPTS_SCANNED);
    const seen = new Map<
      string,
      { subject: string; grade: number; concepts: number; questions: number }
    >();
    for (const c of concepts) {
      if (!c.subject) continue;
      const key = `${c.subject}:${c.grade}`;
      const entry = seen.get(key) ?? {
        subject: c.subject,
        grade: c.grade,
        concepts: 0,
        questions: 0,
      };
      entry.concepts += 1;
      entry.questions += c.questionCount;
      seen.set(key, entry);
    }
    return [...seen.entries()]
      .map(([courseId, e]) => ({
        courseId,
        subject: e.subject,
        grade: e.grade,
        conceptCount: e.concepts,
        questionCount: e.questions,
      }))
      .sort((a, b) => a.subject.localeCompare(b.subject) || a.grade - b.grade)
      .slice(0, MAX_COURSES);
  },
});

/** Ordered concept list for one course, for reports and mastery views. */
export const courseConcepts = query({
  args: { courseId: v.string() },
  handler: async (ctx, args) => {
    const parsed = parseCourseId(args.courseId);
    if (!parsed) return [];
    const concepts = await ctx.db
      .query("concepts")
      .withIndex("by_subject_and_grade_and_order", (q) =>
        q.eq("subject", parsed.subject).eq("grade", parsed.grade),
      )
      .take(MAX_COURSES);
    return concepts.map((c) => ({
      conceptId: c._id,
      title: c.title,
      order: c.order,
      questionCount: c.questionCount,
    }));
  },
});

/** Questions in one course, for the set builder's question picker. */
export const courseQuestions = query({
  args: { courseId: v.string() },
  handler: async (ctx, args) => {
    const parsed = parseCourseId(args.courseId);
    if (!parsed) return [];
    const concepts = await ctx.db
      .query("concepts")
      .withIndex("by_subject_and_grade_and_order", (q) =>
        q.eq("subject", parsed.subject).eq("grade", parsed.grade),
      )
      .take(MAX_COURSES);
    const rows = await Promise.all(
      concepts.map(async (c) => {
        const questions = await ctx.db
          .query("questions")
          .withIndex("by_concept_and_order", (q) => q.eq("conceptId", c._id))
          .take(MAX_QUESTIONS_PER_CONCEPT);
        return questions.map((q) => ({
          questionId: q._id,
          conceptId: c._id,
          conceptTitle: c.title,
          order: q.order,
          difficulty: q.difficulty,
          marks: q.marks,
          prompt: q.prompt,
          answerType: q.answer.type,
        }));
      }),
    );
    return rows
      .flat()
      .sort((a, b) => a.conceptTitle.localeCompare(b.conceptTitle) || a.order - b.order)
      .slice(0, MAX_QUESTIONS_RETURNED);
  },
});
