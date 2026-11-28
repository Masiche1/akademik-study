import type { GradeSeed } from "../../types.ts";
import { listeningSpeaking10 } from "./listening_speaking.ts";
import { reading10 } from "./reading.ts";
import { grammar10 } from "./grammar.ts";
import { writing10 } from "./writing.ts";
import { english10ExpandA } from "./expand_a.ts";
import { english10ExpandB } from "./expand_b.ts";

/** KICD Grade 10 English: 4 strands. */
export const english10: GradeSeed = {
  subject: "english",
  grade: 10,
  strands: [listeningSpeaking10, reading10, grammar10, writing10, english10ExpandA, english10ExpandB],
};
