import type { StrandSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 1 Chemistry — gap-fill content.
 * Adds the missing Form 1 topics: separation of mixtures (filtration,
 * evaporation, distillation, chromatography, sublimation, separating
 * funnel, magnetic separation) and chemical symbols and formulae. */

const separationTechniques = makeConcept({
  slug: "separation-of-mixtures",
  title: "Separation of mixtures",
  summary:
    "Choose and describe methods for separating mixtures: filtration, evaporation, distillation, chromatography and sublimation.",
  lesson: {
    objectives: [
      "Distinguish pure substances from mixtures",
      "Choose a separation method for a given mixture",
      "Describe filtration, evaporation and distillation",
      "Describe chromatography and sublimation",
    ],
    explanation: [
      "A pure substance has a fixed composition and cannot be separated by physical means. A mixture contains two or more substances that keep their own properties and can usually be separated physically.",
      "Filtration separates an insoluble solid from a liquid — sand from water passes through filter paper while sand is retained. Evaporation recovers a dissolved solid by boiling off the solvent — salt from salt solution. Distillation separates a liquid from dissolved solids AND can separate two miscible liquids by boiling point — fresh water from salty water.",
      "Chromatography separates substances that dissolve in a solvent and travel at different speeds up paper — used to identify inks and dyes. Sublimation separates a solid that turns directly to vapour on heating (like ammonium chloride or iodine) from non-sublimable solids. Other methods include the separating funnel for immiscible liquids (oil and water) and magnetic separation for magnetic materials like iron filings.",
    ],
    keyFacts: [
      {
        title: "Mixture",
        statement:
          "Two or more substances physically mixed; separable by physical methods.",
      },
      {
        title: "Filtration",
        statement: "Separates insoluble solid from liquid.",
      },
      {
        title: "Evaporation",
        statement: "Recovers dissolved solid by evaporating the solvent.",
      },
      {
        title: "Distillation",
        statement:
          "Separates dissolved solids or miscible liquids using boiling points.",
      },
      {
        title: "Chromatography",
        statement:
          "Separates dissolved substances by how far they travel in a solvent.",
      },
    ],
    workedExample: {
      problem: "How would you obtain pure water from salty water?",
      steps: [
        "Salt water is a homogeneous mixture of salt dissolved in water.",
        "Boil the water — it evaporates as steam, leaving salt behind.",
        "Cool and condense the steam to get pure water: this is distillation.",
      ],
      answer: "By distillation — evaporate the water and condense the steam.",
    },
    commonMistakes: [
      "Using evaporation when you need the liquid — evaporation loses the solvent",
      "Forgetting that distillation both evaporates and condenses",
      "Choosing filtration for a dissolved solid — dissolved solids pass through filter paper",
    ],
    realLifeLink:
      "Water treatment plants use filtration, sedimentation and chlorination; perfumeries use distillation; forensic labs use chromatography.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mixture",
      statement:
        "A physical combination of two or more substances that can be separated by physical means.",
    },
    {
      kind: "principle",
      title: "Separation principle",
      statement:
        "Choose a method that exploits a difference in a physical property: solubility, boiling point, magnetism, particle size or sublimation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-chem-sep-01",
      difficulty: "foundation",
      prompt: "Define a mixture.",
      answer: {
        type: "text",
        accepted: [
          "two or more substances physically mixed together",
          "a combination of two or more substances that can be separated physically",
          "substances mixed together that retain their own properties",
        ],
      },
      finalAnswer:
        "A mixture is two or more substances physically combined that can be separated by physical methods.",
      steps: [
        s(
          "Mixture = physically combined substances.",
          "Definition of a mixture.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-sep-02",
      difficulty: "foundation",
      prompt: "Which method separates an insoluble solid from a liquid?",
      answer: {
        type: "text",
        accepted: ["filtration", "filtering", "filtration using filter paper"],
      },
      finalAnswer: "Filtration.",
      steps: [
        s(
          "Filtration traps insoluble solid on filter paper.",
          "Match method to mixture type.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-sep-03",
      difficulty: "standard",
      prompt:
        "Describe how you would obtain pure water from salty water, naming the method used.",
      answer: {
        type: "text",
        accepted: [
          "distillation: boil the salt water, collect and condense the steam",
          "by distillation — evaporate the water and condense the vapour",
          "distillation: heat the mixture so water evaporates and condenses as pure water",
        ],
      },
      finalAnswer:
        "By distillation: heat the salt water so the water evaporates, then cool and condense the steam to obtain pure water.",
      steps: [
        s("Boil the mixture.", "Water evaporates, salt remains.", "M1"),
        s("Condense the steam.", "Pure water collected — distillation.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-chem-sep-04",
      difficulty: "advanced",
      prompt:
        "A mixture contains iron filings, sand and salt. Describe how to separate all three components.",
      answer: {
        type: "text",
        accepted: [
          "use a magnet to remove iron filings; dissolve salt in water and filter off sand; evaporate water to recover salt",
          "magnetic separation for iron, dissolution and filtration for sand, evaporation for salt",
          "magnet removes iron; add water, filter sand, evaporate to get salt",
        ],
      },
      finalAnswer:
        "Use a magnet to remove the iron filings. Add water and stir to dissolve the salt; filter to remove the sand; evaporate the filtrate to recover the salt.",
      steps: [
        s(
          "Magnet removes iron filings first.",
          "Iron is magnetic; sand and salt are not.",
          "M1",
        ),
        s(
          "Dissolve salt, filter sand, evaporate water.",
          "Exploit solubility and evaporation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-sep-05",
      difficulty: "advanced",
      prompt:
        "Two inks are suspected of being different. Describe how chromatography could be used to test this.",
      answer: {
        type: "text",
        accepted: [
          "spot each ink on chromatography paper, place in solvent, and compare the spots/rings formed — different inks travel different distances",
          "run each ink up chromatography paper in solvent and compare the separation patterns",
          "spot inks on paper, dip in solvent, observe if they produce different bands",
        ],
      },
      finalAnswer:
        "Spot each ink near the bottom of chromatography paper, stand it in solvent, and compare the resulting bands — different inks travel different distances, so different patterns show the inks differ.",
      steps: [
        s(
          "Spot each ink on paper and develop in solvent.",
          "Chromatography separates by travel distance.",
          "B1",
        ),
        s(
          "Compare the patterns — different distances mean different inks.",
          "Interpret the chromatogram.",
          "A1",
        ),
      ],
    }),
  ],
});

const chemicalSymbolsFormulae = makeConcept({
  slug: "chemical-symbols-and-formulae",
  title: "Chemical symbols and formulae",
  summary:
    "Use chemical symbols for elements and write chemical formulae for simple compounds.",
  lesson: {
    objectives: [
      "Write and recognise symbols for common elements",
      "Understand what a chemical formula represents",
      "Write formulae for simple compounds using valency",
    ],
    explanation: [
      "Each element has a chemical symbol of one or two letters — the first letter always capital, the second (if any) lowercase. Examples: H hydrogen, O oxygen, C carbon, N nitrogen, Na sodium, K potassium, Ca calcium, Fe iron, Cu copper, Ag silver, Au gold, Pb lead, Hg mercury. Symbols come from English or Latin names: Na from natrium (sodium), K from kalium (potassium), Fe from ferrum (iron), Pb from plumbum (lead), Au from aurum (gold), Hg from hydrargyrum (mercury), Ag from argentum (silver), Sn from stannum (tin).",
      "A chemical formula shows the elements in a compound and the number of atoms of each. H2O is water — 2 hydrogen atoms and 1 oxygen atom. CO2 is carbon dioxide — 1 carbon and 2 oxygen. NaCl is sodium chloride — 1 sodium and 1 chlorine. The subscript number shows how many atoms; no subscript means 1 atom.",
      "To write a formula, use the valency (combining power) of each element: hydrogen and chlorine have valency 1, oxygen 2, aluminium 3. Cross the valencies and simplify — aluminium oxide is Al2O3 (2 aluminium atoms of valency 3, 3 oxygen atoms of valency 2, since 2×3 = 3×2 = 6).",
    ],
    keyFacts: [
      {
        title: "Symbols",
        statement:
          "One or two letters; first capitalised: H, O, C, Na, K, Ca, Fe, Cu.",
      },
      {
        title: "Latin names",
        statement:
          "Na (natrium), K (kalium), Fe (ferrum), Pb (plumbum), Au (aurum), Hg (hydrargyrum), Ag (argentum), Sn (stannum).",
      },
      {
        title: "Formulae",
        statement:
          "Shows elements and atom counts: H2O, CO2, NaCl. Subscript = number of atoms.",
      },
      {
        title: "Valency",
        statement:
          "Combining power used to balance atoms in a formula: H=1, O=2, Al=3.",
      },
    ],
    workedExample: {
      problem: "Write the chemical formula for aluminium oxide.",
      steps: [
        "Aluminium has valency 3, oxygen has valency 2.",
        "Cross the valencies: Al2O3 — 2×3 = 6 and 3×2 = 6, balanced.",
        "Formula: Al2O3.",
      ],
      answer: "Al2O3.",
    },
    commonMistakes: [
      "Capitalising both letters of a symbol (NA instead of Na)",
      "Forgetting that no subscript means one atom",
      "Not simplifying the formula — Mg2O4 should be MgO2... actually Mg2O4 reduces; check valency balance",
    ],
    realLifeLink:
      "Chemical formulae appear on medicine labels, fertiliser bags (NPK), food additives (E-numbers relate to approved substances) and in chemical equations.",
  },
  principles: [
    {
      kind: "convention",
      title: "Chemical symbols",
      statement:
        "One or two letters; first letter capital, second lowercase (Na, Ca, Fe).",
    },
    {
      kind: "principle",
      title: "Writing formulae",
      statement:
        "Balance the total valency of positive and negative parts; simplify to the lowest whole-number ratio.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-chem-sym-01",
      difficulty: "foundation",
      prompt: "Write the chemical symbols for sodium, potassium and iron.",
      answer: {
        type: "text",
        accepted: ["Na, K, Fe", "sodium Na, potassium K, iron Fe", "Na K Fe"],
      },
      finalAnswer: "Sodium = Na, potassium = K, iron = Fe.",
      steps: [
        s(
          "Na from natrium, K from kalium, Fe from ferrum.",
          "Symbols often come from Latin names.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-sym-02",
      difficulty: "foundation",
      prompt: "What does the formula CO2 represent?",
      answer: {
        type: "text",
        accepted: [
          "carbon dioxide — one carbon atom and two oxygen atoms",
          "carbon dioxide, CO2",
          "one carbon atom and two oxygen atoms",
        ],
      },
      finalAnswer:
        "CO2 is carbon dioxide, containing one carbon atom and two oxygen atoms.",
      steps: [
        s(
          "C = carbon, O = oxygen; subscript 2 = two oxygen atoms.",
          "Read the formula.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-chem-sym-03",
      difficulty: "standard",
      prompt:
        "Write the chemical formula for calcium oxide (calcium valency 2, oxygen valency 2).",
      answer: { type: "text", accepted: ["CaO", "CaO (calcium oxide)"] },
      finalAnswer: "CaO — calcium oxide.",
      steps: [
        s("Valencies are equal (2 and 2).", "Balance valency.", "M1"),
        s("Formula = CaO.", "One atom each balances 2 = 2.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-chem-sym-04",
      difficulty: "advanced",
      prompt:
        "Write the formula for magnesium chloride (magnesium valency 2, chlorine valency 1) and explain how you obtained it.",
      answer: {
        type: "text",
        accepted: [
          "MgCl2 — two chlorine atoms needed to balance one magnesium of valency 2",
          "MgCl2",
          "MgCl2 because magnesium needs two chlorine atoms",
        ],
      },
      finalAnswer:
        "MgCl2 — magnesium (valency 2) combines with two chlorine atoms (valency 1 each) so the charges balance.",
      steps: [
        s(
          "Cross valencies: Mg1Cl2.",
          "Exchange valency numbers as subscripts.",
          "M1",
        ),
        s("Simplify to MgCl2.", "Lowest whole-number ratio.", "A1"),
      ],
    }),
  ],
});

const separationStrand: StrandSeed = {
  slug: "separation-of-mixtures",
  title: "Separation of Mixtures",
  subStrands: [
    {
      slug: "separating-techniques",
      title: "Separating techniques",
      description:
        "Filtration, evaporation, distillation, chromatography and other physical methods.",
      concepts: [separationTechniques],
    },
  ],
};

const symbolsStrand: StrandSeed = {
  slug: "chemical-symbols-and-formulae",
  title: "Chemical Symbols and Formulae",
  subStrands: [
    {
      slug: "symbols-and-formulae",
      title: "Symbols and formulae",
      description:
        "Chemical symbols for elements and writing formulae for compounds.",
      concepts: [chemicalSymbolsFormulae],
    },
  ],
};

export const kcseChemistryF1ExtraStrands: StrandSeed[] = [
  separationStrand,
  symbolsStrand,
];
