import { defineTable } from "convex/server";
import { v } from "convex/values";

/** Who a plan is marketed to on the pricing page. */
export const PLAN_AUDIENCE = v.union(
  v.literal("learner"),
  v.literal("parent"),
  v.literal("school"),
);

export const BILLING_CYCLE = v.union(
  v.literal("monthly"),
  v.literal("per-term"),
  v.literal("annual"),
);

export const PAYMENT_STATUS = v.union(
  v.literal("pending"),
  v.literal("success"),
  v.literal("failed"),
  v.literal("reversed"),
);

/** What a payment is for. */
export const PAYMENT_KIND = v.union(
  v.literal("plan"),
  v.literal("school-bulk"),
);

export const billingTables = {
  /** A sellable subscription tier shown on /pricing. Prices in KES. */
  plans: defineTable({
    key: v.string(),
    name: v.string(),
    audience: PLAN_AUDIENCE,
    /** Short curriculum line shown under the name, e.g. "CBC & KCSE". */
    curriculum: v.string(),
    /** ISO currency of priceKes (e.g. "KES", "USD"). Defaults to KES. */
    currency: v.optional(v.string()),
    /** Which commercial platform the plan belongs to. */
    platform: v.optional(
      v.union(
        v.literal("kenya"),
        v.literal("international"),
        v.literal("schools"),
      ),
    ),
    priceKes: v.number(),
    billingCycle: BILLING_CYCLE,
    /** One-line pitch + bullet features rendered on the card. */
    tagline: v.string(),
    features: v.array(v.string()),
    /** Optional cap, e.g. seats for school plans. */
    seats: v.optional(v.number()),
    /** Curriculum levels this plan unlocks (display only). */
    levels: v.array(v.string()),
    highlighted: v.optional(v.boolean()),
    active: v.boolean(),
    sortOrder: v.number(),
    updatedAt: v.string(),
    updatedBy: v.optional(v.id("users")),
  }).index("by_key", ["key"]),

  /** One M-Pesa STK push attempt. Daraja callback resolves the status. */
  payments: defineTable({
    userId: v.optional(v.id("users")),
    kind: PAYMENT_KIND,
    planId: v.optional(v.id("plans")),
    /** For school-bulk payments: the organisation being billed. */
    orgId: v.optional(v.id("organizations")),
    /** Human reference shown to the payer, e.g. plan name or "School bundle". */
    description: v.string(),
    phone: v.string(),
    /** ISO currency of amountKes (defaults to KES). */
    currency: v.optional(v.string()),
    amountKes: v.number(),
    /** Effective per-seat or per-plan price after org overrides (KES). */
    unitPriceKes: v.optional(v.number()),
    seats: v.optional(v.number()),
    status: PAYMENT_STATUS,
    checkoutRequestId: v.optional(v.string()),
    merchantRequestId: v.optional(v.string()),
    mpesaReceipt: v.optional(v.string()),
    resultCode: v.optional(v.number()),
    resultDesc: v.optional(v.string()),
    createdAt: v.string(),
    paidAt: v.optional(v.string()),
  })
    .index("by_status", ["status"])
    .index("by_user", ["userId"])
    .index("by_org", ["orgId"])
    .index("by_checkoutRequestId", ["checkoutRequestId"])
    .index("by_createdAt", ["createdAt"]),

  /** Admin-managed per-organisation pricing override (bulk school deals). */
  orgPricing: defineTable({
    orgId: v.id("organizations"),
    /** When set, this plan replaces the org's default pricing. */
    planId: v.optional(v.id("plans")),
    /** Custom flat price per billing cycle in KES (overrides plan price). */
    customPriceKes: v.optional(v.number()),
    billingCycle: BILLING_CYCLE,
    /** Seats covered by the deal; defaults to org.studentCount at billing time. */
    seats: v.optional(v.number()),
    note: v.optional(v.string()),
    active: v.boolean(),
    updatedAt: v.string(),
    updatedBy: v.id("users"),
  })
    .index("by_org", ["orgId"])
    .index("by_active", ["active"]),
};
