import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Christian Religious Education — expansion B.
 * Covers: life of Jesus detail, parables in depth, early church
 * growth and sacraments in practice. */

const lifeOfJesus = makeConcept({
  slug: "life-of-jesus-in-detail",
  title: "The life of Jesus in detail",
  summary:
    "Describe the key events of Jesus' life — birth, ministry, miracles, teaching, death and resurrection.",
  lesson: {
    objectives: [
      "Describe Jesus' birth and early life",
      "Describe his ministry, teachings and miracles",
      "Explain the significance of death and resurrection",
    ],
    explanation: [
      "Birth and early life: Jesus born in Bethlehem to Mary and Joseph — the Virgin Birth (Immanuel, 'God with us'), announced to shepherds, visited by wise men. Childhood: presentation at the temple, flight to Egypt (Herod's massacre), finding in the temple at age 12. Baptism by John the Baptist in the Jordan at age ~30 — the Trinity revealed (Father's voice, Son in water, Spirit as dove). Temptation in the wilderness — 40 days, resisting Satan's three temptations.",
      "Ministry (about 3 years): began in Galilee calling disciples (Peter, Andrew, James, John, etc.), performed miracles (water to wine at Cana, healing sick, raising Lazarus, calming storm, feeding 5000), taught crowds and disciples (Sermon on the Mount — Beatitudes, Lord's Prayer; parables — Good Samaritan, Prodigal Son, Sower), proclaimed the Kingdom of God, confronted religious leaders, cleansed the temple. Key events: transfiguration (Peter, James, John saw glory), triumphal entry into Jerusalem, Last Supper (institution of Eucharist), prayer in Gethsemane.",
      "Death and resurrection: arrested, tried by Sanhedrin and Pilate, crucified (death on cross — 'It is finished'), buried in Joseph of Arimathea's tomb. Rose on third day — resurrection appearances to Mary Magdalene, disciples on Emmaus road, Thomas, 500 people (1 Cor 15). Ascended to heaven 40 days later. Significance: atonement for sin, victory over death, foundation of Christian faith — 'if Christ has not been raised, your faith is futile' (1 Cor 15:17).",
    ],
    keyFacts: [
      {
        title: "Virgin birth",
        statement: "Born of Mary in Bethlehem — 'God with us'.",
      },
      {
        title: "Sermon on the Mount",
        statement: "Core ethical teaching — Beatitudes, Lord's Prayer.",
      },
      {
        title: "Resurrection",
        statement: "Rose on third day — foundation of faith.",
      },
    ],
    workedExample: {
      problem: "What was the significance of Jesus' baptism?",
      steps: [
        "Baptism by John in Jordan at ~30.",
        "Trinity revealed — Father, Son, Spirit.",
      ],
      answer:
        "Jesus' baptism marked the start of public ministry — the Trinity was revealed and he identified with sinners.",
    },
    commonMistakes: [
      "Thinking ministry lasted years — about 3 years",
      "Missing resurrection significance — core of Christian faith",
    ],
    realLifeLink:
      "The life of Jesus is the foundation of CRE — every doctrine traces back to his person and work.",
  },
  principles: [
    {
      kind: "principle",
      title: "Incarnation",
      statement: "God became human in Jesus Christ.",
    },
    {
      kind: "principle",
      title: "Resurrection",
      statement: "Christ's victory over death — foundation of faith.",
    },
  ],
  questions: [
    q1(
      "kccre-f2-x1-01",
      "foundation",
      "Jesus was born in:",
      mcq(["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], 1),
      "Bethlehem",
      ["Fulfilled prophecy — born in Bethlehem.", "Match place."],
    ),
    q1(
      "kccre-f2-x1-02",
      "foundation",
      "Jesus was baptised by:",
      mcq(["Peter", "John the Baptist", "Paul", "Nicodemus"], 1),
      "John the Baptist",
      ["Baptised in the Jordan by John.", "Match person."],
    ),
    q1(
      "kccre-f2-x1-03",
      "standard",
      "State two teachings of the Sermon on the Mount.",
      text([
        "The Beatitudes",
        "The Lord's Prayer",
        "Love your enemies",
        "Salt and light",
        "Do not worry",
        "Seek first the kingdom",
      ]),
      "Any two.",
      ["Sermon contains core ethical teachings.", "List teachings."],
    ),
    q1(
      "kccre-f2-x1-04",
      "standard",
      "The resurrection means:",
      mcq(
        [
          "Jesus never died",
          "Jesus rose from the dead on the third day",
          "Jesus ascended immediately",
          "The tomb was empty by accident",
        ],
        1,
      ),
      "Jesus rose from the dead on the third day",
      ["Resurrection = victory over death.", "Match event."],
    ),
    q1(
      "kccre-f2-x1-05",
      "standard",
      "The Last Supper was significant because:",
      mcq(
        [
          "It was a farewell party",
          "Jesus instituted the Eucharist — 'do this in remembrance of me'",
          "The disciples were arrested",
          "Jesus predicted the end times",
        ],
        1,
      ),
      "Jesus instituted the Eucharist — 'do this in remembrance of me'",
      ["Last Supper founded the communion sacrament.", "Match event."],
    ),
  ],
});

const parables = makeConcept({
  slug: "parables-in-depth",
  title: "Parables in depth",
  summary:
    "Analyse the major parables of Jesus — Good Samaritan, Prodigal Son, Sower, Workers in the Vineyard — and their lessons.",
  lesson: {
    objectives: [
      "Identify major parables and their characters",
      "Explain the lesson of each parable",
      "Apply parable teachings today",
    ],
    explanation: [
      "Parables are stories with spiritual lessons — Jesus taught in parables to reveal truth to those with ears to hear while concealing it from the hard-hearted. The Good Samaritan (Luke 10): a man beaten and left for dead; priest and Levite pass by; a Samaritan (despised outsider) helps him. Lesson: 'Go and do likewise' — love neighbour regardless of ethnicity/religion; true neighbourliness is action, not words.",
      "The Prodigal Son (Luke 15): younger son demands inheritance, wastes it in 'distant country', returns home expecting slavery — father runs to embrace him, kills fatted calf. Elder brother resents. Lessons: God's lavish forgiveness (father represents God), repentance welcomed, jealousy condemned, God rejoices over repentant sinners. Other parables: Sower (soils = responses to gospel), Workers in the Vineyard (God's grace equal — not earned), Lost Sheep and Coin (God seeks the lost), Mustard Seed (Kingdom grows from small beginnings), Yeast (Kingdom permeates society), Talents (use your gifts faithfully), Pharisee and Tax Collector (humility vs self-righteousness).",
    ],
    keyFacts: [
      {
        title: "Good Samaritan",
        statement: "Love neighbour across ethnic/religious barriers.",
      },
      {
        title: "Prodigal Son",
        statement: "God's lavish forgiveness of repentant sinners.",
      },
      {
        title: "Sower",
        statement: "Responses to the gospel — soils as hearts.",
      },
    ],
    workedExample: {
      problem: "What lesson does the Good Samaritan teach?",
      steps: [
        "Outsider (Samaritan) helps where religious leaders failed.",
        "True neighbour = anyone in need.",
      ],
      answer:
        "Good Samaritan teaches neighbourly love transcends ethnicity — helping whoever is in need.",
    },
    commonMistakes: [
      "Thinking parables are simple stories — each has layered meaning",
      "Missing the 'go and do likewise' application",
    ],
    realLifeLink:
      "The Good Samaritan inspires Kenyan Christians to help strangers — 'who is my neighbour?' answered by action.",
  },
  principles: [
    {
      kind: "principle",
      title: "Parable",
      statement: "Story teaching spiritual truth through everyday images.",
    },
    {
      kind: "principle",
      title: "Forgiveness",
      statement: "God forgives repentant sinners lavishly — Prodigal Son.",
    },
  ],
  questions: [
    q1(
      "kccre-f2-x1-06",
      "foundation",
      "The Good Samaritan teaches:",
      mcq(
        [
          "Keep to your own people",
          "Love neighbour regardless of ethnicity",
          "Help only the rich",
          "Avoid strangers",
        ],
        1,
      ),
      "Love neighbour regardless of ethnicity",
      [
        "Samaritan — despised outsider — modelled true neighbourliness.",
        "Match lesson.",
      ],
    ),
    q1(
      "kccre-f2-x1-07",
      "foundation",
      "The Prodigal Son represents:",
      mcq(
        [
          "A farmer",
          "God's forgiveness of repentant sinners",
          "A king",
          "A disciple",
        ],
        1,
      ),
      "God's forgiveness of repentant sinners",
      ["Father in parable = God welcoming the lost.", "Match character."],
    ),
    q1(
      "kccre-f2-x1-08",
      "standard",
      "State the lesson of the Sower parable.",
      text([
        "Different soils = different responses to the gospel",
        "Some hear and bear fruit, others don't",
        "The seed is the word of God",
        "Farmers must plant carefully",
      ]),
      "Any two.",
      ["Soils represent hearts' response to teaching.", "State lesson."],
    ),
    q1(
      "kccre-f2-x1-09",
      "standard",
      "Who did the good deed in the Good Samaritan?",
      mcq(["The priest", "The Levite", "The Samaritan", "The innkeeper"], 2),
      "The Samaritan",
      ["The despised outsider proved neighbourly love.", "Match character."],
    ),
    q1(
      "kccre-f2-x1-10",
      "standard",
      "Parables were used by Jesus to:",
      mcq(
        [
          "Entertain crowds",
          "Reveal truth to receptive hearts while concealing from the hard-hearted",
          "Avoid teaching",
          "Confuse the disciples",
        ],
        1,
      ),
      "Reveal truth to receptive hearts while concealing from the hard-hearted",
      ["Parables filter hearers — Matthew 13:10-17.", "Match purpose."],
    ),
  ],
});

const earlyChurch = makeConcept({
  slug: "early-church-in-detail",
  title: "The early church in detail",
  summary:
    "Describe the growth of the early church — Pentecost, church structure, persecution and spread.",
  lesson: {
    objectives: [
      "Describe the events of Pentecost",
      "Explain early church organisation",
      "Describe persecution and missionary spread",
    ],
    explanation: [
      "Pentecost (Acts 2): 50 days after resurrection, Holy Spirit came as wind and tongues of fire — disciples spoke in languages, Peter preached, 3000 converted. This launched the church age — the Spirit empowers witness 'to the ends of the earth.' The church began as Jewish believers in Jerusalem, then spread through Judea, Samaria, and to Gentiles.",
      "Church organisation: apostles led (Peter, James, John), deacons appointed for practical service (Acts 6 — Stephen first deacon, later first martyr). Later epistles describe elders/overseers (presbuteroi/episkopoi) and deacons. Practices: teaching, fellowship (koinonia), breaking of bread (Eucharist), prayer (Acts 2:42). Community of goods — shared possessions, daily meals, miraculous signs. Leadership model: servant leadership — 'whoever would be great must be servant.'",
      "Persecution and spread: Stephen's martyrdom triggered scattering — believers spread to Antioch, Cyprus, Asia Minor, Greece, Rome. Saul's conversion on Damascus road — became Paul, greatest missionary (3 journeys, ~13 epistles). Nero's persecution (64 AD — Rome fire blamed on Christians). Despite persecution, church grew exponentially — by 300 AD Christianity was dominant. The early church's bold witness under fire is model for believers today.",
    ],
    keyFacts: [
      {
        title: "Pentecost",
        statement: "Spirit came — 3000 converted, church launched.",
      },
      {
        title: "Acts 2:42",
        statement: "Teaching, fellowship, breaking bread, prayer.",
      },
      {
        title: "Paul",
        statement: "Converted on Damascus road — missionary to Gentiles.",
      },
    ],
    workedExample: {
      problem: "What happened at Pentecost?",
      steps: [
        "Holy Spirit came as wind and fire.",
        "Disciples spoke in tongues; 3000 converted.",
      ],
      answer:
        "Pentecost: Spirit empowered disciples — Peter preached, 3000 converted, church age began.",
    },
    commonMistakes: [
      "Thinking church started at Pentecost only — disciples existed before",
      "Confusing apostles and deacons — different roles",
    ],
    realLifeLink:
      "Kenyan churches follow Acts model — teaching, fellowship, breaking bread, prayer.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pentecost",
      statement: "Outpouring of Holy Spirit — birth of the church.",
    },
    {
      kind: "principle",
      title: "Servant leadership",
      statement: "Greatness = serving others (Mark 10:43-45).",
    },
  ],
  questions: [
    q1(
      "kccre-f2-x1-11",
      "foundation",
      "Pentecost occurred:",
      mcq(
        [
          "At Jesus' birth",
          "50 days after the resurrection",
          "At the crucifixion",
          "During the exile",
        ],
        1,
      ),
      "50 days after the resurrection",
      ["Acts 2 — Spirit poured out 50 days post-resurrection.", "Match event."],
    ),
    q1(
      "kccre-f2-x1-12",
      "foundation",
      "About how many were converted on Pentecost?",
      mcq(["120", "500", "3000", "12000"], 2),
      "3000",
      ["Peter's sermon — 3000 added.", "Match number."],
    ),
    q1(
      "kccre-f2-x1-13",
      "standard",
      "Acts 2:42 describes church practices — name two.",
      text([
        "Teaching",
        "Fellowship",
        "Breaking of bread",
        "Prayer",
        "Sharing possessions",
        "Daily meals",
      ]),
      "Any two.",
      ["Teaching, fellowship, breaking bread, prayer.", "List practices."],
    ),
    q1(
      "kccre-f2-x1-14",
      "standard",
      "Paul was converted:",
      mcq(["In Jerusalem", "On the Damascus road", "In Antioch", "In Rome"], 1),
      "On the Damascus road",
      ["Saul → Paul, blinding vision on Damascus road.", "Match event."],
    ),
    q1(
      "kccre-f2-x1-15",
      "standard",
      "Deacons in the early church were responsible for:",
      mcq(
        [
          "Preaching only",
          "Practical service — distributing food to widows",
          "Baptising only",
          "Writing scripture",
        ],
        1,
      ),
      "Practical service — distributing food to widows",
      ["Acts 6 — deacons serve practical needs.", "Match role."],
    ),
  ],
});

const sacramentsPractice = makeConcept({
  slug: "sacraments-in-practice",
  title: "Sacraments in practice",
  summary:
    "Describe how sacraments are celebrated and their role in Christian worship and community life.",
  lesson: {
    objectives: [
      "Describe celebration of Baptism and Eucharist",
      "Explain sacramental preparation",
      "Describe sacraments' role in community",
    ],
    explanation: [
      "Baptism celebration: candidates (or parents/godparents for infants) renounce sin and confess faith; water is applied (immersion, pouring or sprinkling); in Anglican/Catholic tradition confirmation follows later. Preparation: baptism classes teaching meaning, godparents chosen to support faith journey, church community witnesses the rite. Significance: initiation — 'born of water and Spirit' (John 3:5), adoption into God's family, union with Christ's death and resurrection.",
      "Eucharist celebration: gathering, readings, sermon, offertory, consecration (words of institution — 'this is my body/blood'), communion distribution, dismissal. Preparation: self-examination ('let a person examine himself'), reconciliation of broken relationships, fasting (traditional), wearing appropriate dress, arriving on time. Significance: Christ's real presence (understandings vary — transubstantiation, consubstantiation, memorial), thanksgiving (eucharistia = thanksgiving), unity of church, forgiveness of venial sins (Catholic view).",
      "Sacraments shape community: baptism welcomes new members; confirmation strengthens youth; Eucharist nourishes regularly; reconciliation heals broken relationships; anointing comforts the sick; holy orders serves the community; matrimony unites families. They mark life's transitions — birth, coming of age, marriage, illness, death — weaving individuals into the body of Christ. Sacraments are not magic — they require faith and participation to be effective.",
    ],
    keyFacts: [
      {
        title: "Baptism",
        statement: "Initiation — renouncing sin, confessing faith.",
      },
      {
        title: "Eucharist",
        statement: "Thanksgiving meal — Christ's presence, church unity.",
      },
      {
        title: "Preparation",
        statement: "Classes, godparents, self-examination required.",
      },
    ],
    workedExample: {
      problem: "What preparation is needed for the Eucharist?",
      steps: [
        "Self-examination and reconciliation.",
        "Appropriate disposition — reverence and faith.",
      ],
      answer:
        "Eucharist preparation: self-examination, reconciliation, reverent disposition — 'examine yourself before eating.'",
    },
    commonMistakes: [
      "Thinking sacraments are automatic — require faith and preparation",
      "Treating them as private rituals — they build community",
    ],
    realLifeLink:
      "Kenyan churches hold baptism classes and confirmation programmes — sacraments mark believers' journeys.",
  },
  principles: [
    {
      kind: "principle",
      title: "Sacramental economy",
      statement: "Sacraments sanctify life transitions and build community.",
    },
    {
      kind: "principle",
      title: "Worthiness",
      statement: "Sacraments require faith and proper disposition.",
    },
  ],
  questions: [
    q1(
      "kccre-f2-x1-16",
      "foundation",
      "Baptism candidates or sponsors must:",
      mcq(
        [
          "Pay a fee",
          "Renounce sin and confess faith",
          "Be adults only",
          "Recite prayers",
        ],
        1,
      ),
      "Renounce sin and confess faith",
      [
        "Preparation involves renouncing sin, confessing faith.",
        "Match requirement.",
      ],
    ),
    q1(
      "kccre-f2-x1-17",
      "foundation",
      "The word 'eucharist' means:",
      mcq(["Sacrifice", "Thanksgiving", "Communion", "Baptism"], 1),
      "Thanksgiving",
      ["Eucharistia = thanksgiving.", "Match meaning."],
    ),
    q1(
      "kccre-f2-x1-18",
      "standard",
      "State two ways to prepare for the Eucharist.",
      text([
        "Self-examination",
        "Reconciliation of relationships",
        "Fasting",
        "Faith and reverence",
        "Arriving on time",
        "Wearing appropriate dress",
      ]),
      "Any two.",
      ["Preparation is spiritual and practical.", "List preparations."],
    ),
    q1(
      "kccre-f2-x1-19",
      "standard",
      "Confirmation is:",
      mcq(
        [
          "A second baptism",
          "Strengthening of the baptized with the Holy Spirit",
          "A wedding rite",
          "A funeral rite",
        ],
        1,
      ),
      "Strengthening of the baptized with the Holy Spirit",
      [
        "Confirmation seals baptismal grace with the Spirit.",
        "Match sacrament.",
      ],
    ),
    q1(
      "kccre-f2-x1-20",
      "standard",
      "Sacraments require:",
      mcq(
        [
          "Nothing — they are automatic",
          "Faith and proper disposition to be effective",
          "Only money",
          "Only church attendance",
        ],
        1,
      ),
      "Faith and proper disposition to be effective",
      [
        "Sacraments are not ex opere operato alone — faith matters.",
        "Match condition.",
      ],
    ),
  ],
});

export const kcseCreF2Extra: StrandSeed[] = [
  {
    slug: "extra-cre-f2",
    title: "Extra CRE F2",
    subStrands: [
      {
        slug: "life-of-jesus",
        title: "Life of Jesus",
        description:
          "Birth, ministry, miracles, teaching, death and resurrection.",
        concepts: [lifeOfJesus],
      },
      {
        slug: "parables",
        title: "Parables",
        description: "Good Samaritan, Prodigal Son, Sower and other parables.",
        concepts: [parables],
      },
      {
        slug: "early-church",
        title: "Early church",
        description: "Pentecost, organisation, persecution and spread.",
        concepts: [earlyChurch],
      },
      {
        slug: "sacraments",
        title: "Sacraments in practice",
        description: "Celebration, preparation and community role.",
        concepts: [sacramentsPractice],
      },
    ],
  },
];
