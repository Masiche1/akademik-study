import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 English — expansion B.
 * Covers skills and literature topics NOT in form2.ts: précis writing,
 * deeper report and speech writing, literary devices (irony, satire,
 * imagery, tone, mood), novel study, poetry forms, drama analysis and
 * advanced comprehension. ~140 questions. Keys: kceng2-b-*. */

/* ------------------------------------------------------------------ */
/* Concept 1: Precis writing                                            */
/* ------------------------------------------------------------------ */

const precisWriting = makeConcept({
  slug: "precis-writing",
  title: "Précis writing",
  summary:
    "Write a précis — a faithful summary in one-third the original length — preserving meaning, order and register.",
  lesson: {
    objectives: [
      "Identify the rules of précis writing",
      "Reduce a passage to about one-third of its length",
      "Preserve meaning, sequence and tone without adding opinions",
    ],
    explanation: [
      "A précis (from French 'precise') is a compressed summary of a passage, usually about one-third of the original length. It is written in the writer's own words but must preserve the author's meaning, sequence of ideas and tone. It has no title unless asked, no personal comment and no examples unless essential.",
      "The method: read the passage several times; underline the main points in each paragraph; write a draft capturing only those points in order; then compress further by removing repetition, examples and minor details. Use reported speech for direct quotations and keep the original tense and register.",
      "Key rules: keep it in one paragraph (unless the original has clear sections); do not begin with 'This passage is about'; state the main idea early; count your words — exceed the target and you lose marks; never add information not in the passage.",
    ],
    keyFacts: [
      {
        title: "Length",
        statement: "About one-third of the original word count.",
      },
      {
        title: "Fidelity",
        statement:
          "Own words, original order, original tense and register — no opinions.",
      },
      {
        title: "What to drop",
        statement: "Repetition, examples, illustrations and minor details.",
      },
      {
        title: "Format",
        statement: "One paragraph; no title or comment unless requested.",
      },
    ],
    workedExample: {
      problem:
        "Passage (30 words): 'Coffee is grown in many parts of Kenya. Farmers pick the berries by hand and sell them to factories, which process and export the beans to Europe and America.' Write a précis.",
      steps: [
        "Main points: coffee grown in Kenya; berries picked by hand; factories process and export beans.",
        "Compress to ~10 words keeping order.",
      ],
      answer:
        "Kenya grows coffee; farmers hand-pick berries for factories to process and export.",
    },
    commonMistakes: [
      "Exceeding the one-third word limit",
      "Adding personal opinions or commentary",
      "Changing the order of ideas",
      "Starting with 'This passage is about...' — begin with the subject directly",
    ],
    realLifeLink:
      "Journalists, lawyers and diplomats write précis of long documents daily — precision under length limits is a professional skill.",
  },
  principles: [
    {
      kind: "convention",
      title: "One-third rule",
      statement: "A précis is roughly one-third the length of the original.",
    },
    {
      kind: "principle",
      title: "Fidelity in compression",
      statement:
        "Compression must preserve meaning, order and tone — cut words, not ideas.",
    },
  ],
  questions: [
    q1(
      "kceng2-b-prc-01",
      "foundation",
      "A précis should be about how long compared to the original?",
      mcq(
        [
          "the same length",
          "one-third the length",
          "half the length",
          "twice the length",
        ],
        1,
      ),
      "one-third the length",
      ["The standard précis compresses to roughly one-third."],
    ),
    q1(
      "kceng2-b-prc-02",
      "foundation",
      "A précis must be written in:",
      mcq(
        [
          "the writer's own words",
          "copied sentences",
          "the examiner's words",
          "bullet points",
        ],
        0,
      ),
      "the writer's own words",
      ["Précis paraphrases — it never copies the original sentences."],
    ),
    q1(
      "kceng2-b-prc-03",
      "foundation",
      "Which should a précis NOT contain?",
      mcq(
        [
          "the main ideas",
          "the author's opinions added by you",
          "the order of the original",
          "the original meaning",
        ],
        1,
      ),
      "the author's opinions added by you",
      ["A précis adds nothing — no personal views or new information."],
    ),
    q1(
      "kceng2-b-prc-04",
      "foundation",
      "The first step in writing a précis is to:",
      mcq(
        [
          "start writing immediately",
          "read the passage carefully and identify main points",
          "count the words",
          "write a title",
        ],
        1,
      ),
      "read the passage carefully and identify main points",
      ["Understand fully before compressing."],
    ),
    q1(
      "kceng2-b-prc-05",
      "foundation",
      "What should you drop when writing a précis?",
      mcq(
        [
          "the main idea",
          "examples, repetition and minor details",
          "the conclusion",
          "the tense",
        ],
        1,
      ),
      "examples, repetition and minor details",
      ["Cut supporting detail, keep core meaning."],
    ),
    q1(
      "kceng2-b-prc-06",
      "standard",
      "A précis should preserve the original's:",
      mcq(["exact words", "order and tone", "paragraph breaks", "title"], 1),
      "order and tone",
      ["Order of ideas and register are preserved even as words change."],
    ),
    q1(
      "kceng2-b-prc-07",
      "standard",
      "Which opening is appropriate for a précis?",
      mcq(
        [
          "This passage is about coffee.",
          "Kenya grows coffee for export.",
          "In this essay I will discuss coffee.",
          "The writer talks about many things.",
        ],
        1,
      ),
      "Kenya grows coffee for export.",
      ["Start directly with the subject's main point, not meta-commentary."],
    ),
    q1(
      "kceng2-b-prc-08",
      "standard",
      "If the original is 300 words, a précis should be about:",
      mcq(["300 words", "100 words", "150 words", "50 words"], 1),
      "100 words",
      ["One-third of 300 = ~100 words."],
    ),
    q1(
      "kceng2-b-prc-09",
      "standard",
      "A direct quotation in the original should be handled in a précis by:",
      mcq(
        [
          "copying it fully",
          "reporting it indirectly",
          "deleting it always",
          "putting it in brackets",
        ],
        1,
      ),
      "reporting it indirectly",
      ["Convert direct speech to reported speech to save words."],
    ),
    q1(
      "kceng2-b-prc-10",
      "standard",
      "A précis is usually written in:",
      mcq(
        ["several paragraphs", "one paragraph", "bullet points", "poetry"],
        1,
      ),
      "one paragraph",
      ["The standard précis is a single paragraph."],
    ),
    q1(
      "kceng2-b-prc-11",
      "advanced",
      "Passage: 'The drought, which lasted two years, destroyed crops across the county. Families survived on relief food while the government drilled boreholes. By the third year, rains returned and farming resumed.' Write the main idea of a précis.",
      mcq(
        [
          "Drought is bad for farming.",
          "A two-year drought caused hardship until rains returned and farming resumed.",
          "The government drilled many boreholes.",
          "Families like relief food.",
        ],
        1,
      ),
      "A two-year drought caused hardship until rains returned and farming resumed.",
      ["The précis must cover all three stages: drought, relief, recovery."],
    ),
    q1(
      "kceng2-b-prc-12",
      "advanced",
      "Which sentence should be CUT from a précis of a passage about tea farming?",
      mcq(
        [
          "Tea is grown on the Kericho hills.",
          "The leaves are picked by hand every week.",
          "The farmer's grandmother once told a story about a ghost.",
          "The leaves are dried and packed for export.",
        ],
        2,
      ),
      "The farmer's grandmother once told a story about a ghost.",
      ["The ghost story is an irrelevant anecdote — not a main point."],
    ),
    q1(
      "kceng2-b-prc-13",
      "advanced",
      "The tense used in a précis should be:",
      mcq(
        [
          "always past",
          "the same as or appropriately shifted from the original",
          "always future",
          "always present",
        ],
        1,
      ),
      "the same as or appropriately shifted from the original",
      ["Keep the original tense unless the context requires a shift."],
    ),
    bq({
      key: "kceng2-b-prc-14",
      difficulty: "standard",
      prompt:
        "Write a one-sentence précis (under 20 words) of: 'Mobile phones have transformed communication in Kenya. Farmers check prices by SMS, students access lessons online, and doctors send test results instantly.'",
      answer: text([
        "Mobile phones have transformed Kenyan communication across farming, education and health.",
        "Phones have changed how Kenyans farm, study and access medical results.",
      ]),
      finalAnswer:
        "Mobile phones have transformed communication in Kenyan farming, education and health.",
      steps: [
        [
          "Identify the main idea: phones transformed communication.",
          "The three examples all support this single point.",
          "M1",
        ],
        [
          "Compress the three examples into categories — farming, education, health.",
          "One sentence under 20 words.",
          "A1",
        ],
      ],
      notes: ["Accept any faithful one-sentence compression under 20 words."],
    }),
    q1(
      "kceng2-b-prc-15",
      "foundation",
      "A précis differs from a summary because a précis:",
      mcq(
        [
          "is always shorter",
          "follows stricter rules about length, order and fidelity",
          "allows opinions",
          "uses bullet points",
        ],
        1,
      ),
      "follows stricter rules about length, order and fidelity",
      [
        "Précis has formal rules: ~1/3 length, preserve order and meaning exactly.",
      ],
    ),
    q1(
      "kceng2-b-prc-16",
      "standard",
      "Which is the best précis technique?",
      mcq(
        [
          "copy every third sentence",
          "underline main points, draft, then compress",
          "translate to another language",
          "write in the first person",
        ],
        1,
      ),
      "underline main points, draft, then compress",
      ["Select → draft → compress is the standard précis method."],
    ),
    q1(
      "kceng2-b-prc-17",
      "standard",
      "'The writer believes that...' should NOT appear in a précis because:",
      mcq(
        [
          "it is too formal",
          "a précis reports the author's view without adding your own framing",
          "précis must be in first person",
          "it is too long",
        ],
        1,
      ),
      "a précis reports the author's view without adding your own framing",
      ["Stay faithful — no meta-commentary about the writer."],
    ),
    q1(
      "kceng2-b-prc-18",
      "advanced",
      "If a précis is much shorter than one-third of the original, it probably:",
      mcq(
        [
          "is perfect",
          "omits important points",
          "is too formal",
          "uses too many words",
        ],
        1,
      ),
      "omits important points",
      ["Too short means information was lost — accuracy suffers."],
    ),
    q1(
      "kceng2-b-prc-19",
      "standard",
      "Which register should a précis of a formal report keep?",
      mcq(
        [
          "informal and chatty",
          "formal, matching the original",
          "poetic",
          "colloquial",
        ],
        1,
      ),
      "formal, matching the original",
      ["Preserve the original's tone and register."],
    ),
    bq({
      key: "kceng2-b-prc-20",
      difficulty: "standard",
      prompt: "List THREE things to check before submitting a précis.",
      answer: text([
        "word count within one-third; no opinions added; order and meaning preserved",
        "length, fidelity, no personal comment",
      ]),
      finalAnswer:
        "Check the word count (~1/3), that no opinions were added, and that order and meaning match the original.",
      steps: [
        [
          "Verify length: is it about one-third of the original?",
          "Over or under length loses marks.",
          "M1",
        ],
        [
          "Check fidelity: own words, original order, no added opinions.",
          "Accuracy matters more than style.",
          "A1",
        ],
      ],
      notes: [
        "Accept any three valid checks: length, order, meaning, no opinions, tense.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 2: Report and speech writing deeper                          */
/* ------------------------------------------------------------------ */

const reportSpeechDeep = makeConcept({
  slug: "report-and-speech-writing",
  title: "Formal reports and speeches",
  summary:
    "Write structured formal reports and speeches with appropriate register, evidence, and audience awareness.",
  lesson: {
    objectives: [
      "Structure a formal report with all required sections",
      "Write a speech with a hook, developed points and a call to action",
      "Use objective language and correct register for each genre",
    ],
    explanation: [
      "A formal report presents findings about an event, investigation or visit. Its structure: title, introduction (purpose, background, who/what/when/where), findings (observations in logical order, often with headings), conclusion (summary of results), and recommendations (actionable suggestions). Language is impersonal and factual — 'It was observed that...' not 'I saw...'.",
      "A speech is spoken, so it needs different techniques: an attention-grabbing opening (question, anecdote, quotation), signposting ('First... second... finally'), shorter sentences than writing, rhetorical devices (repetition, direct address 'you'), and a strong close — a call to action or memorable final line. Adjust formality to the audience: a chief guest speech is formal; a club address can be warmer.",
      "Common pitfalls: reports that read like stories (first person, emotions); speeches that are written essays read aloud (too long, no direct address); missing recommendations; mixing facts with unsupported opinions. Always ask: who is my audience and what do I want them to do or feel?",
    ],
    keyFacts: [
      {
        title: "Report sections",
        statement:
          "Title → Introduction → Findings → Conclusion → Recommendations.",
      },
      {
        title: "Speech structure",
        statement: "Hook → signposted points → memorable close/call to action.",
      },
      {
        title: "Register",
        statement:
          "Report: impersonal, factual. Speech: direct address, rhetorical flair.",
      },
      {
        title: "Recommendations",
        statement:
          "Actionable, specific, based on the findings — 'should', 'it is recommended'.",
      },
    ],
    workedExample: {
      problem:
        "Write an appropriate opening line for a speech on 'The Importance of Reading' to secondary school students.",
      steps: [
        "Audience is students — use a hook they relate to.",
        "A question or striking fact works: 'How many of you finished a book this holiday?'",
      ],
      answer:
        "How many of you finished a book these holidays? Let me guess — fewer than half.",
    },
    commonMistakes: [
      "Writing speeches like essays — no direct address, no rhythm",
      "Using first person and emotions in reports",
      "Recommendations that are vague ('improve things')",
      "Missing the call to action at the end of a speech",
    ],
    realLifeLink:
      "From headteacher's speeches to workplace reports, these genres dominate school and professional life in Kenya.",
  },
  principles: [
    {
      kind: "convention",
      title: "Report objectivity",
      statement:
        "Reports use impersonal, factual language and a fixed section structure.",
    },
    {
      kind: "principle",
      title: "Audience awareness",
      statement:
        "Match register, structure and rhetorical devices to the intended audience.",
    },
  ],
  questions: [
    q1(
      "kceng2-b-rsw-01",
      "foundation",
      "The correct order of a report's sections is:",
      mcq(
        [
          "title, findings, introduction, conclusion",
          "title, introduction, findings, conclusion, recommendations",
          "introduction, title, findings, recommendations",
          "findings, conclusion, introduction, title",
        ],
        1,
      ),
      "title, introduction, findings, conclusion, recommendations",
      ["This is the standard formal report structure."],
    ),
    q1(
      "kceng2-b-rsw-02",
      "foundation",
      "The purpose of the introduction in a report is to:",
      mcq(
        [
          "list findings",
          "state the purpose, background and scope",
          "give recommendations",
          "thank the audience",
        ],
        1,
      ),
      "state the purpose, background and scope",
      ["Introduction = why the report exists and what it covers."],
    ),
    q1(
      "kceng2-b-rsw-03",
      "foundation",
      "Which sentence belongs in a formal report?",
      mcq(
        [
          "The event was really awesome!",
          "The event was attended by approximately 300 people.",
          "I had so much fun!",
          "Everyone should come next time!",
        ],
        1,
      ),
      "The event was attended by approximately 300 people.",
      ["Reports state verifiable facts in objective language."],
    ),
    q1(
      "kceng2-b-rsw-04",
      "foundation",
      "A speech should open with:",
      mcq(
        [
          "the conclusion",
          "an attention-grabbing hook",
          "a list of recommendations",
          "the title repeated",
        ],
        1,
      ),
      "an attention-grabbing hook",
      [
        "The opening hooks the audience — a question, anecdote or striking fact.",
      ],
    ),
    q1(
      "kceng2-b-rsw-05",
      "standard",
      "Which technique is appropriate for a speech but NOT a report?",
      mcq(
        [
          "stating facts",
          "direct address to the audience ('you')",
          "using headings",
          "giving recommendations",
        ],
        1,
      ),
      "direct address to the audience ('you')",
      ["Speeches talk TO people; reports talk ABOUT things."],
    ),
    q1(
      "kceng2-b-rsw-06",
      "standard",
      "'It was observed that litter had accumulated along the river bank' — this style is appropriate for:",
      mcq(["a story", "a report", "a letter to a friend", "a poem"], 1),
      "a report",
      ["Impersonal 'it was observed that' is report register."],
    ),
    q1(
      "kceng2-b-rsw-07",
      "standard",
      "The recommendations section should contain:",
      mcq(
        [
          "repeated findings",
          "specific, actionable suggestions for the future",
          "the writer's feelings",
          "a summary of the introduction",
        ],
        1,
      ),
      "specific, actionable suggestions for the future",
      ["Recommendations propose concrete future action based on findings."],
    ),
    q1(
      "kceng2-b-rsw-08",
      "standard",
      "Which is the best ending for a speech on keeping the school clean?",
      mcq(
        [
          "Thank you for listening.",
          "Let us each pick up one piece of litter today — our school deserves better.",
          "The end.",
          "I think cleaning is good.",
        ],
        1,
      ),
      "Let us each pick up one piece of litter today — our school deserves better.",
      ["A call to action makes a speech memorable and effective."],
    ),
    q1(
      "kceng2-b-rsw-09",
      "standard",
      "In a report on a school trip, the findings should be organised by:",
      mcq(
        [
          "the writer's mood",
          "logical order or headings",
          "random order",
          "the length of sentences",
        ],
        1,
      ),
      "logical order or headings",
      ["Findings follow a logical sequence, often under subheadings."],
    ),
    q1(
      "kceng2-b-rsw-10",
      "advanced",
      "A report states: 'Water samples from three points along the river were collected and tested.' This sentence is effective because it:",
      mcq(
        [
          "is emotional",
          "is precise, factual and impersonal",
          "uses slang",
          "asks a question",
        ],
        1,
      ),
      "is precise, factual and impersonal",
      ["Report language is exact, objective and free of emotion."],
    ),
    q1(
      "kceng2-b-rsw-11",
      "advanced",
      "Which opening would BEST hook an audience for a speech on exam stress?",
      mcq(
        [
          "Today I will talk about exams.",
          "Raise your hand if you have ever lost sleep before an exam.",
          "Exams are important.",
          "This speech has three parts.",
        ],
        1,
      ),
      "Raise your hand if you have ever lost sleep before an exam.",
      [
        "Direct involvement and a relatable question hook the audience immediately.",
      ],
    ),
    q1(
      "kceng2-b-rsw-12",
      "advanced",
      "A report finding reads: 'The canteen was found to be clean but understaffed during lunch breaks.' The word 'understaffed' signals:",
      mcq(
        [
          "the canteen was closed",
          "there were not enough workers",
          "the food was bad",
          "the canteen was too big",
        ],
        1,
      ),
      "there were not enough workers",
      ["'Understaffed' = having too few staff members."],
    ),
    bq({
      key: "kceng2-b-rsw-13",
      difficulty: "standard",
      prompt:
        "Rewrite this informal sentence for a report: 'The match was really cool and lots of people came to watch.'",
      answer: text([
        "The match was well attended by a large crowd.",
        "Approximately many spectators attended the match.",
      ]),
      finalAnswer: "The match was well attended by a large crowd.",
      steps: [
        [
          "Remove informal/emotional words: 'really cool' → objective description.",
          "Reports avoid slang and emotion.",
          "M1",
        ],
        [
          "'Lots of people came to watch' → 'well attended by a large crowd'.",
          "Use precise, formal vocabulary.",
          "A1",
        ],
      ],
      notes: ["Accept any objective, factual rewrite without slang."],
    }),
    q1(
      "kceng2-b-rsw-14",
      "foundation",
      "Which tense dominates a report on an event that already happened?",
      mcq(["future", "past", "present continuous", "imperative"], 1),
      "past",
      ["Completed events are reported in the past tense."],
    ),
    q1(
      "kceng2-b-rsw-15",
      "standard",
      "'Signposting' in a speech means:",
      mcq(
        [
          "pointing at signs",
          "guiding listeners with words like 'first', 'second', 'finally'",
          "reading from notes",
          "shouting loudly",
        ],
        1,
      ),
      "guiding listeners with words like 'first', 'second', 'finally'",
      ["Signposts help listeners follow the speech's structure."],
    ),
    q1(
      "kceng2-b-rsw-16",
      "standard",
      "The conclusion of a report should:",
      mcq(
        [
          "introduce new findings",
          "summarise the main findings",
          "repeat the introduction word for word",
          "list recommendations only",
        ],
        1,
      ),
      "summarise the main findings",
      ["Conclusion = brief summary; recommendations may follow separately."],
    ),
    q1(
      "kceng2-b-rsw-17",
      "advanced",
      "Why might a speech use shorter sentences than an essay?",
      mcq(
        [
          "speeches are less intelligent",
          "short sentences are easier to follow when listening",
          "it saves paper",
          "it is a rule",
        ],
        1,
      ),
      "short sentences are easier to follow when listening",
      [
        "Listeners cannot re-read — clarity and rhythm demand shorter sentences.",
      ],
    ),
    q1(
      "kceng2-b-rsw-18",
      "standard",
      "Which is a good recommendation?",
      mcq(
        [
          "Things should improve.",
          "The school should install more litter bins along the field.",
          "Everyone must try harder.",
          "We need better things.",
        ],
        1,
      ),
      "The school should install more litter bins along the field.",
      ["Specific, actionable and tied to the findings."],
    ),
    q1(
      "kceng2-b-rsw-19",
      "advanced",
      "A report on a factory visit should include all EXCEPT:",
      mcq(
        [
          "the purpose of the visit",
          "observations about processes",
          "the writer's personal complaints about the weather",
          "recommendations for improvement",
        ],
        2,
      ),
      "the writer's personal complaints about the weather",
      ["Personal, irrelevant comments violate report objectivity."],
    ),
    bq({
      key: "kceng2-b-rsw-20",
      difficulty: "advanced",
      prompt:
        "Identify TWO differences between a report and a speech on the same topic (e.g. a school clean-up day).",
      answer: text([
        "report is written, impersonal, factual with sections; speech is spoken, uses direct address, hooks and calls to action",
        "report: objective findings/recommendations; speech: audience engagement and persuasion",
      ]),
      finalAnswer:
        "A report is written, impersonal and factual with fixed sections; a speech is spoken, uses direct address, rhetorical devices and a call to action.",
      steps: [
        [
          "Compare medium: written vs spoken delivery.",
          "Speeches rely on sound, rhythm and audience presence.",
          "M1",
        ],
        [
          "Compare purpose and language: report = facts/findings; speech = persuade/engage.",
          "Genre determines register and structure.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid differences."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 3: Literary devices deeper                                   */
/* ------------------------------------------------------------------ */

const literaryDevicesDeep = makeConcept({
  slug: "literary-devices-deep",
  title: "Literary devices: irony, satire, imagery, tone and mood",
  summary:
    "Recognise and analyse irony, satire, imagery, tone and mood in prose, poetry and drama.",
  lesson: {
    objectives: [
      "Distinguish situational, verbal and dramatic irony",
      "Identify satire and its target",
      "Analyse imagery, tone and mood and their effects",
    ],
    explanation: [
      "Irony is a contrast between expectation and reality. Situational irony: the outcome contradicts what was expected ('the fire station burned down'). Verbal irony: saying the opposite of what is meant ('What a lovely day' in a storm). Dramatic irony: the audience knows something the characters do not (in a play where we know the villain is in the room).",
      "Satire uses humour, exaggeration or ridicule to criticise human folly or society — a cartoon mocking corrupt officials, a novel exposing greed. Tone is the writer's attitude toward the subject (serious, playful, bitter, admiring); mood is the feeling created in the reader (tense, peaceful, gloomy). They are related but distinct: tone belongs to the writer, mood to the reader's experience.",
      "Imagery appeals to the senses — visual ('golden sunset'), auditory ('the clock ticked'), tactile ('rough bark'), olfactory ('smell of rain'). Imagery creates vivid mental pictures and often carries symbolic weight. To analyse: name the device, quote the evidence, explain the effect on meaning or feeling.",
    ],
    keyFacts: [
      {
        title: "Three ironies",
        statement:
          "Situational (outcome vs expectation), verbal (words vs meaning), dramatic (audience vs characters).",
      },
      {
        title: "Satire",
        statement: "Humour/exaggeration used to criticise folly or injustice.",
      },
      {
        title: "Tone vs mood",
        statement: "Tone = writer's attitude; mood = reader's feeling.",
      },
      {
        title: "Imagery",
        statement: "Sensory description: sight, sound, touch, smell, taste.",
      },
    ],
    workedExample: {
      problem:
        "'The safest place in town was robbed in broad daylight.' What device is this?",
      steps: [
        "The expected safety of the 'safest place' is contradicted by the robbery.",
        "Outcome contradicts expectation → situational irony.",
      ],
      answer: "Situational irony.",
    },
    commonMistakes: [
      "Confusing tone (writer's attitude) with mood (reader's feeling)",
      "Calling every exaggeration satire — satire must criticise",
      "Missing dramatic irony in plays where the audience knows the plot",
      "Listing imagery without explaining its effect",
    ],
    realLifeLink:
      "Satire shapes editorial cartoons and comedy; irony powers headlines; imagery makes advertisements and songs unforgettable.",
  },
  principles: [
    {
      kind: "definition",
      title: "Irony",
      statement:
        "A contrast between what is expected and what occurs or is meant.",
    },
    {
      kind: "principle",
      title: "Device → effect",
      statement:
        "Always link a literary device to its effect on meaning or feeling.",
    },
  ],
  questions: [
    q1(
      "kceng2-b-lit-01",
      "foundation",
      "'The fire station burned down' is an example of:",
      mcq(["verbal irony", "situational irony", "dramatic irony", "satire"], 1),
      "situational irony",
      ["The outcome contradicts expectation — the safest place had a fire."],
    ),
    q1(
      "kceng2-b-lit-02",
      "foundation",
      "'What a lovely day!' said during a thunderstorm is:",
      mcq(
        ["situational irony", "verbal irony", "dramatic irony", "imagery"],
        1,
      ),
      "verbal irony",
      ["The words mean the opposite of what is intended."],
    ),
    q1(
      "kceng2-b-lit-03",
      "foundation",
      "Dramatic irony occurs when:",
      mcq(
        [
          "the audience knows something the characters do not",
          "a character lies",
          "the ending is sad",
          "two characters swap places",
        ],
        0,
      ),
      "the audience knows something the characters do not",
      ["Classic in drama — e.g. audience knows the murderer is in the room."],
    ),
    q1(
      "kceng2-b-lit-04",
      "foundation",
      "Satire is used to:",
      mcq(
        [
          "praise heroes",
          "criticise folly or injustice through humour",
          "describe nature",
          "tell love stories",
        ],
        1,
      ),
      "criticise folly or injustice through humour",
      ["Satire ridicules human weakness or social problems."],
    ),
    q1(
      "kceng2-b-lit-05",
      "foundation",
      "Imagery appeals to the:",
      mcq(["grammar", "senses", "rhythm only", "reader's wallet"], 1),
      "senses",
      ["Imagery creates sensory pictures — sight, sound, touch, smell, taste."],
    ),
    q1(
      "kceng2-b-lit-06",
      "standard",
      "'The writer's attitude toward the subject' defines:",
      mcq(["plot", "tone", "setting", "stanza"], 1),
      "tone",
      ["Tone is the author's attitude; mood is the reader's feeling."],
    ),
    q1(
      "kceng2-b-lit-07",
      "standard",
      "'A feeling of gloom created in the reader' defines:",
      mcq(["tone", "mood", "theme", "irony"], 1),
      "mood",
      ["Mood is the emotional atmosphere experienced by the reader."],
    ),
    q1(
      "kceng2-b-lit-08",
      "standard",
      "'The politician promised to reduce corruption, then was caught taking a bribe.' This is:",
      mcq(
        ["verbal irony", "situational irony", "dramatic irony", "hyperbole"],
        1,
      ),
      "situational irony",
      ["Reality contradicts the promise — classic situational irony."],
    ),
    q1(
      "kceng2-b-lit-09",
      "standard",
      "Which is an example of imagery appealing to SOUND?",
      mcq(
        [
          "the golden wheat fields",
          "the clock's relentless ticking",
          "the rough bark of the tree",
          "the smell of rain",
        ],
        1,
      ),
      "the clock's relentless ticking",
      ["Ticking is heard — auditory imagery."],
    ),
    q1(
      "kceng2-b-lit-10",
      "standard",
      "Satire differs from simple humour because satire:",
      mcq(
        [
          "is always sad",
          "aims to criticise or reform",
          "uses no exaggeration",
          "is only in poetry",
        ],
        1,
      ),
      "aims to criticise or reform",
      ["Satire has a target — it mocks to correct."],
    ),
    q1(
      "kceng2-b-lit-11",
      "advanced",
      "In a play, the audience sees the hero drink poisoned wine while the villain smiles, unaware the plan failed. This is:",
      mcq(["situational irony", "dramatic irony", "verbal irony", "satire"], 1),
      "dramatic irony",
      ["Audience knows the truth; characters do not."],
    ),
    q1(
      "kceng2-b-lit-12",
      "advanced",
      "'The government's anti-corruption campaign was itself riddled with bribery.' The writer's tone is best described as:",
      mcq(["admiring", "bitter/ironic", "joyful", "neutral-factual"], 1),
      "bitter/ironic",
      ["The contradiction reveals a critical, ironic attitude."],
    ),
    q1(
      "kceng2-b-lit-13",
      "advanced",
      "'The cold wind bit at our faces as we trudged through the storm.' The dominant imagery is:",
      mcq(["visual", "tactile", "gustatory", "olfactory"], 1),
      "tactile",
      ["'Bit at our faces' and 'trudged' appeal to touch/sensation."],
    ),
    bq({
      key: "kceng2-b-lit-14",
      difficulty: "standard",
      prompt:
        "Explain how the writer creates mood in: 'The empty corridor stretched endlessly, its fluorescent lights buzzing overhead. Footsteps echoed from nowhere.'",
      answer: text([
        "the imagery of empty space, buzzing lights and echoing footsteps creates a tense, unsettling mood",
        "descriptive sensory details build an eerie, anxious atmosphere",
      ]),
      finalAnswer:
        "Sensory imagery — emptiness, buzzing, echoing footsteps — builds a tense, eerie mood.",
      steps: [
        [
          "Identify the imagery: visual (empty corridor, lights) and auditory (buzzing, echoing).",
          "Mood is built through sensory detail.",
          "M1",
        ],
        [
          "Link the images to feeling: isolation and uncertainty → tense mood.",
          "Explain effect, not just identify device.",
          "A1",
        ],
      ],
      notes: ["Accept 'ominous', 'unsettling', 'anxious' as mood descriptors."],
    }),
    q1(
      "kceng2-b-lit-15",
      "foundation",
      "Verbal irony is:",
      mcq(
        [
          "a type of poem",
          "saying the opposite of what you mean",
          "a sad ending",
          "a kind of character",
        ],
        1,
      ),
      "saying the opposite of what you mean",
      ["Verbal irony = words contradict intended meaning."],
    ),
    q1(
      "kceng2-b-lit-16",
      "standard",
      "An editorial cartoon showing a greedy businessman as a pig is an example of:",
      mcq(["irony", "satire", "imagery alone", "a simile"], 1),
      "satire",
      ["Ridiculing greed through caricature = satire."],
    ),
    q1(
      "kceng2-b-lit-17",
      "standard",
      "Which word best describes the TONE of a eulogy?",
      mcq(["playful", "solemn", "sarcastic", "triumphant"], 1),
      "solemn",
      ["A eulogy's tone is respectful and solemn."],
    ),
    q1(
      "kceng2-b-lit-18",
      "advanced",
      "'The children danced in the rain, their laughter ringing like bells.' The effect of the simile is to:",
      mcq(
        [
          "show the rain was cold",
          "emphasise the joy and musical quality of their laughter",
          "explain weather",
          "introduce a new character",
        ],
        1,
      ),
      "emphasise the joy and musical quality of their laughter",
      ["The simile links laughter to bells — bright, joyful sound imagery."],
    ),
    q1(
      "kceng2-b-lit-19",
      "advanced",
      "In Othello, the audience knows Iago is manipulating Othello while Othello trusts him. Shakespeare creates:",
      mcq(["situational irony", "dramatic irony", "satire", "comic relief"], 1),
      "dramatic irony",
      ["The audience's superior knowledge creates dramatic irony and tension."],
    ),
    bq({
      key: "kceng2-b-lit-20",
      difficulty: "advanced",
      prompt: "Distinguish tone from mood using an example.",
      answer: text([
        "tone is the writer's attitude (e.g. angry); mood is the reader's feeling (e.g. tense)",
        "tone = writer's attitude; mood = reader's emotional response",
      ]),
      finalAnswer:
        "Tone is the writer's attitude toward the subject; mood is the feeling the text creates in the reader.",
      steps: [
        [
          "Define tone: the author's attitude shown through word choice.",
          "Tone belongs to the writer.",
          "M1",
        ],
        [
          "Define mood: the emotional atmosphere experienced by the reader.",
          "Mood belongs to the reader's experience.",
          "A1",
        ],
      ],
      notes: ["Example: an angry tone may create a tense or fearful mood."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 4: Novel study techniques                                     */
/* ------------------------------------------------------------------ */

const novelStudy = makeConcept({
  slug: "novel-study-techniques",
  title: "Novel study: character, theme, setting and plot",
  summary:
    "Analyse characters, themes, settings and plot structure in novels and prose fiction.",
  lesson: {
    objectives: [
      "Analyse character through direct description, action and dialogue",
      "Identify themes and how they develop",
      "Explain how setting and plot structure support the story",
    ],
    explanation: [
      "Character analysis uses three methods: direct description by the narrator ('she was tall and proud'), revealed through action ('he risked his life to save the child') and through dialogue and what others say about them. Round characters change and have depth; flat characters serve one function. Track a character's motivation, conflicts and growth.",
      "Theme is the central idea or message — love conquers hate, ambition corrupts, identity and belonging. Themes emerge through repeated patterns, symbols and the protagonist's journey. Setting is not just place and time — it reflects mood and meaning: a stormy moor mirrors inner turmoil; a rigid school embodies oppression. Plot structure typically follows exposition → rising action → climax → falling action → resolution.",
      "In essays, link technique to theme: 'The author uses the storm setting to mirror Okonkwo's inner conflict.' Always support claims with textual evidence — quote or paraphrase specific moments.",
    ],
    keyFacts: [
      {
        title: "Character methods",
        statement:
          "Direct description, action, dialogue, others' opinions — track motivation and change.",
      },
      {
        title: "Theme",
        statement:
          "Central idea/message developed through plot, symbols and character growth.",
      },
      {
        title: "Setting",
        statement:
          "Place + time + atmosphere; often mirrors theme or character mood.",
      },
      {
        title: "Plot structure",
        statement:
          "Exposition → rising action → climax → falling action → resolution.",
      },
    ],
    workedExample: {
      problem:
        "In what ways does setting reflect theme in a novel set during a drought?",
      steps: [
        "The drought physically threatens survival — matching themes of scarcity and struggle.",
        "It can also mirror characters' inner dryness or hopelessness.",
      ],
      answer:
        "The drought mirrors themes of hardship, endurance and the fragility of community.",
    },
    commonMistakes: [
      "Retelling the plot instead of analysing",
      "Ignoring setting's symbolic function",
      "Claiming a theme without textual evidence",
      "Treating all characters as equally important — focus on major ones",
    ],
    realLifeLink:
      "Reading novels builds empathy and critical thinking — KCSE literature papers test exactly these analytical skills.",
  },
  principles: [
    {
      kind: "principle",
      title: "Evidence-based analysis",
      statement:
        "Every interpretive claim about a novel needs textual support.",
    },
    {
      kind: "definition",
      title: "Theme",
      statement:
        "The central idea or message a work explores — not just its subject.",
    },
  ],
  questions: [
    q1(
      "kceng2-b-nov-01",
      "foundation",
      "Character can be revealed through all EXCEPT:",
      mcq(["direct description", "action", "the weather", "dialogue"], 2),
      "the weather",
      ["Weather may set mood but does not directly reveal character."],
    ),
    q1(
      "kceng2-b-nov-02",
      "foundation",
      "The 'climax' of a novel is:",
      mcq(
        [
          "the opening",
          "the point of highest tension or turning point",
          "the ending",
          "the introduction of characters",
        ],
        1,
      ),
      "the point of highest tension or turning point",
      ["Climax = peak of conflict where fate is decided."],
    ),
    q1(
      "kceng2-b-nov-03",
      "foundation",
      "'Setting' in a novel refers to:",
      mcq(
        [
          "the plot",
          "the place and time of the story",
          "the characters",
          "the theme",
        ],
        1,
      ),
      "the place and time of the story",
      ["Setting = where and when the story happens, plus atmosphere."],
    ),
    q1(
      "kceng2-b-nov-04",
      "foundation",
      "The 'exposition' introduces:",
      mcq(
        [
          "the climax",
          "characters, setting and background",
          "the resolution",
          "the theme only",
        ],
        1,
      ),
      "characters, setting and background",
      ["Exposition sets the scene at the story's start."],
    ),
    q1(
      "kceng2-b-nov-05",
      "standard",
      "A 'round' character is one who:",
      mcq(
        [
          "is tall",
          "is complex and changes during the story",
          "appears only once",
          "is always good",
        ],
        1,
      ),
      "is complex and changes during the story",
      ["Round characters have depth and development; flat ones do not."],
    ),
    q1(
      "kceng2-b-nov-06",
      "standard",
      "Theme differs from subject because theme is:",
      mcq(
        [
          "the topic only",
          "the central idea or message explored",
          "the setting",
          "the character list",
        ],
        1,
      ),
      "the central idea or message explored",
      ["Subject = what it's about; theme = what it says about it."],
    ),
    q1(
      "kceng2-b-nov-07",
      "standard",
      "A character who 'risks his life to save a stranger' is best described through:",
      mcq(["appearance", "action", "the title", "the preface"], 1),
      "action",
      ["What a character DOES reveals character more than description."],
    ),
    q1(
      "kceng2-b-nov-08",
      "standard",
      "'The falling action' refers to:",
      mcq(
        [
          "the beginning",
          "events after the climax leading to resolution",
          "the rising tension",
          "the author's notes",
        ],
        1,
      ),
      "events after the climax leading to resolution",
      ["After climax, consequences unfold toward resolution."],
    ),
    q1(
      "kceng2-b-nov-09",
      "standard",
      "A novel set in a drought-stricken village most likely explores themes of:",
      mcq(
        [
          "wealth and luxury",
          "hardship, survival and community",
          "travel and adventure",
          "technology",
        ],
        1,
      ),
      "hardship, survival and community",
      ["Setting often reflects or reinforces the novel's themes."],
    ),
    q1(
      "kceng2-b-nov-10",
      "advanced",
      "In 'Things Fall Apart', Okonkwo's tragic flaw is best described as:",
      mcq(
        [
          "his love of reading",
          "his excessive pride and fear of weakness",
          "his poverty",
          "his loyalty to friends",
        ],
        1,
      ),
      "his excessive pride and fear of weakness",
      ["Tragic flaw = the character trait that causes downfall."],
    ),
    q1(
      "kceng2-b-nov-11",
      "advanced",
      "Symbolism in a novel means:",
      mcq(
        [
          "the plot summary",
          "objects or events representing deeper ideas",
          "the chapter titles",
          "the author's biography",
        ],
        1,
      ),
      "objects or events representing deeper ideas",
      [
        "Symbols carry abstract meaning — e.g. a broken pot symbolising a broken community.",
      ],
    ),
    q1(
      "kceng2-b-nov-12",
      "advanced",
      "'The author uses the storm to mirror the protagonist's inner turmoil' — this analysis links:",
      mcq(
        [
          "plot and setting only",
          "setting to character/theme",
          "dialogue to climax",
          "title to author",
        ],
        1,
      ),
      "setting to character/theme",
      ["Pathetic fallacy — setting reflects inner state or theme."],
    ),
    bq({
      key: "kceng2-b-nov-13",
      difficulty: "standard",
      prompt:
        "Explain how a novelist might use DIALOGUE to reveal character, with an example.",
      answer: text([
        "dialogue shows character through word choice, tone and what characters say or avoid saying",
        "a boastful character brags; a shy one speaks little — speech reveals personality",
      ]),
      finalAnswer:
        "Dialogue reveals character through vocabulary, tone and speech patterns — what and how a character says things.",
      steps: [
        [
          "Dialogue is direct evidence of personality — observe how characters speak.",
          "Word choice, tone and topics reveal traits.",
          "M1",
        ],
        [
          "Example: a character who interrupts others shows arrogance; one who speaks in proverbs shows wisdom/tradition.",
          "Link technique to character trait.",
          "A1",
        ],
      ],
      notes: ["Accept any valid example linking speech to character."],
    }),
    q1(
      "kceng2-b-nov-14",
      "foundation",
      "The 'resolution' of a novel is:",
      mcq(
        [
          "the middle",
          "the ending where conflicts are settled",
          "the beginning",
          "the climax",
        ],
        1,
      ),
      "the ending where conflicts are settled",
      ["Resolution = how the story's conflicts end."],
    ),
    q1(
      "kceng2-b-nov-15",
      "standard",
      "'Flat' characters differ from 'round' characters because flat characters:",
      mcq(
        [
          "are taller",
          "are one-dimensional and do not change",
          "are always villains",
          "appear in more chapters",
        ],
        1,
      ),
      "are one-dimensional and do not change",
      ["Flat = simple, static; round = complex, dynamic."],
    ),
    q1(
      "kceng2-b-nov-16",
      "standard",
      "The 'rising action' consists of:",
      mcq(
        [
          "events building tension toward the climax",
          "the resolution",
          "the exposition",
          "the author's biography",
        ],
        0,
      ),
      "events building tension toward the climax",
      ["Rising action = complications building to the peak."],
    ),
    q1(
      "kceng2-b-nov-17",
      "advanced",
      "A 'flashback' in a novel is:",
      mcq(
        [
          "a fast scene",
          "a scene set in an earlier time inserted into the narrative",
          "a memory the reader forgets",
          "a chapter summary",
        ],
        1,
      ),
      "a scene set in an earlier time inserted into the narrative",
      ["Flashbacks reveal past events that explain present action."],
    ),
    q1(
      "kceng2-b-nov-18",
      "standard",
      "When writing about a novel's theme, you should:",
      mcq(
        [
          "state it without evidence",
          "support it with examples from the text",
          "ignore the plot",
          "write only one sentence",
        ],
        1,
      ),
      "support it with examples from the text",
      ["Thematic claims need textual evidence."],
    ),
    q1(
      "kceng2-b-nov-19",
      "advanced",
      "'The protagonist's internal conflict mirrors the external conflict of the community' — this shows:",
      mcq(
        [
          "the novel has no plot",
          "personal and social struggles are interlinked",
          "the setting is unimportant",
          "the theme is unclear",
        ],
        1,
      ),
      "personal and social struggles are interlinked",
      ["Linking internal and external conflict deepens thematic meaning."],
    ),
    bq({
      key: "kceng2-b-nov-20",
      difficulty: "advanced",
      prompt:
        "Write ONE sentence analysing how setting contributes to theme in a novel you have studied.",
      answer: text([
        "the [setting] reflects [theme] because [evidence]",
        "the setting of [place/time] mirrors the theme of [idea] through [detail]",
      ]),
      finalAnswer:
        "E.g. 'The crowded, noisy market setting reflects the theme of restless ambition in the novel.'",
      steps: [
        [
          "Name the setting and the theme it supports.",
          "Setting and theme must both be identified.",
          "M1",
        ],
        [
          "Add a specific detail linking them (weather, objects, atmosphere).",
          "Analysis needs evidence, not just assertion.",
          "A1",
        ],
      ],
      notes: ["Accept any coherent setting-theme link with evidence."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 5: Poetry forms                                              */
/* ------------------------------------------------------------------ */

const poetryForms = makeConcept({
  slug: "poetry-forms",
  title: "Poetry forms: sonnet, ode, elegy and more",
  summary:
    "Recognise and analyse fixed poetic forms — sonnet, ode, elegy, haiku, ballad — and their conventions.",
  lesson: {
    objectives: [
      "Identify sonnets, odes, elegies, haiku and ballads",
      "Describe each form's structure, purpose and conventions",
      "Analyse how form shapes meaning in a poem",
    ],
    explanation: [
      "The sonnet is a 14-line poem, traditionally about love. The Italian/Petrarchan sonnet divides into an octave (8 lines, ABBAABBA) presenting a problem and a sestet (6 lines, CDECDE or CDCDCD) resolving it; the English/Shakespearean sonet has three quatrains (ABAB CDCD EFEF) and a couplet (GG) — the couplet often delivers a twist or conclusion.",
      "An ode is a formal, celebratory lyric honouring a person, thing or abstract idea — elevated tone, irregular stanzas. An elegy mourns the dead — solemn, meditative, often moving from grief to consolation (e.g. Gray's 'Elegy Written in a Country Churchyard'). A haiku is Japanese: 5-7-5 syllables, a nature image and a seasonal reference (kigo). A ballad is a narrative song-poem with repetition and a refrain, often tragic or romantic.",
      "Form is meaning: the sonnet's turn (volta) enacts a change of thought; the elegy's solemn stanzas enact mourning; the haiku's brevity forces precision. When analysing, always connect structure to effect.",
    ],
    keyFacts: [
      {
        title: "Sonnet",
        statement:
          "14 lines; Petrarchan = octave + sestet; Shakespearean = 3 quatrains + couplet.",
      },
      {
        title: "Ode",
        statement:
          "Formal celebratory lyric honouring a subject — elevated, often irregular stanzas.",
      },
      {
        title: "Elegy",
        statement:
          "Mournful poem for the dead — grief often resolving into consolation.",
      },
      {
        title: "Haiku",
        statement: "5-7-5 syllables; nature image; seasonal word (kigo).",
      },
      {
        title: "Ballad",
        statement:
          "Narrative song-poem with refrain, often tragic; quatrains with ABCB rhyme.",
      },
    ],
    workedExample: {
      problem:
        "A poem of 14 lines with three quatrains and a final couplet, celebrating love — what form is it?",
      steps: [
        "14 lines + 3 quatrains + couplet = Shakespearean sonnet structure.",
        "The subject (love) fits the sonnet tradition.",
      ],
      answer: "A Shakespearean sonnet.",
    },
    commonMistakes: [
      "Confusing ode (praise) with elegy (mourning)",
      "Forgetting the volta/turn in sonnets",
      "Calling any short poem a haiku without 5-7-5 and a seasonal image",
      "Ignoring how form affects meaning",
    ],
    realLifeLink:
      "Poetic forms survive in song lyrics, greetings cards and memorial services — recognising them deepens appreciation of literature and music.",
  },
  principles: [
    {
      kind: "convention",
      title: "Sonnet structure",
      statement:
        "14 lines; Shakespearean = quatrains + couplet; Petrarchan = octave + sestet.",
    },
    {
      kind: "principle",
      title: "Form serves meaning",
      statement:
        "A poem's structure and conventions shape how its meaning is delivered.",
    },
  ],
  questions: [
    q1(
      "kceng2-b-poe-01",
      "foundation",
      "A sonnet has how many lines?",
      mcq(["10", "12", "14", "16"], 2),
      "14",
      ["Sonnets are always 14 lines."],
    ),
    q1(
      "kceng2-b-poe-02",
      "foundation",
      "An elegy is a poem that:",
      mcq(
        [
          "celebrates life",
          "mourns the dead",
          "tells a joke",
          "describes nature only",
        ],
        1,
      ),
      "mourns the dead",
      ["Elegy = funeral/mourning poem."],
    ),
    q1(
      "kceng2-b-poe-03",
      "foundation",
      "A haiku has how many syllables per line?",
      mcq(["5-7-5", "7-7-7", "5-5-5", "10-10-10"], 0),
      "5-7-5",
      ["Haiku: 5 syllables, 7 syllables, 5 syllables."],
    ),
    q1(
      "kceng2-b-poe-04",
      "foundation",
      "An ode typically:",
      mcq(
        [
          "mourns the dead",
          "praises or honours a subject",
          "tells a story",
          "argues a point",
        ],
        1,
      ),
      "praises or honours a subject",
      ["Ode = formal praise poem."],
    ),
    q1(
      "kceng2-b-poe-05",
      "foundation",
      "A ballad is best described as:",
      mcq(
        [
          "a short poem",
          "a narrative song-poem often with a refrain",
          "a love sonnet",
          "a funeral poem",
        ],
        1,
      ),
      "a narrative song-poem often with a refrain",
      ["Ballads tell stories in song form with repetition."],
    ),
    q1(
      "kceng2-b-poe-06",
      "standard",
      "The 'volta' or 'turn' in a sonnet is:",
      mcq(
        [
          "the title",
          "the shift in thought or argument, often at the couplet",
          "the rhyme scheme",
          "the poet's name",
        ],
        1,
      ),
      "the shift in thought or argument, often at the couplet",
      ["The volta marks a turn in the poem's argument or emotion."],
    ),
    q1(
      "kceng2-b-poe-07",
      "standard",
      "The Shakespearean sonnet structure is:",
      mcq(
        [
          "octave + sestet",
          "three quatrains + couplet",
          "two stanzas of seven lines",
          "one stanza of 14 lines",
        ],
        1,
      ),
      "three quatrains + couplet",
      ["Shakespearean = ABAB CDCD EFEF GG."],
    ),
    q1(
      "kceng2-b-poe-08",
      "standard",
      "The Petrarchan/Italian sonnet divides into:",
      mcq(["couplets", "octave + sestet", "quatrains", "tercets"], 1),
      "octave + sestet",
      ["Petrarchan = 8-line octave (problem) + 6-line sestet (resolution)."],
    ),
    q1(
      "kceng2-b-poe-09",
      "standard",
      "A 'kigo' in a haiku is:",
      mcq(["a rhyme", "a seasonal reference", "a metaphor", "a refrain"], 1),
      "a seasonal reference",
      ["Kigo anchors the haiku in a season — e.g. 'cherry blossoms' = spring."],
    ),
    q1(
      "kceng2-b-poe-10",
      "standard",
      "Elegies often move from:",
      mcq(
        [
          "joy to anger",
          "grief to consolation or acceptance",
          "love to hate",
          "calm to chaos",
        ],
        1,
      ),
      "grief to consolation or acceptance",
      ["Elegiac arc: mourning gradually resolves into peace."],
    ),
    q1(
      "kceng2-b-poe-11",
      "advanced",
      "Why might a poet choose the sonnet form for a poem about timeless love?",
      mcq(
        [
          "sonnets are short",
          "the form's tradition of love poetry and the volta's 'twist' mirror the subject",
          "sonnets are easy to write",
          "it is a coincidence",
        ],
        1,
      ),
      "the form's tradition of love poetry and the volta's 'twist' mirror the subject",
      [
        "Form reinforces meaning — sonnet tradition suits love; volta suits revelation.",
      ],
    ),
    q1(
      "kceng2-b-poe-12",
      "advanced",
      "A poem honouring Mount Kenya's beauty with elevated, irregular stanzas is most likely:",
      mcq(["an elegy", "an ode", "a ballad", "a haiku"], 1),
      "an ode",
      ["Celebratory, elevated praise of a subject = ode."],
    ),
    q1(
      "kceng2-b-poe-13",
      "advanced",
      "'Do not go gentle into that good night' (Dylan Thomas) is an example of:",
      mcq(
        [
          "a haiku",
          "a villanelle used as a plea/elegy for his father",
          "a sonnet",
          "an ode",
        ],
        1,
      ),
      "a villanelle used as a plea/elegy for his father",
      [
        "It is a villanelle — a fixed form with refrains — mourning his dying father.",
      ],
    ),
    bq({
      key: "kceng2-b-poe-14",
      difficulty: "standard",
      prompt:
        "Write a haiku (5-7-5 syllables) about rain in Kenya. Give the syllable count for each line.",
      answer: text([
        "soft rain on tin roofs / the market wakes to green hills / children splash in puddles",
        "5-7-5 syllables with a nature image",
      ]),
      finalAnswer: "A 5-7-5 haiku with a nature image and seasonal hint.",
      steps: [
        [
          "Write three short lines capturing a single nature image.",
          "Haiku = one moment, one image.",
          "M1",
        ],
        ["Count syllables: 5, 7, 5.", "The 5-7-5 pattern is essential.", "A1"],
      ],
      notes: ["Accept any coherent 5-7-5 haiku about nature/rain."],
    }),
    q1(
      "kceng2-b-poe-15",
      "foundation",
      "The rhyme scheme ABBAABBA belongs to which sonnet type?",
      mcq(["Shakespearean", "Petrarchan", "Spensian", "Italian only"], 1),
      "Petrarchan",
      ["Petrarchan octave rhymes ABBAABBA."],
    ),
    q1(
      "kceng2-b-poe-16",
      "standard",
      "A poem that repeats a refrain and tells a tragic story is a:",
      mcq(["sonnet", "ballad", "ode", "elegy"], 1),
      "ballad",
      ["Ballads are narrative songs with refrains, often tragic."],
    ),
    q1(
      "kceng2-b-poe-17",
      "standard",
      "The couplet at the end of a Shakespearean sonnet often:",
      mcq(
        [
          "repeats the first line",
          "delivers a twist, summary or conclusion",
          "is optional",
          "is in a different language",
        ],
        1,
      ),
      "delivers a twist, summary or conclusion",
      ["The final couplet (GG) often resolves or surprises."],
    ),
    q1(
      "kceng2-b-poe-18",
      "advanced",
      "An elegy differs from an ode because an elegy:",
      mcq(
        [
          "is shorter",
          "mourns death rather than praising life",
          "uses no stanzas",
          "is always humorous",
        ],
        1,
      ),
      "mourns death rather than praising life",
      ["Ode = praise; elegy = mourning. Opposite occasions."],
    ),
    q1(
      "kceng2-b-poe-19",
      "standard",
      "Which form is most associated with Japanese poetry?",
      mcq(["sonnet", "haiku", "ballad", "ode"], 1),
      "haiku",
      ["Haiku is the classic Japanese form."],
    ),
    bq({
      key: "kceng2-b-poe-20",
      difficulty: "advanced",
      prompt:
        "Compare the PURPOSE of an ode and an elegy, giving one example of what each might honour.",
      answer: text([
        "ode praises/honours (e.g. the sun, courage); elegy mourns the dead (e.g. a fallen hero)",
        "ode = celebration; elegy = mourning",
      ]),
      finalAnswer:
        "An ode celebrates/praises a subject (e.g. 'Ode to the Sun'); an elegy mourns the dead (e.g. 'Elegy for a Teacher').",
      steps: [
        [
          "Identify each form's occasion: praise vs mourning.",
          "Purpose defines the form.",
          "M1",
        ],
        [
          "Give a fitting subject for each.",
          "Subjects must match the form's purpose.",
          "A1",
        ],
      ],
      notes: [
        "Accept any appropriate celebratory subject for ode and mourned subject for elegy.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 6: Drama analysis                                            */
/* ------------------------------------------------------------------ */

const dramaAnalysis = makeConcept({
  slug: "drama-analysis",
  title: "Drama analysis",
  summary:
    "Analyse plays through plot, character, dialogue, stagecraft and dramatic techniques like soliloquy, aside and climax.",
  lesson: {
    objectives: [
      "Describe dramatic structure: acts, scenes, rising action, climax",
      "Identify dramatic techniques: soliloquy, aside, monologue, foreshadowing",
      "Analyse dialogue and stage directions for meaning",
    ],
    explanation: [
      "A play is divided into acts (major divisions) and scenes (subdivisions). Dramatic structure parallels narrative: exposition, rising action, climax, falling action, resolution — but performed live. Conflict drives drama: man vs man, man vs self, man vs society, man vs nature/supernatural.",
      "Dramatic techniques include: soliloquy (a character speaks thoughts aloud alone on stage — e.g. Hamlet's 'To be or not to be'), aside (brief remark to the audience the other characters cannot hear), monologue (long speech to other characters or audience), foreshadowing (hints of coming events), flashback, and dramatic irony (audience knows more than characters). Stage directions (in italics or brackets) tell actors about movement, tone and setting — they are part of the text's meaning.",
      "Dialogue in drama must reveal character AND advance action — it is economical. When analysing, consider subtext (what is meant vs what is said), power dynamics between speakers, and pauses/silences as meaning. Ask: why did the playwright choose this moment for this speech?",
    ],
    keyFacts: [
      {
        title: "Structure",
        statement:
          "Acts → scenes; exposition, rising action, climax, falling action, resolution.",
      },
      {
        title: "Conflict types",
        statement:
          "Man vs man, man vs self, man vs society, man vs nature/supernatural.",
      },
      {
        title: "Key techniques",
        statement:
          "Soliloquy (alone), aside (to audience), monologue, foreshadowing, dramatic irony.",
      },
      {
        title: "Stage directions",
        statement:
          "Instructions for actors — movement, tone, setting — part of the text.",
      },
    ],
    workedExample: {
      problem:
        "In Hamlet, the line 'To be or not to be' is spoken alone on stage. What technique is this?",
      steps: [
        "The character speaks inner thoughts aloud while alone.",
        "This is a soliloquy.",
      ],
      answer: "Soliloquy.",
    },
    commonMistakes: [
      "Confusing soliloquy (alone) with monologue (to others/audience)",
      "Ignoring stage directions as part of meaning",
      "Missing dramatic irony",
      "Treating dialogue as just 'talk' without subtext",
    ],
    realLifeLink:
      "Drama analysis sharpens critical thinking — KCSE literature papers test soliloquies, conflicts and stagecraft in prescribed plays.",
  },
  principles: [
    {
      kind: "definition",
      title: "Soliloquy",
      statement:
        "A speech spoken alone on stage revealing a character's inner thoughts.",
    },
    {
      kind: "principle",
      title: "Dialogue = action",
      statement:
        "In drama, every speech must reveal character and/or advance the plot.",
    },
  ],
  questions: [
    q1(
      "kceng2-b-drama-01",
      "foundation",
      "A play is divided into:",
      mcq(["chapters", "acts and scenes", "verses", "paragraphs"], 1),
      "acts and scenes",
      ["Acts are major divisions; scenes subdivide them."],
    ),
    q1(
      "kceng2-b-drama-02",
      "foundation",
      "A soliloquy is:",
      mcq(
        [
          "a speech to the audience",
          "a character speaking thoughts aloud while alone",
          "a song",
          "a stage direction",
        ],
        1,
      ),
      "a character speaking thoughts aloud while alone",
      ["Soliloquy = alone on stage, revealing inner thoughts."],
    ),
    q1(
      "kceng2-b-drama-03",
      "foundation",
      "An 'aside' in drama is:",
      mcq(
        [
          "a long speech",
          "a brief remark to the audience others cannot hear",
          "a stage direction",
          "a soliloquy",
        ],
        1,
      ),
      "a brief remark to the audience others cannot hear",
      ["Asides create dramatic irony — audience hears, characters don't."],
    ),
    q1(
      "kceng2-b-drama-04",
      "foundation",
      "The 'climax' of a play is:",
      mcq(
        [
          "the first scene",
          "the point of highest tension/turning point",
          "the curtain call",
          "the exposition",
        ],
        1,
      ),
      "the point of highest tension/turning point",
      ["Climax = peak conflict where fate turns."],
    ),
    q1(
      "kceng2-b-drama-05",
      "standard",
      "'Man vs self' conflict means:",
      mcq(
        [
          "a fight between two people",
          "a character's internal struggle",
          "a battle with nature",
          "conflict with society",
        ],
        1,
      ),
      "a character's internal struggle",
      ["Internal conflict = doubts, desires, guilt within one character."],
    ),
    q1(
      "kceng2-b-drama-06",
      "standard",
      "Foreshadowing in a play:",
      mcq(
        [
          "reveals the ending early",
          "hints at future events",
          "summarises the plot",
          "lists characters",
        ],
        1,
      ),
      "hints at future events",
      ["Foreshadowing plants clues about what will happen."],
    ),
    q1(
      "kceng2-b-drama-07",
      "standard",
      "Stage directions are important because they:",
      mcq(
        [
          "are optional",
          "tell actors about movement, tone and setting",
          "are only for directors",
          "replace dialogue",
        ],
        1,
      ),
      "tell actors about movement, tone and setting",
      ["Stage directions are part of the text's meaning."],
    ),
    q1(
      "kceng2-b-drama-08",
      "standard",
      "A monologue differs from a soliloquy because a monologue:",
      mcq(
        [
          "is always sad",
          "is spoken to other characters or the audience, not alone",
          "is shorter",
          "has no audience",
        ],
        1,
      ),
      "is spoken to other characters or the audience, not alone",
      ["Soliloquy = alone; monologue = addressed to others/audience."],
    ),
    q1(
      "kceng2-b-drama-09",
      "standard",
      "'Dramatic irony' in a play means:",
      mcq(
        [
          "the audience laughs",
          "the audience knows something the characters do not",
          "the ending is happy",
          "the dialogue is funny",
        ],
        1,
      ),
      "the audience knows something the characters do not",
      ["Dramatic irony builds tension through superior audience knowledge."],
    ),
    q1(
      "kceng2-b-drama-10",
      "advanced",
      "Subtext in drama refers to:",
      mcq(
        [
          "the stage setting",
          "what is meant beneath what is literally said",
          "the play's title",
          "the actors' costumes",
        ],
        1,
      ),
      "what is meant beneath what is literally said",
      ["Characters often say one thing but mean another."],
    ),
    q1(
      "kceng2-b-drama-11",
      "advanced",
      "A character who speaks in proverbs and formal language is likely:",
      mcq(
        [
          "young and foolish",
          "wise, traditional or elder-like",
          "angry",
          "a villain",
        ],
        1,
      ),
      "wise, traditional or elder-like",
      ["Speech patterns reveal character — proverbs suggest wisdom/age."],
    ),
    q1(
      "kceng2-b-drama-12",
      "advanced",
      "Why does a playwright use an aside?",
      mcq(
        [
          "to fill time",
          "to let the audience know a character's true thoughts/feelings",
          "to end the play",
          "to introduce new characters",
        ],
        1,
      ),
      "to let the audience know a character's true thoughts/feelings",
      ["Asides create dramatic irony and reveal hidden motives."],
    ),
    bq({
      key: "kceng2-b-drama-13",
      difficulty: "standard",
      prompt:
        "A character says 'I'm fine' while trembling and avoiding eye contact. Explain what this reveals using the concept of subtext.",
      answer: text([
        "the words say 'fine' but the actions show distress — the subtext contradicts the literal meaning",
        "subtext = hidden true feeling beneath surface words",
      ]),
      finalAnswer:
        "The subtext — trembling, avoiding eye contact — reveals the character is NOT fine; the words mask true feelings.",
      steps: [
        [
          "Identify the gap between words ('I'm fine') and behaviour (trembling).",
          "Subtext is meaning beneath literal speech.",
          "M1",
        ],
        [
          "Conclude the character is hiding distress — action contradicts words.",
          "Non-verbal cues reveal true state.",
          "A1",
        ],
      ],
      notes: [
        "Accept 'lying', 'pretending', 'concealing fear' as interpretations.",
      ],
    }),
    q1(
      "kceng2-b-drama-14",
      "foundation",
      "The 'exposition' of a play establishes:",
      mcq(
        [
          "the climax",
          "characters, setting and situation",
          "the ending",
          "the theme only",
        ],
        1,
      ),
      "characters, setting and situation",
      ["Exposition sets up who, where and what."],
    ),
    q1(
      "kceng2-b-drama-15",
      "standard",
      "In 'Antigone', the conflict between Antigone and Creon is best described as:",
      mcq(
        [
          "man vs nature",
          "man vs man / individual vs authority",
          "man vs self",
          "man vs supernatural",
        ],
        1,
      ),
      "man vs man / individual vs authority",
      ["Antigone vs Creon = individual conscience vs state authority."],
    ),
    q1(
      "kceng2-b-drama-16",
      "standard",
      "A 'flashback' in drama:",
      mcq(
        [
          "speeds up time",
          "inserts a scene from an earlier time",
          "ends the play",
          "introduces music",
        ],
        1,
      ),
      "inserts a scene from an earlier time",
      ["Flashbacks reveal past events within the performance."],
    ),
    q1(
      "kceng2-b-drama-17",
      "advanced",
      "'Power dynamics' in dialogue refers to:",
      mcq(
        [
          "electricity on stage",
          "who controls the conversation and how",
          "loud voices",
          "stage lighting",
        ],
        1,
      ),
      "who controls the conversation and how",
      ["Analyse who dominates, interrupts, or submits in dialogue."],
    ),
    q1(
      "kceng2-b-drama-18",
      "standard",
      "The 'falling action' follows:",
      mcq(
        ["the exposition", "the climax", "the prologue", "the intermission"],
        1,
      ),
      "the climax",
      ["After the peak, consequences unfold toward resolution."],
    ),
    q1(
      "kceng2-b-drama-19",
      "advanced",
      "A pause or silence in dialogue can:",
      mcq(
        [
          "mean nothing",
          "create tension, show hesitation or emphasise meaning",
          "end the scene",
          "introduce comedy",
        ],
        1,
      ),
      "create tension, show hesitation or emphasise meaning",
      ["Silence is meaningful in drama — it speaks."],
    ),
    bq({
      key: "kceng2-b-drama-20",
      difficulty: "advanced",
      prompt:
        "Explain how a playwright might use DIALOGUE to advance the plot while revealing character.",
      answer: text([
        "dialogue does double duty — it moves the action forward AND shows personality through word choice, tone and subtext",
        "every speech reveals character while pushing the story",
      ]),
      finalAnswer:
        "Effective dramatic dialogue simultaneously advances plot and characterises — through what is said, how it is said, and what is left unsaid.",
      steps: [
        [
          "Identify that drama dialogue must do work — it cannot be idle chat.",
          "Economy is essential in performance.",
          "M1",
        ],
        [
          "Explain the dual function: action + character revelation.",
          "Word choice, interruptions and subtext carry both.",
          "A1",
        ],
      ],
      notes: [
        "Accept examples like arguments revealing conflict or evasive answers showing guilt.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 7: Advanced comprehension                                    */
/* ------------------------------------------------------------------ */

const advancedComprehension = makeConcept({
  slug: "advanced-comprehension",
  title: "Advanced comprehension strategies",
  summary:
    "Apply skimming, scanning, reference resolution and inference to answer complex comprehension questions accurately.",
  lesson: {
    objectives: [
      "Use skimming and scanning for different question types",
      "Resolve pronoun references and implied meanings",
      "Answer inference and 'read between the lines' questions",
    ],
    explanation: [
      "Skimming means reading quickly for the main idea — useful for gist questions and summaries. Scanning means searching for specific details — names, dates, numbers — without reading every word. Most comprehension sets need both: skim first for orientation, then scan for details.",
      "Reference questions ask what a pronoun or phrase refers to ('it', 'this', 'the former'). Trace the noun back to its antecedent — the nearest sensible noun. Inference questions require reading between the lines: 'Kamau rarely spoke but his answers were brilliant' implies he is intelligent but shy. Look for evidence — never guess.",
      "Vocabulary-in-context questions ask for the meaning of a word AS USED in the passage — do not rely on dictionary definitions alone. Tone questions ask the writer's attitude; purpose questions ask WHY the passage was written. Always quote or paraphrase the line that supports your answer.",
    ],
    keyFacts: [
      {
        title: "Skim vs scan",
        statement:
          "Skim = main idea fast; scan = find specific details quickly.",
      },
      {
        title: "Reference resolution",
        statement: "Trace pronouns/phrases back to their antecedent noun.",
      },
      {
        title: "Inference",
        statement: "Read between lines using textual evidence — never guess.",
      },
      {
        title: "Context meaning",
        statement: "Words mean what the passage context makes them mean.",
      },
    ],
    workedExample: {
      problem:
        "Read: 'The drought had lasted three seasons. Rivers ran dry and the land cracked.' What does 'ran dry' suggest?",
      steps: [
        "Context: drought, three seasons — extreme dryness.",
        "'Ran dry' = became empty of water — literal here, emphasising severity.",
      ],
      answer: "The rivers completely lost their water due to the drought.",
    },
    commonMistakes: [
      "Answering from personal knowledge instead of the passage",
      "Choosing a dictionary meaning that doesn't fit the context",
      "Guessing inference answers without evidence",
      "Losing time by reading every word when scanning suffices",
    ],
    realLifeLink:
      "These skills transfer to exams, research, news reading and any situation requiring quick, accurate information extraction.",
  },
  principles: [
    {
      kind: "principle",
      title: "Evidence rule",
      statement: "Every comprehension answer must be supported by the passage.",
    },
    {
      kind: "principle",
      title: "Context over dictionary",
      statement: "Word meaning in a passage is determined by context.",
    },
  ],
  questions: [
    q1(
      "kceng2-b-comp-01",
      "foundation",
      "Skimming a passage means:",
      mcq(
        [
          "reading every word",
          "reading quickly for the main idea",
          "counting words",
          "translating",
        ],
        1,
      ),
      "reading quickly for the main idea",
      ["Skim = fast read for gist."],
    ),
    q1(
      "kceng2-b-comp-02",
      "foundation",
      "Scanning a passage means:",
      mcq(
        [
          "reading for pleasure",
          "searching for specific information",
          "summarising",
          "skipping",
        ],
        1,
      ),
      "searching for specific information",
      ["Scan = locate names, dates, numbers quickly."],
    ),
    q1(
      "kceng2-b-comp-03",
      "foundation",
      "In 'Wanjiru sells vegetables at the market. She earns enough for school fees.', what does 'She' refer to?",
      mcq(["the market", "Wanjiru", "the vegetables", "the school"], 1),
      "Wanjiru",
      ["'She' refers back to Wanjiru — the only female noun."],
    ),
    q1(
      "kceng2-b-comp-04",
      "foundation",
      "The main idea of a passage is:",
      mcq(
        [
          "the first sentence",
          "what the whole passage is mostly about",
          "the longest word",
          "the title only",
        ],
        1,
      ),
      "what the whole passage is mostly about",
      ["Main idea covers the entire text."],
    ),
    q1(
      "kceng2-b-comp-05",
      "standard",
      "Read: 'Kamau rarely spoke in class, but his answers were always brilliant.' We can infer Kamau is:",
      mcq(["stupid", "intelligent but quiet", "rude", "absent"], 1),
      "intelligent but quiet",
      ["'Rarely spoke' = quiet; 'brilliant answers' = intelligent."],
    ),
    q1(
      "kceng2-b-comp-06",
      "standard",
      "A 'vocabulary in context' question requires you to:",
      mcq(
        [
          "give the dictionary definition",
          "explain the word's meaning as used in the passage",
          "spell the word",
          "translate it",
        ],
        1,
      ),
      "explain the word's meaning as used in the passage",
      ["Context determines meaning — use surrounding words."],
    ),
    q1(
      "kceng2-b-comp-07",
      "standard",
      "Read: 'The minister announced the new fees with a stern face, while parents murmured in disapproval.' The tone is:",
      mcq(["joyful", "stern/authoritative", "playful", "confused"], 1),
      "stern/authoritative",
      ["'Stern face' and parents' disapproval suggest a firm, serious tone."],
    ),
    q1(
      "kceng2-b-comp-08",
      "standard",
      "The purpose of a passage describing a new hospital might be to:",
      mcq(
        [
          "entertain",
          "inform about a development",
          "argue against hospitals",
          "sell medicine",
        ],
        1,
      ),
      "inform about a development",
      ["Purpose = why the writer wrote it — here, to inform."],
    ),
    q1(
      "kceng2-b-comp-09",
      "standard",
      "In 'The old man walked with a stick. He was nearly eighty.', 'He' refers to:",
      mcq(["the stick", "the old man", "eighty", "the walker"], 1),
      "the old man",
      ["'He' = the old man; 'eighty' is his age."],
    ),
    q1(
      "kceng2-b-comp-10",
      "advanced",
      "Read: 'The new policy was announced with great fanfare, yet three months later most schools had not received the funds.' The writer implies:",
      mcq(
        [
          "the policy worked perfectly",
          "there is a gap between announcement and delivery",
          "schools refused the money",
          "the fanfare was excessive",
        ],
        1,
      ),
      "there is a gap between announcement and delivery",
      [
        "'Yet' signals contrast — announced enthusiastically but poorly implemented.",
      ],
    ),
    q1(
      "kceng2-b-comp-11",
      "advanced",
      "Read: 'Unlike his brother, who was loud and restless, Daniel sat quietly, observing everything.' The contrast reveals Daniel is:",
      mcq(["lazy", "observant and calm", "unhappy", "shy to a fault"], 1),
      "observant and calm",
      [
        "'Unlike' sets Daniel's quiet observation against the brother's restlessness.",
      ],
    ),
    q1(
      "kceng2-b-comp-12",
      "advanced",
      "Read: 'The drought had lasted three seasons. The rivers were dry cracks in the sun-baked earth.' The phrase 'sun-baked' suggests:",
      mcq(
        [
          "cool shade",
          "intense heat and dryness",
          "fertile soil",
          "night time",
        ],
        1,
      ),
      "intense heat and dryness",
      ["'Baked' implies extreme heat — reinforced by drought context."],
    ),
    bq({
      key: "kceng2-b-comp-13",
      difficulty: "standard",
      prompt:
        "Read the passage and answer: 'Mwangi opened the letter with trembling hands. His face went pale as he read, and by the end he folded it carefully and sat in silence for a long time.' What can you infer about the letter's contents?",
      answer: text([
        "the letter contains bad/shocking news that distresses him",
        "something upsetting — given his reaction",
      ]),
      finalAnswer:
        "The letter likely contains bad or shocking news that deeply disturbs Mwangi.",
      steps: [
        [
          "Observe physical reactions: trembling, pale face, silence.",
          "Body language signals strong emotion.",
          "M1",
        ],
        [
          "Infer the cause: news bad enough to cause this reaction.",
          "Inference must be grounded in evidence.",
          "A1",
        ],
      ],
      notes: [
        "Accept 'bad news', 'distressing news', 'a shock' — any distress inference.",
      ],
    }),
    q1(
      "kceng2-b-comp-14",
      "foundation",
      "A supporting detail in a passage is:",
      mcq(
        [
          "the main idea",
          "a fact or example backing up the main idea",
          "the title",
          "the author's name",
        ],
        1,
      ),
      "a fact or example backing up the main idea",
      ["Details support; the main idea is the core point."],
    ),
    q1(
      "kceng2-b-comp-15",
      "standard",
      "When a question asks 'According to the passage...', your answer must:",
      mcq(
        [
          "use your own knowledge",
          "be found in or directly supported by the passage",
          "be an opinion",
          "be longer than the passage",
        ],
        1,
      ),
      "be found in or directly supported by the passage",
      ["'According to' signals evidence-based answering."],
    ),
    q1(
      "kceng2-b-comp-16",
      "advanced",
      "Read: 'The headteacher praised the students' discipline but warned that laziness would not be tolerated.' The writer's attitude is:",
      mcq(["fully angry", "approving but firm", "indifferent", "sarcastic"], 1),
      "approving but firm",
      ["'Praised' = approval; 'warned' = firmness."],
    ),
    q1(
      "kceng2-b-comp-17",
      "standard",
      "The best strategy for a passage you don't fully understand is to:",
      mcq(
        [
          "guess quickly",
          "re-read the relevant sentences slowly",
          "skip it entirely",
          "answer in your own words only",
        ],
        1,
      ),
      "re-read the relevant sentences slowly",
      ["Slow reading of key sentences beats guessing."],
    ),
    q1(
      "kceng2-b-comp-18",
      "advanced",
      "Read: 'The villagers gathered under the fig tree at dusk while the storyteller wove tales of ancestors and tricksters.' The phrase 'woven tales' suggests stories that:",
      mcq(
        [
          "are lies",
          "are intricate and interconnected",
          "are short",
          "are boring",
        ],
        1,
      ),
      "are intricate and interconnected",
      ["'Woven' implies careful, interlaced construction — rich storytelling."],
    ),
    q1(
      "kceng2-b-comp-19",
      "foundation",
      "A 'literal' comprehension question asks you to:",
      mcq(
        [
          "infer meaning",
          "find information stated directly in the passage",
          "give your opinion",
          "summarise",
        ],
        1,
      ),
      "find information stated directly in the passage",
      ["Literal = exactly what the text says."],
    ),
    bq({
      key: "kceng2-b-comp-20",
      difficulty: "advanced",
      prompt:
        "Read: 'Amina had always been the top student, but this term she found herself struggling to keep up. Her friends noticed she looked tired and distracted.' Give TWO pieces of evidence suggesting something is troubling Amina.",
      answer: text([
        "she is struggling to keep up; she looks tired and distracted",
        "struggling academically and showing physical signs of fatigue",
      ]),
      finalAnswer:
        "Evidence: she is 'struggling to keep up' and 'looked tired and distracted' — signs of distress or an underlying problem.",
      steps: [
        [
          "Find direct evidence: 'struggling to keep up' and 'tired and distracted'.",
          "Quote or paraphrase the text.",
          "M1",
        ],
        [
          "Two distinct signs suggest she is troubled by something.",
          "Both academic and physical symptoms point the same way.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid evidence points from the passage."],
    }),
  ],
});

export const kcseEngF2ExpandB: StrandSeed[] = [
  {
    slug: "writing-and-comprehension-expanded",
    title: "Writing and Comprehension (Expanded)",
    subStrands: [
      {
        slug: "precis-writing",
        title: "Précis writing",
        description:
          "Writing faithful one-third-length summaries preserving meaning and order.",
        concepts: [precisWriting],
      },
      {
        slug: "report-and-speech",
        title: "Formal reports and speeches",
        description:
          "Deeper report structure, speech techniques and register control.",
        concepts: [reportSpeechDeep],
      },
      {
        slug: "advanced-comprehension",
        title: "Advanced comprehension",
        description:
          "Skimming, scanning, reference resolution and inference strategies.",
        concepts: [advancedComprehension],
      },
    ],
  },
  {
    slug: "literature-expanded",
    title: "Literature (Expanded)",
    subStrands: [
      {
        slug: "literary-devices-deep",
        title: "Literary devices deep",
        description: "Irony, satire, imagery, tone and mood analysis.",
        concepts: [literaryDevicesDeep],
      },
      {
        slug: "novel-study",
        title: "Novel study",
        description: "Character, theme, setting and plot structure analysis.",
        concepts: [novelStudy],
      },
      {
        slug: "poetry-forms",
        title: "Poetry forms",
        description:
          "Sonnet, ode, elegy, haiku and ballad conventions and analysis.",
        concepts: [poetryForms],
      },
      {
        slug: "drama-analysis",
        title: "Drama analysis",
        description:
          "Play structure, soliloquy, aside, conflict and stagecraft.",
        concepts: [dramaAnalysis],
      },
    ],
  },
];
