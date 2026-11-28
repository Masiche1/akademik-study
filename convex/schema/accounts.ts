import { defineTable } from "convex/server";
import { v } from "convex/values";
import {
  ACCOUNT_TYPE,
  AUDIT_ACTION,
  DAILY_FIELDS,
  MEMBER_ROLE,
  ORG_KIND,
  SET_ANSWER,
  SET_KIND,
  TERM_REPORT_KIND,
} from "./accounts-validators.ts";

/**
 * Accounts, organisations and platform administration tables.
 * Ported from the Akademik Space pattern: learners practise independently,
 * educators run tutor practices / schools / districts, and platform admins
 * moderate accounts, organisations and content reports.
 */
export const accountTables = {
  /** A tutor practice, school or district that learners enrol in. */
  organizations: defineTable({
    name: v.string(),
    kind: ORG_KIND,
    createdBy: v.id("users"),
    /** Learners join with this code. */
    studentCode: v.string(),
    /** Teachers join schools and districts with this code. Tutor practices have none. */
    staffCode: v.optional(v.string()),
    studentCount: v.number(),
    staffCount: v.number(),
  })
    .index("by_studentCode", ["studentCode"])
    .index("by_staffCode", ["staffCode"])
    .index("by_createdBy", ["createdBy"])
    .index("by_kind", ["kind"])
    .searchIndex("search_name", {
      searchField: "name",
      filterFields: ["kind"],
    }),

  memberships: defineTable({
    orgId: v.id("organizations"),
    userId: v.id("users"),
    role: MEMBER_ROLE,
    joinedAt: v.string(),
  })
    .index("by_user", ["userId"])
    .index("by_org_and_user", ["orgId", "userId"])
    .index("by_org_and_role", ["orgId", "role"]),

  /** A teaching group inside an organisation, run by one teacher. */
  classes: defineTable({
    orgId: v.id("organizations"),
    name: v.string(),
    teacherId: v.id("users"),
    studentCount: v.number(),
    courseCount: v.number(),
  })
    .index("by_org", ["orgId"])
    .index("by_org_and_teacher", ["orgId", "teacherId"]),

  /** A student on a class roster. The student must be enrolled in the class's organisation. */
  classMembers: defineTable({
    classId: v.id("classes"),
    orgId: v.id("organizations"),
    userId: v.id("users"),
    addedAt: v.string(),
  })
    .index("by_class", ["classId"])
    .index("by_class_and_user", ["classId", "userId"])
    .index("by_user_and_org", ["userId", "orgId"]),

  /** A subject+grade course ("mathematics:10") the teacher has set for a class. */
  classCourses: defineTable({
    classId: v.id("classes"),
    courseId: v.string(),
    addedAt: v.string(),
  })
    .index("by_class", ["classId"])
    .index("by_class_and_course", ["classId", "courseId"]),

  /** A curated assignment or timed exam set for a class. Solutions stay hidden while it is sat. */
  assignments: defineTable({
    orgId: v.id("organizations"),
    classId: v.id("classes"),
    createdBy: v.id("users"),
    title: v.string(),
    kind: SET_KIND,
    instructions: v.optional(v.string()),
    /** Bounded by MAX_SET_QUESTIONS. Marks come from the questions table at creation. */
    questions: v.array(
      v.object({
        questionId: v.string(),
        totalMarks: v.number(),
        teacherMarked: v.boolean(),
      }),
    ),
    totalMarks: v.number(),
    dueAt: v.optional(v.string()),
    timeLimitMinutes: v.optional(v.number()),
    /** When true, students who have handed in can see the markscheme for each question. */
    solutionsReleased: v.boolean(),
    /** Denormalised so class lists never scan submissions. */
    submittedCount: v.number(),
    createdAt: v.string(),
  }).index("by_class", ["classId"]),

  /** One student's sitting of an assignment. */
  assignmentSubmissions: defineTable({
    assignmentId: v.id("assignments"),
    classId: v.id("classes"),
    userId: v.id("users"),
    startedAt: v.string(),
    /** The earlier of the time limit and the due date. Answers are refused after it. */
    deadlineAt: v.optional(v.string()),
    submittedAt: v.optional(v.string()),
    marks: v.number(),
    answeredCount: v.number(),
    /** Written answers still waiting for the teacher to mark them. */
    pendingCount: v.number(),
  })
    .index("by_assignment", ["assignmentId"])
    .index("by_assignment_and_user", ["assignmentId", "userId"])
    .index("by_user_and_submittedAt", ["userId", "submittedAt"]),

  assignmentAnswers: defineTable({
    submissionId: v.id("assignmentSubmissions"),
    questionId: v.string(),
    answer: SET_ANSWER,
    /** Null until the teacher marks a written answer. */
    marks: v.union(v.number(), v.null()),
    feedback: v.optional(v.string()),
    savedAt: v.string(),
  })
    .index("by_submission", ["submissionId"])
    .index("by_submission_and_question", ["submissionId", "questionId"]),

  /** A mid-term or end-of-term report for a class, shared with parents as one PDF per student. */
  termReports: defineTable({
    orgId: v.id("organizations"),
    classId: v.id("classes"),
    createdBy: v.id("users"),
    title: v.string(),
    kind: TERM_REPORT_KIND,
    /** Calendar days (YYYY-MM-DD) shown on the report. */
    startDate: v.string(),
    endDate: v.string(),
    /** UTC instants for the start of startDate and end of endDate in the teacher's timezone, used to filter work. */
    startsAt: v.string(),
    endsAt: v.string(),
    createdAt: v.string(),
  }).index("by_class", ["classId"]),

  /** The teacher's comment for one student on one term report. */
  termReportComments: defineTable({
    reportId: v.id("termReports"),
    userId: v.id("users"),
    comment: v.string(),
    updatedAt: v.string(),
  }).index("by_report_and_user", ["reportId", "userId"]),

  /** Platform usage per UTC day (YYYY-MM-DD). */
  dailyStats: defineTable({
    day: v.string(),
    signups: v.number(),
    activeLearners: v.number(),
    attempts: v.number(),
    setsSubmitted: v.number(),
    reports: v.number(),
    orgsCreated: v.number(),
  }).index("by_day", ["day"]),

  /** Marks a user as active on a UTC day, once per day. */
  dailyActive: defineTable({
    day: v.string(),
    userId: v.id("users"),
  }).index("by_day_and_user", ["day", "userId"]),

  /** Append-only record of sensitive actions, newest read first. */
  auditLog: defineTable({
    action: AUDIT_ACTION,
    /** Undefined when run from the dashboard rather than by a signed-in person. */
    actorId: v.optional(v.id("users")),
    targetUserId: v.optional(v.id("users")),
    orgId: v.optional(v.id("organizations")),
    /** A readable summary captured at the time, so it survives later renames and deletions. */
    summary: v.string(),
  })
    .index("by_action", ["action"])
    .index("by_actorId", ["actorId"])
    .index("by_targetUserId", ["targetUserId"]),
};
