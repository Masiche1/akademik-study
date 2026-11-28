import type { GradeSeed } from "../../types.ts";
import { listeningSpeaking9 } from "./listening_speaking.ts";
import { reading9 } from "./reading.ts";
import { grammar9 } from "./grammar.ts";
import { writing9 } from "./writing.ts";
import { english9ExpandA } from "./expand_a.ts";
import { english9ExpandB } from "./expand_b.ts";

/** KICD Grade 9 English: 4 strands. */
export const english9: GradeSeed = {
  subject: "english",
  grade: 9,
  strands: [listeningSpeaking9, reading9, grammar9, writing9, english9ExpandA, english9ExpandB],
};
