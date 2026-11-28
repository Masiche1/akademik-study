import type { GradeSeed } from "../../types.ts";
import { historyCitizenship11 } from "./content.ts";
import { worldHistory11 } from "./world_history.ts";
import { africanHistory11, contemporaryHistory11 } from "./african_history.ts";
import { history11ExpandA } from "./expand_a.ts";
import { history11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 History and Citizenship: Kenyan; African; World; Contemporary themes. */
export const historyAndCitizenship11: GradeSeed = {
  subject: "history-and-citizenship",
  grade: 11,
  strands: [
    historyCitizenship11,
    worldHistory11,
    africanHistory11,
    contemporaryHistory11,
    history11ExpandA,
    history11ExpandB,
  ],
};
