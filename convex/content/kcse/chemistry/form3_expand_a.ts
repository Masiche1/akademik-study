import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Chemistry — expansion A.
 * Covers: chemical equilibrium (dynamic equilibrium, Le Chatelier, Kc/Kp),
 * acid-base equilibria and pH calculations, solubility product and salt
 * hydrolysis, deeper thermodynamics (formation enthalpy, bond energies,
 * entropy and spontaneity), electrochemistry (electrode potentials, cells,
 * corrosion) and organic chemistry deeper (alkene reactions, alcohols,
 * esterification and polymerisation). */

/* ------------------------------------------------------------------ */
/* Chemical equilibrium                                                 */
/* ------------------------------------------------------------------ */

const chemicalEquilibrium = makeConcept({
  slug: "chemical-equilibrium",
  title: "Chemical equilibrium",
  summary:
    "Understand dynamic equilibrium, apply Le Chatelier's principle and use the equilibrium constant Kc/Kp.",
  lesson: {
    objectives: [
      "Define dynamic equilibrium and reversible reactions",
      "Apply Le Chatelier's principle to predict equilibrium shifts",
      "Write Kc and Kp expressions and interpret the equilibrium constant",
      "Describe industrial applications such as the Haber and Contact processes",
    ],
    explanation: [
      "A reversible reaction is written with a double arrow: N2 + 3H2 <=> 2NH3. When the forward and reverse reactions occur at the same rate, the system is in dynamic equilibrium — concentrations of all species stay constant, but particles are still reacting. Equilibrium is only reached in a closed system.",
      "Le Chatelier's principle states that if a system at equilibrium is disturbed, it shifts to oppose the change. Increasing the concentration of a reactant shifts equilibrium forward; removing a product shifts it forward too. For a gas reaction, increasing pressure shifts equilibrium towards the side with fewer gas moles. Increasing temperature shifts equilibrium in the endothermic direction; a catalyst speeds both directions equally and does not change the position of equilibrium.",
      "The equilibrium constant Kc is written as product concentrations over reactant concentrations, each raised to the power of its coefficient in the balanced equation. For N2 + 3H2 <=> 2NH3: Kc = [NH3]^2 / ([N2][H2]^3). Kp is the same using partial pressures for gases. Kc depends only on temperature — a large Kc means products are favoured, a small Kc means reactants are favoured.",
    ],
    keyFacts: [
      {
        title: "Dynamic equilibrium",
        statement:
          "Forward and reverse reaction rates are equal; concentrations stay constant.",
      },
      {
        title: "Le Chatelier's principle",
        statement:
          "A system at equilibrium shifts to oppose any imposed change.",
      },
      {
        title: "Kc expression",
        statement: "Kc = [products]^coeffs / [reactants]^coeffs.",
      },
      {
        title: "Factors affecting position",
        statement:
          "Concentration, pressure (gases) and temperature shift equilibrium; catalysts do not.",
      },
    ],
    workedExample: {
      problem:
        "For N2 + 3H2 <=> 2NH3, predict the effect of increasing the pressure on the yield of ammonia.",
      steps: [
        "4 moles of gas on the left, 2 moles on the right.",
        "Higher pressure favours the side with fewer gas moles.",
        "Equilibrium shifts right, increasing NH3 yield.",
      ],
      answer:
        "Yield of NH3 increases because the forward reaction reduces the number of gas moles.",
    },
    commonMistakes: [
      "Thinking equilibrium means the reaction has stopped — it is dynamic",
      "Believing a catalyst shifts the equilibrium position — it only speeds both directions",
      "Writing Kc with coefficients as subscripts instead of powers",
      "Forgetting that pressure only affects equilibria involving gases",
    ],
    realLifeLink:
      "The Haber process makes fertiliser ammonia and the Contact process makes sulphuric acid — both are industrial equilibria tuned by temperature, pressure and catalysts.",
  },
  principles: [
    {
      kind: "definition",
      title: "Dynamic equilibrium",
      statement:
        "The state where forward and reverse reaction rates are equal and concentrations remain constant.",
    },
    {
      kind: "law",
      title: "Le Chatelier's principle",
      statement:
        "When a system at equilibrium is disturbed, it shifts to oppose the change.",
    },
    {
      kind: "formula",
      title: "Equilibrium constant",
      statement:
        "Kc = product of product concentrations (to powers) / product of reactant concentrations (to powers).",
    },
  ],
  questions: [
    q1(
      "kcchem3-a-equil-01",
      "foundation",
      "What is meant by dynamic equilibrium?",
      text([
        "forward and reverse reaction rates are equal and concentrations stay constant",
        "a state where both reactions continue at the same rate",
      ]),
      "A state where the forward and reverse reactions occur at the same rate, so concentrations remain constant.",
      ["Rates equal = dynamic equilibrium."],
    ),
    q1(
      "kcchem3-a-equil-02",
      "foundation",
      "State Le Chatelier's principle.",
      text([
        "a system at equilibrium shifts to oppose any change imposed on it",
        "equilibrium shifts to counteract the disturbance",
      ]),
      "If a system at equilibrium is disturbed, it shifts in a direction that opposes the change.",
      ["Recall the principle."],
    ),
    q1(
      "kcchem3-a-equil-03",
      "foundation",
      "In N2 + 3H2 <=> 2NH3, what is the effect of increasing the pressure on the position of equilibrium?",
      mcq(
        [
          "Shifts left, more N2 and H2",
          "Shifts right, more NH3",
          "No change",
          "Stops the reaction",
        ],
        1,
      ),
      "Shifts right — fewer gas moles on the product side (2 vs 4).",
      ["Higher pressure favours fewer gas moles."],
    ),
    q1(
      "kcchem3-a-equil-04",
      "foundation",
      "What effect does a catalyst have on the position of equilibrium?",
      mcq(
        [
          "Shifts equilibrium forward",
          "Shifts equilibrium backward",
          "No effect on position — speeds both directions equally",
          "Stops the reverse reaction",
        ],
        2,
      ),
      "No effect on position — it speeds up both forward and reverse rates equally.",
      ["Catalysts change rate, not position."],
    ),
    q1(
      "kcchem3-a-equil-05",
      "standard",
      "For an exothermic equilibrium, what happens to the position of equilibrium when temperature is increased?",
      text([
        "shifts left towards reactants because heat is absorbed",
        "shifts to the endothermic (reverse) direction",
      ]),
      "It shifts towards the reactants (left), because the reverse endothermic direction is favoured at higher temperature.",
      ["Higher T favours the endothermic direction."],
    ),
    q1(
      "kcchem3-a-equil-06",
      "standard",
      "Write the Kc expression for N2 + 3H2 <=> 2NH3.",
      text(["[NH3]^2 / ([N2][H2]^3)", "Kc = [NH3]^2 / ([N2] x [H2]^3)"]),
      "Kc = [NH3]^2 / ([N2][H2]^3).",
      ["Products over reactants, each to the power of its coefficient."],
    ),
    q1(
      "kcchem3-a-equil-07",
      "standard",
      "On what single factor does the value of the equilibrium constant depend?",
      text(["temperature", "temperature only"]),
      "Temperature — Kc changes only when temperature changes.",
      ["Kc is temperature-dependent only."],
    ),
    q1(
      "kcchem3-a-equil-08",
      "standard",
      "A reaction has Kc = 10^5. What does this suggest about the position of equilibrium?",
      mcq(
        [
          "Reactants are favoured",
          "Products are favoured",
          "Equal amounts of reactants and products",
          "The reaction does not occur",
        ],
        1,
      ),
      "Products are favoured — a large Kc means the equilibrium lies to the right.",
      ["Large Kc = products favoured."],
    ),
    q1(
      "kcchem3-a-equil-09",
      "standard",
      "An inert gas is added to a gaseous equilibrium at constant volume. What is the effect on the position of equilibrium?",
      text([
        "no effect — inert gas does not change concentrations or partial pressures",
        "no change",
      ]),
      "No effect — at constant volume the inert gas does not change the concentrations or partial pressures of the reacting species.",
      ["Inert gas at constant V has no effect."],
    ),
    q1(
      "kcchem3-a-equil-10",
      "standard",
      "State the conditions used in the Contact process for manufacturing sulphuric acid.",
      text([
        "about 450 C, a few atmospheres pressure, vanadium(V) oxide catalyst",
        "V2O5 catalyst, 450 C, moderate pressure",
      ]),
      "About 450 C, a few atmospheres of pressure and vanadium(V) oxide (V2O5) catalyst for 2SO2 + O2 <=> 2SO3.",
      ["Recall Contact process conditions."],
    ),
    q1(
      "kcchem3-a-equil-11",
      "foundation",
      "What are the raw materials and the balanced equation for the Haber process?",
      text([
        "nitrogen and hydrogen; N2 + 3H2 <=> 2NH3",
        "N2 and H2 give ammonia",
      ]),
      "Nitrogen (from air) and hydrogen: N2 + 3H2 <=> 2NH3.",
      ["Haber makes ammonia from N2 and H2."],
    ),
    q1(
      "kcchem3-a-equil-12",
      "advanced",
      "Explain why a high pressure is used in the Haber process even though it is expensive to maintain.",
      text([
        "the forward reaction reduces gas moles from 4 to 2, so high pressure shifts equilibrium towards NH3 and increases yield",
        "pressure favours fewer gas moles — higher NH3 yield",
      ]),
      "The forward reaction reduces the number of gas moles (4 to 2), so high pressure shifts equilibrium towards NH3 and gives a better yield despite the cost.",
      ["Le Chatelier: fewer gas moles on product side."],
    ),
    q1(
      "kcchem3-a-equil-13",
      "advanced",
      "The Haber process runs at about 450 C even though the reaction is exothermic. Explain this choice of temperature.",
      text([
        "a compromise — low temperature would give high yield but too slow a rate; 450 C gives acceptable rate and yield",
        "rate-yield compromise temperature",
      ]),
      "Lower temperature would give a higher equilibrium yield (exothermic reaction) but the rate would be too slow; 450 C is a compromise giving a reasonable rate and yield.",
      ["Temperature balances rate against yield."],
    ),
    q1(
      "kcchem3-a-equil-14",
      "advanced",
      "Write the Kp expression for 2SO2 + O2 <=> 2SO3.",
      text(["Kp = pSO3^2 / (pSO2^2 x pO2)", "Kp = (pSO3)^2 / ((pSO2)^2 pO2)"]),
      "Kp = pSO3^2 / (pSO2^2 x pO2) — partial pressures used instead of concentrations.",
      ["Kp uses partial pressures for gaseous species."],
    ),
    q1(
      "kcchem3-a-equil-15",
      "foundation",
      "What does the double arrow <=> in a chemical equation indicate?",
      mcq(
        [
          "The reaction goes only forward",
          "The reaction is reversible and reaches equilibrium",
          "Two separate reactions",
          "The reaction cannot occur",
        ],
        1,
      ),
      "The reaction is reversible — it proceeds in both directions.",
      ["<=> denotes reversibility."],
    ),
    q1(
      "kcchem3-a-equil-16",
      "standard",
      "Describe the steps of the Ostwald process for manufacturing nitric acid.",
      text([
        "ammonia is oxidised to NO, NO oxidised to NO2, NO2 absorbed in water to form HNO3",
        "NH3 -> NO -> NO2 -> HNO3",
      ]),
      "Ammonia is oxidised over a platinum catalyst to NO, which is further oxidised to NO2; NO2 is absorbed in water to form nitric acid (with some NO re-oxidised).",
      ["NH3 -> NO -> NO2 -> HNO3."],
    ),
    q1(
      "kcchem3-a-equil-17",
      "foundation",
      "If the concentration of a reactant in an equilibrium mixture is increased, which way does the equilibrium shift?",
      text([
        "towards the products — to use up the added reactant",
        "forward direction",
      ]),
      "It shifts towards the products to consume the added reactant.",
      ["Le Chatelier: shift opposes the change."],
    ),
    q1(
      "kcchem3-a-equil-18",
      "foundation",
      "Which of these is a good example of a dynamic equilibrium in a closed system?",
      mcq(
        [
          "Burning of magnesium ribbon",
          "Evaporation and condensation of water in a sealed flask",
          "Rusting of an iron nail in air",
          "Neutralisation of acid and alkali",
        ],
        1,
      ),
      "Water evaporating and condensing in a sealed flask — both processes continue at equal rates.",
      ["Physical equilibrium example."],
    ),
    q1(
      "kcchem3-a-equil-19",
      "advanced",
      "Reaction X has Kc = 10^-3 and reaction Y has Kc = 10^4. Compare the position of equilibrium of the two reactions.",
      text([
        "Y lies far to the right (products favoured); X lies far to the left (reactants favoured)",
        "Y products favoured; X reactants favoured",
      ]),
      "Y (Kc = 10^4, large) lies far to the right with products favoured; X (Kc = 10^-3, small) lies far to the left with reactants favoured.",
      ["Magnitude of Kc shows which side is favoured."],
    ),
    q1(
      "kcchem3-a-equil-20",
      "standard",
      "Why is the Haber process carried out in a sealed reactor?",
      text([
        "to keep the system closed so equilibrium can be established and maintained",
        "equilibrium needs a closed system",
      ]),
      "Equilibrium can only be established in a closed system; sealing the reactor prevents gases escaping so the equilibrium mixture is maintained.",
      ["Closed system requirement."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Thermodynamics (deeper)                                              */
/* ------------------------------------------------------------------ */

const thermodynamicsDeep = makeConcept({
  slug: "thermodynamics-deeper",
  title: "Thermodynamics deeper",
  summary:
    "Apply Hess's law, bond energies, formation enthalpy and entropy to calculate enthalpy changes and predict spontaneity.",
  lesson: {
    objectives: [
      "Define standard enthalpy of formation and combustion",
      "Calculate enthalpy changes from formation enthalpies",
      "Use bond energies to estimate enthalpy changes",
      "Relate entropy and Gibbs free energy to spontaneity",
    ],
    explanation: [
      "The standard enthalpy of formation (dHf) is the enthalpy change when one mole of a compound forms from its elements in their standard states; elements in their standard states have dHf = 0. The enthalpy of a reaction is dH = sum of dHf(products) minus sum of dHf(reactants).",
      "Bond energies estimate enthalpy changes: dH = energy to break bonds in reactants minus energy released forming bonds in products. Bonds broken absorb energy; bonds formed release it. More energy released than absorbed gives a negative (exothermic) dH.",
      "Entropy (S) measures the degree of disorder — gases have higher entropy than liquids, which are higher than solids. A reaction that increases the number of gas moles has positive dS. The Gibbs free energy dG = dH - TdS predicts spontaneity: a reaction is spontaneous when dG is negative. Exothermic reactions with positive entropy are spontaneous at all temperatures.",
    ],
    keyFacts: [
      {
        title: "dHf of elements",
        statement: "Elements in standard states have dHf = 0 kJ/mol.",
      },
      {
        title: "Reaction enthalpy",
        statement: "dH = sum dHf(products) - sum dHf(reactants).",
      },
      {
        title: "Bond energy",
        statement: "dH = bonds broken - bonds formed (in energy terms).",
      },
      {
        title: "Entropy",
        statement: "Disorder measure; gas > liquid > solid.",
      },
      {
        title: "Gibbs free energy",
        statement: "dG = dH - TdS; spontaneous when dG < 0.",
      },
    ],
    workedExample: {
      problem:
        "Calculate dH for 2H2 + O2 -> 2H2O using bond energies: H-H = 436, O=O = 498, O-H = 464 kJ/mol.",
      steps: [
        "Bonds broken: 2(H-H) + 1(O=O) = 2(436) + 498 = 1370 kJ.",
        "Bonds formed: 4(O-H) = 4(464) = 1856 kJ.",
        "dH = 1370 - 1856 = -486 kJ for 2 mol water.",
      ],
      answer: "dH = -486 kJ (exothermic).",
    },
    commonMistakes: [
      "Subtracting bond energies the wrong way — broken minus formed",
      "Forgetting elements have dHf = 0",
      "Thinking entropy always increases — it can decrease",
      "Confusing dH (enthalpy) with dG (free energy)",
    ],
    realLifeLink:
      "Bond energies explain why some fuels release more energy; spontaneity predicts which reactions industrial processes can rely on.",
  },
  principles: [
    {
      kind: "formula",
      title: "Enthalpy from formation values",
      statement: "dH = sum dHf(products) - sum dHf(reactants).",
    },
    {
      kind: "formula",
      title: "Bond energy estimate",
      statement:
        "dH = (energy to break bonds) - (energy released forming bonds).",
    },
    {
      kind: "formula",
      title: "Gibbs free energy",
      statement: "dG = dH - TdS; spontaneous when dG is negative.",
    },
  ],
  questions: [
    q1(
      "kcchem3-a-therm-01",
      "foundation",
      "What is enthalpy change (dH)?",
      text([
        "the heat energy change at constant pressure",
        "heat absorbed or released during a reaction",
      ]),
      "The heat energy change when a reaction occurs at constant pressure.",
      ["Definition of enthalpy change."],
    ),
    q1(
      "kcchem3-a-therm-02",
      "foundation",
      "What is the sign of dH for an exothermic reaction?",
      mcq(["Positive", "Negative", "Zero", "Either"], 1),
      "Negative — energy is released to the surroundings.",
      ["Exothermic: dH < 0."],
    ),
    q1(
      "kcchem3-a-therm-03",
      "foundation",
      "Define standard enthalpy of formation (dHf).",
      text([
        "enthalpy change when one mole of a compound forms from its elements in standard states",
        "heat change forming 1 mole of compound from elements",
      ]),
      "The enthalpy change when one mole of a compound is formed from its elements in their standard states.",
      ["Definition of dHf."],
    ),
    q1(
      "kcchem3-a-therm-04",
      "foundation",
      "What is the dHf of an element in its standard state?",
      num(0, "kJ/mol"),
      "0 kJ/mol — elements in standard states are the reference.",
      ["By definition dHf of elements = 0."],
    ),
    q1(
      "kcchem3-a-therm-05",
      "standard",
      "Given dHf CO2 = -394 kJ/mol, calculate dH for C + O2 -> CO2.",
      num(-394, "kJ/mol"),
      "dH = -394 kJ/mol, equal to dHf of CO2 since elements have dHf = 0.",
      ["dH = dHf(CO2) - [dHf(C) + dHf(O2)] = -394 - 0."],
    ),
    q1(
      "kcchem3-a-therm-06",
      "standard",
      "Use bond energies (H-H = 436, Cl-Cl = 242, H-Cl = 431 kJ/mol) to estimate dH for H2 + Cl2 -> 2HCl.",
      num(-184, "kJ/mol"),
      "dH = [436 + 242] - [2 x 431] = 678 - 862 = -184 kJ/mol.",
      ["Broken: H-H + Cl-Cl = 678; formed: 2 H-Cl = 862; dH = -184."],
    ),
    q1(
      "kcchem3-a-therm-07",
      "foundation",
      "Which bond is strongest: C-C, C=C or C≡C?",
      mcq(["C-C", "C=C", "C≡C", "All equal"], 2),
      "C≡C — triple bond has the highest bond energy (~839 kJ/mol).",
      ["More bonds = stronger = higher bond energy."],
    ),
    q1(
      "kcchem3-a-therm-08",
      "standard",
      "Define entropy.",
      text([
        "a measure of the degree of disorder or randomness of a system",
        "measure of disorder",
      ]),
      "Entropy is a measure of the degree of disorder (randomness) of a system.",
      ["Definition of entropy."],
    ),
    q1(
      "kcchem3-a-therm-09",
      "foundation",
      "When does entropy increase most?",
      mcq(
        ["Solid to liquid", "Liquid to gas", "Gas to solid", "Solid to gas"],
        3,
      ),
      "Solid to gas — the greatest increase in disorder.",
      ["Gas has highest entropy."],
    ),
    q1(
      "kcchem3-a-therm-10",
      "standard",
      "Predict the sign of dS for N2 + 3H2 <=> 2NH3.",
      text([
        "negative — 4 moles of gas become 2 moles, reducing disorder",
        "dS < 0",
      ]),
      "dS is negative — 4 moles of gas form 2 moles, so disorder decreases.",
      ["Fewer gas moles = negative dS."],
    ),
    q1(
      "kcchem3-a-therm-11",
      "standard",
      "State the Gibbs free energy equation and the condition for spontaneity.",
      text([
        "dG = dH - TdS; spontaneous when dG is negative",
        "dG = dH - T dS, dG < 0 spontaneous",
      ]),
      "dG = dH - TdS; a reaction is spontaneous when dG is negative.",
      ["Free energy determines spontaneity."],
    ),
    q1(
      "kcchem3-a-therm-12",
      "advanced",
      "An endothermic reaction has positive entropy change. Under what temperature condition does it become spontaneous?",
      text([
        "at high temperature — when TdS exceeds dH, making dG negative",
        "high temperature",
      ]),
      "At high temperature, where TdS becomes larger than dH, giving a negative dG.",
      ["dG = dH - TdS; large T makes dG negative."],
    ),
    q1(
      "kcchem3-a-therm-13",
      "advanced",
      "The complete combustion of ethane is C2H6 + 3.5O2 -> 2CO2 + 3H2O, dH = -1560 kJ/mol. Given dHf CO2 = -394 and dHf H2O = -286 kJ/mol, find dHf of ethane.",
      num(-86, "kJ/mol"),
      "dHf(C2H6) = [2(-394) + 3(-286)] - (-1560) = -1646 + 1560 = -86 kJ/mol.",
      [
        "Products dHf sum = -1646; reactants = dHf(C2H6) + 0; dH = -1646 - dHf(C2H6) = -1560, so dHf = -86.",
      ],
    ),
    q1(
      "kcchem3-a-therm-14",
      "advanced",
      "State the standard conditions for enthalpy measurements.",
      text([
        "298 K (25 C), 1 atmosphere (100 kPa) pressure, 1 mol/dm3 concentration",
        "25 C, 1 atm, standard states",
      ]),
      "298 K (25 C), 1 atmosphere pressure and 1 mol/dm3 for solutions, with elements in standard states.",
      ["Recall standard conditions."],
    ),
    q1(
      "kcchem3-a-therm-15",
      "standard",
      "On an energy profile diagram, how do exothermic and endothermic reactions differ?",
      text([
        "exothermic: products lower than reactants (dH negative); endothermic: products higher (dH positive)",
        "exothermic releases energy, endothermic absorbs",
      ]),
      "In exothermic reactions the products have lower energy than reactants (dH < 0); in endothermic reactions products have higher energy (dH > 0).",
      ["Energy profile comparison."],
    ),
    q1(
      "kcchem3-a-therm-16",
      "foundation",
      "What are the usual units of enthalpy change?",
      mcq(["kJ", "kJ/mol", "J", "mol/dm3"], 1),
      "kJ/mol — kilojoules per mole.",
      ["Enthalpy is per mole."],
    ),
    q1(
      "kcchem3-a-therm-17",
      "foundation",
      "Give one example of an exothermic reaction used in daily life.",
      text([
        "respiration; combustion of fuel; neutralisation",
        "any exothermic process",
      ]),
      "Any one: respiration, combustion of fuels, neutralisation of acid and alkali, hand warmers.",
      ["Exothermic examples."],
    ),
    q1(
      "kcchem3-a-therm-18",
      "advanced",
      "Explain why dH for C + O2 -> CO2 equals the dHf of CO2.",
      text([
        "carbon and oxygen are elements in standard states with dHf = 0, so dH = dHf(CO2)",
        "elements have zero dHf",
      ]),
      "Carbon and oxygen are elements in their standard states with dHf = 0, so the reaction enthalpy equals the formation enthalpy of CO2.",
      ["dHf of elements = 0."],
    ),
    q1(
      "kcchem3-a-therm-19",
      "foundation",
      "What is bond dissociation (bond) energy?",
      text([
        "the energy required to break one mole of a bond",
        "energy needed to break a chemical bond",
      ]),
      "The energy required to break one mole of a particular bond in the gaseous state.",
      ["Definition of bond energy."],
    ),
    q1(
      "kcchem3-a-therm-20",
      "advanced",
      "A reaction has dH < 0 and dS < 0. Is it spontaneous at low temperature? Explain using dG.",
      text([
        "yes at low T — dG = dH - TdS; small TdS means dG stays negative",
        "spontaneous at low temperature",
      ]),
      "Yes — at low temperature the TdS term is small, so dG ≈ dH which is negative; the reaction is spontaneous at low temperatures.",
      ["dG sign analysis at low T."],
    ),
    q1(
      "kcchem3-a-therm-21",
      "foundation",
      "Respiration is which type of reaction?",
      mcq(["Endothermic", "Exothermic", "Neutral", "Reversible only"], 1),
      "Exothermic — it releases energy for the organism.",
      ["Respiration releases energy."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* pH and acid-base calculations                                        */
/* ------------------------------------------------------------------ */

const phCalculations = makeConcept({
  slug: "ph-and-acid-base-calculations",
  title: "pH and acid-base calculations",
  summary:
    "Calculate pH, pOH and ion concentrations; relate strong and weak acids; and solve simple titration problems.",
  lesson: {
    objectives: [
      "Use pH = -log10[H+] and pOH = -log10[OH-]",
      "Calculate hydrogen and hydroxide ion concentrations",
      "Distinguish strong and weak acids and bases",
      "Solve simple acid-base titration calculations",
    ],
    explanation: [
      "pH is defined as pH = -log10[H+], where [H+] is the hydrogen ion concentration in mol/dm3. Similarly pOH = -log10[OH-]. At 25 C, pH + pOH = 14 and Kw = [H+][OH-] = 1.0 x 10^-14. A solution is neutral when [H+] = [OH-] = 1.0 x 10^-7 mol/dm3, i.e. pH 7.",
      "Strong acids (HCl, H2SO4, HNO3) and strong bases (NaOH, KOH) are fully ionised in water, so [H+] or [OH-] equals the concentration of the acid or base. Weak acids (ethanoic acid, citric acid) and weak bases (ammonia solution) are only partly ionised, so their pH is less extreme than a strong acid/base of the same concentration. The acid dissociation constant Ka = [H+][A-] / [HA] measures acid strength.",
      "In a titration, the end point occurs when moles of acid = moles of base (for 1:1 reactions). Use n = c x V with V in dm3. For HCl + NaOH -> NaCl + H2O the mole ratio is 1:1; for H2SO4 + 2NaOH -> Na2SO4 + 2H2O the ratio is 1:2. Indicators such as phenolphthalein (colourless to pink) detect the end point.",
    ],
    keyFacts: [
      {
        title: "pH definition",
        statement: "pH = -log10[H+]; pOH = -log10[OH-].",
      },
      {
        title: "pH + pOH",
        statement: "pH + pOH = 14 at 25 C; Kw = 1.0 x 10^-14.",
      },
      {
        title: "Strong vs weak",
        statement:
          "Strong acids/bases fully ionise; weak ones partially ionise.",
      },
      {
        title: "Titration",
        statement: "At end point moles acid = moles base (adjusted for ratio).",
      },
    ],
    workedExample: {
      problem: "Calculate the pH of a 0.001 mol/dm3 HCl solution.",
      steps: [
        "HCl is strong, fully ionised: [H+] = 0.001 = 10^-3 mol/dm3.",
        "pH = -log10(10^-3) = 3.",
      ],
      answer: "pH = 3.",
    },
    commonMistakes: [
      "Forgetting the negative sign in pH = -log[H+]",
      "Using log instead of log10",
      "Assuming weak acids fully ionise",
      "Using cm3 without converting to dm3 in titration calculations",
    ],
    realLifeLink:
      "pH meters check swimming pool and soil acidity; titrations measure acid content of juices, wines and antacids.",
  },
  principles: [
    {
      kind: "formula",
      title: "pH scale",
      statement: "pH = -log10[H+]; pOH = -log10[OH-]; pH + pOH = 14.",
    },
    {
      kind: "formula",
      title: "Ion product of water",
      statement: "Kw = [H+][OH-] = 1.0 x 10^-14 at 25 C.",
    },
    {
      kind: "principle",
      title: "Titration equivalence",
      statement:
        "At the end point moles of acid equal moles of base (for 1:1 reactions).",
    },
  ],
  questions: [
    q1(
      "kcchem3-a-ph-01",
      "foundation",
      "State the formula for calculating pH.",
      text([
        "pH = -log10[H+]",
        "pH = -log [H+]",
        "pH = -log10 hydrogen ion concentration",
      ]),
      "pH = -log10[H+], where [H+] is in mol/dm3.",
      ["Definition of pH."],
    ),
    q1(
      "kcchem3-a-ph-02",
      "foundation",
      "What is the [H+] in a solution of pH 3?",
      num(0.001, "mol/dm3"),
      "[H+] = 10^-3 = 0.001 mol/dm3.",
      ["[H+] = 10^(-pH) = 10^-3."],
    ),
    q1(
      "kcchem3-a-ph-03",
      "foundation",
      "Calculate the pH of a 0.01 mol/dm3 HCl solution.",
      num(2),
      "[H+] = 0.01 = 10^-2, so pH = 2.",
      ["Strong acid fully ionised; pH = -log(10^-2) = 2."],
    ),
    q1(
      "kcchem3-a-ph-04",
      "standard",
      "A solution has pH 9. What is its pOH?",
      num(5),
      "pOH = 14 - pH = 14 - 9 = 5.",
      ["pH + pOH = 14."],
    ),
    q1(
      "kcchem3-a-ph-05",
      "standard",
      "Calculate the [OH-] in a solution of pH 11.",
      num(0.001, "mol/dm3"),
      "pOH = 14 - 11 = 3; [OH-] = 10^-3 = 0.001 mol/dm3.",
      ["pOH then [OH-] = 10^(-pOH)."],
    ),
    q1(
      "kcchem3-a-ph-06",
      "foundation",
      "Distinguish between a strong acid and a weak acid.",
      text([
        "strong acid fully ionises in water; weak acid only partially ionises",
        "complete vs partial ionisation",
      ]),
      "A strong acid is completely ionised in water (e.g. HCl); a weak acid is only partly ionised (e.g. ethanoic acid).",
      ["Degree of ionisation differs."],
    ),
    q1(
      "kcchem3-a-ph-07",
      "foundation",
      "At the end point of an acid-base titration, what is the relationship between moles of acid and moles of base?",
      text(["they are equal (for a 1:1 reaction)", "moles acid = moles base"]),
      "Moles of acid equal moles of base (adjusted for the mole ratio in the equation).",
      ["Equivalence point definition."],
    ),
    q1(
      "kcchem3-a-ph-08",
      "foundation",
      "What is the value of Kw at 25 C?",
      text(["1.0 x 10^-14", "10^-14", "1 x 10^-14 mol2/dm6"]),
      "Kw = [H+][OH-] = 1.0 x 10^-14 (mol/dm3)^2 at 25 C.",
      ["Ion product of water."],
    ),
    q1(
      "kcchem3-a-ph-09",
      "foundation",
      "A solution with pH 7 is...",
      mcq(["Acidic", "Alkaline", "Neutral", "A salt solution"], 2),
      "Neutral — [H+] = [OH-].",
      ["pH 7 = neutral."],
    ),
    q1(
      "kcchem3-a-ph-10",
      "standard",
      "Calculate the [H+] and [OH-] in pure water at 25 C.",
      text(["1.0 x 10^-7 each", "10^-7 mol/dm3 for both"]),
      "[H+] = [OH-] = 1.0 x 10^-7 mol/dm3.",
      ["Neutral water: Kw = (10^-7)^2 = 10^-14."],
    ),
    q1(
      "kcchem3-a-ph-11",
      "standard",
      "Why is the pH of 0.1 mol/dm3 ethanoic acid higher than that of 0.1 mol/dm3 HCl?",
      text([
        "ethanoic acid is weak and only partially ionised, giving lower [H+]",
        "weak acid — partial ionisation",
      ]),
      "Ethanoic acid is weak and only partly ionised, so [H+] is lower and pH is higher than for fully ionised HCl.",
      ["Weak acids ionise partially."],
    ),
    q1(
      "kcchem3-a-ph-12",
      "advanced",
      "Calculate the [OH-] in a solution of pH 2.",
      num(1e-12, "mol/dm3"),
      "pOH = 14 - 2 = 12; [OH-] = 10^-12 = 1e-12 mol/dm3.",
      ["pH + pOH = 14 then [OH-] = 10^(-pOH)."],
    ),
    q1(
      "kcchem3-a-ph-13",
      "advanced",
      "25.0 cm3 of 0.1 mol/dm3 NaOH is titrated with 0.05 mol/dm3 HCl. Calculate the volume of HCl needed.",
      num(50, "cm3"),
      "n(NaOH) = 0.025 x 0.1 = 0.0025 mol; n(HCl) needed = 0.0025 mol; V = 0.0025 / 0.05 = 0.05 dm3 = 50 cm3.",
      ["Moles NaOH = 0.0025; 1:1 ratio so same moles HCl; volume = 50 cm3."],
    ),
    q1(
      "kcchem3-a-ph-14",
      "foundation",
      "Which indicator is colourless in acid and pink in alkali?",
      mcq(
        [
          "Litmus",
          "Phenolphthalein",
          "Methyl orange",
          "Universal indicator only",
        ],
        1,
      ),
      "Phenolphthalein.",
      ["Phenolphthalein colour change."],
    ),
    q1(
      "kcchem3-a-ph-15",
      "standard",
      "What is a buffer solution?",
      text([
        "a solution that resists changes in pH when small amounts of acid or base are added",
        "solution resisting pH change",
      ]),
      "A buffer is a solution (e.g. ethanoic acid + sodium ethanoate) that resists changes in pH when small amounts of acid or base are added.",
      ["Definition of buffer."],
    ),
    q1(
      "kcchem3-a-ph-16",
      "advanced",
      "Why is the pH of a sodium carbonate solution greater than 7?",
      text([
        "CO3^2- hydrolyses: it accepts a proton from water producing OH- ions",
        "carbonate ion hydrolyses to give OH-",
      ]),
      "The carbonate ion CO3^2- is the conjugate base of a weak acid; it hydrolyses in water (CO3^2- + H2O <=> HCO3- + OH-), producing OH- and making the solution alkaline.",
      ["Salt hydrolysis makes it alkaline."],
    ),
    q1(
      "kcchem3-a-ph-17",
      "foundation",
      "As pH decreases from 14 to 0, the solution becomes...",
      mcq(["More alkaline", "More acidic", "More neutral", "A salt"], 1),
      "More acidic — lower pH means more H+ ions.",
      ["pH direction."],
    ),
    q1(
      "kcchem3-a-ph-18",
      "standard",
      "State the acid dissociation constant Ka expression for a weak acid HA.",
      text(["Ka = [H+][A-] / [HA]", "Ka = [H+][A-]/[HA]"]),
      "Ka = [H+][A-] / [HA].",
      ["Definition of Ka."],
    ),
    q1(
      "kcchem3-a-ph-19",
      "advanced",
      "Why is ammonia solution a weaker base than sodium hydroxide of the same concentration?",
      text([
        "NH3 is only partially ionised (NH3 + H2O <=> NH4+ + OH-), while NaOH fully dissociates",
        "partial vs complete ionisation",
      ]),
      "Ammonia is only partially ionised in water (a weak base), whereas NaOH is a strong base that dissociates completely, giving more OH- ions.",
      ["Weak vs strong base."],
    ),
    q1(
      "kcchem3-a-ph-20",
      "standard",
      "Why is a pH meter more accurate than an indicator for measuring pH?",
      text([
        "it gives a numerical pH value directly rather than a colour range",
        "digital reading vs colour judgement",
      ]),
      "A pH meter gives a direct numerical pH reading, while an indicator only gives a colour that must be matched to a chart, giving an approximate value.",
      ["Accuracy comparison."],
    ),
    q1(
      "kcchem3-a-ph-21",
      "advanced",
      "In the titration H2SO4 + 2NaOH -> Na2SO4 + 2H2O, 20.0 cm3 of 0.1 mol/dm3 NaOH is used. Calculate the moles of H2SO4 that reacted.",
      num(0.001, "mol"),
      "n(NaOH) = 0.020 x 0.1 = 0.002 mol; ratio 2 NaOH : 1 H2SO4, so n(H2SO4) = 0.001 mol.",
      ["Convert volume, then apply 2:1 mole ratio."],
    ),
    bq({
      key: "kcchem3-a-ph-22",
      difficulty: "advanced",
      prompt:
        "In a titration, 20.0 cm3 of 0.20 mol/dm3 NaOH is exactly neutralised by 25.0 cm3 of H2SO4 solution. Calculate the concentration of the H2SO4.",
      answer: num(0.08, "mol/dm3"),
      finalAnswer: "0.08 mol/dm3.",
      steps: [
        [
          "n(NaOH) = 0.020 x 0.20 = 0.0040 mol.",
          "Convert volume to dm3 and multiply by concentration.",
          "M1",
        ],
        [
          "H2SO4 + 2NaOH -> Na2SO4 + 2H2O, so n(H2SO4) = 0.0040 / 2 = 0.0020 mol.",
          "Apply the 1:2 mole ratio.",
          "M1",
        ],
        [
          "c(H2SO4) = 0.0020 / 0.025 = 0.08 mol/dm3.",
          "Divide moles by volume in dm3.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcchem3-a-ph-23",
      "foundation",
      "What colour change does phenolphthalein show when acid is added to alkali?",
      text(["pink to colourless", "pink fades to colourless"]),
      "Pink (alkaline) fades to colourless (neutral/acidic) at the end point.",
      ["Phenolphthalein colour change."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Solubility product                                                   */
/* ------------------------------------------------------------------ */

const solubilityKsp = makeConcept({
  slug: "solubility-and-solubility-product",
  title: "Solubility and solubility product",
  summary:
    "Describe solubility, state solubility rules and use the solubility product Ksp to predict precipitation.",
  lesson: {
    objectives: [
      "Define solubility and the solubility product Ksp",
      "Write Ksp expressions for sparingly soluble salts",
      "Use the ionic product to predict precipitation",
      "Explain the common ion effect",
    ],
    explanation: [
      "Solubility is the maximum mass of a solute that dissolves in a given volume of solvent at a stated temperature. Most solids are more soluble in hot water; gases are less soluble when heated. Solubility rules: all sodium, potassium and ammonium salts are soluble; all nitrates are soluble; chlorides are soluble except AgCl and PbCl2; sulphates are soluble except BaSO4 and PbSO4; carbonates are insoluble except Na/K salts.",
      "For a sparingly soluble salt like AgCl that dissolves as AgCl(s) <=> Ag+ + Cl-, the solubility product is Ksp = [Ag+][Cl-]. For CaF2: Ksp = [Ca2+][F-]^2. Ksp is constant at a given temperature. A larger Ksp means a more soluble salt.",
      "Precipitation occurs when the ionic product (IP) of the ions exceeds Ksp — the solution is supersaturated and solid forms. If IP = Ksp the solution is saturated; if IP < Ksp more solid can dissolve. The common ion effect: adding a common ion (e.g. NaCl to AgCl solution) reduces the solubility of the sparingly soluble salt.",
    ],
    keyFacts: [
      {
        title: "Solubility",
        statement: "Maximum mass dissolved in a given volume at a temperature.",
      },
      {
        title: "Ksp expression",
        statement:
          "Ksp = product of ion concentrations, each to its coefficient power.",
      },
      {
        title: "Precipitation",
        statement: "Ionic product > Ksp means precipitate forms.",
      },
      {
        title: "Common ion effect",
        statement:
          "A common ion decreases the solubility of a sparingly soluble salt.",
      },
    ],
    workedExample: {
      problem:
        "Ksp of AgCl = 1.8 x 10^-10. Calculate [Cl-] when [Ag+] = 1.0 x 10^-3 mol/dm3.",
      steps: [
        "Ksp = [Ag+][Cl-], so [Cl-] = Ksp / [Ag+].",
        "[Cl-] = 1.8 x 10^-10 / 1.0 x 10^-3 = 1.8 x 10^-7 mol/dm3.",
      ],
      answer: "[Cl-] = 1.8 x 10^-7 mol/dm3.",
    },
    commonMistakes: [
      "Writing Ksp without powers for salts like CaF2 — it is [Ca2+][F-]^2",
      "Forgetting Ksp applies only to sparingly soluble salts",
      "Thinking larger Ksp means less soluble — it means more soluble",
      "Ignoring the common ion effect",
    ],
    realLifeLink:
      "Ksp predicts whether kidney stones (calcium salts) form and is used in qualitative analysis to separate ions.",
  },
  principles: [
    {
      kind: "formula",
      title: "Solubility product",
      statement:
        "Ksp = product of ion concentrations (to powers) for a sparingly soluble salt.",
    },
    {
      kind: "principle",
      title: "Precipitation rule",
      statement: "Precipitate forms when ionic product exceeds Ksp.",
    },
  ],
  questions: [
    q1(
      "kcchem3-a-ksp-01",
      "foundation",
      "Define solubility.",
      text([
        "the maximum mass of solute that dissolves in a given volume of solvent at a stated temperature",
        "amount of solute dissolving in solvent",
      ]),
      "The maximum mass of a solute that dissolves in a given volume of solvent at a stated temperature.",
      ["Definition of solubility."],
    ),
    q1(
      "kcchem3-a-ksp-02",
      "foundation",
      "Which of these salts is soluble in water?",
      mcq(["AgCl", "BaSO4", "KNO3", "CaCO3"], 2),
      "KNO3 — all nitrates are soluble.",
      ["Nitrates are all soluble."],
    ),
    q1(
      "kcchem3-a-ksp-03",
      "foundation",
      "How does temperature generally affect the solubility of most solid salts?",
      text([
        "solubility increases with temperature for most solids",
        "more soluble when hot",
      ]),
      "Most solid salts become more soluble as temperature increases.",
      ["General solubility trend."],
    ),
    q1(
      "kcchem3-a-ksp-04",
      "standard",
      "Define the solubility product Ksp.",
      text([
        "the product of the ion concentrations of a sparingly soluble salt in a saturated solution",
        "equilibrium constant for dissolution of a sparingly soluble salt",
      ]),
      "Ksp is the product of the concentrations of the ions of a sparingly soluble salt in a saturated solution at a given temperature.",
      ["Definition of Ksp."],
    ),
    q1(
      "kcchem3-a-ksp-05",
      "standard",
      "Write the Ksp expression for AgCl.",
      text(["Ksp = [Ag+][Cl-]", "[Ag+][Cl-]"]),
      "Ksp = [Ag+][Cl-].",
      ["1:1 salt — product of the two ion concentrations."],
    ),
    q1(
      "kcchem3-a-ksp-06",
      "standard",
      "Write the Ksp expression for CaF2.",
      text(["Ksp = [Ca2+][F-]^2", "[Ca2+][F-]^2"]),
      "Ksp = [Ca2+][F-]^2 — fluoride concentration is squared.",
      ["Coefficient 2 on F- gives squared term."],
    ),
    q1(
      "kcchem3-a-ksp-07",
      "standard",
      "Ksp of AgCl = 1.8 x 10^-10. If [Ag+] = 2.0 x 10^-4 mol/dm3, calculate [Cl-].",
      num(9e-7, "mol/dm3"),
      "[Cl-] = Ksp / [Ag+] = 1.8 x 10^-10 / 2.0 x 10^-4 = 9.0 x 10^-7 mol/dm3.",
      ["Rearrange Ksp = [Ag+][Cl-]."],
    ),
    q1(
      "kcchem3-a-ksp-08",
      "standard",
      "Write the Ksp expression for BaSO4.",
      text(["Ksp = [Ba2+][SO4 2-]", "[Ba2+][SO4^2-]"]),
      "Ksp = [Ba2+][SO4 2-].",
      ["1:1 salt expression."],
    ),
    q1(
      "kcchem3-a-ksp-09",
      "advanced",
      "For Ag2CrO4, write the Ksp expression and explain the powers.",
      text([
        "Ksp = [Ag+]^2[CrO4 2-] — two Ag+ per formula unit",
        "[Ag+]^2 [CrO4 2-]",
      ]),
      "Ksp = [Ag+]^2[CrO4 2-] — the silver ion concentration is squared because two Ag+ ions are produced per formula unit.",
      ["Coefficients become powers."],
    ),
    q1(
      "kcchem3-a-ksp-10",
      "advanced",
      "A solution has [Ag+] = 0.01 mol/dm3 and [Cl-] = 0.001 mol/dm3. Will AgCl precipitate? (Ksp = 1.8 x 10^-10)",
      text([
        "yes — ionic product = 1.0 x 10^-5 which is greater than Ksp",
        "precipitate forms",
      ]),
      "Ionic product = 0.01 x 0.001 = 1.0 x 10^-5, which exceeds Ksp = 1.8 x 10^-10, so AgCl precipitates.",
      ["Compare IP with Ksp."],
    ),
    q1(
      "kcchem3-a-ksp-11",
      "standard",
      "What is the common ion effect?",
      text([
        "the decrease in solubility of a sparingly soluble salt when a common ion is added",
        "adding common ion reduces solubility",
      ]),
      "The common ion effect is the decrease in solubility of a sparingly soluble salt when another source of one of its ions is added to the solution.",
      ["Definition of common ion effect."],
    ),
    q1(
      "kcchem3-a-ksp-12",
      "foundation",
      "For a saturated solution of a sparingly soluble salt, the ionic product is...",
      mcq(["Less than Ksp", "Equal to Ksp", "Greater than Ksp", "Zero"], 1),
      "Equal to Ksp — saturation means IP = Ksp.",
      ["Saturated: IP = Ksp."],
    ),
    q1(
      "kcchem3-a-ksp-13",
      "foundation",
      "Two salts have Ksp values 1.0 x 10^-5 and 1.0 x 10^-10. Which is more soluble?",
      text([
        "the one with Ksp = 1.0 x 10^-5 — larger Ksp means more soluble",
        "10^-5 salt is more soluble",
      ]),
      "The salt with Ksp = 1.0 x 10^-5 is more soluble — a larger Ksp indicates greater solubility.",
      ["Larger Ksp = more soluble."],
    ),
    q1(
      "kcchem3-a-ksp-14",
      "advanced",
      "For AgCl, if molar solubility is s mol/dm3, express Ksp in terms of s.",
      text(["Ksp = s^2", "s squared"]),
      "For AgCl <=> Ag+ + Cl-, [Ag+] = [Cl-] = s, so Ksp = s x s = s^2.",
      ["Both ions equal s for 1:1 salt."],
    ),
    q1(
      "kcchem3-a-ksp-15",
      "standard",
      "Why are all nitrates soluble in water?",
      text([
        "nitrate salts have high lattice energies overcome by hydration — general solubility rule",
        "all nitrates are soluble by rule",
      ]),
      "All nitrates are soluble — it is a solubility rule based on the strong hydration of nitrate salts.",
      ["Solubility rule recall."],
    ),
    q1(
      "kcchem3-a-ksp-16",
      "foundation",
      "What happens to the solubility of most gases when temperature increases?",
      text([
        "solubility decreases — gases are less soluble in hot water",
        "less soluble when heated",
      ]),
      "Gases become less soluble when temperature increases — hot water holds less dissolved gas.",
      ["Gas solubility decreases with temperature."],
    ),
    q1(
      "kcchem3-a-ksp-17",
      "foundation",
      "State the solubility rule for chlorides.",
      text([
        "all chlorides soluble except AgCl and PbCl2",
        "chlorides soluble except silver and lead chlorides",
      ]),
      "All chlorides are soluble except silver chloride (AgCl) and lead(II) chloride (PbCl2).",
      ["Recall chloride rule."],
    ),
    q1(
      "kcchem3-a-ksp-18",
      "advanced",
      "Explain why adding NaCl solution to a saturated AgCl solution causes more AgCl to precipitate.",
      text([
        "NaCl adds Cl- (common ion), lowering [Cl-] equilibrium and shifting dissolution equilibrium left to re-precipitate AgCl",
        "common ion effect — Cl- added reduces AgCl solubility",
      ]),
      "NaCl supplies Cl- ions; according to Le Chatelier the equilibrium AgCl(s) <=> Ag+ + Cl- shifts left to reduce the added Cl-, so more AgCl precipitates — the common ion effect.",
      ["Common ion shifts equilibrium left."],
    ),
    q1(
      "kcchem3-a-ksp-19",
      "standard",
      "How is Ksp used in qualitative analysis?",
      text([
        "to predict whether an insoluble salt precipitates when two solutions are mixed",
        "testing for ions by precipitation",
      ]),
      "Ksp is used to predict whether a precipitate will form when solutions are mixed — the basis of group tests in qualitative analysis.",
      ["Ksp predicts precipitation."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Salt hydrolysis                                                      */
/* ------------------------------------------------------------------ */

const saltHydrolysis = makeConcept({
  slug: "salt-hydrolysis",
  title: "Salt hydrolysis",
  summary:
    "Explain how salts of weak acids/bases hydrolyse in water to give acidic or alkaline solutions.",
  lesson: {
    objectives: [
      "Define salt hydrolysis",
      "Predict whether a salt solution is acidic, alkaline or neutral",
      "Write hydrolysis equations for common ions",
      "Relate hydrolysis to buffer action",
    ],
    explanation: [
      "Hydrolysis is the reaction of a salt ion with water. Salts of strong acids and strong bases (e.g. NaCl, KNO3) do not hydrolyse — their solutions are neutral (pH 7).",
      "A salt of a weak acid and a strong base (e.g. CH3COONa, Na2CO3, NaHCO3) is alkaline because the anion hydrolyses: CH3COO- + H2O <=> CH3COOH + OH-. The anion is the conjugate base of a weak acid and accepts a proton from water, producing OH-.",
      "A salt of a strong acid and a weak base (e.g. NH4Cl) is acidic because the cation hydrolyses: NH4+ + H2O <=> NH3 + H3O+. The cation donates a proton to water, producing H3O+ (H+). For a salt of a weak acid and weak base, the pH depends on the relative Ka and Kb — e.g. ammonium ethanoate is nearly neutral.",
    ],
    keyFacts: [
      {
        title: "Strong acid + strong base salt",
        statement: "No hydrolysis; solution neutral (pH 7).",
      },
      {
        title: "Weak acid + strong base salt",
        statement: "Anion hydrolyses; solution alkaline.",
      },
      {
        title: "Strong acid + weak base salt",
        statement: "Cation hydrolyses; solution acidic.",
      },
      {
        title: "Weak + weak",
        statement: "pH depends on relative Ka and Kb.",
      },
    ],
    workedExample: {
      problem:
        "Predict the nature of a solution of sodium ethanoate (CH3COONa).",
      steps: [
        "CH3COONa comes from weak acid CH3COOH and strong base NaOH.",
        "CH3COO- hydrolyses: CH3COO- + H2O <=> CH3COOH + OH-.",
        "OH- produced makes the solution alkaline.",
      ],
      answer: "Alkaline solution (pH > 7).",
    },
    commonMistakes: [
      "Thinking all salt solutions are neutral",
      "Hydrolysing the wrong ion — check whether acid or base was weak",
      "Confusing hydrolysis with neutralisation",
    ],
    realLifeLink:
      "Ammonium fertilisers can acidify soil; sodium carbonate solutions are alkaline and used in cleaning and water softening.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hydrolysis",
      statement:
        "The reaction of a salt ion with water producing H+ or OH- ions.",
    },
    {
      kind: "principle",
      title: "pH of salt solutions",
      statement:
        "Strong+strong = neutral; weak acid+strong base = alkaline; strong acid+weak base = acidic.",
    },
  ],
  questions: [
    q1(
      "kcchem3-a-hyd-01",
      "foundation",
      "Define salt hydrolysis.",
      text([
        "the reaction of ions of a dissolved salt with water",
        "salt ions reacting with water to produce H+ or OH-",
      ]),
      "The reaction of the ions of a dissolved salt with water, producing H+ or OH- ions.",
      ["Definition of hydrolysis."],
    ),
    q1(
      "kcchem3-a-hyd-02",
      "foundation",
      "What is the pH of a NaCl solution?",
      text(["approximately 7 — neutral", "pH 7", "neutral"]),
      "Approximately 7 — NaCl is from a strong acid and strong base, so no hydrolysis occurs.",
      ["NaCl solution is neutral."],
    ),
    q1(
      "kcchem3-a-hyd-03",
      "standard",
      "Predict the nature of a CH3COONa (sodium ethanoate) solution.",
      text(["alkaline", "basic", "pH > 7"]),
      "Alkaline — the ethanoate ion hydrolyses to produce OH-.",
      ["Weak acid + strong base = alkaline."],
    ),
    q1(
      "kcchem3-a-hyd-04",
      "standard",
      "Predict the nature of an NH4Cl solution.",
      text(["acidic", "pH < 7", "acidic solution"]),
      "Acidic — NH4+ hydrolyses to produce H+ (H3O+).",
      ["Strong acid + weak base = acidic."],
    ),
    q1(
      "kcchem3-a-hyd-05",
      "standard",
      "Write the hydrolysis equation for the ethanoate ion.",
      text([
        "CH3COO- + H2O <=> CH3COOH + OH-",
        "CH3COO- + H2O -> CH3COOH + OH-",
      ]),
      "CH3COO- + H2O <=> CH3COOH + OH-.",
      ["Anion accepts proton from water."],
    ),
    q1(
      "kcchem3-a-hyd-06",
      "standard",
      "Write the hydrolysis equation for the ammonium ion.",
      text(["NH4+ + H2O <=> NH3 + H3O+", "NH4+ + H2O -> NH3 + H3O+"]),
      "NH4+ + H2O <=> NH3 + H3O+ — the ammonium ion donates a proton to water.",
      ["Cation donates proton."],
    ),
    q1(
      "kcchem3-a-hyd-07",
      "foundation",
      "A salt solution turns red litmus paper blue. The salt is likely...",
      mcq(["NH4Cl", "Na2CO3", "NaCl", "KNO3 all neutral"], 1),
      "Na2CO3 — alkaline salt from weak acid + strong base.",
      ["Blue litmus = alkaline."],
    ),
    q1(
      "kcchem3-a-hyd-08",
      "standard",
      "Why is a sodium carbonate solution alkaline?",
      text([
        "CO3^2- hydrolyses: CO3^2- + H2O <=> HCO3- + OH- producing OH-",
        "carbonate ion accepts protons from water",
      ]),
      "CO3^2- is the conjugate base of weak carbonic acid; it hydrolyses (CO3^2- + H2O <=> HCO3- + OH-) producing OH- ions.",
      ["Anion hydrolysis gives OH-."],
    ),
    q1(
      "kcchem3-a-hyd-09",
      "standard",
      "Predict the nature of an ammonium ethanoate (CH3COONH4) solution.",
      text([
        "approximately neutral — Ka of ethanoic acid and Kb of ammonia are similar",
        "nearly neutral",
      ]),
      "Approximately neutral — both ions hydrolyse and the Ka of ethanoic acid and Kb of ammonia are comparable.",
      ["Weak acid + weak base: compare Ka and Kb."],
    ),
    q1(
      "kcchem3-a-hyd-10",
      "advanced",
      "Explain how a CH3COOH/CH3COONa mixture acts as a buffer.",
      text([
        "added H+ is consumed by CH3COO- forming CH3COOH; added OH- is consumed by CH3COOH; pH stays nearly constant",
        "conjugate pair neutralises added acid or base",
      ]),
      "The mixture contains a weak acid (CH3COOH) and its conjugate base (CH3COO-). Added H+ reacts with CH3COO- to form CH3COOH; added OH- reacts with CH3COOH. Both consume the added ions, resisting pH change.",
      ["Buffer = weak acid + conjugate base."],
    ),
    q1(
      "kcchem3-a-hyd-11",
      "advanced",
      "State the relationship between Ka, Kb and Kw.",
      text(["Ka x Kb = Kw = 1.0 x 10^-14", "Ka.Kb = Kw"]),
      "Ka x Kb = Kw = 1.0 x 10^-14 for a conjugate acid-base pair.",
      ["Ka and Kb are related through Kw."],
    ),
    q1(
      "kcchem3-a-hyd-12",
      "standard",
      "Why can ammonium sulphate fertiliser acidify soil?",
      text([
        "NH4+ hydrolyses to produce H+, making the soil more acidic",
        "ammonium ion hydrolysis releases acid",
      ]),
      "The NH4+ ion hydrolyses (NH4+ + H2O <=> NH3 + H3O+), releasing H+ ions that can acidify the soil over time.",
      ["NH4+ hydrolysis is acidic."],
    ),
    q1(
      "kcchem3-a-hyd-13",
      "foundation",
      "The carbonate ion CO3^2- in water produces which ion?",
      mcq(["H+", "OH-", "Na+", "Cl-"], 1),
      "OH- — hydrolysis of the anion produces hydroxide.",
      ["Anion hydrolysis gives OH-."],
    ),
    q1(
      "kcchem3-a-hyd-14",
      "standard",
      "Why is a NaHCO3 solution slightly alkaline?",
      text([
        "HCO3- hydrolyses as a base (HCO3- + H2O <=> H2CO3 + OH-) more than it ionises as an acid",
        "hydrogencarbonate hydrolyses to give OH-",
      ]),
      "HCO3- can act as both acid and base, but hydrolysis as a base (producing OH-) slightly predominates, so the solution is mildly alkaline.",
      ["Amphiprotic ion, basic hydrolysis predominates."],
    ),
    q1(
      "kcchem3-a-hyd-15",
      "advanced",
      "How do you decide whether the cation or anion of a salt hydrolyses?",
      text([
        "the ion that is the conjugate of a weak acid or weak base hydrolyses; ions of strong acids/bases do not",
        "check if parent acid or base was weak",
      ]),
      "The cation hydrolyses if it is the conjugate acid of a weak base (e.g. NH4+); the anion hydrolyses if it is the conjugate base of a weak acid (e.g. CH3COO-). Ions from strong acids/bases (Na+, Cl-, NO3-) do not hydrolyse.",
      ["Conjugate of weak species hydrolyses."],
    ),
    q1(
      "kcchem3-a-hyd-16",
      "standard",
      "Distinguish between neutralisation and hydrolysis.",
      text([
        "neutralisation is acid + base -> salt + water; hydrolysis is salt ion + water -> H+ or OH-",
        "neutralisation consumes H+ and OH-; hydrolysis produces them",
      ]),
      "Neutralisation is the reaction of an acid with a base forming salt and water (consuming H+ and OH-); hydrolysis is the reaction of a dissolved salt's ions with water, producing H+ or OH-.",
      ["Neutralisation vs hydrolysis."],
    ),
    q1(
      "kcchem3-a-hyd-17",
      "foundation",
      "An acidic salt solution would turn litmus paper...",
      mcq(["Blue", "Red", "Colourless", "Purple only"], 1),
      "Red — acidic solutions turn litmus red.",
      ["Litmus in acid = red."],
    ),
    q1(
      "kcchem3-a-hyd-18",
      "advanced",
      "Explain why KNO3 solution is neutral but CH3COOK solution is alkaline, in terms of the parent acid and base.",
      text([
        "KNO3 is from strong acid HNO3 and strong base KOH — no hydrolysis; CH3COOK is from weak acid CH3COOH so K+ no, CH3COO- hydrolyses",
        "strong+strong neutral; weak acid anion hydrolyses",
      ]),
      "KNO3 comes from strong HNO3 and strong KOH — neither ion hydrolyses, so pH 7. CH3COOK comes from weak CH3COOH — CH3COO- hydrolyses to give OH-, making it alkaline.",
      ["Parent strength determines hydrolysis."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Electrochemistry                                                     */
/* ------------------------------------------------------------------ */

const electrochemistry = makeConcept({
  slug: "electrochemistry",
  title: "Electrochemistry",
  summary:
    "Use standard electrode potentials to predict cell voltage, displacement reactions and explain corrosion and its prevention.",
  lesson: {
    objectives: [
      "Define standard electrode potential and the electrochemical series",
      "Calculate cell EMF from electrode potentials",
      "Predict displacement reactions from E° values",
      "Explain corrosion of iron and methods of prevention",
    ],
    explanation: [
      "Every half-cell has a standard electrode potential E° measured against the standard hydrogen electrode (SHE, E° = 0.00 V). More positive E° means a stronger oxidising agent (the ion is more easily reduced). Key values: K+/K = -2.93, Na+/Na = -2.71, Mg2+/Mg = -2.37, Al3+/Al = -1.66, Zn2+/Zn = -0.76, Fe2+/Fe = -0.44, Pb2+/Pb = -0.13, H+/H2 = 0.00, Cu2+/Cu = +0.34, Ag+/Ag = +0.80 V.",
      "In an electrochemical (voltaic) cell the metal with the more negative E° is the anode (oxidised, negative terminal) and the one with more positive E° is the cathode (reduced, positive terminal). Cell EMF = E°(cathode) - E°(anode). For Zn|Zn2+||Cu2+|Cu: EMF = 0.34 - (-0.76) = 1.10 V. A metal displaces another from solution if its E° is more negative — Zn displaces Cu2+ but Cu does not displace Zn2+.",
      "Corrosion is the gradual destruction of metals by chemical reaction with the environment — rusting of iron needs both oxygen and water. Prevention: painting, oiling, galvanising (zinc coating — zinc is more reactive so it corrodes preferentially, sacrificial protection), tin plating, or sacrificial anodes. Electrolysis can also plate metals.",
    ],
    keyFacts: [
      {
        title: "SHE",
        statement: "Standard hydrogen electrode has E° = 0.00 V.",
      },
      {
        title: "Cell EMF",
        statement: "EMF = E°(cathode) - E°(anode).",
      },
      {
        title: "Displacement",
        statement:
          "More reactive metal (more negative E°) displaces less reactive ion.",
      },
      {
        title: "Corrosion",
        statement:
          "Rusting needs oxygen + water; prevented by coating or sacrificial anode.",
      },
    ],
    workedExample: {
      problem:
        "Calculate the EMF of a cell with Mg|Mg2+||Ag+|Ag half-cells (E° Mg2+/Mg = -2.37 V, E° Ag+/Ag = +0.80 V).",
      steps: [
        "Mg has more negative E° so Mg is anode (oxidised); Ag is cathode.",
        "EMF = E°(cathode) - E°(anode) = 0.80 - (-2.37) = 3.17 V.",
      ],
      answer: "EMF = 3.17 V.",
    },
    commonMistakes: [
      "Adding E° values instead of subtracting cathode minus anode",
      "Forgetting SHE = 0.00 V reference",
      "Thinking copper displaces zinc — it is less reactive",
      "Thinking rusting needs only water — oxygen is also required",
    ],
    realLifeLink:
      "Batteries and fuel cells generate electricity from these principles; galvanised iron roofs and sacrificial anodes protect ships and pipelines.",
  },
  principles: [
    {
      kind: "formula",
      title: "Cell EMF",
      statement: "EMF = E°(cathode, reduction) - E°(anode, oxidation).",
    },
    {
      kind: "convention",
      title: "Electrochemical series",
      statement:
        "E° values ranked; more negative = stronger reducing agent (metal).",
    },
  ],
  questions: [
    q1(
      "kcchem3-a-elec-01",
      "foundation",
      "What is a standard electrode potential?",
      text([
        "the potential of a half-cell measured against the standard hydrogen electrode",
        "voltage of a half-cell vs SHE",
      ]),
      "The electrode potential of a half-cell measured against the standard hydrogen electrode (SHE = 0.00 V).",
      ["Definition of E°."],
    ),
    q1(
      "kcchem3-a-elec-02",
      "foundation",
      "What is the E° of the standard hydrogen electrode?",
      num(0, "V"),
      "0.00 V — it is the reference electrode.",
      ["SHE reference value."],
    ),
    q1(
      "kcchem3-a-elec-03",
      "standard",
      "In a voltaic cell, which electrode is the anode and what happens there?",
      text([
        "anode is negative; oxidation occurs (loss of electrons)",
        "anode = oxidation",
      ]),
      "The anode is the negative electrode where oxidation (loss of electrons) occurs — opposite to electrolysis polarity.",
      ["Anode = oxidation in a cell."],
    ),
    q1(
      "kcchem3-a-elec-04",
      "standard",
      "Calculate the EMF of Zn|Zn2+||Cu2+|Cu (E° Zn2+/Zn = -0.76 V, E° Cu2+/Cu = +0.34 V).",
      num(1.1, "V"),
      "EMF = 0.34 - (-0.76) = 1.10 V.",
      ["Cathode Cu minus anode Zn."],
    ),
    q1(
      "kcchem3-a-elec-05",
      "standard",
      "Will zinc metal react with copper(II) sulphate solution? Explain using electrode potentials.",
      text([
        "yes — Zn has more negative E° (-0.76) than Cu (+0.34), so Zn is oxidised and Cu2+ reduced",
        "yes, zinc displaces copper",
      ]),
      "Yes — Zn has a more negative E° so it is oxidised while Cu2+ is reduced: Zn + Cu2+ -> Zn2+ + Cu. Zinc displaces copper.",
      ["More negative E° = stronger reducer."],
    ),
    q1(
      "kcchem3-a-elec-06",
      "standard",
      "Will copper metal react with zinc sulphate solution?",
      text([
        "no — Cu is less reactive (higher E°) so it cannot displace Zn2+",
        "no reaction",
      ]),
      "No — copper has a more positive E° than zinc, so it cannot reduce Zn2+; no displacement occurs.",
      ["Less reactive metal cannot displace."],
    ),
    q1(
      "kcchem3-a-elec-07",
      "foundation",
      "What is corrosion?",
      text([
        "the gradual destruction of a metal by chemical reaction with its environment",
        "chemical deterioration of metals",
      ]),
      "Corrosion is the gradual destruction of a metal by chemical reaction with its environment, e.g. rusting of iron.",
      ["Definition of corrosion."],
    ),
    q1(
      "kcchem3-a-elec-08",
      "foundation",
      "Name the two conditions necessary for iron to rust.",
      text(["oxygen and water", "air (oxygen) and moisture"]),
      "Oxygen (from air) and water are both needed for iron to rust.",
      ["Both O2 and H2O required."],
    ),
    q1(
      "kcchem3-a-elec-09",
      "advanced",
      "Explain how galvanising protects iron.",
      text([
        "zinc coating corrodes preferentially (sacrificial anode) because Zn is more reactive than Fe",
        "sacrificial protection — zinc oxidises instead of iron",
      ]),
      "Zinc is more reactive than iron (more negative E°), so it oxidises preferentially — the zinc coating acts as a sacrificial anode, protecting the iron beneath.",
      ["Sacrificial anode principle."],
    ),
    q1(
      "kcchem3-a-elec-10",
      "standard",
      "Write the half-equation for zinc being oxidised.",
      text(["Zn -> Zn2+ + 2e-", "Zn(s) -> Zn2+ + 2e-"]),
      "Zn -> Zn2+ + 2e- (oxidation at the anode).",
      ["Loss of electrons."],
    ),
    q1(
      "kcchem3-a-elec-11",
      "advanced",
      "Calculate the EMF of Mg|Mg2+||Cu2+|Cu (E° Mg2+/Mg = -2.37 V, E° Cu2+/Cu = +0.34 V).",
      num(2.71, "V"),
      "EMF = 0.34 - (-2.37) = 2.71 V.",
      ["Cathode Cu minus anode Mg."],
    ),
    q1(
      "kcchem3-a-elec-12",
      "standard",
      "What is the electrochemical (voltaic) series used for?",
      text([
        "ranking metals/ions by E° to predict displacement and cell voltage",
        "predicting reactivity of metals",
      ]),
      "It ranks half-cells by electrode potential, allowing prediction of displacement reactions and calculation of cell EMF.",
      ["Use of electrochemical series."],
    ),
    q1(
      "kcchem3-a-elec-13",
      "foundation",
      "In a Daniell cell, which metal forms the anode?",
      mcq(["Copper", "Zinc", "Both", "Neither"], 1),
      "Zinc — it is more reactive and is oxidised at the anode.",
      ["More reactive metal = anode."],
    ),
    q1(
      "kcchem3-a-elec-14",
      "standard",
      "Why is a high-resistance voltmeter used to measure cell EMF?",
      text([
        "to draw negligible current so the cell is not discharged during measurement",
        "minimise current drain",
      ]),
      "A high-resistance voltmeter draws almost no current, so the cell is not discharged while the voltage is measured.",
      ["Voltmeter must not drain cell."],
    ),
    q1(
      "kcchem3-a-elec-15",
      "advanced",
      "What is a fuel cell?",
      text([
        "a cell that converts chemical energy of a fuel directly into electrical energy, e.g. H2 + O2 -> H2O + electricity",
        "electrochemical cell generating electricity from fuel oxidation",
      ]),
      "A fuel cell converts the chemical energy of a fuel (e.g. hydrogen) directly into electrical energy; hydrogen and oxygen react to form water while producing current.",
      ["Definition of fuel cell."],
    ),
    q1(
      "kcchem3-a-elec-16",
      "advanced",
      "How do electrode potentials help predict the products of electrolysis?",
      text([
        "the ion with the more positive reduction potential is preferentially discharged",
        "higher E° ion discharged first",
      ]),
      "The ion with the more positive electrode potential (higher in the electrochemical series) is preferentially discharged — this explains selective discharge in electrolysis.",
      ["Link E° to selective discharge."],
    ),
    q1(
      "kcchem3-a-elec-17",
      "standard",
      "Write the cell notation for a zinc-copper cell.",
      text(["Zn(s)|Zn2+(aq)||Cu2+(aq)|Cu(s)", "Zn | Zn2+ || Cu2+ | Cu"]),
      "Zn(s)|Zn2+(aq)||Cu2+(aq)|Cu(s) — anode on left, cathode on right, salt bridge denoted by ||.",
      ["Cell notation convention."],
    ),
    q1(
      "kcchem3-a-elec-18",
      "foundation",
      "Name two methods of preventing rusting of iron.",
      text([
        "painting/oiling; galvanising; sacrificial anode",
        "coating or sacrificial protection",
      ]),
      "Any two: painting, oiling/greasing, galvanising (zinc coating), sacrificial anodes, tin plating, alloying.",
      ["Corrosion prevention methods."],
    ),
    q1(
      "kcchem3-a-elec-19",
      "advanced",
      "In the cell Pb|Pb2+||Cu2+|Cu, which way do electrons flow in the external circuit?",
      text([
        "from Pb anode through the wire to the Cu cathode",
        "Pb to Cu externally",
      ]),
      "Electrons flow from the lead anode (oxidation) through the external circuit to the copper cathode (reduction).",
      ["Electron flow anode to cathode."],
    ),
    q1(
      "kcchem3-a-elec-20",
      "foundation",
      "What is the role of the salt bridge in a voltaic cell?",
      text([
        "it completes the circuit and maintains charge balance by allowing ion migration",
        "completes circuit, balances charges",
      ]),
      "The salt bridge completes the circuit and allows ions to migrate between half-cells, maintaining electrical neutrality.",
      ["Salt bridge function."],
    ),
    q1(
      "kcchem3-a-elec-21",
      "advanced",
      "Silver has E° Ag+/Ag = +0.80 V and copper +0.34 V. Explain why silver does not corrode easily while copper does in moist air.",
      text([
        "Ag+ is easily reduced (very positive E°) so Ag metal is a poor reducing agent and resists oxidation",
        "silver is less reactive — high positive E°",
      ]),
      "Ag+/Ag has a very positive E° meaning Ag+ is easily reduced; silver metal is therefore a poor reducing agent and resists oxidation/corrosion, unlike copper which corrodes to form verdigris.",
      ["Noble metal property."],
    ),
    bq({
      key: "kcchem3-a-elec-22",
      difficulty: "advanced",
      prompt:
        "A cell is made from Mg|Mg2+||Fe2+|Fe half-cells. Given E°(Mg2+/Mg) = -2.37 V and E°(Fe2+/Fe) = -0.44 V, calculate the cell EMF and state which metal is the anode.",
      answer: num(1.93, "V"),
      finalAnswer: "EMF = 1.93 V; magnesium is the anode.",
      steps: [
        [
          "Mg has the more negative E°, so Mg is oxidised at the anode and Fe2+ is reduced at the cathode.",
          "Identify anode and cathode from E° values.",
          "M1",
        ],
        [
          "EMF = E°(cathode) - E°(anode) = (-0.44) - (-2.37) = 1.93 V.",
          "Subtract anode potential from cathode potential.",
          "A1",
        ],
      ],
      notes: ["Accept 1.93 V or 1.9 V."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Alkenes and alcohols                                                 */
/* ------------------------------------------------------------------ */

const alkenesAlcohols = makeConcept({
  slug: "alkenes-and-alcohols",
  title: "Alkenes and alcohols",
  summary:
    "Describe addition reactions of alkenes, fermentation and oxidation of alcohols, and esterification.",
  lesson: {
    objectives: [
      "Describe addition reactions of alkenes with bromine, hydrogen and steam",
      "Explain polymerisation of alkenes to form plastics",
      "Describe fermentation and oxidation of alcohols",
      "Write the esterification reaction and name common esters",
    ],
    explanation: [
      "Alkenes (C=C double bond) undergo addition reactions where atoms add across the double bond. Ethene + Br2 -> 1,2-dibromoethane (decolourises bromine water); ethene + H2/Ni -> ethane; ethene + steam/H3PO4 -> ethanol. Alkanes undergo substitution with halogens under UV light instead. Alkynes behave similarly to alkenes.",
      "Alkenes polymerise by addition polymerisation: many ethene molecules join to form polyethene (CH2-CH2)n, used for bags and bottles; propene forms polypropene. Condensation polymerisation joins monomers with loss of small molecules — e.g. nylon and Terylene.",
      "Alcohols contain the -OH group. Ethanol is made by fermentation: C6H12O6 -> 2C2H5OH + 2CO2 (yeast, anaerobic). Ethanol oxidises with acidified K2Cr2O7 or KMnO4: primary alcohols -> aldehydes -> carboxylic acids (ethanol -> ethanoic acid); secondary alcohols -> ketones. Alcohols dehydrate to alkenes with conc. H2SO4 at 170 C (ethanol -> ethene).",
      "Esterification: carboxylic acid + alcohol -> ester + water, catalysed by conc. H2SO4. E.g. ethanoic acid + ethanol -> ethyl ethanoate + water. Esters have sweet fruity smells and are used in flavourings and perfumes.",
    ],
    keyFacts: [
      {
        title: "Alkene addition",
        statement: "Atoms add across C=C: Br2, H2, steam/H3PO4.",
      },
      {
        title: "Bromine water test",
        statement: "Alkenes decolourise orange bromine water.",
      },
      {
        title: "Fermentation",
        statement: "C6H12O6 -> 2C2H5OH + 2CO2 (yeast, anaerobic).",
      },
      {
        title: "Esterification",
        statement: "Acid + alcohol -> ester + water (conc H2SO4 catalyst).",
      },
      {
        title: "Polymers",
        statement:
          "Addition polymerisation of alkenes; condensation loses small molecules.",
      },
    ],
    workedExample: {
      problem:
        "Write the equation for esterification of ethanoic acid with ethanol.",
      steps: [
        "CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O.",
        "Product is ethyl ethanoate (an ester).",
      ],
      answer: "CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O — ethyl ethanoate.",
    },
    commonMistakes: [
      "Writing substitution instead of addition for alkenes",
      "Forgetting the acid catalyst and heat in esterification",
      "Confusing fermentation (anaerobic) with aerobic respiration",
      "Forgetting water is a product of esterification",
    ],
    realLifeLink:
      "Ethanol is a fuel and solvent; esters flavour foods and make perfumes; polyethene bags come from addition polymerisation of ethene.",
  },
  principles: [
    {
      kind: "definition",
      title: "Addition reaction",
      statement: "A reaction where atoms add across a double or triple bond.",
    },
    {
      kind: "formula",
      title: "Fermentation",
      statement: "C6H12O6 -> 2C2H5OH + 2CO2.",
    },
    {
      kind: "formula",
      title: "Esterification",
      statement: "Carboxylic acid + alcohol -> ester + water.",
    },
  ],
  questions: [
    q1(
      "kcchem3-a-org-01",
      "foundation",
      "What is the general formula of alkenes?",
      text(["CnH2n", "C_n_H_2n"]),
      "CnH2n — e.g. ethene C2H4, propene C3H6.",
      ["Alkene general formula."],
    ),
    q1(
      "kcchem3-a-org-02",
      "foundation",
      "What happens when ethene reacts with bromine water?",
      text([
        "orange bromine water is decolourised as Br2 adds across the double bond",
        "bromine water decolourised",
      ]),
      "The orange colour of bromine water is discharged — ethene undergoes addition to form 1,2-dibromoethane.",
      ["Bromine water test for unsaturation."],
    ),
    q1(
      "kcchem3-a-org-03",
      "standard",
      "Write the equation for the reaction of ethene with bromine.",
      text(["C2H4 + Br2 -> C2H4Br2", "ethene + bromine -> dibromoethane"]),
      "C2H4 + Br2 -> C2H4Br2 (1,2-dibromoethane).",
      ["Addition across double bond."],
    ),
    q1(
      "kcchem3-a-org-04",
      "standard",
      "How is ethanol manufactured industrially from ethene?",
      text([
        "hydration — ethene + steam over H3PO4 catalyst -> ethanol",
        "C2H4 + H2O -> C2H5OH",
      ]),
      "By hydration: C2H4 + H2O -> C2H5OH using steam and a phosphoric acid catalyst.",
      ["Hydration of ethene."],
    ),
    q1(
      "kcchem3-a-org-05",
      "foundation",
      "What is addition polymerisation?",
      text([
        "many monomer molecules join across double bonds to form a polymer without losing atoms",
        "monomers adding together to form polymer",
      ]),
      "Addition polymerisation is the joining of many unsaturated monomer molecules (e.g. ethene) through their double bonds to form a long-chain polymer with no atoms lost.",
      ["Definition of addition polymerisation."],
    ),
    q1(
      "kcchem3-a-org-06",
      "foundation",
      "What is the repeating unit of polyethene?",
      text(["-CH2-CH2-", "CH2CH2"]),
      "The repeating unit is -CH2-CH2- (ethane-1,2-diyl).",
      ["Polyethene structure."],
    ),
    q1(
      "kcchem3-a-org-07",
      "foundation",
      "Write the word equation for fermentation of glucose.",
      text(["glucose -> ethanol + carbon dioxide", "C6H12O6 -> C2H5OH + CO2"]),
      "Glucose -> ethanol + carbon dioxide (C6H12O6 -> 2C2H5OH + 2CO2).",
      ["Fermentation products."],
    ),
    q1(
      "kcchem3-a-org-08",
      "foundation",
      "What conditions are needed for fermentation?",
      text([
        "yeast, anaerobic conditions, warm temperature (~30 C)",
        "yeast and no oxygen",
      ]),
      "Yeast, anaerobic (no oxygen) conditions and a warm temperature of about 30 C.",
      ["Fermentation conditions."],
    ),
    q1(
      "kcchem3-a-org-09",
      "standard",
      "What is the product when ethanol is oxidised with acidified potassium dichromate(VI)?",
      text(["ethanoic acid (via ethanal)", "ethanoic acid"]),
      "With excess oxidising agent and heat, ethanol is oxidised to ethanoic acid (through ethanal as an intermediate).",
      ["Oxidation of primary alcohol."],
    ),
    q1(
      "kcchem3-a-org-10",
      "standard",
      "Write the equation for esterification of ethanoic acid and ethanol.",
      text([
        "CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O",
        "ethanoic acid + ethanol -> ethyl ethanoate + water",
      ]),
      "CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O — ethyl ethanoate is formed.",
      ["Esterification equation."],
    ),
    q1(
      "kcchem3-a-org-11",
      "foundation",
      "Esters generally have which smell?",
      mcq(["Pungent", "Sweet/fruity", "Fishy", "Bitter"], 1),
      "Sweet/fruity smell — used in flavourings and perfumes.",
      ["Ester characteristic smell."],
    ),
    q1(
      "kcchem3-a-org-12",
      "standard",
      "How would you distinguish ethanol from ethanoic acid?",
      text([
        "add sodium carbonate — ethanoic acid effervesces releasing CO2; ethanol does not",
        "effervescence with carbonate distinguishes acid",
      ]),
      "Add sodium carbonate solution: ethanoic acid effervesces releasing CO2 gas; ethanol shows no reaction.",
      ["Acid test with carbonate."],
    ),
    q1(
      "kcchem3-a-org-13",
      "advanced",
      "Why are alkenes more reactive than alkanes?",
      text([
        "the C=C pi bond is weaker and more accessible to attack than single C-C bonds",
        "pi bond is weaker — more reactive",
      ]),
      "The pi bond of the C=C double bond is weaker and more exposed than the sigma bonds of alkanes, so electrophiles can attack it more easily — making alkenes more reactive.",
      ["Pi bond reactivity."],
    ),
    q1(
      "kcchem3-a-org-14",
      "standard",
      "What happens when ethanol is heated with concentrated H2SO4 at 170 C?",
      text(["dehydration — ethanol -> ethene + water", "C2H5OH -> C2H4 + H2O"]),
      "Dehydration occurs: C2H5OH -> C2H4 + H2O, producing ethene.",
      ["Alcohol dehydration."],
    ),
    q1(
      "kcchem3-a-org-15",
      "advanced",
      "A primary alcohol is oxidised first to an aldehyde then to a carboxylic acid; a secondary alcohol gives a ketone. Explain why tertiary alcohols resist oxidation.",
      text([
        "tertiary alcohols have no H on the carbinol carbon, so they cannot be oxidised without breaking C-C bonds",
        "no alpha hydrogen — resistant to oxidation",
      ]),
      "Oxidation requires removal of a hydrogen from the carbinol carbon; tertiary alcohols have no hydrogen on that carbon, so they resist oxidation under normal conditions.",
      ["Structural requirement for oxidation."],
    ),
    q1(
      "kcchem3-a-org-16",
      "foundation",
      "Name the first three members of the alcohol homologous series.",
      text(["methanol, ethanol, propanol", "methanol ethanol propanol"]),
      "Methanol (CH3OH), ethanol (C2H5OH), propanol (C3H7OH).",
      ["Alcohol series order."],
    ),
    q1(
      "kcchem3-a-org-17",
      "standard",
      "What is the functional group of alcohols?",
      text(["-OH (hydroxyl)", "OH group", "hydroxyl group"]),
      "The hydroxyl (-OH) group.",
      ["Alcohol functional group."],
    ),
    q1(
      "kcchem3-a-org-18",
      "foundation",
      "Ethyne reacts with bromine water similarly to ethene because both are...",
      mcq(["Saturated", "Unsaturated", "Alcohols", "Aromatic"], 1),
      "Unsaturated — they contain multiple bonds that undergo addition.",
      ["Alkynes also unsaturated."],
    ),
    q1(
      "kcchem3-a-org-19",
      "foundation",
      "State two uses of ethanol.",
      text([
        "fuel and solvent; making alcoholic drinks",
        "fuel, solvent, antiseptic",
      ]),
      "Any two: fuel (gasohol), solvent, alcoholic drinks, antiseptic, raw material for esters and other chemicals.",
      ["Uses of ethanol."],
    ),
    q1(
      "kcchem3-a-org-20",
      "advanced",
      "Contrast addition polymerisation and condensation polymerisation.",
      text([
        "addition joins monomers without losing atoms; condensation joins with loss of small molecules like water",
        "addition = no by-product; condensation = small molecule lost",
      ]),
      "Addition polymerisation joins unsaturated monomers directly (no atoms lost, e.g. polyethene); condensation polymerisation joins monomers with elimination of small molecules such as water (e.g. nylon, Terylene).",
      ["Compare the two polymerisation types."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strands                                                              */
/* ------------------------------------------------------------------ */

const equilibriaStrand: StrandSeed = {
  slug: "equilibria-and-thermodynamics",
  title: "Equilibria and Thermodynamics",
  subStrands: [
    {
      slug: "chemical-equilibrium",
      title: "Chemical equilibrium",
      description:
        "Dynamic equilibrium, Le Chatelier's principle, Kc/Kp and industrial equilibria.",
      concepts: [chemicalEquilibrium],
    },
    {
      slug: "thermodynamics",
      title: "Thermodynamics",
      description:
        "Formation enthalpy, bond energies, entropy and spontaneity.",
      concepts: [thermodynamicsDeep],
    },
  ],
};

const solutionsStrand: StrandSeed = {
  slug: "solutions-and-salts",
  title: "Solutions and Salts",
  subStrands: [
    {
      slug: "acid-base-equilibria",
      title: "Acid-base equilibria",
      description:
        "pH, pOH and ion concentration calculations; strong vs weak acids; titrations.",
      concepts: [phCalculations],
    },
    {
      slug: "solubility-and-hydrolysis",
      title: "Solubility and hydrolysis",
      description: "Solubility product Ksp and salt hydrolysis.",
      concepts: [solubilityKsp, saltHydrolysis],
    },
  ],
};

const electrochemStrand: StrandSeed = {
  slug: "electrochemistry",
  title: "Electrochemistry",
  subStrands: [
    {
      slug: "electrode-potentials",
      title: "Electrode potentials",
      description:
        "Standard electrode potentials, cell EMF, displacement and corrosion.",
      concepts: [electrochemistry],
    },
  ],
};

const organicStrand: StrandSeed = {
  slug: "organic-functional-groups",
  title: "Organic Functional Groups",
  subStrands: [
    {
      slug: "alkenes-and-alcohols",
      title: "Alkenes and alcohols",
      description:
        "Addition reactions, polymerisation, fermentation, oxidation and esterification.",
      concepts: [alkenesAlcohols],
    },
  ],
};

export const kcseChemF3ExpandA: StrandSeed[] = [
  equilibriaStrand,
  solutionsStrand,
  electrochemStrand,
  organicStrand,
];
