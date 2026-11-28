import type { SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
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
} from "../../science/_helpers.ts";

/* Grade 10 Chemistry, Strand "Inorganic Chemistry", part B.
 * Sub-strands: chemical bonding, periodicity. */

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

/** Bohr-model atom or ion. Frozen (no readout) when used in a question. */
const atomQ = (
  protons: number,
  neutrons: number,
  electrons?: number,
): Diagram =>
  sim(
    {
      kind: "atom",
      protons,
      neutrons,
      ...(electrons !== undefined ? { electrons } : {}),
      hideResult: true,
    },
    { interactive: false },
  );

const atomLive = (
  protons: number,
  neutrons: number,
  electrons?: number,
  caption?: string,
): Diagram =>
  sim(
    {
      kind: "atom",
      protons,
      neutrons,
      ...(electrons !== undefined ? { electrons } : {}),
    },
    caption ? { caption } : {},
  );

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                     */
/* ------------------------------------------------------------------ */

/** Formation of the ionic bond in sodium chloride. Pass "?" to hide the final node. */
const naclNet = (bondLabel: string): Diagram =>
  net(
    "Formation of the ionic bond in sodium chloride",
    [
      ["na", "Na atom (2,8,1)", 0.14, 0.2, "atom", "store"],
      ["cl", "Cl atom (2,8,7)", 0.14, 0.8, "atom", "store"],
      ["nai", "Na+ ion (2,8)", 0.5, 0.2, "atom", "store"],
      ["cli", "Cl- ion (2,8,8)", 0.5, 0.8, "atom", "store"],
      ["bond", bondLabel, 0.87, 0.5, "magnet", "result"],
    ],
    [
      ["na", "nai", "loses 1 e-"],
      ["cl", "cli", "gains 1 e-"],
      ["na", "cl", "e- moves across", { dashed: true }],
      ["nai", "bond", "attract"],
      ["cli", "bond", "attract"],
    ],
    [
      [
        "Sodium atom",
        "Sodium (2,8,1) has one electron in its outer shell, which it can lose easily.",
      ],
      [
        "Chlorine atom",
        "Chlorine (2,8,7) needs just one more electron to fill its outer shell.",
      ],
      [
        "Electron transfer",
        "The sodium atom gives its outer electron to the chlorine atom, forming Na+ (2,8) and Cl- (2,8,8).",
      ],
      [
        "Attraction",
        "The oppositely charged ions attract each other strongly. This electrostatic attraction is the ionic bond.",
      ],
    ],
    {
      aspect: 0.7,
      caption: "A metal atom gives electrons to a non-metal atom.",
    },
  );

/** Decision tree for predicting the type of bond between two elements. */
const bondTree = (ionicLabel: string): Diagram =>
  net(
    "Predicting the type of bonding",
    [
      ["q1", "Metal and non-metal?", 0.5, 0.1, "search", "decision"],
      ["ionic", ionicLabel, 0.13, 0.5, "zap", "result"],
      ["q2", "Two non-metals?", 0.72, 0.45, "search", "decision"],
      ["cov", "Covalent bond", 0.42, 0.9, "atom", "result"],
      ["met", "Metallic bond (metals only)", 0.82, 0.9, "magnet", "result"],
    ],
    [
      ["q1", "ionic", "Yes"],
      ["q1", "q2", "No"],
      ["q2", "cov", "Yes"],
      ["q2", "met", "No"],
    ],
    [
      [
        "Look at the elements",
        "Decide whether each element is a metal or a non-metal using its position in the periodic table.",
      ],
      ["Metal + non-metal", "Electrons are transferred, so the bond is ionic."],
      [
        "Non-metal + non-metal",
        "Electrons are shared, so the bond is covalent.",
      ],
      [
        "Metal + metal",
        "Positive ions sit in a sea of delocalised electrons, so the bond is metallic.",
      ],
    ],
    { aspect: 0.75 },
  );

const propertiesTable = table(
  [
    "Substance",
    "Structure",
    "Melting point (°C)",
    "Conducts as solid",
    "Conducts when molten",
  ],
  [
    ["Sodium chloride", "Giant ionic", "801", "No", "Yes"],
    ["Magnesium oxide", "Giant ionic", "2852", "No", "Yes"],
    ["Copper", "Giant metallic", "1085", "Yes", "Yes"],
    ["Diamond", "Giant covalent", "3550", "No", "No"],
    ["Water", "Simple molecular", "0", "No", "No"],
    ["Methane", "Simple molecular", "-182", "No", "No"],
    ["Iodine", "Simple molecular", "114", "No", "No"],
  ],
  "Structure and properties of some substances",
);

const coTable = (methaneShared: string) =>
  table(
    ["Molecule", "Shared pairs", "Lone pairs (all atoms)"],
    [
      ["H2", "1", "0"],
      ["Cl2", "1", "6"],
      ["H2O", "2", "2"],
      ["CH4", methaneShared, "0"],
      ["CO2", "4", "4"],
      ["N2", "3", "2"],
    ],
    "Covalent bonding in some molecules",
  );

const period3Radii = {
  type: "barChart",
  categories: ["Na", "Mg", "Al", "Si", "P", "S", "Cl"],
  values: [186, 160, 143, 118, 110, 104, 99],
  xLabel: "Element in period 3",
  yLabel: "Atomic radius (pm)",
  yStep: 40,
  caption: "Atomic radius decreases across period 3.",
} satisfies Diagram;

const period3IonisationLine = {
  type: "lineGraph",
  categories: ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"],
  values: [496, 738, 578, 786, 1012, 1000, 1251, 1521],
  xLabel: "Element in period 3",
  yLabel: "First ionisation energy (kJ/mol)",
  yStep: 300,
  caption: "First ionisation energy generally rises across period 3.",
} satisfies Diagram;

const group1IonisationLine = {
  type: "lineGraph",
  categories: ["Li", "Na", "K", "Rb"],
  values: [520, 496, 419, 403],
  xLabel: "Group 1 element",
  yLabel: "First ionisation energy (kJ/mol)",
  yStep: 100,
  caption: "Ionisation energy falls down group 1.",
} satisfies Diagram;

const group1MeltingLine = {
  type: "lineGraph",
  categories: ["Li", "Na", "K", "Rb"],
  values: [181, 98, 63, 39],
  xLabel: "Group 1 element",
  yLabel: "Melting point (°C)",
  yStep: 50,
  caption: "Melting point falls down group 1.",
} satisfies Diagram;

const oxideTable = table(
  ["Oxide", "Bonding and structure", "Nature"],
  [
    ["Na2O", "Ionic", "Basic (forms alkaline NaOH)"],
    ["MgO", "Ionic", "Basic"],
    ["Al2O3", "Ionic, giant lattice", "Amphoteric"],
    ["SiO2", "Giant covalent", "Acidic"],
    ["P4O10", "Simple molecular", "Acidic"],
    ["SO2", "Simple molecular", "Acidic"],
  ],
  "Oxides of period 3 elements",
);

/* ================================================================== */
/* CHEMICAL BONDING                                                    */
/* ================================================================== */

const ionicBonding = makeConcept({
  slug: "why-atoms-bond-and-ionic-bonding",
  title: "Why atoms bond and ionic bonding",
  summary:
    "Explain why atoms bond, and describe how ionic bonds form in NaCl and MgO by electron transfer.",
  lesson: {
    objectives: [
      "Explain why atoms bond in terms of full outer shells",
      "Describe the formation of positive and negative ions by loss or gain of electrons",
      "Describe the ionic bonds in sodium chloride and magnesium oxide",
      "Work out the formula of a simple ionic compound from the ion charges",
    ],
    explanation: [
      "Noble gases such as helium, neon and argon hardly react because their outer shells are full (2 electrons for helium, 8 for the others). Atoms of other elements are less stable. They bond with other atoms to obtain a full outer shell, either by transferring electrons or by sharing them.",
      "In ionic bonding, a metal atom gives electrons to a non-metal atom. Sodium (2,8,1) loses its one outer electron to become a sodium ion, Na+ (2,8). Chlorine (2,8,7) gains that electron to become a chloride ion, Cl- (2,8,8). An ion is an atom that has gained or lost electrons, so its number of electrons is not equal to its number of protons. Na+ has 11 protons but 10 electrons.",
      "The positive and negative ions attract each other by strong electrostatic forces. This attraction is the ionic bond. In a dot-and-cross diagram you show the sodium atom with one cross in its outer shell, the chlorine atom with seven dots and one cross, and then both ions with full outer shells of eight and square brackets showing the charges.",
      "In magnesium oxide, magnesium (2,8,2) loses two electrons to form Mg2+ (2,8), and oxygen (2,6) gains two electrons to form O2- (2,8). One Mg2+ balances one O2-, so the formula is MgO. In magnesium chloride, one Mg2+ needs two Cl- ions, so the formula is MgCl2. The total positive charge always equals the total negative charge.",
      "Ionic compounds do not exist as single pairs of ions. Each ion is surrounded by oppositely charged ions in all directions, forming a giant ionic lattice. Group 1 metals form 1+ ions, group 2 form 2+ ions, group 3 form 3+ ions, while group 5, 6 and 7 non-metals form 3-, 2- and 1- ions.",
    ],
    keyFacts: [
      {
        title: "Ionic bond",
        statement:
          "The electrostatic attraction between oppositely charged ions formed by electron transfer from a metal to a non-metal.",
      },
      {
        title: "Ions",
        statement:
          "Atoms that have lost electrons form positive ions; atoms that have gained electrons form negative ions.",
      },
      {
        title: "Formula",
        statement:
          "The total positive charge equals the total negative charge, for example Mg2+ and 2 Cl- give MgCl2.",
      },
    ],
    workedExample: {
      problem:
        "Describe, using electron arrangements, how the ionic bond in magnesium oxide forms.",
      diagram: atomLive(
        12,
        12,
        10,
        "A magnesium ion has 12 protons but only 10 electrons.",
      ),
      steps: [
        "Magnesium has the electron arrangement 2,8,2. It loses its two outer electrons to form Mg2+ (2,8).",
        "Oxygen has the arrangement 2,6. It gains two electrons to form O2- (2,8).",
        "Both ions now have full outer shells.",
        "The Mg2+ and O2- ions attract each other strongly. This electrostatic attraction is the ionic bond in MgO.",
      ],
      answer:
        "Mg (2,8,2) transfers 2 electrons to O (2,6), forming Mg2+ and O2-, which attract to form MgO.",
    },
    commonMistakes: [
      "Saying that electrons are shared in an ionic bond (they are transferred)",
      "Forgetting the charge on an ion, or writing Cl2- instead of Cl-",
      "Writing the formula of magnesium chloride as MgCl instead of MgCl2",
    ],
    realLifeLink:
      "Common salt from the Malindi salt works is sodium chloride, a giant ionic lattice, and the white tablets of magnesium oxide in antacid medicine are also ionic compounds.",
    diagrams: [
      naclNet("Ionic bond (NaCl lattice)"),
      atomLive(11, 12, 10, "Sodium ion: 11 protons, 10 electrons, charge 1+."),
      table(
        ["Ion", "Charge", "Electron arrangement"],
        [
          ["Na+", "1+", "2,8"],
          ["Mg2+", "2+", "2,8"],
          ["Al3+", "3+", "2,8"],
          ["Cl-", "1-", "2,8,8"],
          ["O2-", "2-", "2,8"],
        ],
        "Common ions",
        "Each ion has a full outer shell like a noble gas.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Ionic bond",
      statement:
        "Electrostatic attraction between oppositely charged ions, formed when a metal transfers electrons to a non-metal.",
    },
    {
      kind: "principle",
      title: "Charge balance",
      statement:
        "The total positive charge equals the total negative charge in an ionic compound.",
    },
  ],
  questions: [
    vq({
      key: "chem10-bond-1",
      difficulty: "foundation",
      prompt:
        "The diagram shows a sodium ion with 11 protons and 10 electrons. What is the charge on this ion?",
      diagram: atomQ(11, 12, 10),
      answer: mcq(["1+", "1-", "2+", "0 (neutral)"], 0),
      finalAnswer: "1+",
      steps: [
        s(
          "11 protons and 10 electrons",
          "Read the numbers from the diagram.",
          "B1",
        ),
        s(
          "Charge $=11-10=+1$",
          "More protons than electrons gives a positive ion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-2",
      difficulty: "foundation",
      prompt:
        "Study the flow chart for sodium chloride. Name the type of bond in the box marked ?.",
      diagram: naclNet("?"),
      answer: text(
        "ionic bond",
        "ionic",
        "an ionic bond",
        "ionic bonding",
        "electrovalent",
        "electrovalent bond",
      ),
      finalAnswer: "Ionic bond",
      steps: [
        s(
          "A metal atom gives an electron to a non-metal atom",
          "Electron transfer forms oppositely charged ions.",
          "B1",
        ),
        s(
          "Ionic bond",
          "The attraction between Na+ and Cl- is an ionic bond.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-3",
      difficulty: "standard",
      prompt:
        "The chloride ion shown has 17 protons and a charge of 1-. How many electrons does it have?",
      diagram: atomQ(17, 18, 18),
      answer: num(18, "electrons"),
      finalAnswer: "18 electrons",
      steps: [
        s(
          "A 1- charge means one more electron than protons",
          "The ion is formed when the atom gains one electron.",
          "M1",
        ),
        s("$17+1=18$ electrons", "Arrangement 2,8,8.", "A1"),
      ],
    }),
    vq({
      key: "chem10-bond-4",
      difficulty: "standard",
      prompt: "Use the table to decide the formula of magnesium chloride.",
      diagram: table(
        ["Element", "Electron arrangement", "Ion formed"],
        [
          ["Magnesium", "2,8,2", "Mg2+"],
          ["Chlorine", "2,8,7", "Cl-"],
        ],
      ),
      answer: mcq(["MgCl", "MgCl2", "Mg2Cl", "Mg2Cl2"], 1),
      finalAnswer: "MgCl2",
      steps: [
        s("Ions are Mg2+ and Cl-", "Read the charges from the table.", "B1"),
        s(
          "One Mg2+ (2+) needs two Cl- (2-) to balance charge",
          "Total positive charge equals total negative charge.",
          "M1",
        ),
        s("MgCl2", "Formula.", "A1"),
      ],
    }),
    vq({
      key: "chem10-bond-5",
      difficulty: "standard",
      prompt:
        "An oxygen atom (2,6) forms the oxide ion shown, which has 8 protons and 10 electrons. What is the electron arrangement of the oxide ion?",
      diagram: atomQ(8, 8, 10),
      answer: mcq(["2,6", "2,8", "2,8,2", "2,7"], 1),
      finalAnswer: "2,8",
      steps: [
        s("The ion has 10 electrons", "Oxygen gained two electrons.", "B1"),
        s(
          "Fill the shells: 2 then 8",
          "First shell holds 2, second holds up to 8.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-6",
      difficulty: "advanced",
      prompt:
        "Aluminium oxide, Al2O3, is an ionic compound. How many electrons are transferred altogether from aluminium atoms to oxygen atoms in forming one formula unit of Al2O3?",
      diagram: table(
        ["Ion", "Charge", "Electron arrangement"],
        [
          ["Al3+", "3+", "2,8"],
          ["O2-", "2-", "2,8"],
        ],
      ),
      answer: num(6, "electrons"),
      finalAnswer: "6 electrons",
      steps: [
        s("Two Al atoms each lose 3 electrons", "Each forms Al3+.", "M1"),
        s("$2\\times3=6$ electrons lost", "Total lost.", "A1"),
        s(
          "Three O atoms each gain 2 electrons, $3\\times2=6$",
          "Electrons lost equal electrons gained.",
          "B1",
        ),
      ],
    }),
  ],
});

const covalentMetallic = makeConcept({
  slug: "covalent-dative-and-metallic-bonding",
  title: "Covalent, dative and metallic bonding",
  summary:
    "Describe covalent bonds in H2, Cl2, H2O, CH4 and CO2, the dative bond in NH4+, and metallic bonding.",
  lesson: {
    objectives: [
      "Describe a covalent bond as the sharing of a pair of electrons",
      "Describe the dot-and-cross diagrams of H2, Cl2, H2O, CH4 and CO2 in words",
      "Explain the formation of a dative bond in the ammonium ion",
      "Describe metallic bonding as positive ions in a sea of delocalised electrons",
    ],
    explanation: [
      "A covalent bond forms when two non-metal atoms share a pair of electrons so that each atom gets a full outer shell. Each shared pair is attracted to both nuclei and holds the atoms together. In a hydrogen molecule, H2, each hydrogen atom contributes one electron, so the two atoms share one pair and each has the full first shell of two electrons: H-H.",
      "In chlorine, Cl2, each atom has seven outer electrons. They share one pair, so each chlorine has eight outer electrons: one shared pair and three lone pairs (pairs not used in bonding). In water, H2O, oxygen (2,6) shares one pair with each of two hydrogen atoms, leaving two lone pairs on oxygen. In methane, CH4, carbon (2,4) shares one pair with each of four hydrogen atoms, giving four bonding pairs and no lone pairs.",
      "In carbon dioxide, CO2, the carbon atom shares two pairs with each oxygen atom, forming two double bonds: O=C=O. Each oxygen atom has two shared pairs and two lone pairs, so every atom has eight outer electrons. In nitrogen, N2, the atoms share three pairs, a triple bond. In a dot-and-cross diagram the electrons of one atom are drawn as dots and of the other as crosses, and the shared pairs are placed where the outer shells overlap.",
      "A dative (coordinate) bond is a covalent bond in which both electrons of the shared pair come from one atom. An ammonia molecule, NH3, has a lone pair on nitrogen. A hydrogen ion, H+, has no electrons but has an empty space. Nitrogen donates its lone pair to H+, forming the ammonium ion, NH4+. Once formed, all four N-H bonds are identical.",
      "Metals bond differently. The outer electrons of metal atoms leave the atoms and become delocalised, free to move through the whole structure. This leaves a lattice of positive ions surrounded by a sea of electrons. The strong attraction between the positive ions and the electrons is the metallic bond. The free electrons explain why metals conduct electricity and heat, and the layers of ions can slide over each other, so metals are malleable and ductile.",
    ],
    keyFacts: [
      {
        title: "Covalent bond",
        statement: "A shared pair of electrons between two non-metal atoms.",
      },
      {
        title: "Dative bond",
        statement:
          "A covalent bond where both shared electrons come from one atom, as in NH4+.",
      },
      {
        title: "Metallic bond",
        statement:
          "Attraction between positive metal ions and delocalised electrons.",
      },
    ],
    workedExample: {
      problem: "Describe the dot-and-cross diagram of a water molecule.",
      diagram: atomLive(
        8,
        8,
        undefined,
        "Oxygen has six outer electrons: two will be shared and four stay as lone pairs.",
      ),
      steps: [
        "Oxygen has 6 outer electrons (2,6) and needs 2 more. Hydrogen has 1 electron and needs 1 more.",
        "Draw oxygen in the centre with its 6 outer electrons as dots, and two hydrogen atoms with one cross each.",
        "Each hydrogen shares its cross with one oxygen dot, forming two shared pairs (O-H bonds).",
        "Oxygen now has 8 outer electrons (2 shared pairs + 2 lone pairs) and each hydrogen has 2.",
      ],
      answer:
        "Two shared pairs between O and H atoms, and two lone pairs on oxygen.",
    },
    commonMistakes: [
      "Drawing ionic charges on atoms in covalent molecules",
      "Forgetting the lone pairs, for example on oxygen in water and on chlorine in Cl2",
      "Saying the dative bond is weaker or different once the NH4+ ion has formed",
    ],
    realLifeLink:
      "The methane in biogas from a cow-dung digester and the water you boil on a jiko are covalent molecules, while the copper wires used by KPLC conduct because of metallic bonding.",
    diagrams: [
      coTable("4"),
      flow("Formation of the dative bond in the ammonium ion", [
        [
          "Ammonia molecule",
          "NH3 has three N-H bonds and one lone pair of electrons on the nitrogen atom.",
          "atom",
        ],
        [
          "Hydrogen ion",
          "H+ has no electron. It has an empty first shell that can accept a pair of electrons.",
          "zap",
        ],
        [
          "Nitrogen donates its lone pair",
          "Both electrons of the new shared pair come from the nitrogen atom. This is a dative bond.",
          "hand",
        ],
        [
          "Ammonium ion forms",
          "NH4+ has four identical N-H bonds and an overall charge of 1+.",
          "check",
        ],
      ]),
      table(
        ["Bond", "Between", "What happens to electrons"],
        [
          ["Ionic", "Metal and non-metal", "Transferred"],
          ["Covalent", "Non-metal and non-metal", "Shared in pairs"],
          ["Metallic", "Metal atoms", "Delocalised in a sea"],
        ],
        "Comparing the three main types of bond",
      ),
      img(
        IMG.metals,
        "Everyday metal objects",
        "Metals conduct and bend because of their delocalised electrons.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Covalent bond",
      statement: "A pair of electrons shared between two atoms.",
    },
    {
      kind: "definition",
      title: "Dative bond",
      statement:
        "A covalent bond in which both shared electrons come from the same atom.",
    },
    {
      kind: "property",
      title: "Metallic bonding",
      statement:
        "Positive ions in a sea of delocalised electrons, which explains conduction and malleability.",
    },
  ],
  questions: [
    vq({
      key: "chem10-bond-7",
      difficulty: "foundation",
      prompt: "Study the table. A covalent bond is formed when two atoms:",
      diagram: coTable("4"),
      answer: mcq(
        [
          "Transfer an electron",
          "Share a pair of electrons",
          "Lose all their electrons",
          "Attract delocalised electrons",
        ],
        1,
      ),
      finalAnswer: "Share a pair of electrons",
      steps: [
        s(
          "Covalent bonds are shared pairs of electrons",
          "The table gives the number of shared pairs in each molecule.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-8",
      difficulty: "foundation",
      prompt:
        "Carbon shares one pair of electrons with each of four hydrogen atoms in methane. Use the table to find the number of shared pairs in CH4 (the cell marked ?).",
      diagram: coTable("?"),
      answer: num(4, "pairs"),
      finalAnswer: "4 pairs",
      steps: [
        s(
          "Four hydrogen atoms each share one pair with carbon",
          "One shared pair per C-H bond.",
          "M1",
        ),
        s("$4\\times1=4$ shared pairs", "Total.", "A1"),
      ],
    }),
    vq({
      key: "chem10-bond-9",
      difficulty: "standard",
      prompt:
        "An oxygen atom has the electron arrangement 2,6 and forms a water molecule with two hydrogen atoms. How many lone pairs of electrons are on the oxygen atom in water?",
      diagram: atomQ(8, 8),
      answer: num(2, "lone pairs"),
      finalAnswer: "2 lone pairs",
      steps: [
        s(
          "Oxygen has 6 outer electrons, 2 are used in bonds",
          "Each O-H bond uses one electron from oxygen.",
          "M1",
        ),
        s(
          "The remaining 4 electrons form $4\\div2=2$ lone pairs",
          "Electrons not used in bonding pair up.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-10",
      difficulty: "standard",
      prompt:
        "In the flow chart, both electrons in the new N-H bond come from the nitrogen atom. Name this type of bond.",
      diagram: flow("Formation of the ammonium ion", [
        ["Ammonia molecule", "NH3 has a lone pair of electrons on nitrogen."],
        ["Hydrogen ion", "H+ has an empty first shell."],
        [
          "Nitrogen donates its lone pair",
          "Both electrons come from nitrogen.",
        ],
        ["Ammonium ion", "NH4+ forms with four identical N-H bonds."],
      ]),
      answer: text(
        "dative",
        "dative bond",
        "coordinate",
        "coordinate bond",
        "dative covalent",
        "dative covalent bond",
        "coordinate covalent",
        "coordinate covalent bond",
        "co-ordinate bond",
        "co-ordinate",
      ),
      finalAnswer: "Dative (coordinate) bond",
      steps: [
        s(
          "Both shared electrons come from one atom",
          "This is what makes a bond dative.",
          "B1",
        ),
        s("Dative (coordinate) covalent bond", "Name.", "A1"),
      ],
    }),
    vq({
      key: "chem10-bond-11",
      difficulty: "standard",
      prompt: "Which statement best explains why copper conducts electricity?",
      diagram: img(
        IMG.metals,
        "Everyday metal objects",
        "Metals such as copper are used for wires.",
      ),
      answer: mcq(
        [
          "It has ions that move through the metal",
          "It has delocalised electrons that are free to move",
          "Its atoms share pairs of electrons",
          "It has a giant ionic lattice",
        ],
        1,
      ),
      finalAnswer: "It has delocalised electrons that are free to move",
      steps: [
        s(
          "Metals have positive ions in a sea of delocalised electrons",
          "Metallic bonding.",
          "B1",
        ),
        s(
          "The free electrons carry the current",
          "Moving charge is an electric current.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-12",
      difficulty: "advanced",
      prompt:
        "Use the table to find the total number of electrons shared in one molecule of carbon dioxide, CO2.",
      diagram: coTable("4"),
      answer: num(8, "electrons"),
      finalAnswer: "8 electrons",
      steps: [
        s(
          "CO2 has 4 shared pairs (two C=O double bonds)",
          "Read from the table.",
          "B1",
        ),
        s("Each pair has 2 electrons", "A shared pair is two electrons.", "M1"),
        s("$4\\times2=8$ electrons", "Total.", "A1"),
      ],
    }),
  ],
});

const structuresProperties = makeConcept({
  slug: "structures-and-properties-of-substances",
  title: "Structures and properties of substances",
  summary:
    "Compare giant and simple molecular structures and link bonding to melting point, conductivity and solubility.",
  lesson: {
    objectives: [
      "Distinguish giant structures from simple molecular structures",
      "Relate melting point, conductivity and solubility to the type of bonding",
      "Predict the type of bond from the elements in a compound",
    ],
    explanation: [
      "Substances have either giant structures or simple molecular structures. A giant structure is a huge, repeating lattice of atoms or ions held by strong bonds throughout: giant ionic (NaCl, MgO), giant metallic (copper, iron) and giant covalent (diamond, silicon(IV) oxide). A simple molecular structure is made of small separate molecules such as H2O, CH4, Cl2 and I2.",
      "Melting point: giant structures need a lot of energy to break the strong bonds, so they have high melting points. NaCl melts at 801 degrees C and MgO at 2852 degrees C. Simple molecules have strong covalent bonds inside the molecule but only weak forces between molecules. When they melt or boil, only these weak forces are overcome, not the covalent bonds, so their melting points are low (methane melts at -182 degrees C).",
      "Electrical conductivity: a substance conducts only if it has charged particles that are free to move. Ionic compounds do not conduct when solid because the ions are fixed in the lattice, but they conduct when molten or dissolved in water because the ions are free to move. Metals conduct as solids because of their delocalised electrons. Simple molecular substances do not conduct because they have no free charged particles. Graphite is a giant covalent substance that conducts because it has delocalised electrons.",
      "Solubility: many ionic compounds dissolve in water because water molecules attract the ions and pull them out of the lattice. Simple molecular substances are mostly insoluble in water but dissolve in organic solvents such as kerosene. Metals and giant covalent substances do not dissolve in water.",
      "You can predict the bonding from the elements. A metal with a non-metal forms an ionic compound. Two non-metals form a covalent compound. Metals alone form a metallic structure. Use the decision tree to work this out step by step.",
    ],
    keyFacts: [
      {
        title: "Melting point",
        statement:
          "Giant structures have high melting points; simple molecules have low melting points.",
      },
      {
        title: "Conductivity",
        statement:
          "Ionic compounds conduct only when molten or dissolved; metals conduct as solids.",
      },
      {
        title: "Predicting bonds",
        statement:
          "Metal + non-metal gives ionic; two non-metals give covalent; metals only give metallic.",
      },
    ],
    workedExample: {
      problem:
        "Explain why sodium chloride has a high melting point but methane has a very low one.",
      diagram: propertiesTable,
      steps: [
        "Sodium chloride is a giant ionic lattice with strong electrostatic attractions between ions throughout the structure.",
        "A lot of energy is needed to overcome these attractions, so the melting point is high (801 degrees C).",
        "Methane is a simple molecular substance with only weak forces between molecules.",
        "Little energy is needed to separate the molecules, so it melts at -182 degrees C.",
      ],
      answer:
        "NaCl has strong bonds throughout its giant lattice; methane has only weak forces between its molecules.",
    },
    commonMistakes: [
      "Saying that covalent bonds break when a simple molecular substance melts or boils (only the weak forces between molecules are overcome)",
      "Saying that ionic solids conduct because they contain ions (the ions must be free to move)",
      "Forgetting that diamond is covalent but has a very high melting point because it is a giant structure",
    ],
    realLifeLink:
      "Salt from Lake Magadi dissolves in water to give a solution that conducts electricity, while kerosene for a lamp, a simple molecular liquid, does not dissolve salt and does not conduct.",
    diagrams: [
      propertiesTable,
      bondTree("Ionic bond"),
      table(
        ["Property", "Giant ionic", "Simple molecular", "Giant metallic"],
        [
          ["Melting point", "High", "Low", "Usually high"],
          ["Conducts when solid", "No", "No", "Yes"],
          ["Conducts when molten", "Yes", "No", "Yes"],
          ["Dissolves in water", "Often yes", "Mostly no", "No"],
        ],
        "Summary of properties",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Bonding decides properties",
      statement:
        "Strong bonds throughout a giant structure give high melting points; weak forces between molecules give low melting points.",
    },
    {
      kind: "principle",
      title: "Conduction",
      statement:
        "A substance conducts when it has charged particles (ions or electrons) free to move.",
    },
  ],
  questions: [
    vq({
      key: "chem10-bond-13",
      difficulty: "foundation",
      prompt: "Use the table. Which substance has the lowest melting point?",
      diagram: propertiesTable,
      answer: mcq(
        ["Sodium chloride", "Magnesium oxide", "Methane", "Copper"],
        2,
      ),
      finalAnswer: "Methane",
      steps: [
        s(
          "Methane melts at -182 degrees C, lower than all the others",
          "Compare the melting points in the table.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-14",
      difficulty: "foundation",
      prompt:
        "Use the decision tree to name the type of bond in potassium chloride (potassium is a metal, chlorine is a non-metal). Type the answer for the box marked ?.",
      diagram: bondTree("?"),
      answer: text(
        "ionic",
        "ionic bond",
        "ionic bonding",
        "an ionic bond",
        "electrovalent",
      ),
      finalAnswer: "Ionic bond",
      steps: [
        s(
          "Metal and non-metal: answer Yes at the first question",
          "Potassium is a metal, chlorine a non-metal.",
          "M1",
        ),
        s("Ionic bond", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "chem10-bond-15",
      difficulty: "standard",
      prompt: "Four substances were tested. Which one is an ionic compound?",
      diagram: table(
        [
          "Substance",
          "Melting point (°C)",
          "Conducts as solid",
          "Conducts when molten",
          "Soluble in water",
        ],
        [
          ["A", "801", "No", "Yes", "Yes"],
          ["B", "-114", "No", "No", "Yes"],
          ["C", "1085", "Yes", "Yes", "No"],
          ["D", "1710", "No", "No", "No"],
        ],
      ),
      answer: mcq(["A", "B", "C", "D"], 0),
      finalAnswer: "A",
      steps: [
        s(
          "Ionic compounds have high melting points and conduct only when molten",
          "Properties of giant ionic lattices.",
          "M1",
        ),
        s(
          "A also dissolves in water, so A is ionic",
          "B is simple molecular, C is a metal, D is giant covalent.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-16",
      difficulty: "standard",
      prompt:
        "Why can molten sodium chloride conduct electricity although solid sodium chloride cannot?",
      diagram: propertiesTable,
      answer: mcq(
        [
          "Electrons are free to move when it melts",
          "The ions are free to move when it melts",
          "The molecules are free to move when it melts",
          "New atoms form when it melts",
        ],
        1,
      ),
      finalAnswer: "The ions are free to move when it melts",
      steps: [
        s(
          "In the solid the ions are fixed in the lattice",
          "So no current can flow.",
          "B1",
        ),
        s(
          "When molten, the ions are free to move and carry charge",
          "Moving ions form the current.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-17",
      difficulty: "standard",
      prompt:
        "Water boils at 100 degrees C. Use the table to decide what is overcome when water boils.",
      diagram: table(
        ["Part of water", "Strength"],
        [
          ["O-H covalent bonds inside each molecule", "Strong"],
          ["Forces between water molecules", "Weak"],
        ],
      ),
      answer: mcq(
        [
          "Covalent bonds between O and H",
          "Forces between water molecules",
          "Ionic bonds",
          "Metallic bonds",
        ],
        1,
      ),
      finalAnswer: "Forces between water molecules",
      steps: [
        s(
          "Water is a simple molecular substance",
          "It is made of separate molecules.",
          "B1",
        ),
        s(
          "Only the weak forces between molecules are overcome",
          "The strong O-H bonds stay intact.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-bond-18",
      difficulty: "advanced",
      prompt:
        "Use the table to find how much higher the melting point of magnesium oxide is than that of sodium chloride, in degrees C.",
      diagram: propertiesTable,
      answer: num(2051, "°C"),
      finalAnswer: "2051 °C",
      steps: [
        s("MgO melts at 2852 and NaCl at 801", "Read from the table.", "B1"),
        s("$2852-801=2051$ °C", "Subtract.", "A1"),
      ],
      notes: [
        "MgO has a higher melting point because its ions have larger charges (2+ and 2-), so the attraction between ions is stronger.",
      ],
    }),
  ],
});

/* ================================================================== */
/* PERIODICITY                                                         */
/* ================================================================== */

const periodicTrends = makeConcept({
  slug: "periodic-trends",
  title: "Periodic trends and period 3",
  summary:
    "Describe trends in atomic radius, ionisation energy, electronegativity and reactivity, and the oxides and chlorides of period 3.",
  lesson: {
    objectives: [
      "Describe the trends in atomic radius, ionisation energy and electronegativity across a period and down a group",
      "Explain the trends in terms of nuclear charge and number of shells",
      "Describe the change from metal to non-metal across period 3",
      "State the nature of the oxides and chlorides of period 3 elements",
    ],
    explanation: [
      "In the periodic table, elements in the same group (column) have the same number of outer electrons, so they have similar chemical properties. The period (row) number is the number of electron shells. Period 3 contains sodium to argon: Na, Mg, Al, Si, P, S, Cl and Ar, with electron arrangements from 2,8,1 to 2,8,8.",
      "Atomic radius is the size of an atom. Across a period it decreases. Each element has one more proton than the one before, but the electrons are added to the same shell, so the stronger nuclear attraction pulls the shell closer. Down a group it increases because each element has an extra shell: lithium 152 pm, sodium 186 pm, potassium 231 pm.",
      "First ionisation energy is the energy needed to remove one electron from each atom in a mole of gaseous atoms. Across a period it generally increases, because the outer electron is held more strongly by a smaller atom with greater nuclear charge. Down a group it decreases because the outer electron is further from the nucleus and is shielded by more inner shells, so it is easier to remove. Electronegativity, the power of an atom to attract the shared electrons in a bond, follows the same pattern: it increases across a period and decreases down a group. Fluorine is the most electronegative element.",
      "Reactivity follows from these trends. Metals lose electrons, so metallic character and reactivity increase down a group (potassium is more reactive than lithium) and decrease across a period. Non-metals gain electrons, so their reactivity decreases down a group (chlorine is more reactive than iodine). Across period 3, the elements change from metals (Na, Mg, Al) through a metalloid (Si) to non-metals (P, S, Cl) and the noble gas argon.",
      "Oxides change from basic to acidic across period 3. Na2O and MgO are ionic basic oxides. Al2O3 is amphoteric, meaning it reacts with both acids and bases. SiO2, P4O10 and SO2 are acidic oxides of non-metals. Chlorides show a similar change. NaCl and MgCl2 are ionic solids with high melting points that dissolve to give neutral solutions. SiCl4 and PCl5 are covalent and react with water to give acidic solutions.",
    ],
    keyFacts: [
      {
        title: "Across a period",
        statement:
          "Atomic radius decreases; ionisation energy and electronegativity increase; metals change to non-metals.",
      },
      {
        title: "Down a group",
        statement:
          "Atomic radius increases; ionisation energy and electronegativity decrease; metals become more reactive.",
      },
      {
        title: "Period 3 oxides",
        statement:
          "Na2O and MgO are basic, Al2O3 is amphoteric, SiO2, P4O10 and SO2 are acidic.",
      },
    ],
    workedExample: {
      problem:
        "Explain why the atomic radius decreases from sodium to chlorine.",
      diagram: period3Radii,
      steps: [
        "From Na to Cl the number of protons increases from 11 to 17.",
        "The extra electrons are added to the same (third) shell, so the number of shells stays the same.",
        "The nuclear charge increases, so the nucleus pulls the outer electrons more strongly.",
        "The atoms become smaller across the period.",
      ],
      answer:
        "The nuclear charge increases while the number of shells stays the same, pulling the electrons closer.",
    },
    commonMistakes: [
      "Saying that atomic radius increases across a period because there are more electrons",
      "Forgetting that ionisation energy decreases down a group",
      "Confusing the trend in reactivity of metals (increases down a group) with non-metals (decreases down a group)",
    ],
    realLifeLink:
      "Potassium in fertilisers used by tea farmers in Kericho is much more reactive than lithium in a phone battery, a direct result of the trends down group 1.",
    diagrams: [
      table(
        ["Element", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"],
        [
          ["Atomic number", "11", "12", "13", "14", "15", "16", "17", "18"],
          [
            "Electron arrangement",
            "2,8,1",
            "2,8,2",
            "2,8,3",
            "2,8,4",
            "2,8,5",
            "2,8,6",
            "2,8,7",
            "2,8,8",
          ],
          [
            "Type",
            "Metal",
            "Metal",
            "Metal",
            "Metalloid",
            "Non-metal",
            "Non-metal",
            "Non-metal",
            "Noble gas",
          ],
        ],
        "Elements of period 3",
      ),
      period3Radii,
      period3IonisationLine,
      oxideTable,
      table(
        ["Chloride", "Bonding", "Effect of water"],
        [
          ["NaCl", "Ionic", "Dissolves, neutral solution"],
          ["MgCl2", "Ionic", "Dissolves, neutral solution"],
          ["AlCl3", "Mostly covalent", "Reacts, acidic solution"],
          ["SiCl4", "Simple molecular", "Reacts, acidic solution"],
          ["PCl5", "Simple molecular", "Reacts, acidic solution"],
        ],
        "Chlorides of period 3 elements",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Nuclear charge",
      statement:
        "Across a period, more protons and the same number of shells pull the electrons in more tightly.",
    },
    {
      kind: "principle",
      title: "Shells and shielding",
      statement:
        "Down a group, extra shells increase the atomic radius and make outer electrons easier to remove.",
    },
  ],
  questions: [
    vq({
      key: "chem10-period-1",
      difficulty: "foundation",
      prompt:
        "What happens to the atomic radius from sodium to chlorine in period 3?",
      diagram: period3Radii,
      answer: mcq(
        [
          "It increases",
          "It decreases",
          "It stays the same",
          "It increases then decreases",
        ],
        1,
      ),
      finalAnswer: "It decreases",
      steps: [
        s(
          "The bars get shorter from Na (186 pm) to Cl (99 pm)",
          "Read the trend from the bar chart.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-2",
      difficulty: "foundation",
      prompt:
        "Use the table. How many outer-shell electrons does each atom of the group 1 elements have?",
      diagram: table(
        ["Element", "Electron arrangement"],
        [
          ["Lithium", "2,1"],
          ["Sodium", "2,8,1"],
          ["Potassium", "2,8,8,1"],
        ],
      ),
      answer: num(1, "electron"),
      finalAnswer: "1 electron",
      steps: [
        s(
          "The last number in each arrangement is 1",
          "The last number is the outer-shell electrons.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-3",
      difficulty: "standard",
      prompt:
        "Which element in period 3 has the highest first ionisation energy according to the graph?",
      diagram: period3IonisationLine,
      answer: text("argon", "ar"),
      finalAnswer: "Argon",
      steps: [
        s(
          "Find the highest point on the graph (1521 kJ/mol)",
          "Read the line graph.",
          "M1",
        ),
        s(
          "This is argon",
          "Noble gas with a full outer shell, hard to remove an electron from.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-4",
      difficulty: "standard",
      prompt:
        "Use the chart. By how many picometres (pm) is the atomic radius of potassium greater than that of lithium?",
      diagram: {
        type: "barChart",
        categories: ["Li", "Na", "K"],
        values: [152, 186, 231],
        xLabel: "Group 1 element",
        yLabel: "Atomic radius (pm)",
        yStep: 50,
      },
      answer: num(79, "pm"),
      finalAnswer: "79 pm",
      steps: [
        s("Li = 152 pm and K = 231 pm", "Read from the chart.", "B1"),
        s("$231-152=79$ pm", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "chem10-period-5",
      difficulty: "standard",
      prompt: "Study the table. Which oxide is amphoteric?",
      diagram: oxideTable,
      answer: mcq(["Na2O", "Al2O3", "SiO2", "P4O10"], 1),
      finalAnswer: "Al2O3",
      steps: [
        s(
          "Amphoteric oxides react with both acids and bases",
          "Definition.",
          "B1",
        ),
        s("The table shows Al2O3 as amphoteric", "Read from the table.", "A1"),
      ],
    }),
    vq({
      key: "chem10-period-6",
      difficulty: "advanced",
      prompt:
        "Use the graph to find the percentage decrease in first ionisation energy from lithium to potassium. Give your answer to the nearest whole number.",
      diagram: group1IonisationLine,
      answer: num(19, "%", 0.5),
      finalAnswer: "19 %",
      steps: [
        s(
          "Decrease $=520-419=101$ kJ/mol",
          "Li = 520 and K = 419 from the graph.",
          "M1",
        ),
        s(
          "Percentage $=\\frac{101}{520}\\times100$",
          "Divide by the original value.",
          "M1",
        ),
        s("$=19.4\\approx19$ %", "Round to the nearest whole number.", "A1"),
      ],
    }),
  ],
});

const groupOneTwo = makeConcept({
  slug: "alkali-and-alkaline-earth-metals",
  title: "Alkali and alkaline earth metals",
  summary:
    "Describe the properties and reactions of group 1 and group 2 metals with water and air, and their trends in reactivity.",
  lesson: {
    objectives: [
      "State the physical properties and the storage of the alkali metals",
      "Describe the reactions of group 1 metals with water and air",
      "Describe the reactions of magnesium and calcium with air, water and steam",
      "Explain why reactivity increases down both groups",
    ],
    explanation: [
      "Group 1 elements (lithium, sodium, potassium, rubidium, caesium) are the alkali metals. They are soft enough to cut with a knife, have low densities (Li, Na and K float on water) and low melting points that fall down the group. Each atom has one outer electron, which it loses easily to form an ion with a 1+ charge. They tarnish quickly in air, so sodium and potassium are stored under paraffin oil or kerosene.",
      "Alkali metals react with water to produce hydrogen gas and an alkaline hydroxide: $2\\mathrm{Na}+2\\mathrm{H_2O}\\rightarrow2\\mathrm{NaOH}+\\mathrm{H_2}$. Lithium fizzes steadily. Sodium melts into a ball, darts across the surface and fizzes, sometimes burning with a yellow flame. Potassium reacts even faster, bursts into a lilac flame, and may explode. The solution turns red litmus blue and phenolphthalein pink, because it is alkaline.",
      "In air, alkali metals tarnish as an oxide layer forms: $4\\mathrm{Na}+\\mathrm{O_2}\\rightarrow2\\mathrm{Na_2O}$. When heated in oxygen they burn: lithium with a red flame, sodium with a yellow flame and potassium with a lilac flame. Reactivity increases down the group because the outer electron is further from the nucleus and more shielded, so it is lost more easily (ionisation energy falls).",
      "Group 2 elements (beryllium, magnesium, calcium, strontium, barium) are the alkaline earth metals. They have two outer electrons and form ions with a 2+ charge. They are harder, denser and have higher melting points than group 1 metals, and they are less reactive. Magnesium burns in air with a bright white flame to form white magnesium oxide: $2\\mathrm{Mg}+\\mathrm{O_2}\\rightarrow2\\mathrm{MgO}$.",
      "Magnesium reacts very slowly with cold water but burns in steam to give magnesium oxide and hydrogen. Calcium reacts steadily with cold water, giving a cloudy white mixture of calcium hydroxide and hydrogen: $\\mathrm{Ca}+2\\mathrm{H_2O}\\rightarrow\\mathrm{Ca(OH)_2}+\\mathrm{H_2}$. Reactivity increases down group 2, so barium reacts faster than calcium. Group 2 metals also react with dilute acids to give a salt and hydrogen.",
    ],
    keyFacts: [
      {
        title: "Group 1 with water",
        statement:
          "Metal + water gives metal hydroxide + hydrogen; the solution is alkaline.",
      },
      {
        title: "Trend",
        statement: "Reactivity increases down both group 1 and group 2.",
      },
      {
        title: "Group 2 compared to group 1",
        statement:
          "Group 2 metals are harder, denser, have higher melting points and are less reactive.",
      },
    ],
    workedExample: {
      problem:
        "Write a balanced equation for the reaction of potassium with water and state the flame colour.",
      steps: [
        "Potassium reacts with water to form potassium hydroxide and hydrogen.",
        "Word equation: potassium + water gives potassium hydroxide + hydrogen.",
        "Balanced: $2\\mathrm{K}+2\\mathrm{H_2O}\\rightarrow2\\mathrm{KOH}+\\mathrm{H_2}$.",
        "The hydrogen burns with a lilac flame because of the potassium.",
      ],
      answer: "2K + 2H2O gives 2KOH + H2; lilac flame",
    },
    commonMistakes: [
      "Saying that group 1 metals produce oxygen with water (they produce hydrogen)",
      "Forgetting to balance the equation: 2 metal atoms and 2 water molecules give 1 hydrogen molecule",
      "Saying reactivity decreases down group 1 because the atoms are bigger",
    ],
    realLifeLink:
      "Lake Magadi in Kenya yields soda ash (sodium carbonate), a compound of an alkali metal, while magnesium ribbon burns with a bright white light in school laboratories and in flares.",
    diagrams: [
      group1MeltingLine,
      flow("Investigating the reaction of sodium with water", [
        [
          "Safety first",
          "Wear safety goggles and stand back. Only a very small piece of sodium (about the size of a rice grain) may be used.",
          "shield",
        ],
        [
          "Fill a trough",
          "Half fill a large trough or glass trough with water and add a few drops of phenolphthalein indicator.",
          "beaker",
        ],
        [
          "Cut sodium under paraffin",
          "Use forceps, remove a small piece of sodium from the paraffin oil and dry it on filter paper.",
          "hand",
        ],
        [
          "Add it to the water",
          "Drop the sodium onto the water and watch. It floats, melts into a ball and moves about, fizzing.",
          "droplet",
        ],
        [
          "Test the gas and solution",
          "Hold a burning splint at the mouth of an upturned test tube: the gas burns with a pop (hydrogen). The solution turns pink: it is alkaline.",
          "testTube",
        ],
      ]),
      table(
        ["Metal", "Reaction with cold water", "Flame in air"],
        [
          ["Lithium", "Steady fizzing", "Red"],
          ["Sodium", "Melts to a ball, fizzes rapidly", "Yellow"],
          ["Potassium", "Violent, hydrogen ignites", "Lilac"],
          ["Magnesium", "Very slow; burns in steam", "Bright white"],
          ["Calcium", "Steady fizzing, white cloudy mixture", "Brick red"],
        ],
        "Reactions of group 1 and group 2 metals",
      ),
      sim(
        {
          kind: "indicator",
          substances: [
            { name: "Water", pH: 7 },
            { name: "Sodium hydroxide solution", pH: 13 },
          ],
          indicator: "phenolphthalein",
        },
        {
          caption:
            "Phenolphthalein turns pink in the alkaline solution made when sodium reacts with water.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Alkali metals",
      statement:
        "Metal + water gives metal hydroxide + hydrogen; reactivity increases down the group.",
    },
    {
      kind: "principle",
      title: "Outer electrons",
      statement:
        "Group 1 atoms lose 1 electron; group 2 atoms lose 2 electrons to form positive ions.",
    },
  ],
  questions: [
    vq({
      key: "chem10-period-7",
      difficulty: "foundation",
      prompt:
        "Sodium and potassium are stored in a liquid in the laboratory. Which liquid is used?",
      answer: mcq(
        [
          "Water",
          "Paraffin oil (kerosene)",
          "Dilute hydrochloric acid",
          "Vinegar",
        ],
        1,
      ),
      finalAnswer: "Paraffin oil (kerosene)",
      steps: [
        s(
          "They react with water and air, so they are stored under oil",
          "Kerosene or paraffin oil keeps out air and moisture.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-8",
      difficulty: "foundation",
      prompt:
        "Study the flow chart. Name the gas given off when sodium reacts with water, shown in the step marked ?.",
      diagram: flow("Reaction of sodium with water", [
        [
          "Add a small piece of sodium to water",
          "The sodium floats and melts.",
        ],
        ["Gas bubbles off the surface", "A colourless gas is released."],
        ["?"],
        ["Solution turns phenolphthalein pink", "The solution is alkaline."],
      ]),
      answer: text("hydrogen", "hydrogen gas", "h2"),
      finalAnswer: "Hydrogen",
      steps: [
        s(
          "Sodium + water gives sodium hydroxide + hydrogen",
          "Word equation.",
          "M1",
        ),
        s("Hydrogen", "The gas burns with a pop.", "A1"),
      ],
    }),
    vq({
      key: "chem10-period-9",
      difficulty: "standard",
      prompt:
        "Three unknown group 1 metals X, Y and Z were added to water. Which metal is the most reactive?",
      diagram: table(
        ["Metal", "Observation with cold water"],
        [
          ["X", "Fizzes slowly, stays solid"],
          ["Y", "Melts into a ball, moves rapidly, fizzes"],
          ["Z", "Reacts violently, burns with a lilac flame"],
        ],
      ),
      answer: mcq(["X", "Y", "Z", "They are equally reactive"], 2),
      finalAnswer: "Z",
      steps: [
        s(
          "A more reactive metal reacts more violently",
          "Compare the observations.",
          "M1",
        ),
        s(
          "Z burns with a lilac flame, so it is potassium and the most reactive",
          "Most vigorous reaction.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-10",
      difficulty: "standard",
      prompt:
        "A piece of sodium is added to water containing phenolphthalein. What colour does the solution turn?",
      diagram: sim(
        {
          kind: "indicator",
          substances: [
            { name: "Solution formed from sodium and water", pH: 13 },
          ],
          indicator: "phenolphthalein",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: text("pink", "magenta", "bright pink", "pink-red"),
      finalAnswer: "Pink",
      steps: [
        s("Sodium hydroxide forms, which is an alkali", "pH about 13.", "M1"),
        s(
          "Phenolphthalein is pink in alkaline solutions",
          "Indicator colour.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-11",
      difficulty: "standard",
      prompt:
        "Use the graph. How many degrees lower is the melting point of potassium than that of sodium?",
      diagram: group1MeltingLine,
      answer: num(35, "°C"),
      finalAnswer: "35 °C",
      steps: [
        s("Na = 98 °C and K = 63 °C", "Read from the graph.", "B1"),
        s("$98-63=35$ °C", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "chem10-period-12",
      difficulty: "advanced",
      prompt:
        "Calcium reacts steadily with cold water to give a cloudy white mixture and hydrogen. Which is the correct balanced equation?",
      diagram: table(
        ["Metal", "Reaction with cold water"],
        [
          ["Magnesium", "Very slow"],
          ["Calcium", "Steady fizzing, cloudy white mixture"],
          ["Barium", "Rapid fizzing"],
        ],
      ),
      answer: mcq(
        [
          "Ca + H2O gives CaOH + H2",
          "Ca + 2H2O gives Ca(OH)2 + H2",
          "Ca + 2H2O gives CaO + 2H2",
          "2Ca + H2O gives Ca2O + H2",
        ],
        1,
      ),
      finalAnswer: "Ca + 2H2O gives Ca(OH)2 + H2",
      steps: [
        s(
          "Calcium forms Ca2+ and hydroxide is OH-, so the formula is Ca(OH)2",
          "Charges balance.",
          "M1",
        ),
        s(
          "Balance: 1 Ca, 2 O, 4 H on each side",
          "Ca + 2H2O gives Ca(OH)2 + H2.",
          "A1",
        ),
      ],
    }),
  ],
});

const halogensNobleGases = makeConcept({
  slug: "halogens-and-noble-gases",
  title: "Halogens and noble gases",
  summary:
    "Describe group 7 and group 0: physical trends, displacement reactions, reactivity and uses.",
  lesson: {
    objectives: [
      "Describe the physical properties and trends of the halogens",
      "Predict and explain displacement reactions between halogens and halide solutions",
      "Explain why the noble gases are unreactive",
      "State uses of the halogens and noble gases",
    ],
    explanation: [
      "Group 7 elements are the halogens: fluorine, chlorine, bromine and iodine. Each has seven outer electrons and exists as a diatomic molecule (F2, Cl2, Br2, I2). Down the group the colour darkens and the melting and boiling points increase: fluorine is a pale yellow gas, chlorine a pale green gas, bromine a red-brown liquid, and iodine a grey-black solid that gives a purple vapour when heated.",
      "Halogens react by gaining one electron to form a halide ion with a 1- charge, such as Cl-. Reactivity decreases down the group, because the larger atom attracts an incoming electron less strongly. Fluorine is the most reactive halogen and iodine the least. Halogens also react with metals, for example iron wool burns in chlorine: $2\\mathrm{Fe}+3\\mathrm{Cl_2}\\rightarrow2\\mathrm{FeCl_3}$.",
      "A more reactive halogen displaces a less reactive halogen from a solution of its halide. When chlorine is bubbled into potassium bromide solution, the solution turns orange as bromine forms: $\\mathrm{Cl_2}+2\\mathrm{KBr}\\rightarrow2\\mathrm{KCl}+\\mathrm{Br_2}$. Chlorine turns potassium iodide solution brown (iodine forms). Bromine displaces iodine but not chlorine. Iodine does not displace any other halogen.",
      "Uses of halogens: chlorine kills germs in drinking water and swimming pools and is used in bleach; iodine is added to table salt to prevent goitre and is used as an antiseptic; fluoride in toothpaste protects teeth; bromine compounds are used in photographic films and some fire retardants.",
      "Group 0 elements are the noble gases: helium, neon, argon, krypton, xenon and radon. Their atoms have full outer shells (2 for helium, 8 for the others), so they do not gain, lose or share electrons and are very unreactive. They exist as single atoms (monatomic) and their boiling points increase down the group. Helium fills balloons and is used to cool MRI scanners, neon is used in advertising signs, and argon fills filament light bulbs and is used as a shield gas in welding.",
    ],
    keyFacts: [
      {
        title: "Halogens",
        statement:
          "Seven outer electrons; reactivity decreases down the group; a more reactive halogen displaces a less reactive one.",
      },
      {
        title: "Displacement",
        statement:
          "Cl2 displaces Br2 and I2; Br2 displaces I2; I2 displaces neither.",
      },
      {
        title: "Noble gases",
        statement: "Full outer shells make them monatomic and unreactive.",
      },
    ],
    workedExample: {
      problem:
        "Chlorine gas is bubbled into potassium iodide solution. State the observation and write the equation.",
      steps: [
        "Chlorine is more reactive than iodine, so it displaces iodine from potassium iodide.",
        "Iodine is formed, so the colourless solution turns brown.",
        "Word equation: chlorine + potassium iodide gives potassium chloride + iodine.",
        "Balanced: $\\mathrm{Cl_2}+2\\mathrm{KI}\\rightarrow2\\mathrm{KCl}+\\mathrm{I_2}$.",
      ],
      answer: "Colourless solution turns brown; Cl2 + 2KI gives 2KCl + I2",
    },
    commonMistakes: [
      "Saying that reactivity of halogens increases down the group (it decreases)",
      "Saying that iodine displaces chlorine from potassium chloride",
      "Describing noble gases as diatomic molecules (they are single atoms)",
    ],
    realLifeLink:
      "Chlorine is used to treat piped water in Nairobi, iodine is added to the iodised salt sold in every Kenyan duka, and neon lights glow in advertising signs along Moi Avenue.",
    diagrams: [
      table(
        ["Halogen", "State at room temperature", "Colour"],
        [
          ["Fluorine, F2", "Gas", "Pale yellow"],
          ["Chlorine, Cl2", "Gas", "Pale green"],
          ["Bromine, Br2", "Liquid", "Red-brown"],
          ["Iodine, I2", "Solid", "Grey-black"],
        ],
        "The halogens",
      ),
      table(
        [
          "Halogen added",
          "Potassium chloride",
          "Potassium bromide",
          "Potassium iodide",
        ],
        [
          ["Chlorine", "-", "Orange (Br2 formed)", "Brown (I2 formed)"],
          ["Bromine", "No reaction", "-", "Brown (I2 formed)"],
          ["Iodine", "No reaction", "No reaction", "-"],
        ],
        "Displacement reactions of the halogens",
      ),
      atomLive(
        10,
        10,
        undefined,
        "Neon has a full outer shell of 8 electrons, so it is unreactive.",
      ),
      table(
        ["Noble gas", "Electron arrangement", "Use"],
        [
          ["Helium", "2", "Balloons, cooling MRI scanners"],
          ["Neon", "2,8", "Advertising signs"],
          ["Argon", "2,8,8", "Filament bulbs, welding"],
        ],
        "Noble gases and their uses",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Halogen reactivity",
      statement:
        "Reactivity decreases down group 7, so a more reactive halogen displaces a less reactive one from its halide.",
    },
    {
      kind: "property",
      title: "Noble gases",
      statement: "Full outer shells make them monatomic and unreactive.",
    },
  ],
  questions: [
    vq({
      key: "chem10-period-13",
      difficulty: "foundation",
      prompt:
        "Use the table. What is the physical state of bromine at room temperature (the cell marked ?)?",
      diagram: table(
        ["Halogen", "State at room temperature", "Colour"],
        [
          ["Chlorine", "Gas", "Pale green"],
          ["Bromine", "?", "Red-brown"],
          ["Iodine", "Solid", "Grey-black"],
        ],
      ),
      answer: mcq(["Gas", "Liquid", "Solid", "Plasma"], 1),
      finalAnswer: "Liquid",
      steps: [
        s(
          "Down the group the state changes from gas to liquid to solid; bromine is between chlorine and iodine",
          "Trend in the group.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-14",
      difficulty: "foundation",
      prompt:
        "The atom shown has two protons and is used to fill party balloons. Name the noble gas.",
      diagram: atomQ(2, 2),
      answer: text("helium", "he"),
      finalAnswer: "Helium",
      steps: [
        s("Atomic number 2", "Two protons identify the element.", "M1"),
        s("Helium", "The gas in balloons.", "A1"),
      ],
    }),
    vq({
      key: "chem10-period-15",
      difficulty: "standard",
      prompt:
        "Chlorine is bubbled into potassium iodide solution. Use the table to say what colour is seen.",
      diagram: table(
        ["Halogen added", "Potassium bromide", "Potassium iodide"],
        [
          ["Chlorine", "Orange (Br2 formed)", "?"],
          ["Bromine", "-", "Brown (I2 formed)"],
        ],
      ),
      answer: mcq(["Colourless", "Orange", "Brown", "Green"], 2),
      finalAnswer: "Brown",
      steps: [
        s(
          "Chlorine is more reactive than iodine, so it displaces iodine",
          "Displacement reaction.",
          "M1",
        ),
        s("Iodine in solution is brown", "Observation.", "A1"),
      ],
    }),
    vq({
      key: "chem10-period-16",
      difficulty: "standard",
      prompt:
        "Study the table. Which halogen cannot displace any other halogen from its salt solution?",
      diagram: table(
        [
          "Halogen added",
          "Potassium chloride",
          "Potassium bromide",
          "Potassium iodide",
        ],
        [
          ["Chlorine", "-", "Orange", "Brown"],
          ["Bromine", "No reaction", "-", "Brown"],
          ["Iodine", "No reaction", "No reaction", "-"],
        ],
      ),
      answer: text("iodine", "i2", "iodine (i2)"),
      finalAnswer: "Iodine",
      steps: [
        s("Iodine shows no reaction in any row", "Read the table.", "M1"),
        s("Iodine is the least reactive halogen shown", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "chem10-period-17",
      difficulty: "standard",
      prompt:
        "How many electrons are in the outer shell of the neon atom shown?",
      diagram: atomQ(10, 10),
      answer: num(8, "electrons"),
      finalAnswer: "8 electrons",
      steps: [
        s("10 electrons: 2 in the first shell", "Fill shells in order.", "M1"),
        s(
          "$10-2=8$ electrons in the second (outer) shell",
          "A full outer shell.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-period-18",
      difficulty: "advanced",
      prompt:
        "Chlorine water is added to sodium bromide solution. Use the table to choose the correct equation.",
      diagram: table(
        ["Halogen added", "Sodium bromide"],
        [
          ["Chlorine", "Orange (Br2 formed)"],
          ["Iodine", "No reaction"],
        ],
      ),
      answer: mcq(
        [
          "Cl2 + 2NaBr gives 2NaCl + Br2",
          "Cl2 + NaBr gives NaCl2 + Br",
          "Br2 + 2NaCl gives 2NaBr + Cl2",
          "Cl2 + 2NaBr gives 2NaCl + 2Br",
        ],
        0,
      ),
      finalAnswer: "Cl2 + 2NaBr gives 2NaCl + Br2",
      steps: [
        s(
          "Chlorine displaces bromine because it is more reactive",
          "Orange bromine forms.",
          "M1",
        ),
        s(
          "Bromine is a diatomic molecule, Br2, and the equation balances",
          "2 Na, 2 Br, 2 Cl on each side.",
          "A1",
        ),
      ],
    }),
  ],
});

export const inorganicB: SubStrandSeed[] = [
  {
    slug: "chemical-bonding",
    title: "Chemical Bonding",
    description:
      "Why atoms bond, ionic, covalent, dative and metallic bonding, and how structure and bonding decide the properties of substances.",
    concepts: [ionicBonding, covalentMetallic, structuresProperties],
  },
  {
    slug: "periodicity",
    title: "Periodicity",
    description:
      "Trends across periods and down groups, alkali and alkaline earth metals, halogens, noble gases and the elements of period 3.",
    concepts: [periodicTrends, groupOneTwo, halogensNobleGases],
  },
];
