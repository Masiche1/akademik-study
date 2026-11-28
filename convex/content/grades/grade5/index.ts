import type { GradeSeed } from "../../types.ts";
import { mergeGrade } from "../../merge.ts";
import { extras as extrasA } from "./extras_a.ts";
import { extras as extrasB } from "./extras_b.ts";
import { extras as extrasC } from "./extras_c.ts";
import { visual5 } from "../../visual/grade5.ts";
import { numbers } from "./numbers.ts";
import { maths5ExpandB } from "./expand_b.ts";
import { measurement } from "./measurement.ts";
import { geometry } from "./geometry.ts";
import { dataHandling } from "./data_handling.ts";

const base: GradeSeed = {
  grade: 5,
  strands: [numbers, measurement, geometry, dataHandling, maths5ExpandB],
};

export const grade5: GradeSeed = mergeGrade(
  base,
  extrasA,
  extrasB,
  extrasC,
  visual5,
);
