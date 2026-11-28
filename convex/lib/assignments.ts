import { type Infer } from "convex/values";
import type { MutationCtx, QueryCtx } from "../_generated/server";
import type { Doc, Id } from "../_generated/dataModel.d.ts";
import type { SET_ANSWER } from "../schema/accounts-validators.ts";
import { checkAnswer } from "./checkAnswer.ts";
import { recordPracticeAttempt } from "./practice.ts";
import { fail } from "./teach.ts";

export const MAX_SET_QUESTIONS = 40;
export const MAX_ASSIGNMENTS_PER_CLASS = 200;
export const MIN_TIME_LIMIT = 5;
export const MAX_TIME_LIMIT = 300;
/** Answers that arrive this long after the deadline still count, to cover network delay. */
export const GRACE_MS = 30_000;
const MAX_OPEN_ANSWER = 20_000;
const MAX_FEEDBACK = 2_000;
const MAX_INSTRUCTIONS = 2_000;

export type SetAnswer = Infer<typeof SET_ANSWER>;
export type SetQuestion = Doc<"assignments">["questions"][number];

export function validateTitle(raw: string): string | null {
  const title = raw.trim();
  if (title.length < 1) return "Give the set a title";
  if (title.length > 80) return "Titles must be 80 characters or fewer";
  return null;
}

/** Loads each question from the database; marks and marking mode come from the content, never the client. */
export async function buildQuestions(
  ctx: QueryCtx,
  questionIds: string[],
): Promise<SetQuestion[]> {
  const ids = [...new Set(questionIds)];
  if (ids.length === 0)
    throw fail("BAD_REQUEST", "Choose at least one question");
  if (ids.length > MAX_SET_QUESTIONS)
    throw fail(
      "BAD_REQUEST",
      `A set can have up to ${MAX_SET_QUESTIONS} questions`,
    );
  const questions = await Promise.all(
    ids.map((id) => {
      const normalized = ctx.db.normalizeId("questions", id);
      return normalized ? ctx.db.get("questions", normalized) : null;
    }),
  );
  return ids.map((questionId, i) => {
    const q = questions[i];
    if (!q) throw fail("BAD_REQUEST", "One of the questions no longer exists");
    return {
      questionId,
      totalMarks: q.marks,
      // Free-text answers are marked by the teacher; mcq and numeric mark themselves.
      teacherMarked: q.answer.type === "text",
    };
  });
}

export function checkSetOptions(
  args: { instructions?: string; timeLimitMinutes?: number; dueAt?: string },
  now: number,
) {
  if (args.instructions && args.instructions.length > MAX_INSTRUCTIONS) {
    throw fail(
      "BAD_REQUEST",
      `Instructions must be ${MAX_INSTRUCTIONS} characters or fewer`,
    );
  }
  const limit = args.timeLimitMinutes;
  if (
    limit !== undefined &&
    (!Number.isInteger(limit) || limit < MIN_TIME_LIMIT || limit > MAX_TIME_LIMIT)
  ) {
    throw fail(
      "BAD_REQUEST",
      `Time limits must be ${MIN_TIME_LIMIT} to ${MAX_TIME_LIMIT} minutes`,
    );
  }
  if (args.dueAt !== undefined) {
    const due = Date.parse(args.dueAt);
    if (Number.isNaN(due)) throw fail("BAD_REQUEST", "Invalid due date");
    if (due <= now) throw fail("BAD_REQUEST", "The due date must be in the future");
  }
}

/** A sitting ends at the time limit or the due date, whichever comes first. */
export function sittingDeadline(
  startedAt: number,
  timeLimitMinutes?: number,
  dueAt?: string,
): string | undefined {
  const ends = [
    timeLimitMinutes !== undefined ? startedAt + timeLimitMinutes * 60_000 : null,
    dueAt !== undefined ? Date.parse(dueAt) : null,
  ].filter((t): t is number => t !== null);
  return ends.length > 0 ? new Date(Math.min(...ends)).toISOString() : undefined;
}

export const isPastDeadline = (deadlineAt: string | undefined, now: number) =>
  deadlineAt !== undefined && now > Date.parse(deadlineAt) + GRACE_MS;

/** A sitting is closed once handed in or once its deadline passes. */
export const isClosed = (
  sub: Pick<Doc<"assignmentSubmissions">, "submittedAt" | "deadlineAt">,
  now: number,
) => sub.submittedAt !== undefined || isPastDeadline(sub.deadlineAt, now);

export function checkAnswerShape(answer: SetAnswer) {
  const tooLong =
    (answer.type === "mcq" && answer.choiceId.length > 20) ||
    (answer.type === "numeric" &&
      (answer.values.length > 12 || answer.values.some((v) => v.length > 60))) ||
    (answer.type === "open" && answer.text.length > MAX_OPEN_ANSWER);
  if (tooLong) throw fail("BAD_REQUEST", "That answer is too long");
}

/** Converts a set answer into the shared practice response shape for marking. */
function toResponse(answer: SetAnswer) {
  if (answer.type === "mcq") {
    const index = Number.parseInt(answer.choiceId, 10);
    return { type: "mcq" as const, index: Number.isNaN(index) ? null : index };
  }
  if (answer.type === "numeric")
    return { type: "numeric" as const, raw: answer.values[0] ?? "" };
  return { type: "text" as const, raw: answer.text };
}

/**
 * Server-side marking. Null means a written answer the teacher must mark.
 * Auto-marked answers score full marks or zero.
 */
export async function markAnswer(
  ctx: QueryCtx,
  questionId: string,
  answer: SetAnswer,
): Promise<number | null> {
  const id = ctx.db.normalizeId("questions", questionId);
  const question = id ? await ctx.db.get("questions", id) : null;
  if (!question) return 0;
  const { answer: spec, marks: totalMarks } = question;
  if (spec.type === "text") return null;
  const response = toResponse(answer);
  if (response.type !== spec.type) return 0;
  return checkAnswer(spec, response) ? totalMarks : 0;
}

export function validateTeacherMark(
  marks: number,
  totalMarks: number,
  feedback?: string,
) {
  if (!Number.isInteger(marks) || marks < 0 || marks > totalMarks)
    throw fail(
      "BAD_REQUEST",
      `Marks must be a whole number from 0 to ${totalMarks}`,
    );
  if (feedback && feedback.length > MAX_FEEDBACK)
    throw fail(
      "BAD_REQUEST",
      `Feedback must be ${MAX_FEEDBACK} characters or fewer`,
    );
}

/** Feeds a marked set answer into the student's progress, like a practice attempt. */
export async function recordSetProgress(
  ctx: MutationCtx,
  userId: Id<"users">,
  questionId: string,
  marks: number,
) {
  const id = ctx.db.normalizeId("questions", questionId);
  const question = id ? await ctx.db.get("questions", id) : null;
  if (!question) return;
  const concept = await ctx.db.get("concepts", question.conceptId);
  if (!concept) return;
  await recordPracticeAttempt(ctx, {
    userId,
    question,
    concept,
    correct: marks >= question.marks,
  });
}

