import type { GradeSeed } from "../../types.ts";
import { simpleMachines9, graphicCommunication9 } from "./content.ts";
import { preTechnicalStudies9ExpandA } from "./expand_a.ts";
import { preTechnicalStudies9ExpandB } from "./expand_b.ts";

/** KICD Grade 9 Pre-Technical Studies (Junior School): 2 strands to start. */
export const preTechnicalStudies9: GradeSeed = {
  subject: "pre-technical-studies",
  grade: 9,
  strands: [simpleMachines9, graphicCommunication9, preTechnicalStudies9ExpandA, preTechnicalStudies9ExpandB],
};
