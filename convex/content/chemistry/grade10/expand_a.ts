import type { StrandSeed } from "../../types.ts";
import {
  bq,
  img,
  IMG,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* Grade 10 Chemistry (KICD CBE) expansion strand.
 * Covers topics not already in inorganic_a.ts, inorganic_b.ts and
 * physical_organic.ts: the mole and stoichiometry, energetics and
 * chemical equilibrium, and reactions/extraction of metals.
 * Molar masses: H 1, C 12, N 14, O 16, Na 23, Mg 24, Al 27, S 32,
 * Cl 35.5, K 39, Ca 40, Mn 55, Fe 56, Cu 64, Zn 65, Ag 108, Ba 137.
 * Molar gas volume = 24 dm3 at r.t.p. */

const molarMassPhoto = img(
  IMG.labApparatus,
  "Balance and measuring cylinders used to measure amounts of substances",
  "Chemists use the mole to count particles by weighing.",
);

/* ================================================================== */
/* SUB-STRAND 1: The mole and stoichiometry                             */
/* ================================================================== */

const moleConcept = makeConcept({
  slug: "mole-concept-and-molar-mass",
  title: "The mole concept and molar mass",
  summary:
    "Define the mole and Avogadro constant, find molar masses of substances and convert between mass, moles and number of particles.",
  lesson: {
    objectives: [
      "Define the mole and state the value of Avogadro's constant",
      "Calculate the molar mass of elements and compounds",
      "Convert between mass, number of moles and number of particles using n = m/M and N = n x NA",
    ],
    explanation: [
      "Atoms and molecules are too small to count one by one, so chemists count them in groups called moles. One mole of any substance contains exactly 6.02 x 10^23 particles (atoms, ions or molecules). This number is called Avogadro's constant, NA.",
      "The mass of one mole of a substance is its molar mass, measured in g/mol. For an element the molar mass is numerically equal to its relative atomic mass: one mole of carbon-12 atoms has a mass of 12 g. For a compound the molar mass is numerically equal to its relative formula mass: Mr of H2O = 2(1) + 16 = 18, so one mole of water has a mass of 18 g.",
      "The key calculation is n = m / M, where n is moles, m is mass in grams and M is molar mass in g/mol. The number of particles is N = n x NA. Worked the other way: mass = n x M and moles = N / NA. For example, 36 g of water is 36/18 = 2 mol, which contains 2 x 6.02 x 10^23 = 1.204 x 10^24 molecules, and each molecule has 3 atoms, so there are 3.612 x 10^24 atoms in total.",
    ],
    keyFacts: [
      {
        title: "The mole",
        statement:
          "The amount of substance containing 6.02 x 10^23 particles.",
      },
      {
        title: "Avogadro constant",
        statement: "NA = 6.02 x 10^23 particles per mole.",
      },
      {
        title: "Molar mass",
        statement:
          "Mass of one mole of a substance in g/mol; equal to Mr for compounds.",
      },
      {
        title: "Main formula",
        statement: "n = m / M  (moles = mass in g / molar mass in g/mol).",
      },
    ],
    workedExample: {
      problem:
        "Calculate the number of moles in 80 g of sodium hydroxide, NaOH (Na = 23, O = 16, H = 1).",
      steps: [
        "Find Mr of NaOH: 23 + 16 + 1 = 40.",
        "Molar mass = 40 g/mol.",
        "n = m / M = 80 / 40 = 2 mol.",
      ],
      answer: "2 mol",
    },
    commonMistakes: [
      "Using the relative formula mass in atomic mass units instead of g/mol",
      "Forgetting to multiply the subscript by the atomic mass, e.g. counting O in CO2 as 16 not 32",
      "Mixing up mass and moles: Mr is in g/mol only when it is the molar mass",
      "Counting atoms when the question asks for molecules (or ions)",
    ],
    realLifeLink:
      "Fertiliser companies such as MEA Fertilizers Limited in Athi River label bags as '50 kg containing X moles of nutrients', and pharmacists calculate drug doses in moles per litre.",
    diagrams: [molarMassPhoto],
  },
  principles: [
    {
      kind: "definition",
      title: "Mole",
      statement:
        "The SI unit of amount of substance; one mole contains 6.02 x 10^23 particles.",
    },
    {
      kind: "formula",
      title: "Amount of substance",
      statement: "n = m / M, where m is mass in g and M is molar mass in g/mol.",
    },
    {
      kind: "formula",
      title: "Number of particles",
      statement: "N = n x NA, where NA = 6.02 x 10^23 mol^-1.",
    },
  ],
  questions: [
    q1(
      "chem10a-mole-01",
      "foundation",
      "What is one mole of a substance?",
      mcq(
        [
          "6.02 x 10^23 particles of that substance",
          "The mass of the substance in grams",
          "One gram of the substance",
          "A molecule of the substance",
        ],
        0,
      ),
      "6.02 x 10^23 particles of that substance",
      ["The mole is a counting unit of 6.02 x 10^23 particles."],
    ),
    q1(
      "chem10a-mole-02",
      "foundation",
      "State the value of Avogadro's constant.",
      num(6.02e23, "particles per mole", 0.01e23),
      "6.02 x 10^23 mol^-1",
      ["NA = 6.02 x 10^23 particles per mole."],
    ),
    q1(
      "chem10a-mole-03",
      "foundation",
      "Calculate the molar mass of sodium chloride, NaCl (Na = 23, Cl = 35.5).",
      num(58.5, "g/mol"),
      "58.5 g/mol",
      ["Mr = 23 + 35.5 = 58.5; molar mass = 58.5 g/mol."],
    ),
    q1(
      "chem10a-mole-04",
      "foundation",
      "How many moles are there in 18 g of water, H2O (H = 1, O = 16)?",
      num(1, "mol"),
      "1 mol",
      ["Mr of H2O = 18, so n = 18 / 18 = 1 mol."],
    ),
    q1(
      "chem10a-mole-05",
      "foundation",
      "Calculate the number of moles in 44 g of carbon dioxide, CO2 (C = 12, O = 16).",
      num(1, "mol"),
      "1 mol",
      ["Mr of CO2 = 12 + 32 = 44; n = 44 / 44 = 1 mol."],
    ),
    q1(
      "chem10a-mole-06",
      "standard",
      "How many moles are there in 8 g of methane, CH4 (C = 12, H = 1)?",
      num(0.5, "mol"),
      "0.5 mol",
      ["Mr of CH4 = 16; n = 8 / 16 = 0.5 mol."],
    ),
    q1(
      "chem10a-mole-07",
      "standard",
      "What is the mass of 2 moles of sodium hydroxide, NaOH (Na = 23, O = 16, H = 1)?",
      num(80, "g"),
      "80 g",
      ["Mr NaOH = 40 g/mol; mass = 2 x 40 = 80 g."],
    ),
    q1(
      "chem10a-mole-08",
      "standard",
      "Calculate the mass of 0.5 mole of sulfuric acid, H2SO4 (H = 1, S = 32, O = 16).",
      num(49, "g"),
      "49 g",
      ["Mr H2SO4 = 98 g/mol; mass = 0.5 x 98 = 49 g."],
    ),
    q1(
      "chem10a-mole-09",
      "standard",
      "How many moles are in 29.25 g of sodium chloride, NaCl (Na = 23, Cl = 35.5)?",
      num(0.5, "mol"),
      "0.5 mol",
      ["Molar mass NaCl = 58.5 g/mol; n = 29.25 / 58.5 = 0.5 mol."],
    ),
    q1(
      "chem10a-mole-10",
      "foundation",
      "How many particles are contained in one mole of any substance?",
      num(6.02e23, "particles", 0.01e23),
      "6.02 x 10^23 particles",
      ["One mole always contains Avogadro's number of particles."],
    ),
    q1(
      "chem10a-mole-11",
      "standard",
      "Calculate the number of particles in 0.5 mole of a substance.",
      num(3.01e23, "particles", 0.01e23),
      "3.01 x 10^23 particles",
      ["N = n x NA = 0.5 x 6.02 x 10^23 = 3.01 x 10^23."],
    ),
    q1(
      "chem10a-mole-12",
      "standard",
      "How many moles are there in 3.01 x 10^23 molecules of a gas?",
      num(0.5, "mol"),
      "0.5 mol",
      ["n = N / NA = 3.01 x 10^23 / 6.02 x 10^23 = 0.5 mol."],
    ),
    q1(
      "chem10a-mole-13",
      "foundation",
      "The molar mass of a compound is numerically equal to its...",
      mcq(
        ["Relative formula mass", "Atomic number", "Mass number", "pH"],
        0,
      ),
      "Relative formula mass",
      ["Molar mass in g/mol equals Mr of the compound."],
    ),
    q1(
      "chem10a-mole-14",
      "foundation",
      "Calculate the relative formula mass of calcium carbonate, CaCO3 (Ca = 40, C = 12, O = 16).",
      num(100, "g/mol"),
      "100 g/mol",
      ["Mr = 40 + 12 + 3(16) = 100."],
    ),
    q1(
      "chem10a-mole-15",
      "standard",
      "Calculate the molar mass of ammonium nitrate, NH4NO3 (N = 14, H = 1, O = 16).",
      num(80, "g/mol"),
      "80 g/mol",
      ["Mr = (14 + 4) + (14 + 48) = 80."],
    ),
    q1(
      "chem10a-mole-16",
      "standard",
      "Calculate the molar mass of potassium nitrate, KNO3 (K = 39, N = 14, O = 16).",
      num(101, "g/mol"),
      "101 g/mol",
      ["Mr = 39 + 14 + 48 = 101."],
    ),
    q1(
      "chem10a-mole-17",
      "foundation",
      "Why do chemists use the mole when counting particles?",
      mcq(
        [
          "Particles are too small and numerous to count individually",
          "The mole makes reactions faster",
          "It is the only unit allowed in chemistry",
          "Balances the equation automatically",
        ],
        0,
      ),
      "Particles are too small and numerous to count individually",
      ["The mole allows tiny particles to be counted by weighing."],
    ),
    q1(
      "chem10a-mole-18",
      "standard",
      "Distinguish between relative formula mass and molar mass.",
      text([
        "Mr is a ratio relative to carbon-12; molar mass is the mass of one mole in g/mol",
        "relative formula mass is dimensionless, molar mass has unit g/mol",
      ]),
      "Mr is dimensionless; molar mass is in g/mol",
      [
        "Numerically equal, but Mr has no units while molar mass is measured in g/mol.",
      ],
    ),
    q1(
      "chem10a-mole-19",
      "standard",
      "What is the mass of 3 moles of carbon dioxide, CO2 (C = 12, O = 16)?",
      num(132, "g"),
      "132 g",
      ["M = 44 g/mol; mass = 3 x 44 = 132 g."],
    ),
    q1(
      "chem10a-mole-20",
      "advanced",
      "How many moles of hydrogen atoms are in one mole of water molecules, H2O?",
      num(2, "mol"),
      "2 mol",
      ["Each H2O molecule contains 2 H atoms, so 1 mol H2O has 2 mol H atoms."],
    ),
    bq({
      key: "chem10a-mole-21",
      difficulty: "advanced",
      prompt:
        "Calculate the mass of 2.5 moles of magnesium nitrate, Mg(NO3)2 (Mg = 24, N = 14, O = 16).",
      answer: num(370, "g"),
      finalAnswer: "370 g",
      steps: [
        [
          "Mr = 24 + 2 x (14 + 3 x 16) = 24 + 2 x 62 = 148",
          "Calculate the relative formula mass of Mg(NO3)2.",
          "M1",
        ],
        ["Mass = 2.5 x 148 = 370 g", "Multiply moles by molar mass.", "A1"],
      ],
      notes: ["Accept 370 g only; check the nitrate group NO3 is counted twice."],
    }),
    bq({
      key: "chem10a-mole-22",
      difficulty: "advanced",
      prompt:
        "A gas sample contains 3.01 x 10^23 molecules of oxygen, O2 (O = 16). Calculate its mass.",
      answer: num(16, "g"),
      finalAnswer: "16 g",
      steps: [
        [
          "n = 3.01 x 10^23 / 6.02 x 10^23 = 0.5 mol",
          "Convert number of particles to moles using NA.",
          "M1",
        ],
        ["Mr O2 = 32; mass = 0.5 x 32 = 16 g", "Convert moles to mass.", "A1"],
      ],
    }),
    q1(
      "chem10a-mole-23",
      "foundation",
      "What is the unit of molar mass?",
      mcq(["g/mol", "g", "mol", "dm3/mol"], 0),
      "g/mol",
      ["Molar mass is measured in grams per mole."],
    ),
    q1(
      "chem10a-mole-24",
      "standard",
      "Which sample contains more moles: 18 g of water or 44 g of carbon dioxide?",
      mcq(
        ["They contain equal moles", "Water", "Carbon dioxide", "Cannot tell"],
        0,
      ),
      "They contain equal moles",
      ["Both are 1 mol because their masses equal their molar masses."],
    ),
    q1(
      "chem10a-mole-25",
      "advanced",
      "One mole of glucose, C6H12O6, contains how many moles of oxygen atoms?",
      num(6, "mol"),
      "6 mol",
      ["Each molecule has 6 O atoms; 1 mol molecules has 6 mol O atoms."],
    ),
  ],
});

const gasStoichConcept = makeConcept({
  slug: "gas-volumes-and-mole-ratios",
  title: "Gas volumes and mole ratios",
  summary:
    "Use the molar gas volume of 24 dm3 at r.t.p., balance chemical equations and apply mole ratios from equations.",
  lesson: {
    objectives: [
      "State the molar gas volume at room temperature and pressure",
      "Balance chemical equations using mole ratios",
      "Calculate volumes of gases and masses of products from equations",
    ],
    explanation: [
      "At room temperature and pressure (r.t.p., about 25 °C and 1 atm) one mole of any gas occupies 24 dm3. This is the molar gas volume. So volume in dm3 = moles x 24, and moles of gas = volume / 24. For example 48 dm3 of hydrogen is 48 / 24 = 2 mol.",
      "Every balanced chemical equation gives the mole ratio of reactants to products. In N2 + 3H2 -> 2NH3, one mole of nitrogen reacts with three moles of hydrogen to make two moles of ammonia. The coefficients are the mole ratio; you must never change them once balanced.",
      "To solve stoichiometry problems: (1) write and balance the equation; (2) convert the given amount to moles; (3) use the mole ratio to find moles of the wanted substance; (4) convert to mass (x molar mass) or gas volume (x 24 dm3). For example, 2 mol of N2 produces 4 mol of NH3, which has a volume of 4 x 24 = 96 dm3 at r.t.p.",
    ],
    keyFacts: [
      {
        title: "Molar gas volume",
        statement: "24 dm3 per mole of gas at r.t.p.",
      },
      {
        title: "Mole ratio",
        statement: "The coefficients in a balanced equation give the ratio of moles reacting.",
      },
      {
        title: "Volume formula",
        statement: "V (dm3) = n x 24 at r.t.p.",
      },
      {
        title: "Balancing",
        statement: "Change only the coefficients, never the formulae of compounds.",
      },
    ],
    workedExample: {
      problem:
        "What volume of hydrogen gas is produced when 6.5 g of zinc reacts with excess dilute hydrochloric acid? (Zn = 65, equation: Zn + 2HCl -> ZnCl2 + H2)",
      steps: [
        "Moles of Zn = 6.5 / 65 = 0.1 mol.",
        "Mole ratio Zn : H2 = 1 : 1, so 0.1 mol H2 forms.",
        "Volume = 0.1 x 24 = 2.4 dm3.",
      ],
      answer: "2.4 dm3",
    },
    commonMistakes: [
      "Using 22.4 dm3 (s.t.p.) instead of 24 dm3 at r.t.p.",
      "Changing subscripts when balancing equations instead of coefficients",
      "Forgetting that only gases use the 24 dm3 rule; solids and liquids do not",
      "Using the mole ratio upside down",
    ],
    realLifeLink:
      "Breweries and biogas plants measure gas volumes in dm3 to check how much methane a digester produces each day.",
    diagrams: [molarMassPhoto],
  },
  principles: [
    {
      kind: "law",
      title: "Molar gas volume",
      statement: "At r.t.p. one mole of any gas occupies 24 dm3.",
    },
    {
      kind: "principle",
      title: "Mole ratio",
      statement: "Coefficients in a balanced equation are the ratio of reacting moles.",
    },
    {
      kind: "formula",
      title: "Gas volume",
      statement: "V = n x 24 dm3/mol at r.t.p.",
    },
  ],
  questions: [
    q1(
      "chem10a-gas-01",
      "foundation",
      "What volume does one mole of any gas occupy at room temperature and pressure?",
      num(24, "dm3"),
      "24 dm3",
      ["Molar gas volume at r.t.p. is 24 dm3 per mole."],
    ),
    q1(
      "chem10a-gas-02",
      "foundation",
      "Calculate the volume of 2 moles of oxygen gas at r.t.p.",
      num(48, "dm3"),
      "48 dm3",
      ["V = 2 x 24 = 48 dm3."],
    ),
    q1(
      "chem10a-gas-03",
      "foundation",
      "How many moles are in 72 dm3 of carbon dioxide at r.t.p.?",
      num(3, "mol"),
      "3 mol",
      ["n = V / 24 = 72 / 24 = 3 mol."],
    ),
    q1(
      "chem10a-gas-04",
      "foundation",
      "Balance the equation: N2 + H2 -> NH3",
      text(["N2 + 3H2 -> 2NH3", "N2 + 3H2 → 2NH3"]),
      "N2 + 3H2 -> 2NH3",
      ["Three H2 give six H atoms; two NH3 hold six H atoms and two N atoms."],
    ),
    q1(
      "chem10a-gas-05",
      "foundation",
      "Balance the equation: CH4 + O2 -> CO2 + H2O",
      text(["CH4 + 2O2 -> CO2 + 2H2O", "CH4 + 2O2 → CO2 + 2H2O"]),
      "CH4 + 2O2 -> CO2 + 2H2O",
      ["Two O2 supply four O atoms for CO2 plus two H2O."],
    ),
    q1(
      "chem10a-gas-06",
      "standard",
      "Balance the equation: Mg + O2 -> MgO",
      text(["2Mg + O2 -> 2MgO", "2Mg + O2 → 2MgO"]),
      "2Mg + O2 -> 2MgO",
      ["Two MgO need two Mg atoms and two O atoms."],
    ),
    q1(
      "chem10a-gas-07",
      "standard",
      "Balance the equation: CaCO3 -> CaO + CO2",
      text(["CaCO3 -> CaO + CO2", "CaCO3 → CaO + CO2"]),
      "CaCO3 -> CaO + CO2",
      ["One of each atom is already balanced on both sides."],
    ),
    q1(
      "chem10a-gas-08",
      "standard",
      "In the equation N2 + 3H2 -> 2NH3, what is the mole ratio of N2 to NH3?",
      mcq(["1 : 1", "1 : 2", "3 : 2", "2 : 3"], 1),
      "1 : 2",
      ["One mole of N2 makes two moles of NH3."],
    ),
    q1(
      "chem10a-gas-09",
      "foundation",
      "What volume of ammonia gas is produced from 24 dm3 of nitrogen in N2 + 3H2 -> 2NH3?",
      num(48, "dm3"),
      "48 dm3",
      ["1 vol N2 gives 2 vol NH3; 24 x 2 = 48 dm3."],
    ),
    q1(
      "chem10a-gas-10",
      "standard",
      "How many moles of hydrogen are needed to react completely with 1 mole of nitrogen in N2 + 3H2 -> 2NH3?",
      num(3, "mol"),
      "3 mol",
      ["The equation needs 3 mol H2 per 1 mol N2."],
    ),
    bq({
      key: "chem10a-gas-11",
      difficulty: "advanced",
      prompt:
        "Calculate the mass of water produced when 4 g of hydrogen burns in excess oxygen. (H = 1, O = 16; equation: 2H2 + O2 -> 2H2O)",
      answer: num(36, "g"),
      finalAnswer: "36 g",
      steps: [
        [
          "Moles H2 = 4 / 2 = 2 mol",
          "Molar mass of H2 is 2 g/mol.",
          "M1",
        ],
        [
          "Ratio H2 : H2O = 2 : 2, so 2 mol H2O forms; mass = 2 x 18 = 36 g",
          "Use mole ratio then convert to mass (Mr H2O = 18).",
          "A1",
        ],
      ],
    }),
    q1(
      "chem10a-gas-12",
      "advanced",
      "In the reaction Zn + 2HCl -> ZnCl2 + H2, what volume of H2 is produced by 0.5 mol of zinc at r.t.p.?",
      num(12, "dm3"),
      "12 dm3",
      ["1 mol Zn gives 1 mol H2; 0.5 x 24 = 12 dm3."],
    ),
    q1(
      "chem10a-gas-13",
      "foundation",
      "Which of the following is a balanced equation?",
      mcq(
        [
          "2H2 + O2 -> 2H2O",
          "H2 + O2 -> H2O",
          "2H2 + O2 -> H2O",
          "H2 + 2O2 -> 2H2O",
        ],
        0,
      ),
      "2H2 + O2 -> 2H2O",
      ["Two H2O need four H and two O atoms, supplied by 2H2 and O2."],
    ),
    q1(
      "chem10a-gas-14",
      "foundation",
      "How many dm3 of oxygen at r.t.p. are needed to burn 24 dm3 of methane completely? (CH4 + 2O2 -> CO2 + 2H2O)",
      num(48, "dm3"),
      "48 dm3",
      ["Gas ratio CH4 : O2 = 1 : 2; 24 x 2 = 48 dm3."],
    ),
    q1(
      "chem10a-gas-15",
      "advanced",
      "In the reaction N2 + 3H2 -> 2NH3, what volume of ammonia forms when 4 mol of hydrogen react completely?",
      num(64, "dm3"),
      "64 dm3",
      ["4 mol H2 gives (4 x 2)/3 = 2.67 mol NH3, which is 2.67 x 24 = 64 dm3."],
      table(
        ["Species", "Mole ratio", "Moles"],
        [
          ["H2", "3", "4"],
          ["NH3", "2", "?"],
        ],
        "Mole ratio table for N2 + 3H2 -> 2NH3",
      ),
    ),
    bq({
      key: "chem10a-gas-16",
      difficulty: "standard",
      prompt:
        "Calculate the volume of carbon dioxide produced at r.t.p. when 10 g of calcium carbonate decomposes. (CaCO3 -> CaO + CO2; Ca = 40, C = 12, O = 16)",
      answer: num(2.4, "dm3"),
      finalAnswer: "2.4 dm3",
      steps: [
        [
          "Mr CaCO3 = 100; moles = 10 / 100 = 0.1 mol",
          "Convert mass to moles.",
          "M1",
        ],
        [
          "Ratio CaCO3 : CO2 = 1 : 1, so 0.1 mol CO2; V = 0.1 x 24 = 2.4 dm3",
          "Convert moles of gas to volume at r.t.p.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem10a-gas-17",
      "standard",
      "Which substance is in excess when 1 mol of H2 reacts with 1 mol of O2 in 2H2 + O2 -> 2H2O?",
      mcq(["Hydrogen", "Oxygen", "Neither", "Water"], 1),
      "Oxygen",
      ["1 mol O2 needs 2 mol H2; only 1 mol H2 is present, so H2 is used up and O2 is left over."],
    ),
    q1(
      "chem10a-gas-18",
      "foundation",
      "In a balanced equation, what do the coefficients represent?",
      mcq(
        [
          "The ratio of moles of substances reacting",
          "The mass of each substance",
          "The charges on ions",
          "The number of atoms in a molecule",
        ],
        0,
      ),
      "The ratio of moles of substances reacting",
      ["Coefficients give mole ratios in equations."],
    ),
    q1(
      "chem10a-gas-19",
      "advanced",
      "What is the maximum mass of ammonia produced from 7 g of nitrogen? (N2 + 3H2 -> 2NH3; N = 14, H = 1)",
      num(8.5, "g"),
      "8.5 g",
      ["Moles N2 = 7/28 = 0.25; NH3 = 0.5 mol; mass = 0.5 x 17 = 8.5 g."],
    ),
    q1(
      "chem10a-gas-20",
      "foundation",
      "What is the total volume of gas at r.t.p. in 3 mol of CO2 and 1 mol of O2?",
      num(96, "dm3"),
      "96 dm3",
      ["Total moles = 4; V = 4 x 24 = 96 dm3."],
    ),
    bq({
      key: "chem10a-gas-21",
      difficulty: "advanced",
      prompt:
        "In the reaction 2Mg + O2 -> 2MgO, 12 g of magnesium burns in excess oxygen. Calculate the mass of magnesium oxide formed. (Mg = 24, O = 16)",
      answer: num(20, "g"),
      finalAnswer: "20 g",
      steps: [
        [
          "Moles Mg = 12 / 24 = 0.5 mol",
          "Convert mass to moles.",
          "M1",
        ],
        [
          "Ratio Mg : MgO = 2 : 2, so 0.5 mol MgO; mass = 0.5 x 40 = 20 g",
          "Use mole ratio and Mr of MgO = 40.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem10a-gas-22",
      "standard",
      "Which equation shows the correct mole ratio for the combustion of hydrogen?",
      mcq(
        [
          "2H2 + O2 -> 2H2O",
          "H2 + O2 -> H2O2",
          "H2 + 2O2 -> H2O",
          "2H2 + O2 -> H2O2",
        ],
        0,
      ),
      "2H2 + O2 -> 2H2O",
      ["Two moles of H2 react with one mole of O2 to form two moles of water."],
    ),
    q1(
      "chem10a-gas-23",
      "foundation",
      "At r.t.p., 1 mol of any gas occupies...",
      mcq(["24 dm3", "22.4 dm3", "10 dm3", "100 dm3"], 0),
      "24 dm3",
      ["The molar gas volume at r.t.p. is 24 dm3."],
    ),
    q1(
      "chem10a-gas-24",
      "advanced",
      "What volume of hydrogen at r.t.p. is produced when 6.5 g of zinc reacts with excess dilute sulfuric acid? (Zn + H2SO4 -> ZnSO4 + H2; Zn = 65)",
      num(2.4, "dm3"),
      "2.4 dm3",
      ["Moles Zn = 0.1; H2 = 0.1 mol; V = 0.1 x 24 = 2.4 dm3."],
    ),
    q1(
      "chem10a-gas-25",
      "advanced",
      "In the equation CaCO3 -> CaO + CO2, one mole of calcium carbonate produces...",
      mcq(
        ["1 mol CaO and 1 mol CO2", "1 mol CaO and 2 mol CO2", "2 mol CaO and 1 mol CO2", "1 mol CaO only"],
        0,
      ),
      "1 mol CaO and 1 mol CO2",
      ["The coefficients are all 1, so the mole ratio is 1 : 1 : 1."],
    ),
  ],
});

const heatConcept = makeConcept({
  slug: "heat-changes-in-chemical-reactions",
  title: "Heat changes in chemical reactions",
  summary:
    "Distinguish exothermic and endothermic reactions, interpret energy profiles and relate temperature changes to energy released or absorbed.",
  lesson: {
    objectives: [
      "Define exothermic and endothermic reactions",
      "Give examples of each type in everyday life and industry",
      "Interpret an energy profile diagram of a reaction",
    ],
    explanation: [
      "Every chemical reaction involves energy changes. An exothermic reaction releases heat energy to the surroundings, so the temperature of the surroundings rises. Its enthalpy change, delta H, is negative. Burning fuels such as charcoal, LPG and methane, neutralisation of acids with alkalis, respiration in our cells and condensation of water vapour are all exothermic.",
      "An endothermic reaction absorbs heat energy from the surroundings, so the temperature falls and delta H is positive. Photosynthesis, thermal decomposition of limestone (CaCO3 -> CaO + CO2), electrolysis of water and melting ice are endothermic.",
      "On an energy profile diagram, reactants start at one energy level and products end at another. For an exothermic reaction the products are at a lower energy level than the reactants, and the heat released equals the difference. There is always a hump (the activated energy) that must be supplied to start the reaction. For an endothermic reaction the products are at a higher level than the reactants.",
    ],
    keyFacts: [
      {
        title: "Exothermic",
        statement:
          "Releases heat; delta H is negative; examples: combustion, neutralisation, respiration.",
      },
      {
        title: "Endothermic",
        statement:
          "Absorbs heat; delta H is positive; examples: photosynthesis, decomposition of CaCO3, electrolysis.",
      },
      {
        title: "Energy profile",
        statement:
          "Exothermic: products lower than reactants. Endothermic: products higher.",
      },
      {
        title: "Activated energy",
        statement:
          "The minimum energy needed to start a reaction; needed in both types.",
      },
    ],
    workedExample: {
      problem:
        "When 50 cm3 of hydrochloric acid is mixed with 50 cm3 of sodium hydroxide solution, the temperature rises from 25 C to 32 C. Classify the reaction.",
      steps: [
        "The temperature of the surroundings increased, so heat was released.",
        "Reactions that release heat to the surroundings are exothermic.",
        "Neutralisation of an acid by an alkali is indeed exothermic.",
      ],
      answer: "Exothermic reaction",
    },
    commonMistakes: [
      "Saying an endothermic reaction 'creates cold' instead of absorbing heat from surroundings",
      "Thinking exothermic means the reaction container itself gets hotter rather than the surroundings",
      "Forgetting that melting and boiling are physical changes, not chemical reactions",
      "Saying activated energy is the same as the enthalpy change",
    ],
    realLifeLink:
      "Self-heating coffee cans and instant hot-water bags use exothermic reactions (such as calcium oxide + water) to warm drinks and hands without electricity.",
  },
  principles: [
    {
      kind: "definition",
      title: "Exothermic reaction",
      statement:
        "A reaction that releases heat energy to the surroundings; delta H < 0.",
    },
    {
      kind: "definition",
      title: "Endothermic reaction",
      statement:
        "A reaction that absorbs heat energy from the surroundings; delta H > 0.",
    },
    {
      kind: "principle",
      title: "Energy profile",
      statement:
        "Products sit below reactants for exothermic reactions and above for endothermic reactions.",
    },
  ],
  questions: [
    q1(
      "chem10a-heat-01",
      "foundation",
      "What is an exothermic reaction?",
      mcq(
        [
          "A reaction that releases heat to the surroundings",
          "A reaction that absorbs heat from the surroundings",
          "A reaction that produces no energy",
          "A reaction that only happens when heated",
        ],
        0,
      ),
      "A reaction that releases heat to the surroundings",
      ["Exothermic means heat flows out of the reaction into the surroundings."],
    ),
    q1(
      "chem10a-heat-02",
      "foundation",
      "What is an endothermic reaction?",
      mcq(
        [
          "A reaction that absorbs heat from the surroundings",
          "A reaction that releases heat to the surroundings",
          "A reaction with no energy change",
          "A reaction that always needs a catalyst",
        ],
        0,
      ),
      "A reaction that absorbs heat from the surroundings",
      ["Endothermic reactions take in heat, so surroundings cool down."],
    ),
    q1(
      "chem10a-heat-03",
      "foundation",
      "The combustion of methane is an example of...",
      mcq(
        ["An exothermic reaction", "An endothermic reaction", "A reversible reaction", "A displacement reaction"],
        0,
      ),
      "An exothermic reaction",
      ["Burning fuels releases heat energy."],
    ),
    q1(
      "chem10a-heat-04",
      "foundation",
      "Photosynthesis in green plants is...",
      mcq(["Endothermic", "Exothermic", "Neither", "A physical change only"], 0),
      "Endothermic",
      ["Photosynthesis absorbs light energy to build glucose."],
    ),
    q1(
      "chem10a-heat-05",
      "foundation",
      "Neutralisation of an acid with an alkali is...",
      mcq(["Exothermic", "Endothermic", "Neither exo nor endo", "Only exothermic with strong acids"], 0),
      "Exothermic",
      ["Neutralisation releases heat; the mixture warms up."],
    ),
    q1(
      "chem10a-heat-06",
      "standard",
      "What is the sign of delta H for an exothermic reaction?",
      mcq(["Negative", "Positive", "Zero", "Cannot be determined"], 0),
      "Negative",
      ["Heat is released, so the enthalpy change is negative."],
    ),
    q1(
      "chem10a-heat-07",
      "foundation",
      "Which of the following is endothermic?",
      mcq(
        [
          "Thermal decomposition of calcium carbonate",
          "Burning charcoal",
          "Neutralisation of HCl and NaOH",
          "Respiration in cells",
        ],
        0,
      ),
      "Thermal decomposition of calcium carbonate",
      ["CaCO3 -> CaO + CO2 needs continuous heat, so it is endothermic."],
    ),
    q1(
      "chem10a-heat-08",
      "standard",
      "Cellular respiration releases energy from glucose. It is therefore...",
      mcq(["Exothermic", "Endothermic", "Reversible", "A neutralisation"], 0),
      "Exothermic",
      ["Releasing usable energy means heat is given out."],
    ),
    q1(
      "chem10a-heat-09",
      "standard",
      "When water vapour condenses to liquid water, heat is released. This change is...",
      mcq(["Exothermic", "Endothermic", "Neither", "Isothermal"], 0),
      "Exothermic",
      ["Condensation releases latent heat to the surroundings."],
    ),
    q1(
      "chem10a-heat-10",
      "foundation",
      "A chemical hand warmer stays hot for hours. It works because the reaction inside is...",
      mcq(["Exothermic", "Endothermic", "Neutral", "Catalytic only"], 0),
      "Exothermic",
      ["It releases heat steadily to warm the hand."],
    ),
    q1(
      "chem10a-heat-11",
      "standard",
      "On an energy profile of an exothermic reaction, the products are at...",
      mcq(
        [
          "A lower energy level than the reactants",
          "A higher energy level than the reactants",
          "The same energy level",
          "Zero energy",
        ],
        0,
      ),
      "A lower energy level than the reactants",
      ["The energy difference is the heat released."],
    ),
    q1(
      "chem10a-heat-12",
      "standard",
      "On an energy profile of an endothermic reaction, the products are at...",
      mcq(
        [
          "A higher energy level than the reactants",
          "A lower energy level than the reactants",
          "The same energy level",
          "Negative energy",
        ],
        0,
      ),
      "A higher energy level than the reactants",
      ["The extra energy stored in products equals heat absorbed."],
    ),
    q1(
      "chem10a-heat-13",
      "standard",
      "When an exothermic reaction happens in a beaker, the temperature of the beaker contents rises because...",
      mcq(
        [
          "Heat released by the reaction flows into the surroundings",
          "The reaction absorbs heat from the air",
          "The beaker loses mass",
          "Particles slow down",
        ],
        0,
      ),
      "Heat released by the reaction flows into the surroundings",
      ["Surroundings include the beaker contents, which warm up."],
    ),
    q1(
      "chem10a-heat-14",
      "standard",
      "An instant cold pack feels cold because the reaction inside is...",
      mcq(["Endothermic", "Exothermic", "A neutralisation", "Combustion"], 0),
      "Endothermic",
      ["It absorbs heat from the surroundings, including your hand."],
    ),
    q1(
      "chem10a-heat-15",
      "standard",
      "What is the sign of delta H for an endothermic reaction?",
      mcq(["Positive", "Negative", "Zero", "It depends on temperature"], 0),
      "Positive",
      ["Heat is taken in, so delta H is positive."],
    ),
    q1(
      "chem10a-heat-16",
      "standard",
      "Which of the following is endothermic?",
      mcq(
        [
          "Electrolysis of water",
          "Burning natural gas",
          "Respiration",
          "Slaking of quicklime",
        ],
        0,
      ),
      "Electrolysis of water",
      ["Electrical energy is absorbed to split water."],
    ),
    q1(
      "chem10a-heat-17",
      "standard",
      "Rusting of iron is a slow reaction that releases heat. It is...",
      mcq(["Exothermic", "Endothermic", "Reversible only", "Physical change"], 0),
      "Exothermic",
      ["Releasing heat makes it exothermic even though it is slow."],
    ),
    q1(
      "chem10a-heat-18",
      "standard",
      "Why does a self-heating coffee can warm the drink without a flame?",
      mcq(
        [
          "An exothermic reaction inside releases heat",
          "It absorbs heat from the air",
          "The can is pressurised only",
          "A battery inside heats the drink",
        ],
        0,
      ),
      "An exothermic reaction inside releases heat",
      ["Usually calcium oxide reacts with water, releasing heat."],
    ),
    q1(
      "chem10a-heat-19",
      "standard",
      "The minimum energy needed to start a chemical reaction is called...",
      mcq(["Activated energy", "Enthalpy change", "Molar mass", "Ionisation energy"], 0),
      "Activated energy",
      ["It is the energy hump on the profile diagram."],
    ),
    bq({
      key: "chem10a-heat-20",
      difficulty: "advanced",
      prompt:
        "A reaction has delta H = -120 kJ/mol. State whether it is exothermic or endothermic and explain what the negative sign means.",
      answer: text(["exothermic; heat released to surroundings"]),
      finalAnswer: "Exothermic; 120 kJ of heat is released per mole",
      steps: [
        [
          "delta H is negative, so the reaction is exothermic",
          "Negative enthalpy change means heat is released.",
          "B1",
        ],
        [
          "120 kJ of energy is released to the surroundings per mole of reaction",
          "The magnitude gives the amount of heat released.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "chem10a-heat-21",
      difficulty: "advanced",
      prompt:
        "Classify each of the following as exothermic or endothermic: (a) burning of paper; (b) thermal decomposition of calcium carbonate; (c) neutralisation; (d) photosynthesis.",
      answer: text([
        "exothermic, endothermic, exothermic, endothermic",
        "a exothermic b endothermic c exothermic d endothermic",
      ]),
      finalAnswer: "(a) exothermic (b) endothermic (c) exothermic (d) endothermic",
      steps: [
        [
          "(a) burning releases heat - exothermic; (b) decomposition needs heat - endothermic",
          "Classify the first two.",
          "B1",
        ],
        [
          "(c) neutralisation releases heat - exothermic; (d) photosynthesis absorbs light energy - endothermic",
          "Classify the last two.",
          "A1",
        ],
      ],
      notes: ["Accept answers in any unambiguous order matching the letters."],
    }),
    q1(
      "chem10a-heat-22",
      "advanced",
      "Why must an endothermic reaction like the electrolysis of water be supplied with energy continuously?",
      text([
        "because it absorbs heat/energy from the surroundings throughout",
        "it needs a constant input of energy to keep absorbing heat",
      ]),
      "It continuously absorbs energy from the surroundings",
      ["Endothermic reactions keep taking in heat, so energy must be supplied the whole time."],
    ),
    q1(
      "chem10a-heat-23",
      "standard",
      "Which statement about exothermic and endothermic reactions is correct?",
      mcq(
        [
          "Both types have an activated energy barrier",
          "Exothermic reactions have no barrier",
          "Endothermic reactions cannot occur spontaneously",
          "Only exothermic reactions change energy",
        ],
        0,
      ),
      "Both types have an activated energy barrier",
      ["Every reaction needs activated energy to start, regardless of type."],
    ),
    q1(
      "chem10a-heat-24",
      "advanced",
      "On an energy profile, reactants sit at 200 kJ and products at 80 kJ. The reaction is...",
      mcq(["Exothermic, releasing 120 kJ", "Endothermic, absorbing 120 kJ", "Exothermic, releasing 80 kJ", "Endothermic, absorbing 200 kJ"], 0),
      "Exothermic, releasing 120 kJ",
      ["Products lower than reactants = exothermic; 200 - 80 = 120 kJ released."],
    ),
  ],
});

const equilibriumConcept = makeConcept({
  slug: "reversible-reactions-and-equilibrium",
  title: "Reversible reactions and chemical equilibrium",
  summary:
    "Explain reversible reactions and dynamic equilibrium, and predict how concentration, pressure and temperature shift the position of equilibrium.",
  lesson: {
    objectives: [
      "Define a reversible reaction and dynamic equilibrium",
      "Explain why equilibrium requires a closed system",
      "Apply Le Chatelier's principle to concentration, pressure and temperature changes",
      "Describe the conditions used in the Haber and Contact processes",
    ],
    explanation: [
      "Some reactions do not go to completion; they reach a state where both forward and backward reactions happen at the same rate. Such reactions are reversible and are written with the equilibrium symbol: N2 + 3H2 <=> 2NH3. When the rates of the forward and reverse reactions are equal, the system is in dynamic equilibrium: the concentrations of reactants and products stay constant even though reactions continue.",
      "True equilibrium needs a closed system so that no reactant or product can escape. If a gas product is removed (for example ammonia is liquefied and drawn off in the Haber process) the backward reaction slows and more forward reaction occurs.",
      "Le Chatelier's principle: if a system at equilibrium is disturbed, it shifts to oppose the change. Increasing the concentration of a reactant shifts equilibrium towards the products; decreasing the concentration of a product does the same. Increasing pressure shifts equilibrium towards the side with fewer gas molecules. For temperature: increasing temperature favours the endothermic direction; decreasing temperature favours the exothermic direction. A catalyst speeds up both directions equally, so it does not change the position of equilibrium, only how quickly equilibrium is reached.",
      "The Haber process (N2 + 3H2 <=> 2NH3) makes ammonia for fertilisers. It uses about 450 C, 200 atmospheres of pressure and an iron catalyst: high pressure favours fewer gas molecules (4 -> 2), the iron catalyst speeds the reaction, and the temperature is a compromise because the reaction is exothermic (lower temperature favours yield) but too low a temperature makes the rate too slow. The Contact process (2SO2 + O2 <=> 2SO3) makes sulfuric acid using vanadium(V) oxide catalyst at about 450 C.",
    ],
    keyFacts: [
      {
        title: "Reversible reaction",
        statement: "A reaction that can proceed in both directions; written with <=>.",
      },
      {
        title: "Dynamic equilibrium",
        statement:
          "Forward and backward reaction rates are equal; concentrations stay constant in a closed system.",
      },
      {
        title: "Le Chatelier",
        statement:
          "The system shifts to oppose any change in concentration, pressure or temperature.",
      },
      {
        title: "Catalyst",
        statement:
          "Speeds both directions equally; does not change the position of equilibrium.",
      },
    ],
    workedExample: {
      problem:
        "For N2 + 3H2 <=> 2NH3 (exothermic forward), predict the effect of: (a) increasing pressure; (b) lowering temperature.",
      steps: [
        "(a) Pressure increase shifts equilibrium towards fewer gas molecules: 4 mol gas -> 2 mol gas, so towards NH3.",
        "(b) Lowering temperature favours the exothermic direction, which is the forward direction, so more NH3 forms.",
        "Both changes increase the yield of ammonia.",
      ],
      answer: "Both shifts move equilibrium towards NH3",
    },
    commonMistakes: [
      "Thinking equilibrium means the reaction has stopped",
      "Saying a catalyst shifts equilibrium (it only speeds it up)",
      "Applying Le Chatelier to temperature in the wrong direction for exothermic reactions",
      "Ignoring that pressure only affects equilibria involving gases",
    ],
    realLifeLink:
      "The ammonia made by the Haber process is used to produce nitrogen fertilisers such as CAN and NPK, which Kenyan farmers spread on maize and tea fields.",
  },
  principles: [
    {
      kind: "definition",
      title: "Dynamic equilibrium",
      statement:
        "A state where forward and backward reaction rates are equal and concentrations remain constant.",
    },
    {
      kind: "principle",
      title: "Le Chatelier's principle",
      statement:
        "A system at equilibrium shifts to oppose changes in concentration, pressure or temperature.",
    },
    {
      kind: "principle",
      title: "Catalyst effect",
      statement:
        "A catalyst speeds both forward and backward reactions equally and does not change equilibrium position.",
    },
  ],
  questions: [
    q1(
      "chem10a-eq-01",
      "foundation",
      "A reversible reaction is shown by which symbol?",
      mcq(["<=>", "->", "=>", "<->"], 0),
      "<=>",
      ["The double arrow shows the reaction can go both ways."],
    ),
    q1(
      "chem10a-eq-02",
      "foundation",
      "At dynamic equilibrium...",
      mcq(
        [
          "Forward and backward reaction rates are equal",
          "The reaction has stopped completely",
          "Only products remain",
          "Only reactants remain",
        ],
        0,
      ),
      "Forward and backward reaction rates are equal",
      ["Both reactions continue at equal rates, so concentrations stay constant."],
    ),
    q1(
      "chem10a-eq-03",
      "foundation",
      "True chemical equilibrium can only be reached in a...",
      mcq(["Closed system", "Open system", "Any system", "Gas only"], 0),
      "Closed system",
      ["No reactant or product may escape, otherwise equilibrium is disturbed."],
    ),
    q1(
      "chem10a-eq-04",
      "standard",
      "State Le Chatelier's principle.",
      text([
        "if equilibrium is disturbed the system shifts to oppose the change",
        "the system shifts to counteract any change in conditions",
      ]),
      "The system shifts to oppose the change",
      ["Le Chatelier's principle predicts the direction of shift."],
    ),
    q1(
      "chem10a-eq-05",
      "standard",
      "For N2 + 3H2 <=> 2NH3, what is the effect of increasing the concentration of N2?",
      mcq(["Shifts right towards NH3", "Shifts left", "No effect", "Stops the reaction"], 0),
      "Shifts right towards NH3",
      ["More reactant pushes equilibrium towards products."],
    ),
    q1(
      "chem10a-eq-06",
      "standard",
      "For N2 + 3H2 <=> 2NH3, what is the effect of removing NH3 as it forms?",
      mcq(["Shifts right, making more NH3", "Shifts left", "No effect", "Equilibrium destroyed"], 0),
      "Shifts right, making more NH3",
      ["Removing a product makes the forward reaction continue."],
    ),
    q1(
      "chem10a-eq-07",
      "standard",
      "In N2 + 3H2 <=> 2NH3, increasing the pressure shifts equilibrium towards...",
      mcq(["The side with fewer gas molecules", "The side with more gas molecules", "No change", "The reactants always"], 0),
      "The side with fewer gas molecules",
      ["4 mol gas -> 2 mol gas, so high pressure favours NH3."],
    ),
    q1(
      "chem10a-eq-08",
      "standard",
      "The Haber process uses an iron catalyst mainly to...",
      mcq(
        [
          "Speed up the rate of reaction",
          "Increase the yield of ammonia",
          "Lower the temperature needed",
          "Make nitrogen more reactive permanently",
        ],
        0,
      ),
      "Speed up the rate of reaction",
      ["A catalyst does not change the equilibrium position or yield."],
    ),
    q1(
      "chem10a-eq-09",
      "foundation",
      "The Contact process produces which gas used to make sulfuric acid?",
      mcq(["SO3", "SO2", "H2S", "H2SO4 directly"], 0),
      "SO3",
      ["2SO2 + O2 <=> 2SO3; SO3 is then dissolved in water."],
    ),
    q1(
      "chem10a-eq-10",
      "foundation",
      "The Haber process makes ammonia for use mainly in...",
      mcq(["Fertilisers", "Cooking gas", "Bleaching", "Glass making"], 0),
      "Fertilisers",
      ["Ammonia is converted into nitrogen fertilisers like CAN and NPK."],
    ),
    q1(
      "chem10a-eq-11",
      "standard",
      "Why does the Haber process use about 450 C rather than a lower temperature?",
      text([
        "lower temperature would favour yield but the reaction would be too slow",
        "it is a compromise between rate and yield",
      ]),
      "A compromise: low temperature favours yield but too slow a rate",
      ["The forward reaction is exothermic, so low T helps yield but slows the rate."],
    ),
    q1(
      "chem10a-eq-12",
      "standard",
      "For an exothermic reversible reaction, increasing the temperature shifts equilibrium towards...",
      mcq(["The reactants", "The products", "No change", "Depends only on pressure"], 0),
      "The reactants",
      ["Higher temperature favours the endothermic (backward) direction."],
    ),
    q1(
      "chem10a-eq-13",
      "advanced",
      "For N2O4(g) <=> 2NO2(g), increasing pressure shifts equilibrium towards...",
      mcq(["N2O4 (fewer gas molecules)", "NO2", "No change", "Both equally"], 0),
      "N2O4 (fewer gas molecules)",
      ["1 mol gas -> 2 mol gas; high pressure favours N2O4."],
    ),
    q1(
      "chem10a-eq-14",
      "standard",
      "What is the catalyst used in the Contact process?",
      mcq(["Vanadium(V) oxide", "Iron", "Platinum only", "Nickel"], 0),
      "Vanadium(V) oxide",
      ["V2O5 speeds the oxidation of SO2 to SO3."],
    ),
    q1(
      "chem10a-eq-15",
      "advanced",
      "If both concentration of N2 is increased AND temperature is lowered for N2 + 3H2 <=> 2NH3, the equilibrium...",
      mcq(["Shifts further right", "Shifts left", "No net change", "Stops"], 0),
      "Shifts further right",
      ["Both changes independently favour more NH3."],
    ),
    q1(
      "chem10a-eq-16",
      "foundation",
      "Which condition does NOT change the position of equilibrium?",
      mcq(["Adding a catalyst", "Changing concentration", "Changing pressure", "Changing temperature"], 0),
      "Adding a catalyst",
      ["A catalyst speeds both directions equally without shifting equilibrium."],
    ),
    q1(
      "chem10a-eq-17",
      "foundation",
      "In a reversible reaction at equilibrium, the concentrations of reactants and products...",
      mcq(["Remain constant", "Keep rising", "Keep falling", "Become zero"], 0),
      "Remain constant",
      ["Equal forward and backward rates keep concentrations steady."],
    ),
    bq({
      key: "chem10a-eq-18",
      difficulty: "standard",
      prompt:
        "For N2 + 3H2 <=> 2NH3, state the effect on the position of equilibrium of: (a) increasing pressure; (b) adding more hydrogen.",
      answer: text(["both shift right / towards products"]),
      finalAnswer: "Both changes shift equilibrium towards NH3",
      steps: [
        [
          "(a) Higher pressure favours fewer gas molecules (4 -> 2), so shifts right",
          "Apply Le Chatelier to pressure.",
          "B1",
        ],
        [
          "(b) More reactant H2 shifts equilibrium towards products, i.e. right",
          "Apply Le Chatelier to concentration.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem10a-eq-19",
      "advanced",
      "Why is a temperature of about 450 C used in the Haber process even though the reaction is exothermic?",
      text([
        "a compromise between yield and rate; lower T gives better yield but too slow",
        "high temperature speeds the reaction but reduces yield, so 450 C balances both",
      ]),
      "Compromise between yield (favoured by low T) and rate (favoured by high T)",
      ["Exothermic reactions favour low T for yield, but the rate must stay practical."],
    ),
    q1(
      "chem10a-eq-20",
      "advanced",
      "For 2SO2 + O2 <=> 2SO3, why does increasing pressure increase the yield of SO3?",
      text([
        "fewer gas molecules on the product side (3 -> 2), so high pressure favours SO3",
        "pressure shifts equilibrium towards the side with fewer moles of gas",
      ]),
      "Products have fewer gas molecules, so pressure favours SO3",
      ["3 mol gas react to form 2 mol gas, so high pressure shifts right."],
    ),
    q1(
      "chem10a-eq-21",
      "foundation",
      "Which statement about dynamic equilibrium is correct?",
      mcq(
        [
          "Both forward and backward reactions continue at equal rates",
          "The forward reaction has stopped",
          "All reactants have been used up",
          "Only the backward reaction occurs",
        ],
        0,
      ),
      "Both forward and backward reactions continue at equal rates",
      ["Dynamic means the reactions keep happening; equilibrium means rates match."],
    ),
    q1(
      "chem10a-eq-22",
      "foundation",
      "Write the equation for the Haber process.",
      text([
        "N2 + 3H2 <=> 2NH3",
        "N2 + 3H2 ⇌ 2NH3",
        "N2 + 3H2 -> 2NH3",
      ]),
      "N2 + 3H2 <=> 2NH3",
      ["Nitrogen and hydrogen combine reversibly to form ammonia."],
    ),
    q1(
      "chem10a-eq-23",
      "advanced",
      "A student says 'a catalyst increases the yield of ammonia in the Haber process'. Correct the statement.",
      text([
        "a catalyst does not change yield/equilibrium position, it only speeds up the rate",
        "catalyst speeds the reaction but does not shift equilibrium",
      ]),
      "Wrong: a catalyst only increases the rate, not the yield",
      ["Le Chatelier: catalysts affect rate, not position of equilibrium."],
    ),
    q1(
      "chem10a-eq-24",
      "foundation",
      "In the reaction H2 + I2 <=> 2HI, adding more HI to the equilibrium mixture shifts it towards...",
      mcq(["The reactants", "The products", "No change", "Depends on temperature"], 0),
      "The reactants",
      ["Adding a product shifts equilibrium backwards towards reactants."],
    ),
    q1(
      "chem10a-eq-25",
      "advanced",
      "For an endothermic reversible reaction, lowering the temperature shifts equilibrium towards...",
      mcq(["The reactants", "The products", "No change", "Only if pressure changes too"], 0),
      "The reactants",
      ["Lower T favours the exothermic direction, which is backward for an endothermic forward reaction."],
    ),
  ],
});

const metalReactionsConcept = makeConcept({
  slug: "reactions-of-metals",
  title: "Reactions of metals",
  summary:
    "Use the reactivity series to predict how metals react with oxygen, water and dilute acids, and explain displacement reactions and rusting.",
  lesson: {
    objectives: [
      "Recall the reactivity series of metals",
      "Describe reactions of metals with oxygen, water and dilute acids",
      "Explain displacement reactions and write ionic equations",
      "Explain rusting and the protective oxide layer of aluminium",
    ],
    explanation: [
      "Metals are arranged in the reactivity series from most reactive to least: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Hg, Ag, Au, Pt. Hydrogen is included as a reference: metals above hydrogen displace it from dilute acids; metals below it do not. The higher a metal is, the more easily it loses electrons and forms positive ions.",
      "With oxygen, metals form oxides: magnesium burns with a bright white flame to give MgO, and iron burns to give Fe3O4. With water, very reactive metals (K, Na, Ca) react vigorously with cold water producing a hydroxide and hydrogen; magnesium reacts slowly with cold water but quickly with steam to give MgO and H2. With dilute acids, metals above hydrogen produce a salt and hydrogen: Zn + H2SO4 -> ZnSO4 + H2. Copper and metals below hydrogen show no reaction with dilute acids.",
      "A more reactive metal displaces a less reactive metal from its salt solution: Fe + CuSO4 -> FeSO4 + Cu (iron turns copper-coloured); Zn + CuSO4 -> ZnSO4 + Cu. The reverse, Cu + ZnSO4, does not occur. The ionic equation for the iron reaction is Fe + Cu2+ -> Fe2+ + Cu.",
      "Iron rusts in moist air: rusting needs both oxygen and water. The rust (hydrated iron(III) oxide) is flaky and lets more iron corrode underneath. Aluminium also forms an oxide, but it is a thin, adherent protective layer that stops further corrosion, which is why aluminium window frames last for decades.",
    ],
    keyFacts: [
      {
        title: "Reactivity series",
        statement:
          "K Na Ca Mg Al Zn Fe Pb (H) Cu Hg Ag Au Pt, most to least reactive.",
      },
      {
        title: "Metal + acid",
        statement:
          "Metal above H + dilute acid -> salt + H2; below H no reaction.",
      },
      {
        title: "Displacement",
        statement:
          "A more reactive metal displaces a less reactive one from its salt solution.",
      },
      {
        title: "Rusting",
        statement:
          "Iron needs both oxygen and water; aluminium's oxide layer is protective.",
      },
    ],
    workedExample: {
      problem:
        "A strip of zinc is placed in copper(II) sulfate solution. Predict what happens and write the equation.",
      steps: [
        "Zinc is above copper in the reactivity series, so it is more reactive.",
        "Zinc displaces copper from CuSO4: Zn + CuSO4 -> ZnSO4 + Cu.",
        "The blue colour fades as blue Cu2+ ions are replaced by colourless Zn2+.",
      ],
      answer: "Zn + CuSO4 -> ZnSO4 + Cu; blue colour fades",
    },
    commonMistakes: [
      "Thinking all metals react with dilute acids (Cu, Ag, Au do not)",
      "Writing the displacement backwards",
      "Saying rusting needs only water or only oxygen (it needs both)",
      "Forgetting alkali metals react with cold water, not just acids",
    ],
    realLifeLink:
      "Galvanising coats iron sheets with zinc so that even if the coating is scratched, the zinc sacrifices itself (sacrificial protection) instead of the iron rusting.",
  },
  principles: [
    {
      kind: "definition",
      title: "Reactivity series",
      statement:
        "A list of metals ordered by how readily they lose electrons and react.",
    },
    {
      kind: "principle",
      title: "Displacement rule",
      statement:
        "A more reactive metal displaces a less reactive metal from its compound.",
    },
    {
      kind: "property",
      title: "Rusting conditions",
      statement: "Iron rusts only when both oxygen and water are present.",
    },
  ],
  questions: [
    q1(
      "chem10a-metal-01",
      "foundation",
      "Which is the most reactive metal in the reactivity series?",
      mcq(["Potassium", "Sodium", "Calcium", "Magnesium"], 0),
      "Potassium",
      ["K is at the top of the reactivity series."],
    ),
    q1(
      "chem10a-metal-02",
      "foundation",
      "Which metal is the least reactive?",
      mcq(["Gold", "Copper", "Iron", "Zinc"], 0),
      "Gold",
      ["Au (and Pt) sit at the bottom of the series and are found native."],
    ),
    q1(
      "chem10a-metal-03",
      "foundation",
      "Arrange in order of decreasing reactivity: Cu, Fe, Zn.",
      mcq(
        ["Zn > Fe > Cu", "Cu > Fe > Zn", "Fe > Zn > Cu", "Zn > Cu > Fe"],
        0,
      ),
      "Zn > Fe > Cu",
      ["Series order: ... Al Zn Fe ... Cu ..."],
    ),
    q1(
      "chem10a-metal-04",
      "foundation",
      "Magnesium burns in air to form...",
      mcq(["Magnesium oxide", "Magnesium hydroxide", "Magnesium carbonate", "Magnesium chloride"], 0),
      "Magnesium oxide",
      ["2Mg + O2 -> 2MgO."],
    ),
    q1(
      "chem10a-metal-05",
      "standard",
      "Which metal reacts vigorously with cold water?",
      mcq(["Sodium", "Iron", "Copper", "Gold"], 0),
      "Sodium",
      ["Alkali and alkaline earth metals react with cold water producing H2."],
    ),
    q1(
      "chem10a-metal-06",
      "standard",
      "Magnesium reacts with...",
      mcq(
        [
          "Steam but only slowly with cold water",
          "Cold water vigorously",
          "No reaction with water at all",
          "Only acids",
        ],
        0,
      ),
      "Steam but only slowly with cold water",
      ["Mg + H2O (steam) -> MgO + H2; cold water reaction is very slow."],
    ),
    q1(
      "chem10a-metal-07",
      "foundation",
      "Which metal shows no reaction with dilute hydrochloric acid?",
      mcq(["Copper", "Zinc", "Iron", "Magnesium"], 0),
      "Copper",
      ["Copper is below hydrogen, so it cannot displace H2 from acids."],
    ),
    q1(
      "chem10a-metal-08",
      "foundation",
      "Write the equation for zinc reacting with dilute sulfuric acid.",
      text([
        "Zn + H2SO4 -> ZnSO4 + H2",
        "Zn + H2SO4 → ZnSO4 + H2",
      ]),
      "Zn + H2SO4 -> ZnSO4 + H2",
      ["Metal above H gives salt + hydrogen."],
    ),
    q1(
      "chem10a-metal-09",
      "standard",
      "Iron filings are added to copper(II) sulfate solution. What is observed?",
      mcq(
        [
          "The blue colour fades and reddish-brown copper coats the iron",
          "Nothing happens",
          "A green precipitate forms",
          "Hydrogen bubbles form",
        ],
        0,
      ),
      "The blue colour fades and reddish-brown copper coats the iron",
      ["Fe + CuSO4 -> FeSO4 + Cu; blue Cu2+ is replaced by pale green Fe2+."],
    ),
    q1(
      "chem10a-metal-10",
      "foundation",
      "Which pair will NOT undergo a displacement reaction?",
      mcq(
        ["Copper in zinc sulfate solution", "Zinc in copper sulfate solution", "Iron in copper sulfate solution", "Magnesium in zinc sulfate solution"],
        0,
      ),
      "Copper in zinc sulfate solution",
      ["Cu is less reactive than Zn, so it cannot displace zinc."],
    ),
    bq({
      key: "chem10a-metal-11",
      difficulty: "standard",
      prompt:
        "Write the balanced chemical equation and the ionic equation for iron reacting with copper(II) sulfate solution.",
      answer: text([
        "Fe + CuSO4 -> FeSO4 + Cu; Fe + Cu2+ -> Fe2+ + Cu",
        "Fe + CuSO4 -> FeSO4 + Cu and Fe + Cu(II) -> Fe(II) + Cu",
      ]),
      finalAnswer: "Fe + CuSO4 -> FeSO4 + Cu; Fe + Cu2+ -> Fe2+ + Cu",
      steps: [
        [
          "Fe + CuSO4 -> FeSO4 + Cu",
          "Iron displaces copper from its salt.",
          "B1",
        ],
        [
          "Fe + Cu2+ -> Fe2+ + Cu (spectator sulfate ions omitted)",
          "Ionic equation shows only the reacting ions.",
          "A1",
        ],
      ],
      notes: ["Accept Fe + Cu2+ -> Fe2+ + Cu written with state symbols."],
    }),
    q1(
      "chem10a-metal-12",
      "advanced",
      "Copper metal placed in silver nitrate solution produces...",
      mcq(
        [
          "Silver metal and copper nitrate",
          "No reaction",
          "Copper nitrate only",
          "Hydrogen gas",
        ],
        0,
      ),
      "Silver metal and copper nitrate",
      ["Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag; copper is above silver."],
    ),
    q1(
      "chem10a-metal-13",
      "foundation",
      "For iron to rust, it needs...",
      mcq(
        ["Both oxygen and water", "Only oxygen", "Only water", "Only heat"],
        0,
      ),
      "Both oxygen and water",
      ["Rusting needs moist air containing oxygen."],
    ),
    q1(
      "chem10a-metal-14",
      "standard",
      "Why does aluminium not rust like iron?",
      text([
        "aluminium forms a thin protective oxide layer that stops further corrosion",
        "the oxide layer is adherent and impermeable",
      ]),
      "A protective oxide layer forms on aluminium",
      ["Al2O3 is thin and adherent, unlike flaky rust."],
    ),
    q1(
      "chem10a-metal-15",
      "standard",
      "Which metal is used for galvanising iron sheets?",
      mcq(["Zinc", "Copper", "Silver", "Gold"], 0),
      "Zinc",
      ["Zinc is more reactive and sacrificially protects iron."],
    ),
    q1(
      "chem10a-metal-16",
      "standard",
      "When sodium reacts with water it produces...",
      mcq(
        [
          "Sodium hydroxide and hydrogen",
          "Sodium oxide only",
          "Sodium chloride",
          "No visible change",
        ],
        0,
      ),
      "Sodium hydroxide and hydrogen",
      ["2Na + 2H2O -> 2NaOH + H2; the metal melts and darts about."],
    ),
    q1(
      "chem10a-metal-17",
      "advanced",
      "Why are potassium and sodium stored under kerosene?",
      text([
        "they react vigorously with air/oxygen and moisture, so kerosene excludes both",
        "to prevent reaction with oxygen and water vapour in air",
      ]),
      "To prevent reaction with air and moisture",
      ["K and Na are so reactive they would ignite or react with air/moisture."],
    ),
    q1(
      "chem10a-metal-18",
      "standard",
      "Which statement about metals and dilute acids is correct?",
      mcq(
        [
          "Only metals above hydrogen in the reactivity series react",
          "All metals react with dilute acids",
          "Only copper reacts",
          "Metals below hydrogen react fastest",
        ],
        0,
      ),
      "Only metals above hydrogen in the reactivity series react",
      ["Cu, Hg, Ag, Au are below H and show no reaction."],
    ),
    q1(
      "chem10a-metal-19",
      "advanced",
      "A metal X does not react with dilute acid but displaces silver from silver nitrate. Where is X in the reactivity series?",
      mcq(
        ["Between hydrogen and silver", "Above hydrogen", "Below silver", "At the top"],
        0,
      ),
      "Between hydrogen and silver",
      ["No acid reaction means below H; displacing Ag means above Ag."],
    ),
    q1(
      "chem10a-metal-20",
      "standard",
      "Iron wool burns in chlorine to form iron(III) chloride. This is an example of a metal reacting with...",
      mcq(["A non-metal to form a salt", "An acid", "Water", "Another metal"], 0),
      "A non-metal to form a salt",
      ["2Fe + 3Cl2 -> 2FeCl3; metals react with non-metals to form salts."],
    ),
    q1(
      "chem10a-metal-21",
      "standard",
      "What is the ionic equation for zinc displacing copper from CuSO4 solution?",
      text([
        "Zn + Cu2+ -> Zn2+ + Cu",
        "Zn + Cu(II) -> Zn(II) + Cu",
      ]),
      "Zn + Cu2+ -> Zn2+ + Cu",
      ["Spectator sulfate ions are omitted from the ionic equation."],
    ),
    bq({
      key: "chem10a-metal-22",
      difficulty: "advanced",
      prompt:
        "Predict whether each reaction occurs and explain: (a) copper wire in zinc sulfate solution; (b) zinc wire in copper sulfate solution.",
      answer: text([
        "a no reaction, b Zn + CuSO4 -> ZnSO4 + Cu",
        "(a) no reaction (b) displacement occurs",
      ]),
      finalAnswer: "(a) No reaction (b) Zn + CuSO4 -> ZnSO4 + Cu",
      steps: [
        [
          "(a) Cu is less reactive than Zn, so no displacement occurs",
          "Apply the displacement rule.",
          "B1",
        ],
        [
          "(b) Zn is more reactive than Cu, so Zn + CuSO4 -> ZnSO4 + Cu",
          "More reactive metal displaces the less reactive one.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem10a-metal-23",
      "foundation",
      "Metals react with dilute acids to produce...",
      mcq(["A salt and hydrogen", "A salt and oxygen", "Water and hydrogen", "An oxide only"], 0),
      "A salt and hydrogen",
      ["General rule: metal + acid -> salt + H2."],
    ),
    q1(
      "chem10a-metal-24",
      "standard",
      "Calcium reacts with cold water to produce...",
      mcq(
        ["Calcium hydroxide and hydrogen",
         "Calcium oxide and hydrogen",
         "Calcium carbonate",
         "No reaction"],
        0,
      ),
      "Calcium hydroxide and hydrogen",
      ["Ca + 2H2O -> Ca(OH)2 + H2."],
    ),
    q1(
      "chem10a-metal-25",
      "advanced",
      "Explain why the reactivity series can be used to predict whether a displacement reaction will occur.",
      text([
        "a more reactive metal loses electrons more easily and can displace a less reactive metal from its ions",
        "reactivity order shows which metal is more willing to form positive ions",
      ]),
      "More reactive metals lose electrons more easily, so they displace less reactive metals",
      ["The series ranks metals by ease of electron loss / ion formation."],
    ),
  ],
});

const extractionConcept = makeConcept({
  slug: "extraction-and-uses-of-metals",
  title: "Extraction and uses of metals",
  summary:
    "Choose extraction methods by position in the reactivity series, describe the blast furnace and aluminium electrolysis, and state uses of common metals.",
  lesson: {
    objectives: [
      "Relate a metal's position in the reactivity series to its extraction method",
      "Describe the reactions in the blast furnace",
      "Describe the electrolytic extraction of aluminium",
      "State uses of iron/steel, aluminium and copper",
    ],
    explanation: [
      "How a metal is extracted depends on its reactivity. Very unreactive metals such as gold and platinum occur native (uncombined) and need no extraction. Metals of low to medium reactivity (below aluminium down to copper) are usually extracted by heating their oxides with carbon or carbon monoxide. The most reactive metals (potassium to aluminium) form very stable oxides, so they are extracted by electrolysis of molten compounds.",
      "The blast furnace extracts iron from haematite (Fe2O3). Coke (carbon) burns to give heat and carbon monoxide; limestone (CaCO3) decomposes to CaO which reacts with silica impurities to form slag (CaSiO3). The key reduction is Fe2O3 + 3CO -> 2Fe + 3CO2. The molten iron (cast iron) is tapped off and converted to steel by removing carbon and adding other elements.",
      "Aluminium is extracted by electrolysis of aluminium oxide dissolved in molten cryolite (which lowers the melting point). At the cathode aluminium ions gain electrons: Al3+ + 3e -> Al. At the anode oxide ions lose electrons to form oxygen: 2O2- -> O2 + 4e. Aluminium is light, strong and corrosion-resistant, so it is used for aircraft bodies, window frames, overhead cables and cooking foil.",
      "Iron and steel are used for construction, vehicles, machinery and nails. Copper, extracted by electrolysis and purified by electrolytic refining, is used for electrical wiring because it conducts electricity well. Gold and silver are used for jewellery and electronics.",
    ],
    keyFacts: [
      {
        title: "Extraction method",
        statement:
          "Unreactive: found free. Middle: heat with carbon/CO. Most reactive: electrolysis.",
      },
      {
        title: "Blast furnace",
        statement:
          "Fe2O3 + 3CO -> 2Fe + 3CO2; coke is fuel and reducing agent; CaO + SiO2 -> CaSiO3 slag.",
      },
      {
        title: "Aluminium electrolysis",
        statement:
          "Molten Al2O3 in cryolite; cathode Al3+ + 3e -> Al; anode 2O2- -> O2 + 4e.",
      },
      {
        title: "Uses",
        statement:
          "Iron/steel: construction and vehicles. Aluminium: aircraft and foil. Copper: wiring.",
      },
    ],
    workedExample: {
      problem:
        "State the extraction method for aluminium and explain why carbon cannot be used.",
      steps: [
        "Aluminium is very high in the reactivity series.",
        "Its oxide is too stable to be reduced by carbon.",
        "It is extracted by electrolysis of molten Al2O3.",
      ],
      answer: "Electrolysis; aluminium is too reactive for carbon reduction",
    },
    commonMistakes: [
      "Thinking all metals are extracted the same way",
      "Forgetting cryolite's role (it lowers the melting point, saving energy)",
      "Mixing up cathode (reduction, Al forms) with anode (oxidation, O2 forms)",
      "Saying slag is a waste product only - it is used in road building and cement",
    ],
    realLifeLink:
      "The Murang'a and Tana River areas host tea factories and metal workshops; Kitui's Mwingi rocks are rich in titanium and other minerals studied for future extraction.",
    diagrams: [
      table(
        ["Position in series", "Example metals", "Extraction method"],
        [
          ["Very unreactive", "Au, Pt", "Found free - no extraction"],
          ["Middle", "Zn, Fe, Cu", "Heat oxide with carbon or CO"],
          ["Most reactive", "K to Al", "Electrolysis of molten compound"],
        ],
        "Choosing an extraction method",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Extraction by reactivity",
      statement:
        "The more reactive the metal, the stronger the method needed: free -> carbon reduction -> electrolysis.",
    },
    {
      kind: "formula",
      title: "Blast furnace reduction",
      statement: "Fe2O3 + 3CO -> 2Fe + 3CO2.",
    },
    {
      kind: "formula",
      title: "Aluminium electrolysis",
      statement: "Cathode: Al3+ + 3e -> Al. Anode: 2O2- -> O2 + 4e.",
    },
  ],
  questions: [
    q1(
      "chem10a-extract-01",
      "foundation",
      "Which metal is found uncombined in nature and needs no extraction?",
      mcq(["Gold", "Iron", "Aluminium", "Sodium"], 0),
      "Gold",
      ["Au and Pt are so unreactive they occur native."],
    ),
    q1(
      "chem10a-extract-02",
      "foundation",
      "Metals high in the reactivity series are extracted by...",
      mcq(["Electrolysis", "Heating with carbon", "Roasting only", "No method needed"], 0),
      "Electrolysis",
      ["K to Al are extracted electrolytically."],
    ),
    q1(
      "chem10a-extract-03",
      "standard",
      "Metals of middle reactivity such as iron are extracted by...",
      mcq(
        ["Heating their oxides with carbon or carbon monoxide",
         "Electrolysis of molten oxide",
         "Reaction with water",
         "Distillation only"],
        0,
      ),
      "Heating their oxides with carbon or carbon monoxide",
      ["Carbon/CO reduces oxides of metals below aluminium."],
    ),
    q1(
      "chem10a-extract-04",
      "foundation",
      "In the blast furnace, iron ore (haematite) is reduced by...",
      mcq(["Carbon monoxide", "Oxygen", "Hydrogen", "Nitrogen"], 0),
      "Carbon monoxide",
      ["Fe2O3 + 3CO -> 2Fe + 3CO2."],
    ),
    q1(
      "chem10a-extract-05",
      "foundation",
      "What is the role of coke in the blast furnace?",
      mcq(
        ["Fuel and source of carbon monoxide",
         "Only to make slag",
         "To cool the furnace",
         "To purify the iron ore"],
        0,
      ),
      "Fuel and source of carbon monoxide",
      ["C burns to CO/CO2; CO reduces the iron ore."],
    ),
    q1(
      "chem10a-extract-06",
      "standard",
      "What is the role of limestone in the blast furnace?",
      mcq(
        ["It forms slag with silica impurities",
         "It adds iron to the ore",
         "It cools the furnace",
         "It reacts with the iron"],
        0,
      ),
      "It forms slag with silica impurities",
      ["CaCO3 -> CaO; CaO + SiO2 -> CaSiO3 slag."],
    ),
    q1(
      "chem10a-extract-07",
      "foundation",
      "Write the main reduction reaction in the blast furnace.",
      text([
        "Fe2O3 + 3CO -> 2Fe + 3CO2",
        "Fe2O3 + 3CO → 2Fe + 3CO2",
      ]),
      "Fe2O3 + 3CO -> 2Fe + 3CO2",
      ["Carbon monoxide reduces iron(III) oxide to iron."],
    ),
    q1(
      "chem10a-extract-08",
      "foundation",
      "Aluminium is extracted by electrolysis of...",
      mcq(
        ["Molten aluminium oxide",
         "Aluminium in water",
         "Aluminium ore with carbon",
         "Aluminium chloride solution only"],
        0,
      ),
      "Molten aluminium oxide",
      ["Al2O3 dissolved in molten cryolite is electrolysed."],
    ),
    q1(
      "chem10a-extract-09",
      "standard",
      "What is the role of cryolite in aluminium extraction?",
      mcq(
        ["It lowers the melting point of the electrolyte",
         "It reacts with the aluminium",
         "It carries the current as the electrode",
         "It removes impurities"],
        0,
      ),
      "It lowers the melting point of the electrolyte",
      ["Cryolite lets electrolysis run at lower temperature, saving energy."],
    ),
    q1(
      "chem10a-extract-10",
      "standard",
      "At the cathode during aluminium electrolysis...",
      mcq(
        ["Aluminium ions gain electrons to form aluminium metal",
         "Oxygen is released",
         "Aluminium is oxidised",
         "Cryolite decomposes"],
        0,
      ),
      "Aluminium ions gain electrons to form aluminium metal",
      ["Reduction happens at the cathode: Al3+ + 3e -> Al."],
    ),
    q1(
      "chem10a-extract-11",
      "standard",
      "At the anode during aluminium electrolysis...",
      mcq(
        ["Oxygen gas is released",
         "Aluminium metal forms",
         "Carbon dioxide forms",
         "Nothing happens"],
        0,
      ),
      "Oxygen gas is released",
      ["Oxide ions are oxidised: 2O2- -> O2 + 4e."],
    ),
    bq({
      key: "chem10a-extract-12",
      difficulty: "standard",
      prompt:
        "Write the half-equations for the electrodes in the electrolysis of molten aluminium oxide.",
      answer: text([
        "cathode: Al3+ + 3e -> Al; anode: 2O2- -> O2 + 4e",
        "Al3+ + 3e -> Al and 2O2- -> O2 + 4e",
      ]),
      finalAnswer: "Cathode: Al3+ + 3e -> Al; Anode: 2O2- -> O2 + 4e",
      steps: [
        [
          "Cathode (reduction): Al3+ + 3e -> Al",
          "Positive ions gain electrons at the cathode.",
          "B1",
        ],
        [
          "Anode (oxidation): 2O2- -> O2 + 4e",
          "Negative oxide ions lose electrons at the anode.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem10a-extract-13",
      "foundation",
      "Which of these uses aluminium?",
      mcq(
        ["Aircraft bodies and overhead cables",
         "Cutlery only",
         "Coal mining only",
         "Road tar"],
        0,
      ),
      "Aircraft bodies and overhead cables",
      ["Aluminium is light, strong and a good conductor."],
    ),
    q1(
      "chem10a-extract-14",
      "standard",
      "Why is copper used for electrical wiring?",
      mcq(
        ["It is a good conductor of electricity and ductile",
         "It is the cheapest metal",
         "It does not corrode at all",
         "It is magnetic"],
        0,
      ),
      "It is a good conductor of electricity and ductile",
      ["Copper conducts well and can be drawn into wires."],
    ),
    q1(
      "chem10a-extract-15",
      "standard",
      "Slag formed in the blast furnace is used mainly for...",
      mcq(
        ["Road building and cement manufacture",
         "Making steel directly",
         "Fuel",
         "Fertiliser only"],
        0,
      ),
      "Road building and cement manufacture",
      ["Slag (CaSiO3) is a useful construction material."],
    ),
    q1(
      "chem10a-extract-16",
      "advanced",
      "Why can't carbon be used to extract aluminium from its oxide?",
      text([
        "aluminium is too high in the reactivity series; its oxide is too stable to be reduced by carbon",
        "carbon cannot reduce very stable oxides of very reactive metals",
      ]),
      "Aluminium is too reactive; carbon cannot reduce its stable oxide",
      ["Only electrolysis works for metals above carbon in the series."],
    ),
    q1(
      "chem10a-extract-17",
      "standard",
      "Cast iron from the blast furnace contains about 4%...",
      mcq(["Carbon", "Silicon", "Sulfur", "Phosphorus only"], 0),
      "Carbon",
      ["Cast iron is hard but brittle due to its high carbon content."],
    ),
    q1(
      "chem10a-extract-18",
      "foundation",
      "Steel is produced from cast iron by...",
      mcq(
        ["Removing carbon and adding other elements",
         "Adding more carbon",
         "Electrolysis",
         "Roasting"],
        0,
      ),
      "Removing carbon and adding other elements",
      ["Steel has less carbon than cast iron and alloying elements like Cr or Ni."],
    ),
    q1(
      "chem10a-extract-19",
      "advanced",
      "Copper ore is concentrated, roasted and then electrolysed. What is the final purification step called?",
      mcq(
        ["Electrolytic refining",
         "Blast furnace reduction",
         "Fractional distillation",
         "Filtration"],
        0,
      ),
      "Electrolytic refining",
      ["Impure copper anodes and pure copper cathodes purify the metal."],
    ),
    q1(
      "chem10a-extract-20",
      "foundation",
      "The main iron ore used in the blast furnace is...",
      mcq(["Haematite (Fe2O3)", "Galena (PbS)", "Bauxite (Al2O3)", "Cinnabar (HgS)"], 0),
      "Haematite (Fe2O3)",
      ["Haematite is the main iron ore in Kenya's mines too."],
    ),
    q1(
      "chem10a-extract-21",
      "foundation",
      "Zinc is extracted from its ore by...",
      mcq(
        ["Heating with carbon after roasting",
         "Electrolysis of molten oxide",
         "Found free in nature",
         "Reaction with water"],
        0,
      ),
      "Heating with carbon after roasting",
      ["Zn is below Al, so carbon reduction works after roasting the sulfide/oxide."],
    ),
    bq({
      key: "chem10a-extract-22",
      difficulty: "advanced",
      prompt:
        "Match each metal to its extraction method: (a) sodium; (b) iron; (c) gold.",
      answer: text([
        "a electrolysis, b carbon/CO reduction, c found free",
        "sodium - electrolysis; iron - blast furnace; gold - native",
      ]),
      finalAnswer: "(a) electrolysis (b) carbon/CO reduction (c) found free",
      steps: [
        [
          "(a) Na is above Al in reactivity, so extracted by electrolysis",
          "Most reactive metals need electrolysis.",
          "B1",
        ],
        [
          "(b) Fe is middle reactivity, reduced by CO in blast furnace; (c) Au is unreactive, found free",
          "Match the remaining two.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem10a-extract-23",
      "advanced",
      "Why is electrolysis used for aluminium even though it is expensive?",
      text([
        "aluminium is too reactive; carbon cannot reduce its stable oxide so electrolysis is the only method",
        "no cheaper method exists for such a reactive metal",
      ]),
      "It is the only method that can reduce such a stable oxide",
      ["Reactivity determines the method; electrolysis is required for K-Al."],
    ),
    q1(
      "chem10a-extract-24",
      "foundation",
      "Which metal is extracted in the blast furnace?",
      mcq(["Iron", "Aluminium", "Sodium", "Copper mainly"], 0),
      "Iron",
      ["The blast furnace produces iron (and then steel)."],
    ),
    q1(
      "chem10a-extract-25",
      "standard",
      "In electrolytic refining of copper, the pure copper forms at the...",
      mcq(["Cathode", "Anode", "Both electrodes", "Neither"], 0),
      "Cathode",
      ["Cu2+ ions gain electrons at the cathode to deposit pure copper."],
    ),
  ],
});

const subStrands = [
  {
    slug: "moles-and-stoichiometry",
    title: "The Mole and Stoichiometry",
    description:
      "Count particles using the mole, calculate molar masses and use balanced equations with mole ratios.",
    concepts: [moleConcept, gasStoichConcept],
  },
  {
    slug: "energetics-and-equilibrium",
    title: "Energetics and Chemical Equilibrium",
    description:
      "Classify reactions by heat change and apply Le Chatelier's principle to reversible reactions.",
    concepts: [heatConcept, equilibriumConcept],
  },
  {
    slug: "metals-and-their-compounds",
    title: "Metals and their Compounds",
    description:
      "Predict metal reactions using the reactivity series and describe how metals are extracted and used.",
    concepts: [metalReactionsConcept, extractionConcept],
  },
];

export const chemistry10ExpandA: StrandSeed = {
  slug: "quantitative-and-applied-chemistry",
  title: "Quantitative and Applied Chemistry",
  subStrands,
};
