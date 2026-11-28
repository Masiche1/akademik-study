import type { GradeSeed } from "../../types.ts";
import { kusikiliza4 } from "./kusikiliza.ts";
import { kusoma4 } from "./kusoma.ts";
import { sarufi4 } from "./sarufi.ts";
import { kuandika4 } from "./kuandika.ts";
import { kiswahili4ExpandA } from "./expand_a.ts";
import { kiswahili4ExpandB } from "./expand_b.ts";

/** KICD Grade 4 Kiswahili: 4 strands. */
export const kiswahili4: GradeSeed = {
  subject: "kiswahili",
  grade: 4,
  strands: [kusikiliza4, kusoma4, sarufi4, kuandika4, kiswahili4ExpandA, kiswahili4ExpandB],
};
