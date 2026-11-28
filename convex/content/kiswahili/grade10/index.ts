import type { GradeSeed } from "../../types.ts";
import { kusikiliza10 } from "./kusikiliza.ts";
import { kusoma10 } from "./kusoma.ts";
import { sarufi10 } from "./sarufi.ts";
import { kuandika10 } from "./kuandika.ts";
import { kiswahili10ExpandA } from "./expand_a.ts";
import { kiswahili10ExpandB } from "./expand_b.ts";

/** KICD Grade 10 Kiswahili: 4 strands. */
export const kiswahili10: GradeSeed = {
  subject: "kiswahili",
  grade: 10,
  strands: [kusikiliza10, kusoma10, sarufi10, kuandika10, kiswahili10ExpandA, kiswahili10ExpandB],
};
