import type { GradeSeed } from "../../types.ts";
import { inorganicA } from "./inorganic_a.ts";
import { inorganicB } from "./inorganic_b.ts";
import { organicChemistry, physicalChemistry } from "./physical_organic.ts";
import { chemistry10ExpandA } from "./expand_a.ts";
import { chemistry10ExpandC } from "./expand_c.ts";

/** KICD Grade 10 Chemistry (Senior School design): 3 strands. */
export const chemistry10: GradeSeed = {
  subject: "chemistry",
  grade: 10,
  strands: [
    {
      slug: "inorganic-chemistry",
      title: "Inorganic Chemistry",
      subStrands: [...inorganicA, ...inorganicB],
    },
    physicalChemistry,
    organicChemistry,
    chemistry10ExpandA,
    chemistry10ExpandC,
  ],
};
