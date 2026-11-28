import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 English.
 * Strands: Literature; Language and Communication. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const literaryDevicesTable = table(
  ["Device", "Definition", "Example"],
  [
    ["Simile", "Comparison using 'like' or 'as'", "'Brave as a lion'"],
    [
      "Metaphor",
      "Direct comparison without 'like' or 'as'",
      "'The classroom was a zoo'",
    ],
    [
      "Personification",
      "Giving human qualities to non-human things",
      "'The wind whispered through the trees'",
    ],
    [
      "Alliteration",
      "Repeated initial consonant sounds",
      "'Peter Piper picked a peck of pickled peppers'",
    ],
    ["Onomatopoeia", "Words that imitate sounds", "'The bell went ding-dong'"],
  ],
  "Common literary devices",
);

const summarySteps = table(
  ["Step", "What to do"],
  [
    ["Read carefully", "Understand the passage and identify the main idea."],
    ["Underline key points", "Mark topic sentences and supporting details."],
    ["Remove examples", "Delete illustrations, repetitions and minor details."],
    ["Condense", "Rewrite in your own words, keeping the author's meaning."],
    ["Check length", "A summary is usually about one-third of the original."],
  ],
  "Steps in writing a summary",
);

/* ------------------------------------------------------------------ */
/* Strand: Literature                                                   */
/* ------------------------------------------------------------------ */

export const literature: StrandSeed = {
  slug: "literature",
  title: "Literature",
  subStrands: [
    {
      slug: "analysis-of-literary-texts",
      title: "Analysis of Literary Texts",
      description:
        "Analyse prose and poetry using themes, characters, settings, literary devices and context.",
      concepts: [
        makeConcept({
          slug: "analysing-themes-characters-and-literary-devices",
          title: "Analysing themes, characters and literary devices",
          summary:
            "Identify themes, characters and literary devices in literary texts and explain their effects.",
          lesson: {
            objectives: [
              "Define theme, character, setting and literary device",
              "Identify common literary devices in a passage",
              "Explain how devices contribute to meaning and effect",
            ],
            explanation: [
              "Literature is not just a story; it is a crafted text designed to communicate ideas and emotions. Analysis means examining how the writer uses language, structure and technique to create meaning.",
              "A theme is the central idea or message of a text — for example, 'the dangers of greed' or 'the power of education'. A character is a person in the story; analysing a character involves their personality, actions, relationships and development. The setting is the time and place where events occur; it often reflects mood or themes.",
              "Literary devices are techniques writers use to make language vivid and memorable. A simile compares using 'like' or 'as'; a metaphor compares directly. Personification gives human qualities to non-human things. Alliteration repeats initial consonant sounds. Onomatopoeia uses words that imitate sounds. Each device creates a specific effect — imagery, rhythm, emphasis or emotion.",
              "When analysing, always link the device to its effect. Do not just name 'metaphor'; explain what the comparison suggests. For example, 'The classroom was a zoo' suggests chaos and noise, not literal animals. Context — historical, social or cultural background — also shapes meaning.",
            ],
            keyFacts: [
              {
                title: "Theme",
                statement: "The central idea or message of a text.",
              },
              {
                title: "Character",
                statement:
                  "A person in the story; analyse personality, actions and development.",
              },
              {
                title: "Literary device",
                statement:
                  "A technique such as simile, metaphor, personification or alliteration.",
              },
              {
                title: "Effect",
                statement:
                  "The impact a device has on meaning, mood or reader response.",
              },
            ],
            workedExample: {
              problem:
                "In the line 'The old man's hands were gnarled roots gripping the walking stick', identify the literary device and explain its effect.",
              steps: [
                "The hands are compared to roots — a metaphor.",
                "Roots suggest age, hardship and endurance.",
                "The image conveys the old man's difficult life and strength.",
              ],
              answer: "Metaphor; suggests age, hardship and endurance",
            },
            commonMistakes: [
              "Naming a device without explaining its effect",
              "Confusing simile and metaphor — simile uses 'like' or 'as'",
              "Ignoring context when interpreting meaning",
            ],
            realLifeLink:
              "Kenyan writers such as Ngũgĩ wa Thiong'o and Meja Mwangi use rich imagery and oral traditions to explore themes of identity, colonialism and social change.",
            diagrams: [literaryDevicesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Theme",
              statement: "The central idea or message of a literary text.",
            },
            {
              kind: "definition",
              title: "Literary device",
              statement:
                "A technique used by writers to create meaning and effect.",
            },
            {
              kind: "principle",
              title: "Analyse, don't just identify",
              statement:
                "Always explain how a device contributes to meaning and effect.",
            },
          ],
          questions: [
            vq({
              key: "eng11-lit-1",
              difficulty: "foundation",
              prompt: "A theme in literature is:",
              answer: mcq(
                [
                  "The setting of the story",
                  "The central idea or message of a text",
                  "A type of poem",
                  "The author's name",
                ],
                1,
              ),
              finalAnswer: "The central idea or message of a text",
              steps: [
                s("Theme is the central idea", "Recall the definition.", "B1"),
              ],
            }),
            vq({
              key: "eng11-lit-2",
              difficulty: "foundation",
              prompt: "Which of the following is a simile?",
              answer: mcq(
                [
                  "'The classroom was a zoo.'",
                  "'Brave as a lion.'",
                  "'The wind whispered.'",
                  "'Peter Piper picked peppers.'",
                ],
                1,
              ),
              finalAnswer: "'Brave as a lion.'",
              steps: [
                s(
                  "Simile uses 'like' or 'as'",
                  "Identify the comparison type.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-lit-3",
              difficulty: "standard",
              prompt:
                "Explain the effect of the metaphor 'The classroom was a zoo' in a story about a noisy class.",
              answer: text(
                "it suggests chaos, disorder and noise, making the classroom seem wild and uncontrolled",
                "suggests chaos and noise",
              ),
              finalAnswer:
                "It suggests chaos, disorder and noise in the classroom",
              steps: [
                s(
                  "Identify the comparison to a zoo",
                  "Recognise the image.",
                  "M1",
                ),
                s("Explain the effect on meaning", "Chaos and noise.", "A1"),
              ],
            }),
            vq({
              key: "eng11-lit-4",
              difficulty: "standard",
              prompt:
                "In a poem, the line 'The moon was a silver coin tossed into the sky' uses which device and why?",
              answer: text(
                "metaphor; it compares the moon to a coin to create a bright, valuable image",
                "metaphor; creates a bright valuable image",
              ),
              finalAnswer:
                "Metaphor; it creates a bright, valuable image of the moon",
              steps: [
                s("Identify the device", "Metaphor.", "B1"),
                s("Explain the effect", "Bright, valuable image.", "B1"),
              ],
            }),
            vq({
              key: "eng11-lit-5",
              difficulty: "advanced",
              prompt:
                "Analyse how a writer might use setting to reflect a character's emotional state. Give one example.",
              answer: text(
                "a stormy setting can mirror inner turmoil; e.g. 'The thunder matched her anger' links weather to emotion",
                "setting mirrors emotion; e.g. storm reflects anger",
              ),
              finalAnswer:
                "Setting can mirror a character's emotions; e.g. a storm reflecting anger or turmoil",
              steps: [
                s("Explain the technique", "Setting reflects emotion.", "M1"),
                s("Give a correct example", "Storm/anger link.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Language and Communication                                    */
/* ------------------------------------------------------------------ */

export const languageAndCommunication: StrandSeed = {
  slug: "language-and-communication",
  title: "Language and Communication",
  subStrands: [
    {
      slug: "summary-writing-and-advanced-grammar",
      title: "Summary Writing and Advanced Grammar",
      description:
        "Write concise summaries and use complex sentences and advanced grammar accurately.",
      concepts: [
        makeConcept({
          slug: "summary-writing-and-complex-sentences",
          title: "Summary writing and complex sentences",
          summary:
            "Condense a passage into a summary and construct complex sentences using clauses correctly.",
          lesson: {
            objectives: [
              "Explain the purpose and rules of summary writing",
              "Identify main ideas and supporting details",
              "Use subordinate clauses to build complex sentences",
            ],
            explanation: [
              "A summary is a shortened version of a passage that keeps the main ideas but removes examples, repetitions and minor details. It is usually about one-third of the original length. The goal is to convey the author's meaning in your own words, not to add opinions or new information.",
              "To write a good summary, read the passage carefully, identify the topic sentence and key supporting points, then rewrite them concisely. Do not copy sentences word for word; paraphrase. Check that the summary flows logically and includes all essential points.",
              "Complex sentences contain a main clause and at least one subordinate clause. Subordinate clauses begin with subordinating conjunctions such as 'because', 'although', 'when', 'if', 'since' and 'while'. They add information about time, reason, condition or contrast. For example: 'Although it rained heavily, the match continued because the players were determined.'",
              "Using complex sentences improves writing by showing relationships between ideas. However, avoid overloading sentences with too many clauses — clarity is more important than complexity. Vary sentence length for rhythm and emphasis.",
            ],
            keyFacts: [
              {
                title: "Summary",
                statement:
                  "A shortened version keeping main ideas, usually one-third of the original.",
              },
              {
                title: "Main clause",
                statement:
                  "The independent part of a sentence that can stand alone.",
              },
              {
                title: "Subordinate clause",
                statement:
                  "A dependent clause beginning with a subordinating conjunction.",
              },
              {
                title: "Subordinating conjunctions",
                statement: "Because, although, when, if, since, while.",
              },
            ],
            workedExample: {
              problem:
                "Summarise this sentence: 'The government launched a new programme to provide free laptops to all secondary school students, aiming to improve digital literacy and access to online resources.'",
              steps: [
                "Main idea: government provides free laptops to secondary students.",
                "Purpose: improve digital literacy and access to resources.",
                "Condense: 'The government is giving free laptops to secondary students to improve digital skills and online access.'",
              ],
              answer:
                "The government is giving free laptops to secondary students to improve digital skills and online access.",
            },
            commonMistakes: [
              "Copying sentences directly instead of paraphrasing",
              "Including personal opinions or new information in a summary",
              "Using too many subordinate clauses, making sentences confusing",
            ],
            realLifeLink:
              "In Kenyan schools, summary writing is tested in KCSE English Paper 1; strong summaries demonstrate comprehension and concise expression.",
            diagrams: [summarySteps],
          },
          principles: [
            {
              kind: "definition",
              title: "Summary",
              statement:
                "A shortened version of a text that retains main ideas in your own words.",
            },
            {
              kind: "definition",
              title: "Subordinate clause",
              statement:
                "A dependent clause that cannot stand alone and begins with a subordinating conjunction.",
            },
            {
              kind: "principle",
              title: "Clarity over complexity",
              statement:
                "Use complex sentences to show relationships, but keep them clear.",
            },
          ],
          questions: [
            vq({
              key: "eng11-lang-1",
              difficulty: "foundation",
              prompt: "A summary should be:",
              answer: mcq(
                [
                  "The same length as the original",
                  "About one-third of the original length, keeping main ideas",
                  "A list of all details",
                  "Your personal opinion",
                ],
                1,
              ),
              finalAnswer:
                "About one-third of the original length, keeping main ideas",
              steps: [
                s(
                  "Summary is shorter and keeps main ideas",
                  "Recall the rule.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-lang-2",
              difficulty: "foundation",
              prompt: "Which word can begin a subordinate clause?",
              answer: mcq(["And", "Because", "But", "So"], 1),
              finalAnswer: "Because",
              steps: [
                s(
                  "'Because' is a subordinating conjunction",
                  "Identify the conjunction type.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-lang-3",
              difficulty: "standard",
              prompt:
                "Combine these sentences using a subordinate clause: 'It rained heavily. The match continued.'",
              answer: text(
                "Although it rained heavily, the match continued.",
                "Even though it rained, the match continued.",
              ),
              finalAnswer: "Although it rained heavily, the match continued.",
              steps: [
                s(
                  "Use a subordinating conjunction like 'although'",
                  "Choose the connector.",
                  "M1",
                ),
                s(
                  "Form a complex sentence with correct punctuation",
                  "Place comma correctly.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "eng11-lang-4",
              difficulty: "standard",
              prompt:
                "Identify the subordinate clause in: 'She passed the exam because she studied hard.'",
              answer: text(
                "because she studied hard",
                "because she studied hard",
              ),
              finalAnswer: "because she studied hard",
              steps: [
                s(
                  "The subordinate clause begins with 'because'",
                  "Identify the dependent part.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-lang-5",
              difficulty: "advanced",
              prompt:
                "Write a one-sentence summary of this passage: 'Mobile money has transformed financial inclusion in Kenya. Millions who lacked bank accounts now send and receive money through their phones, pay bills and access credit. However, challenges remain, including high transaction fees and limited rural connectivity.'",
              answer: text(
                "Mobile money has improved financial inclusion in Kenya but still faces challenges like high fees and poor connectivity.",
                "mobile money increased financial inclusion but has challenges",
              ),
              finalAnswer:
                "Mobile money has improved financial inclusion in Kenya but still faces challenges like high fees and poor connectivity.",
              steps: [
                s(
                  "Identify main idea: mobile money improves inclusion",
                  "Find the topic.",
                  "M1",
                ),
                s(
                  "Include the contrast: challenges remain",
                  "Capture the full meaning.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
