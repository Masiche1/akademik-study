import type { GradeExtras } from "../../types.ts";
import { geometryExtras } from "./extras_b_geometry.ts";
import { statsExtras } from "./extras_b_stats.ts";

/** Additional Grade 10 concepts and sub-strands (part b). */
export const extras: GradeExtras = {
  ...geometryExtras,
  ...statsExtras,
};
