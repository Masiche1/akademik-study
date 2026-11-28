import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCreF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 Christian Religious Education — old 8-4-4 syllabus.
 * Covers: Old Testament foundations (creation, fall, covenants,
 * the giving of the law) and Christian living. */

/* ------------------------------------------------------------------ */
/* Creation and the fall                                               */
/* ------------------------------------------------------------------ */

const creationFall = makeConcept({
  slug: "creation-and-the-fall",
  title: "Creation and the fall",
  summary:
    "Describe the biblical accounts of creation, human disobedience and its consequences.",
  lesson: {
    objectives: [
      "Describe the biblical account of creation",
      "Explain the fall of humanity through disobedience",
      "Describe the consequences of sin",
    ],
    explanation: [
      "Genesis 1-2 records creation: God created the universe in six days and rested on the seventh. God created humans in His image (imago Dei) — distinct from animals, given dominion over creation, and placed in the Garden of Eden. Everything was 'very good' — perfect harmony between God, humans and creation.",
      "The fall occurred when Adam and Eve disobeyed God's command not to eat from the tree of knowledge of good and evil (Genesis 3). Tempted by the serpent, they ate the fruit — introducing sin into the world. Sin is rebellion against God's will — pride, selfishness, disobedience.",
      "Consequences of sin: broken relationship with God, shame and guilt, pain in childbirth, toil in work, death (physical and spiritual), and corruption of creation. Yet God showed mercy — He clothed them, promised a redeemer (Genesis 3:15), and continued to love humanity despite their sin.",
    ],
    keyFacts: [
      {
        title: "Imago Dei",
        statement:
          "Humans created in God's image — unique dignity and purpose.",
      },
      {
        title: "The fall",
        statement: "Adam and Eve's disobedience introduced sin into the world.",
      },
      {
        title: "Genesis 3:15",
        statement: "First promise of a redeemer — the protoevangelium.",
      },
    ],
    workedExample: {
      problem: "What does it mean that humans were created in God's image?",
      steps: [
        "Imago Dei = bearing God's likeness — moral, relational, creative.",
        "Humans reflect God's character — unlike animals.",
        "Gives humans inherent dignity and purpose.",
      ],
      answer:
        "Humans reflect God's character — moral, relational and creative — giving inherent dignity and purpose.",
    },
    commonMistakes: [
      "Thinking the fall only affected Adam and Eve — it affected all humanity",
      "Believing sin is just bad behaviour — it's rebellion against God",
      "Ignoring the protoevangelium — God's promise of redemption began at the fall",
    ],
    realLifeLink:
      "The doctrine of imago Dei underpins Christian belief in human dignity — basis for human rights and ethical treatment.",
  },
  principles: [
    {
      kind: "definition",
      title: "Imago Dei",
      statement:
        "Humans created in God's image — unique dignity and moral responsibility.",
    },
    {
      kind: "definition",
      title: "Sin",
      statement:
        "Rebellion against God's will — introduced by Adam and Eve's disobedience.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-cre-creation-1",
      difficulty: "foundation",
      prompt: "According to Genesis, humans were created:",
      answer: {
        type: "mcq",
        options: [
          "From animals",
          "In God's image",
          "From dust only",
          "By evolution",
        ],
        correctIndex: 1,
      },
      finalAnswer: "In God's image",
      steps: [
        s(
          "Genesis 1:27 — humans created in God's image (imago Dei).",
          "Recall creation account.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-creation-2",
      difficulty: "foundation",
      prompt: "The fall refers to:",
      answer: {
        type: "mcq",
        options: [
          "Adam and Eve's obedience",
          "Adam and Eve's disobedience introducing sin",
          "The creation of the world",
          "The flood story",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Adam and Eve's disobedience introducing sin",
      steps: [
        s(
          "The fall = disobedience in Genesis 3 — sin entered the world.",
          "Match term to event.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-creation-3",
      difficulty: "standard",
      prompt: "State two consequences of the fall.",
      answer: {
        type: "text",
        accepted: [
          "Broken relationship with God",
          "Pain and toil in life",
          "Death (physical and spiritual)",
          "Corruption of creation",
        ],
      },
      finalAnswer:
        "Any two: broken relationship; pain/toil; death; corrupted creation.",
      steps: [
        s(
          "The fall broke humanity's relationship with God.",
          "Relational consequence.",
          "A1",
        ),
        s(
          "It brought pain, toil and death — physical and spiritual.",
          "Physical consequence.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-creation-4",
      difficulty: "standard",
      prompt: "Explain what Genesis 3:15 promises.",
      answer: {
        type: "text",
        accepted: [
          "A redeemer who will crush the serpent",
          "First promise of salvation",
          "Protoevangelium — gospel in advance",
          "God's plan to defeat sin",
        ],
      },
      finalAnswer:
        "Genesis 3:15 promises a redeemer — the first gospel promise of one who would defeat sin.",
      steps: [
        s(
          "God promised a seed who would crush the serpent — defeat sin.",
          "Promise content.",
          "A1",
        ),
        s(
          "This is the protoevangelium — first promise of redemption.",
          "Theological significance.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* The covenants                                                       */
/* ------------------------------------------------------------------ */

const covenants = makeConcept({
  slug: "the-covenants",
  title: "The covenants",
  summary:
    "Describe the major biblical covenants — Noahic, Abrahamic, Mosaic and Davidic.",
  lesson: {
    objectives: [
      "Define covenant and its significance",
      "Describe the Noahic, Abrahamic, Mosaic and Davidic covenants",
      "Explain the covenant relationship between God and humanity",
    ],
    explanation: [
      "A covenant is a binding agreement — in the Bible, God's covenant with humanity. Covenants are central to Scripture — they structure God's relationship with His people and reveal His faithfulness and redemptive plan.",
      "Noahic covenant (Genesis 9): after the flood, God promised never to destroy the earth by flood again — signified by the rainbow. Abrahamic covenant (Genesis 12, 15): God promised Abraham descendants, land and blessing to all nations — the foundation of Israel's identity. Mosaic covenant (Exodus 19-24): God gave the Ten Commandments and law at Sinai — Israel's covenant obligations.",
      "Davidic covenant (2 Samuel 7): God promised David a dynasty — a king from his line would rule forever. Christians see this fulfilled in Jesus Christ — the eternal King. The new covenant in Christ fulfills and transforms these covenants — offering forgiveness and relationship with God through faith.",
    ],
    keyFacts: [
      {
        title: "Covenant",
        statement: "Binding agreement — God's covenant with humanity.",
      },
      {
        title: "Abrahamic",
        statement: "Descendants, land, blessing to all nations — Genesis 12.",
      },
      {
        title: "Davidic",
        statement: "Eternal dynasty — fulfilled in Christ, the King.",
      },
    ],
    workedExample: {
      problem: "How do the Abrahamic and Davidic covenants relate to Jesus?",
      steps: [
        "Abrahamic promised blessing to all nations — fulfilled in Christ.",
        "Davidic promised eternal dynasty — fulfilled in Christ as eternal King.",
        "Jesus fulfils both covenants in the new covenant.",
      ],
      answer:
        "Jesus fulfils the Abrahamic (blessing to nations) and Davidic (eternal King) covenants.",
    },
    commonMistakes: [
      "Confusing the covenants — each has different promises and signs",
      "Thinking covenants are only Old Testament — new covenant in Christ continues them",
      "Ignoring covenant signs — rainbow, circumcision, Sabbath, Davidic line",
    ],
    realLifeLink:
      "The covenant concept shapes Christian understanding of relationship with God — not contract but faithfulness.",
  },
  principles: [
    {
      kind: "definition",
      title: "Covenant",
      statement:
        "Binding agreement — God's covenant with humanity revealing His redemptive plan.",
    },
    {
      kind: "definition",
      title: "New covenant",
      statement:
        "Covenant in Christ — forgiveness and relationship through faith.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-cre-covenant-1",
      difficulty: "foundation",
      prompt: "The Abrahamic covenant promised:",
      answer: {
        type: "mcq",
        options: [
          "No more floods",
          "Descendants, land and blessing to all nations",
          "The Ten Commandments",
          "An eternal dynasty",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Descendants, land and blessing to all nations",
      steps: [
        s(
          "Abrahamic covenant: descendants, land, blessing — Genesis 12.",
          "Match covenant to promise.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-covenant-2",
      difficulty: "foundation",
      prompt: "The sign of the Noahic covenant is:",
      answer: {
        type: "mcq",
        options: ["Rainbow", "Circumcision", "Sabbath", "Sacrifice"],
        correctIndex: 0,
      },
      finalAnswer: "Rainbow",
      steps: [
        s(
          "Rainbow is the sign of God's promise never to flood the earth again.",
          "Match sign to covenant.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-covenant-3",
      difficulty: "standard",
      prompt: "State two promises of the Davidic covenant.",
      answer: {
        type: "text",
        accepted: [
          "Eternal dynasty from David's line",
          "A king who would rule forever",
          "Fulfilled in Jesus Christ",
          "God's promise to David in 2 Samuel 7",
        ],
      },
      finalAnswer:
        "Eternal dynasty from David's line — fulfilled in Jesus as eternal King.",
      steps: [
        s(
          "God promised David an eternal dynasty — a king forever.",
          "Covenant promise.",
          "A1",
        ),
        s(
          "Christians see this fulfilled in Jesus — the eternal King.",
          "Fulfilment.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-covenant-4",
      difficulty: "standard",
      prompt: "Explain how the new covenant relates to the old covenants.",
      answer: {
        type: "text",
        accepted: [
          "Fulfills and transforms the old covenants",
          "Offers forgiveness and relationship through Christ",
          "Not a replacement but culmination",
          "God's redemptive plan continues",
        ],
      },
      finalAnswer:
        "The new covenant in Christ fulfils and transforms the old covenants — offering forgiveness and direct relationship with God.",
      steps: [
        s(
          "The new covenant fulfils the promises of the old covenants.",
          "Relationship.",
          "A1",
        ),
        s(
          "It offers forgiveness and direct relationship through faith in Christ.",
          "New covenant content.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* The giving of the law                                               */
/* ------------------------------------------------------------------ */

const law = makeConcept({
  slug: "the-giving-of-the-law",
  title: "The giving of the law",
  summary:
    "Describe the giving of the Ten Commandments and their significance for God's people.",
  lesson: {
    objectives: [
      "Describe the giving of the Ten Commandments at Sinai",
      "Explain the purpose and content of the law",
      "Describe Israel's covenant obligations",
    ],
    explanation: [
      "At Mount Sinai, God gave Moses the Ten Commandments (Exodus 20) — the foundational law for Israel. The commandments cover worship (no other gods, no idols, not taking God's name in vain, keeping Sabbath), relationships (honour parents) and moral conduct (no murder, adultery, theft, false witness, coveting).",
      "The law served multiple purposes: reveal God's holiness and standards, expose human sinfulness (Romans 3:20 — through the law comes knowledge of sin), guide Israel's covenant life, and point forward to Christ who would fulfil the law perfectly. The law was not meant to save but to reveal the need for salvation.",
      "Israel's covenant obligations included keeping the law, worshipping God alone, and being a light to the nations. Despite repeated failures, God remained faithful — sending prophets to call Israel back. The law's ultimate purpose was to prepare the way for Christ — the perfect fulfiller of the law who offers salvation by grace.",
    ],
    keyFacts: [
      {
        title: "Ten Commandments",
        statement: "God's law given at Sinai — Exodus 20.",
      },
      {
        title: "Law reveals sin",
        statement: "Through the law comes knowledge of sin — not salvation.",
      },
      {
        title: "Christ fulfils the law",
        statement:
          "Jesus perfectly fulfils the law and offers salvation by grace.",
      },
    ],
    workedExample: {
      problem: "Why did God give the law if it couldn't save people?",
      steps: [
        "The law reveals God's holiness and human sinfulness.",
        "It exposes sin — showing the need for salvation.",
        "It points to Christ who fulfils the law.",
      ],
      answer:
        "The law reveals sin and God's standards — pointing to Christ who fulfils it and offers salvation.",
    },
    commonMistakes: [
      "Thinking the law saves — it reveals sin and points to Christ",
      "Confusing the Ten Commandments with ceremonial law — moral law remains relevant",
      "Ignoring Israel's failures — they show need for grace",
    ],
    realLifeLink:
      "The Ten Commandments remain foundational for Christian ethics — still relevant as moral guide.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ten Commandments",
      statement: "God's moral law given at Sinai — Exodus 20.",
    },
    {
      kind: "principle",
      title: "Law reveals sin",
      statement:
        "The law exposes human sinfulness — pointing to need for Christ.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-cre-law-1",
      difficulty: "foundation",
      prompt: "The Ten Commandments were given:",
      answer: {
        type: "mcq",
        options: [
          "At creation",
          "At Mount Sinai",
          "In the Garden of Eden",
          "At the flood",
        ],
        correctIndex: 1,
      },
      finalAnswer: "At Mount Sinai",
      steps: [
        s(
          "God gave the commandments to Moses at Sinai — Exodus 19-20.",
          "Match event to location.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-law-2",
      difficulty: "foundation",
      prompt: "The primary purpose of the law was to:",
      answer: {
        type: "mcq",
        options: [
          "Save people",
          "Reveal sin and point to Christ",
          "Replace grace",
          "Create the covenant",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Reveal sin and point to Christ",
      steps: [
        s(
          "The law reveals God's standards and human sin — pointing to Christ.",
          "Match purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-law-3",
      difficulty: "standard",
      prompt: "State two categories of the Ten Commandments.",
      answer: {
        type: "text",
        accepted: [
          "Worship of God (first four commandments)",
          "Relationships with others (last six commandments)",
          "Love for God",
          "Love for neighbour",
        ],
      },
      finalAnswer:
        "First four: worship of God; last six: relationships with others.",
      steps: [
        s(
          "First four commandments concern worship of God.",
          "Godward commandments.",
          "A1",
        ),
        s(
          "Last six concern relationships with others — honour, life, marriage, property, truth.",
          "Neighbourly commandments.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-law-4",
      difficulty: "standard",
      prompt: "Explain how Christ fulfils the law.",
      answer: {
        type: "text",
        accepted: [
          "Perfect obedience to the law",
          "Suffering the penalty for sin",
          "Offering salvation by grace",
          "Making believers righteous",
        ],
      },
      finalAnswer:
        "Christ perfectly obeyed the law and suffered its penalty — offering salvation by grace to believers.",
      steps: [
        s(
          "Jesus lived in perfect obedience — fulfilling the law's demands.",
          "Active obedience.",
          "A1",
        ),
        s(
          "He died bearing the penalty for sin — passive obedience.",
          "Passive obedience.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Christian living                                                    */
/* ------------------------------------------------------------------ */

const christianLiving = makeConcept({
  slug: "christian-living",
  title: "Christian living",
  summary:
    "Describe the Christian life — salvation by grace, faith, good works and Christian character.",
  lesson: {
    objectives: [
      "Explain salvation by grace through faith",
      "Describe the relationship between faith and works",
      "Describe the fruit of the Spirit and Christian character",
    ],
    explanation: [
      "Christianity teaches salvation by grace through faith — not by works. Ephesians 2:8-9: 'For it is by grace you have been saved, through faith — not by works, so that no one can boast.' Grace is God's unmerited favour — we don't earn salvation; it's a gift received by faith in Christ.",
      "Faith and works are related but distinct. Faith is trust in God; works are actions flowing from faith. Good works don't earn salvation but demonstrate genuine faith (James 2:17 — faith without works is dead). Christians are called to good works — love, justice, mercy — as response to grace, not as means to earn it.",
      "The fruit of the Spirit (Galatians 5:22-23) — love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control — characterises the Christian life. These aren't achieved by effort but produced by the Holy Spirit as believers yield to God. Christian character reflects Christ's image.",
    ],
    keyFacts: [
      {
        title: "Grace",
        statement: "God's unmerited favour — salvation is a gift, not earned.",
      },
      {
        title: "Faith + works",
        statement: "Faith saves; works demonstrate genuine faith.",
      },
      {
        title: "Fruit of the Spirit",
        statement:
          "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
      },
    ],
    workedExample: {
      problem:
        "Does doing good works save a person? Explain using grace and faith.",
      steps: [
        "Salvation is by grace through faith — not works.",
        "Good works demonstrate genuine faith but don't earn salvation.",
        "Works are response to grace, not means to earn it.",
      ],
      answer:
        "No — salvation is by grace through faith; good works demonstrate faith but don't earn salvation.",
    },
    commonMistakes: [
      "Thinking works earn salvation — grace alone saves",
      "Believing faith alone means no works — genuine faith produces works",
      "Trying to produce fruit by effort — the Spirit produces it",
    ],
    realLifeLink:
      "Kenyan churches emphasise grace and good works — feeding programmes and community service as Christian response.",
  },
  principles: [
    {
      kind: "principle",
      title: "Grace alone",
      statement: "Salvation is by God's grace through faith — not by works.",
    },
    {
      kind: "definition",
      title: "Fruit of the Spirit",
      statement:
        "Character qualities produced by the Holy Spirit in believers.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-cre-living-1",
      difficulty: "foundation",
      prompt: "Salvation according to Christian teaching is:",
      answer: {
        type: "mcq",
        options: [
          "Earned by good works",
          "By grace through faith",
          "Achieved by obeying the law",
          "Granted by church membership",
        ],
        correctIndex: 1,
      },
      finalAnswer: "By grace through faith",
      steps: [
        s(
          "Ephesians 2:8-9 — saved by grace through faith, not works.",
          "Recall doctrine.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-living-2",
      difficulty: "foundation",
      prompt: "The fruit of the Spirit includes:",
      answer: {
        type: "mcq",
        options: ["Wealth", "Love", "Power", "Fame"],
        correctIndex: 1,
      },
      finalAnswer: "Love",
      steps: [
        s(
          "Fruit of the Spirit: love, joy, peace, patience, kindness, etc.",
          "Match fruit to list.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-living-3",
      difficulty: "standard",
      prompt: "Explain the relationship between faith and good works.",
      answer: {
        type: "text",
        accepted: [
          "Faith saves; works demonstrate genuine faith",
          "Works flow from faith — response to grace",
          "Faith without works is dead (James 2:17)",
          "Works don't earn salvation but prove it",
        ],
      },
      finalAnswer:
        "Faith saves; good works demonstrate genuine faith — they flow from grace, not earn it.",
      steps: [
        s(
          "Faith is the means of salvation — trust in Christ.",
          "Faith role.",
          "A1",
        ),
        s(
          "Good works are the evidence of genuine faith — response to grace.",
          "Works role.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-cre-living-4",
      difficulty: "standard",
      prompt: "State three fruits of the Spirit.",
      answer: {
        type: "text",
        accepted: [
          "Love",
          "Joy",
          "Peace",
          "Patience",
          "Kindness",
          "Goodness",
          "Faithfulness",
          "Gentleness",
          "Self-control",
        ],
      },
      finalAnswer:
        "Any three: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
      steps: [
        s(
          "Love, joy and peace are the first fruits — evidence of the Spirit.",
          "First three fruits.",
          "A1",
        ),
        s(
          "Patience, kindness, goodness, faithfulness, gentleness, self-control complete the list.",
          "Remaining fruits.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCreF1: GradeSeed = {
  subject: "kcse-christian-religious-education",
  grade: 1,
  strands: [
    {
      slug: "old-testament",
      title: "Old Testament",
      subStrands: [
        {
          slug: "creation-and-fall",
          title: "Creation and the fall",
          description: "Creation, human disobedience and consequences of sin.",
          concepts: [creationFall],
        },
        {
          slug: "the-covenants",
          title: "The covenants",
          description: "Noahic, Abrahamic, Mosaic and Davidic covenants.",
          concepts: [covenants],
        },
        {
          slug: "the-giving-of-the-law",
          title: "The giving of the law",
          description: "Ten Commandments and Israel's covenant obligations.",
          concepts: [law],
        },
      ],
    },
    {
      slug: "christian-living",
      title: "Christian Living",
      subStrands: [
        {
          slug: "christian-living",
          title: "Christian living",
          description: "Grace, faith, works and the fruit of the Spirit.",
          concepts: [christianLiving],
        },
      ],
    },
    ...kcseCreF1Extra,
  ],
};
