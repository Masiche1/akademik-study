import type { GradeSeed } from "../../types.ts";
import { scientificInvestigation } from "./scientific_investigation.ts";
import { mixtures7 } from "./mixtures.ts";
import { livingThings7 } from "./living_things.ts";
import { forceAndEnergy7 } from "./force_and_energy.ts";
import { integratedScience7ExpandA } from "./expand_a.ts";
import { integratedScience7ExpandB } from "./expand_b.ts";

/** KICD Grade 7 Integrated Science: 4 strands, 9 sub-strands. */
export const science7: GradeSeed = {
  subject: "integrated-science",
  grade: 7,
  strands: [scientificInvestigation, mixtures7, livingThings7, forceAndEnergy7, integratedScience7ExpandA, integratedScience7ExpandB],
};
