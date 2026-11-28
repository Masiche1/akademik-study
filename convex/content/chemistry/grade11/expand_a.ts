import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KICD Grade 11 Chemistry — expansion strand A.                        */
/* Covers Grade 11 topics not in content.ts / inorganic.ts:            */
/* thermochemistry, chemical kinetics, oxygen-containing organic       */
/* compounds, aromatic compounds, electrochemistry and industrial      */
/* chemistry. Question keys are prefixed chem11a-.                     */
/* ------------------------------------------------------------------ */

/* ================================================================== */
/* Sub-strand 1: Physical Chemistry II                                 */
/* ================================================================== */

const hessFlow = flow(
  "Hess's law cycle",
  [
    ["Reactants", "Starting compounds with known enthalpies of formation."],
    ["Path A", "Reaction goes directly to products."],
    ["Path B", "Route through an intermediate compound."],
    ["Same ΔH", "Total enthalpy change is identical by both routes."],
  ],
  {
    cycle: true,
    caption: "Enthalpy change is a state function — the path does not matter.",
  },
);

const rateFactors = table(
  ["Factor", "Effect on rate", "Reason"],
  [
    ["Concentration", "Rate increases", "More particles collide per second"],
    [
      "Temperature",
      "Rate increases greatly",
      "More particles have energy ≥ Ea",
    ],
    ["Surface area", "Rate increases", "More particles exposed to collision"],
    ["Catalyst", "Rate increases", "Lowers activation energy"],
  ],
  "Factors affecting reaction rate",
);

/* ================================================================== */
/* Concept: Thermochemistry                                            */
/* ================================================================== */

const thermochemistry = makeConcept({
  slug: "thermochemistry-and-hess-law",
  title: "Thermochemistry and Hess's law",
  summary:
    "Calculate enthalpy changes using Hess's law, enthalpies of formation and bond energies, and apply calorimetry.",
  lesson: {
    objectives: [
      "Define enthalpy of reaction and standard conditions",
      "State and apply Hess's law to calculate enthalpy changes",
      "Use enthalpies of formation and bond energies in calculations",
      "Solve calorimetry problems using q = mcΔT",
    ],
    explanation: [
      "Enthalpy change of reaction (ΔH) is the heat energy change when a reaction occurs at constant pressure. Exothermic reactions have ΔH < 0 and release heat; endothermic reactions have ΔH > 0 and absorb heat. Standard enthalpy changes are measured at 298 K (25 °C) and 1 atm pressure with reactants and products in their standard states.",
      "Hess's law states that the total enthalpy change of a reaction is the same whether it occurs in one step or through a series of intermediate steps. This lets chemists find ΔH for reactions that cannot be carried out directly, such as the formation of carbon monoxide from carbon and oxygen.",
      "The enthalpy of reaction can be calculated from enthalpies of formation: ΔH = ΣΔHf(products) − ΣΔHf(reactants), where ΔHf is the enthalpy change when 1 mole of a compound forms from its elements in their standard states. Elements in their standard states have ΔHf = 0.",
      "Bond energies give another route: breaking bonds requires energy (endothermic) and forming bonds releases energy (exothermic). ΔH ≈ Σ(bond energies broken) − Σ(bond energies formed). In calorimetry, the heat exchanged is q = mcΔT, where c is the specific heat capacity of the substance heated.",
    ],
    keyFacts: [
      {
        title: "Hess's law",
        statement: "ΔH is independent of the reaction path.",
      },
      {
        title: "Enthalpy of formation",
        statement: "ΔHf is for forming 1 mole of compound from elements.",
      },
      {
        title: "Standard conditions",
        statement: "298 K and 1 atm pressure.",
      },
      {
        title: "Calorimetry",
        statement: "q = mcΔT.",
      },
    ],
    workedExample: {
      problem:
        "Given C + O2 → CO2, ΔH = −394 kJ and CO + ½O2 → CO2, ΔH = −283 kJ, find ΔH for C + ½O2 → CO.",
      steps: [
        "Reverse the second equation and add to the first:",
        "CO2 → CO + ½O2, ΔH = +283 kJ",
        "C + O2 → CO2, ΔH = −394 kJ",
        "Net: C + ½O2 → CO, ΔH = −394 + 283 = −111 kJ",
      ],
      answer: "ΔH = −111 kJ",
    },
    commonMistakes: [
      "Forgetting to reverse the sign of ΔH when reversing an equation",
      "Multiplying only the coefficients but not the ΔH value",
      "Using ΔHf of elements — it is always zero in standard states",
      "Confusing exothermic (ΔH < 0) with endothermic (ΔH > 0)",
    ],
    realLifeLink:
      "Fuel calorific values quoted on fuel packets are enthalpies of combustion calculated by Hess's law, helping consumers compare petrol, diesel and kerosene.",
    diagrams: [hessFlow],
  },
  principles: [
    {
      kind: "principle",
      title: "Hess's law",
      statement:
        "The enthalpy change is the same for any route between reactants and products.",
    },
    {
      kind: "formula",
      title: "Enthalpy of reaction",
      statement: "ΔH = ΣΔHf(products) − ΣΔHf(reactants)",
    },
    {
      kind: "definition",
      title: "Standard enthalpy of formation",
      statement:
        "ΔH change forming 1 mole of compound from elements at 298 K, 1 atm.",
    },
    {
      kind: "formula",
      title: "Calorimetry",
      statement: "q = mcΔT",
    },
  ],
  questions: [
    q1(
      "chem11a-thermo-01",
      "foundation",
      "Hess's law states that:",
      mcq(
        [
          "The rate of reaction depends on temperature",
          "The enthalpy change is the same regardless of the reaction path",
          "Only exothermic reactions can be measured",
          "Catalysts change the enthalpy of reaction",
        ],
        1,
      ),
      "The enthalpy change is the same regardless of the reaction path",
      ["Hess's law concerns the path-independence of ΔH", "Recall Hess's law."],
    ),
    q1(
      "chem11a-thermo-02",
      "foundation",
      "The sign of ΔH for an endothermic reaction is:",
      mcq(["ΔH < 0", "ΔH > 0", "ΔH = 0", "No sign"], 1),
      "ΔH > 0",
      ["Endothermic absorbs heat", "Recall the sign convention."],
    ),
    q1(
      "chem11a-thermo-03",
      "foundation",
      "The standard conditions for measuring enthalpy changes are:",
      mcq(
        [
          "0 °C and 1 atm",
          "25 °C (298 K) and 1 atm",
          "100 °C and 2 atm",
          "Any temperature and pressure",
        ],
        1,
      ),
      "25 °C (298 K) and 1 atm",
      ["Standard enthalpy uses 298 K and 1 atm", "Recall standard conditions."],
    ),
    q1(
      "chem11a-thermo-04",
      "foundation",
      "The enthalpy of formation of an element in its standard state is:",
      mcq(["+100 kJ/mol", "−100 kJ/mol", "0 kJ/mol", "It varies"], 2),
      "0 kJ/mol",
      ["Elements in standard states have ΔHf = 0", "Recall the definition."],
    ),
    q1(
      "chem11a-thermo-05",
      "foundation",
      "Breaking chemical bonds is:",
      mcq(
        [
          "Exothermic — releases energy",
          "Endothermic — requires energy",
          "Neither — no energy change",
          "Always spontaneous",
        ],
        1,
      ),
      "Endothermic — requires energy",
      ["Bond breaking absorbs energy", "Recall bond energetics."],
    ),
    q1(
      "chem11a-thermo-06",
      "foundation",
      "The equation for the heat exchanged in calorimetry is:",
      mcq(["q = mΔT", "q = mcΔT", "q = mcT", "q = m/cΔT"], 1),
      "q = mcΔT",
      [
        "Heat depends on mass, specific heat capacity and temperature change",
        "Recall calorimetry.",
      ],
    ),
    q1(
      "chem11a-thermo-07",
      "foundation",
      "Photosynthesis is endothermic because it:",
      mcq(
        [
          "Releases heat to the surroundings",
          "Absorbs light energy to build glucose",
          "Occurs only at high pressure",
          "Produces oxygen gas",
        ],
        1,
      ),
      "Absorbs light energy to build glucose",
      ["Photosynthesis needs energy input", "Identify endothermic process."],
    ),
    q1(
      "chem11a-thermo-08",
      "foundation",
      "The enthalpy of combustion is the heat change when:",
      mcq(
        [
          "A compound forms from elements",
          "1 mole of a substance burns completely in oxygen",
          "Water boils",
          "A catalyst is added",
        ],
        1,
      ),
      "1 mole of a substance burns completely in oxygen",
      ["Combustion enthalpy is per mole of fuel", "Recall definition."],
    ),
    q1(
      "chem11a-thermo-09",
      "standard",
      "When an equation is reversed in a Hess's law calculation, the ΔH value:",
      mcq(["Stays the same", "Changes sign", "Doubles", "Becomes zero"], 1),
      "Changes sign",
      ["Reversing swaps reactants and products", "Apply Hess's law rule."],
    ),
    q1(
      "chem11a-thermo-10",
      "standard",
      "The formula ΔH = ΣΔHf(products) − ΣΔHf(reactants) requires that:",
      mcq(
        [
          "All substances are gases",
          "Coefficients match the balanced equation",
          "Temperature is 0 °C",
          "Only one product exists",
        ],
        1,
      ),
      "Coefficients match the balanced equation",
      ["Stoichiometric coefficients multiply ΔHf values", "Check formula use."],
    ),
    q1(
      "chem11a-thermo-11",
      "standard",
      "Calculate the heat released when 0.5 kg of water cools by 15 °C. (c of water = 4200 J/kg °C)",
      num(31500, "J"),
      "31 500 J",
      ["q = mcΔT = 0.5 × 4200 × 15", "Apply calorimetry formula."],
    ),
    bq({
      key: "chem11a-thermo-12",
      difficulty: "standard",
      prompt:
        "Given ΔHf values: CO2 = −394 kJ/mol, H2O(l) = −286 kJ/mol, CH4 = −75 kJ/mol. Calculate ΔH for CH4 + 2O2 → CO2 + 2H2O.",
      answer: num(-890, "kJ"),
      finalAnswer: "ΔH = −890 kJ",
      steps: [
        [
          "ΔH = [ΔHf(CO2) + 2ΔHf(H2O)] − [ΔHf(CH4) + 2ΔHf(O2)]",
          "Apply formation formula.",
          "M1",
        ],
        [
          "ΔH = [−394 + 2(−286)] − [−75 + 0] = −966 + 75 = −890 kJ",
          "Compute correctly.",
          "A1",
        ],
      ],
      notes: ["O2 is an element in standard state, so ΔHf = 0."],
    }),
    q1(
      "chem11a-thermo-13",
      "foundation",
      "In a reaction profile diagram, the activation energy is the energy difference between:",
      mcq(
        [
          "Reactants and products",
          "Reactants and the transition state (peak)",
          "Products and the transition state",
          "The highest and lowest points of the diagram",
        ],
        1,
      ),
      "Reactants and the transition state (peak)",
      ["Ea is measured from reactants to the peak", "Recall energy profile."],
    ),
    q1(
      "chem11a-thermo-14",
      "standard",
      "Which statement about bond energies is correct?",
      mcq(
        [
          "Forming bonds requires energy",
          "Breaking bonds releases energy",
          "Net ΔH ≈ energy of bonds broken − energy of bonds formed",
          "Bond energies do not affect ΔH",
        ],
        2,
      ),
      "Net ΔH ≈ energy of bonds broken − energy of bonds formed",
      [
        "Breaking costs energy, forming releases it",
        "Recall bond energy calculation.",
      ],
    ),
    bq({
      key: "chem11a-thermo-15",
      difficulty: "standard",
      prompt:
        "C + O2 → CO2 has ΔH = −394 kJ and 2CO + O2 → 2CO2 has ΔH = −566 kJ. Use Hess's law to find ΔH for 2C + O2 → 2CO.",
      answer: num(-222, "kJ"),
      finalAnswer: "ΔH = −222 kJ",
      steps: [
        [
          "Double the first equation: 2C + 2O2 → 2CO2, ΔH = −788 kJ",
          "Scale equation and ΔH together.",
          "M1",
        ],
        [
          "Reverse second: 2CO2 → 2CO + O2, ΔH = +566 kJ; add to get 2C + O2 → 2CO, ΔH = −788 + 566 = −222 kJ",
          "Apply Hess's law and compute.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-thermo-16",
      "standard",
      "A catalyst speeds up a reaction but does NOT change:",
      mcq(
        [
          "The rate",
          "The activation energy path only",
          "The enthalpy change ΔH",
          "The yield",
        ],
        2,
      ),
      "The enthalpy change ΔH",
      ["Catalysts lower Ea but not ΔH", "Distinguish rate vs enthalpy."],
    ),
    q1(
      "chem11a-thermo-17",
      "advanced",
      "Why does an overall exothermic reaction still require an initial energy input (activation energy)?",
      text([
        "bonds must be broken before new bonds form, and breaking requires energy even though the overall reaction releases more energy than it absorbs",
        "activation energy is needed to break bonds in reactants before products can form",
      ]),
      "Activation energy is needed to break reactant bonds before the exothermic formation of product bonds",
      [
        "Breakdown: bond breaking is endothermic step",
        "Explain energy barrier.",
      ],
    ),
    bq({
      key: "chem11a-thermo-18",
      difficulty: "advanced",
      prompt:
        "ΔHf values: C2H4 = +52 kJ/mol, H2 = 0, C2H6 = −85 kJ/mol. Calculate ΔH for C2H4 + H2 → C2H6 and state whether it is exothermic or endothermic.",
      answer: num(-137, "kJ"),
      finalAnswer: "ΔH = −137 kJ, exothermic",
      steps: [
        [
          "ΔH = ΔHf(C2H6) − [ΔHf(C2H4) + ΔHf(H2)] = −85 − (52 + 0)",
          "Apply formation formula.",
          "M1",
        ],
        [
          "ΔH = −137 kJ; negative sign means exothermic",
          "Compute and classify.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-thermo-19",
      "standard",
      "In a Hess cycle, an intermediate compound is used because:",
      mcq(
        [
          "It makes the reaction faster",
          "The target reaction cannot be carried out directly but its ΔH can be found via steps through the intermediate",
          "It lowers the activation energy",
          "It changes the products formed",
        ],
        1,
      ),
      "The target reaction cannot be carried out directly but its ΔH can be found via steps through the intermediate",
      [
        "Hess's law allows indirect routes",
        "Understand the purpose of Hess cycles.",
      ],
    ),
    bq({
      key: "chem11a-thermo-20",
      difficulty: "advanced",
      prompt:
        "A student burns 0.02 kg of ethanol in a calorimeter containing 0.2 kg of water. The water temperature rises by 30 °C (c = 4200 J/kg °C). Calculate the heat released per gram of ethanol, assuming all heat went to the water.",
      answer: num(1260, "J/g"),
      finalAnswer: "1260 J/g",
      steps: [
        [
          "q = mcΔT = 0.2 × 4200 × 30 = 25 200 J released by ethanol",
          "Calculate heat absorbed by water.",
          "M1",
        ],
        [
          "Heat per gram = 25 200 / 20 g = 1260 J/g",
          "Divide by mass of ethanol.",
          "A1",
        ],
      ],
      notes: [
        "0.02 kg = 20 g. Real calorimetry has heat losses, so this overestimates slightly.",
      ],
    }),
    q1(
      "chem11a-thermo-21",
      "foundation",
      "Which change does NOT affect the enthalpy of a reaction?",
      mcq(
        [
          "Using a catalyst",
          "Changing the path of reaction",
          "Changing the amount of substance",
          "Changing the products",
        ],
        0,
      ),
      "Using a catalyst",
      ["Catalysts change rate, not ΔH", "Distinguish factors affecting ΔH."],
    ),
    q1(
      "chem11a-thermo-22",
      "foundation",
      "The enthalpy of formation of carbon dioxide is −394 kJ/mol. This means:",
      mcq(
        [
          "CO2 absorbs 394 kJ when formed",
          "Forming 1 mole of CO2 from carbon and oxygen releases 394 kJ",
          "CO2 is an element",
          "Burning CO2 releases 394 kJ",
        ],
        1,
      ),
      "Forming 1 mole of CO2 from carbon and oxygen releases 394 kJ",
      ["Negative ΔHf means exothermic formation", "Interpret ΔHf value."],
    ),
    q1(
      "chem11a-thermo-23",
      "standard",
      "Given ΔH = −286 kJ/mol for H2 + ½O2 → H2O(l), the reverse reaction H2O(l) → H2 + ½O2 has ΔH:",
      mcq(["−286 kJ/mol", "+286 kJ/mol", "0 kJ/mol", "−143 kJ/mol"], 1),
      "+286 kJ/mol",
      ["Reversing flips the sign", "Apply Hess's law sign rule."],
    ),
    q1(
      "chem11a-thermo-24",
      "advanced",
      "The combustion of methane releases 890 kJ/mol. If 8 g of methane (M = 16 g/mol) burns completely, the energy released is:",
      num(445, "kJ"),
      "445 kJ",
      ["Moles = 8/16 = 0.5; energy = 0.5 × 890", "Scale enthalpy by moles."],
    ),
  ],
});

/* ================================================================== */
/* Concept: Chemical kinetics                                           */
/* ================================================================== */

const kineticsFlow = flow(
  "Collision theory",
  [
    ["Particles move", "Reactant particles move randomly and collide."],
    ["Energy check", "Only collisions with energy ≥ Ea react."],
    ["Orientation", "Particles must also be correctly aligned."],
    ["Products form", "Successful collisions produce new substances."],
  ],
  {
    caption: "Reaction rate depends on the frequency and energy of collisions.",
  },
);

const kinetics = makeConcept({
  slug: "reaction-rates-and-catalysts",
  title: "Reaction rates and catalysts",
  summary:
    "Explain reaction rate using collision theory and describe how concentration, temperature, surface area and catalysts affect it.",
  lesson: {
    objectives: [
      "Define reaction rate and its units",
      "Explain collision theory",
      "Describe the effect of concentration, temperature, surface area and catalysts on rate",
      "Explain the role of activation energy",
    ],
    explanation: [
      "The rate of reaction is the change in concentration of a reactant or product per unit time. It is measured in mol dm⁻³ s⁻¹. A fast reaction (like neutralisation) has a high rate; a slow reaction (like rusting) has a low rate.",
      "Collision theory explains rate: particles must collide with sufficient energy (≥ activation energy, Ea) and correct orientation for a reaction to occur. Raising temperature increases both the frequency of collisions and the proportion of particles with energy ≥ Ea, so the effect on rate is much greater than for concentration.",
      "Increasing concentration raises the number of particles per unit volume, so collisions happen more often and the rate increases. Increasing the surface area of a solid reactant (e.g. powdered vs lump marble) exposes more particles to collision. A catalyst provides an alternative pathway with lower Ea, increasing rate without being consumed.",
      "Catalysts are vital in industry: the Contact process uses V2O5 to speed up SO2 oxidation, and biological catalysts (enzymes) control reactions in living cells. A catalyst never changes the position of equilibrium or the enthalpy change — it only changes how fast equilibrium is reached.",
    ],
    keyFacts: [
      {
        title: "Rate units",
        statement: "mol dm⁻³ s⁻¹",
      },
      {
        title: "Collision theory",
        statement: "Collisions need energy ≥ Ea and correct orientation.",
      },
      {
        title: "Temperature",
        statement:
          "Greatly increases the proportion of particles with energy ≥ Ea.",
      },
      {
        title: "Catalyst",
        statement:
          "Lowers Ea; not consumed; does not change ΔH or equilibrium position.",
      },
    ],
    workedExample: {
      problem:
        "Why does powdered calcium carbonate react faster with hydrochloric acid than lumps of the same mass?",
      steps: [
        "Powder has a much larger surface area than lumps.",
        "More CaCO3 particles are exposed to HCl at any moment.",
        "More frequent collisions → higher rate.",
      ],
      answer:
        "Powdered CaCO3 has greater surface area, so more particles collide with acid per second",
    },
    commonMistakes: [
      "Thinking catalysts change the equilibrium position or yield",
      "Believing all collisions cause reaction — energy and orientation matter",
      "Confusing rate (speed) with total amount of product",
      "Forgetting temperature has a much bigger effect than concentration",
    ],
    realLifeLink:
      "Kenyan bakeries rely on yeast enzymes to speed up fermentation; the Haber process uses an iron catalyst to reach ammonia equilibrium quickly at moderate temperatures.",
    diagrams: [rateFactors, kineticsFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Rate of reaction",
      statement: "Change in concentration per unit time, mol dm⁻³ s⁻¹.",
    },
    {
      kind: "principle",
      title: "Collision theory",
      statement:
        "Only collisions with energy ≥ Ea and correct orientation react.",
    },
    {
      kind: "principle",
      title: "Catalyst",
      statement: "Provides a lower-energy pathway; not consumed.",
    },
  ],
  questions: [
    q1(
      "chem11a-kinetics-01",
      "foundation",
      "The rate of reaction is defined as:",
      mcq(
        [
          "Total mass of products formed",
          "Change in concentration per unit time",
          "Time taken for reaction to finish",
          "Amount of catalyst used",
        ],
        1,
      ),
      "Change in concentration per unit time",
      ["Rate measures speed of concentration change", "Recall definition."],
    ),
    q1(
      "chem11a-kinetics-02",
      "foundation",
      "The units of reaction rate are:",
      mcq(["mol dm⁻³", "mol dm⁻³ s⁻¹", "g s⁻¹", "kJ mol⁻¹"], 1),
      "mol dm⁻³ s⁻¹",
      ["Concentration per time", "Recall rate units."],
    ),
    q1(
      "chem11a-kinetics-03",
      "foundation",
      "Collision theory states that for a reaction to occur, particles must:",
      mcq(
        [
          "Be large",
          "Collide with energy ≥ activation energy and correct orientation",
          "Be at absolute zero",
          "Be in the same phase",
        ],
        1,
      ),
      "Collide with energy ≥ activation energy and correct orientation",
      ["Two conditions: energy and orientation", "Recall collision theory."],
    ),
    q1(
      "chem11a-kinetics-04",
      "foundation",
      "A catalyst increases the rate of reaction by:",
      mcq(
        [
          "Increasing the temperature",
          "Providing an alternative pathway with lower activation energy",
          "Increasing concentration",
          "Changing the products formed",
        ],
        1,
      ),
      "Providing an alternative pathway with lower activation energy",
      ["Catalysts lower Ea", "Recall catalyst action."],
    ),
    q1(
      "chem11a-kinetics-05",
      "foundation",
      "Which factor does NOT affect the rate of a reaction?",
      mcq(
        [
          "Concentration",
          "Temperature",
          "Surface area",
          "The colour of the reactants",
        ],
        3,
      ),
      "The colour of the reactants",
      ["Colour is not a kinetic factor", "Identify non-factor."],
    ),
    q1(
      "chem11a-kinetics-06",
      "foundation",
      "Powdered magnesium reacts faster with hydrochloric acid than ribbon magnesium because:",
      mcq(
        [
          "Powder is hotter",
          "Powder has greater surface area exposed to the acid",
          "Powder has more mass",
          "Acid reacts only with powder",
        ],
        1,
      ),
      "Powder has greater surface area exposed to the acid",
      [
        "Surface area increases collision frequency",
        "Apply surface area rule.",
      ],
    ),
    q1(
      "chem11a-kinetics-07",
      "standard",
      "Increasing the temperature of a reaction mixture increases the rate mainly because:",
      mcq(
        [
          "Particles move slower",
          "A larger proportion of particles have energy ≥ Ea",
          "More catalyst is formed",
          "Concentration decreases",
        ],
        1,
      ),
      "A larger proportion of particles have energy ≥ Ea",
      [
        "Temperature raises the energy distribution tail",
        "Explain temperature effect.",
      ],
    ),
    q1(
      "chem11a-kinetics-08",
      "standard",
      "A catalyst does NOT change:",
      mcq(
        [
          "The rate",
          "The activation energy pathway",
          "The position of equilibrium",
          "The frequency of effective collisions",
        ],
        2,
      ),
      "The position of equilibrium",
      ["Catalysts affect rate only", "Recall catalyst limitations."],
    ),
    q1(
      "chem11a-kinetics-09",
      "standard",
      "Rusting of iron is a slow reaction. Which change would speed it up most?",
      mcq(
        [
          "Painting the iron",
          "Exposing wet iron to warm, salty air",
          "Keeping iron dry and cold",
          "Coating iron with oil",
        ],
        1,
      ),
      "Exposing wet iron to warm, salty air",
      [
        "Moisture, oxygen and warmth accelerate rusting",
        "Apply kinetic factors.",
      ],
    ),
    q1(
      "chem11a-kinetics-10",
      "standard",
      "Enzymes in biological systems act as:",
      mcq(["Reactants", "Biological catalysts", "Inhibitors", "Solvents"], 1),
      "Biological catalysts",
      ["Enzymes catalyse metabolic reactions", "Recall enzyme function."],
    ),
    q1(
      "chem11a-kinetics-11",
      "standard",
      "Why does increasing concentration increase reaction rate?",
      text([
        "more particles occupy the same volume so collisions occur more frequently per second",
        "higher concentration means more frequent collisions between particles",
      ]),
      "Higher concentration gives more particles per unit volume, so collisions are more frequent",
      ["Concentration → collision frequency", "Explain concentration effect."],
    ),
    bq({
      key: "chem11a-kinetics-12",
      difficulty: "standard",
      prompt:
        "A reaction is first order with respect to a reactant. If the concentration of that reactant is tripled, predict the effect on rate and explain.",
      answer: text([
        "rate increases threefold — rate is proportional to concentration",
        "rate triples because doubling/tripling concentration triples collision frequency",
      ]),
      finalAnswer: "Rate increases threefold (proportional to concentration)",
      steps: [
        [
          "Rate ∝ concentration for first order",
          "State the proportionality.",
          "M1",
        ],
        ["3 × concentration → 3 × rate", "Apply the relationship.", "A1"],
      ],
    }),
    q1(
      "chem11a-kinetics-13",
      "standard",
      "In the Contact process, V2O5 is used as:",
      mcq(["A reactant", "A catalyst", "A product", "A solvent"], 1),
      "A catalyst",
      [
        "V2O5 speeds SO2 oxidation without being consumed",
        "Identify industrial catalyst.",
      ],
    ),
    q1(
      "chem11a-kinetics-14",
      "standard",
      "Which pair of changes would BOTH increase the rate of a reaction between two solutions?",
      mcq(
        [
          "Increasing temperature and increasing concentration",
          "Decreasing temperature and adding catalyst",
          "Decreasing concentration and increasing surface area",
          "Adding catalyst and decreasing temperature",
        ],
        0,
      ),
      "Increasing temperature and increasing concentration",
      [
        "Both changes raise collision frequency/energy",
        "Evaluate combined effects.",
      ],
    ),
    q1(
      "chem11a-kinetics-15",
      "advanced",
      "Explain why a small temperature rise can increase reaction rate far more than a small concentration rise.",
      text([
        "temperature increases the proportion of particles whose kinetic energy exceeds Ea exponentially, whereas concentration only increases collision frequency linearly",
        "more particles gain energy above the activation energy, so effective collisions rise much more than frequency alone",
      ]),
      "Temperature raises the fraction of particles with energy ≥ Ea, which grows much faster than collision frequency",
      [
        "Compare energy distribution vs frequency effects",
        "Explain why temperature dominates.",
      ],
    ),
    bq({
      key: "chem11a-kinetics-16",
      difficulty: "advanced",
      prompt:
        "Two experiments: (a) 5 g of marble chips in 50 cm³ HCl; (b) 5 g of powdered marble in 50 cm³ HCl at the same temperature. Experiment (b) finishes faster. Give two reasons and state what stays the same.",
      answer: text([
        "greater surface area gives more frequent collisions; same temperature means same particle energy distribution; total CO2 produced is the same because mass of marble is equal",
        "more surface area → faster rate; equal mass → same total product",
      ]),
      finalAnswer:
        "Powder has more surface area so reacts faster; equal marble mass gives the same total CO2",
      steps: [
        [
          "Surface area of powder is larger → more effective collisions per second",
          "Identify rate factor.",
          "M1",
        ],
        [
          "Same mass of CaCO3 → same moles → same total CO2 at completion",
          "Recognise rate vs extent.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-kinetics-17",
      "advanced",
      "A reaction profile shows reactants at 50 kJ, a peak at 120 kJ and products at 30 kJ. The activation energy is:",
      num(70, "kJ/mol"),
      "70 kJ/mol",
      ["Ea = 120 − 50", "Read values from the profile."],
    ),
    q1(
      "chem11a-kinetics-18",
      "advanced",
      "A catalyst lowers activation energy from 80 kJ/mol to 45 kJ/mol. This means:",
      mcq(
        [
          "The reaction becomes endothermic",
          "More particles have energy ≥ Ea so the rate increases",
          "The equilibrium shifts forward",
          "Less product forms",
        ],
        1,
      ),
      "More particles have energy ≥ Ea so the rate increases",
      [
        "Lower Ea → larger fraction of effective collisions",
        "Interpret lowered Ea.",
      ],
    ),
    q1(
      "chem11a-kinetics-19",
      "standard",
      "Why does a catalyst not appear in the overall chemical equation?",
      text([
        "it is not consumed — it provides an alternative pathway and is regenerated at the end of the reaction",
        "catalysts are unchanged chemically after the reaction, so they are not reactants or products",
      ]),
      "The catalyst is regenerated unchanged, so it is neither consumed nor produced",
      [
        "Catalyst unchanged at end of reaction",
        "Explain catalyst conservation.",
      ],
    ),
    q1(
      "chem11a-kinetics-20",
      "foundation",
      "Which reaction is likely to be fastest?",
      mcq(
        [
          "Powdered zinc in concentrated HCl at 60 °C",
          "Zinc lump in dilute HCl at 10 °C",
          "Powdered zinc in dilute HCl at 10 °C",
          "Zinc lump in concentrated HCl at 10 °C",
        ],
        0,
      ),
      "Powdered zinc in concentrated HCl at 60 °C",
      [
        "High surface area, high concentration and high temperature all favour rate",
        "Combine kinetic factors.",
      ],
    ),
    q1(
      "chem11a-kinetics-21",
      "foundation",
      "The rate of a reaction can be measured by monitoring:",
      mcq(
        [
          "Only the mass of the flask",
          "Change in concentration, mass, volume of gas or colour over time",
          "Only temperature",
          "The catalyst's colour",
        ],
        1,
      ),
      "Change in concentration, mass, volume of gas or colour over time",
      [
        "Any measurable property changing with extent of reaction",
        "Recall rate measurement.",
      ],
    ),
    q1(
      "chem11a-kinetics-22",
      "standard",
      "Bread rises faster in warm weather because:",
      mcq(
        [
          "Yeast works better at higher temperatures within its range",
          "Warm air is less dense",
          "Flour expands in heat",
          "Ovens work faster",
        ],
        0,
      ),
      "Yeast works better at higher temperatures within its range",
      [
        "Enzyme-catalysed fermentation rate rises with temperature",
        "Apply kinetic factor to biology.",
      ],
    ),
    q1(
      "chem11a-kinetics-23",
      "foundation",
      "In a reversible reaction at equilibrium, adding a catalyst causes the equilibrium to be reached:",
      mcq(
        [
          "More slowly",
          "More quickly, at the same position",
          "At a different position",
          "Not at all",
        ],
        1,
      ),
      "More quickly, at the same position",
      [
        "Catalyst speeds both forward and reverse equally",
        "Apply catalyst effect on equilibrium.",
      ],
    ),
    q1(
      "chem11a-kinetics-24",
      "advanced",
      "If doubling the concentration of reactant X doubles the rate, the reaction is:",
      mcq(
        [
          "Zero order in X",
          "First order in X",
          "Second order in X",
          "Cannot be determined",
        ],
        1,
      ),
      "First order in X",
      [
        "Rate proportional to concentration → first order",
        "Interpret rate dependence.",
      ],
    ),
  ],
});

/* ================================================================== */
/* Sub-strand 2: Organic Chemistry II                                  */
/* ================================================================== */

const functionalGroupsTable = table(
  ["Compound class", "Functional group", "Example", "Key reaction"],
  [
    [
      "Primary alcohol",
      "−CH2OH",
      "Ethanol C2H5OH",
      "Oxidises to aldehyde then acid",
    ],
    ["Secondary alcohol", "−CHOH−", "Propan-2-ol", "Oxidises to ketone"],
    ["Aldehyde", "−CHO", "Ethanal CH3CHO", "Oxidises to carboxylic acid"],
    ["Ketone", "C=O (internal)", "Propanone CH3COCH3", "Resists oxidation"],
    [
      "Carboxylic acid",
      "−COOH",
      "Ethanoic acid CH3COOH",
      "Forms esters with alcohols",
    ],
    ["Ester", "−COO−", "Ethyl ethanoate", "Hydrolyses back to acid + alcohol"],
  ],
  "Oxygen-containing functional groups",
);

const benzeneTable = table(
  ["Property", "Aliphatic (e.g. cyclohexane)", "Aromatic (benzene)"],
  [
    ["Bonds", "Single bonds only", "Delocalised π electrons over ring"],
    ["Reactions", "Addition", "Electrophilic substitution"],
    ["Stability", "Normal", "Very stable (resonance)"],
    ["Flame", "Sooty", "Very sooty, smoky flame"],
  ],
  "Aliphatic vs aromatic compounds",
);

/* ================================================================== */
/* Concept: Oxygen-containing organic compounds                        */
/* ================================================================== */

const oxygenCompounds = makeConcept({
  slug: "alcohols-aldehydes-acids-and-esters",
  title: "Alcohols, aldehydes, carboxylic acids and esters",
  summary:
    "Describe the structure and reactions of alcohols, aldehydes, ketones, carboxylic acids and esters.",
  lesson: {
    objectives: [
      "Classify alcohols as primary, secondary or tertiary",
      "Describe oxidation of alcohols and aldehydes",
      "Explain the acidity and reactions of carboxylic acids",
      "Describe esterification and uses of esters",
    ],
    explanation: [
      "Alcohols contain the −OH (hydroxyl) group. They are classified by the carbon bearing −OH: primary (−CH2OH), secondary (−CHOH−) or tertiary (−COH−). Primary alcohols oxidise first to aldehydes then to carboxylic acids; secondary alcohols oxidise to ketones; tertiary alcohols resist oxidation.",
      "Aldehydes (−CHO) and ketones (C=O within the chain) are carbonyl compounds. Aldehydes are easily oxidised to carboxylic acids; ketones resist oxidation. Tests distinguish them: Tollens' reagent (ammoniacal silver nitrate) gives a silver mirror with aldehydes; Fehling's solution gives a brick-red precipitate.",
      "Carboxylic acids (−COOH) are weak acids that turn litmus red, react with carbonates to give CO2, and form esters with alcohols. Ethanoic acid (vinegar) and citric acid (citrus fruits) are common examples.",
      "Esterification: carboxylic acid + alcohol ⇌ ester + water, usually acid-catalysed. Esters have fruity smells and are used in flavourings, perfumes, solvents and plastics. Hydrolysis of esters with acid or alkali reverses the process — alkaline hydrolysis (saponification) makes soap.",
    ],
    keyFacts: [
      {
        title: "Primary alcohol",
        statement: "−CH2OH; oxidises to aldehyde then carboxylic acid.",
      },
      {
        title: "Aldehyde",
        statement: "−CHO; easily oxidised; positive Tollens' test.",
      },
      {
        title: "Ketone",
        statement: "C=O inside chain; resists oxidation.",
      },
      {
        title: "Esterification",
        statement: "Acid + alcohol ⇌ ester + water.",
      },
      {
        title: "Saponification",
        statement: "Alkaline hydrolysis of esters produces soap.",
      },
    ],
    workedExample: {
      problem:
        "Ethanol is oxidised by acidified potassium dichromate(VI). Describe the products with limited and excess oxidising agent.",
      steps: [
        "Limited oxidant: ethanol → ethanal (CH3CHO).",
        "Excess oxidant and heating: ethanal → ethanoic acid (CH3COOH).",
      ],
      answer: "Limited: ethanal; excess: ethanoic acid",
    },
    commonMistakes: [
      "Thinking tertiary alcohols oxidise easily — they resist oxidation",
      "Confusing aldehydes and ketones — only aldehydes reduce Tollens' reagent",
      "Forgetting esterification is reversible",
      "Thinking all organic acids are strong like HCl",
    ],
    realLifeLink:
      "Kenyan households use vinegar (ethanoic acid) for preserving and cooking; the perfume industry in Nairobi uses esters for fruity scents; soap is made by saponification of fats.",
    diagrams: [functionalGroupsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Alcohol classification",
      statement:
        "Primary, secondary or tertiary depending on the −OH-bearing carbon.",
    },
    {
      kind: "principle",
      title: "Oxidation ladder",
      statement:
        "Primary alcohol → aldehyde → carboxylic acid; secondary → ketone.",
    },
    {
      kind: "principle",
      title: "Esterification",
      statement: "Carboxylic acid + alcohol ⇌ ester + water (acid catalyst).",
    },
    {
      kind: "property",
      title: "Carboxylic acids",
      statement: "Weak acids; react with carbonates to release CO2.",
    },
  ],
  questions: [
    q1(
      "chem11a-oxyg-01",
      "foundation",
      "The functional group of an alcohol is:",
      mcq(["−COOH", "−OH", "−CHO", "−COO−"], 1),
      "−OH",
      ["Alcohols contain the hydroxyl group", "Recall functional group."],
    ),
    q1(
      "chem11a-oxyg-02",
      "foundation",
      "Ethanol (CH3CH2OH) is classified as a:",
      mcq(
        ["Tertiary alcohol", "Primary alcohol", "Secondary alcohol", "Ketone"],
        1,
      ),
      "Primary alcohol",
      ["The −OH carbon has two hydrogens", "Classify the alcohol."],
    ),
    q1(
      "chem11a-oxyg-03",
      "foundation",
      "Aldehydes have the functional group:",
      mcq(["−COOH", "−OH", "−CHO", "−COO−"], 2),
      "−CHO",
      ["Aldehyde group is −CHO", "Recall aldehyde structure."],
    ),
    q1(
      "chem11a-oxyg-04",
      "foundation",
      "Ethanoic acid is better known as:",
      mcq(["Vinegar acid", "Vinegar", "Formalin", "Citric acid"], 1),
      "Vinegar",
      ["Vinegar is dilute ethanoic acid", "Link chemistry to everyday life."],
    ),
    q1(
      "chem11a-oxyg-05",
      "foundation",
      "Esters are formed when a carboxylic acid reacts with:",
      mcq(["Another acid", "An alcohol", "A base only", "A metal"], 1),
      "An alcohol",
      ["Esterification needs acid + alcohol", "Recall ester formation."],
    ),
    q1(
      "chem11a-oxyg-06",
      "foundation",
      "Ketones are distinguished from aldehydes because ketones:",
      mcq(
        [
          "Always oxidise easily",
          "Have the C=O group inside the carbon chain and resist oxidation",
          "Contain −OH groups",
          "Are always gases",
        ],
        1,
      ),
      "Have the C=O group inside the carbon chain and resist oxidation",
      ["Ketones have internal carbonyl", "Distinguish aldehyde vs ketone."],
    ),
    q1(
      "chem11a-oxyg-07",
      "standard",
      "A primary alcohol is oxidised first to:",
      mcq(["A ketone", "An aldehyde", "An ester", "An alkane"], 1),
      "An aldehyde",
      ["Primary alcohol → aldehyde → acid", "Recall oxidation sequence."],
    ),
    q1(
      "chem11a-oxyg-08",
      "standard",
      "With excess acidified K2Cr2O7 and heat, ethanol is oxidised to:",
      mcq(["Ethanal", "Ethanoic acid", "Ethane", "Ethyl ethanoate"], 1),
      "Ethanoic acid",
      ["Full oxidation gives carboxylic acid", "Apply oxidation rules."],
    ),
    q1(
      "chem11a-oxyg-09",
      "standard",
      "Tollens' reagent gives a silver mirror with:",
      mcq(["Ketones", "Aldehydes", "Esters", "Alcohols"], 1),
      "Aldehydes",
      ["Aldehydes reduce Tollens' reagent", "Recall qualitative test."],
    ),
    q1(
      "chem11a-oxyg-10",
      "foundation",
      "Carboxylic acids react with carbonates to produce:",
      mcq(
        ["Hydrogen gas", "Carbon dioxide gas", "Water only", "Oxygen gas"],
        1,
      ),
      "Carbon dioxide gas",
      [
        "Acid + carbonate → salt + water + CO2",
        "Recall acid-carbonate reaction.",
      ],
    ),
    q1(
      "chem11a-oxyg-11",
      "standard",
      "The esterification reaction is:",
      mcq(
        [
          "Ester + water → acid + alcohol",
          "Carboxylic acid + alcohol ⇌ ester + water",
          "Alcohol + water → ester",
          "Acid + base → ester + salt",
        ],
        1,
      ),
      "Carboxylic acid + alcohol ⇌ ester + water",
      ["Reversible, acid-catalysed", "Recall esterification equation."],
    ),
    bq({
      key: "chem11a-oxyg-12",
      difficulty: "standard",
      prompt:
        "Propane-1-ol (a primary alcohol) is oxidised stepwise. Name the intermediate and final products.",
      answer: text([
        "intermediate: propanal (propionaldehyde); final: propanoic acid (propionic acid)",
        "propanal then propanoic acid",
      ]),
      finalAnswer: "Intermediate: propanal; final product: propanoic acid",
      steps: [
        [
          "Primary alcohol oxidises first to the aldehyde",
          "Apply oxidation ladder.",
          "M1",
        ],
        [
          "Further oxidation gives the carboxylic acid",
          "Complete the sequence.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-oxyg-13",
      "standard",
      "Propanone (CH3COCH3) does NOT give a positive Tollens' test because it is:",
      mcq(["An aldehyde", "A ketone", "An alcohol", "An acid"], 1),
      "A ketone",
      [
        "Only aldehydes reduce Tollens' reagent",
        "Link structure to test result.",
      ],
    ),
    q1(
      "chem11a-oxyg-14",
      "foundation",
      "Esters are used in perfumes and flavourings because they:",
      mcq(
        [
          "Are acidic",
          "Have pleasant fruity smells",
          "Are insoluble in water always",
          "Are very reactive",
        ],
        1,
      ),
      "Have pleasant fruity smells",
      ["Esters have characteristic fruity odours", "Recall ester uses."],
    ),
    q1(
      "chem11a-oxyg-15",
      "advanced",
      "Explain why a tertiary alcohol cannot be oxidised to an aldehyde or ketone by common oxidising agents.",
      text([
        "the carbon bearing −OH has no hydrogen, so there is no hydrogen to remove during oxidation; tertiary alcohols resist oxidation",
        "no hydrogen on the −OH carbon means oxidation cannot proceed",
      ]),
      "The −OH-bearing carbon has no hydrogen to lose, so oxidation cannot occur",
      [
        "Oxidation requires removing H from the alcohol carbon",
        "Explain structural reason.",
      ],
    ),
    bq({
      key: "chem11a-oxyg-16",
      difficulty: "advanced",
      prompt:
        "Describe the test to distinguish ethanal (an aldehyde) from propanone (a ketone), including the reagent and expected observations.",
      answer: text([
        "warm with Tollens' reagent: ethanal gives a silver mirror; propanone gives no change",
        "Tollens' test: silver mirror for aldehyde, no reaction for ketone",
      ]),
      finalAnswer:
        "Tollens' reagent: silver mirror with ethanal, no change with propanone",
      steps: [
        [
          "Use ammoniacal silver nitrate (Tollens' reagent) and warm",
          "Choose the correct test.",
          "M1",
        ],
        [
          "Aldehyde reduces Ag+ to silver metal (mirror); ketone does not react",
          "State observations.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-oxyg-17",
      "foundation",
      "Saponification is:",
      mcq(
        [
          "Making soap by alkaline hydrolysis of fats/esters",
          "Acid-catalysed ester formation",
          "Oxidation of alcohols",
          "Distillation of esters",
        ],
        0,
      ),
      "Making soap by alkaline hydrolysis of fats/esters",
      [
        "Saponification = alkaline ester hydrolysis → soap",
        "Recall industrial process.",
      ],
    ),
    q1(
      "chem11a-oxyg-18",
      "advanced",
      "Ethanoic acid is classified as a weak acid because:",
      mcq(
        [
          "It is fully ionised in water",
          "It is only partially ionised in water",
          "It has no hydrogen ions",
          "It is a strong base",
        ],
        1,
      ),
      "It is only partially ionised in water",
      ["Weak acids partially ionise", "Recall acid strength."],
    ),
    q1(
      "chem11a-oxyg-19",
      "foundation",
      "Propan-2-ol (CH3CHOHCH3) is a:",
      mcq(
        [
          "Primary alcohol",
          "Secondary alcohol",
          "Tertiary alcohol",
          "Aldehyde",
        ],
        1,
      ),
      "Secondary alcohol",
      ["The −OH carbon has one hydrogen", "Classify alcohol."],
    ),
    q1(
      "chem11a-oxyg-20",
      "standard",
      "A secondary alcohol is oxidised to:",
      mcq(["An aldehyde", "A ketone", "A carboxylic acid", "An ester"], 1),
      "A ketone",
      ["Secondary alcohol → ketone", "Apply oxidation rules."],
    ),
    bq({
      key: "chem11a-oxyg-21",
      difficulty: "advanced",
      prompt:
        "Write the equation for the esterification of ethanoic acid with ethanol, name the catalyst typically used, and name the product.",
      answer: text([
        "CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O; catalyst: conc. H2SO4; product: ethyl ethanoate",
        "ethanoic acid + ethanol → ethyl ethanoate + water, acid catalyst",
      ]),
      finalAnswer:
        "CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O (ethyl ethanoate), H2SO4 catalyst",
      steps: [
        [
          "Write acid + alcohol → ester + water",
          "Formulate esterification.",
          "M1",
        ],
        [
          "Name product ethyl ethanoate and catalyst concentrated sulfuric acid",
          "Identify product and catalyst.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-oxyg-22",
      "standard",
      "Which compound is a carboxylic acid?",
      mcq(["CH3OH", "CH3CHO", "CH3COOH", "CH3COOCH3"], 2),
      "CH3COOH",
      ["Carboxylic acids contain −COOH", "Identify functional group."],
    ),
    q1(
      "chem11a-oxyg-23",
      "advanced",
      "Why is esterification carried out with concentrated sulfuric acid and with removal of water?",
      text([
        "H2SO4 catalyses the reaction and absorbs water, shifting the reversible equilibrium towards the ester (Le Chatelier)",
        "acid catalyst speeds reaction; removing water drives equilibrium to products",
      ]),
      "The acid catalyst speeds the reaction and removing water shifts equilibrium towards ester formation",
      [
        "Catalyst + equilibrium shift by water removal",
        "Explain industrial conditions.",
      ],
    ),
    q1(
      "chem11a-oxyg-24",
      "foundation",
      "Ethanol is used as a biofuel in Kenya partly because it is produced by:",
      mcq(
        [
          "Petroleum refining",
          "Fermentation of sugars by yeast",
          "Oxidation of methane",
          "Esterification",
        ],
        1,
      ),
      "Fermentation of sugars by yeast",
      ["Bioethanol comes from fermentation", "Link process to fuel use."],
    ),
  ],
});

/* ================================================================== */
/* Concept: Aromatic compounds                                          */
/* ================================================================== */

const aromatic = makeConcept({
  slug: "benzene-and-aromatic-compounds",
  title: "Benzene and aromatic compounds",
  summary:
    "Describe the structure and stability of benzene and explain electrophilic substitution reactions of aromatic compounds.",
  lesson: {
    objectives: [
      "Describe the structure of benzene and delocalised electrons",
      "Explain why benzene undergoes substitution not addition",
      "Describe electrophilic substitution reactions of benzene",
      "State uses of benzene and phenol",
    ],
    explanation: [
      "Benzene (C6H6) is a ring of six carbon atoms with alternating double and single bonds in the Kekulé structure. In reality the π electrons are delocalised — spread evenly over all six carbons — giving a very stable molecule. This delocalisation is why benzene resists addition reactions that would destroy the ring.",
      "Benzene undergoes electrophilic substitution: an electrophile (electron-loving species) replaces a hydrogen on the ring while the delocalised system is preserved. Key reactions are halogenation (with FeBr3 catalyst), nitration (conc. HNO3 + conc. H2SO4 → nitrobenzene) and sulphonation (conc. H2SO4 → benzenesulphonic acid).",
      "Phenol (C6H5OH) is benzene with an −OH group. The −OH group donates electrons into the ring, making phenol more reactive than benzene towards electrophiles and giving it weakly acidic properties (it forms salts with NaOH but not with NaHCO3).",
      "Benzene derivatives are industrially vital: nitrobenzene → aniline → dyes; benzenesulphonic acid → detergents; phenol → bakelite and other resins; toluene → TNT explosive. Benzene itself is a carcinogen, so handling requires care.",
    ],
    keyFacts: [
      {
        title: "Benzene",
        statement: "C6H6; six-membered ring with delocalised π electrons.",
      },
      {
        title: "Stability",
        statement:
          "Delocalisation makes benzene very stable; it prefers substitution over addition.",
      },
      {
        title: "Electrophilic substitution",
        statement: "Electrophile replaces ring hydrogen; π system preserved.",
      },
      {
        title: "Phenol",
        statement:
          "C6H5OH; weakly acidic; ring activated towards substitution.",
      },
    ],
    workedExample: {
      problem:
        "Write the equation for the nitration of benzene and name the products' roles.",
      steps: [
        "C6H6 + HNO3 → C6H5NO2 + H2O (conc. H2SO4 catalyst)",
        "Nitrobenzene forms by electrophilic substitution of H by NO2+.",
      ],
      answer: "C6H6 + HNO3 → C6H5NO2 + H2O",
    },
    commonMistakes: [
      "Drawing benzene with fixed alternating bonds — electrons are delocalised",
      "Thinking benzene undergoes addition like alkenes — it prefers substitution",
      "Confusing halogenation conditions — Br2 alone does not react; FeBr3 is needed",
      "Thinking phenol is a strong acid like HCl",
    ],
    realLifeLink:
      "Kenya's textile industry uses aniline dyes derived from benzene; bakelite products and synthetic resins come from phenol-formaldehyde chemistry; TNT used in quarrying derives from toluene.",
    diagrams: [benzeneTable],
  },
  principles: [
    {
      kind: "property",
      title: "Benzene",
      statement: "C6H6 ring; six p orbitals overlap to delocalise π electrons.",
    },
    {
      kind: "principle",
      title: "Substitution vs addition",
      statement:
        "Benzene undergoes electrophilic substitution to preserve aromatic stability.",
    },
    {
      kind: "definition",
      title: "Phenol",
      statement: "C6H5OH; weakly acidic; −OH activates the ring.",
    },
    {
      kind: "formula",
      title: "Nitration",
      statement: "C6H6 + HNO3 → C6H5NO2 + H2O (H2SO4 catalyst)",
    },
  ],
  questions: [
    q1(
      "chem11a-aro-01",
      "foundation",
      "The molecular formula of benzene is:",
      mcq(["C6H12", "C6H6", "C6H8", "C5H6"], 1),
      "C6H6",
      ["Six carbons, six hydrogens", "Recall benzene formula."],
    ),
    q1(
      "chem11a-aro-02",
      "foundation",
      "In benzene, the π electrons are:",
      mcq(
        [
          "Localised in alternating double bonds only",
          "Delocalised over all six carbon atoms",
          "Absent",
          "Shared only between two carbons",
        ],
        1,
      ),
      "Delocalised over all six carbon atoms",
      ["Delocalisation gives benzene its stability", "Recall bonding."],
    ),
    q1(
      "chem11a-aro-03",
      "foundation",
      "Benzene undergoes mainly:",
      mcq(
        [
          "Addition reactions",
          "Electrophilic substitution reactions",
          "Elimination only",
          "Polymerisation always",
        ],
        1,
      ),
      "Electrophilic substitution reactions",
      ["Substitution preserves the aromatic ring", "Recall benzene chemistry."],
    ),
    q1(
      "chem11a-aro-04",
      "foundation",
      "Phenol has the formula:",
      mcq(["C6H6", "C6H5OH", "C6H5COOH", "C6H5NH2"], 1),
      "C6H5OH",
      ["Phenol = benzene ring + −OH", "Recall phenol structure."],
    ),
    q1(
      "chem11a-aro-05",
      "foundation",
      "Which is an aromatic compound?",
      mcq(["Cyclohexane", "Benzene", "Hexane", "Ethene"], 1),
      "Benzene",
      ["Benzene is the simplest aromatic", "Identify aromatic compound."],
    ),
    q1(
      "chem11a-aro-06",
      "foundation",
      "Benzene burns with a:",
      mcq(
        [
          "Clean blue flame",
          "Very sooty, smoky flame",
          "Green flame",
          "No flame",
        ],
        1,
      ),
      "Very sooty, smoky flame",
      ["High carbon:hydrogen ratio → soot", "Recall combustion observation."],
    ),
    q1(
      "chem11a-aro-07",
      "standard",
      "Benzene does not decolourise bromine water readily because:",
      mcq(
        [
          "It is saturated",
          "It resists addition that would destroy the stable delocalised ring",
          "It contains no double bonds at all",
          "Bromine water is too dilute",
        ],
        1,
      ),
      "It resists addition that would destroy the stable delocalised ring",
      [
        "Delocalised electrons make addition unfavourable",
        "Explain benzene stability.",
      ],
    ),
    q1(
      "chem11a-aro-08",
      "standard",
      "In the nitration of benzene, the catalyst used is:",
      mcq(["FeBr3", "Concentrated H2SO4", "Ni", "V2O5"], 1),
      "Concentrated H2SO4",
      ["H2SO4 generates the NO2+ electrophile", "Recall nitration conditions."],
    ),
    q1(
      "chem11a-aro-09",
      "standard",
      "Benzene reacts with bromine in the presence of FeBr3 to form:",
      mcq(
        [
          "1,2-dibromocyclohexane",
          "Bromobenzene C6H5Br",
          "Benzene dibromide",
          "Hexabromobenzene only",
        ],
        1,
      ),
      "Bromobenzene C6H5Br",
      [
        "Electrophilic substitution replaces one H",
        "Identify halogenation product.",
      ],
    ),
    q1(
      "chem11a-aro-10",
      "standard",
      "Phenol is weakly acidic because:",
      mcq(
        [
          "It contains a strong −COOH group",
          "The −OH group can lose a proton, though less readily than carboxylic acids",
          "It is a mineral acid",
          "It contains no hydrogen",
        ],
        1,
      ),
      "The −OH group can lose a proton, though less readily than carboxylic acids",
      ["Phenol ionises slightly in water", "Explain phenol acidity."],
    ),
    q1(
      "chem11a-aro-11",
      "standard",
      "The −OH group in phenol makes the ring:",
      mcq(
        [
          "Less reactive",
          "More reactive towards electrophilic substitution",
          "Saturated",
          "Non-aromatic",
        ],
        1,
      ),
      "More reactive towards electrophilic substitution",
      ["−OH donates electrons into the ring", "Apply directing effects."],
    ),
    bq({
      key: "chem11a-aro-12",
      difficulty: "standard",
      prompt:
        "Write the equation for the sulphonation of benzene using fuming sulfuric acid and name the product.",
      answer: text([
        "C6H6 + H2SO4 → C6H5SO3H + H2O; product: benzenesulphonic acid",
        "benzene + sulfuric acid → benzenesulphonic acid + water",
      ]),
      finalAnswer: "C6H6 + H2SO4 → C6H5SO3H + H2O (benzenesulphonic acid)",
      steps: [
        [
          "Electrophilic substitution of ring H by SO3H group",
          "Formulate the reaction.",
          "M1",
        ],
        ["Product is benzenesulphonic acid", "Name product.", "A1"],
      ],
    }),
    q1(
      "chem11a-aro-13",
      "foundation",
      "Aniline (C6H5NH2) is produced industrially from benzene via:",
      mcq(
        [
          "Sulphonation then reduction",
          "Nitration to nitrobenzene then reduction",
          "Halogenation then amination",
          "Direct reaction with ammonia",
        ],
        1,
      ),
      "Nitration to nitrobenzene then reduction",
      ["Nitrobenzene is reduced to aniline", "Recall aniline synthesis."],
    ),
    q1(
      "chem11a-aro-14",
      "standard",
      "Which reagent combination nitrates benzene?",
      mcq(
        [
          "Br2 and sunlight",
          "Conc. HNO3 and conc. H2SO4",
          "NaOH solution",
          "H2 with Ni catalyst",
        ],
        1,
      ),
      "Conc. HNO3 and conc. H2SO4",
      ["Mixed acid generates NO2+", "Recall nitration reagents."],
    ),
    q1(
      "chem11a-aro-15",
      "advanced",
      "Explain why benzene is described as having 'aromatic stability' and how this affects its reactions.",
      text([
        "the delocalised π electron system lowers the molecule's energy and makes it very stable; benzene therefore prefers substitution reactions that preserve the ring over addition reactions that would destroy it",
        "delocalisation stabilises benzene so it undergoes substitution not addition",
      ]),
      "Delocalised π electrons stabilise the ring, so benzene undergoes substitution rather than addition",
      [
        "Link delocalisation → stability → substitution preference",
        "Explain aromatic stability.",
      ],
    ),
    q1(
      "chem11a-aro-16",
      "advanced",
      "Phenol does not react with NaHCO3 but does react with NaOH. This shows phenol is:",
      mcq(
        [
          "A strong acid",
          "A weaker acid than carbonic acid (H2CO3)",
          "A base",
          "Neutral",
        ],
        1,
      ),
      "A weaker acid than carbonic acid (H2CO3)",
      [
        "Weaker acid than carbonic acid cannot displace CO2 from bicarbonate",
        "Interpret acid strength test.",
      ],
    ),
    bq({
      key: "chem11a-aro-17",
      difficulty: "advanced",
      prompt:
        "Toluene (methylbenzene, C6H5CH3) undergoes nitration more readily than benzene. Explain why, naming the role of the methyl group.",
      answer: text([
        "the methyl group donates electrons by hyperconjugation/inductive effect, activating the ring towards electrophilic attack, so nitration is faster than with benzene",
        "−CH3 is electron-donating so it activates the ring; nitration occurs faster",
      ]),
      finalAnswer:
        "The methyl group donates electrons and activates the ring, so nitration is faster",
      steps: [
        [
          "Identify −CH3 as electron-donating",
          "Analyse substituent effect.",
          "M1",
        ],
        [
          "Activated ring reacts faster with electrophiles",
          "Link to rate.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-aro-18",
      "standard",
      "Which is the correct order of reactivity towards electrophilic substitution?",
      mcq(
        [
          "Benzene > phenol > toluene",
          "Phenol > toluene > benzene",
          "Toluene > benzene > phenol",
          "All react at the same rate",
        ],
        1,
      ),
      "Phenol > toluene > benzene",
      [
        "−OH is strongly activating, −CH3 mildly activating, H is neutral",
        "Compare substituent effects.",
      ],
    ),
    q1(
      "chem11a-aro-19",
      "foundation",
      "Benzene's ring consists of:",
      mcq(
        [
          "Six carbons only",
          "Six carbons each bonded to one hydrogen",
          "Alternating single and triple bonds",
          "A straight chain",
        ],
        1,
      ),
      "Six carbons each bonded to one hydrogen",
      ["C6H6 = ring of six CH units", "Recall benzene structure."],
    ),
    q1(
      "chem11a-aro-20",
      "standard",
      "Bakelite, used for electrical fittings and handles, is made from:",
      mcq(
        [
          "Benzene and chlorine",
          "Phenol and methanal (formaldehyde)",
          "Ethanol and ethanoic acid",
          "Propene polymerisation",
        ],
        1,
      ),
      "Phenol and methanal (formaldehyde)",
      ["Phenol-formaldehyde resin = bakelite", "Link compound to use."],
    ),
    q1(
      "chem11a-aro-21",
      "standard",
      "An electrophile is a species that is:",
      mcq(
        [
          "Electron-rich",
          "Electron-deficient / positively charged",
          "A catalyst always",
          "Always a metal",
        ],
        1,
      ),
      "Electron-deficient / positively charged",
      [
        "Electrophiles seek electrons, attacking the ring",
        "Define electrophile.",
      ],
    ),
    q1(
      "chem11a-aro-22",
      "advanced",
      "Explain why halogenation of benzene requires a halogen carrier such as FeBr3 while alkenes react with Br2 alone.",
      text([
        "benzene's stable delocalised ring is unreactive towards Br2 directly; FeBr3 polarises Br2 to generate the electrophilic Br+ equivalent needed for substitution",
        "FeBr3 generates an electrophile strong enough to attack the stable aromatic ring",
      ]),
      "FeBr3 generates the electrophile needed because benzene's stable ring does not react with Br2 alone",
      [
        "Compare reactivity of benzene vs alkene",
        "Explain halogen carrier role.",
      ],
    ),
    q1(
      "chem11a-aro-23",
      "foundation",
      "TNT explosive is derived from:",
      mcq(
        [
          "Benzene directly",
          "Toluene (methylbenzene)",
          "Phenol",
          "Cyclohexane",
        ],
        1,
      ),
      "Toluene (methylbenzene)",
      ["TNT = trinitrotoluene from toluene", "Recall explosive chemistry."],
    ),
    q1(
      "chem11a-aro-24",
      "advanced",
      "Write the equation for the bromination of benzene with bromine and iron(III) bromide.",
      text([
        "C6H6 + Br2 → C6H5Br + HBr (FeBr3 catalyst)",
        "benzene + bromine → bromobenzene + hydrogen bromide",
      ]),
      "C6H6 + Br2 → C6H5Br + HBr (FeBr3 catalyst)",
      ["Substitution releases HBr", "Write halogenation equation."],
    ),
  ],
});

/* ================================================================== */
/* Sub-strand 3: Applied and Industrial Chemistry                      */
/* ================================================================== */

const redoxTable = table(
  ["Process", "Oxidation", "Reduction", "Cell type"],
  [
    [
      "Galvanic (voltaic)",
      "At anode (−)",
      "At cathode (+)",
      "Chemical → electrical energy",
    ],
    [
      "Electrolytic",
      "At anode (+)",
      "At cathode (−)",
      "Electrical → chemical energy",
    ],
    [
      "Corrosion",
      "Metal loses electrons",
      "Oxygen/water gains electrons",
      "Unwanted galvanic cell",
    ],
  ],
  "Types of electrochemical cells",
);

const industryTable = table(
  ["Process", "Raw materials", "Catalyst/conditions", "Product"],
  [
    [
      "Haber process",
      "N2 + H2",
      "Fe catalyst, ~450 °C, high pressure",
      "Ammonia NH3",
    ],
    ["Contact process", "SO2 + O2", "V2O5, ~450 °C", "SO3 → H2SO4"],
    [
      "Cement manufacture",
      "Limestone + clay",
      "Heated in kiln ~1450 °C",
      "Clinker → cement",
    ],
    [
      "Petroleum refining",
      "Crude oil",
      "Fractional distillation",
      "Fuels and chemicals",
    ],
  ],
  "Major industrial chemical processes",
);

/* ================================================================== */
/* Concept: Electrochemistry                                           */
/* ================================================================== */

const electrochemistry = makeConcept({
  slug: "redox-and-electrochemical-cells",
  title: "Redox reactions and electrochemical cells",
  summary:
    "Assign oxidation numbers, describe redox reactions and explain galvanic cells and electrolysis.",
  lesson: {
    objectives: [
      "Define oxidation and reduction in terms of electrons",
      "Assign oxidation numbers to elements in compounds",
      "Describe the operation of a galvanic cell",
      "Describe electrolysis and its applications",
    ],
    explanation: [
      "Oxidation is loss of electrons (OIL RIG); reduction is gain of electrons. In every redox reaction, the number of electrons lost equals the number gained. Oxidation numbers track electron distribution: elements have 0, monatomic ions have their charge, oxygen is usually −2, hydrogen +1, and the sum of oxidation numbers equals the overall charge.",
      "A galvanic (voltaic) cell converts chemical energy to electrical energy. It has two half-cells: oxidation occurs at the anode (negative in galvanic cells) and reduction at the cathode (positive). Electrons flow through the external circuit from anode to cathode; a salt bridge completes the circuit by allowing ion migration.",
      "The cell potential E°cell = E°cathode − E°anode. A positive E°cell means the reaction is spontaneous. Batteries are galvanic cells: the Daniell cell uses Zn and Cu electrodes; lead-acid car batteries and dry cells power vehicles and devices.",
      "Electrolysis uses electrical energy to drive non-spontaneous reactions. The cell is reversed: the anode is positive and the cathode negative. Applications include extraction of aluminium and sodium by electrolysis of molten salts, electroplating metals, purification of copper and production of chlorine and hydrogen from brine.",
    ],
    keyFacts: [
      {
        title: "OIL RIG",
        statement: "Oxidation Is Loss, Reduction Is Gain of electrons.",
      },
      {
        title: "Galvanic cell",
        statement:
          "Chemical → electrical energy; anode negative, cathode positive.",
      },
      {
        title: "Electrolytic cell",
        statement:
          "Electrical → chemical energy; anode positive, cathode negative.",
      },
      {
        title: "Salt bridge",
        statement: "Completes circuit and prevents charge build-up.",
      },
    ],
    workedExample: {
      problem:
        "In a Daniell cell, Zn → Zn2+ + 2e− at one electrode and Cu2+ + 2e− → Cu at the other. Identify anode, cathode and electron flow.",
      steps: [
        "Zn loses electrons → oxidation → anode.",
        "Cu2+ gains electrons → reduction → cathode.",
        "Electrons flow externally from Zn electrode to Cu electrode.",
      ],
      answer:
        "Zn is the anode, Cu is the cathode; electrons flow from Zn to Cu",
    },
    commonMistakes: [
      "Confusing anode/cathode polarity between galvanic and electrolytic cells",
      "Thinking electrons flow through the salt bridge — only ions move there",
      "Assigning oxidation numbers with wrong signs (O is −2, H is +1)",
      "Forgetting the salt bridge prevents charge imbalance",
    ],
    realLifeLink:
      "Kenyan homes rely on lead-acid car batteries (galvanic cells); the aluminium industry at Mombasa uses electrolysis of alumina; electroplating protects cutlery and taps from corrosion.",
    diagrams: [redoxTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Oxidation",
      statement: "Loss of electrons; oxidation number increases.",
    },
    {
      kind: "definition",
      title: "Reduction",
      statement: "Gain of electrons; oxidation number decreases.",
    },
    {
      kind: "principle",
      title: "Galvanic cell",
      statement:
        "Anode (−): oxidation; cathode (+): reduction; electrons flow anode → cathode externally.",
    },
    {
      kind: "principle",
      title: "Electrolysis",
      statement:
        "Electrical energy drives non-spontaneous redox; anode +, cathode −.",
    },
  ],
  questions: [
    q1(
      "chem11a-elec-01",
      "foundation",
      "Oxidation is defined as:",
      mcq(
        [
          "Gain of electrons",
          "Loss of electrons",
          "Gain of protons",
          "Loss of neutrons",
        ],
        1,
      ),
      "Loss of electrons",
      ["OIL RIG mnemonic", "Recall oxidation definition."],
    ),
    q1(
      "chem11a-elec-02",
      "foundation",
      "The oxidation number of oxygen in most compounds is:",
      mcq(["+2", "−2", "0", "+1"], 1),
      "−2",
      ["Oxygen usually takes 2 electrons", "Recall oxidation number rules."],
    ),
    q1(
      "chem11a-elec-03",
      "foundation",
      "In a galvanic cell, electrons flow through the external circuit from:",
      mcq(
        [
          "Cathode to anode",
          "Anode to cathode",
          "Salt bridge to anode",
          "Cathode to salt bridge",
        ],
        1,
      ),
      "Anode to cathode",
      [
        "Electrons leave the anode (oxidation) and enter the cathode",
        "Recall electron flow.",
      ],
    ),
    q1(
      "chem11a-elec-04",
      "foundation",
      "The salt bridge in a galvanic cell:",
      mcq(
        [
          "Carries electrons between half-cells",
          "Allows ion flow to complete the circuit and prevent charge build-up",
          "Stores electrical energy",
          "Acts as an electrode",
        ],
        1,
      ),
      "Allows ion flow to complete the circuit and prevent charge build-up",
      ["Ions migrate, not electrons", "Recall salt bridge function."],
    ),
    q1(
      "chem11a-elec-05",
      "foundation",
      "In electrolysis, the anode is:",
      mcq(["Negative", "Positive", "Neutral", "Uncharged"], 1),
      "Positive",
      [
        "Electrolytic cells are driven by external power",
        "Recall electrode polarity.",
      ],
    ),
    q1(
      "chem11a-elec-06",
      "foundation",
      "The oxidation number of an element in its free state is:",
      mcq(["+1", "−1", "0", "+2"], 2),
      "0",
      ["Elements have zero oxidation number", "Recall oxidation rules."],
    ),
    q1(
      "chem11a-elec-07",
      "standard",
      "In the reaction Zn + Cu2+ → Zn2+ + Cu, Zn is:",
      mcq(
        [
          "Reduced — gains electrons",
          "Oxidised — loses electrons",
          "A catalyst",
          "Unchanged",
        ],
        1,
      ),
      "Oxidised — loses electrons",
      ["Zn → Zn2+ loses 2 electrons", "Identify redox change."],
    ),
    q1(
      "chem11a-elec-08",
      "standard",
      "The oxidation number of sulfur in H2SO4 is:",
      num(6),
      "+6",
      ["2(+1) + S + 4(−2) = 0 → S = +6", "Solve oxidation number."],
    ),
    q1(
      "chem11a-elec-09",
      "standard",
      "A galvanic cell produces:",
      mcq(
        [
          "Heat only",
          "Electrical energy from spontaneous chemical change",
          "Chemical energy from electricity",
          "Light only",
        ],
        1,
      ),
      "Electrical energy from spontaneous chemical change",
      ["Galvanic = chemical → electrical", "Recall cell function."],
    ),
    q1(
      "chem11a-elec-10",
      "standard",
      "In a galvanic cell, reduction occurs at the:",
      mcq(["Anode", "Cathode", "Salt bridge", "External wire"], 1),
      "Cathode",
      ["Cathode = reduction in both cell types", "Recall electrode functions."],
    ),
    q1(
      "chem11a-elec-11",
      "foundation",
      "Lead-acid car batteries are examples of:",
      mcq(
        [
          "Electrolytic cells",
          "Galvanic cells",
          "Fuel cells only",
          "Electroplating cells",
        ],
        1,
      ),
      "Galvanic cells",
      ["Batteries convert chemical to electrical energy", "Classify the cell."],
    ),
    bq({
      key: "chem11a-elec-12",
      difficulty: "standard",
      prompt: "Assign oxidation numbers to each element in KMnO4.",
      answer: text([
        "K = +1, Mn = +7, O = −2",
        "potassium +1, manganese +7, oxygen −2",
      ]),
      finalAnswer: "K = +1, Mn = +7, O = −2",
      steps: [
        [
          "K = +1 (Group 1), O = −2 each",
          "Apply oxidation number rules.",
          "M1",
        ],
        ["+1 + Mn + 4(−2) = 0 → Mn = +7", "Solve for Mn.", "A1"],
      ],
    }),
    q1(
      "chem11a-elec-13",
      "standard",
      "Electrolysis of molten sodium chloride produces:",
      mcq(
        ["NaOH and Cl2", "Na metal and Cl2 gas", "NaCl solution", "O2 and H2"],
        1,
      ),
      "Na metal and Cl2 gas",
      ["Molten salt electrolysis gives elements", "Recall products."],
    ),
    q1(
      "chem11a-elec-14",
      "standard",
      "The purpose of electroplating is to:",
      mcq(
        [
          "Increase weight only",
          "Coat a metal object with a thin layer of another metal for protection or decoration",
          "Produce electricity",
          "Clean the object",
        ],
        1,
      ),
      "Coat a metal object with a thin layer of another metal for protection or decoration",
      ["Electroplating deposits metal ions", "Recall application."],
    ),
    q1(
      "chem11a-elec-15",
      "advanced",
      "Explain why a salt bridge is needed in a galvanic cell and what happens without it.",
      text([
        "the salt bridge allows ions to migrate between half-cells, completing the circuit and preventing charge build-up that would stop electron flow; without it the cell stops working quickly",
        "ions must flow to balance charge; without the bridge charge accumulates and current stops",
      ]),
      "The salt bridge lets ions migrate to balance charge and complete the circuit; without it charge build-up stops the current",
      [
        "Charge balance and circuit completion",
        "Explain salt bridge necessity.",
      ],
    ),
    bq({
      key: "chem11a-elec-16",
      difficulty: "advanced",
      prompt:
        "Write the half-equations for the Daniell cell and state which species is oxidised and which is reduced.",
      answer: text([
        "Zn → Zn2+ + 2e− (oxidation, anode); Cu2+ + 2e− → Cu (reduction, cathode)",
        "zinc loses electrons, copper ions gain electrons",
      ]),
      finalAnswer:
        "Zn → Zn2+ + 2e− (oxidised at anode); Cu2+ + 2e− → Cu (reduced at cathode)",
      steps: [
        [
          "Zn loses electrons → oxidation half-equation",
          "Write oxidation half-equation.",
          "M1",
        ],
        [
          "Cu2+ gains electrons → reduction half-equation; identify electrodes",
          "Write reduction and label.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-elec-17",
      "foundation",
      "The oxidation number of chlorine in Cl2 is 0, but in NaCl it is:",
      num(-1),
      "−1",
      ["Cl gains one electron from Na", "Determine ion charge."],
    ),
    q1(
      "chem11a-elec-18",
      "advanced",
      "In electrolysis of aqueous sodium chloride (brine), the products at the cathode and anode are respectively:",
      mcq(["Cl2 and H2", "H2 and Cl2", "Na and O2", "O2 and Cl2"], 1),
      "H2 and Cl2",
      [
        "H+ reduced to H2 at cathode; Cl− oxidised to Cl2 at anode",
        "Recall brine electrolysis.",
      ],
    ),
    q1(
      "chem11a-elec-19",
      "foundation",
      "Corrosion of iron is essentially:",
      mcq(
        [
          "A galvanic reaction between iron and its environment",
          "A nuclear reaction",
          "Simple evaporation",
          "Physical weathering only",
        ],
        0,
      ),
      "A galvanic reaction between iron and its environment",
      ["Rusting = electrochemical oxidation", "Link corrosion to redox."],
    ),
    q1(
      "chem11a-elec-20",
      "foundation",
      "Aluminium is extracted industrially by electrolysis of:",
      mcq(
        [
          "Aluminium oxide dissolved in water",
          "Molten aluminium oxide (alumina) in cryolite",
          "Aluminium chloride solution",
          "Bauxite ore directly",
        ],
        1,
      ),
      "Molten aluminium oxide (alumina) in cryolite",
      [
        "Molten alumina conducts; cryolite lowers melting point",
        "Recall Hall–Héroult process.",
      ],
    ),
    bq({
      key: "chem11a-elec-21",
      difficulty: "advanced",
      prompt:
        "State two differences between a galvanic cell and an electrolytic cell.",
      answer: text([
        "galvanic converts chemical to electrical energy while electrolytic converts electrical to chemical energy; in galvanic the anode is negative and cathode positive, reversed in electrolytic",
        "energy conversion direction and electrode polarity are reversed",
      ]),
      finalAnswer:
        "Energy conversion direction is reversed and electrode polarities are opposite",
      steps: [
        [
          "Compare energy conversion: chemical→electrical vs electrical→chemical",
          "Contrast energy flow.",
          "M1",
        ],
        [
          "Compare polarity: galvanic anode −/cathode +; electrolytic anode +/cathode −",
          "Contrast electrode signs.",
          "A1",
        ],
      ],
      notes: ["Award 1 mark per valid difference, max 2."],
    }),
    q1(
      "chem11a-elec-22",
      "standard",
      "The oxidation number of nitrogen in NH3 is:",
      num(-3),
      "−3",
      ["N + 3(+1) = 0 → N = −3", "Solve oxidation number."],
    ),
    q1(
      "chem11a-elec-23",
      "advanced",
      "Why must the electrolyte in an electrolytic cell conduct electricity?",
      text([
        "the electrolyte must contain mobile ions so charge can be carried between electrodes; without conduction the circuit is incomplete and electrolysis cannot occur",
        "mobile ions carry current through the electrolyte between electrodes",
      ]),
      "The electrolyte must provide mobile ions to carry charge between electrodes",
      ["Ions complete the circuit", "Explain electrolyte role."],
    ),
    q1(
      "chem11a-elec-24",
      "foundation",
      "In the reaction 2Mg + O2 → 2MgO, magnesium is:",
      mcq(
        ["Reduced", "Oxidised", "A catalyst", "Neither oxidised nor reduced"],
        1,
      ),
      "Oxidised",
      ["Mg → Mg2+ loses electrons", "Identify oxidation."],
    ),
  ],
});

/* ================================================================== */
/* Concept: Industrial chemistry                                        */
/* ================================================================== */

const industrial = makeConcept({
  slug: "industrial-processes-and-fertilisers",
  title: "Industrial processes and fertilisers",
  summary:
    "Describe the Haber and Contact processes, manufacture of cement, petroleum refining and fertiliser chemistry.",
  lesson: {
    objectives: [
      "Describe the Haber process conditions and catalyst",
      "Describe the Contact process for sulfuric acid",
      "Explain cement manufacture from limestone and clay",
      "Describe petroleum refining and fertiliser composition",
    ],
    explanation: [
      "The Haber process fixes atmospheric nitrogen: N2 + 3H2 ⇌ 2NH3. It uses an iron catalyst at about 450 °C and high pressure (200–300 atm). These conditions balance yield (favoured by low temperature and high pressure) against rate (favoured by high temperature). The ammonia is used to make fertilisers such as ammonium nitrate and urea.",
      "The Contact process manufactures sulfuric acid: 2SO2 + O2 ⇌ 2SO3 using V2O5 catalyst at ~450 °C. SO3 is absorbed in concentrated H2SO4 to form oleum, then diluted to give H2SO4 — the most important industrial chemical, used in fertiliser production, metal pickling and car batteries.",
      "Cement is made by heating limestone (CaCO3) with clay in a rotary kiln at ~1450 °C. CaCO3 decomposes to CaO (quicklime), which reacts with silica and alumina in clay to form clinker. Clinker is ground with gypsum to produce Portland cement used in concrete and mortar.",
      "Crude oil is separated by fractional distillation into fractions by boiling point: refinery gases, petrol, kerosene, diesel, lubricating oil and bitumen. Fertilisers supply N, P and K — nitrogen for leaf growth, phosphorus for roots and potassium for general health — often as NPK blends like 17:17:17.",
    ],
    keyFacts: [
      {
        title: "Haber process",
        statement: "N2 + 3H2 ⇌ 2NH3; Fe catalyst, ~450 °C, high pressure.",
      },
      {
        title: "Contact process",
        statement: "SO2 → SO3 (V2O5) → H2SO4.",
      },
      {
        title: "Cement",
        statement: "Limestone + clay heated ~1450 °C → clinker + gypsum.",
      },
      {
        title: "NPK fertilisers",
        statement: "Nitrogen, phosphorus and potassium for plant growth.",
      },
    ],
    workedExample: {
      problem:
        "Why does the Haber process use a catalyst and moderate temperature rather than very low temperature for maximum yield?",
      steps: [
        "Low temperature favours yield (exothermic reaction) but makes the rate too slow.",
        "The iron catalyst lets a moderate temperature give an acceptable rate.",
      ],
      answer:
        "Catalyst allows practical rate at moderate temperature, balancing rate and yield",
    },
    commonMistakes: [
      "Thinking high pressure and low temperature are always used — rate matters too",
      "Confusing quicklime (CaO) with slaked lime (Ca(OH)2)",
      "Forgetting crude oil fractions are separated by boiling point",
      "Thinking all fertilisers contain only nitrogen",
    ],
    realLifeLink:
      "Kenya's tea and coffee estates use NPK fertilisers; Athi River Mining and Bamburi Cement supply construction; oil marketing companies sell petrol fractions refined at Mombasa.",
    diagrams: [industryTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Haber conditions",
      statement:
        "Exothermic equilibrium: compromise temperature ~450 °C, high pressure, Fe catalyst.",
    },
    {
      kind: "principle",
      title: "Contact process",
      statement: "SO2 oxidised to SO3 over V2O5, then absorbed to make H2SO4.",
    },
    {
      kind: "definition",
      title: "Fractional distillation",
      statement: "Separates crude oil fractions by boiling point.",
    },
    {
      kind: "definition",
      title: "NPK fertiliser",
      statement: "Blend supplying nitrogen, phosphorus and potassium.",
    },
  ],
  questions: [
    q1(
      "chem11a-ind-01",
      "foundation",
      "The Haber process produces:",
      mcq(["Sulfuric acid", "Ammonia", "Cement", "Petrol"], 1),
      "Ammonia",
      ["N2 + 3H2 → 2NH3", "Recall Haber product."],
    ),
    q1(
      "chem11a-ind-02",
      "foundation",
      "The catalyst used in the Haber process is:",
      mcq(["V2O5", "Iron (Fe)", "Platinum", "Nickel"], 1),
      "Iron (Fe)",
      ["Finely divided iron with promoters", "Recall catalyst."],
    ),
    q1(
      "chem11a-ind-03",
      "foundation",
      "The Contact process manufactures:",
      mcq(["Ammonia", "Sulfuric acid", "Nitric acid", "Hydrochloric acid"], 1),
      "Sulfuric acid",
      ["SO2 → SO3 → H2SO4", "Recall product."],
    ),
    q1(
      "chem11a-ind-04",
      "foundation",
      "The catalyst in the Contact process is:",
      mcq(["Iron", "V2O5 (vanadium(V) oxide)", "Nickel", "Platinum"], 1),
      "V2O5 (vanadium(V) oxide)",
      ["V2O5 oxidises SO2 to SO3", "Recall catalyst."],
    ),
    q1(
      "chem11a-ind-05",
      "foundation",
      "Cement is manufactured from:",
      mcq(
        [
          "Sand and salt",
          "Limestone and clay",
          "Iron ore and coke",
          "Crude oil",
        ],
        1,
      ),
      "Limestone and clay",
      ["CaCO3 + clay heated in kiln", "Recall raw materials."],
    ),
    q1(
      "chem11a-ind-06",
      "foundation",
      "NPK fertiliser contains:",
      mcq(
        [
          "Only nitrogen",
          "Nitrogen, phosphorus and potassium",
          "Only potassium",
          "Calcium and magnesium",
        ],
        1,
      ),
      "Nitrogen, phosphorus and potassium",
      ["NPK = three essential nutrients", "Recall fertiliser composition."],
    ),
    q1(
      "chem11a-ind-07",
      "standard",
      "The Haber process equation is:",
      mcq(
        [
          "N2 + O2 → 2NO",
          "N2 + 3H2 ⇌ 2NH3",
          "2NH3 → N2 + 3H2",
          "N2 + H2O → NH4OH",
        ],
        1,
      ),
      "N2 + 3H2 ⇌ 2NH3",
      ["Nitrogen fixation reaction", "Recall equation."],
    ),
    q1(
      "chem11a-ind-08",
      "standard",
      "The Haber process operates at about:",
      mcq(
        [
          "100 °C and 1 atm",
          "450 °C and high pressure",
          "1000 °C and low pressure",
          "Room temperature",
        ],
        1,
      ),
      "450 °C and high pressure",
      ["Compromise conditions for rate and yield", "Recall conditions."],
    ),
    q1(
      "chem11a-ind-09",
      "standard",
      "In the Contact process, SO2 is oxidised to:",
      mcq(["SO", "SO3", "H2SO3", "H2S"], 1),
      "SO3",
      ["2SO2 + O2 → 2SO3", "Recall oxidation product."],
    ),
    q1(
      "chem11a-ind-10",
      "standard",
      "SO3 is converted to sulfuric acid by absorption in:",
      mcq(
        [
          "Water directly",
          "Concentrated H2SO4 (forming oleum)",
          "NaOH",
          "Ethanol",
        ],
        1,
      ),
      "Concentrated H2SO4 (forming oleum)",
      ["Direct water absorption is too violent", "Recall acid manufacture."],
    ),
    q1(
      "chem11a-ind-11",
      "standard",
      "Crude oil is separated into fractions by:",
      mcq(
        [
          "Filtration",
          "Fractional distillation",
          "Evaporation only",
          "Chromatography",
        ],
        1,
      ),
      "Fractional distillation",
      [
        "Boiling point differences separate fractions",
        "Recall refining method.",
      ],
    ),
    bq({
      key: "chem11a-ind-12",
      difficulty: "standard",
      prompt:
        "List the fractions obtained from fractional distillation of crude oil in order from lowest to highest boiling point.",
      answer: text([
        "refinery gases, petrol, kerosene, diesel, lubricating oil, bitumen",
        "gasoline/petrol, kerosene, diesel, fuel oil, lubricating oil, bitumen",
      ]),
      finalAnswer:
        "Refinery gases → petrol → kerosene → diesel → lubricating oil → bitumen",
      steps: [
        [
          "Lower boiling fractions collect first at top of column",
          "Order by boiling point.",
          "M1",
        ],
        [
          "Heavier fractions (lubricating oil, bitumen) collect at bottom",
          "Complete the sequence.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-ind-13",
      "standard",
      "In cement manufacture, limestone decomposes on heating to give:",
      mcq(["Ca(OH)2", "CaO (quicklime) + CO2", "CaCO3 unchanged", "CaSO4"], 1),
      "CaO (quicklime) + CO2",
      ["CaCO3 → CaO + CO2 at ~900 °C", "Recall decomposition."],
    ),
    q1(
      "chem11a-ind-14",
      "standard",
      "Nitrogen in fertilisers is important for plants because it:",
      mcq(
        [
          "Only helps flowers bloom",
          "Is needed for protein and chlorophyll formation / leaf growth",
          "Replaces water",
          "Kills pests",
        ],
        1,
      ),
      "Is needed for protein and chlorophyll formation / leaf growth",
      ["N is essential for growth", "Explain fertiliser role."],
    ),
    q1(
      "chem11a-ind-15",
      "advanced",
      "Explain the compromise conditions in the Haber process in terms of Le Chatelier's principle and reaction rate.",
      text([
        "the reaction is exothermic so low temperature favours yield but slows the rate; high pressure favours fewer gas moles; a moderate temperature ~450 °C with an iron catalyst gives an acceptable rate while keeping reasonable yield",
        "moderate temperature balances yield (low T favoured) against rate (high T favoured); catalyst speeds it up",
      ]),
      "Moderate temperature and iron catalyst balance equilibrium yield against reaction rate",
      ["Yield vs rate trade-off", "Apply equilibrium + kinetics."],
    ),
    bq({
      key: "chem11a-ind-16",
      difficulty: "advanced",
      prompt:
        "Describe the stages in the manufacture of Portland cement, naming the raw materials and the role of gypsum.",
      answer: text([
        "limestone and clay are heated in a rotary kiln at ~1450 °C to form clinker; clinker is ground with gypsum (CaSO4·2H2O) to control setting time and produce cement",
        "heat limestone + clay → clinker, then grind with gypsum",
      ]),
      finalAnswer:
        "Limestone + clay heated to clinker, then ground with gypsum to make Portland cement",
      steps: [
        [
          "Raw materials limestone (CaCO3) and clay are mixed and heated in a kiln",
          "Describe kiln stage.",
          "M1",
        ],
        [
          "Clinker is ground with gypsum to control setting and produce cement",
          "Describe finishing stage.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-ind-17",
      "advanced",
      "Why is direct absorption of SO3 in water avoided in the Contact process?",
      mcq(
        [
          "Water is too expensive",
          "The reaction is violently exothermic and produces an acid mist; oleum is formed instead then diluted",
          "SO3 does not dissolve in water",
          "It would produce SO2 again",
        ],
        1,
      ),
      "The reaction is violently exothermic and produces an acid mist; oleum is formed instead then diluted",
      ["Practical absorption issue", "Recall process detail."],
    ),
    q1(
      "chem11a-ind-18",
      "advanced",
      "The equation 2SO2 + O2 ⇌ 2SO3 in the Contact process is:",
      mcq(
        [
          "Endothermic",
          "Exothermic and favoured by low temperature and high pressure",
          "Not affected by pressure",
          "A decomposition",
        ],
        1,
      ),
      "Exothermic and favoured by low temperature and high pressure",
      ["3 gas moles → 2; exothermic forward", "Apply Le Chatelier."],
    ),
    q1(
      "chem11a-ind-19",
      "foundation",
      "Which fraction of crude oil is used as fuel for jet aircraft?",
      mcq(["Bitumen", "Kerosene", "Petrol", "Lubricating oil"], 1),
      "Kerosene",
      ["Kerosene = jet fuel fraction", "Link fraction to use."],
    ),
    q1(
      "chem11a-ind-20",
      "standard",
      "Ammonia from the Haber process is used mainly to manufacture:",
      mcq(
        [
          "Sulfuric acid",
          "Nitrogenous fertilisers like ammonium nitrate and urea",
          "Cement",
          "Petrol",
        ],
        1,
      ),
      "Nitrogenous fertilisers like ammonium nitrate and urea",
      ["NH3 → fertiliser industry", "Recall ammonia uses."],
    ),
    bq({
      key: "chem11a-ind-21",
      difficulty: "standard",
      prompt:
        "Explain why the Haber process uses high pressure, referring to the mole ratio of gaseous species.",
      answer: text([
        "N2 + 3H2 ⇌ 2NH3 has 4 moles of gas on the left and 2 on the right; high pressure shifts equilibrium towards fewer gas moles (ammonia), increasing yield",
        "high pressure favours the side with fewer gas molecules — ammonia",
      ]),
      finalAnswer:
        "4 gas moles → 2; high pressure shifts equilibrium towards NH3",
      steps: [
        ["Count gas moles: 4 left, 2 right", "Apply pressure rule.", "M1"],
        [
          "High pressure shifts towards ammonia",
          "State effect on yield.",
          "A1",
        ],
      ],
    }),
    q1(
      "chem11a-ind-22",
      "standard",
      "The three essential plant nutrients supplied by fertilisers are:",
      mcq(["N, P, K", "N, Na, K", "P, K, Ca", "N, P, Na"], 0),
      "N, P, K",
      ["Nitrogen, phosphorus, potassium", "Recall NPK."],
    ),
    q1(
      "chem11a-ind-23",
      "advanced",
      "Sulfuric acid is called the 'king of chemicals' mainly because:",
      mcq(
        [
          "It is the strongest acid",
          "It is used in so many industrial processes including fertilisers, metal treatment and batteries",
          "It is cheapest to make",
          "It occurs naturally in large amounts",
        ],
        1,
      ),
      "It is used in so many industrial processes including fertilisers, metal treatment and batteries",
      ["Versatility of H2SO4 uses", "Justify the title."],
    ),
    q1(
      "chem11a-ind-24",
      "standard",
      "Quicklime (CaO) is produced industrially by heating:",
      mcq(["Ca(OH)2", "CaCO3 (limestone)", "CaSO4", "CaCl2"], 1),
      "CaCO3 (limestone)",
      ["Thermal decomposition of limestone", "Recall lime production."],
    ),
  ],
});

/* ================================================================== */
/* Strand export                                                       */
/* ================================================================== */

export const chemistry11ExpandA: StrandSeed = {
  slug: "chemistry-advanced",
  title: "Advanced Chemistry",
  subStrands: [
    {
      slug: "physical-chemistry-ii",
      title: "Physical Chemistry II",
      description:
        "Extend physical chemistry to thermochemistry, Hess's law, reaction kinetics and catalysis.",
      concepts: [thermochemistry, kinetics],
    },
    {
      slug: "organic-chemistry-ii",
      title: "Organic Chemistry II",
      description:
        "Cover oxygen-containing functional groups and aromatic compounds beyond the introductory hydrocarbon strand.",
      concepts: [oxygenCompounds, aromatic],
    },
    {
      slug: "applied-industrial-chemistry",
      title: "Applied and Industrial Chemistry",
      description:
        "Apply redox and electrochemistry to cells, and study major industrial processes and fertilisers.",
      concepts: [electrochemistry, industrial],
    },
  ],
};
