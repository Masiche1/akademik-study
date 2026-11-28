import { v } from "convex/values";

export const ACCOUNT_TYPE = v.union(
  v.literal("learner"),
  v.literal("educator"),
);
export const ORG_KIND = v.union(
  v.literal("tutor"),
  v.literal("school"),
  v.literal("district"),
);
/** owner: created it. admin: runs a school or district. teacher: staff. student: enrolled learner. */
export const MEMBER_ROLE = v.union(
  v.literal("owner"),
  v.literal("admin"),
  v.literal("teacher"),
  v.literal("student"),
);

/** Sensitive actions recorded in the admin audit log. */
export const AUDIT_ACTION = v.union(
  v.literal("admin_granted"),
  v.literal("admin_revoked"),
  v.literal("account_suspended"),
  v.literal("account_restored"),
  v.literal("member_removed"),
  v.literal("staff_role_changed"),
  v.literal("report_reviewed"),
  v.literal("org_created"),
  v.literal("join_code_reset"),
  v.literal("class_deleted"),
  v.literal("payment.update"),
);
/** Counters kept per UTC day in dailyStats. */
export const DAILY_FIELDS = [
  "signups",
  "activeLearners",
  "attempts",
  "setsSubmitted",
  "reports",
  "orgsCreated",
] as const;

export const SET_KIND = v.union(v.literal("assignment"), v.literal("exam"));
export const TERM_REPORT_KIND = v.union(
  v.literal("midterm"),
  v.literal("endterm"),
);
/** A student's answer to one question in a set. */
export const SET_ANSWER = v.union(
  v.object({ type: v.literal("mcq"), choiceId: v.string() }),
  v.object({ type: v.literal("numeric"), values: v.array(v.string()) }),
  v.object({ type: v.literal("open"), text: v.string() }),
);
