import type { GradeSeed } from "../../types.ts";
import { financialRecords, governmentGlobalInfluence } from "./content.ts";
import { marketing } from "./marketing.ts";
import {
  businessAndItsEnvironment,
  businessAndMoneyManagement,
} from "./environment.ts";
import { businessStudies11ExpandA } from "./expand_a.ts";
import { businessStudies11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 Business Studies: Financial Records; Government and Global Influence; Marketing; Business and Its Environment; Business and Money Management. */
export const businessStudies11: GradeSeed = {
  subject: "business-studies",
  grade: 11,
  strands: [
    financialRecords,
    governmentGlobalInfluence,
    marketing,
    businessAndItsEnvironment,
    businessAndMoneyManagement,
    businessStudies11ExpandA,
    businessStudies11ExpandB,
  ],
};
