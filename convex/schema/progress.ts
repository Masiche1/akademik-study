import { defineTable } from "convex/server";
import { v } from "convex/values";

export const progressTables = {
  // Every submitted answer, newest read first for history
  attempts: defineTable({
    userId: v.id("users"),
    questionId: v.id("questions"),
    conceptId: v.id("concepts"),
    subject: v.string(),
    grade: v.number(),
    correct: v.boolean(),
    marks: v.number(),
    /** ISO 8601 UTC */
    at: v.string(),
  })
    .index("by_user_and_at", ["userId", "at"]),

  // Latest result per learner and question
  questionProgress: defineTable({
    userId: v.id("users"),
    questionId: v.id("questions"),
    conceptId: v.id("concepts"),
    lastCorrect: v.boolean(),
    tries: v.number(),
  })
    .index("by_user_and_question", ["userId", "questionId"])
    .index("by_user_and_concept", ["userId", "conceptId"]),

  // Rolled-up mastery per learner and concept, updated on every attempt
  conceptProgress: defineTable({
    userId: v.id("users"),
    conceptId: v.id("concepts"),
    subject: v.string(),
    grade: v.number(),
    conceptTitle: v.string(),
    questionCount: v.number(),
    attempted: v.number(),
    latestCorrect: v.number(),
    attemptCount: v.number(),
    correctAttempts: v.number(),
    mastery: v.number(),
    accuracy: v.number(),
    /** ISO 8601 UTC */
    lastAttemptAt: v.string(),
  })
    .index("by_user_and_concept", ["userId", "conceptId"])
    .index("by_user_and_lastAttemptAt", ["userId", "lastAttemptAt"])
    .index("by_user_and_accuracy", ["userId", "accuracy"])
    .index("by_user_and_subject_and_grade", ["userId", "subject", "grade"]),
};
