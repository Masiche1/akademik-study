import type { GradeSeed } from "../../types.ts";
import { cropProduction8, animalProduction8 } from "./content.ts";
import { agriculture8ExpandA } from "./expand_a.ts";
import { agriculture8ExpandB } from "./expand_b.ts";

/** KICD Grade 8 Agriculture (Junior School): 2 strands to start. */
export const agriculture8: GradeSeed = {
  subject: "agriculture",
  grade: 8,
  strands: [cropProduction8, animalProduction8, agriculture8ExpandA, agriculture8ExpandB],
};
