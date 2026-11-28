import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Christian Religious Education — expansion B.
 * Covers: doctrine detail (Trinity, Christology, Holy Spirit),
 * worship and liturgy, and Christian ethics in practice. */

const trinity = makeConcept({
  slug: "the-trinity-doctrine",
  title: "The Trinity doctrine",
  summary:
    "Explain the doctrine of the Trinity — one God in three persons — and its biblical basis.",
  lesson: {
    objectives: [
      "State the doctrine of the Trinity",
      "Describe the persons of the Trinity",
      "Explain biblical evidence for the Trinity",
    ],
    explanation: [
      "The Trinity is Christianity's central doctrine — one God existing as three distinct persons: Father, Son and Holy Spirit. Each person is fully God; together they are one God (not three gods — modalism/polytheism rejected; not one person in three modes — Arianism/Sabellianism rejected). The doctrine is a mystery — finite minds cannot fully comprehend God's nature — but revealed in Scripture and formalised at councils (Nicaea 325 AD, Constantinople 381 AD).",
      "The Father is God the Creator — source of all being, sovereign over creation, who sent the Son for salvation. The Son (Jesus Christ) is fully God and fully man — eternal, begotten not made (Nicene Creed), incarnate in Jesus, crucified and risen — mediator between God and humanity. The Holy Spirit is fully God — proceeded from the Father (and Son in Western tradition), active in creation, inspiring Scripture, convicting of sin, regenerating believers, empowering the church, distributing gifts (1 Cor 12). Each person has distinct roles yet shares one divine essence.",
      "Biblical evidence: baptism of Jesus — Father speaks ('This is my beloved Son'), Son in water, Spirit descends as dove (Matt 3:16-17); Great Commission — 'baptise in the name of the Father, Son and Holy Spirit' (Matt 28:19); Paul — 'grace of the Lord Jesus Christ, love of God, fellowship of the Holy Spirit' (2 Cor 13:14); John — 'In the beginning was the Word... and the Word was God' (John 1:1). Practical significance: Trinity shapes worship (prayers to Father, through Son, in Spirit), salvation (Father's plan, Son's work, Spirit's application) and church life (diverse gifts from one Spirit).",
    ],
    keyFacts: [
      { title: "Trinity", statement: "One God — Father, Son, Holy Spirit." },
      { title: "Nicaea 325", statement: "Council formalising the doctrine." },
      {
        title: "Distinct roles",
        statement: "Father creates, Son redeems, Spirit sanctifies.",
      },
    ],
    workedExample: {
      problem: "Is the Trinity three gods?",
      steps: [
        "One God in essence — not three gods.",
        "Three persons sharing one divine nature.",
      ],
      answer:
        "No — Trinity = one God existing as three distinct persons, not three separate gods.",
    },
    commonMistakes: [
      "Thinking Trinity = three gods — it's one God in three persons",
      "Believing it's a complete mystery with no basis — Scripture reveals it",
    ],
    realLifeLink:
      "Kenyan churches pray 'in the name of the Father, Son and Holy Spirit' — Trinity shapes worship.",
  },
  principles: [
    {
      kind: "definition",
      title: "Trinity",
      statement: "One God existing as three persons — Father, Son, Spirit.",
    },
    {
      kind: "principle",
      title: "Homoousios",
      statement: "Son is of same substance as Father — fully divine.",
    },
  ],
  questions: [
    q1(
      "kccre-f3-x1-01",
      "foundation",
      "The Trinity means:",
      mcq(
        [
          "Three gods",
          "One God in three persons",
          "One person in three modes",
          "Two gods and one spirit",
        ],
        1,
      ),
      "One God in three persons",
      ["Father, Son, Spirit — one divine essence.", "Match doctrine."],
    ),
    q1(
      "kccre-f3-x1-02",
      "foundation",
      "The Nicaea council met in:",
      mcq(["1054", "325 AD", "1517", "1962"], 1),
      "325 AD",
      ["Nicaea formalised Trinitarian doctrine.", "Match date."],
    ),
    q1(
      "kccre-f3-x1-03",
      "standard",
      "Name the three persons of the Trinity and their roles.",
      text([
        "Father — Creator",
        "Son — Redeemer/Saviour",
        "Holy Spirit — Sanctifier/Comforter",
        "Father — Judge only",
        "Son — Prophet only",
        "Spirit — created being",
      ]),
      "Any three correct pairings.",
      [
        "Father creates, Son redeems, Spirit sanctifies.",
        "List persons/roles.",
      ],
    ),
    q1(
      "kccre-f3-x1-04",
      "standard",
      "Which is NOT part of Trinity doctrine?",
      mcq(
        ["Father is God", "Son is God", "Spirit is God", "Three separate gods"],
        3,
      ),
      "Three separate gods",
      ["Trinity = one God, not three gods.", "Match error."],
    ),
    q1(
      "kccre-f3-x1-05",
      "standard",
      "The Great Commission mentions the Trinity in:",
      mcq(["Mark 1:1", "Matthew 28:19", "John 3:16", "Acts 2:1"], 1),
      "Matthew 28:19",
      ["'Baptise in name of Father, Son, Spirit.'", "Match verse."],
    ),
  ],
});

const christology = makeConcept({
  slug: "christology-doctrine",
  title: "Christology — doctrine of Christ",
  summary:
    "Describe the nature and work of Christ — incarnation, atonement, resurrection and his roles.",
  lesson: {
    objectives: [
      "Describe Christ's divine and human natures",
      "Explain the atonement",
      "Describe Christ's offices — prophet, priest, king",
    ],
    explanation: [
      "Christology studies who Jesus is and what he did. Two natures: fully divine (eternal, omnipotent, omniscient, creator) and fully human (born of Mary, grew, hungered, died). Hypostatic union — two natures united in one person without confusion, change, division, or separation (Chalcedon 451 AD). Incarnation — 'the Word became flesh' (John 1:14) — God took human nature while remaining fully God.",
      "Work of Christ: incarnation (God became man), sinless life (tempted yet without sin), atonement (death on cross — 'Christ died for our sins' — satisfying God's justice, propitiation, reconciliation — 2 Cor 5:19), resurrection (victory over death — firstfruits of resurrection), ascension (exalted at God's right hand), intercession (prays for believers — Heb 7:25), and second coming (will return in glory). Atonement theories: penal substitution (Christ bore punishment), Christus Victor (defeated sin/death), moral influence (example of love), recapitulation (summed up humanity in himself).",
      "Christ's offices (munus triplex): Prophet (reveals God's will — ultimate revelation), Priest (mediates between God and humanity — offers sacrifice of himself, intercedes), King (rules over church and creation — reigns now, will return as judge). Titles: Christ/Messiah (anointed one), Son of God, Lord, Saviour, Immanuel. Christology matters because salvation depends on who Christ is — if he's not fully God, his sacrifice lacks infinite value; if not fully human, he couldn't represent humanity.",
    ],
    keyFacts: [
      {
        title: "Hypostatic union",
        statement: "Two natures in one person — divine and human.",
      },
      {
        title: "Atonement",
        statement: "Christ's death reconciles humanity to God.",
      },
      { title: "Three offices", statement: "Prophet, Priest, King." },
    ],
    workedExample: {
      problem: "Why must Christ be fully God AND fully human?",
      steps: [
        "Fully God — sacrifice has infinite value.",
        "Fully human — represents humanity.",
      ],
      answer:
        "Both natures needed — divine for infinite atonement, human to represent and redeem humanity.",
    },
    commonMistakes: [
      "Thinking Christ was only divine or only human — both fully",
      "Believing atonement is only example — it's substitutionary",
    ],
    realLifeLink:
      "Kenyan Christians worship Christ as fully God and fully man — core of CRE doctrine.",
  },
  principles: [
    {
      kind: "definition",
      title: "Incarnation",
      statement: "God becoming human in Jesus Christ.",
    },
    {
      kind: "definition",
      title: "Atonement",
      statement: "Christ's death reconciling humanity to God.",
    },
  ],
  questions: [
    q1(
      "kccre-f3-x1-06",
      "foundation",
      "Hypostatic union means:",
      mcq(
        [
          "Three persons in one",
          "Two natures in one person",
          "God became only human",
          "Christ was only divine",
        ],
        1,
      ),
      "Two natures in one person",
      ["Divine + human in one person.", "Match doctrine."],
    ),
    q1(
      "kccre-f3-x1-07",
      "foundation",
      "The Chalcedon definition was in:",
      mcq(["325 AD", "451 AD", "1054 AD", "1517 AD"], 1),
      "451 AD",
      ["Chalcedon defined Christ's two natures.", "Match date."],
    ),
    q1(
      "kccre-f3-x1-08",
      "standard",
      "State Christ's three offices.",
      text([
        "Prophet",
        "Priest",
        "King",
        "Judge only",
        "Teacher only",
        "Soldier",
      ]),
      "Prophet, Priest, King.",
      ["Munus triplex — three offices.", "List offices."],
    ),
    q1(
      "kccre-f3-x1-09",
      "standard",
      "Penal substitution means:",
      mcq(
        [
          "Christ set an example",
          "Christ bore the punishment for sin",
          "Christ only taught",
          "Christ only healed",
        ],
        1,
      ),
      "Christ bore the punishment for sin",
      ["Substitutionary atonement — bore our penalty.", "Match theory."],
    ),
    q1(
      "kccre-f3-x1-10",
      "standard",
      "Why must Christ be fully human?",
      text([
        "To represent humanity",
        "To experience temptation and death",
        "To sympathise with human weakness",
        "To be born of a woman",
        "To fulfil prophecy",
        "To redeem humans",
      ]),
      "Any two.",
      ["Humanity needed for representation and redemption.", "List reasons."],
    ),
  ],
});

const holySpirit = makeConcept({
  slug: "holy-spirit-doctrine",
  title: "The Holy Spirit",
  summary:
    "Describe the person and work of the Holy Spirit — deity, gifts, fruit and baptism.",
  lesson: {
    objectives: [
      "Prove the Holy Spirit is a person and God",
      "Describe the Spirit's work in believers",
      "Explain spiritual gifts and fruit",
    ],
    explanation: [
      "The Holy Spirit is the third person of the Trinity — fully God (divine attributes: eternal, omnipresent, omniscient, omnipotent — Acts 5:3-4 'you have lied to the Holy Spirit... to God'). Not an impersonal force or 'it' — personal pronouns used (he, him — John 16:13-14), capable of being grieved (Eph 4:30), lied to (Acts 5), blasphemed (Matt 12:31). Spirit proceeds from Father (and Son — Western filioque), sent to convict, regenerate, empower.",
      "Work of the Spirit: creation (Gen 1:2 — 'Spirit hovered'), inspiration of Scripture (2 Tim 3:16 — 'all Scripture is God-breathed'), conviction of sin (John 16:8), regeneration/new birth (John 3:5-8 — born of Spirit), indwelling believers (1 Cor 6:19 — temple of Spirit), sanctification (progressive holiness — 2 Thess 2:13), teaching/leading (John 14:26 — 'teacher'), empowering for witness (Acts 1:8 — 'power from on high'). Baptism of the Holy Spirit — empowering for ministry (Acts 2 Pentecost), distinct from water baptism; different traditions understand it variously (Pentecostal — subsequent to salvation with tongues; others — at conversion).",
      "Gifts of the Spirit (1 Cor 12): revelation gifts — word of wisdom, word of knowledge, discerning spirits; power gifts — faith, healings, miracles; utterance gifts — tongues, interpretation, prophecy. Gifts distributed for common good — not for personal glory. Fruit of the Spirit (Gal 5:22-23): love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control — character produced by Spirit's work, contrasted with 'works of flesh' (Gal 5:19-21). Spirit-filled living = bearing fruit, not just gifts.",
    ],
    keyFacts: [
      {
        title: "Holy Spirit",
        statement: "Third person of Trinity — fully God.",
      },
      {
        title: "Baptism of Spirit",
        statement: "Empowering for ministry — Acts 2.",
      },
      {
        title: "Fruit",
        statement: "Love, joy, peace... — character, not just gifts.",
      },
    ],
    workedExample: {
      problem: "Is the Holy Spirit a person or force?",
      steps: [
        "Personal pronouns used — he/him.",
        "Can be grieved, lied to, blasphemed.",
      ],
      answer:
        "Person — not impersonal force; fully God with personal attributes.",
    },
    commonMistakes: [
      "Calling Spirit 'it' — personal pronouns used",
      "Confusing gifts with fruit — gifts serve others, fruit is character",
    ],
    realLifeLink:
      "Kenyan Pentecostal churches emphasise Spirit baptism — gifts and fruit both valued.",
  },
  principles: [
    {
      kind: "definition",
      title: "Holy Spirit",
      statement: "Third person of Trinity — fully divine, personal.",
    },
    {
      kind: "principle",
      title: "Fruit vs gifts",
      statement: "Gifts serve ministry; fruit shows character.",
    },
  ],
  questions: [
    q1(
      "kccre-f3-x1-11",
      "foundation",
      "The Holy Spirit is:",
      mcq(
        [
          "An impersonal force",
          "Third person of the Trinity — fully God",
          "An angel",
          "Created being",
        ],
        1,
      ),
      "Third person of the Trinity — fully God",
      ["Spirit is divine person, not force.", "Match doctrine."],
    ),
    q1(
      "kccre-f3-x1-12",
      "foundation",
      "The Spirit's role in regeneration is:",
      mcq(
        [
          "Creating universe",
          "Giving new birth to believers",
          "Writing Scripture only",
          "Performing miracles only",
        ],
        1,
      ),
      "Giving new birth to believers",
      ["Born of Spirit — John 3:5-8.", "Match role."],
    ),
    q1(
      "kccre-f3-x1-13",
      "standard",
      "Name three fruit of the Spirit.",
      text([
        "Love",
        "Joy",
        "Peace",
        "Patience",
        "Kindness",
        "Goodness",
        "Faithfulness",
        "Gentleness",
        "Self-control",
      ]),
      "Any three.",
      ["Gal 5:22-23 — character fruits.", "List three."],
    ),
    q1(
      "kccre-f3-x1-14",
      "standard",
      "Spiritual gifts are given:",
      mcq(
        [
          "For personal glory",
          "For the common good of the church",
          "Only to pastors",
          "For sale",
        ],
        1,
      ),
      "For the common good of the church",
      ["1 Cor 12 — gifts for edification.", "Match purpose."],
    ),
    q1(
      "kccre-f3-x1-15",
      "standard",
      "The baptism of the Holy Spirit refers to:",
      mcq(
        [
          "Water baptism",
          "Empowering for ministry — Acts 2 Pentecost",
          "Infant baptism",
          "Baptism by fire only",
        ],
        1,
      ),
      "Empowering for ministry — Acts 2 Pentecost",
      ["Spirit baptism empowers witnesses.", "Match term."],
    ),
  ],
});

const worship = makeConcept({
  slug: "worship-and-liturgy",
  title: "Worship and liturgy",
  summary:
    "Describe Christian worship — elements, liturgy, sacraments in worship and worship styles.",
  lesson: {
    objectives: [
      "Define worship and its elements",
      "Describe liturgical worship structure",
      "Compare worship styles",
    ],
    explanation: [
      "Worship is the response to God's worth — honouring, adoring, serving God. Elements: praise (songs, hymns, thanksgiving), prayer (adoration, confession, thanksgiving, supplication — ACTS model), Scripture reading (God's word central — 'faith comes by hearing'), preaching/teaching (applying word), sacraments (visible grace — Baptism, Eucharist), offering (giving back to God), and fellowship (community — 'where two or three gather'). Worship is both vertical (to God) and horizontal (community).",
      "Liturgical worship follows set order — traditional churches (Catholic, Anglican, Orthodox) use lectionary (fixed readings) and liturgy (set prayers/service structure): gathering (praises, confession), word (readings, sermon, creed), table (eucharist), dismissal (blessing, sending). Benefits: continuity with historic church, ensures balanced diet of Scripture/sacrament, unites diverse congregation, forms worshippers through repetition. Non-liturgical churches (many Pentecostal, Baptist) use freer formats — praise, sermon, altar call, announcements.",
      "Worship styles vary: traditional (hymns, organ, formal liturgy), contemporary (praise bands, drums, projected lyrics), blended (mix of both). 'High church' (formal, sacramental emphasis — Catholic, Orthodox) vs 'low church' (simple, preaching emphasis — Baptist, some Pentecostal). Worship 'in spirit and truth' (John 4:24) — not form but heart matters. Corporate worship builds community and forms faith — 'where two or three are gathered' (Matt 18:20). Individual worship (personal devotions, prayer) complements corporate.",
    ],
    keyFacts: [
      {
        title: "Worship elements",
        statement:
          "Praise, prayer, Scripture, preaching, sacraments, offering.",
      },
      {
        title: "Liturgy",
        statement: "Set order of worship — historic structure.",
      },
      {
        title: "High vs low church",
        statement: "Formal/sacramental vs simple/preaching emphasis.",
      },
    ],
    workedExample: {
      problem: "What is liturgical worship?",
      steps: [
        "Set order — gathering, word, table, dismissal.",
        "Uses historic prayers and readings.",
      ],
      answer:
        "Liturgical worship follows established order ensuring balanced Scripture and sacrament focus.",
    },
    commonMistakes: [
      "Thinking worship style determines validity — heart matters",
      "Confusing liturgy with ritualism — liturgy can be meaningful",
    ],
    realLifeLink:
      "Kenyan churches range from liturgical (Anglican, Catholic) to contemporary (Pentecostal) — diverse worship.",
  },
  principles: [
    {
      kind: "definition",
      title: "Worship",
      statement: "Response to God's worth — honouring and serving.",
    },
    {
      kind: "definition",
      title: "Liturgy",
      statement: "Set order and form of corporate worship.",
    },
  ],
  questions: [
    q1(
      "kccre-f3-x1-16",
      "foundation",
      "Worship is:",
      mcq(
        [
          "Only singing",
          "Response to God's worth — honouring and serving",
          "Only church attendance",
          "Only prayer",
        ],
        1,
      ),
      "Response to God's worth — honouring and serving",
      ["Worship = whole-life response to God.", "Match definition."],
    ),
    q1(
      "kccre-f3-x1-17",
      "foundation",
      "Liturgy refers to:",
      mcq(
        [
          "Free-form worship",
          "Set order of worship service",
          "New songs only",
          "Contemporary style",
        ],
        1,
      ),
      "Set order of worship service",
      ["Liturgy = established service structure.", "Match term."],
    ),
    q1(
      "kccre-f3-x1-18",
      "standard",
      "Name three elements of Christian worship.",
      text([
        "Praise",
        "Prayer",
        "Scripture reading",
        "Preaching",
        "Sacraments",
        "Offering",
        "Fellowship",
      ]),
      "Any three.",
      [
        "Worship includes word, prayer, sacraments, community.",
        "List elements.",
      ],
    ),
    q1(
      "kccre-f3-x1-19",
      "standard",
      "High church differs from low church in:",
      mcq(
        [
          "Same thing",
          "Formality/sacramental emphasis vs simple/preaching emphasis",
          "Location only",
          "Size only",
        ],
        1,
      ),
      "Formality/sacramental emphasis vs simple/preaching emphasis",
      ["High = formal liturgy; low = simple service.", "Match distinction."],
    ),
    q1(
      "kccre-f3-x1-20",
      "standard",
      "'Worship in spirit and truth' means:",
      mcq(
        [
          "Only emotional worship",
          "Heart attitude matters more than form",
          "No forms allowed",
          "Only formal liturgy",
        ],
        1,
      ),
      "Heart attitude matters more than form",
      ["John 4:24 — genuine worship from heart.", "Match verse."],
    ),
  ],
});

const christianEthics = makeConcept({
  slug: "christian-ethics-practice",
  title: "Christian ethics in practice",
  summary:
    "Apply Christian ethics to life situations — moral decision-making, sanctification, and ethical issues.",
  lesson: {
    objectives: [
      "Explain sanctification and ethical transformation",
      "Apply ethical principles to life situations",
      "Address contemporary ethical issues",
    ],
    explanation: [
      "Sanctification is the process of becoming more like Christ — progressive transformation by the Holy Spirit (Phil 2:12-13 'work out your salvation with fear and trembling, for it is God who works in you'). Three aspects: positional (justified — already sanctified in Christ), progressive (ongoing growth in holiness), and final (glorification — complete at Christ's return). Means of sanctification: Scripture study (word renews mind — Rom 12:2), prayer, fellowship (accountability), sacraments (grace means), suffering (God uses trials — Rom 5:3-5), and the Holy Spirit's fruit (Gal 5:22-23).",
      "Moral decision-making: Scripture as guide (2 Tim 3:16 — 'profitable for teaching, reproof, correction, training'), conscience (inner moral sense — Rom 14:23 'whatever does not proceed from faith is sin'), wisdom and counsel (Proverbs), love as supreme principle (1 Cor 13 — 'though I speak... but have not love'), and the Spirit's leading. When principles conflict — love neighbour, pursue justice, seek peace, protect life, speak truth, steward resources. Ethical dilemmas require prayer, study, counsel and courage.",
      "Contemporary issues: bioethics (abortion — sanctity of life vs circumstances; euthanasia; genetic engineering — playing God vs healing), sexuality (marriage as covenant — Gen 2:24; celibacy as valid calling — 1 Cor 7; same-sex relationships — traditional interpretation vs cultural pressure), technology (internet ethics — pornography, cyberbullying, privacy; AI — wisdom in creation), economics (stewardship vs greed; just wages — James 5:4 'wages you kept back'; poverty — care for poor — James 1:27), and environment (creation care — Gen 2:15 'till and keep'; dominion as stewardship not exploitation). Christians respond with grace and truth — holding convictions while loving people.",
    ],
    keyFacts: [
      {
        title: "Sanctification",
        statement: "Progressive transformation into Christlikeness.",
      },
      {
        title: "Moral guide",
        statement: "Scripture, conscience, wisdom, love.",
      },
      {
        title: "Creation care",
        statement: "Stewardship of environment — Gen 2:15.",
      },
    ],
    workedExample: {
      problem: "How should Christians approach ethical dilemmas?",
      steps: [
        "Study Scripture and pray.",
        "Seek wise counsel.",
        "Apply love and truth.",
      ],
      answer:
        "Ethical decisions: Scripture study, prayer, counsel, love and truth applied courageously.",
    },
    commonMistakes: [
      "Thinking sanctification is instant — it's progressive",
      "Confusing cultural norms with biblical ethics",
    ],
    realLifeLink:
      "Kenyan Christians face bioethical and economic dilemmas — CRE equips moral reasoning.",
  },
  principles: [
    {
      kind: "principle",
      title: "Sanctification",
      statement: "Progressive transformation into Christ's likeness.",
    },
    {
      kind: "principle",
      title: "Love as supreme ethic",
      statement: "1 Cor 13 — love is greatest virtue.",
    },
  ],
  questions: [
    q1(
      "kccre-f3-x1-21",
      "foundation",
      "Sanctification means:",
      mcq(
        [
          "Instant perfection",
          "Progressive transformation into Christlikeness",
          "Only baptism",
          "Only conversion",
        ],
        1,
      ),
      "Progressive transformation into Christlikeness",
      ["Ongoing process of holiness.", "Match term."],
    ),
    q1(
      "kccre-f3-x1-22",
      "foundation",
      "Scripture's role in ethics is:",
      mcq(
        [
          "Only history",
          "Guide for teaching, reproof, correction, training",
          "Only stories",
          "Only prophecy",
        ],
        1,
      ),
      "Guide for teaching, reproof, correction, training",
      ["2 Tim 3:16 — profitable for all.", "Match role."],
    ),
    q1(
      "kccre-f3-x1-23",
      "standard",
      "Name three means of sanctification.",
      text([
        "Scripture study",
        "Prayer",
        "Fellowship/accountability",
        "Sacraments",
        "Suffering/trials",
        "Holy Spirit's work",
        "Worship",
      ]),
      "Any three.",
      ["Multiple means work together.", "List means."],
    ),
    q1(
      "kccre-f3-x1-24",
      "standard",
      "The supreme Christian ethic is:",
      mcq(
        ["Rule-keeping", "Love — 1 Cor 13", "Tradition", "Cultural norms"],
        1,
      ),
      "Love — 1 Cor 13",
      ["Love is greatest — above gifts and knowledge.", "Match ethic."],
    ),
    q1(
      "kccre-f3-x1-25",
      "standard",
      "Creation care is based on:",
      mcq(
        [
          "Environmentalism only",
          "Gen 2:15 — 'till and keep' the garden",
          "Economic growth",
          "Human convenience",
        ],
        1,
      ),
      "Gen 2:15 — 'till and keep' the garden",
      ["Stewardship mandate — dominion as service.", "Match verse."],
    ),
  ],
});

export const kcseCreF3Extra: StrandSeed[] = [
  {
    slug: "extra-cre-f3",
    title: "Extra CRE F3",
    subStrands: [
      {
        slug: "trinity",
        title: "The Trinity",
        description: "One God in three persons — doctrine and evidence.",
        concepts: [trinity],
      },
      {
        slug: "christology",
        title: "Christology",
        description: "Christ's natures, atonement and offices.",
        concepts: [christology],
      },
      {
        slug: "holy-spirit",
        title: "Holy Spirit",
        description: "Person, deity, work, gifts and fruit.",
        concepts: [holySpirit],
      },
      {
        slug: "worship-ethics",
        title: "Worship and ethics",
        description:
          "Liturgy, worship styles, sanctification, moral decisions.",
        concepts: [worship, christianEthics],
      },
    ],
  },
];
