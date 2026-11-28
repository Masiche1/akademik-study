import type { GradeSeed } from "../../types.ts";
import { somaNaAndika2 } from "./content.ts";
import { kiswahili2ExpandA } from "./expand_a.ts";
import { kiswahili2ExpandB } from "./expand_b.ts";
import { kiswahili2ExpandC } from "./expand_c.ts";

/** KICD Grade 2 Kiswahili: 3 strands. */
export const kiswahili2: GradeSeed = {
  subject: "kiswahili",
  grade: 2,
  strands: [somaNaAndika2, kiswahili2ExpandA, kiswahili2ExpandB, kiswahili2ExpandC],
};
