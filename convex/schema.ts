import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { contentTables } from "./schema/content.ts";
import { progressTables } from "./schema/progress.ts";
import { accountTables } from "./schema/accounts.ts";
import { billingTables } from "./schema/billing.ts";
import { contactTables } from "./schema/contact.ts";
import { ACCOUNT_TYPE } from "./schema/accounts-validators.ts";

export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    /** Chosen on first visit to My account; unset until then. */
    accountType: v.optional(ACCOUNT_TYPE),
    /** Platform administrators can open the admin portal. Granted only by an internal function. */
    isPlatformAdmin: v.optional(v.boolean()),
    /** Suspended accounts are treated as signed out by every function. */
    suspended: v.optional(v.boolean()),
  })
    .index("by_token", ["tokenIdentifier"])
    .index("by_isPlatformAdmin", ["isPlatformAdmin"])
    .index("by_email", ["email"])
    .index("by_suspended", ["suspended"])
    .index("by_accountType", ["accountType"])
    .searchIndex("search_name", { searchField: "name" }),
  ...contentTables,
  ...progressTables,
  ...accountTables,
  ...billingTables,
  ...contactTables,
});
