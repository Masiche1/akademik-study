import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseIreF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Islamic Religious Education — old 8-4-4 syllabus.
 * Covers: Islamic history, Islamic ethics (akhlaq) and
 * contemporary issues facing Muslims. */

/* ------------------------------------------------------------------ */
/* Islamic history                                                     */
/* ------------------------------------------------------------------ */

const islamicHistory = makeConcept({
  slug: "islamic-history",
  title: "Islamic history",
  summary:
    "Trace the major periods of Islamic history — rise of Islam, golden age, Ottoman era and modern period.",
  lesson: {
    objectives: [
      "Describe the rise and spread of Islam",
      "Describe the Islamic golden age",
      "Describe the Ottoman era and modern Islam",
    ],
    explanation: [
      "Rise of Islam (610-632): Muhammad received first revelation in 610, established Muslim community in Medina after Hijra (622), and by his death in 632 had unified Arabia under Islam. His companions (Sahaba) preserved and spread the message — conquering Byzantine and Persian territories within decades, establishing the first Islamic state (Rashidun Caliphate).",
      "Golden age (8th-13th centuries): Islamic civilisation flourished under Umayyad and Abbasid Caliphates — Baghdad became centre of learning. Advances in mathematics (algebra — al-Khwarizmi), astronomy, medicine (Ibn Sina's Canon), philosophy (Ibn Rushd), chemistry, optics and geography. Translation movement preserved Greek knowledge. Trade routes connected Africa, Asia and Europe — cultural exchange.",
      "Ottoman era (14th-20th centuries): Ottoman Empire ruled much of Middle East, North Africa and Balkans — lasted 600 years until 1924. European colonialism (19th century) divided Muslim lands — Britain, France, Italy controlled regions. Post-colonial era: Muslim nations gained independence — Islamic resurgence in 20th century, formation of Organisation of Islamic Cooperation (OIC), modern challenges of globalisation and identity.",
    ],
    keyFacts: [
      {
        title: "Rashidun Caliphate",
        statement: "First Islamic state — Abu Bakr, Umar, Uthman, Ali.",
      },
      {
        title: "Golden age",
        statement:
          "8th-13th centuries — Baghdad centre of learning and science.",
      },
      {
        title: "Ottoman Empire",
        statement:
          "600-year empire — ruled Middle East and North Africa until 1924.",
      },
    ],
    workedExample: {
      problem: "What were major achievements of the Islamic golden age?",
      steps: [
        "Algebra developed by al-Khwarizmi.",
        "Medicine advanced — Ibn Sina's Canon used for centuries.",
        "Translation movement preserved Greek knowledge.",
      ],
      answer:
        "Golden age saw advances in mathematics, medicine, astronomy and philosophy — preserving and extending knowledge.",
    },
    commonMistakes: [
      "Thinking Islamic history began with conquests — began with revelation and community",
      "Confusing caliphates — Rashidun (elected), Umayyad (dynasty), Abbasid (dynasty)",
      "Believing golden age only about war — it was civilisation and learning",
    ],
    realLifeLink:
      "Kenya's Swahili coast has deep Islamic history — trading cities like Mombasa and Lamu flourished through Islamic commerce.",
  },
  principles: [
    {
      kind: "definition",
      title: "Caliphate",
      statement:
        "Islamic leadership — community led by caliph after Prophet's death.",
    },
    {
      kind: "principle",
      title: "Golden age",
      statement:
        "Islamic civilisation flourished — learning, science, trade, culture.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-ire-history-1",
      difficulty: "foundation",
      prompt: "The first Islamic state was called:",
      answer: {
        type: "mcq",
        options: ["Umayyad", "Abbasid", "Rashidun", "Ottoman"],
        correctIndex: 2,
      },
      finalAnswer: "Rashidun",
      steps: [
        s(
          "Rashidun Caliphate — first Islamic state after Prophet's death.",
          "Match caliphate.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-history-2",
      difficulty: "foundation",
      prompt: "The Islamic golden age was centred in:",
      answer: {
        type: "mcq",
        options: ["Mecca", "Baghdad", "Cairo", "Cordoba"],
        correctIndex: 1,
      },
      finalAnswer: "Baghdad",
      steps: [
        s(
          "Abbasid capital Baghdad — centre of learning and science.",
          "Match city.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-history-3",
      difficulty: "standard",
      prompt: "State two achievements of the Islamic golden age.",
      answer: {
        type: "text",
        accepted: [
          "Development of algebra (al-Khwarizmi)",
          "Advances in medicine (Ibn Sina)",
          "Astronomy and optics",
          "Translation movement preserving Greek knowledge",
        ],
      },
      finalAnswer:
        "Any two: algebra; medicine; astronomy/optics; translation movement.",
      steps: [
        s(
          "Algebra developed by al-Khwarizmi — foundation of modern mathematics.",
          "Mathematics achievement.",
          "A1",
        ),
        s(
          "Medicine (Ibn Sina's Canon), astronomy, optics — major advances.",
          "Science achievements.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-history-4",
      difficulty: "standard",
      prompt: "Describe the Ottoman Empire's significance.",
      answer: {
        type: "text",
        accepted: [
          "600-year empire ruling Middle East and North Africa",
          "Last major Islamic empire",
          "Ended in 1924",
          "Maintained Islamic governance and culture",
        ],
      },
      finalAnswer:
        "Ottoman Empire was last major Islamic empire — 600 years ruling Middle East and North Africa until 1924.",
      steps: [
        s("Lasted from 14th to 20th century — 600 years.", "Duration.", "A1"),
        s(
          "Ruled Middle East, North Africa, Balkans — maintained Islamic culture.",
          "Extent.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Islamic ethics — akhlaq                                               */
/* ------------------------------------------------------------------ */

const ethics = makeConcept({
  slug: "islamic-ethics",
  title: "Islamic ethics — akhlaq",
  summary:
    "Describe Islamic ethical teachings — character, honesty, justice, compassion and social conduct.",
  lesson: {
    objectives: [
      "Define Islamic ethics and its sources",
      "Describe key ethical virtues",
      "Describe ethical conduct in relationships and society",
    ],
    explanation: [
      "Islamic ethics (akhlaq) is the study of moral character and right conduct — derived from Quran and Sunnah. Prophet Muhammad is the perfect example — 'I was sent to perfect noble character.' Ethics covers all relationships — with Allah, self, family, neighbours, society and creation. Islamic ethics emphasises both inner intention (niyyah) and outward action.",
      "Key virtues: truthfulness (sidq — honesty in speech and action), justice ('adl — fairness to all), compassion and mercy (rahma — central Islamic value), patience (sabr — endurance through hardship), gratitude (shukr — thanking Allah), humility (tawadu — modesty before Allah and people), generosity (sakhawa — giving freely), forgiveness ('afw — pardoning others), trustworthiness (amanah — fulfilling responsibilities), and purity of heart (ikhlas — sincerity for Allah alone).",
      "Ethical conduct: family — kindness to parents (birr al-walidayn), rights of spouses and children; neighbours — 'the angel Gabriel recommended treating neighbours well'; business — honesty, fair dealing, no exploitation; social — caring for orphans, widows, poor; environment — stewardship of creation (khalifa — humanity as vicegerent). Islam prohibits: lying, cheating, stealing, backbiting (ghiba), envy (hasad), arrogance (kibr), and harming others. Ethics is worship — 'the best of you are those with best character.'",
    ],
    keyFacts: [
      {
        title: "Akhlaq",
        statement: "Islamic ethics — moral character and right conduct.",
      },
      {
        title: "Key virtues",
        statement:
          "Truthfulness, justice, compassion, patience, gratitude, humility.",
      },
      {
        title: "Prohibition",
        statement:
          "Lying, cheating, backbiting, envy, arrogance, harming others.",
      },
    ],
    workedExample: {
      problem: "How does Islamic ethics view business conduct?",
      steps: [
        "Honesty required — no cheating or deception.",
        "Fair dealing — no exploitation or monopoly abuse.",
        "Trustworthiness — fulfilling contracts and promises.",
      ],
      answer:
        "Islamic business ethics require honesty, fair dealing and trustworthiness — fulfilling contracts, no exploitation.",
    },
    commonMistakes: [
      "Thinking ethics is only for religious contexts — applies to all life",
      "Confusing intention with action — both matter in Islam",
      "Believing good character is optional — it's central to faith",
    ],
    realLifeLink:
      "The Prophet's saying 'the best of you are those with best character' guides Muslim conduct in Kenyan society.",
  },
  principles: [
    {
      kind: "definition",
      title: "Akhlaq",
      statement:
        "Islamic ethics — moral character and right conduct in all relationships.",
    },
    {
      kind: "principle",
      title: "Best character",
      statement:
        "Prophet Muhammad: 'The best of you are those with best character.'",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-ire-ethics-1",
      difficulty: "foundation",
      prompt: "Akhlaq refers to:",
      answer: {
        type: "mcq",
        options: [
          "Islamic law",
          "Islamic ethics/character",
          "Worship",
          "History",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Islamic ethics/character",
      steps: [
        s("Akhlaq = moral character and right conduct.", "Match term.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-ire-ethics-2",
      difficulty: "foundation",
      prompt: "Which is a key Islamic virtue?",
      answer: {
        type: "mcq",
        options: ["Arrogance", "Truthfulness (sidq)", "Envy", "Greed"],
        correctIndex: 1,
      },
      finalAnswer: "Truthfulness (sidq)",
      steps: [
        s(
          "Truthfulness is key virtue; arrogance, envy, greed are prohibited.",
          "Match virtue.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-ethics-3",
      difficulty: "standard",
      prompt: "State three virtues emphasised in Islamic ethics.",
      answer: {
        type: "text",
        accepted: [
          "Truthfulness",
          "Justice",
          "Compassion",
          "Patience",
          "Gratitude",
          "Humility",
          "Forgiveness",
        ],
      },
      finalAnswer:
        "Any three: truthfulness; justice; compassion; patience; gratitude; humility; forgiveness.",
      steps: [
        s(
          "Truthfulness, justice and compassion are core virtues.",
          "Primary virtues.",
          "A1",
        ),
        s(
          "Patience, gratitude, humility and forgiveness also emphasised.",
          "Other virtues.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-ethics-4",
      difficulty: "standard",
      prompt: "Explain how Islamic ethics applies to business.",
      answer: {
        type: "text",
        accepted: [
          "Honesty — no cheating or deception",
          "Fair dealing — no exploitation",
          "Trustworthiness — fulfilling contracts",
          "No riba (interest) or gambling",
        ],
      },
      finalAnswer:
        "Islamic business ethics require honesty, fair dealing, trustworthiness — no exploitation, riba or gambling.",
      steps: [
        s(
          "Honesty and trustworthiness required — no cheating or deception.",
          "Honesty requirement.",
          "A1",
        ),
        s(
          "Fair dealing — no exploitation; no riba or gambling allowed.",
          "Fairness requirement.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Contemporary issues                                                 */
/* ------------------------------------------------------------------ */

const contemporary = makeConcept({
  slug: "contemporary-issues",
  title: "Contemporary issues",
  summary:
    "Address contemporary challenges — Islamophobia, extremism, women's rights, environment and interfaith relations.",
  lesson: {
    objectives: [
      "Describe Islamophobia and respond appropriately",
      "Distinguish Islam from extremism",
      "Address women's rights and environmental issues in Islam",
    ],
    explanation: [
      "Islamophobia — fear, hatred or prejudice against Islam/Muslims — has grown globally after 9/11. Muslims respond through education, interfaith dialogue, community engagement and demonstrating Islam's peaceful nature. Quran emphasises 'no compulsion in religion' (2:256) — Islam spreads through wisdom and good character, not force.",
      "Extremism vs Islam: groups like ISIS, Al-Shabaab distort Islam for political ends — 'jihad' twisted to mean violence against innocents, which Quran forbids ('whoever kills an innocent person... as if he killed all mankind' 5:32). True Islam prohibits terrorism — 'do not spread mischief in the land' (2:60). Muslims must reject extremism — 'the middle path' (wasatiyyah) of moderation.",
      "Women's rights: Quran grants women rights unprecedented in 7th century — property ownership, inheritance, education, consent in marriage, divorce rights. Interpretation varies — some cultures oppress women in name of Islam, others uphold Quranic equality. Environment: Muslims are stewards (khalifa) — responsible for creation; 'do not corrupt the earth after it has been set right' (7:56). Interfaith: respect for People of the Book (Jews, Christians) — 'there is no compulsion in religion' — coexistence and dialogue.",
    ],
    keyFacts: [
      {
        title: "Islamophobia",
        statement:
          "Prejudice against Islam/Muslims — respond with education and dialogue.",
      },
      {
        title: "Extremism",
        statement:
          "Groups distort Islam — Quran forbids killing innocents (5:32).",
      },
      {
        title: "Women's rights",
        statement:
          "Quran grants women rights — property, inheritance, education.",
      },
    ],
    workedExample: {
      problem: "How should Muslims respond to Islamophobia?",
      steps: [
        "Educate others about true Islam — counter misconceptions.",
        "Engage in interfaith dialogue and community service.",
        "Demonstrate good character — 'invite to the way of your Lord with wisdom'.",
      ],
      answer:
        "Respond with education, dialogue and good character — counter misconceptions, demonstrate Islam's peaceful nature.",
    },
    commonMistakes: [
      "Confusing Islam with extremism — groups like ISIS distort the religion",
      "Thinking Quran oppresses women — it grants rights; interpretation varies",
      "Believing Muslims should isolate — interfaith dialogue encouraged",
    ],
    realLifeLink:
      "Kenyan Muslims participate in interfaith peace initiatives — countering extremism and building harmony.",
  },
  principles: [
    {
      kind: "principle",
      title: "No compulsion in religion",
      statement: "Quran 2:256 — Islam spreads through wisdom, not force.",
    },
    {
      kind: "principle",
      title: "Reject extremism",
      statement:
        "Islam prohibits terrorism — 'do not spread mischief in the land.'",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-ire-contemp-1",
      difficulty: "foundation",
      prompt: "Islamophobia refers to:",
      answer: {
        type: "mcq",
        options: [
          "Fear of Muslims",
          "Prejudice/hatred against Islam and Muslims",
          "Love of Islam",
          "Muslim festivals",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Prejudice/hatred against Islam and Muslims",
      steps: [
        s(
          "Islamophobia = fear, hatred, prejudice against Islam/Muslims.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-contemp-2",
      difficulty: "foundation",
      prompt: "Extremist groups like ISIS distort Islam by:",
      answer: {
        type: "mcq",
        options: [
          "Promoting peace",
          "Justifying violence against innocents",
          "Teaching Quran",
          "Building mosques",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Justifying violence against innocents",
      steps: [
        s(
          "Extremists twist 'jihad' to justify killing innocents — Quran forbids this (5:32).",
          "Match distortion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-contemp-3",
      difficulty: "standard",
      prompt: "State two ways Muslims can respond to Islamophobia.",
      answer: {
        type: "text",
        accepted: [
          "Educate others about true Islam",
          "Engage in interfaith dialogue",
          "Demonstrate good character",
          "Community service",
          "Counter misconceptions",
        ],
      },
      finalAnswer:
        "Any two: educate; interfaith dialogue; good character; community service; counter misconceptions.",
      steps: [
        s(
          "Educate others and counter misconceptions about Islam.",
          "Educational response.",
          "A1",
        ),
        s(
          "Engage in dialogue and demonstrate good character — 'invite with wisdom'.",
          "Relational response.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-ire-contemp-4",
      difficulty: "standard",
      prompt: "Explain the Islamic view on women's rights.",
      answer: {
        type: "text",
        accepted: [
          "Quran grants women property, inheritance, education rights",
          "Consent required in marriage",
          "Divorce rights for women",
          "Some cultures oppress in name of Islam — Quran supports equality",
        ],
      },
      finalAnswer:
        "Quran grants women rights — property, inheritance, education, consent — though some cultures oppress in its name.",
      steps: [
        s(
          "Quran grants women property, inheritance and education rights.",
          "Economic rights.",
          "A1",
        ),
        s(
          "Consent in marriage and divorce rights — though interpretation varies by culture.",
          "Personal rights.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseIreF4: GradeSeed = {
  subject: "kcse-islamic-religious-education",
  grade: 4,
  strands: [
    {
      slug: "history",
      title: "History",
      subStrands: [
        {
          slug: "islamic-history",
          title: "Islamic history",
          description:
            "Rise of Islam, golden age, Ottoman era and modern period.",
          concepts: [islamicHistory],
        },
      ],
    },
    {
      slug: "ethics",
      title: "Ethics",
      subStrands: [
        {
          slug: "islamic-ethics",
          title: "Islamic ethics — akhlaq",
          description:
            "Character, virtues, ethical conduct in relationships and society.",
          concepts: [ethics],
        },
      ],
    },
    {
      slug: "contemporary",
      title: "Contemporary Issues",
      subStrands: [
        {
          slug: "contemporary-issues",
          title: "Contemporary issues",
          description:
            "Islamophobia, extremism, women's rights, environment, interfaith relations.",
          concepts: [contemporary],
        },
      ],
    },
    ...kcseIreF4Extra,
  ],
};
