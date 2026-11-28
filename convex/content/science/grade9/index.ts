import type { GradeSeed } from "../../types.ts";
import { mixtures } from "./mixtures.ts";
import { livingThings } from "./living_things.ts";
import { forceAndEnergy } from "./force_and_energy.ts";
import { integratedScience9ExpandA } from "./expand_a.ts";
import { integratedScience9ExpandB } from "./expand_b.ts";

/** KICD Grade 9 Integrated Science (April 2024 design): 3 strands, 9 sub-strands. */
export const science9: GradeSeed = {
  subject: "integrated-science",
  grade: 9,
  strands: [mixtures, livingThings, forceAndEnergy, integratedScience9ExpandA, integratedScience9ExpandB],
};
