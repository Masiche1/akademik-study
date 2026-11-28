import type { GradeSeed } from "../../types.ts";
import { newTestament11, christianLiving11 } from "./content.ts";
import { oldTestament11 } from "./old_testament.ts";
import { churchInAction11 } from "./church_in_action.ts";
import { cre11ExpandA } from "./expand_a.ts";
import { cre11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 CRE: Old Testament; New Testament; Christian Living; Church in Action. */
export const cre11: GradeSeed = {
  subject: "christian-religious-education",
  grade: 11,
  strands: [
    newTestament11,
    christianLiving11,
    oldTestament11,
    churchInAction11,
    cre11ExpandA,
    cre11ExpandB,
  ],
};
