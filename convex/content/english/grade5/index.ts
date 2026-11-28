import type { GradeSeed } from "../../types.ts";
import { listeningSpeaking5 } from "./listening_speaking.ts";
import { reading5 } from "./reading.ts";
import { grammar5 } from "./grammar.ts";
import { writing5 } from "./writing.ts";
import { english5ExpandA } from "./expand_a.ts";
import { english5ExpandB } from "./expand_b.ts";

/** KICD Grade 5 English: 4 strands. */
export const english5: GradeSeed = {
  subject: "english",
  grade: 5,
  strands: [listeningSpeaking5, reading5, grammar5, writing5, english5ExpandA, english5ExpandB],
};
