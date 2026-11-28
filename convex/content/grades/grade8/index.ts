import type { GradeSeed } from "../../types.ts";
import { mergeGrade } from "../../merge.ts";
import { extras as extrasA } from "./extras_a.ts";
import { extras as extrasB } from "./extras_b.ts";
import { extras as extrasC } from "./extras_c.ts";
import { numbers } from "./numbers.ts";
import { maths8ExpandB } from "./expand_b.ts";
import { visual8 } from "../../visual/grade8.ts";
import { constructions8 } from "../../visual/constructions/grade8.ts";
import { openHollow8 } from "../../visual/open_hollow.ts";
import { areas8 } from "../../visual/composite_areas.ts";
import { shopping8Extras } from "../../visual/shopping.ts";
import { moneyTerms8 } from "../../visual/money_terms.ts";
import { algebra } from "./algebra.ts";
import { measurements } from "./measurements.ts";
import { geometry } from "./geometry.ts";
import { dataHandling } from "./data_handling.ts";

const base: GradeSeed = {
  grade: 8,
  strands: [numbers, algebra, measurements, geometry, dataHandling, maths8ExpandB],
};

export const grade8: GradeSeed = mergeGrade(
  base,
  extrasA,
  extrasB,
  extrasC,
  visual8,
  constructions8,
  openHollow8,
  areas8,
  shopping8Extras,
  moneyTerms8,
);
