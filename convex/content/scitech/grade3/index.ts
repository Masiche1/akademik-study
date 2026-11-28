import type { GradeSeed } from "../../types.ts";
import { simpleMachinesAndMaterials3 } from "./content.ts";
import { scitech3ExpandA } from "./expand_a.ts";
import { scitech3ExpandB } from "./expand_b.ts";
import { scitech3ExpandC } from "./expand_c.ts";

/** KICD Grade 3 Science and Technology: 3 strands. */
export const scitech3: GradeSeed = {
  subject: "science-technology",
  grade: 3,
  strands: [simpleMachinesAndMaterials3, scitech3ExpandA, scitech3ExpandB, scitech3ExpandC],
};
