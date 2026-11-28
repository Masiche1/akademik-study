import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  num,
  q1,
  ring,
  table,
  text,
  IMG,
} from "../../_bulk.ts";

/* KICD Grade 8 Integrated Science, expansion strand B:
 * Plant nutrition and transport, food and nutrition, and scientific
 * investigation skills. These topics sit under the KICD strands
 * "Living Things and the Environment" and science process skills but
 * were not covered by the existing grade 8 files or expand_a.ts. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                     */
/* ------------------------------------------------------------------ */

const leafPhoto = img(
  IMG.leafSection,
  "A section through a green leaf showing its internal structure",
  "Leaves are the main organs where photosynthesis takes place.",
);

const photosynthesisNet = net(
  "Photosynthesis in a green leaf",
  [
    ["sun", "Sunlight", 0.5, 0, "sun", "process"],
    [
      "water",
      "Water and minerals from soil",
      0.05,
      0.35,
      "droplets",
      "store",
    ],
    [
      "co2",
      "Carbon dioxide from air",
      0.95,
      0.35,
      "cloud",
      "store",
    ],
    ["leaf", "Leaf with chlorophyll", 0.5, 0.55, "leaf", "process"],
    ["glucose", "Glucose (food)", 0.5, 1, "wheat", "result"],
    ["oxygen", "Oxygen released", 0.95, 0.95, "bubbles", "result"],
  ],
  [
    ["sun", "leaf", "Light energy"],
    ["water", "leaf", "Absorbed by roots"],
    ["co2", "leaf", "Enters through stomata"],
    ["leaf", "glucose", "Food made"],
    ["leaf", "oxygen", "Oxygen released"],
  ],
  [
    [
      "Light energy",
      "Chlorophyll in the leaf traps light energy from the Sun.",
      "sun",
    ],
    [
      "Water and minerals",
      "Roots absorb water and dissolved minerals, which travel up the stem to the leaf.",
      "droplets",
    ],
    [
      "Carbon dioxide",
      "Carbon dioxide enters the leaf through tiny pores called stomata.",
      "cloud",
    ],
    [
      "Food made",
      "Using light energy, the plant joins carbon dioxide and water to make glucose, which is converted to starch for storage.",
      "wheat",
    ],
    [
      "Oxygen released",
      "Oxygen is given off as a waste product and enters the air for animals to breathe.",
      "bubbles",
    ],
  ],
  {
    aspect: 0.9,
    caption:
      "Photosynthesis uses light energy, water and carbon dioxide to make glucose and release oxygen.",
  },
);

const respirationRing = ring(
  "Respiration in all living cells",
  [
    [
      "Glucose and oxygen taken in",
      "Cells take in glucose (food) and oxygen from air or water.",
    ],
    [
      "Energy released",
      "Glucose is broken down to release energy for growth, movement and repair.",
    ],
    [
      "Carbon dioxide and water released",
      "The waste products carbon dioxide and water pass out of the cell.",
    ],
    [
      "Used for life processes",
      "The released energy powers life processes such as growth and reproduction.",
    ],
  ],
  {
    centre: "Aerobic respiration",
    caption:
      "Plants respire day and night; photosynthesis only happens in green parts in light.",
  },
);

const gasExchangeTable = table(
  ["Process", "Gas taken in", "Gas given out", "Where it happens"],
  [
    ["Photosynthesis", "Carbon dioxide", "Oxygen", "Green parts of plants, mainly leaves"],
    ["Aerobic respiration", "Oxygen", "Carbon dioxide", "All living cells of plants and animals"],
  ],
  "Photosynthesis and respiration compared",
);

const transportNet = net(
  "Transport of water and food in a plant",
  [
    ["soil", "Soil water", 0.05, 1, "droplets", "store"],
    ["roothair", "Root hairs", 0.18, 0.85, "sprout", "process"],
    ["xylem", "Xylem vessels", 0.45, 0.55, "tree", "process"],
    ["leaf", "Leaves", 0.72, 0.25, "leaf", "process"],
    ["phloem", "Phloem tubes", 0.45, 0.9, "leaf", "process"],
    ["parts", "All parts of plant", 0.95, 0.6, "trees", "store"],
  ],
  [
    ["soil", "roothair", "Osmosis"],
    ["roothair", "xylem", "Into root xylem"],
    ["xylem", "leaf", "Water and minerals rise"],
    ["leaf", "phloem", "Food (sucrose) loaded"],
    ["phloem", "parts", "Food carried both ways"],
    ["phloem", "roothair", "Food to roots", { dashed: true }],
    ["leaf", "xylem", "Water lost as vapour", { dashed: true }],
  ],
  [
    [
      "Root hairs",
      "Root hairs increase the surface area for absorbing water and dissolved minerals by osmosis.",
      "sprout",
    ],
    [
      "Xylem",
      "Xylem vessels are dead, hollow tubes that carry water and minerals from roots up to the leaves.",
      "tree",
    ],
    [
      "Phloem",
      "Phloem tubes carry food made in the leaves to every part of the plant, including roots and growing points.",
      "leaf",
    ],
    [
      "Transpiration",
      "Water vapour leaves the plant through stomata; this pull helps draw water up the xylem.",
      "vapour",
    ],
  ],
  {
    aspect: 0.9,
    caption:
      "Xylem carries water upwards; phloem carries food in both directions.",
  },
);

const transpirationNet = net(
  "Transpiration through a leaf",
  [
    ["xylemup", "Water rising in xylem", 0.15, 0.9, "droplets", "process"],
    ["leaf", "Leaf cells", 0.4, 0.5, "leaf", "process"],
    ["stoma", "Stomata (pores)", 0.75, 0.5, "eye", "process"],
    ["air", "Air around leaf", 0.9, 0.15, "wind", "store"],
    ["sun", "Sunlight warms leaf", 0.1, 0.15, "sun", "process"],
  ],
  [
    ["xylemup", "leaf", "Water reaches leaf cells"],
    ["leaf", "stoma", "Water vapour diffuses out"],
    ["stoma", "air", "Water vapour lost"],
    ["sun", "leaf", "Warming speeds loss", { dashed: true }],
  ],
  [
    [
      "Water supply",
      "Water travels up the xylem from the roots to the leaf cells.",
      "droplets",
    ],
    [
      "Stomata",
      "Tiny pores, mainly on the lower leaf surface, let gases in and out for photosynthesis.",
      "eye",
    ],
    [
      "Water vapour lost",
      "Water evaporates from leaf cells and diffuses out through the stomata as vapour.",
      "vapour",
    ],
    [
      "Transpiration pull",
      "The loss of water creates a pull that draws more water up the xylem.",
      "wind",
    ],
    [
      "Weather effects",
      "Hot, dry, windy weather increases transpiration; cool, humid weather decreases it.",
      "sun",
    ],
  ],
  {
    aspect: 0.9,
    caption:
      "Transpiration is the loss of water vapour from leaves, mainly through stomata.",
  },
);

const wiltingFlow = flow(
  "What happens when a plant loses more water than it absorbs",
  [
    [
      "Hot dry weather",
      "Sun and wind speed up evaporation from the leaves.",
      "sun",
    ],
    [
      "Transpiration rises",
      "More water vapour leaves through the stomata than the roots can supply.",
      "vapour",
    ],
    [
      "Leaf cells lose water",
      "Cells become less firm and the leaf droops.",
      "leaf",
    ],
    [
      "Plant wilts",
      "The whole plant droops; watering restores turgor if roots are healthy.",
      "warning",
    ],
  ],
  {
    caption:
      "Wilting is a sign that water loss through transpiration exceeds water absorption.",
  },
);

const foodGroupsTable = table(
  ["Food group", "Main nutrients", "Examples", "Role"],
  [
    ["Energy giving", "Carbohydrates and fats", "Ugali, rice, potatoes, oils", "Provide energy for work"],
    ["Body building", "Proteins", "Beans, meat, fish, milk, eggs", "Build and repair body tissues"],
    ["Protective", "Vitamins and minerals", "Fruits, vegetables, milk", "Protect against disease"],
  ],
  "The three main food groups",
);

const foodTestsTable = table(
  ["Food test", "Reagent used", "Positive result"],
  [
    ["Starch", "Iodine solution", "Blue-black colour"],
    ["Reducing sugar", "Benedict's solution, heated", "Brick-red or orange precipitate"],
    ["Protein", "Biuret reagent", "Violet or lilac colour"],
    ["Fats and oils", "Ethanol emulsion test", "Milky white emulsion"],
  ],
  "Common food tests",
);

const preservationFlow = flow(
  "Preserving food",
  [
    ["Food spoils", "Microbes such as bacteria and fungi break down food.", "bacteria"],
    ["Remove water", "Drying, salting and smoking lower the water available.", "droplets"],
    ["Kill microbes", "Boiling, pasteurisation and canning destroy microbes.", "flame"],
    ["Slow microbes", "Refrigeration and freezing slow microbial growth.", "snow"],
    ["Preserved food", "Food stays safe to eat for much longer.", "check"],
  ],
  {
    caption:
      "Preservation works by removing water, killing microbes or slowing their growth.",
  },
);

const investigationFlow = flow(
  "Steps of a scientific investigation",
  [
    ["Observation", "Notice something and ask a question about it.", "eye"],
    ["Hypothesis", "Suggest a testable explanation or prediction.", "search"],
    ["Plan a fair test", "Identify variables and decide what to measure.", "cog"],
    ["Carry out experiment", "Change one variable and keep others constant.", "testTube"],
    ["Collect and analyse data", "Record results in a table and look for patterns.", "scale"],
    ["Conclusion", "Decide whether the results support the hypothesis.", "check"],
  ],
  {
    caption:
      "A fair test changes only the independent variable and keeps all other variables constant.",
  },
);

const variablesTable = table(
  ["Variable", "Meaning", "Example in a plant-growth test"],
  [
    ["Independent", "The one you deliberately change", "Amount of fertiliser"],
    ["Dependent", "The one you measure or observe", "Height of plant"],
    ["Controlled", "Kept the same for fairness", "Water, light, soil type, pot size"],
  ],
  "Variables in a fair test",
);

/* ------------------------------------------------------------------ */
/* 1a. Photosynthesis and respiration                                  */
/* ------------------------------------------------------------------ */

const photosynthesis = makeConcept({
  slug: "photosynthesis-and-respiration",
  title: "Photosynthesis and respiration",
  summary:
    "Describe how green plants make food by photosynthesis, compare it with respiration, and identify the gases exchanged and the factors affecting the rate.",
  lesson: {
    objectives: [
      "Define photosynthesis and state its raw materials, products and site",
      "Define respiration and compare it with photosynthesis",
      "Describe factors that affect the rate of photosynthesis and gas exchange in leaves",
    ],
    explanation: [
      "Photosynthesis is the process by which green plants make their own food using light energy. It takes place mainly in the leaves, which contain the green pigment chlorophyll. The raw materials are carbon dioxide taken in from the air through stomata, and water with dissolved minerals absorbed by the roots. Using light energy, the plant joins these to make glucose, which is converted to starch and stored. Oxygen is released as a waste product. In word form: carbon dioxide + water, with light energy and chlorophyll, gives glucose + oxygen.",
      "Photosynthesis needs four things: light, chlorophyll, carbon dioxide and water. If any one is missing, food cannot be made. The rate increases with brighter light (up to a point), more carbon dioxide and suitable warmth; very high temperatures slow it down.",
      "Respiration is different: it is the process by which all living cells, in plants and animals, release energy from glucose. Oxygen is taken in and carbon dioxide and water are released. Plants respire all the time, day and night, in every living cell. In daylight, a green leaf both photosynthesises (making food and oxygen) and respires (using food and oxygen); at night it only respires. This is why animals can live near plants even at night.",
    ],
    keyFacts: [
      {
        title: "Photosynthesis",
        statement:
          "Green plants make glucose from carbon dioxide and water using light energy, releasing oxygen.",
      },
      {
        title: "Site",
        statement:
          "Photosynthesis happens mainly in leaves, which contain chlorophyll.",
      },
      {
        title: "Respiration",
        statement:
          "All living cells release energy from glucose using oxygen, producing carbon dioxide and water.",
      },
      {
        title: "Gas exchange",
        statement:
          "Stomata in leaves let carbon dioxide in and oxygen out during the day.",
      },
    ],
    workedExample: {
      problem:
        "A variegated leaf (green edge, white centre) is tested for starch after a day in sunlight. What result is expected and why?",
      diagram: gasExchangeTable,
      steps: [
        "Only the green edge contains chlorophyll and can photosynthesise.",
        "The white centre has no chlorophyll, so it makes no starch.",
        "Iodine test: green part turns blue-black; white part stays brown.",
      ],
      answer:
        "Only the green part turns blue-black with iodine because only it contains chlorophyll.",
    },
    commonMistakes: [
      "Saying plants only respire at night; they respire all the time",
      "Thinking photosynthesis happens in roots or stems only",
      "Mixing up the gases: photosynthesis takes in carbon dioxide, respiration takes in oxygen",
      "Believing plants give out carbon dioxide only; they release oxygen in light",
    ],
    realLifeLink:
      "Pond plants such as water hyacinth release bubbles of oxygen in bright sunlight, which is easy to observe in Kenyan dams and ponds.",
    diagrams: [leafPhoto, photosynthesisNet, respirationRing, gasExchangeTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Photosynthesis",
      statement:
        "The process by which green plants make glucose from carbon dioxide and water using light energy, releasing oxygen.",
    },
    {
      kind: "definition",
      title: "Respiration",
      statement:
        "The process by which living cells release energy from glucose using oxygen, producing carbon dioxide and water.",
    },
    {
      kind: "principle",
      title: "Requirements",
      statement:
        "Photosynthesis requires light, chlorophyll, carbon dioxide and water.",
    },
  ],
  questions: [
    q1(
      "is8b-photo-01",
      "foundation",
      "Which gas do green plants take in from the air for photosynthesis?",
      mcq(["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 1),
      "Carbon dioxide",
      ["Plants take in carbon dioxide through stomata.", "Recall the raw material."],
      photosynthesisNet,
    ),
    q1(
      "is8b-photo-02",
      "foundation",
      "Which green pigment in leaves traps light energy for photosynthesis?",
      mcq(["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"], 1),
      "Chlorophyll",
      ["Chlorophyll gives leaves their green colour.", "Recall the pigment."],
    ),
    q1(
      "is8b-photo-03",
      "foundation",
      "In which part of a plant does photosynthesis mainly take place?",
      mcq(["Roots", "Stem only", "Leaves", "Flowers only"], 2),
      "Leaves",
      ["Leaves contain chlorophyll and stomata.", "Identify the site."],
      leafPhoto,
    ),
    q1(
      "is8b-photo-04",
      "foundation",
      "What are the two products of photosynthesis?",
      mcq(
        ["Carbon dioxide and water", "Glucose and oxygen", "Starch and nitrogen", "Oxygen and nitrogen"],
        1,
      ),
      "Glucose and oxygen",
      ["Glucose is the food; oxygen is released.", "Recall the products."],
      photosynthesisNet,
    ),
    q1(
      "is8b-photo-05",
      "foundation",
      "Besides carbon dioxide, which substance do plants need for photosynthesis?",
      mcq(["Oxygen", "Water", "Glucose", "Starch"], 1),
      "Water",
      ["Water and minerals come from the soil.", "Recall the raw materials."],
    ),
    q1(
      "is8b-photo-06",
      "foundation",
      "Respiration is the process by which cells",
      mcq(
        [
          "Make food using light energy",
          "Release energy from glucose",
          "Absorb minerals from soil",
          "Release oxygen only",
        ],
        1,
      ),
      "Release energy from glucose",
      ["Respiration breaks down glucose for energy.", "Recall the definition."],
      respirationRing,
    ),
    q1(
      "is8b-photo-07",
      "foundation",
      "During aerobic respiration, which gas is taken in and which is released?",
      mcq(
        ["Oxygen taken in, carbon dioxide released",
          "Carbon dioxide taken in, oxygen released",
          "Nitrogen taken in, oxygen released",
          "Oxygen taken in, nitrogen released"],
        0,
      ),
      "Oxygen taken in, carbon dioxide released",
      ["Respiration uses oxygen and releases carbon dioxide.", "Recall gas exchange."],
      gasExchangeTable,
    ),
    q1(
      "is8b-photo-08",
      "foundation",
      "Which cells carry out respiration?",
      mcq(
        ["Only plant cells in daylight",
          "Only animal cells",
          "All living cells",
          "Only cells in roots"],
        2,
      ),
      "All living cells",
      ["Every living cell needs energy from respiration.", "Recall scope of respiration."],
    ),
    q1(
      "is8b-photo-09",
      "foundation",
      "Write the word equation for photosynthesis.",
      text([
        "carbon dioxide + water -> glucose + oxygen",
        "carbon dioxide and water to glucose and oxygen",
        "co2 + water = glucose + oxygen",
      ]),
      "Carbon dioxide + water (with light energy and chlorophyll) gives glucose + oxygen",
      ["State raw materials, condition and products.", "Recall the word equation."],
      photosynthesisNet,
    ),
    q1(
      "is8b-photo-10",
      "foundation",
      "Which of these is NOT needed for photosynthesis?",
      mcq(["Light", "Chlorophyll", "Carbon dioxide", "Oxygen"], 3),
      "Oxygen",
      ["Oxygen is a product of photosynthesis, not a requirement.", "Eliminate the odd one."],
    ),
    q1(
      "is8b-photo-11",
      "foundation",
      "A green leaf placed in a dark cupboard for two days is tested for starch. The expected result is",
      mcq(
        ["Blue-black all over",
          "No blue-black colour",
          "Red colour",
          "No change in colour"],
        1,
      ),
      "No blue-black colour",
      ["Without light, photosynthesis cannot occur, so no starch forms.", "Reason from requirements."],
    ),
    bq({
      key: "is8b-photo-12",
      difficulty: "standard",
      prompt:
        "State two differences between photosynthesis and respiration.",
      answer: text([
        "photosynthesis makes food, respiration releases energy from food",
        "photosynthesis needs light and chlorophyll, respiration does not",
        "photosynthesis takes in carbon dioxide, respiration takes in oxygen",
        "photosynthesis only in green plants in light, respiration in all cells all the time",
      ]),
      finalAnswer:
        "Photosynthesis makes food in green plants using light; respiration releases energy in all cells all the time.",
      steps: [
        [
          "Photosynthesis makes glucose using light energy; respiration breaks down glucose to release energy.",
          "First difference in purpose.",
          "B1",
        ],
        [
          "Photosynthesis occurs only in green parts in light; respiration occurs in all living cells day and night.",
          "Second difference in site and timing.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct differences."],
    }),
    q1(
      "is8b-photo-13",
      "standard",
      "Why do green plants respire even during the day when they are also photosynthesising?",
      mcq(
        [
          "They need energy for growth and other life processes",
          "They have no choice because roots cannot photosynthesise",
          "To release more oxygen",
          "Because light stops them respiring at night only",
        ],
        0,
      ),
      "They need energy for growth and other life processes",
      ["Respiration supplies energy continuously.", "Reason about energy needs."],
      respirationRing,
    ),
    q1(
      "is8b-photo-14",
      "standard",
      "At night, what gas do green plants mainly give out through their stomata?",
      mcq(
        ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
        1,
      ),
      "Carbon dioxide",
      [
        "Without light there is no photosynthesis, so only respiration remains, releasing carbon dioxide.",
        "Reason from processes at night.",
      ],
    ),
    q1(
      "is8b-photo-15",
      "standard",
      "The tiny pores on leaf surfaces through which gases enter and leave are called",
      mcq(["Xylem", "Phloem", "Stomata", "Root hairs"], 2),
      "Stomata",
      ["Stomata allow carbon dioxide in and oxygen out.", "Recall the pore name."],
      photosynthesisNet,
    ),
    q1(
      "is8b-photo-16",
      "standard",
      "In an experiment, pondweed bubbles faster in bright light than in dim light. The rate of photosynthesis increases mainly because of",
      mcq(
        ["More carbon dioxide only",
          "More light energy available",
          "Less oxygen",
          "Lower temperature"],
        1,
      ),
      "More light energy available",
      ["Light is needed to drive photosynthesis.", "Identify the changed factor."],
    ),
    q1(
      "is8b-photo-17",
      "standard",
      "In the pondweed experiment, what is the dependent variable when counting bubbles?",
      mcq(
        ["Amount of light",
          "Number of bubbles (oxygen) produced",
          "Type of plant",
          "Size of the beaker"],
        1,
      ),
      "Number of bubbles (oxygen) produced",
      ["The dependent variable is what you measure.", "Identify variables."],
      investigationFlow,
    ),
    q1(
      "is8b-photo-18",
      "standard",
      "What happens to the glucose made in photosynthesis?",
      mcq(
        [
          "It is released into the air as oxygen",
          "It is converted to starch for storage or used for growth",
          "It stays in the chlorophyll forever",
          "It is turned into carbon dioxide immediately",
        ],
        1,
      ),
      "It is converted to starch for storage or used for growth",
      ["Glucose is stored as starch or used for energy and growth.", "Trace the product."],
    ),
    q1(
      "is8b-photo-19",
      "advanced",
      "Why is photosynthesis described as the basis of most food chains?",
      mcq(
        [
          "It releases the nitrogen animals need",
          "It is the only way green plants make food, which feeds nearly all other organisms",
          "It produces the oxygen animals breathe but no food",
          "It happens only in animals",
        ],
        1,
      ),
      "It is the only way green plants make food, which feeds nearly all other organisms",
      ["Producers capture energy that flows through food chains.", "Link to food chains."],
    ),
    q1(
      "is8b-photo-20",
      "standard",
      "A leaf in bright light produces more oxygen than a leaf in the dark because",
      mcq(
        [
          "Respiration stops completely in bright light",
          "Photosynthesis, which releases oxygen, only happens in light",
          "Stomata close in bright light",
          "Chlorophyll turns into oxygen",
        ],
        1,
      ),
      "Photosynthesis, which releases oxygen, only happens in light",
      ["Oxygen is released by photosynthesis in light.", "Reason from requirements."],
    ),
    bq({
      key: "is8b-photo-21",
      difficulty: "advanced",
      prompt:
        "A potted plant is kept in a dark cupboard for three days, then moved into sunlight. Explain what happens to its rate of photosynthesis and why the plant does not die immediately.",
      answer: text([
        "photosynthesis stops or slows in darkness and restarts in light",
        "the plant uses stored food (starch) for respiration",
        "respiration continues using stored glucose",
      ]),
      finalAnswer:
        "Photosynthesis stops in the dark because light is needed, and the plant survives by respiring its stored food until light returns.",
      steps: [
        [
          "Without light, photosynthesis cannot occur, so no new food is made.",
          "Effect of darkness.",
          "B1",
        ],
        [
          "The plant uses stored starch for respiration, which continues all the time, so it survives for a while.",
          "Explain survival using reserves.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "is8b-photo-22",
      difficulty: "advanced",
      prompt:
        "A student adds sodium hydrogencarbonate (which supplies carbon dioxide) to water containing pondweed. Predict and explain the effect on the rate of oxygen bubble production.",
      answer: text([
        "more bubbles are produced",
        "more carbon dioxide is available for photosynthesis",
        "the rate of photosynthesis increases up to a limit",
      ]),
      finalAnswer:
        "More bubbles of oxygen are produced because extra carbon dioxide increases the rate of photosynthesis.",
      steps: [
        [
          "Sodium hydrogencarbonate provides extra carbon dioxide dissolved in the water.",
          "Identify the added raw material.",
          "B1",
        ],
        [
          "More carbon dioxide raises the rate of photosynthesis, so more oxygen is released as bubbles, until another factor limits it.",
          "Predict the result and explain.",
          "A1",
        ],
      ],
      notes: ["Accept answers noting the effect levels off at high CO2."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 1b. Transport in plants and transpiration                           */
/* ------------------------------------------------------------------ */

const transportInPlants = makeConcept({
  slug: "transport-in-plants-and-transpiration",
  title: "Transport in plants and transpiration",
  summary:
    "Explain how xylem and phloem transport water, minerals and food in plants, and describe transpiration, stomata and wilting.",
  lesson: {
    objectives: [
      "Distinguish the roles of xylem and phloem",
      "Explain how water moves from soil to leaves and food moves from leaves to other parts",
      "Describe transpiration, the role of stomata and the causes of wilting",
    ],
    explanation: [
      "Plants have two transport tissues. Xylem vessels are dead, hollow tubes that carry water and dissolved minerals from the roots up through the stem to the leaves. Water enters the plant through root hairs by osmosis and moves cell to cell into the xylem. The water rises because of transpiration pull: as water vapour leaves the leaves through stomata, it pulls the water column upwards. The water molecules also stick together (cohesion), forming a continuous column.",
      "Phloem tubes carry food, mainly sucrose made during photosynthesis, from the leaves to all parts of the plant. Unlike xylem, phloem can carry food in both directions: from leaves (sources) to roots, fruits, seeds and growing points (sinks). This movement is called translocation.",
      "Transpiration is the loss of water vapour from the leaves, mainly through stomata, tiny pores usually on the lower surface. Stomata also let carbon dioxide in for photosynthesis. Transpiration is increased by heat, wind and dry air, and decreased by humidity and still air. If transpiration exceeds water absorption, leaf cells lose water, become less firm (lose turgor) and the plant wilts. Wilting can be temporary if watering restores water supply, or permanent if roots are damaged.",
    ],
    keyFacts: [
      {
        title: "Xylem",
        statement:
          "Carries water and dissolved minerals from roots to leaves.",
      },
      {
        title: "Phloem",
        statement:
          "Carries food (sucrose) from leaves to all parts of the plant in both directions.",
      },
      {
        title: "Transpiration",
        statement:
          "Loss of water vapour from leaves through stomata; it drives the upward movement of water.",
      },
      {
        title: "Wilting",
        statement:
          "Drooping caused when water loss through transpiration exceeds water absorption.",
      },
    ],
    workedExample: {
      problem:
        "A gardener places a freshly cut flower stem in water containing red dye. After two hours the petals turn red. Explain this observation.",
      diagram: transportNet,
      steps: [
        "The dye travels with water up the xylem vessels of the stem.",
        "The coloured water reaches the petals and stains them red.",
      ],
      answer:
        "Water carrying the dye moved up the xylem from the stem to the petals.",
    },
    commonMistakes: [
      "Saying phloem only carries water; it carries food",
      "Thinking xylem carries food upward; xylem carries water and minerals",
      "Believing transpiration is evaporation of water from soil only",
      "Confusing wilting with disease; wilting is usually water loss",
    ],
    realLifeLink:
      "Kenyan farmers transplant seedlings on cloudy days or in the evening so the plants lose less water while their roots recover.",
    diagrams: [transportNet, transpirationNet, wiltingFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Xylem",
      statement:
        "Tissue of dead hollow vessels that transports water and minerals from roots to leaves.",
    },
    {
      kind: "definition",
      title: "Phloem",
      statement:
        "Tissue that transports food (sucrose and amino acids) from leaves to all parts of the plant.",
    },
    {
      kind: "principle",
      title: "Transpiration pull",
      statement:
        "Water lost as vapour through stomata pulls the water column up the xylem.",
    },
  ],
  questions: [
    q1(
      "is8b-trans-01",
      "foundation",
      "Which tissue carries water and dissolved minerals from roots to leaves?",
      mcq(["Phloem", "Xylem", "Cortex", "Cuticle"], 1),
      "Xylem",
      ["Xylem vessels carry water upward.", "Recall the tissue."],
      transportNet,
    ),
    q1(
      "is8b-trans-02",
      "foundation",
      "Which tissue carries food made in the leaves to other parts of the plant?",
      mcq(["Xylem", "Stomata", "Phloem", "Root hairs"], 2),
      "Phloem",
      ["Phloem carries sucrose to all parts.", "Recall the tissue."],
      transportNet,
    ),
    q1(
      "is8b-trans-03",
      "foundation",
      "Water enters a plant mainly through",
      mcq(
        ["Stomata", "Root hairs", "Xylem vessels", "Guard cells"],
        1,
      ),
      "Root hairs",
      ["Root hairs absorb water by osmosis.", "Identify the entry point."],
    ),
    q1(
      "is8b-trans-04",
      "foundation",
      "Transpiration is the loss of",
      mcq(
        ["Food from leaves",
          "Water vapour from leaves",
          "Roots into soil",
          "Chlorophyll from cells"],
        1,
      ),
      "Water vapour from leaves",
      ["Water evaporates from leaf cells and exits as vapour.", "Recall the definition."],
      transpirationNet,
    ),
    q1(
      "is8b-trans-05",
      "foundation",
      "Most water vapour leaves a plant through",
      mcq(["Root hairs", "Stomata", "Xylem", "Phloem"], 1),
      "Stomata",
      ["Stomata are pores on leaves for gas and water vapour exchange.", "Recall the pores."],
      transpirationNet,
    ),
    q1(
      "is8b-trans-06",
      "foundation",
      "Root hairs help a plant absorb water because they",
      mcq(
        [
          "store food",
          "increase the surface area for absorption",
          "produce oxygen",
          "protect the stem",
        ],
        1,
      ),
      "Increase the surface area for absorption",
      ["Many small hairs give a large absorbing surface.", "Recall root hair function."],
    ),
    q1(
      "is8b-trans-07",
      "foundation",
      "Wilting of a plant is caused by",
      mcq(
        [
          "Too much food in the leaves",
          "Water loss exceeding water absorption",
          "Extra nitrogen in the soil",
          "Too much light only",
        ],
        1,
      ),
      "Water loss exceeding water absorption",
      ["Cells lose turgor when water supply falls short.", "Recall wilting cause."],
      wiltingFlow,
    ),
    q1(
      "is8b-trans-08",
      "foundation",
      "Xylem vessels are made of",
      mcq(
        ["Living cells full of cytoplasm",
          "Dead hollow tubes",
          "Green cells with chlorophyll",
          "Thin-walled living tubes only"],
        1,
      ),
      "Dead hollow tubes",
      ["The hollow tubes form continuous columns for water.", "Recall xylem structure."],
    ),
    q1(
      "is8b-trans-09",
      "foundation",
      "Food produced in the leaves is carried to the roots by",
      mcq(
        ["Xylem only",
          "Phloem only",
          "Stomata only",
          "Root hairs only"],
        1,
      ),
      "Phloem only",
      ["Phloem carries food to all parts including roots.", "Recall phloem direction."],
      transportNet,
    ),
    bq({
      key: "is8b-trans-10",
      difficulty: "standard",
      prompt:
        "State two differences between xylem and phloem.",
      answer: text([
        "xylem carries water and minerals, phloem carries food",
        "xylem moves in one direction upward, phloem moves in both directions",
        "xylem vessels are dead, phloem cells are living",
      ]),
      finalAnswer:
        "Xylem carries water and minerals upward; phloem carries food in both directions.",
      steps: [
        [
          "Xylem transports water and dissolved minerals; phloem transports food (sucrose).",
          "First difference: what is carried.",
          "B1",
        ],
        [
          "Xylem carries water in one direction from roots to leaves; phloem carries food both ways to all parts.",
          "Second difference: direction.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct differences."],
    }),
    q1(
      "is8b-trans-11",
      "standard",
      "A white flower is placed in water containing blue dye. After one hour the flower turns blue. This shows that",
      mcq(
        [
          "Phloem carries coloured water to the flower",
          "Xylem carries water with dissolved substances up to the flower",
          "Stomata absorb dye directly",
          "Roots produce blue pigment",
        ],
        1,
      ),
      "Xylem carries water with dissolved substances up to the flower",
      ["The dye moves with the water column in xylem.", "Interpret the experiment."],
      transportNet,
    ),
    q1(
      "is8b-trans-12",
      "standard",
      "Why can water move up a tall tree against gravity?",
      mcq(
        [
          "Roots push water up with pressure",
          "Transpiration pull and cohesion of water molecules",
          "Phloem pushes water upward",
          "Gravity does not affect plants",
        ],
        1,
      ),
      "Transpiration pull and cohesion of water molecules",
      ["Water lost at leaves pulls the column up; molecules stick together.", "Explain the mechanism."],
    ),
    q1(
      "is8b-trans-13",
      "standard",
      "A plant wilts on a hot, windy afternoon but recovers by evening. The best explanation is",
      mcq(
        [
          "The plant caught a disease in the afternoon",
          "Transpiration exceeded water absorption during the hot windy period, then slowed",
          "The roots stopped absorbing minerals",
          "Photosynthesis destroyed the leaves",
        ],
        1,
      ),
      "Transpiration exceeded water absorption during the hot windy period, then slowed",
      ["Hot wind increases water loss; cooler evening reduces it.", "Reason from transpiration."],
      wiltingFlow,
    ),
    q1(
      "is8b-trans-14",
      "standard",
      "Guard cells are important because they",
      mcq(
        [
          "carry food down the stem",
          "control the opening and closing of stomata",
          "absorb water from the soil",
          "make the leaf green",
        ],
        1,
      ),
      "Control the opening and closing of stomata",
      ["Guard cells change shape to open or close pores.", "Recall stomatal control."],
    ),
    q1(
      "is8b-trans-15",
      "standard",
      "Which statement about phloem transport is correct?",
      mcq(
        [
          "Phloem carries water only upward",
          "Phloem carries food from leaves to roots, fruits and growing tips",
          "Phloem carries minerals from soil to leaves",
          "Phloem only works at night",
        ],
        1,
      ),
      "Phloem carries food from leaves to roots, fruits and growing tips",
      ["Food moves from sources (leaves) to sinks (roots, fruits).", "Recall translocation."],
      transportNet,
    ),
    q1(
      "is8b-trans-16",
      "standard",
      "Transpiration is increased most by",
      mcq(
        ["Cool humid weather",
          "Hot dry windy weather",
          "Still rainy days",
          "Night time only"],
        1,
      ),
      "Hot dry windy weather",
      ["Heat, wind and dryness speed water loss.", "Identify the factors."],
    ),
    bq({
      key: "is8b-trans-17",
      difficulty: "standard",
      prompt:
        "Describe the path of water from the soil to the leaf cells of a plant.",
      answer: text([
        "root hairs absorb water by osmosis",
        "water moves through root cells into xylem",
        "water rises up xylem to stem and leaves",
        "water reaches leaf cells and leaves as vapour",
      ]),
      finalAnswer:
        "Water is absorbed by root hairs, enters the xylem, rises to the leaves and evaporates through stomata.",
      steps: [
        [
          "Root hairs absorb water and minerals from the soil by osmosis.",
          "Entry into the plant.",
          "B1",
        ],
        [
          "Water passes into xylem vessels and rises through the stem to the leaves by transpiration pull.",
          "Transport upward.",
          "A1",
        ],
      ],
      notes: ["Award marks for a correct ordered path."],
    }),
    q1(
      "is8b-trans-18",
      "advanced",
      "A student removes all the leaves of one plant and keeps another plant intact. Which plant will wilt first in hot weather and why?",
      mcq(
        [
          "The plant without leaves, because it has no stomata to lose water",
          "The intact plant, because it has more leaves losing water by transpiration",
          "Both will wilt equally",
          "Neither will wilt",
        ],
        1,
      ),
      "The intact plant, because it has more leaves losing water by transpiration",
      ["More leaves mean greater transpiration area.", "Reason from factors."],
    ),
    q1(
      "is8b-trans-19",
      "advanced",
      "Why do farmers often transplant seedlings in the evening or on cloudy days?",
      mcq(
        [
          "Soil is wetter in the evening",
          "Transpiration is lower, so the young plants lose less water while roots recover",
          "Seeds germinate faster at night",
          "There is more sunlight for photosynthesis",
        ],
        1,
      ),
      "Transpiration is lower, so the young plants lose less water while roots recover",
      ["Less water stress helps transplanted seedlings survive.", "Apply transpiration knowledge."],
    ),
    bq({
      key: "is8b-trans-20",
      difficulty: "advanced",
      prompt:
        "Explain why a plant can survive temporary wilting after watering but may die if its roots are damaged, even with watering.",
      answer: text([
        "wilting is caused by water loss through transpiration",
        "watering restores water supply so cells regain turgor",
        "damaged roots cannot absorb water so wilting becomes permanent",
      ]),
      finalAnswer:
        "Watering fixes wilting caused by water shortage, but damaged roots cannot absorb water, so the plant cannot recover.",
      steps: [
        [
          "Wilting results from water loss exceeding absorption through transpiration.",
          "State the cause of wilting.",
          "B1",
        ],
        [
          "If roots are damaged, water cannot be absorbed even when soil is wet, so the plant dies.",
          "Explain why watering fails.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8b-trans-21",
      "advanced",
      "In the transport diagram, what is happening along the dashed edge from leaf to xylem?",
      mcq(
        [
          "Food moving to the roots",
          "Water vapour being lost from the leaf",
          "Minerals moving down the stem",
          "Oxygen entering the leaf",
        ],
        1,
      ),
      "Water vapour being lost from the leaf",
      ["The dashed edge shows water lost through transpiration.", "Read the diagram."],
      transportNet,
    ),
    q1(
      "is8b-trans-22",
      "advanced",
      "Which experiment best shows that xylem, not phloem, carries water upward?",
      mcq(
        [
          "Cut a stem and watch sap flow from the cut",
          "Place a stem in coloured water and see the dye reach the leaves",
          "Remove leaves and measure wilting",
          "Test a leaf for starch",
        ],
        1,
      ),
      "Place a stem in coloured water and see the dye reach the leaves",
      ["Dye travels with water in the xylem to the leaves.", "Choose the correct test."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2a. Food and nutrition                                              */
/* ------------------------------------------------------------------ */

const foodNutrition = makeConcept({
  slug: "food-nutrition-and-preservation",
  title: "Food, nutrition and preservation",
  summary:
    "Describe the main food groups and their roles, identify deficiency diseases, explain simple food tests and methods of preserving food.",
  lesson: {
    objectives: [
      "Name the main food groups and give examples of each",
      "Match nutrient deficiencies to their deficiency diseases",
      "Describe food tests and methods of preserving food",
    ],
    explanation: [
      "Food provides nutrients needed for growth, repair and energy. A balanced diet contains all the food groups in the right amounts. Energy-giving foods such as ugali, rice, potatoes and oils supply carbohydrates and fats. Body-building foods such as beans, meat, fish, milk and eggs supply proteins for growth and repair. Protective foods such as fruits and vegetables supply vitamins and minerals that protect the body from disease.",
      "Missing nutrients cause deficiency diseases. Lack of protein causes kwashiorkor (swollen belly, stunted growth) and marasmus (severe wasting). Lack of vitamin C causes scurvy (bleeding gums); lack of vitamin D and calcium causes rickets (soft, bent bones); lack of iron causes anaemia (tiredness, pale skin). Children need a balanced diet for proper growth.",
      "Food tests identify nutrients: iodine turns blue-black with starch, Benedict's solution turns brick-red with reducing sugar when heated, Biuret reagent turns violet with protein, and an ethanol emulsion turns milky with fats. Food spoils because bacteria and fungi grow on it. Preservation methods stop or slow microbes: drying, salting and smoking remove water; boiling, pasteurising and canning kill microbes; refrigeration and freezing slow their growth.",
    ],
    keyFacts: [
      {
        title: "Food groups",
        statement:
          "Energy giving (carbohydrates, fats), body building (proteins), protective (vitamins, minerals).",
      },
      {
        title: "Deficiency",
        statement:
          "Missing nutrients cause diseases such as kwashiorkor, rickets, scurvy and anaemia.",
      },
      {
        title: "Food tests",
        statement:
          "Iodine tests starch, Benedict's tests sugar, Biuret tests protein.",
      },
      {
        title: "Preservation",
        statement:
          "Drying, salting, smoking, boiling, refrigeration and canning stop food spoilage.",
      },
    ],
    workedExample: {
      problem:
        "A child has swollen belly, thin arms and stunted growth. Which nutrient is likely missing and what is the condition called?",
      diagram: foodGroupsTable,
      steps: [
        "The symptoms match protein deficiency.",
        "Protein deficiency causes kwashiorkor.",
      ],
      answer: "Protein; kwashiorkor",
    },
    commonMistakes: [
      "Thinking only one food group is needed; a balanced diet needs all groups",
      "Mixing up which test detects which nutrient",
      "Believing refrigeration kills all microbes; it only slows them",
      "Confusing energy-giving foods with body-building foods",
    ],
    realLifeLink:
      "Kenyan communities preserve fish by drying and salting, and milk is pasteurised or boiled before drinking to kill harmful bacteria.",
    diagrams: [foodGroupsTable, foodTestsTable, preservationFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Balanced diet",
      statement:
        "A diet containing all food groups in the right amounts for good health.",
    },
    {
      kind: "definition",
      title: "Deficiency disease",
      statement:
        "A disease caused by lack of a needed nutrient, such as kwashiorkor or rickets.",
    },
    {
      kind: "principle",
      title: "Preservation",
      statement:
        "Preserving food stops microbes by removing water, killing them or slowing their growth.",
    },
  ],
  questions: [
    q1(
      "is8b-food-01",
      "foundation",
      "Which food group supplies most of the energy for body activities?",
      mcq(
        ["Protective foods", "Energy giving foods", "Body building foods", "Vitamin supplements only"],
        1,
      ),
      "Energy giving foods",
      ["Carbohydrates and fats provide energy.", "Match group to role."],
      foodGroupsTable,
    ),
    q1(
      "is8b-food-02",
      "foundation",
      "Beans, meat, fish and eggs belong to which food group?",
      mcq(
        ["Energy giving", "Body building", "Protective", "Vitamin only"],
        1,
      ),
      "Body building",
      ["They are rich in protein for growth and repair.", "Classify the foods."],
      foodGroupsTable,
    ),
    q1(
      "is8b-food-03",
      "foundation",
      "Fruits and vegetables mainly supply which nutrients?",
      mcq(["Proteins", "Vitamins and minerals", "Fats only", "Starch only"], 1),
      "Vitamins and minerals",
      ["They protect the body from disease.", "Classify protective foods."],
    ),
    q1(
      "is8b-food-04",
      "foundation",
      "A balanced diet is one that",
      mcq(
        [
          "Contains only the food a person likes",
          "Contains all food groups in the right amounts",
          "Contains only proteins",
          "Contains no carbohydrates",
        ],
        1,
      ),
      "Contains all food groups in the right amounts",
      ["Balance means variety in correct proportions.", "Recall the definition."],
    ),
    q1(
      "is8b-food-05",
      "foundation",
      "Which nutrient deficiency causes kwashiorkor?",
      mcq(["Vitamin C", "Protein", "Iron", "Calcium"], 1),
      "Protein",
      ["Kwashiorkor is a protein deficiency disease.", "Recall the deficiency."],
    ),
    q1(
      "is8b-food-06",
      "foundation",
      "Rickets, with soft and bent bones in children, is caused by lack of",
      mcq(
        ["Vitamin C",
          "Vitamin D and calcium",
          "Protein",
          "Carbohydrates"],
        1,
      ),
      "Vitamin D and calcium",
      ["Bones need vitamin D and calcium to be strong.", "Recall the deficiency."],
    ),
    q1(
      "is8b-food-07",
      "foundation",
      "Food spoils mainly because of the growth of",
      mcq(["Viruses only", "Bacteria and fungi", "Oxygen only", "Sunlight only"], 1),
      "Bacteria and fungi",
      ["Microbes decompose food and release harmful substances.", "Recall spoilage cause."],
      preservationFlow,
    ),
    q1(
      "is8b-food-08",
      "foundation",
      "Which method preserves food by removing water?",
      mcq(
        ["Refrigeration", "Drying", "Canning only", "Freezing only"],
        1,
      ),
      "Drying",
      ["Drying, salting and smoking reduce available water.", "Classify preservation methods."],
    ),
    q1(
      "is8b-food-09",
      "foundation",
      "Boiling milk before drinking it helps because it",
      mcq(
        [
          "Adds nutrients to the milk",
          "Kills or reduces harmful microbes",
          "Removes all the water",
          "Makes milk taste sweeter only",
        ],
        1,
      ),
      "Kills or reduces harmful microbes",
      ["Heat destroys many microbes; pasteurisation does this commercially.", "Recall heat treatment."],
    ),
    bq({
      key: "is8b-food-10",
      difficulty: "standard",
      prompt: "State two methods of preserving food and explain how each works.",
      answer: text([
        "drying or salting removes water so microbes cannot grow",
        "boiling or canning kills microbes with heat",
        "refrigeration or freezing slows microbial growth",
        "smoking dries the food and adds antimicrobial smoke",
      ]),
      finalAnswer:
        "e.g. drying removes water so microbes cannot grow; boiling kills microbes with heat.",
      steps: [
        [
          "Name a method such as drying, salting, boiling, canning, refrigeration or freezing.",
          "First method.",
          "B1",
        ],
        [
          "Explain how it works: removing water, killing microbes with heat, or slowing microbial growth.",
          "Mechanism of preservation.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct method-explanation pairs."],
    }),
    q1(
      "is8b-food-11",
      "standard",
      "Iodine solution turns blue-black when added to a food sample. This shows the food contains",
      mcq(["Protein", "Reducing sugar", "Starch", "Fat"], 2),
      "Starch",
      ["The iodine test detects starch.", "Match test to nutrient."],
      foodTestsTable,
    ),
    q1(
      "is8b-food-12",
      "standard",
      "Benedict's solution is heated with a food sample and turns brick-red. The food contains",
      mcq(["Starch", "Reducing sugar", "Vitamin C", "Cellulose"], 1),
      "Reducing sugar",
      ["Benedict's test detects reducing sugars.", "Match test to nutrient."],
      foodTestsTable,
    ),
    q1(
      "is8b-food-13",
      "standard",
      "A child has bleeding gums and wounds that heal slowly. The most likely missing nutrient is",
      mcq(
        ["Protein",
          "Vitamin C",
          "Iron",
          "Vitamin D"],
        1,
      ),
      "Vitamin C",
      ["Vitamin C deficiency causes scurvy with bleeding gums.", "Link symptoms to deficiency."],
    ),
    q1(
      "is8b-food-14",
      "standard",
      "A person feels tired and pale. Which deficiency is most likely?",
      mcq(
        ["Anaemia from iron lack",
          "Kwashiorkor",
          "Rickets",
          "Scurvy"],
        0,
      ),
      "Anaemia from iron lack",
      ["Iron is needed to make haemoglobin; its lack causes anaemia.", "Match symptoms to deficiency."],
    ),
    q1(
      "is8b-food-15",
      "standard",
      "Why is refrigeration a good way to preserve food?",
      mcq(
        [
          "It kills all microbes instantly",
          "It slows the growth of microbes so food lasts longer",
          "It adds extra nutrients",
          "It removes all water from food",
        ],
        1,
      ),
      "It slows the growth of microbes so food lasts longer",
      ["Low temperature slows, but does not kill, most microbes.", "Explain refrigeration."],
      preservationFlow,
    ),
    q1(
      "is8b-food-16",
      "standard",
      "Which food is most protective against disease?",
      mcq(
        ["Cooking oil only",
          "Fresh fruits and vegetables",
          "White bread only",
          "Sugar only"],
        1,
      ),
      "Fresh fruits and vegetables",
      ["They supply vitamins and minerals.", "Choose the protective group."],
      foodGroupsTable,
    ),
    bq({
      key: "is8b-food-17",
      difficulty: "advanced",
      prompt:
        "A child eats only maize meal and little else. Explain two health problems this may cause.",
      answer: text([
        "lack of protein causes kwashiorkor or poor growth",
        "lack of vitamins and minerals causes deficiency diseases",
        "weak immune system and tiredness",
      ]),
      finalAnswer:
        "The diet lacks protein and protective foods, risking kwashiorkor and deficiency diseases.",
      steps: [
        [
          "Maize meal mainly supplies carbohydrates; it lacks protein for growth and repair.",
          "First gap.",
          "B1",
        ],
        [
          "It also lacks vitamins and minerals, so deficiency diseases such as anaemia or rickets may occur.",
          "Second gap.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid health problems."],
    }),
    q1(
      "is8b-food-18",
      "standard",
      "Salting fish preserves it mainly because salt",
      mcq(
        [
          "kills the fish immediately",
          "draws water out of the fish so microbes cannot grow",
          "adds protein",
          "keeps the fish warm",
        ],
        1,
      ),
      "Draws water out of the fish so microbes cannot grow",
      ["Lower water availability prevents microbial growth.", "Explain salting."],
    ),
    q1(
      "is8b-food-19",
      "advanced",
      "A student tests three foods: A gives blue-black with iodine, B gives brick-red with Benedict's, C gives violet with Biuret. Match the nutrients correctly.",
      mcq(
        [
          "A = starch, B = sugar, C = protein",
          "A = protein, B = starch, C = sugar",
          "A = sugar, B = protein, C = starch",
          "A = fat, B = sugar, C = starch",
        ],
        0,
      ),
      "A = starch, B = sugar, C = protein",
      ["Match each reagent to its nutrient.", "Interpret test results."],
      foodTestsTable,
    ),
    bq({
      key: "is8b-food-20",
      difficulty: "advanced",
      prompt:
        "Explain why canned foods can be stored for a long time without refrigeration.",
      answer: text([
        "canning heats food in sealed containers",
        "the heat kills microbes inside the can",
        "the seal stops new microbes and air entering",
      ]),
      finalAnswer:
        "Canning heats food in a sealed container, killing microbes and preventing new ones from entering.",
      steps: [
        [
          "Food is heated and sealed in airtight containers during canning.",
          "Describe the process.",
          "B1",
        ],
        [
          "Heat kills existing microbes and the seal prevents contamination, so food stays safe without refrigeration.",
          "Explain long storage.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8b-food-21",
      "advanced",
      "Why might boiling vegetables destroy some of their vitamin C?",
      mcq(
        [
          "Vitamins turn into protein",
          "Heat and water dissolve or destroy heat-sensitive vitamins",
          "Boiling adds salt",
          "Vitamins move into the pot only",
        ],
        1,
      ),
      "Heat and water dissolve or destroy heat-sensitive vitamins",
      ["Vitamin C is lost in cooking water and by heat.", "Reason about nutrient loss."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2b. Scientific investigation and data                               */
/* ------------------------------------------------------------------ */

const scientificInvestigation = makeConcept({
  slug: "scientific-investigation-and-data",
  title: "Scientific investigation and data",
  summary:
    "Describe the steps of a scientific investigation, identify variables in a fair test and explain how to record and present data.",
  lesson: {
    objectives: [
      "List the steps of a scientific investigation from observation to conclusion",
      "Identify independent, dependent and controlled variables in a fair test",
      "Describe how to record data and present it in tables and graphs",
    ],
    explanation: [
      "Scientific investigation starts with observation and a question, followed by a hypothesis, a testable prediction. The investigator then plans a fair test, carries out the experiment, collects data, analyses it and draws a conclusion. If the results do not support the hypothesis, the hypothesis is revised.",
      "A fair test changes only one variable, the independent variable, and measures its effect on the dependent variable while keeping all other variables constant. For example, to test the effect of fertiliser on plant height, the amount of fertiliser is independent, plant height is dependent, and water, light, soil type and pot size are controlled. Instruments such as rulers measure length, measuring cylinders measure volume, balances measure mass and thermometers measure temperature.",
      "Data is recorded in tables, often with repeats to improve reliability, and presented in graphs such as bar charts or line graphs. Anomalous readings that do not fit the pattern should be noted, and means can be calculated for repeats. Good conclusions must match the data and state whether the hypothesis was supported.",
    ],
    keyFacts: [
      {
        title: "Hypothesis",
        statement:
          "A testable prediction or explanation proposed before experimenting.",
      },
      {
        title: "Fair test",
        statement:
          "Only the independent variable is changed; all other variables are kept constant.",
      },
      {
        title: "Variables",
        statement:
          "Independent = what you change; dependent = what you measure; controlled = what you keep constant.",
      },
      {
        title: "Data",
        statement:
          "Results are recorded in tables and presented in graphs; repeats improve reliability.",
      },
    ],
    workedExample: {
      problem:
        "A student wants to test whether the amount of water affects the growth of bean seedlings. Identify the variables.",
      diagram: variablesTable,
      steps: [
        "Independent variable: amount of water given.",
        "Dependent variable: seedling growth (height). Controlled: light, soil, temperature, seed type.",
      ],
      answer:
        "Independent = amount of water; dependent = growth; controlled = light, soil, temperature.",
    },
    commonMistakes: [
      "Changing more than one variable, so results cannot be trusted",
      "Confusing the independent and dependent variables",
      "Taking only one reading instead of repeats",
      "Ignoring anomalous results instead of noting them",
    ],
    realLifeLink:
      "Kenyan students use fair tests in science practical exams, measuring quantities with rulers, measuring cylinders and thermometers before recording results.",
    diagrams: [investigationFlow, variablesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Hypothesis",
      statement:
        "A testable prediction about the outcome of an investigation.",
    },
    {
      kind: "definition",
      title: "Fair test",
      statement:
        "An experiment where only the independent variable is changed and all others are kept constant.",
    },
    {
      kind: "principle",
      title: "Reliability",
      statement:
        "Repeating measurements and calculating means makes results more reliable.",
    },
  ],
  questions: [
    q1(
      "is8b-inv-01",
      "foundation",
      "What is the first step of a scientific investigation?",
      mcq(
        ["Drawing a conclusion", "Making an observation and asking a question", "Buying equipment", "Writing the report"],
        1,
      ),
      "Making an observation and asking a question",
      ["Investigation starts with noticing something.", "Recall the first step."],
      investigationFlow,
    ),
    q1(
      "is8b-inv-02",
      "foundation",
      "A hypothesis is",
      mcq(
        [
          "A proven fact",
          "A testable prediction or explanation",
          "The final result",
          "A list of apparatus",
        ],
        1,
      ),
      "A testable prediction or explanation",
      ["A hypothesis must be tested by experiment.", "Recall the definition."],
    ),
    q1(
      "is8b-inv-03",
      "foundation",
      "In a fair test, the variable that is deliberately changed is called the",
      mcq(["Dependent variable", "Independent variable", "Controlled variable", "Constant"], 1),
      "Independent variable",
      ["It is the one you manipulate.", "Recall variable types."],
      variablesTable,
    ),
    q1(
      "is8b-inv-04",
      "foundation",
      "The variable that is measured or observed in an experiment is the",
      mcq(["Independent variable", "Dependent variable", "Control", "Hypothesis"], 1),
      "Dependent variable",
      ["It depends on the independent variable.", "Recall variable types."],
      variablesTable,
    ),
    q1(
      "is8b-inv-05",
      "foundation",
      "Variables that are kept the same in all trials are called",
      mcq(["Independent", "Dependent", "Controlled", "Random"], 2),
      "Controlled",
      ["They are kept constant for a fair test.", "Recall variable types."],
      variablesTable,
    ),
    q1(
      "is8b-inv-06",
      "foundation",
      "Which instrument measures temperature?",
      mcq(["Ruler", "Thermometer", "Measuring cylinder", "Balance"], 1),
      "Thermometer",
      ["Temperature is measured in degrees.", "Match instrument to quantity."],
    ),
    q1(
      "is8b-inv-07",
      "foundation",
      "Which instrument measures the volume of a liquid?",
      mcq(["Ruler", "Balance", "Measuring cylinder", "Thermometer"], 2),
      "Measuring cylinder",
      ["Volume is measured in cubic centimetres or millilitres.", "Match instrument to quantity."],
    ),
    q1(
      "is8b-inv-08",
      "foundation",
      "Results of an investigation are usually first recorded in",
      mcq(["A graph", "A table", "A poem", "A story"], 1),
      "A table",
      ["Raw data is organised in tables before graphs.", "Recall data recording."],
    ),
    q1(
      "is8b-inv-09",
      "foundation",
      "A fair test must change",
      mcq(
        ["All variables at once",
          "Only the independent variable",
          "Only the dependent variable",
          "No variables"],
        1,
      ),
      "Only the independent variable",
      ["Changing one variable makes results reliable.", "Recall fair test rule."],
      investigationFlow,
    ),
    q1(
      "is8b-inv-10",
      "foundation",
      "Which of these is the correct order of investigation steps?",
      mcq(
        [
          "Conclusion, experiment, hypothesis, observation",
          "Observation, hypothesis, experiment, data, conclusion",
          "Experiment, observation, conclusion, hypothesis",
          "Hypothesis, conclusion, observation, experiment",
        ],
        1,
      ),
      "Observation, hypothesis, experiment, data, conclusion",
      ["Observation leads to hypothesis, then testing and conclusion.", "Order the steps."],
      investigationFlow,
    ),
    bq({
      key: "is8b-inv-11",
      difficulty: "standard",
      prompt:
        "A student tests how temperature affects the rate at which sugar dissolves. State the independent variable, the dependent variable and two controlled variables.",
      answer: text([
        "independent: temperature of water",
        "dependent: rate of dissolving (time taken)",
        "controlled: amount of sugar, volume of water, stirring",
      ]),
      finalAnswer:
        "Independent = water temperature; dependent = time taken to dissolve; controlled = sugar amount, water volume, stirring.",
      steps: [
        [
          "Independent variable is what is changed: temperature of the water.",
          "Identify the changed variable.",
          "B1",
        ],
        [
          "Dependent variable is what is measured: rate or time of dissolving; controlled variables are kept constant such as sugar amount and water volume.",
          "Identify measured and controlled variables.",
          "A1",
        ],
      ],
      notes: ["Accept reasonable controlled variables."],
    }),
    q1(
      "is8b-inv-12",
      "standard",
      "Why should an experiment be repeated several times?",
      mcq(
        [
          "To use up all the apparatus",
          "To improve reliability and check for anomalies",
          "To make the results worse",
          "Because one reading is always enough",
        ],
        1,
      ),
      "To improve reliability and check for anomalies",
      ["Repeats give more trustworthy results.", "Recall reliability."],
    ),
    q1(
      "is8b-inv-13",
      "standard",
      "A reading of 12 cm is much higher than the other readings of 8-9 cm. Such a reading is called",
      mcq(["Accurate", "Anomalous", "Dependent", "Controlled"], 1),
      "Anomalous",
      ["Anomalies do not fit the pattern and should be noted.", "Recall data terms."],
    ),
    q1(
      "is8b-inv-14",
      "standard",
      "Three trials give plant heights of 12 cm, 14 cm and 13 cm. The mean height is",
      num(13, "cm"),
      "13 cm",
      ["Mean = (12 + 14 + 13) / 3 = 39 / 3 = 13 cm.", "Calculate the mean."],
    ),
    q1(
      "is8b-inv-15",
      "standard",
      "Which graph is most suitable for showing how plant height changes over several weeks?",
      mcq(
        ["Bar chart", "Line graph", "Pie chart", "Picture only"],
        1,
      ),
      "Line graph",
      ["Line graphs show change over time.", "Choose the right presentation."],
    ),
    q1(
      "is8b-inv-16",
      "standard",
      "Which of these is NOT a controlled variable in a test of fertiliser on maize growth?",
      mcq(
        ["Amount of water", "Amount of sunlight", "Amount of fertiliser", "Type of soil"],
        2,
      ),
      "Amount of fertiliser",
      ["Fertiliser is the independent variable being tested.", "Distinguish variable types."],
      variablesTable,
    ),
    q1(
      "is8b-inv-17",
      "standard",
      "A student measures the length of a leaf three times: 6.2 cm, 6.3 cm and 6.2 cm. The readings are",
      mcq(
        ["Inaccurate and unreliable",
          "Close together, so reliable",
          "Anomalous",
          "Impossible to record"],
        1,
      ),
      "Close together, so reliable",
      ["Similar readings show the measurement is repeatable.", "Interpret readings."],
    ),
    bq({
      key: "is8b-inv-18",
      difficulty: "standard",
      prompt:
        "State three things that must be done for an experiment to be a fair test.",
      answer: text([
        "change only one variable",
        "keep all other variables constant",
        "repeat the experiment",
        "measure the dependent variable carefully",
      ]),
      finalAnswer:
        "Change only the independent variable, keep all others constant, and repeat for reliability.",
      steps: [
        [
          "Only the independent variable is changed during the test.",
          "First requirement.",
          "B1",
        ],
        [
          "All other variables are kept constant and the experiment is repeated.",
          "Second and third requirements.",
          "A1",
        ],
      ],
      notes: ["Accept any three valid points."],
    }),
    q1(
      "is8b-inv-19",
      "standard",
      "In the investigation flow chart, which step comes immediately after collecting data?",
      mcq(
        ["Drawing a hypothesis",
          "Analysing the data and drawing a conclusion",
          "Making an observation",
          "Buying apparatus"],
        1,
      ),
      "Analysing the data and drawing a conclusion",
      ["Data is analysed to test the hypothesis.", "Follow the steps."],
      investigationFlow,
    ),
    q1(
      "is8b-inv-20",
      "advanced",
      "A student wants to test whether the type of soil affects how fast maize seeds germinate. Identify the independent and dependent variables.",
      mcq(
        [
          "Independent: type of soil; dependent: germination time",
          "Independent: germination time; dependent: type of soil",
          "Independent: seed size; dependent: soil type",
          "Independent: water; dependent: soil type",
        ],
        0,
      ),
      "Independent: type of soil; dependent: germination time",
      ["You change soil type and measure how fast seeds germinate.", "Identify variables."],
      variablesTable,
    ),
    bq({
      key: "is8b-inv-21",
      difficulty: "advanced",
      prompt:
        "A student predicts that plants given more fertiliser will grow taller. After the experiment, the results show no difference in height. What should the student conclude?",
      answer: text([
        "the results do not support the hypothesis",
        "the hypothesis is not supported",
        "fertiliser amount did not affect height in this test",
        "the hypothesis may need revision",
      ]),
      finalAnswer:
        "The results do not support the hypothesis, so the student should say so and possibly revise the hypothesis.",
      steps: [
        [
          "Compare the prediction (more fertiliser, taller plants) with the results (no difference).",
          "Compare prediction and results.",
          "B1",
        ],
        [
          "The conclusion must match the data: the hypothesis is not supported and may be revised.",
          "State the correct conclusion.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "is8b-inv-22",
      difficulty: "advanced",
      prompt:
        "Design a fair test to find out whether light intensity affects the rate of photosynthesis in pondweed. State the variables and how you would measure the result.",
      answer: text([
        "independent: light intensity (distance from lamp)",
        "dependent: rate of photosynthesis measured by counting oxygen bubbles",
        "controlled: same plant, same water, same temperature, same volume of water",
        "repeat the experiment and calculate the mean",
      ]),
      finalAnswer:
        "Change light intensity, count oxygen bubbles per minute, keep everything else constant, and repeat.",
      steps: [
        [
          "Independent variable: light intensity changed by moving the lamp; dependent variable: rate measured by counting bubbles per minute.",
          "Variables and measurement.",
          "M1",
        ],
        [
          "Control variables such as plant type, water volume and temperature; repeat trials for reliability.",
          "Fair test design.",
          "A1",
        ],
      ],
      notes: ["Accept any reasonable fair-test design."],
    }),
  ],
});

/* ------------------------------------------------------------------ */

export const integratedScience8ExpandB: StrandSeed = {
  slug: "plants-food-and-scientific-skills",
  title: "Plants, Food and Scientific Skills",
  subStrands: [
    {
      slug: "plant-nutrition-and-transport",
      title: "Plant nutrition and transport",
      description:
        "Photosynthesis and respiration in plants, xylem and phloem transport, transpiration and wilting.",
      concepts: [photosynthesis, transportInPlants],
    },
    {
      slug: "food-and-scientific-skills",
      title: "Food and scientific skills",
      description:
        "Food groups, deficiency diseases, food tests and preservation, plus steps and variables of scientific investigation.",
      concepts: [foodNutrition, scientificInvestigation],
    },
  ],
};
