import type { GradeSeed } from "../../types.ts";
import { livingThings5 } from "./living_things.ts";
import { matter5 } from "./matter.ts";
import { forceAndEnergy5 } from "./force_and_energy.ts";
import { scitech5ExpandA } from "./expand_a.ts";
import { scitech5ExpandB } from "./expand_b.ts";

/** KICD Grade 5 Science and Technology: 3 strands. */
export const scitech5: GradeSeed = {
  subject: "science-technology",
  grade: 5,
  strands: [livingThings5, matter5, forceAndEnergy5, scitech5ExpandA, scitech5ExpandB],
};
