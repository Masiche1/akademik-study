import type { GradeSeed } from "../../types.ts";
import { listeningSpeaking7 } from "./listening_speaking.ts";
import { reading7 } from "./reading.ts";
import { grammar7 } from "./grammar.ts";
import { writing7 } from "./writing.ts";
import { english7ExpandA } from "./expand_a.ts";
import { english7ExpandB } from "./expand_b.ts";

/** KICD Grade 7 English: 4 strands. */
export const english7: GradeSeed = {
  subject: "english",
  grade: 7,
  strands: [listeningSpeaking7, reading7, grammar7, writing7, english7ExpandA, english7ExpandB],
};
