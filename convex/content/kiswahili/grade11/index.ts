import type { GradeSeed } from "../../types.ts";
import { fasihi, sarufi } from "./content.ts";
import { insha } from "./insha.ts";
import { kusikilizaNaKuzungumza } from "./kusikiliza.ts";
import { kusoma } from "./kusoma.ts";
import { kiswahili11ExpandA } from "./expand_a.ts";
import { kiswahili11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 Kiswahili: Fasihi; Sarufi; Insha; Kusikiliza na Kuzungumza; Kusoma. */
export const kiswahili11: GradeSeed = {
  subject: "kiswahili",
  grade: 11,
  strands: [fasihi, sarufi, insha, kusikilizaNaKuzungumza, kusoma, kiswahili11ExpandA, kiswahili11ExpandB],
};
