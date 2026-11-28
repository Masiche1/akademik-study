import type { GradeSeed } from "../../types.ts";
import {
  soilAndLandManagement,
  animalHealthAndProduction9,
} from "./content.ts";
import { agriculture9ExpandA } from "./expand_a.ts";
import { agriculture9ExpandB } from "./expand_b.ts";
import { agriculture9ExpandC } from "./expand_c.ts";

/** KICD Grade 9 Agriculture (Junior School): 2 strands to start. */
export const agriculture9: GradeSeed = {
  subject: "agriculture",
  grade: 9,
  strands: [soilAndLandManagement, animalHealthAndProduction9, agriculture9ExpandA, agriculture9ExpandB, agriculture9ExpandC],
};
