import type { GradeSeed } from "../../types.ts";
import { familyAndSchool } from "./content.ts";
import { socialStudies5ExpandA } from "./expand_a.ts";
import { socialStudies5ExpandB } from "./expand_b.ts";
import { socialStudies5ExpandC } from "./expand_c.ts";

/** KICD Grade 5 Social Studies (Upper Primary): 3 strands. */
export const socialStudies5: GradeSeed = {
  subject: "social-studies",
  grade: 5,
  strands: [familyAndSchool, socialStudies5ExpandA, socialStudies5ExpandB, socialStudies5ExpandC],
};
