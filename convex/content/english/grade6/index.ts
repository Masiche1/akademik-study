import type { GradeSeed } from "../../types.ts";
import { listeningSpeaking6 } from "./listening_speaking.ts";
import { reading6 } from "./reading.ts";
import { grammar6 } from "./grammar.ts";
import { writing6 } from "./writing.ts";
import { english6ExpandA } from "./expand_a.ts";
import { english6ExpandB } from "./expand_b.ts";

/** KICD Grade 6 English: 4 strands. */
export const english6: GradeSeed = {
  subject: "english",
  grade: 6,
  strands: [listeningSpeaking6, reading6, grammar6, writing6, english6ExpandA, english6ExpandB],
};
