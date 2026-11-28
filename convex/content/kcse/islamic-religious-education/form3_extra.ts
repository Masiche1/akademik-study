import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Islamic Religious Education — expansion.
 * Covers: aqeedah detail, hadith sciences, seerah detail,
 * and fiqh of family life. */

const aqeedahDetail = makeConcept({
  slug: "aqeedah-details",
  title: "Aqeedah in detail",
  summary:
    "Study Islamic creed — the six articles of faith, attributes of Allah, and predestination.",
  lesson: {
    objectives: [
      "Recite and explain the six articles of faith",
      "Describe Allah's names and attributes",
      "Explain qadr (divine decree)",
    ],
    explanation: [
      "The six articles of iman: belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree (qadr) — good and evil. Iman is not just verbal — it requires belief in the heart, affirmation with the tongue, and action of the limbs — 'Islam is outward, iman is inward, ihsan is the highest level' (hadith of Jibreel).",
      "Allah's names (asma al-husna): Al-Rahman (the Most Merciful), Al-Rahim (the Bestower of Mercy), Al-Malik (the King), Al-Quddus (the Most Holy), As-Salam (the Source of Peace), Al-Mu'min (the Giver of Security), Al-Aziz (the Almighty), Al-Hakim (the Wise), Al-Ghaffar (the Ever-Forgiving), Ar-Razzaq (the Provider). Attributes of Allah: life, knowledge, power, speech, hearing, sight, will — 'there is nothing like unto Him' (Quran 42:11). Belief: we affirm attributes without asking 'how' (bila kayf — without modality).",
      "Qadr (divine decree): Allah knows all things — past, present, future; everything happens by His will and knowledge; humans have free will within Allah's decree — 'You have not, by your striving, achieved it, but by the will of Allah' (53:39); the four levels: Allah's knowledge, writing (in the Lawh al-Mahfuz), will, and creation; belief in qadr includes: good and evil are from Allah's decree, humans are responsible for their choices, trials are tests, patience and gratitude are required. Denying qadr = deviation; fatalism ('whatever happens happens') = incorrect understanding.",
    ],
    keyFacts: [
      {
        title: "Six articles",
        statement: "Allah, angels, books, messengers, Last Day, qadr.",
      },
      { title: "Iman", statement: "Heart, tongue, action — not just words." },
      { title: "Qadr", statement: "Divine decree — humans still responsible." },
    ],
    workedExample: {
      problem: "What are the four levels of qadr?",
      steps: [
        "Knowledge — Allah knows all.",
        "Writing — recorded in Lawh al-Mahfuz.",
        "Will — what He wills happens.",
        "Creation — He creates all things.",
      ],
      answer:
        "Knowledge, writing, will, creation — the four levels of divine decree.",
    },
    commonMistakes: [
      "Thinking qadr means no free will — humans choose",
      "Separating iman from action — both required",
    ],
    realLifeLink:
      "Muslims say 'In sha Allah' (if Allah wills) — acknowledging divine decree in plans.",
  },
  principles: [
    {
      kind: "definition",
      title: "Iman",
      statement: "Belief in heart, tongue and action.",
    },
    {
      kind: "principle",
      title: "Bila kayf",
      statement: "Affirming Allah's attributes without asking how.",
    },
  ],
  questions: [
    q1(
      "kcir-f3-x1-01",
      "foundation",
      "How many articles of faith are there?",
      mcq(["Three", "Five", "Six", "Ten"], 2),
      "Six",
      ["Allah, angels, books, messengers, Last Day, qadr.", "Match count."],
    ),
    q1(
      "kcir-f3-x1-02",
      "foundation",
      "'Bila kayf' means:",
      mcq(
        [
          "Without knowledge",
          "Affirming attributes without asking how",
          "Without faith",
          "Without action",
        ],
        1,
      ),
      "Affirming attributes without asking how",
      [
        "We believe Allah's attributes exist — no 'how' question.",
        "Match term.",
      ],
    ),
    q1(
      "kcir-f3-x1-03",
      "standard",
      "Name three names of Allah.",
      text([
        "Ar-Rahman — Most Merciful",
        "Al-Malik — The King",
        "As-Salam — Source of Peace",
        "Al-Ghaffar — Ever-Forgiving",
        "Ar-Razzaq — Provider",
        "Al-Aziz — Almighty",
      ]),
      "Any three.",
      ["Allah has 99 beautiful names.", "List names."],
    ),
    q1(
      "kcir-f3-x1-04",
      "standard",
      "Qadr means:",
      mcq(
        [
          "Free will only",
          "Divine decree — Allah's knowledge and will of all things",
          "Fate only",
          "Luck",
        ],
        1,
      ),
      "Divine decree — Allah's knowledge and will of all things",
      ["Belief in qadr is an article of faith.", "Match term."],
    ),
    q1(
      "kcir-f3-x1-05",
      "standard",
      "Iman requires:",
      mcq(
        [
          "Only heart belief",
          "Heart belief, tongue affirmation, action",
          "Only actions",
          "Only words",
        ],
        1,
      ),
      "Heart belief, tongue affirmation, action",
      ["Complete iman includes deeds.", "Match requirement."],
    ),
  ],
});

const hadithSciences = makeConcept({
  slug: "hadith-sciences-detail",
  title: "Hadith sciences in detail",
  summary:
    "Study hadith terminology, collections and authentication — isnad, matn and classification.",
  lesson: {
    objectives: [
      "Explain isnad and matn",
      "Classify hadith by authenticity",
      "Describe major hadith collections",
    ],
    explanation: [
      "Hadith structure: isnad (chain of transmission — who reported to whom, back to Prophet Muhammad ﷺ); matn (the text/content of the hadith). The isnad is scrutinised for reliability — narrators' trustworthiness ('adalah), memory accuracy ('dabt), continuity of chain, absence of defects ('illa). Matn checked for consistency with Quran and other hadiths.",
      "Hadith classification by authenticity: sahih (authentic — sound isnad, no defects — e.g. Bukhari, Muslim); hasan (good — minor weakness in isnad but acceptable); da'if (weak — defects in isnad — used cautiously); mawdu' (fabricated — rejected — e.g. weak narrations about virtues). Scholars like Imam al-Bukhari (d. 256 AH) and Imam Muslim (d. 261 AH) compiled Sahih collections — 'the two Sahihs' — most authentic after Quran. Other collections: Sunan Abu Dawud, Jami' al-Tirmidhi, Sunan Ibn Majah, Sunan al-Nasa'i, Muwatta Imam Malik.",
      "Studying hadith: the Prophet ﷺ said 'Convey from me even one verse' — hadith preserves Sunnah (way of life); hadith qudsi — revelation in Prophet's words (Allah's meaning, Prophet's wording) — e.g. 'I was a hidden treasure...'; hadith marfu' — attributed to Prophet; mawquf — attributed to Companion; maqtu' — attributed to Tabi'i; marasil — chain broken before Companion. Hadith methodology: scholars verify chains, check narrators' biographies, compare versions, apply criteria — 'the isnad is the religion' — without reliable chain, hadith rejected.",
    ],
    keyFacts: [
      {
        title: "Isnad",
        statement: "Chain of transmission — checked for reliability.",
      },
      { title: "Sahih", statement: "Authentic hadith — Bukhari and Muslim." },
      {
        title: "Hadith qudsi",
        statement: "Allah's meaning in Prophet's words.",
      },
    ],
    workedExample: {
      problem: "What makes a hadith sahih?",
      steps: [
        "Unbroken reliable chain (isnad).",
        "No defects or contradictions (matn).",
      ],
      answer:
        "Sahih hadith has continuous trustworthy chain and sound text — Bukhari/Muslim standard.",
    },
    commonMistakes: [
      "Confusing isnad and matn — chain vs text",
      "Accepting all hadiths — weak ones need scrutiny",
    ],
    realLifeLink:
      "Hadith guides daily life — prayer, business, family — 'the Sunnah is the second source of law'.",
  },
  principles: [
    {
      kind: "definition",
      title: "Isnad",
      statement: "Chain of narrators transmitting the hadith.",
    },
    {
      kind: "principle",
      title: "Authentication",
      statement: "Hadith verified through chain and text analysis.",
    },
  ],
  questions: [
    q1(
      "kcir-f3-x1-06",
      "foundation",
      "The isnad of a hadith is:",
      mcq(
        [
          "The text",
          "The chain of transmission",
          "The title",
          "The commentary",
        ],
        1,
      ),
      "The chain of transmission",
      ["Chain from Prophet to collector.", "Match term."],
    ),
    q1(
      "kcir-f3-x1-07",
      "foundation",
      "The two most authentic hadith collections are:",
      mcq(
        [
          "Tirmidhi and Nasa'i",
          "Bukhari and Muslim",
          "Abu Dawud and Ibn Majah",
          "Malik and Shafi'i",
        ],
        1,
      ),
      "Bukhari and Muslim",
      ["'The two Sahihs' — most reliable.", "Match collections."],
    ),
    q1(
      "kcir-f3-x1-08",
      "standard",
      "Classify: 'sahih', 'hasan', 'da'if', 'mawdu'.",
      text([
        "Sahih — authentic",
        "Hasan — good",
        "Da'if — weak",
        "Mawdu' — fabricated",
      ]),
      "Four classifications.",
      ["Authenticity graded by isnad quality.", "List classes."],
    ),
    q1(
      "kcir-f3-x1-09",
      "standard",
      "A hadith qudsi is:",
      mcq(
        [
          "A weak hadith",
          "Allah's meaning in Prophet's words",
          "A fabricated hadith",
          "A Companion's saying",
        ],
        1,
      ),
      "Allah's meaning in Prophet's words",
      ["Qudsi = sacred — higher than regular hadith.", "Match term."],
    ),
    q1(
      "kcir-f3-x1-10",
      "standard",
      "The matn of a hadith refers to:",
      mcq(
        [
          "The chain",
          "The text/content of the hadith",
          "The narrator",
          "The date",
        ],
        1,
      ),
      "The text/content of the hadith",
      ["Isnad = chain; matn = text.", "Match term."],
    ),
  ],
});

const seerahDetail = makeConcept({
  slug: "seerah-prophets-life-detail",
  title: "The Prophet's life in detail",
  summary:
    "Study key episodes of the Prophet Muhammad's ﷺ life — migration, battles, treaties and character.",
  lesson: {
    objectives: [
      "Describe the Hijrah and its significance",
      "Explain major battles and treaties",
      "Analyse the Prophet's character and leadership",
    ],
    explanation: [
      "Hijrah (622 CE): persecution in Makkah forced migration to Yathrib (Medina) — 'the best migration' — established first Muslim community (ummah); Hijrah marks start of Islamic calendar; Constitution of Medina — first written constitution guaranteeing rights of Muslims, Jews, pagans — 'Ummah document'; built Masjid al-Nabawi — centre of community.",
      "Battles and treaties: Badr (624) — first major victory — 313 Muslims defeated 1,000 Quraysh — 'You did not throw when you threw, but Allah threw' (8:17); Uhud (625) — setback — archers left posts — Muslims defeated despite early success; Khandaq/Trench (627) — Persians suggested digging trench — Muslims defended Medina — Quraysh siege failed; Hudaybiyyah (628) — treaty with Quraysh — initially seen as disadvantageous but proved strategic victory — 'the greatest victory' — opened Makkah to Islam; conquest of Makkah (630) — bloodless — general amnesty — 'Go, you are free'; Tabuk (630) — last major expedition — Roman threat — ended with submission of Arabia.",
      "Character and leadership: 'I was sent to perfect noble character' (hadith); mercy — spared enemies at Makkah, freed captives at Badr; justice — equal treatment regardless of status; consultation (shura) — sought advice from Companions; humility — mended own clothes, helped with chores; courage — faced persecution; forgiveness — pardoned those who harmed him; statesmanship — treaties, diplomacy, governance of Medina; family — kind to wives, loved Fatimah, raised grandchildren Hassan and Husayn.",
    ],
    keyFacts: [
      {
        title: "Hijrah",
        statement: "622 CE — migration to Medina — Islamic calendar starts.",
      },
      { title: "Badr", statement: "624 CE — first major victory." },
      {
        title: "Hudaybiyyah",
        statement: "628 CE — strategic treaty — 'greatest victory'.",
      },
    ],
    workedExample: {
      problem: "Why was Hudaybiyyah called 'the greatest victory'?",
      steps: [
        "Appeared disadvantageous — Muslims accepted harsh terms.",
        "But opened Makkah to Islam — strategic gain.",
      ],
      answer:
        "Hudaybiyyah seemed losing but secured Makkah's peaceful opening — strategic victory.",
    },
    commonMistakes: [
      "Thinking Hijrah was flight — it was strategic migration",
      "Judging battles by outcome only — context matters",
    ],
    realLifeLink:
      "Muslims celebrate the Prophet's birthday (Mawlid) — though some scholars differ on its permissibility.",
  },
  principles: [
    {
      kind: "principle",
      title: "Shura",
      statement: "Consultation in decision-making.",
    },
    {
      kind: "principle",
      title: "Mercy",
      statement: "Prophet's character — forgiveness over revenge.",
    },
  ],
  questions: [
    q1(
      "kcir-f3-x1-11",
      "foundation",
      "The Hijrah occurred in:",
      mcq(["610 CE", "622 CE", "630 CE", "632 CE"], 1),
      "622 CE",
      ["Start of Islamic calendar.", "Match year."],
    ),
    q1(
      "kcir-f3-x1-12",
      "foundation",
      "The Constitution of Medina guaranteed:",
      mcq(
        [
          "Only Muslims",
          "Rights of Muslims, Jews and pagans",
          "Only Arabs",
          "Only traders",
        ],
        1,
      ),
      "Rights of Muslims, Jews and pagans",
      ["First written constitution — pluralistic.", "Match document."],
    ),
    q1(
      "kcir-f3-x1-13",
      "standard",
      "Name two major battles in the Prophet's ﷺ life.",
      text([
        "Badr (624)",
        "Uhud (625)",
        "Khandaq/Trench (627)",
        "Hunayn (630)",
        "Tabuk (630)",
        "Muta (629)",
      ]),
      "Any two.",
      ["Early Islamic military history.", "List battles."],
    ),
    q1(
      "kcir-f3-x1-14",
      "standard",
      "The conquest of Makkah (630) was:",
      mcq(
        [
          "Bloody battle",
          "Bloodless — general amnesty declared",
          "A treaty",
          "A siege",
        ],
        1,
      ),
      "Bloodless — general amnesty declared",
      ["Prophet forgave enemies — 'Go, you are free'.", "Match event."],
    ),
    q1(
      "kcir-f3-x1-15",
      "standard",
      "Shura means:",
      mcq(["Prayer", "Consultation — seeking advice", "Fasting", "Charity"], 1),
      "Consultation — seeking advice",
      ["Prophet consulted Companions.", "Match term."],
    ),
  ],
});

const familyFiqh = makeConcept({
  slug: "fiqh-family-life",
  title: "Fiqh of family life",
  summary:
    "Study Islamic family law — marriage, divorce, inheritance, and family responsibilities.",
  lesson: {
    objectives: [
      "Explain requirements of Islamic marriage",
      "Describe types of divorce and their rulings",
      "Outline inheritance rules and family responsibilities",
    ],
    explanation: [
      "Marriage (nikah): contract between man and woman — requires proposal (ijab) and acceptance (qabul), wali (guardian) for bride, witnesses (two), mahr (dowry — obligatory gift from groom to bride), no impediments (mahram relationships — blood, milk, marriage). Conditions: both parties consenting, Muslim (Muslim man may marry kitabi woman), sane and adult, no existing marriage for woman. Marriage is 'half of religion' — protects lineage and society.",
      "Divorce (talaq): husband's right — types: raj'i (revocable — can take back during iddah); ba'in (irrevocable — new contract needed); khula (wife-initiated — she returns mahr); faskh (judicial annulment — court). Iddah — waiting period (3 months for divorced, 4 months 10 days for widow) — ensure no pregnancy, lineage clear. Wife's rights: maintenance (nafaqah) during marriage and iddah; return of mahr if not consummated. 'The most detestable of lawful things to Allah is divorce' — but permitted when necessary.",
      "Inheritance ('ilm al-fara'id): fixed shares — Quran specifies: daughter 1/2 if only child, 2/3 if multiple; son gets double daughter's share (2:1 ratio); spouse 1/4 (wife with children) or 1/2 (without); parents 1/6 each; residuary ('asaba) gets remainder; bequest max 1/3 if no heirs consent. Family responsibilities: husband provides food, clothing, shelter, medical care; wife manages home; children — parents responsible for upbringing, education, guidance to Islam; kindness to parents — 'say not 'uff' to them' (17:23); neighbours' rights — 'worship Allah and join none with Him, and be kind to parents, kinsfolk, orphans, the poor, neighbour near and neighbour stranger' (4:36).",
    ],
    keyFacts: [
      {
        title: "Nikah",
        statement: "Marriage contract — mahr, wali, witnesses required.",
      },
      {
        title: "Talaq",
        statement: "Divorce — revocable and irrevocable types.",
      },
      {
        title: "Inheritance",
        statement: "Fixed shares — Quran specifies ratios.",
      },
    ],
    workedExample: {
      problem: "What is khula?",
      steps: [
        "Wife-initiated divorce.",
        "She returns mahr or compensation to husband.",
      ],
      answer: "Khula = wife seeks divorce by returning dowry — her right.",
    },
    commonMistakes: [
      "Confusing talaq and khula — husband vs wife initiated",
      "Thinking inheritance is arbitrary — Quran fixes shares",
    ],
    realLifeLink:
      "Islamic marriage contracts are legally recognised in Kenya — Kadhi courts handle Muslim family law.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mahr",
      statement: "Mandatory dowry from groom to bride.",
    },
    {
      kind: "principle",
      title: "Iddah",
      statement: "Waiting period after divorce or widowhood.",
    },
  ],
  questions: [
    q1(
      "kcir-f3-x1-16",
      "foundation",
      "Mahr in Islamic marriage is:",
      mcq(
        [
          "Wedding gift optional",
          "Mandatory dowry from groom to bride",
          "Marriage tax",
          "Charity",
        ],
        1,
      ),
      "Mandatory dowry from groom to bride",
      ["Bride's right — part of contract.", "Match term."],
    ),
    q1(
      "kcir-f3-x1-17",
      "foundation",
      "Khula refers to:",
      mcq(
        [
          "Husband's divorce",
          "Wife-initiated divorce — returning mahr",
          "Mutual agreement",
          "Court annulment",
        ],
        1,
      ),
      "Wife-initiated divorce — returning mahr",
      ["Wife's right to seek divorce.", "Match term."],
    ),
    q1(
      "kcir-f3-x1-18",
      "standard",
      "Name two requirements for valid Islamic marriage.",
      text([
        "Proposal (ijab) and acceptance (qabul)",
        "Wali — bride's guardian",
        "Two witnesses",
        "Mahr — dowry",
        "Both parties consenting",
        "No existing marriage",
      ]),
      "Any two.",
      ["Marriage contract has formal requirements.", "List requirements."],
    ),
    q1(
      "kcir-f3-x1-19",
      "standard",
      "Iddah is:",
      mcq(
        [
          "Marriage ceremony",
          "Waiting period after divorce/widowhood",
          "Wedding feast",
          "Engagement period",
        ],
        1,
      ),
      "Waiting period after divorce/widowhood",
      ["3 months divorced; 4 months 10 days widow.", "Match term."],
    ),
    q1(
      "kcir-f3-x1-20",
      "standard",
      "In Islamic inheritance, a son's share is:",
      mcq(
        [
          "Equal to daughter's",
          "Double the daughter's share",
          "Half the daughter's",
          "Same as wife's",
        ],
        1,
      ),
      "Double the daughter's share",
      ["Quran 4:11 — 'male gets twice female's share'.", "Match rule."],
    ),
  ],
});

export const kcseIreF3Extra: StrandSeed[] = [
  {
    slug: "extra-ire-f3",
    title: "Extra IRE F3",
    subStrands: [
      {
        slug: "aqeedah",
        title: "Aqeedah",
        description: "Articles of faith, Allah's names, qadr.",
        concepts: [aqeedahDetail],
      },
      {
        slug: "hadith",
        title: "Hadith",
        description: "Isnad, matn, classification, collections.",
        concepts: [hadithSciences],
      },
      {
        slug: "seerah",
        title: "Seerah",
        description: "Hijrah, battles, treaties, character.",
        concepts: [seerahDetail],
      },
      {
        slug: "family-fiqh",
        title: "Family fiqh",
        description: "Marriage, divorce, inheritance, responsibilities.",
        concepts: [familyFiqh],
      },
    ],
  },
];
