import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseChemistryF1ExtraStrands } from "./form1_extra.ts";
import { kcseChemF1ExpandA } from "./form1_expand_a.ts";
import { kcseChemF1ExpandB } from "./form1_expand_b.ts";

const introToChemistry = makeConcept({
  slug: "introduction-to-chemistry",
  title: "Introduction to Chemistry",
  summary:
    "Define Chemistry, name its branches and uses, and apply basic laboratory safety rules.",
  lesson: {
    objectives: [
      "Define Chemistry and state its main branches",
      "Give examples of the uses of Chemistry in daily life",
      "State basic laboratory safety rules and name common apparatus",
    ],
    explanation: [
      "Chemistry is the branch of science that deals with the composition, structure, properties and reactions of matter. It studies substances at the atomic and molecular level: what they are made of, how they behave and how they change.",
      "The main branches include Organic Chemistry (carbon compounds), Inorganic Chemistry (minerals and non-carbon compounds), Physical Chemistry (energy changes and rates), Analytical Chemistry (identifying substances) and Biochemistry (chemistry of living things). Chemistry is used in medicine, agriculture, industry, food production and environmental protection.",
      "The chemistry laboratory contains apparatus such as beakers, conical flasks, test tubes, Bunsen burners, thermometers and balances. Safety rules are essential: never taste chemicals, never smell directly over a container (waft instead), wear a lab coat and goggles, handle acids carefully, and report all spills and breakages immediately.",
    ],
    keyFacts: [
      {
        title: "Chemistry",
        statement:
          "The science that studies the composition, structure, properties and reactions of matter.",
      },
      {
        title: "Organic Chemistry",
        statement: "The branch dealing with carbon compounds.",
      },
      {
        title: "Laboratory safety",
        statement:
          "Never taste chemicals, waft (do not sniff directly) to smell, wear protective clothing, and report accidents immediately.",
      },
    ],
    workedExample: {
      problem:
        "A student wants to smell a gas produced in a test tube. What should she do?",
      steps: [
        "Sniffing directly can be dangerous if the gas is toxic or corrosive.",
        "She should waft: hold the container away and use her hand to fan a little air towards her nose.",
      ],
      answer:
        "Waft the gas towards her nose — never smell directly over the container.",
    },
    commonMistakes: [
      "Thinking all chemicals can be tasted — tasting is strictly forbidden",
      "Sniffing directly over a reagent bottle or reaction mixture",
      "Confusing Physical Chemistry (energy/rates) with Organic Chemistry (carbon compounds)",
    ],
    realLifeLink:
      "Medicines, fertilisers, plastics, soaps and even the food we eat are all products of chemical research and manufacture.",
  },
  principles: [
    {
      kind: "definition",
      title: "Chemistry",
      statement:
        "The science concerned with the composition, structure, properties and reactions of matter.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-chem-intro-1",
      difficulty: "foundation",
      prompt: "What is Chemistry?",
      answer: {
        type: "mcq",
        options: [
          "The study of living things",
          "The study of matter and its changes",
          "The study of energy only",
          "The study of the earth",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "The science that studies the composition, structure, properties and reactions of matter.",
      steps: [
        s(
          "Chemistry focuses on matter: what substances are made of and how they change.",
          "Biology studies life; physics studies energy and motion more broadly.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-intro-2",
      difficulty: "standard",
      prompt:
        "Which branch of Chemistry studies carbon compounds such as fuels, plastics and foods?",
      answer: {
        type: "mcq",
        options: [
          "Inorganic Chemistry",
          "Organic Chemistry",
          "Physical Chemistry",
          "Analytical Chemistry",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Organic Chemistry",
      steps: [
        s(
          "Carbon compounds are the domain of Organic Chemistry.",
          "Inorganic Chemistry deals with minerals and non-carbon compounds.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-intro-3",
      difficulty: "standard",
      prompt:
        "State two correct safety rules when working in a chemistry laboratory.",
      answer: {
        type: "text",
        accepted: [
          "never taste chemicals; waft to smell",
          "wear a lab coat and goggles; never taste chemicals",
          "report all spills and breakages immediately",
          "do not smell directly; wear protective clothing",
        ],
      },
      finalAnswer:
        "Any two of: never taste chemicals; never smell directly (waft instead); wear a lab coat and goggles; handle acids carefully; report spills and breakages immediately.",
      steps: [
        s(
          "Many chemicals are toxic or corrosive, so tasting and direct sniffing are forbidden.",
          "Safety rules protect against poisoning and burns.",
          "B1",
        ),
        s(
          "Protective clothing and goggles shield the skin and eyes; accidents must be reported so they can be dealt with.",
          "Prevention and reporting are both required.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-intro-4",
      difficulty: "advanced",
      prompt:
        "A pharmacist checks whether a medicine sample contains the correct ingredients. Which branch of Chemistry does this work belong to, and why?",
      answer: {
        type: "text",
        accepted: [
          "analytical chemistry",
          "analytical — identifying the substances present",
          "analytical chemistry because it identifies components",
        ],
      },
      finalAnswer:
        "Analytical Chemistry, because it involves identifying and measuring the substances present in a sample.",
      steps: [
        s(
          "The task is to find out what substances are in the sample and in what amounts.",
          "Identification and measurement define analysis.",
          "B1",
        ),
        s(
          "Analytical Chemistry is the branch concerned with determining composition.",
          "It is not studying reactions (physical) or making new substances.",
          "B1",
        ),
      ],
    }),
  ],
});

const statesOfMatter = makeConcept({
  slug: "states-of-matter",
  title: "States of matter",
  summary:
    "Describe the three states of matter, the particle model, changes of state and diffusion.",
  lesson: {
    objectives: [
      "Describe the particle arrangement in solids, liquids and gases",
      "Name and explain the changes of state: melting, freezing, evaporation, condensation, sublimation",
      "Explain diffusion with reference to particle movement",
    ],
    explanation: [
      "Matter exists in three states: solid, liquid and gas. In a solid, particles are tightly packed in fixed positions and only vibrate, giving a fixed shape and volume. In a liquid, particles are close but can slide past each other, giving a fixed volume but a shape that takes the container's. In a gas, particles are far apart and move rapidly in all directions, taking both the shape and volume of the container.",
      "Changes of state involve energy changes. Melting (solid → liquid) and evaporation/boiling (liquid → gas) need heat; freezing (liquid → solid) and condensation (gas → liquid) release heat. Sublimation is the direct change from solid to gas (e.g. dry ice) or gas to solid.",
      "Diffusion is the spreading of particles from a region of high concentration to low concentration. It happens fastest in gases because gas particles move rapidly and are far apart — this is why a smell spreads through a room. Diffusion requires no energy input; it is driven by the random motion of particles.",
    ],
    keyFacts: [
      {
        title: "Solid",
        statement:
          "Particles tightly packed in fixed positions; fixed shape and volume.",
      },
      {
        title: "Liquid",
        statement:
          "Particles close but movable; fixed volume, takes the container's shape.",
      },
      {
        title: "Gas",
        statement:
          "Particles far apart and moving rapidly; no fixed shape or volume.",
      },
      {
        title: "Sublimation",
        statement:
          "Direct change from solid to gas (or gas to solid) without becoming liquid.",
      },
    ],
    workedExample: {
      problem:
        "A drop of perfume is placed in a corner of a room. After ten minutes the smell reaches the other side. Explain.",
      steps: [
        "The perfume evaporates into gas particles.",
        "Gas particles move rapidly and randomly in all directions.",
        "They spread from high to low concentration — diffusion.",
      ],
      answer:
        "Perfume particles evaporate and diffuse through the air from the corner to the rest of the room.",
    },
    commonMistakes: [
      "Saying gases have no mass — gases have mass and occupy space",
      "Confusing evaporation (surface only) with boiling (throughout the liquid)",
      "Thinking diffusion needs wind or stirring — it happens by random particle motion",
    ],
    realLifeLink:
      "Dry ice (solid carbon dioxide) sublimes directly into gas, which is why it is used to keep ice cream frozen without leaving liquid behind.",
  },
  principles: [
    {
      kind: "principle",
      title: "Particle model",
      statement:
        "Particles of matter are in constant motion; their arrangement and freedom of movement determine the state.",
    },
    {
      kind: "law",
      title: "Diffusion",
      statement:
        "Particles spread from a region of high concentration to low concentration by random motion.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-chem-states-1",
      difficulty: "foundation",
      prompt:
        "In which state of matter are the particles furthest apart and moving most rapidly?",
      answer: {
        type: "mcq",
        options: ["Solid", "Liquid", "Gas", "Plasma"],
        correctIndex: 2,
      },
      finalAnswer: "Gas",
      steps: [
        s(
          "Gas particles have the most space between them and move fastest.",
          "Solids have fixed positions; liquids are intermediate.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-states-2",
      difficulty: "standard",
      prompt:
        "Name the change of state when a solid turns directly into a gas without becoming liquid.",
      answer: {
        type: "mcq",
        options: ["Melting", "Condensation", "Sublimation", "Evaporation"],
        correctIndex: 2,
      },
      finalAnswer: "Sublimation",
      steps: [
        s(
          "Sublimation is the direct solid → gas change, e.g. dry ice.",
          "Melting goes through the liquid state; this change skips it.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-states-3",
      difficulty: "standard",
      prompt:
        "Explain why the smell of cooking food spreads quickly through a house.",
      answer: {
        type: "text",
        accepted: [
          "diffusion of gas particles",
          "smell particles diffuse through the air",
          "gas particles move randomly from high to low concentration",
        ],
      },
      finalAnswer:
        "The odour consists of gas particles that diffuse — moving randomly from the region of high concentration in the kitchen to the rest of the house.",
      steps: [
        s(
          "Cooking releases odour particles as gases.",
          "Gases consist of freely moving particles.",
          "B1",
        ),
        s(
          "The particles spread by diffusion from high to low concentration without needing wind.",
          "Diffusion is driven by random particle motion.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-states-4",
      difficulty: "advanced",
      prompt:
        "A sealed syringe containing air is compressed. State and explain what happens to the particles inside.",
      answer: {
        type: "text",
        accepted: [
          "particles are forced closer together",
          "volume decreases; particles get closer",
          "they are compressed into a smaller space",
        ],
      },
      finalAnswer:
        "The gas particles are forced closer together into a smaller volume; the pressure increases because the same number of particles now occupy less space.",
      steps: [
        s(
          "Compressing the syringe reduces the volume available to the gas.",
          "The number of particles stays the same.",
          "B1",
        ),
        s(
          "The particles are pushed closer together, raising the pressure.",
          "More particles per unit volume means higher pressure.",
          "B1",
        ),
      ],
    }),
  ],
});

const atomicStructure = makeConcept({
  slug: "atomic-structure",
  title: "Atomic structure",
  summary:
    "Describe the structure of the atom, the subatomic particles and atomic number and mass number.",
  lesson: {
    objectives: [
      "Describe the structure of an atom",
      "State the charges and relative masses of protons, neutrons and electrons",
      "Distinguish atomic number from mass number and define isotopes",
    ],
    explanation: [
      "An atom consists of a dense central nucleus surrounded by electrons. The nucleus contains protons (positively charged) and neutrons (no charge); electrons (negatively charged) occupy shells or energy levels around the nucleus. In a neutral atom, the number of protons equals the number of electrons.",
      "The atomic number is the number of protons in the nucleus — it identifies the element. The mass number is the total number of protons and neutrons. Electrons have negligible mass, so the mass number approximates the mass of the atom.",
      "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons, giving different mass numbers. For example, carbon-12 and carbon-14 are both carbon (6 protons) but have 6 and 8 neutrons respectively. Isotopes have identical chemical properties but different physical properties such as density.",
    ],
    keyFacts: [
      {
        title: "Proton",
        statement:
          "Positively charged particle in the nucleus; defines the atomic number.",
      },
      {
        title: "Neutron",
        statement:
          "Neutral particle in the nucleus; contributes to mass number.",
      },
      {
        title: "Electron",
        statement:
          "Negatively charged particle in shells around the nucleus; negligible mass.",
      },
      {
        title: "Atomic number",
        statement: "The number of protons in the nucleus.",
      },
      {
        title: "Isotopes",
        statement:
          "Atoms of the same element with the same protons but different neutrons.",
      },
    ],
    workedExample: {
      problem:
        "An atom has atomic number 11 and mass number 23. How many protons, neutrons and electrons does it have?",
      steps: [
        "Atomic number 11 means 11 protons.",
        "Neutral atom, so 11 electrons.",
        "Neutrons = mass number − atomic number = 23 − 11 = 12.",
      ],
      answer: "11 protons, 11 electrons and 12 neutrons.",
    },
    commonMistakes: [
      "Thinking electrons are inside the nucleus — they occupy shells outside",
      "Confusing mass number with atomic mass — mass number counts protons plus neutrons",
      "Believing isotopes are different elements — they are the same element",
    ],
    realLifeLink:
      "Carbon-14 isotopes are used in archaeology to date ancient bones and artefacts.",
  },
  principles: [
    {
      kind: "definition",
      title: "Atomic number",
      statement:
        "The number of protons in the nucleus of an atom; it identifies the element.",
    },
    {
      kind: "definition",
      title: "Isotope",
      statement:
        "Atoms of the same element with the same number of protons but different numbers of neutrons.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-chem-atom-1",
      difficulty: "foundation",
      prompt:
        "Which particle is positively charged and found inside the nucleus?",
      answer: {
        type: "mcq",
        options: ["Electron", "Neutron", "Proton", "Molecule"],
        correctIndex: 2,
      },
      finalAnswer: "Proton",
      steps: [
        s(
          "Protons carry a positive charge and sit in the nucleus with neutrons.",
          "Electrons are negative and orbit outside.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-atom-2",
      difficulty: "standard",
      prompt:
        "An atom has atomic number 6 and mass number 12. How many protons, neutrons and electrons does it contain?",
      answer: {
        type: "text",
        accepted: ["6 protons, 6 neutrons, 6 electrons", "6p 6n 6e"],
      },
      finalAnswer: "6 protons, 6 neutrons and 6 electrons",
      steps: [
        s(
          "Atomic number 6 = 6 protons; neutral atom = 6 electrons.",
          "Protons define the element; electrons balance charge.",
          "M1",
        ),
        s(
          "Neutrons = mass number − atomic number = 12 − 6 = 6.",
          "Mass number counts protons plus neutrons.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-atom-3",
      difficulty: "standard",
      prompt: "What are isotopes? Give an example.",
      answer: {
        type: "text",
        accepted: [
          "same element, different neutrons",
          "atoms with same protons but different mass numbers",
          "carbon-12 and carbon-14",
        ],
      },
      finalAnswer:
        "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons, e.g. carbon-12 and carbon-14.",
      steps: [
        s(
          "Isotopes share the atomic number (same element) but differ in neutron number.",
          "That gives them different mass numbers.",
          "B1",
        ),
        s(
          "Example: carbon-12 has 6 neutrons, carbon-14 has 8 neutrons — both are carbon.",
          "Chemical properties stay the same; physical properties differ.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-atom-4",
      difficulty: "advanced",
      prompt:
        "Explain why all isotopes of an element have identical chemical properties.",
      answer: {
        type: "text",
        accepted: [
          "same number of protons and electrons",
          "chemical behaviour depends on electrons; isotopes have same electrons",
          "same atomic number means same electron arrangement",
        ],
      },
      finalAnswer:
        "Chemical properties depend on the electron arrangement, and isotopes have the same number of protons and therefore the same number of electrons in a neutral atom; only neutron numbers differ.",
      steps: [
        s(
          "Isotopes differ only in neutron number; protons and electrons are the same.",
          "The nucleus differs, the electron cloud does not.",
          "B1",
        ),
        s(
          "Chemical reactions involve electrons, so identical electron arrangement means identical chemistry.",
          "Neutrons affect mass, not chemical behaviour.",
          "B1",
        ),
      ],
    }),
  ],
});

const periodicTable = makeConcept({
  slug: "the-periodic-table",
  title: "The periodic table",
  summary:
    "Describe the layout of the periodic table and the properties of groups and periods.",
  lesson: {
    objectives: [
      "Describe the layout of the periodic table: groups and periods",
      "Distinguish metals from non-metals and their positions",
      "State properties that vary across periods and down groups",
    ],
    explanation: [
      "The periodic table arranges elements in order of increasing atomic number. Elements in the same vertical column form a group and have similar chemical properties because they have the same number of electrons in their outer shell. Elements in the same horizontal row form a period.",
      "Group 1 contains the alkali metals (lithium, sodium, potassium) — soft, reactive metals that form +1 ions. Group 7 contains the halogens (fluorine, chlorine, bromine, iodine) — reactive non-metals that form −1 ions. Group 0 (or 18) contains the noble gases — unreactive gases with full outer shells.",
      "Across a period from left to right, elements change from metallic to non-metallic. Metals occupy the left and centre of the table; non-metals occupy the right. Down a group, metallic character increases. Metals are generally shiny, good conductors of heat and electricity, and malleable; non-metals are dull, poor conductors and brittle.",
    ],
    keyFacts: [
      {
        title: "Group",
        statement:
          "A vertical column; elements in a group have similar chemical properties.",
      },
      {
        title: "Period",
        statement:
          "A horizontal row of elements in order of increasing atomic number.",
      },
      {
        title: "Group 1",
        statement: "Alkali metals — reactive metals forming +1 ions.",
      },
      {
        title: "Group 7",
        statement: "Halogens — reactive non-metals forming −1 ions.",
      },
      {
        title: "Group 0/18",
        statement: "Noble gases — unreactive gases with full outer shells.",
      },
    ],
    workedExample: {
      problem:
        "An element is a soft metal that reacts violently with water and forms a +1 ion. Which group does it belong to?",
      steps: [
        "Reactivity with water and +1 ion formation are hallmarks of alkali metals.",
        "Alkali metals are in Group 1.",
      ],
      answer: "Group 1 (alkali metals).",
    },
    commonMistakes: [
      "Thinking elements in a period have similar properties — similarity is down groups",
      "Confusing Group 1 (alkali metals) with Group 2 (alkaline earth metals)",
      "Believing noble gases are completely inert in all conditions",
    ],
    realLifeLink:
      "Sodium and potassium (Group 1) are essential for nerve function but must be handled carefully because they react violently with water.",
  },
  principles: [
    {
      kind: "convention",
      title: "Periodic table",
      statement:
        "Elements are arranged by increasing atomic number; groups share outer-shell electrons, periods share electron shells.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-chem-table-1",
      difficulty: "foundation",
      prompt:
        "Elements in the same vertical column of the periodic table belong to the same...",
      answer: {
        type: "mcq",
        options: ["Period", "Group", "Block", "Series"],
        correctIndex: 1,
      },
      finalAnswer: "Group",
      steps: [
        s(
          "Vertical columns are groups; horizontal rows are periods.",
          "Group members share outer-shell electrons and similar properties.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-table-2",
      difficulty: "standard",
      prompt: "Which group of the periodic table contains the halogens?",
      answer: {
        type: "mcq",
        options: ["Group 1", "Group 2", "Group 7", "Group 0"],
        correctIndex: 2,
      },
      finalAnswer: "Group 7",
      steps: [
        s(
          "Halogens — fluorine, chlorine, bromine, iodine — are in Group 7.",
          "They are reactive non-metals forming −1 ions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-table-3",
      difficulty: "standard",
      prompt: "Give three properties typical of metals in the periodic table.",
      answer: {
        type: "text",
        accepted: [
          "shiny, conduct electricity, malleable",
          "good conductors of heat and electricity; malleable",
          "lustrous, ductile, good conductors",
        ],
      },
      finalAnswer:
        "Metals are typically shiny/lustrous, good conductors of heat and electricity, and malleable and ductile.",
      steps: [
        s(
          "Metals have a lustrous appearance and conduct heat and electricity well.",
          "These properties come from their structure.",
          "B1",
        ),
        s(
          "They are malleable (can be beaten into sheets) and ductile (drawn into wires).",
          "Physical properties distinguish metals from non-metals.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-table-4",
      difficulty: "advanced",
      prompt:
        "Explain why the noble gases in Group 0 are generally unreactive.",
      answer: {
        type: "text",
        accepted: [
          "full outer shell of electrons",
          "stable electron configuration needs no gain or loss",
          "outermost shell is complete",
        ],
      },
      finalAnswer:
        "Noble gases have a full outer electron shell, a stable configuration that does not need to gain, lose or share electrons, so they rarely form compounds.",
      steps: [
        s(
          "Reactivity depends on achieving a stable electron arrangement.",
          "Most elements react to fill or empty their outer shell.",
          "B1",
        ),
        s(
          "Noble gases already have complete outer shells, so they have no drive to react.",
          "Stability explains their inertness.",
          "B1",
        ),
      ],
    }),
  ],
});

const chemicalReactions = makeConcept({
  slug: "chemical-reactions",
  title: "Chemical reactions",
  summary:
    "Classify chemical reactions as combination, decomposition or displacement and interpret simple word equations.",
  lesson: {
    objectives: [
      "Identify the signs of a chemical reaction",
      "Classify reactions as combination, decomposition or displacement",
      "Write simple word equations for common reactions",
    ],
    explanation: [
      "A chemical reaction is a process in which one or more substances change into new substances with different properties. Signs of a reaction include a colour change, gas bubbles, formation of a precipitate, a temperature change or emission of light.",
      "The main types are combination (two or more substances join to form one product, e.g. hydrogen + oxygen → water), decomposition (one substance breaks into two or more products, e.g. heating calcium carbonate → calcium oxide + carbon dioxide) and displacement (a more reactive element replaces a less reactive one in a compound, e.g. zinc + copper sulphate → zinc sulphate + copper).",
      "Word equations describe reactions using names: reactants on the left, products on the right, joined by an arrow. For example: magnesium + oxygen → magnesium oxide. The arrow means 'reacts to form'. Balancing equations with formulae comes later; at this stage word equations are enough.",
    ],
    keyFacts: [
      {
        title: "Signs of reaction",
        statement:
          "Colour change, gas evolution, precipitate, temperature change, light emission.",
      },
      {
        title: "Combination",
        statement: "Two or more reactants combine to form one product.",
      },
      {
        title: "Decomposition",
        statement: "One reactant breaks down into two or more products.",
      },
      {
        title: "Displacement",
        statement:
          "A more reactive element displaces a less reactive one from its compound.",
      },
    ],
    workedExample: {
      problem:
        "Classify: calcium carbonate → calcium oxide + carbon dioxide (on heating).",
      steps: [
        "One reactant produces two products.",
        "A single substance breaking into several is decomposition.",
      ],
      answer: "Decomposition.",
    },
    commonMistakes: [
      "Confusing combination with decomposition — count the number of products",
      "Thinking a state change (melting) is a chemical reaction — no new substance forms",
      "Writing products on the left side of the equation",
    ],
    realLifeLink:
      "Rusting of iron, burning of fuel and digestion of food are all chemical reactions essential to technology and life.",
  },
  principles: [
    {
      kind: "definition",
      title: "Chemical reaction",
      statement:
        "A process in which substances change into new substances with different chemical properties.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-chem-reactions-1",
      difficulty: "foundation",
      prompt: "Which of these is a sign that a chemical reaction has occurred?",
      answer: {
        type: "mcq",
        options: [
          "Change of state from solid to liquid",
          "Formation of a gas bubble",
          "Dissolving salt in water",
          "Melting ice",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Formation of a gas bubble",
      steps: [
        s(
          "Gas evolution, precipitate formation, colour change and temperature change indicate new substances forming.",
          "State changes and dissolving are physical, not chemical.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-reactions-2",
      difficulty: "standard",
      prompt: "Classify the reaction: hydrogen + oxygen → water.",
      answer: {
        type: "mcq",
        options: [
          "Decomposition",
          "Displacement",
          "Combination",
          "Neutralisation",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Combination",
      steps: [
        s(
          "Two reactants join to form a single product.",
          "Many-to-one is the definition of combination.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-reactions-3",
      difficulty: "standard",
      prompt:
        "Write a word equation for the reaction between zinc and copper(II) sulphate, in which zinc displaces copper.",
      answer: {
        type: "text",
        accepted: [
          "zinc + copper sulphate → zinc sulphate + copper",
          "zinc + copper(II) sulphate -> zinc sulphate + copper",
        ],
      },
      finalAnswer: "Zinc + copper(II) sulphate → zinc sulphate + copper",
      steps: [
        s(
          "Reactants are zinc and copper(II) sulphate.",
          "Reactants go on the left of the arrow.",
          "B1",
        ),
        s(
          "Zinc is more reactive, so it displaces copper to form zinc sulphate.",
          "The products are zinc sulphate and copper metal.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-reactions-4",
      difficulty: "advanced",
      prompt:
        "A student heats a green solid and observes a colourless gas and a black solid remaining. Explain why this is a chemical reaction, not just a change of state.",
      answer: {
        type: "text",
        accepted: [
          "new substances with different properties form",
          "the products differ chemically from the reactant",
          "colour change and gas evolution show new substances",
        ],
      },
      finalAnswer:
        "A chemical reaction has occurred because new substances (a colourless gas and a black solid) with properties different from the green solid have been formed — evidence includes the colour change and gas evolution.",
      steps: [
        s(
          "The products are chemically different from the original substance.",
          "New substances define a chemical reaction.",
          "B1",
        ),
        s(
          "Observable signs — gas evolution and colour change — confirm the change.",
          "Physical changes like melting do not produce new substances.",
          "B1",
        ),
      ],
    }),
  ],
});

/** KCSE Form 1 Chemistry seed, kept separate from CBE grades. */
export const kcseChemistryForm1: GradeSeed = {
  subject: "kcse-chemistry",
  grade: 1,
  strands: [
    {
      slug: "introduction-to-chemistry",
      title: "Introduction to Chemistry",
      subStrands: [
        {
          slug: "what-is-chemistry",
          title: "What is Chemistry?",
          description:
            "Branches of Chemistry, uses in daily life and laboratory safety.",
          concepts: [introToChemistry],
        },
      ],
    },
    {
      slug: "states-of-matter",
      title: "States of Matter",
      subStrands: [
        {
          slug: "the-three-states",
          title: "The three states",
          description: "Particle model, changes of state and diffusion.",
          concepts: [statesOfMatter],
        },
      ],
    },
    {
      slug: "atomic-structure-and-periodic-table",
      title: "Atomic Structure and the Periodic Table",
      subStrands: [
        {
          slug: "the-atom",
          title: "The atom",
          description:
            "Subatomic particles, atomic and mass numbers, and isotopes.",
          concepts: [atomicStructure],
        },
        {
          slug: "periodic-table",
          title: "The periodic table",
          description: "Groups, periods, metals and non-metals.",
          concepts: [periodicTable],
        },
      ],
    },
    {
      slug: "chemical-reactions",
      title: "Chemical Reactions",
      subStrands: [
        {
          slug: "types-of-reactions",
          title: "Types of reactions",
          description:
            "Combination, decomposition and displacement reactions with word equations.",
          concepts: [chemicalReactions],
        },
      ],
    },
    ...kcseChemistryF1ExtraStrands,
    ...kcseChemF1ExpandA,
    ...kcseChemF1ExpandB,
  ],
};
