import type { GradeSeed } from "../../types.ts";
import { electricityAndMagnetism } from "./electricity.ts";
import { environmentalAndSpace } from "./environment_space.ts";
import { mechanicsA } from "./mechanics_a.ts";
import { mechanicsB } from "./mechanics_b.ts";
import { wavesAndOptics } from "./waves.ts";
import { physics10ExpandA } from "./expand_a.ts";

/** KICD Grade 10 Physics (Senior School design): 4 strands, 13 sub-strands. */
export const physics10: GradeSeed = {
  subject: "physics",
  grade: 10,
  strands: [
    {
      slug: "mechanics-and-thermal-physics",
      title: "Mechanics and Thermal Physics",
      subStrands: [...mechanicsA, ...mechanicsB],
    },
    wavesAndOptics,
    electricityAndMagnetism,
    environmentalAndSpace,
    physics10ExpandA,
  ],
};
