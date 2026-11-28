import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Christian Religious Education — expansion              */
/* Covers: prophets, wisdom literature, sacraments detail and         */
/* Christian ethics.                                                   */
/* ------------------------------------------------------------------ */

const prophets = makeConcept({
  slug: "prophets-of-the-old-testament",
  title: "Prophets of the Old Testament",
  summary:
    "Describe the role of prophets in the Old Testament and the messages of key prophets.",
  lesson: {
    objectives: [
      "Define a prophet and state their role",
      "Describe the messages of Moses, Elijah and Isaiah",
      "Explain the significance of prophetic ministry",
    ],
    explanation: [
      "A prophet is a person called by God to speak on His behalf — to announce His word, call people to repentance and foretell future events. Prophets were God's messengers to Israel, often resisting kings and calling the nation back to covenant faithfulness. Their messages are recorded in the prophetic books of the Old Testament.",
      "Moses was the greatest Old Testament prophet — called at the burning bush, led Israel out of Egypt, received the Ten Commandments on Mount Sinai, and mediated the covenant between God and Israel. Elijah confronted King Ahab and the prophets of Baal, calling Israel back to worship of Yahweh alone — he was taken to heaven in a chariot of fire. Isaiah prophesied to Judah about the coming Messiah — 'a virgin shall conceive and bear a son' (Isaiah 7:14) — and foretold the Suffering Servant (Isaiah 53).",
      "Prophets also included: Jeremiah (wept over Jerusalem's fall), Ezekiel (visions by the river Chebar), Daniel (faithful in Babylon, interpreted dreams), Amos (justice for the poor), Hosea (God's faithful love), and John the Baptist (forerunner of Jesus). Prophetic ministry shows God speaks through human messengers and cares for His people.",
    ],
    keyFacts: [
      {
        title: "Prophet",
        statement: "Person called by God to speak on His behalf.",
      },
      {
        title: "Moses",
        statement: "Led Israel out of Egypt, received the law.",
      },
      {
        title: "Isaiah",
        statement: "Prophesied the coming Messiah and Suffering Servant.",
      },
    ],
    workedExample: {
      problem: "What was the role of Elijah?",
      steps: [
        "He confronted idolatry — challenged Baal's prophets.",
        "He called Israel back to worship Yahweh alone.",
      ],
      answer:
        "Elijah was a prophet who confronted King Ahab's idolatry and called Israel back to God — taken to heaven in a chariot of fire.",
    },
    commonMistakes: [
      "Thinking prophets only predicted future — they mainly called people to repentance",
      "Confusing prophets with kings — prophets confronted kings",
    ],
    realLifeLink:
      "Prophetic courage inspires Christian leaders today — speaking truth to power.",
  },
  principles: [
    {
      kind: "definition",
      title: "Prophet",
      statement: "A person called by God to speak on His behalf.",
    },
    {
      kind: "principle",
      title: "Prophetic message",
      statement:
        "Prophets called Israel to covenant faithfulness and foretold the Messiah.",
    },
  ],
  questions: [
    q1(
      "kccre-f1-x1-01",
      "foundation",
      "A prophet is:",
      mcq(
        [
          "A king",
          "A person called by God to speak on His behalf",
          "A priest only",
          "A soldier",
        ],
        1,
      ),
      "A person called by God to speak on His behalf",
      ["Prophets were God's messengers.", "Match definition."],
    ),
    q1(
      "kccre-f1-x1-02",
      "foundation",
      "Moses led Israel out of:",
      mcq(["Babylon", "Egypt", "Canaan", "Assyria"], 1),
      "Egypt",
      ["Moses led the Exodus from Egypt.", "Match event."],
    ),
    q1(
      "kccre-f1-x1-03",
      "standard",
      "State two achievements of Moses.",
      text([
        "Led Israel out of Egypt",
        "Received the Ten Commandments",
        "Conquered Canaan",
        "Built the temple",
        "Mediated the covenant",
      ]),
      "Any two: Exodus; Ten Commandments; covenant mediation.",
      [
        "Moses was deliverer, lawgiver and covenant mediator.",
        "List achievements.",
      ],
    ),
    bq({
      key: "kccre-f1-x1-04",
      difficulty: "standard",
      prompt: "What did Isaiah prophesy about the Messiah?",
      answer: text([
        "A virgin would conceive and bear a son",
        "The Suffering Servant",
        "A descendant of David would rule",
        "A new covenant",
      ]),
      finalAnswer:
        "Isaiah prophesied the virgin birth (7:14) and the Suffering Servant (ch. 53) — fulfilled in Jesus.",
      steps: [
        ["Isaiah 7:14 — virgin birth prophecy.", "Birth prophecy.", "B1"],
        [
          "Isaiah 53 — Suffering Servant, fulfilled in Christ.",
          "Suffering prophecy.",
          "A1",
        ],
      ],
    }),
    q1(
      "kccre-f1-x1-05",
      "standard",
      "John the Baptist was:",
      mcq(
        ["A king", "The forerunner of Jesus", "A priest", "A disciple of Paul"],
        1,
      ),
      "The forerunner of Jesus",
      ["John prepared the way for Jesus' ministry.", "Match role."],
    ),
  ],
});

const wisdom = makeConcept({
  slug: "wisdom-literature",
  title: "Wisdom literature",
  summary:
    "Describe the books of wisdom — Job, Proverbs and Ecclesiastes — and their teachings.",
  lesson: {
    objectives: [
      "Identify the wisdom books",
      "Describe the themes of Job, Proverbs and Ecclesiastes",
      "Apply wisdom teachings to daily life",
    ],
    explanation: [
      "Wisdom literature helps believers live rightly before God — books: Job, Psalms (wisdom psalms), Proverbs, Ecclesiastes and Song of Songs. They address suffering, moral instruction, the meaning of life and relationships.",
      "Job explores the problem of suffering — a righteous man loses everything yet remains faithful; God answers from the whirlwind showing His sovereignty; Job repents for questioning. Key lesson: trust God even when suffering is unexplained — 'The Lord gave and the Lord has taken away; blessed be the name of the Lord.'",
      "Proverbs offers practical moral instruction — 'the fear of the Lord is the beginning of wisdom'; diligence, honesty, self-control, speech, family relations. Ecclesiastes reflects on life's meaning — 'vanity of vanities, all is vanity' without God; teaches that life under the sun is meaningless but 'fear God and keep His commandments' is the whole duty of man.",
    ],
    keyFacts: [
      {
        title: "Wisdom books",
        statement: "Job, Proverbs, Ecclesiastes, Psalms.",
      },
      { title: "Job", statement: "Suffering and God's sovereignty." },
      { title: "Proverbs", statement: "Practical moral instruction." },
    ],
    workedExample: {
      problem: "What is the main lesson of Job?",
      steps: [
        "Job suffered despite being righteous.",
        "He learned to trust God's sovereignty.",
      ],
      answer:
        "Job teaches that the righteous may suffer, but God is sovereign — trust Him even in unexplained pain.",
    },
    commonMistakes: [
      "Thinking prosperity proves God's favour — Job disproves this",
      "Believing life has meaning without God — Ecclesiastes says otherwise",
    ],
    realLifeLink:
      "Proverbs guides daily decisions — 'train up a child in the way he should go' shapes Christian parenting.",
  },
  principles: [
    {
      kind: "definition",
      title: "Wisdom literature",
      statement:
        "Biblical books teaching right living — Job, Proverbs, Ecclesiastes.",
    },
    {
      kind: "principle",
      title: "Fear of the Lord",
      statement:
        "'The fear of the Lord is the beginning of wisdom' (Proverbs 1:7).",
    },
  ],
  questions: [
    q1(
      "kccre-f1-x1-06",
      "foundation",
      "The wisdom books include:",
      mcq(
        [
          "Genesis and Exodus",
          "Job, Proverbs and Ecclesiastes",
          "Matthew and Mark",
          "Revelation",
        ],
        1,
      ),
      "Job, Proverbs and Ecclesiastes",
      [
        "Wisdom literature = Job, Proverbs, Ecclesiastes, Psalms.",
        "Match books.",
      ],
    ),
    q1(
      "kccre-f1-x1-07",
      "foundation",
      "Job teaches that:",
      mcq(
        [
          "Suffering is always punishment",
          "The righteous may suffer but God is sovereign",
          "Wealth brings happiness",
          "God doesn't care about suffering",
        ],
        1,
      ),
      "The righteous may suffer but God is sovereign",
      ["Job shows suffering isn't always punishment.", "Match lesson."],
    ),
    q1(
      "kccre-f1-x1-08",
      "standard",
      "State the main theme of Proverbs.",
      text([
        "Practical moral instruction",
        "The coming Messiah",
        "Israel's history",
        "End times prophecy",
      ]),
      "Practical moral instruction",
      ["Proverbs gives everyday wisdom for right living.", "Match theme."],
    ),
    bq({
      key: "kccre-f1-x1-09",
      difficulty: "standard",
      prompt: "What does Ecclesiastes teach about life's meaning?",
      answer: text([
        "Life without God is 'vanity' — meaningless",
        "Life is always joyful",
        "Wealth gives meaning",
        "Pleasure is the goal",
      ]),
      finalAnswer:
        "Ecclesiastes teaches life under the sun is vanity without God — 'fear God and keep His commandments' is the whole duty.",
      steps: [
        [
          "'Vanity of vanities' — life without God is meaningless.",
          "Observation.",
          "B1",
        ],
        [
          "Conclusion: fear God and keep His commandments.",
          "Conclusion.",
          "A1",
        ],
      ],
    }),
    q1(
      "kccre-f1-x1-10",
      "standard",
      "'The fear of the Lord is the beginning of wisdom' is from:",
      mcq(["Job", "Proverbs", "Ecclesiastes", "Genesis"], 1),
      "Proverbs",
      ["Proverbs 1:7 — wisdom starts with reverence for God.", "Match book."],
    ),
  ],
});

const sacraments = makeConcept({
  slug: "sacraments-in-detail",
  title: "The sacraments in detail",
  summary:
    "Describe the seven sacraments of the Catholic/Anglican tradition and their significance.",
  lesson: {
    objectives: [
      "List the seven sacraments",
      "Describe Baptism, Eucharist and Confirmation",
      "Explain the sacramental principle",
    ],
    explanation: [
      "Sacraments are outward signs of inward grace — visible rituals through which God conveys spiritual grace to believers. The Catholic and Anglican traditions recognise seven sacraments: Baptism, Confirmation, Eucharist (Holy Communion), Penance (Reconciliation), Anointing of the Sick, Holy Orders and Matrimony.",
      "Baptism is the first sacrament — initiation into the Christian community, washing away original sin, and marking the believer as God's child. Water symbolises cleansing; in infant baptism parents and godparents make promises on the child's behalf. Confirmation strengthens the baptized with the Holy Spirit — typically in adolescence — sealing the gifts received at baptism. The Eucharist is the central sacrament — Christ's body and blood under the forms of bread and wine; 'Do this in remembrance of me'; the source and summit of Christian life.",
      "Penance reconciles the sinner with God and the Church — confession, contrition, absolution. Anointing of the Sick brings strength and healing — 'is anyone among you sick? Let them call the elders.' Holy Orders consecrates priests and bishops for ministry. Matrimony unites husband and wife in a lifelong covenant — 'what God has joined together let no one separate.' Each sacrament meets a human need with divine grace.",
    ],
    keyFacts: [
      {
        title: "Sacraments",
        statement: "Seven outward signs of inward grace.",
      },
      {
        title: "Baptism",
        statement: "Initiation — washing away sin, becoming God's child.",
      },
      {
        title: "Eucharist",
        statement:
          "Christ's body and blood — source and summit of Christian life.",
      },
    ],
    workedExample: {
      problem:
        "Why is the Eucharist called the 'source and summit' of Christian life?",
      steps: [
        "It is the source — grace flows from it.",
        "It is the summit — all other sacraments point to it.",
      ],
      answer:
        "The Eucharist is the source of grace and the goal of all sacraments — the highest expression of Christ's presence.",
    },
    commonMistakes: [
      "Thinking sacraments are mere symbols — they convey real grace",
      "Believing sacraments save automatically — they require faith and disposition",
    ],
    realLifeLink:
      "Kenyan Catholic and Anglican parishes celebrate all seven sacraments — from baptism to matrimony.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sacrament",
      statement: "An outward sign of inward grace instituted by Christ.",
    },
    {
      kind: "principle",
      title: "Seven sacraments",
      statement:
        "Baptism, Confirmation, Eucharist, Penance, Anointing, Holy Orders, Matrimony.",
    },
  ],
  questions: [
    q1(
      "kccre-f1-x1-11",
      "foundation",
      "The seven sacraments do NOT include:",
      mcq(["Baptism", "Eucharist", "Confirmation", "Resurrection"], 3),
      "Resurrection",
      [
        "The seven: Baptism, Confirmation, Eucharist, Penance, Anointing, Holy Orders, Matrimony.",
        "Match list.",
      ],
    ),
    q1(
      "kccre-f1-x1-12",
      "foundation",
      "Baptism is:",
      mcq(
        [
          "A wedding ceremony",
          "The sacrament of initiation into the Christian community",
          "A funeral rite",
          "A prayer meeting",
        ],
        1,
      ),
      "The sacrament of initiation into the Christian community",
      ["Baptism initiates the believer into the Church.", "Match sacrament."],
    ),
    q1(
      "kccre-f1-x1-13",
      "standard",
      "Name two sacraments and their meanings.",
      text([
        "Baptism — initiation/cleansing",
        "Eucharist — Christ's body and blood",
        "Confirmation — strengthening by Holy Spirit",
        "Matrimony — marriage covenant",
        "Penance — forgiveness of sins",
        "Holy Orders — ordination",
      ]),
      "Any two with meanings.",
      ["Each sacrament conveys specific grace.", "List with meanings."],
    ),
    bq({
      key: "kccre-f1-x1-14",
      difficulty: "standard",
      prompt: "Explain 'outward sign of inward grace'.",
      answer: text([
        "Visible ritual conveying invisible spiritual grace",
        "A physical object only",
        "A church building",
        "A prayer book",
      ]),
      finalAnswer:
        "Sacraments are visible rites (water, bread, oil) through which God gives invisible grace to the believer.",
      steps: [
        ["Outward sign = physical ritual elements.", "Outward sign.", "B1"],
        [
          "Inward grace = spiritual benefit received through the rite.",
          "Inward grace.",
          "A1",
        ],
      ],
    }),
    q1(
      "kccre-f1-x1-15",
      "standard",
      "Confirmation strengthens the believer with:",
      mcq(["Money", "The Holy Spirit", "Knowledge only", "New clothes"], 1),
      "The Holy Spirit",
      [
        "Confirmation seals the baptized with the Holy Spirit.",
        "Match sacrament.",
      ],
    ),
  ],
});

const ethics = makeConcept({
  slug: "christian-ethics",
  title: "Christian ethics",
  summary:
    "Describe Christian ethical teachings — the Ten Commandments, love and moral conduct.",
  lesson: {
    objectives: [
      "Explain the basis of Christian ethics",
      "Describe the Ten Commandments",
      "Explain the ethic of love",
    ],
    explanation: [
      "Christian ethics is grounded in God's character and revealed in Scripture — the Ten Commandments, Jesus' teachings (especially the Sermon on the Mount) and apostolic instruction. Ethics is not merely rules but a way of life shaped by love for God and neighbour. 'Love the Lord your God with all your heart... and love your neighbour as yourself' — the greatest commandment.",
      "The Ten Commandments (Exodus 20): 1) no other gods; 2) no idols; 3) not take God's name in vain; 4) remember the Sabbath; 5) honour father and mother; 6) do not murder; 7) do not commit adultery; 8) do not steal; 9) do not bear false witness; 10) do not covet. Jesus summarised them as love for God and neighbour — the commands protect relationships with God and people.",
      "Christian moral conduct includes: honesty and integrity in business, sexual purity, care for the poor and vulnerable, forgiveness of enemies, peacemaking, stewardship of creation and truthfulness. The fruit of the Spirit (Galatians 5:22-23) — love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control — marks the ethical Christian life. Ethics is lived out in family, work, community and church.",
    ],
    keyFacts: [
      {
        title: "Greatest commandment",
        statement: "Love God and love your neighbour.",
      },
      { title: "Ten Commandments", statement: "God's moral law for Israel." },
      {
        title: "Fruit of the Spirit",
        statement:
          "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
      },
    ],
    workedExample: {
      problem: "How does the greatest commandment guide Christian ethics?",
      steps: [
        "Love for God shapes worship and obedience.",
        "Love for neighbour shapes treatment of others.",
      ],
      answer:
        "The greatest commandment summarises all ethics — love God fully and love neighbour as self.",
    },
    commonMistakes: [
      "Thinking ethics is just rules — it's a way of life shaped by love",
      "Believing ethics is optional — it's central to discipleship",
    ],
    realLifeLink:
      "Christian ethics guides Kenyan believers in business honesty, family life and community service.",
  },
  principles: [
    {
      kind: "principle",
      title: "Greatest commandment",
      statement:
        "Love God with all your heart and love your neighbour as yourself.",
    },
    {
      kind: "definition",
      title: "Christian ethics",
      statement:
        "Moral conduct shaped by God's character and love for God and neighbour.",
    },
  ],
  questions: [
    q1(
      "kccre-f1-x1-16",
      "foundation",
      "The greatest commandment is to:",
      mcq(
        [
          "Keep all rules",
          "Love God and love your neighbour",
          "Go to church daily",
          "Give money",
        ],
        1,
      ),
      "Love God and love your neighbour",
      ["Matthew 22:37-39 — love summarises all ethics.", "Match commandment."],
    ),
    q1(
      "kccre-f1-x1-17",
      "foundation",
      "The Ten Commandments were given to:",
      mcq(["The disciples", "Moses on Mount Sinai", "Abraham", "David"], 1),
      "Moses on Mount Sinai",
      ["Exodus 20 — given through Moses at Sinai.", "Match event."],
    ),
    q1(
      "kccre-f1-x1-18",
      "standard",
      "State two of the Ten Commandments.",
      text([
        "Do not murder",
        "Do not steal",
        "Do not commit adultery",
        "Honour your father and mother",
        "Do not bear false witness",
        "Do not covet",
      ]),
      "Any two.",
      [
        "The commandments protect relationships with God and people.",
        "List two.",
      ],
    ),
    bq({
      key: "kccre-f1-x1-19",
      difficulty: "standard",
      prompt: "What is the fruit of the Spirit?",
      answer: text([
        "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control",
        "Money and success",
        "Only speaking in tongues",
        "Church attendance",
      ]),
      finalAnswer:
        "Galatians 5:22-23 — love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
      steps: [
        [
          "The fruit of the Spirit marks the ethical Christian life.",
          "Definition.",
          "B1",
        ],
        ["These virtues flow from the Holy Spirit's work.", "Source.", "A1"],
      ],
    }),
    q1(
      "kccre-f1-x1-20",
      "standard",
      "Christian ethics is based on:",
      mcq(
        [
          "Custom only",
          "God's character revealed in Scripture",
          "Cultural traditions",
          "Government laws",
        ],
        1,
      ),
      "God's character revealed in Scripture",
      ["Ethics flows from God's nature and revealed word.", "Match basis."],
    ),
  ],
});

export const kcseCreF1Extra: StrandSeed[] = [
  {
    slug: "extra-cre",
    title: "Extra CRE",
    subStrands: [
      {
        slug: "prophets",
        title: "Prophets",
        description:
          "Role of prophets and messages of key Old Testament prophets.",
        concepts: [prophets],
      },
      {
        slug: "wisdom-literature",
        title: "Wisdom literature",
        description:
          "Job, Proverbs and Ecclesiastes — teachings on suffering and right living.",
        concepts: [wisdom],
      },
      {
        slug: "sacraments",
        title: "Sacraments",
        description: "The seven sacraments and their significance.",
        concepts: [sacraments],
      },
      {
        slug: "christian-ethics",
        title: "Christian ethics",
        description: "Ten Commandments, love and moral conduct.",
        concepts: [ethics],
      },
    ],
  },
];
