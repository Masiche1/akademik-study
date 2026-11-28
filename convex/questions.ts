import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { currentUser } from "./lib/auth.ts";
import { bumpDaily } from "./lib/analytics.ts";

export const get = query({
  args: { questionId: v.id("questions") },
  handler: async (ctx, args) => {
    return await ctx.db.get("questions", args.questionId);
  },
});

/** Related questions: same concept first, then the rest of the sub-strand. */
export const moreLikeThis = query({
  args: { questionId: v.id("questions") },
  handler: async (ctx, args) => {
    const question = await ctx.db.get("questions", args.questionId);
    if (!question) return [];
    const subStrandQuestions = await ctx.db
      .query("questions")
      .withIndex("by_subStrand", (q) =>
        q.eq("subStrandId", question.subStrandId),
      )
      .take(60);
    const concepts = new Map<string, string>();
    const related = subStrandQuestions
      .filter((q) => q._id !== question._id)
      .sort((a, b) => {
        const aSame = a.conceptId === question.conceptId ? 0 : 1;
        const bSame = b.conceptId === question.conceptId ? 0 : 1;
        return aSame - bSame || a.order - b.order;
      })
      .slice(0, 6);
    for (const q of related) {
      if (!concepts.has(q.conceptId)) {
        const c = await ctx.db.get("concepts", q.conceptId);
        concepts.set(q.conceptId, c?.title ?? "");
      }
    }
    return related.map((q) => ({
      _id: q._id,
      conceptId: q.conceptId,
      conceptTitle: concepts.get(q.conceptId) ?? "",
      prompt: q.prompt,
      difficulty: q.difficulty,
      marks: q.marks,
      sameConcept: q.conceptId === question.conceptId,
    }));
  },
});

export const report = mutation({
  args: {
    questionId: v.id("questions"),
    reason: v.union(
      v.literal("wrong_answer"),
      v.literal("unclear"),
      v.literal("typo"),
      v.literal("off_curriculum"),
      v.literal("other"),
    ),
    details: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await currentUser(ctx);
    if (!user) {
      throw new ConvexError({
        code: "UNAUTHENTICATED",
        message: "Please sign in to report a question",
      });
    }
    const question = await ctx.db.get("questions", args.questionId);
    if (!question) {
      throw new ConvexError({
        code: "NOT_FOUND",
        message: "Question not found",
      });
    }
    if (args.details.length > 1000) {
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Details must be under 1000 characters",
      });
    }
    await ctx.db.insert("questionReports", {
      questionId: args.questionId,
      userId: user._id,
      reason: args.reason,
      details: args.details.trim(),
      status: "open",
    });
    await bumpDaily(ctx, "reports");
    return null;
  },
});
