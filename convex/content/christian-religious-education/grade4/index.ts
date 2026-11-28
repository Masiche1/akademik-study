import type { GradeSeed } from "../../types.ts";
import { godOurCreator4 } from "./content.ts";
import { cre4ExpandA } from "./expand_a.ts";
import { cre4ExpandB } from "./expand_b.ts";
import { cre4ExpandC } from "./expand_c.ts";

/** KICD Grade 4 CRE: 3 strands. */
export const cre4: GradeSeed = {
  subject: "christian-religious-education",
  grade: 4,
  strands: [godOurCreator4, cre4ExpandA, cre4ExpandB, cre4ExpandC],
};
