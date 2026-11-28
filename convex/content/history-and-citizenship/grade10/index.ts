import type { GradeSeed } from "../../types.ts";
import { kenyanHistory } from "./kenyan_history.ts";
import { africanHistory } from "./african_history.ts";
import { worldHistory } from "./world_history.ts";
import { contemporaryHistory } from "./contemporary_history.ts";
import { history10ExpandA } from "./expand_a.ts";
import { history10ExpandB } from "./expand_b.ts";

/** KICD Grade 10 History and Citizenship (Senior School): all four strands. */
export const historyCitizenship10: GradeSeed = {
  subject: "history-and-citizenship",
  grade: 10,
  strands: [kenyanHistory, africanHistory, worldHistory, contemporaryHistory, history10ExpandA, history10ExpandB],
};
