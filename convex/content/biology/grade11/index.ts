import type { GradeSeed } from "../../types.ts";
import { genetics, humanPhysiology } from "./content.ts";
import { plantNutritionAndEcology } from "./ecology.ts";
import { cellBiologyAndBiodiversity } from "./cell_biology.ts";
import { biology11ExpandA } from "./expand_a.ts";
import { biology11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 Biology: Genetics; Human Physiology; Plant Nutrition and Ecology; Cell Biology and Biodiversity. */
export const biology11: GradeSeed = {
  subject: "biology",
  grade: 11,
  strands: [
    genetics,
    humanPhysiology,
    plantNutritionAndEcology,
    cellBiologyAndBiodiversity,
    biology11ExpandA,
    biology11ExpandB,
  ],
};
