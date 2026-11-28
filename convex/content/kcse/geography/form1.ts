import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseGeoF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 Geography — old 8-4-4 syllabus.
 * Covers: map work basics, Kenya's location and topography,
 * drainage, climate, natural vegetation and soils. */

/* ------------------------------------------------------------------ */
/* Map work basics                                                      */
/* ------------------------------------------------------------------ */

const mapWork = makeConcept({
  slug: "map-work-basics",
  title: "Map work basics",
  summary:
    "Identify the parts of a map and use a scale and direction to take simple measurements.",
  lesson: {
    objectives: [
      "Name the key parts of a map",
      "Explain scale, direction and contour lines",
      "Use a scale to convert map distances to real distances",
    ],
    explanation: [
      "A map is a reduced, drawn representation of an area. Its essential parts are the title, the scale, direction (usually a north arrow or compass rose), the legend or key, and grid references. The title tells what the map shows; the legend explains symbols; the north arrow shows direction.",
      "Scale relates map distance to ground distance, written as 1:50 000 meaning 1 cm on the map equals 50 000 cm (500 m) on the ground. Direction lets you travel correctly — north is up unless the north arrow says otherwise. Contour lines join points of equal height; closely spaced contours indicate steep slopes, widely spaced ones gentle slopes.",
      "To measure real distance: measure the map distance in cm with a ruler, then multiply by the scale denominator divided by 100 000 (for kilometres). For example, on a 1:50 000 map, 4 cm = 4 × 0.5 km = 2 km. Grid references locate places precisely — easting first, then northing.",
    ],
    keyFacts: [
      {
        title: "Scale 1:50 000",
        statement: "1 cm on the map equals 500 m (0.5 km) on the ground.",
      },
      {
        title: "Contour lines",
        statement:
          "Lines joining points of equal height; close spacing = steep slope.",
      },
      {
        title: "Legend/key",
        statement: "The part of the map that explains its symbols.",
      },
    ],
    workedExample: {
      problem:
        "On a 1:50 000 map, the distance between two towns is 6 cm. What is the real distance?",
      steps: [
        "Scale 1:50 000 means 1 cm = 50 000 cm = 500 m = 0.5 km.",
        "Real distance = 6 cm × 0.5 km/cm.",
        "6 × 0.5 = 3 km.",
      ],
      answer: "3 km",
    },
    commonMistakes: [
      "Reading northing before easting in a grid reference — easting comes first",
      "Forgetting to convert cm to km when using scale",
      "Assuming contours mark roads — they join equal heights",
    ],
    realLifeLink:
      "Hikers use Ordnance Survey-style maps with contours and grid references to navigate safely in the Aberdares and Mount Kenya.",
  },
  principles: [
    {
      kind: "definition",
      title: "Map scale",
      statement:
        "The ratio between distance on the map and distance on the ground.",
    },
    {
      kind: "definition",
      title: "Contour line",
      statement: "A line joining points of equal height above sea level.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-geo-map-1",
      difficulty: "foundation",
      prompt: "What does the legend (key) on a map show?",
      answer: {
        type: "mcq",
        options: [
          "The direction of north",
          "What the map symbols mean",
          "The height of hills",
          "The map's scale",
        ],
        correctIndex: 1,
      },
      finalAnswer: "What the map symbols mean",
      steps: [
        s(
          "The legend explains each symbol used on the map.",
          "Match part of map to its function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-map-2",
      difficulty: "foundation",
      prompt: "On a 1:50 000 map, 1 cm represents:",
      answer: {
        type: "mcq",
        options: ["50 m", "500 m", "5 km", "50 km"],
        correctIndex: 1,
      },
      finalAnswer: "500 m",
      steps: [
        s(
          "1:50 000 means 1 cm = 50 000 cm = 500 m.",
          "Convert centimetres to metres: divide by 100.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-map-3",
      difficulty: "standard",
      prompt:
        "On a 1:50 000 map, two places are 8 cm apart. Calculate the real distance in kilometres.",
      answer: {
        type: "numeric",
        value: 4,
        unit: "km",
      },
      finalAnswer: "4 km",
      steps: [
        s(
          "1 cm on this map = 0.5 km on the ground.",
          "Convert the scale to kilometres.",
          "M1",
        ),
        s(
          "8 cm × 0.5 km/cm = 4 km.",
          "Multiply map distance by scale factor.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-map-4",
      difficulty: "standard",
      prompt:
        "State two features of contour lines that indicate a steep slope.",
      answer: {
        type: "text",
        accepted: [
          "Contours are closely spaced",
          "Contours are close together",
          "V-shaped or U-shaped contours indicate valleys",
        ],
      },
      finalAnswer: "Closely spaced contours indicate a steep slope.",
      steps: [
        s(
          "Contours join points of equal height; where height changes quickly over distance, lines bunch together.",
          "Spacing reflects slope steepness.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kenya's location and topography                                     */
/* ------------------------------------------------------------------ */

const kenyaLocation = makeConcept({
  slug: "kenyas-location-and-topography",
  title: "Kenya's location and topography",
  summary:
    "Describe Kenya's geographical position, physical divisions and the main landforms of the country.",
  lesson: {
    objectives: [
      "Give Kenya's absolute and relative location",
      "Describe the main topographic regions of Kenya",
      "Explain the origin of Kenya's highlands and rift valley",
    ],
    explanation: [
      "Kenya lies on the east coast of Africa between latitudes 5°N and 4°S and longitudes 34°E and 42°E. It borders Somalia to the east, Ethiopia to the north, Sudan and Uganda to the west, and Tanzania to the south. The Indian Ocean lies to the southeast, giving a coastline of about 500 km.",
      "Kenya's topography rises from the coastal plain (below 200 m) through the Nyika plateau and the Rift Valley escarpments to the central highlands, where Mount Kenya (5 199 m) and the Aberdares reach over 3 000 m. The western region around Lake Victoria lies about 1 100–1 500 m. The northern and eastern lowlands drop towards the semi-desert.",
      "The highlands owe their height to volcanic activity along the eastern branch of the East African Rift System — a series of faults where the African plate is splitting. The Rift Valley itself is a graben: land dropped between parallel faults as the crust stretched. These landforms control drainage, climate and settlement patterns across the country.",
    ],
    keyFacts: [
      {
        title: "Location",
        statement:
          "5°N–4°S, 34°E–42°E; east coast of Africa, Indian Ocean to the southeast.",
      },
      {
        title: "Mount Kenya",
        statement: "Kenya's highest point at 5 199 m in the central highlands.",
      },
      {
        title: "Rift Valley",
        statement:
          "A graben formed by faulting along the East African Rift System.",
      },
    ],
    workedExample: {
      problem: "Why is the Kenyan highlands cooler than the coastal plain?",
      steps: [
        "Temperature falls with altitude — about 1°C per 150 m.",
        "The highlands stand over 2 000 m above sea level.",
        "Higher altitude means lower temperature.",
      ],
      answer:
        "The highlands are higher in altitude, so temperatures are lower.",
    },
    commonMistakes: [
      "Confusing longitude and latitude ranges",
      "Thinking the Rift Valley is a river valley — it is a tectonic graben",
      "Assuming Kenya has no mountains — Mount Kenya is Africa's second-highest peak",
    ],
    realLifeLink:
      "Kenya's central highlands produce most of the country's tea and coffee because the cool volcanic soils and reliable rainfall suit those crops.",
  },
  principles: [
    {
      kind: "definition",
      title: "Graben",
      statement:
        "A block of land that has dropped between parallel faults, forming a rift valley.",
    },
    {
      kind: "property",
      title: "Altitude and temperature",
      statement:
        "Temperature decreases with altitude — roughly 1°C per 150 m rise.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-geo-kenya-1",
      difficulty: "foundation",
      prompt: "Kenya's highest mountain is:",
      answer: {
        type: "mcq",
        options: [
          "Mount Kilimanjaro",
          "Mount Kenya",
          "Mount Elgon",
          "Mount Longonot",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Mount Kenya",
      steps: [
        s(
          "Mount Kenya at 5 199 m is the highest point in Kenya; Kilimanjaro is in Tanzania.",
          "Identify the mountain within Kenyan territory.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-kenya-2",
      difficulty: "foundation",
      prompt: "Which ocean borders Kenya to the southeast?",
      answer: {
        type: "mcq",
        options: ["Atlantic", "Indian", "Pacific", "Arctic"],
        correctIndex: 1,
      },
      finalAnswer: "Indian",
      steps: [
        s(
          "Kenya's southeast coast lies on the Indian Ocean.",
          "Recall Kenya's maritime position.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-kenya-3",
      difficulty: "standard",
      prompt:
        "Describe how the East African Rift System formed the Rift Valley.",
      answer: {
        type: "text",
        accepted: [
          "Tension stretched the crust along parallel faults",
          "A block of land dropped between the faults forming a graben",
          "Volcanic activity built the surrounding highlands",
        ],
      },
      finalAnswer:
        "Crustal tension created parallel faults; a block of land dropped between them forming a graben (the Rift Valley).",
      steps: [
        s(
          "The African plate is being pulled apart along the East African Rift System.",
          "Extension creates tension in the crust.",
          "A1",
        ),
        s(
          "A central block drops between parallel faults — a graben.",
          "Faulting lowers the valley floor relative to escarpments.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-kenya-4",
      difficulty: "standard",
      prompt:
        "Explain why the central highlands have a cooler climate than the coastal plain.",
      answer: {
        type: "text",
        accepted: [
          "Temperature decreases with altitude",
          "Highlands are over 2 000 m above sea level",
          "Higher altitude means lower temperatures",
        ],
      },
      finalAnswer:
        "The highlands are at higher altitude; temperature falls about 1°C per 150 m rise.",
      steps: [
        s(
          "The central highlands rise above 2 000 m while the coast is near sea level.",
          "Compare the altitudes of the two regions.",
          "A1",
        ),
        s(
          "Temperature decreases with altitude — roughly 1°C per 150 m.",
          "Apply the altitude–temperature relationship.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Drainage                                                            */
/* ------------------------------------------------------------------ */

const drainage = makeConcept({
  slug: "drainage-patterns-of-kenya",
  title: "Drainage patterns of Kenya",
  summary:
    "Describe the main drainage basins of Kenya and the factors controlling river systems.",
  lesson: {
    objectives: [
      "Name the major rivers and lakes of Kenya",
      "Distinguish the drainage basins of Kenya",
      "Explain how relief and climate affect drainage",
    ],
    explanation: [
      "Kenya's drainage is divided into several basins. The Lake Victoria basin in the west drains through the Nzoia, Yala, Sondu and Migori rivers into Lake Victoria, which drains northwards via the Victoria Nile. The Rift Valley basin collects rivers such as the Kerio, Turkwel and the rivers flowing into Lake Turkana — a closed basin with no outlet. The Athi–Tana basin drains the southern highlands eastwards to the Indian Ocean via the Athi (Galana), Tana and Sabaki rivers.",
      "Eastern rivers — the Tana, Athi, Sabaki and smaller coastal rivers — are seasonal or perennial depending on their highland catchments. Many are dammed: the Seven Forks dams on the Tana and Masinga on the Athi supply hydroelectric power and water to Nairobi.",
      "Relief controls drainage: rivers rise on the highlands and flow down the escarpments. The Rift Valley traps rivers that cannot reach the sea — Lake Turkana has no outlet. Climate determines flow: highland rivers fed by reliable rainfall are perennial, while lowland rivers are seasonal, flowing only in the rains.",
    ],
    keyFacts: [
      {
        title: "Lake Victoria basin",
        statement:
          "Western Kenya drains through Nzoia, Yala, Sondu and Migori into Lake Victoria.",
      },
      {
        title: "Athi–Tana basin",
        statement:
          "Southern highland rivers flow east to the Indian Ocean via the Tana and Athi.",
      },
      {
        title: "Lake Turkana",
        statement: "A closed (endorheic) basin with no outlet to the sea.",
      },
    ],
    workedExample: {
      problem: "Why is Lake Turkana described as a closed basin?",
      steps: [
        "A closed basin has no outlet to the sea.",
        "Rivers flow into Lake Turkana but none flow out.",
        "Water leaves only by evaporation.",
      ],
      answer:
        "Rivers drain into it but it has no outflow river; water leaves only by evaporation.",
    },
    commonMistakes: [
      "Thinking all Kenyan rivers reach the sea — Turkana basin is closed",
      "Confusing the Tana and Athi — the Tana is Kenya's longest river",
      "Believing rivers are perennial everywhere — lowland rivers are seasonal",
    ],
    realLifeLink:
      "The Seven Forks dams on the Tana provide most of Kenya's hydroelectric power and supply water to Nairobi and the coast.",
  },
  principles: [
    {
      kind: "definition",
      title: "Drainage basin",
      statement: "An area drained by a river and its tributaries.",
    },
    {
      kind: "property",
      title: "Closed basin",
      statement:
        "A basin with no outlet to the sea; water leaves by evaporation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-geo-drainage-1",
      difficulty: "foundation",
      prompt: "Kenya's longest river is:",
      answer: {
        type: "mcq",
        options: ["Athi", "Tana", "Nzoia", "Kerio"],
        correctIndex: 1,
      },
      finalAnswer: "Tana",
      steps: [
        s(
          "The Tana rises on Mount Kenya and flows east to the Indian Ocean — Kenya's longest river.",
          "Identify the longest Kenyan river.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-drainage-2",
      difficulty: "foundation",
      prompt: "Lake Turkana is an example of a:",
      answer: {
        type: "mcq",
        options: [
          "Freshwater lake",
          "Closed basin lake",
          "Crater lake",
          "Glacial lake",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Closed basin lake",
      steps: [
        s(
          "Rivers flow into Lake Turkana but none flow out — it has no outlet to the sea.",
          "No outlet defines a closed basin.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-drainage-3",
      difficulty: "standard",
      prompt: "Name two rivers that drain western Kenya into Lake Victoria.",
      answer: {
        type: "text",
        accepted: ["Nzoia", "Yala", "Sondu", "Migori", "Sio"],
      },
      finalAnswer: "Any two of: Nzoia, Yala, Sondu, Migori, Sio.",
      steps: [
        s(
          "Western Kenya lies in the Lake Victoria drainage basin.",
          "Rivers there flow west into the lake.",
          "A1",
        ),
        s(
          "The Nzoia is the largest; Yala, Sondu and Migori are major tributaries.",
          "Name two examples.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-drainage-4",
      difficulty: "standard",
      prompt: "Explain why lowland rivers in Kenya are often seasonal.",
      answer: {
        type: "text",
        accepted: [
          "They depend on unreliable rainfall in dry lowlands",
          "Highland catchments supply little water",
          "High evaporation and low rainfall make flow intermittent",
        ],
      },
      finalAnswer:
        "Lowland rivers rely on unreliable rainfall; they flow only after rains and dry up between seasons.",
      steps: [
        s(
          "Lowland areas receive little and irregular rainfall.",
          "Flow depends on precipitation in the catchment.",
          "A1",
        ),
        s(
          "High evaporation reduces stored water between rains.",
          "Water balance is negative in dry zones.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Climate                                                             */
/* ------------------------------------------------------------------ */

const climate = makeConcept({
  slug: "climate-of-kenya",
  title: "Climate of Kenya",
  summary:
    "Describe Kenya's climatic regions, the factors controlling climate and the seasonal rainfall pattern.",
  lesson: {
    objectives: [
      "Describe Kenya's climatic zones",
      "Explain factors controlling Kenya's climate",
      "Describe the rainfall seasons and the dry seasons",
    ],
    explanation: [
      "Kenya's climate ranges from equatorial to semi-arid. The coastal strip is hot and humid; the lowlands east of the highlands are hot and dry; the central highlands are cool and wet; and the northern and northeastern parts are semi-desert. Mean annual rainfall varies from over 2 000 mm in the western highlands to under 250 mm in the far north.",
      "Four factors control the climate. Latitude gives Kenya a generally warm climate modified by altitude. Altitude is the strongest control — the highlands are cool regardless of latitude. Relief blocks or funnels winds and rainfall. Ocean currents and winds — the Indian Ocean monsoon winds — bring moisture from the southeast, and the coast moderates temperatures.",
      "Rainfall is bimodal in most of Kenya: the long rains fall from March to May and the short rains from October to December. The coastal and western highlands get reliable rain nearly year-round. Two dry seasons — January–February and June–September — affect planting calendars. The 'long rains' failure means drought and famine risk.",
    ],
    keyFacts: [
      {
        title: "Rainfall pattern",
        statement: "Long rains March–May; short rains October–December.",
      },
      {
        title: "Strongest control",
        statement:
          "Altitude — highlands are cool and wet, lowlands hot and dry.",
      },
      {
        title: "Widest range",
        statement:
          "From over 2 000 mm in western highlands to under 250 mm in the north.",
      },
    ],
    workedExample: {
      problem:
        "Why does Nairobi have a cooler climate than Mombasa despite similar latitude?",
      steps: [
        "Both cities lie near the equator at similar latitudes.",
        "Nairobi is at about 1 795 m altitude; Mombasa is at sea level.",
        "Altitude lowers temperature — Nairobi is cooler.",
      ],
      answer:
        "Altitude — Nairobi's high elevation makes it cooler than sea-level Mombasa.",
    },
    commonMistakes: [
      "Thinking all Kenya is hot — the highlands are cool year-round",
      "Confusing the two rainy seasons — long rains March–May, short rains October–December",
      "Believing latitude alone determines climate — altitude is stronger in Kenya",
    ],
    realLifeLink:
      "Kenyan farmers time planting to the long rains; when the March–May rains fail, drought relief is triggered nationwide.",
  },
  principles: [
    {
      kind: "definition",
      title: "Climate",
      statement:
        "The long-term average weather conditions of a place, including temperature, rainfall, wind and humidity.",
    },
    {
      kind: "property",
      title: "Bimodal rainfall",
      statement:
        "Two rainy seasons per year: long rains March–May and short rains October–December.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-geo-climate-1",
      difficulty: "foundation",
      prompt: "Kenya's long rains fall during:",
      answer: {
        type: "mcq",
        options: [
          "June–September",
          "March–May",
          "October–December",
          "January–February",
        ],
        correctIndex: 1,
      },
      finalAnswer: "March–May",
      steps: [
        s(
          "The long rains occur March–May; the short rains occur October–December.",
          "Distinguish the two rainy seasons.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-climate-2",
      difficulty: "foundation",
      prompt: "The strongest factor controlling Kenya's climate is:",
      answer: {
        type: "mcq",
        options: [
          "Latitude",
          "Altitude",
          "Distance from equator",
          "Ocean currents",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Altitude",
      steps: [
        s(
          "Altitude determines temperature and rainfall more strongly than latitude in Kenya.",
          "Highlands are cool and wet despite lying near the equator.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-climate-3",
      difficulty: "standard",
      prompt: "Describe two climatic zones of Kenya and their characteristics.",
      answer: {
        type: "text",
        accepted: [
          "Highlands — cool, wet, reliable rainfall",
          "Coastal strip — hot, humid",
          "Northern lowlands — hot, dry, semi-arid",
          "Western highlands — highest rainfall",
        ],
      },
      finalAnswer:
        "Any two: cool wet highlands; hot humid coast; hot dry northern lowlands; wet western highlands.",
      steps: [
        s(
          "The central highlands are cool and receive reliable rainfall.",
          "Altitude makes them the wettest and coolest zone.",
          "A1",
        ),
        s(
          "The coastal strip is hot and humid; the northern lowlands are hot and semi-arid.",
          "Lowland zones are warmer and drier.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-climate-4",
      difficulty: "standard",
      prompt: "Explain how the Indian Ocean influences Kenya's climate.",
      answer: {
        type: "text",
        accepted: [
          "Monsoon winds bring moisture from the southeast",
          "Ocean moderates coastal temperatures",
          "Sea breezes bring rain to the coast",
          "Warm water supports evaporation and rainfall",
        ],
      },
      finalAnswer:
        "Monsoon winds carry moisture inland from the ocean, bringing rain and moderating coastal temperatures.",
      steps: [
        s(
          "Southeasterly monsoon winds pick up moisture over the Indian Ocean.",
          "Winds transport water vapour towards land.",
          "A1",
        ),
        s(
          "The ocean also moderates coastal temperatures, keeping them warm and humid.",
          "Large water bodies have a moderating effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Natural vegetation and soils                                         */
/* ------------------------------------------------------------------ */

const vegetationSoils = makeConcept({
  slug: "natural-vegetation-and-soils-of-kenya",
  title: "Natural vegetation and soils of Kenya",
  summary:
    "Describe the main vegetation types and soil types of Kenya and relate them to climate.",
  lesson: {
    objectives: [
      "Name the main vegetation types of Kenya",
      "Relate vegetation zones to rainfall and altitude",
      "Describe the main soil types and their fertility",
    ],
    explanation: [
      "Kenya's vegetation follows the rainfall pattern. The coastal strip has coastal forest and mangroves where rain is high. The highlands carry montane forest — cedar, podo and camphor — on the wetter slopes, giving way to bamboo and then grassland with scattered trees. The dry lowlands have bushland and thorn scrub; the arid north has semi-desert with sparse grasses and acacia.",
      "Soils also vary with climate. The highlands have deep, fertile volcanic soils — rich in organic matter and minerals, ideal for tea, coffee and dairy. The Rift Valley floors have black cotton soils that crack when dry and become waterlogged in wet seasons. Lowland areas have sandy, poorly developed soils; the coastal strip has sandy, leached soils. Waterlogging and salinity affect some lowland soils.",
      "Vegetation and soil are linked: forests protect soil from erosion, while grasses build humus in topsoil. Clearing forests for farming exposes soil to erosion, especially on steep highland slopes. Understanding these zones helps farmers choose crops and conservation methods suited to their land.",
    ],
    keyFacts: [
      {
        title: "Montane forest",
        statement:
          "Wet highland forest of cedar, podo and camphor on Kenya's slopes.",
      },
      {
        title: "Black cotton soil",
        statement:
          "Heavy clay soil of the Rift Valley — cracks dry, waterlogs wet.",
      },
      {
        title: "Savanna",
        statement:
          "Grassland with scattered trees — Kenya's most widespread vegetation.",
      },
    ],
    workedExample: {
      problem:
        "Why is the Rift Valley floor difficult to farm despite fertile-looking soil?",
      steps: [
        "Black cotton soil is heavy clay.",
        "It cracks when dry and becomes waterlogged in wet seasons.",
        "This makes cultivation and drainage difficult.",
      ],
      answer:
        "The heavy clay black cotton soil cracks when dry and waterlogs when wet, making farming difficult.",
    },
    commonMistakes: [
      "Thinking all Kenyan soils are fertile — lowland soils are often sandy and poor",
      "Confusing montane forest with rainforest — montane forest is on mountains, not lowland tropics",
      "Ignoring the link between vegetation and soil protection",
    ],
    realLifeLink:
      "Kenya's tea and coffee estates are sited on the volcanic highlands precisely because the deep, fertile soils and reliable rainfall suit those crops.",
  },
  principles: [
    {
      kind: "definition",
      title: "Savanna",
      statement:
        "Grassland vegetation with scattered trees, typical of Kenya's mid-altitude drylands.",
    },
    {
      kind: "property",
      title: "Soil–vegetation link",
      statement:
        "Vegetation protects soil from erosion; clearing forests degrades soil.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-geo-veg-1",
      difficulty: "foundation",
      prompt:
        "The vegetation type covering most of Kenya's mid-altitude drylands is:",
      answer: {
        type: "mcq",
        options: ["Rainforest", "Montane forest", "Savanna", "Desert"],
        correctIndex: 2,
      },
      finalAnswer: "Savanna",
      steps: [
        s(
          "Savanna — grassland with scattered trees — covers most of Kenya's mid-altitude areas.",
          "Match vegetation to the most widespread type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-veg-2",
      difficulty: "foundation",
      prompt: "Black cotton soils are mainly found in:",
      answer: {
        type: "mcq",
        options: [
          "The highlands",
          "The Rift Valley",
          "The coast",
          "The far north",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The Rift Valley",
      steps: [
        s(
          "Heavy clay black cotton soils develop on the Rift Valley floors from weathered volcanic ash.",
          "Associate the soil type with its location.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-veg-3",
      difficulty: "standard",
      prompt:
        "Explain why montane forest soils are more fertile than savanna soils.",
      answer: {
        type: "text",
        accepted: [
          "High rainfall leaches less and supports more organic matter",
          "Forest litter builds humus in topsoil",
          "Volcanic parent material adds minerals",
          "Cooler temperatures slow decomposition, preserving humus",
        ],
      },
      finalAnswer:
        "Higher rainfall, forest litter and volcanic parent material build deeper, humus-rich topsoil.",
      steps: [
        s(
          "Wet highland conditions support dense forest whose litter adds humus.",
          "Organic matter accumulates where vegetation is dense.",
          "A1",
        ),
        s(
          "Volcanic ash weathers into mineral-rich soils on the highlands.",
          "Parent material contributes fertility.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-geo-veg-4",
      difficulty: "standard",
      prompt: "State two consequences of clearing montane forest for farming.",
      answer: {
        type: "text",
        accepted: [
          "Soil erosion on steep slopes",
          "Reduced rainfall and river flow",
          "Loss of biodiversity and water catchment",
          "Soil degradation and landslides",
        ],
      },
      finalAnswer:
        "Any two: soil erosion on slopes; reduced rainfall and river flow; loss of biodiversity/catchment; landslides.",
      steps: [
        s(
          "Tree roots bind soil on steep slopes; removing them exposes soil to erosion.",
          "Vegetation protects against erosion.",
          "A1",
        ),
        s(
          "Forests act as water catchments; clearing reduces stream flow and biodiversity.",
          "Forest loss affects water and species.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseGeoF1: GradeSeed = {
  subject: "kcse-geography",
  grade: 1,
  strands: [
    {
      slug: "map-work",
      title: "Map Work",
      subStrands: [
        {
          slug: "map-work-basics",
          title: "Map work basics",
          description:
            "Parts of a map, scale, direction, contours and grid references.",
          concepts: [mapWork],
        },
      ],
    },
    {
      slug: "kenya",
      title: "Kenya",
      subStrands: [
        {
          slug: "kenyas-location-and-topography",
          title: "Kenya's location and topography",
          description: "Kenya's position, landforms and the Rift Valley.",
          concepts: [kenyaLocation],
        },
        {
          slug: "drainage-patterns",
          title: "Drainage patterns",
          description: "Major rivers, lakes and drainage basins of Kenya.",
          concepts: [drainage],
        },
        {
          slug: "climate-of-kenya",
          title: "Climate of Kenya",
          description:
            "Climatic zones, controlling factors and rainfall seasons.",
          concepts: [climate],
        },
        {
          slug: "natural-vegetation-and-soils",
          title: "Natural vegetation and soils",
          description:
            "Vegetation zones and soil types and their links to climate.",
          concepts: [vegetationSoils],
        },
      ],
    },
    ...kcseGeoF1Extra,
  ],
};
