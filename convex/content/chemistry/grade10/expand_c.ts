import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* Grade 10 Chemistry (KICD CBE) expansion strand C — a top-up strand.
 * Covers three new topics not already in inorganic_a.ts, inorganic_b.ts,
 * physical_organic.ts or expand_a.ts:
 *   1. Rate of chemical reaction (collision theory and factors)
 *   2. Environmental chemistry (air and water pollution, greenhouse gases,
 *      ozone depletion and water treatment)
 *   3. Qualitative analysis (tests for gases, ions and simple chromatography)
 * Keys use the unique prefix chem10c-. */

/* ================================================================== */
/* SUB-STRAND 1: Reaction kinetics                                      */
/* ================================================================== */

const rateFactorsTable = table(
  ["Factor", "What increases the rate", "Why"],
  [
    ["Concentration", "Higher concentration", "More particles per volume, so more frequent collisions"],
    ["Surface area", "Powder or small pieces", "More particles exposed to collide"],
    ["Temperature", "Higher temperature", "Particles move faster and have more energy"],
    ["Catalyst", "Presence of a catalyst", "Lowers the activation energy"],
  ],
  "Factors that increase the rate of a chemical reaction",
);

const rateConcept = makeConcept({
  slug: "rate-of-chemical-reaction",
  title: "Rate of chemical reaction",
  summary:
    "Define the rate of a reaction, explain collision theory and predict how concentration, surface area, temperature and catalysts change the rate.",
  lesson: {
    objectives: [
      "Define the rate of a chemical reaction and state how it can be measured",
      "Explain collision theory and activation energy",
      "Describe how concentration, surface area, temperature and catalysts affect the rate",
    ],
    explanation: [
      "The rate of a chemical reaction is how fast reactants are changing into products. It is usually measured by the rate at which a product forms or a reactant is used up: the volume of gas produced per second, the mass lost from a solid per second, or how quickly a colour or precipitate appears.",
      "Collision theory explains why reactions happen and how fast. Reactant particles must collide with each other with enough energy (the activation energy) and in the correct orientation for a reaction to occur. The more collisions per second with sufficient energy, the faster the reaction.",
      "Four factors increase the rate. Higher concentration means more particles in the same volume, so collisions happen more often. A larger surface area, such as using powder instead of lumps, exposes more particles so more collisions occur. Higher temperature makes particles move faster, giving more collisions and more particles with enough energy to react. A catalyst speeds up a reaction by providing an alternative pathway with lower activation energy; it is not used up in the reaction.",
    ],
    keyFacts: [
      {
        title: "Rate of reaction",
        statement:
          "How fast reactants are changing into products; measured per unit time.",
      },
      {
        title: "Collision theory",
        statement:
          "Particles must collide with sufficient energy and correct orientation.",
      },
      {
        title: "Activation energy",
        statement:
          "The minimum energy particles need to react; a catalyst lowers it.",
      },
      {
        title: "Four factors",
        statement:
          "Concentration, surface area, temperature and catalyst.",
      },
    ],
    workedExample: {
      problem:
        "A learner compares powdered calcium carbonate with marble chips, both reacting with dilute hydrochloric acid. Which reacts faster and why?",
      steps: [
        "Both have the same mass, but the powder has a much larger surface area.",
        "More surface area means more particles exposed to the acid.",
        "More particles collide with the acid each second, so the rate is faster.",
      ],
      answer: "The powder reacts faster because it has a larger surface area",
    },
    commonMistakes: [
      "Saying a catalyst increases the amount of product: it only speeds the rate, not the yield",
      "Thinking temperature only increases collisions: it also gives particles more energy to overcome activation energy",
      "Confusing rate (speed) with total amount of product formed",
      "Forgetting that a catalyst is unchanged at the end of the reaction",
    ],
    realLifeLink:
      "In Kenya, charcoal briquettes and firewood are broken into small pieces so they burn faster and hotter in a jiko. Enzymes in the human body act as biological catalysts that speed up digestion.",
    diagrams: [rateFactorsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Rate of reaction",
      statement:
        "The speed at which reactants change into products, measured per unit time.",
    },
    {
      kind: "principle",
      title: "Collision theory",
      statement:
        "Reactions occur when particles collide with sufficient energy and in the correct orientation.",
    },
    {
      kind: "law",
      title: "Factors increasing rate",
      statement:
        "Higher concentration, larger surface area, higher temperature and the presence of a catalyst all increase the rate.",
    },
  ],
  questions: [
    q1(
      "chem10c-rate-01",
      "foundation",
      "The rate of a chemical reaction is best defined as...",
      mcq(
        [
          "How fast the reactants change into products",
          "The total amount of product formed",
          "The colour of the products",
          "The temperature of the reaction mixture",
        ],
        0,
      ),
      "How fast the reactants change into products",
      ["Rate is the speed of the reaction, measured per unit time."],
    ),
    q1(
      "chem10c-rate-02",
      "foundation",
      "Which of the following can be used to measure the rate of a reaction producing a gas?",
      mcq(
        [
          "Volume of gas collected per unit time",
          "Total mass of the flask",
          "Colour of the flask",
          "Number of atoms in one molecule",
        ],
        0,
      ),
      "Volume of gas collected per unit time",
      ["Gas volume per second is a standard way to measure rate."],
    ),
    q1(
      "chem10c-rate-03",
      "foundation",
      "When the concentration of a reactant is increased, the rate of reaction...",
      mcq(
        ["Increases", "Decreases", "Stays the same", "Becomes zero"],
        0,
      ),
      "Increases",
      ["More particles means more frequent collisions."],
    ),
    q1(
      "chem10c-rate-04",
      "standard",
      "Why does powdered calcium carbonate react faster with acid than large marble chips of the same mass?",
      mcq(
        [
          "The powder has a larger surface area, so more particles are exposed",
          "The powder is heavier",
          "The powder has a higher temperature",
          "The powder contains a catalyst",
        ],
        0,
      ),
      "The powder has a larger surface area, so more particles are exposed",
      ["Larger surface area gives more collisions per second."],
    ),
    q1(
      "chem10c-rate-05",
      "standard",
      "Raising the temperature of a reaction mixture increases the rate mainly because...",
      mcq(
        [
          "Particles move faster and have more energy to overcome activation energy",
          "Particles become heavier",
          "The activation energy increases",
          "The concentration becomes higher",
        ],
        0,
      ),
      "Particles move faster and have more energy to overcome activation energy",
      ["Higher temperature gives more frequent and more energetic collisions."],
    ),
    q1(
      "chem10c-rate-06",
      "foundation",
      "A catalyst is a substance that...",
      mcq(
        [
          "Speeds up a reaction without being used up",
          "Slows down a reaction",
          "Is consumed in the reaction",
          "Increases the yield of product",
        ],
        0,
      ),
      "Speeds up a reaction without being used up",
      ["A catalyst is unchanged at the end of the reaction."],
    ),
    q1(
      "chem10c-rate-07",
      "standard",
      "A catalyst increases the rate of a reaction by...",
      mcq(
        [
          "Lowering the activation energy",
          "Increasing the temperature",
          "Increasing the concentration",
          "Adding more reactant",
        ],
        0,
      ),
      "Lowering the activation energy",
      ["It provides an alternative pathway needing less energy."],
    ),
    q1(
      "chem10c-rate-08",
      "advanced",
      "What is activation energy?",
      mcq(
        [
          "The minimum energy particles need to react when they collide",
          "The energy released by the reaction",
          "The energy needed to light a Bunsen burner",
          "The energy stored in a catalyst",
        ],
        0,
      ),
      "The minimum energy particles need to react when they collide",
      ["Collisions below this energy do not lead to reaction."],
    ),
    q1(
      "chem10c-rate-09",
      "foundation",
      "Which of the following would NOT speed up the reaction between magnesium and dilute hydrochloric acid?",
      mcq(
        [
          "Cooling the mixture",
          "Using powdered magnesium",
          "Adding more acid",
          "Warming the mixture",
        ],
        0,
      ),
      "Cooling the mixture",
      ["Cooling lowers temperature, which slows the reaction."],
    ),
    q1(
      "chem10c-rate-10",
      "standard",
      "In the reaction of magnesium ribbon with dilute hydrochloric acid, the rate can be followed by measuring...",
      mcq(
        [
          "The volume of hydrogen gas produced per second",
          "The mass of the conical flask",
          "The colour of the solution",
          "The number of moles in the air",
        ],
        0,
      ),
      "The volume of hydrogen gas produced per second",
      ["Hydrogen gas volume is a direct measure of reaction progress."],
    ),
    q1(
      "chem10c-rate-11",
      "advanced",
      "According to collision theory, for a reaction to occur when particles collide they must have...",
      mcq(
        [
          "Sufficient energy and the correct orientation",
          "The same colour",
          "The same mass",
          "No energy at all",
        ],
        0,
      ),
      "Sufficient energy and the correct orientation",
      ["Both energy and orientation conditions must be met."],
    ),
    q1(
      "chem10c-rate-12",
      "standard",
      "A student wants to speed up the reaction between zinc and copper(II) sulfate solution. Which change is most effective?",
      mcq(
        [
          "Use zinc powder instead of zinc lumps",
          "Use a larger flask",
          "Add water",
          "Let it stand overnight",
        ],
        0,
      ),
      "Use zinc powder instead of zinc lumps",
      ["Powder gives a larger surface area and faster collisions."],
    ),
    q1(
      "chem10c-rate-13",
      "standard",
      "Manganese(IV) oxide is often added to hydrogen peroxide to speed up its decomposition into water and oxygen. Manganese(IV) oxide is acting as a...",
      mcq(["Catalyst", "Reactant", "Product", "Solvent"], 0),
      "Catalyst",
      ["It speeds the decomposition and is not used up."],
    ),
    q1(
      "chem10c-rate-14",
      "foundation",
      "Which of the following measures the rate of a reaction that produces a coloured precipitate?",
      mcq(
        [
          "Time taken for the precipitate to appear",
          "Mass of the filter paper",
          "Volume of the beaker",
          "Number of drops in the burette",
        ],
        0,
      ),
      "Time taken for the precipitate to appear",
      ["Faster appearance of the precipitate means a faster rate."],
    ),
    q1(
      "chem10c-rate-15",
      "advanced",
      "As a reaction proceeds and the reactants are used up, the rate usually...",
      mcq(
        [
          "Decreases because the concentration of reactants falls",
          "Increases because products form",
          "Stays constant throughout",
          "Becomes negative",
        ],
        0,
      ),
      "Decreases because the concentration of reactants falls",
      ["Fewer reactant particles remain, so collisions become less frequent."],
    ),
    q1(
      "chem10c-rate-16",
      "standard",
      "Iron rusts faster in coastal areas than inland. This is mainly because the air near the coast contains more...",
      mcq(["Moisture", "Carbon dioxide", "Nitrogen", "Argon"], 0),
      "Moisture",
      ["Rusting needs both oxygen and water; moist coastal air speeds it."],
    ),
    q1(
      "chem10c-rate-17",
      "standard",
      "A catalyst does NOT change...",
      mcq(
        [
          "The total amount of product formed",
          "The speed of the reaction",
          "The activation energy",
          "The time taken to reach completion",
        ],
        0,
      ),
      "The total amount of product formed",
      ["A catalyst only changes rate, not yield."],
    ),
    bq({
      key: "chem10c-rate-18",
      difficulty: "standard",
      prompt:
        "State two ways of increasing the rate of the reaction between calcium carbonate and dilute hydrochloric acid.",
      answer: text([
        "use powdered calcium carbonate or increase surface area",
        "increase the concentration of the acid or warm the mixture",
        "use a catalyst",
      ]),
      finalAnswer: "e.g. Use powdered CaCO3 or warm the mixture",
      steps: [
        [
          "Powder has a larger surface area, or warm the mixture to raise temperature, or use more concentrated acid",
          "Any correct factor that increases collision frequency or energy.",
          "M1",
        ],
        [
          "A second correct method such as stirring or using a catalyst",
          "Any other valid method.",
          "A1",
        ],
      ],
      notes: ["Award 1 mark for each correct method, max 2."],
    }),
    q1(
      "chem10c-rate-19",
      "advanced",
      "Two identical samples of magnesium react with equal volumes of acid, one at 20 C and one at 50 C. Which produces hydrogen faster and why?",
      mcq(
        [
          "The 50 C sample, because higher temperature gives more energetic collisions",
          "The 20 C sample, because particles move slower",
          "Both at the same rate",
          "Neither, because temperature has no effect",
        ],
        0,
      ),
      "The 50 C sample, because higher temperature gives more energetic collisions",
      ["Higher temperature increases both collision frequency and energy."],
    ),
    q1(
      "chem10c-rate-20",
      "foundation",
      "A reaction is faster when the solid reactant is used as a...",
      mcq(["Fine powder", "Large lump", "Block", "Slab"], 0),
      "Fine powder",
      ["Powder maximises the surface area exposed."],
    ),
    q1(
      "chem10c-rate-21",
      "advanced",
      "Setup A uses 1 g of zinc lumps in cold dilute acid. Setup B uses 1 g of zinc powder in hot concentrated acid with a catalyst. The fastest reaction is...",
      mcq(
        [
          "Setup B, because it increases surface area, temperature, concentration and uses a catalyst",
          "Setup A, because cold conditions are safer",
          "Both equal because the zinc mass is the same",
          "Neither; zinc does not react with acid",
        ],
        0,
      ),
      "Setup B, because it increases surface area, temperature, concentration and uses a catalyst",
      ["All four factors favour a faster rate in B."],
    ),
  ],
});

/* ================================================================== */
/* SUB-STRAND 2: Environmental chemistry                                */
/* ================================================================== */

const waterTreatmentFlow = flow(
  "Treating river water for drinking",
  [
    [
      "Screening",
      "Remove large debris such as leaves and sticks with a metal screen.",
      "box",
    ],
    [
      "Coagulation and flocculation",
      "Add alum so fine particles stick together into larger flocs.",
      "beaker",
    ],
    [
      "Sedimentation",
      "Let the heavy flocs settle to the bottom in a tank.",
      "layers",
    ],
    [
      "Filtration",
      "Pass water through sand and gravel filters to remove remaining solids.",
      "droplets",
    ],
    [
      "Disinfection",
      "Add chlorine or boil to kill disease-causing germs.",
      "check",
    ],
  ],
  {
    caption:
      "Water treatment removes solids by screening, coagulation, sedimentation and filtration, then kills germs by disinfection.",
  },
);

const envConcept = makeConcept({
  slug: "environmental-chemistry",
  title: "Environmental chemistry",
  summary:
    "Explain the sources and effects of air and water pollution, greenhouse gases and ozone depletion, and describe how water is purified.",
  lesson: {
    objectives: [
      "Define air pollution and water pollution and give examples",
      "Explain the greenhouse effect, global warming, acid rain and ozone depletion",
      "Describe the stages of water treatment",
    ],
    explanation: [
      "Air pollution is the release of harmful substances into the air. In Kenya the main sources are vehicle exhaust, burning of charcoal, firewood and fossil fuels, industrial smoke and burning of waste. Sulfur dioxide and nitrogen oxides from burning fossil fuels cause acid rain, which damages crops, soil, lakes and limestone buildings. Carbon dioxide, methane and water vapour are greenhouse gases that trap heat in the atmosphere, causing the greenhouse effect and global warming.",
      "The ozone layer high in the atmosphere absorbs harmful ultraviolet rays from the sun. Chemicals called CFCs (chlorofluorocarbons) from old fridges, aerosols and refrigerants break down ozone and create the ozone hole, increasing the risk of skin cancer and eye damage. Water pollution is the contamination of water bodies by sewage, industrial effluents, agrochemicals such as fertilisers and pesticides, oil spills and plastics. Excess fertiliser causes eutrophication: algae grow rapidly, die and decompose, using up dissolved oxygen so fish and other aquatic life die.",
      "River and lake water is purified before drinking. Large debris is removed by screening. Alum is added for coagulation and flocculation so fine particles clump into flocs, which settle out in sedimentation tanks. The water is then filtered through sand and gravel, and finally disinfected with chlorine (or by boiling) to kill disease-causing microorganisms.",
    ],
    keyFacts: [
      {
        title: "Greenhouse gases",
        statement:
          "Carbon dioxide, methane and water vapour trap heat and cause global warming.",
      },
      {
        title: "Ozone layer",
        statement:
          "Absorbs harmful ultraviolet rays; CFCs deplete it.",
      },
      {
        title: "Acid rain",
        statement:
          "Caused by sulfur dioxide and nitrogen oxides from burning fossil fuels.",
      },
      {
        title: "Water treatment",
        statement:
          "Screening, coagulation, sedimentation, filtration and disinfection.",
      },
    ],
    workedExample: {
      problem:
        "Name the stage of water treatment in which alum is added and state its purpose.",
      steps: [
        "Alum is added in coagulation and flocculation.",
        "It makes fine suspended particles stick together into larger flocs.",
        "The heavy flocs can then settle out during sedimentation.",
      ],
      answer: "Coagulation/flocculation; it clumps particles so they can be removed",
    },
    commonMistakes: [
      "Confusing the greenhouse effect with ozone depletion: different gases and different problems",
      "Thinking chlorination removes particles: it kills germs only",
      "Saying all air pollution is visible: carbon dioxide and methane are invisible gases",
      "Calling eutrophication a natural process only: fertiliser runoff from farms speeds it up",
    ],
    realLifeLink:
      "Kenya Water and Sanitation Company (KEWASCO) treats water from rivers such as the Nairobi and Athi rivers using exactly these stages before supplying taps. Lake Victoria suffers eutrophication partly because of fertiliser and sewage runoff from farms and towns.",
    diagrams: [waterTreatmentFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Air pollution",
      statement:
        "The release of harmful substances into the air from vehicles, burning and industry.",
    },
    {
      kind: "definition",
      title: "Water pollution",
      statement:
        "The contamination of water bodies by sewage, chemicals, oil and plastics.",
    },
    {
      kind: "principle",
      title: "Greenhouse effect",
      statement:
        "Greenhouse gases such as CO2 and CH4 trap heat in the atmosphere, causing global warming.",
    },
    {
      kind: "principle",
      title: "Water treatment order",
      statement:
        "Screening, coagulation and flocculation, sedimentation, filtration, disinfection.",
    },
  ],
  questions: [
    q1(
      "chem10c-env-01",
      "foundation",
      "Air pollution is best defined as...",
      mcq(
        [
          "The release of harmful substances into the air",
          "The presence of dust on a shelf",
          "Fumes from a boiling kettle",
          "The sound of vehicle horns",
        ],
        0,
      ),
      "The release of harmful substances into the air",
      ["Pollution means contamination of a natural resource."],
    ),
    q1(
      "chem10c-env-02",
      "foundation",
      "Which of the following is a greenhouse gas?",
      mcq(["Carbon dioxide", "Oxygen", "Nitrogen", "Argon"], 0),
      "Carbon dioxide",
      ["CO2 traps heat; oxygen, nitrogen and argon do not."],
    ),
    q1(
      "chem10c-env-03",
      "standard",
      "Which is NOT a major source of air pollution in Kenyan towns?",
      mcq(
        [
          "Breathing clean mountain air",
          "Vehicle exhaust fumes",
          "Burning charcoal and firewood",
          "Industrial smoke",
        ],
        0,
      ),
      "Breathing clean mountain air",
      ["The other three release harmful gases and particulates."],
    ),
    q1(
      "chem10c-env-04",
      "standard",
      "The greenhouse effect causes...",
      mcq(
        [
          "Global warming because greenhouse gases trap heat",
          "The ozone layer to thicken",
          "Acid rain to form",
          "Rivers to evaporate faster",
        ],
        0,
      ),
      "Global warming because greenhouse gases trap heat",
      ["Trapped heat raises average temperatures."],
    ),
    q1(
      "chem10c-env-05",
      "foundation",
      "The main function of the ozone layer is to...",
      mcq(
        [
          "Absorb harmful ultraviolet rays from the sun",
          "Trap carbon dioxide",
          "Produce oxygen for breathing",
          "Reflect all light back to space",
        ],
        0,
      ),
      "Absorb harmful ultraviolet rays from the sun",
      ["Without it, UV radiation would damage living things."],
    ),
    q1(
      "chem10c-env-06",
      "standard",
      "Chemicals that destroy the ozone layer are called...",
      mcq(
        [
          "CFCs (chlorofluorocarbons)",
          "CO2",
          "SO2",
          "CH4",
        ],
        0,
      ),
      "CFCs (chlorofluorocarbons)",
      ["They came from fridges, aerosols and refrigerants."],
    ),
    q1(
      "chem10c-env-07",
      "foundation",
      "Which of the following is a source of water pollution?",
      mcq(
        [
          "Industrial effluent discharged into a river",
          "Rain falling on a roof",
          "Water boiled for drinking",
          "Ice formed in a freezer",
        ],
        0,
      ),
      "Industrial effluent discharged into a river",
      ["Effluents carry chemicals and waste into water bodies."],
    ),
    q1(
      "chem10c-env-08",
      "standard",
      "Excess fertiliser washing into a lake can cause eutrophication, which leads to...",
      mcq(
        [
          "Algal blooms that deplete oxygen and kill fish",
          "The lake water turning pure",
          "More fish breeding",
          "The lake freezing solid",
        ],
        0,
      ),
      "Algal blooms that deplete oxygen and kill fish",
      ["Algae die and decompose, using up dissolved oxygen."],
    ),
    q1(
      "chem10c-env-09",
      "standard",
      "In water treatment, alum is added mainly to...",
      mcq(
        [
          "Make suspended particles clump together so they can settle",
          "Kill all the germs immediately",
          "Make the water taste sweet",
          "Remove dissolved salts completely",
        ],
        0,
      ),
      "Make suspended particles clump together so they can settle",
      ["Coagulation and flocculation help sedimentation remove particles."],
    ),
    q1(
      "chem10c-env-10",
      "foundation",
      "The final stage of water treatment that kills disease-causing microorganisms is...",
      mcq(["Disinfection", "Screening", "Sedimentation", "Coagulation"], 0),
      "Disinfection",
      ["Chlorination or boiling kills germs."],
    ),
    bq({
      key: "chem10c-env-11",
      difficulty: "standard",
      prompt:
        "State the correct order of the main stages in treating river water for drinking.",
      answer: text([
        "screening, coagulation/flocculation, sedimentation, filtration, disinfection",
        "screening then coagulation then sedimentation then filtration then disinfection",
      ]),
      finalAnswer:
        "Screening, coagulation, sedimentation, filtration, disinfection",
      steps: [
        [
          "Screening removes large debris first",
          "Larger particles must be removed before fine treatment.",
          "M1",
        ],
        [
          "Coagulation/flocculation, then sedimentation, then filtration",
          "Particles are clumped, settled and then filtered out.",
          "M1",
        ],
        [
          "Disinfection is last to kill germs",
          "Chlorine or boiling finishes the treatment.",
          "A1",
        ],
      ],
      notes: ["Accept coagulation and flocculation written as one stage."],
    }),
    q1(
      "chem10c-env-12",
      "standard",
      "Acid rain is mainly caused by gases released when fossil fuels are burned. These gases are...",
      mcq(
        ["Sulfur dioxide and nitrogen oxides", "Oxygen and nitrogen", "Helium and neon", "Hydrogen and oxygen"],
        0,
      ),
      "Sulfur dioxide and nitrogen oxides",
      ["SO2 and NOx dissolve in rainwater to form acids."],
    ),
    q1(
      "chem10c-env-13",
      "foundation",
      "Why is the greenhouse effect a problem?",
      mcq(
        [
          "It raises global temperatures, changing climates and melting ice",
          "It makes the air poisonous to breathe",
          "It destroys the ozone layer",
          "It turns rain into acid",
        ],
        0,
      ),
      "It raises global temperatures, changing climates and melting ice",
      ["Trapped heat causes global warming."],
    ),
    q1(
      "chem10c-env-14",
      "advanced",
      "How does deforestation contribute to the greenhouse effect?",
      mcq(
        [
          "Fewer trees means less photosynthesis to absorb CO2, and burning trees releases more CO2",
          "Trees produce methane when cut down",
          "Deforestation creates CFCs",
          "It has no effect on the atmosphere",
        ],
        0,
      ),
      "Fewer trees means less photosynthesis to absorb CO2, and burning trees releases more CO2",
      ["Trees absorb CO2; removing them raises atmospheric CO2."],
    ),
    q1(
      "chem10c-env-15",
      "standard",
      "Which is a direct effect of ozone layer depletion?",
      mcq(
        [
          "Increased ultraviolet radiation reaching the ground",
          "More acid rain",
          "Colder global temperatures",
          "More oxygen in the air",
        ],
        0,
      ),
      "Increased ultraviolet radiation reaching the ground",
      ["Less ozone means less UV absorption."],
    ),
    q1(
      "chem10c-env-16",
      "standard",
      "Which of the following is the BEST way to reduce water pollution from farms?",
      mcq(
        [
          "Use fertilisers and pesticides responsibly and avoid over-application",
          "Pour all chemicals straight into rivers",
          "Burn plastic on the river bank",
          "Drain sewage into lakes",
        ],
        0,
      ),
      "Use fertilisers and pesticides responsibly and avoid over-application",
      ["Reducing agrochemical runoff prevents eutrophication."],
    ),
    q1(
      "chem10c-env-17",
      "advanced",
      "Boiling water at home kills germs but does NOT remove...",
      mcq(
        ["Dissolved chemicals and suspended particles",
          "Bacteria in the water",
          "Viruses in the water",
          "Pathogens generally"],
        0,
      ),
      "Dissolved chemicals and suspended particles",
      ["Boiling disinfects only; it does not purify chemically."],
    ),
    q1(
      "chem10c-env-18",
      "foundation",
      "Which gas produced by vehicles is poisonous and also contributes to air pollution?",
      mcq(["Carbon monoxide", "Oxygen", "Nitrogen", "Argon"], 0),
      "Carbon monoxide",
      ["Incomplete combustion produces toxic CO."],
    ),
    q1(
      "chem10c-env-19",
      "standard",
      "The presence of plastic waste in rivers and lakes is a water pollution problem mainly because plastics are...",
      mcq(
        [
          "Non-biodegradable and can choke or poison aquatic life",
          "Easily dissolved and harmless",
          "Completely biodegradable",
          "Useful as fish food",
        ],
        0,
      ),
      "Non-biodegradable and can choke or poison aquatic life",
      ["Plastics persist and harm organisms."],
    ),
    q1(
      "chem10c-env-20",
      "advanced",
      "Which statement correctly distinguishes the greenhouse effect from ozone depletion?",
      mcq(
        [
          "Greenhouse effect is caused by CO2 and methane trapping heat; ozone depletion is caused by CFCs breaking down ozone",
          "Both are caused by carbon dioxide",
          "Both are caused by burning coal",
          "They are the same problem",
        ],
        0,
      ),
      "Greenhouse effect is caused by CO2 and methane trapping heat; ozone depletion is caused by CFCs breaking down ozone",
      ["Different gases cause different environmental problems."],
    ),
    bq({
      key: "chem10c-env-21",
      difficulty: "advanced",
      prompt:
        "A town dumps untreated sewage and fertiliser runoff into the river that supplies its water. State two ways this harms the environment and one way it harms people.",
      answer: text([
        "eutrophication killing fish and other water pollution",
        "spread of water-borne diseases",
        "algal blooms and oxygen depletion",
      ]),
      finalAnswer:
        "e.g. Eutrophication kills fish; sewage spreads water-borne diseases",
      steps: [
        [
          "Sewage and fertiliser cause eutrophication and other water pollution",
          "Nutrients feed algal blooms that deplete oxygen.",
          "M1",
        ],
        [
          "Untreated sewage spreads disease-causing organisms to people",
          "Water-borne diseases affect the community.",
          "A1",
        ],
      ],
      notes: ["Accept any two environmental harms plus one human harm."],
    }),
  ],
});

/* ================================================================== */
/* SUB-STRAND 3: Qualitative analysis                                    */
/* ================================================================== */

const gasTestsTable = table(
  ["Gas", "Test", "Positive result"],
  [
    ["Hydrogen (H2)", "Apply a lighted splint", "A squeaky 'pop' sound"],
    ["Oxygen (O2)", "Apply a glowing splint", "The splint relights"],
    ["Carbon dioxide (CO2)", "Bubble through limewater", "Limewater turns milky"],
    ["Ammonia (NH3)", "Hold damp red litmus paper near", "Litmus turns blue"],
  ],
  "Common tests for gases",
);

const flameColoursTable = table(
  ["Metal ion", "Flame colour"],
  [
    ["Sodium (Na+)", "Yellow"],
    ["Potassium (K+)", "Lilac / purple"],
    ["Calcium (Ca2+)", "Brick-red / orange-red"],
    ["Copper(II) (Cu2+)", "Blue-green"],
  ],
  "Flame colours of common metal ions",
);

const analysisConcept = makeConcept({
  slug: "qualitative-analysis-and-tests",
  title: "Qualitative analysis and tests for gases and ions",
  summary:
    "Identify gases and ions using standard tests: splint tests for hydrogen and oxygen, limewater for carbon dioxide, litmus for ammonia, flame tests and precipitation tests.",
  lesson: {
    objectives: [
      "Distinguish qualitative analysis (identifying substances) from quantitative analysis (measuring amounts)",
      "Describe tests for hydrogen, oxygen, carbon dioxide and ammonia",
      "Use flame tests and precipitation tests to identify metal ions",
    ],
    explanation: [
      "Qualitative analysis identifies what substances are present in a sample, while quantitative analysis measures how much is present. Tests for gases use their characteristic reactions: hydrogen makes a lighted splint pop with a squeaky sound, oxygen relights a glowing splint, carbon dioxide turns limewater milky (forms calcium carbonate), and ammonia turns damp red litmus paper blue.",
      "Metal ions are identified by flame tests, where each ion gives a characteristic flame colour: sodium gives a yellow flame, potassium lilac, calcium brick-red and copper(II) blue-green. Precipitation tests add a reagent that forms a coloured solid: adding sodium hydroxide gives a white precipitate of magnesium hydroxide with Mg2+ or calcium hydroxide with Ca2+ (though calcium's may dissolve in excess), a blue precipitate of copper(II) hydroxide with Cu2+, and a reddish-brown precipitate of iron(III) hydroxide with Fe3+.",
      "Anions are also tested by precipitation: adding silver nitrate gives a white precipitate with chloride (AgCl) and a yellow precipitate with iodide (AgI); adding barium chloride gives a white precipitate with sulfate (BaSO4); adding dilute acid to a carbonate gives effervescence of carbon dioxide which turns limewater milky. Adding warm sodium hydroxide to an ammonium salt releases ammonia, which turns damp red litmus blue.",
    ],
    keyFacts: [
      {
        title: "Hydrogen test",
        statement: "Lighted splint gives a squeaky pop.",
      },
      {
        title: "Oxygen test",
        statement: "Glowing splint relights.",
      },
      {
        title: "Carbon dioxide test",
        statement: "Limewater turns milky.",
      },
      {
        title: "Ammonia test",
        statement: "Turns damp red litmus blue.",
      },
    ],
    workedExample: {
      problem:
        "A gas collected from a reaction turns limewater milky. Identify the gas and state the test used.",
      steps: [
        "Limewater turning milky is the test for carbon dioxide.",
        "CO2 forms calcium carbonate, a white solid, with calcium hydroxide in limewater.",
        "The gas is carbon dioxide.",
      ],
      answer: "Carbon dioxide (CO2)",
    },
    commonMistakes: [
      "Confusing the hydrogen test (lighted splint pops) with the oxygen test (glowing splint relights)",
      "Thinking any gas that makes a splint pop is oxygen",
      "Forgetting that the litmus paper for ammonia must be damp",
      "Mixing up qualitative (what is present) with quantitative (how much) analysis",
    ],
    realLifeLink:
      "KEBS food analysts and hospital laboratories use these same tests daily to check whether food samples contain harmful ions or whether patients produce gases such as hydrogen after swallowing sugar solutions.",
    diagrams: [gasTestsTable, flameColoursTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Qualitative analysis",
      statement:
        "Identifying the substances present in a sample using characteristic tests.",
    },
    {
      kind: "law",
      title: "Gas tests",
      statement:
        "H2 pops a lighted splint; O2 relights a glowing splint; CO2 turns limewater milky; NH3 turns damp red litmus blue.",
    },
    {
      kind: "property",
      title: "Flame colours",
      statement:
        "Na+ yellow, K+ lilac, Ca2+ brick-red, Cu2+ blue-green.",
    },
  ],
  questions: [
    q1(
      "chem10c-ana-01",
      "foundation",
      "Qualitative analysis is the process of...",
      mcq(
        [
          "Identifying the substances present in a sample",
          "Measuring the mass of a sample",
          "Calculating concentrations",
          "Weighing chemicals",
        ],
        0,
      ),
      "Identifying the substances present in a sample",
      ["Qualitative asks 'what is present'; quantitative asks 'how much'."],
    ),
    q1(
      "chem10c-ana-02",
      "foundation",
      "Which test identifies hydrogen gas?",
      mcq(
        [
          "A lighted splint makes a squeaky pop",
          "A glowing splint relights",
          "Limewater turns milky",
          "Damp red litmus turns blue",
        ],
        0,
      ),
      "A lighted splint makes a squeaky pop",
      ["Hydrogen is flammable and pops when ignited."],
    ),
    q1(
      "chem10c-ana-03",
      "standard",
      "Which test identifies oxygen gas?",
      mcq(
        [
          "A glowing splint relights",
          "A lighted splint pops",
          "Limewater turns milky",
          "The gas smells of rotten eggs",
        ],
        0,
      ),
      "A glowing splint relights",
      ["Oxygen supports combustion and relights the splint."],
    ),
    q1(
      "chem10c-ana-04",
      "foundation",
      "A gas turns limewater milky. The gas is...",
      mcq(["Carbon dioxide", "Oxygen", "Hydrogen", "Ammonia"], 0),
      "Carbon dioxide",
      ["CO2 forms insoluble calcium carbonate with limewater."],
    ),
    q1(
      "chem10c-ana-05",
      "standard",
      "A gas turns damp red litmus paper blue. The gas is most likely...",
      mcq(["Ammonia", "Carbon dioxide", "Oxygen", "Hydrogen"], 0),
      "Ammonia",
      ["Ammonia is the only common alkaline gas in the list."],
    ),
    q1(
      "chem10c-ana-06",
      "foundation",
      "The purpose of a flame test is to identify...",
      mcq(
        ["Metal ions in a compound",
          "Gases in a mixture",
          "The mass of a sample",
          "The pH of a solution"],
        0,
      ),
      "Metal ions in a compound",
      ["Each metal ion gives a characteristic flame colour."],
    ),
    q1(
      "chem10c-ana-07",
      "standard",
      "A solution gives a yellow flame in a flame test. The metal ion present is most likely...",
      mcq(
        ["Sodium (Na+)", "Potassium (K+)", "Calcium (Ca2+)", "Copper(II) (Cu2+)"],
        0,
      ),
      "Sodium (Na+)",
      ["Sodium gives a characteristic yellow flame."],
    ),
    q1(
      "chem10c-ana-08",
      "standard",
      "A lilac flame colour in a flame test indicates the presence of...",
      mcq(
        ["Potassium (K+)", "Sodium (Na+)", "Calcium (Ca2+)", "Copper(II) (Cu2+)"],
        0,
      ),
      "Potassium (K+)",
      ["Potassium burns with a lilac flame."],
    ),
    q1(
      "chem10c-ana-09",
      "standard",
      "Adding sodium hydroxide solution to a solution of a metal ion gives a blue precipitate. The ion is...",
      mcq(
        ["Copper(II) (Cu2+)", "Sodium (Na+)", "Chloride (Cl-)", "Carbonate (CO3^2-)"],
        0,
      ),
      "Copper(II) (Cu2+)",
      ["Copper(II) hydroxide is a blue precipitate."],
    ),
    q1(
      "chem10c-ana-10",
      "advanced",
      "A colourless solution gives a white precipitate with silver nitrate and a white precipitate with barium chloride. Which anions could both be present?",
      mcq(
        [
          "Chloride (Cl-) and sulfate (SO4^2-)",
          "Carbonate (CO3^2-) and nitrate (NO3-)",
          "Iodide (I-) and bromide (Br-)",
          "Hydroxide (OH-) and oxide (O^2-)"
        ],
        0,
      ),
      "Chloride (Cl-) and sulfate (SO4^2-)",
      ["AgCl is white and BaSO4 is white."],
    ),
    q1(
      "chem10c-ana-11",
      "standard",
      "Adding dilute hydrochloric acid to a solid produces a gas that turns limewater milky. The solid most likely contains...",
      mcq(
        ["A carbonate (CO3^2-)", "A chloride (Cl-)", "A sulfate (SO4^2-)", "An ammonium ion (NH4+)"],
        0,
      ),
      "A carbonate (CO3^2-)",
      ["Carbonates react with acid to release CO2."],
    ),
    q1(
      "chem10c-ana-12",
      "advanced",
      "Warming an ammonium salt with sodium hydroxide solution releases a gas that turns damp red litmus blue. The gas is...",
      mcq(["Ammonia", "Carbon dioxide", "Hydrogen", "Oxygen"], 0),
      "Ammonia",
      ["Ammonium salts release NH3 with a base."],
    ),
    q1(
      "chem10c-ana-13",
      "foundation",
      "In chromatography, the solvent is called the...",
      mcq(
        ["Mobile phase",
          "Stationary phase",
          "Solid phase only",
          "Filter paper"],
        0,
      ),
      "Mobile phase",
      ["The solvent moves up the paper carrying the mixture."],
    ),
    q1(
      "chem10c-ana-14",
      "standard",
      "Chromatography separates mixtures because different components...",
      mcq(
        [
          "Travel at different speeds on the paper",
          "Have different colours only",
          "React with each other",
          "Have different boiling points",
        ],
        0,
      ),
      "Travel at different speeds on the paper",
      ["Different solubility and adsorption give different distances."],
    ),
    q1(
      "chem10c-ana-15",
      "advanced",
      "The Rf value in chromatography is calculated as...",
      mcq(
        [
          "Distance moved by spot divided by distance moved by solvent",
          "Distance moved by solvent divided by distance moved by spot",
          "Mass of paper divided by mass of sample",
          "Time taken divided by distance moved",
        ],
        0,
      ),
      "Distance moved by spot divided by distance moved by solvent",
      ["Rf = spot distance / solvent distance, always between 0 and 1."],
    ),
    bq({
      key: "chem10c-ana-16",
      difficulty: "standard",
      prompt:
        "A gas collected during an experiment turns a glowing splint orange-red and relights it. Identify the gas and state the test result.",
      answer: text(["oxygen", "O2", "oxygen gas"]),
      finalAnswer: "Oxygen; the glowing splint relights",
      steps: [
        [
          "A glowing splint relighting is the test for oxygen",
          "Recall the oxygen test.",
          "M1",
        ],
        ["The gas is oxygen (O2)", "Name the gas.", "A1"],
      ],
      notes: ["Do not confuse with the hydrogen 'pop' test."],
    }),
    q1(
      "chem10c-ana-17",
      "standard",
      "Which reagent is used to test for chloride ions?",
      mcq(
        [
          "Silver nitrate solution",
          "Barium chloride solution",
          "Sodium hydroxide solution",
          "Limewater alone",
        ],
        0,
      ),
      "Silver nitrate solution",
      ["AgNO3 gives white AgCl with chloride."],
    ),
    q1(
      "chem10c-ana-18",
      "standard",
      "A white precipitate forms when barium chloride solution is added to a solution. The anion most likely present is...",
      mcq(
        ["Sulfate (SO4^2-)", "Chloride (Cl-)", "Nitrate (NO3-)", "Carbonate (CO3^2-)"],
        0,
      ),
      "Sulfate (SO4^2-)",
      ["BaSO4 is an insoluble white precipitate."],
    ),
    q1(
      "chem10c-ana-19",
      "advanced",
      "In a flame test, why must cobalt blue glass sometimes be used when testing for potassium?",
      mcq(
        [
          "To filter out the yellow colour from traces of sodium that mask the lilac flame",
          "To make the flame hotter",
          "To absorb carbon dioxide",
          "To cool the wire down",
        ],
        0,
      ),
      "To filter out the yellow colour from traces of sodium that mask the lilac flame",
      ["Sodium's yellow can hide potassium's lilac."],
    ),
    q1(
      "chem10c-ana-20",
      "foundation",
      "A red litmus paper that is damp turns blue near a gas. The gas is...",
      mcq(["Ammonia", "Carbon dioxide", "Oxygen", "Nitrogen"], 0),
      "Ammonia",
      ["Only ammonia turns red litmus blue among common gases."],
    ),
    bq({
      key: "chem10c-ana-21",
      difficulty: "advanced",
      prompt:
        "A student tests an unknown metal salt. It gives a brick-red flame and, with sodium hydroxide solution, a white precipitate that does not dissolve in excess. Identify the most likely metal ion and explain the two observations.",
      answer: text(["calcium", "Ca2+", "calcium ion", "Ca"]),
      finalAnswer: "Calcium (Ca2+)",
      steps: [
        [
          "Brick-red flame colour identifies calcium",
          "Recall the flame test colours.",
          "M1",
        ],
        [
          "Ca2+ with NaOH gives white Ca(OH)2 precipitate, insoluble in excess",
          "Precipitation confirms calcium over other metals.",
          "A1",
        ],
      ],
      notes: [
        "Accept 'calcium ion' or 'Ca2+'. The brick-red flame is the key evidence.",
      ],
    }),
  ],
});

const subStrands = [
  {
    slug: "reaction-kinetics",
    title: "Rate of Chemical Reaction",
    description:
      "Measure reaction rates and explain collision theory and the factors that change the speed of reactions.",
    concepts: [rateConcept],
  },
  {
    slug: "environmental-and-applied-chemistry",
    title: "Environmental Chemistry",
    description:
      "Study air and water pollution, greenhouse gases, ozone depletion and the purification of water.",
    concepts: [envConcept],
  },
  {
    slug: "analytical-techniques",
    title: "Analytical Techniques",
    description:
      "Identify gases, ions and mixtures using standard chemical tests and chromatography.",
    concepts: [analysisConcept],
  },
];

export const chemistry10ExpandC: StrandSeed = {
  slug: "applied-environmental-and-analytical-chemistry",
  title: "Applied, Environmental and Analytical Chemistry",
  subStrands,
};
