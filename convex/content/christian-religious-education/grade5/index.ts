import type { GradeSeed } from "../../types.ts";
import { jesusChrist5 } from "./content.ts";
import { cre5ExpandA } from "./expand_a.ts";
import { cre5ExpandB } from "./expand_b.ts";
import { cre5ExpandC } from "./expand_c.ts";

/** KICD Grade 5 CRE: 3 strands. */
export const cre5: GradeSeed = {
  subject: "christian-religious-education",
  grade: 5,
  strands: [jesusChrist5, cre5ExpandA, cre5ExpandB, cre5ExpandC],
};
