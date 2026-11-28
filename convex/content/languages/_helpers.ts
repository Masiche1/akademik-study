import type { Answer } from "../../schema/content.ts";
import type {
  Diagram,
  PassageDiagram,
  Simulation,
} from "../../schema/diagram.ts";

type SimOf<K extends Simulation["kind"]> = Extract<Simulation, { kind: K }>;
type Tense = SimOf<"tense">["tense"];
type Ngeli = SimOf<"ngeli">["ngeli"];
type Kauli = SimOf<"mnyambuliko">["kauli"];

export {
  makeConcept,
  s,
  vq,
  flow,
  ring,
  net,
  table,
  img,
  sim,
} from "../science/_helpers.ts";

/** Pictures used by the English and Kiswahili lessons. */
export const LANG_IMG = {
  storyteller: "https://hercules-cdn.com/file_nqqZYMKVxR6oIiAwRKXgc4f9",
  library: "https://hercules-cdn.com/file_TNyJvjli50Vk947uVofBP3fN",
  market: "https://hercules-cdn.com/file_OrcpjDamTufCdXn4t121KQi7",
  dhow: "https://hercules-cdn.com/file_UW2sUauxpvb2BEcCM4AbjU9e",
  debate: "https://hercules-cdn.com/file_m7uu9D0FhhgI2ahiGAGerccD",
  savanna: "https://hercules-cdn.com/file_v3a1FI5ba7NFuQwN96fqDJny",
  readingTree: "https://hercules-cdn.com/file_m8Hsj66623tv7RX2sy2F6I5A",
  familyStory: "https://hercules-cdn.com/file_cvSgmJNB4Wk88I7AM7dQ9lbE",
  meeting: "https://hercules-cdn.com/file_MYBcMQBlohhgPBGt8SuH5qqk",
} as const;

export const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
/** Free-text answer. List every reasonable spelling; matching ignores case, spaces and end punctuation. */
export const text = (accepted: string[]): Answer => ({
  type: "text",
  accepted,
});

/** Reading text. Use [brackets] to highlight a word. Poems: one line per entry, "" between stanzas. */
export const passage = (
  form: PassageDiagram["form"],
  lines: string[],
  opts: { title?: string; caption?: string; source?: string } = {},
): Diagram => ({
  type: "passage",
  form,
  lines,
  ...(opts.title ? { title: opts.title } : {}),
  ...(opts.caption ? { caption: opts.caption } : {}),
  ...(opts.source ? { source: opts.source } : {}),
});

type Verb = { base: string; past: string; participle: string; ing?: string };
type Freeze = { interactive?: boolean; hideResult?: boolean; caption?: string };

const wrap = (s: Simulation, o: Freeze): Diagram => ({
  type: "simulation",
  sim: s,
  ...(o.caption ? { caption: o.caption } : {}),
  ...(o.interactive === false ? { interactive: false } : {}),
});

/** English tense timeline. In questions pass { interactive: false, hideResult: true }. */
export const tenseSim = (
  verb: Verb,
  subject: string,
  tense: Tense,
  o: Freeze & { rest?: string; plural?: boolean; negative?: boolean } = {},
): Diagram =>
  wrap(
    {
      kind: "tense",
      verb,
      subject,
      tense,
      ...(o.rest ? { rest: o.rest } : {}),
      ...(o.plural ? { plural: true } : {}),
      ...(o.negative ? { negative: true } : {}),
      ...(o.hideResult ? { hideResult: true } : {}),
    },
    o,
  );

/** Kiswahili ngeli agreement board. nouns overrides the example noun of that class. */
export const ngeliSim = (
  ngeli: Ngeli,
  idadi: "umoja" | "wingi",
  o: Freeze & { nouns?: { umoja: string; wingi: string } } = {},
): Diagram =>
  wrap(
    {
      kind: "ngeli",
      ngeli,
      idadi,
      ...(o.nouns ? { nouns: o.nouns } : {}),
      ...(o.hideResult ? { hideResult: true } : {}),
    },
    o,
  );

/** Kiswahili verb extension blocks. verb must be regular: root ends in a consonant, e.g. "pika", "soma". */
export const kauliSim = (verb: string, kauli: Kauli, o: Freeze = {}): Diagram =>
  wrap(
    {
      kind: "mnyambuliko",
      verb,
      kauli,
      ...(o.hideResult ? { hideResult: true } : {}),
    },
    o,
  );

/** Word tiles to put in order. Give the words in the CORRECT order; the tool jumbles them. */
export const sentenceSim = (
  words: string[],
  o: Freeze & { hint?: string } = {},
): Diagram =>
  wrap(
    {
      kind: "sentenceBuilder",
      words,
      ...(o.hint ? { hint: o.hint } : {}),
      ...(o.hideResult ? { hideResult: true } : {}),
    },
    o,
  );
