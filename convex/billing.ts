import { ConvexError, v } from "convex/values";
import {
  action,
  internalMutation,
  internalQuery,
  mutation,
  query,
} from "./_generated/server";
import { internal } from "./_generated/api";
import type { MutationCtx } from "./_generated/server";
import { currentUser, identityUser, requireUser } from "./lib/auth.ts";
import { requireAdmin } from "./lib/admin.ts";
import type { Doc, Id } from "./_generated/dataModel.d.ts";

/* ------------------------------------------------------------------ */
/* Fallback catalogue — used until admins publish plans in the DB.      */
/* ------------------------------------------------------------------ */

export const DEFAULT_PLANS = [
  {
    key: 'kc-learner-monthly',
    name: 'Learner — Monthly',
    audience: 'learner' as const,
    platform: 'kenya' as const,
    currency: 'KES',
    curriculum: 'CBE · KCSE',
    priceKes: 499,
    billingCycle: 'monthly' as const,
    tagline: 'Full access, month to month',
    features: [
      'All CBE and KCSE curriculum access',
      'Interactive topical questions',
      'Detailed worked solutions & marking schemes',
      'Practice, assessment & progress tracking',
      'AI-assisted learning with fair-use limits',
    ],
    levels: ['all'],
    sortOrder: 1,
  },
  {
    key: 'kc-learner-termly',
    name: 'Learner — Per Term',
    audience: 'learner' as const,
    platform: 'kenya' as const,
    currency: 'KES',
    curriculum: 'CBE · KCSE',
    priceKes: 1499,
    billingCycle: 'per-term' as const,
    tagline: 'Four months of learning per term',
    features: [
      'Everything in Monthly',
      'Billed once per school term (4 months)',
      'Save KSh 497 vs monthly billing',
    ],
    levels: ['all'],
    sortOrder: 2,
  },
  {
    key: 'kc-learner-annual',
    name: 'Learner — Annual',
    audience: 'learner' as const,
    platform: 'kenya' as const,
    currency: 'KES',
    curriculum: 'CBE · KCSE',
    priceKes: 3499,
    billingCycle: 'annual' as const,
    tagline: 'Best value — about KSh 292/month',
    features: [
      'Everything in Monthly',
      'Full year of access',
      'Save KSh 2,489 vs monthly billing',
      'Priority support',
    ],
    levels: ['all'],
    highlighted: true,
    sortOrder: 3,
  },
  {
    key: 'kc-family',
    name: 'Family Plan',
    audience: 'parent' as const,
    platform: 'kenya' as const,
    currency: 'KES',
    curriculum: 'CBE · KCSE',
    priceKes: 799,
    billingCycle: 'monthly' as const,
    tagline: 'Up to 3 learners under one account',
    features: [
      '3 learner profiles included',
      'All CBE and KCSE subjects',
      'Per-child progress reports',
      'Additional learner: KSh 199/month each',
    ],
    seats: 3,
    levels: ['all'],
    sortOrder: 4,
  },
  {
    key: 'kc-exam-pass',
    name: '30-Day Exam Pass',
    audience: 'learner' as const,
    platform: 'kenya' as const,
    currency: 'KES',
    curriculum: 'KCSE focus',
    priceKes: 299,
    billingCycle: 'monthly' as const,
    tagline: 'Intensive revision sprint',
    features: [
      '30 days of full access',
      'KCSE past-paper style practice',
      'Detailed marking schemes',
      'Ideal before mock exams',
    ],
    levels: ['kcse', 'senior-secondary'],
    sortOrder: 5,
  },
  {
    key: 'kc-school-learner',
    name: 'School Licence',
    audience: 'school' as const,
    platform: 'schools' as const,
    currency: 'KES',
    curriculum: 'CBE · KCSE',
    priceKes: 700,
    billingCycle: 'annual' as const,
    tagline: 'Per learner, per year — whole school',
    features: [
      'KSh 600–900 per learner per year by size',
      '100+ learner schools: KSh 600–900/learner/yr',
      '500+ learner schools: KSh 500–700/learner/yr',
      'Admin dashboard, class reports & assignments',
      '30-day pilot available',
    ],
    seats: 1,
    levels: ['all'],
    sortOrder: 6,
  },
];

/* ------------------------------------------------------------------ */
/* Daraja (M-Pesa) helpers                                              */
/* ------------------------------------------------------------------ */

const DARAJA_BASE =
  process.env.MPESA_ENV === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";

function darajaConfig() {
  const consumerKey = process.env.MPESA_CONSUMER_KEY;
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
  const shortcode = process.env.MPESA_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;
  const callbackUrl = process.env.MPESA_CALLBACK_URL;
  if (!consumerKey || !consumerSecret || !shortcode || !passkey || !callbackUrl)
    throw new ConvexError({
      code: "NOT_CONFIGURED",
      message: "M-Pesa payments are not configured yet",
    });
  return { consumerKey, consumerSecret, shortcode, passkey, callbackUrl };
}

async function darajaToken(cfg: ReturnType<typeof darajaConfig>) {
  const auth = btoa(`${cfg.consumerKey}:${cfg.consumerSecret}`);
  const res = await fetch(
    `${DARAJA_BASE}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } },
  );
  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token)
    throw new ConvexError({
      code: "MPESA_AUTH",
      message: "Could not reach M-Pesa. Try again later.",
    });
  return data.access_token;
}

function normalisePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("254") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 10)
    return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  throw new ConvexError({
    code: "BAD_REQUEST",
    message: "Enter a valid Kenyan phone number, e.g. 0712 345 678",
  });
}

/* ------------------------------------------------------------------ */
/* Public queries                                                      */
/* ------------------------------------------------------------------ */

/** Active DB plans merged over the fallback catalogue for the pricing page. */
export const listPlans = query({
  args: {},
  handler: async (ctx) => {
    const dbPlans = await ctx.db.query("plans").collect();
    const active = dbPlans.filter((p) => p.active);
    const fallback = DEFAULT_PLANS.filter(
      (d) => !active.some((p) => p.key === d.key),
    ).map((d) => ({ ...d, planId: null as Id<"plans"> | null }));
    const fromDb = active.map((p) => ({
      planId: p._id as Id<"plans"> | null,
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
      sortOrder: p.sortOrder,
    }));
    return [...fromDb, ...fallback].sort(
      (a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99),
    );
  },
});

/** The signed-in user's payment history. */
export const myPayments = query({
  args: {},
  handler: async (ctx) => {
    const user = await currentUser(ctx);
    if (!user) return [];
    const rows = await ctx.db
      .query("payments")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .order("desc")
      .take(50);
    return rows.map((p) => ({
      paymentId: p._id,
      description: p.description,
      amountKes: p.amountKes,
      currency: p.currency ?? "KES",
      phone: p.phone,
      status: p.status,
      mpesaReceipt: p.mpesaReceipt,
      createdAt: p.createdAt,
      paidAt: p.paidAt,
    }));
  },
});

/** Live status of one payment (polled after STK push). */
export const paymentStatus = query({
  args: { paymentId: v.id("payments") },
  handler: async (ctx, args) => {
    const user = await currentUser(ctx);
    const p = await ctx.db.get("payments", args.paymentId);
    if (!p) return null;
    if (!user || (p.userId && p.userId !== user._id)) await requireAdmin(ctx);
    return {
      status: p.status,
      amountKes: p.amountKes,
      currency: p.currency ?? "KES",
      description: p.description,
      mpesaReceipt: p.mpesaReceipt,
      resultDesc: p.resultDesc,
    };
  },
});

/* ------------------------------------------------------------------ */
/* Internal queries/mutations                                          */
/* ------------------------------------------------------------------ */

export const isOrgMember = internalQuery({
  args: { orgId: v.id("organizations"), userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("memberships")
      .withIndex("by_org_and_user", (q) =>
        q.eq("orgId", args.orgId).eq("userId", args.userId),
      )
      .first();
  },
});

/** Resolve the signed-in user for actions (which have no db access). */
export const currentUserId = internalQuery({
  args: {},
  handler: async (ctx) => {
    const user = await identityUser(ctx);
    if (!user)
      throw new ConvexError({
        code: "UNAUTHENTICATED",
        message: "Please sign in first",
      });
    if (user.suspended)
      throw new ConvexError({
        code: "FORBIDDEN",
        message: "Your account has been suspended. Contact support for help",
      });
    return user._id;
  },
});

async function resolveCharge(
  ctx: MutationCtx,
  args: {
    planKey?: string;
    planId?: Id<"plans">;
    orgId?: Id<"organizations">;
  },
): Promise<{
  description: string;
  amountKes: number;
  unitPriceKes?: number;
  seats?: number;
  planId?: Id<"plans">;
  orgId?: Id<"organizations">;
  currency: string;
}> {
  // School bulk: org pricing override wins.
  if (args.orgId) {
    const org = await ctx.db.get("organizations", args.orgId);
    if (!org)
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Unknown organisation",
      });
    const row = await ctx.db
      .query("orgPricing")
      .withIndex("by_org", (q) => q.eq("orgId", args.orgId!))
      .first();
    const pricing = row?.active ? row : null;
    const seats = pricing?.seats ?? org.studentCount;
    if (pricing?.customPriceKes !== undefined)
      return {
        description: `${org.name} — school bundle (${seats} learners)`,
        amountKes: pricing.customPriceKes * Math.max(seats, 1),
        unitPriceKes: pricing.customPriceKes,
        seats,
        orgId: args.orgId,
        currency: "KES",
      };
    if (pricing?.planId) {
      const plan = await ctx.db.get("plans", pricing.planId);
      if (plan?.active)
        return {
          description: `${org.name} — ${plan.name} (${seats} learners)`,
          amountKes: plan.priceKes * Math.max(seats, 1),
          unitPriceKes: plan.priceKes,
          seats,
          planId: plan._id,
          orgId: args.orgId,
          currency: plan.currency ?? "KES",
        };
    }
    // Fall back to the school-bundle catalogue price per learner.
    const bundle = DEFAULT_PLANS.find((p) => p.key === "kc-school-learner");
    const rate = bundle?.priceKes ?? 700;
    return {
      description: `${org.name} — school bundle (${seats} learners)`,
      amountKes: rate * Math.max(seats, 1),
      unitPriceKes: rate,
      seats,
      orgId: args.orgId,
      currency: "KES",
    };
  }

  // Individual plan: DB plan by id/key, else catalogue fallback.
  let plan: Doc<"plans"> | null = null;
  if (args.planId) plan = await ctx.db.get("plans", args.planId);
  else if (args.planKey) {
    plan = await ctx.db
      .query("plans")
      .withIndex("by_key", (q) => q.eq("key", args.planKey!))
      .first();
    if (plan && !plan.active) plan = null;
  }
  if (plan)
    return {
      description: plan.name,
      amountKes: plan.priceKes,
      planId: plan._id,
      currency: plan.currency ?? "KES",
    };
  const fb = DEFAULT_PLANS.find(
    (p) => p.key === (args.planKey ?? args.planId?.toString()),
  );
  if (!fb)
    throw new ConvexError({ code: "BAD_REQUEST", message: "Unknown plan" });
  return {
    description: fb.name,
    amountKes: fb.priceKes,
    currency: fb.currency ?? "KES",
  };
}

/** Insert the pending payment row; returns everything the action needs. */
export const preparePayment = internalMutation({
  args: {
    userId: v.id("users"),
    planKey: v.optional(v.string()),
    planId: v.optional(v.id("plans")),
    orgId: v.optional(v.id("organizations")),
    phone: v.string(),
  },
  handler: async (ctx, args) => {
    const charge = await resolveCharge(ctx, args);
    const paymentId = await ctx.db.insert("payments", {
      userId: args.userId,
      kind: args.orgId ? "school-bulk" : "plan",
      planId: charge.planId,
      orgId: charge.orgId,
      description: charge.description,
      phone: normalisePhone(args.phone),
      amountKes: charge.amountKes,
      currency: charge.currency,
      unitPriceKes: charge.unitPriceKes,
      seats: charge.seats,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    return { paymentId, ...charge, phone: normalisePhone(args.phone) };
  },
});

export const attachCheckout = internalMutation({
  args: {
    paymentId: v.id("payments"),
    checkoutRequestId: v.string(),
    merchantRequestId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch("payments", args.paymentId, {
      checkoutRequestId: args.checkoutRequestId,
      merchantRequestId: args.merchantRequestId,
    });
  },
});

export const failPayment = internalMutation({
  args: { paymentId: v.id("payments"), resultDesc: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.patch("payments", args.paymentId, {
      status: "failed",
      resultDesc: args.resultDesc,
    });
  },
});

/** Daraja callback lands here via convex/http.ts. */
export const confirmPayment = internalMutation({
  args: {
    checkoutRequestId: v.string(),
    resultCode: v.number(),
    resultDesc: v.string(),
    mpesaReceipt: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const p = await ctx.db
      .query("payments")
      .withIndex("by_checkoutRequestId", (q) =>
        q.eq("checkoutRequestId", args.checkoutRequestId),
      )
      .first();
    if (!p || p.status !== "pending") return;
    const ok = args.resultCode === 0;
    await ctx.db.patch("payments", p._id, {
      status: ok ? "success" : "failed",
      resultCode: args.resultCode,
      resultDesc: args.resultDesc,
      mpesaReceipt: args.mpesaReceipt,
      paidAt: ok ? new Date().toISOString() : undefined,
    });
  },
});

/* ------------------------------------------------------------------ */
/* Actions — STK push                                                  */
/* ------------------------------------------------------------------ */

export const payForPlan = action({
  args: {
    planKey: v.optional(v.string()),
    planId: v.optional(v.id("plans")),
    orgId: v.optional(v.id("organizations")),
    phone: v.string(),
  },
  handler: async (
    ctx,
    args,
  ): Promise<{
    paymentId: Id<"payments">;
    checkoutRequestId: string;
    amountKes: number;
    phone: string;
  }> => {
    const userId = await ctx.runQuery(internal.billing.currentUserId, {});
    if (args.orgId) {
      const member = await ctx.runQuery(internal.billing.isOrgMember, {
        orgId: args.orgId,
        userId,
      });
      if (!member)
        throw new ConvexError({
          code: "FORBIDDEN",
          message: "You are not a member of this organisation",
        });
    }
    const prep = await ctx.runMutation(internal.billing.preparePayment, {
      userId,
      planKey: args.planKey,
      planId: args.planId,
      orgId: args.orgId,
      phone: args.phone,
    });

    const cfg = darajaConfig();
    const token = await darajaToken(cfg);
    const { timestamp, password } = (() => {
      const ts = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14);
      return {
        timestamp: ts,
        password: btoa(`${cfg.shortcode}${cfg.passkey}${ts}`),
      };
    })();

    const res = await fetch(`${DARAJA_BASE}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        BusinessShortCode: cfg.shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: prep.amountKes,
        PartyA: prep.phone,
        PartyB: cfg.shortcode,
        PhoneNumber: prep.phone,
        CallBackURL: cfg.callbackUrl,
        AccountReference: prep.description.slice(0, 12),
        TransactionDesc: prep.description.slice(0, 13),
      }),
    });
    const data = (await res.json()) as {
      MerchantRequestID?: string;
      CheckoutRequestID?: string;
      ResponseCode?: string;
      ResponseDescription?: string;
      errorCode?: string;
      errorMessage?: string;
    };

    if (data.CheckoutRequestID) {
      await ctx.runMutation(internal.billing.attachCheckout, {
        paymentId: prep.paymentId,
        checkoutRequestId: data.CheckoutRequestID,
        merchantRequestId: data.MerchantRequestID,
      });
      return {
        paymentId: prep.paymentId,
        checkoutRequestId: data.CheckoutRequestID,
        amountKes: prep.amountKes,
        phone: prep.phone,
      };
    }
    await ctx.runMutation(internal.billing.failPayment, {
      paymentId: prep.paymentId,
      resultDesc:
        data.errorMessage ??
        data.ResponseDescription ??
        "M-Pesa rejected the request",
    });
    throw new ConvexError({
      code: "MPESA_ERROR",
      message:
        data.errorMessage ??
        data.ResponseDescription ??
        "Could not start the M-Pesa prompt. Check the phone number and try again.",
    });
  },
});

/* ------------------------------------------------------------------ */
/* Admin-facing plan management (used by the finance tab)               */
/* ------------------------------------------------------------------ */

export const adminSavePlan = mutation({
  args: {
    planId: v.optional(v.id("plans")),
    key: v.string(),
    name: v.string(),
    audience: v.union(
      v.literal("learner"),
      v.literal("parent"),
      v.literal("school"),
    ),
    curriculum: v.string(),
    currency: v.optional(v.string()),
    platform: v.optional(
      v.union(
        v.literal("kenya"),
        v.literal("international"),
        v.literal("schools"),
      ),
    ),
    priceKes: v.number(),
    billingCycle: v.union(
      v.literal("monthly"),
      v.literal("per-term"),
      v.literal("annual"),
    ),
    tagline: v.string(),
    features: v.array(v.string()),
    seats: v.optional(v.number()),
    levels: v.array(v.string()),
    highlighted: v.optional(v.boolean()),
    active: v.boolean(),
    sortOrder: v.number(),
  },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);
    const { planId, ...rest } = args;
    const row = {
      ...rest,
      updatedAt: new Date().toISOString(),
      updatedBy: admin._id,
    };
    if (planId) {
      await ctx.db.patch("plans", planId, row);
      return planId;
    }
    return await ctx.db.insert("plans", row);
  },
});

export const adminSetPlanActive = mutation({
  args: { planId: v.id("plans"), active: v.boolean() },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    await ctx.db.patch("plans", args.planId, {
      active: args.active,
      updatedAt: new Date().toISOString(),
    });
  },
});
