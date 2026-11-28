import type { GradeSeed } from "../../types.ts";
import { listeningSpeaking8 } from "./listening_speaking.ts";
import { reading8 } from "./reading.ts";
import { grammar8 } from "./grammar.ts";
import { writing8 } from "./writing.ts";
import { english8ExpandA } from "./expand_a.ts";
import { english8ExpandB } from "./expand_b.ts";

/** KICD Grade 8 English: 4 strands. */
export const english8: GradeSeed = {
  subject: "english",
  grade: 8,
  strands: [listeningSpeaking8, reading8, grammar8, writing8, english8ExpandA, english8ExpandB],
};
