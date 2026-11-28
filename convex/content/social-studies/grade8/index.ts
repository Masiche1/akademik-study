import type { GradeSeed } from "../../types.ts";
import {
  environmentAndDevelopment,
  economicActivitiesAndTrade,
} from "./content.ts";
import { socialStudies8ExpandA } from "./expand_a.ts";
import { socialStudies8ExpandB } from "./expand_b.ts";
import { socialStudies8ExpandC } from "./expand_c.ts";

/** KICD Grade 8 Social Studies (Junior School): 2 strands to start. */
export const socialStudies8: GradeSeed = {
  subject: "social-studies",
  grade: 8,
  strands: [environmentAndDevelopment, economicActivitiesAndTrade, socialStudies8ExpandA, socialStudies8ExpandB, socialStudies8ExpandC],
};
