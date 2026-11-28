import { defineTable } from "convex/server";
import { v } from "convex/values";

export const CONTACT_TOPIC = v.union(
  v.literal("general"),
  v.literal("billing"),
  v.literal("schools"),
  v.literal("content"),
);

export const contactTables = {
  /** Messages sent through the public /contact form. */
  contactMessages: defineTable({
    name: v.string(),
    email: v.string(),
    topic: CONTACT_TOPIC,
    message: v.string(),
    read: v.boolean(),
    createdAt: v.string(),
  }).index("by_createdAt", ["createdAt"]),
};
