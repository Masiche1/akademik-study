# Curriculum expansion guide

How to add bulk content (strands → sub-strands → concepts → questions) to a grade.
Read this fully before writing.

## File layout

- Subject grade folder, e.g. `convex/content/social-studies/grade4/`.
- Mathematics uses `convex/content/grades/grade<N>/` instead.
- Add ONE new file per strand: `expand_<letter>.ts` (e.g. `expand_a.ts`), exporting
  `export const <camelCaseName>: StrandSeed`.
- Import everything from the bulk helper:
  `import { bq, q1, mcq, num, text, table, flow, img, makeConcept, s, type StrandSeed } from "../../_bulk.ts";`
  (`StrandSeed` actually comes from `../../types.ts` — import it from there.)
- Do NOT edit `index.ts`, `registry.ts` or any other existing file — the parent
  agent wires the new strand into the grade.

## Structure

```ts
export const myStrand: StrandSeed = {
  slug: "citizenship",              // unique within the grade
  title: "Citizenship",
  subStrands: [
    {
      slug: "rights",               // unique within the strand
      title: "Rights and Duties",
      description: "One sentence.",
      concepts: [
        makeConcept({
          slug: "child-rights",     // unique within the sub-strand
          title: "Child Rights",
          summary: "One sentence.",
          lesson: {
            objectives: ["...", "...", "..."],
            explanation: ["paragraph 1", "paragraph 2", "paragraph 3"],
            keyFacts: [{ title: "...", statement: "..." }],
            workedExample: {
              problem: "...",
              steps: ["step 1", "step 2"],
              answer: "...",
            },
            commonMistakes: ["...", "..."],
            realLifeLink: "...",
            // diagrams: [ ... ]  (optional)
          },
          principles: [
            { kind: "definition", title: "...", statement: "..." },
          ],
          questions: [ q1(...), bq(...), ... ],
        }),
      ],
    },
  ],
};
```

## Question targets per file

- ~120 questions per file is ideal.
- Each concept gets ~20–30 questions.
- Each sub-strand gets 2–3 concepts, each strand 2 sub-strands → ~4–6 concepts.

## Writing questions (the important part)

Use `q1` for ONE-mark questions (most common) and `bq` for multi-mark:

```ts
q1(
  "ss4x-rights-01",          // globally unique key — see rules below
  "foundation",              // foundation | standard | advanced
  "What is a right?",
  mcq(["A duty", "Something you are allowed to have or do", "A punishment", "A rule"], 1),
  "Something you are allowed to have or do",
  ["A right is something the law says you may have or do.", "Recall the definition of a right."],
);
```

The last `q1` argument pair is `[working, reasoning]` — `reasoning` may be omitted
(`["working text"]` alone is acceptable for simple recall questions).

```ts
bq({
  key: "ss4x-rights-02",
  difficulty: "standard",
  prompt: "State two duties of a child at home.",
  answer: text(["Obey parents", "Do homework", "Keep the home clean", "Respect elders"]),
  finalAnswer: "e.g. Obeying parents and doing homework",
  steps: [
    ["Duties are things we must do.", "Identify what a duty is.", "B1"],
    ["Any two: obeying parents, doing homework, keeping clean, respecting elders.", "Award 1 mark per correct duty, max 2.", "A1"],
  ],
  notes: ["Accept any two reasonable duties."],
});
```

Mark codes: `B1` = 1 mark basic, `M1` = 1 mark method, `A1` = 1 answer mark.
Multi-mark questions: give each step its own code (`"M1"`, `"A1"`, …) — total marks are summed automatically.

### Answer types

- `mcq(options, correctIndex)` — 4 options, exactly one correct, plausible distractors.
  All option strings must be DISTINCT (tests reject duplicates).
- `num(value, unit?, tolerance?)` — numeric; use for calculations.
- `text(["accepted", "variants", "spellings"])` — short written answers; accept
  reasonable alternative spellings/phrasing (matching ignores case and end punctuation).

### Difficulty mix

Aim for roughly **40% foundation, 40% standard, 20% advanced** per concept.
- foundation: recall, one-step, concrete.
- standard: two-step application, explanation.
- advanced: multi-step problems, analysis, evaluation (KCSE-style for senior grades).

## Question keys

Globally unique across the whole codebase. Pattern: `<subject><grade><file>-<concept>-<n>`
e.g. `ss4a-u2-c1-q01`, `m7b-geo-03`. Never reuse a key.

## Diagram rules (tests enforce these)

- `table`, `flow`, `ring`, `net` labels must be PLAIN TEXT — no `$` KaTeX anywhere
  inside diagram strings (titles, labels, cells, steps). Math-looking content uses
  plain ASCII: `x^2 + 3x + 2`, `1/2`, `sqrt(9)`.
- `$...$` KaTeX IS allowed (and expected for math/science) in `prompt`, `finalAnswer`,
  `steps`, `workedExample`, `explanation` — just never inside diagram objects.
- `passage()` forms: only `"prose"`, `"poem"`, `"letter"`, `"dialogue"`, `"notice"`.
- `sentenceBuilder` (sentenceSim): 3–14 words, each word ≤ 24 characters.
- `img()` only with URLs from the `IMG`/`LANG_IMG` constants or
  `https://hercules-cdn.com/...` — never invented URLs.

## Content rules

- Align to the Kenya CBC/CBE curriculum for that grade and subject.
- Use Kenyan context (shillings → write `KSh 250`, never `$`; names like Amina,
  Baraka, Wanjiru, Otieno, Kamau are fine).
- `marks` on `bq`/`q1` come from the step codes — do not set marks yourself.
- Write real, correct answers. Distractors must be genuinely wrong but plausible.
- Vary question angles: definitions, examples, calculations, comparisons,
  "which of the following", true/false with correction, short explanations.
- For language subjects (English/Kiswahili), include questions that use
  `passage()`/`sentenceSim()`/`tenseSim()` etc. where natural — but mostly plain MCQ/text.

## Verify before finishing

Run from the repo root:

```
npx eslint convex/content/<subject>/grade<N>/expand_<x>.ts
npx tsc -b
```

Fix every error you introduced. Do not touch files outside your new strand file.
