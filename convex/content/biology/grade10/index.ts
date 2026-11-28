import type { GradeSeed } from "../../types.ts";
import { animalPhysiology } from "./animals.ts";
import { cellBiology } from "./cell_biology.ts";
import { plantPhysiology } from "./plants.ts";
import { biology10ExpandA } from "./expand_a.ts";

/** KICD Grade 10 Biology (Senior School design): 3 strands, 10 sub-strands. */
export const biology10: GradeSeed = {
  subject: "biology",
  grade: 10,
  strands: [cellBiology, plantPhysiology, animalPhysiology, biology10ExpandA],
};
