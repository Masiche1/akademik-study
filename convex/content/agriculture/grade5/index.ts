import type { GradeSeed } from "../../types.ts";
import { cropsAndAnimals5 } from "./content.ts";
import { agriculture5ExpandA } from "./expand_a.ts";
import { agriculture5ExpandB } from "./expand_b.ts";
import { agriculture5ExpandC } from "./expand_c.ts";

/** KICD Grade 5 Agriculture (Upper Primary): Crops and Animals. */
export const agriculture5: GradeSeed = {
  subject: "agriculture",
  grade: 5,
  strands: [cropsAndAnimals5, agriculture5ExpandA, agriculture5ExpandB, agriculture5ExpandC],
};
