import type { GradeSeed } from "../../types.ts";
import { kusikiliza8 } from "./kusikiliza.ts";
import { kusoma8 } from "./kusoma.ts";
import { sarufi8 } from "./sarufi.ts";
import { kuandika8 } from "./kuandika.ts";
import { kiswahili8ExpandA } from "./expand_a.ts";
import { kiswahili8ExpandB } from "./expand_b.ts";

/** KICD Gredi ya 8 Kiswahili: mada 4. */
export const kiswahili8: GradeSeed = {
  subject: "kiswahili",
  grade: 8,
  strands: [kusikiliza8, kusoma8, sarufi8, kuandika8, kiswahili8ExpandA, kiswahili8ExpandB],
};
