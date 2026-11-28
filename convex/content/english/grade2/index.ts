import type { GradeSeed } from "../../types.ts";
import { readingSentences2 } from "./content.ts";
import { english2ExpandA } from "./expand_a.ts";
import { english2ExpandB } from "./expand_b.ts";
import { english2ExpandC } from "./expand_c.ts";

/** KICD Grade 2 English: 3 strands. */
export const english2: GradeSeed = {
  subject: "english",
  grade: 2,
  strands: [readingSentences2, english2ExpandA, english2ExpandB, english2ExpandC],
};
