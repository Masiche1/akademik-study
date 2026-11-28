import type { GradeSeed } from "../../types.ts";
import { herufiNaManeno1 } from "./content.ts";
import { kiswahili1ExpandA } from "./expand_a.ts";
import { kiswahili1ExpandB } from "./expand_b.ts";
import { kiswahili1ExpandC } from "./expand_c.ts";

/** KICD Grade 1 Kiswahili: 3 strands. */
export const kiswahili1: GradeSeed = {
  subject: "kiswahili",
  grade: 1,
  strands: [herufiNaManeno1, kiswahili1ExpandA, kiswahili1ExpandB, kiswahili1ExpandC],
};
