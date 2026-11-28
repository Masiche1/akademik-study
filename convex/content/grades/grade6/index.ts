import type { GradeSeed } from "../../types.ts";
import { mergeGrade } from "../../merge.ts";
import { extras as extrasA } from "./extras_a.ts";
import { extras as extrasB } from "./extras_b.ts";
import { extras as extrasC } from "./extras_c.ts";
import { visual6 } from "../../visual/grade6.ts";
import { hidden6 } from "../../visual/hidden_edges.ts";
import { dataHandling } from "./data_handling.ts";
import { geometry } from "./geometry.ts";
import { measurement } from "./measurement.ts";
import { numbers } from "./numbers.ts";
import { maths6ExpandB } from "./expand_b.ts";

const base: GradeSeed = {
  grade: 6,
  strands: [numbers, measurement, geometry, dataHandling, maths6ExpandB],
};

export const grade6: GradeSeed = mergeGrade(
  base,
  extrasA,
  extrasB,
  extrasC,
  visual6,
  hidden6,
);
