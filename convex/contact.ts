import { ConvexError, v } from "convex/values";
import { mutation } from "./_generated/server";
import { CONTACT_TOPIC } from "./schema/contact.ts";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Public contact form — stores the message for the admin inbox. */
export const submit = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    topic: CONTACT_TOPIC,
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const name = args.name.trim().slice(0, 120);
    const email = args.email.trim().toLowerCase().slice(0, 200);
    const message = args.message.trim().slice(0, 5000);
    if (name.length < 2)
      throw new ConvexError({ code: "BAD_REQUEST", message: "Please enter your name" });
    if (!EMAIL_RE.test(email))
      throw new ConvexError({ code: "BAD_REQUEST", message: "Please enter a valid email address" });
    if (message.length < 10)
      throw new ConvexError({ code: "BAD_REQUEST", message: "Please write a little more (10+ characters)" });
    await ctx.db.insert("contactMessages", {
      name,
      email,
      topic: args.topic,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    });
  },
});
