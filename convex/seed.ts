import { ConvexError, v } from "convex/values";
import { internalMutation, type MutationCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel.d.ts";
import { internal } from "./_generated/api.js";
import { ALL_GRADES } from "./content/all.ts";
import { subjectOf } from "./content/registry.ts";
import type { ConceptSeed, SubStrandSeed } from "./content/types.ts";

type Scope = { subject: string; grade: number };

async function upsertConcept(
  ctx: MutationCtx,
  scope: Scope,
  strandId: Id<"strands">,
  subStrandId: Id<"subStrands">,
  seed: ConceptSeed,
  order: number,
) {
  const fields = {
    ...scope,
    strandId,
    subStrandId,
    slug: seed.slug,
    title: seed.title,
    summary: seed.summary,
    order,
    lesson: seed.lesson,
    questionCount: seed.questions.length,
  };
  const existing = await ctx.db
    .query("concepts")
    .withIndex("by_subStrand_and_slug", (q) =>
      q.eq("subStrandId", subStrandId).eq("slug", seed.slug),
    )
    .unique();
  const conceptId = existing
    ? (await ctx.db.patch("concepts", existing._id, fields), existing._id)
    : await ctx.db.insert("concepts", fields);

  for (const [i, q] of seed.questions.entries()) {
    const qFields = {
      grade: scope.grade,
      conceptId,
      subStrandId,
      key: q.key,
      order: i,
      difficulty: q.difficulty,
      marks: q.marks,
      prompt: q.prompt,
      // Explicit undefined clears a diagram removed from the seed on re-seed
      diagram: q.diagram,
      answer: q.answer,
      markscheme: q.markscheme,
      source: "curated" as const,
    };
    const existingQ = await ctx.db
      .query("questions")
      .withIndex("by_key", (x) => x.eq("key", q.key))
      .unique();
    if (existingQ) await ctx.db.patch("questions", existingQ._id, qFields);
    else await ctx.db.insert("questions", qFields);
  }
}

async function upsertSubStrand(
  ctx: MutationCtx,
  scope: Scope,
  strandId: Id<"strands">,
  seed: SubStrandSeed,
  order: number,
) {
  const fields = {
    ...scope,
    strandId,
    slug: seed.slug,
    title: seed.title,
    description: seed.description,
    order,
  };
  const existing = await ctx.db
    .query("subStrands")
    .withIndex("by_strand_and_slug", (q) =>
      q.eq("strandId", strandId).eq("slug", seed.slug),
    )
    .unique();
  const subStrandId = existing
    ? (await ctx.db.patch("subStrands", existing._id, fields), existing._id)
    : await ctx.db.insert("subStrands", fields);
  for (const [i, concept] of seed.concepts.entries()) {
    // Global order keeps the grade-wide index sorted strand by strand
    await upsertConcept(
      ctx,
      scope,
      strandId,
      subStrandId,
      concept,
      order * 100 + i,
    );
  }
}

/** Finds a strand, including maths rows seeded before subjects existed. */
async function findStrand(ctx: MutationCtx, scope: Scope, slug: string) {
  const bySubject = await ctx.db
    .query("strands")
    .withIndex("by_subject_and_grade_and_slug", (q) =>
      q.eq("subject", scope.subject).eq("grade", scope.grade).eq("slug", slug),
    )
    .unique();
  if (bySubject || scope.subject !== "mathematics") return bySubject;
  return await ctx.db
    .query("strands")
    .withIndex("by_subject_and_grade_and_slug", (q) =>
      q.eq("subject", undefined).eq("grade", scope.grade).eq("slug", slug),
    )
    .unique();
}

/** Seeds one strand of one subject and grade. Run per strand to stay within transaction limits. */
export const seedStrand = internalMutation({
  args: {
    subject: v.optional(v.string()),
    grade: v.number(),
    strandIndex: v.number(),
  },
  handler: async (ctx, args) => {
    const subject = args.subject ?? "mathematics";
    const gradeSeed = ALL_GRADES.find(
      (g) => subjectOf(g) === subject && g.grade === args.grade,
    );
    const strand = gradeSeed?.strands[args.strandIndex];
    if (!strand) {
      throw new ConvexError({ code: "NOT_FOUND", message: "Strand not found" });
    }
    const scope = { subject, grade: args.grade };
    const fields = {
      ...scope,
      slug: strand.slug,
      title: strand.title,
      order: args.strandIndex,
    };
    const existing = await findStrand(ctx, scope, strand.slug);
    const strandId = existing
      ? (await ctx.db.patch("strands", existing._id, fields), existing._id)
      : await ctx.db.insert("strands", fields);
    for (const [i, sub] of strand.subStrands.entries()) {
      await upsertSubStrand(
        ctx,
        scope,
        strandId,
        sub,
        args.strandIndex * 100 + i,
      );
    }
    return { strand: strand.title, subStrands: strand.subStrands.length };
  },
});

/** Seeds every strand of every registered subject and grade, one job per strand. */
export const seedAll = internalMutation({
  args: {},
  handler: async (ctx): Promise<{ jobs: number }> => {
    let jobs = 0;
    for (const g of ALL_GRADES) {
      for (let i = 0; i < g.strands.length; i++) {
        await ctx.scheduler.runAfter(0, internal.seed.seedStrand, {
          subject: subjectOf(g),
          grade: g.grade,
          strandIndex: i,
        });
        jobs++;
      }
    }
    return { jobs };
  },
});
