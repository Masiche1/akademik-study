import type { GradeSeed } from "../../types.ts";
import { conservationResources } from "./conservation.ts";
import { foodProduction } from "./food_production.ts";
import { agriculture7ExpandA } from "./expand_a.ts";
import { agriculture7ExpandB } from "./expand_b.ts";

/** KICD Grade 7 Agriculture (Junior School): 2 strands to start. */
export const agriculture7: GradeSeed = {
  subject: "agriculture",
  grade: 7,
  strands: [conservationResources, foodProduction, agriculture7ExpandA, agriculture7ExpandB],
};
