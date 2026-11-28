import type { GradeSeed } from "../../types.ts";
import { physicalGeography11, humanGeography11 } from "./content.ts";
import { mapWork } from "./map_work.ts";
import { geography11ExpandA } from "./expand_a.ts";
import { geography11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 Geography: 3 strands to start. */
export const geography11: GradeSeed = {
  subject: "geography",
  grade: 11,
  strands: [physicalGeography11, humanGeography11, mapWork, geography11ExpandA, geography11ExpandB],
};
