import type { GradeSeed } from "../../types.ts";
import { oldTestament } from "./old_testament.ts";
import { newTestament } from "./new_testament.ts";
import { churchInAction } from "./church_in_action.ts";
import { christianLiving } from "./christian_living.ts";
import { cre10ExpandA } from "./expand_a.ts";
import { cre10ExpandB } from "./expand_b.ts";

/** KICD Grade 10 Christian Religious Education (Senior School): all four strands. */
export const cre10: GradeSeed = {
  subject: "christian-religious-education",
  grade: 10,
  strands: [oldTestament, newTestament, churchInAction, christianLiving, cre10ExpandA, cre10ExpandB],
};
