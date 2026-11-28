import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 English, additional strand: Writing. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const letterParts = table(
  ["Part", "Position", "Purpose"],
  [
    ["Sender's address", "Top right", "Who is writing and from where"],
    ["Date", "Below address", "When the letter is written"],
    ["Receiver's address", "Left, below date", "Who the letter is to"],
    ["Salutation", "Left, below addresses", "Greeting, e.g. Dear Sir"],
    ["Body", "Middle", "The message, in paragraphs"],
    ["Subscription", "Left, below body", "Yours faithfully / sincerely"],
    ["Signature", "Below subscription", "Writer's name"],
  ],
  "Parts of a formal letter",
);

const essayFlow = flow(
  "Planning an essay",
  [
    [
      "Analyse the question",
      "Identify the topic, instruction and required format.",
    ],
    [
      "Brainstorm points",
      "List ideas, evidence and examples for each paragraph.",
    ],
    ["Write a thesis", "State your main argument in the introduction."],
    ["Draft paragraphs", "One idea per paragraph, each supporting the thesis."],
    ["Review and edit", "Check structure, grammar, spelling and relevance."],
  ],
  { caption: "Stages of essay writing" },
);

export const writing: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "formal-and-imaginative-writing",
      title: "Formal and Imaginative Writing",
      description:
        "Write formal letters, reports and imaginative pieces using appropriate structure and style.",
      concepts: [
        makeConcept({
          slug: "formal-letters-and-reports",
          title: "Formal letters and reports",
          summary:
            "Structure formal letters and reports correctly for official and business purposes.",
          lesson: {
            objectives: [
              "Identify the parts of a formal letter",
              "Write a formal letter of complaint or application",
              "Structure a report with headings and findings",
            ],
            explanation: [
              "A formal letter follows a fixed layout: sender's address, date, receiver's address, salutation, body, subscription and signature. The language is polite, objective and free of contractions and slang.",
              "Common formal letters include letters of complaint, application, recommendation and inquiry. Each states the purpose clearly in the first paragraph, gives relevant details in the body, and ends with a polite request or expectation.",
              "A report presents findings from an investigation, event or activity. It is organised under headings such as Title, Introduction, Findings/Observations, Conclusion and Recommendations. Reports use facts, not opinions.",
              "Register matters: formal letters use 'Dear Sir/Madam' and 'Yours faithfully' when the receiver is unnamed; 'Yours sincerely' is used when a name is known. Reports avoid first-person pronouns where possible.",
            ],
            keyFacts: [
              {
                title: "Salutation",
                statement:
                  "'Dear Sir/Madam' — never 'Dear friend' in formal writing.",
              },
              {
                title: "Subscription",
                statement:
                  "'Yours faithfully' for unnamed receiver; 'Yours sincerely' for named.",
              },
              {
                title: "Report structure",
                statement:
                  "Title, Introduction, Findings, Conclusion, Recommendations.",
              },
              {
                title: "Tone",
                statement: "Polite, objective, no slang or contractions.",
              },
            ],
            workedExample: {
              problem:
                "Write the opening paragraph of a letter of complaint about poor water supply in your area.",
              steps: [
                "State who you are and where you live.",
                "State the problem clearly and factually.",
                "Give dates and specific details of the issue.",
                "State what action you expect.",
              ],
              answer:
                "I am a resident of [estate], and I am writing to complain about the irregular water supply in our area. Since [date], water has been available for only a few hours each day, forcing households to buy water at high prices.",
            },
            commonMistakes: [
              "Using informal greetings like 'Hi' or 'Hey' in formal letters",
              "Omitting the receiver's address or the date",
              "Writing opinions instead of facts in a report",
              "Using contractions such as 'don't' in formal contexts",
            ],
            realLifeLink:
              "Students write letters of application to universities and complaints to service providers — formal writing is an examinable skill.",
            diagrams: [letterParts, essayFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Letter layout",
              statement:
                "Addresses, date, salutation, body, subscription, signature — in that order.",
            },
            {
              kind: "principle",
              title: "Formal register",
              statement:
                "Polite, objective language; no slang, contractions or abbreviations.",
            },
            {
              kind: "convention",
              title: "Report headings",
              statement:
                "Title, Introduction, Findings, Conclusion, Recommendations.",
            },
          ],
          questions: [
            vq({
              key: "eng11-write-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which part of a formal letter comes immediately after the date?",
              diagram: letterParts,
              answer: mcq(
                ["Salutation", "Receiver's address", "Subscription", "Body"],
                1,
              ),
              finalAnswer: "Receiver's address",
              steps: [
                s(
                  "Order: address, date, receiver's address",
                  "Recall layout.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-write-2",
              difficulty: "foundation",
              prompt:
                "Which subscription is correct for a letter addressed to 'Dear Sir' (no name given)?",
              answer: mcq(
                [
                  "Yours sincerely",
                  "Yours faithfully",
                  "Yours truly only",
                  "Best regards",
                ],
                1,
              ),
              finalAnswer: "Yours faithfully",
              steps: [
                s(
                  "Unnamed receiver → 'Yours faithfully'",
                  "Recall convention.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-write-3",
              difficulty: "standard",
              prompt:
                "State two features that distinguish a formal letter from an informal letter.",
              answer: text(
                "set layout with addresses, date, salutation and subscription; formal/polite language without slang or contractions",
                "formal structure and formal language",
              ),
              finalAnswer:
                "Fixed layout (addresses, salutation, subscription) and formal, objective language",
              steps: [
                s("Identify structure", "Layout with addresses.", "B1"),
                s("Identify register", "Formal language.", "B1"),
              ],
            }),
            vq({
              key: "eng11-write-4",
              difficulty: "standard",
              prompt: "List the five headings that make up a standard report.",
              answer: text(
                "title, introduction, findings, conclusion, recommendations",
                "introduction, findings, conclusion, recommendations",
              ),
              finalAnswer:
                "Title, Introduction, Findings, Conclusion, Recommendations",
              steps: [s("Name the sections", "Recall report structure.", "M1")],
            }),
            vq({
              key: "eng11-write-5",
              difficulty: "advanced",
              prompt:
                "Explain why a report should present facts rather than opinions, using an example.",
              answer: text(
                "reports inform decisions so they need verifiable facts; e.g. 'attendance was 240' not 'the event was great'",
                "facts are objective and verifiable; opinions are not",
              ),
              finalAnswer:
                "Reports must be objective so readers can act on reliable information",
              steps: [
                s("Identify purpose", "Reports inform decisions.", "M1"),
                s("Give example", "Fact vs opinion.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "imaginative-and-descriptive-writing",
          title: "Imaginative and descriptive writing",
          summary:
            "Use imagery, sensory detail and narrative techniques in stories and descriptive pieces.",
          lesson: {
            objectives: [
              "Use sensory description to create vivid images",
              "Apply literary devices in imaginative writing",
              "Structure a short story with plot elements",
            ],
            explanation: [
              "Imaginative writing creates pictures in the reader's mind. Descriptive writing appeals to the five senses — sight, sound, smell, taste and touch — to make a scene or character come alive.",
              "Literary devices such as simile, metaphor, personification, alliteration and onomatopoeia add richness. For example: 'The market buzzed like a beehive' (simile) and 'The mangoes glowed like small suns' (metaphor).",
              "A short story has a clear beginning (introduction of setting and characters), middle (rising action and conflict) and end (climax and resolution). Dialogue reveals character and moves the plot forward.",
              "Show, don't tell: instead of writing 'She was angry', write 'Her fists clenched and her voice shook'. Concrete details and action are more powerful than abstract statements.",
            ],
            keyFacts: [
              {
                title: "Sensory detail",
                statement: "Appeal to sight, sound, smell, taste and touch.",
              },
              {
                title: "Show, don't tell",
                statement: "Use action and detail instead of stating emotions.",
              },
              {
                title: "Story structure",
                statement: "Beginning, rising action, climax, resolution.",
              },
              {
                title: "Dialogue",
                statement: "Reveals character and advances the plot.",
              },
            ],
            workedExample: {
              problem:
                "Rewrite 'The classroom was boring' using two literary devices.",
              steps: [
                "Use a simile: 'The classroom was as dull as a grey afternoon.'",
                "Use personification: 'The clock ticked slowly, mocking our boredom.'",
              ],
              answer:
                "'The classroom was as dull as a grey afternoon, and the clock on the wall ticked slowly as if mocking our boredom.'",
            },
            commonMistakes: [
              "Telling emotions ('she was sad') instead of showing them through action",
              "Overusing adjectives instead of specific nouns and verbs",
              "Forgetting dialogue punctuation and new paragraphs for speakers",
              "Losing the plot — digressing from the central conflict",
            ],
            realLifeLink:
              "Kenyan writers such as Ngũgĩ wa Thiong'o built careers on vivid storytelling rooted in local experience.",
            diagrams: [essayFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Sensory writing",
              statement:
                "Engage the reader through descriptions of the five senses.",
            },
            {
              kind: "principle",
              title: "Show, don't tell",
              statement:
                "Reveal character and emotion through action and detail.",
            },
            {
              kind: "convention",
              title: "Dialogue",
              statement:
                "New paragraph for each speaker; punctuation inside quotes.",
            },
          ],
          questions: [
            vq({
              key: "eng11-write-6",
              difficulty: "foundation",
              prompt:
                "Which of the following is an example of 'showing' rather than 'telling'?",
              answer: mcq(
                [
                  "She was very happy.",
                  "She smiled and clapped her hands.",
                  "Happiness filled her heart.",
                  "She felt joyful inside.",
                ],
                1,
              ),
              finalAnswer: "She smiled and clapped her hands.",
              steps: [
                s(
                  "Showing uses action, not emotion labels",
                  "Identify technique.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-write-7",
              difficulty: "foundation",
              prompt:
                "'The wind whispered through the trees' is an example of:",
              answer: mcq(
                ["Simile", "Metaphor", "Personification", "Alliteration"],
                2,
              ),
              finalAnswer: "Personification",
              steps: [
                s("Human action given to wind", "Identify device.", "B1"),
              ],
            }),
            vq({
              key: "eng11-write-8",
              difficulty: "standard",
              prompt:
                "Explain how dialogue helps a short story, giving one example of what it can reveal.",
              answer: text(
                "dialogue reveals character traits and moves the plot forward; e.g. a character's choice of words shows their education or mood",
                "reveals character and advances plot",
              ),
              finalAnswer:
                "Dialogue reveals character and moves the plot forward",
              steps: [
                s("Identify function", "Character and plot.", "M1"),
                s("Give example", "Word choice shows traits.", "A1"),
              ],
            }),
            vq({
              key: "eng11-write-9",
              difficulty: "standard",
              prompt: "Name the three main parts of a short story's plot.",
              answer: text(
                "beginning/introduction, middle/rising action and climax, end/resolution",
                "introduction, rising action, climax, resolution",
              ),
              finalAnswer: "Introduction, rising action/climax, and resolution",
              steps: [s("Recall plot structure", "Three-part arc.", "M1")],
            }),
            vq({
              key: "eng11-write-10",
              difficulty: "advanced",
              prompt:
                "A student writes: 'The sun was hot.' Improve this sentence using two senses and one literary device.",
              answer: text(
                "e.g. 'The sun beat down like a hammer, its heat shimmering off the red earth and drying the dust to powder.'",
                "use touch/heat, sight and a simile or metaphor",
              ),
              finalAnswer:
                "Any vivid rewrite engaging multiple senses with a literary device",
              steps: [
                s("Add sensory detail", "Heat, sight, touch.", "M1"),
                s("Add a device", "Simile or metaphor.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "essays-and-reviews",
          title: "Essays and reviews",
          summary:
            "Plan and write structured essays and balanced reviews of books, films and events.",
          lesson: {
            objectives: [
              "Plan an essay from question analysis to editing",
              "Write a clear thesis statement and topic sentences",
              "Write a balanced review with a verdict",
            ],
            explanation: [
              "An essay answers a question in a structured way. First analyse the question: what is the topic, what instruction words are used (discuss, explain, compare), and what format is required? Then brainstorm points before writing.",
              "The introduction ends with a thesis — your main argument. Each body paragraph develops one point with evidence, examples and explanation, opening with a topic sentence. The conclusion summarises without introducing new ideas.",
              "Instruction words matter: 'describe' wants detail, 'explain' wants reasons, 'discuss' wants balanced treatment of different views, 'evaluate' wants a judgement with justification.",
              "A review evaluates a book, film, play or event. It describes what it is about, analyses strengths and weaknesses, and ends with a clear recommendation or verdict. Reviews balance praise and criticism fairly.",
            ],
            keyFacts: [
              {
                title: "Thesis statement",
                statement:
                  "The main argument, stated at the end of the introduction.",
              },
              {
                title: "Topic sentence",
                statement:
                  "The first sentence of a paragraph stating its main point.",
              },
              {
                title: "Instruction words",
                statement:
                  "Describe, explain, discuss, compare, evaluate — each demands a different approach.",
              },
              {
                title: "Review verdict",
                statement: "A balanced judgement with a recommendation.",
              },
            ],
            workedExample: {
              problem:
                "Write a thesis statement for the essay question: 'Discuss the impact of social media on Kenyan youth.'",
              steps: [
                "Identify the topic: social media and Kenyan youth.",
                "Acknowledge both sides.",
                "State your position.",
              ],
              answer:
                "'Social media has transformed how Kenyan youth communicate and access information, bringing both significant opportunities and serious challenges that society must address.'",
            },
            commonMistakes: [
              "Answering a different question from the one set",
              "Writing paragraphs without topic sentences",
              "Repeating the introduction in the conclusion word for word",
              "In a review, giving only praise or only criticism — reviews must be balanced",
            ],
            realLifeLink:
              "KCSE English Paper 1 requires essays on set and own-choice topics — planning and structure earn marks.",
            diagrams: [essayFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Essay structure",
              statement:
                "Introduction with thesis → body paragraphs → conclusion.",
            },
            {
              kind: "principle",
              title: "Instruction words",
              statement: "Match your response to what the question demands.",
            },
            {
              kind: "principle",
              title: "Balanced review",
              statement: "Weigh strengths and weaknesses before a verdict.",
            },
          ],
          questions: [
            vq({
              key: "eng11-write-11",
              difficulty: "foundation",
              prompt: "What is the function of a thesis statement in an essay?",
              answer: mcq(
                [
                  "It summarises the whole essay at the end",
                  "It states the main argument in the introduction",
                  "It lists the references",
                  "It introduces a quotation",
                ],
                1,
              ),
              finalAnswer: "It states the main argument in the introduction",
              steps: [s("Recall essay structure", "Thesis in intro.", "B1")],
            }),
            vq({
              key: "eng11-write-12",
              difficulty: "foundation",
              prompt:
                "An essay question says 'Compare and contrast urban and rural life in Kenya.' Which instruction is being tested?",
              answer: mcq(["Describe", "Explain", "Compare", "Narrate"], 2),
              finalAnswer: "Compare",
              steps: [
                s(
                  "Identify instruction word",
                  "Compare = similarities and differences.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "eng11-write-13",
              difficulty: "standard",
              prompt:
                "Explain two reasons why each body paragraph should begin with a topic sentence.",
              answer: text(
                "it introduces the paragraph's main point; it keeps the writer focused and helps the reader follow the argument",
                "introduces main point and guides reader",
              ),
              finalAnswer:
                "It states the paragraph's main idea and guides the reader through the argument",
              steps: [
                s("Purpose", "States main point.", "M1"),
                s("Benefit", "Guides reader.", "A1"),
              ],
            }),
            vq({
              key: "eng11-write-14",
              difficulty: "standard",
              prompt:
                "A review of a film praises the acting but criticises the weak ending. What must the review include to be balanced?",
              answer: text(
                "a fair assessment of both strengths and weaknesses, ending with a clear verdict or recommendation",
                "both praise and criticism plus a verdict",
              ),
              finalAnswer:
                "Both strengths and weaknesses with a final verdict or recommendation",
              steps: [
                s("Identify balance", "Strengths and weaknesses.", "M1"),
                s("Identify verdict", "Clear judgement.", "A1"),
              ],
            }),
            vq({
              key: "eng11-write-15",
              difficulty: "advanced",
              prompt:
                "'Discuss' is used in an essay question about school discipline. Explain what a strong response must do that a weak one fails to do.",
              answer: text(
                "it must examine different viewpoints on discipline fairly, weighing arguments for and against before reaching a supported conclusion",
                "examine multiple perspectives and weigh them",
              ),
              finalAnswer:
                "It must present and weigh multiple perspectives before concluding",
              steps: [
                s("Interpret 'discuss'", "Multiple viewpoints.", "M1"),
                s("Describe strong response", "Weigh and conclude.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
