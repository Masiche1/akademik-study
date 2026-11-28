import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Geography — expansion                                  */
/* Covers: climate elements, weathering detail, Kenya's agricultural   */
/* regions and advanced map skills.                                    */
/* ------------------------------------------------------------------ */

const climateElements = makeConcept({
  slug: "elements-of-climate",
  title: "Elements of climate",
  summary:
    "Describe the elements of climate — temperature, rainfall, pressure, humidity, wind and sunshine — and their measurement.",
  lesson: {
    objectives: [
      "Identify the elements of climate",
      "Describe instruments used to measure each",
      "Explain how elements interact",
    ],
    explanation: [
      "Climate is the long-term average weather of a place; weather is short-term conditions. Elements of climate: temperature (degree of hotness/coldness), rainfall (amount and distribution of precipitation), atmospheric pressure (weight of air — affects wind), humidity (water vapour content), wind (moving air — direction and speed), and sunshine/cloud cover (affects temperature and rainfall).",
      "Measurement: thermometer (temperature — maximum, minimum, mean), rain gauge (rainfall in mm), barometer (pressure in millibars/hPa), hygrometer (humidity percentage), anemometer (wind speed in km/h or knots), wind vane (wind direction), Campbell-Stokes sunshine recorder (sunshine hours). Kenya Meteorological Department operates stations nationwide.",
      "Elements interact: high temperature increases evaporation; high humidity reduces evaporation; pressure differences create wind; wind brings rain (or dry air blocks it). Kenya's climate varies — cool highlands (Nyeri ~20°C), hot lowlands (Mombasa ~30°C), wet western highlands (Kakamega ~2000mm rain), dry north (Marsabit ~250mm). Understanding elements explains regional differences in farming, settlement and health.",
    ],
    keyFacts: [
      { title: "Climate", statement: "Long-term average weather of a place." },
      { title: "Rain gauge", statement: "Measures rainfall in millimetres." },
      { title: "Barometer", statement: "Measures atmospheric pressure." },
    ],
    workedExample: {
      problem: "Which instrument measures wind speed?",
      steps: [
        "Anemometer measures wind speed.",
        "Wind vane measures direction.",
      ],
      answer:
        "An anemometer measures wind speed; a wind vane measures direction.",
    },
    commonMistakes: [
      "Confusing weather and climate — weather is daily, climate is long-term",
      "Mixing up instruments — anemometer for speed, vane for direction",
    ],
    realLifeLink:
      "Kenyan farmers check rainfall and temperature forecasts — climate elements determine planting times.",
  },
  principles: [
    {
      kind: "definition",
      title: "Climate",
      statement: "Long-term average weather conditions of a place.",
    },
    {
      kind: "definition",
      title: "Elements of climate",
      statement: "Temperature, rainfall, pressure, humidity, wind, sunshine.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f1-x1-01",
      "foundation",
      "Climate differs from weather because climate is:",
      mcq(
        [
          "Daily conditions",
          "Long-term average weather",
          "Rainfall only",
          "Wind only",
        ],
        1,
      ),
      "Long-term average weather",
      ["Climate = long-term; weather = short-term.", "Match term."],
    ),
    q1(
      "kcg-eo-f1-x1-02",
      "foundation",
      "Rainfall is measured in:",
      mcq(["Millibars", "Millimetres", "Kilometres", "Percentages"], 1),
      "Millimetres",
      ["Rain gauge measures mm of rain.", "Match unit."],
    ),
    q1(
      "kcg-eo-f1-x1-03",
      "standard",
      "Match the instrument to what it measures.",
      text([
        "Thermometer — temperature",
        "Rain gauge — rainfall",
        "Barometer — pressure",
        "Anemometer — wind speed",
        "Hygrometer — humidity",
        "Wind vane — wind direction",
      ]),
      "Any three correct pairs.",
      ["Each instrument measures a specific element.", "List pairs."],
    ),
    bq({
      key: "kcg-eo-f1-x1-04",
      difficulty: "standard",
      prompt: "Explain how pressure differences create wind.",
      answer: text([
        "Air flows from high to low pressure areas",
        "Creates moving air — wind",
        "Direction shown by wind vane",
      ]),
      finalAnswer:
        "Wind is air moving from high-pressure to low-pressure areas — pressure differences drive wind.",
      steps: [
        ["Air flows high → low pressure.", "Pressure gradient.", "B1"],
        ["This moving air is wind.", "Result.", "A1"],
      ],
    }),
    q1(
      "kcg-eo-f1-x1-05",
      "standard",
      "Which Kenyan region is driest?",
      mcq(["Kakamega", "Marsabit (northern Kenya)", "Nyeri", "Kisumu"], 1),
      "Marsabit (northern Kenya)",
      ["Northern Kenya is semi-arid — low rainfall.", "Match region."],
    ),
  ],
});

const weathering = makeConcept({
  slug: "weathering-and-erosion-detail",
  title: "Weathering and erosion in detail",
  summary:
    "Describe physical and chemical weathering processes and how they prepare material for erosion.",
  lesson: {
    objectives: [
      "Differentiate physical and chemical weathering",
      "Describe processes of each type",
      "Explain weathering's role in erosion",
    ],
    explanation: [
      "Weathering is the breakdown of rocks in situ — physical (mechanical) weathering breaks rock without changing its chemical composition; chemical weathering decomposes rock minerals through chemical reactions. Both prepare rock material for erosion (transport by agents like water, wind, ice, gravity).",
      "Physical weathering: exfoliation (sheeting — outer layers peel off, e.g. inselbergs like Kilimanjaro), freeze-thaw (water in cracks freezes, expands, splits rock — common in cold areas), salt crystallisation (salt expands in cracks), thermal expansion (heating/cooling splits rock), root wedging (tree roots pry rocks apart), pressure release (rocks expand when overlying material eroded).",
      "Chemical weathering: hydrolysis (water reacts with minerals — feldspar to clay), oxidation (iron rusts — red soils), carbonation (CO₂ in rainwater dissolves limestone — caves), solution (minerals dissolve in water), hydration (minerals absorb water and expand). Chemical weathering produces soluble products and clay — explains Kenya's red acidic soils and karst features.",
    ],
    keyFacts: [
      {
        title: "Physical weathering",
        statement: "Breaks rock without changing composition.",
      },
      {
        title: "Chemical weathering",
        statement: "Decomposes minerals through reactions.",
      },
      {
        title: "Erosion",
        statement: "Transport of weathered material by agents.",
      },
    ],
    workedExample: {
      problem: "How does freeze-thaw weathering work?",
      steps: ["Water enters rock cracks.", "Freezes, expands, widens cracks."],
      answer:
        "Freeze-thaw: water in cracks freezes and expands, splitting the rock — physical weathering.",
    },
    commonMistakes: [
      "Confusing weathering and erosion — weathering breaks in place, erosion moves",
      "Thinking chemical weathering doesn't change rock — it decomposes minerals",
    ],
    realLifeLink:
      "Kenya's red soils result from chemical weathering — iron oxides from oxidation.",
  },
  principles: [
    {
      kind: "definition",
      title: "Weathering",
      statement:
        "Breakdown of rocks in situ by physical or chemical processes.",
    },
    {
      kind: "principle",
      title: "Exfoliation",
      statement: "Outer rock layers peel off due to pressure release.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f1-x1-06",
      "foundation",
      "Weathering is:",
      mcq(
        [
          "Movement of rock",
          "Breakdown of rocks in situ",
          "Erosion by rivers",
          "Deposition of sediment",
        ],
        1,
      ),
      "Breakdown of rocks in situ",
      ["Weathering breaks rock in place.", "Match definition."],
    ),
    q1(
      "kcg-eo-f1-x1-07",
      "foundation",
      "Freeze-thaw weathering involves:",
      mcq(
        [
          "Heat expanding rock",
          "Water freezing and expanding in cracks",
          "Roots splitting rocks",
          "Salt dissolving rock",
        ],
        1,
      ),
      "Water freezing and expanding in cracks",
      ["Ice expansion pries rocks apart.", "Match process."],
    ),
    q1(
      "kcg-eo-f1-x1-08",
      "standard",
      "State two physical weathering processes.",
      text([
        "Freeze-thaw",
        "Exfoliation",
        "Salt crystallisation",
        "Thermal expansion",
        "Root wedging",
        "Pressure release",
      ]),
      "Any two.",
      ["Physical weathering breaks rock mechanically.", "List processes."],
    ),
    bq({
      key: "kcg-eo-f1-x1-09",
      difficulty: "standard",
      prompt: "How does chemical weathering differ from physical?",
      answer: text([
        "Chemical changes mineral composition; physical only breaks rock apart",
        "Chemical is slower; physical faster",
        "Chemical only in cold; physical only in hot",
      ]),
      finalAnswer:
        "Physical weathering breaks rock mechanically without changing composition; chemical decomposes minerals through reactions.",
      steps: [
        ["Physical = mechanical breakdown only.", "Physical.", "B1"],
        [
          "Chemical = minerals decomposed by reactions (hydrolysis, oxidation).",
          "Chemical.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcg-eo-f1-x1-10",
      "standard",
      "Karst landscapes (caves, limestone) form through:",
      mcq(
        [
          "Physical weathering only",
          "Carbonation — CO₂ in rainwater dissolving limestone",
          "Wind erosion",
          "Volcanic activity",
        ],
        1,
      ),
      "Carbonation — CO₂ in rainwater dissolving limestone",
      ["Carbonic acid dissolves limestone creating caves.", "Match process."],
    ),
  ],
});

const agricultureRegions = makeConcept({
  slug: "agricultural-regions-kenya",
  title: "Kenya's agricultural regions",
  summary:
    "Describe the main agricultural zones of Kenya, their crops and factors influencing agriculture.",
  lesson: {
    objectives: [
      "Identify Kenya's agricultural zones",
      "Match crops to zones",
      "Explain factors influencing agricultural distribution",
    ],
    explanation: [
      "Kenya's agriculture varies by altitude, rainfall, soil and temperature — creating distinct zones. The coastal lowlands (0-500m) — hot, humid, reliable rains — grow coconuts, cashew, sisal, cotton and sugarcane. The dry interior (semi-arid) — low unreliable rainfall — supports livestock keeping (Maasai, Turkana, Somali), drought-resistant crops (sorghum, millet, cowpeas) and some irrigation.",
      "The highlands (1000-2500m) are Kenya's agricultural heartland — cool temperatures, fertile soils, reliable rainfall — grow tea, coffee, maize, wheat, pyrethrum and horticulture (flowers, vegetables). The Rift Valley — mixed zones: irrigated rice (Mwea), horticulture (Naivasha flowers), wheat and barley on high plateau. Western Kenya — high rainfall, fertile soils — maize, sugarcane, tea, bananas.",
      "Factors influencing distribution: physical (altitude/temperature, rainfall amount and reliability, soil type, drainage) and human (population density, market access, land tenure, technology, government policy, colonial legacy). Commercial agriculture concentrates near markets and transport; subsistence farming in remote areas. Understanding zones explains Kenya's food production patterns and regional inequalities.",
    ],
    keyFacts: [
      {
        title: "Highlands",
        statement: "Tea, coffee, maize, wheat, horticulture.",
      },
      { title: "Coast", statement: "Coconuts, cashew, sisal, cotton." },
      { title: "Semi-arid", statement: "Livestock, sorghum, millet." },
    ],
    workedExample: {
      problem: "Why is tea grown in the highlands?",
      steps: [
        "Tea needs cool temperatures and high rainfall.",
        "Highlands provide both — Kericho, Nyeri.",
      ],
      answer:
        "Tea thrives in cool, wet highlands — Kericho and Nyeri are Kenya's tea zones.",
    },
    commonMistakes: [
      "Thinking all Kenya grows same crops — zones differ greatly",
      "Ignoring climate factors — altitude and rainfall determine crops",
    ],
    realLifeLink:
      "Kericho's tea estates and Naivasha's flower farms show how climate zones drive agriculture.",
  },
  principles: [
    {
      kind: "principle",
      title: "Agricultural zones",
      statement:
        "Crops distributed by altitude, rainfall, soil and market access.",
    },
    {
      kind: "definition",
      title: "Subsistence farming",
      statement: "Farming for family's own food needs.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f1-x1-11",
      "foundation",
      "Tea is mainly grown in Kenya's:",
      mcq(
        [
          "Coastal lowlands",
          "Highlands",
          "Northern deserts",
          "Lake Victoria basin",
        ],
        1,
      ),
      "Highlands",
      ["Tea needs cool, wet conditions — highlands.", "Match zone."],
    ),
    q1(
      "kcg-eo-f1-x1-12",
      "foundation",
      "Semi-arid regions of Kenya mainly support:",
      mcq(
        [
          "Tea estates",
          "Livestock and drought-resistant crops",
          "Rice paddies",
          "Flower farms",
        ],
        1,
      ),
      "Livestock and drought-resistant crops",
      [
        "Low rainfall limits crops — livestock and sorghum/millet.",
        "Match zone.",
      ],
    ),
    q1(
      "kcg-eo-f1-x1-13",
      "standard",
      "State two factors influencing crop distribution.",
      text([
        "Altitude and temperature",
        "Rainfall amount and reliability",
        "Soil type",
        "Market access",
        "Population density",
        "Land tenure",
        "Technology",
      ]),
      "Any two.",
      ["Physical and human factors shape agriculture.", "List factors."],
    ),
    bq({
      key: "kcg-eo-f1-x1-14",
      difficulty: "standard",
      prompt: "Name two crops grown in Kenya's coastal lowlands and why.",
      answer: text([
        "Coconuts, cashew, sisal, cotton, sugarcane",
        "Hot humid climate suits tropical crops",
        "Reliable coastal rainfall supports them",
      ]),
      finalAnswer:
        "Coastal lowlands grow coconuts, cashew, sisal, cotton — hot, humid climate suits tropical crops.",
      steps: [
        ["Coastal climate = hot, humid, reliable rain.", "Climate.", "B1"],
        [
          "Tropical crops like coconut and cashew thrive there.",
          "Crops.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcg-eo-f1-x1-15",
      "standard",
      "The Rift Valley is known for:",
      mcq(
        [
          "Only livestock",
          "Irrigated rice (Mwea), horticulture (Naivasha flowers), wheat",
          "Only tea",
          "Only fishing",
        ],
        1,
      ),
      "Irrigated rice (Mwea), horticulture (Naivasha flowers), wheat",
      [
        "Rift Valley has diverse agriculture — rice, flowers, wheat.",
        "Match region.",
      ],
    ),
  ],
});

const mapSkills = makeConcept({
  slug: "advanced-map-skills",
  title: "Advanced map skills",
  summary:
    "Describe grid references, scale calculation, direction and map interpretation techniques.",
  lesson: {
    objectives: [
      "Use four-figure and six-figure grid references",
      "Calculate distance using scale",
      "Interpret symbols and direction on maps",
    ],
    explanation: [
      "Grid references locate places precisely. Four-figure grid reference: give easting then northing of the grid square — e.g. 1234. Six-figure grid reference: adds estimated position within the square (tenths) — e.g. 123456. Always eastings first (along bottom), then northings (up the side).",
      "Scale calculation: scale 1:50,000 means 1 cm on map = 50,000 cm (500 m) on ground. Distance: measure map distance × scale denominator ÷ 100,000 for km. Example: 4 cm at 1:50,000 = 4 × 50,000 cm = 200,000 cm = 2 km. Direction: use compass — north at top; calculate bearing between two points (angle clockwise from north). Contours show height — close contours = steep, wide apart = gentle.",
      "Map interpretation: read legend/symbols, identify land use (settlement, forest, water), analyse distribution patterns, compare regions. Skills: describing spatial patterns ('settlements cluster along roads'), explaining distribution ('near water for fishing'), predicting ('good site for dam — flat valley'). Fieldwork combines map skills with observation — sketching, data collection, analysis.",
    ],
    keyFacts: [
      {
        title: "4-figure grid",
        statement: "Easting + northing of the square — e.g. 1234.",
      },
      {
        title: "6-figure grid",
        statement: "Adds position within square — e.g. 123456.",
      },
      { title: "Scale 1:50,000", statement: "1 cm map = 500 m ground." },
    ],
    workedExample: {
      problem: "Two towns are 6 cm apart on a 1:50,000 map. Real distance?",
      steps: ["6 cm × 50,000 = 300,000 cm.", "300,000 cm = 3 km."],
      answer: "Real distance = 3 km (6 × 0.5 km).",
    },
    commonMistakes: [
      "Giving northing before easting — always eastings first",
      "Forgetting to convert cm to km in scale calculations",
    ],
    realLifeLink:
      "Surveyors and planners use grid references and scales for land registration and infrastructure planning.",
  },
  principles: [
    {
      kind: "convention",
      title: "Grid reference",
      statement: "Easting first, then northing — 4-figure or 6-figure.",
    },
    {
      kind: "principle",
      title: "Scale calculation",
      statement: "Map distance × scale denominator = ground distance.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f1-x1-16",
      "foundation",
      "In a grid reference, eastings are read:",
      mcq(["Bottom of map", "Top of map", "Left side", "Right side"], 0),
      "Bottom of map",
      ["Eastings along bottom; northings up the side.", "Match convention."],
    ),
    q1(
      "kcg-eo-f1-x1-17",
      "foundation",
      "A 1:50,000 scale means 1 cm on map equals:",
      mcq(["50 cm ground", "500 m ground", "5 km ground", "50 km ground"], 1),
      "500 m ground",
      ["1 cm = 50,000 cm = 500 m.", "Match scale."],
    ),
    q1(
      "kcg-eo-f1-x1-18",
      "standard",
      "Towns are 4 cm apart on a 1:50,000 map. Real distance?",
      text(["2 km", "2000 m", "4 km", "400 m"]),
      "2 km",
      ["4 × 0.5 = 2 km.", "Calculate."],
    ),
    bq({
      key: "kcg-eo-f1-x1-19",
      difficulty: "standard",
      prompt:
        "Give a 4-figure grid reference for a point in square easting 23, northing 45.",
      answer: text(["2345", "4523", "23.45"]),
      finalAnswer: "2345",
      steps: [
        ["Easting first, then northing.", "Order.", "B1"],
        ["Easting 23, northing 45 → 2345.", "Combine.", "A1"],
      ],
    }),
    q1(
      "kcg-eo-f1-x1-20",
      "standard",
      "Close contour lines on a map indicate:",
      mcq(["Flat land", "Steep slopes", "Rivers", "Forests"], 1),
      "Steep slopes",
      ["Close contours = rapid height change = steep.", "Match feature."],
    ),
  ],
});

export const kcseGeoF1Extra: StrandSeed[] = [
  {
    slug: "extra-geography",
    title: "Extra Geography",
    subStrands: [
      {
        slug: "climate-elements",
        title: "Elements of climate",
        description:
          "Temperature, rainfall, pressure, humidity, wind — measurement and interaction.",
        concepts: [climateElements],
      },
      {
        slug: "weathering-detail",
        title: "Weathering and erosion",
        description: "Physical and chemical weathering processes in detail.",
        concepts: [weathering],
      },
      {
        slug: "agriculture-regions",
        title: "Kenya's agricultural regions",
        description: "Agricultural zones, crops and influencing factors.",
        concepts: [agricultureRegions],
      },
      {
        slug: "map-skills",
        title: "Advanced map skills",
        description:
          "Grid references, scale calculation, direction, interpretation.",
        concepts: [mapSkills],
      },
    ],
  },
];
