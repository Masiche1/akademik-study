import type { GradeSeed } from "../../types.ts";
import { kusikiliza7 } from "./kusikiliza.ts";
import { kusoma7 } from "./kusoma.ts";
import { sarufi7 } from "./sarufi.ts";
import { kuandika7 } from "./kuandika.ts";
import { kiswahili7ExpandA } from "./expand_a.ts";
import { kiswahili7ExpandB } from "./expand_b.ts";

/** KICD Gredi ya 7 Kiswahili: mada 4. */
export const kiswahili7: GradeSeed = {
  subject: "kiswahili",
  grade: 7,
  strands: [kusikiliza7, kusoma7, sarufi7, kuandika7, kiswahili7ExpandA, kiswahili7ExpandB],
};
