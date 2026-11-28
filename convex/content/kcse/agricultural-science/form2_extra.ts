import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Agricultural Science — expansion B.
 * Covers: pasture and fodder crops, zero grazing, farm mechanics
 * basics, and agricultural cooperatives. */

const pasture = makeConcept({
  slug: "pasture-and-fodder",
  title: "Pasture and fodder crops",
  summary:
    "Describe pasture and fodder crops, their establishment and management for livestock feeding.",
  lesson: {
    objectives: [
      "Define pasture and fodder crops",
      "Name common pasture and fodder species in Kenya",
      "Describe establishment and management",
    ],
    explanation: [
      "Pasture is grassland grazed by livestock; fodder crops are grown specifically for animal feed (cut and carried). Natural pasture occurs on rangelands — grasses, herbs and legumes. Sown pasture is deliberately established — improved grasses and legumes give higher yields and better nutrition.",
      "Common species: grasses — napier grass (babito, main dairy fodder in Kenya), Rhodes grass, star grass, Kikuyu grass; legumes — desmodium (silver leaf), lucerne (alfalfa — high protein, drought-tolerant), cowpeas, lablab. Fodder crops include maize/sorghum silage, sweet potato vines, crop residues (maize stover, bean haulms). Legumes fix nitrogen — improving soil while feeding animals.",
      "Establishment: prepare seedbed, sow at correct spacing/depth, fertilise (especially legumes need phosphorus), weed control in first months. Management: rotational grazing (rest periods for regrowth), cut-and-carry at right height, top-dressing with fertiliser, reseeding when stands thin. Overgrazing destroys pasture — stocking rate must match carrying capacity. Zero grazing systems keep animals confined and bring fodder — common in zero-grazing dairy units around Nairobi.",
    ],
    keyFacts: [
      { title: "Pasture", statement: "Grassland grazed by livestock." },
      { title: "Napier grass", statement: "Main dairy fodder in Kenya." },
      {
        title: "Legumes",
        statement: "Fix nitrogen and provide protein-rich feed.",
      },
    ],
    workedExample: {
      problem: "Why plant desmodium with napier grass?",
      steps: [
        "Desmodium is a legume — fixes nitrogen.",
        "Improves soil and adds protein to feed.",
      ],
      answer:
        "Desmodium legume fixes soil nitrogen and adds protein — planting it with napier improves both soil and feed quality.",
    },
    commonMistakes: [
      "Overgrazing pastures — destroys regrowth",
      "Thinking fodder = only grasses — legumes are key",
    ],
    realLifeLink:
      "Zero-grazing dairy units in Kiambu cut napier daily — intensive fodder production feeds urban milk supply.",
  },
  principles: [
    {
      kind: "definition",
      title: "Fodder crop",
      statement: "Crop grown specifically for animal feed.",
    },
    {
      kind: "principle",
      title: "Rotational grazing",
      statement: "Moving animals between paddocks allows pasture regrowth.",
    },
  ],
  questions: [
    q1(
      "kckags-f2-x1-01",
      "foundation",
      "Napier grass is mainly used for:",
      mcq(["Building", "Animal fodder", "Roofing", "Mulching"], 1),
      "Animal fodder",
      ["Napier (babito) is Kenya's main dairy fodder.", "Match use."],
    ),
    q1(
      "kckags-f2-x1-02",
      "foundation",
      "Desmodium and lucerne are examples of:",
      mcq(["Grasses", "Leguminous fodder crops", "Cereals", "Weeds"], 1),
      "Leguminous fodder crops",
      ["Legumes fix nitrogen and give protein-rich feed.", "Match crop."],
    ),
    q1(
      "kckags-f2-x1-03",
      "standard",
      "State two benefits of legume fodder crops.",
      text([
        "Fix nitrogen in soil",
        "Provide protein-rich feed",
        "Improve soil fertility",
        "Drought tolerance",
        "High biomass",
      ]),
      "Any two.",
      ["Legumes add nitrogen and protein.", "List benefits."],
    ),
    bq({
      key: "kckags-f2-x1-04",
      difficulty: "standard",
      prompt: "What is rotational grazing?",
      answer: text([
        "Moving animals between paddocks",
        "Allows pasture regrowth and prevents overgrazing",
      ]),
      finalAnswer: "Rotating animals between paddocks lets grass recover.",
      steps: [["Rest periods maintain pasture productivity.", "Define.", "B1"]],
    }),
  ],
});

const farmMechanics = makeConcept({
  slug: "farm-mechanics-basics",
  title: "Farm mechanics basics",
  summary:
    "Describe simple machines used on the farm — levers, pulleys, inclined planes — and basic engine maintenance.",
  lesson: {
    objectives: [
      "Identify simple machines on the farm",
      "Explain mechanical advantage",
      "Describe basic engine maintenance",
    ],
    explanation: [
      "Farms use simple machines to multiply force. Lever — bar pivoting on fulcrum: seesaw, wheelbarrow, crowbar; mechanical advantage = effort arm ÷ load arm. Pulley — wheel with rope: lifts heavy loads with less effort — well buckets, barn hoists. Inclined plane — sloping surface: ramps for loading, ploughs turning soil. Wheel and axle — wheel with axle: carts, windlass for drawing water. Screw — inclined plane wrapped around cylinder: jacks, presses.",
      "Mechanical advantage (MA) = load ÷ effort — how many times the machine multiplies force. A lever with 4:1 MA lifts 400N with 100N effort. Real machines lose some force to friction — velocity ratio vs actual MA. Understanding MA explains why small effort moves heavy loads on farms.",
      "Farm engines (tractors, water pumps, generators) need maintenance: regular oil changes, clean air filters, check coolant, inspect fuel system, grease moving parts, check tyres/tracks, battery care for electric starts. Ignition systems (spark plugs, timing), fuel systems (injectors/carburettors), cooling systems (radiators, fans) are key. Poor maintenance causes breakdowns during critical seasons — harvest, planting.",
    ],
    keyFacts: [
      {
        title: "Mechanical advantage",
        statement: "Load ÷ effort — force multiplication.",
      },
      { title: "Lever", statement: "Bar on fulcrum — wheelbarrow, seesaw." },
      {
        title: "Maintenance",
        statement: "Oil changes, filters, greasing prevent breakdowns.",
      },
    ],
    workedExample: {
      problem: "A wheelbarrow lifts 200N load with 50N effort. MA?",
      steps: ["MA = load ÷ effort = 200 ÷ 50.", "MA = 4."],
      answer: "Mechanical advantage = 4 — effort is multiplied 4 times.",
    },
    commonMistakes: [
      "Confusing MA with efficiency — MA ignores friction",
      "Neglecting maintenance — causes costly breakdowns",
    ],
    realLifeLink:
      "Kenyan tractor owners schedule servicing before ploughing season — breakdowns during planting cost yields.",
  },
  principles: [
    {
      kind: "formula",
      title: "Mechanical advantage",
      statement: "MA = load ÷ effort (force multiplication).",
    },
    {
      kind: "definition",
      title: "Simple machine",
      statement: "Device multiplying force — lever, pulley, plane, screw.",
    },
  ],
  questions: [
    q1(
      "kckags-f2-x1-05",
      "foundation",
      "A wheelbarrow is an example of a:",
      mcq(["Pulley", "Lever", "Screw", "Inclined plane"], 1),
      "Lever",
      ["Wheelbarrow = lever on wheel axle.", "Match machine."],
    ),
    q1(
      "kckags-f2-x1-06",
      "foundation",
      "Mechanical advantage equals:",
      mcq(
        ["Effort ÷ load", "Load ÷ effort", "Load × effort", "Effort + load"],
        1,
      ),
      "Load ÷ effort",
      ["MA = how many times effort is multiplied.", "Match formula."],
    ),
    q1(
      "kckags-f2-x1-07",
      "standard",
      "Load 300N lifted with 100N effort — MA?",
      text(["3", "3:1", "MA = 3"]),
      "3",
      ["MA = 300 ÷ 100 = 3.", "Calculate."],
    ),
    bq({
      key: "kckags-f2-x1-08",
      difficulty: "standard",
      prompt: "State two routine engine maintenance tasks.",
      answer: text([
        "Regular oil changes",
        "Clean/replace air filters",
        "Check coolant",
        "Grease moving parts",
        "Inspect fuel system",
        "Check tyres",
      ]),
      finalAnswer:
        "Any two: oil changes, filters, coolant, greasing, fuel system, tyres.",
      steps: [
        ["Oil, filters, coolant, greasing prevent breakdowns.", "Tasks.", "B1"],
      ],
    }),
  ],
});

const cooperatives = makeConcept({
  slug: "agricultural-cooperatives",
  title: "Agricultural cooperatives",
  summary:
    "Describe agricultural cooperatives — formation, functions and benefits to farmers.",
  lesson: {
    objectives: [
      "Define agricultural cooperatives",
      "Explain their functions",
      "Describe benefits to farmers",
    ],
    explanation: [
      "An agricultural cooperative is a member-owned business where farmers pool resources for common benefit — registered under the Cooperatives Societies Act. Members buy shares, elect committees, and benefit from collective action. Examples: dairy cooperatives (KCC — collecting milk from thousands of farmers), coffee cooperatives (societies processing and marketing coffee), SACCOs (savings and credit), marketing cooperatives (selling produce collectively), and input suppliers (bulk fertiliser purchase).",
      "Functions: collective marketing (better prices through bulk sales), input supply (bulk buying reduces costs — fertiliser, seeds, feed), processing (value addition — coffee curing, dairy processing, tea packing), credit provision (loans to members), extension services (training, advice), and advocacy (representing farmers' interests to government).",
      "Benefits: economies of scale (bulk buying/selling), market access (cooperatives negotiate prices), reduced transaction costs (shared transport, storage), access to credit and inputs, training and information, risk sharing. Challenges: mismanagement, political interference, delayed payments to farmers (e.g. coffee payment delays), member apathy, and elite capture. Successful cooperatives are democratically managed, transparent and business-focused.",
    ],
    keyFacts: [
      { title: "Cooperative", statement: "Member-owned collective business." },
      {
        title: "KCC",
        statement: "Kenya Cooperative Creameries — dairy marketing.",
      },
      {
        title: "Benefits",
        statement: "Economies of scale, better prices, credit access.",
      },
    ],
    workedExample: {
      problem: "How does a coffee cooperative benefit farmers?",
      steps: [
        "Collects, processes and markets coffee collectively.",
        "Gets better prices than individual selling.",
      ],
      answer:
        "Coffee cooperatives aggregate members' produce, process and market it — securing better prices and credit than individual farmers could.",
    },
    commonMistakes: [
      "Thinking cooperatives are government bodies — they're member-owned",
      "Ignoring management challenges — many fail through mismanagement",
    ],
    realLifeLink:
      "Kenyan coffee and dairy farmers depend on cooperatives — KCC collects milk from ~500,000 farmers daily.",
  },
  principles: [
    {
      kind: "definition",
      title: "Cooperative",
      statement:
        "Member-owned enterprise pooling resources for collective benefit.",
    },
    {
      kind: "principle",
      title: "Economies of scale",
      statement: "Collective action reduces costs and improves prices.",
    },
  ],
  questions: [
    q1(
      "kckags-f2-x1-09",
      "foundation",
      "An agricultural cooperative is:",
      mcq(
        [
          "A government agency",
          "A member-owned collective business",
          "A bank",
          "A factory",
        ],
        1,
      ),
      "A member-owned collective business",
      ["Cooperatives are owned by their farmer members.", "Match definition."],
    ),
    q1(
      "kckags-f2-x1-10",
      "foundation",
      "KCC stands for:",
      mcq(
        [
          "Kenya Cotton Company",
          "Kenya Cooperative Creameries",
          "Kenya Coffee Corporation",
          "Kenya Cashew Company",
        ],
        1,
      ),
      "Kenya Cooperative Creameries",
      ["KCC collects and markets milk.", "Match name."],
    ),
    q1(
      "kckags-f2-x1-11",
      "standard",
      "State two benefits of cooperatives to farmers.",
      text([
        "Better prices through bulk marketing",
        "Bulk input purchasing",
        "Access to credit",
        "Processing facilities",
        "Training and extension",
        "Risk sharing",
      ]),
      "Any two.",
      [
        "Collective action reduces costs and improves returns.",
        "List benefits.",
      ],
    ),
    bq({
      key: "kckags-f2-x1-12",
      difficulty: "standard",
      prompt: "Name two challenges facing agricultural cooperatives.",
      answer: text([
        "Mismanagement",
        "Political interference",
        "Delayed payments to farmers",
        "Member apathy",
        "Elite capture",
        "Poor governance",
      ]),
      finalAnswer:
        "Any two: mismanagement, political interference, delayed payments, member apathy.",
      steps: [
        [
          "Poor management and politics undermine cooperatives.",
          "Challenges.",
          "B1",
        ],
      ],
    }),
  ],
});

const zeroGrazing = makeConcept({
  slug: "zero-grazing-systems",
  title: "Zero grazing systems",
  summary:
    "Describe zero grazing — keeping animals confined and bringing fodder — common in intensive dairy production.",
  lesson: {
    objectives: [
      "Define zero grazing",
      "Describe requirements and management",
      "Compare with open grazing",
    ],
    explanation: [
      "Zero grazing (zero-grazing units, ZGU) keeps livestock confined in a shed/boma and brings fodder to them — no grazing. Common in intensive dairy around urban centres (Nairobi, Mombasa, Kisumu) where land is scarce or expensive. Animals get cut napier, hay, silage, concentrates and mineral licks daily.",
      "Requirements: adequate shelter with good ventilation and drainage, feeding troughs, clean water supply, daily fodder (at least 40-60kg green matter per cow), concentrates (dairy meal for milk production), and labour for cutting/carrying. Manure management — collect and use as fertiliser. Hygiene critical — confined animals spread disease faster; regular cleaning and disinfection essential.",
      "Advantages: maximises land use (small plots near markets), controlled feeding (optimise nutrition for milk/meat), manure collection for crops, protection from theft and predators, easier health monitoring and AI (artificial insemination) management. Disadvantages: high costs (fodder production, labour, concentrates), disease risk if hygiene poor, needs reliable water and power for milking machines, labour-intensive. Success depends on fodder availability, quality feed and good management.",
    ],
    keyFacts: [
      {
        title: "Zero grazing",
        statement: "Animals confined; fodder brought to them.",
      },
      {
        title: "Fodder need",
        statement: "~40-60kg green matter per dairy cow daily.",
      },
      {
        title: "Advantage",
        statement: "High production on small land near markets.",
      },
    ],
    workedExample: {
      problem: "Why is zero grazing popular near Nairobi?",
      steps: [
        "Land is scarce and expensive.",
        "Milk demand is high — intensive production pays.",
      ],
      answer:
        "Zero grazing suits small plots near urban milk markets — high output per unit land justifies fodder costs.",
    },
    commonMistakes: [
      "Underfeeding — milk production depends on fodder quantity/quality",
      "Poor hygiene — confined animals need strict cleaning",
    ],
    realLifeLink:
      "Kiambu zero-grazing units supply most of Nairobi's milk — intensive systems feed the city.",
  },
  principles: [
    {
      kind: "definition",
      title: "Zero grazing",
      statement: "Livestock kept confined with fodder brought to them.",
    },
    {
      kind: "principle",
      title: "Intensive production",
      statement: "High output per unit land — suited to small holdings.",
    },
  ],
  questions: [
    q1(
      "kckags-f2-x1-13",
      "foundation",
      "Zero grazing means:",
      mcq(
        [
          "Free-range grazing",
          "Animals confined with fodder brought to them",
          "Grazing at night",
          "No feeding",
        ],
        1,
      ),
      "Animals confined with fodder brought to them",
      ["ZGUs keep animals in sheds, feed brought daily.", "Match system."],
    ),
    q1(
      "kckags-f2-x1-14",
      "foundation",
      "A dairy cow in zero grazing needs about how much green fodder daily?",
      mcq(["5kg", "40-60kg", "100kg", "1kg"], 1),
      "40-60kg",
      ["High-producing cows need 40-60kg green matter.", "Match amount."],
    ),
    q1(
      "kckags-f2-x1-15",
      "standard",
      "State two advantages of zero grazing.",
      text([
        "High production on small land",
        "Manure collection",
        "Disease control",
        "Protection from theft/predators",
        "Easier health monitoring",
        "No need for pasture",
      ]),
      "Any two.",
      ["Intensive systems maximise output per hectare.", "List advantages."],
    ),
    bq({
      key: "kckags-f2-x1-16",
      difficulty: "standard",
      prompt: "State two disadvantages of zero grazing.",
      answer: text([
        "High costs — fodder, labour, concentrates",
        "Disease risk if hygiene poor",
        "Labour intensive",
        "Needs reliable water and power",
        "Feed must be produced/transported",
      ]),
      finalAnswer:
        "Any two: high costs, disease risk, labour intensity, water/power needs.",
      steps: [
        [
          "Cost and labour demands are the main drawbacks.",
          "Disadvantages.",
          "B1",
        ],
      ],
    }),
  ],
});

export const kcseAgriF2Extra: StrandSeed[] = [
  {
    slug: "extra-agriculture-f2",
    title: "Extra Agriculture F2",
    subStrands: [
      {
        slug: "pasture-fodder",
        title: "Pasture and fodder",
        description:
          "Pasture species, fodder crops, establishment and management.",
        concepts: [pasture],
      },
      {
        slug: "farm-mechanics",
        title: "Farm mechanics",
        description:
          "Simple machines, mechanical advantage, engine maintenance.",
        concepts: [farmMechanics],
      },
      {
        slug: "cooperatives",
        title: "Agricultural cooperatives",
        description: "Formation, functions and benefits of cooperatives.",
        concepts: [cooperatives],
      },
      {
        slug: "zero-grazing",
        title: "Zero grazing",
        description: "Intensive confined livestock systems and management.",
        concepts: [zeroGrazing],
      },
    ],
  },
];
