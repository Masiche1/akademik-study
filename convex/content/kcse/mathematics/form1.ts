import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseMathF1NumberSubStrands } from "./form1_number.ts";
import { kcseMathF1AlgebraStrands } from "./form1_algebra.ts";
import { kcseMathF1MeasurementStrands } from "./form1_measurement.ts";
import { kcseMathF1GeometryStrands } from "./form1_geometry.ts";
import { kcseMathF1Extras } from "./form1_extras.ts";
import { kcseMathF1ExpandA } from "./form1_expand_a.ts";
import { kcseMathF1ExpandB } from "./form1_expand_b.ts";

const hcfLcm = makeConcept({
  slug: "hcf-and-lcm",
  title: "Highest common factor and lowest common multiple",
  summary:
    "Find the HCF and LCM of whole numbers and use them to solve sharing and repeating-event problems.",
  lesson: {
    objectives: [
      "Find the factors and multiples of whole numbers",
      "Determine the HCF and LCM of two or more numbers",
      "Apply HCF and LCM to real-life sharing and timing problems",
    ],
    explanation: [
      "A factor of a number divides it exactly, while a multiple is found by multiplying the number by 1, 2, 3 and so on. The Highest Common Factor (HCF) is the largest factor shared by all the numbers; the Lowest Common Multiple (LCM) is the smallest multiple shared by all the numbers.",
      "One reliable method is to list factors or multiples until the common ones repeat. For larger numbers, break each number into prime factors and compare them: the HCF uses the lowest power of each shared prime factor, while the LCM uses the highest power of every prime factor that appears.",
      "HCF is useful when splitting a quantity into the largest equal groups, such as packing identical gift packs. LCM is useful when events repeat at different intervals and you need the first time they coincide, such as two buses leaving the same terminal.",
    ],
    keyFacts: [
      {
        title: "HCF",
        statement:
          "The Highest Common Factor is the largest number that divides all the given numbers exactly.",
      },
      {
        title: "LCM",
        statement:
          "The Lowest Common Multiple is the smallest number that is a multiple of all the given numbers.",
      },
      {
        title: "Prime factor method",
        statement:
          "HCF uses the smallest powers of shared prime factors; LCM uses the largest powers of all prime factors present.",
      },
    ],
    workedExample: {
      problem: "Find the HCF and LCM of 12 and 18.",
      steps: [
        "Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18.",
        "Common factors are 1, 2, 3 and 6, so HCF $= 6$.",
        "Multiples of 12: 12, 24, 36, 48. Multiples of 18: 18, 36, 54. The first common multiple is 36, so LCM $= 36$.",
      ],
      answer: "HCF $= 6$ and LCM $= 36$",
    },
    commonMistakes: [
      "Confusing factors with multiples: factors divide the number, while multiples are produced by multiplying it",
      "Choosing the smallest common factor for HCF instead of the largest",
      "Stopping the multiple list too early and missing the lowest common multiple",
    ],
    realLifeLink:
      "A teacher with 24 pencils and 36 exercise books can make at most 12 identical packs by using the HCF; two water pumps running every 6 and 8 hours will next run together after the LCM, 24 hours.",
  },
  principles: [
    {
      kind: "definition",
      title: "Highest common factor",
      statement:
        "The HCF of a set of numbers is the greatest number that divides each of them without remainder.",
    },
    {
      kind: "definition",
      title: "Lowest common multiple",
      statement:
        "The LCM of a set of numbers is the smallest positive number that is a multiple of each of them.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-math-hcf-lcm-1",
      difficulty: "foundation",
      prompt: "What is the HCF of 24 and 36?",
      answer: {
        type: "mcq",
        options: ["6", "12", "18", "72"],
        correctIndex: 1,
      },
      finalAnswer: "12",
      steps: [
        s(
          "Common factors of 24 and 36 are 1, 2, 3, 4, 6 and 12; the greatest is 12.",
          "HCF means the largest factor shared by both numbers.",
          "A1",
        ),
      ],
      notes: ["72 is a common multiple, not a common factor."],
    }),
    vq({
      key: "kcse-f1-math-hcf-lcm-2",
      difficulty: "standard",
      prompt: "Find the LCM of 8 and 12.",
      answer: { type: "numeric", value: 24 },
      finalAnswer: "24",
      steps: [
        s(
          "Multiples of 8: 8, 16, 24, 32. Multiples of 12: 12, 24, 36.",
          "List multiples until the first number appears in both lists.",
          "M1",
        ),
        s(
          "The first common multiple is 24.",
          "LCM is the smallest shared multiple.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-math-hcf-lcm-3",
      difficulty: "standard",
      prompt:
        "Two buses leave the same station every 6 minutes and every 8 minutes. If they leave together now, after how many minutes will they leave together again?",
      answer: {
        type: "mcq",
        options: ["12 minutes", "18 minutes", "24 minutes", "48 minutes"],
        correctIndex: 2,
      },
      finalAnswer: "24 minutes",
      steps: [
        s(
          "Find the LCM of 6 and 8: multiples of 6 are 6, 12, 18, 24 and multiples of 8 are 8, 16, 24.",
          "The events coincide at the lowest common multiple.",
          "M1",
        ),
        s(
          "LCM $= 24$ minutes.",
          "The first shared departure time is 24 minutes later.",
          "A1",
        ),
      ],
      notes: [
        "12 minutes is a common multiple of neither interval correctly: 6+6=12 but 8 does not divide 12.",
      ],
    }),
  ],
});

/** KCSE Form 1 Mathematics pilot seed, kept separate from CBE grades. */
export const kcseMathematicsForm1: GradeSeed = {
  subject: "kcse-mathematics",
  grade: 1,
  strands: [
    {
      slug: "number",
      title: "Number",
      subStrands: [
        {
          slug: "factors-and-multiples",
          title: "Factors and multiples",
          description:
            "HCF, LCM and their applications in the old 8-4-4 Mathematics syllabus.",
          concepts: [hcfLcm],
        },
        ...kcseMathF1NumberSubStrands,
        ...kcseMathF1Extras.numberExtras,
      ],
    },
    ...kcseMathF1AlgebraStrands,
    ...kcseMathF1MeasurementStrands,
    ...kcseMathF1GeometryStrands,
    ...kcseMathF1Extras.strands,
    ...kcseMathF1ExpandA,
    ...kcseMathF1ExpandB,
  ],
};
