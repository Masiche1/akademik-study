import type { GradeSeed } from "../../types.ts";
import { livingThings4 } from "./living_things.ts";
import { matter4 } from "./matter.ts";
import { forceAndEnergy4 } from "./force_and_energy.ts";
import { scitech4ExpandA } from "./expand_a.ts";
import { scitech4ExpandB } from "./expand_b.ts";

/** KICD Grade 4 Science and Technology: 3 strands. */
export const scitech4: GradeSeed = {
  subject: "science-technology",
  grade: 4,
  strands: [livingThings4, matter4, forceAndEnergy4, scitech4ExpandA, scitech4ExpandB],
};
