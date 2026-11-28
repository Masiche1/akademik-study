import { v } from "convex/values";
import { paginationOptsValidator } from "convex/server";
import { query } from "../_generated/server";
import type { Doc } from "../_generated/dataModel.d.ts";
import { AUDIT_ACTION } from "../schema/accounts-validators.ts";
import { requireAdmin } from "../lib/admin.ts";
import { dayRange, fillSeries, sumSeries } from "../lib/analytics.ts";
import { userNames } from "../lib/members.ts";

const RANGE = v.union(v.literal(7), v.literal(30), v.literal(90));
const MAX_USER_ENTRIES = 20;
const MAX_ATTEMPT_SAMPLE = 1000;
const MAX_SUBJECTS_SHOWN = 10;

/** Daily usage for the range, totals compared with the period before, and the busiest subjects. */
export const analytics = query({
  args: { days: RANGE },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const now = Date.now();
    // Two periods back to back, so the overview can show the change from the previous period.
    const from = dayRange(now, args.days * 2)[0];
    const rows = await ctx.db
      .query("dailyStats")
      .withIndex("by_day", (q) => q.gte("day", from))
      .take(args.days * 2 + 1);
    const both = fillSeries(rows, now, args.days * 2);
    const previous = both.slice(0, args.days);
    const series = both.slice(args.days);
    // Bounded sample of recent attempts tallied by subject.
    const sample = await ctx.db
      .query("attempts")
      .order("desc")
      .take(MAX_ATTEMPT_SAMPLE);
    const bySubject = new Map<string, { attempts: number; correct: number }>();
    for (const a of sample) {
      const entry = bySubject.get(a.subject) ?? { attempts: 0, correct: 0 };
      entry.attempts++;
      if (a.correct) entry.correct++;
      bySubject.set(a.subject, entry);
    }
    const subjects = [...bySubject.entries()]
      .map(([subject, s]) => ({ subject, ...s }))
      .sort((a, b) => b.attempts - a.attempts)
      .slice(0, MAX_SUBJECTS_SHOWN);
    return {
      series,
      totals: sumSeries(series),
      previous: sumSeries(previous),
      subjects,
    };
  },
});

async function withNames(
  ctx: Parameters<typeof userNames>[0],
  rows: Doc<"auditLog">[],
) {
  const people = await userNames(
    ctx,
    rows.flatMap((r) =>
      [r.actorId, r.targetUserId].filter((id) => id !== undefined),
    ),
  );
  return rows.map((r) => ({
    entryId: r._id,
    action: r.action,
    summary: r.summary,
    at: new Date(r._creationTime).toISOString(),
    actorId: r.actorId ?? null,
    actorName: r.actorId ? (people.get(r.actorId)?.name ?? "Unknown") : null,
    targetUserId: r.targetUserId ?? null,
  }));
}

/** The audit log, newest first, optionally narrowed to one kind of action. */
export const auditLog = query({
  args: {
    action: v.union(AUDIT_ACTION, v.literal("all")),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const action = args.action;
    const result =
      action === "all"
        ? await ctx.db
            .query("auditLog")
            .order("desc")
            .paginate(args.paginationOpts)
        : await ctx.db
            .query("auditLog")
            .withIndex("by_action", (q) => q.eq("action", action))
            .order("desc")
            .paginate(args.paginationOpts);
    return { ...result, page: await withNames(ctx, result.page) };
  },
});

/** Audit entries recorded so far; the log starts when this feature shipped. */
export const auditForUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const rows = await ctx.db
      .query("auditLog")
      .withIndex("by_targetUserId", (q) => q.eq("targetUserId", args.userId))
      .order("desc")
      .take(MAX_USER_ENTRIES);
    return await withNames(ctx, rows);
  },
});
