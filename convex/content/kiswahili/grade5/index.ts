import type { GradeSeed } from "../../types.ts";
import { kusikiliza5 } from "./kusikiliza.ts";
import { kusoma5 } from "./kusoma.ts";
import { sarufi5 } from "./sarufi.ts";
import { kuandika5 } from "./kuandika.ts";
import { kiswahili5ExpandA } from "./expand_a.ts";
import { kiswahili5ExpandB } from "./expand_b.ts";

/** KICD Grade 5 Kiswahili: 4 strands. */
export const kiswahili5: GradeSeed = {
  subject: "kiswahili",
  grade: 5,
  strands: [kusikiliza5, kusoma5, sarufi5, kuandika5, kiswahili5ExpandA, kiswahili5ExpandB],
};
