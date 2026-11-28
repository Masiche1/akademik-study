import type { GradeExtras } from "../../types.ts";
import { numbersExtras } from "./extras_a_numbers.ts";
import { algebraExtras } from "./extras_a_algebra.ts";

/** Additional Grade 9 concepts and sub-strands (part a). */
export const extras: GradeExtras = {
  numbers: { concepts: numbersExtras },
  algebra: { concepts: algebraExtras },
};
