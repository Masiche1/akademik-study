import type { GradeExtras } from "../../types.ts";
import { dataExtras } from "./extras_b_data_handling.ts";
import { geometryExtras } from "./extras_b_geometry.ts";
import { measurementExtras } from "./extras_b_measurements.ts";

/** Additional Grade 8 concepts and sub-strands (part b). */
export const extras: GradeExtras = {
  ...measurementExtras,
  ...geometryExtras,
  ...dataExtras,
};
