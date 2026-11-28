import type { GradeSeed } from "../../types.ts";
import { literature, languageAndCommunication } from "./content.ts";
import { readingComprehension } from "./comprehension.ts";
import { writing } from "./writing.ts";
import { english11ExpandA } from "./expand_a.ts";
import { english11ExpandB } from "./expand_b.ts";

/** KICD Grade 11 English: Literature; Language and Communication; Reading and Comprehension; Writing. */
export const english11: GradeSeed = {
  subject: "english",
  grade: 11,
  strands: [
    literature,
    languageAndCommunication,
    readingComprehension,
    writing,
    english11ExpandA,
    english11ExpandB,
  ],
};
