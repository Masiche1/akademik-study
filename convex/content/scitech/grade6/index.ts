import type { GradeSeed } from "../../types.ts";
import { livingThings6 } from "./living_things.ts";
import { matter6 } from "./matter.ts";
import { forceAndEnergy6 } from "./force_and_energy.ts";
import { scitech6ExpandA } from "./expand_a.ts";
import { scitech6ExpandB } from "./expand_b.ts";

/** KICD Grade 6 Science and Technology: 3 strands. */
export const scitech6: GradeSeed = {
  subject: "science-technology",
  grade: 6,
  strands: [livingThings6, matter6, forceAndEnergy6, scitech6ExpandA, scitech6ExpandB],
};
