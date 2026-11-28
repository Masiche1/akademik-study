import type { GradeSeed } from "../../types.ts";
import { physicalChemistry, organicChemistry } from "./content.ts";
import { inorganicChemistry } from "./inorganic.ts";
import { chemistry11ExpandA } from "./expand_a.ts";
import { chemistry11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 Chemistry: 3 strands to start. */
export const chemistry11: GradeSeed = {
  subject: "chemistry",
  grade: 11,
  strands: [physicalChemistry, organicChemistry, inorganicChemistry, chemistry11ExpandA, chemistry11ExpandB],
};
