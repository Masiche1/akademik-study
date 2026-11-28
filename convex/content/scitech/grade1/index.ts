import type { GradeSeed } from "../../types.ts";
import { livingAndNonLiving1 } from "./content.ts";
import { scitech1ExpandA } from "./expand_a.ts";
import { scitech1ExpandB } from "./expand_b.ts";
import { scitech1ExpandC } from "./expand_c.ts";

/** KICD Grade 1 Science and Technology: 3 strands. */
export const scitech1: GradeSeed = {
  subject: "science-technology",
  grade: 1,
  strands: [livingAndNonLiving1, scitech1ExpandA, scitech1ExpandB, scitech1ExpandC],
};
