import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 1 Islamic Religious Education — old 8-4-4 syllabus.
 * Covers: introduction to Islam, the Holy Quran and the
 * prophets of Islam. */

/* ------------------------------------------------------------------ */
/* Introduction to Islam                                               */
/* ------------------------------------------------------------------ */

const introIslam = makeConcept({
  slug: "introduction-to-islam",
  title: "Introduction to Islam",
  summary:
    "Define Islam, describe its origins, sources of guidance and core beliefs.",
  lesson: {
    objectives: [
      "Define Islam and describe its origins",
      "Identify the sources of Islamic guidance",
      "Describe the core beliefs of Islam",
    ],
    explanation: [
      "Islam is the religion of submission to the will of Allah (God) — from the Arabic root 's-l-m' meaning peace and submission. It was revealed through the Prophet Muhammad (peace be upon him) in the 7th century CE in Arabia. Islam is the final and complete revelation — continuing the messages of earlier prophets including Adam, Noah, Abraham, Moses and Jesus.",
      "The sources of Islamic guidance are: the Quran (the revealed word of Allah — final and unaltered scripture), the Hadith (sayings, actions and approvals of Prophet Muhammad), Ijma (consensus of scholars) and Qiyas (analogical reasoning). The Quran and authentic Hadith are the primary sources; scholarly consensus and reasoning supplement them.",
      "Core beliefs (Articles of Faith): belief in Allah as the one true God (Tawhid — oneness of God), belief in angels, belief in the revealed books (Tawrat, Injil, Zabur, Quran), belief in all prophets (from Adam to Muhammad), belief in the Day of Judgement (Akhirah), and belief in divine decree (Qadar — Allah's knowledge and control over all things).",
    ],
    keyFacts: [
      {
        title: "Islam",
        statement:
          "Religion of submission to Allah — revealed through Prophet Muhammad.",
      },
      {
        title: "Sources of guidance",
        statement: "Quran, Hadith, Ijma (consensus), Qiyas (reasoning).",
      },
      {
        title: "Articles of faith",
        statement:
          "Allah, angels, books, prophets, Day of Judgement, divine decree.",
      },
    ],
    workedExample: {
      problem: "What does 'Tawhid' mean in Islam?",
      steps: [
        "Tawhid = oneness of God — Allah is one, unique, without partners.",
        "Core belief — no gods besides Allah.",
        "Basis of Islamic monotheism.",
      ],
      answer:
        "Tawhid is the oneness of Allah — belief in one God without partners.",
    },
    commonMistakes: [
      "Confusing Islam with Arab culture — Islam is a global religion",
      "Thinking Muhammad founded a new religion — he was the final prophet continuing earlier messages",
      "Believing Muslims worship Muhammad — they worship Allah through Muhammad's guidance",
    ],
    realLifeLink:
      "Kenya has a significant Muslim population — Islam shapes daily life, culture and community across the country.",
  },
  principles: [
    {
      kind: "definition",
      title: "Islam",
      statement:
        "Religion of submission to Allah — revealed through Prophet Muhammad.",
    },
    {
      kind: "definition",
      title: "Tawhid",
      statement: "Oneness of Allah — the foundational belief of Islam.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-ire-intro-1",
      difficulty: "foundation",
      prompt: "Islam means:",
      answer: {
        type: "mcq",
        options: ["Peace", "Submission to Allah", "War", "Tradition"],
        correctIndex: 1,
      },
      finalAnswer: "Submission to Allah",
      steps: [
        s(
          "Islam from Arabic 's-l-m' — submission to Allah's will.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-intro-2",
      difficulty: "foundation",
      prompt: "The primary source of Islamic guidance is:",
      answer: {
        type: "mcq",
        options: ["Hadith", "Quran", "Ijma", "Qiyas"],
        correctIndex: 1,
      },
      finalAnswer: "Quran",
      steps: [
        s(
          "Quran is the revealed word of Allah — primary source; Hadith is secondary.",
          "Match source priority.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-intro-3",
      difficulty: "standard",
      prompt: "State the six articles of Islamic faith.",
      answer: {
        type: "text",
        accepted: [
          "Belief in Allah",
          "Belief in angels",
          "Belief in revealed books",
          "Belief in prophets",
          "Belief in Day of Judgement",
          "Belief in divine decree",
        ],
      },
      finalAnswer:
        "Allah, angels, books, prophets, Day of Judgement, divine decree.",
      steps: [
        s(
          "Belief in Allah (Tawhid), angels, and revealed books.",
          "First three articles.",
          "A1",
        ),
        s(
          "Belief in prophets, Day of Judgement, and divine decree.",
          "Last three articles.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-intro-4",
      difficulty: "standard",
      prompt: "Explain the relationship between the Quran and Hadith.",
      answer: {
        type: "text",
        accepted: [
          "Quran is revealed word of Allah; Hadith is Prophet's guidance",
          "Both are sources of Islamic guidance",
          "Quran is primary; Hadith explains and supplements",
          "Hadith authenticates and interprets Quran",
        ],
      },
      finalAnswer:
        "Quran is Allah's revealed word; Hadith is the Prophet's guidance — both essential sources, Quran primary.",
      steps: [
        s(
          "Quran = Allah's direct revelation; Hadith = Prophet Muhammad's words and actions.",
          "Source distinction.",
          "A1",
        ),
        s(
          "Hadith explains and supplements Quran — both guide Muslim life.",
          "Relationship.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* The Holy Quran                                                      */
/* ------------------------------------------------------------------ */

const quran = makeConcept({
  slug: "the-holy-quran",
  title: "The Holy Quran",
  summary:
    "Describe the Quran — its revelation, structure, preservation and significance.",
  lesson: {
    objectives: [
      "Describe the revelation of the Quran",
      "Explain the structure of the Quran",
      "Describe how the Quran is preserved and its significance",
    ],
    explanation: [
      "The Quran is the holy book of Islam — the literal word of Allah revealed to Prophet Muhammad over 23 years (610-632 CE). Revealed in Arabic through the angel Jibril (Gabriel), it was memorised and written down by companions. The name 'Quran' means 'recitation' — meant to be recited.",
      "The Quran has 114 surahs (chapters) divided into Meccan (revealed before migration — themes: tawhid, prophets, resurrection) and Medinan (after migration — themes: law, social regulations, relations with other communities). Surahs vary in length — Al-Fatiha (opening) is shortest; Al-Baqarah (the Cow) is longest.",
      "The Quran is preserved through memorisation (hifz — millions memorised it completely), written text and oral tradition — uniquely unaltered for 1400 years. Its significance: complete guidance for life, proof of Muhammad's prophethood, source of Islamic law and spirituality. Muslims believe it is the final revelation — superseding earlier books.",
    ],
    keyFacts: [
      {
        title: "Quran",
        statement:
          "Literal word of Allah — revealed to Muhammad over 23 years.",
      },
      {
        title: "114 surahs",
        statement: "Chapters — Meccan (before Hijra) and Medinan (after).",
      },
      {
        title: "Preservation",
        statement:
          "Memorised (hifz), written and oral — unaltered for 1400 years.",
      },
    ],
    workedExample: {
      problem: "What is the difference between Meccan and Medinan surahs?",
      steps: [
        "Meccan = revealed before Hijra — tawhid, prophets, resurrection.",
        "Medinan = after Hijra — law, social regulations.",
        "Context shaped revelation themes.",
      ],
      answer:
        "Meccan surahs focus on tawhid and prophets; Medinan on law and social guidance.",
    },
    commonMistakes: [
      "Confusing Quran with Hadith — Quran is Allah's word, Hadith is Prophet's guidance",
      "Thinking Quran is only in Arabic — it's translated but Arabic is original",
      "Believing Quran can be altered — it's divinely preserved",
    ],
    realLifeLink:
      "Kenyan Muslims memorise the Quran in madrasa schools — preserving the tradition of hifz.",
  },
  principles: [
    {
      kind: "definition",
      title: "Quran",
      statement: "The literal word of Allah — final revelation to humanity.",
    },
    {
      kind: "definition",
      title: "Surah",
      statement:
        "Chapter of the Quran — 114 total, divided into Meccan and Medinan.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-ire-quran-1",
      difficulty: "foundation",
      prompt: "The Quran was revealed to:",
      answer: {
        type: "mcq",
        options: ["Moses", "Muhammad", "Jesus", "Abraham"],
        correctIndex: 1,
      },
      finalAnswer: "Muhammad",
      steps: [
        s(
          "Quran revealed to Prophet Muhammad through angel Jibril.",
          "Match prophet.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-quran-2",
      difficulty: "foundation",
      prompt: "The Quran has how many surahs?",
      answer: {
        type: "mcq",
        options: ["99", "110", "114", "120"],
        correctIndex: 2,
      },
      finalAnswer: "114",
      steps: [
        s("Quran has 114 surahs (chapters).", "Recall the number.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-ire-quran-3",
      difficulty: "standard",
      prompt: "State two ways the Quran is preserved.",
      answer: {
        type: "text",
        accepted: [
          "Memorisation (hifz) by millions",
          "Written text",
          "Oral tradition",
          "Divine preservation",
        ],
      },
      finalAnswer:
        "Memorisation (hifz), written text and oral tradition — divinely preserved.",
      steps: [
        s(
          "Millions have memorised the Quran completely — hifz tradition.",
          "Memorisation method.",
          "A1",
        ),
        s(
          "Written text and oral transmission preserve it — unaltered.",
          "Written/oral methods.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-quran-4",
      difficulty: "standard",
      prompt: "Explain why Meccan and Medinan surahs differ in theme.",
      answer: {
        type: "text",
        accepted: [
          "Meccan = before Hijra — tawhid, prophets, resurrection",
          "Medinan = after Hijra — law, social regulations",
          "Context of revelation shaped themes",
          "Early emphasis on belief; later on practice",
        ],
      },
      finalAnswer:
        "Meccan surahs emphasise tawhid and prophets; Medinan emphasise law and social guidance — context shaped themes.",
      steps: [
        s(
          "Meccan period: establishing tawhid and prophethood.",
          "Meccan themes.",
          "A1",
        ),
        s(
          "Medinan period: community established — law and social rules.",
          "Medinan themes.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* The prophets of Islam                                               */
/* ------------------------------------------------------------------ */

const prophets = makeConcept({
  slug: "prophets-of-islam",
  title: "The prophets of Islam",
  summary:
    "Describe the prophets of Islam — their role, major prophets and teachings.",
  lesson: {
    objectives: [
      "Explain the role and number of prophets",
      "Describe the major prophets — Adam, Noah, Abraham, Moses, Jesus, Muhammad",
      "Explain the unity of the prophetic message",
    ],
    explanation: [
      "Islam teaches that Allah sent prophets to every nation throughout history — over 124,000 prophets mentioned in tradition, though only 25 are named in the Quran. Prophets were chosen by Allah, received revelation, and called people back to worship of the one God. They were human — not divine — but perfect examples.",
      "Major prophets: Adam (first human and prophet), Noah (built ark, warned of flood), Abraham/Ibrahim (father of faith — monotheism, willing to sacrifice son), Moses/Musa (led Israelites from Egypt, received Torah), Jesus/Isa (born of virgin, performed miracles, preached gospel — but was not crucified according to Islamic belief), and Muhammad (final prophet — received Quran, completed the message).",
      "The prophetic message is unified — all prophets taught tawhid (worship of one God), justice, compassion and moral living. Each brought a scripture for their time — earlier prophets' messages were for their nations; Muhammad's message is universal and final. Belief in all prophets is an article of faith — Muslims honour Jesus, Moses and all prophets.",
    ],
    keyFacts: [
      {
        title: "Prophets",
        statement:
          "Chosen by Allah to call people to worship — over 124,000 in tradition.",
      },
      {
        title: "Major prophets",
        statement:
          "Adam, Noah, Abraham, Moses, Jesus, Muhammad — 25 named in Quran.",
      },
      {
        title: "Unified message",
        statement: "All prophets taught tawhid and moral living.",
      },
    ],
    workedExample: {
      problem: "How does Islam view Jesus compared to Christianity?",
      steps: [
        "Islam honours Jesus as a prophet — born of virgin, performed miracles.",
        "But not divine — not crucified (God rescued him).",
        "Final revelation through Muhammad supersedes earlier messages.",
      ],
      answer:
        "Islam honours Jesus as a prophet — but not divine, not crucified; Muhammad is the final prophet.",
    },
    commonMistakes: [
      "Thinking Islam rejects earlier prophets — it honours all of them",
      "Confusing Islamic and Christian views of Jesus — different theologies",
      "Believing only Muhammad matters — all prophets are honoured",
    ],
    realLifeLink:
      "Muslims worldwide honour Jesus as prophet Isa — showing respect for shared Abrahamic heritage.",
  },
  principles: [
    {
      kind: "definition",
      title: "Prophet",
      statement:
        "Chosen messenger of Allah — calling people to worship the one God.",
    },
    {
      kind: "principle",
      title: "Final prophethood",
      statement: "Muhammad is the seal of the prophets — no prophet after him.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-ire-prophets-1",
      difficulty: "foundation",
      prompt: "According to Islam, how many prophets were sent?",
      answer: {
        type: "mcq",
        options: ["25", "100", "Over 124,000", "7"],
        correctIndex: 2,
      },
      finalAnswer: "Over 124,000",
      steps: [
        s(
          "Tradition mentions over 124,000 prophets; 25 named in Quran.",
          "Recall the number.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-prophets-2",
      difficulty: "foundation",
      prompt: "Which prophet built the ark?",
      answer: {
        type: "mcq",
        options: ["Abraham", "Noah", "Moses", "David"],
        correctIndex: 1,
      },
      finalAnswer: "Noah",
      steps: [
        s(
          "Noah (Nuh) built the ark and survived the flood.",
          "Match prophet to story.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-prophets-3",
      difficulty: "standard",
      prompt: "State three major prophets of Islam.",
      answer: {
        type: "text",
        accepted: [
          "Abraham (Ibrahim)",
          "Moses (Musa)",
          "Jesus (Isa)",
          "Muhammad",
          "Noah (Nuh)",
          "Adam",
        ],
      },
      finalAnswer: "Any three: Abraham; Moses; Jesus; Muhammad; Noah; Adam.",
      steps: [
        s(
          "Abraham, Moses and Jesus are major prophets honoured in Islam.",
          "Earlier prophets.",
          "A1",
        ),
        s(
          "Muhammad is the final prophet — seal of the prophets.",
          "Final prophet.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-ire-prophets-4",
      difficulty: "standard",
      prompt: "Explain the unity of the prophetic message in Islam.",
      answer: {
        type: "text",
        accepted: [
          "All prophets taught tawhid — worship of one God",
          "All called to moral living and justice",
          "Each brought revelation for their time",
          "Muhammad's message is final and universal",
        ],
      },
      finalAnswer:
        "All prophets taught tawhid and moral living — Muhammad's message is the final universal revelation.",
      steps: [
        s(
          "All prophets called people to worship the one God — tawhid.",
          "Unified core message.",
          "A1",
        ),
        s(
          "Muhammad's message is final and universal — completing the prophetic chain.",
          "Finality.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseIreF1: GradeSeed = {
  subject: "kcse-islamic-religious-education",
  grade: 1,
  strands: [
    {
      slug: "introduction-to-islam",
      title: "Introduction to Islam",
      subStrands: [
        {
          slug: "introduction-to-islam",
          title: "Introduction to Islam",
          description: "Definition, origins, sources and core beliefs.",
          concepts: [introIslam],
        },
        {
          slug: "the-holy-quran",
          title: "The Holy Quran",
          description: "Revelation, structure, preservation and significance.",
          concepts: [quran],
        },
        {
          slug: "prophets-of-islam",
          title: "The prophets of Islam",
          description: "Role, major prophets and unified prophetic message.",
          concepts: [prophets],
        },
      ],
    },
  ],
};
