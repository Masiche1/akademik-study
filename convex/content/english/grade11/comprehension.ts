import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 English, additional strand: Reading and Comprehension. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const readingTable = table(
  ["Reading skill", "What it means", "Example question"],
  [
    [
      "Literal comprehension",
      "Finding information stated directly in the text",
      "What did the character do first?",
    ],
    [
      "Inferential comprehension",
      "Reading between the lines to deduce meaning",
      "Why did the character feel angry?",
    ],
    [
      "Evaluative comprehension",
      "Judging the text's quality, bias or purpose",
      "Is the writer's argument convincing?",
    ],
    [
      "Vocabulary in context",
      "Deduce word meaning from surrounding text",
      "What does 'weary' mean here?",
    ],
  ],
  "Types of reading comprehension",
);

const passageSteps = flow(
  "Steps for answering comprehension questions",
  [
    ["Read the passage twice", "First for gist, second for detail."],
    ["Underline key words", "Mark names, dates, places and important facts."],
    [
      "Read the question carefully",
      "Identify what is being asked: who, what, why, how.",
    ],
    [
      "Locate evidence",
      "Find the sentence or sentences that answer the question.",
    ],
    ["Answer in your own words", "Quote only when required; explain clearly."],
  ],
  { caption: "Good comprehension comes from active, careful reading." },
);

export const readingComprehension: StrandSeed = {
  slug: "reading-and-comprehension",
  title: "Reading and Comprehension",
  subStrands: [
    {
      slug: "comprehension-skills",
      title: "Comprehension Skills",
      description:
        "Develop skills for literal, inferential and evaluative reading of texts.",
      concepts: [
        makeConcept({
          slug: "types-of-comprehension",
          title: "Types of comprehension",
          summary:
            "Distinguish literal, inferential, evaluative and vocabulary-in-context questions.",
          lesson: {
            objectives: [
              "Define literal, inferential and evaluative comprehension",
              "Identify what each question type asks",
              "Apply the right strategy for each type",
            ],
            explanation: [
              "Comprehension questions test different levels of understanding. Literal questions ask for information stated directly in the text — names, dates, events. The answer is in the passage; you just need to find it.",
              "Inferential questions require reading between the lines — deducing meaning that is suggested but not stated. 'Why did the character feel angry?' requires combining clues from the text with reasoning about human behaviour.",
              "Evaluative questions ask you to judge the text: Is the argument convincing? Is the writer biased? Does the evidence support the conclusion? These require opinion backed by evidence from the passage.",
              "Vocabulary-in-context questions ask you to deduce word meaning from surrounding words. You do not need a dictionary if you understand the context — the words around the unfamiliar word give clues.",
            ],
            keyFacts: [
              {
                title: "Literal",
                statement: "Information stated directly in the text.",
              },
              {
                title: "Inferential",
                statement: "Deducing meaning not directly stated.",
              },
              {
                title: "Evaluative",
                statement: "Judging quality, bias or persuasiveness.",
              },
              {
                title: "Context clues",
                statement: "Using surrounding words to deduce meaning.",
              },
            ],
            workedExample: {
              problem:
                "Read: 'The old man shuffled slowly, leaning heavily on his stick.' What does 'shuffled' suggest about the old man?",
              steps: [
                "The man is old and leaning on a stick.",
                "'Shuffled' suggests slow, unsteady walking.",
              ],
              answer: "He walks slowly and unsteadily",
            },
            commonMistakes: [
              "Answering inferential questions with only literal facts — you must deduce",
              "Giving opinions without evidence in evaluative questions",
              "Ignoring context clues for vocabulary questions",
            ],
            realLifeLink:
              "KCSE English Paper 1 tests these exact skills; practising them improves exam performance.",
            diagrams: [readingTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Literal comprehension",
              statement: "Finding information explicitly stated in a text.",
            },
            {
              kind: "definition",
              title: "Inferential comprehension",
              statement: "Deducing meaning suggested but not stated.",
            },
            {
              kind: "definition",
              title: "Evaluative comprehension",
              statement: "Judging a text's quality, bias or purpose.",
            },
          ],
          questions: [
            vq({
              key: "eng11-read-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: readingTable,
              answer: mcq(
                [
                  "Finding stated information",
                  "Judging the text's quality",
                  "Deducing unstated meaning",
                  "Writing a summary",
                ],
                1,
              ),
              finalAnswer: "Judging the text's quality",
              steps: [
                s(
                  "Evaluative questions judge quality, bias or purpose",
                  "Recall comprehension types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-read-2",
              difficulty: "foundation",
              prompt:
                "A question asks: 'What time did the train leave?' This is a ___ question.",
              answer: mcq(
                ["inferential", "evaluative", "literal", "creative"],
                2,
              ),
              finalAnswer: "literal",
              steps: [
                s(
                  "The answer is stated directly in the text",
                  "Identify the question type.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-read-3",
              difficulty: "standard",
              prompt:
                "Read: 'She bit her lip and looked away when he asked about the money.' What can you infer about her feelings?",
              answer: text(
                "she feels guilty or uncomfortable about the money",
                "guilty, uncomfortable or hiding something",
              ),
              finalAnswer: "She feels guilty or uncomfortable about the money",
              steps: [
                s(
                  "Biting lip and looking away are avoidance signals",
                  "Identify clues.",
                  "M1",
                ),
                s("Infer the emotion", "Guilt or discomfort.", "A1"),
              ],
            }),
            vq({
              key: "eng11-read-4",
              difficulty: "standard",
              prompt:
                "In the sentence 'The drought withered the crops,' what does 'withered' most likely mean?",
              answer: text(
                "dried up and died",
                "dried out",
                "died from lack of water",
              ),
              finalAnswer: "Dried up and died",
              steps: [
                s("Drought means lack of water", "Use context.", "M1"),
                s("Infer meaning", "Crops dried and died.", "A1"),
              ],
            }),
            vq({
              key: "eng11-read-5",
              difficulty: "advanced",
              prompt:
                "A writer claims 'All politicians are corrupt' and gives one example. Evaluate this argument.",
              answer: text(
                "the argument is weak because one example cannot prove a universal claim; it is an overgeneralisation",
                "weak; overgeneralisation from one example",
              ),
              finalAnswer:
                "The argument is weak — it overgeneralises from one example",
              steps: [
                s("Identify the claim type", "Universal claim.", "M1"),
                s(
                  "Evaluate the evidence",
                  "One example is insufficient.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "answering-comprehension-questions",
          title: "Answering comprehension questions",
          summary:
            "Apply a systematic approach to answering comprehension questions accurately.",
          lesson: {
            objectives: [
              "Follow steps for answering comprehension questions",
              "Locate and quote evidence from passages",
              "Avoid common comprehension errors",
            ],
            explanation: [
              "Answering comprehension questions well requires a method. Read the passage twice: first for the overall meaning, second for details. Underline key names, dates, places and important facts.",
              "Read each question carefully and identify what is asked: who, what, when, where, why or how. Then locate the sentence or sentences in the passage that contain the answer. Always base your answer on evidence from the text, not outside knowledge.",
              "For literal questions, quote or paraphrase the relevant sentence. For inferential questions, combine text evidence with reasoning — explain your deduction. For evaluative questions, state your judgement and support it with evidence from the passage.",
              "Common errors include answering from memory instead of the text, giving incomplete answers, misreading the question, and adding information not in the passage. Check your answer against the question before moving on.",
            ],
            keyFacts: [
              {
                title: "Read twice",
                statement: "First for gist, second for detail.",
              },
              {
                title: "Identify question type",
                statement:
                  "Who, what, why, how — literal, inferential or evaluative.",
              },
              {
                title: "Locate evidence",
                statement: "Find the sentence that answers the question.",
              },
              {
                title: "Answer in own words",
                statement: "Paraphrase unless quotation is required.",
              },
            ],
            workedExample: {
              problem:
                "Passage: 'Kamau woke before dawn to check his traps. By noon he had caught three antelopes.' Question: Why did Kamau wake before dawn?",
              steps: [
                "The passage says he woke to check his traps.",
                "Answer: to check his traps / to hunt antelopes.",
              ],
              answer: "To check his traps",
            },
            commonMistakes: [
              "Answering from general knowledge instead of the passage",
              "Misreading 'why' questions as 'what' questions",
              "Giving vague answers like 'it was important' without evidence",
            ],
            realLifeLink:
              "KCSE comprehension questions reward precise, evidence-based answers — practising this method improves scores.",
            diagrams: [readingTable, passageSteps],
          },
          principles: [
            {
              kind: "principle",
              title: "Evidence-based",
              statement: "Every answer must be supported by the passage.",
            },
            {
              kind: "principle",
              title: "Method",
              statement:
                "Read, underline, identify question type, locate evidence, answer.",
            },
            {
              kind: "property",
              title: "Precision",
              statement: "Answers should be specific and complete.",
            },
          ],
          questions: [
            vq({
              key: "eng11-ans-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which step comes first when answering a comprehension question?",
              diagram: passageSteps,
              answer: mcq(
                [
                  "Locate evidence",
                  "Read the passage twice",
                  "Answer in your own words",
                  "Underline key words",
                ],
                1,
              ),
              finalAnswer: "Read the passage twice",
              steps: [
                s(
                  "Reading comes before any answering",
                  "Recall the steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-ans-2",
              difficulty: "foundation",
              prompt:
                "When answering comprehension questions, you should base answers on:",
              answer: mcq(
                [
                  "Your own knowledge",
                  "The passage only",
                  "What your friend says",
                  "Guesswork",
                ],
                1,
              ),
              finalAnswer: "The passage only",
              steps: [
                s(
                  "Answers must come from the text",
                  "Recall the principle.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-ans-3",
              difficulty: "standard",
              prompt:
                "Passage: 'The market was crowded with buyers and sellers shouting their prices.' Question: Describe the atmosphere of the market.",
              answer: text(
                "noisy, busy and crowded with activity",
                "busy, noisy and crowded",
              ),
              finalAnswer: "Noisy, busy and crowded",
              steps: [
                s(
                  "Find evidence: crowded, shouting prices",
                  "Locate clues.",
                  "M1",
                ),
                s("Describe atmosphere", "Noisy and busy.", "A1"),
              ],
            }),
            vq({
              key: "eng11-ans-4",
              difficulty: "standard",
              prompt:
                "Explain why it is important to read the question carefully before answering.",
              answer: text(
                "misreading the question leads to answering the wrong thing; identifying who/what/why/how guides you to the right evidence",
                "avoids answering the wrong question; guides evidence search",
              ),
              finalAnswer:
                "Careful reading prevents answering the wrong question and guides evidence location",
              steps: [
                s("Identify the risk", "Misreading.", "M1"),
                s("Explain the benefit", "Correct focus and evidence.", "A1"),
              ],
            }),
            vq({
              key: "eng11-ans-5",
              difficulty: "advanced",
              prompt:
                "Passage: 'Despite the rain, the match continued.' Question: What does 'despite' tell us about the relationship between rain and the match?",
              answer: text(
                "the match continued even though rain would normally stop it; 'despite' shows contrast",
                "match continued in spite of rain; contrast",
              ),
              finalAnswer:
                "The match continued even though rain would normally stop it — 'despite' shows contrast",
              steps: [
                s("Define 'despite'", "In spite of.", "M1"),
                s(
                  "Explain the relationship",
                  "Rain did not stop the match.",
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
