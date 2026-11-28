import type { GradeSeed } from "../../types.ts";
import { moneyManagement } from "./money_management.ts";
import { businessEnvironment } from "./business_environment.ts";
import { businessStudies10ExpandA } from "./expand_a.ts";
import { businessStudies10ExpandB } from "./expand_b.ts";

/** KICD Grade 10 Business Studies (Senior School): 2 strands to start. */
export const businessStudies10: GradeSeed = {
  subject: "business-studies",
  grade: 10,
  strands: [moneyManagement, businessEnvironment, businessStudies10ExpandA, businessStudies10ExpandB],
};
