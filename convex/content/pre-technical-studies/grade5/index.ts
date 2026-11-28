import type { GradeSeed } from "../../types.ts";
import { materialsAndMakingThings5 } from "./content.ts";
import { energyAndMachines5 } from "./expand_a.ts";
import { electricityAndTechnology5 } from "./expand_b.ts";
import { waterAndFoodTechnology5 } from "./expand_c.ts";

/** KICD Grade 5 Pre-Technical Studies (Upper Primary): Materials and Making Things. */
export const preTechnicalStudies5: GradeSeed = {
  subject: "pre-technical-studies",
  grade: 5,
  strands: [materialsAndMakingThings5, energyAndMachines5, electricityAndTechnology5, waterAndFoodTechnology5],
};
