import type { GradeSeed } from "../../types.ts";
import { phonicsLetters1 } from "./content.ts";
import { english1ExpandA } from "./expand_a.ts";
import { english1ExpandB } from "./expand_b.ts";
import { english1ExpandC } from "./expand_c.ts";

/** KICD Grade 1 English: 3 strands. */
export const english1: GradeSeed = {
  subject: "english",
  grade: 1,
  strands: [phonicsLetters1, english1ExpandA, english1ExpandB, english1ExpandC],
};
