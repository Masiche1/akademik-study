import { GRADES } from "./registry.ts";
import { KCSE_GRADES } from "./kcse/registry.ts";

/** Every seeded subject/grade across CBE and the separate KCSE pathway. */
export const ALL_GRADES = [...GRADES, ...KCSE_GRADES];
