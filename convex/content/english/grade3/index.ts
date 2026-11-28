import type { GradeSeed } from "../../types.ts";
import { grammarWriting3 } from "./content.ts";
import { english3ExpandA } from "./expand_a.ts";
import { english3ExpandB } from "./expand_b.ts";
import { english3ExpandC } from "./expand_c.ts";

/** KICD Grade 3 English: 3 strands. */
export const english3: GradeSeed = {
  subject: "english",
  grade: 3,
  strands: [grammarWriting3, english3ExpandA, english3ExpandB, english3ExpandC],
};
