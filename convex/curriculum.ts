import { v } from "convex/values";
import { query } from "./_generated/server";

const DEFAULT_SUBJECT = "mathematics";

/** Strands → sub-strands → concepts for one subject and grade (lessons excluded to keep it light). */
export const getGradeOverview = query({
  args: { subject: v.optional(v.string()), grade: v.number() },
  handler: async (ctx, args) => {
    const subject = args.subject ?? DEFAULT_SUBJECT;
    const [strands, subStrands, concepts] = await Promise.all([
      ctx.db
        .query("strands")
        .withIndex("by_subject_and_grade_and_order", (q) => q.eq("subject", subject).eq("grade", args.grade))
        .take(50),
      ctx.db
        .query("subStrands")
        .withIndex("by_subject_and_grade_and_order", (q) => q.eq("subject", subject).eq("grade", args.grade))
        .take(200),
      ctx.db
        .query("concepts")
        .withIndex("by_subject_and_grade_and_order", (q) => q.eq("subject", subject).eq("grade", args.grade))
        .take(500),
    ]);

    return strands.map((strand) => ({
      _id: strand._id,
      title: strand.title,
      subStrands: subStrands
        .filter((s) => s.strandId === strand._id)
        .map((sub) => ({
          _id: sub._id,
          title: sub.title,
          description: sub.description,
          concepts: concepts
            .filter((c) => c.subStrandId === sub._id)
            .map((c) => ({
              _id: c._id,
              title: c.title,
              summary: c.summary,
              questionCount: c.questionCount,
            })),
        })),
    }));
  },
});

/** Strand counts per subject and grade, keyed "subject:grade", for the grade cards. */
export const getGradeStats = query({
  args: {},
  handler: async (ctx) => {
    const strands = await ctx.db.query("strands").take(500);
    const stats: Record<string, { strands: number }> = {};
    for (const s of strands) {
      const key = `${s.subject ?? DEFAULT_SUBJECT}:${s.grade}`;
      stats[key] = { strands: (stats[key]?.strands ?? 0) + 1 };
    }
    return stats;
  },
});

/** A concept with its full lesson and ordered question list. */
export const getConcept = query({
  // Accepts a raw string so malformed URLs show "not found" instead of erroring
  args: { conceptId: v.string() },
  handler: async (ctx, args) => {
    const id = ctx.db.normalizeId("concepts", args.conceptId);
    const concept = id ? await ctx.db.get("concepts", id) : null;
    if (!concept) return null;
    const [subStrand, strand, questions, siblings] = await Promise.all([
      ctx.db.get("subStrands", concept.subStrandId),
      ctx.db.get("strands", concept.strandId),
      ctx.db
        .query("questions")
        .withIndex("by_concept_and_order", (q) =>
          q.eq("conceptId", concept._id),
        )
        .take(200),
      ctx.db
        .query("concepts")
        .withIndex("by_subStrand_and_order", (q) =>
          q.eq("subStrandId", concept.subStrandId),
        )
        .take(20),
    ]);
    return {
      ...concept,
      subject: concept.subject ?? DEFAULT_SUBJECT,
      subStrandTitle: subStrand?.title ?? "",
      strandTitle: strand?.title ?? "",
      questions: questions.map((q) => ({
        _id: q._id,
        difficulty: q.difficulty,
        marks: q.marks,
        source: q.source,
      })),
      siblings: siblings.map((s) => ({ _id: s._id, title: s.title })),
    };
  },
});
