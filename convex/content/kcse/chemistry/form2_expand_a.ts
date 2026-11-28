import type { StrandSeed } from "../../types.ts";
import { flow, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Chemistry — expansion A.
 * Covers: energy changes in reactions (exothermic/endothermic and
 * energy profiles), rates of reaction, electrolysis, chemical cells and
 * batteries, and the industrial Haber and Contact processes. */

const energyChanges = makeConcept({
  slug: "energy-changes-in-reactions",
  title: "Energy changes in reactions",
  summary:
    "Classify reactions as exothermic or endothermic, interpret energy profile diagrams and relate energy changes to temperature.",
  lesson: {
    objectives: [
      "Define exothermic and endothermic reactions",
      "Draw and interpret energy profile diagrams",
      "Give examples of each type and link them to temperature change",
    ],
    explanation: [
      "Exothermic reactions release energy to the surroundings, usually as heat — the products have less energy than the reactants, and the temperature of the surroundings rises. Examples: combustion of fuels, respiration, neutralisation of acids by bases and quicklime reacting with water. The energy profile shows reactants at a higher level than products with an activation energy hump in between.",
      "Endothermic reactions absorb energy from the surroundings — the products have more energy than the reactants, and the surroundings cool down. Examples: photosynthesis, thermal decomposition of calcium carbonate, and the reaction of ammonium chloride with water. The energy profile shows products at a higher level than reactants, again with an activation energy hump.",
      "In an energy profile diagram the vertical axis shows energy and the horizontal axis shows the progress of the reaction. The peak represents the activated complex at the activation energy (Ea), the minimum energy needed for the reaction to start. The difference between the reactant and product levels is the enthalpy change: negative (downhill) for exothermic, positive (uphill) for endothermic.",
    ],
    keyFacts: [
      {
        title: "Exothermic",
        statement:
          "Releases heat; products lower in energy than reactants; surroundings warm up.",
      },
      {
        title: "Endothermic",
        statement:
          "Absorbs heat; products higher in energy than reactants; surroundings cool down.",
      },
      {
        title: "Activation energy",
        statement:
          "The minimum energy needed for a reaction to start; shown as the hump on an energy profile.",
      },
      {
        title: "Energy profile",
        statement:
          "Vertical axis = energy; horizontal axis = reaction progress; products below reactants = exothermic.",
      },
    ],
    workedExample: {
      problem:
        "When quicklime (CaO) is added to water the mixture gets hot. Classify the reaction.",
      steps: [
        "Temperature of surroundings increases, so energy is released.",
        "Reactions that release energy are exothermic.",
      ],
      answer:
        "Exothermic — CaO + H2O -> Ca(OH)2 releases heat to the surroundings.",
    },
    commonMistakes: [
      "Thinking endothermic means no energy is involved — it means energy is absorbed",
      "Reading the energy profile upside down — products BELOW reactants means exothermic",
      "Confusing activation energy with the overall energy change",
    ],
    realLifeLink:
      "Self-heating food packs use exothermic reactions; instant cold packs use endothermic reactions to cool sports injuries.",
  },
  principles: [
    {
      kind: "definition",
      title: "Exothermic reaction",
      statement:
        "A reaction that releases energy to the surroundings, usually as heat.",
    },
    {
      kind: "definition",
      title: "Endothermic reaction",
      statement:
        "A reaction that absorbs energy from the surroundings, usually as heat.",
    },
    {
      kind: "definition",
      title: "Activation energy",
      statement: "The minimum energy required for a reaction to occur.",
    },
    {
      kind: "property",
      title: "Energy profile",
      statement:
        "Products below reactants = exothermic; products above reactants = endothermic.",
    },
  ],
  questions: [
    q1(
      "kcchem2-a-energy-01",
      "foundation",
      "An exothermic reaction is one that...",
      mcq(
        [
          "absorbs heat from the surroundings",
          "releases energy to the surroundings",
          "produces no energy change",
          "always requires a catalyst",
        ],
        1,
      ),
      "Exothermic reactions release energy, usually as heat.",
      ["Exo = out = energy released to surroundings."],
    ),
    q1(
      "kcchem2-a-energy-02",
      "foundation",
      "Which of the following is an endothermic reaction?",
      mcq(
        [
          "Burning of methane",
          "Neutralisation of HCl by NaOH",
          "Photosynthesis",
          "Respiration in cells",
        ],
        2,
      ),
      "Photosynthesis — it absorbs light energy.",
      ["Photosynthesis stores energy in glucose; the others release energy."],
    ),
    q1(
      "kcchem2-a-energy-03",
      "foundation",
      "When quicklime reacts with water the beaker becomes hot. The reaction is...",
      mcq(["endothermic", "exothermic", "neutral", "catalytic"], 1),
      "Exothermic — heat is released to the surroundings.",
      ["Surroundings warming up = energy released = exothermic."],
    ),
    q1(
      "kcchem2-a-energy-04",
      "standard",
      "Define activation energy.",
      text([
        "the minimum energy needed for a reaction to start",
        "energy required to reach the activated complex",
        "the energy barrier that must be overcome for reaction",
      ]),
      "Activation energy is the minimum energy needed for a reaction to start — shown as the peak on an energy profile.",
      ["Activation energy is the energy 'hump' before products form."],
    ),
    q1(
      "kcchem2-a-energy-05",
      "foundation",
      "On an energy profile, if products are at a LOWER level than reactants the reaction is...",
      mcq(["endothermic", "exothermic", "reversible", "slow"], 1),
      "Exothermic — energy is released, so products have less energy.",
      ["Products lower than reactants means net energy out."],
    ),
    q1(
      "kcchem2-a-energy-06",
      "standard",
      "Give two examples of exothermic reactions.",
      text([
        "combustion and neutralisation",
        "burning of fuels, respiration, neutralisation, quicklime + water",
        "any two: combustion, respiration, neutralisation, quicklime hydration",
      ]),
      "Any two: combustion of fuels, respiration, neutralisation of acid by base, quicklime + water, rusting.",
      ["Exothermic reactions release heat."],
    ),
    q1(
      "kcchem2-a-energy-07",
      "foundation",
      "An endothermic reaction causes the surroundings to...",
      mcq(
        [
          "get hotter",
          "stay the same temperature",
          "get colder",
          "produce light only",
        ],
        2,
      ),
      "Get colder — energy is absorbed from the surroundings.",
      ["Absorbed heat is taken from surroundings, cooling them."],
    ),
    q1(
      "kcchem2-a-energy-08",
      "standard",
      "Which is NOT an exothermic process?",
      mcq(
        [
          "Burning of petrol",
          "Respiration",
          "Thermal decomposition of CaCO3",
          "Neutralisation of H2SO4 with NaOH",
        ],
        2,
      ),
      "Thermal decomposition of CaCO3 — it is endothermic.",
      ["Decomposition of limestone needs continuous heat = endothermic."],
    ),
    q1(
      "kcchem2-a-energy-09",
      "advanced",
      "Sketch/describe the energy profile of an exothermic reaction, marking activation energy and the reactant/product levels.",
      text([
        "reactants higher than products with a peak (activation energy) between",
        "energy profile: reactants level high, peak = Ea, products lower",
        "products below reactants with an energy hump",
      ]),
      "The profile starts at a high reactant level, rises to a peak (activation energy), then falls to a lower product level — a net energy release.",
      ["Ea is the peak; product level below reactant level = exothermic."],
    ),
    q1(
      "kcchem2-a-energy-10",
      "standard",
      "Ammonium chloride dissolves in water and the tube gets cold. Classify the process.",
      text([
        "endothermic — heat absorbed from surroundings",
        "endothermic dissolution",
      ]),
      "Endothermic — dissolving absorbs heat from the surroundings, cooling the tube.",
      ["Cooling surroundings = heat absorbed = endothermic."],
    ),
    q1(
      "kcchem2-a-energy-11",
      "foundation",
      "Which statement about endothermic reactions is correct?",
      mcq(
        [
          "Products have less energy than reactants",
          "Products have more energy than reactants",
          "They always release heat",
          "They need no activation energy",
        ],
        1,
      ),
      "Products have more energy than reactants because energy is absorbed.",
      ["Endothermic = energy stored in products."],
    ),
    q1(
      "kcchem2-a-energy-12",
      "standard",
      "Name the process in plants that is endothermic.",
      text([
        "photosynthesis",
        "photosynthesis — uses light energy to make glucose",
      ]),
      "Photosynthesis — plants absorb light energy to convert CO2 and water into glucose and oxygen.",
      ["Photosynthesis requires energy input."],
    ),
    q1(
      "kcchem2-a-energy-13",
      "foundation",
      "In an energy profile diagram the vertical axis represents...",
      mcq(
        ["time", "energy", "concentration", "temperature of reactants only"],
        1,
      ),
      "Energy — the vertical axis shows energy levels.",
      ["Energy profiles plot energy vs reaction progress."],
    ),
    q1(
      "kcchem2-a-energy-14",
      "standard",
      "Why does neutralisation of an acid by a base feel warm?",
      text([
        "neutralisation is exothermic — heat is released",
        "it releases energy to the surroundings",
      ]),
      "Neutralisation is exothermic, so heat energy is released and the mixture warms up.",
      ["Acid + base -> salt + water releases heat."],
    ),
    q1(
      "kcchem2-a-energy-15",
      "advanced",
      "Distinguish between activation energy and enthalpy change using an energy profile.",
      text([
        "Ea is the energy needed to start the reaction (peak); enthalpy change is the difference between product and reactant levels",
        "activation energy = hump height; enthalpy change = reactant-to-product difference",
      ]),
      "Activation energy is the minimum energy needed to reach the activated complex (the peak); the enthalpy change is the overall energy difference between products and reactants — negative for exothermic, positive for endothermic.",
      ["Ea measures the barrier; enthalpy change measures net energy."],
    ),
    q1(
      "kcchem2-a-energy-16",
      "foundation",
      "Combustion of a fuel is an example of...",
      mcq(["endothermic", "exothermic", "neutral", "photochemical"], 1),
      "Exothermic — burning releases heat and light.",
      ["Fuels release stored chemical energy when burned."],
    ),
    q1(
      "kcchem2-a-energy-17",
      "standard",
      "The reaction CaCO3 -> CaO + CO2 requires continuous heating. What type of reaction is it?",
      text(["endothermic", "endothermic decomposition"]),
      "Endothermic — heat must be supplied continuously for the decomposition to proceed.",
      ["Heating needed = energy absorbed."],
    ),
    q1(
      "kcchem2-a-energy-18",
      "advanced",
      "Two reactions have the same activation energy, but reaction X is exothermic and reaction Y is endothermic. On an energy profile, what differs between them?",
      text([
        "the position of the product level relative to the reactant level — X products lower, Y products higher",
        "X falls below reactants; Y rises above reactants",
      ]),
      "The peak (activation energy) is the same height in both; what differs is the product level — X ends below the reactant level (exothermic) while Y ends above it (endothermic).",
      ["Ea is the barrier; product level determines exo vs endo."],
    ),
    q1(
      "kcchem2-a-energy-19",
      "foundation",
      "Which reaction would make a cold pack work by absorbing heat?",
      mcq(
        [
          "Burning of fuel",
          "Dissolving ammonium nitrate in water",
          "Neutralisation of acid and alkali",
          "Respiration",
        ],
        1,
      ),
      "Dissolving ammonium nitrate absorbs heat — an endothermic process.",
      ["Cold packs rely on endothermic dissolution."],
    ),
    q1(
      "kcchem2-a-energy-20",
      "standard",
      "State what happens to the temperature of the surroundings in (a) exothermic and (b) endothermic reactions.",
      text([
        "(a) rises; (b) falls",
        "exothermic warms surroundings; endothermic cools them",
      ]),
      "(a) Exothermic: temperature of surroundings rises. (b) Endothermic: temperature of surroundings falls.",
      ["Heat flows out in exothermic, in from surroundings in endothermic."],
    ),
    q1(
      "kcchem2-a-energy-21",
      "standard",
      "Explain why the decomposition of limestone in a lime kiln needs a constant supply of fuel.",
      text([
        "CaCO3 decomposition is endothermic — fuel supplies the heat needed",
        "endothermic reaction requires continuous energy input",
      ]),
      "CaCO3 -> CaO + CO2 is endothermic; the kiln must keep burning fuel to supply the heat absorbed by the reaction.",
      ["Endothermic reactions need energy supplied."],
    ),
    q1(
      "kcchem2-a-energy-22",
      "foundation",
      "On an energy profile, the peak represents...",
      mcq(
        [
          "the final product energy",
          "the activated complex / activation energy",
          "the boiling point",
          "the catalyst",
        ],
        1,
      ),
      "The peak represents the activated complex at the activation energy.",
      ["Highest point = energy needed to start reaction."],
    ),
    q1(
      "kcchem2-a-energy-23",
      "advanced",
      "A reaction profile shows reactants and products at nearly the same level with a high peak. Is it exothermic or endothermic? Justify.",
      text([
        "endothermic — products are slightly above reactants, so energy is absorbed",
        "products above reactants = endothermic",
      ]),
      "Endothermic — the product level is above the reactant level, meaning the reaction absorbs a small amount of energy even though it is nearly energy-neutral.",
      ["Compare product vs reactant levels, not the peak height."],
    ),
    q1(
      "kcchem2-a-energy-24",
      "standard",
      "Give one practical use of an endothermic reaction and one of an exothermic reaction.",
      text([
        "cold packs use endothermic; self-heating packs or hand warmers use exothermic",
        "endothermic: cold packs; exothermic: heat packs, cooking",
      ]),
      "Endothermic: instant cold packs, refrigeration. Exothermic: self-heating food packs, hand warmers, cooking with gas.",
      ["Practical uses exploit heat absorption or release."],
    ),
  ],
});

const ratesOfReaction = makeConcept({
  slug: "rates-of-reaction",
  title: "Rates of reaction",
  summary:
    "Explain collision theory and describe how concentration, pressure, temperature, surface area and catalysts affect rate.",
  lesson: {
    objectives: [
      "Define rate of reaction and the collision theory",
      "Explain how concentration and surface area affect rate",
      "Explain how temperature, pressure and catalysts affect rate",
    ],
    explanation: [
      "Rate of reaction is how fast reactants are used up or products are formed — measured by change in mass, volume of gas or time taken. Collision theory states that reactions happen when particles collide with sufficient energy (activation energy) and correct orientation. Only a fraction of collisions are effective.",
      "Increasing concentration or pressure raises the number of particles per unit volume, so more collisions occur per second and the rate increases. Increasing surface area of a solid reactant (e.g. crushing a lump or powdering it) exposes more particles to collision, again increasing the rate. Finely divided solids react faster than lumps.",
      "Increasing temperature increases the kinetic energy of particles — more collisions occur AND a greater proportion have energy above the activation energy, so rate rises sharply. A catalyst provides an alternative pathway with lower activation energy, increasing the rate without being consumed. Catalysts are used industrially, e.g. iron in the Haber process and V2O5 in the Contact process.",
    ],
    keyFacts: [
      {
        title: "Collision theory",
        statement:
          "Reactions need collisions with enough energy (>= Ea) and correct orientation.",
      },
      {
        title: "Concentration/pressure",
        statement: "More particles per volume → more collisions → faster rate.",
      },
      {
        title: "Surface area",
        statement:
          "Smaller particles / larger surface area → more effective collisions.",
      },
      {
        title: "Temperature",
        statement:
          "Higher T → more collisions AND more collisions exceed Ea → faster rate.",
      },
      {
        title: "Catalyst",
        statement: "Lowers activation energy; faster rate; not used up.",
      },
    ],
    workedExample: {
      problem:
        "Why does powdered zinc react faster with acid than a zinc lump?",
      steps: [
        "Powder has a much larger surface area exposed to the acid.",
        "More particles collide with acid per second → faster rate.",
      ],
      answer:
        "Powdered zinc has greater surface area, so more zinc atoms collide with H+ ions per second and the rate increases.",
    },
    commonMistakes: [
      "Thinking catalysts are used up — they are regenerated",
      "Saying temperature only increases collision frequency — it also increases the fraction of effective collisions",
      "Confusing rate with total amount of product",
    ],
    realLifeLink:
      "Catalytic converters in cars speed up harmful exhaust reactions; powder detergents dissolve faster than bars; pressure cookers speed cooking by raising temperature.",
  },
  principles: [
    {
      kind: "principle",
      title: "Collision theory",
      statement:
        "A reaction occurs when particles collide with energy at least equal to the activation energy and with correct orientation.",
    },
    {
      kind: "principle",
      title: "Rate factors",
      statement:
        "Rate increases with concentration, pressure, temperature, surface area and the presence of a catalyst.",
    },
    {
      kind: "principle",
      title: "Catalyst action",
      statement:
        "A catalyst lowers activation energy by providing an alternative pathway; it is not consumed.",
    },
  ],
  questions: [
    q1(
      "kcchem2-a-rates-01",
      "foundation",
      "The rate of a reaction is defined as...",
      mcq(
        [
          "the total amount of product formed",
          "how fast reactants are used up or products are formed",
          "the time taken to reach equilibrium",
          "the energy released",
        ],
        1,
      ),
      "Rate is the speed of a reaction — change in concentration/mass/volume per unit time.",
      ["Rate = speed, not total yield."],
    ),
    q1(
      "kcchem2-a-rates-02",
      "foundation",
      "According to collision theory, a reaction occurs when particles collide with...",
      mcq(
        [
          "any energy at all",
          "enough energy and correct orientation",
          "a catalyst present",
          "low temperature",
        ],
        1,
      ),
      "Collisions need energy >= activation energy and correct orientation.",
      ["Effective collisions need sufficient energy + right orientation."],
    ),
    q1(
      "kcchem2-a-rates-03",
      "foundation",
      "Which change increases the rate of a reaction between a solid and a solution?",
      mcq(
        [
          "Using a larger lump of solid",
          "Powdering the solid",
          "Cooling the mixture",
          "Diluting the solution",
        ],
        1,
      ),
      "Powdering increases surface area → more collisions per second.",
      ["Larger surface area = faster rate."],
    ),
    q1(
      "kcchem2-a-rates-04",
      "standard",
      "Explain why increasing temperature increases the rate of a reaction.",
      text([
        "particles move faster so more collisions occur AND a greater proportion exceed activation energy",
        "higher T gives more frequent and more effective collisions",
      ]),
      "Higher temperature increases particle kinetic energy: collisions happen more often AND a larger fraction of them have energy above the activation energy, so the rate rises.",
      ["Temperature affects both collision frequency and effectiveness."],
    ),
    q1(
      "kcchem2-a-rates-05",
      "foundation",
      "A catalyst speeds up a reaction by...",
      mcq(
        [
          "being used up in the reaction",
          "lowering the activation energy",
          "increasing temperature",
          "increasing concentration",
        ],
        1,
      ),
      "A catalyst lowers activation energy, providing a faster pathway.",
      ["Catalyst = lower Ea, unchanged at end."],
    ),
    q1(
      "kcchem2-a-rates-06",
      "standard",
      "Why does increasing the concentration of a solution increase the rate of reaction?",
      text([
        "more particles per unit volume → more collisions per second",
        "higher concentration means more frequent collisions",
      ]),
      "Higher concentration packs more reacting particles into the same volume, so collisions occur more frequently per second and the rate increases.",
      ["Concentration increases collision frequency."],
    ),
    q1(
      "kcchem2-a-rates-07",
      "foundation",
      "Which gas reaction is speeded up by increasing pressure?",
      mcq(
        [
          "None — pressure has no effect",
          "Any reaction involving gases, e.g. N2 + 3H2 -> 2NH3",
          "Only reactions in solution",
          "Only endothermic reactions",
        ],
        1,
      ),
      "Increasing pressure compresses gases, raising particle concentration and collision frequency.",
      ["Pressure mainly affects gas reactions."],
    ),
    q1(
      "kcchem2-a-rates-08",
      "standard",
      "Magnesium ribbon reacts slowly with dilute HCl but rapidly with concentrated HCl. Explain.",
      text([
        "concentrated acid has more H+ ions → more frequent collisions with Mg",
        "higher [H+] increases collision rate",
      ]),
      "Concentrated HCl contains more H+ ions per cm3, so they collide with magnesium atoms more frequently and the rate increases.",
      ["Concentration → collision frequency → rate."],
    ),
    q1(
      "kcchem2-a-rates-09",
      "advanced",
      "A student measures the rate of reaction of marble chips with hydrochloric acid. Suggest two ways to make the reaction faster and explain each.",
      text([
        "use powdered marble (larger surface area) and use more concentrated acid or higher temperature",
        "smaller particles and higher concentration/temperature increase collisions",
      ]),
      "Powdering the marble increases surface area so more CaCO3 particles collide with H+; using concentrated acid or warming increases H+ concentration/particle energy, raising collision frequency and effectiveness.",
      ["Surface area, concentration and temperature all raise rate."],
    ),
    q1(
      "kcchem2-a-rates-10",
      "foundation",
      "Iron is used as a catalyst in which industrial process?",
      mcq(
        [
          "Contact process",
          "Haber process",
          "Fractional distillation",
          "Extraction of aluminium",
        ],
        1,
      ),
      "Iron catalyses the Haber process for ammonia manufacture.",
      ["Haber: N2 + 3H2 -> 2NH3 with Fe catalyst."],
    ),
    q1(
      "kcchem2-a-rates-11",
      "standard",
      "Explain how a catalyst increases the rate of a reaction using activation energy.",
      text([
        "it provides an alternative pathway with lower activation energy so more collisions are effective",
        "lower Ea means more particles have enough energy to react",
      ]),
      "The catalyst offers an alternative reaction pathway with a lower activation energy, so a larger fraction of collisions have sufficient energy and the rate increases without the catalyst being consumed.",
      ["Catalyst lowers Ea → more effective collisions."],
    ),
    q1(
      "kcchem2-a-rates-12",
      "foundation",
      "In the reaction between hydrochloric acid and sodium thiosulphate, the rate is measured by...",
      mcq(
        [
          "the mass of the flask",
          "the time taken for a cross to disappear through the cloudy suspension",
          "the colour of the solution",
          "the volume of water added",
        ],
        1,
      ),
      "The disappearing-cross experiment: faster clouding = faster reaction.",
      ["Rate measured by timing the obscuring of a mark."],
    ),
    q1(
      "kcchem2-a-rates-13",
      "standard",
      "Why does a reaction between two gases speed up when the pressure is increased?",
      text([
        "gas particles are squeezed closer → more collisions per second",
        "higher pressure = higher concentration of gas particles",
      ]),
      "Increasing pressure compresses the gas so more particles occupy each unit volume; collisions occur more frequently and the rate increases.",
      ["Pressure ↑ → particle concentration ↑ → collision frequency ↑."],
    ),
    q1(
      "kcchem2-a-rates-14",
      "foundation",
      "Which factor does NOT affect the rate of a reaction?",
      mcq(
        [
          "Concentration",
          "Surface area",
          "The colour of the reactants",
          "Presence of a catalyst",
        ],
        2,
      ),
      "Colour is a physical property and does not affect rate.",
      ["Rate depends on collision factors only."],
    ),
    q1(
      "kcchem2-a-rates-15",
      "advanced",
      "Explain why a small rise in temperature produces a much larger increase in rate than a small rise in concentration does.",
      text([
        "temperature raises both collision frequency and the fraction of collisions exceeding Ea",
        "more collisions are effective at higher T, not just more frequent",
      ]),
      "Increasing temperature not only increases collision frequency but also raises the proportion of collisions with energy above the activation energy; concentration only increases frequency, so temperature has a stronger effect.",
      ["T affects frequency AND effectiveness; concentration only frequency."],
    ),
    q1(
      "kcchem2-a-rates-16",
      "standard",
      "Coal dust in mines can explode while large lumps burn slowly. Explain using rate theory.",
      text([
        "dust has huge surface area → rapid oxidation releases heat faster than it dissipates",
        "fine particles react much faster, causing explosive combustion",
      ]),
      "Coal dust has a very large surface area exposed to oxygen, so oxidation occurs extremely fast; the heat released cannot escape, causing an explosion.",
      ["Surface area controls how fast oxidation proceeds."],
    ),
    q1(
      "kcchem2-a-rates-17",
      "foundation",
      "Which of these measures the rate of a gas-producing reaction?",
      mcq(
        [
          "Mass of the flask",
          "Volume of gas collected per unit time",
          "Colour of the solution",
          "Temperature of the room",
        ],
        1,
      ),
      "Gas volume collected per unit time measures rate.",
      ["Rate = gas volume/time."],
    ),
    q1(
      "kcchem2-a-rates-18",
      "standard",
      "What is meant by an 'effective collision' in collision theory?",
      text([
        "a collision with energy >= activation energy and correct orientation that leads to reaction",
        "collision energetic enough and correctly oriented to form products",
      ]),
      "An effective collision is one where particles collide with energy at least equal to the activation energy AND in the correct orientation, so a reaction occurs.",
      ["Effective = enough energy + right orientation."],
    ),
    q1(
      "kcchem2-a-rates-19",
      "standard",
      "Enzymes in the body are biological catalysts. State two ways they speed up reactions.",
      text([
        "lower activation energy and provide a surface for reactants to meet",
        "reduce Ea; bring substrates together",
      ]),
      "Enzymes lower the activation energy and hold reactant molecules in the right orientation so effective collisions are more likely — they are not consumed.",
      ["Enzymes = biological catalysts lowering Ea."],
    ),
    q1(
      "kcchem2-a-rates-20",
      "foundation",
      "Which change would DECREASE the rate of a reaction?",
      mcq(
        [
          "Adding a catalyst",
          "Increasing temperature",
          "Diluting the reactant solution",
          "Powdering a solid reactant",
        ],
        2,
      ),
      "Diluting lowers concentration → fewer collisions per second.",
      ["Lower concentration = slower rate."],
    ),
    q1(
      "kcchem2-a-rates-21",
      "advanced",
      "In the Haber process iron is the catalyst. Explain why the catalyst does not appear in the overall equation N2 + 3H2 -> 2NH3.",
      text([
        "it is regenerated unchanged — catalysts speed the reaction but are not consumed",
        "catalyst is unchanged at the end of the reaction",
      ]),
      "The iron catalyst provides a lower-energy pathway and is recovered unchanged, so it does not appear among reactants or products in the overall equation.",
      ["Catalysts are not consumed."],
    ),
    q1(
      "kcchem2-a-rates-22",
      "standard",
      "Why does stirring a reaction mixture usually increase the rate?",
      text([
        "it keeps particles mixed so collisions occur more evenly and frequently",
        "stirring increases collision frequency between reactant particles",
      ]),
      "Stirring distributes particles evenly and increases the frequency of collisions between reactants, raising the rate.",
      ["Stirring → better mixing → more collisions."],
    ),
    q1(
      "kcchem2-a-rates-23",
      "foundation",
      "A reaction is faster when the reactant is a powder rather than lumps because...",
      mcq(
        [
          "powders are always more reactive chemically",
          "powders have greater surface area in contact with other reactants",
          "powders have lower activation energy",
          "powders absorb more heat",
        ],
        1,
      ),
      "Powder exposes more particles to collision — larger surface area.",
      ["Surface area, not intrinsic reactivity, changes."],
    ),
    q1(
      "kcchem2-a-rates-24",
      "standard",
      "Sketch a graph of gas volume vs time for a reaction that starts fast and slows down. What does the gradient represent?",
      text([
        "gradient = rate of reaction; steep at first then flattening as reactants are used up",
        "steep then flat curve; gradient is the rate",
      ]),
      "The curve starts steep and flattens as reactants are consumed; the gradient at any point gives the rate of gas production at that time.",
      ["Gradient of volume-time graph = rate."],
    ),
  ],
});

const electrolysis = makeConcept({
  slug: "electrolysis",
  title: "Electrolysis",
  summary:
    "Describe electrolysis of molten and aqueous compounds, identify electrodes and predict the products at each electrode.",
  lesson: {
    objectives: [
      "Define electrolysis and describe the cell used",
      "State what happens at the anode and cathode",
      "Predict products for molten and aqueous electrolysis",
    ],
    explanation: [
      "Electrolysis is the decomposition of an ionic compound by an electric current passed through it, either molten or in aqueous solution. The compound is called the electrolyte; it must contain free-moving ions, which is why molten ionic compounds and aqueous solutions conduct while solid ionic compounds do not.",
      "The cell has two electrodes dipped into the electrolyte connected to a DC supply. At the anode (positive electrode) negative ions (anions) are attracted and discharged — oxidation occurs. At the cathode (negative electrode) positive ions (cations) are attracted and discharged — reduction occurs. For molten NaCl: chlorine is released at the anode and sodium metal at the cathode.",
      "For aqueous solutions the situation is more complex: hydrogen ions from water compete with metal cations at the cathode (hydrogen is released for most metals except very reactive ones like sodium/potassium where the metal is deposited), and hydroxide ions compete with other anions at the anode (oxygen is released from water unless the anion is a concentrated halide like Cl-). Electrolysis is used to extract reactive metals (Na, Al, Mg), purify copper and manufacture chemicals like chlorine and sodium hydroxide.",
    ],
    keyFacts: [
      {
        title: "Electrolyte",
        statement:
          "Ionic compound molten or in solution containing free-moving ions.",
      },
      {
        title: "Anode",
        statement: "Positive electrode; anions discharged; oxidation.",
      },
      {
        title: "Cathode",
        statement: "Negative electrode; cations discharged; reduction.",
      },
      {
        title: "Molten NaCl",
        statement: "Cl2 at anode; Na at cathode.",
      },
      {
        title: "Uses",
        statement: "Extract Na, Al, Mg; purify Cu; make Cl2 and NaOH.",
      },
    ],
    workedExample: {
      problem:
        "What is produced at each electrode during electrolysis of molten lead(II) bromide?",
      steps: [
        "PbBr2 -> Pb2+ + 2Br- when molten.",
        "Cathode: Pb2+ + 2e- -> Pb (metal). Anode: 2Br- -> Br2 + 2e- (bromine).",
      ],
      answer: "Lead metal at the cathode and bromine gas at the anode.",
    },
    commonMistakes: [
      "Reversing anode/cathode — anode is positive in electrolysis",
      "Thinking solid ionic compounds conduct — they need to be molten or dissolved",
      "Forgetting that in aqueous solutions H+ and OH- from water can compete",
    ],
    realLifeLink:
      "Aluminium for drinks cans is extracted by electrolysis of molten alumina; copper for wiring is purified by electrolysis; chlor-alkali plants produce chlorine, hydrogen and NaOH.",
  },
  principles: [
    {
      kind: "definition",
      title: "Electrolysis",
      statement:
        "The decomposition of an ionic compound by an electric current.",
    },
    {
      kind: "definition",
      title: "Electrolyte",
      statement:
        "A compound (molten or aqueous) containing free-moving ions that conducts electricity.",
    },
    {
      kind: "convention",
      title: "Electrode polarity",
      statement:
        "In electrolysis the anode is positive and the cathode is negative (opposite to a galvanic cell).",
    },
    {
      kind: "principle",
      title: "Discharge rule",
      statement:
        "Cations move to the cathode and anions to the anode, where they are discharged.",
    },
  ],
  questions: [
    q1(
      "kcchem2-a-elec-01",
      "foundation",
      "Electrolysis is...",
      mcq(
        [
          "the generation of electricity from chemicals",
          "the decomposition of an ionic compound by electric current",
          "the melting of an ionic compound",
          "the reaction of acids with metals",
        ],
        1,
      ),
      "Electrolysis decomposes an ionic compound using electricity.",
      ["Electrolysis = electric decomposition."],
    ),
    q1(
      "kcchem2-a-elec-02",
      "foundation",
      "For a compound to act as an electrolyte it must...",
      mcq(
        [
          "be covalent",
          "contain free-moving ions (molten or in solution)",
          "be a metal",
          "be a gas",
        ],
        1,
      ),
      "Electrolytes need free-moving ions — molten or dissolved ionic compounds.",
      ["Free ions are required to carry current."],
    ),
    q1(
      "kcchem2-a-elec-03",
      "foundation",
      "During electrolysis, positive ions move towards the...",
      mcq(["anode", "cathode", "battery", "electrolyte surface"], 1),
      "Cations move to the cathode (negative electrode).",
      ["Opposite charges attract."],
    ),
    q1(
      "kcchem2-a-elec-04",
      "standard",
      "In electrolysis, oxidation occurs at the...",
      mcq(
        [
          "cathode — negative electrode",
          "anode — positive electrode",
          "electrolyte",
          "power supply",
        ],
        1,
      ),
      "Oxidation (loss of electrons) occurs at the anode.",
      ["Anode = positive = oxidation in electrolysis."],
    ),
    q1(
      "kcchem2-a-elec-05",
      "foundation",
      "What is produced at the cathode during electrolysis of molten sodium chloride?",
      mcq(["Chlorine", "Sodium", "Oxygen", "Hydrogen"], 1),
      "Sodium metal is deposited at the cathode.",
      ["Na+ gains electrons at cathode."],
    ),
    q1(
      "kcchem2-a-elec-06",
      "standard",
      "What is produced at the anode during electrolysis of molten sodium chloride?",
      mcq(["Sodium", "Chlorine gas", "Oxygen gas", "Hydrogen gas"], 1),
      "Chlorine gas is released at the anode.",
      ["Cl- ions lose electrons at anode -> Cl2."],
    ),
    q1(
      "kcchem2-a-elec-07",
      "standard",
      "Why does solid sodium chloride NOT conduct electricity, but molten NaCl does?",
      text([
        "in solid the ions are fixed in the lattice; molten the ions are free to move",
        "ions must be free to carry charge",
      ]),
      "In solid NaCl the ions are held in fixed positions and cannot move; when molten the ions are free to move and carry charge.",
      ["Conductivity needs mobile ions."],
    ),
    q1(
      "kcchem2-a-elec-08",
      "foundation",
      "The electrodes used in electrolysis are made of...",
      mcq(
        [
          "plastic",
          "inert materials such as graphite or platinum",
          "sodium",
          "chlorine",
        ],
        1,
      ),
      "Inert electrodes like graphite or platinum are used so they are not consumed.",
      ["Electrodes must not react with products."],
    ),
    q1(
      "kcchem2-a-elec-09",
      "advanced",
      "During electrolysis of aqueous copper(II) sulphate using inert electrodes, copper is deposited at the cathode but oxygen is released at the anode. Explain why the anode product differs from the molten case.",
      text([
        "OH- ions from water are discharged at the anode producing O2 instead of SO4 2- which is not discharged",
        "water's hydroxide ions compete at the anode and are oxidised to oxygen",
      ]),
      "In aqueous solution, OH- ions from water are discharged at the anode (4OH- -> O2 + 2H2O + 4e-), releasing oxygen; sulphate ions are not discharged. Copper ions are reduced at the cathode.",
      ["Aqueous electrolysis involves H+ and OH- competition."],
    ),
    q1(
      "kcchem2-a-elec-10",
      "standard",
      "Name two industrial uses of electrolysis.",
      text([
        "extraction of aluminium and purification of copper",
        "extracting Na/Al/Mg; making chlorine and NaOH",
        "any two: metal extraction, copper purification, chlor-alkali manufacture",
      ]),
      "Any two: extraction of reactive metals (Na, Al, Mg), purification of copper, manufacture of chlorine/NaOH/hydrogen (chlor-alkali process).",
      ["Electrolysis is used for metals and chemicals."],
    ),
    q1(
      "kcchem2-a-elec-11",
      "foundation",
      "Which substance is a suitable electrolyte?",
      mcq(
        ["Solid NaCl", "Molten NaCl", "Sugar solution", "Distilled water"],
        1,
      ),
      "Molten NaCl has free-moving ions and conducts.",
      ["Need mobile ions."],
    ),
    q1(
      "kcchem2-a-elec-12",
      "standard",
      "During electrolysis of molten lead(II) bromide, what forms at the cathode?",
      text(["lead metal", "Pb — lead is deposited at the cathode"]),
      "Lead metal forms at the cathode: Pb2+ + 2e- -> Pb.",
      ["Pb2+ is reduced at the cathode."],
    ),
    q1(
      "kcchem2-a-elec-13",
      "foundation",
      "At the anode during electrolysis...",
      mcq(
        [
          "cations gain electrons",
          "anions lose electrons",
          "metal is deposited",
          "reduction occurs",
        ],
        1,
      ),
      "Anions are attracted to the anode and lose electrons (oxidation).",
      ["Anode = oxidation."],
    ),
    q1(
      "kcchem2-a-elec-14",
      "advanced",
      "Why is cryolite added to the molten alumina in aluminium extraction?",
      text([
        "it lowers the melting point of alumina so less energy is needed",
        "cryolite acts as a flux reducing the operating temperature",
      ]),
      "Cryolite lowers the melting point of the alumina mixture, reducing the huge energy needed to keep it molten.",
      ["Flux lowers melting point."],
    ),
    q1(
      "kcchem2-a-elec-15",
      "standard",
      "What gas is produced at the anode during electrolysis of dilute sulphuric acid using inert electrodes?",
      mcq(["Hydrogen", "Oxygen", "Chlorine", "Sulphur dioxide"], 1),
      "Oxygen is released from water at the anode.",
      ["OH- -> O2 at anode."],
    ),
    q1(
      "kcchem2-a-elec-16",
      "foundation",
      "In electrolysis the cathode is the...",
      mcq(
        ["positive electrode", "negative electrode", "anode", "an electrolyte"],
        1,
      ),
      "Cathode = negative electrode in electrolysis.",
      ["Cations (positive) go to the negative cathode."],
    ),
    q1(
      "kcchem2-a-elec-17",
      "standard",
      "Write the half-equation for the discharge of chloride ions at the anode.",
      text([
        "2Cl- -> Cl2 + 2e-",
        "2Cl- -> Cl2 + 2 electrons",
        "Cl- -> 1/2 Cl2 + e-",
      ]),
      "2Cl- -> Cl2 + 2e- — two chloride ions lose one electron each to form chlorine gas.",
      ["Balance charge and atoms."],
    ),
    q1(
      "kcchem2-a-elec-18",
      "advanced",
      "During electrolysis of brine (concentrated NaCl solution), the products are chlorine at the anode, hydrogen at the cathode and NaOH in solution. Name this industrial process.",
      text(["chlor-alkali process", "the chlor-alkali industry"]),
      "This is the chlor-alkali process — electrolysis of brine produces chlorine, hydrogen and sodium hydroxide.",
      ["Brine electrolysis = chlor-alkali."],
    ),
    q1(
      "kcchem2-a-elec-19",
      "foundation",
      "Copper is purified by electrolysis using...",
      mcq(
        [
          "impure copper anode and pure copper cathode",
          "two carbon electrodes",
          "copper sulphate electrolyte only",
          "molten copper",
        ],
        0,
      ),
      "Impure copper is the anode and pure copper the cathode in a copper(II) sulphate electrolyte.",
      ["Copper refining: anode impure, cathode pure."],
    ),
    q1(
      "kcchem2-a-elec-20",
      "standard",
      "State the products of electrolysis of molten magnesium chloride.",
      text(["magnesium at cathode and chlorine at anode", "Mg + Cl2"]),
      "Magnesium metal at the cathode and chlorine gas at the anode.",
      ["Mg2+ reduced at cathode; Cl- oxidised at anode."],
    ),
    q1(
      "kcchem2-a-elec-21",
      "advanced",
      "Why can aluminium only be extracted by electrolysis and not by reduction with carbon like iron?",
      text([
        "aluminium is very reactive — carbon cannot reduce its oxide; electrolysis is needed",
        "Al is above carbon in the reactivity series so chemical reduction fails",
      ]),
      "Aluminium is too reactive — carbon cannot reduce Al2O3 because aluminium is higher in the reactivity series; electrolysis of molten alumina is required.",
      ["Reactive metals need electrolysis."],
    ),
    q1(
      "kcchem2-a-elec-22",
      "standard",
      "What is the role of the electrolyte in the electrolysis cell?",
      text([
        "to carry ions to the electrodes and complete the circuit",
        "it conducts electricity by moving ions between electrodes",
      ]),
      "The electrolyte completes the circuit by carrying ions between the electrodes, allowing current to flow through the cell.",
      ["Ions carry charge through the electrolyte."],
    ),
    q1(
      "kcchem2-a-elec-23",
      "foundation",
      "During electrolysis, reduction occurs at the...",
      mcq(["anode", "cathode", "electrolyte", "power source"], 1),
      "Reduction (gain of electrons) occurs at the cathode.",
      ["Cathode = reduction."],
    ),
    q1(
      "kcchem2-a-elec-24",
      "standard",
      "Why does electrolysis of aqueous NaCl(aq) produce hydrogen at the cathode rather than sodium?",
      text([
        "H+ ions from water are discharged preferentially over Na+",
        "hydrogen is less reactive so its ions are discharged first",
      ]),
      "In aqueous solution, H+ ions from water are more easily discharged than Na+ ions, so hydrogen gas is released at the cathode instead of sodium metal.",
      ["Aqueous electrolysis involves competition from H+/OH-."],
    ),
  ],
});

const chemicalCells = makeConcept({
  slug: "chemical-cells-and-batteries",
  title: "Chemical cells and batteries",
  summary:
    "Describe the simple voltaic cell, state the cell notation, explain EMF and describe common dry cells and accumulators.",
  lesson: {
    objectives: [
      "Describe the construction of a simple chemical cell",
      "Write cell notation for a voltaic cell",
      "Explain the principle of dry cells and lead-acid accumulators",
    ],
    explanation: [
      "A chemical (voltaic or galvanic) cell converts chemical energy into electrical energy through a spontaneous redox reaction. In the simple Daniel cell, two different metals are dipped into solutions of their own ions (e.g. Zn in ZnSO4 and Cu in CuSO4) connected by a salt bridge and an external circuit. Electrons flow through the wire from the more reactive metal (anode, negative) to the less reactive metal (cathode, positive).",
      "In the cell Zn | Zn2+(aq) || Cu2+(aq) | Cu, the left side is the anode (oxidation: Zn -> Zn2+ + 2e-) and the right side the cathode (reduction: Cu2+ + 2e- -> Cu). The salt bridge (often KNO3 or KCl in agar) completes the circuit by allowing ions to flow, preventing charge build-up. The electromotive force (EMF) is the voltage produced — the greater the difference in reactivity between the two metals, the higher the EMF.",
      "Dry cells are portable batteries: the Leclanché cell uses a zinc anode, a carbon cathode surrounded by manganese(IV) oxide depolariser, and ammonium chloride electrolyte — used in torches and radios. The lead-acid accumulator has a lead anode and lead(IV) oxide cathode in sulphuric acid; it is rechargeable — discharging converts both electrodes to lead(II) sulphate and the electrolyte to water, while charging reverses the process. Accumulators are used in cars and UPS systems.",
    ],
    keyFacts: [
      {
        title: "Voltaic cell",
        statement:
          "Converts chemical energy to electrical energy via spontaneous redox.",
      },
      {
        title: "Anode (cell)",
        statement:
          "Negative electrode; oxidation; more reactive metal dissolves.",
      },
      {
        title: "Cathode (cell)",
        statement: "Positive electrode; reduction; metal deposited.",
      },
      {
        title: "Salt bridge",
        statement: "Completes circuit by ion flow; prevents charge build-up.",
      },
      {
        title: "Accumulator",
        statement: "Lead/lead(IV) oxide in H2SO4; rechargeable; used in cars.",
      },
    ],
    workedExample: {
      problem:
        "In a cell Mg | Mg2+(aq) || Cu2+(aq) | Cu, which electrode is the anode and what happens there?",
      steps: [
        "Mg is more reactive than Cu, so Mg is the anode.",
        "At the anode: Mg -> Mg2+ + 2e- (oxidation).",
      ],
      answer:
        "The magnesium electrode is the anode; magnesium atoms lose electrons and dissolve as Mg2+ ions.",
    },
    commonMistakes: [
      "Thinking the anode is positive in ALL cells — in a voltaic cell it is negative",
      "Forgetting the salt bridge role — it completes the circuit ionically",
      "Thinking dry cells are rechargeable — only accumulators are",
    ],
    realLifeLink:
      "Car batteries are lead-acid accumulators; phone/torch batteries are dry cells; fuel cells in some vehicles generate electricity from hydrogen and oxygen.",
  },
  principles: [
    {
      kind: "definition",
      title: "Voltaic/galvanic cell",
      statement:
        "A device that converts chemical energy into electrical energy through a spontaneous redox reaction.",
    },
    {
      kind: "convention",
      title: "Cell notation",
      statement:
        "Anode | electrolyte || electrolyte | cathode; anode on the left, cathode on the right.",
    },
    {
      kind: "principle",
      title: "Cell polarity",
      statement:
        "In a voltaic cell the anode is negative (oxidation) and the cathode is positive (reduction) — opposite to electrolysis.",
    },
    {
      kind: "principle",
      title: "EMF",
      statement:
        "The voltage of a cell depends on the difference in reactivity of the two metals.",
    },
  ],
  questions: [
    q1(
      "kcchem2-a-cell-01",
      "foundation",
      "A chemical cell converts...",
      mcq(
        [
          "electrical energy to chemical energy",
          "chemical energy to electrical energy",
          "heat energy to light",
          "chemical energy to heat only",
        ],
        1,
      ),
      "A voltaic cell converts chemical energy into electrical energy.",
      ["Cells produce electricity from redox reactions."],
    ),
    q1(
      "kcchem2-a-cell-02",
      "foundation",
      "In a simple voltaic cell the electrodes are made of...",
      mcq(
        [
          "two different metals",
          "two identical metals",
          "carbon and plastic",
          "the same metal twice",
        ],
        0,
      ),
      "Two different metals are needed to create a potential difference.",
      ["Different metals = different reactivity."],
    ),
    q1(
      "kcchem2-a-cell-03",
      "standard",
      "In a Zn/Cu voltaic cell, which metal is the anode?",
      mcq(["Copper", "Zinc", "Both", "Neither"], 1),
      "Zinc is the anode — it is more reactive and is oxidised.",
      ["More reactive metal = anode."],
    ),
    q1(
      "kcchem2-a-cell-04",
      "foundation",
      "The salt bridge in a voltaic cell is used to...",
      mcq(
        [
          "hold the electrodes up",
          "complete the circuit by allowing ions to flow",
          "increase the voltage",
          "prevent the reaction",
        ],
        1,
      ),
      "The salt bridge completes the circuit ionically and prevents charge build-up.",
      ["Ions must flow to balance charge."],
    ),
    q1(
      "kcchem2-a-cell-05",
      "standard",
      "Write the cell notation for a zinc-copper cell.",
      text([
        "Zn | Zn2+(aq) || Cu2+(aq) | Cu",
        "Zn/Zn2+ // Cu2+/Cu",
        "Zn | Zn2+ || Cu2+ | Cu",
      ]),
      "Zn | Zn2+(aq) || Cu2+(aq) | Cu — anode (Zn) on the left, cathode (Cu) on the right.",
      ["Anode on left, single | for phase boundary, || for salt bridge."],
    ),
    q1(
      "kcchem2-a-cell-06",
      "foundation",
      "At the cathode of a voltaic cell...",
      mcq(
        [
          "the metal dissolves",
          "reduction occurs and metal is deposited",
          "oxidation occurs",
          "ions move to the anode",
        ],
        1,
      ),
      "Cathode = positive = reduction; metal ions gain electrons and deposit.",
      ["Cathode = reduction in a cell."],
    ),
    q1(
      "kcchem2-a-cell-07",
      "standard",
      "What is the EMF of a cell?",
      text([
        "the voltage (potential difference) produced by the cell",
        "the electromotive force — the electrical potential difference between electrodes",
      ]),
      "EMF (electromotive force) is the voltage produced by the cell, arising from the difference in reactivity between the two metals.",
      ["EMF = cell voltage."],
    ),
    q1(
      "kcchem2-a-cell-08",
      "foundation",
      "Which pair of metals would give the HIGHEST EMF in a simple cell?",
      mcq(["Zn and Cu", "Mg and Cu", "Fe and Cu", "Ni and Cu"], 1),
      "Mg and Cu have the greatest difference in reactivity → highest EMF.",
      ["Bigger reactivity gap = higher voltage."],
    ),
    q1(
      "kcchem2-a-cell-09",
      "advanced",
      "Write the half-equations for the Zn/Cu voltaic cell at each electrode.",
      text([
        "anode: Zn -> Zn2+ + 2e-; cathode: Cu2+ + 2e- -> Cu",
        "Zn loses electrons at anode; Cu2+ gains at cathode",
      ]),
      "Anode (oxidation): Zn -> Zn2+ + 2e-. Cathode (reduction): Cu2+ + 2e- -> Cu.",
      ["Oxidation at anode, reduction at cathode."],
    ),
    q1(
      "kcchem2-a-cell-10",
      "standard",
      "In a Daniell cell, what is observed at the copper electrode?",
      text([
        "copper metal is deposited and the electrode gains mass",
        "Cu2+ ions gain electrons and plate out as Cu",
      ]),
      "Copper(II) ions are reduced at the cathode and copper metal plates onto the electrode, so it gains mass.",
      ["Reduction deposits Cu."],
    ),
    q1(
      "kcchem2-a-cell-11",
      "foundation",
      "A dry cell (e.g. in a torch) uses...",
      mcq(
        [
          "lead and sulphuric acid",
          "zinc and manganese(IV) oxide with ammonium chloride electrolyte",
          "copper and zinc in salt solution",
          "pure hydrogen and oxygen",
        ],
        1,
      ),
      "The Leclanché dry cell uses Zn anode, carbon cathode with MnO2 depolariser and NH4Cl electrolyte.",
      ["Dry cells are non-rechargeable batteries."],
    ),
    q1(
      "kcchem2-a-cell-12",
      "standard",
      "What is a lead-acid accumulator used for?",
      text([
        "car batteries and other rechargeable applications",
        "starting cars — it is rechargeable",
        "any two: car batteries, UPS, motorcycles",
      ]),
      "Lead-acid accumulators are rechargeable batteries used in car starting systems, UPS units and motorcycles.",
      ["Accumulators are rechargeable."],
    ),
    q1(
      "kcchem2-a-cell-13",
      "foundation",
      "During discharge of a lead-acid accumulator, the electrolyte (sulphuric acid) becomes...",
      mcq(
        ["more concentrated", "more dilute / water", "unchanged", "solid"],
        1,
      ),
      "Sulphuric acid is consumed and converted to water — density falls.",
      ["Discharge converts H2SO4 to H2O."],
    ),
    q1(
      "kcchem2-a-cell-14",
      "advanced",
      "Explain why a voltaic cell stops working if the salt bridge is removed.",
      text([
        "the circuit is broken — ions cannot flow to balance charge build-up",
        "without the salt bridge charge accumulates and the reaction halts",
      ]),
      "The salt bridge completes the circuit by allowing ions to flow; without it charge builds up at the electrodes and the cell reaction stops.",
      ["Salt bridge = ionic completion of circuit."],
    ),
    q1(
      "kcchem2-a-cell-15",
      "standard",
      "Which metal would form the cathode if paired with zinc: copper or magnesium? Explain.",
      text([
        "copper — it is less reactive, so Zn is the anode and Cu the cathode",
        "Cu is below Zn in reactivity series",
      ]),
      "Copper is less reactive than zinc, so zinc is oxidised at the anode and copper ions are reduced at the cathode.",
      ["Less reactive metal = cathode."],
    ),
    q1(
      "kcchem2-a-cell-16",
      "foundation",
      "In cell notation Zn | Zn2+(aq) || Cu2+(aq) | Cu, the symbol || represents...",
      mcq(
        [
          "the electrodes",
          "the salt bridge",
          "the wire",
          "the electrolyte only",
        ],
        1,
      ),
      "|| represents the salt bridge joining the two half-cells.",
      ["Double line = salt bridge."],
    ),
    q1(
      "kcchem2-a-cell-17",
      "standard",
      "What is a depolariser in a dry cell?",
      text([
        "a substance (e.g. MnO2) that prevents hydrogen build-up at the cathode",
        "MnO2 removes hydrogen bubbles so the cell keeps working",
      ]),
      "The depolariser (manganese(IV) oxide) reacts with hydrogen produced at the cathode, preventing a hydrogen layer that would polarise and stop the cell.",
      ["Depolariser removes H2 build-up."],
    ),
    q1(
      "kcchem2-a-cell-18",
      "advanced",
      "A cell is made of iron and copper electrodes. Predict which electrode dissolves and the direction of electron flow.",
      text([
        "iron dissolves (anode); electrons flow through the wire from Fe to Cu",
        "Fe -> Fe2+ + 2e- at anode; e- flow Fe to Cu",
      ]),
      "Iron is more reactive, so it is the anode: Fe -> Fe2+ + 2e-. Electrons flow through the external wire from iron to copper, where Cu2+ is reduced.",
      ["More reactive metal = anode, electrons flow to less reactive."],
    ),
    q1(
      "kcchem2-a-cell-19",
      "foundation",
      "The overall reaction in a Daniell cell is...",
      mcq(
        [
          "Zn + Cu2+ -> Zn2+ + Cu",
          "Zn + Cu -> Zn2+ + Cu2+",
          "Cu + Zn2+ -> Cu2+ + Zn",
          "Zn2+ + Cu2+ -> Zn + Cu",
        ],
        0,
      ),
      "Zn + Cu2+ -> Zn2+ + Cu — zinc reduces copper ions.",
      ["Combine the two half-equations."],
    ),
    q1(
      "kcchem2-a-cell-20",
      "standard",
      "Name the electrolyte typically used in the simple school voltaic cell demonstration.",
      text([
        "solutions of the metals' own ions — e.g. ZnSO4 and CuSO4",
        "metal salt solutions like zinc sulphate and copper sulphate",
      ]),
      "The half-cells contain solutions of the electrodes' own ions, e.g. ZnSO4(aq) and CuSO4(aq), with a salt bridge between them.",
      ["Each half-cell has the metal ion solution."],
    ),
    q1(
      "kcchem2-a-cell-21",
      "advanced",
      "A student connects magnesium and copper electrodes. Predict the products at each electrode and explain the cell reaction.",
      text([
        "Mg dissolves at anode (Mg -> Mg2+ + 2e-); Cu deposits at cathode (Cu2+ + 2e- -> Cu)",
        "anode: Mg oxidised; cathode: Cu2+ reduced",
      ]),
      "Magnesium is more reactive so it is oxidised at the anode (Mg -> Mg2+ + 2e-); copper(II) ions are reduced at the cathode (Cu2+ + 2e- -> Cu). Overall: Mg + Cu2+ -> Mg2+ + Cu.",
      ["Apply anode=oxidation, cathode=reduction."],
    ),
    q1(
      "kcchem2-a-cell-22",
      "foundation",
      "Batteries in phones are examples of...",
      mcq(
        [
          "voltaic cells",
          "electrolytic cells",
          "fuel cells only",
          "accumulators",
        ],
        0,
      ),
      "Phone batteries are dry cells — a type of voltaic cell producing electricity from chemical energy.",
      ["Batteries convert chemical to electrical energy."],
    ),
    q1(
      "kcchem2-a-cell-23",
      "standard",
      "What is meant by 'charging' a lead-acid accumulator?",
      text([
        "passing current through it to reverse the discharge reactions and restore the electrodes",
        "electrolysis reverses discharge — PbSO4 converted back to Pb and PbO2",
      ]),
      "Charging forces current through the cell in reverse, converting lead(II) sulphate back to lead and lead(IV) oxide and regenerating sulphuric acid.",
      ["Charging is reverse of discharge."],
    ),
    q1(
      "kcchem2-a-cell-24",
      "standard",
      "State two differences between a voltaic cell and an electrolytic cell.",
      text([
        "voltaic produces electricity (anode negative); electrolytic uses electricity (anode positive)",
        "cell converts chemical to electrical; electrolysis converts electrical to chemical",
      ]),
      "A voltaic cell converts chemical energy to electrical energy with a negative anode; an electrolytic cell uses electrical energy to drive a non-spontaneous reaction with a positive anode.",
      ["Direction of energy conversion and electrode polarity differ."],
    ),
  ],
});

const haberProcess = makeConcept({
  slug: "haber-process",
  title: "The Haber process",
  summary:
    "Describe the manufacture of ammonia: raw materials, conditions, catalyst and uses of the product.",
  lesson: {
    objectives: [
      "State the raw materials and overall equation for ammonia manufacture",
      "Explain the conditions used and why they are chosen",
      "Describe the uses of ammonia",
    ],
    explanation: [
      "The Haber process manufactures ammonia (NH3) from nitrogen and hydrogen: N2(g) + 3H2(g) -> 2NH3(g). Nitrogen is obtained from air (about 78%) and hydrogen is produced by reacting natural gas (methane) with steam. The reaction is reversible and exothermic.",
      "The conditions chosen are a compromise between yield and rate. A temperature of about 450 C is used — high enough for a reasonable rate with the iron catalyst, but low enough to favour the exothermic forward reaction. A pressure of about 200 atmospheres favours the forward reaction because 4 volumes of gas form 2 volumes, so high pressure shifts equilibrium towards ammonia. An iron catalyst (with promoters like Al2O3 and K2O) speeds up the reaction without being consumed. Unreacted gases are recycled.",
      "Ammonia is used mainly to manufacture fertilisers (ammonium nitrate, ammonium sulphate, urea) which boost crop yields — crucial for feeding Kenya's growing population. It is also used to make nitric acid (for more fertilisers and explosives), synthetic fibres like nylon, and refrigerants.",
    ],
    keyFacts: [
      {
        title: "Equation",
        statement: "N2(g) + 3H2(g) -> 2NH3(g) — reversible, exothermic.",
      },
      {
        title: "Raw materials",
        statement: "N2 from air; H2 from natural gas + steam.",
      },
      {
        title: "Conditions",
        statement:
          "~450 C, ~200 atm, iron catalyst — a compromise between yield and rate.",
      },
      {
        title: "Uses",
        statement:
          "Fertilisers (ammonium nitrate, urea), nitric acid, nylon, refrigerants.",
      },
    ],
    workedExample: {
      problem:
        "Why is a temperature of about 450 C used in the Haber process rather than a lower temperature?",
      steps: [
        "Lower temperature favours yield (exothermic forward reaction).",
        "But rate would be too slow without a catalyst working fast enough.",
        "450 C balances reasonable yield with acceptable rate.",
      ],
      answer:
        "450 C is a compromise: low enough to give a decent yield of ammonia but high enough for the iron catalyst to give an acceptable rate.",
    },
    commonMistakes: [
      "Thinking higher temperature always gives more product — it lowers yield for exothermic reactions",
      "Forgetting the reaction is reversible — unreacted gases are recycled",
      "Thinking the catalyst increases yield — it only speeds the reaction",
    ],
    realLifeLink:
      "Ammonia-based fertilisers feed billions; Kenya's tea and maize industries depend on nitrogen fertilisers made via the Haber process.",
  },
  principles: [
    {
      kind: "formula",
      title: "Haber equation",
      statement: "N2 + 3H2 -> 2NH3 (reversible, exothermic, iron catalyst).",
    },
    {
      kind: "principle",
      title: "Condition compromise",
      statement:
        "Industrial conditions balance yield (favourable equilibrium) against rate (favourable kinetics).",
    },
    {
      kind: "law",
      title: "Le Chatelier in Haber",
      statement:
        "High pressure favours NH3 (fewer gas molecules); heat favours the reverse endothermic direction.",
    },
  ],
  questions: [
    q1(
      "kcchem2-a-haber-01",
      "foundation",
      "The Haber process manufactures...",
      mcq(["nitric acid", "ammonia", "sulphuric acid", "urea directly"], 1),
      "The Haber process manufactures ammonia (NH3).",
      ["Haber = ammonia synthesis."],
    ),
    q1(
      "kcchem2-a-haber-02",
      "foundation",
      "Write the overall equation for the Haber process.",
      text([
        "N2 + 3H2 -> 2NH3",
        "N2(g) + 3H2(g) -> 2NH3(g)",
        "3H2 + N2 -> 2NH3",
      ]),
      "N2(g) + 3H2(g) -> 2NH3(g).",
      ["Nitrogen + hydrogen -> ammonia."],
    ),
    q1(
      "kcchem2-a-haber-03",
      "standard",
      "Name the raw materials used in the Haber process.",
      text([
        "nitrogen from air and hydrogen from natural gas/water",
        "N2 from air; H2 from methane + steam",
        "air and natural gas",
      ]),
      "Nitrogen is separated from air and hydrogen is produced from natural gas (methane) reacting with steam.",
      ["N2 from air, H2 from natural gas."],
    ),
    q1(
      "kcchem2-a-haber-04",
      "foundation",
      "The catalyst used in the Haber process is...",
      mcq(["platinum", "iron", "vanadium(V) oxide", "nickel"], 1),
      "Iron (often with promoters) is the Haber catalyst.",
      ["Haber uses Fe; Contact uses V2O5."],
    ),
    q1(
      "kcchem2-a-haber-05",
      "standard",
      "State the approximate conditions (temperature, pressure) used in the Haber process.",
      text(["about 450 C and 200 atmospheres", "450 C, 200 atm"]),
      "About 450 C and 200 atmospheres pressure.",
      ["Standard KCSE figures."],
    ),
    q1(
      "kcchem2-a-haber-06",
      "advanced",
      "Explain why high pressure is used in the Haber process even though it is expensive.",
      text([
        "the forward reaction reduces gas moles 4 -> 2 so high pressure shifts equilibrium towards NH3",
        "high pressure favours fewer gas molecules — more ammonia yield",
      ]),
      "N2 + 3H2 -> 2NH3 involves 4 gas volumes forming 2, so high pressure shifts the equilibrium towards ammonia, increasing yield enough to justify the cost.",
      ["Le Chatelier: pressure favours fewer gas moles."],
    ),
    q1(
      "kcchem2-a-haber-07",
      "standard",
      "Why is only about 15% ammonia obtained per pass through the reactor?",
      text([
        "the reaction is reversible and equilibrium limits conversion; unreacted gases are recycled",
        "reversible reaction reaches equilibrium — gases recycled for another pass",
      ]),
      "The reaction is reversible and equilibrium limits conversion; unreacted nitrogen and hydrogen are recycled back through the reactor to improve overall yield.",
      ["Reversible + recycling."],
    ),
    q1(
      "kcchem2-a-haber-08",
      "foundation",
      "Ammonia is mainly used to manufacture...",
      mcq(
        [
          "sulphuric acid",
          "fertilisers such as ammonium nitrate and urea",
          "plastics only",
          "bleach",
        ],
        1,
      ),
      "The main use of ammonia is fertiliser manufacture.",
      ["Fertilisers are the principal use."],
    ),
    q1(
      "kcchem2-a-haber-09",
      "standard",
      "Explain why a temperature of about 450 C is chosen rather than room temperature.",
      text([
        "450 C gives an acceptable rate with the catalyst while still favouring yield; room temperature would be too slow",
        "compromise between rate and yield",
      ]),
      "Room temperature would give a high yield (exothermic) but far too slow a rate; 450 C gives a workable rate with the iron catalyst while retaining reasonable yield.",
      ["Rate vs yield compromise."],
    ),
    q1(
      "kcchem2-a-haber-10",
      "advanced",
      "The Haber reaction is exothermic. According to Le Chatelier, what effect does raising the temperature have on the yield of ammonia?",
      text([
        "yield decreases — heat favours the reverse endothermic reaction",
        "less NH3 formed because equilibrium shifts left",
      ]),
      "Raising temperature shifts equilibrium towards the endothermic reverse reaction (decomposition of NH3), decreasing the ammonia yield — but it increases the rate, hence the compromise temperature.",
      ["Exothermic: heat favours reverse."],
    ),
    q1(
      "kcchem2-a-haber-11",
      "standard",
      "Why is the iron catalyst described as a 'promoted' catalyst?",
      text([
        "small amounts of substances like Al2O3 and K2O are added to improve its activity and lifespan",
        "promoters enhance catalyst effectiveness",
        "Al2O3/K2O promoters make iron more active",
      ]),
      "Small amounts of promoters such as aluminium oxide and potassium oxide are added to the iron to increase its activity and prevent it from being poisoned or sintering.",
      ["Promoters boost catalyst performance."],
    ),
    q1(
      "kcchem2-a-haber-12",
      "foundation",
      "Hydrogen for the Haber process is made by reacting...",
      mcq(
        [
          "coal with oxygen",
          "natural gas (methane) with steam",
          "water with iron",
          "air with carbon",
        ],
        1,
      ),
      "Hydrogen is produced by reacting methane (natural gas) with steam.",
      ["CH4 + H2O -> CO + 3H2."],
    ),
    q1(
      "kcchem2-a-haber-13",
      "standard",
      "Ammonia is oxidised to form nitric acid in which industrial process?",
      mcq(
        ["Haber process", "Contact process", "Solvay process", "Chlor-alkali"],
        1,
      ),
      "The Contact process produces nitric acid from ammonia.",
      ["Contact: NH3 -> HNO3."],
    ),
    q1(
      "kcchem2-a-haber-14",
      "advanced",
      "Describe the main stages of the Haber process from raw materials to ammonia product.",
      text([
        "air gives N2; natural gas + steam gives H2; gases compressed and passed over Fe catalyst at ~450 C and ~200 atm; NH3 liquefied; unreacted gases recycled",
        "N2 + H2 -> reactor -> NH3 condensed, gases recycled",
      ]),
      "Air is separated to give N2; natural gas + steam gives H2; gases are compressed and passed over iron at ~450 C and ~200 atm; NH3 is liquefied and unreacted gases recycled.",
      ["Trace raw materials to product NH3."],
      flow(
        "Ammonia manufacture",
        [
          ["Air + natural gas", "Raw materials enter the plant."],
          [
            "N2 separated from air",
            "Nitrogen is fractionated from liquid air.",
          ],
          [
            "H2 from methane + steam",
            "Steam reforming produces hydrogen and CO.",
          ],
          ["Compress to ~200 atm", "Gases compressed for the reactor."],
          [
            "Pass over Fe catalyst at 450 C",
            "N2 + 3H2 -> 2NH3 reaches equilibrium.",
          ],
          ["Cool and liquefy NH3", "Ammonia is condensed; gases recycled."],
        ],
        { caption: "The Haber process flow." },
      ),
    ),
    q1(
      "kcchem2-a-haber-15",
      "standard",
      "Name two fertilisers made from ammonia.",
      text([
        "ammonium nitrate and ammonium sulphate",
        "ammonium nitrate, ammonium sulphate, urea",
        "any two: ammonium nitrate, ammonium sulphate, urea, ammonium phosphate",
      ]),
      "Any two: ammonium nitrate (NH4NO3), ammonium sulphate ((NH4)2SO4), urea (CO(NH2)2), ammonium phosphate.",
      ["N-based fertilisers from NH3."],
    ),
    q1(
      "kcchem2-a-haber-16",
      "foundation",
      "The Haber process is reversible. What does 'reversible' mean here?",
      text([
        "the reaction does not go to completion — it reaches equilibrium",
        "forward and reverse reactions occur simultaneously",
        "products can react back to reactants",
      ]),
      "Reversible means the forward and reverse reactions occur simultaneously until dynamic equilibrium is reached — the reaction never fully completes.",
      ["Reversible = equilibrium."],
    ),
    q1(
      "kcchem2-a-haber-17",
      "standard",
      "Why are unreacted gases recycled in the Haber process?",
      text([
        "to improve overall yield — passing them through again converts more to NH3",
        "recycling unreacted N2 and H2 increases total ammonia produced",
      ]),
      "Because only a fraction reacts per pass, unreacted nitrogen and hydrogen are recycled through the reactor, raising the overall conversion to ammonia.",
      ["Recycling improves yield."],
    ),
    q1(
      "kcchem2-a-haber-18",
      "advanced",
      "Explain the compromise in choosing 450 C and 200 atm for the Haber process in terms of rate and yield.",
      text([
        "high pressure raises yield; moderate temperature balances yield against rate — too low would be too slow, too high would lower yield",
        "pressure maximises yield; temperature chosen for acceptable rate",
      ]),
      "200 atm maximises yield because fewer gas moles form. 450 C is a compromise: lower temperature would give more ammonia but too slow a rate; higher would speed the reaction but reduce yield.",
      ["Yield vs rate trade-off."],
    ),
    q1(
      "kcchem2-a-haber-19",
      "foundation",
      "Which gas is the limiting consideration removed first from ammonia gas after the reactor?",
      mcq(["Nitrogen", "Ammonia", "Hydrogen", "Oxygen"], 1),
      "Ammonia is condensed/liquefied by cooling so it can be separated from unreacted gases.",
      ["NH3 liquefies easily at low temperature."],
    ),
    q1(
      "kcchem2-a-haber-20",
      "standard",
      "Why is nitrogen for the Haber process obtained from air rather than from compounds?",
      text([
        "air is ~78% nitrogen and readily available as a cheap raw material",
        "air provides a cheap abundant source of N2",
      ]),
      "Air is about 78% nitrogen and is freely available, making it the cheapest source of nitrogen for the process.",
      ["Air = cheap N2 source."],
    ),
    q1(
      "kcchem2-a-haber-21",
      "advanced",
      "If the pressure in the Haber reactor were doubled, predict the effect on the position of equilibrium and the rate, using Le Chatelier's principle.",
      text([
        "equilibrium shifts right towards NH3 (fewer gas moles) increasing yield; rate also increases due to more collisions",
        "more NH3 formed and faster rate",
      ]),
      "Doubling pressure shifts equilibrium towards ammonia (4 gas moles -> 2), increasing yield; the higher concentration of gases also increases collision frequency so the rate rises too.",
      ["Pressure affects both equilibrium and rate."],
    ),
    q1(
      "kcchem2-a-haber-22",
      "standard",
      "Apart from fertilisers, state one use of ammonia.",
      text([
        "manufacture of nitric acid, synthetic fibres (nylon), or refrigerants",
        "nitric acid production; nylon; refrigerant",
        "any one correct use",
      ]),
      "Any one: manufacture of nitric acid, synthetic fibres such as nylon, refrigerants, explosives (via nitric acid).",
      ["Ammonia has many industrial uses."],
    ),
    q1(
      "kcchem2-a-haber-23",
      "foundation",
      "The reaction N2 + 3H2 -> 2NH3 is...",
      mcq(
        [
          "exothermic and reversible",
          "endothermic and irreversible",
          "exothermic and irreversible",
          "endothermic and reversible",
        ],
        0,
      ),
      "It is exothermic (releases heat) and reversible (equilibrium).",
      ["Releases heat + reaches equilibrium."],
    ),
    q1(
      "kcchem2-a-haber-24",
      "standard",
      "Why does the Haber process need a catalyst if the conditions already give an equilibrium?",
      text([
        "the catalyst speeds up attainment of equilibrium — without it the rate would be too slow at 450 C",
        "equilibrium would be reached too slowly without Fe catalyst",
      ]),
      "Even though the conditions favour the product, the uncatalysed reaction would be too slow at 450 C; the iron catalyst lets equilibrium be reached in a practical time.",
      ["Catalyst affects rate, not equilibrium position."],
    ),
  ],
});

const contactProcess = makeConcept({
  slug: "contact-process",
  title: "The Contact process",
  summary:
    "Describe the manufacture of sulphuric acid: raw materials, stages, catalyst and uses.",
  lesson: {
    objectives: [
      "State the raw materials and overall equation for sulphuric acid manufacture",
      "Describe the stages of the Contact process and the catalyst used",
      "Explain the uses of sulphuric acid",
    ],
    explanation: [
      "The Contact process manufactures sulphuric acid (H2SO4), the most important industrial acid. Sulphur (or sulphur compounds like pyrites) is burned in air to form sulphur dioxide: S + O2 -> SO2. The SO2 is then oxidised to sulphur trioxide using vanadium(V) oxide catalyst: 2SO2 + O2 -> 2SO3. Finally SO3 is absorbed in concentrated sulphuric acid to form oleum (H2S2O7), which is then diluted with water to give sulphuric acid.",
      "Conditions: about 450 C and 1-2 atmospheres. The oxidation of SO2 is exothermic and reversible, so a moderate temperature is a compromise — high enough for a good rate with the V2O5 catalyst, low enough to favour SO3 yield. A catalyst of vanadium(V) oxide (V2O5) is used. Absorbing SO3 directly in water is avoided because it produces a mist of fine acid droplets; absorbing in concentrated acid then diluting gives a clean product.",
      "Sulphuric acid is used in huge quantities: manufacture of fertilisers (superphosphate from phosphate rock), petroleum refining, metal extraction (copper, zinc), production of other chemicals (HCl, detergents, dyes), as an electrolyte in car batteries, and in chemical cleaning. Kenya imports or produces it for fertiliser plants and battery manufacture.",
    ],
    keyFacts: [
      {
        title: "Overall",
        statement:
          "S + O2 -> SO2; 2SO2 + O2 -> 2SO3; SO3 + H2SO4 -> oleum; dilute -> H2SO4.",
      },
      {
        title: "Catalyst",
        statement: "Vanadium(V) oxide V2O5.",
      },
      {
        title: "Conditions",
        statement: "~450 C, ~1-2 atm; exothermic reversible oxidation.",
      },
      {
        title: "Uses",
        statement:
          "Fertilisers, car batteries, petroleum refining, metal extraction, chemicals.",
      },
    ],
    workedExample: {
      problem:
        "Why is SO3 absorbed in concentrated H2SO4 rather than directly in water?",
      steps: [
        "Direct absorption in water produces a fine mist of sulphuric acid droplets.",
        "The mist is hard to collect; absorbing in concentrated acid forms oleum which is then diluted cleanly.",
      ],
      answer:
        "To avoid forming an acid mist; SO3 is absorbed in concentrated H2SO4 to form oleum, which is then diluted with water.",
    },
    commonMistakes: [
      "Thinking the catalyst is platinum — it is V2O5",
      "Forgetting the intermediate oleum step",
      "Thinking higher temperature always helps — it lowers SO3 yield",
    ],
    realLifeLink:
      "Sulphuric acid is the chemical that 'fattens' the world — most of it ends up in fertiliser; car batteries rely on it as electrolyte.",
  },
  principles: [
    {
      kind: "formula",
      title: "Contact process",
      statement:
        "S + O2 -> SO2; 2SO2 + O2 --(V2O5)--> 2SO3; SO3 absorbed in H2SO4 -> H2SO4.",
    },
    {
      kind: "definition",
      title: "Oleum",
      statement:
        "H2S2O7 formed when SO3 dissolves in concentrated sulphuric acid; diluted to give H2SO4.",
    },
    {
      kind: "principle",
      title: "Condition compromise",
      statement:
        "~450 C and low pressure balance rate against yield for the exothermic SO2 oxidation.",
    },
  ],
  questions: [
    q1(
      "kcchem2-a-contact-01",
      "foundation",
      "The Contact process manufactures...",
      mcq(["ammonia", "sulphuric acid", "nitric acid", "hydrochloric acid"], 1),
      "The Contact process manufactures sulphuric acid.",
      ["Contact = H2SO4."],
    ),
    q1(
      "kcchem2-a-contact-02",
      "foundation",
      "The catalyst used in the Contact process is...",
      mcq(["iron", "vanadium(V) oxide", "platinum", "nickel"], 1),
      "Vanadium(V) oxide (V2O5) catalyses the oxidation of SO2 to SO3.",
      ["Contact uses V2O5."],
    ),
    q1(
      "kcchem2-a-contact-03",
      "standard",
      "Write the equation for the first stage of the Contact process.",
      text([
        "S + O2 -> SO2",
        "sulphur burns in air to form sulphur dioxide",
        "S + O2 -> SO2 (g)",
      ]),
      "S + O2 -> SO2 — sulphur is burned in air to form sulphur dioxide.",
      ["Stage 1: SO2 formation."],
    ),
    q1(
      "kcchem2-a-contact-04",
      "standard",
      "Write the equation for the catalytic oxidation stage.",
      text([
        "2SO2 + O2 -> 2SO3",
        "2SO2 + O2 --V2O5--> 2SO3",
        "SO2 + 1/2 O2 -> SO3",
      ]),
      "2SO2(g) + O2(g) -> 2SO3(g), catalysed by V2O5.",
      ["Stage 2: SO2 to SO3."],
    ),
    q1(
      "kcchem2-a-contact-05",
      "advanced",
      "Why is SO3 absorbed in concentrated sulphuric acid instead of water?",
      text([
        "direct absorption in water produces a mist of acid droplets that is difficult to collect",
        "avoids acid mist; forms oleum then diluted",
      ]),
      "Absorbing SO3 directly in water produces a fine mist of sulphuric acid droplets that escapes as fumes; absorbing in concentrated acid forms oleum, which is then diluted with water.",
      ["Mist problem -> oleum route."],
    ),
    q1(
      "kcchem2-a-contact-06",
      "standard",
      "State the approximate conditions used in the Contact process.",
      text(["about 450 C and 1-2 atmospheres", "450 C, 1-2 atm"]),
      "About 450 C and 1–2 atmospheres pressure.",
      ["Moderate T and low pressure."],
    ),
    q1(
      "kcchem2-a-contact-07",
      "foundation",
      "What is oleum?",
      text([
        "a solution of SO3 in concentrated H2SO4 (H2S2O7)",
        "H2S2O7 formed when SO3 dissolves in concentrated sulphuric acid",
      ]),
      "Oleum is H2S2O7, formed when SO3 is absorbed in concentrated sulphuric acid; it is then diluted with water to give H2SO4.",
      ["Oleum = SO3 + conc H2SO4."],
    ),
    q1(
      "kcchem2-a-contact-08",
      "advanced",
      "Explain why the temperature in the Contact process is kept at about 450 C rather than higher.",
      text([
        "the oxidation of SO2 is exothermic — higher T shifts equilibrium towards SO2, lowering SO3 yield; 450 C balances rate and yield",
        "compromise: high enough for rate with V2O5, low enough for SO3 yield",
      ]),
      "The SO2 oxidation is exothermic and reversible; higher temperature would increase rate but shift equilibrium away from SO3, reducing yield. 450 C is a compromise between rate and yield.",
      ["Exothermic equilibrium: T affects yield."],
    ),
    q1(
      "kcchem2-a-contact-09",
      "standard",
      "Name two raw materials that can be used to make sulphur dioxide for the Contact process.",
      text([
        "sulphur and iron pyrites (or other sulphide ores)",
        "sulphur, pyrites, hydrogen sulphide",
        "any two sulphur-containing materials",
      ]),
      "Sulphur and iron pyrites (FeS2) are common sources; hydrogen sulphide can also be used.",
      ["Burn sulphur or sulphide ores."],
    ),
    q1(
      "kcchem2-a-contact-10",
      "foundation",
      "Sulphuric acid is used in the manufacture of...",
      mcq(
        ["ammonia", "fertilisers and car batteries", "plastics only", "soap"],
        1,
      ),
      "Major uses include fertilisers (superphosphate) and as electrolyte in car batteries.",
      ["Fertilisers + batteries are key uses."],
    ),
    q1(
      "kcchem2-a-contact-11",
      "standard",
      "Why is the SO2 oxidation carried out at low pressure (1-2 atm) rather than high pressure?",
      text([
        "there is no mole change (2 gas -> 2 gas) so pressure has little effect on yield; low pressure saves cost",
        "equal gas moles means pressure doesn't help; low pressure is cheaper",
        "2SO2 + O2 -> 2SO3 has 3 -> 2 moles actually; pressure gives little gain for cost",
      ]),
      "Although 3 gas moles form 2, the equilibrium conversion is already good at moderate pressure, so only ~1-2 atm is used — high pressure would add cost for little extra yield.",
      ["Pressure has limited benefit; cost matters."],
    ),
    q1(
      "kcchem2-a-contact-12",
      "advanced",
      "Describe the role of V2O5 in the Contact process.",
      text([
        "it catalyses the oxidation of SO2 to SO3 by providing a lower activation energy pathway; it is not consumed",
        "catalyst speeding 2SO2 + O2 -> 2SO3 without being used up",
      ]),
      "Vanadium(V) oxide provides an alternative pathway of lower activation energy for 2SO2 + O2 -> 2SO3, greatly increasing the rate; it is regenerated unchanged.",
      ["Catalyst lowers Ea."],
    ),
    q1(
      "kcchem2-a-contact-13",
      "standard",
      "Write the equation showing how oleum is converted to sulphuric acid.",
      text([
        "H2S2O7 + H2O -> 2H2SO4",
        "oleum + water -> sulphuric acid",
        "H2S2O7 + H2O -> 2 H2SO4",
      ]),
      "H2S2O7 + H2O -> 2H2SO4 — oleum is diluted with water.",
      ["Oleum + water -> 2 H2SO4."],
    ),
    q1(
      "kcchem2-a-contact-14",
      "foundation",
      "Sulphur dioxide is produced by burning...",
      mcq(["carbon", "sulphur or sulphide ores", "hydrogen", "nitrogen"], 1),
      "SO2 is made by burning sulphur or sulphide ores like pyrites in air.",
      ["S + O2 -> SO2."],
    ),
    q1(
      "kcchem2-a-contact-15",
      "standard",
      "State one use of sulphuric acid in agriculture.",
      text([
        "manufacture of superphosphate fertiliser from phosphate rock",
        "making fertilisers",
        "production of fertilisers",
      ]),
      "Sulphuric acid is used to make superphosphate fertiliser by reacting with phosphate rock.",
      ["Fertiliser manufacture is a major use."],
    ),
    q1(
      "kcchem2-a-contact-16",
      "advanced",
      "Explain the overall chemical changes in the Contact process from sulphur to sulphuric acid in three steps.",
      text([
        "S + O2 -> SO2; 2SO2 + O2 -> 2SO3; SO3 absorbed in H2SO4 then diluted",
        "sulphur -> SO2 -> SO3 -> H2SO4 via oleum",
        "burn S to SO2, oxidise to SO3 over V2O5, absorb SO3 in conc acid",
      ]),
      "S + O2 -> SO2; 2SO2 + O2 --V2O5--> 2SO3; SO3 + H2SO4 -> H2S2O7 (oleum); H2S2O7 + H2O -> 2H2SO4.",
      ["SO2 -> SO3 -> H2SO4 sequence."],
    ),
    q1(
      "kcchem2-a-contact-17",
      "foundation",
      "The oxidation of SO2 to SO3 is...",
      mcq(["endothermic", "exothermic", "neutral", "photochemical"], 1),
      "The oxidation of SO2 to SO3 is exothermic.",
      ["Combustion-type oxidation releases heat."],
    ),
    q1(
      "kcchem2-a-contact-18",
      "standard",
      "Why is a catalyst essential in the Contact process?",
      text([
        "without V2O5 the oxidation of SO2 would be too slow at 450 C",
        "catalyst gives practical rate at chosen temperature",
      ]),
      "At the compromise temperature of ~450 C, the uncatalysed oxidation of SO2 would be too slow; V2O5 makes the rate commercially acceptable.",
      ["Catalyst needed for practical rate."],
    ),
    q1(
      "kcchem2-a-contact-19",
      "advanced",
      "If the temperature in the Contact converter were raised well above 450 C, predict the effects on rate and yield of SO3.",
      text([
        "rate increases but yield of SO3 decreases because equilibrium shifts left (exothermic)",
        "faster but less SO3 formed",
      ]),
      "Rate increases (more energetic collisions), but because the reaction is exothermic, equilibrium shifts back towards SO2 and O2, so the yield of SO3 falls.",
      ["Higher T: faster rate, lower yield for exothermic."],
    ),
    q1(
      "kcchem2-a-contact-20",
      "standard",
      "Name two uses of sulphuric acid other than fertilisers.",
      text([
        "car battery electrolyte and petroleum refining",
        "metal extraction, chemical manufacture, cleaning",
        "any two: batteries, oil refining, metal extraction, HCl manufacture",
      ]),
      "Any two: electrolyte in lead-acid batteries, petroleum refining, extraction of metals (Cu, Zn), manufacture of other chemicals (HCl, dyes, detergents), chemical cleaning.",
      ["H2SO4 has many industrial uses."],
    ),
    q1(
      "kcchem2-a-contact-21",
      "foundation",
      "Sulphur trioxide (SO3) is...",
      mcq(
        [
          "the final product",
          "an intermediate that is absorbed to make sulphuric acid",
          "a waste gas",
          "the catalyst",
        ],
        1,
      ),
      "SO3 is the intermediate absorbed in acid to produce H2SO4.",
      ["SO3 -> oleum -> H2SO4."],
    ),
    q1(
      "kcchem2-a-contact-22",
      "standard",
      "Explain why sulphuric acid is sometimes called the 'king of chemicals' or most important industrial acid.",
      text([
        "it is used in enormous quantities for fertilisers, batteries and many other industries",
        "most industries depend on it — fertiliser, refining, batteries",
      ]),
      "Sulphuric acid is produced in larger quantities than any other industrial chemical and is essential for fertilisers, car batteries, oil refining and manufacture of many other chemicals.",
      ["Volume of use + breadth of applications."],
    ),
    q1(
      "kcchem2-a-contact-23",
      "advanced",
      "Write the half-change showing oxidation of sulphur dioxide to sulphur trioxide and balance it.",
      text([
        "2SO2 + O2 -> 2SO3",
        "SO2 is oxidised; one O2 adds across two SO2",
      ]),
      "2SO2 + O2 -> 2SO3 — two SO2 molecules gain one O atom each from O2; atoms balance 2S, 6O on each side.",
      ["Balance S and O."],
    ),
    q1(
      "kcchem2-a-contact-24",
      "standard",
      "In which stage of the Contact process is heat released that must be controlled?",
      text([
        "the oxidation of SO2 to SO3 is exothermic — heat exchangers control the converter temperature",
        "stage 2 releases heat; temperature controlled by heat exchange",
      ]),
      "The oxidation 2SO2 + O2 -> 2SO3 is exothermic; heat exchangers remove heat to keep the converter near 450 C.",
      ["Exothermic stage needs temperature control."],
    ),
  ],
});

const energyStrand: StrandSeed = {
  slug: "energy-and-reaction-rates",
  title: "Energy Changes and Reaction Rates",
  subStrands: [
    {
      slug: "energy-changes",
      title: "Energy changes in reactions",
      description:
        "Exothermic and endothermic reactions, energy profiles and activation energy.",
      concepts: [energyChanges],
    },
    {
      slug: "rates-of-reaction",
      title: "Rates of reaction",
      description: "Collision theory and factors affecting reaction rate.",
      concepts: [ratesOfReaction],
    },
  ],
};

const electrochemistryStrand: StrandSeed = {
  slug: "electrochemistry",
  title: "Electrochemistry",
  subStrands: [
    {
      slug: "electrolysis",
      title: "Electrolysis",
      description:
        "Decomposition by electric current; electrodes and products.",
      concepts: [electrolysis],
    },
    {
      slug: "chemical-cells",
      title: "Chemical cells and batteries",
      description: "Voltaic cells, cell notation, dry cells and accumulators.",
      concepts: [chemicalCells],
    },
  ],
};

const industrialStrand: StrandSeed = {
  slug: "industrial-chemistry",
  title: "Industrial Chemistry",
  subStrands: [
    {
      slug: "haber-process",
      title: "The Haber process",
      description: "Manufacture of ammonia from nitrogen and hydrogen.",
      concepts: [haberProcess],
    },
    {
      slug: "contact-process",
      title: "The Contact process",
      description: "Manufacture of sulphuric acid from sulphur dioxide.",
      concepts: [contactProcess],
    },
  ],
};

export const kcseChemF2ExpandA: StrandSeed[] = [
  energyStrand,
  electrochemistryStrand,
  industrialStrand,
];
