import { ConvexError, v } from "convex/values";
import { paginationOptsValidator } from "convex/server";
import { mutation, query, type QueryCtx } from "../_generated/server";
import type { Id } from "../_generated/dataModel.d.ts";
import { REPORT_STATUS } from "../schema/content.ts";
import {
  MAX_OPEN_REPORTS,
  requireAdmin,
  validateReviewNote,
} from "../lib/admin.ts";
import { userNames } from "../lib/members.ts";
import { logAudit, who } from "../lib/audit.ts";

const fail = (code: string, message: string) =>
  new ConvexError({ code, message });
const MAX_RELATED = 20;
const MAX_SUBJECTS_SHOWN = 12;

/** Strips markup so previews read cleanly in the admin table. */
function plainPreview(text: string, max: number) {
  const plain = text
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > max ? `${plain.slice(0, max)}…` : plain;
}

/** Where a reported question sits in the curriculum, or null if it has been removed. */
async function locate(ctx: QueryCtx, questionId: Id<"questions">) {
  const question = await ctx.db.get("questions", questionId);
  if (!question) return null;
  const concept = await ctx.db.get("concepts", question.conceptId);
  if (!concept) return null;
  const subStrand = await ctx.db.get("subStrands", question.subStrandId);
  if (!subStrand) return null;
  const strand = await ctx.db.get("strands", subStrand.strandId);
  return {
    conceptId: concept._id,
    subject: concept.subject ?? subStrand.subject ?? strand?.subject ?? null,
    grade: concept.grade,
    strandTitle: strand?.title ?? "",
    subStrandTitle: subStrand.title,
    conceptTitle: concept.title,
    preview: plainPreview(question.prompt, 160),
    difficulty: question.difficulty,
    marks: question.marks,
  };
}

/** Question reports by status, newest first. */
export const reports = query({
  args: { status: REPORT_STATUS, paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const result = await ctx.db
      .query("questionReports")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .order("desc")
      .paginate(args.paginationOpts);
    const people = await userNames(
      ctx,
      result.page.flatMap((r) =>
        [r.userId, r.reviewedBy].filter((id) => id !== undefined),
      ),
    );
    const questions = await Promise.all(
      result.page.map((r) => locate(ctx, r.questionId)),
    );
    return {
      ...result,
      page: result.page.map((r, i) => ({
        reportId: r._id,
        questionId: r.questionId,
        reason: r.reason,
        details: r.details,
        status: r.status,
        reportedAt: new Date(r._creationTime).toISOString(),
        reporter: people.get(r.userId)?.name ?? "Unknown",
        reviewer: r.reviewedBy
          ? (people.get(r.reviewedBy)?.name ?? "Unknown")
          : null,
        reviewedAt: r.reviewedAt ?? null,
        reviewNote: r.reviewNote ?? null,
        question: questions[i],
      })),
    };
  },
});

/** Open reports grouped by subject, so reviewers can see where problems cluster. */
export const openBySubject = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const open = await ctx.db
      .query("questionReports")
      .withIndex("by_status", (q) => q.eq("status", "open"))
      .take(MAX_OPEN_REPORTS + 1);
    const counts = new Map<string, number>();
    let unknown = 0;
    for (const r of open.slice(0, MAX_OPEN_REPORTS)) {
      const subject = (await locate(ctx, r.questionId))?.subject;
      if (subject) counts.set(subject, (counts.get(subject) ?? 0) + 1);
      else unknown++;
    }
    return {
      capped: open.length > MAX_OPEN_REPORTS,
      unknown,
      subjects: [...counts.entries()]
        .map(([subject, openCount]) => ({ subject, open: openCount }))
        .sort((a, b) => b.open - a.open)
        .slice(0, MAX_SUBJECTS_SHOWN),
    };
  },
});

/** Resolves, dismisses or reopens one report. Resolving can close every open report on the same question. */
export const review = mutation({
  args: {
    reportId: v.id("questionReports"),
    status: REPORT_STATUS,
    note: v.optional(v.string()),
    applyToQuestion: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);
    const report = await ctx.db.get("questionReports", args.reportId);
    if (!report) throw fail("NOT_FOUND", "Report not found");
    const note = validateReviewNote(args.note);
    const patch =
      args.status === "open"
        ? {
            status: args.status,
            reviewedBy: undefined,
            reviewedAt: undefined,
            reviewNote: undefined,
          }
        : {
            status: args.status,
            reviewedBy: admin._id,
            reviewedAt: new Date().toISOString(),
            reviewNote: note,
          };
    await ctx.db.patch("questionReports", report._id, patch);
    let also = 0;
    if (args.applyToQuestion && args.status !== "open") {
      const related = await ctx.db
        .query("questionReports")
        .withIndex("by_question_and_status", (q) =>
          q.eq("questionId", report.questionId).eq("status", "open"),
        )
        .take(MAX_RELATED);
      for (const r of related) {
        await ctx.db.patch("questionReports", r._id, patch);
        also++;
      }
    }
    const label = args.status === "open" ? "reopened" : args.status;
    const where = (await locate(ctx, report.questionId))?.subject;
    await logAudit(ctx, {
      action: "report_reviewed",
      actorId: admin._id,
      summary: `${who(admin)} ${label} a report on question ${report.questionId}${where ? ` (${where})` : ""}${also > 0 ? ` and ${also} more on the same question` : ""}`,
    });
    return { also };
  },
});

/** How many other open reports a question has, shown before resolving. */
export const openForQuestion = query({
  args: { questionId: v.id("questions") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const rows = await ctx.db
      .query("questionReports")
      .withIndex("by_question_and_status", (q) =>
        q.eq("questionId", args.questionId).eq("status", "open"),
      )
      .take(MAX_RELATED + 1);
    return rows.length;
  },
});
