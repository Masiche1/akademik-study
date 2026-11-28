import type { GradeSeed } from "../../types.ts";
import { sarufiNaInsha3 } from "./content.ts";
import { kiswahili3ExpandA } from "./expand_a.ts";
import { kiswahili3ExpandB } from "./expand_b.ts";
import { kiswahili3ExpandC } from "./expand_c.ts";

/** KICD Grade 3 Kiswahili: 2 strands. */
export const kiswahili3: GradeSeed = {
  subject: "kiswahili",
  grade: 3,
  strands: [sarufiNaInsha3, kiswahili3ExpandA, kiswahili3ExpandB, kiswahili3ExpandC],
};
