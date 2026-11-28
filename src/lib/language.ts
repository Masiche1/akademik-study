/** Pure language models behind the English and Kiswahili interactive tools (unit tested). */

/* ------------------------------------------------------------------ */
/* English verb tenses                                                */
/* ------------------------------------------------------------------ */

export const TENSES = [
  "simplePresent",
  "presentContinuous",
  "presentPerfect",
  "simplePast",
  "pastContinuous",
  "pastPerfect",
  "simpleFuture",
] as const;
export type Tense = (typeof TENSES)[number];

export const TENSE_NAME: Record<Tense, string> = {
  simplePresent: "Simple present",
  presentContinuous: "Present continuous",
  presentPerfect: "Present perfect",
  simplePast: "Simple past",
  pastContinuous: "Past continuous",
  pastPerfect: "Past perfect",
  simpleFuture: "Simple future",
};

export type VerbForms = { base: string; past: string; participle: string; s?: string; ing?: string };

/** "play" → "plays", "watch" → "watches", "carry" → "carries". */
export function thirdPerson(base: string): string {
  if (base === "have") return "has";
  if (/(s|sh|ch|x|z|o)$/.test(base)) return `${base}es`;
  if (/[^aeiou]y$/.test(base)) return `${base.slice(0, -1)}ies`;
  return `${base}s`;
}

/** "run" → "running", "write" → "writing", "lie" → "lying", "read" → "reading". */
export function ingForm(base: string): string {
  if (base.endsWith("ie")) return `${base.slice(0, -2)}ying`;
  if (/[^e]e$/.test(base) && base !== "be") return `${base.slice(0, -1)}ing`;
  // One short vowel then one consonant (run, sit, swim): double the consonant
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base)) return `${base}${base.slice(-1)}ing`;
  return `${base}ing`;
}

/** Third person singular unless the subject is I, you, we, they or marked plural. */
export function isThirdSingular(subject: string, plural?: boolean): boolean {
  return !plural && !["i", "you", "we", "they"].includes(subject.trim().toLowerCase());
}

/** The verb phrase for a subject in a tense, e.g. "has eaten" or "were not playing". */
export function verbPhrase(verb: VerbForms, tense: Tense, subject: string, opts: { plural?: boolean; negative?: boolean } = {}): string {
  const three = isThirdSingular(subject, opts.plural);
  const isI = subject.trim().toLowerCase() === "i";
  const not = opts.negative ? " not" : "";
  const ing = verb.ing ?? ingForm(verb.base);
  const be = isI ? "am" : three ? "is" : "are";
  const was = isI || three ? "was" : "were";
  const has = three ? "has" : "have";
  switch (tense) {
    case "simplePresent":
      if (opts.negative) return `${three ? "does" : "do"} not ${verb.base}`;
      return three ? (verb.s ?? thirdPerson(verb.base)) : verb.base;
    case "presentContinuous":
      return `${be}${not} ${ing}`;
    case "presentPerfect":
      return `${has}${not} ${verb.participle}`;
    case "simplePast":
      return opts.negative ? `did not ${verb.base}` : verb.past;
    case "pastContinuous":
      return `${was}${not} ${ing}`;
    case "pastPerfect":
      return `had${not} ${verb.participle}`;
    case "simpleFuture":
      return `will${not} ${verb.base}`;
  }
}

/** Full sentence: "Amina has eaten her lunch." */
export function tenseSentence(verb: VerbForms, tense: Tense, subject: string, rest = "", opts: { plural?: boolean; negative?: boolean } = {}): string {
  const s = subject.charAt(0).toUpperCase() + subject.slice(1);
  return `${s} ${verbPhrase(verb, tense, subject, opts)}${rest ? ` ${rest}` : ""}.`;
}

/* ------------------------------------------------------------------ */
/* Kiswahili: ngeli na upatanisho wa kisarufi                          */
/* ------------------------------------------------------------------ */

export const NGELI = ["A-WA", "KI-VI", "LI-YA", "U-I", "I-ZI", "U-ZI", "YA-YA"] as const;
export type Ngeli = (typeof NGELI)[number];
export type Idadi = "umoja" | "wingi";

type Agreement = {
  noun: string;
  /** -zuri with the class prefix */
  adjective: string;
  /** -angu with the class prefix */
  possessive: string;
  /** "this / these" */
  demonstrative: string;
  /** Subject prefix on the verb */
  subject: string;
};

type NgeliInfo = { umoja: Agreement; wingi: Agreement; verb: string };

export const NGELI_DATA: Record<Ngeli, NgeliInfo> = {
  "A-WA": {
    verb: "fika",
    umoja: { noun: "mtoto", adjective: "mzuri", possessive: "wangu", demonstrative: "huyu", subject: "a" },
    wingi: { noun: "watoto", adjective: "wazuri", possessive: "wangu", demonstrative: "hawa", subject: "wa" },
  },
  "KI-VI": {
    verb: "anguka",
    umoja: { noun: "kiti", adjective: "kizuri", possessive: "changu", demonstrative: "hiki", subject: "ki" },
    wingi: { noun: "viti", adjective: "vizuri", possessive: "vyangu", demonstrative: "hivi", subject: "vi" },
  },
  "LI-YA": {
    verb: "anguka",
    umoja: { noun: "tunda", adjective: "zuri", possessive: "langu", demonstrative: "hili", subject: "li" },
    wingi: { noun: "matunda", adjective: "mazuri", possessive: "yangu", demonstrative: "haya", subject: "ya" },
  },
  "U-I": {
    verb: "anguka",
    umoja: { noun: "mti", adjective: "mzuri", possessive: "wangu", demonstrative: "huu", subject: "u" },
    wingi: { noun: "miti", adjective: "mizuri", possessive: "yangu", demonstrative: "hii", subject: "i" },
  },
  "I-ZI": {
    verb: "anguka",
    umoja: { noun: "nyumba", adjective: "nzuri", possessive: "yangu", demonstrative: "hii", subject: "i" },
    wingi: { noun: "nyumba", adjective: "nzuri", possessive: "zangu", demonstrative: "hizi", subject: "zi" },
  },
  "U-ZI": {
    verb: "anguka",
    umoja: { noun: "ukuta", adjective: "mzuri", possessive: "wangu", demonstrative: "huu", subject: "u" },
    wingi: { noun: "kuta", adjective: "nzuri", possessive: "zangu", demonstrative: "hizi", subject: "zi" },
  },
  "YA-YA": {
    verb: "mwagika",
    umoja: { noun: "maji", adjective: "mazuri", possessive: "yangu", demonstrative: "haya", subject: "ya" },
    wingi: { noun: "maji", adjective: "mazuri", possessive: "yangu", demonstrative: "haya", subject: "ya" },
  },
};

/** Agreement for a class and number; `noun` replaces the default example noun. */
export function ngeliAgreement(ngeli: Ngeli, idadi: Idadi, noun?: string): Agreement & { verbForm: string; sentence: string; demoSentence: string } {
  const info = NGELI_DATA[ngeli];
  const a = { ...info[idadi], ...(noun ? { noun } : {}) };
  const verbForm = `${a.subject}me${info.verb}`;
  const cap = a.noun.charAt(0).toUpperCase() + a.noun.slice(1);
  return {
    ...a,
    verbForm,
    sentence: `${cap} ${a.possessive} ${a.adjective} ${verbForm}.`,
    demoSentence: `${cap} ${a.demonstrative} ni ${a.adjective}.`,
  };
}

/* ------------------------------------------------------------------ */
/* Kiswahili: mnyambuliko wa vitenzi                                   */
/* ------------------------------------------------------------------ */

export const KAULI = ["tenda", "tendwa", "tendea", "tendeka", "tendana", "tendesha", "tendewa", "tendeana", "tendatenda"] as const;
export type Kauli = (typeof KAULI)[number];

export const KAULI_MEANING: Record<Kauli, string> = {
  tenda: "do",
  tendwa: "be done",
  tendea: "do for or to someone",
  tendeka: "be able to be done",
  tendana: "do to each other",
  tendesha: "make someone do",
  tendewa: "be done for someone",
  tendeana: "do for each other",
  tendatenda: "do again and again",
};

/** True for a regular verb whose root ends in a consonant (pika, soma, andika). */
export const isRegularVerb = (verb: string): boolean => /^[a-z]*[aeiou][a-z]*[^aeiou]a$/.test(verb);

/**
 * Splits an extended verb into root, extension and final vowel. Vowel harmony: a root whose
 * last vowel is e or o takes -e- (somea); a, i or u takes -i- (pikia).
 */
export function extendVerb(verb: string, kauli: Kauli): { root: string; extension: string; ending: string; word: string } {
  const root = verb.slice(0, -1);
  // Reduplication repeats the whole verb: pika + pik + a = pikapika
  if (kauli === "tendatenda") return { root: verb, extension: root, ending: "a", word: `${verb}${root}a` };
  const lastVowel = root.match(/[aeiou](?=[^aeiou]*$)/)?.[0] ?? "a";
  const h = lastVowel === "e" || lastVowel === "o" ? "e" : "i";
  const ext: Record<Kauli, string> = {
    tenda: "",
    tendwa: "w",
    tendea: h,
    tendeka: `${h}k`,
    tendana: "an",
    tendesha: `${h}sh`,
    tendewa: `${h}w`,
    tendeana: `${h}an`,
    tendatenda: "",
  };
  const extension = ext[kauli];
  return { root, extension, ending: "a", word: `${root}${extension}a` };
}

/* ------------------------------------------------------------------ */
/* Sentence builder                                                   */
/* ------------------------------------------------------------------ */

/** Stable scramble of the words that never returns the original order (for 2+ different words). */
export function scramble<T>(items: readonly T[]): T[] {
  const keyed = items.map((w, i) => ({ w, k: ((i + 3) * 7919) % 101 }));
  const out = keyed.sort((a, b) => a.k - b.k).map((x) => x.w);
  if (out.every((w, i) => w === items[i]) && out.length > 1) return [...out.slice(1), out[0]];
  return out;
}
