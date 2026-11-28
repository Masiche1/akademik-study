import type { GradeSeed } from "../../types.ts";
import {
  algebra,
  geometryTrigonometry,
  statisticsAndProbability,
} from "./content.ts";
import { calculus } from "./calculus.ts";
import { maths11ExpandA } from "./expand_a.ts";
import { maths11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 Core Mathematics: Numbers and Algebra; Measurements and Geometry; Statistics and Probability; Calculus. */
export const grade11: GradeSeed = {
  grade: 11,
  strands: [
    algebra,
    geometryTrigonometry,
    statisticsAndProbability,
    calculus,
    maths11ExpandA,
    maths11ExpandB,
  ],
};
