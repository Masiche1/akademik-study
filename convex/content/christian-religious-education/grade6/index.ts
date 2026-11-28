import type { GradeSeed } from "../../types.ts";
import { churchAndLiving6 } from "./content.ts";
import { cre6ExpandA } from "./expand_a.ts";
import { cre6ExpandB } from "./expand_b.ts";
import { cre6ExpandC } from "./expand_c.ts";

/** KICD Grade 6 CRE: 1 strand to start. */
export const cre6: GradeSeed = {
  subject: "christian-religious-education",
  grade: 6,
  strands: [churchAndLiving6, cre6ExpandA, cre6ExpandB, cre6ExpandC],
};
