import type { GradeSeed } from "../../types.ts";
import { personalDevelopment } from "./personal_development.ts";
import { peopleRelationships } from "./people_relationships.ts";
import { socialStudies7ExpandA } from "./expand_a.ts";
import { socialStudies7ExpandB } from "./expand_b.ts";

/** KICD Grade 7 Social Studies (Junior School): 2 strands to start. */
export const socialStudies7: GradeSeed = {
  subject: "social-studies",
  grade: 7,
  strands: [
    personalDevelopment,
    peopleRelationships,
    socialStudies7ExpandA,
    socialStudies7ExpandB,
  ],
};
