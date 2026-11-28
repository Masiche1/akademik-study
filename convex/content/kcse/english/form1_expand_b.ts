import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, passage, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 English — expansion B.
 * Covers formal letter writing, narrative craft, poetry analysis,
 * drama elements, prose/novel reading skills, speech writing,
 * summary writing, article writing, essay writing and a deeper
 * look at oral literature. */

const formalLetter = makeConcept({
  slug: "formal-letter-writing",
  title: "Formal letter writing",
  summary:
    "Write formal letters with correct layout, register and closing for official and professional purposes.",
  lesson: {
    objectives: [
      "Distinguish formal from informal letters and choose appropriate language",
      "Lay out a formal letter correctly with addresses, date, subject and reference",
      "Write clear openings, bodies and closings for different formal purposes",
    ],
    explanation: [
      "A formal letter is written to people in official positions — headteachers, company managers, government officers, editors. It uses polite, impersonal language ('I am writing to...', 'I would like to...'), never slang or contractions like 'I'm' or 'can't'.",
      "The layout is: your address and date at the top right; the recipient's address on the left below; the subject line (e.g. 'APPLICATION FOR THE POST OF...'); the salutation ('Dear Sir/Madam' if the name is unknown, 'Dear Mr Kamau' if known); body paragraphs; the closing ('Yours faithfully' when the name is unknown, 'Yours sincerely' when known); then your name and signature.",
      "Formal letters serve many purposes: applying for a job or course, making an enquiry, complaining, inviting an official guest, or requesting information. The body should state the purpose clearly in the first paragraph, give supporting details in order, and end politely. Every instruction in an exam prompt must be addressed.",
    ],
    keyFacts: [
      {
        title: "Formal layout",
        statement:
          "Writer's address + date → recipient's address → subject → salutation → body → closing → name.",
      },
      {
        title: "Salutation and closing",
        statement:
          "Unknown name: 'Dear Sir/Madam' + 'Yours faithfully'; known name: 'Dear Mr Kamau' + 'Yours sincerely'.",
      },
      {
        title: "Register",
        statement:
          "Polite and impersonal: 'I am writing to apply', 'I would be grateful', never contractions or slang.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct closing for a formal letter where the recipient's name is unknown.",
      steps: [
        "Unknown recipient name means the salutation is 'Dear Sir/Madam'.",
        "This pairs with 'Yours faithfully'.",
        "'Yours sincerely' is used only when the name is known.",
      ],
      answer: "Yours faithfully",
    },
    commonMistakes: [
      "Using 'Dear friend' or 'Your friend' in a formal letter",
      "Mismatching salutation and closing: 'Dear Sir' with 'Yours sincerely'",
      "Forgetting the subject line or the date",
      "Using contractions and casual language in a formal context",
    ],
    realLifeLink:
      "Formal letters are required for job applications, school applications, complaints and official enquiries — a key composition skill in KCSE English Paper 1.",
  },
  principles: [
    {
      kind: "convention",
      title: "Formal letter layout",
      statement:
        "Addresses top, subject line, formal salutation, body paragraphs, matched closing and signature.",
    },
    {
      kind: "principle",
      title: "Register matching",
      statement:
        "The language of a letter must match its audience: formal for officials, informal for friends and family.",
    },
  ],
  questions: [
    q1(
      "kceng-b-letter-01",
      "foundation",
      "A formal letter is written to:",
      mcq(
        [
          "a close friend",
          "a person in an official position",
          "your cousin",
          "a neighbour you know well",
        ],
        1,
      ),
      "a person in an official position",
      [
        "Formal letters go to officials: headteachers, managers, government officers.",
      ],
    ),
    q1(
      "kceng-b-letter-02",
      "foundation",
      "Which is the correct salutation for a formal letter to an unknown recipient?",
      mcq(
        [
          "Dear friend",
          "Dear Sir/Madam",
          "Hi there",
          "To whom it may concern mostly",
        ],
        1,
      ),
      "Dear Sir/Madam",
      [
        "'Dear Sir/Madam' is the standard formal salutation when the name is unknown.",
      ],
    ),
    q1(
      "kceng-b-letter-03",
      "foundation",
      "The correct closing for a letter beginning 'Dear Sir/Madam' is:",
      mcq(["Yours sincerely", "Your friend", "Love", "Yours faithfully"], 3),
      "Yours faithfully",
      [
        "Unknown recipient → 'Yours faithfully'; known name → 'Yours sincerely'.",
      ],
    ),
    q1(
      "kceng-b-letter-04",
      "foundation",
      "Which language is appropriate for a formal letter?",
      mcq(
        [
          "I'm writing coz I need the job, lol",
          "I am writing to apply for the advertised position.",
          "Hey boss, gimme the job!",
          "Wassup? I want work.",
        ],
        1,
      ),
      "I am writing to apply for the advertised position.",
      [
        "Formal letters use complete, polite sentences without contractions or slang.",
      ],
    ),
    q1(
      "kceng-b-letter-05",
      "standard",
      "Which is the correct order of parts in a formal letter?",
      mcq(
        [
          "Body, salutation, address, subject, closing",
          "Address and date, recipient's address, subject, salutation, body, closing, name",
          "Salutation, address, body, subject, date",
          "Subject, body, address, closing, salutation",
        ],
        1,
      ),
      "Address and date, recipient's address, subject, salutation, body, closing, name",
      ["This is the standard formal letter layout."],
    ),
    q1(
      "kceng-b-letter-06",
      "foundation",
      "A subject line in a formal letter should:",
      mcq(
        [
          "be a full paragraph",
          "briefly state the purpose of the letter",
          "include the writer's age",
          "be written in capital letters only",
        ],
        1,
      ),
      "briefly state the purpose of the letter",
      ["The subject tells the reader what the letter is about at a glance."],
    ),
    q1(
      "kceng-b-letter-07",
      "standard",
      "Choose the best opening paragraph for a letter applying for a teaching course.",
      mcq(
        [
          "I want to do teaching because I like children.",
          "I am writing to apply for admission to the Diploma in Education programme advertised in the Daily Nation of 5 May.",
          "Teach me please, I need school.",
          "I saw your ad and I am interested maybe.",
        ],
        1,
      ),
      "I am writing to apply for admission to the Diploma in Education programme advertised in the Daily Nation of 5 May.",
      [
        "The opening states the purpose clearly, formally, and gives specific details (course, source, date).",
      ],
    ),
    q1(
      "kceng-b-letter-08",
      "standard",
      "Which closing matches the salutation 'Dear Mr Otieno'?",
      mcq(
        ["Yours faithfully", "Your friend", "Yours sincerely", "Love always"],
        2,
      ),
      "Yours sincerely",
      ["A named recipient pairs with 'Yours sincerely'."],
    ),
    q1(
      "kceng-b-letter-09",
      "standard",
      "A letter of complaint to a company should be written in:",
      mcq(
        [
          "a joking tone",
          "a calm but firm formal tone",
          "text-message language",
          "poetry",
        ],
        1,
      ),
      "a calm but firm formal tone",
      [
        "Complaints stay polite but state the problem and the desired solution clearly.",
      ],
    ),
    bq({
      key: "kceng-b-letter-10",
      difficulty: "standard",
      prompt:
        "Write the salutation and subject line for a formal letter to the headteacher requesting permission to form a debating club.",
      answer: text([
        "Dear Sir/Madam, Subject: Request to Form a Debating Club",
        "Dear Headteacher, Subject: Permission to Form a Debating Club",
      ]),
      finalAnswer:
        "Salutation: 'Dear Sir/Madam' or 'Dear Headteacher'; Subject: 'Request to Form a Debating Club'.",
      steps: [
        [
          "The salutation must be formal: 'Dear Sir/Madam' (unknown name) or 'Dear Headteacher'.",
          "Match the formal register of the letter.",
          "M1",
        ],
        [
          "The subject line briefly states the purpose: requesting permission for the club.",
          "It tells the reader what the letter concerns.",
          "A1",
        ],
      ],
      notes: [
        "Accept 'Dear Madam/Sir' variants and reasonable subject phrasing.",
      ],
    }),
    q1(
      "kceng-b-letter-11",
      "advanced",
      "Which feature is WRONG in this formal letter extract? 'Dear Auntie, I am writing coz the hotel was terrible lol. Your nephew, Kamau'",
      mcq(
        [
          "The subject line is missing",
          "It uses informal language ('coz', 'lol') and an informal salutation",
          "The date is missing",
          "The closing is wrong",
        ],
        1,
      ),
      "It uses informal language ('coz', 'lol') and an informal salutation",
      [
        "'Dear Auntie' and slang are informal — wrong register for a formal letter.",
      ],
    ),
    q1(
      "kceng-b-letter-12",
      "standard",
      "In a formal letter, 'I would be grateful if you could...' is used to:",
      mcq(
        [
          "demand something angrily",
          "make a polite request",
          "apologise for a mistake",
          "end the letter",
        ],
        1,
      ),
      "make a polite request",
      [
        "'I would be grateful' is a polite formula for making requests in formal letters.",
      ],
    ),
    q1(
      "kceng-b-letter-13",
      "foundation",
      "The body of a formal letter should be organised into:",
      mcq(
        [
          "one very long paragraph",
          "clear paragraphs each developing one point",
          "random lines",
          "poetry verses",
        ],
        1,
      ),
      "clear paragraphs each developing one point",
      [
        "Each paragraph covers one aspect — purpose, details, request, closing.",
      ],
    ),
    bq({
      key: "kceng-b-letter-14",
      difficulty: "advanced",
      prompt:
        "A student writes to a hotel manager complaining that the room was not cleaned and the food was cold. Identify TWO things wrong with this opening: 'Hi, your hotel is the worst ever, fix it ASAP!!!'",
      answer: text([
        "Informal greeting 'Hi' and slang/angry tone ('worst ever', 'ASAP', exclamation marks)",
        "Not polite/formal, no salutation or subject, demands without courtesy",
      ]),
      finalAnswer:
        "The opening is informal and rude: 'Hi' is casual, the tone is angry and slangy, and it demands rather than requests politely.",
      steps: [
        [
          "Formal letters need a proper salutation ('Dear Sir/Madam') and polite language.",
          "'Hi' and exclamation marks are too casual.",
          "M1",
        ],
        [
          "Complaints should state facts calmly and make a reasonable request, not attack.",
          "Tone must be firm but courteous.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid criticisms of register/tone."],
    }),
    q1(
      "kceng-b-letter-15",
      "foundation",
      "In a formal letter, the writer's address and date are placed:",
      mcq(
        ["bottom left", "top right", "bottom right", "centre of the page"],
        1,
      ),
      "top right",
      ["The writer's address and date go at the top right of a formal letter."],
    ),
  ],
});

const narrativeWriting = makeConcept({
  slug: "narrative-writing-craft",
  title: "Narrative writing craft",
  summary:
    "Write engaging stories using character, setting, plot, point of view, dialogue and description.",
  lesson: {
    objectives: [
      "Develop characters, setting and plot in a story",
      "Choose and maintain a consistent point of view and tense",
      "Use dialogue and descriptive detail effectively",
    ],
    explanation: [
      "A narrative tells a story with characters, a setting and a plot. Strong stories develop characters through actions, speech and description; establish a vivid setting; and build a plot with rising tension leading to a resolution. The orientation introduces who, where and when; the complication develops the problem; the resolution shows the outcome.",
      "Point of view matters: first person ('I') gives a personal, intimate feel; third person ('he/she/they') gives a wider view. Keep it consistent — do not switch from 'I' to 'she' mid-story. Tense should also stay consistent, usually past tense for stories.",
      "Dialogue brings characters to life: 'Where are you going?' she asked. Punctuate it correctly — capital inside the quotes, end mark inside, reporting clause outside. Description appeals to the senses: sight, sound, smell, touch, taste. Show feelings through actions rather than just stating them — 'Her hands trembled' shows fear better than 'She was afraid.'",
    ],
    keyFacts: [
      {
        title: "Story elements",
        statement:
          "Character, setting, plot (orientation, complication, resolution), dialogue, description.",
      },
      {
        title: "Point of view",
        statement:
          "First person = 'I'; third person = 'he/she/they'. Choose one and stay consistent.",
      },
      {
        title: "Showing vs telling",
        statement:
          "Show emotions through actions and senses ('hands shook') instead of stating them ('was scared').",
      },
    ],
    workedExample: {
      problem:
        "Improve this telling sentence into showing: 'She was very nervous about the exam.'",
      steps: [
        "Replace the stated emotion with a physical detail.",
        "Example: 'Her hands trembled as she opened the exam paper.'",
        "This shows nervousness through action.",
      ],
      answer: "Her hands trembled as she opened the exam paper.",
    },
    commonMistakes: [
      "Switching point of view or tense mid-story",
      "Telling emotions instead of showing them through action",
      "Weak dialogue with no punctuation or realistic speech",
      "No clear problem or resolution — the story just stops",
    ],
    realLifeLink:
      "Story writing is a compulsory KCSE composition type; the same skills power novel writing, scripts and personal narratives.",
  },
  principles: [
    {
      kind: "principle",
      title: "Consistency",
      statement:
        "Maintain a single point of view and tense throughout a narrative.",
    },
    {
      kind: "principle",
      title: "Show don't tell",
      statement:
        "Reveal character and emotion through actions, dialogue and sensory detail rather than direct statements.",
    },
  ],
  questions: [
    q1(
      "kceng-b-story-01",
      "foundation",
      "The three essential elements of a story are:",
      mcq(
        [
          "title, author, publisher",
          "characters, setting, plot",
          "chapters, pages, cover",
          "beginning, middle, end only",
        ],
        1,
      ),
      "characters, setting, plot",
      ["Every narrative needs characters, a setting and a plot."],
    ),
    q1(
      "kceng-b-story-02",
      "foundation",
      "The orientation of a story introduces:",
      mcq(
        [
          "the ending",
          "characters, setting and time",
          "the moral only",
          "the climax",
        ],
        1,
      ),
      "characters, setting and time",
      ["The orientation sets up who, where and when."],
    ),
    q1(
      "kceng-b-story-03",
      "foundation",
      "First-person narration uses the pronoun:",
      mcq(["he", "she", "I", "they"], 2),
      "I",
      ["First person tells the story as 'I'."],
    ),
    q1(
      "kceng-b-story-04",
      "standard",
      "Which sentence SHOWS fear rather than telling it?",
      mcq(
        [
          "She was afraid of the dark.",
          "Her hands shook and she backed slowly towards the door.",
          "Fear filled her heart.",
          "She felt very scared.",
        ],
        1,
      ),
      "Her hands shook and she backed slowly towards the door.",
      ["Physical actions reveal the emotion without naming it."],
    ),
    q1(
      "kceng-b-story-05",
      "standard",
      "Punctuate correctly: 'where are you going she asked'",
      mcq(
        [
          '"Where are you going?" she asked.',
          '"Where are you going" she asked?',
          "Where are you going? she asked.",
          '"Where are you going she asked?"',
        ],
        0,
      ),
      '"Where are you going?" she asked.',
      [
        "Direct speech takes quotes, capital inside, end mark inside, then reporting clause.",
      ],
    ),
    q1(
      "kceng-b-story-06",
      "standard",
      "The complication in a story is:",
      mcq(
        [
          "the happy ending",
          "the problem or conflict that develops",
          "the title",
          "the author's note",
        ],
        1,
      ),
      "the problem or conflict that develops",
      ["The complication builds the central problem."],
    ),
    q1(
      "kceng-b-story-07",
      "standard",
      "A story should keep its point of view:",
      mcq(
        [
          "changing every paragraph",
          "consistent throughout",
          "only in the first line",
          "in the title",
        ],
        1,
      ),
      "consistent throughout",
      ["Switching between 'I' and 'she' confuses the reader."],
    ),
    q1(
      "kceng-b-story-08",
      "standard",
      "Description that appeals to the senses is called:",
      mcq(
        [
          "summarising",
          "sensory or descriptive detail",
          "reporting",
          "editing",
        ],
        1,
      ),
      "sensory or descriptive detail",
      ["Good description uses sight, sound, smell, touch and taste."],
    ),
    q1(
      "kceng-b-story-09",
      "standard",
      "A weak opening: 'A boy went to school. He was sad.' How can it be improved?",
      mcq(
        [
          "Make it longer with more events",
          "Add sensory detail, character motivation and atmosphere",
          "Change all words to capital letters",
          "Remove the setting entirely",
        ],
        1,
      ),
      "Add sensory detail, character motivation and atmosphere",
      ["Strong openings engage the reader through detail and mood."],
    ),
    bq({
      key: "kceng-b-story-10",
      difficulty: "advanced",
      prompt:
        "Rewrite this telling sentence to SHOW the emotion: 'The man was very angry when he found the broken window.'",
      answer: text([
        "The man slammed his fist on the table when he saw the broken window.",
        "His face went red and he shouted at the broken window.",
      ]),
      finalAnswer:
        "Any sentence showing anger through action, expression or dialogue rather than stating 'angry'.",
      steps: [
        [
          "Identify the emotion to convey: anger.",
          "Replace 'was very angry' with a physical or verbal action.",
          "M1",
        ],
        [
          "Check the sentence implies anger without naming it.",
          "Good showing lets the reader infer the feeling.",
          "A1",
        ],
      ],
      notes: ["Accept any vivid action that clearly conveys anger."],
    }),
    q1(
      "kceng-b-story-11",
      "foundation",
      "In a story written in the past tense, dialogue tags usually appear as:",
      mcq(["he says", "he said", "he is saying", "he will say"], 1),
      "he said",
      [
        "Dialogue tags match the story's tense — past tense for most narratives.",
      ],
    ),
    q1(
      "kceng-b-story-12",
      "advanced",
      "A character who acts as a contrast to the hero, creating conflict, is called the:",
      mcq(["narrator", "protagonist", "antagonist", "setting"], 2),
      "antagonist",
      ["The antagonist opposes the protagonist and drives the conflict."],
    ),
    q1(
      "kceng-b-story-13",
      "foundation",
      "A suitable ending to a story should:",
      mcq(
        [
          "stop suddenly mid-sentence",
          "resolve the main problem and give closure",
          "introduce a new unrelated problem",
          "repeat the beginning exactly",
        ],
        1,
      ),
      "resolve the main problem and give closure",
      ["The resolution ties up the complication and satisfies the reader."],
    ),
    q1(
      "kceng-b-story-14",
      "foundation",
      "Dialogue in a story is:",
      mcq(
        [
          "the author's opinion",
          "the words characters speak",
          "the setting description",
          "the plot summary",
        ],
        1,
      ),
      "the words characters speak",
      ["Dialogue is direct speech between characters."],
    ),
    q1(
      "kceng-b-story-15",
      "standard",
      "Which opening is most engaging for a story about a lost child in a forest?",
      mcq(
        [
          "A child was lost in a forest.",
          "The forest had gone dark and still, and Amani could no longer hear his mother's voice.",
          "Forests are big and have trees.",
          "One day something happened to a child.",
        ],
        1,
      ),
      "The forest had gone dark and still, and Amani could no longer hear his mother's voice.",
      ["It creates atmosphere, stakes and emotional engagement immediately."],
    ),
  ],
});

const poetryElements = makeConcept({
  slug: "poetry-elements-and-analysis",
  title: "Poetry elements and analysis",
  summary:
    "Identify rhyme, rhythm, stanzas, imagery and figures of speech in poems and interpret their meaning.",
  lesson: {
    objectives: [
      "Identify rhyme scheme, rhythm, stanzas and line breaks",
      "Recognise figures of speech: metaphor, simile, personification, alliteration, onomatopoeia",
      "Interpret a poem's meaning, mood and themes",
    ],
    explanation: [
      "Poetry is arranged in lines and stanzas (groups of lines). Rhythm is the pattern of stressed and unstressed syllables; metre is the regular rhythm. Rhyme is the repetition of ending sounds — end rhyme (cat/hat) and internal rhyme. A rhyme scheme is noted with letters: ABAB means lines 1 and 3 rhyme, lines 2 and 4 rhyme.",
      "Figures of speech create images and effects: a simile compares using 'like' or 'as' ('brave as a lion'); a metaphor states one thing IS another ('the classroom was a zoo'); personification gives human qualities to non-human things ('the wind whispered'); alliteration repeats initial consonant sounds ('slippery, slithering snakes'); onomatopoeia imitates sounds ('buzz', 'crash', 'murmur'). Repetition and imagery (word pictures) build mood.",
      "To analyse a poem: read it aloud for sound and rhythm; identify the subject and mood; find key images and figures of speech; ask what the poet is saying and why. The theme is the central idea — love, loss, nature, childhood. The mood is the feeling the poem creates.",
    ],
    keyFacts: [
      {
        title: "Poetic devices",
        statement:
          "Simile (like/as), metaphor (is), personification (human traits), alliteration (repeated sounds), onomatopoeia (sound words).",
      },
      {
        title: "Rhyme scheme",
        statement: "Label rhyming lines with letters: ABAB, AABB, etc.",
      },
      {
        title: "Theme vs mood",
        statement: "Theme = central idea; mood = the feeling the poem creates.",
      },
    ],
    workedExample: {
      problem:
        "Identify the figure of speech: 'The moon is a silver coin in the sky.'",
      steps: [
        "The moon is compared to a coin without 'like' or 'as'.",
        "Stating one thing IS another is a metaphor.",
        "Result: metaphor.",
      ],
      answer: "Metaphor",
    },
    commonMistakes: [
      "Confusing simile and metaphor — simile uses 'like/as', metaphor does not",
      "Thinking all poetry rhymes — rhythm and imagery matter more",
      "Missing alliteration and onomatopoeia when analysing sound",
      "Summarising the poem instead of interpreting its meaning",
    ],
    realLifeLink:
      "Poetry analysis is a major part of the KCSE literature paper; understanding imagery and sound also deepens prose appreciation.",
  },
  principles: [
    {
      kind: "definition",
      title: "Figure of speech",
      statement:
        "A figure of speech is a departure from literal language used for effect — metaphor, simile, personification, alliteration.",
    },
    {
      kind: "principle",
      title: "Poem analysis method",
      statement:
        "Read aloud, identify sound and imagery, determine subject and mood, then interpret meaning.",
    },
  ],
  questions: [
    q1(
      "kceng-b-poem-01",
      "foundation",
      "A stanza is:",
      mcq(
        [
          "a single line",
          "a group of lines in a poem",
          "the title",
          "the poet's name",
        ],
        1,
      ),
      "a group of lines in a poem",
      ["Stanzas are the verse paragraphs of a poem."],
    ),
    q1(
      "kceng-b-poem-02",
      "foundation",
      "Rhyme is the repetition of:",
      mcq(
        [
          "the first letters",
          "similar ending sounds",
          "the same word",
          "capital letters",
        ],
        1,
      ),
      "similar ending sounds",
      ["Rhyme matches the sounds at the ends of words or lines."],
    ),
    q1(
      "kceng-b-poem-03",
      "foundation",
      "A simile compares two things using:",
      mcq(["'is' only", "'like' or 'as'", "a question", "a command"], 1),
      "'like' or 'as'",
      ["Similes use 'like' or 'as': 'as brave as a lion'."],
    ),
    q1(
      "kceng-b-poem-04",
      "standard",
      "'The wind whispered through the trees' is an example of:",
      mcq(["simile", "metaphor", "personification", "onomatopoeia"], 2),
      "personification",
      [
        "The wind is given a human action — whispering — so it is personification.",
      ],
    ),
    q1(
      "kceng-b-poem-05",
      "standard",
      "'Slippery, slithering snakes' is an example of:",
      mcq(["rhyme", "alliteration", "metaphor", "repetition only"], 1),
      "alliteration",
      ["The repeated 's' sounds at the start of words is alliteration."],
    ),
    q1(
      "kceng-b-poem-06",
      "standard",
      "'Buzz', 'crash' and 'murmur' are examples of:",
      mcq(["rhyme", "alliteration", "onomatopoeia", "imagery"], 2),
      "onomatopoeia",
      ["Onomatopoeia words imitate the sounds they describe."],
    ),
    q1(
      "kceng-b-poem-07",
      "standard",
      "In the rhyme scheme ABAB, lines 1 and 3 rhyme with each other, and lines 2 and 4 rhyme with each other. What scheme is AABB?",
      mcq(
        [
          "lines 1 and 3 rhyme",
          "consecutive pairs rhyme: 1&2, 3&4",
          "no lines rhyme",
          "only the last line rhymes",
        ],
        1,
      ),
      "consecutive pairs rhyme: 1&2, 3&4",
      ["AABB means lines 1-2 rhyme together and lines 3-4 rhyme together."],
    ),
    q1(
      "kceng-b-poem-08",
      "standard",
      "A metaphor differs from a simile because a metaphor:",
      mcq(
        [
          "uses 'like' or 'as'",
          "states that one thing IS another",
          "only describes sound",
          "never creates images",
        ],
        1,
      ),
      "states that one thing IS another",
      [
        "'The classroom was a zoo' is a metaphor; it does not use 'like' or 'as'.",
      ],
    ),
    q1(
      "kceng-b-poem-09",
      "advanced",
      "Read: 'The old man sat by the fire, his hands folded like withered leaves.' What does the simile suggest?",
      mcq(
        [
          "the man's hands were literally leaves",
          "his hands were thin, dry and frail like dead leaves",
          "he was planting trees",
          "the fire was burning leaves",
        ],
        1,
      ),
      "his hands were thin, dry and frail like dead leaves",
      ["'Withered leaves' implies age and frailty — thin, dry, lifeless."],
      passage(
        "poem",
        [
          "The old man sat by the fire,",
          "his hands folded like withered leaves.",
          "The embers whispered low and red,",
          "and shadows danced on the far wall.",
        ],
        { title: "By the Fire" },
      ),
    ),
    bq({
      key: "kceng-b-poem-10",
      difficulty: "advanced",
      prompt:
        "Read the lines and state the mood they create: 'Rain hammers on the tin roof,\nThe pot boils dry, the night is long,\nAnd still the sick child cries.'",
      answer: text([
        "gloomy, bleak, oppressive and sad",
        "a mood of misery and discomfort",
        "somber and hopeless",
      ]),
      finalAnswer: "A gloomy, oppressive mood of poverty and suffering.",
      steps: [
        [
          "Identify the images: rain hammering, pot boiling dry, long night, sick child crying.",
          "These images all suggest hardship and discomfort.",
          "M1",
        ],
        [
          "Name the mood created: gloomy, bleak, oppressive.",
          "The mood is the feeling the images produce in the reader.",
          "A1",
        ],
      ],
      notes: ["Accept 'sad', 'depressing', 'bleak' or similar."],
    }),
    q1(
      "kceng-b-poem-11",
      "foundation",
      "Repetition of a word or phrase at the start of lines is called:",
      mcq(["rhyme", "anaphora", "metaphor", "caesura"], 1),
      "anaphora",
      [
        "Anaphora repeats a word or phrase at the beginnings of lines for emphasis.",
      ],
    ),
    q1(
      "kceng-b-poem-12",
      "standard",
      "The theme of a poem is:",
      mcq(
        [
          "the rhyme scheme",
          "the number of stanzas",
          "the central idea or message",
          "the poet's address",
        ],
        2,
      ),
      "the central idea or message",
      ["Theme is what the poem is fundamentally about."],
    ),
    q1(
      "kceng-b-poem-13",
      "foundation",
      "Which line contains a metaphor?",
      mcq(
        [
          "She runs like a gazelle.",
          "The classroom was a zoo today.",
          "The wind is as cold as ice.",
          "Buzz went the bee.",
        ],
        1,
      ),
      "The classroom was a zoo today.",
      [
        "It states the classroom IS a zoo — metaphor; the others use 'like/as', are similes, or onomatopoeia.",
      ],
    ),
    q1(
      "kceng-b-poem-14",
      "advanced",
      "A poet repeats 'never again, never again' to:",
      mcq(
        [
          "fill the line",
          "create emphasis and convey strong feeling",
          "make it rhyme",
          "confuse the reader",
        ],
        1,
      ),
      "create emphasis and convey strong feeling",
      ["Repetition intensifies emotion and draws attention to the phrase."],
    ),
    q1(
      "kceng-b-poem-15",
      "foundation",
      "Imagery in poetry refers to:",
      mcq(
        [
          "the number of lines",
          "word pictures that appeal to the senses",
          "the title page",
          "the poet's biography",
        ],
        1,
      ),
      "word pictures that appeal to the senses",
      ["Imagery creates sensory pictures in the reader's mind."],
    ),
  ],
});

const dramaElements = makeConcept({
  slug: "drama-elements",
  title: "Drama elements",
  summary:
    "Understand plays: characters, dialogue, stage directions, acts and scenes, and basic dramatic techniques.",
  lesson: {
    objectives: [
      "Identify the features of a play: characters, dialogue, stage directions, acts and scenes",
      "Distinguish between dialogue and stage directions",
      "Recognise dramatic techniques like soliloquy, aside and dramatic irony",
    ],
    explanation: [
      "Drama is literature written to be performed. A play is divided into acts (major sections) and scenes (subdivisions within acts). Characters speak through dialogue, introduced by their names; stage directions in brackets or italics tell actors what to do — '(She exits.)', 'Enter Juma and Achieng'.",
      "Dialogue is what characters say; it reveals character, advances the plot and creates conflict. Stage directions are not spoken — they describe action, setting, tone and movement. A soliloquy is a speech a character makes alone, revealing inner thoughts; an aside is a brief remark to the audience that other characters supposedly do not hear.",
      "Dramatic irony occurs when the audience knows something the characters do not — e.g. the audience knows the letter is fake but the character does not. It creates suspense and humour. A play's mood and theme are conveyed through dialogue, action and staging rather than narration.",
    ],
    keyFacts: [
      {
        title: "Play structure",
        statement:
          "Acts → scenes; characters' names introduce speeches; stage directions guide performance.",
      },
      {
        title: "Dialogue vs stage directions",
        statement:
          "Dialogue is spoken by characters; stage directions describe action and are not spoken.",
      },
      {
        title: "Dramatic devices",
        statement:
          "Soliloquy = speech alone; aside = remark to audience; dramatic irony = audience knows more than characters.",
      },
    ],
    workedExample: {
      problem:
        "In a play we read: 'JUMA: (turning to Achieng) I have never seen such courage.' What is 'turning to Achieng' called?",
      steps: [
        "It is not spoken dialogue — it describes an action.",
        "Instructions about action/movement are stage directions.",
        "Result: a stage direction.",
      ],
      answer: "A stage direction",
    },
    commonMistakes: [
      "Reading stage directions as dialogue",
      "Forgetting that plays are performed, not just read",
      "Missing dramatic irony — the audience knowing more than characters",
      "Confusing soliloquy (alone) with dialogue (with others)",
    ],
    realLifeLink:
      "Plays are performed at school and national theatres; understanding drama helps with literature exams and appreciating live performance.",
  },
  principles: [
    {
      kind: "definition",
      title: "Stage direction",
      statement:
        "Stage directions are instructions in a play describing action, movement, setting or tone — they are not spoken.",
    },
    {
      kind: "definition",
      title: "Dramatic irony",
      statement:
        "Dramatic irony is when the audience knows information that the characters on stage do not.",
    },
  ],
  questions: [
    q1(
      "kceng-b-drama-01",
      "foundation",
      "A play is written to be:",
      mcq(["read silently", "performed by actors", "sung only", "drawn"], 1),
      "performed by actors",
      ["Drama is literature meant for performance."],
    ),
    q1(
      "kceng-b-drama-02",
      "foundation",
      "Stage directions in a play:",
      mcq(
        [
          "are spoken by characters",
          "describe actions and are not spoken",
          "are the title",
          "list the actors",
        ],
        1,
      ),
      "describe actions and are not spoken",
      ["Stage directions guide actors on movement, tone and action."],
    ),
    q1(
      "kceng-b-drama-03",
      "foundation",
      "A scene in a play is:",
      mcq(
        [
          "the whole play",
          "a subdivision within an act",
          "the author's note",
          "a song",
        ],
        1,
      ),
      "a subdivision within an act",
      ["Acts contain scenes; scenes mark changes of time or place."],
    ),
    q1(
      "kceng-b-drama-04",
      "standard",
      "In 'AKINYI: I will never forgive him. (She turns away.)', the words in brackets are:",
      mcq(["dialogue", "a stage direction", "the title", "a soliloquy"], 1),
      "a stage direction",
      ["'(She turns away.)' describes an action — it is a stage direction."],
      passage(
        "dialogue",
        [
          "AKINYI: I will never forgive him.",
          "(She turns away.)",
          "JUMA: (Calling after her) Please, Akinyi, listen to me.",
        ],
        { title: "Scene from a Play" },
      ),
    ),
    q1(
      "kceng-b-drama-05",
      "standard",
      "A soliloquy is:",
      mcq(
        [
          "a speech between two characters",
          "a speech a character makes while alone, revealing inner thoughts",
          "a stage direction",
          "the play's title",
        ],
        1,
      ),
      "a speech a character makes while alone, revealing inner thoughts",
      ["Soliloquies expose a character's private thoughts to the audience."],
    ),
    q1(
      "kceng-b-drama-06",
      "standard",
      "Dramatic irony occurs when:",
      mcq(
        [
          "the audience knows something the characters do not",
          "the characters speak in rhyme",
          "the play has no dialogue",
          "the stage lights are bright",
        ],
        0,
      ),
      "the audience knows something the characters do not",
      [
        "The gap between audience knowledge and character knowledge creates dramatic irony.",
      ],
    ),
    q1(
      "kceng-b-drama-07",
      "standard",
      "An aside is:",
      mcq(
        [
          "a long speech",
          "a brief remark to the audience that other characters do not hear",
          "a stage direction",
          "the final act",
        ],
        1,
      ),
      "a brief remark to the audience that other characters do not hear",
      ["An aside breaks the fourth wall to comment directly to the audience."],
    ),
    q1(
      "kceng-b-drama-08",
      "standard",
      "Dialogue in a play serves mainly to:",
      mcq(
        [
          "describe the weather",
          "reveal character and advance the plot",
          "list the actors",
          "give the stage directions",
        ],
        1,
      ),
      "reveal character and advance the plot",
      ["What characters say shows who they are and moves the story forward."],
    ),
    bq({
      key: "kceng-b-drama-09",
      difficulty: "advanced",
      prompt:
        "Write a suitable stage direction for this moment: A character named Wanjiru enters a room, looks around nervously, then sits down slowly.",
      answer: text([
        "(Wanjiru enters nervously, looks around the room, then sits down slowly.)",
        "Wanjiru enters, glances around fearfully and lowers herself into the chair.",
      ]),
      finalAnswer:
        "A stage direction in brackets describing entry, nervous glance and slow sitting.",
      steps: [
        [
          "Stage directions describe physical action — entry, looking around, sitting.",
          "Include the emotion 'nervously' through manner.",
          "M1",
        ],
        [
          "Place it in brackets (or italics) and keep it concise.",
          "It must be clearly a direction, not spoken dialogue.",
          "A1",
        ],
      ],
      notes: ["Accept any clear action description in bracketed form."],
    }),
    q1(
      "kceng-b-drama-10",
      "standard",
      "In a play, the audience laughs when a character says something foolish that the other characters take seriously. This is:",
      mcq(["soliloquy", "dramatic irony", "stage direction", "tragedy"], 1),
      "dramatic irony",
      [
        "The audience understands the foolishness while characters remain unaware — dramatic irony.",
      ],
    ),
    q1(
      "kceng-b-drama-11",
      "foundation",
      "The main difference between a novel and a play is that a play:",
      mcq(
        [
          "is always longer",
          "is written to be performed with dialogue and stage directions",
          "has no characters",
          "is always in poetry",
        ],
        1,
      ),
      "is written to be performed with dialogue and stage directions",
      ["Plays are scripts for actors; novels are prose narratives."],
    ),
    q1(
      "kceng-b-drama-12",
      "standard",
      "A character alone on stage says: 'To be or not to be — that is the question.' This speech is a:",
      mcq(["dialogue", "soliloquy", "stage direction", "aside to a friend"], 1),
      "soliloquy",
      ["Speaking alone with inner thoughts is a soliloquy."],
    ),
    q1(
      "kceng-b-drama-13",
      "foundation",
      "The conflict in a play is usually revealed through:",
      mcq(
        [
          "the title only",
          "dialogue, action and stage directions",
          "the cover page",
          "the publisher",
        ],
        1,
      ),
      "dialogue, action and stage directions",
      ["Plays show conflict through what characters say and do."],
    ),
    q1(
      "kceng-b-drama-14",
      "foundation",
      "Characters in a play are introduced by:",
      mcq(
        [
          "their stage directions",
          "their names before their speeches",
          "the narrator",
          "footnotes",
        ],
        1,
      ),
      "their names before their speeches",
      ["In plays, character names precede their dialogue lines."],
    ),
  ],
});

const proseReading = makeConcept({
  slug: "prose-and-novel-reading",
  title: "Prose and novel reading",
  summary:
    "Analyse novels and prose: plot, character, setting, theme, narrator and characterisation.",
  lesson: {
    objectives: [
      "Identify plot, character, setting and theme in prose",
      "Distinguish direct and indirect characterisation",
      "Recognise first-person and third-person narration",
    ],
    explanation: [
      "A novel is a long prose narrative. Its main elements are plot (the sequence of events), character (the people involved), setting (time and place), theme (the central idea or message) and style (how the author writes). The protagonist is the main character; the antagonist opposes them.",
      "Characterisation reveals who characters are. Direct characterisation tells us plainly ('Kamau was generous'); indirect characterisation shows it through actions, speech, thoughts and what others say ('Kamau shared his lunch with the stranger'). Authors often prefer indirect methods so readers draw their own conclusions.",
      "The narrator tells the story. A first-person narrator uses 'I' and may be reliable or unreliable; a third-person narrator uses 'he/she/they' and may be omniscient (knows all thoughts) or limited (knows only some). Setting affects mood and meaning — a stormy night creates tension; a sunny morning suggests hope.",
    ],
    keyFacts: [
      {
        title: "Novel elements",
        statement:
          "Plot, character, setting, theme, style; protagonist vs antagonist.",
      },
      {
        title: "Characterisation",
        statement:
          "Direct = stated traits; indirect = revealed through actions, speech and others' opinions.",
      },
      {
        title: "Narration",
        statement:
          "First person = 'I'; third person = 'he/she/they', omniscient or limited.",
      },
    ],
    workedExample: {
      problem:
        "A character is described: 'Omondi never missed a day of practice, arrived early and stayed late.' What does this tell us?",
      steps: [
        "The description shows actions, not direct statements about his character.",
        "Consistent effort and extra time imply dedication and discipline.",
        "This is indirect characterisation.",
      ],
      answer:
        "Omondi is dedicated and disciplined — shown indirectly through his actions.",
    },
    commonMistakes: [
      "Confusing plot (events) with theme (message)",
      "Missing indirect characterisation — judging characters only by what is stated",
      "Assuming first-person narrators always tell the truth",
      "Ignoring how setting creates mood",
    ],
    realLifeLink:
      "Novels are central to the KCSE literature paper; understanding narration and characterisation improves both reading and creative writing.",
  },
  principles: [
    {
      kind: "definition",
      title: "Theme",
      statement:
        "Theme is the central idea or message a literary work explores — love, justice, growth, loss.",
    },
    {
      kind: "principle",
      title: "Indirect characterisation",
      statement:
        "Characters are often revealed through actions, dialogue and others' reactions rather than direct description.",
    },
  ],
  questions: [
    q1(
      "kceng-b-prose-01",
      "foundation",
      "The protagonist of a novel is:",
      mcq(
        [
          "the villain",
          "the main character",
          "the narrator always",
          "the author",
        ],
        1,
      ),
      "the main character",
      ["The protagonist drives the story; the antagonist opposes them."],
    ),
    q1(
      "kceng-b-prose-02",
      "foundation",
      "The setting of a story is:",
      mcq(
        ["the plot", "the time and place of events", "the theme", "the ending"],
        1,
      ),
      "the time and place of events",
      ["Setting grounds the story in a particular time and place."],
    ),
    q1(
      "kceng-b-prose-03",
      "foundation",
      "The theme of a novel is:",
      mcq(
        [
          "the list of characters",
          "the central idea or message",
          "the first chapter",
          "the book's price",
        ],
        1,
      ),
      "the central idea or message",
      ["Theme is what the story is fundamentally about."],
    ),
    q1(
      "kceng-b-prose-04",
      "standard",
      "'Kamau was a kind and generous man.' This is:",
      mcq(
        [
          "indirect characterisation",
          "direct characterisation",
          "the plot",
          "the setting",
        ],
        1,
      ),
      "direct characterisation",
      ["The narrator states the trait directly — 'kind and generous'."],
    ),
    q1(
      "kceng-b-prose-05",
      "standard",
      "'Kamau shared his lunch with the stranger and stayed to help him find his way.' This is:",
      mcq(
        [
          "direct characterisation",
          "indirect characterisation",
          "the theme",
          "a stage direction",
        ],
        1,
      ),
      "indirect characterisation",
      [
        "His kindness is shown through actions, not stated — indirect characterisation.",
      ],
    ),
    q1(
      "kceng-b-prose-06",
      "standard",
      "A first-person narrator tells the story using:",
      mcq(["he and she", "I and me", "they", "you"], 1),
      "I and me",
      ["First-person narration uses 'I' and 'me'."],
    ),
    q1(
      "kceng-b-prose-07",
      "standard",
      "An omniscient narrator:",
      mcq(
        [
          "knows only one character's thoughts",
          "knows all characters' thoughts and events",
          "is always the main character",
          "cannot describe setting",
        ],
        1,
      ),
      "knows all characters' thoughts and events",
      ["Omniscient means 'all-knowing' — it sees every character's mind."],
    ),
    q1(
      "kceng-b-prose-08",
      "advanced",
      "Read: 'The village lay quiet under a sky the colour of bruises.' What does the setting suggest?",
      mcq(
        [
          "a cheerful morning",
          "an ominous, troubled mood",
          "a market day",
          "a celebration",
        ],
        1,
      ),
      "an ominous, troubled mood",
      [
        "'Colour of bruises' creates a dark, foreboding atmosphere — setting shapes mood.",
      ],
      passage(
        "prose",
        [
          "The village lay quiet under a sky the colour of bruises. Somewhere in the distance a dog barked once, then was still.",
        ],
        { title: "The Village" },
      ),
    ),
    bq({
      key: "kceng-b-prose-09",
      difficulty: "advanced",
      prompt:
        "A novel's plot involves a girl who must cross a river to reach her sick mother, but a storm rises. Identify the protagonist, the complication and the likely theme.",
      answer: text([
        "Protagonist: the girl; complication: the storm blocking the river; theme: courage/determination in crisis",
        "the girl is the protagonist, the storm is the complication, theme is perseverance",
      ]),
      finalAnswer:
        "Protagonist = the girl; complication = the storm; theme = courage or determination in the face of danger.",
      steps: [
        [
          "The protagonist is the main character driving the action — the girl.",
          "She is the one with the goal (reaching her mother).",
          "M1",
        ],
        [
          "The complication is the obstacle — the storm on the river.",
          "The theme is the underlying message — likely courage or determination.",
          "A1",
        ],
      ],
      notes: [
        "Accept reasonable theme interpretations like 'love', 'perseverance'.",
      ],
    }),
    q1(
      "kceng-b-prose-10",
      "foundation",
      "In a novel, the plot is:",
      mcq(
        [
          "the theme",
          "the sequence of events",
          "the setting",
          "the author's name",
        ],
        1,
      ),
      "the sequence of events",
      ["Plot is what happens in order; theme is the message."],
    ),
    q1(
      "kceng-b-prose-11",
      "standard",
      "A first-person narrator who lies or misleads the reader is called:",
      mcq(["omniscient", "reliable", "unreliable", "third-person"], 2),
      "unreliable",
      ["An unreliable narrator's account cannot be fully trusted."],
    ),
    q1(
      "kceng-b-prose-12",
      "standard",
      "The antagonist in a story:",
      mcq(
        [
          "helps the protagonist",
          "opposes the protagonist and creates conflict",
          "is always the narrator",
          "is the setting",
        ],
        1,
      ),
      "opposes the protagonist and creates conflict",
      ["The antagonist works against the main character."],
    ),
    q1(
      "kceng-b-prose-13",
      "advanced",
      "Read: 'Everyone in the village whispered that Otieno was proud, but he never spoke of his achievements.' What does this reveal?",
      mcq(
        [
          "Otieno is boastful",
          "Otieno is humble — others talk about him, he does not",
          "Otieno is angry",
          "The village is empty",
        ],
        1,
      ),
      "Otieno is humble — others talk about him, he does not",
      ["Indirect characterisation through others' words shows his humility."],
    ),
    q1(
      "kceng-b-prose-14",
      "foundation",
      "Style in literature refers to:",
      mcq(
        [
          "the plot",
          "the author's particular way of writing",
          "the genre only",
          "the length",
        ],
        1,
      ),
      "the author's particular way of writing",
      ["Style is the distinctive voice and technique of the writer."],
    ),
    q1(
      "kceng-b-prose-15",
      "foundation",
      "A novel is a work of fiction written in:",
      mcq(["poetry", "prose", "drama only", "song"], 1),
      "prose",
      ["Novels are extended prose narratives."],
    ),
  ],
});

const speechWriting = makeConcept({
  slug: "speech-writing",
  title: "Speech writing",
  summary:
    "Write and deliver speeches with clear structure, persuasive language and audience awareness.",
  lesson: {
    objectives: [
      "Structure a speech with greeting, introduction, body and conclusion",
      "Use persuasive devices: rhetorical questions, repetition, direct address",
      "Adapt language and content to the occasion and audience",
    ],
    explanation: [
      "A speech is spoken to an audience, so it must be clear, engaging and appropriately paced. It differs from an essay: shorter sentences, direct address ('you', 'we'), rhetorical questions, repetition for emphasis and a strong opening and closing. The structure is: greeting the audience, introducing the topic, developing 2-3 main points, and concluding with a call to action or memorable statement.",
      "Persuasive techniques include: rhetorical questions ('Can we stand by and watch?'), repetition ('We will fight. We will win. We will never surrender.'), direct address ('My fellow students'), emotional appeal, facts and examples, and a strong call to action at the end.",
      "The occasion determines content: a speech at a sports day is celebratory; a speech on youth drug abuse is serious and persuasive; a speech at a funeral is respectful and consoling. Always know your audience — schoolmates, teachers, parents, officials — and adjust formality and content accordingly.",
    ],
    keyFacts: [
      {
        title: "Speech structure",
        statement:
          "Greeting → introduction/topic → main points → conclusion/call to action.",
      },
      {
        title: "Persuasive devices",
        statement:
          "Rhetorical questions, repetition, direct address, emotional appeal, strong ending.",
      },
      {
        title: "Audience awareness",
        statement:
          "Content and tone must match the occasion and who is listening.",
      },
    ],
    workedExample: {
      problem:
        "Write a suitable opening line for a speech to students on 'The Importance of Reading'.",
      steps: [
        "Address the audience directly and state the topic.",
        "Example: 'Good morning, fellow students. Today I want to talk about why reading matters more than ever.'",
      ],
      answer:
        "Good morning, fellow students. Today I want to talk about why reading matters more than ever.",
    },
    commonMistakes: [
      "Writing like an essay — long complex sentences that are hard to speak",
      "No greeting or weak opening that loses the audience",
      "Forgetting the conclusion or call to action",
      "Wrong register for the occasion (jokes at a funeral)",
    ],
    realLifeLink:
      "Speeches are given at school events, rallies, weddings and conferences; persuasive speaking is a key life skill tested in exams.",
  },
  principles: [
    {
      kind: "convention",
      title: "Speech structure",
      statement:
        "Greeting, topic introduction, developed main points, conclusion with call to action.",
    },
    {
      kind: "principle",
      title: "Audience adaptation",
      statement:
        "Language, examples and tone must suit the occasion and the people listening.",
    },
  ],
  questions: [
    q1(
      "kceng-b-speech-01",
      "foundation",
      "A speech differs from an essay mainly because it is:",
      mcq(
        ["written only", "spoken to an audience", "always longer", "in poetry"],
        1,
      ),
      "spoken to an audience",
      ["Speeches are delivered orally and must engage listeners."],
    ),
    q1(
      "kceng-b-speech-02",
      "foundation",
      "A speech should usually begin with:",
      mcq(
        [
          "the conclusion",
          "a greeting to the audience",
          "a long apology",
          "a list of sources",
        ],
        1,
      ),
      "a greeting to the audience",
      ["Opening with a greeting and topic statement is standard."],
    ),
    q1(
      "kceng-b-speech-03",
      "foundation",
      "Direct address in a speech means using words like:",
      mcq(
        [
          "the author",
          "you, we, ladies and gentlemen",
          "it and they",
          "chapter one",
        ],
        1,
      ),
      "you, we, ladies and gentlemen",
      ["Speeches talk directly to listeners: 'you', 'we', 'my friends'."],
    ),
    q1(
      "kceng-b-speech-04",
      "standard",
      "A rhetorical question in a speech is used to:",
      mcq(
        [
          "ask for a written answer",
          "make the audience think about a point",
          "end the speech",
          "introduce the title",
        ],
        1,
      ),
      "make the audience think about a point",
      ["Rhetorical questions provoke thought rather than expecting answers."],
    ),
    q1(
      "kceng-b-speech-05",
      "standard",
      "Repeating a key phrase in a speech is a technique called:",
      mcq(
        ["rhyme", "repetition for emphasis", "alliteration", "foreshadowing"],
        1,
      ),
      "repetition for emphasis",
      ["Repeating phrases makes them memorable and emphatic."],
    ),
    q1(
      "kceng-b-speech-06",
      "standard",
      "The conclusion of a persuasive speech should include:",
      mcq(
        [
          "new unrelated topics",
          "a call to action or strong final statement",
          "an apology",
          "a list of sources",
        ],
        1,
      ),
      "a call to action or strong final statement",
      ["Persuasive speeches end by urging listeners to act or remember."],
    ),
    q1(
      "kceng-b-speech-07",
      "foundation",
      "Sentences in a speech should be:",
      mcq(
        [
          "very long and complex",
          "short and clear for speaking",
          "full of jargon",
          "written in code",
        ],
        1,
      ),
      "short and clear for speaking",
      ["Short sentences are easier to say and understand aloud."],
    ),
    q1(
      "kceng-b-speech-08",
      "standard",
      "Which opening suits a speech at a school prize-giving?",
      mcq(
        [
          "I am very bored today.",
          "Good evening, ladies and gentlemen, parents and students — what a proud moment this is for our school!",
          "Let me tell you a sad story.",
          "This speech will be very short.",
        ],
        1,
      ),
      "Good evening, ladies and gentlemen, parents and students — what a proud moment this is for our school!",
      ["It greets the audience appropriately and sets a celebratory tone."],
    ),
    bq({
      key: "kceng-b-speech-09",
      difficulty: "advanced",
      prompt:
        "Write a suitable closing sentence for a speech urging students to plant trees.",
      answer: text([
        "So let us each plant a tree today — for our school, for our country, and for the future.",
        "Every tree we plant is a promise to the future. Let us plant them now.",
      ]),
      finalAnswer:
        "A strong closing that urges action and links the theme to the future.",
      steps: [
        [
          "The closing should summarise the call to action: plant trees.",
          "It should be memorable and emotionally appealing.",
          "M1",
        ],
        [
          "End with a strong statement or 'let us' appeal.",
          "Speeches end with a call to action or memorable line.",
          "A1",
        ],
      ],
      notes: ["Accept any strong, action-oriented closing."],
    }),
    q1(
      "kceng-b-speech-10",
      "advanced",
      "A speech at a funeral should be:",
      mcq(
        [
          "funny and lively",
          "respectful, solemn and consoling",
          "full of jokes",
          "very long and detailed",
        ],
        1,
      ),
      "respectful, solemn and consoling",
      ["The occasion demands a respectful, gentle tone."],
    ),
    q1(
      "kceng-b-speech-11",
      "foundation",
      "'We must act now, or we will regret it forever' uses:",
      mcq(["a question", "urgency and consequence", "a list", "a greeting"], 1),
      "urgency and consequence",
      ["It stresses immediacy ('now') and the cost of inaction."],
    ),
    q1(
      "kceng-b-speech-12",
      "standard",
      "Why are short sentences preferred in speeches?",
      mcq(
        [
          "they look better on paper",
          "they are easier to speak clearly and remember",
          "they use fewer words",
          "they are always questions",
        ],
        1,
      ),
      "they are easier to speak clearly and remember",
      ["Short sentences aid delivery, pace and audience comprehension."],
    ),
    q1(
      "kceng-b-speech-13",
      "standard",
      "A speech on 'Youth and Drug Abuse' to students should mainly aim to:",
      mcq(
        [
          "entertain them",
          "inform and persuade them of the dangers",
          "sell products",
          "describe a party",
        ],
        1,
      ),
      "inform and persuade them of the dangers",
      ["The topic calls for awareness and persuasion."],
    ),
    q1(
      "kceng-b-speech-14",
      "foundation",
      "The body of a speech should contain:",
      mcq(
        [
          "only one point repeated",
          "2-3 main points developed with examples",
          "the entire essay",
          "only questions",
        ],
        1,
      ),
      "2-3 main points developed with examples",
      ["A few clear points with examples work best in a speech."],
    ),
    q1(
      "kceng-b-speech-15",
      "foundation",
      "Pauses and emphasis in a speech are called:",
      mcq(
        [
          "punctuation marks",
          "voice projection and delivery techniques",
          "stage directions only",
          "footnotes",
        ],
        1,
      ),
      "voice projection and delivery techniques",
      [
        "How you say it — pauses, volume, emphasis — matters as much as the words.",
      ],
    ),
  ],
});

const summaryWriting = makeConcept({
  slug: "summary-writing-deep",
  title: "Summary writing in depth",
  summary:
    "Condense passages accurately: select main points, use your own words, keep the meaning and obey the word limit.",
  lesson: {
    objectives: [
      "Identify main points and exclude minor details in a summary",
      "Use your own words while preserving the original meaning",
      "Write summaries in the correct tense and person within a word limit",
    ],
    explanation: [
      "A summary is a short version of a passage containing only its main points. The process: read the passage carefully, identify the central idea and supporting points, discard examples, repetitions and minor details, then write the points in your own words in a continuous paragraph or note form as required.",
      "Key rules: do not copy phrases from the original unless unavoidable; keep the original meaning exactly; use the third person and present tense for general facts (or as instructed); stay strictly within the word limit; do not add your own opinions or outside information.",
      "In exams, a common task gives a passage and a word limit (e.g. 'in not more than 60 words'). Marks are lost for exceeding the limit, including examples, copying sentences, changing the meaning, or including personal comments. Practise identifying which sentences carry the main idea — often the first and last of each paragraph.",
    ],
    keyFacts: [
      {
        title: "Summary rules",
        statement:
          "Main points only, own words, third person, correct tense, word limit.",
      },
      {
        title: "What to exclude",
        statement:
          "Examples, repetitions, minor details, opinions, illustrations and introductions.",
      },
      {
        title: "Finding main points",
        statement:
          "Topic sentences and concluding sentences usually carry the main ideas.",
      },
    ],
    workedExample: {
      problem:
        "Summarise in one sentence: 'The drought destroyed the harvest. Families received food aid from the government. Schools stayed closed for a month.'",
      steps: [
        "Main points: drought destroyed harvest; aid received; schools closed.",
        "Combine in your own words within the limit.",
        "Result: 'The drought ruined the harvest, prompting government food aid and a month-long school closure.'",
      ],
      answer:
        "The drought ruined the harvest, prompting government food aid and a month-long school closure.",
    },
    commonMistakes: [
      "Copying sentences directly from the passage",
      "Including examples and minor details",
      "Exceeding the word limit",
      "Adding opinions not in the text",
      "Changing the tense or person incorrectly",
    ],
    realLifeLink:
      "Summary writing is tested in every KCSE English paper; the same skill produces minutes of meetings, abstracts of reports and news briefs.",
  },
  principles: [
    {
      kind: "convention",
      title: "Summary conventions",
      statement:
        "Summaries use the writer's own words, third person, appropriate tense, and obey the word limit strictly.",
    },
    {
      kind: "principle",
      title: "Fidelity",
      statement:
        "A summary must preserve the original meaning — no distortion, no additions, no omissions of key points.",
    },
  ],
  questions: [
    q1(
      "kceng-b-sum-01",
      "foundation",
      "A summary must contain:",
      mcq(
        [
          "every detail",
          "only the main points in brief",
          "the writer's opinion",
          "examples and illustrations",
        ],
        1,
      ),
      "only the main points in brief",
      ["Summaries condense to the essential ideas."],
    ),
    q1(
      "kceng-b-sum-02",
      "foundation",
      "When summarising, you should use:",
      mcq(
        [
          "the exact words of the passage",
          "your own words",
          "only nouns",
          "capital letters for emphasis",
        ],
        1,
      ),
      "your own words",
      ["Paraphrase — restate in your own language."],
    ),
    q1(
      "kceng-b-sum-03",
      "foundation",
      "Which should be EXCLUDED from a summary?",
      mcq(
        [
          "the main idea",
          "examples and minor details",
          "key facts",
          "the conclusion",
        ],
        1,
      ),
      "examples and minor details",
      ["Examples and details support but are not essential to the summary."],
    ),
    q1(
      "kceng-b-sum-04",
      "standard",
      "A summary should normally be written in:",
      mcq(
        ["first person", "second person", "third person", "plural 'we' always"],
        2,
      ),
      "third person",
      ["Summaries are impersonal: 'the writer states', 'it was found'."],
    ),
    q1(
      "kceng-b-sum-05",
      "standard",
      "The word limit in a summary task must be:",
      mcq(["exceeded slightly", "strictly observed", "ignored", "doubled"], 1),
      "strictly observed",
      ["Exceeding the word limit loses marks."],
    ),
    q1(
      "kceng-b-sum-06",
      "standard",
      "In a passage, the main points are most often found in:",
      mcq(
        [
          "the examples",
          "topic and concluding sentences",
          "the footnotes",
          "the illustrations",
        ],
        1,
      ),
      "topic and concluding sentences",
      ["Topic sentences state the paragraph's main idea."],
    ),
    q1(
      "kceng-b-sum-07",
      "standard",
      "Copying whole sentences from the passage into a summary is:",
      mcq(
        [
          "encouraged",
          "wrong — summaries use your own words",
          "required",
          "the best method",
        ],
        1,
      ),
      "wrong — summaries use your own words",
      ["Direct copying is plagiarism in a summary context."],
    ),
    bq({
      key: "kceng-b-sum-08",
      difficulty: "advanced",
      prompt:
        "Summarise in NOT MORE THAN 20 words: 'Malaria remains a major health problem in Kenya. The disease is spread by mosquitoes and causes fever and chills. Bed nets treated with insecticide have greatly reduced cases in many areas.'",
      answer: text([
        "Malaria, spread by mosquitoes, is a major health problem, but insecticide-treated bed nets have reduced cases.",
        "Mosquito-borne malaria is a major health problem, reduced by treated bed nets.",
      ]),
      finalAnswer:
        "Mosquito-borne malaria is a major health problem, reduced by treated bed nets.",
      steps: [
        [
          "Identify main points: malaria is a problem; spread by mosquitoes; bed nets reduced cases.",
          "These three ideas must all appear.",
          "M1",
        ],
        [
          "Write in your own words within 20 words, third person.",
          "Count words carefully and check meaning is preserved.",
          "A1",
        ],
      ],
      notes: [
        "Any version under 20 words covering all three points is acceptable.",
      ],
    }),
    q1(
      "kceng-b-sum-09",
      "advanced",
      "Which is the BEST summary of: 'The school introduced a new feeding programme. Pupils now receive porridge and fruit at break. Teachers report better concentration in afternoon lessons.'?",
      mcq(
        [
          "The school has a feeding programme and pupils like porridge.",
          "A new feeding programme providing porridge and fruit has improved pupils' concentration.",
          "Teachers should give more fruit.",
          "Pupils eat at break time.",
        ],
        1,
      ),
      "A new feeding programme providing porridge and fruit has improved pupils' concentration.",
      ["It covers all main points: programme, food provided, and the result."],
    ),
    q1(
      "kceng-b-sum-10",
      "foundation",
      "A summary should NOT include:",
      mcq(
        [
          "the main points",
          "the writer's personal opinions",
          "key facts",
          "the order of events",
        ],
        1,
      ),
      "the writer's personal opinions",
      ["Summaries report the passage's content, not commentary on it."],
    ),
    q1(
      "kceng-b-sum-11",
      "standard",
      "When summarising a narrative passage, you should keep:",
      mcq(
        [
          "every scene described",
          "the sequence of main events",
          "all dialogue",
          "the weather descriptions",
        ],
        1,
      ),
      "the sequence of main events",
      ["Summaries of stories keep what happens, not descriptive detail."],
    ),
    q1(
      "kceng-b-sum-12",
      "foundation",
      "Paraphrasing means:",
      mcq(
        [
          "copying exactly",
          "restating in your own words with the same meaning",
          "translating",
          "summarising in one word",
        ],
        1,
      ),
      "restating in your own words with the same meaning",
      ["Paraphrase preserves meaning while changing the wording."],
    ),
    q1(
      "kceng-b-sum-13",
      "advanced",
      "A summary written 'in note form' differs from a paragraph summary because it:",
      mcq(
        [
          "uses complete sentences only",
          "uses brief phrases or bullet points",
          "is always longer",
          "has no structure",
        ],
        1,
      ),
      "uses brief phrases or bullet points",
      ["Note form compresses ideas into fragments rather than full sentences."],
    ),
    q1(
      "kceng-b-sum-14",
      "foundation",
      "The purpose of a summary is to:",
      mcq(
        [
          "entertain the reader",
          "give the essential information briefly",
          "criticise the passage",
          "translate it",
        ],
        1,
      ),
      "give the essential information briefly",
      ["A summary condenses without losing the core meaning."],
    ),
  ],
});

const articleWriting = makeConcept({
  slug: "article-writing",
  title: "Article writing",
  summary:
    "Write articles for newspapers, magazines and newsletters with headlines, bylines and engaging structure.",
  lesson: {
    objectives: [
      "Identify the features of an article: headline, byline, introduction, body, conclusion",
      "Write catchy headlines and engaging introductions",
      "Adapt tone and content for different publications",
    ],
    explanation: [
      "An article is a piece of writing for publication in a newspaper, magazine or newsletter. It has a headline (short, attention-grabbing title), sometimes a byline (the writer's name), an introduction (the opening paragraph hooking the reader), body paragraphs (developing the story or argument) and often a conclusion or call to action.",
      "Articles differ from essays: they are written for a general audience, use a journalistic tone — engaging, clear, sometimes lively — and may include facts, quotes, descriptions and opinions depending on the type. News articles report facts; feature articles tell stories; opinion articles argue a viewpoint.",
      "A good headline is short, accurate and interesting — 'School Wins Regional Debate Championship' beats 'Debate Results'. The introduction answers who, what, when, where and why quickly. The body develops with evidence, quotes and detail; the ending may summarise, quote an expert or call readers to action.",
    ],
    keyFacts: [
      {
        title: "Article features",
        statement:
          "Headline, byline, introduction (who/what/when/where/why), body, conclusion.",
      },
      {
        title: "Article types",
        statement:
          "News (facts), feature (story), opinion (argument), review (evaluation).",
      },
      {
        title: "Headline rules",
        statement: "Short, accurate, interesting — often no full stop.",
      },
    ],
    workedExample: {
      problem:
        "Write a suitable headline for an article about the school's new library.",
      steps: [
        "The headline should be short and capture the main news.",
        "Example: 'New Library Transforms Reading Culture at School'.",
      ],
      answer: "New Library Transforms Reading Culture at School",
    },
    commonMistakes: [
      "Missing the headline or making it too long",
      "Burying the main news deep in the article",
      "Writing in essay style instead of journalistic style",
      "Forgetting to answer who/what/when/where/why in the introduction",
    ],
    realLifeLink:
      "Articles appear in school magazines, local newspapers and online media; journalism is a growing career path in Kenya.",
  },
  principles: [
    {
      kind: "convention",
      title: "Article structure",
      statement:
        "Headline, byline, introduction with key facts, developed body, conclusion or call to action.",
    },
    {
      kind: "principle",
      title: "Inverted pyramid",
      statement:
        "News articles put the most important information first, then supporting details.",
    },
  ],
  questions: [
    q1(
      "kceng-b-art-01",
      "foundation",
      "An article's headline should be:",
      mcq(
        [
          "a full paragraph",
          "short, accurate and attention-grabbing",
          "in capital letters",
          "the same as the title page",
        ],
        1,
      ),
      "short, accurate and attention-grabbing",
      ["Headlines summarise the story in a few striking words."],
    ),
    q1(
      "kceng-b-art-02",
      "foundation",
      "A byline in an article shows:",
      mcq(
        [
          "the price",
          "the writer's name",
          "the date only",
          "the editor's address",
        ],
        1,
      ),
      "the writer's name",
      ["The byline credits the author."],
    ),
    q1(
      "kceng-b-art-03",
      "foundation",
      "The introduction of a news article should answer:",
      mcq(
        [
          "only who",
          "who, what, when, where and why",
          "just the ending",
          "the writer's age",
        ],
        1,
      ),
      "who, what, when, where and why",
      ["The opening paragraph gives the essential facts."],
    ),
    q1(
      "kceng-b-art-04",
      "standard",
      "Which headline is best for an article about a school winning a debate?",
      mcq(
        [
          "Debate Competition Held at School",
          "Local School Shines at National Debate Finals",
          "Students Like Debating",
          "Something Happened Yesterday",
        ],
        1,
      ),
      "Local School Shines at National Debate Finals",
      ["It is specific, positive and newsworthy."],
    ),
    q1(
      "kceng-b-art-05",
      "standard",
      "A news article mainly aims to:",
      mcq(
        [
          "entertain only",
          "report facts objectively",
          "sell products",
          "tell jokes",
        ],
        1,
      ),
      "report facts objectively",
      ["News articles prioritise accurate, factual reporting."],
    ),
    q1(
      "kceng-b-art-06",
      "standard",
      "An opinion article differs from a news article because it:",
      mcq(
        [
          "has no headline",
          "argues a viewpoint rather than just reporting facts",
          "is always shorter",
          "has no introduction",
        ],
        1,
      ),
      "argues a viewpoint rather than just reporting facts",
      ["Opinion pieces take a stance and persuade readers."],
    ),
    q1(
      "kceng-b-art-07",
      "standard",
      "The body of an article should:",
      mcq(
        [
          "repeat the headline",
          "develop the story with details, quotes and evidence",
          "list only questions",
          "be one sentence",
        ],
        1,
      ),
      "develop the story with details, quotes and evidence",
      ["Body paragraphs expand on the introduction with supporting material."],
    ),
    bq({
      key: "kceng-b-art-08",
      difficulty: "advanced",
      prompt:
        "Write the opening sentence (introductory paragraph) of a news article reporting that the school won the inter-school chess championship.",
      answer: text([
        "Mwiki Secondary School emerged champions of the inter-school chess championship held in Nakuru on Saturday, defeating rivals from fifteen schools.",
        "The school's chess team won the inter-school championship in Nakuru on Saturday.",
      ]),
      finalAnswer:
        "A sentence stating who won, what, when and where — the key facts first.",
      steps: [
        [
          "Lead with the most important fact: the school won the championship.",
          "News leads with who/what/when/where.",
          "M1",
        ],
        [
          "Include supporting details: event name, location, date.",
          "Give enough context for the reader.",
          "A1",
        ],
      ],
      notes: ["Accept any clear news-style lead with the key facts."],
    }),
    q1(
      "kceng-b-art-09",
      "advanced",
      "The 'inverted pyramid' in journalism means:",
      mcq(
        [
          "the most important information comes first",
          "details are saved for the end only",
          "the headline is at the bottom",
          "opinions come before facts",
        ],
        0,
      ),
      "the most important information comes first",
      [
        "Important facts lead; supporting details follow in decreasing importance.",
      ],
    ),
    q1(
      "kceng-b-art-10",
      "standard",
      "A feature article differs from a news article because it:",
      mcq(
        [
          "tells a story or explores a topic in depth",
          "has no introduction",
          "is always about sports",
          "uses no facts",
        ],
        0,
      ),
      "tells a story or explores a topic in depth",
      ["Features go deeper than straight news, with colour and narrative."],
    ),
    q1(
      "kceng-b-art-11",
      "advanced",
      "Which sentence belongs in the body of an article about a school science fair?",
      mcq(
        [
          "I think science fairs are boring.",
          "Over 30 projects were displayed, including a solar-powered oven built by Form 3 students.",
          "The weather was nice.",
          "Science is a subject.",
        ],
        1,
      ),
      "Over 30 projects were displayed, including a solar-powered oven built by Form 3 students.",
      [
        "It gives concrete, interesting detail — exactly what a feature body needs.",
      ],
    ),
    q1(
      "kceng-b-art-12",
      "foundation",
      "An article's conclusion often ends with:",
      mcq(
        [
          "a completely new topic",
          "a summary, quote or call to action",
          "the headline repeated",
          "an apology",
        ],
        1,
      ),
      "a summary, quote or call to action",
      [
        "Articles may close with a memorable quote, summary or appeal to readers.",
      ],
    ),
    q1(
      "kceng-b-art-13",
      "advanced",
      "A school magazine article about 'The Benefits of Eating Lunch at School' should be written in:",
      mcq(
        [
          "strict news-report style only",
          "an engaging, informative tone suitable for students",
          "legal language",
          "poetry",
        ],
        1,
      ),
      "an engaging, informative tone suitable for students",
      [
        "Match the publication and audience — a school magazine needs a lively but informative tone.",
      ],
    ),
    q1(
      "kceng-b-art-14",
      "foundation",
      "Headlines in newspapers usually:",
      mcq(
        [
          "end with a full stop",
          "use few words and no terminal punctuation",
          "are always questions",
          "include the writer's name",
        ],
        1,
      ),
      "use few words and no terminal punctuation",
      ["Headlines are concise and typically omit the final full stop."],
    ),
  ],
});

const essayWriting = makeConcept({
  slug: "essay-writing",
  title: "Essay writing",
  summary:
    "Plan and write structured essays: introduction, body paragraphs and conclusion with linking words and clear argument.",
  lesson: {
    objectives: [
      "Identify essay types: narrative, descriptive, expository, argumentative",
      "Structure an essay with introduction, body and conclusion",
      "Use topic sentences, linking words and a clear thesis",
    ],
    explanation: [
      "An essay is a piece of writing that presents and develops an idea or argument. Types include narrative (telling a story), descriptive (painting a picture), expository (explaining a topic) and argumentative (presenting a case for or against). Most school essays are expository or argumentative.",
      "Structure: the introduction grabs attention and states the thesis (the main argument or position); each body paragraph develops one point with a topic sentence, supporting evidence and explanation; the conclusion summarises the main points and restates the thesis in new words — it does not introduce new ideas.",
      "Linking words organise the essay: for adding (furthermore, moreover, also), contrasting (however, although, on the other hand), cause (therefore, consequently, because), sequence (firstly, secondly, finally) and conclusion (in conclusion, to sum up). Each paragraph should have one clear topic sentence and stay focused on it.",
    ],
    keyFacts: [
      {
        title: "Essay structure",
        statement:
          "Introduction (thesis) → body paragraphs (one point each) → conclusion.",
      },
      {
        title: "Thesis statement",
        statement:
          "A clear sentence in the introduction stating the essay's main argument or position.",
      },
      {
        title: "Linking words",
        statement:
          "Addition: furthermore; contrast: however; cause: therefore; sequence: firstly/finally.",
      },
    ],
    workedExample: {
      problem:
        "Write a thesis statement for an essay on 'Why Reading is Important'.",
      steps: [
        "The thesis states the main position clearly.",
        "Example: 'Reading is essential because it expands vocabulary, develops imagination and improves academic performance.'",
      ],
      answer:
        "Reading is essential because it expands vocabulary, develops imagination and improves academic performance.",
    },
    commonMistakes: [
      "No clear thesis — the essay wanders",
      "Body paragraphs covering multiple unrelated points",
      "Introducing new ideas in the conclusion",
      "Missing linking words so ideas feel disconnected",
      "Exceeding or ignoring the word count",
    ],
    realLifeLink:
      "Essays are the main composition format in KCSE and all formal education; the same structure underlies reports, articles and professional writing.",
  },
  principles: [
    {
      kind: "convention",
      title: "Essay structure",
      statement:
        "Introduction with thesis, body paragraphs each developing one point, conclusion summarising without new ideas.",
    },
    {
      kind: "principle",
      title: "Unity and coherence",
      statement:
        "Every paragraph should support the thesis; linking words create smooth logical flow.",
    },
  ],
  questions: [
    q1(
      "kceng-b-essay-01",
      "foundation",
      "The three main parts of an essay are:",
      mcq(
        [
          "title, pages, index",
          "introduction, body, conclusion",
          "chapter, verse, end",
          "start, middle, references",
        ],
        1,
      ),
      "introduction, body, conclusion",
      ["Essays follow this standard three-part structure."],
    ),
    q1(
      "kceng-b-essay-02",
      "foundation",
      "A thesis statement is:",
      mcq(
        [
          "the title",
          "a sentence stating the essay's main argument",
          "the first example",
          "the conclusion",
        ],
        1,
      ),
      "a sentence stating the essay's main argument",
      ["The thesis appears in the introduction and guides the whole essay."],
    ),
    q1(
      "kceng-b-essay-03",
      "foundation",
      "Each body paragraph should develop:",
      mcq(
        [
          "all the points at once",
          "one main point",
          "only examples",
          "the title",
        ],
        1,
      ),
      "one main point",
      ["One idea per paragraph keeps the essay organised."],
    ),
    q1(
      "kceng-b-essay-04",
      "standard",
      "'However' and 'on the other hand' are linking words that show:",
      mcq(["addition", "contrast", "cause", "time"], 1),
      "contrast",
      ["These words introduce opposing or contrasting ideas."],
    ),
    q1(
      "kceng-b-essay-05",
      "standard",
      "'Furthermore' and 'moreover' are used to:",
      mcq(
        [
          "contradict",
          "add more supporting points",
          "end the essay",
          "ask questions",
        ],
        1,
      ),
      "add more supporting points",
      ["They introduce additional supporting ideas."],
    ),
    q1(
      "kceng-b-essay-06",
      "standard",
      "A topic sentence is:",
      mcq(
        [
          "the essay's title",
          "the first sentence of a paragraph stating its main idea",
          "the conclusion",
          "a question",
        ],
        1,
      ),
      "the first sentence of a paragraph stating its main idea",
      ["The topic sentence tells the reader what the paragraph is about."],
    ),
    q1(
      "kceng-b-essay-07",
      "standard",
      "An argumentative essay mainly aims to:",
      mcq(
        [
          "tell a story",
          "persuade the reader of a viewpoint",
          "describe a place",
          "give instructions",
        ],
        1,
      ),
      "persuade the reader of a viewpoint",
      ["Argumentative essays present and defend a position."],
    ),
    bq({
      key: "kceng-b-essay-08",
      difficulty: "advanced",
      prompt:
        "Write a thesis statement for an essay arguing that 'Boarding school life builds independence and responsibility.'",
      answer: text([
        "Boarding school life builds independence and responsibility because students manage their own time, studies and daily routines.",
        "Boarding school is valuable because it teaches students independence, discipline and responsibility.",
      ]),
      finalAnswer:
        "A clear position (boarding school builds independence/responsibility) with brief supporting reasons.",
      steps: [
        [
          "State the position clearly: boarding school builds independence and responsibility.",
          "The thesis must be a complete, arguable statement.",
          "M1",
        ],
        [
          "Add a reason or two that the body will develop.",
          "The thesis previews the supporting arguments.",
          "A1",
        ],
      ],
      notes: ["Accept any clear thesis supporting the position."],
    }),
    q1(
      "kceng-b-essay-09",
      "advanced",
      "Which sentence correctly uses a linking word? 'The rain was heavy. ___, the match continued.'",
      mcq(["Therefore", "However", "Firstly", "In conclusion"], 1),
      "However",
      ["'However' signals contrast — rain but the match went on."],
    ),
    q1(
      "kceng-b-essay-10",
      "foundation",
      "The conclusion of an essay should:",
      mcq(
        [
          "introduce brand-new arguments",
          "summarise the main points and restate the thesis",
          "repeat the introduction word for word",
          "list sources only",
        ],
        1,
      ),
      "summarise the main points and restate the thesis",
      ["Conclusions reinforce the argument without new material."],
    ),
    q1(
      "kceng-b-essay-11",
      "advanced",
      "Which is the best topic sentence for a paragraph supporting 'Exercise improves concentration'?",
      mcq(
        [
          "Exercise is fun.",
          "Regular physical activity increases blood flow to the brain, improving focus and concentration.",
          "Many people like sports.",
          "The school has a field.",
        ],
        1,
      ),
      "Regular physical activity increases blood flow to the brain, improving focus and concentration.",
      ["It states the paragraph's specific point with a reason."],
    ),
    q1(
      "kceng-b-essay-12",
      "standard",
      "An expository essay aims to:",
      mcq(
        [
          "entertain with a story",
          "explain or inform about a topic",
          "argue against something",
          "describe a person only",
        ],
        1,
      ),
      "explain or inform about a topic",
      ["Expository writing explains and informs clearly."],
    ),
    q1(
      "kceng-b-essay-13",
      "advanced",
      "A weak conclusion: 'In conclusion, I have talked about many things.' How can it be improved?",
      mcq(
        [
          "Make it longer",
          "Restate the thesis and summarise the key supporting points specifically",
          "Add a new argument",
          "Remove all punctuation",
        ],
        1,
      ),
      "Restate the thesis and summarise the key supporting points specifically",
      [
        "A strong conclusion is specific: it names the thesis and main points again.",
      ],
    ),
    q1(
      "kceng-b-essay-14",
      "foundation",
      "'Firstly', 'secondly', 'finally' are linking words that show:",
      mcq(["contrast", "sequence/order", "cause", "addition only"], 1),
      "sequence/order",
      ["They organise points in a logical order."],
    ),
  ],
});

const oralLiteratureDeep = makeConcept({
  slug: "oral-literature-folktales",
  title: "Oral literature: folktales and performance",
  summary:
    "Analyse folktale types, morals, performance features and the role of audience in oral literature.",
  lesson: {
    objectives: [
      "Identify types of folktales: pourquoi, trickster, cumulative, animal tales",
      "Extract morals and themes from folktales",
      "Explain performance features of oral literature and the audience's role",
    ],
    explanation: [
      "Oral literature was transmitted by word of mouth before writing. Folktales are its main narrative form. Types include pourquoi tales (explain why things are as they are — 'Why the hyena laughs'), trickster tales (a clever but often dishonest character outwits others — Hare, Spider, Tortoise), cumulative tales (repeated phrases build up — 'The House That Jack Built'), and animal tales where animals behave like humans to teach lessons.",
      "Every folktale carries a moral or theme — a lesson about honesty, greed, kindness, wisdom or consequences. The tortoise who challenges the sky falls; the greedy farmer loses his harvest. Analysing a folktale means identifying its characters, the problem, the outcome and the lesson it teaches.",
      "Oral performance differs from silent reading: the storyteller uses voice, gesture, song, repetition, audience participation (call-and-response, riddles) and improvisation. The audience is part of the performance — they respond, sing refrains and remember the story. This communal aspect is what makes oral literature a shared cultural experience.",
    ],
    keyFacts: [
      {
        title: "Folktale types",
        statement:
          "Pourquoi (why), trickster (clever hero), cumulative (repeated build-up), animal tales.",
      },
      {
        title: "Moral",
        statement:
          "Every folktale teaches a lesson — honesty, greed punished, kindness rewarded, wisdom valued.",
      },
      {
        title: "Performance",
        statement:
          "Voice, gesture, song, repetition, call-and-response and audience participation.",
      },
    ],
    workedExample: {
      problem:
        "A tale explains how the chameleon got its long tongue. What type of folktale is this?",
      steps: [
        "The tale explains the origin of a natural feature.",
        "Tales explaining 'why things are' are pourquoi tales.",
        "Result: a pourquoi tale.",
      ],
      answer: "A pourquoi tale",
    },
    commonMistakes: [
      "Treating folktales as pure entertainment — they teach morals",
      "Forgetting the audience's role in oral performance",
      "Confusing trickster tales (clever hero) with hero tales",
      "Missing the cultural function of oral literature",
    ],
    realLifeLink:
      "Folktales are still told at Kenyan gatherings and ceremonies; they preserve language, values and identity across generations.",
  },
  principles: [
    {
      kind: "definition",
      title: "Folktale",
      statement:
        "A traditional story passed down orally, usually featuring animals or ordinary people and teaching a moral.",
    },
    {
      kind: "principle",
      title: "Oral performance",
      statement:
        "Oral literature is a performance art — it uses voice, gesture, song and audience participation, not just words.",
    },
  ],
  questions: [
    q1(
      "kceng-b-oral-01",
      "foundation",
      "A pourquoi tale is a folktale that:",
      mcq(
        [
          "teaches a trick",
          "explains why something is the way it is",
          "lists animals",
          "sings only",
        ],
        1,
      ),
      "explains why something is the way it is",
      ["'Pourquoi' is French for 'why' — these tales explain origins."],
    ),
    q1(
      "kceng-b-oral-02",
      "foundation",
      "In a trickster tale, the main character is usually:",
      mcq(
        [
          "a king",
          "a clever, often dishonest animal or small creature",
          "a god",
          "a child",
        ],
        1,
      ),
      "a clever, often dishonest animal or small creature",
      [
        "Tricksters like Hare, Spider and Tortoise outwit bigger opponents through cunning.",
      ],
    ),
    q1(
      "kceng-b-oral-03",
      "foundation",
      "The moral of a folktale is:",
      mcq(
        [
          "the title",
          "the lesson it teaches",
          "the setting",
          "the author's name",
        ],
        1,
      ),
      "the lesson it teaches",
      ["Folktales carry a moral — a teaching about life."],
    ),
    q1(
      "kceng-b-oral-04",
      "standard",
      "A cumulative tale is one that:",
      mcq(
        [
          "has a sad ending",
          "builds up through repeated phrases or events",
          "has no characters",
          "is only sung",
        ],
        1,
      ),
      "builds up through repeated phrases or events",
      [
        "Cumulative tales add a new element each repetition, building to a climax.",
      ],
    ),
    q1(
      "kceng-b-oral-05",
      "standard",
      "In oral performance, call-and-response means:",
      mcq(
        [
          "the audience stays silent",
          "the storyteller and audience exchange spoken refrains",
          "the actors argue",
          "the story is written down",
        ],
        1,
      ),
      "the storyteller and audience exchange spoken refrains",
      [
        "The audience joins in repeated phrases, making it a shared performance.",
      ],
    ),
    q1(
      "kceng-b-oral-06",
      "standard",
      "Animal tales in oral literature often:",
      mcq(
        [
          "are only for children",
          "use animals behaving like humans to teach lessons",
          "have no moral",
          "are written in English only",
        ],
        1,
      ),
      "use animals behaving like humans to teach lessons",
      ["Animals in folktales act like people to carry the moral."],
    ),
    q1(
      "kceng-b-oral-07",
      "standard",
      "The audience's role in oral literature is:",
      mcq(
        [
          "to stay completely silent",
          "to participate through responses, songs and memory",
          "to write down the story",
          "to direct the actors",
        ],
        1,
      ),
      "to participate through responses, songs and memory",
      [
        "Oral literature is communal — the audience is part of the performance.",
      ],
    ),
    bq({
      key: "kceng-b-oral-08",
      difficulty: "advanced",
      prompt:
        "Read this folktale summary: 'The greedy farmer filled his granary until the roof collapsed under the weight of grain. He lost everything in the rush.' What is the moral?",
      answer: text([
        "Greed leads to loss — do not take more than you can handle",
        "Do not be greedy; excessive accumulation brings ruin",
        "Hard work is always rewarded",
        "Farmers should build stronger roofs",
      ]),
      finalAnswer:
        "The moral is that greed or excessive accumulation leads to loss.",
      steps: [
        [
          "Identify what the greedy farmer did: hoarded grain until it destroyed his store.",
          "The consequence shows the punished trait — greed.",
          "M1",
        ],
        [
          "State the lesson: greed/excess leads to loss.",
          "The moral generalises the specific event into a life lesson.",
          "A1",
        ],
      ],
      notes: ["Accept 'greed is punished' or 'moderation is wise'."],
    }),
    q1(
      "kceng-b-oral-09",
      "standard",
      "Which is a feature of oral literature performance NOT found in silent reading?",
      mcq(
        [
          "the story has characters",
          "the audience participates through call-and-response and song",
          "the story has a plot",
          "there are words on a page",
        ],
        1,
      ),
      "the audience participates through call-and-response and song",
      ["Participation and performance are unique to oral delivery."],
    ),
    q1(
      "kceng-b-oral-10",
      "standard",
      "Oral literature preserves culture by:",
      mcq(
        [
          "being written in books",
          "passing stories, values and history from generation to generation by word of mouth",
          "being translated only",
          "being published online",
        ],
        1,
      ),
      "passing stories, values and history from generation to generation by word of mouth",
      ["Oral transmission carries culture across generations without writing."],
    ),
    q1(
      "kceng-b-oral-11",
      "advanced",
      "A folktale where the tortoise defeats the boastful elephant through patience and cunning is best described as:",
      mcq(
        [
          "a pourquoi tale",
          "a trickster tale",
          "a cumulative tale",
          "a ballad",
        ],
        1,
      ),
      "a trickster tale",
      [
        "A small, clever character outwitting a bigger opponent is the trickster pattern.",
      ],
    ),
    q1(
      "kceng-b-oral-12",
      "foundation",
      "Riddles in oral literature serve mainly to:",
      mcq(
        [
          "record history",
          "entertain and test wit through wordplay",
          "teach farming",
          "give directions",
        ],
        1,
      ),
      "entertain and test wit through wordplay",
      ["Riddles are playful puzzles that sharpen the mind."],
    ),
    q1(
      "kceng-b-oral-13",
      "advanced",
      "Praise poems (sung in honour of heroes or chiefs) function to:",
      mcq(
        [
          "entertain only",
          "honour achievements and preserve the memory of great deeds",
          "give weather reports",
          "sell goods",
        ],
        1,
      ),
      "honour achievements and preserve the memory of great deeds",
      ["Praise poetry commemorates heroes and reinforces cultural values."],
    ),
    q1(
      "kceng-b-oral-14",
      "foundation",
      "Oral literature was the main form of literature before:",
      mcq(["printing", "writing was invented", "the internet", "schools"], 1),
      "writing was invented",
      ["Oral literature predates writing — it was passed by word of mouth."],
    ),
  ],
});

export const kcseEngF1ExpandB: StrandSeed[] = [
  {
    slug: "writing-skills-expanded",
    title: "Writing Skills (Expanded)",
    subStrands: [
      {
        slug: "formal-letter-writing",
        title: "Formal letter writing",
        description:
          "Layout, register, salutations, closings and purposes of formal letters.",
        concepts: [formalLetter],
      },
      {
        slug: "narrative-writing",
        title: "Narrative writing",
        description:
          "Story elements, point of view, dialogue, description and showing emotion.",
        concepts: [narrativeWriting],
      },
      {
        slug: "speech-writing",
        title: "Speech writing",
        description:
          "Speech structure, persuasive devices and audience adaptation.",
        concepts: [speechWriting],
      },
      {
        slug: "summary-writing",
        title: "Summary writing",
        description:
          "Selecting main points, paraphrasing, word limits and note form.",
        concepts: [summaryWriting],
      },
      {
        slug: "article-writing",
        title: "Article writing",
        description:
          "Headlines, bylines, introductions, body and journalistic style.",
        concepts: [articleWriting],
      },
      {
        slug: "essay-writing",
        title: "Essay writing",
        description:
          "Essay types, thesis statements, paragraphing and linking words.",
        concepts: [essayWriting],
      },
    ],
  },
  {
    slug: "literature-analysis-expanded",
    title: "Literature Analysis (Expanded)",
    subStrands: [
      {
        slug: "poetry-analysis",
        title: "Poetry analysis",
        description:
          "Rhyme, rhythm, stanzas, figures of speech, imagery and interpretation.",
        concepts: [poetryElements],
      },
      {
        slug: "drama-analysis",
        title: "Drama analysis",
        description:
          "Plays: dialogue, stage directions, soliloquy, aside and dramatic irony.",
        concepts: [dramaElements],
      },
      {
        slug: "prose-analysis",
        title: "Prose analysis",
        description:
          "Novels: plot, character, setting, theme, narrator and characterisation.",
        concepts: [proseReading],
      },
      {
        slug: "oral-literature-analysis",
        title: "Oral literature analysis",
        description:
          "Folktale types, morals, performance features and audience participation.",
        concepts: [oralLiteratureDeep],
      },
    ],
  },
];
