import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 4 Chemistry — old 8-4-4 syllabus.
 * Covers: organic functional groups, polymers, electrochemistry,
 * industrial processes, nitrogen/sulphur compounds and chemical
 * analysis. */

/* ------------------------------------------------------------------ */
/* Organic chemistry: functional groups                                 */
/* ------------------------------------------------------------------ */

const functionalGroups = makeConcept({
  slug: "organic-functional-groups",
  title: "Organic functional groups",
  summary:
    "Identify and describe alcohols, carboxylic acids, esters and their characteristic reactions.",
  lesson: {
    objectives: [
      "Identify alcohols, carboxylic acids and esters by functional group",
      "Describe the characteristic reactions of each group",
      "Write structural and molecular formulae for simple organic compounds",
    ],
    explanation: [
      "Alcohols contain the −OH group (e.g. ethanol C₂H₅OH). They undergo combustion, dehydration (to alkenes with concentrated H₂SO₄) and oxidation (primary alcohols → aldehydes → carboxylic acids; secondary → ketones).",
      "Carboxylic acids contain the −COOH group (e.g. ethanoic acid CH₃COOH). They are weak acids that react with carbonates to release CO₂, with bases to form salts, and with alcohols to form esters (esterification).",
      "Esters contain the −COO− group and are formed by esterification: carboxylic acid + alcohol → ester + water (catalysed by concentrated H₂SO₄). Esters have pleasant fruity smells and are used in flavourings and perfumes.",
    ],
    keyFacts: [
      {
        title: "Alcohols",
        statement:
          "−OH group; oxidise to aldehydes/acids; dehydrate to alkenes.",
      },
      {
        title: "Carboxylic acids",
        statement: "−COOH group; weak acids; react with carbonates → CO₂.",
      },
      {
        title: "Esters",
        statement: "−COO− group; formed by acid + alcohol → ester + water.",
      },
      {
        title: "Esterification",
        statement: "RCOOH + R'OH → RCOOR' + H₂O (H₂SO₄ catalyst).",
      },
      {
        title: "Isomerism",
        statement: "Same molecular formula, different structural arrangement.",
      },
    ],
    workedExample: {
      problem:
        "Write the equation for the esterification of ethanoic acid with ethanol.",
      steps: [
        "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O.",
        "Ester = ethyl ethanoate.",
      ],
      answer: "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O.",
    },
    commonMistakes: [
      "Confusing aldehydes and ketones as oxidation products",
      "Forgetting the −COOH group is the carboxyl functional group",
      "Thinking esters are acids — they are neutral",
    ],
    realLifeLink:
      "Vinegar is dilute ethanoic acid; esters give fruits and flowers their smells; ethanol fuels vehicles.",
  },
  principles: [
    {
      kind: "definition",
      title: "Functional group",
      statement:
        "An atom or group of atoms responsible for a compound's characteristic reactions.",
    },
    {
      kind: "formula",
      title: "Esterification",
      statement: "Carboxylic acid + alcohol → ester + water (H₂SO₄ catalyst).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-chem-org-01",
      difficulty: "foundation",
      prompt: "What is the functional group of alcohols?",
      answer: {
        type: "text",
        accepted: ["−OH", "OH", "hydroxyl group", "hydroxy"],
      },
      finalAnswer: "The −OH (hydroxyl) group.",
      steps: [
        s(
          "Alcohols contain the hydroxyl group −OH.",
          "Functional group.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-org-02",
      difficulty: "foundation",
      prompt:
        "What gas is released when a carboxylic acid reacts with a carbonate?",
      answer: {
        type: "text",
        accepted: ["CO₂", "carbon dioxide", "carbon(IV) oxide"],
      },
      finalAnswer: "Carbon dioxide (CO₂).",
      steps: [
        s(
          "Acids + carbonates → salt + water + CO₂.",
          "Reaction pattern.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-org-03",
      difficulty: "standard",
      prompt:
        "Write the equation for the esterification of ethanoic acid and methanol.",
      answer: {
        type: "text",
        accepted: [
          "CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O",
          "CH3COOH + CH3OH → CH3COOCH3 + H2O",
        ],
      },
      finalAnswer: "CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O.",
      steps: [
        s("Acid + alcohol → ester + water.", "Esterification pattern.", "M1"),
        s("Product = methyl ethanoate.", "Name the ester.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-org-04",
      difficulty: "standard",
      prompt:
        "What is the product when ethanol is oxidised (first to aldehyde, then further)?",
      answer: {
        type: "text",
        accepted: [
          "ethanal then ethanoic acid",
          "aldehyde then carboxylic acid",
          "ethanal, then ethanoic acid",
        ],
      },
      finalAnswer: "Ethanol → ethanal → ethanoic acid.",
      steps: [
        s(
          "Primary alcohols oxidise to aldehydes, then carboxylic acids.",
          "Oxidation sequence.",
          "M1",
        ),
        s("Ethanol → ethanal → ethanoic acid.", "Apply to ethanol.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-org-05",
      difficulty: "advanced",
      prompt: "Explain why esters have pleasant smells.",
      answer: {
        type: "text",
        accepted: [
          "their molecular structure allows them to evaporate easily and reach olfactory receptors — many occur naturally in fruits and flowers",
          "esters are volatile compounds that stimulate smell receptors; found naturally in fruits",
          "the −COO− group makes them volatile and fragrant",
        ],
      },
      finalAnswer:
        "Esters are volatile and many occur naturally in fruits/flowers, giving pleasant smells.",
      steps: [
        s(
          "Esters are volatile — they evaporate and reach the nose.",
          "Volatility.",
          "M1",
        ),
        s(
          "Many esters occur naturally in fruits and flowers, producing characteristic scents.",
          "Natural occurrence.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Polymers                                                             */
/* ------------------------------------------------------------------ */

const polymers = makeConcept({
  slug: "polymers",
  title: "Polymers",
  summary:
    "Distinguish addition and condensation polymers, identify monomers and describe their uses and disposal issues.",
  lesson: {
    objectives: [
      "Distinguish addition and condensation polymerisation",
      "Identify monomers from polymer structures",
      "Describe uses and environmental impact of polymers",
    ],
    explanation: [
      "Polymers are large molecules made by joining many small units (monomers). Addition polymerisation joins unsaturated monomers without by-products — e.g. polyethene from ethene, polypropene from propene, PVC from chloroethene. The double bond opens and links monomers.",
      "Condensation polymerisation joins monomers with the loss of a small molecule (usually water) — e.g. polyesters (dicarboxylic acid + diol), nylon (diamines + dicarboxylic acids), proteins (amino acids). Each link loses H₂O.",
      "Plastics are either thermoplastic (soften when heated, can be reshaped — polyethene, PVC) or thermosetting (set permanently — Bakelite). Most are non-biodegradable, causing pollution; recycling and biodegradable alternatives are important.",
    ],
    keyFacts: [
      {
        title: "Addition polymers",
        statement:
          "Unsaturated monomers join without by-products — PE, PP, PVC.",
      },
      {
        title: "Condensation polymers",
        statement:
          "Monomers join with loss of small molecule (H₂O) — polyesters, nylon.",
      },
      {
        title: "Thermoplastic",
        statement: "Softens on heating, reshapes — PE, PVC.",
      },
      {
        title: "Thermosetting",
        statement: "Sets permanently — Bakelite, melamine.",
      },
      {
        title: "Environmental impact",
        statement: "Non-biodegradable; recycling and alternatives needed.",
      },
    ],
    workedExample: {
      problem: "What type of polymerisation produces polyethene from ethene?",
      steps: [
        "Ethene has a C=C double bond.",
        "Double bonds open and link — addition polymerisation, no by-products.",
      ],
      answer: "Addition polymerisation.",
    },
    commonMistakes: [
      "Thinking condensation polymers release no by-products — they lose water",
      "Confusing thermoplastic (reversible) with thermosetting (permanent)",
      "Forgetting that proteins are natural condensation polymers",
    ],
    realLifeLink:
      "Plastic bags, bottles and packaging are polymers; recycling reduces environmental harm.",
  },
  principles: [
    {
      kind: "definition",
      title: "Polymer",
      statement:
        "A large molecule formed by joining many repeating units (monomers).",
    },
    {
      kind: "principle",
      title: "Addition vs condensation",
      statement:
        "Addition: no by-products. Condensation: small molecule (H₂O) lost each link.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-chem-poly-01",
      difficulty: "foundation",
      prompt: "What is a monomer?",
      answer: {
        type: "text",
        accepted: [
          "a small molecule that joins to form a polymer",
          "the repeating unit of a polymer",
          "building block of polymers",
        ],
      },
      finalAnswer: "A small molecule that joins to form a polymer.",
      steps: [s("Monomers link to form polymers.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-chem-poly-02",
      difficulty: "foundation",
      prompt: "What type of polymerisation produces polyethene?",
      answer: {
        type: "mcq",
        options: ["Condensation", "Addition", "Substitution", "Elimination"],
        correctIndex: 1,
      },
      finalAnswer: "Addition polymerisation.",
      steps: [
        s(
          "Ethene's C=C opens and links — addition, no by-products.",
          "Identify type.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-poly-03",
      difficulty: "standard",
      prompt: "What is lost during condensation polymerisation?",
      answer: {
        type: "text",
        accepted: ["water (H₂O)", "a small molecule — usually water", "H2O"],
      },
      finalAnswer: "A small molecule, usually water (H₂O).",
      steps: [
        s(
          "Each condensation link loses H₂O (or similar small molecule).",
          "By-product.",
          "M1",
        ),
        s("Water is the typical by-product.", "Specify.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-poly-04",
      difficulty: "standard",
      prompt: "Distinguish between thermoplastic and thermosetting plastics.",
      answer: {
        type: "text",
        accepted: [
          "thermoplastic softens on heating and reshapes; thermosetting sets permanently",
          "thermoplastic = reversible; thermosetting = permanent",
          "thermoplastic can be remelted; thermosetting cannot",
        ],
      },
      finalAnswer:
        "Thermoplastics soften and reshape on heating; thermosets set permanently.",
      steps: [
        s(
          "Thermoplastics soften on heating (PE, PVC).",
          "Define thermoplastic.",
          "M1",
        ),
        s(
          "Thermosets are permanently set (Bakelite).",
          "Define thermoset.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-poly-05",
      difficulty: "advanced",
      prompt: "Explain why most plastics cause environmental pollution.",
      answer: {
        type: "text",
        accepted: [
          "they are non-biodegradable — microorganisms cannot break them down; they accumulate in soil and water",
          "non-biodegradable → persist for centuries → pollution",
          "plastics resist decomposition and clog ecosystems",
        ],
      },
      finalAnswer:
        "Most plastics are non-biodegradable — they persist for centuries, polluting soil and water.",
      steps: [
        s(
          "Microorganisms cannot break down most synthetic polymers.",
          "Non-biodegradability.",
          "M1",
        ),
        s(
          "They accumulate in landfills, oceans and soil, harming wildlife.",
          "Environmental impact.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Electrochemistry                                                     */
/* ------------------------------------------------------------------ */

const electrochemistry = makeConcept({
  slug: "electrochemistry",
  title: "Electrochemistry",
  summary:
    "Distinguish electrolytic and galvanic cells, describe corrosion and explain fuel cells.",
  lesson: {
    objectives: [
      "Distinguish electrolytic from galvanic (chemical) cells",
      "Describe the processes at electrodes in each cell type",
      "Explain corrosion and its prevention",
    ],
    explanation: [
      "Electrolytic cells use electrical energy to drive non-spontaneous reactions — they have an external power supply. At the cathode (negative), reduction occurs; at the anode (positive), oxidation occurs. Used for electroplating and aluminium extraction.",
      "Galvanic (chemical) cells convert chemical energy to electrical energy spontaneously — no external supply needed. The more reactive metal becomes the negative electrode (anode, oxidation); the less reactive is positive (cathode, reduction). Dry cells and car batteries are galvanic.",
      "Corrosion is the gradual destruction of metals by reaction with oxygen and water (rusting of iron: 4Fe + 3O₂ + 2H₂O → 2Fe₂O₃·xH₂O). Prevention: painting/oiling (barrier), galvanising (zinc coating — sacrificial), electroplating, or using alloys/stainless steel.",
    ],
    keyFacts: [
      {
        title: "Electrolytic cell",
        statement: "Electrical → chemical; needs power supply.",
      },
      {
        title: "Galvanic cell",
        statement: "Chemical → electrical; spontaneous; no supply.",
      },
      {
        title: "Electrode processes",
        statement: "Cathode: reduction. Anode: oxidation.",
      },
      {
        title: "Corrosion",
        statement: "Metal + O₂ + H₂O → oxide/hydroxide; iron rusts.",
      },
      {
        title: "Prevention",
        statement: "Barrier (paint), sacrificial (zinc), alloying.",
      },
    ],
    workedExample: {
      problem: "What happens at the electrodes of a galvanic cell?",
      steps: [
        "Anode (negative): oxidation — metal loses electrons.",
        "Cathode (positive): reduction — ions gain electrons.",
      ],
      answer: "Anode: oxidation; cathode: reduction.",
    },
    commonMistakes: [
      "Confusing electrolytic (needs power) with galvanic (produces power)",
      "Thinking anode is always positive — it's positive in electrolysis but negative in galvanic cells",
      "Forgetting that rusting requires both oxygen AND water",
    ],
    realLifeLink:
      "Batteries power devices; galvanised nails resist rust; sacrificial anodes protect ships' hulls.",
  },
  principles: [
    {
      kind: "definition",
      title: "Galvanic cell",
      statement:
        "A cell that converts chemical energy to electrical energy spontaneously.",
    },
    {
      kind: "principle",
      title: "Electrode polarity",
      statement:
        "Electrolytic: anode +, cathode −. Galvanic: anode −, cathode +.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-chem-elec-01",
      difficulty: "foundation",
      prompt:
        "What is the main difference between an electrolytic and a galvanic cell?",
      answer: {
        type: "text",
        accepted: [
          "electrolytic uses electrical energy to drive reaction; galvanic produces electrical energy spontaneously",
          "electrolytic needs power supply; galvanic produces electricity",
          "electrolytic = electrical→chemical; galvanic = chemical→electrical",
        ],
      },
      finalAnswer:
        "Electrolytic cells consume electricity; galvanic cells produce it.",
      steps: [
        s("Electrolytic needs external power.", "Define electrolytic.", "M1"),
        s(
          "Galvanic produces electricity spontaneously.",
          "Define galvanic.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-elec-02",
      difficulty: "foundation",
      prompt: "What process occurs at the cathode?",
      answer: {
        type: "mcq",
        options: ["Oxidation", "Reduction", "Neutralisation", "Combustion"],
        correctIndex: 1,
      },
      finalAnswer: "Reduction.",
      steps: [
        s("Cathode = reduction (gain electrons).", "Electrode rule.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-elec-03",
      difficulty: "standard",
      prompt: "Name two methods of preventing iron from rusting.",
      answer: {
        type: "text",
        accepted: [
          "painting and galvanising",
          "painting, oiling, galvanising, alloying",
          "barrier methods and sacrificial protection",
        ],
      },
      finalAnswer: "Painting and galvanising (also oiling, alloying).",
      steps: [
        s("Barrier methods block O₂ and H₂O.", "Method one.", "M1"),
        s("Galvanising uses sacrificial zinc coating.", "Method two.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-elec-04",
      difficulty: "standard",
      prompt: "Why does rusting of iron require both oxygen and water?",
      answer: {
        type: "text",
        accepted: [
          "rusting is an electrochemical reaction — iron acts as anode, oxygen/water complete the circuit",
          "both are needed for the oxidation reaction to proceed",
          "iron + oxygen + water → hydrated iron(III) oxide",
        ],
      },
      finalAnswer:
        "Both are reactants — rusting is an electrochemical reaction needing O₂ and H₂O.",
      steps: [
        s(
          "Rusting is electrochemical: iron oxidises while oxygen and water complete the reaction.",
          "Mechanism.",
          "M1",
        ),
        s(
          "Without either reactant, the reaction cannot proceed.",
          "Requirement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-elec-05",
      difficulty: "advanced",
      prompt:
        "Explain how a galvanised nail resists rusting even if the coating is scratched.",
      answer: {
        type: "text",
        accepted: [
          "zinc is more reactive than iron — it oxidises preferentially (sacrificial protection) even where scratched",
          "zinc corrodes instead of iron — sacrificial anode protection",
          "zinc is sacrificed to protect the iron underneath",
        ],
      },
      finalAnswer:
        "Zinc is more reactive and corrodes preferentially — sacrificial protection continues even where scratched.",
      steps: [
        s(
          "Zinc is higher in the reactivity series than iron.",
          "Reactivity comparison.",
          "M1",
        ),
        s(
          "Zinc oxidises instead of iron, protecting it even at scratches.",
          "Sacrificial mechanism.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Industrial chemistry                                                 */
/* ------------------------------------------------------------------ */

const industrialChemistry = makeConcept({
  slug: "industrial-chemistry",
  title: "Industrial chemistry",
  summary:
    "Describe the Haber and Contact processes for manufacturing ammonia and sulphuric acid.",
  lesson: {
    objectives: [
      "Describe the raw materials, conditions and catalysts for ammonia manufacture",
      "Describe the Contact process for sulphuric acid",
      "Explain the industrial and agricultural importance of these products",
    ],
    explanation: [
      "The Haber process manufactures ammonia: N₂ + 3H₂ ⇌ 2NH₃. Raw materials are nitrogen (from air) and hydrogen (from natural gas). Conditions: ~450°C, ~200 atm, iron catalyst. The reaction is reversible and exothermic — high pressure favours fewer moles (forward), moderate temperature balances rate vs yield.",
      "The Contact process manufactures sulphuric acid: burn sulphur → SO₂, oxidise SO₂ to SO₃ over V₂O₅ catalyst at ~450°C, then absorb SO₃ in concentrated H₂SO₄ to form oleum (H₂S₂O₇), which is diluted with water. Direct absorption in water is too violent.",
      "Ammonia is used for fertilisers (ammonium nitrate/sulphate, urea) — essential for food production — and in refrigerants, explosives and cleaning. Sulphuric acid is the world's most produced chemical, used in fertilisers, batteries, metal processing and petroleum refining.",
    ],
    keyFacts: [
      {
        title: "Haber process",
        statement: "N₂ + 3H₂ ⇌ 2NH₃; 450°C, 200 atm, Fe catalyst.",
      },
      {
        title: "Contact process",
        statement: "S → SO₂ → SO₃ (V₂O₅) → oleum → H₂SO₄.",
      },
      {
        title: "Ammonia uses",
        statement: "Fertilisers, refrigerants, explosives, cleaning.",
      },
      {
        title: "Sulphuric acid uses",
        statement: "Fertilisers, batteries, metal processing, refining.",
      },
      {
        title: "Equilibrium",
        statement:
          "Both processes are reversible — conditions chosen for yield vs rate.",
      },
    ],
    workedExample: {
      problem: "Write the equation for the Haber process.",
      steps: [
        "N₂ + 3H₂ ⇌ 2NH₃ (reversible).",
        "Conditions: Fe catalyst, ~450°C, ~200 atm.",
      ],
      answer: "N₂ + 3H₂ ⇌ 2NH₃.",
    },
    commonMistakes: [
      "Writing the Haber equation as irreversible — it is reversible",
      "Forgetting the V₂O₅ catalyst in the Contact process",
      "Absorbing SO₃ directly in water — it must go via oleum",
    ],
    realLifeLink:
      "Without the Haber process, billions would starve — fertiliser production depends on ammonia.",
  },
  principles: [
    {
      kind: "formula",
      title: "Haber process",
      statement: "N₂ + 3H₂ ⇌ 2NH₃ (Fe, 450°C, 200 atm).",
    },
    {
      kind: "formula",
      title: "Contact process",
      statement: "S + O₂ → SO₂; 2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅); SO₃ + H₂SO₄ → H₂S₂O₇.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-chem-ind-01",
      difficulty: "foundation",
      prompt: "Write the equation for the Haber process.",
      answer: {
        type: "text",
        accepted: [
          "N₂ + 3H₂ ⇌ 2NH₃",
          "N2 + 3H2 → 2NH3",
          "nitrogen + hydrogen → ammonia",
        ],
      },
      finalAnswer: "N₂ + 3H₂ ⇌ 2NH₃.",
      steps: [s("Reversible reaction: N₂ + 3H₂ ⇌ 2NH₃.", "Equation.", "B1")],
    }),
    vq({
      key: "kcse-f4-chem-ind-02",
      difficulty: "foundation",
      prompt: "Name the catalyst used in the Haber process.",
      answer: {
        type: "text",
        accepted: ["iron", "Fe", "iron catalyst"],
      },
      finalAnswer: "Iron (Fe).",
      steps: [
        s("Iron catalyst speeds up ammonia synthesis.", "Catalyst.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-ind-03",
      difficulty: "standard",
      prompt: "State the main use of ammonia in agriculture.",
      answer: {
        type: "text",
        accepted: [
          "manufacture of fertilisers",
          "fertiliser production",
          "making ammonium nitrate/sulphate fertilisers",
        ],
      },
      finalAnswer: "Manufacture of fertilisers.",
      steps: [s("Ammonia → ammonium salts → fertilisers.", "Use.", "B1")],
    }),
    vq({
      key: "kcse-f4-chem-ind-04",
      difficulty: "standard",
      prompt:
        "Name the catalyst used in the Contact process for sulphuric acid.",
      answer: {
        type: "text",
        accepted: ["V₂O₅", "vanadium(V) oxide", "vanadium pentoxide"],
      },
      finalAnswer: "Vanadium(V) oxide (V₂O₅).",
      steps: [s("V₂O₅ catalyses SO₂ → SO₃ oxidation.", "Catalyst.", "B1")],
    }),
    vq({
      key: "kcse-f4-chem-ind-05",
      difficulty: "advanced",
      prompt:
        "Explain why the Haber process uses high pressure despite being exothermic.",
      answer: {
        type: "text",
        accepted: [
          "high pressure favours the forward reaction (fewer moles of gas: 4→2); exothermic means moderate temperature balances rate vs yield",
          "pressure shifts equilibrium forward; temperature compromise for rate",
          "Le Chatelier — pressure favours fewer gas moles",
        ],
      },
      finalAnswer:
        "High pressure favours fewer gas moles (forward); moderate temperature balances rate against yield loss.",
      steps: [
        s(
          "4 mol gas → 2 mol gas; high pressure shifts equilibrium forward.",
          "Le Chatelier on pressure.",
          "M1",
        ),
        s(
          "Exothermic → high T reduces yield; moderate T chosen for acceptable rate.",
          "Temperature compromise.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Nitrogen and sulphur compounds                                       */
/* ------------------------------------------------------------------ */

const nitrogenSulphur = makeConcept({
  slug: "nitrogen-and-sulphur-compounds",
  title: "Nitrogen and sulphur compounds",
  summary:
    "Describe the preparation and uses of ammonia, nitrates and sulphuric acid.",
  lesson: {
    objectives: [
      "Describe the preparation of ammonia in the laboratory",
      "Identify common nitrogen and sulphur compounds and their uses",
      "Explain the nitrogen cycle's industrial counterpart",
    ],
    explanation: [
      "Ammonia (NH₃) is prepared in the lab by heating ammonium chloride with calcium hydroxide: 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O. It is collected by upward delivery (lighter than air) or downward delivery. Properties: basic gas, turns moist red litmus blue, highly soluble in water.",
      "Common nitrogen compounds: ammonia (NH₃), nitric acid (HNO₃ — made by oxidising NH₃), nitrates (KNO₃, NH₄NO₃ — fertilisers and oxidisers). Common sulphur compounds: sulphuric acid (H₂SO₄), sulphur dioxide (SO₂), sulphites/sulphates.",
      "Sulphuric acid is made industrially via the Contact process. It is a strong dehydrating agent, oxidising agent (hot concentrated), and reacts with metals to produce H₂ (with dilute acid). Dilute H₂SO₄ is used in car batteries; concentrated H₂SO₄ dehydrates sugars to carbon.",
    ],
    keyFacts: [
      {
        title: "Ammonia preparation",
        statement: "NH₄Cl + Ca(OH)₂ → NH₃ + CaCl₂ + H₂O.",
      },
      {
        title: "Ammonia properties",
        statement:
          "Basic, lighter than air, highly soluble, turns litmus blue.",
      },
      {
        title: "Nitric acid",
        statement: "Made by catalytic oxidation of NH₃ (Ostwald process).",
      },
      {
        title: "Sulphuric acid",
        statement: "H₂SO₄; dehydrating agent, used in batteries and industry.",
      },
      {
        title: "SO₂",
        statement: "Pungent gas; bleaching agent; causes acid rain.",
      },
    ],
    workedExample: {
      problem: "How is ammonia collected in the laboratory?",
      steps: [
        "Ammonia is lighter than air → upward delivery.",
        "Highly soluble → can't use water displacement; use dry gas only.",
      ],
      answer: "By upward delivery (it is lighter than air).",
    },
    commonMistakes: [
      "Collecting ammonia over water — it is too soluble",
      "Confusing SO₂ (sulphur dioxide) with SO₃ (sulphur trioxide)",
      "Thinking dilute H₂SO₄ dehydrates — only concentrated does",
    ],
    realLifeLink:
      "Ammonia-based cleaners are common; sulphuric acid is in every car battery.",
  },
  principles: [
    {
      kind: "formula",
      title: "Ammonia preparation",
      statement: "2NH₄Cl + Ca(OH)₂ → 2NH₃ + CaCl₂ + 2H₂O.",
    },
    {
      kind: "property",
      title: "Ammonia properties",
      statement: "Basic gas, lighter than air, highly water-soluble.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-chem-ns-01",
      difficulty: "foundation",
      prompt: "What is the formula of ammonia?",
      answer: { type: "text", accepted: ["NH₃", "NH3"] },
      finalAnswer: "NH₃.",
      steps: [s("Ammonia = NH₃.", "Formula.", "B1")],
    }),
    vq({
      key: "kcse-f4-chem-ns-02",
      difficulty: "foundation",
      prompt: "What effect does ammonia have on moist red litmus paper?",
      answer: {
        type: "text",
        accepted: ["turns it blue", "blue", "changes to blue"],
      },
      finalAnswer: "Turns moist red litmus blue.",
      steps: [
        s("Ammonia is basic → turns red litmus blue.", "Indicator test.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-ns-03",
      difficulty: "standard",
      prompt:
        "Why is ammonia collected by upward delivery rather than over water?",
      answer: {
        type: "text",
        accepted: [
          "it is lighter than air AND highly soluble in water",
          "lighter than air; too soluble for water displacement",
          "soluble in water so can't collect over water",
        ],
      },
      finalAnswer:
        "Ammonia is lighter than air (upward delivery) and too soluble to collect over water.",
      steps: [
        s("Lighter than air → upward delivery.", "Density.", "M1"),
        s(
          "Highly soluble → cannot use water displacement.",
          "Solubility.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-ns-04",
      difficulty: "standard",
      prompt:
        "What is the industrial name for the process that makes nitric acid from ammonia?",
      answer: {
        type: "text",
        accepted: ["Ostwald process", "the Ostwald process"],
      },
      finalAnswer: "The Ostwald process.",
      steps: [
        s(
          "NH₃ is catalytically oxidised to NO then NO₂ then HNO₃.",
          "Process name.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-ns-05",
      difficulty: "advanced",
      prompt:
        "Explain why concentrated H₂SO₄ is a dangerous dehydrating agent while dilute H₂SO₄ is not.",
      answer: {
        type: "text",
        accepted: [
          "concentrated H₂SO₄ has strong affinity for water — it removes water from compounds (even carbohydrates, leaving carbon); dilute lacks this dehydrating power",
          "only concentrated sulphuric acid can remove water of crystallisation/constitution",
          "concentrated H₂SO₄ is a powerful dehydrating agent; dilute is not",
        ],
      },
      finalAnswer:
        "Concentrated H₂SO₄ has a strong affinity for water and removes it from compounds; dilute does not.",
      steps: [
        s(
          "Concentrated H₂SO₄ removes water from carbohydrates, leaving carbon (charring).",
          "Dehydrating action.",
          "M1",
        ),
        s(
          "Dilute H₂SO₄ behaves as a normal acid — no dehydrating power.",
          "Contrast.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Chemical analysis                                                    */
/* ------------------------------------------------------------------ */

const chemicalAnalysis = makeConcept({
  slug: "chemical-analysis",
  title: "Chemical analysis",
  summary:
    "Describe qualitative and quantitative analysis, including flame tests, precipitate tests and titration.",
  lesson: {
    objectives: [
      "Distinguish qualitative from quantitative analysis",
      "Describe flame tests and precipitate tests for cations",
      "Outline acid-base titration procedure",
    ],
    explanation: [
      "Qualitative analysis identifies what is present; quantitative analysis determines how much. Flame tests identify metal ions by flame colour: Li⁺ crimson, Na⁺ yellow, K⁺ lilac, Ca²⁺ brick-red, Cu²⁺ blue-green. Precipitate tests use NaOH or NH₃ to identify ions by precipitate colour and solubility.",
      "Anion tests: Cl⁻ with AgNO₃ → white precipitate (AgCl) soluble in dilute NH₃; SO₄²⁻ with BaCl₂ → white precipitate (BaSO₄) insoluble in acid; CO₃²⁻ with acid → effervescence (CO₂).",
      "Titration determines concentration: a known volume of standard solution is added to an analyte until the endpoint (indicator colour change). For acid-base titrations, moles acid = moles base at neutralisation; concentration = moles/volume. Pipette for accurate volume, burette for titrant, conical flask for analyte.",
    ],
    keyFacts: [
      {
        title: "Qualitative",
        statement: "Identifies what is present — flame tests, precipitates.",
      },
      {
        title: "Quantitative",
        statement: "Measures how much — titration, gravimetric.",
      },
      {
        title: "Flame colours",
        statement:
          "Li crimson, Na yellow, K lilac, Ca brick-red, Cu blue-green.",
      },
      {
        title: "Precipitate tests",
        statement: "NaOH/NH₃ for cations; AgNO₃, BaCl₂ for anions.",
      },
      {
        title: "Titration",
        statement: "Standard solution + analyte → endpoint → concentration.",
      },
    ],
    workedExample: {
      problem: "A flame burns yellow. Which metal ion is present?",
      steps: ["Yellow flame = Na⁺ (sodium)."],
      answer: "Na⁺ (sodium ion).",
    },
    commonMistakes: [
      "Confusing qualitative (what) with quantitative (how much)",
      "Forgetting that AgCl dissolves in dilute NH₃ but BaSO₄ does not",
      "Not rinsing the burette with titrant before filling",
    ],
    realLifeLink:
      "Water quality testing, pharmaceutical purity checks and food analysis all use these techniques.",
  },
  principles: [
    {
      kind: "convention",
      title: "Flame test colours",
      statement: "Li crimson, Na yellow, K lilac, Ca brick-red, Cu blue-green.",
    },
    {
      kind: "principle",
      title: "Titration",
      statement:
        "At endpoint, moles of acid = moles of base (for 1:1 reactions); concentration = moles/volume.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-chem-anal-01",
      difficulty: "foundation",
      prompt: "Distinguish between qualitative and quantitative analysis.",
      answer: {
        type: "text",
        accepted: [
          "qualitative identifies what is present; quantitative measures how much",
          "qualitative = what; quantitative = how much",
          "identification vs measurement",
        ],
      },
      finalAnswer:
        "Qualitative identifies substances; quantitative measures amounts.",
      steps: [
        s("Qualitative: what ions/compounds?", "Define qualitative.", "M1"),
        s("Quantitative: how much?", "Define quantitative.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-chem-anal-02",
      difficulty: "foundation",
      prompt: "A substance gives a lilac flame. Which ion is likely present?",
      answer: {
        type: "text",
        accepted: ["K⁺", "K+", "potassium", "potassium ion"],
      },
      finalAnswer: "K⁺ (potassium ion).",
      steps: [s("Lilac flame = K⁺.", "Flame colour.", "B1")],
    }),
    vq({
      key: "kcse-f4-chem-anal-03",
      difficulty: "standard",
      prompt: "What is observed when AgNO₃ is added to a chloride solution?",
      answer: {
        type: "text",
        accepted: [
          "white precipitate of AgCl",
          "white precipitate",
          "AgCl precipitate forms",
        ],
      },
      finalAnswer: "A white precipitate of AgCl forms.",
      steps: [
        s(
          "Ag⁺ + Cl⁻ → AgCl(s) white precipitate.",
          "Precipitate reaction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-anal-04",
      difficulty: "standard",
      prompt: "Describe the procedure for an acid-base titration.",
      answer: {
        type: "text",
        accepted: [
          "pipette known volume of acid into conical flask, add indicator, titrate with base from burette until endpoint",
          "pipette analyte, add indicator, titrate to endpoint",
          "measure analyte, titrate with standard until colour change",
        ],
      },
      finalAnswer:
        "Pipette analyte + indicator into flask, titrate with standard solution until endpoint.",
      steps: [
        s(
          "Pipette accurate volume of one solution into conical flask.",
          "Measurement.",
          "M1",
        ),
        s(
          "Add indicator; titrate from burette until colour change (endpoint).",
          "Titration.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-chem-anal-05",
      difficulty: "advanced",
      prompt:
        "25 cm³ of 0.1 M NaOH is neutralised by 20 cm³ of HCl. Calculate the concentration of the HCl.",
      answer: { type: "numeric", value: 0.125, unit: "M" },
      finalAnswer: "HCl concentration = 0.125 M.",
      steps: [
        s(
          "Moles NaOH = 0.025 × 0.1 = 0.0025 mol.",
          "Calculate moles base.",
          "M1",
        ),
        s(
          "1:1 ratio → moles HCl = 0.0025; conc = 0.0025/0.020 = 0.125 M.",
          "Apply stoichiometry.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 4 Chemistry seed, kept separate from CBE grades. */
export const kcseChemistryForm4: GradeSeed = {
  subject: "kcse-chemistry",
  grade: 4,
  strands: [
    {
      slug: "organic-chemistry",
      title: "Organic Chemistry",
      subStrands: [
        {
          slug: "functional-groups",
          title: "Functional groups",
          description:
            "Alcohols, carboxylic acids, esters and their reactions.",
          concepts: [functionalGroups],
        },
        {
          slug: "polymers",
          title: "Polymers",
          description:
            "Addition and condensation polymers, uses and environmental impact.",
          concepts: [polymers],
        },
      ],
    },
    {
      slug: "physical-chemistry",
      title: "Physical Chemistry",
      subStrands: [
        {
          slug: "electrochemistry",
          title: "Electrochemistry",
          description:
            "Electrolytic and galvanic cells, corrosion and fuel cells.",
          concepts: [electrochemistry],
        },
      ],
    },
    {
      slug: "inorganic-chemistry",
      title: "Inorganic Chemistry",
      subStrands: [
        {
          slug: "industrial-chemistry",
          title: "Industrial chemistry",
          description: "Haber and Contact processes.",
          concepts: [industrialChemistry],
        },
        {
          slug: "nitrogen-and-sulphur-compounds",
          title: "Nitrogen and sulphur compounds",
          description: "Ammonia, nitrates, sulphuric acid.",
          concepts: [nitrogenSulphur],
        },
      ],
    },
    {
      slug: "analytical-chemistry",
      title: "Analytical Chemistry",
      subStrands: [
        {
          slug: "chemical-analysis",
          title: "Chemical analysis",
          description: "Qualitative and quantitative analysis, titration.",
          concepts: [chemicalAnalysis],
        },
      ],
    },
  ],
};
