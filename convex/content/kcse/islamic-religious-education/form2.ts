import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 2 Islamic Religious Education — old 8-4-4 syllabus.
 * Covers: Hadith, the articles of faith in detail, and the
 * lives of major prophets. */

/* ------------------------------------------------------------------ */
/* Hadith                                                              */
/* ------------------------------------------------------------------ */

const hadith = makeConcept({
  slug: "hadith",
  title: "Hadith",
  summary:
    "Describe Hadith — its collection, authenticity, structure and role in Islamic guidance.",
  lesson: {
    objectives: [
      "Define Hadith and describe its collections",
      "Explain Hadith authenticity and classification",
      "Describe the structure of a Hadith",
    ],
    explanation: [
      "Hadith is the record of Prophet Muhammad's sayings, actions, approvals and descriptions — 'the second source of Islamic guidance' after the Quran. Hadith explains and applies Quranic principles — how to pray, fast, conduct business, treat others. Without Hadith, many Quranic commands would be unclear.",
      "Major collections: Sahih al-Bukhari and Sahih Muslim (the two most authentic — 'the two Sahihs'), Sunan Abu Dawud, Sunan al-Tirmidhi, Sunan al-Nasa'i, Sunan Ibn Majah, and Muwatta Malik. Scholars classify Hadith by authenticity: Sahih (authentic — reliable chain and text), Hasan (good — minor weakness), Da'if (weak — unreliable), and Mawdu (fabricated — rejected).",
      "A Hadith has two parts: isnad (chain of narrators — who transmitted it) and matn (the text — what was said/done). Authenticity depends on the isnad — each narrator's reliability, memory and integrity. The Prophet's conduct (Sunnah) is as important as his words — 'My Sunnah is guidance.'",
    ],
    keyFacts: [
      {
        title: "Hadith",
        statement:
          "Record of Prophet Muhammad's sayings, actions and approvals.",
      },
      {
        title: "Two Sahihs",
        statement:
          "Sahih al-Bukhari and Sahih Muslim — most authentic collections.",
      },
      {
        title: "Isnad and matn",
        statement: "Chain of narrators (isnad) + text (matn).",
      },
    ],
    workedExample: {
      problem: "Why is Hadith essential alongside the Quran?",
      steps: [
        "Quran gives principles; Hadith explains application.",
        "Hadith shows how Prophet practised worship.",
        "Without Hadith, many commands unclear.",
      ],
      answer:
        "Hadith explains and applies Quranic principles — showing how the Prophet lived and practised Islam.",
    },
    commonMistakes: [
      "Confusing Hadith with Quran — Hadith is Prophet's guidance, not Allah's word",
      "Accepting all Hadith equally — authenticity varies (Sahih, Hasan, Da'if)",
      "Ignoring isnad — chain of transmission determines authenticity",
    ],
    realLifeLink:
      "Kenyan Muslims study Hadith in madrasa — learning daily practices from authentic traditions.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hadith",
      statement:
        "Record of Prophet Muhammad's sayings, actions and approvals — second source of guidance.",
    },
    {
      kind: "definition",
      title: "Sunnah",
      statement:
        "The Prophet's way of life — practice of Islam as exemplified by Muhammad.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-ire-hadith-1",
      difficulty: "foundation",
      prompt: "Hadith refers to:",
      answer: {
        type: "mcq",
        options: [
          "The Quran",
          "Prophet Muhammad's sayings and actions",
          "Islamic law",
          "Prayer rituals",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Prophet Muhammad's sayings and actions",
      steps: [
        s(
          "Hadith = record of Prophet's words, deeds and approvals.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-hadith-2",
      difficulty: "foundation",
      prompt: "The two most authentic Hadith collections are:",
      answer: {
        type: "mcq",
        options: [
          "Bukhari and Muslim",
          "Tirmidhi and Nasa'i",
          "Abu Dawud and Ibn Majah",
          "Muwatta and Musnad",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Bukhari and Muslim",
      steps: [
        s(
          "Sahih al-Bukhari and Sahih Muslim — the 'two Sahihs' most authentic.",
          "Match collections.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-hadith-3",
      difficulty: "standard",
      prompt: "State two parts of a Hadith.",
      answer: {
        type: "text",
        accepted: [
          "Isnad — chain of narrators",
          "Matn — the text/content",
          "Chain of transmission",
          "The actual saying or action",
        ],
      },
      finalAnswer: "Isnad (chain of narrators) and matn (text).",
      steps: [
        s(
          "Isnad = chain of narrators — who transmitted the report.",
          "Isnad part.",
          "A1",
        ),
        s(
          "Matn = the text — what was actually said or done.",
          "Matn part.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-hadith-4",
      difficulty: "standard",
      prompt: "Explain how Hadith authenticity is determined.",
      answer: {
        type: "text",
        accepted: [
          "Reliability of narrators (isnad)",
          "Integrity and memory of transmitters",
          "Scholarly classification — Sahih, Hasan, Da'if",
          "Cross-verification of chains",
        ],
      },
      finalAnswer:
        "Authenticity depends on narrator reliability (isnad) and scholarly classification — Sahih, Hasan, Da'if.",
      steps: [
        s(
          "Each narrator's reliability, memory and integrity assessed.",
          "Isnad evaluation.",
          "A1",
        ),
        s(
          "Scholars classify: Sahih (authentic), Hasan (good), Da'if (weak), Mawdu (fabricated).",
          "Classification system.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Articles of faith — detail                                          */
/* ------------------------------------------------------------------ */

const articlesFaith = makeConcept({
  slug: "articles-of-faith",
  title: "Articles of faith",
  summary:
    "Explore the six articles of Islamic faith in depth — Allah, angels, books, prophets, Day of Judgement, divine decree.",
  lesson: {
    objectives: [
      "Explain belief in Allah and His attributes",
      "Describe belief in angels and revealed books",
      "Explain belief in prophets, Day of Judgement and divine decree",
    ],
    explanation: [
      "Belief in Allah: the one true God — unique, eternal, all-powerful, all-knowing, all-merciful. Allah's 99 names describe His attributes — Ar-Rahman (Most Merciful), Ar-Rahim (Most Compassionate), Al-Malik (The King), Al-Qadir (The All-Powerful). Muslims believe Allah is beyond creation yet knows everything — transcendent and immanent.",
      "Belief in angels: spiritual beings created by Allah to worship and serve — Jibril (Gabriel — revealed Quran), Mikail (Michael — sustains creation), Israfil (blows trumpet on Day of Judgement), Malik (guardian of Hell), Ridwan (guardian of Paradise), Munkar and Nakir (question dead in grave). Belief in revealed books: Tawrat (Torah — Moses), Zabur (Psalms — David), Injil (Gospel — Jesus), Quran (Muhammad — final and complete).",
      "Belief in prophets: all prophets honoured — from Adam to Muhammad. Belief in Day of Judgement: death is not end — resurrection and final accountability before Allah. Belief in divine decree (Qadar): Allah knows and controls all things — human free will operates within divine knowledge. These beliefs form the foundation of Muslim worldview.",
    ],
    keyFacts: [
      {
        title: "Allah's attributes",
        statement: "99 names — Ar-Rahman, Ar-Rahim, Al-Malik, Al-Qadir.",
      },
      {
        title: "Angels",
        statement: "Jibril, Mikail, Israfil, Malik, Ridwan — serve Allah.",
      },
      {
        title: "Divine decree",
        statement: "Qadar — Allah's knowledge and control over all things.",
      },
    ],
    workedExample: {
      problem:
        "What is the difference between belief in prophets and belief in books?",
      steps: [
        "Prophets = messengers who received revelation.",
        "Books = scriptures revealed through prophets.",
        "Both are articles of faith — complementary.",
      ],
      answer:
        "Prophets are messengers; books are their revealed scriptures — both required beliefs.",
    },
    commonMistakes: [
      "Thinking belief in Qadar means no free will — humans have choice within divine knowledge",
      "Confusing angels with gods — they are created servants",
      "Believing only Quran matters — all revealed books honoured",
    ],
    realLifeLink:
      "Muslims recite Allah's 99 names in daily dhikr — remembering His attributes shapes worship and character.",
  },
  principles: [
    {
      kind: "principle",
      title: "Articles of faith",
      statement:
        "Six beliefs: Allah, angels, books, prophets, Day of Judgement, divine decree.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-ire-faith-1",
      difficulty: "foundation",
      prompt: "How many names does Allah have?",
      answer: {
        type: "mcq",
        options: ["7", "50", "99", "114"],
        correctIndex: 2,
      },
      finalAnswer: "99",
      steps: [
        s(
          "Allah has 99 names — Asma ul Husna (Most Beautiful Names).",
          "Recall the number.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-faith-2",
      difficulty: "foundation",
      prompt: "Which angel revealed the Quran?",
      answer: {
        type: "mcq",
        options: ["Mikail", "Israfil", "Jibril", "Malik"],
        correctIndex: 2,
      },
      finalAnswer: "Jibril",
      steps: [
        s(
          "Jibril (Gabriel) revealed the Quran to Prophet Muhammad.",
          "Match angel to role.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-faith-3",
      difficulty: "standard",
      prompt: "State the revealed books recognised in Islam.",
      answer: {
        type: "text",
        accepted: [
          "Tawrat (Torah)",
          "Zabur (Psalms)",
          "Injil (Gospel)",
          "Quran",
        ],
      },
      finalAnswer: "Tawrat, Zabur, Injil, Quran — Quran is final and complete.",
      steps: [
        s(
          "Tawrat (Moses), Zabur (David), Injil (Jesus) — earlier books.",
          "Earlier revelations.",
          "A1",
        ),
        s(
          "Quran (Muhammad) — final and complete revelation.",
          "Final revelation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-faith-4",
      difficulty: "standard",
      prompt: "Explain the concept of Qadar (divine decree).",
      answer: {
        type: "text",
        accepted: [
          "Allah knows and controls all things",
          "Human free will operates within divine knowledge",
          "Everything happens by Allah's will",
          "Not fatalism — humans responsible for choices",
        ],
      },
      finalAnswer:
        "Qadar = Allah's knowledge and control — humans have free will within divine decree, not fatalism.",
      steps: [
        s(
          "Allah knows everything that will happen — past, present, future.",
          "Divine knowledge.",
          "A1",
        ),
        s(
          "Humans have free will — responsible for choices within divine decree.",
          "Free will aspect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Prophet stories — Abraham, Moses, Jesus                             */
/* ------------------------------------------------------------------ */

const prophetStories = makeConcept({
  slug: "prophet-stories",
  title: "Lives of the prophets",
  summary:
    "Describe the lives and teachings of major prophets — Abraham, Moses, Jesus and Muhammad.",
  lesson: {
    objectives: [
      "Describe the life and teachings of Abraham",
      "Describe the lives of Moses and Jesus",
      "Describe the life of Muhammad",
    ],
    explanation: [
      "Abraham (Ibrahim) is the father of faith — born in Ur, called by Allah to leave his homeland and establish monotheism. He destroyed idols, worshipped only Allah, and was tested when commanded to sacrifice his son Ismail — whom Allah replaced with a ram. Allah made covenant with Abraham — descendants, land, blessing to nations. Muslims trace lineage through Ismail; Jews through Isaac.",
      "Moses (Musa) was born in Egypt to Israelite parents — hidden from Pharaoh's killers, raised in Pharaoh's palace, then called by Allah from burning bush. He led Israelites out of Egypt (Exodus), received the Torah at Sinai, and established Israel's covenant. Jesus (Isa) was born of virgin Mary, performed miracles, preached love and forgiveness — but according to Islam, was not crucified; Allah raised him to heaven. Muhammad received the Quran and completed the prophetic message.",
      "Muhammad (peace be upon him) was born in Mecca around 570 CE — orphaned early, known as 'the Trustworthy.' At 40, received first revelation in Cave Hira. Faced persecution in Mecca, migrated to Medina (Hijra 622) — marking Islamic calendar start. Established Muslim community, received Quran over 23 years, unified Arabia, and completed the message of Islam. His character — honesty, compassion, justice — is the model for Muslims.",
    ],
    keyFacts: [
      {
        title: "Abraham",
        statement: "Father of faith — monotheism, covenant with Allah.",
      },
      {
        title: "Moses",
        statement: "Led Exodus, received Torah at Sinai.",
      },
      {
        title: "Muhammad",
        statement: "Final prophet — received Quran, completed message.",
      },
    ],
    workedExample: {
      problem: "What was the significance of the Hijra in Muhammad's life?",
      steps: [
        "Hijra = migration from Mecca to Medina (622 CE).",
        "Marked start of Islamic calendar.",
        "Established Muslim community in Medina.",
      ],
      answer:
        "Hijra marked Islam's turning point — migration to Medina, community establishment, start of Islamic calendar.",
    },
    commonMistakes: [
      "Confusing Islamic and Christian views of Jesus — Islam honours him as prophet, not divine",
      "Thinking Muhammad was illiterate and uneducated — he was intelligent and learned",
      "Believing prophets were divine — they were human messengers",
    ],
    realLifeLink:
      "The Hijra is commemorated annually — Muslims reflect on migration, community building and sacrifice.",
  },
  principles: [
    {
      kind: "definition",
      title: "Prophet",
      statement:
        "Human messenger chosen by Allah — not divine but perfect example.",
    },
    {
      kind: "definition",
      title: "Hijra",
      statement: "Migration of Muhammad from Mecca to Medina — 622 CE.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-ire-stories-1",
      difficulty: "foundation",
      prompt: "Abraham is known as the father of:",
      answer: {
        type: "mcq",
        options: [
          "Islam only",
          "Faith — monotheism",
          "Prophethood",
          "Kingship",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Faith — monotheism",
      steps: [
        s(
          "Abraham established monotheism — worship of one God.",
          "Match prophet to title.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-stories-2",
      difficulty: "foundation",
      prompt: "Moses led the Israelites out of:",
      answer: {
        type: "mcq",
        options: ["Babylon", "Egypt", "Canaan", "Aram"],
        correctIndex: 1,
      },
      finalAnswer: "Egypt",
      steps: [
        s(
          "Moses led Exodus — freeing Israelites from Egyptian slavery.",
          "Match prophet to event.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-stories-3",
      difficulty: "standard",
      prompt: "State two key events in Muhammad's life.",
      answer: {
        type: "text",
        accepted: [
          "First revelation in Cave Hira at age 40",
          "Hijra — migration to Medina",
          "Establishment of Muslim community",
          "Reception of Quran over 23 years",
        ],
      },
      finalAnswer:
        "Any two: first revelation; Hijra; community establishment; receiving Quran.",
      steps: [
        s(
          "First revelation at age 40 in Cave Hira — beginning of prophethood.",
          "Revelation event.",
          "A1",
        ),
        s(
          "Hijra to Medina and establishment of Muslim community.",
          "Hijra event.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-ire-stories-4",
      difficulty: "standard",
      prompt:
        "Explain why Jesus is honoured in Islam but not considered divine.",
      answer: {
        type: "text",
        accepted: [
          "Jesus is a prophet — born of virgin, performed miracles",
          "Not divine — Allah is one, beyond partners",
          "Not crucified — Allah raised him to heaven",
          "Honoured as Isa but not worshipped",
        ],
      },
      finalAnswer:
        "Islam honours Jesus as prophet Isa — born of virgin, miracles — but not divine or crucified; Allah is one.",
      steps: [
        s(
          "Jesus honoured as prophet — virgin birth, miracles recognised.",
          "Prophet status.",
          "A1",
        ),
        s(
          "Not divine — tawhid rejects partners; not crucified per Islamic belief.",
          "Theological difference.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseIreF2: GradeSeed = {
  subject: "kcse-islamic-religious-education",
  grade: 2,
  strands: [
    {
      slug: "sources-of-guidance",
      title: "Sources of Guidance",
      subStrands: [
        {
          slug: "hadith",
          title: "Hadith",
          description: "Collections, authenticity and structure of Hadith.",
          concepts: [hadith],
        },
      ],
    },
    {
      slug: "beliefs",
      title: "Beliefs",
      subStrands: [
        {
          slug: "articles-of-faith",
          title: "Articles of faith",
          description:
            "Six articles — Allah, angels, books, prophets, Day of Judgement, decree.",
          concepts: [articlesFaith],
        },
      ],
    },
    {
      slug: "prophets",
      title: "Prophets",
      subStrands: [
        {
          slug: "prophet-stories",
          title: "Lives of the prophets",
          description:
            "Abraham, Moses, Jesus and Muhammad — lives and teachings.",
          concepts: [prophetStories],
        },
      ],
    },
  ],
};
