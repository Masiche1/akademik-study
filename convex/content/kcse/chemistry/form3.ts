import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseChemF3ExpandA } from "./form3_expand_a.ts";
import { kcseChemF3ExpandB } from "./form3_expand_b.ts";

/* KCSE Form 3 Chemistry — old 8-4-4 syllabus.
 * Covers: the mole concept, stoichiometry, chemical energetics,
 * electrolysis, rates of reaction, and an introduction to organic
 * chemistry. */

/* ------------------------------------------------------------------ */
/* The mole concept                                                    */
/* ------------------------------------------------------------------ */

const moleConcept = makeConcept({
  slug: "the-mole-concept",
  title: "The mole concept",
  summary:
    "Use the mole as a counting unit, relate it to mass and particles, and determine empirical and molecular formulae.",
  lesson: {
    objectives: [
      "Define the mole and Avogadro's constant",
      "Relate moles to mass, particles and gas volume",
      "Determine empirical and molecular formulae from percentage composition",
    ],
    explanation: [
      "One mole of a substance contains 6.02 × 10^23 particles (atoms, molecules or ions) — this is Avogadro's constant. The molar mass (in g/mol) is numerically equal to the relative atomic/molecular mass: 1 mole of carbon = 12 g, 1 mole of water = 18 g.",
      "Key relationships: moles = mass ÷ molar mass; number of particles = moles × 6.02 × 10^23; at room temperature and pressure (r.t.p.), 1 mole of gas occupies 24 dm³ (24 000 cm³).",
      "The empirical formula is the simplest whole-number ratio of atoms; the molecular formula is the actual number of atoms in a molecule. To find them: convert mass or percentage composition to moles (divide by Ar), find the simplest ratio, then multiply by a whole number until the molecular mass matches.",
    ],
    keyFacts: [
      {
        title: "Avogadro's constant",
        statement: "6.02 × 10^23 particles per mole.",
      },
      {
        title: "Mole–mass link",
        statement: "moles = mass (g) ÷ molar mass (g/mol).",
      },
      {
        title: "Mole–gas volume",
        statement: "At r.t.p., 1 mole of gas = 24 dm³.",
      },
      {
        title: "Empirical vs molecular",
        statement: "Empirical = simplest ratio; molecular = actual atom count.",
      },
    ],
    workedExample: {
      problem: "How many moles are in 18 g of water (H₂O, Mr = 18)?",
      steps: ["moles = mass ÷ molar mass = 18 ÷ 18 = 1."],
      answer: "1 mole.",
    },
    commonMistakes: [
      "Confusing Ar (relative atomic mass) with molar mass in g/mol — they are numerically equal",
      "Forgetting to convert cm³ to dm³ for gas volumes (divide by 1000)",
      "Giving empirical formula as the molecular formula without checking mass",
    ],
    realLifeLink:
      "Pharmacists measure drug doses in moles; industry uses the mole to scale reactions from lab to factory.",
  },
  principles: [
    {
      kind: "definition",
      title: "The mole",
      statement: "The amount of substance containing 6.02 × 10^23 particles.",
    },
    {
      kind: "formula",
      title: "Mole relationships",
      statement:
        "moles = mass/Mᵣ; particles = moles × 6.02×10²³; gas volume at r.t.p. = moles × 24 dm³.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-chem-mole-01",
      difficulty: "foundation",
      prompt: "What is Avogadro's constant?",
      answer: {
        type: "text",
        accepted: ["6.02 × 10^23", "6.02e23", "6.022 × 10^23"],
      },
      finalAnswer: "6.02 × 10^23 particles per mole.",
      steps: [
        s("One mole contains 6.02 × 10^23 particles.", "Definition.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-mole-02",
      difficulty: "foundation",
      prompt: "Calculate the number of moles in 36 g of water (Mr = 18).",
      answer: { type: "numeric", value: 2 },
      finalAnswer: "2 moles.",
      steps: [
        s("moles = mass ÷ Mr = 36 ÷ 18 = 2.", "Apply mole formula.", "M1"),
        s("Answer = 2 mol.", "State result.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-mole-03",
      difficulty: "standard",
      prompt: "Calculate the volume occupied by 0.5 moles of a gas at r.t.p.",
      answer: { type: "numeric", value: 12, unit: "dm³" },
      finalAnswer: "12 dm³.",
      steps: [
        s("Volume = moles × 24 dm³ = 0.5 × 24.", "Gas molar volume.", "M1"),
        s("= 12 dm³.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-mole-04",
      difficulty: "standard",
      prompt:
        "A compound has empirical formula CH₂O and molar mass 180 g/mol. Find its molecular formula.",
      answer: {
        type: "text",
        accepted: ["C₆H₁₂O₆", "C6H12O6", "glucose C6H12O6"],
      },
      finalAnswer: "C₆H₁₂O₆ (glucose).",
      steps: [
        s(
          "Empirical mass = 12 + 2 + 16 = 30; multiplier = 180 ÷ 30 = 6.",
          "Find the multiplier.",
          "M1",
        ),
        s("CH₂O × 6 = C₆H₁₂O₆.", "Multiply the formula.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-mole-05",
      difficulty: "advanced",
      prompt:
        "A hydrocarbon is 85.7% carbon and 14.3% hydrogen by mass (Ar: C=12, H=1). Determine its empirical formula.",
      answer: { type: "text", accepted: ["CH₂", "ch2", "C1H2"] },
      finalAnswer: "CH₂.",
      steps: [
        s(
          "C: 85.7 ÷ 12 ≈ 7.14; H: 14.3 ÷ 1 = 14.3.",
          "Convert percentages to moles.",
          "M1",
        ),
        s(
          "Divide by smallest (7.14): C = 1, H = 2 → CH₂.",
          "Simplest whole-number ratio.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Stoichiometry                                                        */
/* ------------------------------------------------------------------ */

const stoichiometry = makeConcept({
  slug: "stoichiometry",
  title: "Stoichiometry",
  summary:
    "Use balanced equations to calculate reacting masses, identify the limiting reagent, and determine percentage yield and purity.",
  lesson: {
    objectives: [
      "Calculate masses of reactants and products from balanced equations",
      "Identify the limiting reagent in a reaction",
      "Calculate percentage yield and percentage purity",
    ],
    explanation: [
      "Stoichiometry uses the mole ratios in a balanced equation. Convert masses to moles (mass ÷ molar mass), use the equation's ratio to find moles of the other substance, then convert back to mass.",
      "The limiting reagent is the reactant that runs out first — it determines how much product can form. The excess reagent is left over. Compare the mole ratios of available reactants to the equation's ratio to find which limits.",
      "Percentage yield = (actual yield ÷ theoretical yield) × 100. Percentage purity = (mass of pure substance ÷ mass of sample) × 100.",
    ],
    keyFacts: [
      {
        title: "Stoichiometric path",
        statement: "mass → moles → ratio → moles → mass.",
      },
      {
        title: "Limiting reagent",
        statement: "Runs out first; determines maximum product formed.",
      },
      {
        title: "Percentage yield",
        statement: "(actual ÷ theoretical) × 100.",
      },
      {
        title: "Percentage purity",
        statement: "(pure mass ÷ sample mass) × 100.",
      },
    ],
    workedExample: {
      problem:
        "2H₂ + O₂ → 2H₂O. What mass of water forms from 4 g of hydrogen (Ar H=1, O=16)?",
      steps: [
        "Moles H₂ = 4 ÷ 2 = 2 mol.",
        "Ratio 2H₂ : 2H₂O = 1:1, so 2 mol H₂ → 2 mol H₂O = 36 g.",
      ],
      answer: "36 g of water.",
    },
    commonMistakes: [
      "Using masses directly without converting to moles",
      "Assuming the first-listed reactant is the limiting one",
      "Forgetting percentage yield uses theoretical (not actual) as denominator",
    ],
    realLifeLink:
      "Chemical plants calculate yields to minimise waste; pharmacists check purity of reagents before reactions.",
  },
  principles: [
    {
      kind: "law",
      title: "Conservation of mass",
      statement:
        "In a chemical reaction, mass is conserved — balanced equations reflect this.",
    },
    {
      kind: "formula",
      title: "Percentage yield",
      statement: "% yield = (actual yield / theoretical yield) × 100.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-chem-stoich-01",
      difficulty: "foundation",
      prompt:
        "In CaCO₃ → CaO + CO₂, what mass of CaO forms from 10 g CaCO₃ (Mr: CaCO₃=100, CaO=56)?",
      answer: { type: "numeric", value: 5.6, unit: "g" },
      finalAnswer: "5.6 g.",
      steps: [
        s("Moles CaCO₃ = 10 ÷ 100 = 0.1 mol.", "Convert mass to moles.", "M1"),
        s(
          "1:1 ratio → 0.1 mol CaO = 0.1 × 56 = 5.6 g.",
          "Apply ratio and convert back.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-chem-stoich-02",
      difficulty: "foundation",
      prompt: "Define the limiting reagent.",
      answer: {
        type: "text",
        accepted: [
          "the reactant that runs out first, limiting the product formed",
          "reactant completely consumed first",
          "reactant that determines the maximum product",
        ],
      },
      finalAnswer:
        "The reactant that is completely used up first and determines the product yield.",
      steps: [s("It runs out first in the reaction.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f3-chem-stoich-03",
      difficulty: "standard",
      prompt:
        "2Mg + O₂ → 2MgO. A student uses 6 g Mg and 6 g O₂ (Ar: Mg=24, O=16). Which is the limiting reagent?",
      answer: {
        type: "text",
        accepted: ["Mg", "magnesium", "Mg is limiting", "magnesium metal"],
      },
      finalAnswer: "Mg (magnesium) is the limiting reagent.",
      steps: [
        s(
          "Moles Mg = 6/24 = 0.25; moles O₂ = 6/32 = 0.1875.",
          "Convert both masses to moles.",
          "M1",
        ),
        s(
          "0.25 mol Mg needs only 0.125 mol O₂ but 0.1875 is available — O₂ is in excess, so Mg runs out first.",
          "Compare mole ratios: Mg is limiting.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-chem-stoich-04",
      difficulty: "standard",
      prompt:
        "A reaction has a theoretical yield of 20 g but only 15 g is obtained. Calculate the percentage yield.",
      answer: { type: "numeric", value: 75, unit: "%" },
      finalAnswer: "75%.",
      steps: [
        s("% yield = (15 ÷ 20) × 100 = 75%.", "Apply formula.", "M1"),
        s("= 75%.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-stoich-05",
      difficulty: "advanced",
      prompt:
        "N₂ + 3H₂ → 2NH₃. If 28 g N₂ reacts with 12 g H₂ (Ar: N=14, H=1), find the mass of NH₃ formed.",
      answer: { type: "numeric", value: 34, unit: "g" },
      finalAnswer: "34 g NH₃.",
      steps: [
        s(
          "Moles N₂ = 28/28 = 1; moles H₂ = 12/2 = 6.",
          "Convert both to moles.",
          "M1",
        ),
        s(
          "Ratio 1N₂:3H₂ → 1 mol N₂ needs 3 mol H₂; 6 available → N₂ limits. 1 mol N₂ → 2 mol NH₃ = 2 × 17 = 34 g.",
          "Apply ratio; N₂ is limiting.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Chemical energetics                                                  */
/* ------------------------------------------------------------------ */

const chemicalEnergetics = makeConcept({
  slug: "chemical-energetics",
  title: "Chemical energetics",
  summary:
    "Distinguish exothermic and endothermic reactions, define enthalpy change, and apply Hess's law to calculate enthalpy changes.",
  lesson: {
    objectives: [
      "Distinguish exothermic and endothermic reactions",
      "Define enthalpy change and its sign convention",
      "Apply Hess's law to calculate enthalpy changes",
    ],
    explanation: [
      "Exothermic reactions release energy to the surroundings — temperature rises, ΔH is negative (e.g. combustion, respiration). Endothermic reactions absorb energy — temperature falls, ΔH is positive (e.g. photosynthesis, thermal decomposition of calcium carbonate).",
      "Enthalpy change ΔH is the heat energy change at constant pressure. It depends only on the initial and final states, not the path taken — this is the basis of Hess's law.",
      "Hess's law states that the total enthalpy change for a reaction is the same whether it occurs in one step or a series of steps. To use it: write the target equation, manipulate given equations (reverse to flip ΔH sign, multiply to scale ΔH), and add to get the target.",
    ],
    keyFacts: [
      {
        title: "Exothermic",
        statement: "Releases energy; ΔH < 0; temperature rises.",
      },
      {
        title: "Endothermic",
        statement: "Absorbs energy; ΔH > 0; temperature falls.",
      },
      {
        title: "Hess's law",
        statement:
          "ΔH is path-independent — total enthalpy change is the same for any route.",
      },
      {
        title: "Sign rules",
        statement: "Reversing an equation reverses the ΔH sign.",
      },
    ],
    workedExample: {
      problem:
        "Given C + O₂ → CO₂, ΔH = −394 kJ/mol. Is this exothermic or endothermic?",
      steps: [
        "ΔH is negative → energy released → exothermic.",
        "This is combustion of carbon.",
      ],
      answer: "Exothermic, ΔH = −394 kJ/mol.",
    },
    commonMistakes: [
      "Writing ΔH positive for exothermic reactions",
      "Forgetting to reverse the ΔH sign when reversing an equation in Hess's law",
      "Adding equations without balancing atoms first",
    ],
    realLifeLink:
      "Hand warmers use exothermic oxidation; cold packs use endothermic dissolution — the same chemistry in daily life.",
  },
  principles: [
    {
      kind: "law",
      title: "Hess's law",
      statement:
        "The enthalpy change of a reaction is independent of the path taken.",
    },
    {
      kind: "definition",
      title: "Enthalpy change",
      statement:
        "Heat energy change at constant pressure; negative for exothermic, positive for endothermic.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-chem-energy-01",
      difficulty: "foundation",
      prompt:
        "A reaction releases heat to the surroundings. Is it exothermic or endothermic?",
      answer: {
        type: "mcq",
        options: ["Endothermic", "Exothermic", "Neither", "Both"],
        correctIndex: 1,
      },
      finalAnswer: "Exothermic.",
      steps: [
        s("Releasing energy = exothermic; ΔH < 0.", "Sign convention.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-energy-02",
      difficulty: "foundation",
      prompt: "State the sign of ΔH for an endothermic reaction.",
      answer: {
        type: "text",
        accepted: ["positive", "+", "> 0", "positive (+)"],
      },
      finalAnswer: "ΔH is positive for endothermic reactions.",
      steps: [
        s("Endothermic absorbs energy → ΔH > 0.", "Sign convention.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-energy-03",
      difficulty: "standard",
      prompt:
        "Given C(s) + O₂(g) → CO₂(g), ΔH = −394 kJ/mol. Classify the reaction and name one real-world example of this type.",
      answer: {
        type: "text",
        accepted: [
          "exothermic; combustion",
          "exothermic, e.g. burning fuel",
          "exothermic — combustion reaction",
        ],
      },
      finalAnswer: "Exothermic — a combustion reaction.",
      steps: [
        s("Negative ΔH → exothermic.", "Classify.", "M1"),
        s("Combustion of carbon is the example.", "Give example.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-energy-04",
      difficulty: "standard",
      prompt: "State Hess's law in your own words.",
      answer: {
        type: "text",
        accepted: [
          "enthalpy change is the same regardless of the path or number of steps",
          "the total enthalpy change depends only on initial and final states",
          "ΔH is path-independent",
        ],
      },
      finalAnswer:
        "Enthalpy change depends only on the initial and final states, not the path.",
      steps: [
        s(
          "Hess's law: total ΔH is the same for any route between the same states.",
          "State the law.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-chem-energy-05",
      difficulty: "advanced",
      prompt:
        "Given: C + O₂ → CO₂, ΔH₁ = −394 kJ; CO + ½O₂ → CO₂, ΔH₂ = −283 kJ. Use Hess's law to find ΔH for C + ½O₂ → CO.",
      answer: { type: "numeric", value: -111, unit: "kJ/mol" },
      finalAnswer: "ΔH = −111 kJ/mol.",
      steps: [
        s(
          "Target = eq1 − eq2: (C + O₂ → CO₂) − (CO + ½O₂ → CO₂) gives C + ½O₂ → CO.",
          "Subtract the second equation.",
          "M1",
        ),
        s(
          "ΔH = −394 − (−283) = −394 + 283 = −111 kJ/mol.",
          "Apply sign rules.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Electrolysis                                                         */
/* ------------------------------------------------------------------ */

const electrolysis = makeConcept({
  slug: "electrolysis",
  title: "Electrolysis",
  summary:
    "Describe electrolysis of molten and aqueous compounds, identify products at electrodes, and explain selective discharge.",
  lesson: {
    objectives: [
      "Define electrolysis and identify its components",
      "Predict products at the anode and cathode",
      "Explain selective discharge of ions",
    ],
    explanation: [
      "Electrolysis is the decomposition of a compound by electric current. It requires an electrolyte (molten or aqueous ionic compound), two electrodes (anode = positive, cathode = negative) and a power supply.",
      "At the cathode (negative), cations gain electrons (reduction): metals are deposited, or hydrogen is evolved from aqueous solutions. At the anode (positive), anions lose electrons (oxidation): non-metals are released, or oxygen is evolved from hydroxide ions.",
      "Selective discharge: when several ions compete, the one discharged depends on concentration and position in the electrochemical series. For example, in concentrated aqueous solutions chloride is discharged at the anode, but in dilute solutions hydroxide (giving oxygen) is preferred.",
    ],
    keyFacts: [
      {
        title: "Components",
        statement: "Electrolyte + anode (+) + cathode (−) + power supply.",
      },
      {
        title: "Cathode",
        statement:
          "Cations gain electrons — reduction; metals deposited or H₂ evolved.",
      },
      {
        title: "Anode",
        statement:
          "Anions lose electrons — oxidation; non-metals or O₂ evolved.",
      },
      {
        title: "Selective discharge",
        statement:
          "Concentrated solutions favour the ion higher in the series; dilute solutions favour OH⁻/H⁺.",
      },
    ],
    workedExample: {
      problem:
        "What is produced at the cathode during electrolysis of molten lead(II) bromide?",
      steps: [
        "Pb²⁺ ions move to the cathode.",
        "Pb²⁺ + 2e⁻ → Pb (lead metal deposited).",
      ],
      answer: "Lead metal.",
    },
    commonMistakes: [
      "Swapping anode and cathode — anode is positive, cathode negative",
      "Saying electrolysis of water produces H₂ and O₂ without mentioning the electrolyte",
      "Forgetting that aqueous solutions contain H⁺ and OH⁻ ions that compete",
    ],
    realLifeLink:
      "Aluminium extraction, electroplating and water purification all use electrolysis.",
  },
  principles: [
    {
      kind: "definition",
      title: "Electrolysis",
      statement:
        "Decomposition of an ionic compound by electric current through an electrolyte.",
    },
    {
      kind: "principle",
      title: "Cathode/anode",
      statement: "Cathode: reduction (gain e⁻). Anode: oxidation (lose e⁻).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-chem-elec-01",
      difficulty: "foundation",
      prompt: "Define electrolysis.",
      answer: {
        type: "text",
        accepted: [
          "decomposition of an ionic compound by electric current",
          "splitting a compound using electricity",
          "chemical decomposition by electric current",
        ],
      },
      finalAnswer:
        "The decomposition of an ionic compound by electric current.",
      steps: [s("It uses an electrolyte and electrodes.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f3-chem-elec-02",
      difficulty: "foundation",
      prompt: "Name the positive electrode in electrolysis.",
      answer: {
        type: "mcq",
        options: ["Cathode", "Anode", "Electrolyte", "Ion"],
        correctIndex: 1,
      },
      finalAnswer: "Anode.",
      steps: [
        s(
          "Anode is positive; cathode is negative.",
          "Electrode polarity.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-chem-elec-03",
      difficulty: "standard",
      prompt:
        "What is produced at the cathode during electrolysis of molten sodium chloride?",
      answer: {
        type: "text",
        accepted: ["sodium metal", "sodium", "Na"],
      },
      finalAnswer: "Sodium metal.",
      steps: [
        s(
          "Na⁺ ions move to the cathode and gain electrons: Na⁺ + e⁻ → Na.",
          "Cations reduced at cathode.",
          "M1",
        ),
        s("Sodium metal is deposited.", "Product.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-elec-04",
      difficulty: "standard",
      prompt:
        "What gas is evolved at the anode during electrolysis of dilute sulphuric acid?",
      answer: {
        type: "text",
        accepted: ["oxygen", "O2", "oxygen gas"],
      },
      finalAnswer: "Oxygen gas.",
      steps: [
        s(
          "OH⁻ ions are discharged at the anode: 4OH⁻ → O₂ + 2H₂O + 4e⁻.",
          "Hydroxide discharged in dilute solution.",
          "M1",
        ),
        s("Oxygen is evolved.", "Product.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-elec-05",
      difficulty: "advanced",
      prompt: "Explain what is meant by 'selective discharge' in electrolysis.",
      answer: {
        type: "text",
        accepted: [
          "when several ions compete at an electrode, only one is discharged based on concentration and position in the electrochemical series",
          "the preferential discharge of one ion over another at an electrode",
          "ions compete; the one higher in the series or more concentrated is discharged",
        ],
      },
      finalAnswer:
        "Selective discharge is the preferential discharge of one ion over another at an electrode.",
      steps: [
        s(
          "Multiple ions may reach an electrode; only one is discharged.",
          "Competition at electrodes.",
          "M1",
        ),
        s(
          "The discharged ion depends on concentration and its position in the electrochemical series.",
          "Factors determining discharge.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Rates of reaction                                                    */
/* ------------------------------------------------------------------ */

const ratesOfReaction = makeConcept({
  slug: "rates-of-reaction",
  title: "Rates of reaction",
  summary:
    "Explain how concentration, temperature, surface area and catalysts affect the rate of a reaction, and define rate.",
  lesson: {
    objectives: [
      "Define rate of reaction",
      "Explain the effect of concentration, temperature, surface area and catalysts",
      "Relate collision theory to reaction rates",
    ],
    explanation: [
      "The rate of reaction is the speed at which reactants are converted to products — measured by the decrease in reactant concentration or increase in product concentration per unit time. Factors: concentration of reactants, temperature, surface area of solids, and presence of a catalyst.",
      "Collision theory explains rates: reactions happen when particles collide with sufficient energy (activation energy) and correct orientation. Higher concentration means more particles per volume → more collisions per second. Higher temperature means faster-moving particles → more collisions and more with sufficient energy.",
      "Increasing the surface area of a solid (e.g. powdering) exposes more particles to collision. A catalyst provides an alternative pathway with lower activation energy, increasing the rate without being consumed.",
    ],
    keyFacts: [
      {
        title: "Rate definition",
        statement: "Change in concentration of reactant/product per unit time.",
      },
      {
        title: "Concentration",
        statement: "Higher concentration → more collisions → faster rate.",
      },
      {
        title: "Temperature",
        statement:
          "Higher temperature → faster particles → more successful collisions.",
      },
      {
        title: "Surface area",
        statement:
          "Larger surface area → more exposed particles → faster rate.",
      },
      {
        title: "Catalyst",
        statement:
          "Lowers activation energy; not consumed; specific to a reaction.",
      },
    ],
    workedExample: {
      problem:
        "Why does powdered magnesium react faster with acid than a magnesium ribbon?",
      steps: [
        "Powder has a larger surface area.",
        "More particles exposed → more collisions per second → faster rate.",
      ],
      answer: "Larger surface area gives more frequent collisions.",
    },
    commonMistakes: [
      "Saying catalysts are 'used up' — they are regenerated",
      "Thinking temperature only increases collision frequency — it also increases collision energy",
      "Confusing rate of reaction with amount of product",
    ],
    realLifeLink:
      "Catalytic converters in cars speed up pollutant breakdown; enzymes are biological catalysts.",
  },
  principles: [
    {
      kind: "law",
      title: "Collision theory",
      statement:
        "Reactions occur when particles collide with sufficient energy and correct orientation.",
    },
    {
      kind: "definition",
      title: "Rate of reaction",
      statement:
        "The change in concentration of a reactant or product per unit time.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-chem-rate-01",
      difficulty: "foundation",
      prompt: "Define the rate of a chemical reaction.",
      answer: {
        type: "text",
        accepted: [
          "change in concentration of reactant or product per unit time",
          "speed at which reactants are converted to products",
          "how fast a reaction occurs",
        ],
      },
      finalAnswer:
        "The change in concentration of a reactant or product per unit time.",
      steps: [s("It measures speed of conversion.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f3-chem-rate-02",
      difficulty: "foundation",
      prompt:
        "Which increases the rate of reaction more — increasing concentration or increasing temperature?",
      answer: {
        type: "text",
        accepted: [
          "temperature — it increases both collision frequency and energy",
          "temperature",
          "increasing temperature has a greater effect",
        ],
      },
      finalAnswer:
        "Temperature — it increases both collision frequency and particle energy.",
      steps: [
        s(
          "Temperature increases collision frequency AND gives particles more energy to overcome activation energy.",
          "Compare the two effects.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-chem-rate-03",
      difficulty: "standard",
      prompt:
        "Explain why increasing the surface area of a solid speeds up a reaction.",
      answer: {
        type: "text",
        accepted: [
          "more particles are exposed to collision → more collisions per second → faster rate",
          "larger surface area means more particles available for collision",
          "increased surface area increases collision frequency",
        ],
      },
      finalAnswer:
        "Larger surface area exposes more particles, increasing collision frequency.",
      steps: [
        s(
          "Powdering a solid increases exposed surface.",
          "Effect of surface area.",
          "M1",
        ),
        s(
          "More exposed particles → more collisions per second.",
          "Collision theory.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-chem-rate-04",
      difficulty: "standard",
      prompt: "What is a catalyst?",
      answer: {
        type: "text",
        accepted: [
          "a substance that speeds up a reaction without being consumed",
          "substance lowering activation energy; not used up",
          "speeds up reaction, unchanged at the end",
        ],
      },
      finalAnswer:
        "A substance that increases the rate of reaction without being consumed.",
      steps: [
        s(
          "It provides an alternative pathway with lower activation energy.",
          "Mechanism.",
          "M1",
        ),
        s("It is regenerated unchanged.", "Key property.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-rate-05",
      difficulty: "advanced",
      prompt:
        "Using collision theory, explain why increasing temperature increases the rate of reaction.",
      answer: {
        type: "text",
        accepted: [
          "higher temperature increases particle kinetic energy → more frequent collisions AND more collisions exceed activation energy",
          "particles move faster → more collisions per second and more have sufficient energy",
          "increased temperature raises collision frequency and the proportion of successful collisions",
        ],
      },
      finalAnswer:
        "Higher temperature increases collision frequency and the proportion of collisions with sufficient energy.",
      steps: [
        s(
          "Particles move faster → collision frequency increases.",
          "Frequency effect.",
          "M1",
        ),
        s(
          "More particles have energy ≥ activation energy → higher proportion of successful collisions.",
          "Energy effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Organic chemistry: hydrocarbons                                      */
/* ------------------------------------------------------------------ */

const hydrocarbons = makeConcept({
  slug: "hydrocarbons",
  title: "Hydrocarbons",
  summary:
    "Distinguish alkanes, alkenes and alkynes, write their general formulae, and describe their characteristic reactions.",
  lesson: {
    objectives: [
      "Identify alkanes, alkenes and alkynes by general formula and bonding",
      "Name the first members of each homologous series",
      "Describe combustion and addition reactions of hydrocarbons",
    ],
    explanation: [
      "Hydrocarbons contain only carbon and hydrogen. Alkanes are saturated (single C−C bonds only) with general formula CₙH₂ₙ₊₂ — methane CH₄, ethane C₂H₆, propane C₃H₈. Alkenes are unsaturated (contain C=C double bonds) with formula CₙH₂ₙ — ethene C₂H₄, propene C₃H₆. Alkynes contain a C≡C triple bond with formula CₙH₂ₙ₋₂ — ethyne C₂H₂.",
      "All hydrocarbons undergo combustion: complete combustion in excess oxygen gives CO₂ and H₂O; incomplete combustion gives CO or soot (carbon). Alkanes are relatively unreactive; alkenes and alkynes undergo addition reactions where atoms add across the double/triple bond.",
      "The bromine water test distinguishes unsaturated hydrocarbons: alkenes and alkynes decolourise bromine water (orange → colourless) because they add bromine across the double bond; alkanes do not.",
    ],
    keyFacts: [
      {
        title: "Alkanes",
        statement:
          "CₙH₂ₙ₊₂, saturated, single bonds — methane, ethane, propane.",
      },
      {
        title: "Alkenes",
        statement: "CₙH₂ₙ, one C=C double bond — ethene, propene.",
      },
      {
        title: "Alkynes",
        statement: "CₙH₂ₙ₋₂, one C≡C triple bond — ethyne.",
      },
      {
        title: "Bromine water test",
        statement: "Alkenes/alkynes decolourise orange bromine water.",
      },
      {
        title: "Combustion",
        statement: "Complete: CO₂ + H₂O; incomplete: CO or C (soot).",
      },
    ],
    workedExample: {
      problem: "What is the molecular formula of pentene?",
      steps: [
        "Pent- means 5 carbons; alkene formula is CₙH₂ₙ.",
        "C₅H₂ₓ₅ = C₅H₁₀.",
      ],
      answer: "C₅H₁₀.",
    },
    commonMistakes: [
      "Writing CₙH₂ₙ for alkanes — alkanes are CₙH₂ₙ₊₂",
      "Saying alkanes decolourise bromine water — only unsaturated hydrocarbons do",
      "Forgetting that alkenes have exactly one C=C bond",
    ],
    realLifeLink:
      "Fuels (methane, propane, butane) are alkanes; plastics like polyethene come from ethene; fruit ripening uses ethene gas.",
  },
  principles: [
    {
      kind: "definition",
      title: "Homologous series",
      statement:
        "A family of compounds with the same general formula and similar chemical properties.",
    },
    {
      kind: "formula",
      title: "General formulae",
      statement: "Alkanes CₙH₂ₙ₊₂; alkenes CₙH₂ₙ; alkynes CₙH₂ₙ₋₂.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-chem-org-01",
      difficulty: "foundation",
      prompt: "What is the general formula of alkanes?",
      answer: {
        type: "text",
        accepted: ["CₙH₂ₙ₊₂", "CnH2n+2", "C_n_H_2n+2"],
      },
      finalAnswer: "CₙH₂ₙ₊₂.",
      steps: [s("Alkanes are saturated: CₙH₂ₙ₊₂.", "General formula.", "B1")],
    }),
    vq({
      key: "kcse-f3-chem-org-02",
      difficulty: "foundation",
      prompt: "Name the first three members of the alkane series.",
      answer: {
        type: "text",
        accepted: [
          "methane, ethane, propane",
          "methane ethane propane",
          "CH4, C2H6, C3H8",
        ],
      },
      finalAnswer: "Methane, ethane, propane.",
      steps: [
        s("CH₄, C₂H₆, C₃H₈ = methane, ethane, propane.", "Series order.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-org-03",
      difficulty: "standard",
      prompt: "What is the molecular formula of propene?",
      answer: {
        type: "text",
        accepted: ["C₃H₆", "C3H6", "propene C3H6"],
      },
      finalAnswer: "C₃H₆.",
      steps: [
        s(
          "Prop- = 3 carbons; alkene = CₙH₂ₙ → C₃H₆.",
          "Apply general formula.",
          "M1",
        ),
        s("C₃H₆.", "Formula.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-chem-org-04",
      difficulty: "standard",
      prompt:
        "A colourless gas decolourises bromine water. Is it more likely an alkane or an alkene? Explain.",
      answer: {
        type: "text",
        accepted: [
          "alkene — unsaturated hydrocarbons add bromine across the double bond, decolourising bromine water",
          "alkene; C=C adds Br₂",
          "unsaturated (alkene/alkyne) because it reacts with bromine",
        ],
      },
      finalAnswer:
        "An alkene (or alkyne) — unsaturated hydrocarbons decolourise bromine water.",
      steps: [
        s(
          "Decolourising bromine water indicates an addition reaction across a double/triple bond.",
          "Interpret the test.",
          "M1",
        ),
        s(
          "Alkanes are saturated and do not react — so it must be unsaturated.",
          "Rule out alkanes.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-chem-org-05",
      difficulty: "advanced",
      prompt:
        "Write the equation for the complete combustion of methane and state two observations.",
      answer: {
        type: "text",
        accepted: [
          "CH₄ + 2O₂ → CO₂ + 2H₂O; blue flame, water condenses",
          "CH4 + 2O2 → CO2 + 2H2O",
          "methane + oxygen → carbon dioxide + water",
        ],
      },
      finalAnswer:
        "CH₄ + 2O₂ → CO₂ + 2H₂O — burns with a blue flame, producing water.",
      steps: [
        s("Balance: CH₄ + 2O₂ → CO₂ + 2H₂O.", "Balance the equation.", "M1"),
        s(
          "Observations: blue flame; water vapour condenses on cold surface.",
          "State observations.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 3 Chemistry seed, kept separate from CBE grades. */
export const kcseChemistryForm3: GradeSeed = {
  subject: "kcse-chemistry",
  grade: 3,
  strands: [
    {
      slug: "physical-chemistry",
      title: "Physical Chemistry",
      subStrands: [
        {
          slug: "the-mole-concept",
          title: "The mole concept",
          description:
            "Moles, Avogadro's constant, empirical and molecular formulae.",
          concepts: [moleConcept],
        },
        {
          slug: "chemical-energetics",
          title: "Chemical energetics",
          description:
            "Exothermic/endothermic reactions, enthalpy and Hess's law.",
          concepts: [chemicalEnergetics],
        },
        {
          slug: "rates-of-reaction",
          title: "Rates of reaction",
          description: "Factors affecting rate and collision theory.",
          concepts: [ratesOfReaction],
        },
      ],
    },
    {
      slug: "inorganic-chemistry",
      title: "Inorganic Chemistry",
      subStrands: [
        {
          slug: "electrolysis",
          title: "Electrolysis",
          description:
            "Electrolysis of molten and aqueous compounds, products and selective discharge.",
          concepts: [electrolysis],
        },
      ],
    },
    {
      slug: "organic-chemistry",
      title: "Organic Chemistry",
      subStrands: [
        {
          slug: "hydrocarbons",
          title: "Hydrocarbons",
          description:
            "Alkanes, alkenes and alkynes — formulae, naming and reactions.",
          concepts: [hydrocarbons],
        },
      ],
    },
    ...kcseChemF3ExpandA,
    ...kcseChemF3ExpandB,
  ],
};
