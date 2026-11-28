import type { GradeSeed } from "../../types.ts";
import { mergeGrade } from "../../merge.ts";
import { extras as extrasA } from "./extras_a.ts";
import { extras as extrasB } from "./extras_b.ts";
import { algebra } from "./algebra.ts";
import { dataHandling } from "./data_handling.ts";
import { geometry } from "./geometry.ts";
import { measurements } from "./measurements.ts";
import { numbers } from "./numbers.ts";
import { maths7ExpandB } from "./expand_b.ts";
import { visual7 } from "../../visual/grade7.ts";
import { constructions7 } from "../../visual/constructions/grade7.ts";
import { areas7 } from "../../visual/composite_areas.ts";
import { shopping7Extras } from "../../visual/shopping.ts";
import { moneyTerms7 } from "../../visual/money_terms.ts";

const base: GradeSeed = {
  grade: 7,
  strands: [numbers, algebra, measurements, geometry, dataHandling, maths7ExpandB],
};
export const grade7: GradeSeed = mergeGrade(
  base,
  extrasA,
  extrasB,
  visual7,
  constructions7,
  areas7,
  shopping7Extras,
  moneyTerms7,
);
