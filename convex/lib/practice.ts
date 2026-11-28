import { applyAttempt, EMPTY_COUNTS, masteryPercent, accuracyPercent } from "./mastery.ts";
import type { MutationCtx } from "../_generated/server";
import type { Doc, Id } from "../_generated/dataModel.d.ts";

/**
 * Records one marked answer into the same progress tables as practice:
 * attempts (history), questionProgress (latest per question) and
 * conceptProgress (rolled-up mastery). Shared by practice and set marking.
 */
export async function recordPracticeAttempt(
  ctx: MutationCtx,
  args: {
    userId: Id<"users">;
    question: Doc<"questions">;
    concept: Doc<"concepts">;
    correct: boolean;
    at?: string;
  },
) {
  const { userId, question, concept, correct } = args;
  const at = args.at ?? new Date().toISOString();
  const subject = concept.subject ?? "mathematics";

  await ctx.db.insert("attempts", {
    userId,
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
      q.eq("userId", userId).eq("questionId", question._id),
    )
    .unique();
  const previous = qp ? qp.lastCorrect : null;
  if (qp)
    await ctx.db.patch("questionProgress", qp._id, {
      lastCorrect: correct,
      tries: qp.tries + 1,
    });
  else
    await ctx.db.insert("questionProgress", {
      userId,
      questionId: question._id,
      conceptId: concept._id,
      lastCorrect: correct,
      tries: 1,
    });

  const cp = await ctx.db
    .query("conceptProgress")
    .withIndex("by_user_and_concept", (q) =>
      q.eq("userId", userId).eq("conceptId", concept._id),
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
      userId,
      conceptId: concept._id,
      ...fields,
    });
}
