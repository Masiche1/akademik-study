import type { GradeSeed } from "../../types.ts";
import { mixtures8 } from "./mixtures.ts";
import { livingThings8 } from "./living_things.ts";
import { forceAndEnergy8 } from "./force_and_energy.ts";
import { integratedScience8ExpandA } from "./expand_a.ts";
import { integratedScience8ExpandB } from "./expand_b.ts";

/** KICD Grade 8 Integrated Science (April 2024 design): 3 strands, 8 sub-strands. */
export const science8: GradeSeed = {
  subject: "integrated-science",
  grade: 8,
  strands: [mixtures8, livingThings8, forceAndEnergy8, integratedScience8ExpandA, integratedScience8ExpandB],
};
