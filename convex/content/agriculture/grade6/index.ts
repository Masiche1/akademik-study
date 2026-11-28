import type { GradeSeed } from "../../types.ts";
import { farmProductsAndMarketing6 } from "./content.ts";
import { agriculture6ExpandA } from "./expand_a.ts";
import { agriculture6ExpandB } from "./expand_b.ts";
import { agriculture6ExpandC } from "./expand_c.ts";

/** KICD Grade 6 Agriculture (Upper Primary): Farm Products and Marketing. */
export const agriculture6: GradeSeed = {
  subject: "agriculture",
  grade: 6,
  strands: [farmProductsAndMarketing6, agriculture6ExpandA, agriculture6ExpandB, agriculture6ExpandC],
};
