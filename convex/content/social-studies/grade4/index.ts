import type { GradeSeed } from "../../types.ts";
import { myCommunity } from "./content.ts";
import { socialStudies4ExpandA } from "./expand_a.ts";
import { socialStudies4ExpandB } from "./expand_b.ts";
import { socialStudies4ExpandC } from "./expand_c.ts";

/** KICD Grade 4 Social Studies (Upper Primary): 3 strands. */
export const socialStudies4: GradeSeed = {
  subject: "social-studies",
  grade: 4,
  strands: [myCommunity, socialStudies4ExpandA, socialStudies4ExpandB, socialStudies4ExpandC],
};
