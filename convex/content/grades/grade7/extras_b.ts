import type { GradeExtras } from "../../types.ts";
import { measurementConcepts } from "./extras_b_measurements.ts";
import { geometryConcepts } from "./extras_b_geometry.ts";
import {
  dataHandlingConcepts,
  measurementSubStrands,
} from "./extras_b_data_volume.ts";

/** Additional Grade 7 concepts and sub-strands (part b). */
export const extras: GradeExtras = {
  measurements: {
    concepts: measurementConcepts,
    subStrands: measurementSubStrands,
  },
  geometry: { concepts: geometryConcepts },
  "data-handling": { concepts: dataHandlingConcepts },
};
