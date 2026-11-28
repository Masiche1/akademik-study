import type { GradeSeed } from "../../types.ts";
import { kusikiliza9 } from "./kusikiliza.ts";
import { kusoma9 } from "./kusoma.ts";
import { sarufi9 } from "./sarufi.ts";
import { kuandika9 } from "./kuandika.ts";
import { kiswahili9ExpandA } from "./expand_a.ts";
import { kiswahili9ExpandB } from "./expand_b.ts";

/** KICD Gredi ya 9 Kiswahili: mada 4. */
export const kiswahili9: GradeSeed = {
  subject: "kiswahili",
  grade: 9,
  strands: [kusikiliza9, kusoma9, sarufi9, kuandika9, kiswahili9ExpandA, kiswahili9ExpandB],
};
