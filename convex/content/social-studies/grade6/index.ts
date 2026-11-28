import type { GradeSeed } from "../../types.ts";
import { ourCountryKenya } from "./content.ts";
import { socialStudies6ExpandA } from "./expand_a.ts";
import { socialStudies6ExpandB } from "./expand_b.ts";
import { socialStudies6ExpandC } from "./expand_c.ts";

/** KICD Grade 6 Social Studies (Upper Primary): 1 strand to start. */
export const socialStudies6: GradeSeed = {
  subject: "social-studies",
  grade: 6,
  strands: [ourCountryKenya, socialStudies6ExpandA, socialStudies6ExpandB, socialStudies6ExpandC],
};
