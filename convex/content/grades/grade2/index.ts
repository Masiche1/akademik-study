import type { GradeSeed } from "../../types.ts";
import { additionAndSubtraction } from "./content.ts";
import { maths2ExpandA } from "./expand_a.ts";
import { maths2ExpandB } from "./expand_b.ts";
import { maths2ExpandC } from "./expand_c.ts";

export const grade2: GradeSeed = {
  grade: 2,
  strands: [additionAndSubtraction, maths2ExpandA, maths2ExpandB, maths2ExpandC],
};
