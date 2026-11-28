import { ConvexError, v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { requireAdmin } from "../lib/admin.ts";

/** Admin inbox for /contact form submissions, newest first. */
export const list = query({
  args: { unreadOnly: v.optional(v.boolean()) },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const rows = await ctx.db
      .query("contactMessages")
      .withIndex("by_createdAt")
      .order("desc")
      .take(200);
    return rows
      .filter((m) => !args.unreadOnly || !m.read)
      .map((m) => ({
        messageId: m._id,
        name: m.name,
        email: m.email,
        topic: m.topic,
        message: m.message,
        read: m.read,
        createdAt: m.createdAt,
      }));
  },
});

export const markRead = mutation({
  args: { messageId: v.id("contactMessages"), read: v.boolean() },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const m = await ctx.db.get("contactMessages", args.messageId);
    if (!m) throw new ConvexError({ code: "NOT_FOUND", message: "Message not found" });
    await ctx.db.patch("contactMessages", args.messageId, { read: args.read });
  },
});
