import {
  bq,
  makeConcept,
  mcq,
  net,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 11 Geography — expansion strand A.
 * Covers topics not already seeded: advanced geomorphology (weathering,
 * erosion, mass movement, river/glacial/coastal landforms), climatology
 * (atmospheric circulation, monsoons, ENSO and Kenya's climate zones),
 * biogeography (world biomes, Kenyan vegetation zones, biodiversity),
 * ecosystems and soils, population dynamics, and urbanisation, development
 * geography and geospatial techniques (remote sensing, GPS).
 * Question keys are prefixed "geo11a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const weatheringTable = table(
  ["Type of weathering", "Agent", "Example"],
  [
    [
      "Physical (mechanical)",
      "Temperature change, frost, pressure release",
      "Freeze-thaw splitting of rock",
    ],
    [
      "Chemical",
      "Water, weak acids, oxygen",
      "Limestone dissolved by carbonic acid",
    ],
    [
      "Biological",
      "Plants, animals, micro-organisms",
      "Roots widening rock cracks",
    ],
  ],
  "Types of weathering",
);

const landformAgents = table(
  ["Agent", "Erosional landform", "Depositional landform"],
  [
    ["River", "Waterfall, gorge, meander", "Floodplain, delta, levee"],
    ["Glacier", "Cirque, arête, U-shaped valley", "Moraine, drumlin, esker"],
    ["Sea/waves", "Cliff, cave, stack", "Beach, spit, bar"],
    ["Wind", "Yardang", "Sand dune, loess"],
  ],
  "Landforms and the agents that form them",
);

const biomeTable = table(
  ["Biome", "Climate", "Typical vegetation"],
  [
    [
      "Tropical rainforest",
      "Hot and wet all year",
      "Tall evergreen trees forming a closed canopy",
    ],
    [
      "Savannah (tropical grassland)",
      "Warm with wet and dry seasons",
      "Tall grasses with scattered trees",
    ],
    ["Desert", "Very dry, hot", "Succulents and sparse shrubs"],
    ["Temperate grassland", "Warm summers, cold winters", "Short grasses"],
    [
      "Tundra",
      "Very cold, short growing season",
      "Mosses, lichens and low shrubs",
    ],
  ],
  "World biomes",
);

const soilTable = table(
  ["Horizon", "Name", "Main contents"],
  [
    ["A", "Topsoil", "Humus, living organisms, plant roots"],
    ["B", "Subsoil", "Minerals leached from above, clay"],
    ["C", "Parent material", "Weathered rock fragments"],
    ["D / R", "Bedrock", "Solid unweathered rock"],
  ],
  "Layers (horizons) of a soil profile",
);

const nutrientRing = ring(
  "Nutrient cycling in an ecosystem",
  [
    ["Producers absorb", "Plants take up water and minerals from soil."],
    ["Consumers eat", "Herbivores and carnivores pass nutrients along."],
    ["Decomposers release", "Bacteria and fungi break down dead matter."],
    ["Nutrients return", "Minerals go back to soil for reuse."],
    ["Cycle repeats", "Producers absorb nutrients again."],
  ],
  {
    centre: "Nutrients",
    caption:
      "Nutrients cycle between producers, consumers, decomposers and the soil.",
  },
);

const migrationNet = net(
  "Push and pull factors in rural-urban migration",
  [
    ["drought", "Drought and poor harvests", 0.15, 0.15, "sun", "process"],
    ["unemp", "Unemployment in rural areas", 0.15, 0.45, "people", "process"],
    ["rural", "Rural home", 0.15, 0.8, "house", "store"],
    ["city", "Urban centre", 0.85, 0.5, "factory", "result"],
    ["jobs", "Job opportunities", 0.6, 0.2, "factory", "process"],
    ["services", "Better services and schools", 0.85, 0.85, "house", "process"],
  ],
  [
    ["drought", "rural", ""],
    ["unemp", "rural", ""],
    ["rural", "city", "migration", { bend: 0.2 }],
    ["jobs", "city", ""],
    ["services", "city", ""],
  ],
  [
    ["Push factors drive people from rural areas.", "Drought and unemployment push people away."],
    ["Pull factors attract people to towns.", "Jobs and services pull people to cities."],
    ["People move along the migration flow.", "The arrow shows the direction of movement."],
  ],
  {
    caption:
      "Push factors force people out of rural areas; pull factors attract them to towns.",
  },
);

const climateZonesTable = table(
  ["Zone", "Rainfall", "Temperature", "Example areas"],
  [
    [
      "Equatorial / tropical humid",
      "Over 1000 mm",
      "Warm all year",
      "Western Kenya, Lake Victoria basin",
    ],
    [
      "Tropical / modified",
      "700-1000 mm",
      "Warm to cool",
      "Central highlands, Rift Valley",
    ],
    [
      "Arid and semi-arid (ASAL)",
      "Under 700 mm",
      "Hot",
      "Northern Kenya, parts of Eastern",
    ],
  ],
  "Kenya's climatic zones",
);

const pyramidTable = table(
  ["Age group", "Bar width", "What it shows"],
  [
    ["0-14 years", "Very wide", "High birth rate"],
    ["15-64 years", "Medium", "Working-age population"],
    ["65+ years", "Narrow", "Small elderly population"],
  ],
  "Population pyramid of a developing country",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Advanced physical geography                          */
/* ------------------------------------------------------------------ */

export const geography11ExpandA: StrandSeed = {
  slug: "advanced-geography",
  title: "Advanced Geography Topics",
  subStrands: [
    {
      slug: "advanced-physical-geography",
      title: "Advanced Physical Geography",
      description:
        "Analyse geomorphic processes, climate systems and weather patterns in Kenya.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "geomorphic-processes-and-landform-evolution",
          title: "Geomorphic processes and landform evolution",
          summary:
            "Explain weathering, erosion, mass movement and how rivers, glaciers and the sea shape landforms.",
          lesson: {
            objectives: [
              "Distinguish between weathering, erosion and mass movement",
              "Explain how river, glacial and coastal landforms are formed",
              "Relate landforms to the agents that shape them",
            ],
            explanation: [
              "Weathering is the breakdown of rocks in situ by physical, chemical and biological agents. Physical (mechanical) weathering includes freeze-thaw, where water in cracks freezes, expands and splits the rock. Chemical weathering includes the dissolution of limestone by weak carbonic acid formed when rainwater dissolves carbon dioxide. Biological weathering is caused by plant roots, burrowing animals and micro-organisms.",
              "Erosion is the removal and transport of weathered material by agents such as running water, wind, ice and gravity. Mass movement is the rapid downslope movement of rock and soil under gravity, including landslides, rock falls and soil creep. Steep slopes, heavy rain, saturated soils and deforestation increase the risk of mass movement.",
              "Rivers erode vertically to form waterfalls and gorges, and laterally to form meanders. When a meander loop is cut off, an oxbow lake remains. Rivers deposit sediment where they slow down, forming floodplains, levees and deltas at the mouth. Glaciers carve U-shaped valleys, cirques, arêtes and fjords, and deposit moraines and drumlins. Waves erode cliffs to form caves, arches and stacks, and deposit beaches and spits.",
              "Landforms evolve through stages: uplift and volcanism create relief, weathering breaks down rock, erosion and deposition reshape the surface, and the cycle continues. Understanding these processes explains why Kenya's Rift Valley has waterfalls and gorges, while the coast has cliffs, bays and sand spits.",
            ],
            keyFacts: [
              {
                title: "Weathering",
                statement:
                  "Breakdown of rock in situ by physical, chemical or biological agents.",
              },
              {
                title: "Erosion",
                statement:
                  "Removal and transport of weathered material by water, wind, ice or gravity.",
              },
              {
                title: "Mass movement",
                statement:
                  "Rapid downslope movement of rock and soil under gravity.",
              },
              {
                title: "Waterfall",
                statement:
                  "Formed where a river flows over a band of resistant rock above softer rock.",
              },
              {
                title: "Oxbow lake",
                statement:
                  "An abandoned meander loop left after a river cuts through its neck.",
              },
            ],
            workedExample: {
              problem:
                "Explain how an oxbow lake is formed by a meandering river.",
              steps: [
                "The river erodes the outer bank and deposits on the inner bank, forming a meander.",
                "The meander loop grows until the river cuts through the narrow neck.",
                "The old loop is abandoned and becomes an oxbow lake.",
              ],
              answer:
                "A meander loop is cut off when the river flows straight through its neck",
            },
            commonMistakes: [
              "Confusing weathering (in situ breakdown) with erosion (transport away)",
              "Thinking all erosion is by water — wind, ice and gravity also erode",
              "Ignoring that deposition happens where the agent loses energy",
            ],
            realLifeLink:
              "Kenya's Kerio Valley and Tugen Hills have waterfalls and gorges formed by rivers cutting through the Rift escarpment, attracting tourists and supporting hydropower projects.",
            diagrams: [weatheringTable, landformAgents],
          },
          principles: [
            {
              kind: "definition",
              title: "Weathering",
              statement:
                "Breakdown of rocks in situ by physical, chemical and biological agents.",
            },
            {
              kind: "definition",
              title: "Erosion",
              statement:
                "Removal and transport of weathered material by natural agents.",
            },
            {
              kind: "principle",
              title: "Landform formation",
              statement:
                "Each agent erodes one set of landforms and deposits another as its energy changes.",
            },
          ],
          questions: [
            q1(
              "geo11a-geo-01",
              "foundation",
              "Weathering is best defined as:",
              mcq(
                [
                  "Breakdown of rocks in situ by physical, chemical or biological agents",
                  "Movement of sediment by a river",
                  "Deposition of sand at a river mouth",
                  "Rapid downslope movement of soil",
                ],
                0,
              ),
              "Breakdown of rocks in situ by physical, chemical or biological agents",
              ["Weathering breaks rocks down where they are.", "Recall the definition."],
            ),
            q1(
              "geo11a-geo-02",
              "foundation",
              "Which of the following is an example of physical (mechanical) weathering?",
              mcq(
                [
                  "Freeze-thaw splitting of rock",
                  "Rusting of iron",
                  "Limestone dissolved by weak acid",
                  "Roots widening cracks in rock",
                ],
                0,
              ),
              "Freeze-thaw splitting of rock",
              ["Freeze-thaw breaks rock without changing its chemistry.", "Identify mechanical weathering."],
            ),
            q1(
              "geo11a-geo-03",
              "foundation",
              "Chemical weathering of limestone is mainly caused by:",
              mcq(
                [
                  "Weak carbonic acid in rainwater",
                  "Strong winds carrying sand",
                  "Tree roots pushing rocks apart",
                  "Frost action in cracks",
                ],
                0,
              ),
              "Weak carbonic acid in rainwater",
              ["Carbonic acid dissolves limestone.", "Recall chemical weathering agents."],
            ),
            q1(
              "geo11a-geo-04",
              "foundation",
              "Which of the following is biological weathering?",
              mcq(
                [
                  "Plant roots growing into and widening rock cracks",
                  "Sand grains rubbing against rock",
                  "Water freezing inside a rock crack",
                  "Acid dissolving rock minerals",
                ],
                0,
              ),
              "Plant roots growing into and widening rock cracks",
              ["Living organisms cause biological weathering.", "Identify the biological agent."],
            ),
            q1(
              "geo11a-geo-05",
              "foundation",
              "Erosion differs from weathering because erosion involves:",
              mcq(
                [
                  "Removal and transport of material away from its place",
                  "Breakdown of rock without moving it",
                  "Build-up of sediment in one place",
                  "Freezing of water in rock cracks",
                ],
                0,
              ),
              "Removal and transport of material away from its place",
              ["Erosion moves material; weathering only breaks it down.", "Distinguish the two processes."],
            ),
            q1(
              "geo11a-geo-06",
              "foundation",
              "A sudden movement of rock and soil down a steep slope is called:",
              mcq(
                ["Mass movement", "Deposition", "Chemical weathering", "Deflation"],
                0,
              ),
              "Mass movement",
              ["Mass movement is downslope movement under gravity.", "Recall the term."],
            ),
            q1(
              "geo11a-geo-07",
              "foundation",
              "A waterfall is most likely to form where a river:",
              mcq(
                [
                  "Flows over a band of resistant rock above softer rock",
                  "Enters a wide flat floodplain",
                  "Flows through a sandy desert",
                  "Meets a lake with still water",
                ],
                0,
              ),
              "Flows over a band of resistant rock above softer rock",
              ["Hard rock resists erosion and forms the fall.", "Recall waterfall formation."],
            ),
            q1(
              "geo11a-geo-08",
              "foundation",
              "An oxbow lake is formed when:",
              mcq(
                [
                  "A meander loop is cut off and abandoned by the river",
                  "A glacier melts and leaves a depression",
                  "Waves erode a cave through a headland",
                  "A river deposits sediment at its mouth",
                ],
                0,
              ),
              "A meander loop is cut off and abandoned by the river",
              ["The abandoned meander becomes a lake.", "Recall oxbow formation."],
            ),
            q1(
              "geo11a-geo-09",
              "foundation",
              "Glaciers typically carve valleys that are:",
              mcq(["U-shaped", "V-shaped", "Flat-bottomed with levees", "Canyon-like with sharp ridges"], 0),
              "U-shaped",
              ["Glacial erosion produces U-shaped valleys.", "Recall glacial landforms."],
            ),
            q1(
              "geo11a-geo-10",
              "foundation",
              "A stack is a coastal landform formed by:",
              mcq(
                [
                  "Wave erosion of an arch until only a pillar remains",
                  "River deposition of gravel bars",
                  "Glacial deposition of moraine",
                  "Wind deposition of sand",
                ],
                0,
              ),
              "Wave erosion of an arch until only a pillar remains",
              ["Stacks are isolated pillars left by wave erosion.", "Recall coastal landforms."],
            ),
            q1(
              "geo11a-geo-11",
              "standard",
              "Distinguish between weathering and erosion.",
              text([
                "weathering breaks down rock in situ while erosion removes and transports the weathered material",
                "weathering is in situ breakdown; erosion is removal and transport",
              ]),
              "Weathering breaks down rock in situ; erosion removes and transports material",
              [
                "Weathering happens where the rock is.",
                "Erosion moves the broken material away.",
              ],
            ),
            q1(
              "geo11a-geo-12",
              "standard",
              "Explain how freeze-thaw (frost) weathering works.",
              text([
                "water enters cracks in rock, freezes and expands, widening the cracks until the rock splits",
                "frozen water expands and pries rock apart",
              ]),
              "Water in cracks freezes, expands and splits the rock",
              ["Water expands when it freezes.", "Explain the mechanism."],
            ),
            bq({
              key: "geo11a-geo-13",
              difficulty: "standard",
              prompt: "Explain the formation of a waterfall in four stages.",
              answer: text([
                "river flows over resistant rock over softer rock; soft rock erodes faster creating a step; the edge undercuts; the hard rock collapses leaving a waterfall",
                "resistant rock cap over soft rock erodes to form a waterfall",
              ]),
              finalAnswer:
                "A waterfall forms when a river flows over resistant rock above softer rock that erodes faster",
              steps: [
                ["Identify rock contrast", "Resistant rock overlies softer rock.", "M1"],
                ["Explain erosion and collapse", "Soft rock erodes, hard rock collapses upstream.", "A1"],
              ],
              notes: ["Accept any correct sequence of the four stages."],
            }),
            q1(
              "geo11a-geo-14",
              "standard",
              "In a meander, erosion occurs mainly on:",
              mcq(
                ["The outer bank", "The inner bank", "The river bed only", "The floodplain centre"],
                0,
              ),
              "The outer bank",
              ["Fast water erodes the outer bend; slow water deposits inside.", "Recall meander dynamics."],
            ),
            q1(
              "geo11a-geo-15",
              "standard",
              "A cirque is best described as:",
              mcq(
                [
                  "A bowl-shaped hollow carved by a glacier at the head of a valley",
                  "A ridge of deposited moraine",
                  "A river-carved gorge",
                  "A wave-eroded sea cave",
                ],
                0,
              ),
              "A bowl-shaped hollow carved by a glacier at the head of a valley",
              ["Glaciers hollow out cirques.", "Recall glacial erosional landforms."],
            ),
            bq({
              key: "geo11a-geo-16",
              difficulty: "standard",
              prompt: "Explain how a coastal stack is formed from a headland.",
              answer: text([
                "waves erode a cave in the headland; the cave breaks through to form an arch; the arch collapses leaving a stack",
                "cave to arch to stack through wave erosion",
              ]),
              finalAnswer:
                "Wave erosion forms a cave, then an arch, and finally a stack as the arch collapses",
              steps: [
                ["Describe cave formation", "Waves erode a weakness in the headland.", "M1"],
                ["Describe arch and stack", "Cave becomes arch, then collapses to a stack.", "A1"],
              ],
            }),
            q1(
              "geo11a-geo-17",
              "standard",
              "Which of the following conditions most increases the risk of landslides?",
              mcq(
                [
                  "Steep slopes with saturated soil after heavy rain",
                  "Flat land covered with grass",
                  "Dry sandy soil on level ground",
                  "Rocky ground with deep roots",
                ],
                0,
              ),
              "Steep slopes with saturated soil after heavy rain",
              ["Gravity, water and steepness drive mass movement.", "Identify the risk factors."],
            ),
            q1(
              "geo11a-geo-18",
              "standard",
              "Study the table. Which process completes the cell marked ?",
              mcq(
                ["River deposition", "Wave erosion", "Glacial erosion", "Wind deposition"],
                1,
              ),
              "Wave erosion",
              ["A stack is a wave-eroded coastal landform.", "Match the landform to its agent."],
              table(
                ["Landform", "Formed mainly by"],
                [
                  ["Delta", "River deposition"],
                  ["Stack", "?"],
                  ["Moraine", "Glacial deposition"],
                ],
                "Landform and forming process",
              ),
            ),
            q1(
              "geo11a-geo-19",
              "standard",
              "Rivers deposit the finest sediment where they:",
              mcq(
                ["Slow down, such as at the mouth or in floodplains",
                  "Flow fastest over rapids",
                  "Erode steep gorges",
                  "Meet resistant rock bands"],
                0,
              ),
              "Slow down, such as at the mouth or in floodplains",
              ["Deposition occurs where energy falls.", "Recall deposition."],
            ),
            bq({
              key: "geo11a-geo-20",
              difficulty: "advanced",
              prompt: "Compare a river valley with a glacial valley.",
              answer: text([
                "river valleys are V-shaped with a winding channel; glacial valleys are U-shaped, straighter and often have truncated spurs",
                "V-shaped river valley vs U-shaped glacial valley",
              ]),
              finalAnswer:
                "River valleys are V-shaped and winding; glacial valleys are U-shaped and straighter",
              steps: [
                ["Describe river valley", "V-shaped, meandering channel.", "M1"],
                ["Describe glacial valley", "U-shaped, straighter, truncated spurs.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-geo-21",
              difficulty: "advanced",
              prompt: "Explain how wave action forms a wave-cut platform.",
              answer: text([
                "waves erode the cliff base creating a notch; the cliff collapses; repeated erosion leaves a flat rock platform at sea level",
                "wave erosion undercuts the cliff leaving a flat platform",
              ]),
              finalAnswer:
                "Waves undercut the cliff, it collapses, and erosion leaves a flat platform",
              steps: [
                ["Explain undercutting", "Waves erode the cliff base forming a notch.", "M1"],
                ["Explain collapse and platform", "Cliff collapses; platform is left at sea level.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-geo-22",
              difficulty: "advanced",
              prompt: "Analyse why deforestation increases the risk of landslides on steep slopes.",
              answer: text([
                "tree roots bind soil and absorb water; removing trees leaves soil loose and saturated, so gravity can move it downhill",
                "roots hold soil; deforestation leaves soil loose and wet",
              ]),
              finalAnswer:
                "Deforestation removes root binding, leaving saturated soil prone to sliding",
              steps: [
                ["Explain root role", "Roots bind soil and take up water.", "M1"],
                ["Link to landslide risk", "Bare saturated soil slides easily.", "A1"],
              ],
            }),
            q1(
              "geo11a-geo-23",
              "advanced",
              "Which sequence correctly shows the development of a river valley landform?",
              mcq(
                [
                  "Weathering → erosion → deposition → new landforms",
                  "Deposition → weathering → erosion → uplift",
                  "Erosion → deposition → weathering → sedimentation",
                  "Uplift → deposition → weathering → erosion",
                ],
                0,
              ),
              "Weathering → erosion → deposition → new landforms",
              ["Rock breaks down, is eroded, then deposited.", "Order the geomorphic cycle."],
            ),
            bq({
              key: "geo11a-geo-24",
              difficulty: "advanced",
              prompt: "Explain how a waterfall retreats upstream over time.",
              answer: text([
                "the softer rock below the falls erodes faster, undercutting the hard cap; the unsupported rock collapses and the fall moves upstream",
                "undercutting and collapse make the waterfall migrate upstream",
              ]),
              finalAnswer:
                "Undercutting of the resistant cap causes collapses that move the fall upstream",
              steps: [
                ["Identify undercutting", "Soft rock below erodes faster.", "M1"],
                ["Explain retreat", "Cap collapses; waterfall moves upstream.", "A1"],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "climate-systems-and-kenyan-weather",
          title: "Climate systems and Kenyan weather",
          summary:
            "Explain global atmospheric circulation, monsoons, ENSO and how they produce Kenya's climate and rainfall patterns.",
          lesson: {
            objectives: [
              "Explain the distribution of insolation and atmospheric pressure belts",
              "Describe how wind systems, the ITCZ and monsoons produce rainfall",
              "Relate global systems such as ENSO to Kenyan climate",
            ],
            explanation: [
              "Insolation is solar radiation reaching the Earth's surface. The equator receives the most direct insolation because the sun's rays strike it almost vertically, making it warm; the poles receive slanted rays and are cold. This uneven heating creates pressure differences and global wind systems.",
              "Atmospheric pressure belts alternate high and low pressure from the equator to the poles. The Inter-Tropical Convergence Zone (ITCZ) is a low-pressure belt near the equator where trade winds converge, causing heavy convectional rainfall. It migrates north and south with the seasons, bringing rain to the tropics.",
              "Kenya lies near the equator and experiences two rainy seasons as the ITCZ moves: the long rains (March to May) and the short rains (October to December). The long rains are generally more reliable. Monsoons are seasonal wind reversals — the Somali monsoon brings dry northeasterly winds in January-February, while southeasterly winds bring moisture in other months.",
              "ENSO (El Niño Southern Oscillation) is a periodic change in Pacific Ocean temperatures and air pressure. El Niño events often bring heavy rains and floods to Kenya, while La Niña brings drought. Orographic rainfall occurs where moist winds are forced up mountains — the Aberdares, Mt Kenya and the Ethiopian highlands receive enhanced rainfall on their windward slopes.",
              "Temperature in Kenya decreases with altitude at about 0.6°C per 100 m (6°C per kilometre). Coastal areas are hot and humid; the highlands are cooler; ASALs are hot with large day-night temperature ranges because of low humidity and few clouds.",
            ],
            keyFacts: [
              {
                title: "Insolation",
                statement: "Solar radiation reaching the Earth's surface.",
              },
              {
                title: "ITCZ",
                statement:
                  "Low-pressure belt near the equator where winds converge and rain forms.",
              },
              {
                title: "Monsoon",
                statement: "Seasonal reversal of wind direction.",
              },
              {
                title: "Long rains",
                statement: "Kenya's main rainy season, March to May.",
              },
              {
                title: "Lapse rate",
                statement: "Temperature falls about 0.6°C per 100 m of altitude.",
              },
            ],
            workedExample: {
              problem:
                "A town at sea level has a temperature of 26°C. Calculate the temperature at 1,500 m using a lapse rate of 0.6°C per 100 m.",
              steps: [
                "Temperature drop = 1500/100 × 0.6 = 9°C.",
                "Temperature at 1500 m = 26 − 9 = 17°C.",
              ],
              answer: "17°C",
            },
            commonMistakes: [
              "Thinking the equator is cold because it is far from the sun — it is close to the sun but receives direct rays",
              "Confusing the long rains (March-May) with the short rains (October-December)",
              "Ignoring that El Niño usually brings heavy rains, not drought, to Kenya",
            ],
            realLifeLink:
              "Kenya's tea and coffee grow best in the highlands where orographic rainfall on the Aberdares and Mt Kenya slopes provides reliable moisture.",
            diagrams: [climateZonesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Insolation",
              statement: "Solar radiation reaching the Earth's surface.",
            },
            {
              kind: "principle",
              title: "Uneven heating",
              statement:
                "The equator is warmest because it receives the most direct insolation.",
            },
            {
              kind: "definition",
              title: "ITCZ",
              statement:
                "Convergence zone of trade winds near the equator causing rainfall.",
            },
          ],
          questions: [
            q1(
              "geo11a-cli-01",
              "foundation",
              "Insolation refers to:",
              mcq(
                [
                  "Solar radiation reaching the Earth's surface",
                  "Heat trapped by greenhouse gases",
                  "Wind blowing from high to low pressure",
                  "Rainfall caused by mountains",
                ],
                0,
              ),
              "Solar radiation reaching the Earth's surface",
              ["Insolation is incoming solar energy.", "Recall the term."],
            ),
            q1(
              "geo11a-cli-02",
              "foundation",
              "The equator receives the most insolation because:",
              mcq(
                [
                  "The sun's rays strike it almost vertically",
                  "It is closest to the sun",
                  "It has the longest days",
                  "It is covered by clouds",
                ],
                0,
              ),
              "The sun's rays strike it almost vertically",
              ["Direct rays concentrate energy.", "Explain the geometry."],
            ),
            q1(
              "geo11a-cli-03",
              "foundation",
              "The ITCZ is:",
              mcq(
                [
                  "A low-pressure belt near the equator where winds converge",
                  "A high-pressure belt over the poles",
                  "A cold ocean current",
                  "A type of desert wind",
                ],
                0,
              ),
              "A low-pressure belt near the equator where winds converge",
              ["ITCZ = Inter-Tropical Convergence Zone.", "Recall the definition."],
            ),
            q1(
              "geo11a-cli-04",
              "foundation",
              "A monsoon is best described as:",
              mcq(
                [
                  "A seasonal reversal of wind direction",
                  "A constant wind blowing all year",
                  "A type of cloud formation",
                  "A sudden change in temperature",
                ],
                0,
              ),
              "A seasonal reversal of wind direction",
              ["Monsoons reverse with the seasons.", "Recall the definition."],
            ),
            q1(
              "geo11a-cli-05",
              "foundation",
              "ENSO stands for:",
              mcq(
                [
                  "El Niño Southern Oscillation",
                  "Equatorial Navigation System Operation",
                  "East African Seasonal Outlook",
                  "Environmental Noise and Signal Output",
                ],
                0,
              ),
              "El Niño Southern Oscillation",
              ["ENSO is the Pacific climate cycle.", "Recall the acronym."],
            ),
            q1(
              "geo11a-cli-06",
              "foundation",
              "Kenya's long rains occur mainly during:",
              mcq(
                ["March to May", "June to August", "October to December", "January to February"],
                0,
              ),
              "March to May",
              ["Long rains = March-May.", "Recall the seasons."],
            ),
            q1(
              "geo11a-cli-07",
              "foundation",
              "Kenya's short rains occur mainly during:",
              mcq(
                ["October to December", "March to May", "June to August", "January to February"],
                0,
              ),
              "October to December",
              ["Short rains = October-December.", "Recall the seasons."],
            ),
            q1(
              "geo11a-cli-08",
              "foundation",
              "Kenya is commonly divided into how many climatic zones?",
              mcq(
                ["Three: equatorial, tropical and arid/semi-arid", "Two: wet and dry", "Four: coastal, highland, savannah and desert", "Five: matching the continents"],
                0,
              ),
              "Three: equatorial, tropical and arid/semi-arid",
              ["Kenya has three main climatic zones.", "Recall the zonation."],
            ),
            q1(
              "geo11a-cli-09",
              "foundation",
              "As altitude increases in Kenya, temperature generally:",
              mcq(["Decreases", "Increases", "Stays the same", "Varies randomly"], 0),
              "Decreases",
              ["Temperature falls with altitude.", "Recall the lapse rate."],
            ),
            q1(
              "geo11a-cli-10",
              "foundation",
              "Near the equator, heavy daily rainfall is mainly caused by:",
              mcq(
                [
                  "Convectional uplift of warm moist air",
                  "Cold fronts from the poles",
                  "Mountain barriers only",
                  "Desert winds",
                ],
                0,
              ),
              "Convectional uplift of warm moist air",
              ["Warm air rises and condenses near the equator.", "Identify the rainfall mechanism."],
            ),
            q1(
              "geo11a-cli-11",
              "standard",
              "Explain the pressure belt pattern from the equator to the poles.",
              text([
                "low pressure at the equator (ITCZ), high pressure at about 30 degrees, low pressure at about 60 degrees and high pressure at the poles",
                "alternating low and high pressure belts with the ITCZ at the equator",
              ]),
              "Low pressure at equator, alternating high and low belts to the poles",
              ["Pressure belts alternate low-high.", "Describe the global pattern."],
            ),
            q1(
              "geo11a-cli-12",
              "standard",
              "Explain why Kenya experiences two rainy seasons.",
              text([
                "the ITCZ migrates north and south with the seasons, passing over Kenya twice and bringing rain each time",
                "ITCZ migration gives two rainy seasons",
              ]),
              "The ITCZ moves north and south, crossing Kenya twice each year",
              ["ITCZ movement drives the seasons.", "Link ITCZ to rainfall."],
            ),
            q1(
              "geo11a-cli-13",
              "standard",
              "Describe how the Somali monsoon affects Kenya.",
              text([
                "in January-February dry northeasterly winds blow from the Somali coast bringing dry conditions; in other months southeasterly winds bring moisture",
                "dry NE winds in Jan-Feb, moist SE winds at other times",
              ]),
              "Dry northeasterly winds in January-February and moist southeasterly winds at other times",
              ["Monsoon winds reverse seasonally.", "Describe the Somali monsoon."],
            ),
            q1(
              "geo11a-cli-14",
              "standard",
              "What is the usual effect of El Niño on Kenya's rainfall?",
              mcq(
                [
                  "Heavy rains and floods",
                  "Severe drought",
                  "No change at all",
                  "Only stronger winds",
                ],
                0,
              ),
              "Heavy rains and floods",
              ["El Niño warms the western Pacific and brings rain to Kenya.", "Recall ENSO effects."],
            ),
            q1(
              "geo11a-cli-15",
              "standard",
              "Explain orographic rainfall using an example from Kenya.",
              text([
                "moist winds are forced up mountains such as the Aberdares or Mt Kenya, cool and release rain on windward slopes",
                "mountains force moist air up, causing rain on windward slopes",
              ]),
              "Moist winds forced up mountains like the Aberdares release rain on windward slopes",
              ["Relief causes orographic rain.", "Explain with an example."],
            ),
            q1(
              "geo11a-cli-16",
              "standard",
              "Which factors influence temperature in Kenya?",
              text([
                "altitude, distance from the sea, latitude and cloud cover",
                "altitude and distance from the sea mainly",
              ]),
              "Altitude, distance from the sea, latitude and cloud cover",
              ["Several factors control temperature.", "List the main ones."],
            ),
            q1(
              "geo11a-cli-17",
              "standard",
              "The equatorial (tropical humid) climate zone in Kenya is characterised by:",
              mcq(
                [
                  "High rainfall and warm temperatures all year",
                  "Very low rainfall and high temperatures",
                  "Cold winters and snow",
                  "Only one short rainy season",
                ],
                0,
              ),
              "High rainfall and warm temperatures all year",
              ["Equatorial zones are hot and wet.", "Recall climate zone features."],
            ),
            bq({
              key: "geo11a-cli-18",
              difficulty: "advanced",
              prompt: "Compare Kenya's long rains and short rains.",
              answer: text([
                "long rains (March-May) are heavier and more reliable; short rains (October-December) are lighter and less reliable",
                "long rains heavier and more reliable than short rains",
              ]),
              finalAnswer:
                "Long rains (March-May) are heavier and more reliable; short rains (Oct-Dec) are lighter",
              steps: [
                ["State timing", "Long: Mar-May; short: Oct-Dec.", "M1"],
                ["Compare reliability", "Long rains are heavier and more reliable.", "A1"],
              ],
            }),
            q1(
              "geo11a-cli-19",
              "standard",
              "Coastal Kenya is generally hotter and more humid than inland areas mainly because it is:",
              mcq(
                [
                  "Close to the warm Indian Ocean",
                  "Farther from the equator",
                  "At higher altitude",
                  "Affected by cold winds",
                ],
                0,
              ),
              "Close to the warm Indian Ocean",
              ["The ocean moderates coastal climate.", "Link distance to temperature."],
            ),
            q1(
              "geo11a-cli-20",
              "standard",
              "At sea level the temperature is 28°C. Using a lapse rate of 0.6°C per 100 m, calculate the temperature at 2,000 m.",
              num(16, "°C"),
              "16°C",
              ["Drop = 2000/100 × 0.6 = 12°C; 28 − 12 = 16°C.", "Apply the lapse rate."],
            ),
            bq({
              key: "geo11a-cli-21",
              difficulty: "advanced",
              prompt: "Explain the El Niño–Southern Oscillation cycle and its global effects.",
              answer: text([
                "normally trade winds push warm water west in the Pacific; during El Niño the winds weaken, warm water moves east, changing rainfall patterns worldwide including floods in Kenya",
                "weakened trades move warm water east, altering global rainfall",
              ]),
              finalAnswer:
                "El Niño is the periodic eastward shift of warm Pacific water that disrupts global rainfall patterns",
              steps: [
                ["Describe normal state", "Trade winds hold warm water in the west.", "M1"],
                ["Describe El Niño", "Weakened winds move warm water east, changing climate.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-cli-22",
              difficulty: "advanced",
              prompt: "Analyse how climate change may affect agriculture in Kenya.",
              answer: text([
                "rising temperatures and erratic rainfall can reduce crop yields, shift growing zones and increase droughts and floods, threatening food security",
                "erratic rainfall and higher temperatures threaten yields and food security",
              ]),
              finalAnswer:
                "Climate change causes erratic rainfall and higher temperatures that threaten Kenyan agriculture",
              steps: [
                ["Identify climate changes", "More droughts, floods and heat.", "M1"],
                ["Link to agriculture", "Lower yields and food insecurity.", "A1"],
              ],
            }),
            q1(
              "geo11a-cli-23",
              "advanced",
              "Which is the best explanation for heavier rainfall on the windward side of the Aberdares than the lee side?",
              mcq(
                [
                  "Orographic uplift forces moist air to rise and condense",
                  "The lee side receives more insolation",
                  "Deserts always receive less rain",
                  "The ITCZ only affects lowlands",
                ],
                0,
              ),
              "Orographic uplift forces moist air to rise and condense",
              ["Mountains enhance rainfall on windward slopes.", "Identify the mechanism."],
            ),
            bq({
              key: "geo11a-cli-24",
              difficulty: "advanced",
              prompt: "Explain how global atmospheric circulation influences rainfall in Kenya.",
              answer: text([
                "the ITCZ and seasonal migration of pressure belts and winds bring moist air over Kenya twice a year, producing the long and short rains",
                "ITCZ and migrating wind belts produce the two rainy seasons",
              ]),
              finalAnswer:
                "Global circulation via the ITCZ and migrating winds produces Kenya's two rainy seasons",
              steps: [
                ["Link circulation to Kenya", "ITCZ and winds move over Kenya seasonally.", "M1"],
                ["Link to rainfall", "Two rainy seasons result.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "biogeography-and-ecosystems",
      title: "Biogeography and Ecosystems",
      description:
        "Study world biomes, Kenyan vegetation zones, biodiversity and the structure and function of ecosystems.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "biomes-vegetation-and-biodiversity",
          title: "Biomes, vegetation and biodiversity",
          summary:
            "Identify world biomes, Kenyan vegetation zones and the importance of biodiversity.",
          lesson: {
            objectives: [
              "Define a biome and describe the major world biomes",
              "Describe Kenya's vegetation zones from coast to highlands",
              "Explain biodiversity and why it must be conserved",
            ],
            explanation: [
              "A biome is a large regional ecosystem defined by its climate and characteristic vegetation. Major world biomes include tropical rainforest, savannah grassland, desert, temperate grassland and tundra. Each biome supports plants and animals adapted to its temperature and rainfall.",
              "Kenya has several vegetation zones. Along the coast there are mangrove forests and coconut palms that tolerate salt and waterlogging. The equatorial forests of western Kenya receive over 1000 mm of rain and support tall evergreen trees. Montane forests on Mt Kenya, Mt Elgon and the Aberdares contain bamboo and camphor trees. Savannah grasslands cover the plateau, semi-arid bushland covers the ASALs and arid desert vegetation covers the driest north.",
              "Biodiversity is the variety of living organisms in an area, including species, genetic and ecosystem diversity. Kenya is rich in biodiversity — it has endemic species such as the reticulated giraffe, the Sokoke scops owl and De Brazza's monkey. National parks and reserves such as Masai Mara, Amboseli and Tsavo protect these ecosystems.",
              "Biodiversity supports ecosystem services: forests regulate water and climate, pollinators help crops, and wildlife drives tourism. Loss of biodiversity through deforestation, poaching and habitat destruction reduces these benefits and threatens food security and livelihoods.",
            ],
            keyFacts: [
              {
                title: "Biome",
                statement:
                  "Large regional ecosystem defined by climate and vegetation.",
              },
              {
                title: "Tropical rainforest",
                statement: "Hot, wet biome with tall evergreen trees.",
              },
              {
                title: "Savannah",
                statement: "Warm grassland with wet and dry seasons and scattered trees.",
              },
              {
                title: "Biodiversity",
                statement: "Variety of living organisms in an area.",
              },
              {
                title: "Endemic species",
                statement: "Species found naturally only in one area.",
              },
            ],
            workedExample: {
              problem:
                "A region has 1200 mm rainfall, warm temperatures all year and tall evergreen trees. Identify the biome.",
              steps: [
                "High rainfall and warm temperatures indicate a wet tropical climate.",
                "Tall evergreen trees indicate tropical rainforest.",
              ],
              answer: "Tropical rainforest",
            },
            commonMistakes: [
              "Thinking all forests are rainforests — montane forests are different",
              "Confusing savannah (grassland with scattered trees) with woodland",
              "Ignoring that biodiversity includes species, genes and ecosystems",
            ],
            realLifeLink:
              "Kenya's Masai Mara and Amboseli parks protect savannah biodiversity, drawing tourists and supporting local communities through conservancies.",
            diagrams: [biomeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Biome",
              statement:
                "Large regional ecosystem defined by climate and vegetation.",
            },
            {
              kind: "definition",
              title: "Biodiversity",
              statement:
                "Variety of species, genes and ecosystems in an area.",
            },
            {
              kind: "principle",
              title: "Climate controls vegetation",
              statement:
                "Rainfall and temperature determine which biome occurs in an area.",
            },
          ],
          questions: [
            q1(
              "geo11a-bio-01",
              "foundation",
              "A biome is best defined as:",
              mcq(
                [
                  "A large regional ecosystem defined by climate and vegetation",
                  "A small garden with flowers",
                  "A type of soil",
                  "A national park boundary",
                ],
                0,
              ),
              "A large regional ecosystem defined by climate and vegetation",
              ["Biomes are large climate-controlled ecosystems.", "Recall the definition."],
            ),
            q1(
              "geo11a-bio-02",
              "foundation",
              "Tropical rainforest requires:",
              mcq(
                [
                  "High rainfall and warm temperatures all year",
                  "Cold winters and snow",
                  "Very low rainfall",
                  "Strong winds and dust",
                ],
                0,
              ),
              "High rainfall and warm temperatures all year",
              ["Rainforest needs heat and moisture.", "Recall biome requirements."],
            ),
            q1(
              "geo11a-bio-03",
              "foundation",
              "The characteristic vegetation of savannah is:",
              mcq(
                [
                  "Tall grasses with scattered trees",
                  "Dense evergreen forest",
                  "Only cacti and succulents",
                  "Mosses and lichens",
                ],
                0,
              ),
              "Tall grasses with scattered trees",
              ["Savannah is grassland with scattered trees.", "Recall savannah vegetation."],
            ),
            q1(
              "geo11a-bio-04",
              "foundation",
              "Desert biomes are characterised by:",
              mcq(
                [
                  "Very low rainfall and drought-resistant plants",
                  "Heavy rainfall all year",
                  "Tall dense forests",
                  "Permanent snow cover",
                ],
                0,
              ),
              "Very low rainfall and drought-resistant plants",
              ["Deserts are dry with adapted plants.", "Recall desert features."],
            ),
            q1(
              "geo11a-bio-05",
              "foundation",
              "Kenya is commonly divided into how many main vegetation zones?",
              mcq(["Six", "Two", "Three", "Ten"], 0),
              "Six",
              ["Kenya has about six vegetation zones.", "Recall the zonation."],
            ),
            q1(
              "geo11a-bio-06",
              "foundation",
              "Montane forests in Kenya are found mainly:",
              mcq(
                [
                  "On high mountains such as Mt Kenya and the Aberdares",
                  "Along the Indian Ocean coast",
                  "In the dry northern plains",
                  "In city centres",
                ],
                0,
              ),
              "On high mountains such as Mt Kenya and the Aberdares",
              ["Montane means mountain.", "Locate montane forests."],
            ),
            q1(
              "geo11a-bio-07",
              "foundation",
              "Mangrove trees along the Kenyan coast are adapted to:",
              mcq(
                [
                  "Salt water and waterlogged soils",
                  "Very cold temperatures",
                  "High mountain slopes",
                  "Arid desert conditions",
                ],
                0,
              ),
              "Salt water and waterlogged soils",
              ["Mangroves tolerate brackish water.", "Recall coastal adaptations."],
            ),
            q1(
              "geo11a-bio-08",
              "foundation",
              "Biodiversity refers to:",
              mcq(
                [
                  "The variety of living organisms in an area",
                  "The number of people in a city",
                  "The depth of a river",
                  "The size of a forest",
                ],
                0,
              ),
              "The variety of living organisms in an area",
              ["Biodiversity = variety of life.", "Recall the definition."],
            ),
            q1(
              "geo11a-bio-09",
              "foundation",
              "An endemic species is one that:",
              mcq(
                [
                  "Is found naturally only in a particular area",
                  "Lives in every country",
                  "Has been brought from abroad",
                  "Is extinct everywhere",
                ],
                0,
              ),
              "Is found naturally only in a particular area",
              ["Endemic = unique to a place.", "Recall the term."],
            ),
            q1(
              "geo11a-bio-10",
              "foundation",
              "The Masai Mara is an example of which biome?",
              mcq(
                ["Savannah grassland", "Tropical rainforest", "Desert", "Tundra"],
                0,
              ),
              "Savannah grassland",
              ["Masai Mara is a savannah park.", "Identify the biome."],
            ),
            q1(
              "geo11a-bio-11",
              "standard",
              "Distinguish between tropical rainforest and savannah.",
              text([
                "rainforest has high rainfall and dense evergreen canopy; savannah has seasonal rainfall and open grassland with scattered trees",
                "rainforest dense and wet; savannah open grassland with scattered trees",
              ]),
              "Rainforest is dense and wet; savannah is open grassland with scattered trees",
              ["Compare rainfall, temperature and vegetation.", "Give the key differences."],
            ),
            q1(
              "geo11a-bio-12",
              "standard",
              "Explain how altitude affects vegetation zones in Kenya.",
              text([
                "as altitude increases temperature falls, so vegetation changes from coastal and equatorial forest to montane forest, then grassland and finally moorland on the highest peaks",
                "vegetation zones change with altitude and temperature",
              ]),
              "Vegetation changes with altitude as temperature falls",
              ["Altitude creates vertical zonation.", "Explain the pattern."],
            ),
            q1(
              "geo11a-bio-13",
              "standard",
              "Why does savannah have scattered trees rather than a closed forest?",
              text([
                "seasonal drought, fire and grazing animals prevent trees from forming a dense canopy",
                "drought, fire and grazing limit tree growth",
              ]),
              "Seasonal drought, fire and grazing prevent dense tree growth",
              ["Several factors keep savannah open.", "Explain the ecology."],
            ),
            q1(
              "geo11a-bio-14",
              "standard",
              "State two adaptations of mangrove trees.",
              text([
                "breathing roots (pneumatophores) to cope with waterlogged soil and salt tolerance",
                "salt tolerance and aerial breathing roots",
              ]),
              "Salt tolerance and breathing roots",
              ["Mangroves handle salt and lack of oxygen.", "List two adaptations."],
            ),
            q1(
              "geo11a-bio-15",
              "standard",
              "Which factors affect the distribution of biodiversity?",
              text([
                "climate, relief, soil and human activities",
                "climate and human activities mainly",
              ]),
              "Climate, relief, soil and human activities",
              ["Many factors shape biodiversity.", "List the main ones."],
            ),
            q1(
              "geo11a-bio-16",
              "standard",
              "Which of the following is a cause of biodiversity loss?",
              mcq(
                [
                  "Deforestation and habitat destruction",
                  "Establishing national parks",
                  "Reforestation programmes",
                  "Community conservation",
                ],
                0,
              ),
              "Deforestation and habitat destruction",
              ["Habitat loss reduces biodiversity.", "Identify the threat."],
            ),
            bq({
              key: "geo11a-bio-17",
              difficulty: "standard",
              prompt: "Distinguish between equatorial forest and montane forest in Kenya.",
              answer: text([
                "equatorial forest is in the lowlands with high rainfall and tall trees; montane forest is on mountains with cooler temperatures and trees like camphor and bamboo",
                "lowland hot forest vs cooler mountain forest",
              ]),
              finalAnswer:
                "Equatorial forest is lowland and hot; montane forest is on mountains and cooler",
              steps: [
                ["Describe equatorial forest", "Lowland, hot, high rainfall.", "M1"],
                ["Describe montane forest", "Mountain, cooler, different species.", "A1"],
              ],
            }),
            q1(
              "geo11a-bio-18",
              "standard",
              "Semi-arid vegetation in Kenya is characterised by:",
              mcq(
                [
                  "Drought-resistant shrubs, acacia trees and grasses",
                  "Tall evergreen rainforest",
                  "Mangrove trees",
                  "Snow and lichens",
                ],
                0,
              ),
              "Drought-resistant shrubs, acacia trees and grasses",
              ["Semi-arid plants tolerate drought.", "Recall ASAL vegetation."],
            ),
            bq({
              key: "geo11a-bio-19",
              difficulty: "advanced",
              prompt: "Describe the coastal (mangrove) vegetation zone of Kenya.",
              answer: text([
                "mangrove forests grow along sheltered creeks and estuaries; they tolerate salt water and have breathing roots; they protect the coast and nurseries for fish",
                "mangroves line the coast, tolerate salt and protect shorelines",
              ]),
              finalAnswer:
                "Mangrove forests line sheltered coasts, tolerate salt and protect the shoreline",
              steps: [
                ["Locate the zone", "Sheltered coasts and estuaries.", "M1"],
                ["Describe features", "Salt tolerance, breathing roots, protection.", "A1"],
              ],
            }),
            q1(
              "geo11a-bio-20",
              "standard",
              "Why is biodiversity important to Kenya's economy?",
              text([
                "wildlife tourism and ecosystem services like water regulation and pollination support livelihoods",
                "tourism and ecosystem services",
              ]),
              "Wildlife tourism and ecosystem services support the economy",
              ["Biodiversity has economic value.", "Link biodiversity to economy."],
            ),
            bq({
              key: "geo11a-bio-21",
              difficulty: "advanced",
              prompt: "Analyse how human activities threaten Kenya's biomes.",
              answer: text([
                "deforestation for farming and charcoal, poaching, overgrazing and urban expansion destroy habitats and reduce biodiversity",
                "deforestation, poaching, overgrazing and urban expansion threaten biomes",
              ]),
              finalAnswer:
                "Deforestation, poaching, overgrazing and urban expansion destroy habitats",
              steps: [
                ["Identify threats", "Deforestation, poaching, overgrazing.", "M1"],
                ["Explain impact", "Habitat loss reduces biodiversity.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-bio-22",
              difficulty: "advanced",
              prompt: "Evaluate the role of national parks and community conservancies in conserving biodiversity.",
              answer: text(
                [
                  "national parks protect habitats and attract tourism but may exclude communities; conservancies involve locals in protection and benefit sharing, supporting both conservation and livelihoods",
                  "parks protect wildlife while conservancies involve communities",
                ],
              ),
              finalAnswer:
                "Parks protect habitats; conservancies involve communities for sustainable conservation",
              steps: [
                ["Evaluate national parks", "Protect wildlife but may exclude people.", "M1"],
                ["Evaluate conservancies", "Community involvement and benefit sharing.", "A1"],
              ],
            }),
            q1(
              "geo11a-bio-23",
              "advanced",
              "Study the table. Which vegetation zone is found at the highest altitude?",
              mcq(
                ["Montane forest and moorland", "Mangrove forest", "Equatorial forest", "Savannah grassland"],
                0,
              ),
              "Montane forest and moorland",
              ["Highest altitude = coolest zone.", "Match zone to altitude."],
            ),
            bq({
              key: "geo11a-bio-24",
              difficulty: "advanced",
              prompt: "Explain how Kenya's varied relief creates diverse vegetation zones.",
              answer: text([
                "coast, lowland forests, plateau grasslands, highlands and mountains each have different temperatures and rainfall, producing distinct vegetation zones",
                "relief creates varied climates and hence vegetation zones",
              ]),
              finalAnswer:
                "Varied relief produces varied climates, which create diverse vegetation zones",
              steps: [
                ["Link relief to climate", "Altitude and position change temperature and rain.", "M1"],
                ["Link climate to vegetation", "Different climates support different zones.", "A1"],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "ecosystems-soils-and-natural-resources",
          title: "Ecosystems, soils and natural resources",
          summary:
            "Describe ecosystem structure, nutrient cycling, soil formation and the sustainable use of natural resources.",
          lesson: {
            objectives: [
              "Describe the components and function of an ecosystem",
              "Explain soil formation, horizons and soil types in Kenya",
              "Discuss sustainable use of natural resources",
            ],
            explanation: [
              "An ecosystem is a community of living organisms interacting with their physical environment. It has biotic components (producers, consumers, decomposers) and abiotic components (sunlight, water, air, soil, temperature). Energy flows through food chains and food webs, while nutrients cycle between organisms and the environment.",
              "In a food chain, energy passes from producers (plants) to primary consumers (herbivores) to secondary consumers (carnivores). Only about 10% of energy is transferred to the next level; most is lost as heat. Decomposers such as bacteria and fungi break down dead matter and return nutrients to the soil, completing the nutrient cycle.",
              "Soil forms from the weathering of parent rock combined with organic matter, climate, organisms, relief and time. A typical soil profile has horizons: topsoil (A horizon) rich in humus, subsoil (B horizon) with leached minerals, parent material (C horizon) and bedrock (R horizon). Kenya has varied soils: black cotton (vertisols) in the Rift Valley, red soils in the highlands, sandy soils along the coast, alluvial soils in floodplains and volcanic soils on Mt Kenya and Mt Elgon.",
              "Natural resources are classified as renewable (those that can be replaced, such as forests, water and soil when managed) or non-renewable (those that cannot be replaced, such as minerals and fossil fuels). Sustainable use means meeting present needs without compromising future generations. Overexploitation of resources leads to deforestation, soil erosion, desertification and resource depletion.",
            ],
            keyFacts: [
              {
                title: "Ecosystem",
                statement:
                  "Community of organisms interacting with their physical environment.",
              },
              {
                title: "Food chain",
                statement:
                  "Sequence of organisms through which energy flows.",
              },
              {
                title: "Decomposers",
                statement:
                  "Organisms that break down dead matter and recycle nutrients.",
              },
              {
                title: "Soil horizons",
                statement: "Topsoil (A), subsoil (B), parent material (C), bedrock (R).",
              },
              {
                title: "Sustainable use",
                statement:
                  "Meeting present needs without compromising future generations.",
              },
            ],
            workedExample: {
              problem:
                "A grassland has 10,000 kJ of energy in producers. Estimate the energy reaching secondary consumers.",
              steps: [
                "Primary consumers get 10%: 10,000 × 0.1 = 1,000 kJ.",
                "Secondary consumers get 10% of that: 1,000 × 0.1 = 100 kJ.",
              ],
              answer: "100 kJ",
            },
            commonMistakes: [
              "Thinking all energy in a food chain reaches the top predator — only 10% is transferred",
              "Confusing renewable resources (forests) with non-renewable (minerals)",
              "Ignoring that soil is a renewable resource only if managed sustainably",
            ],
            realLifeLink:
              "Kenya's tea and coffee estates use contour ploughing, terracing and agroforestry to conserve soil on steep highland slopes.",
            diagrams: [soilTable, nutrientRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Ecosystem",
              statement:
                "Community of organisms interacting with their abiotic environment.",
            },
            {
              kind: "principle",
              title: "Energy flow",
              statement:
                "Only about 10% of energy transfers from one trophic level to the next.",
            },
            {
              kind: "definition",
              title: "Sustainable use",
              statement:
                "Using resources to meet present needs without harming future generations.",
            },
          ],
          questions: [
            q1(
              "geo11a-eco-01",
              "foundation",
              "An ecosystem is best defined as:",
              mcq(
                [
                  "A community of organisms interacting with their physical environment",
                  "Only the animals in a forest",
                  "A type of soil",
                  "A national park boundary",
                ],
                0,
              ),
              "A community of organisms interacting with their physical environment",
              ["Ecosystem includes living and non-living parts.", "Recall the definition."],
            ),
            q1(
              "geo11a-eco-02",
              "foundation",
              "Which of the following is an abiotic component of an ecosystem?",
              mcq(
                ["Sunlight", "Grass", "Bacteria", "Trees"],
                0,
              ),
              "Sunlight",
              ["Abiotic = non-living.", "Identify the non-living component."],
            ),
            q1(
              "geo11a-eco-03",
              "foundation",
              "A food chain is:",
              mcq(
                [
                  "A sequence of organisms through which energy flows",
                  "A web of all roads in a town",
                  "A chain of mountains",
                  "A type of soil profile",
                ],
                0,
              ),
              "A sequence of organisms through which energy flows",
              ["Food chains show energy transfer.", "Recall the definition."],
            ),
            q1(
              "geo11a-eco-04",
              "foundation",
              "Producers in an ecosystem are mainly:",
              mcq(["Plants", "Carnivores", "Decomposers", "Scavengers"], 0),
              "Plants",
              ["Plants produce their own food.", "Identify producers."],
            ),
            q1(
              "geo11a-eco-05",
              "foundation",
              "Decomposers such as bacteria and fungi:",
              mcq(
                [
                  "Break down dead matter and recycle nutrients",
                  "Produce their own food",
                  "Hunt other animals",
                  "Only live in water",
                ],
                0,
              ),
              "Break down dead matter and recycle nutrients",
              ["Decomposers recycle nutrients.", "Recall their role."],
            ),
            q1(
              "geo11a-eco-06",
              "foundation",
              "Soil formation depends on all of the following EXCEPT:",
              mcq(
                ["The colour of buildings nearby", "Parent rock", "Climate", "Organisms"],
                0,
              ),
              "The colour of buildings nearby",
              ["Soil forms from rock, climate, organisms and time.", "Identify the irrelevant factor."],
            ),
            q1(
              "geo11a-eco-07",
              "foundation",
              "Humus is:",
              mcq(
                [
                  "Decomposed organic matter that enriches soil",
                  "A type of rock",
                  "A mineral in water",
                  "A type of grass",
                ],
                0,
              ),
              "Decomposed organic matter that enriches soil",
              ["Humus is organic matter in soil.", "Recall the term."],
            ),
            q1(
              "geo11a-eco-08",
              "foundation",
              "Which of the following is a renewable resource?",
              mcq(
                ["Forest", "Gold ore", "Petroleum", "Limestone"],
                0,
              ),
              "Forest",
              ["Forests can be replaced if managed.", "Identify renewable."],
            ),
            q1(
              "geo11a-eco-09",
              "foundation",
              "Which of the following is a non-renewable resource?",
              mcq(
                ["Petroleum", "Water", "Trees", "Fish stocks"],
                0,
              ),
              "Petroleum",
              ["Fossil fuels cannot be replaced.", "Identify non-renewable."],
            ),
            q1(
              "geo11a-eco-10",
              "foundation",
              "In a soil profile, the topsoil (A horizon) is characterised by:",
              mcq(
                ["High humus content and plant roots",
                  "Solid unweathered rock",
                  "Only clay minerals",
                  "Waterlogged gravel"],
                0,
              ),
              "High humus content and plant roots",
              ["Topsoil is the fertile upper layer.", "Recall soil horizons."],
            ),
            q1(
              "geo11a-eco-11",
              "standard",
              "Distinguish between a food chain and a food web.",
              text([
                "a food chain is a single linear sequence of energy transfer; a food web is a network of interconnected food chains",
                "food chain is linear; food web is interconnected chains",
              ]),
              "Food chain is linear; food web is a network of chains",
              ["Chain = one path; web = many paths.", "Contrast the two."],
            ),
            q1(
              "geo11a-eco-12",
              "standard",
              "According to the 10% rule, if producers have 20,000 kJ of energy, the primary consumers receive approximately:",
              num(2000, "kJ"),
              "2000 kJ",
              ["10% of 20,000 = 2,000 kJ.", "Apply the 10% rule."],
            ),
            q1(
              "geo11a-eco-13",
              "standard",
              "Explain the horizons of a soil profile.",
              text([
                "topsoil (A) has humus and roots; subsoil (B) has leached minerals; parent material (C) is weathered rock; bedrock (R) is solid rock",
                "A topsoil, B subsoil, C parent material, R bedrock",
              ]),
              "Topsoil, subsoil, parent material and bedrock horizons",
              ["Each horizon has distinct contents.", "Describe the layers."],
            ),
            q1(
              "geo11a-eco-14",
              "standard",
              "Black cotton soils (vertisols) in Kenya's Rift Valley are known for:",
              mcq(
                [
                  "High clay content and cracking in dry seasons",
                  "Being sandy and infertile",
                  "Being found only in forests",
                  "Being volcanic ash only",
                ],
                0,
              ),
              "High clay content and cracking in dry seasons",
              ["Vertisols are heavy clay soils.", "Recall Kenyan soil types."],
            ),
            q1(
              "geo11a-eco-15",
              "standard",
              "Which of the following is a cause of soil erosion?",
              mcq(
                [
                  "Removing vegetation cover on slopes",
                  "Planting grass on bare land",
                  "Building terraces",
                  "Applying mulch",
                ],
                0,
              ),
              "Removing vegetation cover on slopes",
              ["Bare soil is easily eroded.", "Identify the cause."],
            ),
            q1(
              "geo11a-eco-16",
              "standard",
              "Which of the following is a soil conservation method?",
              mcq(
                ["Contour ploughing", "Slash-and-burn clearing", "Overgrazing", "Monoculture"],
                0,
              ),
              "Contour ploughing",
              ["Contour ploughing reduces runoff erosion.", "Identify conservation practice."],
            ),
            q1(
              "geo11a-eco-17",
              "standard",
              "Nutrient cycling in an ecosystem involves:",
              text([
                "nutrients moving between producers, consumers, decomposers and the soil",
                "nutrients cycling between organisms and environment",
              ]),
              "Nutrients move between organisms and the environment",
              ["Nutrients are recycled, not lost.", "Explain the cycle."],
            ),
            q1(
              "geo11a-eco-18",
              "standard",
              "Sustainable use of resources means:",
              text([
                "using resources to meet present needs without compromising future generations",
                "using all resources as fast as possible",
                "only using renewable resources",
                "never using any resources",
              ]),
              "Using resources now without harming future generations",
              ["Sustainable = long-term balance.", "Recall the definition."],
            ),
            q1(
              "geo11a-eco-19",
              "advanced",
              "Overexploitation of natural resources can lead to:",
              text([
                "deforestation, soil exhaustion and resource depletion",
                "increased biodiversity only",
                "better soil fertility",
                "more rainfall",
              ]),
              "Deforestation, soil exhaustion and resource depletion",
              ["Overuse depletes resources.", "List consequences."],
            ),
            q1(
              "geo11a-eco-20",
              "standard",
              "Desertification is:",
              text([
                "the process by which fertile land becomes desert due to drought, deforestation and overgrazing",
                "the spreading of deserts",
              ]),
              "Fertile land turning into desert",
              ["Desertification degrades land.", "Recall the term."],
            ),
            bq({
              key: "geo11a-eco-21",
              difficulty: "advanced",
              prompt: "Analyse why energy pyramids are always upright (broad at base, narrow at top).",
              answer: text([
                "only 10% of energy passes to each level; the rest is lost as heat, so each higher level supports fewer organisms",
                "energy loss at each level makes the pyramid narrow at top",
              ]),
              finalAnswer:
                "Energy loss at each trophic level makes the pyramid narrow at the top",
              steps: [
                ["State 10% rule", "Only 10% energy transfers upward.", "M1"],
                ["Explain shape", "Fewer organisms can be supported at higher levels.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-eco-22",
              difficulty: "advanced",
              prompt: "Evaluate sustainable forest management as a resource strategy in Kenya.",
              answer: text(
                [
                  "sustainable management balances timber extraction with regeneration, community involvement and protection, ensuring forests continue to provide timber, water and tourism",
                  "sustainable management balances use and conservation",
                ],
              ),
              finalAnswer:
                "Sustainable management balances timber use with regeneration and protection",
              steps: [
                ["Identify benefits", "Timber plus ecosystem services.", "M1"],
                ["Identify challenges", "Need for regulation and community involvement.", "A1"],
              ],
            }),
            q1(
              "geo11a-eco-23",
              "advanced",
              "Which sequence shows the correct order of a soil profile from top to bottom?",
              mcq(
                [
                  "Topsoil → subsoil → parent material → bedrock",
                  "Bedrock → parent material → subsoil → topsoil",
                  "Subsoil → topsoil → bedrock → parent material",
                  "Parent material → topsoil → bedrock → subsoil",
                ],
                0,
              ),
              "Topsoil → subsoil → parent material → bedrock",
              ["Soil deepens from surface to bedrock.", "Recall horizon order."],
            ),
            bq({
              key: "geo11a-eco-24",
              difficulty: "advanced",
              prompt: "Explain how deforestation affects an ecosystem.",
              answer: text([
                "trees hold soil and water; removing them causes erosion, loss of habitat, reduced rainfall recycling and declines in biodiversity",
                "deforestation causes erosion, habitat loss and biodiversity decline",
              ]),
              finalAnswer:
                "Deforestation causes soil erosion, habitat loss and reduced biodiversity",
              steps: [
                ["Explain soil impact", "Roots no longer hold soil.", "M1"],
                ["Explain ecosystem impact", "Habitat and biodiversity decline.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "population-urbanisation-and-development",
      title: "Population, Urbanisation and Development",
      description:
        "Analyse population dynamics, urbanisation, development indicators and geospatial technologies.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "population-dynamics-and-demographic-transition",
          title: "Population dynamics and demographic transition",
          summary:
            "Calculate population growth, interpret population pyramids and describe demographic transition in Kenya.",
          lesson: {
            objectives: [
              "Calculate population growth rate, natural increase and dependency ratio",
              "Interpret population pyramids",
              "Describe the stages of demographic transition and Kenya's population policies",
            ],
            explanation: [
              "Population dynamics study how populations change. The population growth rate is calculated as (births + immigrants − deaths − emigrants) divided by total population, expressed as a percentage. Natural increase is births minus deaths. Kenya's population is about 56 million (2022 census) and growing at about 2% per year, one of the highest in the world.",
              "The dependency ratio compares dependents (children under 15 and elderly over 65) to the working-age population (15-64). A high dependency ratio means fewer workers supporting many dependents. Kenya's ratio is high because of its young population.",
              "A population pyramid shows age and sex distribution. An expansive pyramid has a wide base (high birth rate), typical of developing countries like Kenya. A constrictive pyramid has a narrow base (low birth rate), typical of developed countries. The demographic transition model describes the shift from high birth and death rates to low birth and death rates through four stages.",
              "Kenya's high growth is driven by high birth rates and declining death rates due to better healthcare. Government policies include free primary education, family planning programmes and the Kenya National Population Policy. Rapid growth creates pressure on resources, but a large youthful population can become a 'demographic dividend' if jobs are created.",
            ],
            keyFacts: [
              {
                title: "Population growth rate",
                statement:
                  "(Births + immigrants − deaths − emigrants) / total population × 100%.",
              },
              {
                title: "Natural increase",
                statement: "Births minus deaths.",
              },
              {
                title: "Dependency ratio",
                statement: "Dependents / working-age population × 100%.",
              },
              {
                title: "Expansive pyramid",
                statement: "Wide base indicating high birth rate.",
              },
              {
                title: "Demographic transition",
                statement:
                  "Shift from high birth/death rates to low birth/death rates.",
              },
            ],
            workedExample: {
              problem:
                "A country has 50 million people, 1.5 million births, 0.5 million deaths and net migration of zero. Calculate the growth rate.",
              steps: [
                "Natural increase = 1.5m − 0.5m = 1.0m.",
                "Growth rate = 1.0m / 50m × 100 = 2%.",
              ],
              answer: "2%",
            },
            commonMistakes: [
              "Confusing population size with growth rate",
              "Forgetting to include migration in the growth formula",
              "Thinking all pyramids look the same — shape shows development stage",
            ],
            realLifeLink:
              "Kenya's Vision 2030 aims to harness the demographic dividend by creating jobs for its large youth population.",
            diagrams: [pyramidTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Population growth rate",
              statement:
                "(Births + immigrants − deaths − emigrants) / population × 100.",
            },
            {
              kind: "formula",
              title: "Dependency ratio",
              statement: "Dependents / working-age population × 100.",
            },
            {
              kind: "principle",
              title: "Demographic transition",
              statement:
                "Populations shift from high birth/death rates to low rates through stages.",
            },
          ],
          questions: [
            q1(
              "geo11a-pop-01",
              "foundation",
              "Population growth rate is calculated as:",
              text([
                "(births + immigrants − deaths − emigrants) / total population × 100",
                "births minus deaths divided by population",
              ]),
              "(Births + immigrants − deaths − emigrants) / population × 100",
              ["Include all components of change.", "Recall the formula."],
            ),
            q1(
              "geo11a-pop-02",
              "foundation",
              "Birth rate is:",
              mcq(
                [
                  "Number of live births per 1,000 population per year",
                  "Number of deaths per 1,000 population",
                  "Total population divided by area",
                  "Number of migrants per year",
                ],
                0,
              ),
              "Number of live births per 1,000 population per year",
              ["Birth rate is births per 1,000.", "Recall the definition."],
            ),
            q1(
              "geo11a-pop-03",
              "foundation",
              "Death rate is:",
              mcq(
                [
                  "Number of deaths per 1,000 population per year",
                  "Number of births per 1,000 population",
                  "Total population growth",
                  "Number of emigrants",
                ],
                0,
              ),
              "Number of deaths per 1,000 population per year",
              ["Death rate is deaths per 1,000.", "Recall the definition."],
            ),
            q1(
              "geo11a-pop-04",
              "foundation",
              "Natural increase is:",
              mcq(
                ["Births minus deaths", "Births plus deaths", "Immigration minus emigration", "Population growth"],
                0,
              ),
              "Births minus deaths",
              ["Natural increase ignores migration.", "Recall the definition."],
            ),
            q1(
              "geo11a-pop-05",
              "foundation",
              "Immigration differs from emigration because immigration is:",
              mcq(
                ["Movement into a country", "Movement out of a country", "Movement within a country", "Movement between cities"],
                0,
              ),
              "Movement into a country",
              ["Immigration = in; emigration = out.", "Distinguish the terms."],
            ),
            q1(
              "geo11a-pop-06",
              "foundation",
              "The dependency ratio compares:",
              mcq(
                [
                  "Dependents to working-age population",
                  "Males to females",
                  "Urban to rural population",
                  "Births to deaths",
                ],
                0,
              ),
              "Dependents to working-age population",
              ["Dependents vs workers.", "Recall the definition."],
            ),
            q1(
              "geo11a-pop-07",
              "foundation",
              "A population pyramid shows:",
              mcq(
                [
                  "Age and sex distribution of a population",
                  "Population growth over time",
                  "Migration patterns",
                  "Birth and death rates",
                ],
                0,
              ),
              "Age and sex distribution of a population",
              ["Pyramids show age-sex structure.", "Recall the purpose."],
            ),
            q1(
              "geo11a-pop-08",
              "foundation",
              "Kenya's population according to the 2022 census is approximately:",
              mcq(["56 million", "10 million", "100 million", "5 million"], 0),
              "56 million",
              ["Kenya's population is about 56 million.", "Recall the census figure."],
            ),
            q1(
              "geo11a-pop-09",
              "foundation",
              "A population census is conducted to:",
              mcq(
                [
                  "Count and collect data on the population",
                  "Measure rainfall",
                  "Map roads",
                  "Count animals",
                ],
                0,
              ),
              "Count and collect data on the population",
              ["Censuses provide population data.", "Recall the purpose."],
            ),
            q1(
              "geo11a-pop-10",
              "foundation",
              "Developing countries typically have:",
              mcq(
                ["High birth rates and high population growth",
                  "Low birth rates and declining population",
                  "No population growth",
                  "Only elderly populations"],
                0,
              ),
              "High birth rates and high population growth",
              ["Developing countries grow fast.", "Recall the pattern."],
            ),
            q1(
              "geo11a-pop-11",
              "standard",
              "A country has 40 million people, 1.2 million births, 0.4 million deaths and net migration of +0.1 million. Calculate the growth rate.",
              num(2.25, "%"),
              "2.25%",
              ["Growth = (1.2 + 0.1 − 0.4)/40 × 100 = 0.9/40 × 100 = 2.25%.", "Apply the formula."],
            ),
            q1(
              "geo11a-pop-12",
              "standard",
              "If a country records 900,000 births and 600,000 deaths in a year, the natural increase is:",
              num(300000),
              "300,000",
              ["Natural increase = 900,000 − 600,000 = 300,000.", "Subtract deaths from births."],
            ),
            q1(
              "geo11a-pop-13",
              "standard",
              "A population pyramid with a very wide base and narrow top indicates:",
              mcq(
                [
                  "High birth rate and rapid growth",
                  "Low birth rate and decline",
                  "Stable population",
                  "High death rate only",
                ],
                0,
              ),
              "High birth rate and rapid growth",
              ["Wide base = many young people.", "Interpret the pyramid."],
            ),
            q1(
              "geo11a-pop-14",
              "standard",
              "Kenya's high population growth is mainly caused by:",
              text([
                "high birth rate and declining death rate due to improved healthcare",
                "high birth rate and low death rate",
              ]),
              "High birth rate and declining death rate",
              ["Births exceed deaths.", "Explain the causes."],
            ),
            q1(
              "geo11a-pop-15",
              "standard",
              "In a population of 80 million, there are 30 million dependents and 50 million working-age people. Calculate the dependency ratio.",
              num(60, "%"),
              "60%",
              ["Dependency ratio = 30/50 × 100 = 60%.", "Apply the formula."],
            ),
            q1(
              "geo11a-pop-16",
              "standard",
              "The demographic transition model describes:",
              text([
                "the shift from high birth and death rates to low birth and death rates",
                "movement from rural to urban areas",
                "change in climate over time",
                "population distribution",
              ]),
              "Shift from high birth/death rates to low rates",
              ["Transition = rates change over stages.", "Recall the model."],
            ),
            q1(
              "geo11a-pop-17",
              "standard",
              "Rapid population growth in Kenya creates pressure on:",
              text([
                "food, water, land, schools and jobs",
                "natural resources and services",
              ]),
              "Food, water, land, schools and jobs",
              ["More people need more resources.", "List the pressures."],
            ),
            bq({
              key: "geo11a-pop-18",
              difficulty: "standard",
              prompt: "State two population policies used in Kenya to manage population growth.",
              answer: text([
                "family planning programmes and free primary education; also youth empowerment and maternal health services",
                "family planning and education policies",
              ]),
              finalAnswer: "Family planning and education/youth empowerment policies",
              steps: [
                ["Name first policy", "Family planning programmes.", "B1"],
                ["Name second policy", "Free primary education or youth empowerment.", "B1"],
              ],
            }),
            q1(
              "geo11a-pop-19",
              "standard",
              "A constrictive population pyramid (narrow base, bulging middle) typically indicates:",
              mcq(
                [
                  "Low birth rate and an ageing population",
                  "High birth rate",
                  "Rapid growth",
                  "High death rate",
                ],
                0,
              ),
              "Low birth rate and an ageing population",
              ["Narrow base = fewer births.", "Interpret the pyramid."],
            ),
            bq({
              key: "geo11a-pop-20",
              difficulty: "advanced",
              prompt: "Explain two effects of emigration (brain drain) on Kenya.",
              answer: text([
                "loss of skilled professionals such as doctors and engineers reduces service delivery; remittances from abroad provide income but the country loses talent",
                "loss of skilled workers and gain of remittances",
              ]),
              finalAnswer:
                "Emigration loses skilled workers but brings remittances",
              steps: [
                ["Explain negative effect", "Loss of skilled professionals.", "M1"],
                ["Explain positive effect", "Remittances support families.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-pop-21",
              difficulty: "advanced",
              prompt: "Analyse the implications of a high dependency ratio for Kenya's development.",
              answer: text([
                "a high dependency ratio means fewer workers must support many children and elderly, reducing savings and investment in development",
                "high dependency ratio reduces resources available for development",
              ]),
              finalAnswer:
                "High dependency ratio means fewer workers supporting many dependents",
              steps: [
                ["Define the burden", "Many dependents per worker.", "M1"],
                ["Link to development", "Less savings and investment.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-pop-22",
              difficulty: "advanced",
              prompt: "Evaluate Kenya's population policy in managing population growth.",
              answer: text(
                [
                  "family planning and education have slowed growth somewhat but high birth rates persist due to cultural and economic factors; continued investment in reproductive health and girls' education is needed",
                  "policies have helped but high growth continues",
                ],
              ),
              finalAnswer:
                "Population policies have slowed growth but high birth rates persist",
              steps: [
                ["Evaluate successes", "Growth rate has declined somewhat.", "M1"],
                ["Evaluate challenges", "High birth rates persist; more investment needed.", "A1"],
              ],
            }),
            q1(
              "geo11a-pop-23",
              "advanced",
              "A country where birth and death rates are both low and population is stable is in which stage of demographic transition?",
              mcq(
                ["Stage 4 (low birth, low death)", "Stage 1 (high birth, high death)", "Stage 2 (falling death, high birth)", "Stage 3 (falling birth, low death)"],
                0,
              ),
              "Stage 4 (low birth, low death)",
              ["Stage 4 = both rates low.", "Recall the stages."],
            ),
            bq({
              key: "geo11a-pop-24",
              difficulty: "advanced",
              prompt: "Explain how rapid population growth affects development in Kenya.",
              answer: text([
                "it strains food, water, land and services; creates unemployment and poverty; but if managed, a large youth population can become a demographic dividend through jobs and innovation",
                "strains resources but can become a demographic dividend",
              ]),
              finalAnswer:
                "Rapid growth strains resources but can become a demographic dividend",
              steps: [
                ["Explain pressures", "Resource and service strain.", "M1"],
                ["Explain opportunity", "Demographic dividend if jobs created.", "A1"],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "urbanisation-development-and-geospatial-techniques",
          title: "Urbanisation, development and geospatial techniques",
          summary:
            "Analyse urbanisation, development indicators and the role of remote sensing and GIS in development planning.",
          lesson: {
            objectives: [
              "Explain causes and effects of urbanisation in Kenya",
              "Describe development indicators and sustainable development",
              "Explain remote sensing and GPS applications in development",
            ],
            explanation: [
              "Urbanisation is the growth of towns and cities as people move from rural to urban areas. Causes include rural-urban migration driven by push factors (drought, unemployment, poor services) and pull factors (jobs, education, health services). In Kenya, urbanisation has created megacities like Nairobi, Mombasa and Kisumu.",
              "Urbanisation has positive effects (jobs, services, markets) and negative effects (slums, congestion, pollution, crime). Informal settlements house millions who lack basic services. Urban planning and affordable housing are needed to manage growth.",
              "Development is the process of improving living standards. Indicators include GDP per capita, Human Development Index (HDI), literacy rate and life expectancy. Sustainable development meets present needs without compromising future generations. Kenya's Vision 2030 aims to transform the country into a middle-income economy.",
              "Geospatial technologies support development. Remote sensing uses satellites and aircraft to collect data about Earth's surface — used for drought monitoring, crop yield assessment, land-use mapping and disaster management. GPS (Global Positioning System) provides precise location coordinates. GIS combines spatial data for analysis. In Kenya, these tools support land planning, agriculture and disaster response.",
            ],
            keyFacts: [
              {
                title: "Urbanisation",
                statement: "Growth of towns and cities as people move from rural areas.",
              },
              {
                title: "Push factors",
                statement: "Conditions that drive people away from rural areas.",
              },
              {
                title: "Pull factors",
                statement: "Attractions that draw people to urban areas.",
              },
              {
                title: "HDI",
                statement:
                  "Human Development Index — measures health, education and income.",
              },
              {
                title: "Remote sensing",
                statement:
                  "Collecting data about Earth's surface from satellites or aircraft.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to monitor crop health across his farm. Which geospatial technology would help and why?",
              steps: [
                "Remote sensing can detect changes in vegetation health from satellite images.",
                "GPS can mark the exact location of problem areas for intervention.",
              ],
              answer:
                "Remote sensing and GPS can monitor crop health and locate problem areas",
            },
            commonMistakes: [
              "Thinking urbanisation only has negative effects — it also creates jobs and services",
              "Confusing remote sensing (collecting data) with GIS (analysing data)",
              "Ignoring that development is measured by multiple indicators",
            ],
            realLifeLink:
              "Kenya's National Drought Management Authority uses satellite remote sensing to monitor rainfall and vegetation for early drought warning.",
            diagrams: [migrationNet],
          },
          principles: [
            {
              kind: "definition",
              title: "Urbanisation",
              statement:
                "Growth of urban areas as people migrate from rural areas.",
            },
            {
              kind: "definition",
              title: "Development",
              statement:
                "Improvement in living standards measured by indicators like GDP and HDI.",
            },
            {
              kind: "definition",
              title: "Remote sensing",
              statement:
                "Collecting information about Earth's surface from satellites or aircraft.",
            },
          ],
          questions: [
            q1(
              "geo11a-urb-01",
              "foundation",
              "Urbanisation is:",
              mcq(
                [
                  "The growth of towns and cities as people move from rural areas",
                  "The decline of cities",
                  "A type of farming",
                  "A weather pattern",
                ],
                0,
              ),
              "The growth of towns and cities as people move from rural areas",
              ["Urbanisation = rural to urban shift.", "Recall the definition."],
            ),
            q1(
              "geo11a-urb-02",
              "foundation",
              "Rural-urban migration is the movement of people:",
              mcq(
                ["From rural areas to towns and cities", "From cities to villages", "Between countries only", "From farms to forests"],
                0,
              ),
              "From rural areas to towns and cities",
              ["Migration = rural to urban.", "Recall the direction."],
            ),
            q1(
              "geo11a-urb-03",
              "foundation",
              "A push factor in rural-urban migration is:",
              mcq(
                ["Drought and unemployment in rural areas", "Good schools in the city", "Better hospitals in town", "Higher wages in urban areas"],
                0,
              ),
              "Drought and unemployment in rural areas",
              ["Push factors drive people away.", "Identify the push factor."],
            ),
            q1(
              "geo11a-urb-04",
              "foundation",
              "A pull factor in rural-urban migration is:",
              mcq(
                ["Job opportunities in cities", "Poor harvests", "Lack of schools", "Drought"],
                0,
              ),
              "Job opportunities in cities",
              ["Pull factors attract people.", "Identify the pull factor."],
            ),
            q1(
              "geo11a-urb-05",
              "foundation",
              "An informal settlement (slum) is:",
              mcq(
                [
                  "A densely populated area with poor housing and services",
                  "A planned residential estate",
                  "A shopping mall",
                  "A national park",
                ],
                0,
              ),
              "A densely populated area with poor housing and services",
              ["Slums lack basic services.", "Recall the term."],
            ),
            q1(
              "geo11a-urb-06",
              "foundation",
              "Development is best described as:",
              mcq(
                [
                  "Improvement in living standards and well-being",
                  "Only economic growth",
                  "Building more roads",
                  "Increasing population",
                ],
                0,
              ),
              "Improvement in living standards and well-being",
              ["Development is broader than GDP.", "Recall the definition."],
            ),
            q1(
              "geo11a-urb-07",
              "foundation",
              "GDP per capita measures:",
              mcq(
                [
                  "Average income per person in a country",
                  "Total population",
                  "Total rainfall",
                  "Number of schools",
                ],
                0,
              ),
              "Average income per person in a country",
              ["GDP per capita = income per person.", "Recall the indicator."],
            ),
            q1(
              "geo11a-urb-08",
              "foundation",
              "HDI stands for:",
              mcq(
                [
                  "Human Development Index",
                  "Health and Disease Indicator",
                  "Housing Development Index",
                  "High Density Index",
                ],
                0,
              ),
              "Human Development Index",
              ["HDI measures health, education and income.", "Recall the acronym."],
            ),
            q1(
              "geo11a-urb-09",
              "foundation",
              "Vision 2030 is Kenya's strategy to:",
              mcq(
                [
                  "Transform Kenya into a middle-income economy",
                  "Build more slums",
                  "Reduce population",
                  "Stop urbanisation",
                ],
                0,
              ),
              "Transform Kenya into a middle-income economy",
              ["Vision 2030 aims for development.", "Recall the vision."],
            ),
            q1(
              "geo11a-urb-10",
              "foundation",
              "Remote sensing is:",
              mcq(
                [
                  "Collecting data about Earth's surface from satellites or aircraft",
                  "Measuring distance with a ruler",
                  "Sending people to space",
                  "Drawing maps by hand",
                ],
                0,
              ),
              "Collecting data about Earth's surface from satellites or aircraft",
              ["Remote sensing uses satellites.", "Recall the definition."],
            ),
            q1(
              "geo11a-urb-11",
              "standard",
              "Distinguish between push and pull factors in migration.",
              text([
                "push factors drive people away from their homes (drought, unemployment); pull factors attract them to new places (jobs, services)",
                "push drives away; pull attracts",
              ]),
              "Push factors drive away; pull factors attract",
              ["Push = away; pull = toward.", "Contrast the two."],
            ),
            q1(
              "geo11a-urb-12",
              "standard",
              "State two causes of urbanisation in Kenya.",
              text([
                "rural-urban migration and natural population increase; also industrialisation and better services in towns",
                "rural-urban migration and population growth",
              ]),
              "Rural-urban migration and natural population increase",
              ["People move to cities and populations grow.", "List two causes."],
            ),
            q1(
              "geo11a-urb-13",
              "standard",
              "Give two positive effects of urbanisation.",
              text([
                "job creation and access to services like education and health; also markets and economies of scale",
                "jobs and services",
              ]),
              "Job creation and access to services",
              ["Cities offer opportunities.", "List two benefits."],
            ),
            q1(
              "geo11a-urb-14",
              "standard",
              "Give two negative effects of rapid urbanisation.",
              text([
                "growth of slums and congestion; also pollution, crime and strain on services",
                "slums and congestion",
              ]),
              "Slums, congestion, pollution and strain on services",
              ["Rapid growth causes problems.", "List two challenges."],
            ),
            q1(
              "geo11a-urb-15",
              "standard",
              "Sustainable development is:",
              text([
                "development that meets present needs without compromising future generations",
                "development that uses all resources",
                "development only for cities",
                "development without any planning",
              ]),
              "Meeting present needs without compromising future generations",
              ["Sustainable = long-term balance.", "Recall the definition."],
            ),
            q1(
              "geo11a-urb-16",
              "standard",
              "Which of the following is a development indicator?",
              mcq(
                ["Life expectancy", "Number of cars", "Amount of rainfall", "Distance to the coast"],
                0,
              ),
              "Life expectancy",
              ["HDI uses health, education and income.", "Identify the indicator."],
            ),
            q1(
              "geo11a-urb-17",
              "standard",
              "GPS stands for:",
              mcq(
                ["Global Positioning System", "General Population Survey", "Geographic Planning System", "Global Power Supply"],
                0,
              ),
              "Global Positioning System",
              ["GPS gives precise locations.", "Recall the acronym."],
            ),
            q1(
              "geo11a-urb-18",
              "standard",
              "Remote sensing platforms include:",
              mcq(
                ["Satellites and aircraft", "Only ships", "Only trains", "Only buildings"],
                0,
              ),
              "Satellites and aircraft",
              ["Satellites and aircraft collect data.", "Recall the platforms."],
            ),
            q1(
              "geo11a-urb-19",
              "standard",
              "In Kenya, remote sensing is used for:",
              text([
                "drought monitoring, crop yield assessment and land-use mapping",
                "drought and crop monitoring",
              ]),
              "Drought monitoring, crop assessment and land-use mapping",
              ["Remote sensing supports agriculture and disasters.", "List applications."],
            ),
            q1(
              "geo11a-urb-20",
              "advanced",
              "Which is a solution to urbanisation problems?",
              mcq(
                [
                  "Building affordable housing and improving public transport",
                  "Ignoring slums",
                  "Stopping all migration",
                  "Building more factories only",
                ],
                0,
              ),
              "Building affordable housing and improving public transport",
              ["Planning addresses urban challenges.", "Identify the solution."],
            ),
            bq({
              key: "geo11a-urb-21",
              difficulty: "advanced",
              prompt: "Evaluate the impact of urbanisation on Kenya's development.",
              answer: text(
                [
                  "urbanisation drives economic growth through jobs and services but creates slums, congestion and environmental problems if unmanaged; balanced urban planning is needed",
                  "urbanisation brings growth but also problems needing planning",
                ],
              ),
              finalAnswer:
                "Urbanisation drives growth but creates problems requiring planning",
              steps: [
                ["Evaluate benefits", "Jobs, services, markets.", "M1"],
                ["Evaluate costs", "Slums, congestion, pollution.", "A1"],
              ],
            }),
            bq({
              key: "geo11a-urb-22",
              difficulty: "advanced",
              prompt: "Explain the development gap between developed and developing countries using indicators.",
              answer: text([
                "developed countries have high GDP per capita, HDI and life expectancy; developing countries have lower income, health and education indicators, creating a development gap",
                "developed countries score higher on GDP, HDI and life expectancy",
              ]),
              finalAnswer:
                "Developed countries have higher income, health and education indicators",
              steps: [
                ["Compare indicators", "GDP, HDI, life expectancy differ.", "M1"],
                ["Explain the gap", "Lower indicators in developing countries.", "A1"],
              ],
            }),
            q1(
              "geo11a-urb-23",
              "advanced",
              "How do remote sensing and GIS complement each other?",
              mcq(
                [
                  "Remote sensing collects data; GIS analyses and displays it",
                  "They are the same thing",
                  "GIS collects data; remote sensing analyses it",
                  "Neither uses computers",
                ],
                0,
              ),
              "Remote sensing collects data; GIS analyses and displays it",
              ["One collects, the other analyses.", "Contrast the technologies."],
            ),
            bq({
              key: "geo11a-urb-24",
              difficulty: "advanced",
              prompt: "Explain how geospatial technologies support urban planning and development in Kenya.",
              answer: text(
                [
                  "remote sensing maps land use and informal settlements; GPS locates services; GIS analyses population density, roads and hazards to guide where schools, hospitals and housing should be built",
                  "geospatial tools map and analyse urban data for planning",
                ],
              ),
              finalAnswer:
                "Geospatial tools map land use and analyse data to guide urban planning",
              steps: [
                ["Describe data collection", "Remote sensing and GPS gather spatial data.", "M1"],
                ["Describe analysis", "GIS analyses to locate services and housing.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
