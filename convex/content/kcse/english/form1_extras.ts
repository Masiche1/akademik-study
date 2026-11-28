import type { SubStrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 English — gap-fill content.
 * Adds the missing Form 1 composition types (narrative/creative
 * writing, summary writing, directed writing) and oral literature. */

const compositionTypes = makeConcept({
  slug: "story-summary-and-directed-writing",
  title: "Story writing, summary and directed writing",
  summary:
    "Plan and write narrative stories, summaries and directed compositions using correct structure and language.",
  lesson: {
    objectives: [
      "Plan a narrative story with orientation, complication and resolution",
      "Write a summary using only the main points in your own words",
      "Follow instructions precisely in directed writing",
    ],
    explanation: [
      "Narrative (story) writing has three parts: the orientation introduces characters, setting and time; the complication develops the conflict or problem; the resolution shows how the problem ends. A good story uses descriptive language, dialogue and a consistent point of view.",
      "Summary writing condenses a passage to its main points. Rules: read carefully, identify the main ideas only, use your own words, keep the original meaning, do not include examples or repetitions, and stay within the word limit. Summaries are usually written in the third person and present tense.",
      "Directed writing gives specific instructions — for example, 'write a letter to your headteacher about...', 'describe your school', or 'write a speech'. You must follow every instruction exactly: correct format, register and content. Missing an instruction loses marks.",
    ],
    keyFacts: [
      {
        title: "Story structure",
        statement: "Orientation, complication, resolution.",
      },
      {
        title: "Summary rules",
        statement: "Main points only, own words, third person, word limit.",
      },
      {
        title: "Directed writing",
        statement: "Follow every instruction exactly — format and content.",
      },
    ],
    workedExample: {
      problem: "What are the three parts of a narrative story?",
      steps: [
        "Orientation — introduce characters and setting.",
        "Complication — develop the problem.",
        "Resolution — show how it ends.",
      ],
      answer: "Orientation, complication and resolution.",
    },
    commonMistakes: [
      "Including minor details in a summary instead of main points",
      "Ignoring instructions in directed writing",
      "Changing tense or person in a summary",
    ],
    realLifeLink:
      "News reports are summaries; job application letters and speeches are directed writing; novels and short stories are narrative writing.",
  },
  principles: [
    {
      kind: "convention",
      title: "Narrative structure",
      statement: "Orientation, complication, resolution.",
    },
    {
      kind: "principle",
      title: "Summary",
      statement: "Main points only, in your own words, within the word limit.",
    },
  ],
  questions: [
    q1(
      "k1f-eng-20",
      "foundation",
      "What are the three parts of a narrative story?",
      mcq(
        [
          "Beginning, middle, end",
          "Orientation, complication, resolution",
          "Title, characters, setting",
          "Introduction, body, conclusion",
        ],
        1,
      ),
      "Orientation, complication, resolution",
      [
        "Narrative structure: orientation, complication, resolution.",
        "Remember the three parts.",
      ],
    ),
    q1(
      "k1f-eng-21",
      "foundation",
      "Which is NOT a rule for writing a good summary?",
      mcq(
        [
          "Use your own words",
          "Include all examples",
          "Keep the main points only",
          "Stay within the word limit",
        ],
        1,
      ),
      "Include all examples",
      [
        "Summaries exclude examples and minor details.",
        "Only main points are kept.",
      ],
    ),
    q1(
      "k1f-eng-22",
      "standard",
      "In directed writing, what should you do if the instructions say 'write a formal letter'?",
      mcq(
        [
          "Write in any format you like",
          "Use formal language and the correct letter layout",
          "Write a story instead",
          "Ignore the word 'formal'",
        ],
        1,
      ),
      "Use formal language and the correct letter layout",
      [
        "Directed writing requires following every instruction.",
        "'Formal' means register and layout.",
      ],
    ),
    bq({
      key: "k1f-eng-23",
      difficulty: "advanced",
      prompt:
        "A passage says: 'The school had a bad water supply. Students fell sick. The headteacher called a meeting. The community donated money to fix the pipes.' Summarise it in one sentence.",
      answer: text([
        "Bad water supply made students sick, so the headteacher called a meeting and the community donated money to fix the pipes",
        "students fell ill due to bad water; the community donated money to fix the pipes after a headteacher's meeting",
        "the community donated money to fix the school's water pipes after students fell sick",
      ]),
      finalAnswer:
        "Bad water made students sick, so the community donated money to fix the pipes.",
      steps: [
        [
          "Identify main points",
          "Bad water, sickness, donation to fix pipes.",
          "B1",
        ],
        ["Write one sentence", "Combine main points concisely.", "A1"],
      ],
    }),
  ],
});

const oralLiterature = makeConcept({
  slug: "oral-literature",
  title: "Oral literature",
  summary:
    "Identify forms of oral literature — folktales, proverbs, songs and chants — and their functions in society.",
  lesson: {
    objectives: [
      "Define oral literature",
      "Identify forms: folktales, proverbs, songs, chants, riddles",
      "Explain the functions of oral literature",
    ],
    explanation: [
      "Oral literature is literature transmitted by word of mouth rather than writing — it was the main form of literature before writing. Forms include folktales and legends, proverbs, songs and chants, riddles, praise poems and ceremonial speeches.",
      "Folktales (fairy tales, pourquoi tales, trickster tales) entertain and teach morals — often animals act like humans. Proverbs are short wise sayings that teach lessons about life and behaviour — 'Actions speak louder than words.' Songs and chants mark ceremonies, work and play. Riddles test wit.",
      "Oral literature preserves culture, teaches moral values, provides entertainment, strengthens community bonds and passes history and wisdom from generation to generation. In Kenya, oral literature includes folktales from all communities, proverbs in many languages, and songs for ceremonies and work.",
    ],
    keyFacts: [
      {
        title: "Oral literature",
        statement: "Literature transmitted by word of mouth, not writing.",
      },
      {
        title: "Forms",
        statement: "Folktales, proverbs, songs, chants, riddles, praise poems.",
      },
      {
        title: "Functions",
        statement:
          "Entertainment, moral teaching, cultural preservation, community bonding.",
      },
    ],
    workedExample: {
      problem: "What is the difference between a folktale and a proverb?",
      steps: [
        "A folktale is a narrative story — often with animals as characters.",
        "A proverb is a short wise saying.",
      ],
      answer: "A folktale is a story; a proverb is a short wise saying.",
    },
    commonMistakes: [
      "Thinking oral literature is only stories — it includes songs, chants, proverbs and riddles",
      "Forgetting that oral literature teaches morals and preserves culture",
      "Confusing folktales with written novels",
    ],
    realLifeLink:
      "Grandparents tell folktales and proverbs to children; songs and chants are used in ceremonies; riddles entertain at gatherings.",
  },
  principles: [
    {
      kind: "definition",
      title: "Oral literature",
      statement: "Literature transmitted by word of mouth rather than writing.",
    },
  ],
  questions: [
    q1(
      "k1f-eng-24",
      "foundation",
      "Oral literature is:",
      mcq(
        [
          "literature written in books",
          "literature transmitted by word of mouth",
          "only poems",
          "only novels",
        ],
        1,
      ),
      "literature transmitted by word of mouth",
      ["Oral literature is spoken, not written.", "It predates writing."],
    ),
    q1(
      "k1f-eng-25",
      "foundation",
      "Which is an example of oral literature?",
      mcq(["a textbook", "a folktale", "a newspaper", "a magazine"], 1),
      "a folktale",
      [
        "Folktales are told by word of mouth.",
        "Textbooks and newspapers are written.",
      ],
    ),
    q1(
      "k1f-eng-26",
      "standard",
      "What is the main function of proverbs in oral literature?",
      mcq(
        [
          "to entertain only",
          "to teach moral lessons and wisdom",
          "to record history only",
          "to describe places",
        ],
        1,
      ),
      "to teach moral lessons and wisdom",
      ["Proverbs are short wise sayings.", "They teach life lessons."],
    ),
    bq({
      key: "k1f-eng-27",
      difficulty: "standard",
      prompt:
        "Name two forms of oral literature besides folktales and explain one function of oral literature.",
      answer: text([
        "proverbs, songs, chants, riddles — any two; function: to teach morals or preserve culture",
        "songs and chants; to entertain and strengthen community bonds",
        "riddles and praise poems; to teach wisdom and preserve culture",
      ]),
      finalAnswer:
        "Any two of proverbs, songs, chants, riddles, praise poems; function: teaching morals, preserving culture or community bonding.",
      steps: [
        [
          "Name two forms",
          "Proverbs, songs, chants, riddles, praise poems.",
          "B1",
        ],
        [
          "Give a function",
          "Teaching morals, culture preservation, entertainment.",
          "A1",
        ],
      ],
    }),
  ],
});

export const kcseEnglishF1WritingExtras: SubStrandSeed[] = [
  {
    slug: "story-summary-directed-writing",
    title: "Story writing, summary and directed writing",
    description:
      "Narrative structure, summary rules and following instructions in directed writing.",
    concepts: [compositionTypes],
  },
];

export const kcseEnglishF1LiteratureExtras: SubStrandSeed[] = [
  {
    slug: "oral-literature",
    title: "Oral literature",
    description:
      "Folktales, proverbs, songs, chants and their functions in society.",
    concepts: [oralLiterature],
  },
];
