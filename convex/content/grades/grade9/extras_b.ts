import type { GradeExtras } from "../../types.ts";
import { measurementsExtras } from "./extras_b_measurements.ts";
import { geometryDataExtras } from "./extras_b_geometry_data.ts";

/** Additional Grade 9 concepts and sub-strands (part b). */
export const extras: GradeExtras = {
  ...measurementsExtras,
  ...geometryDataExtras,
};
