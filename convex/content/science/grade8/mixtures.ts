import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../_helpers.ts";
import { waterCycle, waterCycleMissing } from "../cycles.ts";

/* Grade 8 Integrated Science, Strand 1: Mixtures, Elements and Compounds.
 * Sub-strands: elements and compounds; physical and chemical changes; classes of fire. */

/* ------------------------------------------------------------------ */
/* Elements and compounds                                             */
/* ------------------------------------------------------------------ */

const firstTenTable = table(
  ["Atomic number", "Element", "Symbol"],
  [
    ["1", "Hydrogen", "H"],
    ["2", "Helium", "He"],
    ["3", "Lithium", "Li"],
    ["4", "Beryllium", "Be"],
    ["5", "Boron", "B"],
    ["6", "Carbon", "C"],
    ["7", "Nitrogen", "N"],
    ["8", "Oxygen", "O"],
    ["9", "Fluorine", "F"],
    ["10", "Neon", "Ne"],
  ],
  "Elements 1 to 10",
);

const nextTenTable = table(
  ["Atomic number", "Element", "Symbol"],
  [
    ["11", "Sodium", "Na"],
    ["12", "Magnesium", "Mg"],
    ["13", "Aluminium", "Al"],
    ["14", "Silicon", "Si"],
    ["15", "Phosphorus", "P"],
    ["16", "Sulfur", "S"],
    ["17", "Chlorine", "Cl"],
    ["18", "Argon", "Ar"],
    ["19", "Potassium", "K"],
    ["20", "Calcium", "Ca"],
  ],
  "Elements 11 to 20",
);

const commonSymbolsTable = table(
  ["Element", "Symbol", "Latin name (where different)"],
  [
    ["Iron", "Fe", "Ferrum"],
    ["Copper", "Cu", "Cuprum"],
    ["Zinc", "Zn", "-"],
    ["Silver", "Ag", "Argentum"],
    ["Gold", "Au", "Aurum"],
    ["Lead", "Pb", "Plumbum"],
    ["Tin", "Sn", "Stannum"],
    ["Mercury", "Hg", "Hydrargyrum"],
  ],
  "Other common elements",
);

const usesTable = table(
  ["Element", "Common use"],
  [
    ["Copper", "Electrical wires and cables"],
    ["Iron", "Roofing sheets, nails, vehicle bodies"],
    ["Carbon", "Charcoal fuel, pencil lead"],
    ["Oxygen", "Breathing, burning, hospital oxygen"],
    ["Chlorine", "Killing germs in water"],
    ["Mercury", "?"],
  ],
  "Uses of elements",
);

const elementsAtoms = makeConcept({
  slug: "atoms-molecules-and-elements",
  title: "Atoms, molecules, elements and symbols",
  summary:
    "Describe atoms, molecules and elements, write chemical symbols for the first 20 elements and common metals, and state uses of elements.",
  lesson: {
    objectives: [
      "Define an atom, a molecule and an element",
      "Write the chemical symbols of the first 20 elements and of Fe, Cu, Zn, Ag, Au, Pb, Sn and Hg",
      "State common uses of elements",
    ],
    explanation: [
      "All matter is made of tiny particles called atoms. An element is a pure substance made of only one kind of atom; it cannot be broken down into simpler substances by chemical means. Iron, oxygen and gold are elements. There are about $118$ known elements.",
      "A molecule is a group of two or more atoms joined together. Some elements exist as molecules: oxygen gas is $\\text{O}_2$ (two oxygen atoms joined), and nitrogen is $\\text{N}_2$. A molecule of a compound has atoms of different elements, such as water, $\\text{H}_2\\text{O}$.",
      "Each element has a chemical symbol of one or two letters. The first letter is always a capital and the second, if any, is small: C is carbon but Co is cobalt. Many symbols come from English names (H, O, Na from natrium is an exception). Some come from Latin names: Fe (ferrum) for iron, Cu (cuprum) for copper, Ag (argentum) for silver, Au (aurum) for gold, Pb (plumbum) for lead, Sn (stannum) for tin and Hg (hydrargyrum) for mercury.",
      "Elements are numbered by atomic number, which is the number of protons in the atom. The Bohr model simulation shows how the electrons of the first twenty elements are arranged in shells as 2,8,8,2. Elements are useful: copper makes wires, iron makes roofing sheets, chlorine makes water safe to drink, and oxygen helps people breathe.",
    ],
    keyFacts: [
      {
        title: "Element",
        statement: "A pure substance made of one kind of atom only.",
      },
      {
        title: "Molecule",
        statement:
          "Two or more atoms joined together, e.g. $\\text{O}_2$ or $\\text{H}_2\\text{O}$.",
      },
      {
        title: "Symbols",
        statement: "First letter capital, second letter small: Na, Mg, Cl, Ca.",
      },
    ],
    workedExample: {
      problem:
        "Write the symbol of the element that has atomic number $11$, and state how many electrons are in its outer shell.",
      steps: [
        "Atomic number $11$ is sodium, symbol Na.",
        "Electrons fill shells as 2,8,1.",
        "The outer shell has $1$ electron.",
      ],
      answer: "Na; 1 electron in the outer shell",
      diagram: sim(
        { kind: "atom", protons: 11, neutrons: 12 },
        { caption: "Sodium atom: symbol Na, arrangement 2,8,1." },
      ),
    },
    commonMistakes: [
      "Writing symbols with two capital letters, such as NA instead of Na",
      "Thinking a molecule must contain different kinds of atoms (O2 is a molecule of an element)",
      "Using Hg for hydrogen: hydrogen is H and mercury is Hg",
    ],
    realLifeLink:
      "Kenyan roofing sheets are made of iron coated with zinc (galvanised), copper wire carries electricity from Kenya Power to homes, and chlorine is added to piped water in Nairobi and Mombasa to kill germs.",
    diagrams: [
      firstTenTable,
      nextTenTable,
      commonSymbolsTable,
      sim(
        { kind: "atom", protons: 6, neutrons: 6 },
        {
          caption:
            "Build atoms 1 to 20 with the sliders and read the name and symbol.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Atom",
      statement:
        "The smallest particle of an element that can take part in a chemical change.",
    },
    {
      kind: "definition",
      title: "Molecule",
      statement: "A group of two or more atoms joined together.",
    },
    {
      kind: "convention",
      title: "Chemical symbols",
      statement:
        "A symbol has one or two letters: the first is a capital letter and the second is small.",
    },
  ],
  questions: [
    vq({
      key: "sci8-elem-1",
      difficulty: "foundation",
      prompt: "Use the table. What is the chemical symbol of sodium?",
      diagram: nextTenTable,
      answer: { type: "mcq", options: ["So", "Na", "S", "N"], correctIndex: 1 },
      finalAnswer: "Na",
      steps: [
        s("Find sodium in the table", "Atomic number 11.", "B1"),
        s("Na", "Its symbol is Na.", "B1"),
      ],
    }),
    vq({
      key: "sci8-elem-2",
      difficulty: "foundation",
      prompt: "The diagram shows an atom with 6 protons. Which element is it?",
      diagram: sim(
        { kind: "atom", protons: 6, neutrons: 6, hideResult: true },
        { interactive: false },
      ),
      answer: {
        type: "mcq",
        options: ["Boron", "Nitrogen", "Oxygen", "Carbon"],
        correctIndex: 3,
      },
      finalAnswer: "Carbon",
      steps: [
        s(
          "Number of protons is the atomic number, 6",
          "Atomic number identifies the element.",
          "B1",
        ),
        s(
          "Atomic number 6 is carbon (C)",
          "Check the table of the first 20 elements.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-elem-3",
      difficulty: "standard",
      prompt: "Use the table. Which symbol stands for lead?",
      diagram: commonSymbolsTable,
      answer: {
        type: "mcq",
        options: ["Sn", "Le", "Pb", "Ag"],
        correctIndex: 2,
      },
      finalAnswer: "Pb",
      steps: [
        s(
          "Lead comes from the Latin name plumbum",
          "Symbols of some elements come from Latin.",
          "B1",
        ),
        s("Pb", "Read from the table.", "B1"),
      ],
    }),
    vq({
      key: "sci8-elem-4",
      difficulty: "standard",
      prompt:
        "What name is given to the smallest particle of an element that can take part in a chemical change?",
      answer: { type: "text", accepted: ["atom", "an atom", "the atom"] },
      finalAnswer: "Atom",
      steps: [
        s(
          "Atom",
          "An atom is the smallest particle of an element that takes part in chemical change.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-elem-5",
      difficulty: "standard",
      prompt:
        "The diagram shows an atom of chlorine. How many electrons are in its outer shell?",
      diagram: sim(
        { kind: "atom", protons: 17, neutrons: 18, hideResult: true },
        { interactive: false },
      ),
      answer: { type: "numeric", value: 7 },
      finalAnswer: "7",
      steps: [
        s("Chlorine has 17 electrons", "Same as the number of protons.", "B1"),
        s("Arrangement is 2,8,7", "Fill shells 2, 8 then the rest.", "B1"),
        s("Outer shell has 7", "The last number.", "B1"),
      ],
    }),
    vq({
      key: "sci8-elem-6",
      difficulty: "advanced",
      prompt:
        "A table lists substances and the atoms in one particle of each. Which substance is a molecule of an element?",
      diagram: table(
        ["Substance", "Atoms in one particle"],
        [
          ["Oxygen gas", "2 oxygen atoms"],
          ["Water", "2 hydrogen atoms, 1 oxygen atom"],
          ["Carbon dioxide", "1 carbon atom, 2 oxygen atoms"],
          ["Common salt", "1 sodium, 1 chlorine"],
        ],
        "Particles",
      ),
      answer: {
        type: "mcq",
        options: ["Water", "Carbon dioxide", "Oxygen gas", "Common salt"],
        correctIndex: 2,
      },
      finalAnswer: "Oxygen gas",
      steps: [
        s(
          "A molecule of an element has atoms of only one kind",
          "Only one element is present.",
          "B1",
        ),
        s(
          "Oxygen gas has 2 oxygen atoms joined",
          "The other three substances contain two different elements.",
          "B1",
        ),
        s("Oxygen gas, O2", "Answer.", "B1"),
      ],
    }),
  ],
});

const ironSulfurFlow = flow(
  "Forming a compound: iron and sulfur",
  [
    [
      "Mix iron and sulfur",
      "Iron filings and yellow sulfur powder are mixed. At this stage a magnet still pulls the iron out, so it is only a mixture.",
    ],
    [
      "Heat the mixture strongly",
      "Heating gives the energy needed for the atoms of iron and sulfur to join. The mixture glows red.",
    ],
    [
      "A chemical reaction occurs",
      "Iron atoms and sulfur atoms combine in a fixed ratio and heat is given out.",
    ],
    [
      "Iron sulfide forms",
      "A black solid compound forms. A magnet no longer attracts it and it looks nothing like iron or sulfur.",
    ],
  ],
  { caption: "Word equation: iron + sulfur -> iron sulfide." },
);

const mixtureCompareTable = table(
  ["Property", "Mixture", "Compound"],
  [
    [
      "How it forms",
      "Substances just mixed together",
      "Elements combine chemically",
    ],
    ["Proportions", "Any amount of each part", "Fixed proportions"],
    ["Properties", "Parts keep their own properties", "New properties"],
    ["Separation", "Easy by physical methods", "Needs a chemical reaction"],
    [
      "Energy change",
      "Little or none",
      "Usually heat or light is given out or taken in",
    ],
  ],
  "Compounds compared with mixtures",
);

const formulaeTable = table(
  ["Name", "Formula", "Elements present", "Atoms in one unit"],
  [
    ["Water", "H2O", "Hydrogen, oxygen", "3"],
    ["Carbon dioxide", "CO2", "Carbon, oxygen", "3"],
    ["Sodium chloride", "NaCl", "Sodium, chlorine", "2"],
    ["Calcium carbonate", "CaCO3", "Calcium, carbon, oxygen", "5"],
    ["Oxygen", "O2", "Oxygen only", "2"],
  ],
  "Simple chemical formulae",
);

const formulae = makeConcept({
  slug: "compounds-formulae-and-equations",
  title: "Compounds, formulae and word equations",
  summary:
    "Write and read simple chemical formulae, write word equations, and tell compounds from mixtures.",
  lesson: {
    objectives: [
      "Define a compound and give examples",
      "Read simple formulae: H2O, CO2, NaCl, CaCO3 and O2",
      "Write word equations for simple reactions",
      "Compare compounds with mixtures",
    ],
    explanation: [
      "A compound is a pure substance made of two or more different elements chemically joined in a fixed proportion. Water, carbon dioxide, common salt and chalk are compounds. A compound has properties very different from the elements in it: sodium is a dangerous metal and chlorine a poisonous gas, but together they make safe table salt.",
      "A chemical formula uses symbols and small numbers to show the atoms in one unit. The small number after a symbol tells how many atoms of that element: $\\text{H}_2\\text{O}$ has $2$ hydrogen atoms and $1$ oxygen atom, $\\text{CO}_2$ has $1$ carbon and $2$ oxygen atoms, NaCl has $1$ sodium and $1$ chlorine, and $\\text{CaCO}_3$ has $1$ calcium, $1$ carbon and $3$ oxygen atoms. $\\text{O}_2$ is a molecule of the element oxygen.",
      "A word equation shows a reaction using names: reactants on the left, an arrow meaning 'forms' and products on the right. For example, hydrogen + oxygen $\\rightarrow$ water, and magnesium + oxygen $\\rightarrow$ magnesium oxide. Heating chalk gives calcium carbonate $\\rightarrow$ calcium oxide + carbon dioxide.",
      "A mixture is different. Sand and salt, or air, are mixtures: the parts are just mixed, can be in any amounts and keep their own properties, so physical methods such as filtering or evaporation separate them. A compound can only be broken down by a chemical reaction. The flow chart shows iron and sulfur first as a mixture and then as the compound iron sulfide.",
    ],
    keyFacts: [
      {
        title: "Compound",
        statement:
          "Two or more elements chemically combined in a fixed proportion.",
      },
      {
        title: "Formula numbers",
        statement:
          "A small number after a symbol gives the number of atoms of that element.",
      },
      {
        title: "Word equation",
        statement: "Reactants $\\rightarrow$ products.",
      },
    ],
    workedExample: {
      problem:
        "State the elements and the total number of atoms in one unit of calcium carbonate, $\\text{CaCO}_3$.",
      steps: [
        "Symbols present: Ca, C and O, so calcium, carbon and oxygen.",
        "Atoms: Ca is $1$, C is $1$, O is $3$.",
        "Total $=1+1+3=5$ atoms.",
      ],
      answer: "Calcium, carbon and oxygen; 5 atoms",
      diagram: formulaeTable,
    },
    commonMistakes: [
      "Saying a compound is just a mixture of elements",
      "Reading CO as the same as CO2: the small number changes the compound",
      "Writing the products on the left of a word equation",
    ],
    realLifeLink:
      "Common salt, NaCl, is harvested from Lake Magadi and the coast near Malindi. Limestone, CaCO3, is heated at Bamburi to make cement.",
    diagrams: [ironSulfurFlow, formulaeTable, mixtureCompareTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Compound",
      statement:
        "A pure substance of two or more different elements chemically combined in fixed proportions.",
    },
    {
      kind: "convention",
      title: "Chemical formula",
      statement:
        "A formula shows the symbols of the elements and the number of each atom, e.g. $\\text{H}_2\\text{O}$.",
    },
    {
      kind: "property",
      title: "Compound versus mixture",
      statement:
        "A compound has new properties and fixed proportions; a mixture's parts keep their own properties.",
    },
  ],
  questions: [
    vq({
      key: "sci8-formula-1",
      difficulty: "foundation",
      prompt: "Use the table. Which is the chemical formula of water?",
      diagram: formulaeTable,
      answer: {
        type: "mcq",
        options: ["CO2", "NaCl", "H2O", "O2"],
        correctIndex: 2,
      },
      finalAnswer: "H2O",
      steps: [
        s(
          "Water is made of hydrogen and oxygen",
          "Two hydrogen atoms and one oxygen atom.",
          "B1",
        ),
        s("H2O", "Read from the table.", "B1"),
      ],
    }),
    vq({
      key: "sci8-formula-2",
      difficulty: "foundation",
      prompt: "How many atoms are in one molecule of carbon dioxide, CO2?",
      diagram: formulaeTable,
      answer: { type: "numeric", value: 3 },
      finalAnswer: "3",
      steps: [
        s("1 carbon atom", "No number means one.", "B1"),
        s("2 oxygen atoms", "The small 2.", "B1"),
        s("$1+2=3$", "Add.", "B1"),
      ],
    }),
    vq({
      key: "sci8-formula-3",
      difficulty: "standard",
      prompt:
        "Iron filings and sulfur are heated as shown. What is the missing last step?",
      diagram: flow("Iron and sulfur", [
        ["Mix iron and sulfur", "A magnet can still separate the iron."],
        ["Heat the mixture strongly", "The atoms gain energy and react."],
        ["A chemical reaction occurs", "Atoms combine and heat is given out."],
        ["?"],
      ]),
      answer: {
        type: "mcq",
        options: [
          "Iron sulfide, a black compound, forms",
          "The iron and sulfur are unchanged",
          "A mixture of gases forms",
          "Water forms",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Iron sulfide, a black compound, forms",
      steps: [
        s("Iron and sulfur react chemically", "The atoms combine.", "B1"),
        s(
          "Iron + sulfur gives iron sulfide",
          "A new black compound with new properties.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-formula-4",
      difficulty: "standard",
      prompt:
        "Use the table. Which statement correctly describes a mixture of sand and salt?",
      diagram: mixtureCompareTable,
      answer: {
        type: "mcq",
        options: [
          "Its parts are in fixed proportions",
          "Its parts keep their own properties and can be separated physically",
          "It can only be separated by a chemical reaction",
          "It has completely new properties",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "Its parts keep their own properties and can be separated physically",
      steps: [
        s(
          "In a mixture the parts are only mixed together",
          "No new substance forms.",
          "B1",
        ),
        s(
          "So the parts keep their own properties",
          "Filtering and evaporation can separate them.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-formula-5",
      difficulty: "standard",
      prompt:
        "Complete the word equation: magnesium + oxygen $\\rightarrow$ ? Name the product.",
      answer: {
        type: "text",
        accepted: ["magnesium oxide", "magnesium oxide."],
      },
      finalAnswer: "Magnesium oxide",
      steps: [
        s(
          "Reactants are magnesium and oxygen",
          "They combine chemically.",
          "B1",
        ),
        s(
          "Product named from both elements, ending in -ide",
          "Magnesium oxide.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-formula-6",
      difficulty: "advanced",
      prompt:
        "Chalk is heated as in the word equation: calcium carbonate $\\rightarrow$ calcium oxide + ?. Using the formula CaCO3, which gas is the missing product?",
      answer: {
        type: "mcq",
        options: ["Oxygen", "Hydrogen", "Water vapour", "Carbon dioxide"],
        correctIndex: 3,
      },
      finalAnswer: "Carbon dioxide",
      steps: [
        s(
          "CaCO3 contains calcium, carbon and oxygen",
          "Atoms cannot disappear.",
          "B1",
        ),
        s("Calcium oxide uses the calcium and one oxygen", "CaO.", "B1"),
        s("Remaining carbon and two oxygen make CO2", "Carbon dioxide.", "B1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Physical and chemical changes                                      */
/* ------------------------------------------------------------------ */

const changeCompareTable = table(
  ["Feature", "Physical change", "Chemical change"],
  [
    ["New substance formed?", "No", "Yes"],
    [
      "Reversible?",
      "Usually easy to reverse",
      "Usually hard or impossible to reverse",
    ],
    [
      "Energy change",
      "Small",
      "Large: heat, light or sound given out or taken in",
    ],
    ["Mass", "Stays the same", "Total mass stays the same"],
    [
      "Examples",
      "Melting ice, dissolving sugar, sublimation of iodine",
      "Burning paper, rusting, cooking, souring milk",
    ],
  ],
  "Physical and chemical changes",
);

const rustingFlow = flow(
  "How iron rusts",
  [
    [
      "Iron meets water and air",
      "An iron nail left in damp air is touched by both water and oxygen. Both are needed for rusting.",
    ],
    [
      "Iron reacts with oxygen",
      "Iron atoms slowly combine with oxygen from the air in the presence of water.",
    ],
    [
      "Hydrated iron oxide forms",
      "A new brown, flaky substance called rust forms. It is a different substance from iron.",
    ],
    [
      "Nail gets weaker and heavier",
      "The nail crumbles and its mass increases because it has gained oxygen.",
    ],
  ],
  {
    caption:
      "Word equation: iron + oxygen + water -> rust (hydrated iron oxide).",
  },
);

const copperSulfateFlow = flow(
  "Heating copper(II) sulfate crystals",
  [
    [
      "Blue crystals",
      "Hydrated copper(II) sulfate crystals are blue because they contain water.",
    ],
    [
      "Heat gently",
      "Heating drives off the water as steam, which can be seen on cooler parts of the test tube.",
    ],
    [
      "White powder remains",
      "The crystals turn to white anhydrous copper(II) sulfate. Colour has changed.",
    ],
    ["Add water", "A few drops of water are added to the cool white powder."],
    [
      "Turns blue again",
      "The powder turns blue and gets warm. The change is reversible, and the test is used to detect water.",
    ],
  ],
  { caption: "Blue crystals <-> white powder + water." },
);

const changes = makeConcept({
  slug: "physical-and-chemical-changes",
  title: "Physical and chemical changes",
  summary:
    "Compare physical and chemical changes by new substances, reversibility, energy and mass, with examples such as rusting and heating copper(II) sulfate.",
  lesson: {
    objectives: [
      "State the characteristics of physical and chemical changes",
      "Classify everyday changes as physical or chemical",
      "Describe what happens when copper(II) sulfate crystals and zinc oxide are heated",
    ],
    explanation: [
      "In a physical change no new substance is formed. Only the appearance, shape or state changes, and the change can usually be reversed. Examples are melting ice, dissolving sugar in tea, and sublimation of iodine, where solid iodine turns straight into purple vapour and back to solid on cooling. Energy changes are small.",
      "In a chemical change one or more new substances are formed. It is usually hard to reverse and has a bigger energy change, with heat, light, sound, gas or a colour change. Examples are burning paper, rusting of iron, cooking ugali, and milk going sour. The total mass is the same before and after, but a solid that gains a gas, like rusting iron, becomes heavier and burning paper loses mass only because gases escape.",
      "Heating blue copper(II) sulfate crystals drives out water and leaves a white powder. Adding water turns it blue again, so this change is reversible, yet it is a chemical change because the substance changes and heat is given out when water is added. Zinc oxide is yellow when hot and white when cold. The colour returns when it cools and no new substance forms, so this is a physical change.",
      "A good test is to ask: Is a new substance made? Can it be easily reversed? Is there a big energy change? Burning wood gives ash and smoke that you cannot turn back into wood, so it is chemical. Melting wax can be reversed by cooling, so it is physical.",
    ],
    keyFacts: [
      {
        title: "Physical change",
        statement:
          "No new substance; usually easily reversed; small energy change.",
      },
      {
        title: "Chemical change",
        statement:
          "New substance formed; usually not easily reversed; big energy change.",
      },
      { title: "Mass", statement: "Total mass is conserved in every change." },
    ],
    workedExample: {
      problem:
        "Classify souring of milk and melting of ice, giving a reason for each.",
      steps: [
        "Souring milk makes new substances such as lactic acid with a sour smell and taste.",
        "It cannot be changed back to fresh milk, so it is chemical.",
        "Melting ice only changes water from solid to liquid. No new substance forms and freezing reverses it, so it is physical.",
      ],
      answer:
        "Souring milk is a chemical change; melting ice is a physical change",
      diagram: changeCompareTable,
    },
    commonMistakes: [
      "Saying all reversible changes are physical (heating copper(II) sulfate is a chemical change)",
      "Thinking mass is lost when paper burns instead of seeing that gases escape",
      "Confusing dissolving, which is physical, with reacting",
    ],
    realLifeLink:
      "Rusting of iron roofing sheets and bicycles in coastal Mombasa, where air is damp and salty, is a chemical change; boiling water for tea and drying clothes in the sun are physical changes.",
    diagrams: [
      changeCompareTable,
      rustingFlow,
      copperSulfateFlow,
      img(
        IMG.labApparatus,
        "Laboratory apparatus including test tubes, a beaker and a Bunsen burner",
        "Apparatus used to heat solids.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Physical change",
      statement: "A change in which no new substance is formed.",
    },
    {
      kind: "definition",
      title: "Chemical change",
      statement: "A change in which one or more new substances are formed.",
    },
    {
      kind: "law",
      title: "Conservation of mass",
      statement:
        "In any change the total mass of the substances stays the same.",
    },
  ],
  questions: [
    vq({
      key: "sci8-change-1",
      difficulty: "foundation",
      prompt: "Melting of ice is which type of change?",
      answer: {
        type: "mcq",
        options: ["Chemical change", "Physical change", "Rusting", "Burning"],
        correctIndex: 1,
      },
      finalAnswer: "Physical change",
      steps: [
        s(
          "Ice and water are the same substance",
          "No new substance forms.",
          "B1",
        ),
        s("Physical change", "It can be reversed by freezing.", "B1"),
      ],
    }),
    vq({
      key: "sci8-change-2",
      difficulty: "foundation",
      prompt: "Use the table. Which of these is a chemical change?",
      diagram: changeCompareTable,
      answer: {
        type: "mcq",
        options: [
          "Burning paper",
          "Dissolving sugar",
          "Melting ice",
          "Sublimation of iodine",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Burning paper",
      steps: [
        s("Paper burns to ash, smoke and gases", "New substances form.", "B1"),
        s("Other options are physical", "No new substance in them.", "B1"),
      ],
    }),
    vq({
      key: "sci8-change-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows copper(II) sulfate crystals being heated. What colour does the powder turn when water is added?",
      diagram: flow("Heating copper(II) sulfate", [
        ["Blue crystals", "Contain water inside the crystals."],
        ["Heat gently", "Water is driven off as steam."],
        ["White powder remains", "Anhydrous copper(II) sulfate."],
        ["Add water", "A few drops of water are added."],
        ["?"],
      ]),
      answer: {
        type: "mcq",
        options: ["Black", "Green", "Blue", "Stays white"],
        correctIndex: 2,
      },
      finalAnswer: "Blue",
      steps: [
        s(
          "The white powder takes back water",
          "The change is reversible.",
          "B1",
        ),
        s("Blue again", "It also becomes warm.", "B1"),
      ],
    }),
    vq({
      key: "sci8-change-4",
      difficulty: "standard",
      prompt:
        "Zinc oxide is yellow when hot and white when cold. Which statement is correct?",
      answer: {
        type: "mcq",
        options: [
          "A new substance forms each time, so it is chemical",
          "No new substance forms and the colour change is reversed on cooling, so it is physical",
          "It is chemical because there is a colour change",
          "It is chemical because it is heated",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "It is a physical change: no new substance forms and the colour returns on cooling",
      steps: [
        s(
          "It is still zinc oxide hot or cold",
          "The substance is the same.",
          "B1",
        ),
        s("Colour returns on cooling", "Reversible, so physical.", "B1"),
      ],
    }),
    vq({
      key: "sci8-change-5",
      difficulty: "standard",
      prompt: "Why is the souring of milk called a chemical change?",
      answer: {
        type: "mcq",
        options: [
          "Because milk changes shape",
          "Because milk is heated",
          "Because the milk gets colder",
          "Because new substances with a sour taste form and it cannot be reversed",
        ],
        correctIndex: 3,
      },
      finalAnswer:
        "New substances with a sour taste form and it cannot be reversed",
      steps: [
        s(
          "Bacteria change milk sugar into lactic acid",
          "A new substance forms.",
          "B1",
        ),
        s("Fresh milk cannot be recovered", "So it is chemical.", "B1"),
      ],
    }),
    vq({
      key: "sci8-change-6",
      difficulty: "advanced",
      prompt:
        "An iron nail rusts as shown in the flow chart and the table. Find the mass of oxygen gained by the nail, in grams.",
      diagram: table(
        ["Iron nail", "Mass"],
        [
          ["Before rusting", "5.0 g"],
          ["After rusting", "5.4 g"],
        ],
        "Mass of a nail",
        "Rusting: iron + oxygen + water -> rust.",
      ),
      answer: { type: "numeric", value: 0.4, tolerance: 0.01, unit: "g" },
      finalAnswer: "0.4 g",
      steps: [
        s(
          "The nail combines with oxygen in air",
          "Rust contains oxygen from the air.",
          "B1",
        ),
        s("Mass gained = $5.4-5.0$", "Subtract the masses.", "B1"),
        s("$0.4\\ \\text{g}$", "Answer.", "B1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* States of matter and changes of state                              */
/* ------------------------------------------------------------------ */

const stateCycleFlow = net(
  "Changes of state",
  [
    ["gas", "Gas", 0.5, 0, "vapour"],
    ["solid", "Solid", 0.05, 1, "box"],
    ["liquid", "Liquid", 0.95, 1, "droplet"],
  ],
  [
    ["solid", "liquid", "Melting (heat in)", { bend: -0.14 }],
    ["liquid", "solid", "Freezing (heat out)", { bend: -0.14 }],
    ["liquid", "gas", "Boiling or evaporation", { bend: -0.14 }],
    ["gas", "liquid", "Condensation", { bend: -0.14 }],
    ["solid", "gas", "Sublimation", { bend: -0.14 }],
    ["gas", "solid", "Deposition", { bend: -0.14 }],
  ],
  [
    [
      "Solid",
      "Particles are tightly packed and vibrate in fixed positions, so a solid keeps its shape.",
      "box",
    ],
    [
      "Melting",
      "Heating gives the particles more kinetic energy until they break free of their fixed positions. Ice melts at 0 degrees Celsius.",
      "thermometer",
    ],
    [
      "Liquid",
      "Particles are close together but slide past each other, so a liquid flows and takes the shape of its container.",
      "droplet",
    ],
    [
      "Boiling or evaporation",
      "More energy lets particles escape from the liquid as a gas. Evaporation happens at the surface at any temperature; boiling happens throughout the liquid at the boiling point.",
      "flame",
    ],
    [
      "Condensation and freezing",
      "Cooling removes energy. Gas particles slow down and come together as a liquid, and further cooling makes the liquid freeze into a solid.",
      "snow",
    ],
    [
      "Sublimation",
      "Some solids, such as iodine and dry ice, change straight to a gas when heated. The reverse change, gas to solid, is called deposition.",
      "vapour",
    ],
  ],
  {
    aspect: 0.62,
    caption:
      "Heat is taken in going clockwise from solid to liquid to gas, and given out in the reverse direction.",
  },
);

const statesTable = table(
  ["State", "Arrangement of particles", "Movement", "Forces between particles"],
  [
    ["Solid", "Closely packed in a pattern", "Vibrate in place", "Very strong"],
    ["Liquid", "Close together, no pattern", "Slide past each other", "Weaker"],
    ["Gas", "Far apart", "Move fast and randomly", "Very weak"],
  ],
  "States of matter and the kinetic theory",
);

const stateChangeTable = table(
  ["Change", "From", "To", "Heat energy"],
  [
    ["Melting", "Solid", "Liquid", "Absorbed"],
    ["Boiling", "Liquid", "Gas", "Absorbed"],
    ["Condensation", "Gas", "Liquid", "Given out"],
    ["Freezing", "Liquid", "Solid", "Given out"],
    ["Sublimation", "Solid", "Gas", "Absorbed"],
  ],
  "Changes of state",
);

const states = makeConcept({
  slug: "states-of-matter-and-kinetic-theory",
  title: "States of matter and changes of state",
  summary:
    "Use the kinetic theory to describe solids, liquids and gases and explain melting, boiling, condensing, freezing and sublimation.",
  lesson: {
    objectives: [
      "Describe the arrangement and movement of particles in solids, liquids and gases",
      "Name the changes of state and say whether heat is absorbed or given out",
      "Use the kinetic theory to explain changes of state",
    ],
    explanation: [
      "Matter is made of tiny particles that are always moving. This idea is the kinetic theory of matter. In a solid the particles are closely packed and only vibrate in fixed positions, so a solid has a fixed shape and volume. In a liquid the particles are close but slide past each other, so a liquid has a fixed volume but takes the shape of its container. In a gas the particles are far apart and move fast in all directions, so a gas fills its container.",
      "When a solid is heated its particles gain kinetic energy and vibrate more. At the melting point they break free of their fixed positions and the solid melts. At the boiling point the particles in the whole liquid gain enough energy to escape as a gas. Evaporation is slower and happens only at the surface at any temperature.",
      "Cooling does the opposite. A gas cools and its particles slow down, so it condenses to a liquid. A liquid cools further and freezes to a solid. Heat energy is absorbed in melting and boiling and given out in condensing and freezing. Some solids, such as iodine and dry ice, change directly into gas without becoming liquid. This is sublimation.",
      "During a change of state the temperature stays constant while the energy is used to separate or join particles. For pure water, melting and freezing happen at $0\\ ^\\circ\\text{C}$ and boiling at $100\\ ^\\circ\\text{C}$. Changes of state are physical changes because the particles stay the same and no new substance forms.",
    ],
    keyFacts: [
      {
        title: "Solid",
        statement:
          "Fixed shape and volume; particles vibrate in fixed positions.",
      },
      {
        title: "Liquid",
        statement:
          "Fixed volume, no fixed shape; particles slide past each other.",
      },
      {
        title: "Gas",
        statement:
          "No fixed shape or volume; particles are far apart and move quickly.",
      },
    ],
    workedExample: {
      problem:
        "Explain, using the kinetic theory, why ice melts when it is heated.",
      steps: [
        "Heat energy is absorbed by the particles of ice.",
        "They gain kinetic energy and vibrate more strongly.",
        "At $0\\ ^\\circ\\text{C}$ the particles overcome the forces holding them in fixed positions and can slide past each other, so the ice becomes water.",
      ],
      answer:
        "The particles gain energy and break free of fixed positions, forming a liquid",
      diagram: stateCycleFlow,
    },
    commonMistakes: [
      "Saying particles expand or melt when a solid melts: the spaces between them change, not the particles",
      "Thinking temperature rises while a substance is melting or boiling",
      "Confusing evaporation, which is at the surface, with boiling, which is throughout the liquid",
    ],
    realLifeLink:
      "Wet clothes dry on a line in Kisumu as water evaporates, steam from a boiling sufuria condenses on the lid, and naphthalene balls used in wardrobes slowly sublime.",
    diagrams: [statesTable, stateCycleFlow, stateChangeTable, waterCycle],
  },
  principles: [
    {
      kind: "principle",
      title: "Kinetic theory",
      statement:
        "All matter is made of tiny particles that are always moving; they move faster when heated.",
    },
    {
      kind: "definition",
      title: "Sublimation",
      statement:
        "The change of a solid directly into a gas without becoming a liquid.",
    },
    {
      kind: "property",
      title: "Heat and changes of state",
      statement:
        "Heat is absorbed in melting and boiling and given out in condensing and freezing.",
    },
  ],
  questions: [
    vq({
      key: "sci8-state-1",
      difficulty: "foundation",
      prompt: "What is the name of the change of state from solid to liquid?",
      answer: {
        type: "mcq",
        options: ["Freezing", "Melting", "Condensing", "Boiling"],
        correctIndex: 1,
      },
      finalAnswer: "Melting",
      steps: [
        s("Solid to liquid", "Heat is absorbed.", "B1"),
        s("Melting", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci8-state-2",
      difficulty: "foundation",
      prompt: "Use the table. Which change turns a solid directly into a gas?",
      diagram: stateChangeTable,
      answer: {
        type: "mcq",
        options: ["Condensation", "Freezing", "Boiling", "Sublimation"],
        correctIndex: 3,
      },
      finalAnswer: "Sublimation",
      steps: [
        s("From solid to gas", "Look at the From and To columns.", "B1"),
        s("Sublimation, as in iodine", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci8-state-3",
      difficulty: "standard",
      prompt:
        "The diagram shows changes of state. What is the change marked ?, from liquid to gas?",
      diagram: net(
        "Changes of state",
        [
          ["gas", "Gas", 0.5, 0, "vapour"],
          ["solid", "Solid", 0.05, 1, "box"],
          ["liquid", "Liquid", 0.95, 1, "droplet"],
        ],
        [
          ["solid", "liquid", "Melting", { bend: -0.14 }],
          ["liquid", "solid", "Freezing", { bend: -0.14 }],
          ["liquid", "gas", "?", { bend: -0.14 }],
          ["gas", "liquid", "Condensation", { bend: -0.14 }],
        ],
        [],
        { aspect: 0.62 },
      ),
      answer: {
        type: "mcq",
        options: [
          "Freezing",
          "Condensing",
          "Sublimation",
          "Boiling or evaporation",
        ],
        correctIndex: 3,
      },
      finalAnswer: "Boiling or evaporation",
      steps: [
        s(
          "Liquid to gas needs heat",
          "Particles gain energy and escape.",
          "B1",
        ),
        s("Boiling or evaporation", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci8-state-4",
      difficulty: "standard",
      prompt: "Use the table. Which describes the particles in a gas?",
      diagram: statesTable,
      answer: {
        type: "mcq",
        options: [
          "Closely packed and vibrating",
          "Close together and sliding",
          "Far apart and moving fast and randomly",
          "Packed in a pattern with very strong forces",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Far apart and moving fast and randomly",
      steps: [
        s("Find the gas row", "Arrangement and movement columns.", "B1"),
        s(
          "Far apart, fast and random",
          "Forces between particles are very weak.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-state-5",
      difficulty: "standard",
      prompt:
        "Why does a wet cloth dry faster on a hot day than on a cold day?",
      answer: {
        type: "mcq",
        options: [
          "Particles of water gain more kinetic energy and escape faster",
          "Water particles become smaller",
          "Water particles stop moving",
          "Water changes into a new substance",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Water particles gain more kinetic energy and escape faster",
      steps: [
        s(
          "Heat gives the particles more kinetic energy",
          "They move faster.",
          "B1",
        ),
        s(
          "More particles escape the surface",
          "So evaporation is faster.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-state-6",
      difficulty: "advanced",
      prompt:
        "The table shows the melting and boiling points of substance X. What is the state of X at $25\\ ^\\circ\\text{C}$?",
      diagram: table(
        ["Substance", "Melting point", "Boiling point"],
        [["X", "-7 C", "59 C"]],
        "Fixed points of X",
      ),
      answer: {
        type: "mcq",
        options: ["Solid", "Liquid", "Gas", "Solid and gas"],
        correctIndex: 1,
      },
      finalAnswer: "Liquid",
      steps: [
        s(
          "Above melting point of -7 C, so it has melted",
          "25 is greater than -7.",
          "B1",
        ),
        s(
          "Below boiling point of 59 C, so it has not boiled",
          "25 is less than 59.",
          "B1",
        ),
        s("Liquid", "Between the two points.", "B1"),
      ],
    }),
    vq({
      key: "sci8-state-7",
      difficulty: "standard",
      prompt:
        "The diagram shows part of the water cycle. Water vapour in the clouds condenses into droplets that grow and fall onto the hills. What is the process marked ?",
      diagram: waterCycleMissing,
      answer: {
        type: "mcq",
        options: [
          "Precipitation",
          "Evaporation",
          "Transpiration",
          "Infiltration",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Precipitation",
      steps: [
        s(
          "Water falls from the clouds to the ground",
          "The arrow goes from the clouds to the land.",
          "M1",
        ),
        s("Falling rain, hail or snow is precipitation", "Answer.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Classes of fire                                                    */
/* ------------------------------------------------------------------ */

const triangleTable = table(
  ["Side of the triangle", "Example", "How to remove it", "Method"],
  [
    [
      "Fuel",
      "Wood, paper, petrol",
      "Remove burning or unburnt material",
      "Starving",
    ],
    [
      "Oxygen",
      "Air",
      "Cover the fire with a blanket, sand or foam",
      "Smothering",
    ],
    ["Heat", "Flame, spark", "Spray water", "Cooling"],
  ],
  "Fire triangle and putting out fire",
);

const co2Flow = flow(
  "How a carbon dioxide extinguisher puts out fire",
  [
    [
      "Pin pulled and handle squeezed",
      "This releases carbon dioxide gas that is stored under pressure in the cylinder.",
    ],
    [
      "Gas leaves through the horn",
      "The gas expands and becomes very cold as it comes out.",
    ],
    [
      "Gas covers the fuel",
      "Carbon dioxide is heavier than air and settles around the fire, pushing oxygen away.",
    ],
    [
      "Fire is smothered",
      "Without oxygen the fire triangle is broken and the fire goes out. The cold gas also cools the fuel a little.",
    ],
  ],
  {
    caption:
      "Carbon dioxide leaves no residue, so it is safe for electrical equipment.",
  },
);

const fireTriangle = makeConcept({
  slug: "fire-triangle-and-extinguishing",
  title: "The fire triangle and putting out fire",
  summary:
    "Explain the fire triangle and put out fire by starving, smothering or cooling.",
  lesson: {
    objectives: [
      "Name the three things needed for fire to burn",
      "Explain starving, smothering and cooling as ways of putting out fire",
      "Describe how a carbon dioxide extinguisher works",
    ],
    explanation: [
      "Fire needs three things at the same time: fuel (something to burn), heat (enough to reach the ignition temperature) and oxygen (usually from the air). We draw these as the three sides of the fire triangle. If any one side is removed, the triangle is broken and the fire goes out.",
      "Starving removes the fuel. Examples are switching off the gas supply to a burning stove, removing firewood from a fire, or making a firebreak by clearing dry grass in front of a bush fire. Smothering removes oxygen by covering the fire with a fire blanket, sand, or foam, or by putting a lid on a burning pan. Cooling removes heat, usually by spraying water on burning wood or paper.",
      "Choosing the right method matters. Water cools well but should not be used on burning cooking oil or petrol, or on electrical fires. Burning oil floats on water and spreads, and the water sinks below the hot oil and turns suddenly to steam, spitting burning oil out. Water also conducts electricity and could give an electric shock.",
      "The flow chart shows how a carbon dioxide extinguisher puts out a fire. The gas is heavier than air so it blankets the fire and keeps oxygen away. Fire safety starts with prevention: keep matches away from children, never leave a jiko or stove unattended, and store paraffin and petrol safely.",
    ],
    keyFacts: [
      {
        title: "Fire triangle",
        statement: "Fuel, heat and oxygen must all be present for fire.",
      },
      {
        title: "Methods of putting out fire",
        statement:
          "Starving removes fuel, smothering removes oxygen, cooling removes heat.",
      },
      {
        title: "Water danger",
        statement:
          "Never use water on burning oil, petrol or electrical equipment.",
      },
    ],
    workedExample: {
      problem:
        "A pan of cooking oil catches fire in a kitchen. Name the side of the triangle you remove by covering it with a lid, and the method used.",
      steps: [
        "A lid blocks air from reaching the burning oil.",
        "So oxygen is removed.",
        "Removing oxygen is called smothering.",
      ],
      answer: "Oxygen is removed; the method is smothering",
      diagram: triangleTable,
    },
    commonMistakes: [
      "Using water on oil or electrical fires",
      "Thinking a fire needs only fuel and heat",
      "Confusing starving (fuel removed) with smothering (oxygen removed)",
    ],
    realLifeLink:
      "School kitchens and homes use the same ideas: a lid on a burning sufuria, a firebreak against bush fires in Laikipia, and switching off an LPG cylinder valve when a hose burns.",
    diagrams: [
      triangleTable,
      co2Flow,
      img(
        IMG.fireSafety,
        "Fire extinguishers, a fire blanket and a bucket of sand on a school wall",
        "Fire safety equipment at school.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Fire triangle",
      statement:
        "Fire needs fuel, heat and oxygen. Removing any one puts out the fire.",
    },
    {
      kind: "property",
      title: "Starving, smothering, cooling",
      statement:
        "Starving removes fuel, smothering removes oxygen, cooling removes heat.",
    },
  ],
  questions: [
    vq({
      key: "sci8-fire-1",
      difficulty: "foundation",
      prompt: "Which three things make up the fire triangle?",
      answer: {
        type: "mcq",
        options: [
          "Water, fuel and smoke",
          "Heat, fuel and oxygen",
          "Heat, water and oxygen",
          "Fuel, carbon dioxide and heat",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Heat, fuel and oxygen",
      steps: [
        s("Fire needs something to burn: fuel", "One side.", "B1"),
        s("Fire needs heat and oxygen", "The other two sides.", "B1"),
      ],
    }),
    vq({
      key: "sci8-fire-2",
      difficulty: "foundation",
      prompt:
        "A fire blanket is placed over a small fire. Which part of the fire triangle is removed? Answer in one word.",
      diagram: img(
        IMG.fireSafety,
        "Fire extinguishers, a fire blanket and a bucket of sand on a school wall",
      ),
      answer: { type: "text", accepted: ["oxygen", "air"] },
      finalAnswer: "Oxygen",
      steps: [
        s("The blanket covers the fire", "Air cannot reach it.", "B1"),
        s("Oxygen is removed", "The fire is smothered.", "B1"),
      ],
    }),
    vq({
      key: "sci8-fire-3",
      difficulty: "standard",
      prompt:
        "Switching off the LPG cylinder valve when a hose is on fire is an example of which method?",
      answer: {
        type: "mcq",
        options: ["Cooling", "Smothering", "Starving", "Sublimation"],
        correctIndex: 2,
      },
      finalAnswer: "Starving",
      steps: [
        s(
          "Closing the valve stops the gas fuel reaching the fire",
          "Fuel is removed.",
          "B1",
        ),
        s("Removing fuel is starving", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci8-fire-4",
      difficulty: "standard",
      prompt:
        "Use the table. Spraying water on burning wood removes which side of the triangle, and by which method?",
      diagram: triangleTable,
      answer: {
        type: "mcq",
        options: [
          "Fuel by starving",
          "Oxygen by smothering",
          "Heat by cooling",
          "Oxygen by cooling",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Heat by cooling",
      steps: [
        s(
          "Water absorbs heat from the fire",
          "Temperature falls below ignition temperature.",
          "B1",
        ),
        s("Removing heat is cooling", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci8-fire-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a carbon dioxide extinguisher works. What is the missing step?",
      diagram: flow("Carbon dioxide extinguisher", [
        [
          "Pin pulled and handle squeezed",
          "Carbon dioxide gas is released from the cylinder.",
        ],
        [
          "Gas leaves through the horn",
          "The gas expands and becomes very cold.",
        ],
        [
          "Gas covers the fuel",
          "It is heavier than air and pushes oxygen away.",
        ],
        ["?"],
      ]),
      answer: {
        type: "mcq",
        options: [
          "The fire is smothered because oxygen is kept away",
          "The fuel is removed",
          "The fire gets more oxygen",
          "Water vapour fills the room",
        ],
        correctIndex: 0,
      },
      finalAnswer: "The fire is smothered because oxygen is kept away",
      steps: [
        s(
          "The gas pushes oxygen away from the fuel",
          "One side of the triangle is gone.",
          "B1",
        ),
        s("The fire is smothered", "It goes out.", "B1"),
      ],
    }),
    vq({
      key: "sci8-fire-6",
      difficulty: "advanced",
      prompt:
        "Why should water never be poured on a burning pan of cooking oil?",
      answer: {
        type: "mcq",
        options: [
          "Water removes the oxygen",
          "Water sinks below the hot oil, turns suddenly to steam and spits burning oil about",
          "Water makes the oil cold at once",
          "Water is not wet enough",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "Water sinks below the hot oil, turns to steam suddenly and spreads the burning oil",
      steps: [
        s(
          "Oil is less dense than water so water sinks below it",
          "The oil floats on top.",
          "B1",
        ),
        s(
          "Water boils instantly to steam",
          "It expands and throws burning oil out.",
          "B1",
        ),
        s("Use a lid or fire blanket to smother instead", "Safe method.", "B1"),
      ],
    }),
  ],
});

const classesTable = table(
  ["Class", "Type of fuel", "Examples"],
  [
    ["A", "Ordinary solids", "Wood, paper, cloth, grass"],
    ["B", "Flammable liquids", "Petrol, paraffin, diesel"],
    ["C", "Flammable gases", "LPG, natural gas"],
    ["D", "Metals", "Magnesium, sodium"],
    ["F or K", "Cooking oils and fats", "Cooking oil, ghee"],
    ["Electrical", "Live electrical equipment", "Sockets, wires, appliances"],
  ],
  "Classes of fire",
  "In Kenya, electrical fires are often listed alongside the classes.",
);

const extinguisherTable = table(
  ["Extinguisher", "Suitable for", "Do NOT use on"],
  [
    ["Water", "Class A", "Oil, flammable liquids, electrical"],
    ["Foam", "Class A and B", "Electrical"],
    ["Carbon dioxide", "Class B and electrical", "Metals"],
    [
      "Dry powder",
      "Class A, B, C and electrical",
      "Cooking oil fires in deep pans",
    ],
    ["Wet chemical", "Class F or K", "Electrical"],
    ["Fire blanket", "Small fires, cooking oil, clothing", "Large fires"],
    ["Sand", "Class B spills, Class D metals", "Electrical equipment"],
  ],
  "Choosing an extinguisher",
);

const passFlow = flow(
  "The PASS method",
  [
    [
      "Pull the pin",
      "Pull out the safety pin at the top of the extinguisher. This breaks the seal and lets it be used.",
    ],
    [
      "Aim the nozzle",
      "Aim at the base of the fire, not the flames, because that is where the fuel is.",
    ],
    [
      "Squeeze the handle",
      "Squeeze the lever to release the contents. Stand a safe distance away with your back to an exit.",
    ],
    [
      "Sweep side to side",
      "Sweep from side to side across the base until the fire is out. Watch in case it starts again.",
    ],
  ],
  { caption: "PASS: Pull, Aim, Squeeze, Sweep." },
);

const schoolFireFlow = flow(
  "What to do in a school fire",
  [
    [
      "Raise the alarm",
      "Shout 'Fire!' and ring the bell or whistle so everyone knows.",
    ],
    [
      "Stop work and leave",
      "Leave everything behind. Walk quickly in a line to the nearest safe exit and do not run or push.",
    ],
    [
      "Go to the assembly point",
      "Gather at the agreed open place, away from buildings, in your class group.",
    ],
    [
      "Teacher takes roll call",
      "The teacher checks that every learner is present and tells the fire team if someone is missing.",
    ],
    [
      "Call for help",
      "An adult calls the fire brigade and the headteacher. Nobody re-enters the building.",
    ],
  ],
  { caption: "Practise these steps in fire drills." },
);

const classesExt = makeConcept({
  slug: "classes-of-fire-and-extinguishers",
  title: "Classes of fire, extinguishers and fire safety",
  summary:
    "Name the classes of fire, choose the right extinguisher, use the PASS method and follow fire safety steps in school.",
  lesson: {
    objectives: [
      "Describe Class A, B, C, D and F or K fires and electrical fires",
      "Match extinguishers to classes of fire",
      "Use the PASS method and follow the steps to take in a school fire",
    ],
    explanation: [
      "Fires are put into classes by the fuel that is burning. Class A fires involve ordinary solids such as wood, paper and cloth. Class B fires involve flammable liquids such as petrol and paraffin. Class C fires involve flammable gases such as LPG. Class D fires involve metals such as magnesium. Class F (also called K) fires involve cooking oils and fats. Electrical fires start in live equipment and wiring and are often treated as a separate class in Kenya.",
      "Different extinguishers suit different fires. Water works on Class A by cooling but must never be used on liquid, oil or electrical fires. Foam smothers Class A and B fires. Carbon dioxide leaves no mess, so it suits electrical and Class B fires. Dry powder works on A, B, C and electrical fires. Wet chemical is made for cooking oil fires. A fire blanket or a bucket of dry sand can smother small fires, and sand suits spilled liquids and metals.",
      "To use an extinguisher, remember PASS: Pull the pin, Aim at the base of the fire, Squeeze the handle and Sweep from side to side. Only fight a small fire, with an exit behind you. If the fire is big, leave at once.",
      "In a school fire, raise the alarm, stop work and leave quickly in an orderly line without taking belongings, go to the assembly point, and let the teacher take a roll call. Call the fire brigade and never go back inside. Know where the exits and extinguishers are and take part in fire drills.",
    ],
    keyFacts: [
      {
        title: "Classes",
        statement:
          "A solids, B liquids, C gases, D metals, F or K cooking oils; electrical fires are also common.",
      },
      { title: "PASS", statement: "Pull, Aim, Squeeze, Sweep." },
      {
        title: "Never",
        statement: "Never use water on electrical, oil or petrol fires.",
      },
    ],
    workedExample: {
      problem:
        "A fire starts in a socket in a classroom. Name the class of fire and one extinguisher you can use.",
      steps: [
        "A fire in live electrical equipment is an electrical fire.",
        "Water conducts electricity and would be dangerous.",
        "Carbon dioxide or dry powder is safe because it does not conduct electricity.",
      ],
      answer:
        "Electrical fire; use a carbon dioxide or dry powder extinguisher",
      diagram: extinguisherTable,
    },
    commonMistakes: [
      "Aiming the extinguisher at the flames instead of the base of the fire",
      "Using a water extinguisher on an electrical fire",
      "Going back into a burning building to collect belongings",
    ],
    realLifeLink:
      "Kenyan schools have fire extinguishers along corridors and in dormitories, and fire drills teach learners to reach the assembly point. Cooking-gas fires in kiosks in Nairobi are Class C fires.",
    diagrams: [
      classesTable,
      extinguisherTable,
      passFlow,
      schoolFireFlow,
      img(
        IMG.fireSafety,
        "Water, foam, carbon dioxide and dry powder extinguishers, a fire blanket and a sand bucket on a school wall",
        "Fire safety equipment.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Classes of fire",
      statement:
        "Fires are classified by fuel: A solids, B liquids, C gases, D metals, F or K cooking oils.",
    },
    {
      kind: "principle",
      title: "Right extinguisher",
      statement:
        "The extinguisher must suit the class of fire; water must not be used on electrical or oil fires.",
    },
    {
      kind: "convention",
      title: "PASS method",
      statement: "Pull, Aim, Squeeze, Sweep.",
    },
  ],
  questions: [
    vq({
      key: "sci8-ext-1",
      difficulty: "foundation",
      prompt: "Use the table. A fire in spilt paraffin is in which class?",
      diagram: classesTable,
      answer: {
        type: "mcq",
        options: ["Class A", "Class C", "Class D", "Class B"],
        correctIndex: 3,
      },
      finalAnswer: "Class B",
      steps: [
        s("Paraffin is a flammable liquid", "Liquids are Class B.", "B1"),
        s("Class B", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci8-ext-2",
      difficulty: "foundation",
      prompt: "A fire in a pile of dry wood and paper belongs to which class?",
      answer: {
        type: "mcq",
        options: ["Class A", "Class B", "Class C", "Class F"],
        correctIndex: 0,
      },
      finalAnswer: "Class A",
      steps: [
        s("Wood and paper are ordinary solids", "Solids are Class A.", "B1"),
      ],
    }),
    vq({
      key: "sci8-ext-3",
      difficulty: "standard",
      prompt:
        "Use the table. Which extinguisher must NOT be used on an electrical fire?",
      diagram: extinguisherTable,
      answer: {
        type: "mcq",
        options: ["Carbon dioxide", "Dry powder", "Water", "None of these"],
        correctIndex: 2,
      },
      finalAnswer: "Water",
      steps: [
        s(
          "Water conducts electricity",
          "It could cause an electric shock.",
          "B1",
        ),
        s("Water", "The table lists electrical under 'Do NOT use'.", "B1"),
      ],
    }),
    vq({
      key: "sci8-ext-4",
      difficulty: "standard",
      prompt:
        "In the PASS method, what is the missing word? Pull, ?, Squeeze, Sweep.",
      diagram: flow("The PASS method", [
        ["Pull the pin", "Breaks the seal."],
        ["?"],
        ["Squeeze the handle", "Releases the contents."],
        ["Sweep side to side", "Cover the base of the fire."],
      ]),
      answer: {
        type: "text",
        accepted: ["aim", "aim the nozzle", "aim at the base"],
      },
      finalAnswer: "Aim (at the base of the fire)",
      steps: [
        s("P is Pull and S is Squeeze", "Order of PASS.", "B1"),
        s("A is Aim", "Aim at the base of the fire.", "B1"),
      ],
    }),
    vq({
      key: "sci8-ext-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows what to do in a school fire. Which step comes after leaving the building?",
      diagram: flow("School fire steps", [
        ["Raise the alarm", "Shout and ring the bell."],
        ["Stop work and leave", "Walk quickly to the exit."],
        ["?"],
        ["Teacher takes roll call", "Check everyone is present."],
        ["Call for help", "Call the fire brigade."],
      ]),
      answer: {
        type: "mcq",
        options: [
          "Go back for school bags",
          "Go to the assembly point",
          "Hide in the toilets",
          "Try to put the fire out with water",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Go to the assembly point",
      steps: [
        s(
          "After leaving, everyone gathers",
          "So a roll call can be done.",
          "B1",
        ),
        s("Assembly point", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci8-ext-6",
      difficulty: "advanced",
      prompt:
        "A pan of cooking oil is on fire in a school kitchen. Using the picture and your knowledge, which is the safest first response?",
      diagram: img(
        IMG.fireSafety,
        "Water, foam, carbon dioxide and dry powder extinguishers, a fire blanket and a sand bucket on a school wall",
      ),
      answer: {
        type: "mcq",
        options: [
          "Pour a bucket of water on the pan",
          "Carry the burning pan outside",
          "Switch off the heat and cover the pan with a fire blanket or lid",
          "Fan the flames to blow them out",
        ],
        correctIndex: 2,
      },
      finalAnswer:
        "Switch off the heat and cover the pan with a fire blanket or lid",
      steps: [
        s("This is a Class F or K fire", "Cooking oil.", "B1"),
        s(
          "Water would spread burning oil and carrying the pan is dangerous",
          "Both options are unsafe.",
          "B1",
        ),
        s("Smother with a fire blanket or lid", "Removes oxygen safely.", "B1"),
      ],
    }),
  ],
});

export const mixtures8: StrandSeed = {
  slug: "mixtures-elements-and-compounds",
  title: "Mixtures, Elements and Compounds",
  subStrands: [
    {
      slug: "elements-and-compounds",
      title: "Elements and Compounds",
      description:
        "Atoms, molecules, elements and compounds, chemical symbols and formulae, word equations, and compounds compared with mixtures.",
      concepts: [elementsAtoms, formulae],
    },
    {
      slug: "physical-and-chemical-changes",
      title: "Physical and chemical changes",
      description:
        "Physical and chemical changes, rusting, heating copper(II) sulfate, and changes of state using the kinetic theory.",
      concepts: [changes, states],
    },
    {
      slug: "classes-of-fire",
      title: "Classes of fire",
      description:
        "The fire triangle, methods of putting out fire, classes of fire, extinguishers, the PASS method and school fire safety.",
      concepts: [fireTriangle, classesExt],
    },
  ],
};
