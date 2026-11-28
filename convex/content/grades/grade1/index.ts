import type { GradeSeed } from "../../types.ts";
import { numbersAndCounting } from "./content.ts";
import { maths1ExpandA } from "./expand_a.ts";
import { maths1ExpandB } from "./expand_b.ts";
import { maths1ExpandC } from "./expand_c.ts";

export const grade1: GradeSeed = {
  grade: 1,
  strands: [numbersAndCounting, maths1ExpandA, maths1ExpandB, maths1ExpandC],
};
