import { ConvexError, v } from "convex/values";
import { paginationOptsValidator } from "convex/server";
import { mutation, query } from "./_generated/server";
import type { Doc, Id } from "./_generated/dataModel.d.ts";
import {
  checkAnswer,
  isAnswerEmpty,
  type Response,
} from "./lib/checkAnswer.ts";
import {
  accuracyPercent,
  applyAttempt,
  EMPTY_COUNTS,
  isWeak,
  masteryLevel,
  masteryPercent,
} from "./lib/mastery.ts";
import { currentUser } from "./lib/auth.ts";
import { bumpDaily, markActive } from "./lib/analytics.ts";

const responseValidator = v.union(
  v.object({ type: v.literal("mcq"), index: v.union(v.number(), v.null()) }),
  v.object({ type: v.literal("numeric"), raw: v.string() }),
  v.object({ type: v.literal("text"), raw: v.string() }),
);

const withLevel = (c: Doc<"conceptProgress">) => ({
  conceptId: c.conceptId,
  title: c.conceptTitle,
  subject: c.subject,
  grade: c.grade,
  questionCount: c.questionCount,
  attempted: c.attempted,
  latestCorrect: c.latestCorrect,
  mastery: c.mastery,
  accuracy: c.accuracy,
  level: masteryLevel(c.mastery, c.attempted),
  lastAttemptAt: c.lastAttemptAt,
});

/** Marks an answer on the server and saves it to the learner's progress. */
export const recordAttempt = mutation({
  args: { questionId: v.id("questions"), response: responseValidator },
  handler: async (ctx, args) => {
    const user = await currentUser(ctx);
    if (!user)
      throw new ConvexError({
        code: "UNAUTHENTICATED",
        message: "Sign in to save your progress",
      });
    if (args.response.type !== "mcq" && args.response.raw.length > 500) {
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Answer is too long",
      });
    }
    const response: Response = args.response;
    if (isAnswerEmpty(response))
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Enter an answer first",
      });

    const question = await ctx.db.get("questions", args.questionId);
    if (!question)
      throw new ConvexError({
        code: "NOT_FOUND",
        message: "Question not found",
      });
    const concept = await ctx.db.get("concepts", question.conceptId);
    if (!concept)
      throw new ConvexError({
        code: "NOT_FOUND",
        message: "Concept not found",
      });

    const correct = checkAnswer(question.answer, response);
    const at = new Date().toISOString();
    const subject = concept.subject ?? "mathematics";

    await ctx.db.insert("attempts", {
      userId: user._id,
      questionId: question._id,
      conceptId: concept._id,
      subject,
      grade: concept.grade,
      correct,
      marks: question.marks,
      at,
    });

    const qp = await ctx.db
      .query("questionProgress")
      .withIndex("by_user_and_question", (q) =>
        q.eq("userId", user._id).eq("questionId", question._id),
      )
      .unique();
    const previous = qp ? qp.lastCorrect : null;
    if (qp)
      await ctx.db.patch("questionProgress", qp._id, {
        lastCorrect: correct,
        tries: qp.tries + 1,
      });
    else {
      await ctx.db.insert("questionProgress", {
        userId: user._id,
        questionId: question._id,
        conceptId: concept._id,
        lastCorrect: correct,
        tries: 1,
      });
    }

    const cp = await ctx.db
      .query("conceptProgress")
      .withIndex("by_user_and_concept", (q) =>
        q.eq("userId", user._id).eq("conceptId", concept._id),
      )
      .unique();
    const counts = applyAttempt(cp ?? EMPTY_COUNTS, previous, correct);
    const fields = {
      ...counts,
      subject,
      grade: concept.grade,
      conceptTitle: concept.title,
      questionCount: concept.questionCount,
      mastery: masteryPercent(counts.latestCorrect, concept.questionCount),
      accuracy: accuracyPercent(counts.latestCorrect, counts.attempted),
      lastAttemptAt: at,
    };
    if (cp) await ctx.db.patch("conceptProgress", cp._id, fields);
    else
      await ctx.db.insert("conceptProgress", {
        userId: user._id,
        conceptId: concept._id,
        ...fields,
      });

    await bumpDaily(ctx, "attempts");
    await markActive(ctx, user._id);
    return { correct };
  },
});

/** Per-question results and mastery for one concept (question dots on the concept page). */
export const conceptStatus = query({
  args: { conceptId: v.id("concepts") },
  handler: async (ctx, args) => {
    const user = await currentUser(ctx);
    if (!user) return null;
    const [questions, cp] = await Promise.all([
      ctx.db
        .query("questionProgress")
        .withIndex("by_user_and_concept", (q) =>
          q.eq("userId", user._id).eq("conceptId", args.conceptId),
        )
        .take(200),
      ctx.db
        .query("conceptProgress")
        .withIndex("by_user_and_concept", (q) =>
          q.eq("userId", user._id).eq("conceptId", args.conceptId),
        )
        .unique(),
    ]);
    const results: Record<Id<"questions">, boolean> = {};
    for (const q of questions) results[q.questionId] = q.lastCorrect;
    return { results, concept: cp ? withLevel(cp) : null };
  },
});

/** Mastery for every concept in one subject and grade (badges on the grade page). */
export const gradeMastery = query({
  args: { subject: v.string(), grade: v.number() },
  handler: async (ctx, args) => {
    const user = await currentUser(ctx);
    if (!user) return null;
    const rows = await ctx.db
      .query("conceptProgress")
      .withIndex("by_user_and_subject_and_grade", (q) =>
        q
          .eq("userId", user._id)
          .eq("subject", args.subject)
          .eq("grade", args.grade),
      )
      .take(300);
    const map: Record<
      Id<"concepts">,
      { mastery: number; level: ReturnType<typeof masteryLevel> }
    > = {};
    for (const r of rows)
      map[r.conceptId] = {
        mastery: r.mastery,
        level: masteryLevel(r.mastery, r.attempted),
      };
    return map;
  },
});

/** Dashboard summary: totals, per-subject mastery, recent concepts and weak areas. */
export const overview = query({
  args: {},
  handler: async (ctx) => {
    const user = await currentUser(ctx);
    if (!user) return null;
    // Bounded: one row per concept the learner has practised
    const [concepts, weakCandidates] = await Promise.all([
      ctx.db
        .query("conceptProgress")
        .withIndex("by_user_and_lastAttemptAt", (q) => q.eq("userId", user._id))
        .order("desc")
        .take(1000),
      ctx.db
        .query("conceptProgress")
        .withIndex("by_user_and_accuracy", (q) =>
          q.eq("userId", user._id).lt("accuracy", 60),
        )
        .take(100),
    ]);

    let attempts = 0;
    let correctAttempts = 0;
    let questionsTried = 0;
    let mastered = 0;
    const bySubject: Record<
      string,
      {
        subject: string;
        concepts: number;
        mastered: number;
        masterySum: number;
      }
    > = {};
    for (const c of concepts) {
      attempts += c.attemptCount;
      correctAttempts += c.correctAttempts;
      questionsTried += c.attempted;
      const level = masteryLevel(c.mastery, c.attempted);
      if (level === "mastered") mastered++;
      const s = (bySubject[c.subject] ??= {
        subject: c.subject,
        concepts: 0,
        mastered: 0,
        masterySum: 0,
      });
      s.concepts++;
      s.masterySum += c.mastery;
      if (level === "mastered") s.mastered++;
    }

    const weak = weakCandidates
      .filter((c) => isWeak(c.attempted, c.accuracy))
      .sort((a, b) => a.accuracy - b.accuracy || b.attempted - a.attempted)
      .slice(0, 6)
      .map(withLevel);
    const weakIds = new Set(weak.map((w) => w.conceptId));
    // Keep going: recently practised concepts that are not yet mastered
    const continueWith = concepts
      .filter((c) => c.mastery < 80 && !weakIds.has(c.conceptId))
      .slice(0, 6)
      .map(withLevel);

    return {
      totals: {
        attempts,
        correctAttempts,
        questionsTried,
        conceptsStarted: concepts.length,
        mastered,
        accuracy:
          attempts === 0 ? 0 : Math.round((100 * correctAttempts) / attempts),
      },
      subjects: Object.values(bySubject)
        .map((s) => ({
          subject: s.subject,
          concepts: s.concepts,
          mastered: s.mastered,
          mastery: Math.round(s.masterySum / s.concepts),
        }))
        .sort((a, b) => b.concepts - a.concepts),
      weak,
      continueWith,
      recent: concepts.slice(0, 12).map(withLevel),
    };
  },
});

/** Attempt history, newest first. */
export const history = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const user = await currentUser(ctx);
    if (!user) return { page: [], isDone: true, continueCursor: "" };
    const result = await ctx.db
      .query("attempts")
      .withIndex("by_user_and_at", (q) => q.eq("userId", user._id))
      .order("desc")
      .paginate(args.paginationOpts);
    // One concept and question read per distinct id on the page
    const conceptIds = [...new Set(result.page.map((a) => a.conceptId))];
    const questionIds = [...new Set(result.page.map((a) => a.questionId))];
    const [concepts, questions] = await Promise.all([
      Promise.all(conceptIds.map((id) => ctx.db.get("concepts", id))),
      Promise.all(questionIds.map((id) => ctx.db.get("questions", id))),
    ]);
    const conceptTitle = new Map(
      concepts.flatMap((c) => (c ? [[c._id, c.title] as const] : [])),
    );
    const questionInfo = new Map(
      questions.flatMap((q) =>
        q
          ? [[q._id, { order: q.order, difficulty: q.difficulty }] as const]
          : [],
      ),
    );
    return {
      ...result,
      page: result.page.map((a) => ({
        _id: a._id,
        at: a.at,
        correct: a.correct,
        marks: a.marks,
        subject: a.subject,
        grade: a.grade,
        conceptId: a.conceptId,
        questionId: a.questionId,
        conceptTitle: conceptTitle.get(a.conceptId) ?? "Removed concept",
        questionNumber: (questionInfo.get(a.questionId)?.order ?? 0) + 1,
        difficulty: questionInfo.get(a.questionId)?.difficulty ?? null,
      })),
    };
  },
});
