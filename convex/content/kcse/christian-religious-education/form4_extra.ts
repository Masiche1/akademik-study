import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 CRE — expansion.
 * Covers: church history detail, doctrine in depth,
 * ethics and moral teaching, and evangelism. */

const churchHistory = makeConcept({
  slug: "church-history-detail",
  title: "Church history in detail",
  summary:
    "Study church history — early church expansion, medieval period, Reformation and modern missions.",
  lesson: {
    objectives: [
      "Describe early church expansion and persecution",
      "Explain the Reformation and its causes",
      "Outline modern missions and denominational growth",
    ],
    explanation: [
      "Early church (1st-4th centuries): apostles spread gospel after Pentecost — Peter and Paul evangelised Mediterranean; persecution under Nero (64 AD — first Roman persecution), Domitian, Decius (systematic), Diocletian (Great Persecution 303-313); Constantine's conversion (312 AD — Battle of Milvian Bridge, 'in this sign conquer') — Edict of Milan 313 legalised Christianity; Council of Nicaea 325 — Trinity doctrine; Theodosius made Christianity state religion 380.",
      "Medieval period (5th-15th centuries): fall of Rome (476) — church preserved learning; monasticism — Benedictine rule, monasteries as centres of prayer, study, charity; papal power grew — Pope Gregory VII vs Holy Roman Emperor (Investiture Controversy); Crusades (1095-1291) — military expeditions to Holy Land — mixed motives (religious, political, economic); Great Schism 1054 — East-West split into Orthodox and Catholic churches; Renaissance and humanism prepared for Reformation.",
      "Reformation (16th century): Martin Luther — 95 Theses 1517 — opposed indulgences, emphasised justification by faith, Bible alone, priesthood of all believers; spread — printing press, vernacular Bibles; John Calvin — Geneva, predestination, theocracy; Henry VIII — English Reformation, Church of England (political); Council of Trent 1545-63 — Catholic response (Counter-Reformation) — clarified doctrine, reformed abuses; result: Protestant denominations — Lutheran, Calvinist, Anglican, Baptist. Modern missions: 19th-20th centuries — William Carey (India), David Livingstone (Africa), Hudson Taylor (China); denominational growth — Pentecostalism, African Independent Churches; ecumenism — World Council of Churches 1948; global Christianity — majority now in Global South.",
    ],
    keyFacts: [
      { title: "Nicaea 325", statement: "Council defined Trinity doctrine." },
      {
        title: "Reformation",
        statement: "Luther 1517 — justification by faith.",
      },
      {
        title: "Missions",
        statement: "Carey, Livingstone, Taylor — global spread.",
      },
    ],
    workedExample: {
      problem: "What were Luther's main Reformation teachings?",
      steps: [
        "Justification by faith alone.",
        "Bible as sole authority — priesthood of all believers.",
      ],
      answer:
        "Luther taught salvation by faith, scripture alone, no need for priestly mediation.",
    },
    commonMistakes: [
      "Confusing Reformation and Counter-Reformation — Protestant vs Catholic response",
      "Thinking church history is irrelevant — it shapes modern denominations",
    ],
    realLifeLink:
      "Kenya's Anglican, Catholic, Presbyterian churches trace roots to missions and Reformation.",
  },
  principles: [
    {
      kind: "definition",
      title: "Reformation",
      statement: "16th-century movement reforming Western Christianity.",
    },
    {
      kind: "principle",
      title: "Sola scriptura",
      statement: "Scripture alone as authority.",
    },
  ],
  questions: [
    q1(
      "kccre-f4-x1-01",
      "foundation",
      "The Council of Nicaea (325 AD) dealt with:",
      mcq(
        [
          "Indulgences",
          "The doctrine of the Trinity",
          "Papal authority",
          "Monastic rules",
        ],
        1,
      ),
      "The doctrine of the Trinity",
      [
        "Defined orthodox belief in Father, Son, Holy Spirit.",
        "Match council.",
      ],
    ),
    q1(
      "kccre-f4-x1-02",
      "foundation",
      "Martin Luther's 95 Theses were posted in:",
      mcq(["1517", "1492", "1215", "1054"], 0),
      "1517",
      ["Sparked the Reformation.", "Match year."],
    ),
    q1(
      "kccre-f4-x1-03",
      "standard",
      "Name two causes of the Reformation.",
      text([
        "Corruption in the church — indulgences",
        "Desire for scripture in vernacular",
        "Printing press spread ideas",
        "Papal abuses",
        "Nationalism vs papal authority",
        "Humanist scholarship",
      ]),
      "Any two.",
      ["Multiple factors caused church reform.", "List causes."],
    ),
    q1(
      "kccre-f4-x1-04",
      "standard",
      "The Great Schism of 1054 split the church into:",
      mcq(
        [
          "Protestant and Catholic",
          "Eastern Orthodox and Roman Catholic",
          "Lutheran and Calvinist",
          "Anglican and Baptist",
        ],
        1,
      ),
      "Eastern Orthodox and Roman Catholic",
      ["East-West division over theology and authority.", "Match split."],
    ),
    q1(
      "kccre-f4-x1-05",
      "standard",
      "William Carey is known for:",
      mcq(
        [
          "Starting the Reformation",
          "Modern missions — especially to India",
          "Founding monasticism",
          "Leading crusades",
        ],
        1,
      ),
      "Modern missions — especially to India",
      ["'Father of modern missions'.", "Match missionary."],
    ),
  ],
});

const doctrine = makeConcept({
  slug: "doctrine-in-depth",
  title: "Christian doctrine in depth",
  summary:
    "Study core doctrines — Trinity, incarnation, atonement, resurrection and eschatology.",
  lesson: {
    objectives: [
      "Explain the Trinity and incarnation",
      "Describe atonement theories",
      "Outline resurrection and eschatology",
    ],
    explanation: [
      "Trinity: one God in three persons — Father, Son, Holy Spirit — co-equal, co-eternal, distinct yet one essence; not three gods (tritheism) nor one person in three modes (modalism); biblical basis — baptism formula (Matthew 28:19), Jesus' teachings, Holy Spirit's personhood (John 14-16). Incarnation: 'the Word became flesh' (John 1:14) — eternal Son took human nature — fully God and fully man; purpose — to reveal God, redeem humanity, defeat sin and death; virgin birth — conceived by Holy Spirit (Luke 1:35); sinless life — temptation overcome.",
      "Atonement: how Christ's death reconciles humanity to God. Theories: penal substitution — Christ bore punishment for sin (Isaiah 53 — 'wounded for our transgressions'); Christus Victor — Christ defeated sin, death, devil (Colossians 2:15); moral influence — Christ's love inspires repentance (Peter Abelard); ransom — Christ paid ransom to Satan (early view); satisfaction — honour restored to God (Anselm). All affirm cross as central — 'God demonstrates his own love: Christ died for us while we were still sinners' (Romans 5:8).",
      "Resurrection and eschatology: resurrection — Christ rose bodily third day — firstfruits of believers' resurrection (1 Corinthians 15); evidence — empty tomb, appearances, transformed disciples; significance — victory over death, justification, new creation. Eschatology: last things — second coming (parousia), judgment (books opened — Revelation 20), new heaven and earth, eternal life vs condemnation; intermediate state — soul/awaiting resurrection; millennium views — premillennial, amillennial, postmillennial; 'not yet' — kingdom already/not yet; hope — 'He will wipe every tear' (Revelation 21:4).",
    ],
    keyFacts: [
      { title: "Trinity", statement: "One God — three persons, co-equal." },
      {
        title: "Atonement",
        statement: "Christ's death reconciles humanity to God.",
      },
      {
        title: "Resurrection",
        statement: "Victory over death — basis of hope.",
      },
    ],
    workedExample: {
      problem: "What is penal substitution?",
      steps: [
        "Christ bore punishment for human sin.",
        "Justification through his sacrifice.",
      ],
      answer:
        "Penal substitution — Christ took the punishment deserved by sinners.",
    },
    commonMistakes: [
      "Confusing Trinity with three separate gods — one essence, three persons",
      "Thinking resurrection is only spiritual — bodily resurrection affirmed",
    ],
    realLifeLink:
      "Atonement doctrine shapes worship — 'Christ our Passover lamb has been sacrificed' (1 Cor 5:7).",
  },
  principles: [
    {
      kind: "definition",
      title: "Incarnation",
      statement: "God becoming human in Christ.",
    },
    {
      kind: "principle",
      title: "Resurrection",
      statement: "Christ's victory over death.",
    },
  ],
  questions: [
    q1(
      "kccre-f4-x1-06",
      "foundation",
      "The Trinity means:",
      mcq(
        [
          "Three separate gods",
          "One God in three persons — Father, Son, Holy Spirit",
          "One God in one person",
          "Three modes of one person",
        ],
        1,
      ),
      "One God in three persons — Father, Son, Holy Spirit",
      ["Co-equal, co-eternal, distinct persons.", "Match doctrine."],
    ),
    q1(
      "kccre-f4-x1-07",
      "foundation",
      "Penal substitution teaches:",
      mcq(
        [
          "Christ died as example only",
          "Christ bore punishment for human sin",
          "Christ paid Satan",
          "Christ inspired moral change only",
        ],
        1,
      ),
      "Christ bore punishment for human sin",
      ["Sinner's penalty paid by Christ.", "Match theory."],
    ),
    q1(
      "kccre-f4-x1-08",
      "standard",
      "Name two atonement theories.",
      text([
        "Penal substitution",
        "Christus Victor",
        "Moral influence",
        "Ransom",
        "Satisfaction",
      ]),
      "Any two.",
      ["Different ways to understand cross.", "List theories."],
    ),
    q1(
      "kccre-f4-x1-09",
      "standard",
      "The incarnation means:",
      mcq(
        [
          "God abandoned humanity",
          "God became human in Jesus Christ",
          "Jesus was only human",
          "God is only spirit",
        ],
        1,
      ),
      "God became human in Jesus Christ",
      ["Fully God and fully man.", "Match doctrine."],
    ),
    q1(
      "kccre-f4-x1-10",
      "standard",
      "Eschatology refers to:",
      mcq(
        [
          "Church history",
          "Last things — second coming, judgment, new creation",
          "Bible study",
          "Prayer life",
        ],
        1,
      ),
      "Last things — second coming, judgment, new creation",
      ["Study of end times.", "Match term."],
    ),
  ],
});

const christianEthics = makeConcept({
  slug: "christian-ethics-depth",
  title: "Christian ethics in depth",
  summary:
    "Study Christian ethical teaching — moral frameworks, social justice, and ethical decision-making.",
  lesson: {
    objectives: [
      "Explain Christian ethical frameworks",
      "Describe the church's role in social justice",
      "Apply ethical decision-making in Christian life",
    ],
    explanation: [
      "Christian ethics grounded in: God's character (holy, just, loving); Bible (Ten Commandments, Sermon on the Mount, apostolic teaching); Jesus' example (compassion, forgiveness, justice); Holy Spirit (guidance, fruit of the Spirit — Galatians 5:22-23); church tradition (creeds, councils); reason and conscience. Major themes: sanctity of life (from conception), marriage and family, honesty, stewardship of creation, love of neighbour, justice for poor and marginalised, forgiveness, peacemaking.",
      "Social justice in Christian teaching: Old Testament — prophets condemn injustice ('learn to do good; seek justice, correct oppression' — Isaiah 1:17); jubilee laws — debt release, land rest; New Testament — Jesus' mission 'to proclaim good news to the poor... liberty to captives' (Luke 4:18); early church — sharing possessions (Acts 4:32), care for widows/orphans; liberation theology — faith and justice linked (Latin America); church's role — relief (diaconia), development, advocacy (speak for voiceless), reconciliation (post-conflict); Kenya context — churches involved in peacebuilding after 2007/08 violence, HIV/AIDS response, refugee support, advocacy for marginalised.",
      "Ethical decision-making: prayer and scripture study; consider biblical principles; consult community/church leaders; weigh consequences; act with love and justice; review and learn. Dilemmas: abortion (sanctity of life vs mother's wellbeing — churches mostly oppose except rape/health exceptions debated); euthanasia (life is God's gift — generally opposed); war (just war theory — legitimate authority, just cause, last resort, proportionality, non-combatant immunity); sexuality (traditional view — marriage between man and woman; churches debate same-sex issues); wealth (stewardship vs greed — 'you cannot serve God and money' Matthew 6:24).",
    ],
    keyFacts: [
      {
        title: "Sources",
        statement: "Bible, Jesus' example, Holy Spirit, tradition.",
      },
      {
        title: "Social justice",
        statement: "Prophets, Jesus' mission, church advocacy.",
      },
      { title: "Fruit", statement: "Love, joy, peace, patience, kindness..." },
    ],
    workedExample: {
      problem: "How does Christianity view social justice?",
      steps: [
        "Prophets condemned oppression.",
        "Jesus' mission included liberating poor and captives.",
      ],
      answer:
        "Christianity mandates justice for poor and marginalised — integral to faith.",
    },
    commonMistakes: [
      "Thinking ethics is just rules — it's character and love",
      "Separating faith from justice — integral connection",
    ],
    realLifeLink:
      "Kenyan churches run schools, hospitals, orphanages — social ministry in action.",
  },
  principles: [
    {
      kind: "principle",
      title: "Sanctity of life",
      statement: "Human life sacred from conception.",
    },
    {
      kind: "principle",
      title: "Stewardship",
      statement: "Creation entrusted to human care.",
    },
  ],
  questions: [
    q1(
      "kccre-f4-x1-11",
      "foundation",
      "The fruit of the Spirit includes:",
      mcq(
        [
          "Wealth, power, fame",
          "Love, joy, peace, patience, kindness",
          "Pride, greed, envy",
          "Only peace and joy",
        ],
        1,
      ),
      "Love, joy, peace, patience, kindness",
      ["Galatians 5:22-23 — nine attributes.", "Match fruit."],
    ),
    q1(
      "kccre-f4-x1-12",
      "foundation",
      "Jesus' mission statement in Luke 4:18 includes:",
      mcq(
        [
          "Wealth for all",
          "Good news to poor, liberty to captives, sight to blind",
          "Political power",
          "Military victory",
        ],
        1,
      ),
      "Good news to poor, liberty to captives, sight to blind",
      ["Social justice central to ministry.", "Match mission."],
    ),
    q1(
      "kccre-f4-x1-13",
      "standard",
      "Name two sources of Christian ethics.",
      text([
        "The Bible",
        "Jesus' example",
        "Holy Spirit",
        "Church tradition",
        "Reason and conscience",
        "Creeds and councils",
      ]),
      "Any two.",
      ["Multiple sources inform Christian morality.", "List sources."],
    ),
    q1(
      "kccre-f4-x1-14",
      "standard",
      "The church's role in social justice includes:",
      mcq(
        [
          "Only preaching",
          "Relief, development, advocacy, reconciliation",
          "Only worship",
          "Only teaching",
        ],
        1,
      ),
      "Relief, development, advocacy, reconciliation",
      ["Holistic social ministry.", "Match roles."],
    ),
    q1(
      "kccre-f4-x1-15",
      "standard",
      "Just war theory includes:",
      mcq(
        [
          "Any war is justified",
          "Legitimate authority, just cause, last resort, proportionality",
          "No wars allowed",
          "Only defensive wars",
        ],
        1,
      ),
      "Legitimate authority, just cause, last resort, proportionality",
      ["Criteria for morally acceptable war.", "Match theory."],
    ),
  ],
});

const evangelism = makeConcept({
  slug: "evangelism-and-witness",
  title: "Evangelism and witness",
  summary:
    "Study Christian witness — evangelism methods, personal witness and the Great Commission.",
  lesson: {
    objectives: [
      "Explain the Great Commission",
      "Describe evangelism methods",
      "Apply personal witness in daily life",
    ],
    explanation: [
      "Great Commission: 'Go and make disciples of all nations, baptising them... teaching them to obey everything I have commanded you' (Matthew 28:19-20) — given after resurrection; 'you will be my witnesses in Jerusalem, Judea, Samaria, to ends of earth' (Acts 1:8); mandate — all believers, all nations, whole life; empowerment — 'you will receive power when the Holy Spirit comes' (Acts 1:8).",
      "Evangelism methods: personal witness — sharing faith through words and life; preaching — public proclamation of gospel; literature distribution — tracts, Bibles, books; radio/TV/internet — media evangelism; street evangelism — public witnessing; house-to-house visitation; campus ministries — student evangelism; crusades — mass evangelistic meetings; church planting — establishing new churches; service evangelism — meeting needs while sharing faith (Jesus healed and preached); cultural contextualisation — adapting message to culture without compromising truth.",
      "Personal witness: 'always be prepared to give an answer... with gentleness and respect' (1 Peter 3:15); lifestyle evangelism — 'let your light shine' (Matthew 5:16) — integrity, love, service attract; relationship building — trust before gospel; listening — understand people's questions and struggles; meeting needs — practical help opens doors; sharing testimony — personal story of God's work; discipleship — new believers need teaching and support; perseverance — not everyone responds immediately; Holy Spirit's role — He convicts and converts — 'not by might, nor by power, but by my Spirit' (Zechariah 4:6).",
    ],
    keyFacts: [
      {
        title: "Great Commission",
        statement: "Make disciples of all nations — Matthew 28.",
      },
      {
        title: "Methods",
        statement: "Witness, preaching, media, service, relationships.",
      },
      {
        title: "Personal",
        statement: "Gentleness, respect, lifestyle, testimony.",
      },
    ],
    workedExample: {
      problem: "What is lifestyle evangelism?",
      steps: [
        "Live out faith visibly — integrity, love, service.",
        "Attracts others through example.",
      ],
      answer:
        "Lifestyle evangelism — demonstrating Christ through daily conduct.",
    },
    commonMistakes: [
      "Thinking only preachers evangelise — all believers called",
      "Aggressive methods backfire — gentleness and respect required",
    ],
    realLifeLink:
      "Kenyan churches run youth ministries, campus fellowships, radio programmes — diverse evangelism.",
  },
  principles: [
    {
      kind: "principle",
      title: "Great Commission",
      statement: "All believers called to make disciples.",
    },
    {
      kind: "principle",
      title: "Gentle witness",
      statement: "Share with gentleness and respect.",
    },
  ],
  questions: [
    q1(
      "kccre-f4-x1-16",
      "foundation",
      "The Great Commission is found in:",
      mcq(["John 3", "Matthew 28", "Acts 2", "Romans 8"], 1),
      "Matthew 28",
      ["'Go and make disciples of all nations'.", "Match reference."],
    ),
    q1(
      "kccre-f4-x1-17",
      "foundation",
      "Acts 1:8 says believers will be witnesses:",
      mcq(
        [
          "Only in Jerusalem",
          "In Jerusalem, Judea, Samaria, to ends of earth",
          "Only to Jews",
          "Only in Africa",
        ],
        1,
      ),
      "In Jerusalem, Judea, Samaria, to ends of earth",
      ["Progression from local to global.", "Match verse."],
    ),
    q1(
      "kccre-f4-x1-18",
      "standard",
      "Name two evangelism methods.",
      text([
        "Personal witness",
        "Preaching",
        "Literature distribution",
        "Media evangelism",
        "Service evangelism",
        "Church planting",
        "Crusades",
      ]),
      "Any two.",
      ["Many methods reach different people.", "List methods."],
    ),
    q1(
      "kccre-f4-x1-19",
      "standard",
      "1 Peter 3:15 instructs believers to:",
      mcq(
        [
          "Argue aggressively",
          "Be prepared to give answer with gentleness and respect",
          "Avoid questions",
          "Force conversion",
        ],
        1,
      ),
      "Be prepared to give answer with gentleness and respect",
      ["Approach matters — not aggression.", "Match instruction."],
    ),
    q1(
      "kccre-f4-x1-20",
      "standard",
      "Lifestyle evangelism means:",
      mcq(
        [
          "Only preaching",
          "Demonstrating Christ through daily conduct",
          "Distributing tracts",
          "Building churches",
        ],
        1,
      ),
      "Demonstrating Christ through daily conduct",
      ["Life as witness — 'let your light shine'.", "Match term."],
    ),
  ],
});

export const kcseCreF4Extra: StrandSeed[] = [
  {
    slug: "extra-cre-f4",
    title: "Extra CRE F4",
    subStrands: [
      {
        slug: "church-history-depth",
        title: "Church history",
        description: "Early church, medieval, Reformation, missions.",
        concepts: [churchHistory],
      },
      {
        slug: "doctrine-depth",
        title: "Doctrine",
        description: "Trinity, incarnation, atonement, resurrection.",
        concepts: [doctrine],
      },
      {
        slug: "christian-ethics",
        title: "Christian ethics",
        description: "Frameworks, social justice, decision-making.",
        concepts: [christianEthics],
      },
      {
        slug: "evangelism-witness",
        title: "Evangelism",
        description: "Great Commission, methods, personal witness.",
        concepts: [evangelism],
      },
    ],
  },
];
