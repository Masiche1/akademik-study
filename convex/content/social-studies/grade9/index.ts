import type { GradeSeed } from "../../types.ts";
import { governanceCitizenshipAndValues, peaceAndSecurity } from "./content.ts";
import { socialStudies9ExpandA } from "./expand_a.ts";
import { socialStudies9ExpandB } from "./expand_b.ts";

/** KICD Grade 9 Social Studies (Junior School): 2 strands to start. */
export const socialStudies9: GradeSeed = {
  subject: "social-studies",
  grade: 9,
  strands: [
    governanceCitizenshipAndValues,
    peaceAndSecurity,
    socialStudies9ExpandA,
    socialStudies9ExpandB,
  ],
};
