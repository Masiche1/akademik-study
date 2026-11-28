import type { GradeSeed } from "../../types.ts";
import { materialsForProduction8, toolsAndEquipment8 } from "./content.ts";
import { preTechnicalStudies8ExpandA } from "./expand_a.ts";
import { preTechnicalStudies8ExpandB } from "./expand_b.ts";

/** KICD Grade 8 Pre-Technical Studies (Junior School): 2 strands to start. */
export const preTechnicalStudies8: GradeSeed = {
  subject: "pre-technical-studies",
  grade: 8,
  strands: [
    materialsForProduction8,
    toolsAndEquipment8,
    preTechnicalStudies8ExpandA,
    preTechnicalStudies8ExpandB,
  ],
};
