import type { GradeSeed } from "../../types.ts";
import { mergeGrade } from "../../merge.ts";
import { visual9 } from "../../visual/grade9.ts";
import { hidden9 } from "../../visual/hidden_edges.ts";
import { openHollow9 } from "../../visual/open_hollow.ts";
import { areas9 } from "../../visual/composite_areas.ts";
import { compositeSolids9 } from "../../visual/composite_solids.ts";
import { moneyTerms9 } from "../../visual/money_terms.ts";
import { extras as extrasA } from "./extras_a.ts";
import { extras as extrasB } from "./extras_b.ts";
import { extras as extrasC } from "./extras_c.ts";
import { algebra } from "./algebra.ts";
import { dataHandling } from "./data_handling.ts";
import { geometry } from "./geometry.ts";
import { measurements } from "./measurements.ts";
import { numbers } from "./numbers.ts";
import { maths9ExpandB } from "./expand_b.ts";

const base: GradeSeed = {
  grade: 9,
  strands: [numbers, algebra, measurements, geometry, dataHandling, maths9ExpandB],
};

export const grade9: GradeSeed = mergeGrade(
  base,
  extrasA,
  extrasB,
  extrasC,
  visual9,
  hidden9,
  openHollow9,
  areas9,
  compositeSolids9,
  moneyTerms9,
);
