import type { GradeSeed } from "../../types.ts";
import { multiplicationAndDivision } from "./content.ts";
import { maths3ExpandA } from "./expand_a.ts";
import { maths3ExpandB } from "./expand_b.ts";
import { maths3ExpandC } from "./expand_c.ts";

export const grade3: GradeSeed = {
  grade: 3,
  strands: [multiplicationAndDivision, maths3ExpandA, maths3ExpandB, maths3ExpandC],
};
