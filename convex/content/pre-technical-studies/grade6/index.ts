import type { GradeSeed } from "../../types.ts";
import { simpleMachines6 } from "./content.ts";
import { preTechnicalStudies6ExpandA } from "./expand_a.ts";
import { preTechnicalStudies6ExpandB } from "./expand_b.ts";
import { preTechnicalStudies6ExpandC } from "./expand_c.ts";

/** KICD Grade 6 Pre-Technical Studies (Upper Primary): Simple Machines. */
export const preTechnicalStudies6: GradeSeed = {
  subject: "pre-technical-studies",
  grade: 6,
  strands: [simpleMachines6, preTechnicalStudies6ExpandA, preTechnicalStudies6ExpandB, preTechnicalStudies6ExpandC],
};
