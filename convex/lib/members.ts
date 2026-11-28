import type { MutationCtx, QueryCtx } from "../_generated/server";
import type { Doc, Id } from "../_generated/dataModel.d.ts";
import { ConvexError } from "convex/values";
import { isStaffRole, type MemberRole } from "./orgs.ts";
import { MAX_CLASSES_PER_STUDENT } from "./teachLimits.ts";

export const fail = (code: string, message: string) =>
  new ConvexError({ code, message });

/** Keeps the denormalised member counts in step with membership rows. */
export async function adjustCount(
  ctx: MutationCtx,
  org: Doc<"organizations">,
  role: MemberRole,
  by: 1 | -1,
) {
  if (isStaffRole(role))
    await ctx.db.patch("organizations", org._id, {
      staffCount: Math.max(0, org.staffCount + by),
    });
  else
    await ctx.db.patch("organizations", org._id, {
      studentCount: Math.max(0, org.studentCount + by),
    });
}

/** Drops a student from every class roster in the organisation. */
async function removeFromOrgClasses(
  ctx: MutationCtx,
  orgId: Id<"organizations">,
  userId: Id<"users">,
) {
  const rows = await ctx.db
    .query("classMembers")
    .withIndex("by_user_and_org", (q) =>
      q.eq("userId", userId).eq("orgId", orgId),
    )
    .take(MAX_CLASSES_PER_STUDENT + 10);
  for (const r of rows) {
    const cls = await ctx.db.get("classes", r.classId);
    await ctx.db.delete("classMembers", r._id);
    if (cls)
      await ctx.db.patch("classes", cls._id, {
        studentCount: Math.max(0, cls.studentCount - 1),
      });
  }
}

/** True when the user still runs at least one class in the organisation. */
async function runsClasses(
  ctx: QueryCtx,
  orgId: Id<"organizations">,
  userId: Id<"users">,
) {
  return (
    (await ctx.db
      .query("classes")
      .withIndex("by_org_and_teacher", (q) =>
        q.eq("orgId", orgId).eq("teacherId", userId),
      )
      .first()) !== null
  );
}

/** Removes one membership, used when a member leaves and when a platform admin removes them. */
export async function removeMembership(
  ctx: MutationCtx,
  org: Doc<"organizations">,
  membership: Doc<"memberships">,
  self: boolean,
) {
  if (membership.role === "owner" || org.createdBy === membership.userId) {
    throw fail(
      "FORBIDDEN",
      self
        ? "You created this organisation, so you cannot leave it"
        : "The creator of an organisation cannot be removed from it",
    );
  }
  if (
    isStaffRole(membership.role) &&
    (await runsClasses(ctx, org._id, membership.userId))
  ) {
    throw fail(
      "CONFLICT",
      "This teacher still runs classes. Delete or hand them over first",
    );
  }
  await ctx.db.delete("memberships", membership._id);
  if (membership.role === "student")
    await removeFromOrgClasses(ctx, org._id, membership.userId);
  await adjustCount(ctx, org, membership.role, -1);
}

/** Display names for a set of users, batched. */
export async function userNames(
  ctx: QueryCtx,
  ids: Id<"users">[],
) {
  const unique = [...new Set(ids)];
  const users = await Promise.all(
    unique.map((id) => ctx.db.get("users", id)),
  );
  const map = new Map<Id<"users">, { name: string; email: string | null }>();
  users.forEach((u, i) =>
    map.set(unique[i], {
      name: u?.name ?? u?.email ?? "Unnamed learner",
      email: u?.email ?? null,
    }),
  );
  return map;
}
