import type { StrandSeed } from "../../types.ts";
import {
  bq,
  q1,
  mcq,
  text,
  table,
  flow,
  net,
  makeConcept,
} from "../../_bulk.ts";

/* KICD Grade 11 Geography expansion — Strand B.
 * Strand: External Processes and Economic Geography.
 * Sub-strands: External Forces and Landforms; Weather, Climate and
 * Hazards; Economic Geography. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const weatheringTable = table(
  ["Type", "Process", "Example"],
  [
    [
      "Physical (mechanical)",
      "Rock breaks without changing its chemical composition",
      "Freeze-thaw, insolation, exfoliation",
    ],
    [
      "Chemical",
      "Rock minerals react with water and air to form new substances",
      "Hydration, oxidation, carbonation",
    ],
    [
      "Biological",
      "Living things break or dissolve rock",
      "Root action, burrowing animals, lichens",
    ],
  ],
  "Types of weathering",
);

const agentsTable = table(
  ["Agent", "Erosional work", "Depositional landform"],
  [
    ["Rivers", "Hydraulic action, abrasion, solution", "Flood plains, deltas, levees"],
    ["Glaciers", "Plucking, abrasion", "Moraines, drumlins, eskers"],
    ["Wind", "Deflation, abrasion", "Sand dunes, loess"],
    ["Waves", "Hydraulic action, abrasion", "Beaches, spits, bars"],
  ],
  "Agents of erosion and their deposits",
);

const weatherTable = table(
  ["Element", "Instrument", "Measured in"],
  [
    ["Temperature", "Thermometer", "Degrees Celsius (C)"],
    ["Atmospheric pressure", "Barometer", "Hectopascals (hPa)"],
    ["Wind speed", "Anemometer", "Metres per second (m/s)"],
    ["Rainfall", "Rain gauge", "Millimetres (mm)"],
    ["Humidity", "Hygrometer", "Percentage (%)"],
    ["Cloud cover", "Observation", "Oktas or percentage"],
  ],
  "Elements of weather and their instruments",
);

const greenhouseFlow = flow(
  "The enhanced greenhouse effect",
  [
    ["Sunlight arrives", "Short-wave solar radiation reaches Earth's surface."],
    ["Surface warms", "The land and oceans absorb energy and warm up."],
    ["Heat radiated back", "Earth emits long-wave infrared radiation."],
    ["Greenhouse gases trap heat", "CO2 and methane absorb some of the heat, warming the atmosphere."],
  ],
  {
    caption:
      "Extra greenhouse gases from burning fossil fuels trap more heat.",
  },
);

const farmingTable = table(
  ["Farming system", "Main features", "Kenya example"],
  [
    ["Nomadic pastoralism", "Moving livestock seasonally", "Turkana, Samburu, Maasai lands"],
    ["Shifting cultivation", "Slash and burn, move after a few seasons", "Western Kenya, parts of Coast"],
    ["Subsistence mixed farming", "Crops and animals for family use", "Most smallholder farms"],
    ["Commercial farming", "Large scale for sale", "Tea estates, wheat in Narok, floriculture"],
    ["Irrigation farming", "Crops grown with added water", "Mwea rice, Perkerra maize"],
  ],
  "Types of farming in Kenya",
);

const industryTable = table(
  ["Industry type", "Based on", "Kenya example"],
  [
    ["Agro-based", "Agricultural raw materials", "Tea processing, dairy, coffee milling"],
    ["Mineral-based", "Minerals and metals", "Cement, steel at Mariakani and Mombasa"],
    ["Manufacturing", "Assembly and processing", "Textiles, pharmaceuticals in Nairobi"],
    ["Service industries", "Services not goods", "Tourism, banking, transport"],
  ],
  "Types of industry in Kenya",
);

const hazardNet = net(
  "Causes and effects of drought in Kenya",
  [
    ["rain", "Failed or erratic rains", 0.12, 0.2, "rain"],
    ["heat", "High temperatures", 0.88, 0.2, "sun"],
    ["crop", "Crop failure and food shortage", 0.3, 0.72],
    ["livestock", "Loss of livestock and pasture", 0.7, 0.72, "rabbit"],
    ["people", "Hunger and poverty", 0.5, 0.95, "people"],
  ],
  [
    ["rain", "crop", "reduces yields"],
    ["heat", "livestock", "dries pasture"],
    ["crop", "people", "causes hunger"],
    ["livestock", "people", "reduces income"],
  ],
  [
    ["Rain", "Rainfall may be late, below average or erratic."],
    ["Heat", "High temperatures increase evaporation and dry the soil."],
    ["Crop", "Maize and other crops fail when rains fail."],
    ["Livestock", "Pasture dries up and animals lose condition or die."],
    ["People", "Families face hunger, lost income and need relief food."],
  ],
  { caption: "Erratic rainfall and heat combine to cause drought and hunger." },
);

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const geography11ExpandB: StrandSeed = {
  slug: "external-and-economic-geography",
  title: "External Processes and Economic Geography",
  subStrands: [
    {
      slug: "external-forces-and-landforms",
      title: "External Forces and Landforms",
      description:
        "Explain weathering, mass movement, erosion and deposition and the landforms they create.",
      concepts: [
        makeConcept({
          slug: "weathering-and-mass-movement",
          title: "Weathering and mass movement",
          summary:
            "Describe the types of weathering and mass movement that break down and move rock and soil.",
          lesson: {
            objectives: [
              "Define weathering and distinguish its three types",
              "Explain physical, chemical and biological weathering",
              "Identify types of mass movement and their effects",
            ],
            explanation: [
              "Weathering is the breakdown of rocks in situ (in place) by physical, chemical and biological agents. It does not involve movement of the material — that is erosion. Weathering prepares rock fragments and minerals for erosion and soil formation.",
              "Physical (mechanical) weathering breaks rock without changing its chemical composition. Examples include freeze-thaw (water in cracks freezes and expands), insolation (heating and cooling causes expansion and contraction) and exfoliation (outer layers peel off). In Kenya, insolation weathering is common in hot, dry areas.",
              "Chemical weathering changes the chemical composition of rock. Hydration adds water to minerals, oxidation rusts iron-bearing rocks, and carbonation dissolves limestone to form caves and sinkholes. In hot, wet tropical Kenya, chemical weathering is intense and produces deep clay soils and laterite.",
              "Biological weathering is caused by living things: plant roots widen cracks, burrowing animals loosen soil, and lichens secrete acids that dissolve rock.",
              "Mass movement is the downslope movement of rock and soil under gravity. Types include soil creep (slow), landslides (sudden sliding of saturated soil), mudflows (fast flow of water-saturated debris) and rock falls. Mass movement is common on steep slopes in areas with heavy rain, such as the highlands of western Kenya, where it destroys homes and farms.",
            ],
            keyFacts: [
              {
                title: "Weathering",
                statement:
                  "Breakdown of rock in situ by physical, chemical and biological agents.",
              },
              {
                title: "Physical weathering",
                statement:
                  "Rock breaks without changing composition (freeze-thaw, insolation).",
              },
              {
                title: "Chemical weathering",
                statement:
                  "Minerals react with water and air (hydration, oxidation, carbonation).",
              },
              {
                title: "Mass movement",
                statement:
                  "Downslope movement of rock and soil under gravity.",
              },
              {
                title: "Soil creep",
                statement:
                  "Slow, continuous downslope movement of soil.",
              },
            ],
            workedExample: {
              problem:
                "A rock face in the Kenyan highlands has cracks filled with water. At night the temperature falls below freezing. Explain what happens to the rock.",
              steps: [
                "Water in the cracks freezes and expands.",
                "The expansion widens the cracks (freeze-thaw weathering).",
                "Over many cycles the rock breaks into fragments.",
              ],
              answer:
                "Freeze-thaw (physical) weathering widens the cracks and breaks the rock into fragments",
            },
            commonMistakes: [
              "Confusing weathering with erosion — weathering is in situ, erosion involves movement",
              "Thinking chemical weathering only happens in cold places — it is intense in hot, wet tropics",
              "Ignoring biological agents such as plant roots and lichens",
            ],
            realLifeLink:
              "Mass movement landslides in western Kenya during the long rains destroy homes and block roads, forcing families to relocate.",
            diagrams: [weatheringTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Weathering",
              statement:
                "The breakdown of rock in situ by physical, chemical and biological agents.",
            },
            {
              kind: "definition",
              title: "Mass movement",
              statement:
                "Downslope movement of rock and soil under the influence of gravity.",
            },
            {
              kind: "principle",
              title: "Weathering prepares for erosion",
              statement:
                "Weathering loosens rock fragments so erosion can transport them away.",
            },
          ],
          questions: [
            q1(
              "geo11b-wx-01",
              "foundation",
              "Weathering is defined as:",
              mcq(
                [
                  "The movement of rock by rivers",
                  "The breakdown of rock in situ by physical, chemical or biological agents",
                  "The deposition of sediment",
                  "The eruption of lava",
                ],
                1,
              ),
              "The breakdown of rock in situ",
              ["Weathering happens in place without movement."],
            ),
            q1(
              "geo11b-wx-02",
              "foundation",
              "Physical weathering differs from chemical weathering because physical weathering:",
              mcq(
                [
                  "Changes the chemical composition of rock",
                  "Breaks rock without changing its chemical composition",
                  "Only happens under rivers",
                  "Always involves living things",
                ],
                1,
              ),
              "Breaks rock without changing its chemical composition",
              ["Physical weathering is mechanical only."],
            ),
            q1(
              "geo11b-wx-03",
              "foundation",
              "Freeze-thaw weathering occurs when:",
              mcq(
                [
                  "Water in rock cracks freezes and expands",
                  "Rain falls heavily on a slope",
                  "Plant roots grow into rock",
                  "Rock is heated by the sun only",
                ],
                0,
              ),
              "Water in rock cracks freezes and expands",
              ["Freezing water expands and widens cracks."],
            ),
            q1(
              "geo11b-wx-04",
              "foundation",
              "Which of the following is a chemical weathering process?",
              mcq(
                ["Freeze-thaw", "Oxidation", "Insolation", "Exfoliation"],
                1,
              ),
              "Oxidation",
              ["Oxidation changes the chemical composition of minerals."],
            ),
            q1(
              "geo11b-wx-05",
              "foundation",
              "Biological weathering is caused by:",
              mcq(
                [
                  "Wind and waves",
                  "Living things such as plant roots, animals and lichens",
                  "Tectonic plate movement",
                  "Volcanic eruptions",
                ],
                1,
              ),
              "Living things such as plant roots, animals and lichens",
              ["Biological agents are living organisms."],
            ),
            q1(
              "geo11b-wx-06",
              "foundation",
              "Mass movement is best described as:",
              mcq(
                [
                  "The slow wearing away of rock by water",
                  "The downslope movement of rock and soil under gravity",
                  "The breakdown of rock in place",
                  "The deposition of sediment in a river",
                ],
                1,
              ),
              "The downslope movement of rock and soil under gravity",
              ["Mass movement involves movement under gravity."],
            ),
            q1(
              "geo11b-wx-07",
              "foundation",
              "Soil creep is a type of mass movement that is:",
              mcq(
                ["Very fast and sudden", "Slow and continuous", "Caused by glaciers", "Only in deserts"],
                1,
              ),
              "Slow and continuous",
              ["Soil creep moves slowly over time."],
            ),
            q1(
              "geo11b-wx-08",
              "foundation",
              "Hydration weathering involves:",
              mcq(
                [
                  "Water being absorbed into minerals and causing expansion",
                  "Water freezing inside rock",
                  "Roots pushing rocks apart",
                  "Wind blowing sand against rock",
                ],
                0,
              ),
              "Water being absorbed into minerals and causing expansion",
              ["Hydration adds water to minerals."],
            ),
            q1(
              "geo11b-wx-09",
              "foundation",
              "Which of the following is NOT a type of weathering?",
              mcq(
                ["Physical weathering", "Chemical weathering", "Biological weathering", "Deposition"],
                3,
              ),
              "Deposition",
              ["Deposition is the laying down of sediment, not weathering."],
            ),
            q1(
              "geo11b-wx-10",
              "standard",
              "Explain how insolation weathering occurs in hot, arid areas of Kenya.",
              text([
                "Insolation weathering is caused by repeated heating by the sun by day and cooling at night; the expansion and contraction of rock surface layers causes them to flake off or break",
                "daily heating and cooling causes rock to expand and contract until it breaks",
              ]),
              "Daily heating and cooling causes rock to expand and contract and break",
              [
                "Insolation = solar heating.",
                "Alternating expansion and contraction breaks the rock surface.",
              ],
            ),
            q1(
              "geo11b-wx-11",
              "standard",
              "Explain why chemical weathering is intense in the hot, wet climate of the Kenyan tropics.",
              text([
                "High temperatures and abundant rainfall speed up chemical reactions between minerals and water and air, producing deep weathered layers and clay soils",
                "heat and moisture accelerate chemical reactions, forming deep weathered soils",
              ]),
              "Heat and moisture speed up chemical reactions producing deep weathered soils",
              ["Tropical conditions accelerate chemical weathering."],
            ),
            q1(
              "geo11b-wx-12",
              "standard",
              "Distinguish between weathering and erosion.",
              text([
                "weathering is the breakdown of rock in situ; erosion is the wearing away and removal of weathered material by agents such as water, wind and ice",
                "weathering breaks rock in place; erosion moves the broken material away",
              ]),
              "Weathering breaks rock in place; erosion transports the material away",
              ["Weathering is in situ; erosion involves movement."],
            ),
            q1(
              "geo11b-wx-13",
              "standard",
              "A slope in western Kenya is covered in saturated soil after heavy rain. A sudden landslide occurs. Explain why.",
              text([
                "heavy rain saturates the soil, increasing its weight and reducing friction; when the force of gravity exceeds friction the soil slides suddenly downhill",
                "saturated soil becomes heavy and slippery so gravity pulls it downhill",
              ]),
              "Saturated soil loses friction and slides downhill under gravity",
              ["Water reduces friction and adds weight."],
            ),
            q1(
              "geo11b-wx-14",
              "standard",
              "State two ways in which plant roots cause biological weathering.",
              text([
                "roots grow into cracks and widen them as they thicken; roots release acids that dissolve minerals",
                "roots widen cracks and their acids dissolve rock",
              ]),
              "Roots widen cracks and release acids that dissolve minerals",
              ["Root growth pries rocks apart; root acids dissolve minerals."],
            ),
            q1(
              "geo11b-wx-15",
              "standard",
              "Explain how weathering contributes to soil formation.",
              text([
                "weathering breaks rock into fragments and releases minerals; these fragments mix with organic matter from plants and animals to form soil",
                "broken rock fragments and minerals mix with organic matter to form soil",
              ]),
              "Weathered rock fragments mix with organic matter to form soil",
              ["Rock fragments plus organic matter = soil."],
            ),
            q1(
              "geo11b-wx-16",
              "standard",
              "Why are deep, weathered clay soils common in the humid highlands of western Kenya?",
              text([
                "intense chemical weathering over a long time in a hot, wet climate breaks rock deeply and leaves clay minerals",
                "long-acting chemical weathering in a hot wet climate produces deep clay soils",
              ]),
              "Long-acting chemical weathering in a hot wet climate produces deep clay soils",
              ["Climate and time control weathering depth."],
            ),
            q1(
              "geo11b-wx-17",
              "standard",
              "Name two agents that can trigger mass movement on a steep slope.",
              text([
                "heavy rainfall and earthquakes; also undercutting by rivers or construction",
                "heavy rain, earthquakes or undercutting",
              ]),
              "Heavy rainfall and earthquakes (or undercutting)",
              ["Triggers reduce slope stability."],
            ),
            q1(
              "geo11b-wx-18",
              "standard",
              "Explain the term 'laterite' and how it forms in Kenya.",
              text([
                "laterite is a hardened, iron-rich layer formed when intense chemical weathering leaches other minerals and concentrates iron oxides in the soil",
                "an iron-rich hardened layer formed by chemical leaching in tropical soils",
              ]),
              "Laterite is an iron-rich layer formed by leaching in tropical soils",
              ["Leaching concentrates iron oxides."],
            ),
            bq(
              {
                key: "geo11b-wx-19",
                difficulty: "advanced",
                prompt:
                  "Explain how weathering prepares rock material for erosion and soil formation.",
                answer: text([
                  "weathering breaks rock into smaller fragments and loosens the surface; erosion then removes the fragments, while the remaining material mixes with organic matter to form soil",
                  "weathering loosens rock so erosion can carry it away and leaves material for soil formation",
                ]),
                finalAnswer:
                  "Weathering breaks and loosens rock so erosion can transport it; residue forms soil",
                steps: [
                  [
                    "Weathering breaks rock into fragments in situ.",
                    "Identify the role of weathering.",
                    "M1",
                  ],
                  [
                    "Erosion transports the loosened fragments away.",
                    "Identify the role of erosion.",
                    "A1",
                  ],
                  [
                    "Remaining material mixes with organic matter to form soil.",
                    "Link weathering to soil formation.",
                    "A1",
                  ],
                ],
                notes: ["Accept any three linked points."],
              },
            ),
            q1(
              "geo11b-wx-20",
              "advanced",
              "Evaluate the effects of mass movement on human settlement in Kenya.",
              text([
                "mass movement destroys houses, farms and roads, causes loss of life and property, displaces families and blocks transport; it is worse on steep, deforested or saturated slopes",
                "it destroys homes, farms and roads and displaces people, especially on steep slopes",
              ]),
              "It destroys property and displaces people, especially on steep slopes",
              ["Weigh damage against relief and prevention options."],
            ),
            q1(
              "geo11b-wx-21",
              "advanced",
              "Compare physical and chemical weathering in terms of process and result.",
              text([
                "physical weathering breaks rock mechanically without changing composition; chemical weathering changes minerals through reactions with water and air, producing new substances such as clay",
                "physical breaks without changing composition; chemical changes composition",
              ]),
              "Physical breaks rock mechanically; chemical changes its composition",
              ["Compare mechanism and outcome."],
            ),
            q1(
              "geo11b-wx-22",
              "standard",
              "A farmer in Kisii notices his maize field is slowly moving downhill year by year. Identify the type of mass movement and explain it.",
              text([
                "soil creep; it is a slow, continuous downslope movement of soil caused by repeated wetting and drying or freezing and thawing",
                "soil creep, a slow continuous downhill movement of soil",
              ]),
              "Soil creep — a slow continuous downhill movement",
              ["Slow annual movement = creep."],
            ),
            bq(
              {
                key: "geo11b-wx-23",
                difficulty: "advanced",
                prompt:
                  "Describe three types of weathering and give one example of each.",
                answer: text([
                  "physical (e.g. freeze-thaw or insolation), chemical (e.g. oxidation or hydration), biological (e.g. root action or lichens)",
                  "physical weathering, chemical weathering and biological weathering",
                ]),
                finalAnswer:
                  "Physical, chemical and biological weathering with examples",
                steps: [
                  [
                    "Physical weathering, e.g. freeze-thaw or insolation.",
                    "Type plus example.",
                    "B1",
                  ],
                  [
                    "Chemical weathering, e.g. oxidation, hydration or carbonation.",
                    "Type plus example.",
                    "B1",
                  ],
                  [
                    "Biological weathering, e.g. root action or burrowing animals.",
                    "Type plus example.",
                    "B1",
                  ],
                ],
                notes: ["Award 1 mark per correct type with example."],
              },
            ),
          ],
        }),
        makeConcept({
          slug: "erosion-deposition-and-landforms",
          title: "Erosion, deposition and landforms",
          summary:
            "Explain how rivers, glaciers, wind and waves erode and deposit to create distinctive landforms.",
          lesson: {
            objectives: [
              "Define erosion and deposition",
              "Describe the work of rivers, glaciers, wind and waves",
              "Relate agents of erosion to the landforms they create",
            ],
            explanation: [
              "Erosion is the wearing away and removal of rock and soil by agents such as running water, glaciers, wind and waves. Deposition is the laying down of the eroded material when the agent's energy decreases. Together they shape the Earth's surface.",
              "Rivers erode by hydraulic action (force of water), abrasion (sediment grinding the bed), attrition (particles colliding and rounding) and solution (dissolving soluble rock). In the upper course a river has steep gradients and high energy, cutting V-shaped valleys and gorges. In the middle course it develops meanders; in the lower course it deposits sediment on flood plains and forms deltas where it meets the sea.",
              "Glaciers erode by plucking (freezing onto bedrock) and abrasion (grinding rock beneath the ice). They create cirques, arêtes, U-shaped valleys and fjords, and deposit moraines, drumlins and eskers.",
              "Wind erodes by deflation (lifting loose particles) and abrasion (sandblasting). It deposits sand as dunes in deserts and loess (fine silt) in grasslands. Waves erode coastlines by hydraulic action and abrasion, creating cliffs, caves, arches, stacks and wave-cut platforms, and deposit beaches, spits and bars.",
              "Kenya's landscapes show these processes: the Tana River has formed a delta at the coast, Lake Nakuru's basin reflects past lake deposition, and the dry northern Kenya has aeolian dunes and yardangs. Human activities such as deforestation and overgrazing accelerate erosion on Kenyan farmland.",
            ],
            keyFacts: [
              {
                title: "Erosion",
                statement:
                  "Wearing away and removal of rock and soil by natural agents.",
              },
              {
                title: "Deposition",
                statement:
                  "Laying down of eroded material when energy decreases.",
              },
              {
                title: "River landforms",
                statement:
                  "V-shaped valleys, meanders, flood plains, deltas, levees.",
              },
              {
                title: "Glacial landforms",
                statement:
                  "Cirques, U-valleys, fjords, moraines, drumlins.",
              },
              {
                title: "Aeolian landforms",
                statement:
                  "Sand dunes, yardangs, loess formed by wind.",
              },
              {
                title: "Marine landforms",
                statement:
                  "Cliffs, caves, arches, stacks, beaches, spits, bars.",
              },
            ],
            workedExample: {
              problem:
                "Explain how a V-shaped valley forms in the upper course of a river.",
              steps: [
                "In the upper course the river has a steep gradient and high energy.",
                "Downward and lateral erosion cuts into the valley sides.",
                "The result is a narrow valley with steep sides shaped like a V.",
              ],
              answer:
                "High-energy vertical erosion in the upper course cuts a narrow V-shaped valley",
            },
            commonMistakes: [
              "Confusing erosion (removal) with deposition (laying down)",
              "Thinking all rivers deposit in the upper course — they erode there",
              "Forgetting that wind and ice are also agents of erosion",
            ],
            realLifeLink:
              "The Tana River delta supports rice irrigation and wildlife, while coastal erosion threatens Kenyan beaches and settlements.",
            diagrams: [agentsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Erosion",
              statement:
                "Wearing away and removal of rock and soil by agents such as water, ice, wind and waves.",
            },
            {
              kind: "definition",
              title: "Deposition",
              statement:
                "Laying down of eroded material when the agent's energy decreases.",
            },
            {
              kind: "principle",
              title: "Energy controls erosion",
              statement:
                "Fast-flowing agents erode; slow or spreading agents deposit.",
            },
          ],
          questions: [
            q1(
              "geo11b-ed-01",
              "foundation",
              "Erosion is:",
              mcq(
                [
                  "The laying down of sediment",
                  "The wearing away and removal of rock and soil by natural agents",
                  "The breakdown of rock in place",
                  "The building of a delta",
                ],
                1,
              ),
              "The wearing away and removal of rock and soil",
              ["Erosion involves removal of material."],
            ),
            q1(
              "geo11b-ed-02",
              "foundation",
              "Which of the following is NOT an agent of erosion?",
              mcq(["Rivers", "Glaciers", "Wind", "Earthquakes"], 3),
              "Earthquakes",
              ["Earthquakes are tectonic, not erosion agents."],
            ),
            q1(
              "geo11b-ed-03",
              "foundation",
              "Deposition occurs when:",
              mcq(
                [
                  "The agent's energy increases",
                  "The agent's energy decreases and it drops its load",
                  "The rock is weathered",
                  "A glacier melts completely",
                ],
                1,
              ),
              "The agent's energy decreases and it drops its load",
              ["Deposition happens when energy falls."],
            ),
            q1(
              "geo11b-ed-04",
              "foundation",
              "Sand dunes are formed by the action of:",
              mcq(["Rivers", "Glaciers", "Wind", "Waves"], 2),
              "Wind",
              ["Wind deposits sand as dunes."],
            ),
            q1(
              "geo11b-ed-05",
              "foundation",
              "A V-shaped valley is typically found in the:",
              mcq(
                ["Lower course of a river", "Middle course of a river", "Upper course of a river", "River mouth"],
                2,
              ),
              "Upper course of a river",
              ["Upper course has steep vertical erosion."],
            ),
            q1(
              "geo11b-ed-06",
              "foundation",
              "Which landform is created by glacial erosion?",
              mcq(
                ["Sand dune", "U-shaped valley", "River delta", "Wave-cut platform"],
                1,
              ),
              "U-shaped valley",
              ["Glaciers carve U-shaped valleys."],
            ),
            q1(
              "geo11b-ed-07",
              "foundation",
              "A river delta forms where the river:",
              mcq(
                [
                  "Has its steepest gradient",
                  "Meets a sea or lake and deposits its sediment",
                  "Is flowing underground",
                  "Crosses a desert",
                ],
                1,
              ),
              "Meets a sea or lake and deposits its sediment",
              ["Deltas form at river mouths."],
            ),
            q1(
              "geo11b-ed-08",
              "foundation",
              "Waves erode coastlines mainly by:",
              mcq(
                ["Solution only", "Hydraulic action and abrasion", "Deflation", "Plucking"],
                1,
              ),
              "Hydraulic action and abrasion",
              ["Waves erode by force and grinding."],
            ),
            q1(
              "geo11b-ed-09",
              "foundation",
              "Meanders are associated with the:",
              mcq(
                ["Upper course of a river", "Middle course of a river", "Desert", "Coastline"],
                1,
              ),
              "Middle course of a river",
              ["Meanders form where gradient is gentler."],
            ),
            q1(
              "geo11b-ed-10",
              "standard",
              "Explain how rivers erode their beds and banks.",
              text([
                "rivers erode by hydraulic action (force of water), abrasion (sediment grinding the bed), attrition (particles colliding) and solution (dissolving soluble rock)",
                "hydraulic action, abrasion, attrition and solution",
              ]),
              "Hydraulic action, abrasion, attrition and solution",
              ["Name the four processes of river erosion."],
            ),
            q1(
              "geo11b-ed-11",
              "standard",
              "Explain the formation of a river delta.",
              text([
                "when a river reaches the sea or a lake its energy decreases and it deposits its sediment, building up land that extends into the water as a delta",
                "river deposits sediment where its energy drops at the sea or lake",
              ]),
              "River deposits sediment where its energy drops at the sea or lake",
              ["Low energy at mouth = deposition = delta."],
            ),
            q1(
              "geo11b-ed-12",
              "standard",
              "Describe how glaciers erode the landscape.",
              text([
                "glaciers erode by plucking (freezing onto and pulling away bedrock) and abrasion (grinding rock beneath the ice), carving U-shaped valleys, cirques and fjords",
                "plucking and abrasion carve U-shaped valleys and cirques",
              ]),
              "Plucking and abrasion carve U-shaped valleys and cirques",
              ["Glacial erosion uses plucking and abrasion."],
            ),
            q1(
              "geo11b-ed-13",
              "standard",
              "Explain the formation of a coastal cliff, cave, arch and stack.",
              text([
                "waves erode a weakness in the cliff to form a cave; the cave deepens and breaks through to form an arch; the arch collapses leaving an isolated stack",
                "waves cut a cave, then an arch, which collapses into a stack",
              ]),
              "Waves cut a cave, then an arch, which collapses into a stack",
              ["Sequence: cave, arch, stack."],
            ),
            q1(
              "geo11b-ed-14",
              "standard",
              "Explain how wind erodes and deposits material in desert areas.",
              text([
                "wind erodes by deflation (lifting loose particles) and abrasion (sandblasting rock); it deposits sand as dunes and fine silt as loess",
                "deflation and abrasion erode; dunes and loess are deposited",
              ]),
              "Deflation and abrasion erode; dunes and loess are deposited",
              ["Wind erodes by deflation/abrasion, deposits dunes and loess."],
            ),
            q1(
              "geo11b-ed-15",
              "standard",
              "Name two depositional landforms created by glaciers.",
              text([
                "moraines and drumlins; also eskers and outwash plains",
                "moraines and drumlins",
              ]),
              "Moraines and drumlins (or eskers, outwash plains)",
              ["Glacial deposits include moraines and drumlins."],
            ),
            q1(
              "geo11b-ed-16",
              "standard",
              "Explain why a river deposits more material in its lower course than its upper course.",
              text([
                "in the lower course the gradient is gentle and the river's energy and speed decrease, so it cannot carry its load and deposits sediment",
                "gentle gradient lowers energy so sediment is deposited",
              ]),
              "Gentle gradient lowers energy so sediment is deposited",
              ["Energy decreases downstream → deposition."],
            ),
            q1(
              "geo11b-ed-17",
              "standard",
              "Describe two ways human activities increase erosion in Kenya.",
              text([
                "deforestation removes protective vegetation so rain hits soil directly; overgrazing and poor farming methods leave soil bare and easily eroded",
                "deforestation and overgrazing leave soil exposed to erosion",
              ]),
              "Deforestation and overgrazing expose soil to erosion",
              ["Removing vegetation cover accelerates erosion."],
            ),
            q1(
              "geo11b-ed-18",
              "standard",
              "What is a drainage basin?",
              text([
                "the area of land drained by a river and its tributaries",
                "land area drained by a river system",
              ]),
              "The area of land drained by a river and its tributaries",
              ["Drainage basin = river's catchment area."],
            ),
            bq(
              {
                key: "geo11b-ed-19",
                difficulty: "advanced",
                prompt:
                  "Compare the erosion and deposition work of rivers and glaciers.",
                answer: text([
                  "rivers erode by water force and sediment and deposit flood plains, deltas and levees; glaciers erode by plucking and abrasion and deposit moraines, drumlins and eskers",
                  "rivers erode with water, glaciers with ice; both deposit distinctive landforms",
                ]),
                finalAnswer:
                  "Rivers erode by water and deposit deltas/flood plains; glaciers erode by ice and deposit moraines/drumlins",
                steps: [
                  [
                    "Rivers erode by hydraulic action, abrasion, attrition and solution.",
                    "Describe river erosion.",
                    "M1",
                  ],
                  [
                    "Glaciers erode by plucking and abrasion.",
                    "Describe glacial erosion.",
                    "A1",
                  ],
                  [
                    "Rivers deposit deltas/flood plains; glaciers deposit moraines/drumlins.",
                    "Contrast the depositional landforms.",
                    "A1",
                  ],
                ],
                notes: ["Award marks for erosion and deposition contrasts."],
              },
            ),
            q1(
              "geo11b-ed-20",
              "standard",
              "Explain how a river terrace forms.",
              text([
                "a river deposits sediment on its flood plain during floods; later it cuts down and erodes, leaving the old flood-plain surface as a raised terrace",
                "old flood plain left raised after the river erodes downward",
              ]),
              "Old flood plain left raised after the river erodes downward",
              ["Terrace = abandoned flood plain."],
            ),
            q1(
              "geo11b-ed-21",
              "advanced",
              "Evaluate the impact of soil erosion on farming in Kenya.",
              text([
                "soil erosion removes fertile topsoil, reduces crop yields, silts up dams and rivers, causes loss of farm income and can lead to land abandonment; it is worsened by deforestation and overgrazing",
                "it removes fertile soil, lowers yields and silts water bodies",
              ]),
              "It removes fertile soil, lowers yields and silts water bodies",
              ["Weigh effects on yields and water bodies."],
            ),
            q1(
              "geo11b-ed-22",
              "advanced",
              "Explain the sequence of landform development from a cave to a stack on a Kenyan coastline.",
              text([
                "waves erode a weakness in a cliff to form a cave; continued erosion enlarges the cave until it breaks through as an arch; the arch eventually collapses leaving an isolated stack",
                "cave, arch, stack in that order",
              ]),
              "Cave → arch → stack",
              ["Order matters: cave, arch, stack."],
            ),
            bq(
              {
                key: "geo11b-ed-23",
                difficulty: "advanced",
                prompt:
                  "Explain the formation of three depositional landforms created by different agents.",
                answer: text([
                  "river delta (sediment deposited where a river meets the sea), sand dune (wind-deposited sand), moraine (glacier-deposited debris)",
                  "delta, dune and moraine",
                ]),
                finalAnswer:
                  "Delta by rivers, dune by wind, moraine by glaciers",
                steps: [
                  [
                    "Delta: river deposits sediment at its mouth.",
                    "Landform plus agent.",
                    "B1",
                  ],
                  [
                    "Dune: wind deposits sand in deserts.",
                    "Landform plus agent.",
                    "B1",
                  ],
                  [
                    "Moraine: glacier deposits debris as it melts.",
                    "Landform plus agent.",
                    "B1",
                  ],
                ],
                notes: ["Accept any three correct landform-agent pairs."],
              },
            ),
            q1(
              "geo11b-ed-24",
              "advanced",
              "How does the gradient of a river affect its erosional and depositional work?",
              text([
                "steep gradients give high energy and erosion; gentle gradients lower energy and cause deposition, which is why upper courses erode and lower courses deposit",
                "steep = erosion, gentle = deposition",
              ]),
              "Steep gradients cause erosion; gentle gradients cause deposition",
              ["Gradient controls energy and hence erosion vs deposition."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "weather-climate-and-hazards",
      title: "Weather, Climate and Hazards",
      description:
        "Explain elements and factors of weather and climate, forecasting, climate change and natural hazards in Kenya.",
      concepts: [
        makeConcept({
          slug: "elements-of-weather-and-climate",
          title: "Elements of weather and climate",
          summary:
            "Describe the elements of weather, their instruments, and the factors controlling temperature and rainfall in Kenya.",
          lesson: {
            objectives: [
              "Distinguish weather from climate",
              "Identify the elements of weather and their instruments",
              "Explain factors affecting temperature and rainfall in Kenya",
            ],
            explanation: [
              "Weather is the state of the atmosphere at a particular place and time (day to day); climate is the average weather conditions of a place over a long period (30 years or more). Kenya's weather changes daily but its climate zones are stable.",
              "The elements of weather are temperature, atmospheric pressure, wind, humidity, rainfall, cloud cover and sunshine. They are measured with instruments: thermometer (temperature), barometer (pressure), anemometer (wind speed), wind vane (wind direction), hygrometer (humidity), rain gauge (rainfall) and sunshine recorder.",
              "Temperature is affected by latitude (equatorial Kenya is hot), altitude (temperature falls about 1°C per 100 m rise — hence the cool highlands), distance from the sea (coastal areas have smaller temperature range) and aspect.",
              "Rainfall in Kenya is controlled mainly by altitude and relief (orographic effect), wind systems (monsoons and the ITCZ) and bodies of water. The ITCZ moves north and south with the sun, bringing the long rains (March-May) and short rains (October-December). Windward slopes of mountains receive more rain than leeward slopes.",
              "Kenya's climate zones range from hot and dry in the north-east (e.g. Mandera, Wajir) through semi-arid to humid highlands (e.g. Kericho, Nyeri) and the humid Lake Victoria basin (Kisumu). Climate strongly determines farming, settlement and water availability.",
            ],
            keyFacts: [
              {
                title: "Weather",
                statement:
                  "State of the atmosphere at a particular place and time.",
              },
              {
                title: "Climate",
                statement:
                  "Average weather conditions over a long period (30+ years).",
              },
              {
                title: "Elements of weather",
                statement:
                  "Temperature, pressure, wind, humidity, rainfall, cloud, sunshine.",
              },
              {
                title: "Altitude and temperature",
                statement:
                  "Temperature falls about 1 degree C per 100 m rise in altitude.",
              },
              {
                title: "ITCZ",
                statement:
                  "Zone of low pressure near the equator that brings Kenya's rains.",
              },
            ],
            workedExample: {
              problem:
                "Nairobi is about 1,800 m above sea level while Mombasa is near sea level. Explain why Nairobi is cooler than Mombasa.",
              steps: [
                "Temperature decreases with altitude at about 1 degree C per 100 m.",
                "Nairobi is 1,800 m higher than Mombasa.",
                "Nairobi is therefore about 18 degrees C cooler on average.",
              ],
              answer:
                "Nairobi is cooler because temperature falls about 1 degree C per 100 m of altitude",
            },
            commonMistakes: [
              "Confusing weather (short-term) with climate (long-term average)",
              "Thinking all of Kenya has the same climate — zones vary greatly",
              "Ignoring altitude as the main control of temperature in Kenya",
            ],
            realLifeLink:
              "Kenyan farmers use the long and short rains to plan planting; the Kenya Meteorological Department issues forecasts to guide them.",
            diagrams: [weatherTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Weather",
              statement:
                "State of the atmosphere at a particular place and time.",
            },
            {
              kind: "definition",
              title: "Climate",
              statement:
                "Average weather conditions of a place over a long period.",
            },
            {
              kind: "principle",
              title: "Altitude and temperature",
              statement:
                "Temperature decreases by about 1 degree C for every 100 m rise in altitude.",
            },
          ],
          questions: [
            q1(
              "geo11b-cl-01",
              "foundation",
              "Weather is best defined as:",
              mcq(
                [
                  "Average conditions over 30 years",
                  "The state of the atmosphere at a particular place and time",
                  "The pattern of seasons",
                  "The amount of rainfall in a year",
                ],
                1,
              ),
              "The state of the atmosphere at a particular place and time",
              ["Weather is short-term."],
            ),
            q1(
              "geo11b-cl-02",
              "foundation",
              "Climate is:",
              mcq(
                [
                  "Today's temperature",
                  "Average weather conditions of a place over a long period",
                  "A single rainstorm",
                  "The direction of the wind",
                ],
                1,
              ),
              "Average weather conditions over a long period",
              ["Climate is a long-term average."],
            ),
            q1(
              "geo11b-cl-03",
              "foundation",
              "Which instrument measures atmospheric pressure?",
              mcq(
                ["Thermometer", "Barometer", "Anemometer", "Rain gauge"],
                1,
              ),
              "Barometer",
              ["Barometer measures pressure."],
            ),
            q1(
              "geo11b-cl-04",
              "foundation",
              "An anemometer is used to measure:",
              mcq(
                ["Temperature", "Wind speed", "Rainfall", "Humidity"],
                1,
              ),
              "Wind speed",
              ["Anemometer measures wind speed."],
            ),
            q1(
              "geo11b-cl-05",
              "foundation",
              "Which of the following is an element of weather?",
              mcq(
                ["Soil type", "Atmospheric pressure", "Population density", "Crop yield"],
                1,
              ),
              "Atmospheric pressure",
              ["Pressure is an element of weather."],
            ),
            q1(
              "geo11b-cl-06",
              "foundation",
              "Temperature in Kenya generally decreases as altitude:",
              mcq(
                ["Decreases", "Increases", "Stays the same", "Depends on soil"],
                0,
              ),
              "Decreases",
              ["Higher altitude = cooler."],
            ),
            q1(
              "geo11b-cl-07",
              "foundation",
              "The ITCZ is important to Kenya because it brings:",
              mcq(
                ["Snow", "Rainfall", "Desert winds", "Tsunamis"],
                1,
              ),
              "Rainfall",
              ["ITCZ movement brings the rains."],
            ),
            q1(
              "geo11b-cl-08",
              "foundation",
              "Which Kenyan town has a hot, dry climate?",
              mcq(
                ["Kericho", "Nyeri", "Mandera", "Kisumu"],
                2,
              ),
              "Mandera",
              ["North-eastern Kenya is arid."],
            ),
            q1(
              "geo11b-cl-09",
              "foundation",
              "Humidity is measured using a:",
              mcq(
                ["Thermometer", "Barometer", "Hygrometer", "Rain gauge"],
                2,
              ),
              "Hygrometer",
              ["Hygrometer measures humidity."],
            ),
            q1(
              "geo11b-cl-10",
              "standard",
              "Explain how altitude affects temperature in Kenya.",
              text([
                "as altitude increases temperature decreases at about 1 degree C per 100 m; this is why the Kenyan highlands are cooler than the coastal lowlands",
                "temperature falls about 1 degree C per 100 m rise in altitude",
              ]),
              "Temperature falls about 1 degree C per 100 m rise in altitude",
              ["Altitude and temperature are inversely related."],
            ),
            q1(
              "geo11b-cl-11",
              "standard",
              "Explain orographic (relief) rainfall using a Kenyan mountain example.",
              text([
                "moist winds are forced to rise over mountains such as Mt Kenya; the air cools and condenses to give rain on the windward slope, while the leeward side is drier",
                "windward slopes get rain as air rises and cools; leeward side is dry",
              ]),
              "Windward slopes get rain as air rises and cools; leeward side is dry",
              ["Rising air cools and condenses over mountains."],
            ),
            q1(
              "geo11b-cl-12",
              "standard",
              "Explain how the ITCZ influences Kenya's rainfall seasons.",
              text([
                "as the ITCZ moves north and south with the sun it brings the long rains around March-May and the short rains around October-December to most parts of Kenya",
                "ITCZ migration brings the long and short rains",
              ]),
              "ITCZ migration brings the long and short rains",
              ["ITCZ position controls rainy seasons."],
            ),
            q1(
              "geo11b-cl-13",
              "standard",
              "Explain why the coastal strip of Kenya has a smaller temperature range than the interior.",
              text([
                "the Indian Ocean moderates temperatures, keeping coastal areas warm at night and not too hot by day, giving a smaller daily and annual range",
                "the ocean moderates coastal temperatures giving a smaller range",
              ]),
              "The ocean moderates coastal temperatures giving a smaller range",
              ["Water has high specific heat capacity."],
            ),
            q1(
              "geo11b-cl-14",
              "standard",
              "State three factors that control rainfall in Kenya.",
              text([
                "altitude and relief (orographic effect), wind systems such as the ITCZ and monsoons, and distance from the sea or large water bodies",
                "relief, wind systems and the ITCZ",
              ]),
              "Relief, wind systems (ITCZ/monsoons) and water bodies",
              ["Relief, winds and water bodies control rain."],
            ),
            q1(
              "geo11b-cl-15",
              "standard",
              "Explain how a climate graph can be used to describe a place's climate.",
              text([
                "a climate graph plots average monthly temperature and rainfall; from it you can identify temperature range, rainy seasons and whether the place is wet or dry",
                "it plots monthly temperature and rainfall to show seasons and totals",
              ]),
              "It plots monthly temperature and rainfall to show seasons and totals",
              ["Climate graphs show monthly averages."],
            ),
            q1(
              "geo11b-cl-16",
              "standard",
              "Why is Kisumu warmer and wetter than a place at the same altitude in the north-east?",
              text([
                "Kisumu lies near Lake Victoria and receives moisture-bearing winds from the lake and the ITCZ, while the north-east is far from moisture sources and in a rain shadow",
                "proximity to Lake Victoria and ITCZ gives Kisumu more moisture",
              ]),
              "Proximity to Lake Victoria and ITCZ gives Kisumu more moisture",
              ["Lake Victoria adds moisture."],
            ),
            q1(
              "geo11b-cl-17",
              "standard",
              "Explain the effect of monsoon winds on Kenya's climate.",
              text([
                "the south-east and south-west monsoons bring moist air from the Indian Ocean and Congo basin, producing rain when they converge over Kenya",
                "monsoon winds bring moist ocean and basin air causing rain",
              ]),
              "Monsoon winds bring moist air causing rain over Kenya",
              ["Monsoons carry moisture to Kenya."],
            ),
            q1(
              "geo11b-cl-18",
              "standard",
              "What is the difference between the long rains and the short rains in Kenya?",
              text([
                "the long rains fall around March-May and are heavier and more reliable; the short rains fall around October-December and are less reliable",
                "long rains March-May heavy; short rains October-December lighter",
              ]),
              "Long rains March-May are heavy; short rains October-December are lighter",
              ["Two rainy seasons with different reliability."],
            ),
            bq(
              {
                key: "geo11b-cl-19",
                difficulty: "advanced",
                prompt:
                  "Explain how relief and wind systems combine to cause Kenya's rainfall pattern.",
                answer: text([
                  "moisture-bearing winds such as monsoons and the ITCZ bring rain; mountains force air to rise so windward slopes get orographic rain while leeward areas are dry",
                  "winds bring moisture; mountains cause rain on windward slopes and dryness leeward",
                ]),
                finalAnswer:
                  "Winds bring moisture and mountains cause orographic rain on windward slopes",
                steps: [
                  [
                    "ITCZ and monsoons bring moisture-bearing winds.",
                    "Identify the moisture source.",
                    "M1",
                  ],
                  [
                    "Mountains force air to rise, cooling and condensing on windward slopes.",
                    "Explain orographic rainfall.",
                    "A1",
                  ],
                  [
                    "Leeward slopes and lowlands receive less rain.",
                    "State the dry side.",
                    "A1",
                  ],
                ],
                notes: ["Award marks for wind source, relief effect and dry areas."],
              },
            ),
            q1(
              "geo11b-cl-20",
              "advanced",
              "Evaluate the importance of weather forecasting for Kenyan farmers.",
              text([
                "accurate forecasts help farmers choose planting dates, apply fertilizer and pesticides at the right time and plan irrigation, reducing losses from drought or floods; however forecasts are not always accurate",
                "forecasts guide planting and reduce losses though they are not perfect",
              ]),
              "Forecasts guide planting and reduce losses though they are not perfect",
              ["Weigh benefits against accuracy limits."],
            ),
            q1(
              "geo11b-cl-21",
              "advanced",
              "Explain why Kenya has such varied climate zones despite lying near the equator.",
              text([
                "altitude differences from sea level to over 3,000 m cause large temperature differences, while relief, distance from the sea and the ITCZ create contrasting wet and dry zones",
                "altitude, relief and distance from the sea create varied climates",
              ]),
              "Altitude, relief and distance from the sea create varied climates",
              ["Topography overrides equatorial expectation."],
            ),
            q1(
              "geo11b-cl-22",
              "advanced",
              "A student claims 'weather and climate are the same thing.' Refute the claim.",
              text([
                "weather is the short-term state of the atmosphere on a given day; climate is the long-term average over about 30 years, so they are different in time scale",
                "weather is short-term, climate is a long-term average",
              ]),
              "Weather is short-term; climate is a long-term average",
              ["Time scale is the key difference."],
            ),
            bq(
              {
                key: "geo11b-cl-23",
                difficulty: "advanced",
                prompt:
                  "Describe the elements of weather and give the instrument used to measure each of three of them.",
                answer: text([
                  "elements: temperature, pressure, wind, humidity, rainfall, cloud, sunshine; e.g. thermometer for temperature, barometer for pressure, rain gauge for rainfall",
                  "temperature, pressure, wind, humidity, rainfall with matching instruments",
                ]),
                finalAnswer:
                  "Temperature, pressure, wind, humidity, rainfall measured by thermometer, barometer, anemometer, hygrometer, rain gauge",
                steps: [
                  [
                    "List at least four elements of weather.",
                    "Recall the elements.",
                    "B1",
                  ],
                  [
                    "Match three instruments correctly, e.g. thermometer, barometer, rain gauge.",
                    "Match element to instrument.",
                    "A1",
                  ],
                ],
                notes: ["Award 1 mark for elements, 1 for three correct instruments."],
              },
            ),
          ],
        }),
        makeConcept({
          slug: "climate-change-forecasting-and-hazards",
          title: "Climate change, forecasting and hazards",
          summary:
            "Explain the greenhouse effect and climate change, weather forecasting methods and the impact of natural hazards on Kenya.",
          lesson: {
            objectives: [
              "Explain the greenhouse effect and causes of climate change",
              "Describe how weather is forecast",
              "Explain the effects of climate change and natural hazards in Kenya",
            ],
            explanation: [
              "The greenhouse effect is the natural trapping of heat by gases such as carbon dioxide, methane and water vapour in the atmosphere. Without it Earth would be too cold. However, human activities — burning fossil fuels, deforestation and industrial emissions — increase these gases, causing enhanced global warming and climate change.",
              "Climate change is a long-term shift in global or regional climate patterns. In Kenya it is linked to more erratic rainfall, longer droughts, intense floods, rising temperatures and shrinking of glaciers on Mt Kenya and Mt Kilimanjaro. It threatens agriculture, water supplies and food security.",
              "Weather forecasting uses data from weather stations, satellites, weather balloons, radar and computer models. Meteorologists analyse pressure systems, isobars and fronts to predict rain, temperature and wind. The Kenya Meteorological Department issues forecasts and warnings through radio, TV and mobile phones.",
              "Natural hazards in Kenya include drought, floods, landslides, thunderstorms and heat waves. Drought causes crop failure, livestock loss and hunger (common in ASALs). Floods occur when heavy rains swell rivers such as the Tana, overflowing banks and destroying homes and farms. Landslides follow saturated slopes in highland areas.",
              "Kenya responds through the National Drought Management Authority, climate-smart agriculture, tree planting, early warning systems and disaster preparedness plans. Mitigation means reducing causes (e.g. planting trees), while adaptation means coping with effects (e.g. drought-resistant crops).",
            ],
            keyFacts: [
              {
                title: "Greenhouse effect",
                statement:
                  "Greenhouse gases trap heat in the atmosphere.",
              },
              {
                title: "Climate change",
                statement:
                  "Long-term shift in climate patterns, partly caused by human activity.",
              },
              {
                title: "Forecasting tools",
                statement:
                  "Satellites, radar, weather stations, balloons and computer models.",
              },
              {
                title: "Kenya's hazards",
                statement:
                  "Drought, floods, landslides and heat waves.",
              },
              {
                title: "Mitigation vs adaptation",
                statement:
                  "Mitigation reduces causes; adaptation copes with effects.",
              },
            ],
            workedExample: {
              problem:
                "Explain how deforestation contributes to climate change.",
              steps: [
                "Trees absorb carbon dioxide and release oxygen.",
                "Deforestation removes trees and releases stored carbon when wood is burned.",
                "More CO2 stays in the atmosphere, enhancing the greenhouse effect.",
              ],
              answer:
                "Deforestation reduces CO2 absorption and releases stored carbon, enhancing warming",
            },
            commonMistakes: [
              "Thinking all greenhouse gases are bad — the natural effect is essential",
              "Confusing weather forecasting with climate prediction",
              "Ignoring that climate change affects rainfall patterns, not just temperature",
            ],
            realLifeLink:
              "Kenya's farmers receive SMS weather forecasts from the Meteorological Department to decide when to plant maize.",
            diagrams: [greenhouseFlow, hazardNet],
          },
          principles: [
            {
              kind: "definition",
              title: "Greenhouse effect",
              statement:
                "Greenhouse gases trap outgoing heat in the atmosphere.",
            },
            {
              kind: "definition",
              title: "Climate change",
              statement:
                "Long-term change in climate patterns, partly human-caused.",
            },
            {
              kind: "principle",
              title: "Hazard response",
              statement:
                "Mitigation reduces causes; adaptation copes with effects.",
            },
          ],
          questions: [
            q1(
              "geo11b-cc-01",
              "foundation",
              "The greenhouse effect is:",
              mcq(
                [
                  "The heating of Earth by the sun directly",
                  "The trapping of heat by greenhouse gases in the atmosphere",
                  "The burning of fossil fuels",
                  "The reflection of sunlight by clouds",
                ],
                1,
              ),
              "The trapping of heat by greenhouse gases in the atmosphere",
              ["Greenhouse gases trap outgoing heat."],
            ),
            q1(
              "geo11b-cc-02",
              "foundation",
              "Which gas is the main greenhouse gas from human activity?",
              mcq(
                ["Oxygen", "Carbon dioxide", "Nitrogen", "Helium"],
                1,
              ),
              "Carbon dioxide",
              ["CO2 is the main anthropogenic greenhouse gas."],
            ),
            q1(
              "geo11b-cc-03",
              "foundation",
              "Climate change refers to:",
              mcq(
                [
                  "A change in weather over one day",
                  "Long-term shifts in climate patterns",
                  "The movement of clouds",
                  "A single heavy rainfall event",
                ],
                1,
              ),
              "Long-term shifts in climate patterns",
              ["Climate change is long-term."],
            ),
            q1(
              "geo11b-cc-04",
              "foundation",
              "Weather forecasting relies on data from all EXCEPT:",
              mcq(
                ["Satellites", "Weather radars", "Weather stations", "Ocean tides"],
                3,
              ),
              "Ocean tides",
              ["Tides are not a main forecasting tool."],
            ),
            q1(
              "geo11b-cc-05",
              "foundation",
              "Which of the following is a natural hazard common in Kenya's ASALs?",
              mcq(
                ["Floods", "Drought", "Tsunami", "Hurricane"],
                1,
              ),
              "Drought",
              ["ASALs suffer frequent drought."],
            ),
            q1(
              "geo11b-cc-06",
              "foundation",
              "Deforestation contributes to climate change because it:",
              mcq(
                [
                  "Increases rainfall",
                  "Reduces CO2 absorption and releases stored carbon",
                  "Cools the atmosphere",
                  "Has no effect on climate",
                ],
                1,
              ),
              "Reduces CO2 absorption and releases stored carbon",
              ["Trees store carbon; removing them releases it."],
            ),
            q1(
              "geo11b-cc-07",
              "foundation",
              "Adaptation to climate change means:",
              mcq(
                [
                  "Stopping all emissions",
                  "Coping with the effects of climate change",
                  "Predicting the weather",
                  "Measuring temperature",
                ],
                1,
              ),
              "Coping with the effects of climate change",
              ["Adaptation = coping with effects."],
            ),
            q1(
              "geo11b-cc-08",
              "foundation",
              "The Kenya Meteorological Department provides:",
              mcq(
                [
                  "Agricultural loans",
                  "Weather forecasts and warnings",
                  "Health services",
                  "Road construction",
                ],
                1,
              ),
              "Weather forecasts and warnings",
              ["KMD issues weather forecasts."],
            ),
            q1(
              "geo11b-cc-09",
              "foundation",
              "A landslide in Kenya is most likely to occur:",
              mcq(
                [
                  "On flat dry plains",
                  "On steep slopes after heavy rain",
                  "In deserts",
                  "At sea level",
                ],
                1,
              ),
              "On steep slopes after heavy rain",
              ["Saturated steep slopes fail."],
            ),
            q1(
              "geo11b-cc-10",
              "standard",
              "Explain the enhanced greenhouse effect.",
              text([
                "human activities add extra greenhouse gases such as CO2 and methane to the atmosphere, so more outgoing heat is trapped, causing global warming and climate change",
                "extra greenhouse gases trap more heat causing warming",
              ]),
              "Extra greenhouse gases trap more heat causing warming",
              ["Human emissions enhance the natural effect."],
            ),
            q1(
              "geo11b-cc-11",
              "standard",
              "Describe three ways in which weather is forecast.",
              text([
                "using data from weather stations and satellites, analysing pressure systems and fronts on weather maps, and computer models run by meteorologists",
                "satellites, weather maps of pressure systems, and computer models",
              ]),
              "Satellites, weather maps and computer models",
              ["Data collection plus modelling."],
            ),
            q1(
              "geo11b-cc-12",
              "standard",
              "Explain how climate change affects agriculture in Kenya.",
              text([
                "erratic rainfall causes crop failure and drought; rising temperatures favour pests and reduce yields; floods destroy farms; food security is threatened",
                "erratic rains, heat and floods reduce yields and threaten food security",
              ]),
              "Erratic rains, heat and floods reduce yields and threaten food security",
              ["Climate change disrupts farming."],
            ),
            q1(
              "geo11b-cc-13",
              "standard",
              "Explain two causes of floods in Kenya.",
              text([
                "prolonged heavy rainfall, especially during the long rains, can overwhelm rivers such as the Tana; also rapid runoff from deforested or saturated catchments increases flooding",
                "heavy prolonged rain and rapid runoff from catchments",
              ]),
              "Heavy prolonged rain and rapid runoff from catchments",
              ["Rainfall plus runoff control floods."],
            ),
            q1(
              "geo11b-cc-14",
              "standard",
              "State two effects of drought on Kenyan communities.",
              text([
                "crop failure and food shortage; loss of livestock and income leading to hunger and need for relief food",
                "crop failure, livestock loss and hunger",
              ]),
              "Crop failure, livestock loss and hunger",
              ["Drought affects food and income."],
            ),
            q1(
              "geo11b-cc-15",
              "standard",
              "Explain how burning fossil fuels causes climate change.",
              text([
                "burning coal, oil and gas releases carbon dioxide and other greenhouse gases; these accumulate in the atmosphere and trap more heat, causing global warming",
                "fossil fuel burning releases greenhouse gases that trap heat",
              ]),
              "Fossil fuel burning releases greenhouse gases that trap heat",
              ["Emissions enhance the greenhouse effect."],
            ),
            q1(
              "geo11b-cc-16",
              "standard",
              "Why are the glaciers on Mt Kenya and Mt Kilimanjaro shrinking?",
              text([
                "rising temperatures from climate change cause ice to melt faster than it is replaced by snowfall",
                "warmer temperatures melt glaciers faster than snow replaces them",
              ]),
              "Warmer temperatures melt glaciers faster than snow replaces them",
              ["Warming causes net ice loss."],
            ),
            q1(
              "geo11b-cc-17",
              "standard",
              "Distinguish between mitigation and adaptation to climate change, giving an example of each.",
              text([
                "mitigation reduces the causes, e.g. planting trees or using clean energy; adaptation copes with effects, e.g. growing drought-resistant crops",
                "mitigation reduces causes (trees); adaptation copes with effects (drought crops)",
              ]),
              "Mitigation reduces causes (trees); adaptation copes with effects (drought crops)",
              ["Mitigate causes, adapt to effects."],
            ),
            q1(
              "geo11b-cc-18",
              "standard",
              "Explain how early warning systems help Kenya cope with hazards.",
              text([
                "early warnings alert communities to drought or floods in advance so they can move livestock, store food, reinforce homes and evacuate danger areas, reducing loss of life and property",
                "warnings give time to prepare and evacuate, reducing losses",
              ]),
              "Warnings give time to prepare and evacuate, reducing losses",
              ["Advance notice enables preparedness."],
            ),
            bq(
              {
                key: "geo11b-cc-19",
                difficulty: "advanced",
                prompt:
                  "Explain three human activities that contribute to climate change.",
                answer: text([
                  "burning fossil fuels releases CO2; deforestation removes carbon sinks and releases stored carbon; industrial emissions and agriculture add methane and other greenhouse gases",
                  "fossil fuel burning, deforestation and industrial/agricultural emissions",
                ]),
                finalAnswer:
                  "Burning fossil fuels, deforestation and industrial emissions",
                steps: [
                  [
                    "Burning fossil fuels releases CO2.",
                    "One human cause.",
                    "B1",
                  ],
                  [
                    "Deforestation reduces absorption and releases carbon.",
                    "Second cause.",
                    "B1",
                  ],
                  [
                    "Industrial and agricultural emissions add greenhouse gases.",
                    "Third cause.",
                    "B1",
                  ],
                ],
                notes: ["Award 1 mark per correct activity."],
              },
            ),
            q1(
              "geo11b-cc-20",
              "advanced",
              "Evaluate Kenya's strategies for dealing with drought.",
              text([
                "strategies include early warning, drought-resistant crops, water harvesting, strategic grain reserves and the National Drought Management Authority; they reduce impact but funding and reach remain challenges",
                "early warning and climate-smart agriculture help but funding is limited",
              ]),
              "Early warning and climate-smart agriculture help but funding is limited",
              ["Weigh effectiveness against challenges."],
            ),
            q1(
              "geo11b-cc-21",
              "advanced",
              "Explain the feedback relationship between temperature rise and melting ice.",
              text([
                "as temperatures rise, ice and snow melt exposing darker land or water which absorbs more heat, causing further warming — a positive feedback loop",
                "melting ice exposes dark surfaces that absorb more heat causing more warming",
              ]),
              "Melting ice exposes dark surfaces that absorb more heat causing more warming",
              ["Positive feedback amplifies warming."],
            ),
            q1(
              "geo11b-cc-22",
              "advanced",
              "A headline says 'Kenya faces more floods and droughts due to climate change.' Explain why this is possible.",
              text([
                "climate change makes rainfall more erratic: some seasons bring intense rain causing floods while others bring failed rains causing drought",
                "erratic rainfall causes both floods and drought",
              ]),
              "Erratic rainfall causes both floods and drought",
              ["Variability, not just total rainfall, is the issue."],
            ),
            bq(
              {
                key: "geo11b-cc-23",
                difficulty: "advanced",
                prompt:
                  "Explain how Kenya can reduce its contribution to climate change.",
                answer: text([
                  "plant more trees to absorb CO2, use clean energy such as geothermal and solar, reduce dependence on fossil fuels, practice climate-smart agriculture and protect forests",
                  "tree planting, clean energy, reduced fossil fuel use and climate-smart agriculture",
                ]),
                finalAnswer:
                  "Tree planting, clean energy and reduced fossil fuel use",
                steps: [
                  [
                    "Plant trees and protect forests to absorb CO2.",
                    "Carbon removal strategy.",
                    "M1",
                  ],
                  [
                    "Use clean energy such as geothermal and solar.",
                    "Energy strategy.",
                    "A1",
                  ],
                  [
                    "Reduce fossil fuel use and adopt climate-smart agriculture.",
                    "Emission reduction strategy.",
                    "A1",
                  ],
                ],
                notes: ["Award marks for valid mitigation strategies."],
              },
            ),
            q1(
              "geo11b-cc-24",
              "advanced",
              "Compare drought and flood hazards in terms of their causes and effects on Kenya.",
              text([
                "drought is caused by failed or erratic rains and causes crop failure and hunger; floods are caused by excessive rain and cause destruction of homes, farms and infrastructure",
                "drought = too little rain and hunger; floods = too much rain and destruction",
              ]),
              "Drought = too little rain and hunger; floods = too much rain and destruction",
              ["Contrast causes and impacts."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "economic-geography",
      title: "Economic Geography",
      description:
        "Analyse agriculture, land use, industry, tourism, transport and trade in Kenya.",
      concepts: [
        makeConcept({
          slug: "agriculture-land-use-and-food-security",
          title: "Agriculture, land use and food security",
          summary:
            "Describe farming systems, land use zones, land degradation and food security in Kenya.",
          lesson: {
            objectives: [
              "Identify types of farming in Kenya",
              "Describe land use zones and land degradation",
              "Explain food security and soil conservation methods",
            ],
            explanation: [
              "Agriculture is the backbone of Kenya's economy, employing over half the population. Farming systems vary: nomadic pastoralism (moving livestock seasonally in ASALs), shifting cultivation (slash and burn in western and coastal areas), subsistence mixed farming (crops and animals for family use, common among smallholders) and commercial farming (large-scale production for sale, e.g. tea estates, wheat in Narok, floriculture in Naivasha).",
              "Land use in Kenya reflects climate and soil. The highlands are intensively farmed for tea, coffee, dairy and food crops. The ASALs are used mainly for pastoralism and wildlife conservation. The coastal strip grows coconuts, cashew nuts and fruits, while irrigation schemes like Mwea and Perkerra support rice and maize in dry areas.",
              "Land degradation — the decline in land quality — is caused by deforestation, overgrazing, poor tillage, soil erosion, over-cultivation and population pressure. It reduces soil fertility and crop yields. Soil conservation methods include contour ploughing, terracing, cover crops, afforestation, controlled grazing and agroforestry.",
              "Food security means having reliable access to sufficient, safe and nutritious food. Kenya faces food insecurity due to drought, land degradation, low productivity and poverty. Solutions include improving seeds, irrigation, extension services, food storage and social safety nets.",
              "Kenya's Vision 2030 aims to transform agriculture into a commercial, value-adding sector through irrigation, mechanization and agribusiness, while ensuring food security for all citizens.",
            ],
            keyFacts: [
              {
                title: "Nomadic pastoralism",
                statement:
                  "Moving livestock seasonally to find pasture (ASALs).",
              },
              {
                title: "Subsistence farming",
                statement:
                  "Farming mainly for family consumption.",
              },
              {
                title: "Commercial farming",
                statement:
                  "Large-scale farming for sale (tea, wheat, floriculture).",
              },
              {
                title: "Land degradation",
                statement:
                  "Decline in land quality from overuse, erosion and deforestation.",
              },
              {
                title: "Food security",
                statement:
                  "Reliable access to sufficient, safe, nutritious food.",
              },
              {
                title: "Soil conservation",
                statement:
                  "Terracing, contour ploughing, cover crops, afforestation.",
              },
            ],
            workedExample: {
              problem:
                "Distinguish between subsistence and commercial farming with Kenyan examples.",
              steps: [
                "Subsistence farming produces food mainly for the family.",
                "Commercial farming produces crops for sale on a large scale.",
                "Examples: smallholder maize (subsistence); tea estates and wheat (commercial).",
              ],
              answer:
                "Subsistence feeds the family; commercial sells produce on a large scale",
            },
            commonMistakes: [
              "Confusing subsistence with commercial farming",
              "Thinking all Kenyan land is farmed the same way — land use varies by climate",
              "Ignoring that land degradation reduces long-term productivity",
            ],
            realLifeLink:
              "M-Pesa payments help Kenyan farmers sell produce directly to buyers, improving incomes and reducing dependence on middlemen.",
            diagrams: [farmingTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Subsistence farming",
              statement:
                "Farming primarily to feed the farmer's family.",
            },
            {
              kind: "definition",
              title: "Commercial farming",
              statement:
                "Large-scale farming for sale and profit.",
            },
            {
              kind: "definition",
              title: "Food security",
              statement:
                "Reliable access to sufficient, safe and nutritious food.",
            },
          ],
          questions: [
            q1(
              "geo11b-ag-01",
              "foundation",
              "Subsistence farming is farming mainly for:",
              mcq(
                [
                  "Export",
                  "The farmer's family consumption",
                  "The international market",
                  "Industrial processing",
                ],
                1,
              ),
              "The farmer's family consumption",
              ["Subsistence = family use."],
            ),
            q1(
              "geo11b-ag-02",
              "foundation",
              "Nomadic pastoralism is common in Kenya's:",
              mcq(
                ["Highlands", "ASALs (arid and semi-arid lands)", "Coastal strip", "Lake Victoria basin"],
                1,
              ),
              "ASALs (arid and semi-arid lands)",
              ["Pastoralism suits dry lands."],
            ),
            q1(
              "geo11b-ag-03",
              "foundation",
              "Commercial farming in Kenya includes all EXCEPT:",
              mcq(
                ["Tea estates", "Wheat farming in Narok", "Smallholder maize for family use", "Floriculture in Naivasha"],
                2,
              ),
              "Smallholder maize for family use",
              ["Smallholder maize is subsistence, not commercial."],
            ),
            q1(
              "geo11b-ag-04",
              "foundation",
              "Land degradation means:",
              mcq(
                [
                  "Improving soil fertility",
                  "A decline in land quality",
                  "Building terraces",
                  "Planting trees",
                ],
                1,
              ),
              "A decline in land quality",
              ["Degradation = loss of land quality."],
            ),
            q1(
              "geo11b-ag-05",
              "foundation",
              "Food security means:",
              mcq(
                [
                  "Growing enough food to export",
                  "Reliable access to sufficient, safe and nutritious food",
                  "Storing food for emergencies",
                  "Buying food from shops",
                ],
                1,
              ),
              "Reliable access to sufficient, safe and nutritious food",
              ["Food security is about access and nutrition."],
            ),
            q1(
              "geo11b-ag-06",
              "foundation",
              "Which is a soil conservation method?",
              mcq(
                ["Overgrazing", "Terracing", "Deforestation", "Continuous ploughing"],
                1,
              ),
              "Terracing",
              ["Terracing reduces soil erosion."],
            ),
            q1(
              "geo11b-ag-07",
              "foundation",
              "Mwea and Perkerra are examples of:",
              mcq(
                ["National parks", "Irrigation schemes", "Ports", "Universities"],
                1,
              ),
              "Irrigation schemes",
              ["They supply water for crops."],
            ),
            q1(
              "geo11b-ag-08",
              "foundation",
              "Shifting cultivation involves:",
              mcq(
                [
                  "Growing one crop permanently",
                  "Slash and burn farming then moving to new land",
                  "Irrigating fields year-round",
                  "Keeping livestock indoors",
                ],
                1,
              ),
              "Slash and burn farming then moving to new land",
              ["Shifting cultivation moves after a few seasons."],
            ),
            q1(
              "geo11b-ag-09",
              "foundation",
              "The Kenyan highlands are intensively used for:",
              mcq(
                ["Pastoralism", "Tea, coffee, dairy and food crops", "Fishing", "Mining"],
                1,
              ),
              "Tea, coffee, dairy and food crops",
              ["Highlands suit intensive farming."],
            ),
            q1(
              "geo11b-ag-10",
              "standard",
              "Explain three factors that influence agriculture in Kenya.",
              text([
                "climate and rainfall, soil fertility, and availability of markets and transport; also land tenure and technology",
                "climate, soil and markets/transport",
              ]),
              "Climate, soil fertility and markets/transport",
              ["Physical and economic factors."],
            ),
            q1(
              "geo11b-ag-11",
              "standard",
              "Explain why the ASALs are used mainly for pastoralism.",
              text([
                "ASALs have low and erratic rainfall and poor soils that cannot support reliable crop farming, so livestock that can move to find pasture are kept instead",
                "dry climate and poor soils favour livestock over crops",
              ]),
              "Dry climate and poor soils favour livestock over crops",
              ["Environment dictates land use."],
            ),
            q1(
              "geo11b-ag-12",
              "standard",
              "Describe the role of irrigation in Kenyan agriculture.",
              text([
                "irrigation supplies water to crops during dry periods, allowing all-year-round production of rice, maize and vegetables in schemes such as Mwea and Perkerra",
                "irrigation enables year-round cropping in dry areas",
              ]),
              "Irrigation enables year-round cropping in dry areas",
              ["Water supply extends growing season."],
            ),
            q1(
              "geo11b-ag-13",
              "standard",
              "Explain two causes of land degradation in Kenya.",
              text([
                "deforestation removes vegetation cover exposing soil to erosion; overgrazing and over-cultivation exhaust soil fertility and structure",
                "deforestation and overgrazing/over-cultivation",
              ]),
              "Deforestation and overgrazing/over-cultivation",
              ["Overuse of land causes degradation."],
            ),
            q1(
              "geo11b-ag-14",
              "standard",
              "Explain three soil conservation methods used in Kenya.",
              text([
                "terracing on slopes reduces runoff; contour ploughing follows contours to trap water; planting cover crops and trees protects soil from erosion",
                "terracing, contour ploughing and cover crops/trees",
              ]),
              "Terracing, contour ploughing and cover crops",
              ["Methods reduce erosion and retain fertility."],
            ),
            q1(
              "geo11b-ag-15",
              "standard",
              "Explain why food security is a challenge in Kenya.",
              text([
                "drought and erratic rainfall cause crop failure; land degradation lowers yields; poverty limits farmers' access to inputs; post-harvest losses reduce available food",
                "drought, land degradation, poverty and post-harvest losses",
              ]),
              "Drought, land degradation, poverty and post-harvest losses",
              ["Multiple factors threaten food supply."],
            ),
            q1(
              "geo11b-ag-16",
              "standard",
              "Distinguish between agroforestry and afforestation as conservation methods.",
              text([
                "agroforestry integrates trees with crops on farms; afforestation is planting trees on bare or degraded land to restore vegetation",
                "agroforestry mixes trees with crops; afforestation plants trees on bare land",
              ]),
              "Agroforestry mixes trees with crops; afforestation plants trees on bare land",
              ["Both involve trees but in different settings."],
            ),
            q1(
              "geo11b-ag-17",
              "standard",
              "Explain how population pressure contributes to land degradation.",
              text([
                "growing population forces more land into cultivation, reduces fallow periods, causes overgrazing and deforestation for fuel and settlement, all of which degrade the soil",
                "more people means more farming, less fallow and more overuse of land",
              ]),
              "More people means more farming, less fallow and more overuse of land",
              ["Pressure on land reduces its quality."],
            ),
            q1(
              "geo11b-ag-18",
              "standard",
              "State two ways in which Kenya can improve food security.",
              text([
                "use drought-resistant seed varieties and irrigation; also improve storage to reduce post-harvest losses and support smallholder farmers with credit",
                "improved seeds, irrigation, better storage and farmer support",
              ]),
              "Improved seeds, irrigation, better storage and farmer support",
              ["Productivity plus storage plus support."],
            ),
            bq(
              {
                key: "geo11b-ag-19",
                difficulty: "advanced",
                prompt:
                  "Evaluate the advantages and disadvantages of commercial farming in Kenya.",
                answer: text([
                  "advantages: higher yields, income for farmers, jobs, foreign exchange from exports; disadvantages: soil exhaustion, land concentration, displacement of smallholders and environmental damage",
                  "gains income and yields but can exhaust soil and displace smallholders",
                ]),
                finalAnswer:
                  "Commercial farming brings income and yields but risks soil exhaustion and displacement",
                steps: [
                  [
                    "Advantages: higher yields, income, jobs, export earnings.",
                    "State benefits.",
                    "M1",
                  ],
                  [
                    "Disadvantages: soil exhaustion, land concentration, displacement of smallholders.",
                    "State drawbacks.",
                    "A1",
                  ],
                  [
                    "Conclusion: benefits outweigh if managed sustainably.",
                    "Balanced judgement.",
                    "A1",
                  ],
                ],
                notes: ["Award marks for balanced evaluation."],
              },
            ),
            q1(
              "geo11b-ag-20",
              "standard",
              "Explain how climate change affects food security in Kenya.",
              text([
                "erratic rainfall and drought reduce crop yields and livestock production; floods destroy farms; higher temperatures favour pests; all reduce food availability and increase prices",
                "climate change reduces yields through drought, floods and pests",
              ]),
              "Climate change reduces yields through drought, floods and pests",
              ["Link climate change to food supply."],
            ),
            q1(
              "geo11b-ag-21",
              "advanced",
              "A county has severe soil erosion on its farms. Propose three solutions and justify each.",
              text([
                "terracing reduces runoff on slopes; planting trees and cover crops protects soil; controlled grazing prevents overgrazing; also agroforestry and contour ploughing",
                "terracing, tree planting/cover crops, controlled grazing",
              ]),
              "Terracing, tree planting/cover crops, controlled grazing",
              ["Each solution must address erosion."],
            ),
            q1(
              "geo11b-ag-22",
              "advanced",
              "Explain why land use differs between Kenya's highlands and its ASALs.",
              text([
                "highlands have reliable rain, fertile soils and moderate temperatures supporting intensive crops and dairy; ASALs have poor soils and erratic rain so only drought-resistant crops and livestock are possible",
                "highlands suit intensive farming; ASALs suit pastoralism",
              ]),
              "Highlands suit intensive farming; ASALs suit pastoralism",
              ["Climate and soil determine land use."],
            ),
            bq(
              {
                key: "geo11b-ag-23",
                difficulty: "advanced",
                prompt:
                  "Describe the causes and effects of land degradation in Kenya.",
                answer: text([
                  "causes: deforestation, overgrazing, over-cultivation, poor tillage, population pressure; effects: reduced fertility, lower yields, erosion, silting of dams and food insecurity",
                  "overuse causes degradation which lowers fertility and yields",
                ]),
                finalAnswer:
                  "Overuse (deforestation, overgrazing, over-cultivation) causes degradation, lowering fertility and yields",
                steps: [
                  [
                    "Causes: deforestation, overgrazing, over-cultivation, poor tillage.",
                    "Identify causes.",
                    "M1",
                  ],
                  [
                    "Effects: reduced fertility, erosion, lower yields, silting.",
                    "Identify effects.",
                    "A1",
                  ],
                ],
                notes: ["Award 1 mark for causes, 1 for effects."],
              },
            ),
            q1(
              "geo11b-ag-24",
              "advanced",
              "Evaluate the role of irrigation schemes in solving Kenya's food problems.",
              text([
                "irrigation enables year-round production and reduces dependence on rains, boosting food supply and income; however schemes are expensive, use scarce water and cannot cover all dry areas",
                "irrigation boosts production but is costly and water-limited",
              ]),
              "Irrigation boosts production but is costly and water-limited",
              ["Weigh benefits against limits."],
            ),
          ],
        }),
        makeConcept({
          slug: "industry-tourism-transport-and-trade",
          title: "Industry, tourism, transport and trade",
          summary:
            "Describe the location and types of industry, tourism resources, transport network and trade patterns of Kenya.",
          lesson: {
            objectives: [
              "Identify types of industry and factors of industrial location in Kenya",
              "Describe tourism resources and their economic importance",
              "Explain transport modes and Kenya's trade patterns",
            ],
            explanation: [
              "Industry is the production of goods from raw materials. Types include agro-based industry (processing agricultural products — tea, coffee, dairy, food processing), mineral-based industry (using minerals — cement, steel), manufacturing (assembling products — textiles, pharmaceuticals) and service industries (banking, tourism, transport).",
              "Industrial location in Kenya is influenced by raw material availability, markets, power supply, transport networks, labour and capital. Major industrial centres are Nairobi (manufacturing, services), Mombasa (port, cement, oil refining), Kisumu (fishing, manufacturing) and Athi River (textiles, food processing).",
              "Tourism is a major source of foreign exchange. Kenya's attractions include national parks and reserves (Maasai Mara, Amboseli, Tsavo, Nakuru), beaches along the coast, Mount Kenya and cultural heritage. Tourism creates jobs in hotels, guiding, transport and handicrafts, but faces challenges such as poaching, pollution and seasonality.",
              "Transport links producers to markets. Kenya has road, rail, air and water transport. The Standard Gauge Railway connects Mombasa to Nairobi and inland; the road network is the busiest but suffers congestion; air transport serves international travellers; the port of Mombasa handles most imports and exports. Inland waterways include Lake Victoria ports such as Kisumu.",
              "Trade is the exchange of goods and services. Kenya exports tea, coffee, flowers, vegetables, fish and manufactured goods, mainly to the EU, UK, US and regional markets (EAC, COMESA). It imports machinery, vehicles, petroleum, wheat and manufactured goods. The balance of trade often shows more imports than exports, creating a trade deficit.",
            ],
            keyFacts: [
              {
                title: "Agro-based industry",
                statement:
                  "Processing agricultural products (tea, coffee, dairy).",
              },
              {
                title: "Industrial location factors",
                statement:
                  "Raw materials, markets, power, transport, labour, capital.",
              },
              {
                title: "Tourism",
                statement:
                  "Major foreign exchange earner via parks, beaches and heritage.",
              },
              {
                title: "Transport modes",
                statement:
                  "Road, rail (SGR), air, water (Mombasa port, Lake Victoria).",
              },
              {
                title: "Trade balance",
                statement:
                  "Imports often exceed exports, creating a trade deficit.",
              },
            ],
            workedExample: {
              problem:
                "Explain why most of Kenya's heavy industry is located in Nairobi and Mombasa.",
              steps: [
                "Nairobi is the capital and largest market with good infrastructure.",
                "Mombasa has the main port for importing raw materials and exporting goods.",
                "Both have power supply, labour and transport links.",
              ],
              answer:
                "Nairobi has markets and infrastructure; Mombasa has the port for trade",
            },
            commonMistakes: [
              "Confusing industry with commerce — industry produces goods",
              "Thinking tourism only benefits hotels — it creates many jobs",
              "Ignoring that Kenya imports more than it exports",
            ],
            realLifeLink:
              "The Mombasa-Nairobi Standard Gauge Railway has cut travel time and freight costs, boosting trade between the coast and inland Kenya.",
            diagrams: [industryTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Industry",
              statement:
                "Production of goods from raw materials.",
            },
            {
              kind: "definition",
              title: "Tourism",
              statement:
                "Travel for leisure, business or cultural experience.",
            },
            {
              kind: "principle",
              title: "Industrial location",
              statement:
                "Industry locates near raw materials, markets, power and transport.",
            },
          ],
          questions: [
            q1(
              "geo11b-ec-01",
              "foundation",
              "Agro-based industry processes:",
              mcq(
                [
                  "Minerals",
                  "Agricultural products",
                  "Machinery",
                  "Electronics",
                ],
                1,
              ),
              "Agricultural products",
              ["Agro = agriculture."],
            ),
            q1(
              "geo11b-ec-02",
              "foundation",
              "Which of the following is a mineral-based industry in Kenya?",
              mcq(
                ["Tea processing", "Cement production", "Dairy farming", "Tourism"],
                1,
              ),
              "Cement production",
              ["Cement uses limestone and other minerals."],
            ),
            q1(
              "geo11b-ec-03",
              "foundation",
              "Tourism in Kenya is mainly based on:",
              mcq(
                [
                  "Heavy industry",
                  "Wildlife, beaches and cultural heritage",
                  "Mining",
                  "Manufacturing",
                ],
                1,
              ),
              "Wildlife, beaches and cultural heritage",
              ["Safari and coast drive tourism."],
            ),
            q1(
              "geo11b-ec-04",
              "foundation",
              "The main port through which Kenya imports and exports goods is:",
              mcq(
                ["Mombasa", "Kisumu", "Nairobi", "Malindi"],
                0,
              ),
              "Mombasa",
              ["Mombasa is Kenya's main seaport."],
            ),
            q1(
              "geo11b-ec-05",
              "foundation",
              "Exports are:",
              mcq(
                [
                  "Goods brought into a country",
                  "Goods sent out of a country for sale",
                  "Goods made at home",
                  "Goods given as aid",
                ],
                1,
              ),
              "Goods sent out of a country for sale",
              ["Exports leave the country."],
            ),
            q1(
              "geo11b-ec-06",
              "foundation",
              "A trade deficit occurs when:",
              mcq(
                [
                  "Exports exceed imports",
                  "Imports exceed exports",
                  "There is no trade",
                  "Prices fall",
                ],
                1,
              ),
              "Imports exceed exports",
              ["Deficit = imports > exports."],
            ),
            q1(
              "geo11b-ec-07",
              "foundation",
              "Which is NOT a factor influencing industrial location?",
              mcq(
                ["Raw materials", "Markets", "Distance from the equator", "Transport"],
                2,
              ),
              "Distance from the equator",
              ["Equator distance doesn't drive industry."],
            ),
            q1(
              "geo11b-ec-08",
              "foundation",
              "The Standard Gauge Railway mainly connects:",
              mcq(
                [
                  "Nairobi to Kisumu",
                  "Mombasa to Nairobi and inland",
                  "Mombasa to Malindi",
                  "Nairobi to Kampala",
                ],
                1,
              ),
              "Mombasa to Nairobi and inland",
              ["SGR runs from the coast inland."],
            ),
            q1(
              "geo11b-ec-09",
              "foundation",
              "Kenya's main export crops include:",
              mcq(
                [
                  "Wheat and rice",
                  "Tea, coffee and flowers",
                  "Maize and beans",
                  "Coconuts only",
                ],
                1,
              ),
              "Tea, coffee and flowers",
              ["These are key export earners."],
            ),
            q1(
              "geo11b-ec-10",
              "standard",
              "Explain three factors that influence industrial location in Kenya.",
              text([
                "availability of raw materials, proximity to markets, access to power and transport, availability of labour and capital",
                "raw materials, markets, power/transport, labour and capital",
              ]),
              "Raw materials, markets, power/transport, labour and capital",
              ["Physical and economic factors."],
            ),
            q1(
              "geo11b-ec-11",
              "standard",
              "Explain the economic importance of tourism in Kenya.",
              text([
                "tourism earns foreign exchange, creates jobs in hotels, guiding, transport and handicrafts, and supports infrastructure development; it is a leading source of foreign currency",
                "foreign exchange and employment",
              ]),
              "Foreign exchange and employment",
              ["Tourism earns money and jobs."],
            ),
            q1(
              "geo11b-ec-12",
              "standard",
              "Describe two advantages of the Mombasa-Nairobi Standard Gauge Railway.",
              text([
                "it reduces travel time and freight costs between the coast and inland, boosting trade and stimulating economic development along the corridor",
                "faster travel and cheaper freight boosting trade",
              ]),
              "Faster travel and cheaper freight boosting trade",
              ["SGR improves transport efficiency."],
            ),
            q1(
              "geo11b-ec-13",
              "standard",
              "Explain why Kenya imports manufactured goods.",
              text([
                "Kenya lacks sufficient manufacturing capacity and technology to produce all the machinery, vehicles, electronics and medicines it needs, so it imports them",
                "limited local manufacturing means importing finished goods",
              ]),
              "Limited local manufacturing means importing finished goods",
              ["Imports fill the manufacturing gap."],
            ),
            q1(
              "geo11b-ec-14",
              "standard",
              "Name Kenya's three main trading partners or regions.",
              text([
                "the European Union, the United States and regional markets such as the EAC and COMESA; also the UK and China",
                "EU, US and regional markets (EAC/COMESA)",
              ]),
              "EU, US and regional markets (EAC/COMESA)",
              ["Main markets for Kenyan exports."],
            ),
            q1(
              "geo11b-ec-15",
              "standard",
              "Explain two challenges facing tourism in Kenya.",
              text([
                "poaching and loss of wildlife reduce attractions; seasonality causes uneven income; pollution and overcrowding damage the environment",
                "poaching, seasonality and environmental damage",
              ]),
              "Poaching, seasonality and environmental damage",
              ["Threats to tourism assets."],
            ),
            q1(
              "geo11b-ec-16",
              "standard",
              "Describe the role of roads in Kenya's transport system.",
              text([
                "roads carry the majority of passenger and freight traffic, connecting farms to markets and towns to ports; however congestion and poor maintenance are problems",
                "roads dominate transport but face congestion and maintenance issues",
              ]),
              "Roads dominate transport but face congestion and maintenance issues",
              ["Roads are the busiest mode."],
            ),
            q1(
              "geo11b-ec-17",
              "standard",
              "Explain how the port of Mombasa supports Kenya's trade.",
              text([
                "Mombasa handles most of Kenya's imports and exports, serving as the gateway for goods moving to and from the coast and inland via road and rail",
                "Mombasa is the main gateway for imports and exports",
              ]),
              "Mombasa is the main gateway for imports and exports",
              ["Port connects Kenya to world trade."],
            ),
            q1(
              "geo11b-ec-18",
              "standard",
              "Distinguish between exports and imports with an example of each from Kenya.",
              text([
                "exports are goods sent out for sale, e.g. tea and flowers; imports are goods brought in, e.g. machinery and petroleum",
                "exports: tea, flowers; imports: machinery, petroleum",
              ]),
              "Exports: tea, flowers; imports: machinery, petroleum",
              ["Direction of trade distinguishes them."],
            ),
            bq(
              {
                key: "geo11b-ec-19",
                difficulty: "advanced",
                prompt:
                  "Evaluate the impact of tourism on Kenya's economy.",
                answer: text([
                  "positive: foreign exchange, jobs, infrastructure development; negative: seasonal income, environmental degradation, leakage of profits; overall tourism is a major earner but needs sustainable management",
                  "tourism earns forex and jobs but risks environmental damage and seasonality",
                ]),
                finalAnswer:
                  "Tourism brings forex and jobs but risks environmental damage and seasonality",
                steps: [
                  [
                    "Positive effects: foreign exchange, employment, infrastructure.",
                    "State benefits.",
                    "M1",
                  ],
                  [
                    "Negative effects: seasonality, pollution, poaching, profit leakage.",
                    "State drawbacks.",
                    "A1",
                  ],
                  [
                    "Conclusion: net benefit if managed sustainably.",
                    "Balanced judgement.",
                    "A1",
                  ],
                ],
                notes: ["Award marks for balanced evaluation."],
              },
            ),
            q1(
              "geo11b-ec-20",
              "advanced",
              "Explain three problems facing the Kenyan manufacturing industry.",
              text([
                "high cost of electricity and inputs, competition from cheap imports, inadequate infrastructure and skills shortages, and limited access to credit",
                "high costs, import competition, poor infrastructure and skills gaps",
              ]),
              "High costs, import competition, poor infrastructure and skills gaps",
              ["Multiple constraints on industry."],
            ),
            q1(
              "geo11b-ec-21",
              "advanced",
              "Propose three ways Kenya can reduce its trade deficit.",
              text([
                "increase exports of manufactured goods and processed agricultural products, reduce imports by producing locally, and improve competitiveness through better quality and lower costs",
                "more exports, fewer imports, better competitiveness",
              ]),
              "More exports, fewer imports, better competitiveness",
              ["Balance the trade account."],
            ),
            q1(
              "geo11b-ec-22",
              "standard",
              "Explain how transport affects agricultural marketing in Kenya.",
              text([
                "good transport links farmers to markets, reduces post-harvest losses and lowers costs; poor roads isolate areas, cause spoilage and reduce farmers' incomes",
                "transport determines whether produce reaches markets fresh and profitably",
              ]),
              "Transport determines whether produce reaches markets fresh and profitably",
              ["Transport links production to markets."],
            ),
            bq(
              {
                key: "geo11b-ec-23",
                difficulty: "advanced",
                prompt:
                  "Describe the main modes of transport in Kenya and one challenge facing each.",
                answer: text([
                  "road (congestion and poor maintenance), rail (limited coverage though SGR helps), air (expensive for cargo), water (seasonal and limited to Lake Victoria and coast)",
                  "roads congested, rail limited, air costly, water seasonal",
                ]),
                finalAnswer:
                  "Road congested, rail limited, air costly, water seasonal",
                steps: [
                  [
                    "Road: main mode but congested and poorly maintained.",
                    "Mode plus challenge.",
                    "B1",
                  ],
                  [
                    "Rail: efficient freight but limited network.",
                    "Mode plus challenge.",
                    "B1",
                  ],
                  [
                    "Air: fast but expensive; water: limited to Lake Victoria and coast.",
                    "Mode plus challenge.",
                    "B1",
                  ],
                ],
                notes: ["Award 1 mark per mode with a valid challenge."],
              },
            ),
            q1(
              "geo11b-ec-24",
              "advanced",
              "Why are service industries growing faster than manufacturing in Kenya?",
              text([
                "services such as tourism, banking, ICT and transport require less capital and infrastructure than heavy manufacturing and meet growing demand; manufacturing faces high costs and competition",
                "services need less capital and meet growing demand",
              ]),
              "Services need less capital and meet growing demand",
              ["Compare capital needs and demand."],
            ),
          ],
        }),
      ],
    },
  ],
};
