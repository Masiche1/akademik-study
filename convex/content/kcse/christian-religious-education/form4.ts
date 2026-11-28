import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCreF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Christian Religious Education — old 8-4-4 syllabus.
 * Covers: church history, eschatology (last things), missions
 * and apologetics. */

/* ------------------------------------------------------------------ */
/* Church history                                                      */
/* ------------------------------------------------------------------ */

const churchHistory = makeConcept({
  slug: "church-history",
  title: "Church history",
  summary:
    "Trace the major periods of church history — early church, medieval, Reformation and modern eras.",
  lesson: {
    objectives: [
      "Describe the early church and patristic era",
      "Explain the medieval church and its challenges",
      "Describe the Reformation and modern church",
    ],
    explanation: [
      "Early church (1st-5th centuries): apostolic age, then patristic era — church fathers (Ignatius, Irenaeus, Augustine) defended orthodoxy against heresies (Gnosticism, Arianism). Councils (Nicaea 325, Chalcedon 451) defined doctrine — Trinity and Christ's two natures. Persecution ended with Constantine's conversion — Christianity became legal (Edict of Milan 313) and later state religion.",
      "Medieval church (5th-15th centuries): dominant institution in Europe — monasteries preserved learning, cathedrals built, universities founded. Challenges: corruption (simony, indulgences), power struggles with secular rulers, and calls for reform (Wycliffe, Hus). The Great Schism (1054) divided Eastern Orthodox and Roman Catholic churches. Renaissance revived classical learning; printing press spread ideas.",
      "Reformation (16th century): Martin Luther's 95 theses (1517) sparked protest against indulgences — salvation by grace through faith, scripture alone, priesthood of all believers. Churches split — Protestant denominations emerged (Lutheran, Calvinist, Anglican). Catholic Counter-Reformation responded (Council of Trent). Modern era: missions expanded globally, ecumenical movement sought unity, Pentecostalism emphasised Spirit's gifts.",
    ],
    keyFacts: [
      {
        title: "Council of Nicaea",
        statement: "325 AD — defined Trinity doctrine against Arianism.",
      },
      {
        title: "Great Schism",
        statement: "1054 — split between Eastern Orthodox and Roman Catholic.",
      },
      {
        title: "Reformation",
        statement:
          "1517 — Luther's 95 theses; salvation by grace through faith.",
      },
    ],
    workedExample: {
      problem: "What were Luther's key Reformation teachings?",
      steps: [
        "Sola fide — salvation by faith alone, not works.",
        "Sola scriptura — scripture alone as authority.",
        "Priesthood of all believers — no mediator needed.",
      ],
      answer:
        "Salvation by faith alone, scripture alone as authority, priesthood of all believers.",
    },
    commonMistakes: [
      "Confusing Reformation with Renaissance — different movements",
      "Thinking Reformation was only about indulgences — deeper theological issues",
      "Believing church history is irrelevant — it shapes present doctrine",
    ],
    realLifeLink:
      "Kenyan churches trace roots to Reformation and missionary movements — understanding history explains denominational diversity.",
  },
  principles: [
    {
      kind: "definition",
      title: "Reformation",
      statement:
        "16th-century movement — salvation by grace through faith, scripture alone.",
    },
    {
      kind: "principle",
      title: "Church history",
      statement:
        "Understanding past shapes present — doctrine, worship and mission.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-cre-history-1",
      difficulty: "foundation",
      prompt: "The Council of Nicaea (325 AD) was convened to:",
      answer: {
        type: "mcq",
        options: [
          "End persecution",
          "Define doctrine against Arianism",
          "Fund cathedrals",
          "Split the church",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Define doctrine against Arianism",
      steps: [
        s(
          "Nicaea defined Trinity against Arianism — Christ's divinity.",
          "Match council to purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-history-2",
      difficulty: "foundation",
      prompt: "Martin Luther's 95 theses sparked:",
      answer: {
        type: "mcq",
        options: [
          "The Crusades",
          "The Reformation",
          "The Great Schism",
          "The Renaissance",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The Reformation",
      steps: [
        s(
          "Luther's 95 theses (1517) sparked the Protestant Reformation.",
          "Match event to movement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-history-3",
      difficulty: "standard",
      prompt: "State two key Reformation teachings.",
      answer: {
        type: "text",
        accepted: [
          "Sola fide — salvation by faith alone",
          "Sola scriptura — scripture alone",
          "Priesthood of all believers",
          "Grace alone",
        ],
      },
      finalAnswer:
        "Any two: sola fide; sola scriptura; priesthood of all believers; grace alone.",
      steps: [
        s(
          "Sola fide — salvation by faith alone, not works.",
          "Justification teaching.",
          "A1",
        ),
        s(
          "Sola scriptura — scripture alone; priesthood of all believers.",
          "Authority and priesthood teachings.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-history-4",
      difficulty: "standard",
      prompt: "Explain the significance of the Great Schism (1054).",
      answer: {
        type: "text",
        accepted: [
          "Split between Eastern Orthodox and Roman Catholic",
          "Differences over papal authority and practices",
          "Formal division of Christianity",
          "East-West church split",
        ],
      },
      finalAnswer:
        "The Great Schism formally divided Christianity into Eastern Orthodox and Roman Catholic churches.",
      steps: [
        s(
          "Disputes over papal authority, filioque and practices caused split.",
          "Causes.",
          "A1",
        ),
        s(
          "1054 — formal excommunication divided East and West churches.",
          "Result.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Eschatology — the last things                                       */
/* ------------------------------------------------------------------ */

const eschatology = makeConcept({
  slug: "eschatology",
  title: "Eschatology — the last things",
  summary:
    "Describe Christian beliefs about death, resurrection, judgement and eternal destiny.",
  lesson: {
    objectives: [
      "Explain Christian beliefs about death",
      "Describe the resurrection and final judgement",
      "Describe eternal destiny — heaven and hell",
    ],
    explanation: [
      "Death is not the end — Christians believe in resurrection. At death, believers' spirits are with Christ (2 Corinthians 5:8); bodies await resurrection. The final resurrection occurs at Christ's return — 'the dead will be raised imperishable' (1 Corinthians 15:52). This hope sustains believers through suffering.",
      "The final judgement: every person will stand before Christ — believers judged for rewards (2 Corinthians 5:10), unbelievers judged for condemnation (Revelation 20:11-15). The judgement is just — based on works and faith. Christ is the judge — 'the Father has entrusted all judgement to the Son' (John 5:22).",
      "Eternal destiny: heaven — eternal presence of God, perfect joy, no suffering; hell — eternal separation from God, punishment for sin. Christians believe in new heaven and new earth (Revelation 21) — restored creation. The choice is now — 'choose this day whom you will serve' (Joshua 24:15). Hope in Christ's return motivates holy living.",
    ],
    keyFacts: [
      {
        title: "Resurrection",
        statement: "Believers will be raised imperishable at Christ's return.",
      },
      {
        title: "Final judgement",
        statement:
          "Every person judged by Christ — believers for rewards, unbelievers for condemnation.",
      },
      {
        title: "Eternal destiny",
        statement: "Heaven — God's presence; hell — separation from God.",
      },
    ],
    workedExample: {
      problem: "How does belief in resurrection affect how Christians live?",
      steps: [
        "Resurrection hope gives confidence in suffering.",
        "Final judgement motivates holy living.",
        "Eternal destiny gives perspective on present trials.",
      ],
      answer:
        "Resurrection hope sustains believers — motivating holy living and perseverance through trials.",
    },
    commonMistakes: [
      "Confusing soul sleep with conscious intermediate state — believers are with Christ",
      "Thinking judgement is only for unbelievers — believers judged for rewards too",
      "Believing heaven is just clouds — new creation, restored earth",
    ],
    realLifeLink:
      "Kenyan Christians draw hope from resurrection — funerals emphasise 'we will see them again' through Christ.",
  },
  principles: [
    {
      kind: "principle",
      title: "Resurrection",
      statement: "Believers will be raised imperishable at Christ's return.",
    },
    {
      kind: "principle",
      title: "Final judgement",
      statement:
        "Christ will judge all — believers for rewards, unbelievers for condemnation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-cre-eschat-1",
      difficulty: "foundation",
      prompt: "Christian belief about death includes:",
      answer: {
        type: "mcq",
        options: [
          "Soul ceases to exist",
          "Believers are with Christ awaiting resurrection",
          "Reincarnation",
          "Nothing after death",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Believers are with Christ awaiting resurrection",
      steps: [
        s(
          "At death, believers' spirits are with Christ — awaiting resurrection.",
          "Match belief.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-eschat-2",
      difficulty: "foundation",
      prompt: "The final judgement will be conducted by:",
      answer: {
        type: "mcq",
        options: ["Angels", "Saints", "Jesus Christ", "The church"],
        correctIndex: 2,
      },
      finalAnswer: "Jesus Christ",
      steps: [
        s(
          "John 5:22 — the Father entrusted all judgement to the Son.",
          "Match judge.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-eschat-3",
      difficulty: "standard",
      prompt: "State two outcomes of the final judgement.",
      answer: {
        type: "text",
        accepted: [
          "Believers judged for rewards",
          "Unbelievers judged for condemnation",
          "Heaven for believers",
          "Hell for unbelievers",
        ],
      },
      finalAnswer:
        "Believers judged for rewards (heaven); unbelievers judged for condemnation (hell).",
      steps: [
        s(
          "Believers stand before Christ for rewards — 2 Corinthians 5:10.",
          "Believers' judgement.",
          "A1",
        ),
        s(
          "Unbelievers face condemnation — Revelation 20:11-15.",
          "Unbelievers' judgement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-eschat-4",
      difficulty: "standard",
      prompt:
        "Explain how belief in eternal destiny motivates Christian living.",
      answer: {
        type: "text",
        accepted: [
          "Hope in heaven sustains through trials",
          "Fear of judgement motivates holiness",
          "Eternal perspective changes priorities",
          "Urgency of mission — choice matters now",
        ],
      },
      finalAnswer:
        "Eternal destiny gives perspective — hope in heaven sustains, judgement motivates holiness, urgency drives mission.",
      steps: [
        s(
          "Hope in resurrection and heaven sustains believers through suffering.",
          "Hope motivation.",
          "A1",
        ),
        s(
          "Final judgement and eternal stakes motivate holy living and mission.",
          "Urgency motivation.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Missions and apologetics                                            */
/* ------------------------------------------------------------------ */

const missionsApologetics = makeConcept({
  slug: "missions-and-apologetics",
  title: "Missions and apologetics",
  summary:
    "Describe the Christian mission — Great Commission, modern missions — and apologetics defending the faith.",
  lesson: {
    objectives: [
      "Explain the Great Commission and Christian mission",
      "Describe modern missions — global and Kenyan",
      "Explain apologetics — defending the Christian faith",
    ],
    explanation: [
      "The Great Commission (Matthew 28:19-20): 'Go and make disciples of all nations, baptising them in the name of the Father, Son and Holy Spirit, teaching them to obey all I have commanded.' This is the church's central mission — evangelism, discipleship, baptism and teaching. Mission flows from God's love — 'for God so loved the world that He gave His only Son' (John 3:16).",
      "Modern missions: global mission organisations send missionaries worldwide — church planting, humanitarian work, translation, education. Kenyan churches participate in mission — local evangelism, cross-cultural mission, humanitarian aid. Missions address spiritual needs (evangelism) and physical needs (development, health, education) — holistic mission.",
      "Apologetics is the defence of the Christian faith — answering questions and objections. Approaches: historical evidence (resurrection, manuscripts), philosophical arguments (design, morality), experiential testimony (transformed lives), and rational defence of doctrine. Apologetics isn't about winning arguments but removing barriers to faith — 'always be prepared to give an answer' (1 Peter 3:15).",
    ],
    keyFacts: [
      {
        title: "Great Commission",
        statement: "Matthew 28:19-20 — make disciples of all nations.",
      },
      {
        title: "Mission",
        statement:
          "Evangelism, discipleship, humanitarian aid — holistic mission.",
      },
      {
        title: "Apologetics",
        statement:
          "Defence of the Christian faith — answering questions and objections.",
      },
    ],
    workedExample: {
      problem:
        "What is the difference between evangelism and humanitarian mission?",
      steps: [
        "Evangelism = proclaiming the gospel — spiritual mission.",
        "Humanitarian = meeting physical needs — development, health.",
        "Holistic mission combines both — meeting all needs.",
      ],
      answer:
        "Evangelism is spiritual mission; humanitarian is physical needs — holistic mission combines both.",
    },
    commonMistakes: [
      "Thinking mission is only evangelism — includes humanitarian work",
      "Believing apologetics is arguing — it's removing barriers to faith",
      "Ignoring the Great Commission — central to church's purpose",
    ],
    realLifeLink:
      "Kenyan churches run mission programmes — orphanages, schools, medical missions — holistic mission in action.",
  },
  principles: [
    {
      kind: "principle",
      title: "Great Commission",
      statement:
        "The church's central mission — make disciples of all nations.",
    },
    {
      kind: "definition",
      title: "Apologetics",
      statement:
        "Defence of the Christian faith — answering questions and objections.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-cre-mission-1",
      difficulty: "foundation",
      prompt: "The Great Commission is found in:",
      answer: {
        type: "mcq",
        options: ["John 3:16", "Matthew 28:19-20", "Acts 2", "Romans 8"],
        correctIndex: 1,
      },
      finalAnswer: "Matthew 28:19-20",
      steps: [
        s(
          "Great Commission — Matthew 28:19-20, 'make disciples of all nations.'",
          "Match reference.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-mission-2",
      difficulty: "foundation",
      prompt: "Apologetics means:",
      answer: {
        type: "mcq",
        options: [
          "Attacking other religions",
          "Defending the Christian faith",
          "Evangelism only",
          "Church governance",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Defending the Christian faith",
      steps: [
        s(
          "Apologetics = defence of the faith — answering questions and objections.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-mission-3",
      difficulty: "standard",
      prompt: "State two aspects of holistic mission.",
      answer: {
        type: "text",
        accepted: [
          "Evangelism — proclaiming the gospel",
          "Humanitarian — meeting physical needs",
          "Education and health programmes",
          "Community development",
        ],
      },
      finalAnswer:
        "Any two: evangelism; humanitarian aid; education; health; community development.",
      steps: [
        s(
          "Evangelism — spiritual mission, proclaiming the gospel.",
          "Spiritual aspect.",
          "A1",
        ),
        s(
          "Humanitarian — physical needs, development, health, education.",
          "Physical aspect.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-cre-mission-4",
      difficulty: "standard",
      prompt: "Explain the goal of apologetics.",
      answer: {
        type: "text",
        accepted: [
          "Answer questions and objections",
          "Remove barriers to faith",
          "Defend Christian doctrine rationally",
          "Strengthen believers' confidence",
        ],
      },
      finalAnswer:
        "Apologetics answers questions and removes barriers to faith — defending doctrine rationally.",
      steps: [
        s(
          "Apologetics responds to questions and objections about Christianity.",
          "Defensive purpose.",
          "A1",
        ),
        s(
          "It removes intellectual barriers — enabling people to consider faith.",
          "Evangelistic purpose.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCreF4: GradeSeed = {
  subject: "kcse-christian-religious-education",
  grade: 4,
  strands: [
    {
      slug: "church-history",
      title: "Church History",
      subStrands: [
        {
          slug: "church-history",
          title: "Church history",
          description:
            "Early church, medieval era, Reformation and modern church.",
          concepts: [churchHistory],
        },
      ],
    },
    {
      slug: "eschatology",
      title: "Eschatology",
      subStrands: [
        {
          slug: "eschatology",
          title: "Eschatology — the last things",
          description: "Death, resurrection, judgement and eternal destiny.",
          concepts: [eschatology],
        },
      ],
    },
    {
      slug: "mission",
      title: "Mission",
      subStrands: [
        {
          slug: "missions-and-apologetics",
          title: "Missions and apologetics",
          description:
            "Great Commission, modern missions and defending the faith.",
          concepts: [missionsApologetics],
        },
      ],
    },
    ...kcseCreF4Extra,
  ],
};
