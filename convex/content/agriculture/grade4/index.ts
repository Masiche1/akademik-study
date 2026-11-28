import type { GradeSeed } from "../../types.ts";
import { farmingAroundUs4 } from "./content.ts";
import { agriculture4ExpandA } from "./expand_a.ts";
import { agriculture4ExpandB } from "./expand_b.ts";
import { agriculture4ExpandC } from "./expand_c.ts";

/** KICD Grade 4 Agriculture (Upper Primary): Farming Around Us. */
export const agriculture4: GradeSeed = {
  subject: "agriculture",
  grade: 4,
  strands: [farmingAroundUs4, agriculture4ExpandA, agriculture4ExpandB, agriculture4ExpandC],
};
