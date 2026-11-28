import { ConvexError, v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { requireAdmin } from "../lib/admin.ts";
import { logAudit } from "../lib/audit.ts";

/* ------------------------------------------------------------------ */
/* Financial overview — revenue, collections, pipeline                  */
/* ------------------------------------------------------------------ */

export const financialSummary = query({
  args: { sinceDays: v.optional(v.number()) },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const since = args.sinceDays
      ? new Date(Date.now() - args.sinceDays * 864e5).toISOString()
      : undefined;

    const payments = (await ctx.db.query("payments").collect()).filter(
      (p) => !since || p.createdAt >= since,
    );

    const byStatus = { pending: 0, success: 0, failed: 0, reversed: 0 };
    let collectedKes = 0;
    let expectedKes = 0;
    let failedKes = 0;
    const byKind: Record<string, { count: number; collectedKes: number }> = {};
    const byMonth = new Map<string, { collectedKes: number; count: number }>();

    for (const p of payments) {
      byStatus[p.status] += 1;
      expectedKes += p.amountKes;
      if (p.status === "success") {
        collectedKes += p.amountKes;
        const kind = p.kind ?? "plan";
        byKind[kind] ??= { count: 0, collectedKes: 0 };
        byKind[kind].count += 1;
        byKind[kind].collectedKes += p.amountKes;
        const month = (p.paidAt ?? p.createdAt).slice(0, 7);
        const row = byMonth.get(month) ?? { collectedKes: 0, count: 0 };
        row.collectedKes += p.amountKes;
        row.count += 1;
        byMonth.set(month, row);
      } else if (p.status === "failed") failedKes += p.amountKes;
    }

    const revenueByMonth = [...byMonth.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, v]) => ({ month, ...v }));

    return {
      totals: {
        payments: payments.length,
        collectedKes,
        expectedKes,
        outstandingKes: expectedKes - collectedKes,
        failedKes,
        collectionRate:
          expectedKes > 0 ? Math.round((collectedKes / expectedKes) * 100) : 0,
        ...byStatus,
      },
      byKind,
      revenueByMonth,
    };
  },
});

export const listPayments = query({
  args: {
    status: v.optional(
      v.union(
        v.literal("pending"),
        v.literal("success"),
        v.literal("failed"),
        v.literal("reversed"),
      ),
    ),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    let rows = await ctx.db
      .query("payments")
      .order("desc")
      .take(args.limit ?? 200);
    if (args.status) rows = rows.filter((p) => p.status === args.status);
    const users = new Map<string, string>();
    const orgs = new Map<string, string>();
    return await Promise.all(
      rows.map(async (p) => {
        if (p.userId && !users.has(p.userId)) {
          const u = await ctx.db.get("users", p.userId);
          users.set(p.userId, u?.name ?? u?.email ?? "unknown");
        }
        if (p.orgId && !orgs.has(p.orgId)) {
          const o = await ctx.db.get("organizations", p.orgId);
          orgs.set(p.orgId, o?.name ?? "unknown");
        }
        return {
          paymentId: p._id,
          description: p.description,
          amountKes: p.amountKes,
          currency: p.currency ?? "KES",
          unitPriceKes: p.unitPriceKes,
          seats: p.seats,
          phone: p.phone,
          status: p.status,
          kind: p.kind ?? "plan",
          mpesaReceipt: p.mpesaReceipt,
          resultDesc: p.resultDesc,
          payer: p.userId ? (users.get(p.userId) ?? "") : "",
          orgName: p.orgId ? (orgs.get(p.orgId) ?? "") : "",
          createdAt: p.createdAt,
          paidAt: p.paidAt,
        };
      }),
    );
  },
});

/** Manual reconciliation: mark a stuck/failed payment as received. */
export const markPayment = mutation({
  args: {
    paymentId: v.id("payments"),
    status: v.union(
      v.literal("success"),
      v.literal("failed"),
      v.literal("reversed"),
    ),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);
    const p = await ctx.db.get("payments", args.paymentId);
    if (!p)
      throw new ConvexError({
        code: "NOT_FOUND",
        message: "Payment not found",
      });
    await ctx.db.patch("payments", args.paymentId, {
      status: args.status,
      resultDesc: args.note ?? p.resultDesc,
      paidAt: args.status === "success" ? new Date().toISOString() : p.paidAt,
    });
    await ctx.db.insert("auditLog", {
      actorId: admin._id,
      action: "payment.update",
      summary: `Payment ${p.description} (${p.amountKes} KES) marked ${args.status}${args.note ? ` — ${args.note}` : ""}`,
    });
  },
});

/* ------------------------------------------------------------------ */
/* Bulk school pricing — per-organisation overrides                      */
/* ------------------------------------------------------------------ */

export const listOrgPricing = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const rows = await ctx.db.query("orgPricing").collect();
    return await Promise.all(
      rows.map(async (r) => {
        const org = await ctx.db.get("organizations", r.orgId);
        const plan = r.planId ? await ctx.db.get("plans", r.planId) : null;
        return {
          pricingId: r._id,
          orgId: r.orgId,
          orgName: org?.name ?? "unknown",
          orgKind: org?.kind,
          studentCount: org?.studentCount,
          planId: r.planId,
          planName: plan?.name ?? null,
          customPriceKes: r.customPriceKes,
          seats: r.seats,
          active: r.active,
          note: r.note,
          updatedAt: r.updatedAt,
        };
      }),
    );
  },
});

export const upsertOrgPricing = mutation({
  args: {
    orgId: v.id("organizations"),
    planId: v.optional(v.id("plans")),
    customPriceKes: v.optional(v.number()),
    billingCycle: v.optional(
      v.union(v.literal("monthly"), v.literal("per-term"), v.literal("annual")),
    ),
    seats: v.optional(v.number()),
    active: v.boolean(),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);
    const org = await ctx.db.get("organizations", args.orgId);
    if (!org)
      throw new ConvexError({
        code: "NOT_FOUND",
        message: "Organisation not found",
      });
    if (
      args.customPriceKes !== undefined &&
      (!Number.isFinite(args.customPriceKes) || args.customPriceKes < 0)
    )
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Custom price must be a non-negative number",
      });
    const existing = await ctx.db
      .query("orgPricing")
      .withIndex("by_org", (q) => q.eq("orgId", args.orgId))
      .first();
    const plan = args.planId ? await ctx.db.get("plans", args.planId) : null;
    const billingCycle =
      args.billingCycle ??
      existing?.billingCycle ??
      plan?.billingCycle ??
      "per-term";
    const fields = {
      orgId: args.orgId,
      planId: args.planId,
      customPriceKes: args.customPriceKes,
      billingCycle,
      seats: args.seats,
      active: args.active,
      note: args.note,
      updatedAt: new Date().toISOString(),
      updatedBy: admin._id,
    };
    if (existing) {
      await ctx.db.patch("orgPricing", existing._id, fields);
      return existing._id;
    }
    return await ctx.db.insert("orgPricing", fields);
  },
});

export const deleteOrgPricing = mutation({
  args: { pricingId: v.id("orgPricing") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    await ctx.db.delete("orgPricing", args.pricingId);
  },
});

/** All DB plans (including inactive) for the admin plan editor. */
export const listPlans = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const rows = await ctx.db.query("plans").collect();
    return rows
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((p) => ({
        planId: p._id,
        key: p.key,
        name: p.name,
        audience: p.audience,
        curriculum: p.curriculum,
        currency: p.currency ?? "KES",
        platform: p.platform ?? null,
        priceKes: p.priceKes,
        billingCycle: p.billingCycle,
        tagline: p.tagline,
        features: p.features,
        seats: p.seats,
        levels: p.levels,
        highlighted: p.highlighted === true,
        active: p.active,
        sortOrder: p.sortOrder,
      }));
  },
});

/** Org directory for the pricing editor. */
export const listOrgsForPricing = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const orgs = await ctx.db.query("organizations").collect();
    return orgs.map((o) => ({
      orgId: o._id,
      name: o.name,
      kind: o.kind,
      studentCount: o.studentCount,
      code: o.studentCode ?? o.staffCode,
    }));
  },
});
