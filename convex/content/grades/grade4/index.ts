import type { GradeSeed } from "../../types.ts";
import { mergeGrade } from "../../merge.ts";
import { visual4 } from "../../visual/grade4.ts";
import { extras as extrasA } from "./extras_a.ts";
import { extras as extrasB } from "./extras_b.ts";
import { dataHandling } from "./data_handling.ts";
import { geometry } from "./geometry.ts";
import { measurement } from "./measurement.ts";
import { numbers } from "./numbers.ts";
import { maths4ExpandB } from "./expand_b.ts";

const base: GradeSeed = {
  grade: 4,
  strands: [numbers, measurement, geometry, dataHandling, maths4ExpandB],
};

export const grade4: GradeSeed = mergeGrade(base, extrasA, extrasB, visual4);
