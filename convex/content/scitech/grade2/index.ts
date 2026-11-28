import type { GradeSeed } from "../../types.ts";
import { weatherAndSeasons2 } from "./content.ts";
import { scitech2ExpandA } from "./expand_a.ts";
import { scitech2ExpandB } from "./expand_b.ts";
import { scitech2ExpandC } from "./expand_c.ts";

/** KICD Grade 2 Science and Technology: 3 strands. */
export const scitech2: GradeSeed = {
  subject: "science-technology",
  grade: 2,
  strands: [weatherAndSeasons2, scitech2ExpandA, scitech2ExpandB, scitech2ExpandC],
};
