import type { GradeSeed } from "../../types.ts";
import { foundations } from "./foundations.ts";
import { materialsForProduction } from "./materials_tools.ts";
import { preTechnicalStudies7ExpandB } from "./expand_b.ts";
import { preTechnical7ExpandC } from "./expand_c.ts";

/** KICD Grade 7 Pre-Technical Studies (Junior School): 2 strands to start. */
export const preTechnicalStudies7: GradeSeed = {
  subject: "pre-technical-studies",
  grade: 7,
  strands: [
    foundations,
    materialsForProduction,
    preTechnicalStudies7ExpandB,
    preTechnical7ExpandC,
  ],
};
