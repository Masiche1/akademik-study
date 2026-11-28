import type { StrandSeed, SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  flow,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* Grade 10 Physics (KICD CBE), Electricity and Magnetism.
 * Sub-strands: electrostatics, current electricity, introduction to electronics.
 * Circuit simulation: cells of 1.5 V, bulbs of 3 ohm each. Tariff used in costing: KSh 25 per kWh. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/** Frozen circuit for questions; the readout is hidden so it cannot give the answer away. */
const circuitQ = (
  cells: number,
  bulbs: number,
  arrangement: "series" | "parallel",
) =>
  sim(
    {
      kind: "circuit",
      cells,
      bulbs,
      arrangement,
      switchClosed: true,
      hideResult: true,
    },
    { interactive: false },
  );

/** Frozen atom diagram. */
const atomQ = (protons: number, neutrons: number, electrons: number) =>
  sim(
    { kind: "atom", protons, neutrons, electrons, hideResult: true },
    { interactive: false },
  );

const lineGraphD = (
  categories: string[],
  values: number[],
  xLabel: string,
  yLabel: string,
  caption?: string,
): Diagram => ({
  type: "lineGraph",
  categories,
  values,
  xLabel,
  yLabel,
  ...(caption ? { caption } : {}),
});

/** Decision tree for testing an unknown charge with a positively charged electroscope. */
const chargeTestTree = (sameLabel: string): Diagram =>
  net(
    "Testing an unknown charge",
    [
      ["start", "Bring object near cap", 0.5, 0.08, "hand", "process"],
      ["d1", "Leaf diverges more?", 0.4, 0.35, "eye", "decision"],
      ["same", sameLabel, 0.12, 0.78, "check", "result"],
      ["d2", "Leaf collapses?", 0.78, 0.55, "eye", "decision"],
      ["opp", "Opposite charge or neutral", 0.6, 0.92, "warning", "result"],
      ["none", "No change: not charged", 0.92, 0.92, "cross", "result"],
    ],
    [
      ["start", "d1"],
      ["d1", "same", "Yes"],
      ["d1", "d2", "No"],
      ["d2", "opp", "Yes"],
      ["d2", "none", "No"],
    ],
    [
      [
        "Charge the electroscope",
        "Give the electroscope a known (positive) charge so its leaf stands out.",
      ],
      [
        "Bring the object near the cap",
        "Hold the unknown object close to the cap without touching it.",
      ],
      [
        "Watch the leaf",
        "More divergence means the object has the same charge as the electroscope.",
      ],
      [
        "Leaf collapses",
        "The object is oppositely charged, or neutral (induction can also lower the leaf).",
      ],
    ],
    {
      caption:
        "Only repulsion (more divergence) proves the sign of the charge.",
    },
  );

/* ================================================================== */
/* 1. Electrostatics                                                   */
/* ================================================================== */

const chargingConcept = makeConcept({
  slug: "charging-and-law-of-charges",
  title: "Charging and the law of charges",
  summary:
    "Explain how objects become charged by rubbing, contact and induction, and state the law of charges.",
  lesson: {
    objectives: [
      "Explain charging by friction (rubbing) in terms of the transfer of electrons",
      "Describe charging by contact and by induction",
      "State the law of charges and use it to predict attraction and repulsion",
      "Tell the sign of the charge on an atom from its protons and electrons",
    ],
    explanation: [
      "Every atom has positive protons in the nucleus and negative electrons around it. A normal object is neutral because it has equal numbers of protons and electrons. Only electrons can move from one object to another; protons stay fixed in the nucleus. An object that gains electrons becomes negatively charged, and one that loses electrons becomes positively charged.",
      "Charging by rubbing (friction): when two different insulators are rubbed together, electrons move from one to the other. A polythene rod rubbed with dry wool gains electrons and becomes negative, while the wool loses electrons and becomes positive. Rubbing a glass rod with silk makes the glass positive and the silk negative. The two objects always get equal and opposite charges.",
      "Charging by contact: when a charged object touches a neutral conductor, charge flows between them and both end up with the same sign. A negative rod touching a neutral metal sphere shares electrons with it, so the sphere becomes negative. Charging by induction: a charged object is brought near, but not touching, a neutral conductor. Charges in the conductor separate. If the conductor is then earthed, charges flow to or from the earth, and when the earth connection is removed before the rod, the conductor keeps a charge opposite to that of the rod.",
      "The law of charges states that like charges repel and unlike charges attract. A charged object can also attract a neutral one, because it induces an opposite charge on the near side of the neutral object. This is why a rubbed comb picks up small pieces of paper. Repulsion is therefore the only sure test that an object is charged.",
    ],
    keyFacts: [
      {
        title: "Law of charges",
        statement: "Like charges repel; unlike charges attract.",
      },
      {
        title: "Which charges move",
        statement:
          "Only electrons move. Gaining electrons makes an object negative; losing electrons makes it positive.",
      },
      {
        title: "Induction",
        statement:
          "A body charged by induction gets a charge opposite to that of the charging rod.",
      },
    ],
    workedExample: {
      problem:
        "A polythene rod is rubbed with dry wool. State the charge on each and explain what moved.",
      diagram: atomQ(3, 4, 4),
      steps: [
        "Electrons are transferred by friction; protons cannot move.",
        "The rod gains electrons, so it becomes negatively charged.",
        "The wool loses the same number of electrons, so it becomes positively charged.",
      ],
      answer:
        "Rod negative, wool positive; electrons moved from the wool to the rod",
    },
    commonMistakes: [
      "Saying protons move from one object to another when charging",
      "Thinking a charged object only attracts: it repels objects with the same charge",
      "Forgetting that induction gives the opposite charge to the rod, while contact gives the same charge",
    ],
    realLifeLink:
      "On a dry day in Nairobi, you may get a small shock after sliding across a plastic matatu seat or taking off a woollen jumper: electrons were rubbed from one surface to another.",
    diagrams: [
      sim(
        { kind: "atom", protons: 3, neutrons: 4, electrons: 4 },
        { caption: "An atom with one extra electron is a negative ion." },
      ),
      table(
        [
          "Rubbed pair",
          "Gains electrons (negative)",
          "Loses electrons (positive)",
        ],
        [
          ["Polythene and wool", "Polythene", "Wool"],
          ["Glass and silk", "Silk", "Glass"],
          ["Ebonite and fur", "Ebonite", "Fur"],
        ],
        "Charges after rubbing",
        "Each pair ends up with equal and opposite charges.",
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Law of charges",
      statement: "Like charges repel; unlike charges attract.",
    },
    {
      kind: "principle",
      title: "Charge by friction",
      statement:
        "Electrons transfer between rubbed insulators; protons do not move.",
    },
  ],
  questions: [
    vq({
      key: "phy10-stat-1",
      difficulty: "foundation",
      prompt:
        "The atom shown has 3 protons and 4 electrons. What is the charge on it?",
      diagram: atomQ(3, 4, 4),
      answer: mcq(
        [
          "Positive, it has lost an electron",
          "Negative, it has gained an electron",
          "Neutral",
          "Positive, it has gained a proton",
        ],
        1,
      ),
      finalAnswer: "Negative, it has gained an electron",
      steps: [
        s(
          "Electrons (4) are more than protons (3)",
          "Compare the numbers of the two particles.",
          "M1",
        ),
        s("Negative, one extra electron", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-stat-2",
      difficulty: "foundation",
      prompt:
        "Study the table. What happens between two negatively charged objects (the cell marked ?)?",
      diagram: table(
        ["Pair of charges", "Force"],
        [
          ["Positive and negative", "Attract"],
          ["Positive and positive", "Repel"],
          ["Negative and negative", "?"],
        ],
      ),
      answer: mcq(
        ["They attract", "They repel", "No force", "They neutralise at once"],
        1,
      ),
      finalAnswer: "They repel",
      steps: [
        s("Like charges repel", "Law of charges.", "B1"),
        s("Repel", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-stat-3",
      difficulty: "standard",
      prompt:
        "A polythene rod becomes negatively charged when rubbed with dry wool. State the charge on the wool cloth (the cell marked ?).",
      diagram: table(
        ["Object", "Charge after rubbing"],
        [
          ["Polythene rod", "Negative"],
          ["Wool cloth", "?"],
        ],
      ),
      answer: text("positive", "positively charged", "positive charge", "+"),
      finalAnswer: "Positive",
      steps: [
        s(
          "Rod gains electrons, which come from the wool",
          "Electrons transfer by friction.",
          "B1",
        ),
        s(
          "Wool loses electrons, so it is positive",
          "Equal and opposite charge.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-stat-4",
      difficulty: "standard",
      prompt:
        "The sodium atom shown has 11 protons and 10 electrons. Find its net charge in units of the electron charge e, including the sign (for example -2 or +3).",
      diagram: atomQ(11, 12, 10),
      answer: num(1),
      finalAnswer: "+1",
      steps: [
        s(
          "Net charge = protons - electrons",
          "Each proton is +1 and each electron is -1.",
          "M1",
        ),
        s("$11-10=+1$", "Positive: one electron has been lost.", "A1"),
      ],
    }),
    vq({
      key: "phy10-stat-5",
      difficulty: "standard",
      prompt:
        "A negatively charged rod touches a neutral metal sphere on an insulating stand, then is removed. What is the charge on the sphere?",
      diagram: table(
        ["Step", "What happens"],
        [
          ["1", "Negative rod touches neutral sphere"],
          ["2", "Electrons flow from rod to sphere"],
          ["3", "Rod is taken away"],
          ["4", "Charge on sphere = ?"],
        ],
      ),
      answer: mcq(
        [
          "Positive",
          "Negative",
          "Neutral",
          "Positive on one side, negative on the other",
        ],
        1,
      ),
      finalAnswer: "Negative",
      steps: [
        s(
          "Electrons flow from the rod onto the sphere",
          "Charging by contact shares charge.",
          "B1",
        ),
        s(
          "The sphere has the same sign as the rod: negative",
          "Conclusion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-stat-6",
      difficulty: "advanced",
      prompt:
        "A neutral metal sphere on an insulating stand is charged by induction as shown. What is the final charge on the sphere?",
      diagram: flow("Charging a sphere by induction", [
        [
          "Bring a positive rod near",
          "The rod is held close to the sphere without touching it.",
        ],
        [
          "Earth the sphere",
          "Touch it with a finger. Electrons flow from the earth to the sphere.",
        ],
        [
          "Remove the earth connection",
          "Take the finger away while the rod is still near.",
        ],
        ["Remove the rod", "Take the rod far away from the sphere."],
      ]),
      answer: mcq(
        ["Positive", "Negative", "Neutral", "It depends on the finger"],
        1,
      ),
      finalAnswer: "Negative",
      steps: [
        s(
          "The positive rod attracts electrons from the earth onto the sphere",
          "Earthing lets electrons flow in.",
          "M1",
        ),
        s(
          "The earth connection is removed before the rod, so the extra electrons are trapped",
          "Order matters.",
          "B1",
        ),
        s(
          "The sphere is left negative, opposite to the rod",
          "Induction gives the opposite charge.",
          "A1",
        ),
      ],
    }),
  ],
});

const electroscopeConcept = makeConcept({
  slug: "gold-leaf-electroscope",
  title: "The gold-leaf electroscope",
  summary:
    "Describe the parts of a gold-leaf electroscope, charge it by contact and induction, and use it to test for charge.",
  lesson: {
    objectives: [
      "Name the parts of a gold-leaf electroscope and state their functions",
      "Describe how to charge an electroscope by contact and by induction",
      "Use a charged electroscope to test for the sign of an unknown charge",
      "Explain the observations made on the leaf",
    ],
    explanation: [
      "A gold-leaf electroscope has a metal cap on top of a brass rod. A very thin gold leaf is fixed to the rod, and all of this is held inside a glass-sided case by an insulating plug that stops charge leaking away. The leaf is made of gold because it is very light, thin and does not rust, so even a small charge makes it rise.",
      "Charging by contact: touch the cap with a charged rod. Charge flows onto the cap, rod and leaf. The rod and leaf now have the same charge, so they repel and the leaf rises. The electroscope has the same sign as the rod that charged it.",
      "Charging by induction: (1) bring a negative rod near the cap without touching; electrons are pushed down to the leaf and the rod, so the leaf diverges and the cap becomes positive. (2) Touch the cap with a finger; electrons escape to earth and the leaf collapses. (3) Remove the finger while the rod is still there. (4) Remove the rod; the positive charge spreads over cap and leaf and the leaf diverges again. The electroscope now has a charge opposite to the rod.",
      "To test an unknown charge, first give the electroscope a known charge, for example positive. Bring the object near the cap. If the leaf rises higher, the object is positive (like charges repel). If the leaf falls, the object is negative or neutral, so this result is not conclusive. If there is no change, the object is uncharged. An electroscope can also detect charge: a leaf that diverges shows that something is charged.",
    ],
    keyFacts: [
      {
        title: "Why the leaf rises",
        statement:
          "The rod and leaf hold the same charge, so they repel each other.",
      },
      {
        title: "Induction result",
        statement:
          "An electroscope charged by induction has a charge opposite to the charging rod.",
      },
      {
        title: "Sure test",
        statement:
          "Only an increase in divergence (repulsion) proves the sign of an unknown charge.",
      },
    ],
    workedExample: {
      problem:
        "A positively charged electroscope is approached by a rod and its leaf collapses further. What can be said about the rod?",
      diagram: chargeTestTree("Same charge as electroscope"),
      steps: [
        "Leaf did not diverge more, so repulsion did not happen.",
        "The leaf collapsed, so the rod attracted the charge on the leaf side away to the cap.",
        "The rod is negative or neutral; the test alone cannot tell which.",
      ],
      answer: "Negative or neutral",
    },
    commonMistakes: [
      "Saying a collapsing leaf proves the rod is oppositely charged: a neutral conductor can do the same",
      "Removing the rod before the finger when charging by induction",
      "Thinking the leaf rises because of attraction, when it rises due to repulsion between leaf and rod",
    ],
    realLifeLink:
      "Physics teachers in Kenyan schools use the electroscope to show that a rubbed ruler really is charged, even when it looks no different from before.",
    diagrams: [
      flow(
        "Charging an electroscope by induction",
        [
          [
            "Bring a charged rod near the cap",
            "Hold a negative rod close to the cap without touching it. Electrons are repelled down to the leaf, which diverges, and the cap becomes positive.",
            "magnet",
          ],
          [
            "Earth the cap",
            "Touch the cap with a finger. Electrons run to the earth and the leaf collapses.",
            "hand",
          ],
          [
            "Remove the finger",
            "Take away the finger first while the rod is still near.",
            "check",
          ],
          [
            "Remove the rod",
            "Take the rod away. The remaining positive charge spreads over the cap and leaf.",
            "zap",
          ],
          [
            "Leaf diverges",
            "The leaf rises again. The electroscope has a charge opposite to the rod.",
            "eye",
          ],
        ],
        { caption: "Order: rod near, earth, remove finger, remove rod." },
      ),
      chargeTestTree("Same charge as electroscope"),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Leaf divergence",
      statement: "The rod and leaf carry the same charge and repel.",
    },
    {
      kind: "principle",
      title: "Test for charge",
      statement:
        "Repulsion with a charged electroscope proves the object has the same sign.",
    },
  ],
  questions: [
    vq({
      key: "phy10-stat-7",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the part of the electroscope that carries the gold leaf (the cell marked ?).",
      diagram: table(
        ["Part", "Job"],
        [
          ["Metal cap", "Collects the charge"],
          ["?", "Holds the leaf and carries charge to it"],
          ["Gold leaf", "Rises when charged"],
          ["Insulating plug", "Stops charge leaking to the case"],
        ],
      ),
      answer: text("brass rod", "metal rod", "rod", "the brass rod", "brass"),
      finalAnswer: "Brass (metal) rod",
      steps: [
        s("The leaf is fixed to the brass rod", "Recall the structure.", "B1"),
      ],
    }),
    vq({
      key: "phy10-stat-8",
      difficulty: "foundation",
      prompt:
        "A negatively charged rod is brought near the cap of a neutral electroscope without touching it. What is the charge on the leaf?",
      diagram: flow("Rod near the cap", [
        ["Negative rod near cap", "Electrons in the cap are repelled."],
        ["Electrons move down", "They collect on the rod and leaf."],
        ["Leaf diverges", "Leaf and rod repel."],
      ]),
      answer: text("negative", "negatively charged", "negative charge", "-"),
      finalAnswer: "Negative",
      steps: [
        s(
          "Electrons are repelled down to the leaf",
          "Like charges repel.",
          "M1",
        ),
        s("The leaf is negative", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-stat-9",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to charge an electroscope by induction. What is the missing step (marked ?)?",
      diagram: flow("Charging by induction", [
        ["Bring a charged rod near the cap", "Do not touch the cap."],
        ["?"],
        ["Remove the finger", "While the rod is still near."],
        ["Remove the rod", "The leaf diverges."],
      ]),
      answer: mcq(
        [
          "Touch the cap with a finger to earth it",
          "Touch the rod to the cap",
          "Blow on the leaf",
          "Remove the rod first",
        ],
        0,
      ),
      finalAnswer: "Touch the cap with a finger to earth it",
      steps: [
        s(
          "Charge must flow to or from earth",
          "Induction needs earthing.",
          "B1",
        ),
        s(
          "Touch the cap with a finger",
          "The step between rod near and finger removed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-stat-10",
      difficulty: "standard",
      prompt:
        "A positively charged electroscope is tested with an unknown object. Its leaf diverges even more. What is the charge on the object?",
      diagram: chargeTestTree("?"),
      answer: mcq(["Positive", "Negative", "Neutral", "Cannot be known"], 0),
      finalAnswer: "Positive",
      steps: [
        s("More divergence means repulsion", "Like charges repel.", "B1"),
        s("The object is positive", "Same sign as the electroscope.", "B1"),
      ],
    }),
    vq({
      key: "phy10-stat-11",
      difficulty: "standard",
      prompt:
        "A student charges an electroscope positively, then brings four objects near the cap. The observations are shown. How many of the objects must carry a positive charge?",
      diagram: table(
        ["Object", "Effect on leaf"],
        [
          ["A", "Diverges more"],
          ["B", "Collapses"],
          ["C", "Diverges more"],
          ["D", "No change"],
        ],
      ),
      answer: num(2),
      finalAnswer: "2 (objects A and C)",
      steps: [
        s(
          "Only repulsion proves a charge of the same sign",
          "Leaf diverges more.",
          "M1",
        ),
        s("A and C, so 2", "Count them.", "A1"),
      ],
      notes: ["B may be negative or neutral. D is uncharged."],
    }),
    vq({
      key: "phy10-stat-12",
      difficulty: "advanced",
      prompt:
        "When a rod is brought near the cap of a positively charged electroscope, the leaf collapses. Which conclusion is correct?",
      diagram: chargeTestTree("Same charge as electroscope"),
      answer: mcq(
        [
          "The rod is definitely negative",
          "The rod is negative or neutral",
          "The rod is definitely positive",
          "The rod is an insulator",
        ],
        1,
      ),
      finalAnswer: "The rod is negative or neutral",
      steps: [
        s(
          "A negative rod attracts positive charge to the cap, lowering the leaf",
          "Opposite charges attract.",
          "M1",
        ),
        s(
          "A neutral conductor also lowers the leaf by induction",
          "Neutral objects can attract the leaf's charge too.",
          "M1",
        ),
        s("The rod is negative or neutral", "Not conclusive.", "A1"),
      ],
    }),
  ],
});

const lightningConcept = makeConcept({
  slug: "conductors-insulators-and-lightning",
  title: "Conductors, insulators and lightning",
  summary:
    "Classify materials as conductors or insulators, explain lightning, and describe lightning arrestors, uses and hazards of static electricity.",
  lesson: {
    objectives: [
      "Distinguish conductors from insulators using free electrons",
      "Explain how lightning forms and how a lightning arrestor protects a building",
      "Describe applications and hazards of static electricity",
      "Calculate the distance to lightning using the delay before thunder",
    ],
    explanation: [
      "A conductor, such as copper, aluminium, iron or carbon, has free electrons that move easily, so charge flows through it. An insulator, such as plastic, rubber, glass, dry wood and dry air, has almost no free electrons, so charge stays where it is placed. Static charge builds up on insulators because it cannot flow away.",
      "Lightning is a huge spark of static electricity. In a storm cloud, strong air currents rub ice and water droplets together, so the cloud base becomes negative. This induces a positive charge on the ground and tall objects below. When the charge is large enough, the air breaks down and a huge current of electrons flows between the cloud and the ground. The flash heats the air so fast that it expands violently, which we hear as thunder. Light travels almost instantly but sound takes time, so you see the flash first.",
      "A lightning arrestor (lightning conductor) is a thick copper strip fixed from a sharp metal spike above the highest part of a building and buried in the ground ending in a large metal plate. Charge leaks off the sharp points of the spike, a process called point action, so the charge on the building is reduced. If lightning strikes, the thick copper gives it an easy path to earth, so the building is not damaged. Tall buildings, churches, schools and mobile phone masts in places like western Kenya use them.",
      "Useful applications of static electricity include photocopiers and laser printers, electrostatic precipitators that remove smoke and dust from factory chimneys, and spray painting, where charged droplets are attracted to the object. Hazards include sparks in fuel tankers and at filling stations, which can start fires, damage to electronic parts, and lightning strikes. Tankers trail an earthing chain or are bonded to the ground so that the charge flows away safely.",
    ],
    keyFacts: [
      {
        title: "Conductor vs insulator",
        statement:
          "Conductors have free electrons; insulators have almost none.",
      },
      {
        title: "Lightning arrestor",
        statement:
          "A pointed spike, thick copper strip and earth plate give charge a safe path to the ground.",
      },
      {
        title: "Distance to lightning",
        statement:
          "$d=vt$ with $v\\approx330$ m/s for sound, since light arrives almost instantly.",
      },
    ],
    workedExample: {
      problem:
        "You see lightning and hear thunder 4 s later. The speed of sound is 330 m/s. How far away is the lightning?",
      steps: [
        "Light arrives almost at once, so the delay is the travel time of sound.",
        "$d=vt=330\\times4$",
        "$d=1320$ m.",
      ],
      answer: "1320 m (1.32 km)",
    },
    commonMistakes: [
      "Saying insulators have no electrons at all: they have electrons that are held tightly in place",
      "Believing lightning conductors attract lightning to cause damage; they offer a safe path to earth",
      "Using the speed of light for the delay calculation instead of the speed of sound",
    ],
    realLifeLink:
      "Lightning is common in western Kenya during the rains, so schools and churches around Kakamega and Kisumu install lightning arrestors on their roofs.",
    diagrams: [
      table(
        ["Conductors", "Insulators"],
        [
          ["Copper", "Rubber"],
          ["Aluminium", "Dry wood"],
          ["Iron", "Glass"],
          ["Graphite (carbon)", "Plastic (polythene)"],
        ],
        "Common materials",
        "Free electrons make a material a conductor.",
      ),
      net(
        "Path of charge in a lightning arrestor",
        [
          ["cloud", "Charged storm cloud", 0.12, 0.15, "cloud", "store"],
          ["spike", "Pointed copper spike", 0.5, 0.15, "lightning", "process"],
          ["strip", "Thick copper strip", 0.8, 0.5, "zap", "process"],
          ["plate", "Earth plate in the ground", 0.5, 0.88, "layers", "result"],
        ],
        [
          ["cloud", "spike", "Discharge"],
          ["spike", "strip"],
          ["strip", "plate", "To earth"],
        ],
        [
          ["Charged cloud", "Induces opposite charge on the building."],
          [
            "Pointed spike",
            "Charge leaks off the sharp point or lightning strikes it.",
          ],
          ["Thick copper strip", "Carries the large current without melting."],
          ["Earth plate", "Spreads the charge safely into the ground."],
        ],
        {
          caption:
            "The spike, strip and plate give charge a safe path to earth.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Conductors",
      statement: "Materials with free electrons allow charge to flow.",
    },
    {
      kind: "formula",
      title: "Distance to lightning",
      statement: "$d=vt$ using the speed of sound.",
    },
  ],
  questions: [
    vq({
      key: "phy10-stat-13",
      difficulty: "foundation",
      prompt:
        "Study the table. What type of material is rubber (the cell marked ?)?",
      diagram: table(
        ["Material", "Type"],
        [
          ["Copper", "Conductor"],
          ["Rubber", "?"],
          ["Iron", "Conductor"],
        ],
      ),
      answer: mcq(
        ["Conductor", "Insulator", "Semiconductor", "Superconductor"],
        1,
      ),
      finalAnswer: "Insulator",
      steps: [
        s(
          "Rubber has almost no free electrons",
          "Property of insulators.",
          "B1",
        ),
        s("Insulator", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-stat-14",
      difficulty: "foundation",
      prompt: "Which of these is the correct make-up of a lightning arrestor?",
      diagram: net(
        "Lightning arrestor",
        [
          ["a", "Pointed spike", 0.2, 0.2, "lightning", "process"],
          ["b", "Thick copper strip", 0.8, 0.5, "zap", "process"],
          ["c", "Earth plate", 0.4, 0.88, "layers", "result"],
        ],
        [
          ["a", "b"],
          ["b", "c"],
        ],
        [
          ["Spike", "At the top."],
          ["Strip", "Joins spike to earth."],
          ["Plate", "Buried in the ground."],
        ],
      ),
      answer: mcq(
        [
          "Rubber rod joined to a roof",
          "Thick copper strip joining a metal spike to an earth plate",
          "Plastic tube filled with water",
          "Wooden pole planted in sand",
        ],
        1,
      ),
      finalAnswer: "Thick copper strip joining a metal spike to an earth plate",
      steps: [
        s(
          "Must be a good conductor from top to earth",
          "Needs a continuous conducting path.",
          "B1",
        ),
        s("Thick copper strip with spike and earth plate", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-stat-15",
      difficulty: "standard",
      prompt: "Why is the top of a lightning arrestor made as a sharp spike?",
      diagram: net(
        "Point action",
        [
          ["c", "Charge on building", 0.15, 0.3, "zap", "store"],
          ["p", "Sharp spike", 0.5, 0.3, "lightning", "process"],
          ["a", "Air", 0.85, 0.3, "wind", "result"],
        ],
        [
          ["c", "p"],
          ["p", "a", "Charge leaks away"],
        ],
        [
          ["Charge collects", "On the building."],
          ["At the spike", "Charge is concentrated on sharp points."],
          ["Into the air", "It leaks off slowly."],
        ],
      ),
      answer: mcq(
        [
          "Charge leaks off sharp points, reducing the charge on the building",
          "It makes the building look taller",
          "Sharp metal does not conduct",
          "It attracts all storms away",
        ],
        0,
      ),
      finalAnswer:
        "Charge leaks off sharp points, reducing the charge on the building",
      steps: [
        s(
          "Charge concentrates at sharp points and leaks into the air",
          "Point action.",
          "B1",
        ),
        s(
          "This lowers the build-up of charge on the building",
          "Conclusion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-stat-16",
      difficulty: "standard",
      prompt:
        "Why must a fuel tanker trail an earthing chain or be bonded to the ground when unloading?",
      answer: mcq(
        [
          "To make the tanker heavier",
          "To let static charge flow safely to earth and avoid sparks",
          "To make the tanker move faster",
          "To keep fuel cool",
        ],
        1,
      ),
      finalAnswer: "To let static charge flow safely to earth and avoid sparks",
      steps: [
        s(
          "Moving fuel and friction build up static charge",
          "Insulating fuel and tyres store charge.",
          "B1",
        ),
        s(
          "A spark could ignite the fuel vapour, so charge is led to earth",
          "Hazard prevented.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-stat-17",
      difficulty: "standard",
      prompt:
        "A farmer in Kisumu sees a lightning flash and hears the thunder 6 s later. The speed of sound is 330 m/s. How far away was the lightning, in metres?",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Time between flash and thunder", "6 s"],
          ["Speed of sound in air", "330 m/s"],
          ["Distance", "?"],
        ],
      ),
      answer: num(1980, "m"),
      finalAnswer: "1980 m",
      steps: [
        s("$d=vt$", "Light arrives almost instantly.", "M1"),
        s("$d=330\\times6=1980$ m", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-stat-18",
      difficulty: "advanced",
      prompt:
        "In the lightning arrestor flow chart, name the part marked ? that carries the large current from the spike to the earth plate.",
      diagram: net(
        "Lightning arrestor",
        [
          ["a", "Pointed copper spike", 0.15, 0.2, "lightning", "process"],
          ["b", "?", 0.8, 0.5, "zap", "process"],
          ["c", "Earth plate", 0.4, 0.88, "layers", "result"],
        ],
        [
          ["a", "b"],
          ["b", "c"],
        ],
        [
          ["Spike", "At the top of the building."],
          ["?", "Joins spike to plate."],
          ["Plate", "Buried in the ground."],
        ],
      ),
      answer: text(
        "copper strip",
        "thick copper strip",
        "copper conductor",
        "copper",
        "thick copper conductor",
        "copper wire",
        "copper cable",
        "copper rod",
        "conductor",
        "metal conductor",
      ),
      finalAnswer: "Thick copper strip (a good conductor)",
      steps: [
        s(
          "It must carry a very large current",
          "Needs a good conductor of low resistance.",
          "M1",
        ),
        s("A thick copper strip", "Does not melt.", "A1"),
      ],
    }),
  ],
});

const electrostatics: SubStrandSeed = {
  slug: "electrostatics",
  title: "Electrostatics",
  description:
    "Charging by rubbing, contact and induction, the law of charges, the gold-leaf electroscope, conductors and insulators, lightning and static electricity.",
  concepts: [chargingConcept, electroscopeConcept, lightningConcept],
};

/* ================================================================== */
/* 2. Current electricity                                              */
/* ================================================================== */

const chargeCurrentConcept = makeConcept({
  slug: "charge-current-and-potential-difference",
  title: "Charge, current and potential difference",
  summary:
    "Use $Q=It$, define potential difference and e.m.f., and connect ammeters and voltmeters correctly.",
  lesson: {
    objectives: [
      "Define electric current and use $Q=It$",
      "Define potential difference (p.d.) and e.m.f. and use $V=\\frac{W}{Q}$",
      "State the units and instruments for current and p.d.",
      "Connect an ammeter in series and a voltmeter in parallel",
    ],
    explanation: [
      "Electric current is the rate of flow of electric charge. In a metal wire it is a flow of electrons. The unit of charge is the coulomb (C) and the unit of current is the ampere (A), where 1 A is a flow of 1 C each second. Current $I$, charge $Q$ and time $t$ are linked by $Q=It$. Time must be in seconds, so 2 minutes is 120 s.",
      "Potential difference (p.d.) between two points is the energy changed from electrical to other forms for each coulomb of charge that passes between them: $V=\\frac{W}{Q}$. Its unit is the volt (V), where 1 V is 1 joule per coulomb. The electromotive force (e.m.f.) of a cell is the energy the cell gives to each coulomb of charge that passes through it. It is the p.d. across the cell terminals when no current flows (an open circuit).",
      "When a current flows, some of the cell's energy is wasted inside the cell itself. The voltage measured across the terminals is then a little less than the e.m.f. For a cell labelled 1.5 V, the e.m.f. is 1.5 V.",
      "An ammeter measures current and is connected in series (in the same line as the component) because the whole current must pass through it. A voltmeter measures p.d. and is connected in parallel across the component. A good ammeter has a very small resistance and a good voltmeter a very large resistance, so neither changes the circuit. Always connect the positive terminal of each meter towards the positive terminal of the cell.",
    ],
    keyFacts: [
      {
        title: "Charge and current",
        statement:
          "$Q=It$ with $Q$ in coulombs, $I$ in amperes, $t$ in seconds.",
      },
      {
        title: "Potential difference",
        statement: "$V=\\frac{W}{Q}$; 1 volt is 1 joule per coulomb.",
      },
      {
        title: "Meters",
        statement: "Ammeter in series; voltmeter in parallel.",
      },
    ],
    workedExample: {
      problem:
        "A current of 0.4 A flows through a lamp for 3 minutes. Find the charge that passes.",
      diagram: circuitQ(2, 1, "series"),
      steps: [
        "Change to seconds: $t=3\\times60=180$ s.",
        "$Q=It=0.4\\times180$",
        "$Q=72$ C.",
      ],
      answer: "72 C",
    },
    commonMistakes: [
      "Leaving time in minutes when using $Q=It$",
      "Connecting a voltmeter in series, or an ammeter in parallel, which can damage the meter",
      "Mixing up e.m.f. (the supply, with no current flowing) with p.d. (across a component)",
    ],
    realLifeLink:
      "A phone charger delivers a current in amperes for the time it is plugged in. Kenyans pay for the energy moved, which comes from this charge flowing under a voltage.",
    diagrams: [
      sim(
        {
          kind: "circuit",
          cells: 2,
          bulbs: 1,
          arrangement: "series",
          switchClosed: true,
        },
        {
          caption:
            "Two 1.5 V cells give 3 V; watch the current through one 3 ohm bulb.",
        },
      ),
      table(
        ["Quantity", "Symbol", "Unit", "Instrument"],
        [
          ["Charge", "Q", "coulomb (C)", "Coulomb meter"],
          ["Current", "I", "ampere (A)", "Ammeter (series)"],
          ["Potential difference", "V", "volt (V)", "Voltmeter (parallel)"],
        ],
        "Electrical quantities",
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Charge", statement: "$Q=It$." },
    {
      kind: "formula",
      title: "Potential difference",
      statement: "$V=\\frac{W}{Q}$.",
    },
  ],
  questions: [
    vq({
      key: "phy10-curr-1",
      difficulty: "foundation",
      prompt:
        "A current of 2 A flows through a wire for 10 s. Find the charge that flows.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Current", "2 A"],
          ["Time", "10 s"],
          ["Charge", "?"],
        ],
      ),
      answer: num(20, "C"),
      finalAnswer: "20 C",
      steps: [
        s("$Q=It$", "Charge from current and time.", "M1"),
        s("$Q=2\\times10=20$ C", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-2",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the unit of potential difference (the cell marked ?).",
      diagram: table(
        ["Quantity", "Unit", "Instrument"],
        [
          ["Current", "ampere", "ammeter"],
          ["Potential difference", "?", "voltmeter"],
        ],
      ),
      answer: text("volt", "volts", "v"),
      finalAnswer: "Volt (V)",
      steps: [s("The unit of p.d. is the volt", "Recall.", "B1")],
    }),
    vq({
      key: "phy10-curr-3",
      difficulty: "standard",
      prompt:
        "In the circuit shown, how should an ammeter and a voltmeter be connected to measure the current through a bulb and the p.d. across it?",
      diagram: circuitQ(2, 1, "series"),
      answer: mcq(
        [
          "Both in series with the bulb",
          "Ammeter in series, voltmeter in parallel with the bulb",
          "Ammeter in parallel, voltmeter in series",
          "Both in parallel with the bulb",
        ],
        1,
      ),
      finalAnswer: "Ammeter in series, voltmeter in parallel with the bulb",
      steps: [
        s(
          "The ammeter must carry the whole current, so it is in series",
          "Series.",
          "B1",
        ),
        s(
          "The voltmeter measures p.d. across the bulb, so it is in parallel",
          "Parallel.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-curr-4",
      difficulty: "standard",
      prompt:
        "A lamp changes 60 J of electrical energy to heat and light when 12 C of charge passes through it. Find the p.d. across the lamp.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Energy changed, W", "60 J"],
          ["Charge, Q", "12 C"],
          ["Potential difference, V", "?"],
        ],
      ),
      answer: num(5, "V"),
      finalAnswer: "5 V",
      steps: [
        s("$V=\\frac{W}{Q}$", "Definition of p.d.", "M1"),
        s("$V=\\frac{60}{12}=5$ V", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-5",
      difficulty: "standard",
      prompt: "A cell is tested. Which reading gives its e.m.f.?",
      diagram: table(
        ["Condition", "Voltmeter reading"],
        [
          ["Cell on open circuit (no bulb)", "1.5 V"],
          ["Cell connected to a bulb", "1.4 V"],
        ],
      ),
      answer: mcq(["1.5 V", "1.4 V", "0.1 V", "2.9 V"], 0),
      finalAnswer: "1.5 V",
      steps: [
        s(
          "e.m.f. is the p.d. across the cell when no current flows",
          "Definition of e.m.f.",
          "M1",
        ),
        s("1.5 V", "Open circuit reading.", "A1"),
      ],
      notes: ["The drop to 1.4 V is due to energy wasted inside the cell."],
    }),
    vq({
      key: "phy10-curr-6",
      difficulty: "advanced",
      prompt:
        "A current of 0.5 A flows through the bulb for 2 hours. Find the charge that passes, in coulombs.",
      diagram: circuitQ(1, 1, "series"),
      answer: num(3600, "C"),
      finalAnswer: "3600 C",
      steps: [
        s("$t=2\\times60\\times60=7200$ s", "Change hours to seconds.", "B1"),
        s("$Q=It$", "Charge formula.", "M1"),
        s("$Q=0.5\\times7200=3600$ C", "Substitute with the unit.", "A1"),
      ],
    }),
  ],
});

const ohmConcept = makeConcept({
  slug: "ohms-law-and-resistor-combinations",
  title: "Ohm's law and resistors",
  summary:
    "Use $V=IR$ and find the combined resistance of resistors in series and in parallel.",
  lesson: {
    objectives: [
      "State Ohm's law and use $V=IR$",
      "Describe a V-I graph for an ohmic conductor",
      "Calculate the total resistance of resistors in series and in parallel",
      "Find current and p.d. in simple series and parallel circuits",
    ],
    explanation: [
      "Resistance is the opposition a component gives to the flow of current. Its unit is the ohm ($\\Omega$). Ohm's law states that the current through a conductor is directly proportional to the p.d. across it, provided the temperature and other conditions stay the same. This gives $V=IR$, so $I=\\frac{V}{R}$ and $R=\\frac{V}{I}$. A graph of $V$ against $I$ for an ohmic conductor is a straight line through the origin, and its gradient is the resistance.",
      "Resistors in series are joined end to end. The same current flows through all of them, the p.d. is shared between them, and the total resistance is the sum: $R=R_1+R_2+R_3$. Adding more bulbs in series raises the total resistance and lowers the current.",
      "Resistors in parallel are joined across the same two points. Each has the same p.d. across it, the current splits between the branches, and the total resistance follows $\\frac{1}{R}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\frac{1}{R_3}$. For two resistors, $R=\\frac{R_1R_2}{R_1+R_2}$. The total resistance is smaller than the smallest single resistor, because the current has more paths.",
      "Use the circuit simulation, where each cell gives 1.5 V and each bulb has 3 $\\Omega$. With 2 cells and 2 bulbs in series, the total resistance is $6\\ \\Omega$, the p.d. is 3 V and the current is $0.5$ A. With the same parts in parallel, the total resistance is $1.5\\ \\Omega$ and the supply current is 2 A, with 1 A through each bulb.",
    ],
    keyFacts: [
      {
        title: "Ohm's law",
        statement: "$V=IR$ for an ohmic conductor at constant temperature.",
      },
      {
        title: "Series",
        statement: "$R=R_1+R_2+\\dots$; same current through each.",
      },
      {
        title: "Parallel",
        statement:
          "$\\frac{1}{R}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\dots$; same p.d. across each.",
      },
    ],
    workedExample: {
      problem:
        "Two cells (1.5 V each) are connected to two 3 ohm bulbs in series as shown. Find the total resistance, the current, and the p.d. across one bulb.",
      diagram: circuitQ(2, 2, "series"),
      steps: [
        "$R=3+3=6\\ \\Omega$.",
        "$V=2\\times1.5=3$ V, so $I=\\frac{V}{R}=\\frac{3}{6}=0.5$ A.",
        "p.d. across one bulb $=IR=0.5\\times3=1.5$ V.",
      ],
      answer: "R = 6 ohm, I = 0.5 A, p.d. across one bulb = 1.5 V",
    },
    commonMistakes: [
      "Adding the resistors directly when they are in parallel",
      "Forgetting to add the e.m.f.s of cells that are connected in series",
      "Taking the reciprocal at the wrong time: add the fractions first, then flip to get $R$",
    ],
    realLifeLink:
      "Festive fairy lights in a Mombasa shop window may be wired in series, so if one bulb breaks, the whole string goes out. House lights are in parallel so each works on its own.",
    diagrams: [
      sim(
        {
          kind: "circuit",
          cells: 2,
          bulbs: 2,
          arrangement: "series",
          switchClosed: true,
        },
        { caption: "Series: 6 ohm and 0.5 A." },
      ),
      sim(
        {
          kind: "circuit",
          cells: 2,
          bulbs: 2,
          arrangement: "parallel",
          switchClosed: true,
        },
        { caption: "Parallel: 1.5 ohm and 2 A in total." },
      ),
      table(
        ["Arrangement", "Current", "p.d.", "Total resistance"],
        [
          ["Series", "Same through each", "Shared", "Sum of resistances"],
          [
            "Parallel",
            "Splits between branches",
            "Same across each",
            "Less than the smallest",
          ],
        ],
        "Series and parallel compared",
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Ohm's law",
      statement: "$V=IR$ at constant temperature.",
    },
    {
      kind: "formula",
      title: "Combining resistors",
      statement:
        "Series: $R=R_1+R_2$. Parallel: $\\frac{1}{R}=\\frac{1}{R_1}+\\frac{1}{R_2}$.",
    },
  ],
  questions: [
    vq({
      key: "phy10-curr-7",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the unit of resistance (the cell marked ?).",
      diagram: table(
        ["Quantity", "Symbol", "Unit"],
        [
          ["Current", "I", "ampere"],
          ["Potential difference", "V", "volt"],
          ["Resistance", "R", "?"],
        ],
      ),
      answer: text("ohm", "ohms", "ohm (ω)", "ω", "omega"),
      finalAnswer: "Ohm ($\\Omega$)",
      steps: [s("Resistance is measured in ohms", "Recall.", "B1")],
    }),
    vq({
      key: "phy10-curr-8",
      difficulty: "foundation",
      prompt:
        "Three 1.5 V cells in series (4.5 V) are connected to one 3 ohm bulb as shown. Find the current through the bulb.",
      diagram: circuitQ(3, 1, "series"),
      answer: num(1.5, "A"),
      finalAnswer: "1.5 A",
      steps: [
        s(
          "$I=\\frac{V}{R}$ with $V=4.5$ V and $R=3\\ \\Omega$",
          "Ohm's law.",
          "M1",
        ),
        s("$I=\\frac{4.5}{3}=1.5$ A", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-9",
      difficulty: "standard",
      prompt:
        "Two 3 ohm bulbs are connected in series to two cells as shown. Find the total resistance of the circuit.",
      diagram: circuitQ(2, 2, "series"),
      answer: num(6, "ohm"),
      finalAnswer: "6 ohm",
      steps: [
        s("$R=R_1+R_2$ for series", "Add the resistances.", "M1"),
        s("$R=3+3=6\\ \\Omega$", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-10",
      difficulty: "standard",
      prompt:
        "Two 3 ohm bulbs are connected in parallel to two cells as shown. Find the total resistance of the circuit.",
      diagram: circuitQ(2, 2, "parallel"),
      answer: num(1.5, "ohm"),
      finalAnswer: "1.5 ohm",
      steps: [
        s(
          "$\\frac{1}{R}=\\frac{1}{3}+\\frac{1}{3}=\\frac{2}{3}$",
          "Parallel combination.",
          "M1",
        ),
        s("$R=\\frac{3}{2}=1.5\\ \\Omega$", "Invert and give the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-11",
      difficulty: "standard",
      prompt:
        "The graph shows current against p.d. for a conductor. Use the point where the p.d. is 6 V to find its resistance.",
      diagram: lineGraphD(
        ["0", "2", "4", "6", "8"],
        [0, 0.5, 1, 1.5, 2],
        "p.d. (V)",
        "Current (A)",
        "Current through a conductor for different p.d.",
      ),
      answer: num(4, "ohm"),
      finalAnswer: "4 ohm",
      steps: [
        s("At 6 V the current is 1.5 A", "Read the graph.", "B1"),
        s(
          "$R=\\frac{V}{I}=\\frac{6}{1.5}=4\\ \\Omega$",
          "Ohm's law with unit.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "phy10-curr-12",
      difficulty: "advanced",
      prompt:
        "A 12 V battery is connected to a 6 ohm resistor in series with a 3 ohm and a 6 ohm resistor in parallel. Find the p.d. across the parallel pair.",
      diagram: table(
        ["Part of circuit", "Details"],
        [
          ["Supply", "12 V battery"],
          ["In series", "6 ohm resistor"],
          ["Parallel pair", "3 ohm and 6 ohm"],
          ["p.d. across the pair", "?"],
        ],
      ),
      answer: num(3, "V"),
      finalAnswer: "3 V",
      steps: [
        s(
          "Parallel pair: $R=\\frac{3\\times6}{3+6}=2\\ \\Omega$",
          "Combine the parallel resistors.",
          "M1 A1",
        ),
        s(
          "Total $R=6+2=8\\ \\Omega$, so $I=\\frac{12}{8}=1.5$ A",
          "Series total and current.",
          "M1 A1",
        ),
        s("$V=IR=1.5\\times2=3$ V", "p.d. across the pair.", "M1 A1"),
      ],
    }),
  ],
});

const powerCostConcept = makeConcept({
  slug: "electrical-power-and-cost",
  title: "Electrical power and the cost of electricity",
  summary:
    "Use $P=VI$, calculate electrical energy in kWh, and work out electricity bills in KSh.",
  lesson: {
    objectives: [
      "Define electrical power and use $P=VI$",
      "Calculate electrical energy using $E=Pt$ in joules and in kilowatt-hours",
      "Calculate the cost of using appliances at a given tariff",
      "Suggest ways of saving electrical energy at home",
    ],
    explanation: [
      "Electrical power is the rate at which electrical energy is changed into other forms. It is measured in watts (W). Since $V=\\frac{W}{Q}$ and $I=\\frac{Q}{t}$, power is $P=VI$. Combining with Ohm's law gives $P=I^2R$ and $P=\\frac{V^2}{R}$. A 240 V appliance rated 120 W draws $I=\\frac{P}{V}=\\frac{120}{240}=0.5$ A.",
      "Electrical energy is $E=Pt$. In joules, $P$ is in watts and $t$ in seconds. Electricity companies such as KPLC use a bigger unit, the kilowatt-hour (kWh), also called a unit. One kWh is the energy used by a 1 kW appliance running for 1 hour: $E\\ (\\text{kWh})=P\\ (\\text{kW})\\times t\\ (\\text{hours})$. One kWh is 3 600 000 J.",
      "Cost $=$ number of kWh $\\times$ cost per kWh. In these questions, take the tariff as KSh 25 per kWh. Real KPLC tariffs depend on the customer group, the amount used and various charges, so always use the figure given in the question. To find the monthly cost, find the daily energy first and multiply by the number of days.",
      "To save electricity, use energy-saving LED bulbs rather than filament bulbs, switch off unused appliances, use a jiko or solar water heater instead of an electric kettle where possible, and keep fridge doors closed. A fuse is rated slightly above the normal current; for example, a 1200 W kettle at 240 V draws 5 A, so a 10 A fuse would be suitable.",
    ],
    keyFacts: [
      { title: "Power", statement: "$P=VI$, measured in watts (W)." },
      {
        title: "Energy in kWh",
        statement: "$E=P\\times t$ with $P$ in kW and $t$ in hours.",
      },
      { title: "Cost", statement: "Cost $=$ kWh $\\times$ price per kWh." },
    ],
    workedExample: {
      problem:
        "A 2 kW electric heater is used for 3 hours each day for 30 days. Find the cost at KSh 25 per kWh.",
      steps: [
        "Energy per day $=2\\times3=6$ kWh.",
        "Energy for 30 days $=6\\times30=180$ kWh.",
        "Cost $=180\\times25=$ KSh 4500.",
      ],
      answer: "KSh 4500",
    },
    commonMistakes: [
      "Using watts and hours together in kWh: change W to kW by dividing by 1000",
      "Forgetting to multiply by the number of days when asked for a monthly cost",
      "Using time in minutes in $E=Pt$ when joules are needed",
    ],
    realLifeLink:
      "Prepaid KPLC tokens are bought in KSh and give you a number of units (kWh). An electric kettle left on for long uses many units, so a household in Nakuru can cut its bill by switching it off.",
    diagrams: [
      sim(
        {
          kind: "circuit",
          cells: 4,
          bulbs: 2,
          arrangement: "series",
          switchClosed: true,
        },
        { caption: "6 V across 6 ohm gives 1 A, so P = VI = 6 W." },
      ),
      flow(
        "Working out the cost of using an appliance",
        [
          [
            "Find the power in kW",
            "Write the power rating of the appliance and divide watts by 1000.",
            "zap",
          ],
          [
            "Find the time in hours",
            "Multiply daily hours by the number of days.",
            "timer",
          ],
          ["Energy in kWh", "Energy = power in kW x time in hours.", "plug"],
          [
            "Multiply by the price",
            "Cost = number of kWh x KSh per kWh.",
            "scale",
          ],
        ],
        { caption: "Check units: kW with hours gives kWh." },
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Electrical power", statement: "$P=VI$." },
    {
      kind: "formula",
      title: "Energy and cost",
      statement: "$E=Pt$; cost $=$ kWh $\\times$ tariff.",
    },
  ],
  questions: [
    vq({
      key: "phy10-curr-13",
      difficulty: "foundation",
      prompt:
        "A kettle works on a 240 V supply and draws a current of 0.5 A. Find its power.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Voltage", "240 V"],
          ["Current", "0.5 A"],
          ["Power", "?"],
        ],
      ),
      answer: num(120, "W"),
      finalAnswer: "120 W",
      steps: [
        s("$P=VI$", "Electrical power.", "M1"),
        s("$P=240\\times0.5=120$ W", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-14",
      difficulty: "foundation",
      prompt:
        "Name the unit of electrical energy used by KPLC on electricity bills.",
      diagram: table(
        ["Unit", "Used for"],
        [
          ["Joule (J)", "Energy in science"],
          ["?", "Energy on KPLC bills"],
        ],
      ),
      answer: text(
        "kilowatt hour",
        "kilowatt-hour",
        "kwh",
        "kilowatt hours",
        "units",
        "kilowatthour",
        "kw h",
      ),
      finalAnswer: "Kilowatt-hour (kWh)",
      steps: [s("KPLC bills use kilowatt-hours", "Also called units.", "B1")],
    }),
    vq({
      key: "phy10-curr-15",
      difficulty: "standard",
      prompt:
        "A bulb is connected to 2 cells in series as shown (3 V, 3 ohm bulb). Find the power of the bulb.",
      diagram: circuitQ(2, 1, "series"),
      answer: num(3, "W"),
      finalAnswer: "3 W",
      steps: [
        s("$I=\\frac{V}{R}=\\frac{3}{3}=1$ A", "Ohm's law.", "M1 A1"),
        s("$P=VI=3\\times1=3$ W", "Power with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-16",
      difficulty: "standard",
      prompt:
        "Which appliance uses the most electrical energy in the time stated?",
      diagram: table(
        ["Appliance", "Power", "Time used"],
        [
          ["Bulb", "60 W", "10 hours"],
          ["Kettle", "2000 W", "30 minutes"],
          ["Television", "100 W", "8 hours"],
          ["Iron", "1500 W", "15 minutes"],
        ],
      ),
      answer: mcq(["Bulb", "Kettle", "Television", "Iron"], 1),
      finalAnswer: "Kettle",
      steps: [
        s(
          "Bulb 0.6 kWh, kettle 1 kWh, television 0.8 kWh, iron 0.375 kWh",
          "$E=P\\times t$ in kW and hours.",
          "M1 A1",
        ),
        s("The kettle uses the most", "Compare.", "A1"),
      ],
    }),
    vq({
      key: "phy10-curr-17",
      difficulty: "standard",
      prompt:
        "A 100 W bulb is switched on for 5 hours every day for 30 days. Find the cost of the electricity used, at KSh 25 per kWh.",
      diagram: table(
        ["Item", "Value"],
        [
          ["Power", "100 W"],
          ["Time", "5 h/day for 30 days"],
          ["Price", "KSh 25 per kWh"],
          ["Cost", "?"],
        ],
      ),
      answer: num(375, "KSh"),
      finalAnswer: "KSh 375",
      steps: [
        s("Energy $=0.1\\times5\\times30=15$ kWh", "Convert W to kW.", "M1 A1"),
        s("Cost $=15\\times25=$ KSh 375", "Multiply by the tariff.", "M1 A1"),
      ],
    }),
    vq({
      key: "phy10-curr-18",
      difficulty: "advanced",
      prompt:
        "The table shows the appliances used in a house each day. Find the cost of the electricity for 30 days at KSh 25 per kWh.",
      diagram: table(
        ["Appliance", "Power", "Hours per day"],
        [
          ["Television", "100 W", "4"],
          ["Fridge", "150 W", "8"],
          ["Kettle", "2000 W", "0.5"],
        ],
        "Appliances used daily",
      ),
      answer: num(1950, "KSh"),
      finalAnswer: "KSh 1950",
      steps: [
        s(
          "Energy per day: $0.1\\times4+0.15\\times8+2\\times0.5=0.4+1.2+1.0=2.6$ kWh",
          "Add the energy of each appliance.",
          "M1 A1",
        ),
        s(
          "Energy in 30 days $=2.6\\times30=78$ kWh",
          "Multiply by days.",
          "M1",
        ),
        s("Cost $=78\\times25=$ KSh 1950", "Multiply by the tariff.", "M1 A1"),
      ],
    }),
  ],
});

const currentElectricity: SubStrandSeed = {
  slug: "current-electricity",
  title: "Current Electricity",
  description:
    "Charge, current, potential difference and e.m.f., Ohm's law, resistors in series and parallel, electrical power and the cost of electricity.",
  concepts: [chargeCurrentConcept, ohmConcept, powerCostConcept],
};

/* ================================================================== */
/* 3. Introduction to electronics                                      */
/* ================================================================== */

const semiconductorConcept = makeConcept({
  slug: "semiconductors-and-doping",
  title: "Semiconductors and doping",
  summary:
    "Classify materials as conductors, semiconductors or insulators, and explain intrinsic and extrinsic (n-type and p-type) semiconductors.",
  lesson: {
    objectives: [
      "Classify materials as conductors, semiconductors and insulators",
      "Describe an intrinsic semiconductor and how its resistance changes with temperature",
      "Explain doping and the formation of n-type and p-type semiconductors",
      "Name the majority charge carriers in each type",
    ],
    explanation: [
      "Materials differ in how well they conduct. Conductors, such as copper, have many free electrons and very low resistance. Insulators, such as plastic, have almost no free electrons and a very high resistance. Semiconductors, such as silicon and germanium, conduct less well than metals but much better than insulators. Their resistance falls as their temperature rises, which is the opposite of what happens in metals.",
      "A pure semiconductor is called an intrinsic semiconductor. Each silicon atom has 4 outer (valence) electrons, which it shares with four neighbours in covalent bonds. At low temperature all electrons are held in bonds, so very few are free. When the temperature rises, some electrons break free and leave behind gaps called holes. Free electrons and holes both carry current, in equal numbers.",
      "Doping is the addition of a very small amount of a different element (an impurity) to a pure semiconductor to improve its conduction. The result is an extrinsic semiconductor. To make an n-type semiconductor, silicon is doped with a Group V element such as phosphorus (5 valence electrons). Four electrons bond with silicon, and the fifth is free to move. Free electrons are the majority carriers, and holes the minority.",
      "To make a p-type semiconductor, silicon is doped with a Group III element such as boron (3 valence electrons). One bond is left incomplete, which forms a hole. Holes are the majority carriers and electrons the minority. Both n-type and p-type material are electrically neutral overall, because the doping atoms have equal numbers of protons and electrons. The names refer to the carriers, not to the total charge.",
    ],
    keyFacts: [
      {
        title: "n-type",
        statement:
          "Doped with a Group V element (5 valence electrons); majority carriers are electrons.",
      },
      {
        title: "p-type",
        statement:
          "Doped with a Group III element (3 valence electrons); majority carriers are holes.",
      },
      {
        title: "Temperature",
        statement:
          "The resistance of a semiconductor decreases as temperature increases.",
      },
    ],
    workedExample: {
      problem:
        "Silicon is doped with arsenic, which has 5 valence electrons. State the type of semiconductor formed and the majority carriers.",
      diagram: atomQ(14, 14, 14),
      steps: [
        "Silicon has 4 valence electrons, but arsenic has 5.",
        "Four of arsenic's electrons form bonds; one extra electron is free.",
        "Free electrons are the majority carriers, so this is an n-type semiconductor.",
      ],
      answer: "n-type; majority carriers are electrons",
    },
    commonMistakes: [
      "Thinking n-type material is negatively charged: it is neutral overall",
      "Mixing up the dopants: Group V gives n-type, Group III gives p-type",
      "Believing a semiconductor's resistance increases when it is heated, as in metals",
    ],
    realLifeLink:
      "The silicon chips in a mobile phone or in the M-Pesa terminals used across Kenya are made of doped semiconductors, with billions of tiny n-type and p-type regions.",
    diagrams: [
      sim(
        { kind: "atom", protons: 14, neutrons: 14 },
        {
          caption:
            "Silicon has 14 electrons; the outer shell holds 4 valence electrons.",
        },
      ),
      table(
        ["Type", "Dopant", "Valence electrons", "Majority carriers"],
        [
          ["n-type", "Phosphorus (Group V)", "5", "Electrons"],
          ["p-type", "Boron (Group III)", "3", "Holes"],
        ],
        "Extrinsic semiconductors",
      ),
      lineGraphD(
        ["0", "20", "40", "60", "80"],
        [1000, 600, 350, 200, 120],
        "Temperature (C)",
        "Resistance (kilo-ohm)",
        "Resistance of a pure semiconductor falls as temperature rises.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Doping",
      statement:
        "Adding a small amount of impurity to a pure semiconductor to improve its conduction.",
    },
    {
      kind: "property",
      title: "Semiconductor resistance",
      statement: "Resistance decreases as temperature increases.",
    },
  ],
  questions: [
    vq({
      key: "phy10-elec-1",
      difficulty: "foundation",
      prompt:
        "Study the table. What type of material is silicon (the cell marked ?)?",
      diagram: table(
        ["Material", "Class"],
        [
          ["Copper", "Conductor"],
          ["Silicon", "?"],
          ["Plastic", "Insulator"],
        ],
      ),
      answer: text(
        "semiconductor",
        "a semiconductor",
        "semi-conductor",
        "semi conductor",
      ),
      finalAnswer: "Semiconductor",
      steps: [
        s(
          "Silicon conducts better than an insulator but worse than a metal",
          "Property of semiconductors.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-elec-2",
      difficulty: "foundation",
      prompt: "What is meant by doping a semiconductor?",
      diagram: table(
        ["Step", "Description"],
        [
          ["Pure silicon", "Few free charge carriers"],
          ["Add a small amount of impurity", "Doping"],
          ["Result", "Extrinsic semiconductor"],
        ],
      ),
      answer: mcq(
        [
          "Heating it until it melts",
          "Adding a very small amount of impurity atoms",
          "Coating it with plastic",
          "Cooling it to a low temperature",
        ],
        1,
      ),
      finalAnswer: "Adding a very small amount of impurity atoms",
      steps: [
        s(
          "Doping adds impurity atoms to the pure crystal",
          "Definition.",
          "B1",
        ),
        s("This increases the number of charge carriers", "Reason.", "B1"),
      ],
    }),
    vq({
      key: "phy10-elec-3",
      difficulty: "standard",
      prompt:
        "Study the table. What type of semiconductor results when silicon is doped with phosphorus (the cell marked ?)?",
      diagram: table(
        ["Dopant", "Valence electrons", "Semiconductor type"],
        [
          ["Phosphorus", "5", "?"],
          ["Boron", "3", "p-type"],
        ],
      ),
      answer: mcq(["n-type", "p-type", "Intrinsic", "Insulator"], 0),
      finalAnswer: "n-type",
      steps: [
        s(
          "Phosphorus has 5 valence electrons, one more than silicon",
          "Extra free electron.",
          "M1",
        ),
        s("n-type", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-elec-4",
      difficulty: "standard",
      prompt:
        "Silicon atoms have 4 valence electrons. The boron atom shown has 3 valence electrons. How many holes does each boron atom add to silicon?",
      diagram: atomQ(5, 6, 5),
      answer: num(1),
      finalAnswer: "1",
      steps: [
        s(
          "Silicon needs 4 bonding electrons; boron supplies 3",
          "Compare valence electrons.",
          "M1",
        ),
        s("$4-3=1$ hole", "One missing electron in a bond.", "A1"),
      ],
    }),
    vq({
      key: "phy10-elec-5",
      difficulty: "standard",
      prompt:
        "The graph shows how the resistance of a pure semiconductor changes with temperature. What does it show?",
      diagram: lineGraphD(
        ["0", "20", "40", "60", "80"],
        [1000, 600, 350, 200, 120],
        "Temperature (C)",
        "Resistance (kilo-ohm)",
      ),
      answer: mcq(
        [
          "Resistance increases as temperature rises",
          "Resistance decreases as temperature rises",
          "Resistance stays constant",
          "Resistance is zero at 80 C",
        ],
        1,
      ),
      finalAnswer: "Resistance decreases as temperature rises",
      steps: [
        s(
          "Resistance falls from 1000 to 120 kilo-ohm as temperature goes from 0 to 80 C",
          "Read the trend.",
          "B1",
        ),
        s(
          "Heat frees more electrons, so resistance decreases",
          "Explanation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-elec-6",
      difficulty: "advanced",
      prompt:
        "A student says that n-type silicon is negatively charged. Which statement shows why this is wrong?",
      diagram: table(
        ["Material", "Free carriers", "Overall charge"],
        [
          ["Pure silicon", "Few", "Neutral"],
          ["n-type silicon", "Many electrons", "?"],
        ],
      ),
      answer: mcq(
        [
          "Doping removes all the electrons",
          "Each donor atom has equal protons and electrons, so the crystal stays neutral",
          "Free electrons are positive",
          "n-type silicon contains only protons",
        ],
        1,
      ),
      finalAnswer:
        "Each donor atom has equal protons and electrons, so the crystal stays neutral",
      steps: [
        s(
          "Phosphorus atoms are neutral, with equal protons and electrons",
          "Atoms added are uncharged.",
          "M1",
        ),
        s(
          "The extra electron is free, but a positive nucleus remains for it",
          "Charge balances out.",
          "M1",
        ),
        s(
          "The crystal is neutral; 'n' refers to the carriers",
          "Conclusion.",
          "A1",
        ),
      ],
    }),
  ],
});

const diodeConcept = makeConcept({
  slug: "p-n-junction-diode-and-uses",
  title: "The p-n junction diode and its uses",
  summary:
    "Describe forward and reverse bias, the diode characteristic, half-wave rectification, and uses such as LEDs and solar panels.",
  lesson: {
    objectives: [
      "Describe the formation of a p-n junction diode",
      "Explain forward and reverse bias and read a diode characteristic graph",
      "Explain half-wave rectification using one diode",
      "State uses of diodes, light-emitting diodes (LEDs) and solar panels",
    ],
    explanation: [
      "A p-n junction diode is made by joining p-type and n-type semiconductors. Near the join, electrons from the n side fill holes on the p side. This leaves a thin depletion layer with no free carriers, which acts as a barrier to current. A diode is drawn as a triangle pointing at a bar; the arrow shows the direction in which it conducts.",
      "In forward bias the p side is connected to the positive terminal of the cell and the n side to the negative. The barrier is reduced. Above a threshold p.d. of about 0.6 to 0.7 V for silicon, the diode conducts and a current flows. In reverse bias the connections are reversed, the depletion layer widens, and almost no current flows. A diode therefore conducts in only one direction.",
      "A diode can change alternating current (a.c.) to direct current (d.c.). This is called rectification. In half-wave rectification, a single diode in series with a load lets current pass only during the half of each cycle when it is forward biased. The output is a series of pulses in one direction only, a pulsating d.c., with gaps in between. A capacitor can smooth it for use in phone chargers and radios.",
      "A light-emitting diode (LED) gives out light when forward biased, using very little power and lasting a long time, so LEDs are used in torches, indicator lamps and bright street and home lighting. A solar panel is made of p-n junctions that change light energy to electrical energy; it is used on roofs in Kenya to power lights, phone chargers and water pumps. Always put a resistor in series with an LED to limit the current.",
    ],
    keyFacts: [
      {
        title: "Forward bias",
        statement:
          "p side to +, n side to -; current flows above about 0.6 V for silicon.",
      },
      {
        title: "Reverse bias",
        statement: "p side to -, n side to +; almost no current flows.",
      },
      {
        title: "Rectification",
        statement:
          "A diode changes a.c. to d.c. because it conducts one way only.",
      },
    ],
    workedExample: {
      problem:
        "Use the diode characteristic to find the current when the forward p.d. is 0.7 V.",
      diagram: lineGraphD(
        ["0", "0.2", "0.4", "0.5", "0.6", "0.7", "0.8"],
        [0, 0, 0, 0, 10, 30, 60],
        "Forward p.d. (V)",
        "Current (mA)",
        "Forward characteristic of a silicon diode.",
      ),
      steps: [
        "Find 0.7 V on the horizontal axis.",
        "Read up to the curve and across to the current axis.",
        "The current is 30 mA.",
      ],
      answer: "30 mA",
    },
    commonMistakes: [
      "Connecting a diode with the p side to the negative terminal and expecting a current",
      "Saying a diode in reverse bias blocks all current: a tiny leakage current still flows",
      "Forgetting to use a series resistor with an LED",
    ],
    realLifeLink:
      "Solar panels on roofs across Kenya charge batteries for lights and phones, and the LED bulbs in those lights use far less power than old filament bulbs.",
    diagrams: [
      lineGraphD(
        ["0", "0.2", "0.4", "0.5", "0.6", "0.7", "0.8"],
        [0, 0, 0, 0, 10, 30, 60],
        "Forward p.d. (V)",
        "Current (mA)",
        "A silicon diode only conducts well above about 0.6 V.",
      ),
      {
        type: "graph",
        xRange: [-4, 1],
        yRange: [-1, 6],
        step: 1,
        xLabel: "p.d. (V)",
        yLabel: "Current (mA)",
        lines: [
          { from: [-4, -0.05], to: [0, 0], label: "Reverse: almost zero" },
          { from: [0, 0], to: [0.5, 0] },
          { from: [0.5, 0], to: [0.6, 1] },
          { from: [0.6, 1], to: [0.7, 3] },
          { from: [0.7, 3], to: [0.8, 6] },
        ],
        caption:
          "Diode characteristic: forward on the right, reverse on the left.",
      },
      net(
        "Half-wave rectifier",
        [
          ["ac", "a.c. supply", 0.1, 0.3, "zap", "store"],
          ["diode", "Diode", 0.4, 0.65, "shield", "process"],
          ["load", "Load resistor", 0.7, 0.3, "bulb", "process"],
          ["out", "Pulsating d.c. output", 0.88, 0.8, "check", "result"],
        ],
        [
          ["ac", "diode", "Both halves"],
          ["diode", "load", "One half only"],
          ["load", "out"],
        ],
        [
          ["a.c. input", "Current flows both ways in turn."],
          ["Diode", "Conducts only when forward biased."],
          ["Load", "Receives current in one direction only."],
          ["Output", "A series of pulses of d.c. with gaps."],
        ],
        {
          caption:
            "A single diode blocks the half-cycle that makes it reverse biased.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Diode action",
      statement: "Conducts in forward bias; blocks in reverse bias.",
    },
    {
      kind: "principle",
      title: "Half-wave rectification",
      statement: "One diode passes only one half of each a.c. cycle.",
    },
  ],
  questions: [
    vq({
      key: "phy10-elec-7",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the current in a reverse-biased diode (the cell marked ?)?",
      diagram: table(
        ["Bias", "p side connected to", "Current"],
        [
          ["Forward", "Positive terminal", "Flows"],
          ["Reverse", "Negative terminal", "?"],
        ],
      ),
      answer: mcq(["Large", "Almost none", "Equal to forward", "Infinite"], 1),
      finalAnswer: "Almost none",
      steps: [
        s(
          "The depletion layer widens in reverse bias",
          "Barrier gets bigger.",
          "B1",
        ),
        s("So almost no current flows", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-elec-8",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the diode that gives out light when current flows (the cell marked ?).",
      diagram: table(
        ["Device", "Energy change"],
        [
          ["?", "Electrical to light"],
          ["Solar panel", "Light to electrical"],
        ],
      ),
      answer: text(
        "led",
        "light emitting diode",
        "light-emitting diode",
        "a led",
        "light emitting diodes",
        "leds",
      ),
      finalAnswer: "Light-emitting diode (LED)",
      steps: [
        s(
          "A light-emitting diode changes electrical energy to light",
          "Recall.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-elec-9",
      difficulty: "standard",
      prompt:
        "Use the graph to find the current in the diode when the forward p.d. is 0.7 V.",
      diagram: lineGraphD(
        ["0", "0.2", "0.4", "0.5", "0.6", "0.7", "0.8"],
        [0, 0, 0, 0, 10, 30, 60],
        "Forward p.d. (V)",
        "Current (mA)",
      ),
      answer: num(30, "mA"),
      finalAnswer: "30 mA",
      steps: [
        s("Find 0.7 V on the p.d. axis", "Locate the point.", "M1"),
        s("Read the current: 30 mA", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-elec-10",
      difficulty: "standard",
      prompt:
        "In the half-wave rectifier shown, name the component marked ? that lets current pass in one direction only.",
      diagram: net(
        "Half-wave rectifier",
        [
          ["ac", "a.c. supply", 0.1, 0.3, "zap", "store"],
          ["x", "?", 0.4, 0.65, "shield", "process"],
          ["load", "Load resistor", 0.7, 0.3, "bulb", "process"],
          ["out", "Pulsating d.c.", 0.88, 0.8, "check", "result"],
        ],
        [
          ["ac", "x"],
          ["x", "load"],
          ["load", "out"],
        ],
        [
          ["Supply", "a.c. input."],
          ["?", "One-way component."],
          ["Load", "Current in one direction."],
          ["Output", "Pulsating d.c."],
        ],
      ),
      answer: text(
        "diode",
        "a diode",
        "p-n diode",
        "p-n junction diode",
        "pn diode",
        "junction diode",
        "semiconductor diode",
      ),
      finalAnswer: "Diode",
      steps: [
        s(
          "Only a diode conducts in one direction",
          "Property of a p-n junction.",
          "B1",
        ),
        s("Diode", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-elec-11",
      difficulty: "standard",
      prompt:
        "What energy change takes place in a solar panel (the cell marked ?)?",
      diagram: table(
        ["Device", "Energy change"],
        [
          ["LED", "Electrical to light"],
          ["Solar panel", "?"],
          ["Loudspeaker", "Electrical to sound"],
        ],
      ),
      answer: mcq(
        [
          "Electrical to light",
          "Light to electrical",
          "Heat to sound",
          "Chemical to light",
        ],
        1,
      ),
      finalAnswer: "Light to electrical",
      steps: [
        s(
          "Light energy frees charge carriers in the p-n junction",
          "How it works.",
          "B1",
        ),
        s("Light energy to electrical energy", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-elec-12",
      difficulty: "advanced",
      prompt:
        "A 6 V supply is connected in series to an LED and a resistor. The LED needs 2 V across it and a current of 20 mA (0.02 A). Find the resistance of the resistor.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Supply", "6 V"],
          ["p.d. across the LED", "2 V"],
          ["Current", "20 mA"],
          ["Resistor", "?"],
        ],
      ),
      answer: num(200, "ohm"),
      finalAnswer: "200 ohm",
      steps: [
        s(
          "p.d. across the resistor $=6-2=4$ V",
          "Series p.d.s add up to the supply.",
          "M1 A1",
        ),
        s("$R=\\frac{V}{I}=\\frac{4}{0.02}$", "Ohm's law.", "M1"),
        s("$R=200\\ \\Omega$", "Answer with unit.", "A1"),
      ],
    }),
  ],
});

const introductionToElectronics: SubStrandSeed = {
  slug: "introduction-to-electronics",
  title: "Introduction to Electronics",
  description:
    "Conductors, semiconductors and insulators, doping, n-type and p-type material, the p-n junction diode, rectification, LEDs and solar panels.",
  concepts: [semiconductorConcept, diodeConcept],
};

export const electricityAndMagnetism: StrandSeed = {
  slug: "electricity-and-magnetism",
  title: "Electricity and Magnetism",
  subStrands: [electrostatics, currentElectricity, introductionToElectronics],
};
