import type { GradeSeed } from "../../types.ts";
import { mergeGrade } from "../../merge.ts";
import { visual10 } from "../../visual/grade10.ts";
import { hidden10 } from "../../visual/hidden_edges.ts";
import { extras as extrasA } from "./extras_a.ts";
import { extras as extrasB } from "./extras_b.ts";
import { measurementsAndGeometry } from "./measurements_and_geometry.ts";
import { numbersAndAlgebra } from "./numbers_and_algebra.ts";
import { statisticsAndProbability } from "./statistics_and_probability.ts";
import { maths10ExpandA } from "./expand_a.ts";

const base: GradeSeed = {
  grade: 10,
  strands: [
    numbersAndAlgebra,
    measurementsAndGeometry,
    statisticsAndProbability,
    maths10ExpandA,
  ],
};

export const grade10: GradeSeed = mergeGrade(
  base,
  extrasA,
  extrasB,
  visual10,
  hidden10,
);
