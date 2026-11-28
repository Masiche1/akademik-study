import type { GradeSeed } from "../../types.ts";
import { listeningSpeaking4 } from "./listening_speaking.ts";
import { reading4 } from "./reading.ts";
import { grammar4 } from "./grammar.ts";
import { writing4 } from "./writing.ts";
import { english4ExpandA } from "./expand_a.ts";
import { english4ExpandB } from "./expand_b.ts";

/** KICD Grade 4 English: 4 strands. */
export const english4: GradeSeed = {
  subject: "english",
  grade: 4,
  strands: [listeningSpeaking4, reading4, grammar4, writing4, english4ExpandA, english4ExpandB],
};
