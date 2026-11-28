import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseLitF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Literature in English — old 8-4-4 syllabus.
 * Covers: literary criticism, comparative analysis, essay
 * writing and advanced interpretation. */

/* ------------------------------------------------------------------ */
/* Literary criticism                                                  */
/* ------------------------------------------------------------------ */

const literaryCriticism = makeConcept({
  slug: "literary-criticism",
  title: "Literary criticism",
  summary:
    "Apply critical approaches — formalist, historical, feminist, postcolonial and reader-response.",
  lesson: {
    objectives: [
      "Explain literary criticism and its approaches",
      "Apply formalist, historical and feminist criticism",
      "Apply postcolonial and reader-response criticism",
    ],
    explanation: [
      "Literary criticism is the analysis and evaluation of literature — examining how works create meaning and their cultural significance. Approaches provide different lenses: formalist (focuses on text itself — structure, language, imagery), historical (context — author's time, society, events), feminist (gender roles, patriarchy, women's experience), postcolonial (colonialism's legacy, power, identity), reader-response (reader's role in creating meaning), psychoanalytic (unconscious, psychology), and Marxist (class, economics, power).",
      "Formalist criticism examines the text itself — how language, structure, imagery, symbolism create meaning — ignoring external context. Historical criticism places text in historical context — author's life, social conditions, events shaping the work. Feminist criticism examines gender representation — how women are portrayed, patriarchal structures, female experience and agency.",
      "Postcolonial criticism examines colonialism's impact — how colonised peoples are represented, power dynamics, cultural hybridity, resistance. Reader-response criticism focuses on the reader — meaning created through reader's experience, not just text. Each approach reveals different aspects — great literature rewards multiple readings.",
    ],
    keyFacts: [
      {
        title: "Formalist",
        statement: "Focuses on text itself — language, structure, imagery.",
      },
      {
        title: "Historical",
        statement: "Context matters — author's time, society, events.",
      },
      {
        title: "Postcolonial",
        statement: "Colonialism's legacy — power, identity, resistance.",
      },
    ],
    workedExample: {
      problem: "How would postcolonial criticism read 'Things Fall Apart'?",
      steps: [
        "Colonialism destroys Igbo society — cultural imperialism.",
        "Okonkwo's tragedy reflects colonised people's struggle.",
        "Achebe counters colonial narratives — African perspective.",
      ],
      answer:
        "Postcolonial reading sees colonialism destroying Igbo culture — Okonkwo's tragedy reflects colonised struggle; Achebe counters colonial narratives.",
    },
    commonMistakes: [
      "Applying one approach only — multiple lenses reveal more",
      "Ignoring context — historical/postcolonial matter for African lit",
      "Thinking criticism is just opinion — evidence-based analysis",
    ],
    realLifeLink:
      "Postcolonial criticism of African literature — Ngugi, Achebe, Soyinka — challenges Eurocentric readings.",
  },
  principles: [
    {
      kind: "definition",
      title: "Literary criticism",
      statement:
        "Analysis and evaluation of literature using various critical approaches.",
    },
    {
      kind: "definition",
      title: "Postcolonial criticism",
      statement: "Examines colonialism's legacy — power, identity, resistance.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-lit-crit-1",
      difficulty: "foundation",
      prompt: "Literary criticism is:",
      answer: {
        type: "mcq",
        options: [
          "Only reading",
          "Analysis and evaluation of literature",
          "Writing stories",
          "Publishing books",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Analysis and evaluation of literature",
      steps: [
        s(
          "Criticism = analysing and evaluating — examining how works create meaning.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-crit-2",
      difficulty: "foundation",
      prompt: "Formalist criticism focuses on:",
      answer: {
        type: "mcq",
        options: [
          "Author's biography",
          "The text itself — language and structure",
          "Historical context",
          "Reader's experience",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The text itself — language and structure",
      steps: [
        s(
          "Formalist = text-focused — ignores external context.",
          "Match approach.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-crit-3",
      difficulty: "standard",
      prompt: "State two critical approaches to literature.",
      answer: {
        type: "text",
        accepted: [
          "Formalist",
          "Historical",
          "Feminist",
          "Postcolonial",
          "Reader-response",
          "Psychoanalytic",
          "Marxist",
        ],
      },
      finalAnswer:
        "Any two: formalist; historical; feminist; postcolonial; reader-response; psychoanalytic; Marxist.",
      steps: [
        s(
          "Formalist focuses on text; historical on context.",
          "Text-focused approaches.",
          "A1",
        ),
        s(
          "Feminist examines gender; postcolonial examines colonialism.",
          "Theoretical approaches.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-crit-4",
      difficulty: "standard",
      prompt: "Explain postcolonial criticism's focus.",
      answer: {
        type: "text",
        accepted: [
          "Colonialism's impact on colonised peoples",
          "Power dynamics and cultural imperialism",
          "Representation of colonised subjects",
          "Resistance and cultural hybridity",
        ],
      },
      finalAnswer:
        "Postcolonial criticism examines colonialism's legacy — power dynamics, representation, resistance and cultural hybridity.",
      steps: [
        s(
          "Examines how colonialism affected colonised peoples and cultures.",
          "Historical focus.",
          "A1",
        ),
        s(
          "Analyses power dynamics, representation and resistance.",
          "Theoretical focus.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Comparative analysis                                                */
/* ------------------------------------------------------------------ */

const comparativeAnalysis = makeConcept({
  slug: "comparative-analysis",
  title: "Comparative analysis",
  summary:
    "Compare literary works across genres, themes, techniques and cultural contexts.",
  lesson: {
    objectives: [
      "Compare works across genres — novel, play, poem",
      "Compare themes and techniques across works",
      "Compare African and Western literary traditions",
    ],
    explanation: [
      "Comparative analysis examines similarities and differences between works. Compare across genres — how does a novel treat theme differently from a play or poem? Novels develop characters over time; plays show through dialogue; poems compress into imagery. Same theme, different treatment — genre shapes meaning.",
      "Compare themes — how do different works address love, loss, power, colonialism? Compare techniques — how do authors use imagery, symbolism, structure differently? Compare contexts — how do African and Western traditions differ? African literature often oral-influenced, community-focused, addressing colonialism; Western literature more individualistic, written tradition.",
      "Comparative analysis reveals universal themes while respecting cultural differences. Works from different cultures address similar human concerns — love, loss, power — but through different forms and contexts. Comparing enriches understanding — shows both common humanity and cultural specificity. Great comparative analysis identifies both similarities and meaningful differences.",
    ],
    keyFacts: [
      {
        title: "Cross-genre comparison",
        statement: "Same theme, different treatment — genre shapes meaning.",
      },
      {
        title: "African vs Western",
        statement:
          "African = oral-influenced, communal; Western = individualistic, written.",
      },
      {
        title: "Universal themes",
        statement: "Love, loss, power — common across cultures.",
      },
    ],
    workedExample: {
      problem: "Compare how a novel and a poem might treat the theme of loss.",
      steps: [
        "Novel: develops grief over time — character arc.",
        "Poem: compresses emotion into imagery — concentrated.",
        "Both explore loss but through different forms.",
      ],
      answer:
        "Novel develops grief over time through character; poem compresses emotion into concentrated imagery — different treatments of same theme.",
    },
    commonMistakes: [
      "Comparing superficially — must identify meaningful similarities/differences",
      "Ignoring genre — form shapes treatment",
      "Forcing comparisons — not all works compare well",
    ],
    realLifeLink:
      "Comparing Achebe's 'Things Fall Apart' with Conrad's 'Heart of Darkness' — African vs European perspectives on colonialism.",
  },
  principles: [
    {
      kind: "principle",
      title: "Comparative analysis",
      statement:
        "Examining similarities and differences reveals deeper meaning.",
    },
    {
      kind: "definition",
      title: "Cross-cultural comparison",
      statement:
        "Comparing works from different traditions — revealing universal and cultural themes.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-lit-comp-1",
      difficulty: "foundation",
      prompt: "Comparative analysis examines:",
      answer: {
        type: "mcq",
        options: [
          "One work only",
          "Similarities and differences between works",
          "Author biographies",
          "Publishing history",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Similarities and differences between works",
      steps: [
        s(
          "Comparison = examining similarities and differences.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-comp-2",
      difficulty: "foundation",
      prompt: "African literature often differs from Western because it:",
      answer: {
        type: "mcq",
        options: [
          "Is only oral",
          "Is community-focused and addresses colonialism",
          "Is less sophisticated",
          "Has no themes",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Is community-focused and addresses colonialism",
      steps: [
        s(
          "African lit = oral-influenced, communal, addresses colonialism.",
          "Match tradition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-comp-3",
      difficulty: "standard",
      prompt: "State two ways genre affects literary treatment.",
      answer: {
        type: "text",
        accepted: [
          "Novels develop characters over time",
          "Plays show through dialogue and action",
          "Poems compress into imagery",
          "Same theme treated differently by genre",
        ],
      },
      finalAnswer:
        "Any two: novels develop over time; plays show through dialogue; poems compress into imagery; genre shapes treatment.",
      steps: [
        s(
          "Novels develop characters over time; plays through dialogue.",
          "Narrative genres.",
          "A1",
        ),
        s(
          "Poems compress meaning into concentrated imagery.",
          "Poetic genre.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-comp-4",
      difficulty: "standard",
      prompt: "Explain the value of comparing African and Western literature.",
      answer: {
        type: "text",
        accepted: [
          "Reveals universal human themes",
          "Shows cultural differences in treatment",
          "Challenges Eurocentric perspectives",
          "Enriches understanding of both traditions",
        ],
      },
      finalAnswer:
        "Comparison reveals universal themes while respecting cultural differences — challenging Eurocentrism and enriching understanding.",
      steps: [
        s(
          "Reveals universal themes — love, loss, power — across cultures.",
          "Universal themes.",
          "A1",
        ),
        s(
          "Shows cultural differences and challenges Eurocentric views.",
          "Cultural differences.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Essay writing                                                       */
/* ------------------------------------------------------------------ */

const essayWriting = makeConcept({
  slug: "essay-writing",
  title: "Essay writing",
  summary:
    "Write effective literary essays — structure, argument, evidence and style.",
  lesson: {
    objectives: [
      "Structure literary essays effectively",
      "Develop arguments supported by evidence",
      "Write with clarity, style and critical insight",
    ],
    explanation: [
      "Literary essay structure: introduction (hook, context, thesis statement), body paragraphs (topic sentence, evidence, analysis, link), conclusion (restatement, significance). Thesis statement presents central argument — 'In Things Fall Apart, Achebe critiques colonialism through Okonkwo's tragedy.' Body paragraphs develop argument — each focused on one point supported by textual evidence.",
      "Evidence: quotations (exact words from text), paraphrase (restate in own words), and references to specific scenes/characters. Always analyse evidence — don't just quote; explain how it supports argument. Connect evidence to thesis — show how each example proves the point. Critical insight means going beyond summary — analysing technique, theme, context.",
      "Style: clear, precise language; formal academic tone; varied sentence structure; active voice; specific vocabulary. Avoid vague statements — be precise. Avoid plot summary — analyse, don't retell. Organise logically — each paragraph builds on previous. Revise for clarity, coherence and impact. Great essays demonstrate understanding, analysis and original insight.",
    ],
    keyFacts: [
      {
        title: "Thesis statement",
        statement: "Central argument — what the essay will prove.",
      },
      {
        title: "Evidence types",
        statement: "Quotations, paraphrase, references to scenes/characters.",
      },
      {
        title: "Analysis vs summary",
        statement: "Analyse meaning and technique — don't just retell plot.",
      },
    ],
    workedExample: {
      problem:
        "Write a thesis statement for an essay on colonialism in 'Things Fall Apart'.",
      steps: [
        "Identify central argument — Achebe critiques colonialism.",
        "Add support — through Okonkwo's tragedy and Igbo culture's destruction.",
        "Thesis: 'Achebe critiques colonialism through the destruction of Igbo culture and Okonkwo's tragic resistance.'",
      ],
      answer:
        "'Achebe critiques colonialism through the destruction of Igbo culture and Okonkwo's tragic resistance.'",
    },
    commonMistakes: [
      "Plot summary instead of analysis — must interpret meaning",
      "Weak thesis — must present clear argument",
      "Unsupported claims — need textual evidence",
      "Poor organisation — paragraphs must build logically",
    ],
    realLifeLink:
      "Literary essays develop critical thinking — skills applicable to any analytical writing.",
  },
  principles: [
    {
      kind: "principle",
      title: "Analysis over summary",
      statement:
        "Literary essays analyse meaning and technique — not plot retelling.",
    },
    {
      kind: "principle",
      title: "Evidence-based argument",
      statement:
        "Support thesis with quotations, paraphrase and textual references.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-lit-essay-1",
      difficulty: "foundation",
      prompt: "A thesis statement is:",
      answer: {
        type: "mcq",
        options: [
          "The introduction",
          "Central argument of essay",
          "The conclusion",
          "A quotation",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Central argument of essay",
      steps: [
        s(
          "Thesis = central argument — what essay will prove.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-essay-2",
      difficulty: "foundation",
      prompt: "Evidence in literary essays includes:",
      answer: {
        type: "mcq",
        options: [
          "Only opinions",
          "Quotations and textual references",
          "Personal experiences",
          "Statistics",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Quotations and textual references",
      steps: [
        s(
          "Evidence = quotations, paraphrase, references to scenes/characters.",
          "Match evidence type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-essay-3",
      difficulty: "standard",
      prompt: "State three elements of effective essay structure.",
      answer: {
        type: "text",
        accepted: [
          "Introduction with thesis",
          "Body paragraphs developing argument",
          "Conclusion summarising and reflecting",
          "Each paragraph focused on one point",
        ],
      },
      finalAnswer:
        "Any three: introduction/thesis; body paragraphs; conclusion; focused paragraphs.",
      steps: [
        s(
          "Introduction presents thesis; body develops argument; conclusion reflects.",
          "Structural elements.",
          "A1",
        ),
        s(
          "Each paragraph focuses on one point supported by evidence.",
          "Paragraph focus.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-lit-essay-4",
      difficulty: "standard",
      prompt:
        "Explain the difference between analysis and summary in literary essays.",
      answer: {
        type: "text",
        accepted: [
          "Summary = retelling plot/events",
          "Analysis = interpreting meaning and technique",
          "Summary describes what happens; analysis explains why",
          "Essays should analyse, not summarise",
        ],
      },
      finalAnswer:
        "Summary retells plot; analysis interprets meaning and technique — essays must analyse.",
      steps: [
        s(
          "Summary describes what happens — plot events.",
          "Summary definition.",
          "A1",
        ),
        s(
          "Analysis explains how and why — meaning, technique, context.",
          "Analysis definition.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseLitF4: GradeSeed = {
  subject: "kcse-literature-in-english",
  grade: 4,
  strands: [
    {
      slug: "literary-criticism",
      title: "Literary Criticism",
      subStrands: [
        {
          slug: "literary-criticism",
          title: "Literary criticism",
          description:
            "Critical approaches — formalist, historical, feminist, postcolonial.",
          concepts: [literaryCriticism],
        },
        {
          slug: "comparative-analysis",
          title: "Comparative analysis",
          description:
            "Comparing works across genres, themes and cultural traditions.",
          concepts: [comparativeAnalysis],
        },
      ],
    },
    {
      slug: "writing-skills",
      title: "Writing Skills",
      subStrands: [
        {
          slug: "essay-writing",
          title: "Essay writing",
          description:
            "Structure, argument, evidence and style in literary essays.",
          concepts: [essayWriting],
        },
      ],
    },
    ...kcseLitF4Extra,
  ],
};
