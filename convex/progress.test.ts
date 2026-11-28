import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { api } from "./_generated/api.js";
import schema from "./schema.ts";
import { modules } from "./test.setup.ts";

async function setup() {
  const t = convexTest(schema, modules);
  const ids = await t.run(async (ctx) => {
    await ctx.db.insert("users", {
      tokenIdentifier: "test|learner",
      name: "Amina",
    });
    const strandId = await ctx.db.insert("strands", {
      subject: "english",
      grade: 8,
      slug: "s",
      title: "S",
      order: 0,
    });
    const subStrandId = await ctx.db.insert("subStrands", {
      subject: "english",
      grade: 8,
      strandId,
      slug: "ss",
      title: "SS",
      description: "",
      order: 0,
    });
    const conceptId = await ctx.db.insert("concepts", {
      subject: "english",
      grade: 8,
      strandId,
      subStrandId,
      slug: "c",
      title: "Tenses",
      summary: "",
      order: 0,
      questionCount: 2,
      lesson: {
        objectives: [],
        explanation: [],
        keyFacts: [],
        workedExample: { problem: "", steps: [], answer: "" },
        commonMistakes: [],
      },
    });
    const base = {
      grade: 8,
      conceptId,
      subStrandId,
      difficulty: "foundation" as const,
      marks: 1,
      prompt: "?",
      markscheme: { principles: [], steps: [], finalAnswer: "" },
      source: "curated" as const,
    };
    const q1 = await ctx.db.insert("questions", {
      ...base,
      key: "q1",
      order: 0,
      answer: { type: "mcq", options: ["a", "b"], correctIndex: 1 },
    });
    const q2 = await ctx.db.insert("questions", {
      ...base,
      key: "q2",
      order: 1,
      answer: { type: "text", accepted: ["went"] },
    });
    return { conceptId, q1, q2 };
  });
  return { t, me: t.withIdentity({ tokenIdentifier: "test|learner" }), ...ids };
}

describe("progress", () => {
  it("rejects signed-out learners", async () => {
    const { t, q1 } = await setup();
    await expect(
      t.mutation(api.progress.recordAttempt, {
        questionId: q1,
        response: { type: "mcq", index: 1 },
      }),
    ).rejects.toThrow();
  });

  it("marks on the server and ignores the browser's opinion", async () => {
    const { me, q1 } = await setup();
    const r = await me.mutation(api.progress.recordAttempt, {
      questionId: q1,
      response: { type: "mcq", index: 0 },
    });
    expect(r.correct).toBe(false);
  });

  it("tracks mastery by latest result and lists weak areas", async () => {
    const { me, conceptId, q1, q2 } = await setup();
    await me.mutation(api.progress.recordAttempt, {
      questionId: q1,
      response: { type: "mcq", index: 0 },
    });
    await me.mutation(api.progress.recordAttempt, {
      questionId: q2,
      response: { type: "text", raw: "goed" },
    });

    let overview = await me.query(api.progress.overview, {});
    expect(
      overview?.weak.map((w: { conceptId: string }) => w.conceptId),
    ).toEqual([conceptId]);
    expect(overview?.totals.attempts).toBe(2);

    // Fix both mistakes: concept becomes mastered and leaves weak areas
    await me.mutation(api.progress.recordAttempt, {
      questionId: q1,
      response: { type: "mcq", index: 1 },
    });
    await me.mutation(api.progress.recordAttempt, {
      questionId: q2,
      response: { type: "text", raw: "Went." },
    });
    overview = await me.query(api.progress.overview, {});
    expect(overview?.weak).toEqual([]);
    expect(overview?.totals.mastered).toBe(1);
    expect(overview?.totals.attempts).toBe(4);

    const status = await me.query(api.progress.conceptStatus, { conceptId });
    expect(status?.concept?.mastery).toBe(100);
    expect(status?.results[q2]).toBe(true);

    const history = await me.query(api.progress.history, {
      paginationOpts: { numItems: 10, cursor: null },
    });
    expect(history.page).toHaveLength(4);
    expect(history.page[0].correct).toBe(true);
  });

  it("returns nothing for signed-out readers", async () => {
    const { t } = await setup();
    expect(await t.query(api.progress.overview, {})).toBeNull();
  });
});
