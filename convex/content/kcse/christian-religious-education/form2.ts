import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCreF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 Christian Religious Education — old 8-4-4 syllabus.
 * Covers: the life of Jesus Christ, His parables, miracles and
 * teachings, and the early church. */

/* ------------------------------------------------------------------ */
/* The life of Jesus Christ                                            */
/* ------------------------------------------------------------------ */

const lifeChrist = makeConcept({
  slug: "the-life-of-jesus",
  title: "The life of Jesus Christ",
  summary:
    "Describe the key events of Jesus' life — birth, ministry, death and resurrection.",
  lesson: {
    objectives: [
      "Describe Jesus' birth and early life",
      "Describe His ministry, teachings and miracles",
      "Explain His death and resurrection",
    ],
    explanation: [
      "Jesus was born in Bethlehem to Mary and Joseph — conceived by the Holy Spirit, born of a virgin (Matthew 1-2). He grew up in Nazareth, worked as a carpenter, and at age 30 began His public ministry after baptism by John the Baptist in the Jordan River — when the Holy Spirit descended and the voice from heaven declared Him God's Son.",
      "Jesus' ministry lasted about three years — preaching the kingdom of God, teaching through parables, healing the sick, casting out demons and performing miracles. He chose twelve disciples to continue His mission. His teachings centred on love of God and neighbour, forgiveness, repentance and the kingdom of heaven.",
      "Jesus was crucified under Pontius Pilate — betrayed by Judas, denied by Peter, abandoned by disciples. He died bearing humanity's sins — the ultimate sacrifice. On the third day He rose from the dead — appearing to disciples, proving His divinity and victory over death. The resurrection is Christianity's cornerstone — without it, faith is futile (1 Corinthians 15:17).",
    ],
    keyFacts: [
      {
        title: "Virgin birth",
        statement:
          "Jesus conceived by the Holy Spirit, born of Mary — Matthew 1-2.",
      },
      {
        title: "Baptism",
        statement:
          "At age 30, baptised by John — beginning of public ministry.",
      },
      {
        title: "Resurrection",
        statement: "Rose from dead on third day — Christianity's cornerstone.",
      },
    ],
    workedExample: {
      problem: "Why is the resurrection central to Christian faith?",
      steps: [
        "Resurrection proves Jesus' divinity and victory over death.",
        "Without it, faith is futile — 1 Corinthians 15:17.",
        "It guarantees believers' resurrection and eternal life.",
      ],
      answer:
        "Resurrection proves Jesus' divinity, defeats death and guarantees believers' eternal life — essential to faith.",
    },
    commonMistakes: [
      "Confusing Jesus' human and divine natures — both fully God and fully man",
      "Thinking resurrection is symbolic — it's historical and physical",
      "Ignoring the disciples' initial doubt — resurrection convinced them",
    ],
    realLifeLink:
      "Easter — celebrating Jesus' resurrection — is Christianity's most important celebration worldwide.",
  },
  principles: [
    {
      kind: "definition",
      title: "Incarnation",
      statement: "God became human in Jesus Christ — fully God and fully man.",
    },
    {
      kind: "principle",
      title: "Resurrection",
      statement: "Jesus rose from the dead — victory over sin and death.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-cre-life-1",
      difficulty: "foundation",
      prompt: "Jesus was born in:",
      answer: {
        type: "mcq",
        options: ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"],
        correctIndex: 1,
      },
      finalAnswer: "Bethlehem",
      steps: [
        s(
          "Jesus born in Bethlehem — Luke 2; grew up in Nazareth.",
          "Match birthplace.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-life-2",
      difficulty: "foundation",
      prompt: "Jesus began His public ministry after:",
      answer: {
        type: "mcq",
        options: [
          "His birth",
          "Baptism by John",
          "Choosing disciples",
          "The Last Supper",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Baptism by John",
      steps: [
        s(
          "Baptism by John at age 30 marked the start of public ministry.",
          "Match event to ministry start.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-life-3",
      difficulty: "standard",
      prompt: "State two key events in Jesus' life.",
      answer: {
        type: "text",
        accepted: [
          "Virgin birth in Bethlehem",
          "Baptism by John the Baptist",
          "Three-year ministry of teaching and miracles",
          "Crucifixion under Pontius Pilate",
          "Resurrection on the third day",
        ],
      },
      finalAnswer:
        "Any two: virgin birth; baptism; ministry; crucifixion; resurrection.",
      steps: [
        s(
          "Born of virgin Mary in Bethlehem; baptised at age 30.",
          "Early life events.",
          "A1",
        ),
        s(
          "Ministry, crucifixion and resurrection complete His life.",
          "Later events.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-life-4",
      difficulty: "standard",
      prompt: "Explain why Jesus' death is described as a sacrifice for sin.",
      answer: {
        type: "text",
        accepted: [
          "He bore humanity's sins on the cross",
          "His death satisfied God's justice",
          "At-one-ment — reconciliation between God and humans",
          "The ultimate sacrifice — once for all",
        ],
      },
      finalAnswer:
        "Jesus' death was the ultimate sacrifice — bearing humanity's sins and reconciling us to God.",
      steps: [
        s(
          "Jesus bore the penalty for human sin — substitutionary sacrifice.",
          "Sacrificial nature.",
          "A1",
        ),
        s(
          "His death reconciles humanity to God — atonement for sin.",
          "Reconciliatory effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Parables of Jesus                                                   */
/* ------------------------------------------------------------------ */

const parables = makeConcept({
  slug: "parables-of-jesus",
  title: "Parables of Jesus",
  summary:
    "Explain the purpose of parables and describe key parables — the Good Samaritan, Prodigal Son and others.",
  lesson: {
    objectives: [
      "Explain the purpose of parables",
      "Describe key parables — Good Samaritan, Prodigal Son, Sower",
      "Extract moral lessons from parables",
    ],
    explanation: [
      "Parables are stories Jesus told to teach spiritual truths — using familiar everyday situations. He used them because 'the secrets of the kingdom of heaven have been given to you, but not to them' (Matthew 13:11) — revealing truth to those with ears to hear while concealing from the hardened. Parables engaged listeners and made abstract truths concrete.",
      "The Good Samaritan (Luke 10): a man beaten by robbers is ignored by a priest and Levite but helped by a Samaritan — teaching that neighbourly love crosses ethnic and religious boundaries. The Prodigal Son (Luke 15): a son wastes inheritance, returns repentant, father forgives — teaching God's boundless forgiveness and joy at repentance. The Sower (Matthew 13): seed falls on different soils — teaching that response to God's word determines fruitfulness.",
      "Parables teach moral lessons: the Good Samaritan teaches compassion and neighbourly love; the Prodigal Son teaches forgiveness and repentance; the Sower teaches receptivity to God's word; the Lost Sheep teaches God's seeking love for the lost. Parables remain relevant — challenging believers to live out Kingdom values.",
    ],
    keyFacts: [
      {
        title: "Parable",
        statement:
          "Story teaching spiritual truth through everyday situations.",
      },
      {
        title: "Good Samaritan",
        statement:
          "Teaches neighbourly love beyond ethnic/religious boundaries.",
      },
      {
        title: "Prodigal Son",
        statement: "Teaches God's forgiveness and joy at repentance.",
      },
    ],
    workedExample: {
      problem: "What is the main lesson of the Prodigal Son parable?",
      steps: [
        "Son wastes inheritance, returns repentant — father forgives.",
        "God forgives repentant sinners — boundless mercy.",
        "There's joy in heaven over one who repents.",
      ],
      answer:
        "God forgives repentant sinners — there is joy in heaven over repentance.",
    },
    commonMistakes: [
      "Thinking parables are just stories — they teach spiritual truths",
      "Missing the point — each parable has a specific lesson",
      "Believing parables only applied then — they remain relevant today",
    ],
    realLifeLink:
      "The Good Samaritan challenges Christians to help anyone in need — regardless of tribe, religion or status.",
  },
  principles: [
    {
      kind: "definition",
      title: "Parable",
      statement:
        "Story Jesus told to teach spiritual truths through everyday situations.",
    },
    {
      kind: "principle",
      title: "Kingdom values",
      statement:
        "Parables teach love, forgiveness, repentance and neighbourly compassion.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-cre-parables-1",
      difficulty: "foundation",
      prompt: "A parable is:",
      answer: {
        type: "mcq",
        options: [
          "A historical account",
          "A story teaching spiritual truth",
          "A miracle story",
          "A prophecy",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A story teaching spiritual truth",
      steps: [
        s(
          "Parables are stories with spiritual lessons — not literal history.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-parables-2",
      difficulty: "foundation",
      prompt: "The Good Samaritan teaches:",
      answer: {
        type: "mcq",
        options: [
          "Keep the Sabbath",
          "Love neighbour beyond boundaries",
          "Give to the poor",
          "Pray without ceasing",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Love neighbour beyond boundaries",
      steps: [
        s(
          "Samaritan helped the beaten man — neighbourly love crosses boundaries.",
          "Match parable to lesson.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-parables-3",
      difficulty: "standard",
      prompt: "State the lesson of the Prodigal Son.",
      answer: {
        type: "text",
        accepted: [
          "God forgives repentant sinners",
          "Father's boundless mercy",
          "Joy in heaven over repentance",
          "Return to God is always welcomed",
        ],
      },
      finalAnswer:
        "God forgives repentant sinners — joy in heaven over one who returns.",
      steps: [
        s(
          "Father forgave the returning son — God's boundless mercy.",
          "Forgiveness lesson.",
          "A1",
        ),
        s(
          "Celebration over repentance — heaven rejoices.",
          "Joy lesson.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-parables-4",
      difficulty: "standard",
      prompt: "Explain why Jesus used parables to teach.",
      answer: {
        type: "text",
        accepted: [
          "To reveal truth to those with ears to hear",
          "To conceal from the hardened",
          "To engage listeners with familiar stories",
          "To make abstract truths concrete",
        ],
      },
      finalAnswer:
        "Parables revealed truth to the receptive while concealing from the hardened — engaging listeners with familiar stories.",
      steps: [
        s(
          "Parables revealed Kingdom truths to those willing to understand.",
          "Revelatory purpose.",
          "A1",
        ),
        s(
          "Familiar stories made abstract truths concrete and memorable.",
          "Pedagogical purpose.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Miracles of Jesus                                                   */
/* ------------------------------------------------------------------ */

const miracles = makeConcept({
  slug: "miracles-of-jesus",
  title: "Miracles of Jesus",
  summary:
    "Describe Jesus' miracles — their purpose, types and significance for His identity.",
  lesson: {
    objectives: [
      "Define miracle and its significance",
      "Describe types of Jesus' miracles",
      "Explain what miracles reveal about Jesus",
    ],
    explanation: [
      "Miracles are supernatural events demonstrating God's power — Jesus performed many: healing (leprosy, blindness, paralysis), nature miracles (calming storm, feeding 5000, walking on water), exorcisms (casting out demons), and raising the dead (Lazarus, Jairus' daughter, widow's son).",
      "Miracles served multiple purposes: authenticating Jesus' identity as Son of God (John 20:30-31 — 'that you may believe'), demonstrating compassion for the suffering, revealing God's kingdom breaking into the world, and calling people to faith. Each miracle pointed beyond itself to who Jesus was.",
      "Miracles reveal Jesus' divine nature — only God could do these things. They also reveal His compassion — healing the sick, feeding the hungry, raising the dead. Miracles don't just show power; they show God's character — love, mercy, power over nature and death. They remain signs pointing to Christ.",
    ],
    keyFacts: [
      {
        title: "Miracle",
        statement: "Supernatural event demonstrating God's power.",
      },
      {
        title: "Types",
        statement:
          "Healing, nature, exorcism, resurrection — authenticating Jesus' identity.",
      },
      {
        title: "Purpose",
        statement: "To reveal Jesus as Son of God and call people to faith.",
      },
    ],
    workedExample: {
      problem: "What do Jesus' miracles reveal about His identity?",
      steps: [
        "Healing sick and raising dead — power over disease and death.",
        "Calming storms — power over nature.",
        "Casting out demons — power over evil.",
      ],
      answer:
        "Miracles reveal Jesus' divine power — authority over disease, nature, death and evil — proving His identity as Son of God.",
    },
    commonMistakes: [
      "Thinking miracles are just stories — they're historical events",
      "Believing miracles only showed power — they showed compassion too",
      "Ignoring their purpose — they authenticate Jesus and call to faith",
    ],
    realLifeLink:
      "Kenyan churches still pray for healing — believing in God's miraculous power today.",
  },
  principles: [
    {
      kind: "definition",
      title: "Miracle",
      statement:
        "Supernatural event demonstrating God's power and authenticating Jesus.",
    },
    {
      kind: "principle",
      title: "Signs",
      statement:
        "Miracles point beyond themselves to who Jesus is — Son of God.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-cre-miracles-1",
      difficulty: "foundation",
      prompt: "A miracle is:",
      answer: {
        type: "mcq",
        options: [
          "A natural event",
          "A supernatural event demonstrating God's power",
          "A parable",
          "A prophecy",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A supernatural event demonstrating God's power",
      steps: [
        s(
          "Miracles are supernatural — healing, nature control, resurrection.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-miracles-2",
      difficulty: "foundation",
      prompt: "Which is an example of Jesus' miracle?",
      answer: {
        type: "mcq",
        options: [
          "The parable of the sower",
          "Walking on water",
          "The sermon on the mount",
          "Choosing disciples",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Walking on water",
      steps: [
        s(
          "Walking on water is a nature miracle — power over nature.",
          "Identify the miracle.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-miracles-3",
      difficulty: "standard",
      prompt: "State two purposes of Jesus' miracles.",
      answer: {
        type: "text",
        accepted: [
          "Authenticate Jesus as Son of God",
          "Demonstrate God's compassion",
          "Reveal kingdom breaking into world",
          "Call people to faith",
        ],
      },
      finalAnswer:
        "Any two: authenticate Jesus; show compassion; reveal kingdom; call to faith.",
      steps: [
        s(
          "Miracles authenticated Jesus' identity — proving He was Son of God.",
          "Authenticating purpose.",
          "A1",
        ),
        s(
          "They showed compassion and called people to faith.",
          "Compassionate and evangelistic purposes.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-miracles-4",
      difficulty: "standard",
      prompt: "Explain what Jesus' miracles reveal about His divine nature.",
      answer: {
        type: "text",
        accepted: [
          "Power over disease and death",
          "Authority over nature",
          "Power over evil/spiritual forces",
          "Divine authority — only God can do these",
        ],
      },
      finalAnswer:
        "Miracles show Jesus' divine authority — power over disease, nature, death and evil proves His deity.",
      steps: [
        s(
          "Healing and raising dead — power over disease and death.",
          "Healing miracles.",
          "A1",
        ),
        s(
          "Nature miracles and exorcisms — authority over creation and evil.",
          "Nature and spiritual miracles.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* The early church                                                    */
/* ------------------------------------------------------------------ */

const earlyChurch = makeConcept({
  slug: "the-early-church",
  title: "The early church",
  summary:
    "Describe the founding and growth of the early church — Pentecost, the apostles and expansion.",
  lesson: {
    objectives: [
      "Describe Pentecost and the birth of the church",
      "Explain the role of the apostles",
      "Describe the early church's expansion and challenges",
    ],
    explanation: [
      "The early church was born at Pentecost (Acts 2) — the Holy Spirit descended on the disciples, enabling them to speak in tongues and preach boldly. Peter preached and 3000 were converted — the church was born. The Spirit empowered believers for witness and mission.",
      "The apostles — Peter, James, John, Paul and others — were Jesus' appointed leaders. They preached the gospel, performed miracles, wrote epistles and established churches. Paul, formerly a persecutor, became the apostle to the Gentiles — travelling extensively, writing letters and establishing churches across the Roman Empire.",
      "The early church faced challenges: persecution (Stephen stoned, James killed, Paul imprisoned), internal disputes (circumcision debate, food laws), and external pressure (Roman Empire). Despite this, the church grew rapidly — from a small Jewish sect to a movement spanning the empire within a century. The church's witness and the Spirit's power fuelled its expansion.",
    ],
    keyFacts: [
      {
        title: "Pentecost",
        statement:
          "Holy Spirit descended — church born, 3000 converted (Acts 2).",
      },
      {
        title: "Apostles",
        statement:
          "Jesus' appointed leaders — preached, wrote epistles, established churches.",
      },
      {
        title: "Paul",
        statement:
          "Apostle to the Gentiles — extensive travels, epistles, church planting.",
      },
    ],
    workedExample: {
      problem: "What was the significance of Pentecost for the early church?",
      steps: [
        "Holy Spirit descended — empowering disciples.",
        "Peter preached — 3000 converted.",
        "Church born — mission to all nations began.",
      ],
      answer:
        "Pentecost birthed the church — Spirit empowered disciples and Peter's preaching converted 3000.",
    },
    commonMistakes: [
      "Confusing Pentecost with Jesus' ascension — different events",
      "Thinking the church was founded by Peter — Jesus founded it at Pentecost",
      "Ignoring persecution — the church grew despite suffering",
    ],
    realLifeLink:
      "The early church's bold witness under persecution inspires modern Christians facing opposition.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pentecost",
      statement: "Descent of the Holy Spirit — birth of the Christian church.",
    },
    {
      kind: "principle",
      title: "Apostolic mission",
      statement:
        "Apostles preached the gospel and established churches — continuing Jesus' mission.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-cre-church-1",
      difficulty: "foundation",
      prompt: "The early church was born at:",
      answer: {
        type: "mcq",
        options: [
          "Jesus' birth",
          "Pentecost",
          "The crucifixion",
          "The resurrection",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Pentecost",
      steps: [
        s(
          "Pentecost (Acts 2) — Spirit descended, church born.",
          "Match event to church founding.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-church-2",
      difficulty: "foundation",
      prompt: "At Pentecost, how many were converted?",
      answer: {
        type: "mcq",
        options: ["120", "500", "3000", "12000"],
        correctIndex: 2,
      },
      finalAnswer: "3000",
      steps: [
        s(
          "Peter preached at Pentecost — 3000 were converted (Acts 2:41).",
          "Recall the number.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-church-3",
      difficulty: "standard",
      prompt: "State two roles of the apostles.",
      answer: {
        type: "text",
        accepted: [
          "Preach the gospel",
          "Establish churches",
          "Write epistles",
          "Perform miracles",
          "Guide the early church",
        ],
      },
      finalAnswer:
        "Any two: preach gospel; establish churches; write epistles; guide church.",
      steps: [
        s(
          "Apostles preached the gospel and established churches.",
          "Evangelistic and church-planting roles.",
          "A1",
        ),
        s(
          "They wrote epistles and guided the early church.",
          "Teaching and leadership roles.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-cre-church-4",
      difficulty: "standard",
      prompt: "Describe two challenges faced by the early church.",
      answer: {
        type: "text",
        accepted: [
          "Persecution from authorities",
          "Internal disputes (circumcision, food laws)",
          "External pressure from Roman Empire",
          "Martyrdom of believers",
        ],
      },
      finalAnswer:
        "Any two: persecution; internal disputes; Roman pressure; martyrdom.",
      steps: [
        s(
          "Persecution — Stephen stoned, James killed, Paul imprisoned.",
          "External challenge.",
          "A1",
        ),
        s(
          "Internal disputes — circumcision debate, food laws caused division.",
          "Internal challenge.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCreF2: GradeSeed = {
  subject: "kcse-christian-religious-education",
  grade: 2,
  strands: [
    {
      slug: "life-of-jesus",
      title: "Life of Jesus Christ",
      subStrands: [
        {
          slug: "the-life-of-jesus",
          title: "The life of Jesus Christ",
          description: "Birth, ministry, death and resurrection of Jesus.",
          concepts: [lifeChrist],
        },
        {
          slug: "parables-of-jesus",
          title: "Parables of Jesus",
          description:
            "Purpose and key parables — Good Samaritan, Prodigal Son.",
          concepts: [parables],
        },
        {
          slug: "miracles-of-jesus",
          title: "Miracles of Jesus",
          description: "Types, purpose and significance of Jesus' miracles.",
          concepts: [miracles],
        },
      ],
    },
    {
      slug: "early-church",
      title: "The Early Church",
      subStrands: [
        {
          slug: "the-early-church",
          title: "The early church",
          description: "Pentecost, apostles and church expansion.",
          concepts: [earlyChurch],
        },
      ],
    },
    ...kcseCreF2Extra,
  ],
};
