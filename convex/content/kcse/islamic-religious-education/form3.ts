import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseIreF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Islamic Religious Education — old 8-4-4 syllabus.
 * Covers: Islamic worship (ibadat) — prayer, fasting, almsgiving,
 * pilgrimage — and Islamic law (Sharia). */

/* ------------------------------------------------------------------ */
/* The five pillars — prayer                                           */
/* ------------------------------------------------------------------ */

const prayer = makeConcept({
  slug: "salah",
  title: "Salah — the obligatory prayer",
  summary:
    "Describe the obligatory prayers — their number, times, conditions and significance.",
  lesson: {
    objectives: [
      "Describe the five daily prayers and their times",
      "Explain conditions and rules of prayer",
      "Describe the significance of prayer in Islam",
    ],
    explanation: [
      "Salah is the second pillar of Islam — obligatory prayer performed five times daily. The prayers: Fajr (dawn — 2 rak'ah), Dhuhr (midday — 4 rak'ah), Asr (afternoon — 4 rak'ah), Maghrib (sunset — 3 rak'ah), Isha (night — 4 rak'ah). Each consists of units called rak'ah — standing, bowing (ruku'), prostrating (sujood), sitting and reciting Quran.",
      "Conditions for valid prayer: cleanliness (wudu — ablution of face, hands, arms, head, feet), covering of aurah (modesty), facing qibla (direction of Kaaba in Mecca), correct time, and intention (niyyah). Friday prayer (Jumu'ah) replaces Dhuhr for men — sermon and congregational prayer. Congregational prayer in mosque is preferred — rewards multiplied.",
      "Significance: direct communication with Allah — 'prayer is the essence of worship'; prevents immorality and wrongdoing (Quran 29:45); establishes discipline and community; reminds Muslims of Allah's presence throughout day. Missing prayers deliberately is grave sin — among actions that nullify faith. Prayer unites Muslims — same direction, same time, same words worldwide.",
    ],
    keyFacts: [
      {
        title: "Five prayers",
        statement: "Fajr, Dhuhr, Asr, Maghrib, Isha — at set times daily.",
      },
      {
        title: "Rak'ah",
        statement: "Unit of prayer — standing, bowing, prostrating, sitting.",
      },
      {
        title: "Conditions",
        statement: "Wudu, covering, qibla, correct time, intention.",
      },
    ],
    workedExample: {
      problem: "What is wudu and why is it required for prayer?",
      steps: [
        "Wudu = ritual ablution — washing face, hands, arms, head, feet.",
        "Required before prayer — cleanliness is condition.",
        "Symbolises spiritual and physical purity.",
      ],
      answer:
        "Wudu is ritual ablution — washing specific body parts — required for prayer as condition of cleanliness.",
    },
    commonMistakes: [
      "Confusing rak'ah with prayers — rak'ah are units within prayers",
      "Thinking prayer is optional — it's obligatory pillar",
      "Ignoring prayer times — each has specific time window",
    ],
    realLifeLink:
      "In Kenya, Muslims hear adhan (call to prayer) from mosques — community pauses for prayer five times daily.",
  },
  principles: [
    {
      kind: "definition",
      title: "Salah",
      statement:
        "Obligatory prayer — second pillar of Islam, five times daily.",
    },
    {
      kind: "principle",
      title: "Prayer significance",
      statement:
        "Direct communication with Allah — prevents wrongdoing, unites community.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-ire-salah-1",
      difficulty: "foundation",
      prompt: "How many daily prayers are obligatory?",
      answer: {
        type: "mcq",
        options: ["3", "5", "7", "10"],
        correctIndex: 1,
      },
      finalAnswer: "5",
      steps: [
        s(
          "Five daily prayers: Fajr, Dhuhr, Asr, Maghrib, Isha.",
          "Recall the number.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-salah-2",
      difficulty: "foundation",
      prompt: "Wudu is:",
      answer: {
        type: "mcq",
        options: [
          "A prayer",
          "Ritual ablution before prayer",
          "A type of fast",
          "Charity",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Ritual ablution before prayer",
      steps: [
        s(
          "Wudu = washing face, hands, arms, head, feet — required for prayer.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-salah-3",
      difficulty: "standard",
      prompt: "Name the five daily prayers in order.",
      answer: {
        type: "text",
        accepted: ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"],
      },
      finalAnswer: "Fajr, Dhuhr, Asr, Maghrib, Isha.",
      steps: [
        s(
          "Fajr (dawn), Dhuhr (midday), Asr (afternoon), Maghrib (sunset), Isha (night).",
          "List prayers in order.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-salah-4",
      difficulty: "standard",
      prompt: "Explain two conditions for valid prayer.",
      answer: {
        type: "text",
        accepted: [
          "Cleanliness (wudu)",
          "Facing qibla (Kaaba direction)",
          "Correct prayer time",
          "Intention (niyyah)",
          "Modest covering",
        ],
      },
      finalAnswer:
        "Any two: wudu; qibla; correct time; intention; modest covering.",
      steps: [
        s(
          "Wudu (ablution) and modest covering are physical conditions.",
          "Physical conditions.",
          "A1",
        ),
        s(
          "Facing qibla, correct time and intention are required.",
          "Other conditions.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Fasting                                                             */
/* ------------------------------------------------------------------ */

const fasting = makeConcept({
  slug: "sawm",
  title: "Sawm — obligatory fasting",
  summary:
    "Describe Ramadan fasting — its rules, purpose, exemptions and spiritual benefits.",
  lesson: {
    objectives: [
      "Describe the rules of Ramadan fasting",
      "Explain exemptions and compensations",
      "Describe the purpose and benefits of fasting",
    ],
    explanation: [
      "Sawm is the fourth pillar of Islam — obligatory fasting during Ramadan, the ninth month of Islamic calendar. Muslims fast from dawn (Fajr) to sunset (Maghrib) — abstaining from food, drink, smoking and sexual relations. Suhoor (pre-dawn meal) and Iftar (breaking fast at sunset) mark the day's boundaries.",
      "Exemptions: travellers, the sick, pregnant/breastfeeding women, menstruating women, elderly, and children before puberty. Those unable to fast permanently (chronic illness, old age) pay fidya — feeding a poor person for each missed day. Those who missed temporarily (illness, travel, menstruation) make up days later (qada). Intentional breaking requires kaffara — fasting 60 days or feeding 60 poor.",
      "Purpose: obedience to Allah's command (Quran 2:183); developing self-discipline, patience and empathy for the poor; spiritual purification; strengthening taqwa (God-consciousness). Benefits: physical health benefits, spiritual growth, community solidarity (shared Iftar), increased charity (zakat al-fitr). Ramadan ends with Eid al-Fitr — celebration of completed fast.",
    ],
    keyFacts: [
      {
        title: "Ramadan",
        statement: "Ninth Islamic month — obligatory fasting dawn to sunset.",
      },
      {
        title: "Exemptions",
        statement:
          "Travellers, sick, pregnant, menstruating, children, elderly.",
      },
      {
        title: "Purpose",
        statement: "Obedience, self-discipline, empathy for poor, taqwa.",
      },
    ],
    workedExample: {
      problem: "A diabetic patient cannot fast. What should they do?",
      steps: [
        "Illness is valid exemption — fasting harmful.",
        "Make up missed days when healthy (qada).",
        "If permanently unable — pay fidya.",
      ],
      answer:
        "Diabetic exempt — make up days when healthy (qada) or pay fidya if permanently unable.",
    },
    commonMistakes: [
      "Thinking fasting is starvation — it's worship with spiritual purpose",
      "Confusing exemptions — they're merciful provisions, not weakness",
      "Believing fast broken by water — only intentional eating/drinking breaks it",
    ],
    realLifeLink:
      "Kenyan Muslims gather for Iftar during Ramadan — community meals strengthen social bonds.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sawm",
      statement: "Obligatory fasting in Ramadan — fourth pillar of Islam.",
    },
    {
      kind: "principle",
      title: "Fasting purpose",
      statement: "Develop self-discipline, patience, empathy — increase taqwa.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-ire-sawm-1",
      difficulty: "foundation",
      prompt: "Ramadan is which month of the Islamic calendar?",
      answer: {
        type: "mcq",
        options: ["First", "Ninth", "Twelfth", "Last"],
        correctIndex: 1,
      },
      finalAnswer: "Ninth",
      steps: [
        s(
          "Ramadan = ninth month — month of obligatory fasting.",
          "Recall month.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-sawm-2",
      difficulty: "foundation",
      prompt: "Who is exempt from fasting?",
      answer: {
        type: "mcq",
        options: [
          "All adults",
          "Travellers, sick, pregnant women",
          "Only children",
          "No one",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Travellers, sick, pregnant women",
      steps: [
        s(
          "Exemptions: travellers, sick, pregnant/breastfeeding, menstruating, children, elderly.",
          "Match exemptions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-sawm-3",
      difficulty: "standard",
      prompt: "State two purposes of fasting in Islam.",
      answer: {
        type: "text",
        accepted: [
          "Obedience to Allah's command",
          "Developing self-discipline and patience",
          "Empathy for the poor",
          "Spiritual purification and taqwa",
        ],
      },
      finalAnswer:
        "Any two: obedience; self-discipline; empathy for poor; taqwa.",
      steps: [
        s(
          "Fasting is obedience to Allah's command — Quran 2:183.",
          "Obedience purpose.",
          "A1",
        ),
        s(
          "Develops self-discipline, patience, empathy — increases taqwa.",
          "Spiritual purposes.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-sawm-4",
      difficulty: "standard",
      prompt: "Explain what happens if someone intentionally breaks the fast.",
      answer: {
        type: "text",
        accepted: [
          "Must make up the day",
          "May need to pay kaffara — fast 60 days or feed 60 poor",
          "Intention matters — deliberate breaking is grave",
          "Repentance required",
        ],
      },
      finalAnswer:
        "Intentional breaking requires kaffara — fasting 60 days or feeding 60 poor — plus repentance.",
      steps: [
        s(
          "Deliberate breaking (eating/drinking intentionally) is serious.",
          "Severity.",
          "A1",
        ),
        s(
          "Kaffara: fast 60 consecutive days or feed 60 poor people.",
          "Compensation.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Zakat                                                               */
/* ------------------------------------------------------------------ */

const zakat = makeConcept({
  slug: "zakat",
  title: "Zakat — obligatory almsgiving",
  summary:
    "Describe zakat — its obligation, calculation, recipients and social significance.",
  lesson: {
    objectives: [
      "Describe zakat and its obligation",
      "Explain how zakat is calculated",
      "Describe zakat recipients and social significance",
    ],
    explanation: [
      "Zakat is the third pillar of Islam — obligatory charity. Every Muslim with wealth above nisab (minimum threshold) must pay 2.5% of savings annually. Zakat purifies wealth — 'wealth does not decrease by charity'; it is a right of the poor in the wealth of the rich (Quran 51:19).",
      "Calculation: total savings and investments above nisab (equivalent of ~85g gold value) for one lunar year = 2.5%. Example: if savings = KSh 1,000,000 for a year, zakat = KSh 25,000. Zakat al-fitr is separate — paid at end of Ramadan to purify fasting — a measure of staple food (e.g., 2.5kg rice or its value) per person.",
      "Recipients: Quran specifies eight categories — the poor (fuqara), the needy (masakin), zakat collectors, those whose hearts are to be reconciled, slaves seeking freedom, debtors, in the cause of Allah (fi sabilillah), and travellers. Social significance: redistributes wealth, reduces poverty, strengthens community bonds, purifies giver's heart from greed, and reminds Muslims wealth is trust from Allah.",
    ],
    keyFacts: [
      {
        title: "Zakat",
        statement: "Obligatory charity — 2.5% of savings above nisab.",
      },
      {
        title: "Nisab",
        statement: "Minimum wealth threshold — ~85g gold equivalent.",
      },
      {
        title: "Recipients",
        statement:
          "Poor, needy, collectors, reconciled hearts, slaves, debtors, in Allah's cause, travellers.",
      },
    ],
    workedExample: {
      problem:
        "A Muslim has KSh 2,000,000 in savings for one year. Calculate zakat.",
      steps: [
        "Zakat = 2.5% of savings above nisab.",
        "Assuming savings exceed nisab: 2.5% × 2,000,000.",
        "Zakat = KSh 50,000.",
      ],
      answer: "Zakat = KSh 50,000 (2.5% of KSh 2,000,000).",
    },
    commonMistakes: [
      "Confusing zakat with voluntary charity — zakat is obligatory",
      "Thinking all money counts — only savings above nisab for one year",
      "Believing zakat is only for mosques — it goes to eight categories",
    ],
    realLifeLink:
      "Kenyan Muslims pay zakat through Baitulmal (Islamic treasury) — funding schools, clinics and orphanages.",
  },
  principles: [
    {
      kind: "definition",
      title: "Zakat",
      statement: "Obligatory almsgiving — 2.5% of qualifying wealth.",
    },
    {
      kind: "principle",
      title: "Wealth purification",
      statement:
        "Zakat purifies wealth and heart — wealth is trust from Allah.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-ire-zakat-1",
      difficulty: "foundation",
      prompt: "Zakat is calculated at what percentage?",
      answer: {
        type: "mcq",
        options: ["5%", "2.5%", "10%", "1%"],
        correctIndex: 1,
      },
      finalAnswer: "2.5%",
      steps: [
        s(
          "Zakat = 2.5% of savings above nisab threshold.",
          "Recall percentage.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-zakat-2",
      difficulty: "foundation",
      prompt: "Nisab refers to:",
      answer: {
        type: "mcq",
        options: [
          "The poor person",
          "Minimum wealth threshold for zakat",
          "The collection method",
          "A type of prayer",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Minimum wealth threshold for zakat",
      steps: [
        s(
          "Nisab = minimum wealth (~85g gold) required before zakat obligation.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-zakat-3",
      difficulty: "standard",
      prompt: "State two categories of zakat recipients.",
      answer: {
        type: "text",
        accepted: [
          "The poor (fuqara)",
          "The needy (masakin)",
          "Zakat collectors",
          "Those whose hearts are reconciled",
          "Slaves seeking freedom",
          "Debtors",
          "In the cause of Allah",
          "Travellers",
        ],
      },
      finalAnswer:
        "Any two: poor; needy; collectors; reconciled hearts; slaves; debtors; Allah's cause; travellers.",
      steps: [
        s(
          "Poor and needy are primary recipients.",
          "Primary categories.",
          "A1",
        ),
        s(
          "Collectors, reconciled hearts, slaves, debtors, Allah's cause, travellers also qualify.",
          "Other categories.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-zakat-4",
      difficulty: "standard",
      prompt: "Explain the social significance of zakat.",
      answer: {
        type: "text",
        accepted: [
          "Redistributes wealth — reduces poverty",
          "Strengthens community bonds",
          "Purifies giver's heart from greed",
          "Reminds Muslims wealth is trust from Allah",
        ],
      },
      finalAnswer:
        "Zakat redistributes wealth, reduces poverty, strengthens community and purifies the giver's heart.",
      steps: [
        s(
          "Redistributes wealth from rich to poor — reduces poverty and inequality.",
          "Economic function.",
          "A1",
        ),
        s(
          "Purifies heart from greed — reminds wealth is trust from Allah.",
          "Spiritual function.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Hajj                                                                */
/* ------------------------------------------------------------------ */

const hajj = makeConcept({
  slug: "hajj",
  title: "Hajj — the pilgrimage",
  summary:
    "Describe the Hajj — its obligation, rites, significance and spiritual benefits.",
  lesson: {
    objectives: [
      "Describe the obligation and timing of Hajj",
      "Explain the major rites of Hajj",
      "Describe the significance and benefits of Hajj",
    ],
    explanation: [
      "Hajj is the fifth pillar of Islam — obligatory pilgrimage to Mecca once in a lifetime for every Muslim who is physically and financially able. Performed during Dhul-Hijjah (12th month), specifically 8th-13th of the month. Over 2 million Muslims perform Hajj annually — one of the largest gatherings in the world.",
      "Major rites: ihram (sacred state — white garments, no perfume, no hunting); tawaf (circling Kaaba 7 times); sa'i (running between Safa and Marwa hills — commemorating Hagar's search for water); standing at Arafat (9th Dhul-Hijjah — core of Hajj, sermon delivered); Muzdalifah (night under open sky); stoning of pillars (symbolising rejecting Satan); sacrifice of animal (Eid al-Adha — commemorating Abraham's willingness to sacrifice); and halq/tahallul (shaving or trimming hair — completing Hajj).",
      "Significance: complete submission to Allah — 'Hajj mabrur (accepted Hajj) has no reward except Paradise'; commemorates Abraham's faith and Hagar's sacrifice; unites Muslims from all nations — no race, class or nationality distinctions in ihram; forgiveness of sins for those who perform it sincerely. Spirit returns like newborn — 'one who performs Hajj and does not commit sins returns as pure as the day of birth.'",
    ],
    keyFacts: [
      {
        title: "Hajj",
        statement:
          "Obligatory pilgrimage to Mecca — fifth pillar, once in lifetime.",
      },
      {
        title: "Ihram",
        statement: "Sacred state — white garments, no perfume, no hunting.",
      },
      {
        title: "Arafat",
        statement: "Standing at Arafat on 9th Dhul-Hijjah — core of Hajj.",
      },
    ],
    workedExample: {
      problem: "What does ihram symbolise in Hajj?",
      steps: [
        "White garments — equality before Allah.",
        "No perfume, no hunting — renunciation of worldly pleasures.",
        "Sacred state of purity and devotion.",
      ],
      answer:
        "Ihram symbolises equality and purity — all pilgrims identical before Allah, renouncing worldly distinctions.",
    },
    commonMistakes: [
      "Confusing Hajj with Umrah — Hajj obligatory once, Umrah voluntary anytime",
      "Thinking Hajj is tourism — it's worship with specific rites",
      "Believing physical presence alone suffices — sincerity required",
    ],
    realLifeLink:
      "Kenyan Muslims save for years to perform Hajj — pilgrimages organised through travel agencies.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hajj",
      statement: "Obligatory pilgrimage to Mecca — fifth pillar of Islam.",
    },
    {
      kind: "principle",
      title: "Equality in ihram",
      statement:
        "All pilgrims equal before Allah — no distinctions in dress or status.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-ire-hajj-1",
      difficulty: "foundation",
      prompt: "Hajj is performed in which city?",
      answer: {
        type: "mcq",
        options: ["Medina", "Mecca", "Jerusalem", "Cairo"],
        correctIndex: 1,
      },
      finalAnswer: "Mecca",
      steps: [
        s("Hajj pilgrimage is to Mecca — site of Kaaba.", "Match city.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-ire-hajj-2",
      difficulty: "foundation",
      prompt: "Ihram refers to:",
      answer: {
        type: "mcq",
        options: [
          "A type of prayer",
          "Sacred state of pilgrimage",
          "A gift to pilgrims",
          "The Kaaba itself",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Sacred state of pilgrimage",
      steps: [
        s(
          "Ihram = sacred state — white garments, restrictions, purity.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-hajj-3",
      difficulty: "standard",
      prompt: "State two major rites of Hajj.",
      answer: {
        type: "text",
        accepted: [
          "Tawaf — circling Kaaba seven times",
          "Sa'i — running between Safa and Marwa",
          "Standing at Arafat",
          "Stoning of pillars",
          "Sacrifice of animal",
        ],
      },
      finalAnswer: "Any two: tawaf; sa'i; Arafat; stoning; sacrifice.",
      steps: [
        s(
          "Tawaf (circumambulation) and sa'i (Safa-Marwa) are core rites.",
          "Circumambulation rites.",
          "A1",
        ),
        s(
          "Standing at Arafat is the climax; stoning and sacrifice complete rites.",
          "Other rites.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-hajj-4",
      difficulty: "standard",
      prompt: "Explain the significance of Hajj for Muslims.",
      answer: {
        type: "text",
        accepted: [
          "Complete submission to Allah",
          "Commemorates Abraham's faith and Hagar's sacrifice",
          "Unites Muslims from all nations — equality",
          "Forgiveness of sins for sincere pilgrims",
        ],
      },
      finalAnswer:
        "Hajj is complete submission — commemorating Abraham's faith, uniting all Muslims equally, granting forgiveness.",
      steps: [
        s(
          "Commemorates Abraham's willingness to sacrifice — ultimate submission.",
          "Abrahamic significance.",
          "A1",
        ),
        s(
          "Unites Muslims worldwide — equality in ihram; sincere Hajj forgives sins.",
          "Unity and forgiveness.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Islamic law — Sharia                                                */
/* ------------------------------------------------------------------ */

const sharia = makeConcept({
  slug: "islamic-law",
  title: "Islamic law — Sharia",
  summary:
    "Describe Islamic law — its sources, objectives and application in daily life.",
  lesson: {
    objectives: [
      "Define Sharia and its sources",
      "Explain the objectives of Islamic law",
      "Describe how Sharia applies in daily life",
    ],
    explanation: [
      "Sharia literally means 'the path' — Islamic law derived from Quran and Sunnah. Sources: Quran (primary — clear rulings), Hadith (Prophet's guidance), Ijma (scholarly consensus), Qiyas (analogical reasoning). Sharia covers all aspects of life — worship (ibadat), transactions (muamalat), family law, criminal law, ethics and morality.",
      "Objectives of Sharia (Maqasid): protect religion (deen), life (nafs), intellect/reason (aql), lineage/progeny (nasl), and property/wealth (mal). Everything in Sharia aims at these five essentials — 'the law is designed for people's benefit.' Sharia is not just punishment — primarily guidance for righteous living, justice, mercy and social welfare.",
      "Application in daily life: worship rules (prayer, fasting, zakat, hajj), halal food (permissible — no pork, no alcohol, properly slaughtered meat), business ethics (honesty, no riba/interest, no gambling), family law (marriage, divorce, inheritance), criminal law (hudud for serious crimes — theft, adultery — with strict evidence requirements), and ethical conduct (truthfulness, kindness, charity).",
    ],
    keyFacts: [
      {
        title: "Sharia",
        statement: "Islamic law — 'the path' derived from Quran and Sunnah.",
      },
      {
        title: "Sources",
        statement: "Quran, Hadith, Ijma, Qiyas — in order of authority.",
      },
      {
        title: "Maqasid",
        statement:
          "Five objectives: religion, life, intellect, lineage, property.",
      },
    ],
    workedExample: {
      problem: "What are the five objectives (Maqasid) of Sharia?",
      steps: [
        "Protect religion, life, intellect, lineage, property.",
        "Everything in Sharia serves these essentials.",
      ],
      answer:
        "Maqasid = protect religion (deen), life (nafs), intellect (aql), lineage (nasl), property (mal).",
    },
    commonMistakes: [
      "Thinking Sharia is only punishment — it's comprehensive guidance",
      "Confusing Sharia with fiqh — Sharia is divine law, fiqh is human interpretation",
      "Believing Sharia is static — scholars interpret for context",
    ],
    realLifeLink:
      "Kenya's Kadhi courts apply Sharia in personal law matters for Muslims — marriage, divorce, inheritance.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sharia",
      statement:
        "Islamic law — comprehensive guidance derived from Quran and Sunnah.",
    },
    {
      kind: "principle",
      title: "Maqasid al-Sharia",
      statement:
        "Five objectives: protect religion, life, intellect, lineage, property.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-ire-sharia-1",
      difficulty: "foundation",
      prompt: "Sharia means:",
      answer: {
        type: "mcq",
        options: ["Punishment", "The path — Islamic law", "Prayer", "Charity"],
        correctIndex: 1,
      },
      finalAnswer: "The path — Islamic law",
      steps: [
        s(
          "Sharia = 'the path' — comprehensive Islamic guidance.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-sharia-2",
      difficulty: "foundation",
      prompt: "The primary source of Sharia is:",
      answer: {
        type: "mcq",
        options: ["Hadith", "Quran", "Ijma", "Custom"],
        correctIndex: 1,
      },
      finalAnswer: "Quran",
      steps: [
        s(
          "Quran is primary source; Hadith, Ijma, Qiyas supplement.",
          "Match source priority.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-sharia-3",
      difficulty: "standard",
      prompt: "State the five objectives (Maqasid) of Sharia.",
      answer: {
        type: "text",
        accepted: [
          "Protect religion",
          "Protect life",
          "Protect intellect",
          "Protect lineage",
          "Protect property",
        ],
      },
      finalAnswer:
        "Religion, life, intellect, lineage, property — the five essentials.",
      steps: [
        s(
          "Protect religion (deen) and life (nafs).",
          "First two objectives.",
          "A1",
        ),
        s(
          "Protect intellect (aql), lineage (nasl), property (mal).",
          "Last three objectives.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-ire-sharia-4",
      difficulty: "standard",
      prompt: "Describe two areas where Sharia applies in daily life.",
      answer: {
        type: "text",
        accepted: [
          "Worship — prayer, fasting, zakat, hajj",
          "Food — halal dietary laws",
          "Business — honesty, no riba, no gambling",
          "Family — marriage, divorce, inheritance",
          "Ethics — truthfulness, kindness, charity",
        ],
      },
      finalAnswer:
        "Any two: worship; food/dietary laws; business ethics; family law; moral conduct.",
      steps: [
        s(
          "Worship obligations — prayer, fasting, zakat, hajj — are core applications.",
          "Worship application.",
          "A1",
        ),
        s(
          "Halal food, business ethics, family law and moral conduct also governed.",
          "Daily life applications.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseIreF3: GradeSeed = {
  subject: "kcse-islamic-religious-education",
  grade: 3,
  strands: [
    {
      slug: "worship",
      title: "Worship (Ibadat)",
      subStrands: [
        {
          slug: "salah",
          title: "Salah — obligatory prayer",
          description:
            "Five daily prayers, times, conditions and significance.",
          concepts: [prayer],
        },
        {
          slug: "sawm",
          title: "Sawm — obligatory fasting",
          description: "Ramadan fasting, rules, exemptions and benefits.",
          concepts: [fasting],
        },
        {
          slug: "zakat",
          title: "Zakat — almsgiving",
          description:
            "Obligation, calculation, recipients and social significance.",
          concepts: [zakat],
        },
        {
          slug: "hajj",
          title: "Hajj — pilgrimage",
          description:
            "Obligation, rites, significance and spiritual benefits.",
          concepts: [hajj],
        },
      ],
    },
    {
      slug: "law",
      title: "Law",
      subStrands: [
        {
          slug: "islamic-law",
          title: "Islamic law — Sharia",
          description: "Sources, objectives and application in daily life.",
          concepts: [sharia],
        },
      ],
    },
    ...kcseIreF3Extra,
  ],
};
