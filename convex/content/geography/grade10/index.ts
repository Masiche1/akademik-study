import type { GradeSeed } from "../../types.ts";
import { practicalGeography } from "./practical_geography.ts";
import { naturalSystems } from "./natural_systems.ts";
import { humanEconomic } from "./human_economic.ts";
import { geography10ExpandA } from "./expand_a.ts";
import { geography10ExpandB } from "./expand_b.ts";

/** KICD Grade 10 Geography (Senior School): all three strands. */
export const geography10: GradeSeed = {
  subject: "geography",
  grade: 10,
  strands: [practicalGeography, naturalSystems, humanEconomic, geography10ExpandA, geography10ExpandB],
};
