import type { GradeSeed } from "../../types.ts";
import { kusikiliza6 } from "./kusikiliza.ts";
import { kusoma6 } from "./kusoma.ts";
import { sarufi6 } from "./sarufi.ts";
import { kuandika6 } from "./kuandika.ts";
import { kiswahili6ExpandA } from "./expand_a.ts";
import { kiswahili6ExpandB } from "./expand_b.ts";

/** KICD Grade 6 Kiswahili: 4 strands. */
export const kiswahili6: GradeSeed = {
  subject: "kiswahili",
  grade: 6,
  strands: [kusikiliza6, kusoma6, sarufi6, kuandika6, kiswahili6ExpandA, kiswahili6ExpandB],
};
