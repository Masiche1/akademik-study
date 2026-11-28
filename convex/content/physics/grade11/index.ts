import type { GradeSeed } from "../../types.ts";
import { mechanics, modernPhysics } from "./content.ts";
import { electricityAndMagnetism } from "./electricity.ts";
import { wavesAndOptics } from "./waves.ts";
import { environmentalAndSpacePhysics } from "./environmental.ts";
import { physics11ExpandA } from "./expand_a.ts";
import { physics11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 Physics: Mechanics; Modern Physics; Electricity and Magnetism; Waves and Optics; Environmental and Space Physics. */
export const physics11: GradeSeed = {
  subject: "physics",
  grade: 11,
  strands: [
    mechanics,
    modernPhysics,
    electricityAndMagnetism,
    wavesAndOptics,
    environmentalAndSpacePhysics,
    physics11ExpandA,
    physics11ExpandB,
  ],
};
