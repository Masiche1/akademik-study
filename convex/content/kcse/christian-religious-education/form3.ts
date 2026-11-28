import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCreF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Christian Religious Education — old 8-4-4 syllabus.
 * Covers: the epistles, church doctrine (Trinity, Christology),
 * sacraments and Christian worship. */

/* ------------------------------------------------------------------ */
/* The epistles                                                        */
/* ------------------------------------------------------------------ */

const epistles = makeConcept({
  slug: "the-epistles",
  title: "The epistles",
  summary:
    "Describe the Pauline and general epistles — their authors, audiences and key teachings.",
  lesson: {
    objectives: [
      "Describe the Pauline epistles — purpose and key teachings",
      "Describe the general (non-Pauline) epistles",
      "Explain how epistles apply to Christian life",
    ],
    explanation: [
      "The epistles are letters written by apostles — mostly Paul — to churches and individuals. Pauline epistles (Romans, Corinthians, Galatians, Ephesians, Philippians, Colossians, Thessalonians, Timothy, Titus, Philemon) teach doctrine and address specific issues. Romans is Paul's most systematic theology — justification by faith, grace, God's sovereignty.",
      "Key Pauline teachings: justification by faith (Romans 3 — declared righteous through faith, not works), grace (Ephesians 2 — saved by grace through faith), unity in Christ (Galatians 3:28 — neither Jew nor Greek, slave nor free, male nor female), spiritual gifts (1 Corinthians 12 — diverse gifts for the body), and Christian conduct (Ephesians 4-6 — unity, holiness, family relationships).",
      "General epistles (Hebrews, James, Peter, John, Jude) address broader audiences. Hebrews presents Christ as supreme high priest and perfect sacrifice. James emphasises faith expressed in works — practical Christianity. Peter encourages suffering believers — hope in Christ. John writes on love and truth — 1 John especially. Epistles remain relevant — teaching doctrine and guiding Christian living.",
    ],
    keyFacts: [
      {
        title: "Pauline epistles",
        statement: "Letters by Paul — Romans, Corinthians, Galatians, etc.",
      },
      {
        title: "Justification by faith",
        statement: "Declared righteous through faith, not works — Romans 3.",
      },
      {
        title: "General epistles",
        statement: "Hebrews, James, Peter, John — broader audience letters.",
      },
    ],
    workedExample: {
      problem: "What does Romans 3 teach about justification?",
      steps: [
        "Justification = being declared righteous before God.",
        "Through faith in Christ, not by works of the law.",
        "Grace — unmerited favour — is the basis.",
      ],
      answer:
        "Romans 3 teaches justification by faith — declared righteous through faith in Christ, not works.",
    },
    commonMistakes: [
      "Confusing justification with sanctification — different processes",
      "Thinking Paul rejected all law — he rejected law as means of salvation",
      "Ignoring context — epistles addressed specific situations",
    ],
    realLifeLink:
      "Paul's epistles remain foundational — his theology shapes Christian doctrine worldwide.",
  },
  principles: [
    {
      kind: "definition",
      title: "Epistle",
      statement:
        "Apostolic letter — teaching doctrine and addressing church issues.",
    },
    {
      kind: "principle",
      title: "Justification by faith",
      statement:
        "Declared righteous before God through faith in Christ, not works.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-cre-epistles-1",
      difficulty: "foundation",
      prompt: "The majority of the New Testament epistles were written by:",
      answer: {
        type: "mcq",
        options: ["Peter", "Paul", "John", "James"],
        correctIndex: 1,
      },
      finalAnswer: "Paul",
      steps: [
        s(
          "Paul wrote most epistles — Romans, Corinthians, Galatians, etc.",
          "Recall authorship.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-epistles-2",
      difficulty: "foundation",
      prompt: "Justification by faith means:",
      answer: {
        type: "mcq",
        options: [
          "Earning salvation by works",
          "Declared righteous through faith in Christ",
          "Being made perfect instantly",
          "Joining the church",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Declared righteous through faith in Christ",
      steps: [
        s(
          "Justification = declared righteous — through faith, not works.",
          "Match doctrine.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-epistles-3",
      difficulty: "standard",
      prompt: "State two key teachings from Paul's epistles.",
      answer: {
        type: "text",
        accepted: [
          "Justification by faith",
          "Grace through faith",
          "Unity in Christ",
          "Spiritual gifts for the body",
          "Christian conduct",
        ],
      },
      finalAnswer:
        "Any two: justification by faith; grace; unity in Christ; spiritual gifts; Christian conduct.",
      steps: [
        s(
          "Justification by faith and grace are central Pauline doctrines.",
          "Soteriology teachings.",
          "A1",
        ),
        s(
          "Unity in Christ, spiritual gifts and conduct guide Christian life.",
          "Ecclesiology and ethics teachings.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-epistles-4",
      difficulty: "standard",
      prompt: "Explain the theme of Hebrews.",
      answer: {
        type: "text",
        accepted: [
          "Christ as supreme high priest",
          "Christ as perfect sacrifice",
          "New covenant superior to old",
          "Perseverance in faith",
        ],
      },
      finalAnswer:
        "Hebrews presents Christ as supreme high priest and perfect sacrifice — the new covenant superior to the old.",
      steps: [
        s(
          "Christ is presented as the perfect high priest — once for all.",
          "Christology theme.",
          "A1",
        ),
        s(
          "New covenant in Christ superior to old covenant sacrifices.",
          "Covenant theme.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Christian doctrine                                                  */
/* ------------------------------------------------------------------ */

const doctrine = makeConcept({
  slug: "christian-doctrine",
  title: "Christian doctrine",
  summary:
    "Describe core Christian doctrines — the Trinity, the person of Christ, salvation and the church.",
  lesson: {
    objectives: [
      "Explain the doctrine of the Trinity",
      "Describe the person and work of Christ",
      "Explain salvation and the nature of the church",
    ],
    explanation: [
      "The Trinity is the Christian doctrine that God exists as three persons — Father, Son and Holy Spirit — in one divine being. Not three gods but one God in three persons. The Father is creator and sustainer; the Son (Jesus) is redeemer; the Spirit is sanctifier and comforter. This is a mystery — beyond human comprehension but central to Christian faith.",
      "The person of Christ: fully God and fully man — two natures in one person. The incarnation — God became human — is central. Christ's work: incarnation, sinless life, atoning death, resurrection, ascension, intercession. Salvation: justification (declared righteous), sanctification (made holy), glorification (final redemption).",
      "The church is the body of Christ — all believers united by the Spirit. Marks: one, holy, catholic (universal), apostolic (founded on apostolic teaching). Functions: worship, fellowship, discipleship, mission. Church government varies — episcopal (bishops), presbyterian (elders), congregational (local autonomy). The church continues Christ's mission in the world.",
    ],
    keyFacts: [
      {
        title: "Trinity",
        statement: "One God in three persons — Father, Son, Holy Spirit.",
      },
      {
        title: "Hypostatic union",
        statement:
          "Christ is fully God and fully man — two natures, one person.",
      },
      {
        title: "Marks of the church",
        statement: "One, holy, catholic, apostolic.",
      },
    ],
    workedExample: {
      problem: "How is the Trinity both one and three?",
      steps: [
        "One divine being — one God, not three gods.",
        "Three distinct persons — Father, Son, Spirit — in perfect unity.",
        "Mystery — beyond human logic but revealed in Scripture.",
      ],
      answer:
        "Trinity = one God existing as three distinct persons in perfect unity — mystery revealed in Scripture.",
    },
    commonMistakes: [
      "Thinking Trinity = three gods — it's one God in three persons",
      "Confusing Christ's two natures — fully God AND fully man",
      "Believing church is optional — it's the body of Christ",
    ],
    realLifeLink:
      "Kenyan denominations differ on church governance but agree on core doctrines — Trinity, Christ, salvation.",
  },
  principles: [
    {
      kind: "principle",
      title: "Trinity",
      statement: "One God in three persons — Father, Son and Holy Spirit.",
    },
    {
      kind: "principle",
      title: "Incarnation",
      statement: "God became human in Jesus Christ — fully God and fully man.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-cre-doctrine-1",
      difficulty: "foundation",
      prompt: "The Trinity teaches that God is:",
      answer: {
        type: "mcq",
        options: [
          "Three separate gods",
          "One God in three persons",
          "One person in three forms",
          "A single divine being",
        ],
        correctIndex: 1,
      },
      finalAnswer: "One God in three persons",
      steps: [
        s(
          "Trinity = one God, three persons — Father, Son, Spirit.",
          "Match doctrine.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-doctrine-2",
      difficulty: "foundation",
      prompt: "The incarnation means:",
      answer: {
        type: "mcq",
        options: [
          "God created the world",
          "God became human in Jesus Christ",
          "Jesus was only human",
          "The Holy Spirit descended",
        ],
        correctIndex: 1,
      },
      finalAnswer: "God became human in Jesus Christ",
      steps: [
        s(
          "Incarnation = God took human flesh — fully God and fully man.",
          "Match doctrine.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-doctrine-3",
      difficulty: "standard",
      prompt: "State the marks of the church.",
      answer: {
        type: "text",
        accepted: ["One", "Holy", "Catholic (universal)", "Apostolic"],
      },
      finalAnswer: "One, holy, catholic (universal), apostolic.",
      steps: [
        s(
          "One — unified body of Christ; holy — set apart for God.",
          "First two marks.",
          "A1",
        ),
        s(
          "Catholic — universal; apostolic — founded on apostolic teaching.",
          "Last two marks.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-doctrine-4",
      difficulty: "standard",
      prompt: "Explain the two natures of Christ.",
      answer: {
        type: "text",
        accepted: [
          "Fully God — divine nature",
          "Fully man — human nature",
          "Two natures in one person",
          "Hypostatic union",
        ],
      },
      finalAnswer:
        "Christ is fully God (divine nature) and fully man (human nature) — two natures in one person.",
      steps: [
        s(
          "Divine nature — eternal, omnipotent, omniscient.",
          "God nature.",
          "A1",
        ),
        s(
          "Human nature — born, suffered, died — yet without sin.",
          "Human nature.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sacraments and worship                                               */
/* ------------------------------------------------------------------ */

const sacraments = makeConcept({
  slug: "sacraments-and-worship",
  title: "Sacraments and worship",
  summary:
    "Describe the sacraments — baptism and Holy Communion — and Christian worship practices.",
  lesson: {
    objectives: [
      "Describe baptism and its significance",
      "Describe Holy Communion and its significance",
      "Describe Christian worship practices",
    ],
    explanation: [
      "Baptism is the sacrament of initiation — water symbolises cleansing from sin and new birth. Christians practise different modes: infant baptism (covenant theology — children of believers) or believer's baptism (immersion of those who profess faith). Baptism signifies identification with Christ's death and resurrection (Romans 6:4).",
      "Holy Communion (Eucharist/Lord's Supper) commemorates Jesus' Last Supper — bread symbolises His body, wine His blood. It recalls His sacrifice, proclaims His death until He returns (1 Corinthians 11:26), and signifies communion with Christ and fellow believers. Christians practise it with different frequency and understanding.",
      "Christian worship includes: prayer (communion with God), praise (worship through music), Scripture reading, preaching/teaching, sacraments, fellowship, giving and mission. Worship is response to God's worthiness — 'worship in spirit and truth' (John 4:24). Corporate worship unites the church; private devotion nourishes individual faith.",
    ],
    keyFacts: [
      {
        title: "Baptism",
        statement:
          "Sacrament of initiation — cleansing, new birth, identification with Christ.",
      },
      {
        title: "Holy Communion",
        statement: "Commemorates Jesus' sacrifice — bread and wine.",
      },
      {
        title: "Worship",
        statement:
          "Response to God's worthiness — prayer, praise, Scripture, sacraments.",
      },
    ],
    workedExample: {
      problem: "What do baptism and communion symbolise?",
      steps: [
        "Baptism: cleansing, new birth, identification with Christ's death/resurrection.",
        "Communion: Jesus' body and blood — His sacrifice.",
        "Both signify spiritual realities through physical symbols.",
      ],
      answer:
        "Baptism symbolises cleansing and new birth; communion symbolises Christ's sacrifice — body and blood.",
    },
    commonMistakes: [
      "Confusing sacraments with salvation — they're means of grace, not meritorious works",
      "Thinking worship is only singing — it's holistic response to God",
      "Believing communion is magic — it's memorial and spiritual communion",
    ],
    realLifeLink:
      "Kenyan churches practise baptism and communion differently — denominational diversity reflects theological differences.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sacrament",
      statement: "Sacred rite — outward sign of inward spiritual grace.",
    },
    {
      kind: "principle",
      title: "Worship",
      statement: "Response to God's worthiness — in spirit and truth.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-cre-sacrament-1",
      difficulty: "foundation",
      prompt: "Baptism symbolises:",
      answer: {
        type: "mcq",
        options: [
          "Only joining a church",
          "Cleansing, new birth, identification with Christ",
          "Forgiveness of all sins",
          "Receiving the Holy Spirit",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Cleansing, new birth, identification with Christ",
      steps: [
        s(
          "Baptism symbolises cleansing, new birth and union with Christ.",
          "Match sacrament to symbolism.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-sacrament-2",
      difficulty: "foundation",
      prompt: "Holy Communion commemorates:",
      answer: {
        type: "mcq",
        options: [
          "Jesus' birth",
          "Jesus' death and sacrifice",
          "The resurrection only",
          "The ascension",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Jesus' death and sacrifice",
      steps: [
        s(
          "Communion remembers Jesus' sacrifice — 'do this in remembrance of me.'",
          "Match sacrament to event.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-sacrament-3",
      difficulty: "standard",
      prompt: "State two elements of Christian worship.",
      answer: {
        type: "text",
        accepted: [
          "Prayer",
          "Praise and worship through music",
          "Scripture reading",
          "Preaching/teaching",
          "Sacraments",
          "Fellowship",
        ],
      },
      finalAnswer:
        "Any two: prayer; praise; Scripture; preaching; sacraments; fellowship.",
      steps: [
        s(
          "Prayer and praise are core worship elements — communion with God.",
          "Devotional elements.",
          "A1",
        ),
        s(
          "Scripture, preaching and sacraments ground worship in God's word.",
          "Word and sacrament elements.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-cre-sacrament-4",
      difficulty: "standard",
      prompt: "Explain the purpose of sacraments in Christian life.",
      answer: {
        type: "text",
        accepted: [
          "Means of grace — spiritual nourishment",
          "Visible signs of invisible realities",
          "Identify with Christ and church",
          "Strengthen faith and community",
        ],
      },
      finalAnswer:
        "Sacraments are means of grace — visible signs that strengthen faith and identify believers with Christ and church.",
      steps: [
        s(
          "Sacraments convey spiritual grace — outward signs of inward realities.",
          "Sacramental theology.",
          "A1",
        ),
        s(
          "They strengthen faith and unite believers with Christ and each other.",
          "Spiritual function.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCreF3: GradeSeed = {
  subject: "kcse-christian-religious-education",
  grade: 3,
  strands: [
    {
      slug: "epistles",
      title: "The Epistles",
      subStrands: [
        {
          slug: "the-epistles",
          title: "The epistles",
          description:
            "Pauline and general epistles — teachings and applications.",
          concepts: [epistles],
        },
      ],
    },
    {
      slug: "doctrine",
      title: "Doctrine",
      subStrands: [
        {
          slug: "christian-doctrine",
          title: "Christian doctrine",
          description: "Trinity, person of Christ, salvation and the church.",
          concepts: [doctrine],
        },
        {
          slug: "sacraments-and-worship",
          title: "Sacraments and worship",
          description:
            "Baptism, Holy Communion and Christian worship practices.",
          concepts: [sacraments],
        },
      ],
    },
    ...kcseCreF3Extra,
  ],
};
