import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 11 English — expansion strand A.
 * Covers NEW topics not in the four existing strands (literature basics,
 * summary and complex sentences, comprehension skills, formal/imaginative
 * writing, essays and reviews): oral literature (forms, performance and
 * functions), poetry (forms and analysis) and drama (elements and analysis
 * of plays). Question keys are prefixed "eng11a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams (plain-text labels only)                            */
/* ------------------------------------------------------------------ */

const oralFormsTable = table(
  ["Form", "Description", "Example"],
  [
    ["Folktale", "A traditional narrative told for entertainment and teaching", "The Hare and the Hyena"],
    ["Proverb", "A short saying that expresses wisdom", "Haraka haraka haina baraka"],
    ["Riddle", "A puzzle that uses imagery and misdirection", "I have a head but no eyes"],
    ["Song", "Oral poetry performed with music or rhythm", "Work song or lullaby"],
    ["Praise poetry", "Oral verse praising a person or community", "Oral praise of a hero or chief"],
    ["Myth", "A traditional story explaining creation or natural phenomena", "Stories of the origin of rain"],
  ],
  "Forms of oral literature",
);

const performanceFlow = flow(
  "Performing oral literature",
  [
    ["Choose the occasion", "Naming ceremony, wedding, initiation or harvest."],
    ["Adapt the text", "The performer changes details to fit the audience and event."],
    ["Engage the audience", "Use call-and-response, repetition and gestures."],
    ["Transmit values", "Weave in proverbs, moral lessons and cultural knowledge."],
  ],
  { caption: "Oral literature lives through performance and audience participation." },
);

const poetryFormsTable = table(
  ["Form", "Structure", "Typical purpose"],
  [
    ["Sonnet", "14 lines, often in iambic pentameter", "Explore love or an idea in a compact form"],
    ["Ode", "Formal lyric poem in stanzas", "Praise or celebrate a person, thing or event"],
    ["Elegy", "Mournful lyric poem", "Mourn the dead or express sorrow"],
    ["Ballad", "Narrative poem in quatrains, often with refrain", "Tell a story, often of love or heroism"],
    ["Haiku", "Three lines of 5-7-5 syllables", "Capture a moment of nature or insight"],
    ["Free verse", "No fixed metre or rhyme", "Express modern, flexible ideas"],
  ],
  "Common forms of poetry",
);

const poeticDevicesTable = table(
  ["Device", "What it does", "Example"],
  [
    ["Imagery", "Creates pictures in the mind through the senses", "The red sun sank into the lake"],
    ["Alliteration", "Repeats initial consonant sounds for rhythm", "soft silver sounds of sleep"],
    ["Assonance", "Repeats vowel sounds", "the rain in Spain stays mainly in the plain"],
    ["Metaphor", "Compares two things directly", "life is a journey"],
    ["Enjambment", "Carries a sentence over a line break", "I wandered lonely as a / cloud"],
    ["Caesura", "A pause in the middle of a line", "To be, or not to be — that is the question"],
  ],
  "Devices used in poetry",
);

const dramaElementsTable = table(
  ["Element", "What it means", "Example"],
  [
    ["Plot", "The sequence of events in the play", "A stranger arrives and reveals a secret"],
    ["Character", "A person in the play", "The greedy uncle who wants the land"],
    ["Dialogue", "The words spoken by characters", "An argument between siblings"],
    ["Stage directions", "Instructions in brackets for actors and directors", "(She storms out)"],
    ["Conflict", "The struggle driving the play", "Family feud over inheritance"],
    ["Theme", "The central idea or message", "The corrupting power of greed"],
  ],
  "Elements of drama",
);

const playStructureFlow = flow(
  "Structure of a play",
  [
    ["Act and Scene", "Plays divide into acts; acts divide into scenes."],
    ["Exposition", "Characters, setting and situation are introduced."],
    ["Rising action", "Conflict develops through events and decisions."],
    ["Climax", "The turning point of highest tension."],
    ["Denouement", "The conflict resolves and loose ends are tied."],
  ],
  { caption: "A play follows an arc of tension from exposition to denouement." },
);

/* ------------------------------------------------------------------ */
/* 1. Oral literature: forms                                            */
/* ------------------------------------------------------------------ */

const oralForms = makeConcept({
  slug: "eng11a-oral-forms",
  title: "Forms of oral literature",
  summary:
    "Identify and describe the forms of oral literature: folktales, proverbs, riddles, songs, praise poetry, myths and legends.",
  lesson: {
    objectives: [
      "Define oral literature and its main forms",
      "Distinguish between folktales, proverbs, riddles and songs",
      "Recognise praise poetry, myths and legends",
      "Explain how each form functions in the community",
    ],
    explanation: [
      "Oral literature is literature transmitted by word of mouth from one generation to another, without being written down. It includes narratives, songs, poems, proverbs, riddles and praise poetry. Because it is performed, it changes slightly with each telling, yet its core meaning and lessons remain.",
      "A folktale is a traditional story told for entertainment and teaching — for example, animal tales like the hare and the hyena that carry moral lessons. A proverb is a short, wise saying such as 'Haraka haraka haina baraka' (hurry hurry has no blessing), used to advise or warn. A riddle is a puzzle built on imagery and misdirection that tests wit and knowledge.",
      "Songs of oral literature include work songs, lullabies and praise songs. Work songs accompany labour and set rhythm; lullabies soothe children; praise poetry honours heroes, chiefs or communities with elevated, hyperbolic language. A myth explains creation or natural phenomena, while a legend narrates the deeds of real or semi-legendary figures.",
      "In Kenya, oral literature is rich across communities: the Luo tell tales of Juok and the trickster, the Kikuyu have riddles and proverbs, and the Maasai are famous for their jumping songs and oral histories. These forms preserve language, history, values and identity.",
    ],
    keyFacts: [
      {
        title: "Oral literature",
        statement: "Literature transmitted orally, not written down.",
      },
      {
        title: "Folktale",
        statement: "A traditional narrative that entertains and teaches.",
      },
      {
        title: "Proverb",
        statement: "A short wise saying used to advise or warn.",
      },
      {
        title: "Riddle",
        statement: "A puzzle using imagery that tests wit.",
      },
      {
        title: "Praise poetry",
        statement: "Oral verse that praises a person or community.",
      },
    ],
    workedExample: {
      problem:
"Classify each item: (a) 'The hare tricked the hyena and escaped', (b) 'Pole pole ndiyo mwendo', (c) 'What has a neck but no head?'",
      steps: [
        "(a) is a narrative about animals teaching a lesson — a folktale.",
        "(b) is a short saying about patience — a proverb.",
        "(c) is a puzzle with a hidden answer — a riddle.",
      ],
      answer: "(a) folktale, (b) proverb, (c) riddle",
    },
    commonMistakes: [
      "Confusing proverbs with riddles — a proverb teaches wisdom, a riddle asks a question",
      "Thinking oral literature is only stories — it also includes songs, poetry and sayings",
      "Treating myths and legends as the same — myths explain natural phenomena, legends narrate heroic deeds",
    ],
    realLifeLink:
      "Kenyan communities still perform oral literature at weddings, naming ceremonies and harvests; KCSE papers often test identification of these forms.",
    diagrams: [oralFormsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Oral literature",
      statement:
        "Literature created and transmitted orally, living through performance rather than writing.",
    },
    {
      kind: "principle",
      title: "Form follows function",
      statement:
        "Each form of oral literature serves a purpose: riddles test wit, proverbs teach, praise poetry honours.",
    },
  ],
  questions: [
    q1(
      "eng11a-oral-01",
      "foundation",
      "Oral literature is best defined as:",
      mcq(
        [
          "Any story written in a book",
          "Literature transmitted by word of mouth, not written down",
          "Only poems printed in newspapers",
          "Drama performed on television",
        ],
        1,
      ),
      "Literature transmitted by word of mouth, not written down",
      ["Oral literature is passed on orally from generation to generation."],
    ),
    q1(
      "eng11a-oral-02",
      "foundation",
      "'Haraka haraka haina baraka' is an example of:",
      mcq(["A riddle", "A proverb", "A folktale", "A song"], 1),
      "A proverb",
      ["It is a short saying expressing wisdom about haste."],
    ),
    q1(
      "eng11a-oral-03",
      "foundation",
      "A riddle is:",
      mcq(
        [
          "A story told at night",
          "A puzzle built on imagery that tests the listener's wit",
          "A song sung at a wedding",
          "A long poem praising a chief",
        ],
        1,
      ),
      "A puzzle built on imagery that tests the listener's wit",
      ["Riddles use metaphor and misdirection to hide an answer."],
    ),
    q1(
      "eng11a-oral-04",
      "foundation",
      "Praise poetry is oral verse that:",
      mcq(
        [
          "Mourns the dead",
          "Praises a person, hero or community",
          "Asks a question with a hidden answer",
          "Tells a story about animals",
        ],
        1,
      ),
      "Praises a person, hero or community",
      ["Praise poetry honours and celebrates through elevated language."],
    ),
    q1(
      "eng11a-oral-05",
      "foundation",
      "A folktale is best described as:",
      mcq(
        [
          "A short wise saying",
          "A traditional narrative told for entertainment and teaching",
          "A poem with a fixed number of lines",
          "A play performed on stage",
        ],
        1,
      ),
      "A traditional narrative told for entertainment and teaching",
      ["Folktales are traditional stories, often with animals and morals."],
    ),
    q1(
      "eng11a-oral-06",
      "foundation",
      "Which of the following is NOT a form of oral literature?",
      mcq(
        [
          "A riddle",
          "A folktale",
          "A written novel",
          "A praise song",
        ],
        2,
      ),
      "A written novel",
      ["A written novel is literature but it is not oral."],
    ),
    q1(
      "eng11a-oral-07",
      "foundation",
      "'What walks on four legs in the morning, two legs at noon and three legs in the evening?' is an example of:",
      mcq(["A proverb", "A riddle", "A lullaby", "A myth"], 1),
      "A riddle",
      ["It is a question with a hidden answer — man and his stages of life."],
    ),
    q1(
      "eng11a-oral-08",
      "foundation",
      "A lullaby is a song sung to:",
      mcq(
        ["Celebrating a harvest", "Soothe and put a child to sleep", "Challenge rivals to a dance", "Warn the community of danger"],
        1,
      ),
      "Soothe and put a child to sleep",
      ["Lullabies are gentle songs for children."],
    ),
    q1(
      "eng11a-oral-09",
      "foundation",
      "A myth is a traditional story that mainly:",
      mcq(
        ["Records exact historical dates", "Explains creation or natural phenomena", "Lists the rules of grammar", "Advertises a product"],
        1,
      ),
      "Explains creation or natural phenomena",
      ["Myths explain how the world and natural things came to be."],
    ),
    q1(
      "eng11a-oral-10",
      "foundation",
      "The main purpose of a proverb in oral literature is to:",
      mcq(
        ["Entertain with jokes", "Teach wisdom and guide behaviour", "Describe a battle", "Name a new baby"],
        1,
      ),
      "Teach wisdom and guide behaviour",
      ["Proverbs compress shared wisdom into a short saying."],
    ),
    q1(
      "eng11a-oral-11",
      "standard",
      "Explain how a riddle works, using the image of an object with human qualities.",
      text([
        "a riddle describes something indirectly using personification or metaphor so the listener must guess the real object",
        "it hides the answer behind imagery, often giving human traits to non-human things",
      ]),
      "A riddle describes something indirectly through imagery and misdirection so the listener must guess",
      [
        "Riddles never name the answer directly.",
        "They use metaphor and personification to describe features.",
      ],
    ),
    q1(
      "eng11a-oral-12",
      "standard",
      "How does a folktale teach a moral lesson? Give an example.",
      text([
        "characters face consequences for good or bad behaviour and the listener learns from their example; e.g. the greedy hyena is punished while the clever hare escapes",
        "the story shows right and wrong through plot outcomes",
      ]),
      "Through characters' experiences — good behaviour rewarded, bad punished",
      ["Folktales embed morals in the plot rather than stating them directly."],
    ),
    q1(
      "eng11a-oral-13",
      "standard",
      "State two features of praise poetry.",
      text([
        "elevated or hyperbolic language; direct address to the person praised; repetition and rhythm",
        "hyperbole, direct address, rhythm",
      ]),
      "Hyperbole, direct address and rhythmic repetition",
      ["Praise poetry exaggerates achievements and speaks directly to the subject."],
    ),
    q1(
      "eng11a-oral-14",
      "standard",
      "What is the function of a work song in a community?",
      text([
        "it coordinates labour, sets rhythm and makes heavy work easier; it also unites workers",
        "to coordinate and lighten work while building unity",
      ]),
      "To coordinate labour, set rhythm and unite workers",
      ["Work songs synchronise movements such as digging, pounding or paddling."],
    ),
    q1(
      "eng11a-oral-15",
      "standard",
      "Explain the difference between a myth and a legend.",
      text([
        "a myth explains creation or natural phenomena in imaginative terms; a legend narrates heroic or historical deeds of real or semi-legendary figures",
        "myth = supernatural explanation; legend = heroic deeds",
      ]),
      "Myths explain natural phenomena; legends recount heroic deeds",
      ["Both are traditional narratives but their subject matter differs."],
    ),
    q1(
      "eng11a-oral-16",
      "standard",
      "What does 'Pole pole ndiyo mwendo' mean, and what type of oral text is it?",
      text([
        "slowly slowly is the journey — be patient; it is a proverb",
        "patience is needed; a proverb",
      ]),
      "'Slowly slowly is the way' — a proverb teaching patience",
      ["Proverbs give advice about how to live."],
    ),
    q1(
      "eng11a-oral-17",
      "standard",
      "In the sentence 'The moon smiled at the travellers', the device used in oral poetry is:",
      mcq(
        ["Alliteration", "Personification", "Onomatopoeia", "Rhyme"],
        1,
      ),
      "Personification",
      ["The moon is given the human action of smiling."],
    ),
    q1(
      "eng11a-oral-18",
      "standard",
      "How does repetition function in oral literature?",
      text([
        "it aids memory, creates rhythm and reinforces the message; listeners remember repeated phrases easily",
        "aids memory and creates rhythm",
      ]),
      "It aids memory, creates rhythm and reinforces meaning",
      ["Since texts are not written down, repetition helps performers and audiences remember."],
    ),
    q1(
      "eng11a-oral-19",
      "standard",
      "A story begins with a peaceful village, a stranger brings trouble, and the people work together to restore peace. This structure is typical of:",
      mcq(
        ["A proverb", "A riddle", "A folktale", "A haiku"],
        2,
      ),
      "A folktale",
      ["It has a narrative arc with an introduction, complication and resolution."],
    ),
    q1(
      "eng11a-oral-20",
      "standard",
      "Why is oral literature important to a community? Give two reasons.",
      text([
        "it preserves language, history, values and identity; it educates the young through stories, proverbs and songs",
        "preserves culture and teaches values",
      ]),
      "It preserves language, history and values, and educates the young",
      ["Oral literature is the community's living archive."],
    ),
    bq({
      key: "eng11a-oral-21",
      difficulty: "advanced",
      prompt:
        "Analyse the functions of riddles in a traditional community. Give at least three functions.",
      answer: text([
        "testing wit and intelligence; teaching vocabulary and observation; providing entertainment; reinforcing social bonds through group participation",
        "tests wit, teaches vocabulary, entertains, builds social bonds",
      ]),
      finalAnswer: "Riddles test wit, teach vocabulary and observation, and entertain while bonding the community",
      steps: [
        ["Identify the cognitive function", "Riddles test wit and reasoning.", "B1"],
        ["Identify the educational function", "They teach vocabulary and observation.", "M1"],
        ["Identify the social function", "They entertain and build group bonds.", "A1"],
      ],
      notes: ["Accept any three well-explained functions."],
    }),
    bq({
      key: "eng11a-oral-22",
      difficulty: "advanced",
      prompt:
        "Compare oral literature and written literature, giving one advantage of each.",
      answer: text([
        "oral literature is performed, flexible and communal, reaching people without literacy; written literature is permanent, fixed and can reach a wider audience through books",
        "oral = performed and communal; written = permanent and fixed",
      ]),
      finalAnswer: "Oral literature is performed, flexible and communal; written literature is permanent and fixed",
      steps: [
        ["Describe oral literature", "Performed, flexible, communal, no literacy needed.", "M1"],
        ["Describe written literature", "Permanent, fixed, accessible through print.", "M1"],
        ["Give an advantage of each", "Oral reaches the illiterate; writing preserves exactly.", "A1"],
      ],
    }),
    q1(
      "eng11a-oral-23",
      "advanced",
      "Explain how 'call and response' works in oral performance and why it matters.",
      text([
        "the performer calls out a line and the audience responds with a fixed refrain; it involves the audience, keeps rhythm and makes the performance interactive",
        "performer calls, audience responds; it engages and unites them",
      ]),
      "The performer calls and the audience answers, making the performance interactive and rhythmic",
      [
        "Call-and-response turns listeners into participants.",
        "It is common in African songs, chants and praise poetry.",
      ],
    ),
    q1(
      "eng11a-oral-24",
      "advanced",
      "Discuss how oral literature can survive in a modern, literate society.",
      text([
        "through performances at ceremonies, recordings, radio and television, school programmes and digital media; also by being adapted into written forms",
        "performances, recordings, media and adaptations keep it alive",
      ]),
      "It survives through live performance, recordings, media and modern adaptations",
      ["Traditional forms adapt to new media without losing their essence."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Oral literature: performance and function                        */
/* ------------------------------------------------------------------ */

const oralPerformance = makeConcept({
  slug: "eng11a-oral-performance",
  title: "Performance and function of oral literature",
  summary:
    "Analyse how oral literature is performed: occasions, performer-audience roles, improvisation, context and community functions.",
  lesson: {
    objectives: [
      "Describe the occasions on which oral literature is performed",
      "Explain the roles of performer and audience",
      "Discuss how performers adapt texts to context",
      "Evaluate the functions oral literature serves in society",
    ],
    explanation: [
      "Oral literature is not recited in isolation — it is performed on specific occasions: naming ceremonies, weddings, initiation rites, harvest festivals, funerals and times of war or peace. The occasion shapes what is performed and how.",
      "The performer is usually a trained storyteller, praise singer or elder who masters the text, gestures, voice and timing. The audience is not passive: they respond, sing refrains, ask questions and even correct the performer. This interaction is essential — oral literature is a shared event.",
      "Performers adapt texts to the audience. They may shorten a tale, add local references, or alter a proverb to fit the situation. This flexibility is a strength: the core message survives while details change.",
      "Oral literature performs vital social functions: it educates the young, preserves history and language, resolves disputes through proverbs, marks life stages through ritual poetry, and reinforces communal identity. In modern Kenya it also appears in radio dramas, school festivals and social media.",
    ],
    keyFacts: [
      {
        title: "Occasion",
        statement: "Naming ceremonies, weddings, initiations, harvests, funerals.",
      },
      {
        title: "Performer",
        statement: "A trained storyteller or praise singer who controls voice, gesture and timing.",
      },
      {
        title: "Audience",
        statement: "Active participants who respond, sing refrains and engage.",
      },
      {
        title: "Improvisation",
        statement: "Performers adapt details to fit the audience and occasion.",
      },
    ],
    workedExample: {
      problem:
"At a naming ceremony, a praise singer honours the newborn with exaggerated claims of future greatness. Name two features of this performance.",
      steps: [
        "The occasion is a naming ceremony — a life-stage ritual.",
        "The praise singer uses hyperbole to honour the child and family.",
      ],
      answer:
        "It is performed at a ritual occasion and uses hyperbole/praise poetry",
    },
    commonMistakes: [
      "Treating the audience as passive listeners — they actively participate",
      "Forgetting that performers adapt texts to the occasion",
      "Assuming oral literature has no structure — it has set conventions and roles",
    ],
    realLifeLink:
      "Kenyan radio stations broadcast oral narratives and praise poetry; schools hold poetry festivals where students perform traditional verse.",
    diagrams: [performanceFlow],
  },
  principles: [
    {
      kind: "principle",
      title: "Performance is the text",
      statement:
        "Oral literature only exists in performance; the performer and audience co-create the event.",
    },
    {
      kind: "principle",
      title: "Occasion shapes content",
      statement:
        "What is performed depends on the ceremony, audience and purpose.",
    },
  ],
  questions: [
    q1(
      "eng11a-perf-01",
      "foundation",
      "On which occasion is oral literature MOST likely to be performed?",
      mcq(
        [
          "A mathematics examination",
          "A naming ceremony",
          "A silent library visit",
          "A computer lab session",
        ],
        1,
      ),
      "A naming ceremony",
      ["Naming ceremonies are ritual occasions for praise poetry and storytelling."],
    ),
    q1(
      "eng11a-perf-02",
      "foundation",
      "The role of the audience in oral performance is to:",
      mcq(
        [
          "Sit silently and listen only",
          "Participate through responses, refrains and reactions",
          "Write down the text",
          "Judge the performer harshly",
        ],
        1,
      ),
      "Participate through responses, refrains and reactions",
      ["The audience is an active part of oral literature."],
    ),
    q1(
      "eng11a-perf-03",
      "foundation",
      "A person who performs oral literature is called a:",
      mcq(
        ["novelist", "praise singer or storyteller", "editor", "critic"],
        1,
      ),
      "praise singer or storyteller",
      ["Performers include storytellers, praise singers and elders."],
    ),
    q1(
      "eng11a-perf-04",
      "foundation",
      "Improvisation in oral literature means the performer:",
      mcq(
        [
          "Refuses to perform",
          "Adapts details of the text to fit the audience and occasion",
          "Reads from a script",
          "Only speaks in English",
        ],
        1,
      ),
      "Adapts details of the text to fit the audience and occasion",
      ["Texts change with each performance while keeping their core."],
    ),
    q1(
      "eng11a-perf-05",
      "foundation",
      "Which of these is NOT a typical occasion for oral literature?",
      mcq(
        ["A wedding", "A harvest festival", "A stock exchange trading session", "An initiation ceremony"],
        2,
      ),
      "A stock exchange trading session",
      ["Oral literature belongs to communal and ritual occasions."],
    ),
    q1(
      "eng11a-perf-06",
      "foundation",
      "A praise singer uses hyperbole mainly to:",
      mcq(
        [
          "Confuse the audience",
          "Exaggerate achievements to honour the person praised",
          "Tell a joke",
          "Teach grammar rules",
        ],
        1,
      ),
      "Exaggerate achievements to honour the person praised",
      ["Hyperbole magnifies the subject's greatness."],
    ),
    q1(
      "eng11a-perf-07",
      "foundation",
      "Gestures and voice are important in oral performance because they:",
      mcq(
        [
          "Are required by law",
          "Add meaning, emotion and drama to the text",
          "Replace the words entirely",
          "Are only used in written drama",
        ],
        1,
      ),
      "Add meaning, emotion and drama to the text",
      ["Performance includes voice, gesture, facial expression and timing."],
    ),
    q1(
      "eng11a-perf-08",
      "foundation",
      "At a funeral, the most appropriate oral form would be:",
      mcq(
        ["A work song", "A celebratory praise poem", "A lament or mourning song", "A riddle contest"],
        2,
      ),
      "A lament or mourning song",
      ["The occasion determines the form — funerals call for mourning."],
    ),
    q1(
      "eng11a-perf-09",
      "foundation",
      "Oral literature is transmitted from one generation to the next mainly through:",
      mcq(
        ["Printed textbooks", "Performance by elders and storytellers", "Internet websites", "Silent reading"],
        1,
      ),
      "Performance by elders and storytellers",
      ["Transmission is oral and communal."],
    ),
    q1(
      "eng11a-perf-10",
      "foundation",
      "A fixed refrain that the audience repeats during a song is called:",
      mcq(["A prologue", "A chorus or response", "A stage direction", "A footnote"], 1),
      "A chorus or response",
      ["The audience's repeated line is the response in call-and-response."],
    ),
    q1(
      "eng11a-perf-11",
      "standard",
      "Explain why the audience's participation is essential to oral literature.",
      text([
        "the audience completes the performance through responses, refrains and reactions; without participation the event loses its communal character and meaning",
        "participation makes it a shared event, not a solo display",
      ]),
      "Participation makes oral literature a shared, communal event",
      ["Oral literature is co-created by performer and audience."],
    ),
    q1(
      "eng11a-perf-12",
      "standard",
      "How might a storyteller adapt a folktale for a modern school audience?",
      text([
        "by shortening the tale, using examples students understand, updating references and involving students through questions and responses",
        "shorten, modernise references and involve the audience",
      ]),
      "By adapting details, shortening and involving the audience",
      ["Improvisation keeps the core message while suiting the context."],
    ),
    q1(
      "eng11a-perf-13",
      "standard",
      "State two functions of oral literature in a community.",
      text([
        "it educates the young in values and history; it preserves language and identity; it marks life-stage rituals",
        "education, preservation of culture, ritual marking",
      ]),
      "Educating the young, preserving culture and marking rituals",
      ["Functions include education, preservation and social cohesion."],
    ),
    q1(
      "eng11a-perf-14",
      "standard",
      "What does a praise singer typically do at a wedding or naming ceremony?",
      text([
        "performs praise poetry honouring the couple or child and their families, using hyperbole and elevated language to celebrate the occasion",
        "sings praise poetry honouring the people and the occasion",
      ]),
      "Performs praise poetry honouring the people and the occasion",
      ["Praise poetry marks and elevates the ceremony."],
    ),
    q1(
      "eng11a-perf-15",
      "standard",
      "Explain the difference between the roles of performer and audience in oral literature.",
      text([
        "the performer controls the text, voice, gesture and timing; the audience responds, sings refrains, asks questions and co-creates the event",
        "performer leads; audience participates",
      ]),
      "The performer leads while the audience actively participates",
      ["Both roles are necessary for the performance to work."],
    ),
    q1(
      "eng11a-perf-16",
      "standard",
      "Why is oral literature described as 'living literature'?",
      text([
        "because it changes with each performance, adapts to new contexts and is kept alive by people rather than fixed in print",
        "it changes and adapts with each performance",
      ]),
      "It changes and adapts with each performance",
      ["Unlike written texts, oral texts are recreated every time they are performed."],
    ),
    q1(
      "eng11a-perf-17",
      "standard",
      "In oral performance, why might a performer pause and ask the audience a question?",
      text([
        "to involve them, check understanding, invite response and maintain attention; the audience's reply is part of the performance",
        "to engage and involve the audience",
      ]),
      "To involve the audience and keep them engaged",
      ["Questions turn listeners into participants."],
    ),
    q1(
      "eng11a-perf-18",
      "standard",
      "How does context (occasion and audience) affect what is performed?",
      text([
        "the occasion determines the form — praise at celebrations, mourning at funerals, teaching at initiations; the performer's language and content are chosen to suit the audience",
        "occasion and audience shape the choice of form and content",
      ]),
      "The occasion and audience determine which form is performed and how",
      ["Context is not background — it actively shapes the performance."],
    ),
    q1(
      "eng11a-perf-19",
      "standard",
      "A student says oral literature is 'dead' because young people read books. Give a counter-argument.",
      text([
        "oral literature adapts — it is performed at ceremonies, broadcast on radio and TV, shared on social media and taught in schools; its function continues even as forms change",
        "it survives through new media and performances",
      ]),
      "Oral literature survives through performances and modern media",
      ["Change of medium does not mean loss of the tradition."],
    ),
    q1(
      "eng11a-perf-20",
      "standard",
      "Which is the correct sequence of a typical oral performance?",
      mcq(
        [
          "Audience speaks first, then performer leaves",
          "Performer opens, develops the text, audience responds, performer closes",
          "Performer reads silently, audience sleeps",
          "Audience performs alone",
        ],
        1,
      ),
      "Performer opens, develops the text, audience responds, performer closes",
      ["Performances follow an opening-development-response-closing arc."],
    ),
    bq({
      key: "eng11a-perf-21",
      difficulty: "advanced",
      prompt:
        "Analyse how a praise poet might honour a Kenyan long-distance runner who has just won a championship. Mention at least three techniques.",
      answer: text([
        "hyperbole to exaggerate his speed and achievements; direct address to the runner; imagery comparing him to a lion or the wind; rhythm and repetition for dramatic effect",
        "hyperbole, direct address, imagery, rhythm",
      ]),
      finalAnswer: "Hyperbole, direct address, vivid imagery and rhythm",
      steps: [
        ["Identify hyperbole", "Exaggerate achievements for honour.", "B1"],
        ["Identify direct address", "Speak to the runner by name.", "M1"],
        ["Identify imagery and rhythm", "Compare him to animals or forces; use repetition.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-perf-22",
      difficulty: "advanced",
      prompt:
        "Discuss the view that oral literature is a communal rather than individual art form.",
      answer: text([
        "oral literature is created and owned by the community — texts are shared, performed for the group, and changed by audience response; no single author owns them, unlike written literature",
        "it is owned and created by the community, not an individual author",
      ]),
      finalAnswer: "Oral literature belongs to the community; it has no single author",
      steps: [
        ["Explain communal ownership", "Texts are shared, not authored privately.", "M1"],
        ["Explain audience role", "The audience shapes each performance.", "M1"],
        ["Contrast with writing", "Written works have fixed authors; oral works do not.", "A1"],
      ],
    }),
    q1(
      "eng11a-perf-23",
      "advanced",
      "Evaluate the claim that recording oral performances on phones threatens the tradition. Give a balanced judgement.",
      text([
        "recordings can preserve texts that might be lost and spread them widely, but they can also reduce live performance and audience participation; the tradition survives if recordings complement rather than replace performance",
        "recordings preserve but may weaken live participation; balance needed",
      ]),
      "Recordings preserve texts but can weaken live participation — they should complement performance",
      [
        "Weigh preservation against loss of interactivity.",
        "A reasoned judgement is required, not a one-sided answer.",
      ],
    ),
    q1(
      "eng11a-perf-24",
      "advanced",
      "Explain how a storyteller might use a proverb to settle a dispute at a community meeting.",
      text([
        "by choosing a proverb that captures the wisdom relevant to the dispute — for example one about patience or fairness — the performer guides the parties toward agreement without direct accusation",
        "a fitting proverb applies shared wisdom to guide resolution",
      ]),
      "A well-chosen proverb applies shared wisdom to guide the parties to agreement",
      ["Proverbs mediate because they carry communal authority."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Poetry: forms                                                    */
/* ------------------------------------------------------------------ */

const poetryForms = makeConcept({
  slug: "eng11a-poetry-forms",
  title: "Forms of poetry",
  summary:
    "Identify and describe the main forms of poetry: sonnet, ode, elegy, ballad, haiku and free verse.",
  lesson: {
    objectives: [
      "Define the main forms of poetry",
      "Identify structural features of each form",
      "Match a poem to its form from its features",
      "Explain the purpose each form serves",
    ],
    explanation: [
      "Poetry takes many forms, each with its own structure and purpose. A sonnet is a 14-line poem, often in iambic pentameter, traditionally exploring love or a single idea. An ode is a formal lyric poem written in stanzas to praise or celebrate a person, thing or event.",
      "An elegy is a mournful lyric poem that grieves the dead or expresses deep sorrow. A ballad is a narrative poem, usually in quatrains with a refrain, that tells a story — often of love, heroism or the supernatural.",
      "A haiku is a Japanese form of three lines with 5-7-5 syllables, capturing a single moment, often of nature. Free verse has no fixed metre or rhyme scheme; it uses rhythm and line breaks freely to suit modern expression.",
      "In Kenyan schools, students meet these forms in anthologies: sonnets and odes in literary study, ballads in narrative poetry, and free verse in contemporary writing. Recognising form helps you understand what a poem is trying to do.",
    ],
    keyFacts: [
      {
        title: "Sonnet",
        statement: "14 lines, often iambic pentameter; explores one idea.",
      },
      {
        title: "Ode",
        statement: "Formal lyric poem praising or celebrating.",
      },
      {
        title: "Elegy",
        statement: "Mournful poem grieving the dead.",
      },
      {
        title: "Ballad",
        statement: "Narrative poem in quatrains with a refrain.",
      },
      {
        title: "Haiku",
        statement: "Three lines of 5-7-5 syllables capturing a moment.",
      },
      {
        title: "Free verse",
        statement: "No fixed metre or rhyme; flexible modern form.",
      },
    ],
    workedExample: {
      problem:
"A poem has three lines of five, seven and five syllables and describes a frog beside a pond. Identify the form.",
      steps: [
        "Three lines with 5-7-5 syllables is the haiku pattern.",
        "The single nature image fits haiku's purpose.",
      ],
      answer: "Haiku",
    },
    commonMistakes: [
      "Confusing ode and elegy — ode praises, elegy mourns",
      "Thinking all poems rhyme — free verse has no fixed rhyme",
      "Assuming sonnets are always about love — they can explore any single idea",
      "Forgetting ballads tell stories — they are narrative, not just lyric",
    ],
    realLifeLink:
      "KCSE literature papers include poems in various forms; identifying the form is often the first step in analysis.",
    diagrams: [poetryFormsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Poetic form",
      statement:
        "The structure of a poem — its line count, metre, rhyme and stanza pattern.",
    },
    {
      kind: "principle",
      title: "Form serves purpose",
      statement:
        "Each form is suited to a purpose: elegy to mourn, ode to praise, ballad to narrate.",
    },
  ],
  questions: [
    q1(
      "eng11a-pf-01",
      "foundation",
      "A sonnet typically has how many lines?",
      mcq(["10 lines", "12 lines", "14 lines", "16 lines"], 2),
      "14 lines",
      ["A sonnet has 14 lines, often in iambic pentameter."],
    ),
    q1(
      "eng11a-pf-02",
      "foundation",
      "An ode is a poem that:",
      mcq(
        ["Mourns the dead", "Praises or celebrates a person, thing or event", "Tells a ballad story", "Asks a riddle"],
        1,
      ),
      "Praises or celebrates a person, thing or event",
      ["Odes are formal poems of praise."],
    ),
    q1(
      "eng11a-pf-03",
      "foundation",
      "An elegy is written to:",
      mcq(
        ["Celebrate a wedding", "Mourn the dead or express deep sorrow", "Describe a landscape", "Give instructions"],
        1,
      ),
      "Mourn the dead or express deep sorrow",
      ["Elegies are poems of grief."],
    ),
    q1(
      "eng11a-pf-04",
      "foundation",
      "A haiku consists of:",
      mcq(
        ["Fourteen lines", "Three lines of 5-7-5 syllables", "Rhyming couplets only", "A single long line"],
        1,
      ),
      "Three lines of 5-7-5 syllables",
      ["Haiku follows the 5-7-5 syllable pattern."],
    ),
    q1(
      "eng11a-pf-05",
      "foundation",
      "A ballad is best described as:",
      mcq(
        ["A mournful poem", "A narrative poem often in quatrains with a refrain", "A 14-line love poem", "A three-line nature poem"],
        1,
      ),
      "A narrative poem often in quatrains with a refrain",
      ["Ballads tell stories through verse."],
    ),
    q1(
      "eng11a-pf-06",
      "foundation",
      "Free verse is poetry that:",
      mcq(
        ["Must rhyme perfectly", "Has no fixed metre or rhyme scheme", "Always has 14 lines", "Is only about nature"],
        1,
      ),
      "Has no fixed metre or rhyme scheme",
      ["Free verse frees the poet from fixed structure."],
    ),
    q1(
      "eng11a-pf-07",
      "foundation",
      "Which poem form is most suitable for mourning a lost friend?",
      mcq(["Ode", "Elegy", "Haiku", "Ballad"], 1),
      "Elegy",
      ["Elegies express grief and mourning."],
    ),
    q1(
      "eng11a-pf-08",
      "foundation",
      "A poem praising Mount Kenya would most likely be an:",
      mcq(["Elegy", "Ode", "Ballad", "Lament"], 1),
      "Ode",
      ["Odes celebrate and praise subjects."],
    ),
    q1(
      "eng11a-pf-09",
      "foundation",
      "The refrain in a ballad is:",
      mcq(
        ["The title of the poem", "A repeated line or phrase between stanzas", "A stage direction", "A footnote"],
        1,
      ),
      "A repeated line or phrase between stanzas",
      ["Refrains give ballads their song-like quality."],
    ),
    q1(
      "eng11a-pf-10",
      "foundation",
      "Iambic pentameter means a line has:",
      mcq(
        ["Five rhyming lines", "Five iambic feet (ten syllables)", "No fixed syllables", "Seven syllables only"],
        1,
      ),
      "Five iambic feet (ten syllables)",
      ["Pentameter = five feet; iamb = unstressed-stressed pair."],
    ),
    q1(
      "eng11a-pf-11",
      "standard",
      "A poem has 14 lines, explores one idea about time, and uses a strict rhyme scheme. Identify the form and explain your reasoning.",
      text([
        "a sonnet — it has 14 lines and explores a single idea in a compact, structured form",
        "sonnet; 14 lines and one central idea",
      ]),
      "Sonnet — 14 lines exploring one idea",
      ["The 14-line structure and single focus identify the sonnet."],
    ),
    q1(
      "eng11a-pf-12",
      "standard",
      "Distinguish between an ode and an elegy.",
      text([
        "an ode praises or celebrates; an elegy mourns the dead or expresses sorrow",
        "ode = praise; elegy = mourning",
      ]),
      "Ode celebrates; elegy mourns",
      ["Both are lyric forms but their emotional purpose differs."],
    ),
    q1(
      "eng11a-pf-13",
      "standard",
      "Why might a poet choose free verse instead of a fixed form?",
      text([
        "to express modern, flexible or experimental ideas without the constraints of metre and rhyme; to let the subject determine the shape",
        "freedom from fixed structure suits modern expression",
      ]),
      "Free verse allows flexible, modern expression unconstrained by metre and rhyme",
      ["Form should serve the poem's purpose."],
    ),
    q1(
      "eng11a-pf-14",
      "standard",
      "A poem tells the story of a soldier's last letter home in four-line stanzas with a repeated line. Identify the form.",
      text([
        "a ballad — it is a narrative poem in quatrains with a refrain",
        "ballad; narrative quatrains with refrain",
      ]),
      "Ballad — narrative poem in quatrains with a refrain",
      ["Story + quatrains + repeated line = ballad."],
    ),
    q1(
      "eng11a-pf-15",
      "standard",
      "Write a three-line haiku about rain (5-7-5 syllables).",
      text([
        "e.g. Soft rain on tin roofs (5) / whispers secrets to the sleeping (7) / earth drinks and dreams again (5)",
        "any correct 5-7-5 haiku about rain",
      ]),
      "Any haiku with 5-7-5 syllable pattern about rain",
      ["Count syllables carefully: line 1 = 5, line 2 = 7, line 3 = 5."],
    ),
    q1(
      "eng11a-pf-16",
      "standard",
      "What is the main purpose of a ballad's refrain?",
      text([
        "to repeat a key line that reinforces the story's mood, theme or emotion and gives the poem a song-like rhythm",
        "reinforces mood and theme through repetition",
      ]),
      "To reinforce mood and theme through repetition",
      ["Refrains make ballads memorable and musical."],
    ),
    q1(
      "eng11a-pf-17",
      "standard",
      "Explain why the sonnet's fixed structure is both a limitation and an advantage.",
      text([
        "the fixed 14-line form limits length but forces the poet to be concise and precise; the constraint can intensify the poem's focus and power",
        "constraint forces concision and intensifies focus",
      ]),
      "The fixed form limits length but intensifies focus and precision",
      ["Constraints can sharpen rather than weaken expression."],
    ),
    q1(
      "eng11a-pf-18",
      "standard",
      "A poem celebrates the birth of a child with joy and praise. Which two forms could suit it, and why?",
      text([
        "an ode (formal praise) or a lyric poem; both allow celebration of a person or event",
        "ode or celebratory lyric",
      ]),
      "Ode or lyric poem — both suit celebration",
      ["Match form to purpose: praise calls for ode or lyric."],
    ),
    q1(
      "eng11a-pf-19",
      "standard",
      "What distinguishes a lyric poem from a narrative poem?",
      text([
        "a lyric expresses emotion or thought directly (I, me); a narrative tells a story with plot and characters",
        "lyric = emotion; narrative = story",
      ]),
      "Lyric expresses feeling; narrative tells a story",
      ["Lyric is personal expression; narrative is storytelling."],
    ),
    q1(
      "eng11a-pf-20",
      "standard",
      "In a haiku about a crane, the poet focuses on one moment of nature. Why is brevity essential to the form?",
      text([
        "the haiku captures a single instant of insight; brevity forces precision and leaves room for the reader to complete the image",
        "brevity captures one moment and invites reader participation",
      ]),
      "Brevity captures a single moment and invites the reader to complete the image",
      ["Haiku values suggestion over explanation."],
    ),
    bq({
      key: "eng11a-pf-21",
      difficulty: "advanced",
      prompt:
        "Compare the sonnet and the ode as forms of praise. How do their structures differ and what effect does each create?",
      answer: text([
        "the sonnet compresses praise into 14 lines with a tight rhyme scheme, creating intensity; the ode uses longer stanzas for expansive, ceremonial praise",
        "sonnet = compact and intense; ode = expansive and ceremonial",
      ]),
      finalAnswer: "The sonnet compresses praise into intense 14 lines; the ode expands it ceremonially",
      steps: [
        ["Describe sonnet structure", "14 lines, tight rhyme, single focus.", "M1"],
        ["Describe ode structure", "Stanzas, formal, expansive.", "M1"],
        ["Compare effects", "Sonnet = intensity; ode = grandeur.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-pf-22",
      difficulty: "advanced",
      prompt:
        "A contemporary Kenyan poet writes about city life without rhyme or fixed line length. Justify her choice of free verse.",
      answer: text([
        "free verse suits modern urban experience — its flexibility mirrors the fragmented, fast-paced city; fixed forms might feel too formal or traditional for the subject",
        "free verse mirrors modern urban fragmentation and pace",
      ]),
      finalAnswer: "Free verse suits the subject — its flexibility mirrors modern urban life",
      steps: [
        ["Identify the form", "No rhyme or fixed metre = free verse.", "B1"],
        ["Link form to subject", "Flexibility mirrors city life's pace and fragmentation.", "M1"],
        ["Evaluate the choice", "Appropriate because form serves the subject.", "A1"],
      ],
    }),
    q1(
      "eng11a-pf-23",
      "advanced",
      "Analyse how a ballad's refrain might function in a poem about migration, giving a possible refrain.",
      text([
        "the refrain could be 'the road remembers our names' repeated at key moments; it reinforces the theme of displacement and keeps the story's rhythm",
        "a refrain like 'the road remembers' reinforces displacement and rhythm",
      ]),
      "A refrain reinforces the theme of displacement through repetition",
      ["The refrain should echo the poem's central emotion or idea."],
    ),
    q1(
      "eng11a-pf-24",
      "advanced",
      "Evaluate the claim that 'all poems must rhyme to be good poetry.'",
      text([
        "the claim is false — free verse and blank verse are respected forms; quality depends on imagery, rhythm, emotion and insight, not rhyme alone",
        "false; many great poems do not rhyme",
      ]),
      "False — rhyme is not required for good poetry",
      ["Great poetry exists in many forms; rhyme is one tool among many."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Poetry: analysis                                                  */
/* ------------------------------------------------------------------ */

const poetryAnalysis = makeConcept({
  slug: "eng11a-poetry-analysis",
  title: "Analysing poetry",
  summary:
    "Analyse poems using imagery, tone, mood, figures of speech, sound devices and structure to uncover meaning.",
  lesson: {
    objectives: [
      "Identify imagery, tone, mood and figures of speech in poems",
      "Explain the effect of sound devices such as alliteration and assonance",
      "Analyse how structure — stanza, line break, refrain — creates meaning",
      "Relate poetic techniques to the poem's theme",
    ],
    explanation: [
      "Analysing poetry means asking how the poem creates its effects. Imagery appeals to the senses — sight, sound, smell, taste, touch — to make the reader see and feel the scene. A poet's word choices build pictures that carry emotion.",
      "Tone is the poet's attitude toward the subject — joyful, bitter, ironic, tender. Mood is the feeling the poem creates in the reader. They are related but different: tone belongs to the speaker, mood to the reader's experience.",
      "Figures of speech — simile, metaphor, personification — deepen meaning. Sound devices like alliteration (repeated initial consonants), assonance (repeated vowels) and onomatopoeia (sound words) create rhythm and music. Enjambment carries meaning across line breaks; caesura creates a pause.",
      "Structure matters: stanza breaks, line lengths and refrains organise the poem's movement. Always connect technique to meaning — do not just name 'metaphor'; explain what the comparison suggests about the subject and theme.",
    ],
    keyFacts: [
      {
        title: "Imagery",
        statement: "Language that appeals to the senses to create pictures.",
      },
      {
        title: "Tone",
        statement: "The poet's attitude toward the subject.",
      },
      {
        title: "Mood",
        statement: "The feeling the poem creates in the reader.",
      },
      {
        title: "Alliteration / assonance",
        statement: "Repeated consonant sounds / repeated vowel sounds.",
      },
      {
        title: "Enjambment",
        statement: "A sentence continuing across a line break.",
      },
    ],
    workedExample: {
      problem:
"In 'The harvest moon rose fat and golden over the sleeping fields', identify one image and one sound device.",
      steps: [
        "Image: the moon as 'fat and golden' rising over fields — visual imagery.",
        "Sound: the soft 'f' and 's' sounds create a gentle rhythm.",
      ],
      answer: "Visual imagery of the golden moon; soft consonant sounds",
    },
    commonMistakes: [
      "Naming a device without explaining its effect",
      "Confusing tone (poet's attitude) with mood (reader's feeling)",
      "Ignoring structure — line breaks and stanzas carry meaning",
      "Retelling the poem instead of analysing how it works",
    ],
    realLifeLink:
      "KCSE poetry questions ask candidates to comment on imagery, tone and theme — analysis skills directly earn marks.",
    diagrams: [poeticDevicesTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Technique to meaning",
      statement:
        "Always link a poetic device to its effect on meaning, mood or theme.",
    },
    {
      kind: "definition",
      title: "Tone vs mood",
      statement:
        "Tone is the speaker's attitude; mood is the reader's emotional response.",
    },
  ],
  questions: [
    q1(
      "eng11a-pa-01",
      "foundation",
      "Imagery in poetry is:",
      mcq(
        [
          "A list of difficult words",
          "Language that appeals to the senses to create pictures",
          "A type of rhyme scheme",
          "A stage direction",
        ],
        1,
      ),
      "Language that appeals to the senses to create pictures",
      ["Imagery makes the reader see, hear, smell, taste or feel."],
    ),
    q1(
      "eng11a-pa-02",
      "foundation",
      "Tone refers to:",
      mcq(
        ["The length of the poem", "The poet's attitude toward the subject", "The number of stanzas", "The poem's title"],
        1,
      ),
      "The poet's attitude toward the subject",
      ["Tone is the speaker's attitude — joyful, bitter, ironic."],
    ),
    q1(
      "eng11a-pa-03",
      "foundation",
      "Mood is:",
      mcq(
        ["The poet's attitude", "The feeling the poem creates in the reader", "The poem's rhyme scheme", "The poet's biography"],
        1,
      ),
      "The feeling the poem creates in the reader",
      ["Mood is the reader's emotional experience."],
    ),
    q1(
      "eng11a-pa-04",
      "foundation",
      "Alliteration is the repetition of:",
      mcq(
        ["Vowel sounds", "Initial consonant sounds", "Whole words", "Line lengths"],
        1,
      ),
      "Initial consonant sounds",
      ["Alliteration repeats consonant sounds at word beginnings."],
    ),
    q1(
      "eng11a-pa-05",
      "foundation",
      "Assonance is the repetition of:",
      mcq(
        ["Consonant sounds", "Vowel sounds", "Whole lines", "Stanza breaks"],
        1,
      ),
      "Vowel sounds",
      ["Assonance repeats vowel sounds within words."],
    ),
    q1(
      "eng11a-pa-06",
      "foundation",
      "Enjambment occurs when:",
      mcq(
        [
          "A poem ends",
          "A sentence continues across a line break",
          "Two words rhyme",
          "A stanza has four lines",
        ],
        1,
      ),
      "A sentence continues across a line break",
      ["Enjambment carries meaning over the line break."],
    ),
    q1(
      "eng11a-pa-07",
      "foundation",
      "In the line 'The wind whispered secrets to the sleeping trees', the device is:",
      mcq(
        ["Simile", "Metaphor", "Personification", "Onomatopoeia"],
        2,
      ),
      "Personification",
      ["The wind is given the human action of whispering secrets."],
    ),
    q1(
      "eng11a-pa-08",
      "foundation",
      "A stanza is:",
      mcq(
        ["A single word", "A group of lines forming a unit in a poem", "The poem's title", "A type of rhyme"],
        1,
      ),
      "A group of lines forming a unit in a poem",
      ["Stanzas are the paragraphs of poetry."],
    ),
    q1(
      "eng11a-pa-09",
      "foundation",
      "Onomatopoeia is:",
      mcq(
        ["A repeated vowel sound", "A word that imitates a sound", "A comparison using 'as'", "A pause in a line"],
        1,
      ),
      "A word that imitates a sound",
      ["Examples: buzz, crash, whisper, bang."],
    ),
    q1(
      "eng11a-pa-10",
      "foundation",
      "A caesura in a line of poetry is:",
      mcq(
        ["A repeated word", "A pause in the middle of a line", "A stanza break", "A type of rhyme"],
        1,
      ),
      "A pause in the middle of a line",
      ["Caesura creates a dramatic pause within the line."],
    ),
    q1(
      "eng11a-pa-11",
      "standard",
      "In the line 'The city groaned under the weight of a million lives', identify the device and its effect.",
      text([
        "personification — the city is given the human action of groaning; it suggests the city is suffering or strained",
        "personification; suggests the city is suffering",
      ]),
      "Personification — the city groans, suggesting suffering or strain",
      ["Link the device to its effect on meaning."],
    ),
    q1(
      "eng11a-pa-12",
      "standard",
      "How do alliteration and assonance differ? Give an example of each.",
      text([
        "alliteration repeats initial consonant sounds ('soft silver sounds'); assonance repeats vowel sounds ('the rain in Spain')",
        "alliteration = consonants; assonance = vowels",
      ]),
      "Alliteration repeats consonants; assonance repeats vowels",
      ["Both create musical effects through sound."],
    ),
    q1(
      "eng11a-pa-13",
      "standard",
      "Explain how enjambment can affect the meaning of a poem.",
      text([
        "it carries a sentence across a line break so the reader's eye and meaning flow continuously; it can create speed, suspense or a sense of unfinished thought",
        "it creates flow, speed or suspense across lines",
      ]),
      "Enjambment creates flow, speed or suspense across line breaks",
      ["Line breaks are meaningful, not just visual."],
    ),
    q1(
      "eng11a-pa-14",
      "standard",
      "Distinguish between tone and mood, using a poem about a storm as an example.",
      text([
        "tone is the speaker's attitude — perhaps fearful or awed; mood is the feeling created in the reader — tension or dread",
        "tone = speaker's attitude; mood = reader's feeling",
      ]),
      "Tone is the speaker's attitude; mood is the reader's feeling",
      ["They are related but belong to different perspectives."],
    ),
    q1(
      "eng11a-pa-15",
      "standard",
      "In 'Life is a journey, not a destination', identify the device and explain its effect.",
      text([
        "metaphor — life is compared directly to a journey; it suggests life involves movement, experience and purpose",
        "metaphor; life compared to a journey",
      ]),
      "Metaphor — life compared directly to a journey",
      ["A metaphor compares without 'like' or 'as'."],
    ),
    q1(
      "eng11a-pa-16",
      "standard",
      "Why might a poet use short, abrupt lines in a poem about panic?",
      text([
        "short lines create a breathless, urgent rhythm that mirrors the panic; the form enacts the emotion",
        "short lines create urgency matching the panic",
      ]),
      "Short lines create an urgent rhythm that mirrors panic",
      ["Form can imitate content."],
    ),
    q1(
      "eng11a-pa-17",
      "standard",
      "What is the effect of repeating a key word or line at the end of each stanza?",
      text([
        "it acts as a refrain, reinforcing the theme or emotion and creating a musical, memorable structure",
        "refrain reinforces theme and creates rhythm",
      ]),
      "A refrain reinforces the theme and creates rhythm",
      ["Repetition marks structure and emphasises meaning."],
    ),
    q1(
      "eng11a-pa-18",
      "standard",
      "Explain how sensory imagery can make a poem about a market vivid.",
      text([
        "by appealing to sight (colourful stalls), sound (shouting, bargaining), smell (spices) and touch (crowds), the reader experiences the market directly",
        "sensory details let the reader experience the market",
      ]),
      "Sensory imagery lets the reader experience the market directly",
      ["The more senses engaged, the more vivid the image."],
    ),
    q1(
      "eng11a-pa-19",
      "standard",
      "A poem ends with the line 'And still the river flows.' What might this suggest about the poem's theme?",
      text([
        "it suggests continuity, resilience or the passage of time — things change but some forces endure",
        "continuity or resilience; some things endure",
      ]),
      "It suggests continuity — some things endure despite change",
      ["Look for the broader idea the final image represents."],
    ),
    q1(
      "eng11a-pa-20",
      "standard",
      "How does a poet's choice of concrete nouns differ from abstract nouns in creating imagery?",
      text([
        "concrete nouns name physical things the reader can picture ('mango', 'matatu', 'dust'); abstract nouns name ideas ('freedom', 'love') and need imagery to become vivid",
        "concrete nouns create pictures; abstract nouns need imagery",
      ]),
      "Concrete nouns create pictures; abstract nouns need imagery to become vivid",
      ["Concrete detail grounds abstract emotion."],
    ),
    bq({
      key: "eng11a-pa-21",
      difficulty: "advanced",
      prompt:
        "Analyse how sound devices might contribute to meaning in a poem about rain. Mention two devices and their effects.",
      answer: text([
        "alliteration of soft sounds ('soft silver rain') creates a gentle, soothing effect; onomatopoeia ('patter', 'drip') imitates the actual sound of rain, immersing the reader",
        "alliteration for mood; onomatopoeia for immersion",
      ]),
      finalAnswer: "Soft alliteration creates mood; onomatopoeia immerses the reader in the rain's sound",
      steps: [
        ["Identify alliteration", "Repeated consonants create a chosen mood.", "M1"],
        ["Identify onomatopoeia", "Sound words imitate real sounds.", "M1"],
        ["Link to meaning", "Sound devices make the rain felt, not just described.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-pa-22",
      difficulty: "advanced",
      prompt:
        "A poem describes a dying tree in winter. Explain how the poet might use tone and imagery together to create sorrow.",
      answer: text([
        "a mournful tone through words like 'withered', 'bare' and 'fading'; imagery of the bare branches and cold wind creates a visual picture of loss that deepens the sorrow",
        "mournful tone plus visual imagery of decay creates sorrow",
      ]),
      finalAnswer: "Mournful tone and imagery of decay work together to create sorrow",
      steps: [
        ["Identify tone", "Mournful or elegiac attitude.", "B1"],
        ["Identify imagery", "Visual pictures of decay and cold.", "M1"],
        ["Explain combined effect", "Tone sets attitude; imagery makes loss visible.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-pa-23",
      difficulty: "advanced",
      prompt:
        "Evaluate the statement: 'In poetry, what is said matters more than how it is said.'",
      answer: text([
        "the statement is partly true — meaning matters most — but how it is said (imagery, rhythm, sound) shapes and intensifies that meaning; both are essential",
        "both matter — meaning and technique together create poetry",
      ]),
      finalAnswer: "Both matter — technique shapes and intensifies meaning",
      steps: [
        ["Acknowledge the partial truth", "Meaning does matter most.", "B1"],
        ["Challenge the claim", "Technique shapes and intensifies meaning.", "M1"],
        ["Reach a judgement", "Both meaning and technique are essential.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-pa-24",
      difficulty: "advanced",
      prompt:
        "A poet writes 'The classroom walls could tell stories if they could speak.' Analyse the effect of this personification.",
      answer: text([
        "the walls are given the human power of speech and memory; it suggests the classroom holds many untold histories of students and learning, inviting reflection on the place's significance",
        "personification suggests the classroom holds untold stories",
      ]),
      finalAnswer: "Personification suggests the classroom holds untold histories",
      steps: [
        ["Identify the device", "The walls are given human speech — personification.", "B1"],
        ["Explore the implication", "The classroom holds untold histories.", "M1"],
        ["State the effect", "It invites reflection on the place's significance.", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Drama: elements                                                   */
/* ------------------------------------------------------------------ */

const dramaElements = makeConcept({
  slug: "eng11a-drama-elements",
  title: "Elements of drama",
  summary:
    "Identify and explain the elements of drama: plot, character, dialogue, conflict, setting, theme and stage directions.",
  lesson: {
    objectives: [
      "Define the main elements of drama",
      "Distinguish between plot, character, dialogue and conflict",
      "Explain the function of stage directions and setting",
      "Identify theme in a play",
    ],
    explanation: [
      "Drama is literature meant to be performed. Its elements work together to create a staged experience. Plot is the sequence of events — the story's skeleton. It usually moves through exposition, rising action, climax and resolution.",
      "Characters are the people in the play; their personalities, motivations and relationships drive the action. Dialogue is what characters say — it reveals character, advances plot and expresses conflict. Conflict is the struggle that gives the play its tension: person against person, person against society, or person against self.",
      "Setting is the time and place of the play; it shapes mood and meaning. Stage directions are instructions in brackets that tell actors how to move, speak and react — '(She storms out)' or '(A long pause)'. They are not spoken but are essential to performance.",
      "Theme is the central idea or message of the play — for example, 'the corrupting power of greed' or 'the resilience of family'. In Kenyan drama, plays often explore social issues such as corruption, family conflict, tradition versus modernity and political injustice.",
    ],
    keyFacts: [
      {
        title: "Plot",
        statement: "The sequence of events in a play.",
      },
      {
        title: "Character",
        statement: "A person in the play whose actions drive the story.",
      },
      {
        title: "Dialogue",
        statement: "What characters say; reveals character and advances plot.",
      },
      {
        title: "Conflict",
        statement: "The struggle that creates tension in the play.",
      },
      {
        title: "Stage directions",
        statement: "Instructions in brackets for actors and directors.",
      },
    ],
    workedExample: {
      problem:
"In a play, a son refuses to marry the woman his father chose. Identify the conflict and one element that reveals it.",
      steps: [
        "The struggle is between father and son — a conflict.",
        "Their dialogue reveals the clash of values and wills.",
      ],
      answer: "Conflict between father and son over arranged marriage; revealed through dialogue",
    },
    commonMistakes: [
      "Confusing plot with story — plot is the arranged sequence of events",
      "Ignoring stage directions — they carry performance meaning",
      "Treating dialogue as just words — it reveals character and conflict",
      "Forgetting theme — the play's central idea is what analysis seeks",
    ],
    realLifeLink:
      "Kenyan plays such as those studied for KCSE explore social themes; understanding elements helps you analyse them in exams.",
    diagrams: [dramaElementsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Drama",
      statement: "Literature written to be performed on stage before an audience.",
    },
    {
      kind: "principle",
      title: "Elements interact",
      statement:
        "Plot, character, dialogue, conflict, setting and theme work together to create meaning.",
    },
  ],
  questions: [
    q1(
      "eng11a-de-01",
      "foundation",
      "Drama is literature that is:",
      mcq(
        ["Only read silently", "Written to be performed on stage", "Always in rhyme", "Sent as a letter"],
        1,
      ),
      "Written to be performed on stage",
      ["Drama is meant for performance."],
    ),
    q1(
      "eng11a-de-02",
      "foundation",
      "Plot in a play is:",
      mcq(
        ["The list of actors", "The sequence of events in the play", "The theatre address", "The programme notes"],
        1,
      ),
      "The sequence of events in the play",
      ["Plot is the story's structure of events."],
    ),
    q1(
      "eng11a-de-03",
      "foundation",
      "Dialogue is:",
      mcq(
        ["The author's notes", "The words spoken by characters", "The stage lighting", "The ticket price"],
        1,
      ),
      "The words spoken by characters",
      ["Dialogue reveals character and moves the plot."],
    ),
    q1(
      "eng11a-de-04",
      "foundation",
      "Stage directions are:",
      mcq(
        ["Lines actors must memorise", "Instructions in brackets for actors and directors", "The play's title", "Audience reviews"],
        1,
      ),
      "Instructions in brackets for actors and directors",
      ["Stage directions guide performance but are not spoken."],
    ),
    q1(
      "eng11a-de-05",
      "foundation",
      "Conflict in a play refers to:",
      mcq(
        ["The ticket sales", "The struggle that creates tension", "The costume design", "The opening speech"],
        1,
      ),
      "The struggle that creates tension",
      ["Conflict drives the play's action."],
    ),
    q1(
      "eng11a-de-06",
      "foundation",
      "A character is:",
      mcq(
        ["The person who sells tickets", "A person in the play whose actions drive the story", "The playwright only", "The stage manager"],
        1,
      ),
      "A person in the play whose actions drive the story",
      ["Characters are the dramatis personae."],
    ),
    q1(
      "eng11a-de-07",
      "foundation",
      "Theme in a play is:",
      mcq(
        ["The most expensive costume", "The central idea or message", "The number of scenes", "The actor's salary"],
        1,
      ),
      "The central idea or message",
      ["Theme is what the play is really about."],
    ),
    q1(
      "eng11a-de-08",
      "foundation",
      "Setting in drama refers to:",
      mcq(
        ["The ticket price", "The time and place of the play", "The list of songs", "The actor's biography"],
        1,
      ),
      "The time and place of the play",
      ["Setting shapes mood and meaning."],
    ),
    q1(
      "eng11a-de-09",
      "foundation",
      "Which of these is a type of conflict in drama?",
      mcq(
        ["Person against person", "Person against society", "Person against self", "All of the above"],
        3,
      ),
      "All of the above",
      ["Conflict can be external or internal."],
    ),
    q1(
      "eng11a-de-10",
      "foundation",
      "The exposition of a play is where:",
      mcq(
        ["The conflict is resolved", "Characters, setting and situation are introduced", "The audience leaves", "The climax occurs"],
        1,
      ),
      "Characters, setting and situation are introduced",
      ["Exposition sets up the story."],
    ),
    q1(
      "eng11a-de-11",
      "standard",
      "Explain how dialogue can reveal a character's personality.",
      text([
        "a character's word choice, tone, what they say and what they avoid saying reveal their education, mood, values and relationships",
        "word choice and tone reveal personality",
      ]),
      "Word choice, tone and content of speech reveal personality",
      ["We learn who people are by what they say and how they say it."],
    ),
    q1(
      "eng11a-de-12",
      "standard",
      "What is the difference between plot and story in drama?",
      text([
        "story is the raw sequence of events; plot is how the playwright organises and arranges those events for dramatic effect",
        "story = events; plot = arranged structure",
      ]),
      "Story is the events; plot is their dramatic arrangement",
      ["Plot is a crafted selection and ordering of events."],
    ),
    q1(
      "eng11a-de-13",
      "standard",
      "Why are stage directions important in reading a play?",
      text([
        "they tell the reader how characters move, speak and react, adding information that dialogue alone cannot convey — gesture, pause, tone",
        "they show action, gesture and tone not in the words",
      ]),
      "They reveal action, gesture and tone beyond the spoken words",
      ["Stage directions are part of the text's meaning."],
    ),
    q1(
      "eng11a-de-14",
      "standard",
      "A play shows a mother forcing her daughter to drop out of school to work. Identify the conflict and suggest a theme.",
      text([
        "conflict between mother and daughter (and perhaps between tradition and education); theme could be the value of education or generational conflict",
        "family conflict; theme = education or generation gap",
      ]),
      "Conflict between mother and daughter; theme of education or generational conflict",
      ["Conflict drives the plot; theme is the deeper message."],
    ),
    q1(
      "eng11a-de-15",
      "standard",
      "Explain the difference between an 'act' and a 'scene' in a play.",
      text([
        "an act is a major division of the play; a scene is a smaller unit within an act, usually set in one place and time",
        "act = major division; scene = smaller unit within an act",
      ]),
      "An act is a major division; a scene is a smaller unit within it",
      ["Plays divide into acts; acts into scenes."],
    ),
    q1(
      "eng11a-de-16",
      "standard",
      "How might the setting of a play in a rural Kenyan village differ in effect from the same story set in Nairobi?",
      text([
        "the village setting would emphasise tradition, community and land; Nairobi would emphasise modernity, isolation and urban pressures; setting shapes meaning",
        "village = tradition/community; city = modernity/isolation",
      ]),
      "Setting changes the emphasis — tradition in the village, modernity in the city",
      ["Setting is not just background; it shapes theme."],
    ),
    q1(
      "eng11a-de-17",
      "standard",
      "What does the climax of a play represent?",
      text([
        "the turning point of highest tension where the central conflict reaches its peak and the outcome is decided",
        "the peak of tension and the decisive turning point",
      ]),
      "The turning point of highest tension",
      ["The climax is the play's dramatic peak."],
    ),
    q1(
      "eng11a-de-18",
      "standard",
      "Why might a playwright give a minor character a single powerful line?",
      text([
        "to punctuate a key moment, reveal a truth, provide comic relief or crystallise the play's theme economically",
        "to punctuate a moment or crystallise a theme",
      ]),
      "To punctuate a key moment or crystallise the theme",
      ["Even small roles can carry significant dramatic weight."],
    ),
    q1(
      "eng11a-de-19",
      "standard",
      "Explain how a character's motivation drives the plot.",
      text([
        "characters act because they want something — love, power, security, revenge; their attempts to get it create the events of the plot",
        "desires and wants create the actions that form the plot",
      ]),
      "Characters' desires drive their actions, which form the plot",
      ["Plot is the visible trace of characters pursuing goals."],
    ),
    q1(
      "eng11a-de-20",
      "standard",
      "In a play, '(A long silence. She looks at the door, then away.)' is an example of:",
      mcq(
        ["Dialogue", "A stage direction", "A theme statement", "A soliloquy"],
        1,
      ),
      "A stage direction",
      ["It is in brackets and describes action, not speech."],
    ),
    bq({
      key: "eng11a-de-21",
      difficulty: "advanced",
      prompt:
        "Analyse how a playwright might use setting to reinforce the theme of 'tradition versus modernity' in a play about a Kenyan family.",
      answer: text([
        "setting the home with both traditional items (herbs, stool) and modern ones (TV, phone) visualises the clash; scenes in the village versus the city dramatise the tension",
        "mixed traditional and modern setting visualises the theme",
      ]),
      finalAnswer: "A mixed setting visualises the clash between tradition and modernity",
      steps: [
        ["Identify the theme", "Tradition vs modernity.", "B1"],
        ["Describe setting choices", "Traditional items alongside modern technology; village vs city.", "M1"],
        ["Explain effect", "Setting makes the abstract conflict visible.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-de-22",
      difficulty: "advanced",
      prompt:
        "Distinguish between 'plot' and 'theme' in drama, and explain why confusing them weakens analysis.",
      answer: text([
        "plot is the sequence of events; theme is the central idea those events express; confusing them means describing what happens without explaining what it means",
        "plot = events; theme = meaning; confusion misses the point",
      ]),
      finalAnswer: "Plot is events; theme is meaning — confusing them misses the play's point",
      steps: [
        ["Define plot", "Sequence of events.", "B1"],
        ["Define theme", "Central idea or message.", "M1"],
        ["Explain consequence", "Analysis must go beyond events to meaning.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-de-23",
      difficulty: "advanced",
      prompt:
        "A character says one thing but stage directions show the opposite — she smiles while her words are cruel. Analyse this technique.",
      answer: text([
        "it creates dramatic irony or reveals hypocrisy — the contrast between words and action exposes the character's true feelings and deepens the audience's understanding",
        "contrast between words and action reveals hypocrisy or hidden feelings",
      ]),
      finalAnswer: "The contrast between words and action reveals hidden feelings or hypocrisy",
      steps: [
        ["Identify the contrast", "Words say one thing; actions show another.", "B1"],
        ["Name the effect", "Reveals hypocrisy or hidden feelings.", "M1"],
        ["Explain significance", "Deepens understanding of the character.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-de-24",
      difficulty: "advanced",
      prompt:
        "Evaluate the view that 'the plot of a good play is more important than its characters.'",
      answer: text([
        "the view is weak — plot without believable characters lacks emotional power; audiences connect through character, so both are essential, with character often driving plot",
        "characters are essential; plot alone lacks emotional power",
      ]),
      finalAnswer: "Characters are essential — plot alone lacks emotional power",
      steps: [
        ["Assess the claim", "Plot alone is insufficient.", "B1"],
        ["Explain why", "Audiences connect through character.", "M1"],
        ["Weigh both elements", "Plot and character are interdependent.", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Drama: reading and analysing plays                                */
/* ------------------------------------------------------------------ */

const dramaAnalysis = makeConcept({
  slug: "eng11a-drama-analysis",
  title: "Reading and analysing plays",
  summary:
    "Analyse plays through their structure, dramatic techniques (soliloquy, aside, irony, foil) and social themes.",
  lesson: {
    objectives: [
      "Analyse a play's structure from exposition to denouement",
      "Identify and explain dramatic techniques such as soliloquy, aside and dramatic irony",
      "Discuss the social themes of a play",
      "Evaluate a play's effectiveness as drama",
    ],
    explanation: [
      "Reading a play is different from reading a novel: you must imagine the performance. The structure moves through acts and scenes — exposition (setup), rising action (developing conflict), climax (peak tension) and denouement (resolution).",
      "Dramatic techniques include soliloquy (a character speaking alone, revealing inner thoughts), aside (a brief remark to the audience that other characters do not hear), monologue (a long speech by one character) and dramatic irony (when the audience knows something the characters do not).",
      "A foil is a character who contrasts with another to highlight their qualities — for example, a brave sibling beside a cowardly one. Kenyan plays often use such contrasts to explore social issues: corruption, family breakdown, tradition versus modernity, political injustice and the struggle for identity.",
      "To analyse a play, ask: What is the central conflict? How do characters change? What techniques reveal meaning? What social message does the playwright send? Always support your points with evidence from the text — quotations and stage directions.",
    ],
    keyFacts: [
      {
        title: "Soliloquy",
        statement: "A character speaking alone to reveal inner thoughts.",
      },
      {
        title: "Aside",
        statement: "A brief remark to the audience unheard by other characters.",
      },
      {
        title: "Dramatic irony",
        statement: "When the audience knows something characters do not.",
      },
      {
        title: "Foil",
        statement: "A character who contrasts with another to highlight qualities.",
      },
      {
        title: "Denouement",
        statement: "The resolution or untangling of the plot after the climax.",
      },
    ],
    workedExample: {
      problem:
"In a play, a character whispers to the audience 'He trusts me completely' while the other character is offstage planning betrayal. Identify the technique.",
      steps: [
        "The character addresses the audience directly.",
        "Other characters cannot hear — it is an aside.",
        "The audience knows the betrayal is coming — dramatic irony.",
      ],
      answer: "Aside and dramatic irony",
    },
    commonMistakes: [
      "Confusing soliloquy (alone) with aside (to audience while others present)",
      "Missing dramatic irony — the audience's extra knowledge is key",
      "Analysing the plot only and ignoring techniques and themes",
      "Quoting without explaining the quotation's significance",
    ],
    realLifeLink:
      "KCSE drama questions test analysis of structure, technique and theme — these skills translate directly to exam answers.",
    diagrams: [playStructureFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Dramatic technique",
      statement:
        "A playwright's method — soliloquy, aside, irony, foil — used to create meaning.",
    },
    {
      kind: "principle",
      title: "Evidence-based analysis",
      statement:
        "Support every interpretive point with evidence from the play.",
    },
  ],
  questions: [
    q1(
      "eng11a-dr-01",
      "foundation",
      "A soliloquy is when a character:",
      mcq(
        ["Speaks to the audience only", "Speaks alone, revealing inner thoughts", "Argues with another character", "Sings a song"],
        1,
      ),
      "Speaks alone, revealing inner thoughts",
      ["Soliloquies expose what a character really thinks."],
    ),
    q1(
      "eng11a-dr-02",
      "foundation",
      "An aside is a remark:",
      mcq(
        ["Spoken loudly to everyone", "Made briefly to the audience, unheard by other characters", "Written in the programme", "Sung by the chorus"],
        1,
      ),
      "Made briefly to the audience, unheard by other characters",
      ["Asides create intimacy between character and audience."],
    ),
    q1(
      "eng11a-dr-03",
      "foundation",
      "Dramatic irony occurs when:",
      mcq(
        [
          "The audience knows something the characters do not",
          "A character lies to the audience",
          "The play has a happy ending",
          "Two characters argue",
        ],
        0,
      ),
      "The audience knows something the characters do not",
      ["Dramatic irony creates tension through unequal knowledge."],
    ),
    q1(
      "eng11a-dr-04",
      "foundation",
      "A foil character is one who:",
      mcq(
        ["Fights the villain", "Contrasts with another character to highlight their qualities", "Delivers the opening speech", "Represents the setting"],
        1,
      ),
      "Contrasts with another character to highlight their qualities",
      ["Foils throw the main character into relief."],
    ),
    q1(
      "eng11a-dr-05",
      "foundation",
      "The denouement of a play is:",
      mcq(
        ["The opening scene", "The resolution after the climax", "The ticket sales", "The author's biography"],
        1,
      ),
      "The resolution after the climax",
      ["Denouement unties the plot's loose ends."],
    ),
    q1(
      "eng11a-dr-06",
      "foundation",
      "A monologue is:",
      mcq(
        ["A conversation between two", "A long speech by one character", "A stage direction", "A song"],
        1,
      ),
      "A long speech by one character",
      ["Monologues let one character dominate the stage."],
    ),
    q1(
      "eng11a-dr-07",
      "foundation",
      "Which technique reveals a character's private thoughts to the audience?",
      mcq(["Dialogue", "Soliloquy", "Stage direction", "Foil"], 1),
      "Soliloquy",
      ["A soliloquy is spoken alone and exposes inner thought."],
    ),
    q1(
      "eng11a-dr-08",
      "foundation",
      "Rising action in a play refers to:",
      mcq(
        ["The audience entering", "Events that build tension toward the climax", "The curtain call", "The programme notes"],
        1,
      ),
      "Events that build tension toward the climax",
      ["Rising action develops the conflict."],
    ),
    q1(
      "eng11a-dr-09",
      "foundation",
      "A Kenyan play about corruption in a village primarily explores:",
      mcq(
        ["The weather", "A social theme", "A recipe", "A sports result"],
        1,
      ),
      "A social theme",
      ["Drama often engages social issues."],
    ),
    q1(
      "eng11a-dr-10",
      "foundation",
      "The audience's extra knowledge in dramatic irony creates:",
      mcq(
        ["Confusion", "Suspense and tension", "Laughter only", "Silence"],
        1,
      ),
      "Suspense and tension",
      ["Knowing what characters do not creates anticipation."],
    ),
    q1(
      "eng11a-dr-11",
      "standard",
      "Explain the difference between a soliloquy and an aside.",
      text([
        "a soliloquy is spoken alone with no other characters present; an aside is a brief remark to the audience while other characters are on stage but cannot hear it",
        "soliloquy = alone; aside = to audience, unheard by others",
      ]),
      "Soliloquy is alone; aside is to the audience unheard by characters",
      ["Both reveal private thoughts but differ in presence of others."],
    ),
    q1(
      "eng11a-dr-12",
      "standard",
      "How does dramatic irony affect the audience's experience of a play?",
      text([
        "it creates suspense and tension because the audience knows what characters do not; they watch events unfold with foreknowledge, often feeling worry or anticipation",
        "creates suspense through the audience's superior knowledge",
      ]),
      "It creates suspense through the audience's superior knowledge",
      ["Unequal knowledge is a source of dramatic tension."],
    ),
    q1(
      "eng11a-dr-13",
      "standard",
      "Why might a playwright include a foil character? Give an example.",
      text([
        "to contrast with the protagonist and highlight their qualities; e.g. a hardworking student beside a lazy one emphasises the difference in character",
        "to highlight the protagonist through contrast",
      ]),
      "To highlight the protagonist through contrast",
      ["Foils make character traits stand out."],
    ),
    q1(
      "eng11a-dr-14",
      "standard",
      "Explain how a play's climax differs from its denouement.",
      text([
        "the climax is the peak of tension where the conflict reaches its highest point; the denouement is the resolution after the climax where loose ends are tied",
        "climax = peak tension; denouement = resolution",
      ]),
      "Climax is peak tension; denouement is the resolution",
      ["Climax turns the conflict; denouement settles it."],
    ),
    q1(
      "eng11a-dr-15",
      "standard",
      "A play ends with two brothers reconciling after a long feud. Identify the structural element and suggest a theme.",
      text([
        "this is the denouement/resolution; theme could be reconciliation, family bonds or the cost of pride",
        "resolution/denouement; theme of reconciliation or family",
      ]),
      "Denouement/resolution; theme of reconciliation or family bonds",
      ["The ending resolves conflict and reveals theme."],
    ),
    q1(
      "eng11a-dr-16",
      "standard",
      "How can stage directions contribute to characterisation in a play?",
      text([
        "they show how a character moves, pauses, gestures and reacts — '(He avoids her eyes)' reveals guilt or shame without dialogue",
        "they reveal character through action and gesture",
      ]),
      "Stage directions reveal character through action and gesture",
      ["Performance cues carry psychological information."],
    ),
    q1(
      "eng11a-dr-17",
      "standard",
      "Explain why reading a play requires imagination different from reading a novel.",
      text([
        "a play is written for performance — the reader must visualise the stage, actors' movements, tone and audience, not just follow a narrator's description",
        "the reader must visualise the performance, not just narration",
      ]),
      "The reader must visualise the performance",
      ["Drama is a script for enactment, not a finished narrative."],
    ),
    q1(
      "eng11a-dr-18",
      "standard",
      "What social themes might a Kenyan play explore? List at least three.",
      text([
        "corruption; family conflict; tradition versus modernity; political injustice; poverty; the struggle for education",
        "corruption, family, tradition vs modernity, injustice",
      ]),
      "Corruption, family conflict, tradition vs modernity, injustice",
      ["Kenyan drama engages real social issues."],
    ),
    q1(
      "eng11a-dr-19",
      "standard",
      "In a scene, a character enters alone and says 'Now I will show them what I am made of.' What technique is this and what does it reveal?",
      text([
        "a soliloquy — it reveals the character's determination and private resolve before others appear; it builds anticipation for their actions",
        "soliloquy; reveals resolve and builds anticipation",
      ]),
      "Soliloquy — reveals resolve and builds anticipation",
      ["Solo speech exposes inner thought and foreshadows action."],
    ),
    q1(
      "eng11a-dr-20",
      "standard",
      "How might a playwright use a minor character to deliver the play's central message?",
      text([
        "by giving the minor character a climactic line or action that crystallises the theme — their outsider status can make the message seem objective or surprising",
        "a key line or action from a minor character can crystallise the theme",
      ]),
      "A key line or action from a minor character can crystallise the theme",
      ["Position and timing can give small roles dramatic weight."],
    ),
    bq({
      key: "eng11a-dr-21",
      difficulty: "advanced",
      prompt:
        "Analyse how dramatic irony might be used in a play about a corrupt official who does not know he is being investigated.",
      answer: text([
        "the audience knows about the investigation while the official confidently schemes; his every boastful line becomes ironic, creating tension as the audience waits for his downfall",
        "audience knows of the investigation; his boasts become ironic",
      ]),
      finalAnswer: "The audience's knowledge makes the official's confidence ironic and tense",
      steps: [
        ["Identify the knowledge gap", "Audience knows; character does not.", "M1"],
        ["Explain the effect", "His words become ironic; tension builds.", "M1"],
        ["Link to theme", "Irony exposes hypocrisy or self-delusion.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-dr-22",
      difficulty: "advanced",
      prompt:
        "A play's protagonist changes from a selfish businessman to a generous community leader. Explain how this character arc serves the play's theme.",
      answer: text([
        "the transformation embodies the theme — perhaps 'greed destroys, generosity builds'; the change is dramatised through events that force him to reconsider his values",
        "the arc embodies the theme of transformation from greed to generosity",
      ]),
      finalAnswer: "The character arc embodies the theme of transformation",
      steps: [
        ["Identify the change", "Selfish to generous.", "B1"],
        ["Link to theme", "The change dramatises a moral or social message.", "M1"],
        ["Explain how events drive it", "Plot events force the re-examination.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-dr-23",
      difficulty: "advanced",
      prompt:
        "Evaluate the effectiveness of ending a play on an unresolved conflict rather than a neat resolution.",
      answer: text([
        "it can be powerful — an unresolved ending mirrors real life, leaves the audience thinking and suggests problems persist; but it may frustrate audiences wanting closure; effectiveness depends on the theme",
        "unresolved endings mirror reality and provoke thought but may frustrate",
      ]),
      finalAnswer: "It can provoke thought and mirror reality, though it may frustrate some audiences",
      steps: [
        ["Identify the benefit", "Provokes thought and mirrors reality.", "M1"],
        ["Identify the drawback", "May frustrate audiences wanting closure.", "M1"],
        ["Reach a judgement", "Effectiveness depends on the theme.", "A1"],
      ],
    }),
    bq({
      key: "eng11a-dr-24",
      difficulty: "advanced",
      prompt:
        "In a play, two characters represent opposing views on tradition. How might the playwright avoid making one simply 'right' and the other 'wrong'?",
      answer: text([
        "by giving both characters understandable motivations and partial truths; showing costs and benefits of each view; allowing each to win some points so the audience must weigh rather than simply judge",
        "give both sides motivations and partial truths so the audience weighs them",
      ]),
      finalAnswer: "Give both sides motivations and partial truths so the audience weighs them",
      steps: [
        ["Identify the risk", "One-sided characterisation weakens the play.", "B1"],
        ["Suggest motivations for both", "Each side needs understandable reasons.", "M1"],
        ["Suggest balance", "Partial truths make the audience weigh, not judge.", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const english11ExpandA: StrandSeed = {
  slug: "oral-literature-poetry-drama",
  title: "Oral Literature, Poetry and Drama",
  subStrands: [
    {
      slug: "oral-literature",
      title: "Oral Literature",
      description:
        "Forms, performance and social functions of oral literature in Kenyan communities.",
      concepts: [oralForms, oralPerformance],
    },
    {
      slug: "poetry",
      title: "Poetry",
      description:
        "Forms of poetry and techniques for analysing poems.",
      concepts: [poetryForms, poetryAnalysis],
    },
    {
      slug: "drama",
      title: "Drama",
      description:
        "Elements of drama and analysis of plays.",
      concepts: [dramaElements, dramaAnalysis],
    },
  ],
};
