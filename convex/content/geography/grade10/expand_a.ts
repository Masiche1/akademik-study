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

/* KICD Grade 10 Geography expansion strand.
 * Covers gaps left by the base strands: geomorphology (landforms and erosion),
 * climatology (weather, climate and Kenya's climate zones), population and
 * settlement geography, tourism and manufacturing, and GIS basics.
 * Key prefix: geo10a-. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const erosionAgents = table(
  ["Agent", "How it erodes", "Landforms produced"],
  [
    ["Running water", "Wears, transports and deposits material", "Valleys, deltas, floodplains"],
    ["Wind", "Deflates and abrades loose particles", "Dunes, desert pavement, yardangs"],
    ["Ice (glaciers)", "Plucks and grinds rock", "U-shaped valleys, moraines, cirques"],
    ["Gravity", "Moves material downhill", "Landslides, rockfalls, mudflows"],
  ],
  "Agents of erosion and the landforms they create",
);

const weatherVsClimate = table(
  ["Weather", "Climate"],
  [
    ["Short-term state of the atmosphere", "Average weather over a long period (30+ years)"],
    ["Changes from hour to hour and day to day", "Relatively stable over seasons and years"],
    ["Described by the day's conditions", "Described by averages and extremes"],
  ],
  "Weather versus climate",
);

const instruments = table(
  ["Instrument", "Element measured"],
  [
    ["Thermometer", "Temperature"],
    ["Rain gauge", "Rainfall amount"],
    ["Barometer", "Air pressure"],
    ["Anemometer", "Wind speed"],
    ["Hygrometer", "Humidity"],
  ],
  "Instruments used to measure the elements of weather",
);

const kenyaClimates = table(
  ["Climate zone", "Where found", "Typical rainfall"],
  [
    ["Coastal", "Indian Ocean strip", "Moderate to high, bimodal"],
    ["Highland", "Kenya and Aberdare ranges, Mt Kenya", "High, reliable"],
    ["Lake Victoria basin", "Western Kenya", "High, unimodal"],
    ["Rift Valley", "Faulted valley floor", "Moderate, semi-arid to sub-humid"],
    ["Arid and semi-arid (ASAL)", "Northern and eastern Kenya", "Low and unreliable"],
  ],
  "Major climate zones of Kenya",
);

const settlementHierarchy = flow(
  "Settlement hierarchy in Kenya",
  [
    ["Homestead", "A single family dwelling or small cluster."],
    ["Hamlet", "A few households, often no services."],
    ["Village", "Several households with a market or school."],
    ["Market centre", "Provides goods and services to surrounding farms."],
    ["Town", "Administrative and commercial functions; district offices."],
    ["City", "Largest centres such as Nairobi and Mombasa."],
  ],
  {
    caption:
      "Settlement size increases up the hierarchy while the number of settlements decreases.",
  },
);

const tourismImpact = table(
  ["Benefit", "Cost / problem"],
  [
    ["Foreign exchange earnings", "Congestion and litter in parks"],
    ["Employment in hotels and guiding", "Disturbance of wildlife habitats"],
    ["Infrastructure development", "Cultural erosion in host communities"],
    ["National pride and conservation funding", "Leakage of profits to foreign firms"],
  ],
  "Benefits and costs of tourism in Kenya",
);

const gisParts = flow(
  "How a GIS works",
  [
    ["Data capture", "GPS surveys, satellite images, maps and field records are collected."],
    ["Data storage", "Spatial and attribute data are stored in a computer database."],
    ["Analysis", "Layers are overlaid and processed to answer geographic questions."],
    ["Output", "Maps, reports and decisions for planning and management."],
  ],
  {
    caption:
      "GIS turns geographic data into layered maps that can be analysed and displayed.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Landscapes and Climates (geomorphology + climatology)       */
/* ------------------------------------------------------------------ */

export const geography10ExpandA: StrandSeed = {
  slug: "landscapes-and-climates",
  title: "Landscapes and Climates",
  subStrands: [
    {
      slug: "landforms-and-weathering",
      title: "Landforms and Weathering",
      description:
        "Understand geomorphology: how weathering, erosion and deposition create Kenya's landforms.",
      concepts: [
        makeConcept({
          slug: "landforms-and-erosion",
          title: "Landforms and erosion",
          summary:
            "Explain weathering, the agents of erosion and the landforms they create.",
          lesson: {
            objectives: [
              "Define weathering, erosion and deposition",
              "Distinguish physical and chemical weathering",
              "Identify the agents of erosion and the landforms they produce",
            ],
            explanation: [
              "Geomorphology is the study of the Earth's landforms and the processes that shape them. Weathering is the breaking down of rocks in situ — without movement — by physical, chemical or biological means. Physical (mechanical) weathering includes freeze-thaw, exfoliation and pressure release; chemical weathering includes solution by carbonic acid in rainwater, which slowly dissolves limestone caves. Biological weathering is caused by plant roots and burrowing animals.",
              "Erosion is the removal and transport of weathered material by agents such as running water, wind, ice and gravity. Running water is the most powerful agent in Kenya: rivers carve V-shaped valleys in their upper courses, widen into floodplains downstream, and deposit sediment as deltas where they meet lakes or the sea. Wind erodes loose particles in arid areas, leaving desert pavement and creating dunes by deposition. Glaciers, though absent in Kenya today, shaped U-shaped valleys and deposited moraines in formerly glaciated regions.",
              "Deposition creates new landforms: deltas, floodplains, dunes, alluvial fans and moraines. Human activities accelerate erosion through deforestation, overgrazing, poor farming on steep slopes and construction. Soil erosion is a serious problem on Kenyan highlands where heavy rains wash soil into rivers, causing siltation of lakes such as Lake Victoria.",
              "Understanding erosion processes helps explain Kenya's physical geography — why the highlands have deep valleys and fertile soils, why the north has dunes and rock outcrops, and why soil conservation such as terracing, contour ploughing and afforestation is vital for food security.",
            ],
            keyFacts: [
              {
                title: "Weathering",
                statement: "Breaking down of rocks in place — physical, chemical, biological.",
              },
              {
                title: "Erosion",
                statement: "Removal and transport of material by water, wind, ice, gravity.",
              },
              {
                title: "Running water",
                statement: "Most important agent in Kenya: valleys, deltas, floodplains.",
              },
              {
                title: "Wind",
                statement: "Dominant in ASAL areas: dunes, desert pavement, yardangs.",
              },
            ],
            workedExample: {
              problem:
                "The Tana River carries huge amounts of silt and deposits it where it enters the Indian Ocean. Name the landform formed and the process involved.",
              steps: [
                "Sediment carried by a river is deposited where the river meets a standing body of water.",
                "This depositional landform at a river mouth is called a delta.",
              ],
              answer:
                "A delta — formed by deposition of river sediment where the Tana meets the sea.",
            },
            commonMistakes: [
              "Confusing weathering (in place) with erosion (movement of material)",
              "Thinking erosion only happens in deserts — water erosion dominates in humid Kenya",
              "Forgetting that deposition also creates landforms (deltas, dunes, moraines)",
              "Assuming all erosion is natural — humans greatly accelerate it",
            ],
            realLifeLink:
              "Soil erosion on Kenyan tea and coffee slopes causes siltation of rivers and hydroelectric dams; terracing on estates like those in Kericho is a direct application of erosion control.",
            diagrams: [erosionAgents],
          },
          principles: [
            {
              kind: "definition",
              title: "Weathering",
              statement: "The breaking down of rocks in situ.",
            },
            {
              kind: "definition",
              title: "Erosion",
              statement: "The removal and transport of weathered material.",
            },
            {
              kind: "principle",
              title: "Agent of erosion",
              statement:
                "Running water, wind, ice and gravity each produce characteristic landforms.",
            },
          ],
          questions: [
            q1(
              "geo10a-er-01",
              "foundation",
              "What is weathering?",
              mcq(
                [
                  "Movement of soil by rivers",
                  "Breaking down of rocks in place",
                  "Build-up of sediment at river mouths",
                  "Folding of rock layers",
                ],
                1,
              ),
              "Breaking down of rocks in place",
              ["Weathering breaks rocks down without moving them.", "Recall the definition."],
            ),
            q1(
              "geo10a-er-02",
              "foundation",
              "Which of the following is an example of chemical weathering?",
              mcq(
                [
                  "Freeze-thaw action in cracks",
                  "Rainwater containing carbonic acid dissolving limestone",
                  "Tree roots forcing rocks apart",
                  "Wind-blown sand polishing rocks",
                ],
                1,
              ),
              "Rainwater containing carbonic acid dissolving limestone",
              ["Carbonic acid solution is chemical weathering.", "Match process to type."],
            ),
            q1(
              "geo10a-er-03",
              "foundation",
              "Exfoliation — where outer rock layers peel away — is an example of which type of weathering?",
              mcq(
                ["Chemical", "Biological", "Physical (mechanical)", "Solution"],
                2,
              ),
              "Physical (mechanical)",
              ["Exfoliation breaks rock mechanically without changing its chemistry.", "Identify the type."],
            ),
            q1(
              "geo10a-er-04",
              "foundation",
              "In Kenya's arid northern counties, which agent of erosion is most active?",
              mcq(["Running water", "Wind", "Glaciers", "Sea waves"], 1),
              "Wind",
              ["Arid areas have little water, so wind dominates erosion.", "Consider the climate."],
            ),
            q1(
              "geo10a-er-05",
              "foundation",
              "Sand dunes in the Turkana desert are formed mainly by:",
              mcq(
                [
                  "Deposition of sand by wind",
                  "Erosion by rivers",
                  "Volcanic eruptions",
                  "Glacial movement",
                ],
                0,
              ),
              "Deposition of sand by wind",
              ["Dunes are depositional landforms built by wind.", "Recall depositional agents."],
            ),
            q1(
              "geo10a-er-06",
              "foundation",
              "Ridges of rock debris left by retreating glaciers are called:",
              mcq(["Deltas", "Moraines", "Dunes", "Floodplains"], 1),
              "Moraines",
              ["Moraines are glacial depositional landforms.", "Recall the term."],
            ),
            q1(
              "geo10a-er-07",
              "foundation",
              "What is the main difference between weathering and erosion?",
              mcq(
                [
                  "Weathering moves material; erosion breaks rocks",
                  "Weathering breaks rocks in place; erosion moves material away",
                  "They are the same process",
                  "Erosion only happens underground",
                ],
                1,
              ),
              "Weathering breaks rocks in place; erosion moves material away",
              ["Weathering is in situ; erosion transports.", "Compare the two processes."],
            ),
            q1(
              "geo10a-er-08",
              "foundation",
              "A sudden downhill movement of saturated soil and rock is called a:",
              mcq(["Delta", "Dune", "Landslide", "Delta plain"], 2),
              "Landslide",
              ["Landslides are mass movements driven by gravity.", "Name the process."],
            ),
            q1(
              "geo10a-er-09",
              "foundation",
              "Which agent causes most soil erosion on Kenyan farms?",
              mcq(
                ["Wind alone", "Running water from rain", "Glaciers", "Tidal waves"],
                1,
              ),
              "Running water from rain",
              ["Rain wash is the main erosive force in Kenya.", "Relate to the climate."],
            ),
            q1(
              "geo10a-er-10",
              "standard",
              "Name any three agents of erosion.",
              text([
                "running water, wind, glaciers/ice, gravity",
                "rivers, wind, ice",
                "water, wind and gravity",
              ]),
              "Running water, wind, glaciers and gravity",
              ["List three of the four main agents.", "Recall the agents of erosion."],
            ),
            q1(
              "geo10a-er-11",
              "standard",
              "Explain how a river delta is formed.",
              text([
                "the river deposits its load of sediment where it meets a lake or the sea, building a delta",
                "sediment is deposited at the river mouth creating a delta",
              ]),
              "Sediment is deposited where the river meets standing water, forming a delta",
              ["Describe deposition at the river mouth.", "Explain the process."],
            ),
            bq({
              key: "geo10a-er-12",
              difficulty: "standard",
              prompt:
                "Name two depositional landforms and state what agent deposits each.",
              answer: text([
                "delta - running water; dune - wind; moraine - glaciers; floodplain - running water",
                "dunes formed by wind and deltas formed by rivers",
              ]),
              finalAnswer: "e.g. Dunes (wind) and deltas (running water)",
              steps: [
                ["Deltas are deposited by rivers; dunes by wind.", "Name a depositional landform and its agent.", "M1"],
                ["Any two correct landform-agent pairs.", "Award 1 mark per correct pair, max 2.", "A1"],
              ],
              notes: ["Accept moraine-glacier and floodplain-river pairs."],
            }),
            q1(
              "geo10a-er-13",
              "standard",
              "Explain two ways vegetation helps control soil erosion.",
              text([
                "roots bind soil particles together and reduce runoff; leaves intercept raindrops reducing splash erosion",
                "roots hold soil and vegetation slows surface runoff",
              ]),
              "Roots bind soil and vegetation slows/intercepts rainfall, reducing erosion",
              ["Give two mechanisms by which plants protect soil.", "Explain the role of vegetation."],
            ),
            bq({
              key: "geo10a-er-14",
              difficulty: "standard",
              prompt: "State two human activities that accelerate soil erosion.",
              answer: text([
                "deforestation, overgrazing, farming on steep slopes without terraces, construction",
                "clearing forests and overgrazing",
              ]),
              finalAnswer: "e.g. Deforestation and overgrazing",
              steps: [
                ["Identify human activities that remove protective cover or disturb soil.", "Think of land-use practices.", "M1"],
                ["Any two correct activities.", "Award 1 mark per correct activity, max 2.", "A1"],
              ],
              notes: ["Accept farming steep slopes, quarrying, construction."],
            }),
            q1(
              "geo10a-er-15",
              "standard",
              "An oxbow lake forms when:",
              mcq(
                [
                  "A river floods its banks",
                  "A meander is cut off from a meandering river",
                  "Sediment builds a delta",
                  "Wind blows sand into a lake",
                ],
                1,
              ),
              "A meander is cut off from a meandering river",
              ["Oxbow lakes form when meanders are abandoned.", "Recall river landforms."],
            ),
            q1(
              "geo10a-er-16",
              "standard",
              "What is the difference between weathering and erosion in one sentence?",
              text([
                "weathering breaks down rock in place while erosion carries the broken material away",
                "weathering happens in situ; erosion moves material",
              ]),
              "Weathering breaks rocks in place; erosion transports the material",
              ["Contrast in-place breakdown with transport.", "Distinguish the two processes."],
            ),
            q1(
              "geo10a-er-17",
              "standard",
              "Deflation is a process in which:",
              mcq(
                [
                  "Wind removes loose particles leaving a desert pavement",
                  "Rivers deposit sediment",
                  "Glaciers carve valleys",
                  "Rain dissolves limestone",
                ],
                0,
              ),
              "Wind removes loose particles leaving a desert pavement",
              ["Deflation is wind erosion of loose material.", "Recall the term."],
            ),
            q1(
              "geo10a-er-18",
              "standard",
              "Why is soil erosion generally worse on Kenya's highlands than in the arid north?",
              text([
                "highlands receive more rainfall so running water erodes more, and steep slopes increase runoff",
                "more rain and steep slopes cause more erosion than in dry flat areas",
              ]),
              "Higher rainfall and steep slopes make water erosion greater than in the dry north",
              ["Link rainfall and slope to erosion rates.", "Apply climate knowledge."],
            ),
            bq({
              key: "geo10a-er-19",
              difficulty: "standard",
              prompt: "State two signs that a piece of land is being eroded.",
              answer: text([
                "gullies, rills, bare patches of soil, sediment in streams, exposed roots",
                "gullies and exposed tree roots",
              ]),
              finalAnswer: "e.g. Gullies and sediment-laden streams",
              steps: [
                ["Look for visible indicators of removed soil.", "Recall field signs of erosion.", "M1"],
                ["Any two correct signs.", "Award 1 mark per correct sign, max 2.", "A1"],
              ],
              notes: ["Accept rills, sheet erosion, landslide scars."],
            }),
            q1(
              "geo10a-er-20",
              "standard",
              "How do rivers change the shape of their valleys from source to mouth?",
              text([
                "near the source the valley is narrow and V-shaped from vertical erosion; downstream it widens into a broad flat-floored valley by lateral erosion and deposition",
                "V-shaped in the upper course, widening to a broad valley downstream",
              ]),
              "V-shaped upstream from vertical erosion, widening downstream by lateral erosion",
              ["Describe the change in cross-profile along the course.", "Explain fluvial landforms."],
            ),
            bq({
              key: "geo10a-er-21",
              difficulty: "advanced",
              prompt:
                "Tea is grown on steep slopes in Kericho County. Explain two erosion hazards on such slopes and two control measures.",
              answer: text([
                "hazards: runoff washing away topsoil and triggering landslides; controls: terracing and contour ploughing/planting cover crops",
                "soil loss and landslides are hazards; terracing and vegetation control them",
              ]),
              finalAnswer:
                "Hazards: topsoil loss and landslides; controls: terracing and cover crops/afforestation",
              steps: [
                ["Identify two hazards of steep-slope farming.", "Relate slope and rainfall to erosion.", "M1"],
                ["Give two correct control measures.", "Terracing, contour ploughing, cover crops, afforestation.", "A1"],
                ["Link each control to how it reduces erosion.", "Explain the mechanism.", "A1"],
              ],
              notes: ["Award A1 for two correct controls with a reason each."],
            }),
            q1(
              "geo10a-er-22",
              "advanced",
              "Explain how glaciers create U-shaped valleys, and name a landform found where a smaller valley joins a larger glaciated valley.",
              text([
                "glaciers grind and pluck rock making wide flat-floored valleys; a hanging valley is left where a tributary valley joins the main glacier valley",
                "glacial erosion widens valleys into U-shapes; hanging valleys form at tributary junctions",
              ]),
              "Glacial erosion produces U-shaped valleys; hanging valleys form at tributary junctions",
              ["Explain glacial valley shape and name the tributary feature.", "Apply glacial geomorphology."],
            ),
            q1(
              "geo10a-er-23",
              "advanced",
              "How do tectonic uplift combined with erosion explain the steep escarpments of the Great Rift Valley?",
              text([
                "faulting raised the valley walls while rivers and weathering cut back the slopes, steepening the escarpments over time",
                "uplift raised the walls and erosion steepened them by removing material",
              ]),
              "Uplift raised the walls and erosion steepened them by removing material",
              ["Combine tectonic and erosional processes.", "Synthesis of geomorphology."],
            ),
            bq({
              key: "geo10a-er-24",
              difficulty: "advanced",
              prompt:
                "Running water, wind and gravity all erode Kenya's land. Evaluate which agent causes the greatest overall erosion in Kenya and justify your answer.",
              answer: text([
                "running water causes the greatest erosion because most of Kenya is humid/highland with seasonal heavy rains that wash soil from farms and steep slopes into rivers",
                "water is the most important agent because rainfall-driven runoff erodes most of the populated highlands",
              ]),
              finalAnswer:
                "Running water — rainfall-driven runoff erodes most of Kenya's highlands and farmland",
              steps: [
                ["Compare the agents by where and how much they erode.", "Weigh distribution and intensity.", "M1"],
                ["Justify the choice with evidence about Kenya's climate.", "Rainfall is widespread and seasonal rains are heavy.", "A1"],
                ["Acknowledge a competing agent fairly.", "Wind dominates only in small ASAL areas; gravity causes local events.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "weather-and-kenyas-climates",
          title: "Weather, climate and Kenya's climate zones",
          summary:
            "Distinguish weather from climate, name the elements of weather, and describe Kenya's climate zones.",
          lesson: {
            objectives: [
              "Distinguish weather from climate",
              "Name the elements of weather and the instruments that measure them",
              "Describe the major climate zones of Kenya and their causes",
            ],
            explanation: [
              "Weather is the short-term state of the atmosphere at a place at a particular time — described by temperature, rainfall, wind, pressure and humidity, and changing from hour to hour. Climate is the average weather conditions of a place over a long period, usually 30 years or more. Kenya has varied climates because of differences in altitude, distance from the sea, relief and ocean currents.",
              "The elements of weather are temperature (measured by thermometer), rainfall (rain gauge), atmospheric pressure (barometer), wind speed and direction (anemometer and wind vane), and humidity (hygrometer). Weather stations record these regularly to build climate records.",
              "Kenya's climate zones include: the coastal strip — hot and humid with two rainy seasons; the highlands — cool with high reliable rainfall ideal for tea, coffee and dairy; the Lake Victoria basin — high unimodal rainfall supporting intensive farming; the Rift Valley — varied, semi-arid to sub-humid; and the arid/semi-arid lands (ASAL) of the north and east — hot, dry and with unreliable rainfall.",
              "Climate is controlled by altitude (temperature falls about 1°C per 120–150 m rise), distance from the Indian Ocean, relief (mountains force moist winds to release rain on windward slopes), and pressure and wind systems such as the Inter-Tropical Convergence Zone (ITCZ) and the south-easterly trade winds. Understanding these zones helps explain where farming, settlement and tourism thrive.",
            ],
            keyFacts: [
              {
                title: "Weather",
                statement: "Short-term atmospheric state; changes daily.",
              },
              {
                title: "Climate",
                statement: "Average weather over 30+ years; relatively stable.",
              },
              {
                title: "Elements",
                statement: "Temperature, rainfall, pressure, wind, humidity.",
              },
              {
                title: "Kenya's zones",
                statement: "Coastal, highland, lake basin, Rift Valley, ASAL.",
              },
            ],
            workedExample: {
              problem:
                "Nairobi records an average annual rainfall of about 900 mm while Mandera records about 200 mm. Explain the main reason for this difference.",
              steps: [
                "Nairobi lies on the highlands near the Equator where moist winds rise and cool.",
                "Mandera is far from the sea in the ASAL north where dry continental air prevails.",
              ],
              answer:
                "Altitude and proximity to moisture sources: highland uplift produces rain in Nairobi; distance from the sea leaves Mandera dry.",
            },
            commonMistakes: [
              "Confusing weather (daily) with climate (long-term average)",
              "Mixing up instruments — barometer measures pressure, not temperature",
              "Thinking all of Kenya has the same climate",
              "Forgetting that altitude lowers temperature and increases rainfall on windward slopes",
            ],
            realLifeLink:
              "Kenyan farmers plant according to climate zones: tea in the cool highlands, drought-resistant crops and livestock in ASAL counties, and rice in the high-rainfall lake basin.",
            diagrams: [weatherVsClimate, instruments, kenyaClimates],
          },
          principles: [
            {
              kind: "definition",
              title: "Weather",
              statement: "The state of the atmosphere at a place at a given time.",
            },
            {
              kind: "definition",
              title: "Climate",
              statement: "Average weather conditions over a long period.",
            },
            {
              kind: "principle",
              title: "Climate controls",
              statement:
                "Altitude, distance from the sea, relief, winds and ocean currents shape climate.",
            },
          ],
          questions: [
            q1(
              "geo10a-cl-01",
              "foundation",
              "Climate is best defined as:",
              mcq(
                [
                  "The weather on a single day",
                  "The average weather conditions over a long period",
                  "A sudden storm",
                  "The temperature at noon",
                ],
                1,
              ),
              "The average weather conditions over a long period",
              ["Climate is long-term average weather.", "Recall the definition."],
            ),
            q1(
              "geo10a-cl-02",
              "foundation",
              "Which of the following is NOT an element of weather?",
              mcq(
                ["Temperature", "Rainfall", "Population density", "Wind speed"],
                2,
              ),
              "Population density",
              ["Population is human, not an atmospheric element.", "Identify the odd one out."],
            ),
            q1(
              "geo10a-cl-03",
              "foundation",
              "The instrument used to measure atmospheric pressure is a:",
              mcq(["Thermometer", "Barometer", "Anemometer", "Rain gauge"], 1),
              "Barometer",
              ["Barometers measure pressure.", "Match instrument to element."],
            ),
            q1(
              "geo10a-cl-04",
              "foundation",
              "A rain gauge is used to measure:",
              mcq(["Wind speed", "Rainfall amount", "Air pressure", "Humidity"], 1),
              "Rainfall amount",
              ["Rain gauges collect and measure rainfall.", "Recall the instrument."],
            ),
            q1(
              "geo10a-cl-05",
              "foundation",
              "Humidity refers to:",
              mcq(
                [
                  "Amount of water vapour in the air",
                  "Speed of the wind",
                  "Amount of rainfall",
                  "Temperature of the soil",
                ],
                0,
              ),
              "Amount of water vapour in the air",
              ["Humidity measures water vapour content.", "Define the element."],
            ),
            q1(
              "geo10a-cl-06",
              "foundation",
              "As you climb from Mombasa to the Aberdare highlands, temperature generally:",
              mcq(
                ["Increases", "Decreases with altitude", "Stays constant", "Becomes unpredictable"],
                1,
              ),
              "Decreases with altitude",
              ["Temperature falls with height.", "Recall the altitude effect."],
            ),
            q1(
              "geo10a-cl-07",
              "foundation",
              "The climate of Kenya's coastal strip is best described as:",
              mcq(
                ["Cold and dry", "Hot and humid", "Cool and wet", "Hot and arid"],
                1,
              ),
              "Hot and humid",
              ["The coast is warm and moist from the ocean.", "Recall the coastal zone."],
            ),
            q1(
              "geo10a-cl-08",
              "foundation",
              "The Inter-Tropical Convergence Zone (ITCZ) is important to Kenya because it:",
              mcq(
                [
                  "Causes earthquakes",
                  "Brings seasonal rainfall as it moves over the region",
                  "Creates deserts",
                  "Raises mountain ranges",
                ],
                1,
              ),
              "Brings seasonal rainfall as it moves over the region",
              ["The ITCZ is a belt of converging winds that produces rain.", "Recall its role."],
            ),
            q1(
              "geo10a-cl-09",
              "foundation",
              "Which instrument measures wind speed?",
              mcq(["Thermometer", "Barometer", "Anemometer", "Hygrometer"], 2),
              "Anemometer",
              ["Anemometers measure wind speed.", "Match instrument to element."],
            ),
            q1(
              "geo10a-cl-10",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Humidity", "Wind speed", "Air pressure", "Temperature"], 2),
              "Air pressure",
              ["A barometer measures air pressure.", "Match instrument to element."],
              table(
                ["Instrument", "Element measured"],
                [
                  ["Thermometer", "Temperature"],
                  ["Barometer", "?"],
                  ["Rain gauge", "Rainfall"],
                ],
                "Instruments used to measure elements of weather",
              ),
            ),
            q1(
              "geo10a-cl-11",
              "standard",
              "Name the two rainy seasons experienced in most parts of Kenya.",
              text([
                "long rains from March to May and short rains from October to December",
                "March-May and October-December",
              ]),
              "Long rains March-May and short rains October-December",
              ["Recall the bimodal rainfall pattern.", "State the two seasons."],
            ),
            bq({
              key: "geo10a-cl-12",
              difficulty: "standard",
              prompt: "Give two differences between weather and climate.",
              answer: text([
                "weather is short-term while climate is long-term average; weather changes daily while climate is stable over years",
                "weather is day-to-day, climate is averaged over 30+ years",
              ]),
              finalAnswer:
                "Weather is short-term and changeable; climate is the long-term average",
              steps: [
                ["Compare the time scale of each.", "Weather is daily; climate is decadal.", "M1"],
                ["Give any two correct differences.", "Time scale, variability, how each is described.", "A1"],
              ],
            }),
            q1(
              "geo10a-cl-13",
              "standard",
              "Explain why temperatures are lower in the Kenyan highlands than at the coast.",
              text([
                "temperature decreases with altitude, so the highlands are cooler than the low-lying coast",
                "higher altitude means lower temperature",
              ]),
              "Temperature decreases with altitude, so highlands are cooler than the coast",
              ["Apply the altitude effect on temperature.", "Explain the cause."],
            ),
            q1(
              "geo10a-cl-14",
              "standard",
              "What is orographic rainfall?",
              text([
                "rain produced when moist winds are forced to rise over mountains, cool and condense",
                "rain caused by mountains forcing moist air to rise and condense",
              ]),
              "Rain produced when moist winds rise over mountains and condense",
              ["Define relief rainfall.", "Explain the process."],
            ),
            q1(
              "geo10a-cl-15",
              "standard",
              "Which part of Kenya receives the highest and most reliable rainfall?",
              mcq(
                ["Northern ASAL counties", "Western Kenya and the highlands", "Eastern deserts", "Coastal dunes"],
                1,
              ),
              "Western Kenya and the highlands",
              ["High rainfall zones are the lake basin and highlands.", "Recall rainfall distribution."],
            ),
            q1(
              "geo10a-cl-16",
              "standard",
              "The prevailing winds over Kenya are mainly:",
              mcq(
                ["Strong westerlies all year", "Southeasterly trade winds and monsoon reversals", "Polar easterlies", "No prevailing winds"],
                1,
              ),
              "Southeasterly trade winds and monsoon reversals",
              ["Kenya lies in the trade-wind and monsoon belt.", "Recall wind systems."],
            ),
            bq({
              key: "geo10a-cl-17",
              difficulty: "standard",
              prompt:
                "A weather station records daily conditions in Nakuru for one month. Is the station recording weather or climate? Explain your answer.",
              answer: text([
                "weather — daily records over one month describe short-term conditions, whereas climate requires averages over 30+ years",
                "weather, because it measures conditions over a short period",
              ]),
              finalAnswer: "Weather — one month of daily records is short-term",
              steps: [
                ["Decide whether a month of daily records is short-term or long-term.", "Weather is short-term.", "M1"],
                ["Justify using the climate definition.", "Climate needs 30+ years of averages.", "A1"],
              ],
            }),
            q1(
              "geo10a-cl-18",
              "standard",
              "How does distance from the Indian Ocean affect Kenya's climate?",
              text([
                "areas near the coast are warmer and more humid; far inland the air becomes drier and temperatures become more extreme",
                "coastal areas are moist and mild; inland areas are drier with greater temperature range",
              ]),
              "Near the coast air is moist and mild; inland it is drier with bigger temperature range",
              ["Explain the maritime influence gradient.", "Relate distance to moisture."],
            ),
            q1(
              "geo10a-cl-19",
              "standard",
              "El Niño events are important to Kenya because they can cause:",
              mcq(
                ["Guaranteed good harvests", "Flooding and crop failure in some regions", "Perpetual drought", "No effect at all"],
                1,
              ),
              "Flooding and crop failure in some regions",
              ["El Niño disrupts normal rainfall patterns.", "Recall the phenomenon."],
            ),
            q1(
              "geo10a-cl-20",
              "standard",
              "Which of the following best describes the climate of the Lake Victoria basin?",
              mcq(
                ["Hot and arid", "High unimodal rainfall", "Cool and dry", "Coastal and humid"],
                1,
              ),
              "High unimodal rainfall",
              ["The basin gets one long rainy season with high totals.", "Recall the zone."],
            ),
            bq({
              key: "geo10a-cl-21",
              difficulty: "advanced",
              prompt:
                "Explain two reasons why Kenya has such varied climates despite lying astride the Equator.",
              answer: text([
                "altitude differences (highlands are cooler and wetter) and distance from the sea/relief (ASAL is dry continental air)",
                "mountain uplift and distance from the ocean create contrasting zones",
              ]),
              finalAnswer: "Altitude and distance from the sea/relief create contrasting climates",
              steps: [
                ["Identify one physical control, e.g. altitude.", "Highlands are cooler and wetter.", "M1"],
                ["Identify a second control, e.g. distance from the sea or relief.", "Coast is humid; far north is arid.", "A1"],
                ["Link each control to its climate effect.", "Explain the mechanism.", "A1"],
              ],
            }),
            q1(
              "geo10a-cl-22",
              "advanced",
              "Why is rainfall in Kenya's ASAL counties described as 'unreliable' rather than simply 'low'?",
              text([
                "amounts are low and vary greatly from year to year, so farmers cannot depend on a fixed rainy season",
                "rainfall totals fluctuate sharply between years making planning difficult",
              ]),
              "ASAL rainfall is low and highly variable between years, so it cannot be relied upon",
              ["Explain variability, not just low totals.", "Apply climate analysis."],
            ),
            q1(
              "geo10a-cl-23",
              "advanced",
              "A farmer in Machakos County wants to choose drought-resistant crops. Which climate data should she consult and why?",
              text([
                "long-term rainfall records and climate normals for the area, because they show the typical rainfall pattern and reliability needed to choose crops",
                "climate averages over many years show what crops can survive the dry spells",
              ]),
              "Long-term climate normals and rainfall records guide crop choice for reliability",
              ["Choose data matching the management problem.", "Apply climate data use."],
            ),
            bq({
              key: "geo10a-cl-24",
              difficulty: "advanced",
              prompt:
                "Explain how a school could use simple weather instruments to study the local climate over one year.",
              answer: text([
                "record daily temperature, rainfall and wind with a thermometer, rain gauge and anemometer, then average monthly and yearly values to describe the climate",
                "measure elements daily for a year and average them to describe climate",
              ]),
              finalAnswer:
                "Measure weather elements daily and average over the year to describe the climate",
              steps: [
                ["Name the instruments needed.", "Thermometer, rain gauge, anemometer, etc.", "M1"],
                ["Explain that averaging over a long period gives climate.", "Climate is the long-term average.", "A1"],
                ["State one use of the data, e.g. planning farming or building design.", "Data informs decisions.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "people-and-settlements",
      title: "People and Settlements",
      description:
        "Understand population distribution, density and growth, and the geography of rural and urban settlements.",
      concepts: [
        makeConcept({
          slug: "population-distribution-and-growth",
          title: "Population distribution and growth",
          summary:
            "Describe how population is counted, its distribution in Kenya, density measures and factors affecting growth.",
          lesson: {
            objectives: [
              "Explain the role of the national census",
              "Calculate and interpret population density",
              "Describe the distribution of Kenya's population and the factors influencing it",
            ],
            explanation: [
              "A census is the official count of all people in a country, usually done every ten years. Kenya's censuses (1999, 2009, 2019) provide data on population size, age and sex structure, and distribution — essential for planning schools, health services and infrastructure.",
              "Population distribution is how people are spread over an area; density is numbers per unit area. Arithmetic density = population / area. Kenya's population is concentrated in the highlands and western Kenya where rainfall, soils and relief favour farming, while the northern ASAL is sparsely populated. Nairobi and other urban centres form dense nodes.",
              "Population growth results from the excess of births over deaths (natural increase) plus net migration. Kenya's population is young, with a high proportion under 15, because fertility rates have been high historically. Growth puts pressure on land, schools, water and jobs, though fertility has been declining in recent decades.",
              "Distribution is influenced by physical factors — rainfall, relief, soils, water — and human factors — employment, infrastructure, services, land tenure and historical settlement. Understanding these helps explain why some counties are crowded while others are empty, and guides resource allocation.",
            ],
            keyFacts: [
              {
                title: "Census",
                statement: "Official population count, usually every 10 years.",
              },
              {
                title: "Density",
                statement: "Population divided by land area.",
              },
              {
                title: "Distribution",
                statement: "How people are spread across an area.",
              },
              {
                title: "Growth",
                statement: "Natural increase plus net migration.",
              },
            ],
            workedExample: {
              problem:
                "A county has a population of 450,000 and an area of 1,500 km2. Calculate its arithmetic population density.",
              steps: [
                "Density = population / area = 450,000 / 1,500.",
                "450,000 / 1,500 = 300 people per km2.",
              ],
              answer: "300 people per km2",
            },
            commonMistakes: [
              "Confusing population size with density — a large county can be sparsely populated",
              "Dividing area by population instead of population by area",
              "Forgetting that distribution describes patterns, not just totals",
              "Thinking population only grows by birth — migration also matters",
            ],
            realLifeLink:
              "Kenya's 2019 census counted about 47.6 million people; county governments use census data to allocate budgets for schools, clinics and roads.",
          },
          principles: [
            {
              kind: "definition",
              title: "Population density",
              statement: "The number of people per unit area of land.",
            },
            {
              kind: "definition",
              title: "Population distribution",
              statement: "The spatial pattern of where people live.",
            },
            {
              kind: "principle",
              title: "Population growth",
              statement: "Natural increase plus net migration determines growth.",
            },
          ],
          questions: [
            q1(
              "geo10a-pop-01",
              "foundation",
              "A census is:",
              mcq(
                [
                  "A survey of only urban areas",
                  "The official count of all people in a country",
                  "A list of political parties",
                  "A count of only births",
                ],
                1,
              ),
              "The official count of all people in a country",
              ["Recall the definition of a census.", "Identify the term."],
            ),
            q1(
              "geo10a-pop-02",
              "foundation",
              "Population density is calculated by dividing:",
              mcq(
                ["Area by population", "Population by area", "Births by deaths", "Urban by rural population"],
                1,
              ),
              "Population by area",
              ["Density = people per unit area.", "Recall the formula."],
            ),
            q1(
              "geo10a-pop-03",
              "foundation",
              "Which part of Kenya is most densely populated?",
              mcq(
                ["Northern ASAL counties", "Highlands and western Kenya", "Eastern deserts", "Coastal strip"],
                1,
              ),
              "Highlands and western Kenya",
              ["Good rainfall and soils attract dense settlement.", "Recall distribution."],
            ),
            q1(
              "geo10a-pop-04",
              "foundation",
              "The sparsely populated part of Kenya is mainly:",
              mcq(
                ["The central highlands", "The arid and semi-arid north", "Lake Victoria basin", "Nairobi"],
                1,
              ),
              "The arid and semi-arid north",
              ["ASAL has low rainfall and poor soils for farming.", "Recall distribution."],
            ),
            q1(
              "geo10a-pop-05",
              "foundation",
              "Natural increase refers to:",
              mcq(
                ["Migration into a country", "The excess of births over deaths", "Population growth by immigration", "The number of children"],
                1,
              ),
              "The excess of births over deaths",
              ["Natural increase = births minus deaths.", "Define the term."],
            ),
            q1(
              "geo10a-pop-06",
              "foundation",
              "Kenya's population is described as 'young' because:",
              mcq(
                ["Most people are over 60", "A large proportion is under 15 years", "There are few children", "Birth rates have fallen to zero"],
                1,
              ),
              "A large proportion is under 15 years",
              ["High fertility produces a young age structure.", "Recall age structure."],
            ),
            q1(
              "geo10a-pop-07",
              "foundation",
              "Which of the following is a physical factor affecting population distribution?",
              mcq(
                ["Availability of schools", "Relief and rainfall", "Road networks", "Government policy"],
                1,
              ),
              "Relief and rainfall",
              ["Physical factors are natural, e.g. terrain and climate.", "Classify the factor."],
            ),
            q1(
              "geo10a-pop-08",
              "foundation",
              "The main purpose of a national census is to:",
              mcq(
                ["Count only voters", "Provide data for planning and resource allocation", "Measure rainfall", "Count livestock"],
                1,
              ),
              "Provide data for planning and resource allocation",
              ["Census data guides government planning.", "State the purpose."],
            ),
            q1(
              "geo10a-pop-09",
              "foundation",
              "Population distribution differs from population density because distribution describes:",
              mcq(
                ["The total number of people", "The pattern of where people are spread", "The birth rate", "The death rate"],
                1,
              ),
              "The pattern of where people are spread",
              ["Distribution is about spatial pattern.", "Distinguish the concepts."],
            ),
            q1(
              "geo10a-pop-10",
              "standard",
              "Calculate the arithmetic density of an area with 80,000 people and 200 km2.",
              num(400, "people per km2"),
              "400 people per km2",
              ["Density = 80,000 / 200 = 400.", "Apply the density formula."],
            ),
            q1(
              "geo10a-pop-11",
              "standard",
              "A county has 500,000 people in 1,000 km2. What is its population density?",
              num(500, "people per km2"),
              "500 people per km2",
              ["500,000 / 1,000 = 500.", "Compute density."],
            ),
            q1(
              "geo10a-pop-12",
              "standard",
              "Explain why Kenya's highlands are more densely populated than the northern counties.",
              text([
                "highlands have reliable rainfall, fertile soils and better farming, attracting settlement; the north is arid with poor soils",
                "good climate and soils in the highlands support dense farming populations",
              ]),
              "Highlands have better rainfall, soils and farming, so more people settle there",
              ["Link physical conditions to settlement.", "Explain distribution."],
            ),
            q1(
              "geo10a-pop-13",
              "standard",
              "What does a population pyramid show?",
              mcq(
                ["The total population only", "The age and sex structure of a population", "The birth rate only", "The migration pattern"],
                1,
              ),
              "The age and sex structure of a population",
              ["Pyramids display age-sex composition.", "Recall the tool."],
            ),
            q1(
              "geo10a-pop-14",
              "standard",
              "A population pyramid with a very wide base indicates:",
              mcq(
                ["An ageing population", "A young population with high birth rates", "Declining population", "Equal numbers at all ages"],
                1,
              ),
              "A young population with high birth rates",
              ["Wide base = many young people.", "Interpret the pyramid."],
            ),
            bq({
              key: "geo10a-pop-15",
              difficulty: "standard",
              prompt: "State two push factors and two pull factors influencing rural-urban migration in Kenya.",
              answer: text([
                "push: unemployment, poor services, land pressure; pull: jobs, better services, education in towns",
                "push factors are rural hardships; pull factors are urban opportunities",
              ]),
              finalAnswer:
                "Push: unemployment, poor services; pull: jobs and better services in towns",
              steps: [
                ["Push factors drive people away from rural areas.", "Unemployment, land pressure, poor services.", "M1"],
                ["Pull factors attract people to towns.", "Jobs, education, healthcare, entertainment.", "A1"],
                ["Give at least two of each.", "Any two push and two pull factors.", "A1"],
              ],
            }),
            q1(
              "geo10a-pop-16",
              "standard",
              "What is the birth rate?",
              mcq(
                ["Number of deaths per 1,000 people per year", "Number of live births per 1,000 people per year", "Number of marriages per year", "Number of immigrants per year"],
                1,
              ),
              "Number of live births per 1,000 people per year",
              ["Birth rate measures births relative to population.", "Define the term."],
            ),
            q1(
              "geo10a-pop-17",
              "standard",
              "Which of the following is a human factor affecting population distribution?",
              mcq(
                ["Rainfall", "Availability of employment and services", "Soil fertility", "Mountain ranges"],
                1,
              ),
              "Availability of employment and services",
              ["Human factors are social and economic.", "Classify the factor."],
            ),
            q1(
              "geo10a-pop-18",
              "standard",
              "Name two uses of census data in Kenya.",
              text([
                "planning schools and clinics, allocating budgets to counties, delimiting constituencies",
                "resource allocation and planning services",
              ]),
              "Planning schools/clinics and allocating county budgets",
              ["Give two planning uses of census data.", "Recall applications."],
            ),
            q1(
              "geo10a-pop-19",
              "standard",
              "Kenya's population is growing mainly because:",
              mcq(
                ["Immigration is very high", "Births exceed deaths (natural increase)", "Death rates are rising", "Census errors"],
                1,
              ),
              "Births exceed deaths (natural increase)",
              ["Natural increase dominates population growth.", "Recall growth components."],
            ),
            bq({
              key: "geo10a-pop-20",
              difficulty: "standard",
              prompt:
                "A county has 720,000 people and covers 2,400 km2. Calculate its population density and interpret whether it is high or low.",
              answer: num(300, "people per km2"),
              finalAnswer: "300 people per km2 — a moderate density",
              steps: [
                ["Apply density = population / area.", "720,000 / 2,400.", "M1"],
                ["Compute 300 people per km2.", "Correct division.", "A1"],
                ["Interpret the figure.", "Moderate; compare with national average.", "A1"],
              ],
              notes: ["Accept reasonable interpretation of 'moderate'."],
            }),
            q1(
              "geo10a-pop-21",
              "standard",
              "Which of the following is NOT a consequence of rapid population growth?",
              mcq(
                ["Pressure on land and resources", "Increased demand for schools and jobs", "Improved rainfall", "Strain on health services"],
                2,
              ),
              "Improved rainfall",
              ["Population growth does not change rainfall.", "Identify the irrelevant option."],
            ),
            q1(
              "geo10a-pop-22",
              "advanced",
              "Explain why the arid counties of northern Kenya have very low population density despite being large.",
              text([
                "low and unreliable rainfall, poor soils and little water make farming and settlement difficult, so few people live there per km2",
                "harsh climate and scarce resources limit settlement in the north",
              ]),
              "Poor climate, water and soils limit settlement, giving low density",
              ["Link environmental constraints to low density.", "Analyse distribution."],
            ),
            q1(
              "geo10a-pop-23",
              "advanced",
              "A population pyramid for Kenya shows a broad base and narrow top. What does this tell planners about future needs?",
              text([
                "many children will need schools now and will enter the workforce later, so planners must expand education and anticipate future job demand",
                "a young population means high future demand for schools and jobs",
              ]),
              "Many young people mean rising demand for schools now and jobs later",
              ["Link age structure to planning needs.", "Interpret and apply."],
            ),
            bq({
              key: "geo10a-pop-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the importance of the national census for Kenya's development.",
              answer: text([
                "the census is vital — it provides the population data needed to plan schools, clinics, housing and county budgets; without it resources would be misallocated",
                "census data is essential for evidence-based planning and resource allocation",
              ]),
              finalAnswer:
                "The census is essential — it supplies the data for planning services and allocating resources",
              steps: [
                ["State what the census measures.", "Population size, age, sex, distribution.", "M1"],
                ["Give two development uses.", "School/clinic planning, budget allocation, constituency delimitation.", "A1"],
                ["Evaluate — argue why it matters.", "Without data, planning is guesswork and resources are wasted.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "rural-and-urban-settlements",
          title: "Rural and urban settlements",
          summary:
            "Classify settlements by size and function, explain site and situation, and describe urbanisation in Kenya.",
          lesson: {
            objectives: [
              "Define settlement and classify rural and urban settlements",
              "Explain site and situation of settlements",
              "Describe the settlement hierarchy and the problems of urbanisation",
            ],
            explanation: [
              "A settlement is any place where people live, work and carry out activities — ranging from a single homestead to a city. Rural settlements are small, dispersed and tied closely to farming (villages, market centres). Urban settlements are large, dense and perform non-farm functions such as administration, commerce, industry and services.",
              "Settlements are classified by hierarchy: homestead, hamlet, village, market centre, town, city. Larger settlements provide a wider range of services to a larger hinterland. A market centre serves surrounding farms with shops, a market and basic services; a town adds administrative offices, banks and secondary schools; a city like Nairobi or Mombasa has national functions.",
              "The site of a settlement is the exact spot it occupies — near water, on dry ground, on a hill for defence. The situation is its relationship to the surrounding area — on a road or river crossing, near farmland, a port or a mining area. Good site and situation explain why settlements grew where they did.",
              "Urbanisation is the growth of towns and cities as a share of the population. In Kenya it is driven by rural-urban migration seeking jobs and services. Rapid urbanisation creates opportunities but also problems: informal settlements (slums), congestion, unemployment, pollution and pressure on housing and water. Managing urban growth through planning is a major challenge for county governments.",
            ],
            keyFacts: [
              {
                title: "Settlement",
                statement: "Any place where people live and work.",
              },
              {
                title: "Hierarchy",
                statement: "Homestead → hamlet → village → market centre → town → city.",
              },
              {
                title: "Site vs situation",
                statement: "Site is the exact spot; situation is relation to surroundings.",
              },
              {
                title: "Urbanisation",
                statement: "Growth of urban population and urban land use.",
              },
            ],
            workedExample: {
              problem:
                "Kisumu grew up where the Yala River leaves Lake Victoria. Identify the site and situation factors that favoured its growth.",
              steps: [
                "Site: flat ground near fresh water (the lake) for drinking and transport.",
                "Situation: on a lake port and transport route connecting to the hinterland.",
              ],
              answer:
                "Site — flat land beside fresh water; situation — lake port and transport node.",
            },
            commonMistakes: [
              "Confusing site (exact location) with situation (relationship to surroundings)",
              "Thinking all settlements are urban — villages and market centres are rural",
              "Believing bigger settlements only have more people — they also have more functions",
              "Seeing urbanisation as purely negative — it also concentrates services and jobs",
            ],
            realLifeLink:
              "Nairobi's growth has produced informal settlements like Kibera; county governments now plan affordable housing and transport to manage urbanisation.",
            diagrams: [settlementHierarchy],
          },
          principles: [
            {
              kind: "definition",
              title: "Settlement",
              statement: "A place where people live, work and carry out activities.",
            },
            {
              kind: "definition",
              title: "Site",
              statement: "The exact location of a settlement.",
            },
            {
              kind: "definition",
              title: "Situation",
              statement: "A settlement's relationship to surrounding features.",
            },
            {
              kind: "principle",
              title: "Hierarchy",
              statement:
                "Larger settlements provide more functions to a wider area.",
            },
          ],
          questions: [
            q1(
              "geo10a-set-01",
              "foundation",
              "A settlement is:",
              mcq(
                [
                  "Only a large city",
                  "Any place where people live, work and carry out activities",
                  "A type of soil",
                  "A government office",
                ],
                1,
              ),
              "Any place where people live, work and carry out activities",
              ["Settlement covers all inhabited places.", "Define the term."],
            ),
            q1(
              "geo10a-set-02",
              "foundation",
              "Which of the following is a rural settlement?",
              mcq(["Nairobi", "A market centre serving farms", "Mombasa port", "A university town"], 1),
              "A market centre serving farms",
              ["Market centres are small rural service points.", "Classify the settlement."],
            ),
            q1(
              "geo10a-set-03",
              "foundation",
              "In the settlement hierarchy, the smallest unit is the:",
              mcq(["City", "Town", "Hamlet/homestead", "Market centre"], 2),
              "Hamlet/homestead",
              ["Hierarchy runs from homestead up to city.", "Recall the order."],
            ),
            q1(
              "geo10a-set-04",
              "foundation",
              "The site of a settlement refers to:",
              mcq(
                ["Its relationship to surrounding areas", "The exact spot it occupies", "Its population size", "Its functions"],
                1,
              ),
              "The exact spot it occupies",
              ["Site is the precise location.", "Define the term."],
            ),
            q1(
              "geo10a-set-05",
              "foundation",
              "A nucleated settlement pattern is one where houses are:",
              mcq(
                ["Scattered across the farm", "Clustered together around a centre", "Built only on hills", "Along a straight road only"],
                1,
              ),
              "Clustered together around a centre",
              ["Nucleated = clustered around a nucleus.", "Recall the pattern."],
            ),
            q1(
              "geo10a-set-06",
              "foundation",
              "A market centre primarily provides:",
              mcq(
                ["National government offices", "Goods and services to surrounding farms", "International airports", "Heavy industry"],
                1,
              ),
              "Goods and services to surrounding farms",
              ["Market centres serve a rural hinterland.", "State the function."],
            ),
            q1(
              "geo10a-set-07",
              "foundation",
              "A dormitory town is one where most residents:",
              mcq(
                ["Work and live locally", "Sleep there but commute to work elsewhere", "Farm only", "Have no jobs"],
                1,
              ),
              "Sleep there but commute to work elsewhere",
              ["Dormitory towns house workers for nearby cities.", "Define the term."],
            ),
            q1(
              "geo10a-set-08",
              "foundation",
              "Urbanisation means:",
              mcq(
                ["People moving to farms", "Growth in the proportion of people living in towns and cities", "Building only rural roads", "Decline of cities"],
                1,
              ),
              "Growth in the proportion of people living in towns and cities",
              ["Urbanisation = rising urban share.", "Define the term."],
            ),
            q1(
              "geo10a-set-09",
              "foundation",
              "Which city serves as Kenya's main port and commercial centre on the coast?",
              mcq(["Kisumu", "Mombasa", "Nakuru", "Eldoret"], 1),
              "Mombasa",
              ["Mombasa is the coastal port city.", "Recall Kenya's cities."],
            ),
            q1(
              "geo10a-set-10",
              "standard",
              "Study the diagram. Which of the following completes the missing level?",
              mcq(["Town", "Market centre", "Homestead", "County"], 1),
              "Market centre",
              ["The level between village and town that serves farms is the market centre.", "Recall the hierarchy."],
              flow("Settlement hierarchy", [
                ["Hamlet", "A few households."],
                ["Village", "Several households with services."],
                ["?", "Provides goods and services to surrounding farms."],
                ["City", "Largest centres with national functions."],
              ]),
            ),
            bq({
              key: "geo10a-set-11",
              difficulty: "standard",
              prompt: "State two functions of urban centres in Kenya.",
              answer: text([
                "administration, commerce/trade, industry, education, healthcare, transport hubs",
                "providing jobs, services, markets and administration",
              ]),
              finalAnswer: "e.g. Administration and commerce",
              steps: [
                ["Identify non-farm functions towns perform.", "Services, jobs, administration, industry.", "M1"],
                ["Give any two correct functions.", "Award 1 mark per correct function, max 2.", "A1"],
              ],
            }),
            q1(
              "geo10a-set-12",
              "standard",
              "Explain why many settlements grew at river crossings or along roads.",
              text([
                "crossings and roads are natural routes for movement and trade, so settlements there could exchange goods and control transport",
                "routes bring trade and communication, attracting settlement",
              ]),
              "Transport routes attract trade and people, so settlements grow there",
              ["Link accessibility to settlement growth.", "Explain situation."],
            ),
            bq({
              key: "geo10a-set-13",
              difficulty: "standard",
              prompt: "Name two problems caused by rapid urbanisation in Kenyan cities.",
              answer: text([
                "informal settlements/slums, congestion, unemployment, pollution, pressure on water and housing",
                "slums and traffic congestion",
              ]),
              finalAnswer: "e.g. Informal settlements and congestion",
              steps: [
                ["Identify urban pressures.", "Housing, jobs, transport, environment.", "M1"],
                ["Give any two correct problems.", "Award 1 mark per correct problem, max 2.", "A1"],
              ],
            }),
            q1(
              "geo10a-set-14",
              "standard",
              "A linear settlement pattern is one where buildings are arranged:",
              mcq(
                ["In a tight cluster", "In a line along a road, river or railway", "Randomly scattered", "Only on hilltops"],
                1,
              ),
              "In a line along a road, river or railway",
              ["Linear = along a line feature.", "Recall the pattern."],
            ),
            q1(
              "geo10a-set-15",
              "standard",
              "How does transport influence the growth of a settlement?",
              text([
                "good transport links bring trade, jobs and people, so settlements on routes grow faster than isolated ones",
                "accessibility attracts activity and population growth",
              ]),
              "Transport links attract trade and people, accelerating settlement growth",
              ["Explain the transport-settlement link.", "Apply situation concept."],
            ),
            q1(
              "geo10a-set-16",
              "standard",
              "Which of the following is a function of Nairobi as a city?",
              mcq(
                ["Only subsistence farming", "National government administration and commerce", "Only fishing", "Only mining"],
                1,
              ),
              "National government administration and commerce",
              ["Nairobi is the administrative and commercial capital.", "Recall city functions."],
            ),
            bq({
              key: "geo10a-set-17",
              difficulty: "standard",
              prompt: "Give two differences between rural and urban settlements.",
              answer: text([
                "rural settlements are small and farm-based while urban are large and service/industry-based; rural populations are dispersed, urban are dense",
                "size, density and main economic activities differ",
              ]),
              finalAnswer: "Rural = small, dispersed, farming; urban = large, dense, services/industry",
              steps: [
                ["Compare size, density and functions.", "Rural is small/farm-based; urban is large/service-based.", "M1"],
                ["Give two correct differences.", "Award 1 mark per correct difference, max 2.", "A1"],
              ],
            }),
            q1(
              "geo10a-set-18",
              "standard",
              "What is an informal settlement (slum)?",
              text([
                "a densely populated area with poor housing, lacking basic services like water and sanitation, often on illegally occupied land",
                "poor-quality housing without adequate services, often illegal",
              ]),
              "Dense poor housing lacking services, often on illegally occupied land",
              ["Define informal settlement.", "Recall the term."],
            ),
            q1(
              "geo10a-set-19",
              "standard",
              "Why do larger settlements provide a wider range of services than smaller ones?",
              mcq(
                ["They have fewer people", "They have larger populations and hinterlands that can support more functions", "They are always rural", "Services are random"],
                1,
              ),
              "They have larger populations and hinterlands that can support more functions",
              ["Bigger populations support more services.", "Apply hierarchy theory."],
            ),
            q1(
              "geo10a-set-20",
              "advanced",
              "A town is built on a steep hillside with no water source nearby, yet it grew because it sits on a major highway. Explain this using site and situation.",
              text([
                "the site (hillside, no water) is poor, but the situation on a major highway gave it excellent accessibility and trade, which outweighed site drawbacks",
                "good situation on a transport route compensated for a poor site",
              ]),
              "A good situation on a transport route outweighed the poor site",
              ["Weigh site against situation.", "Apply both concepts."],
            ),
            bq({
              key: "geo10a-set-21",
              difficulty: "advanced",
              prompt:
                "Explain the relationship between the size of a settlement and the range of functions it performs, giving an example.",
              answer: text([
                "larger settlements perform more specialised functions for a wider area — a market centre has shops while a city has banks, universities, hospitals and government offices",
                "size and function range increase together; cities have the widest range",
              ]),
              finalAnswer:
                "Larger settlements have more specialised functions serving a wider area, e.g. cities have banks and universities",
              steps: [
                ["State the general relationship.", "Size increases, function range increases.", "M1"],
                ["Give a concrete example.", "Market centre vs city functions.", "A1"],
                ["Explain why — larger hinterland supports more services.", "Population threshold for services.", "A1"],
              ],
            }),
            q1(
              "geo10a-set-22",
              "advanced",
              "Suggest three strategies a county government could use to manage rapid urban growth.",
              text([
                "urban planning and zoning, expanding water/sanitation infrastructure, affordable housing programmes, public transport",
                "planning, infrastructure, housing and transport",
              ]),
              "Urban planning, infrastructure expansion, affordable housing and transport",
              ["Give practical management strategies.", "Apply to urbanisation."],
            ),
            q1(
              "geo10a-set-23",
              "advanced",
              "Evaluate whether rural-urban migration is beneficial or harmful to Kenya's development.",
              text([
                "both — migration brings labour and remittances to towns but causes rural labour shortages, urban overcrowding and informal settlements",
                "it has costs and benefits and is debated",
              ]),
              "Migration has both benefits (jobs, remittances) and costs (rural decline, urban problems)",
              ["Weigh positives and negatives.", "Evaluate, don't just describe."],
            ),
            bq({
              key: "geo10a-set-24",
              difficulty: "advanced",
              prompt:
                "Classify the following as site or situation factors: (a) a settlement on a hilltop, (b) a settlement on a road junction, (c) a settlement beside a river, (d) a settlement serving a farming district.",
              answer: text([
                "site: hilltop and beside a river; situation: road junction and serving a farming district",
                "(a) and (c) are site; (b) and (d) are situation",
              ]),
              finalAnswer: "Site: (a), (c); situation: (b), (d)",
              steps: [
                ["Recall site = exact spot; situation = relation to surroundings.", "Define both terms.", "M1"],
                ["Classify all four correctly.", "Hilltop/river = site; road junction/district = situation.", "A1"],
                ["Justify one classification.", "Explain why a factor is site or situation.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "economic-geography-and-gis",
      title: "Economic Geography and GIS",
      description:
        "Explore tourism and manufacturing as economic activities and learn the basics of Geographic Information Systems.",
      concepts: [
        makeConcept({
          slug: "tourism-and-manufacturing",
          title: "Tourism and manufacturing industries",
          summary:
            "Describe Kenya's tourism industry and manufacturing sector, their importance, benefits and challenges.",
          lesson: {
            objectives: [
              "Define tourism and describe its types and attractions in Kenya",
              "Explain the importance and impacts of tourism",
              "Describe manufacturing in Kenya and factors affecting industrial location",
            ],
            explanation: [
              "Tourism is travel for leisure, business or cultural purposes. Kenya is a leading tourist destination thanks to its wildlife (Masai Mara, Amboseli), beaches (Diani, Watamu), lakes (Naivasha, Nakuru flamingos), Rift Valley scenery and cultural heritage. Tourism can be domestic or international, and includes eco-tourism and safari tourism.",
              "Tourism contributes foreign exchange, employment (guides, hotels, drivers) and infrastructure development, and funds conservation. However it also brings problems: congestion and litter in parks, disturbance of wildlife, cultural erosion and leakage of profits to foreign companies. Sustainable tourism seeks to balance benefits with conservation.",
              "Manufacturing is the processing of raw materials into finished goods — from agro-processing (tea, coffee, dairy) to textiles, cement, steel and electronics. Kenya's manufacturing is limited by high costs of power, imported machinery and competition from cheap imports, but it remains vital for employment and reducing dependence on raw-material exports.",
              "Industrial location depends on factors such as availability of raw materials, market access, transport links, labour supply, power and government policy (e.g. Export Processing Zones). Understanding where and why industries locate helps explain regional economic patterns and development strategies.",
            ],
            keyFacts: [
              {
                title: "Tourism",
                statement: "Travel for leisure/business; Kenya is a top wildlife destination.",
              },
              {
                title: "Benefits",
                statement: "Foreign exchange, jobs, infrastructure, conservation funding.",
              },
              {
                title: "Manufacturing",
                statement: "Processing raw materials into finished goods.",
              },
              {
                title: "Location factors",
                statement: "Raw materials, market, transport, labour, power, policy.",
              },
            ],
            workedExample: {
              problem:
                "A tea factory is built near tea estates in Kericho. Explain two location factors that favoured this site.",
              steps: [
                "Raw materials: fresh tea leaves are bulky and perishable, so factories locate near estates.",
                "Transport: the highlands have roads and rail links to Mombasa port for export.",
              ],
              answer:
                "Proximity to raw materials (tea bushes) and good transport links to markets/port.",
            },
            commonMistakes: [
              "Listing tourism benefits without mentioning its costs (congestion, cultural impact)",
              "Thinking manufacturing only means heavy industry — agro-processing counts",
              "Ignoring location factors when explaining where industries are built",
              "Assuming tourism profits always stay in Kenya — leakage is a real problem",
            ],
            realLifeLink:
              "The Masai Mara generates billions of shillings annually for Kenya and employs thousands, but vehicle congestion in the reserve shows the need for regulated tourism.",
            diagrams: [tourismImpact],
          },
          principles: [
            {
              kind: "definition",
              title: "Tourism",
              statement: "Travel for leisure, business or cultural purposes.",
            },
            {
              kind: "definition",
              title: "Manufacturing",
              statement: "Processing raw materials into finished products.",
            },
            {
              kind: "principle",
              title: "Industrial location",
              statement:
                "Industries locate where raw materials, markets, transport and labour are favourable.",
            },
          ],
          questions: [
            q1(
              "geo10a-econ-01",
              "foundation",
              "Tourism is best defined as:",
              mcq(
                [
                  "Exporting minerals",
                  "Travel for leisure, business or cultural purposes",
                  "Growing cash crops",
                  "Building factories",
                ],
                1,
              ),
              "Travel for leisure, business or cultural purposes",
              ["Define tourism.", "Recall the term."],
            ),
            q1(
              "geo10a-econ-02",
              "foundation",
              "Which of the following is a major tourist attraction in Kenya?",
              mcq(["The Sahara Desert", "The Masai Mara wildlife reserve", "The Amazon rainforest", "The Alps"], 1),
              "The Masai Mara wildlife reserve",
              ["The Mara is Kenya's flagship attraction.", "Identify the attraction."],
            ),
            q1(
              "geo10a-econ-03",
              "foundation",
              "Manufacturing means:",
              mcq(
                [
                  "Growing crops for export",
                  "Processing raw materials into finished goods",
                  "Digging minerals",
                  "Selling used goods",
                ],
                1,
              ),
              "Processing raw materials into finished goods",
              ["Define manufacturing.", "Recall the term."],
            ),
            q1(
              "geo10a-econ-04",
              "foundation",
              "The most important benefit of tourism to Kenya's economy is:",
              mcq(
                ["Increasing rainfall", "Earning foreign exchange", "Creating deserts", "Reducing population"],
                1,
              ),
              "Earning foreign exchange",
              ["Tourists pay in foreign currency, earning forex.", "Identify the key benefit."],
            ),
            q1(
              "geo10a-econ-05",
              "foundation",
              "Which of the following is an agro-based industry?",
              mcq(
                ["Tea processing", "Oil refining", "Ship building", "Software"],
                0,
              ),
              "Tea processing",
              ["Agro-industry processes farm produce.", "Classify the industry."],
            ),
            q1(
              "geo10a-econ-06",
              "foundation",
              "Employment in hotels and tour guiding is an example of tourism's contribution to:",
              mcq(["Deforestation", "Job creation", "Soil erosion", "Drought"], 1),
              "Job creation",
              ["Tourism creates direct and indirect jobs.", "Identify the benefit."],
            ),
            q1(
              "geo10a-econ-07",
              "foundation",
              "Eco-tourism is tourism that:",
              mcq(
                ["Destroys wildlife habitats", "Minimises environmental impact and supports conservation", "Only involves hotels", "Is illegal"],
                1,
              ),
              "Minimises environmental impact and supports conservation",
              ["Eco-tourism is conservation-minded tourism.", "Define the term."],
            ),
            q1(
              "geo10a-econ-08",
              "foundation",
              "A factory that processes milk into cheese and yoghurt is an example of:",
              mcq(["Mining", "Agro-processing", "Tourism", "Fishing"], 1),
              "Agro-processing",
              ["Dairy processing is agro-based manufacturing.", "Classify the activity."],
            ),
            q1(
              "geo10a-econ-09",
              "foundation",
              "Which Kenyan region is famous for its beaches and coral reefs?",
              mcq(["The Rift Valley", "The Kenyan coast (e.g. Diani, Watamu)", "Mount Kenya", "Lake Turkana"], 1),
              "The Kenyan coast (e.g. Diani, Watamu)",
              ["The coast offers beach tourism.", "Locate the attraction."],
            ),
            q1(
              "geo10a-econ-10",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Disturbance of wildlife habitats", "Higher rainfall", "More jobs", "Better roads only"], 0),
              "Disturbance of wildlife habitats",
              ["A cost matching a tourism benefit is wildlife disturbance.", "Match benefit to cost."],
              table(
                ["Benefit", "Cost/problem"],
                [
                  ["Foreign exchange earnings", "Congestion and litter in parks"],
                  ["Employment in hotels", "?"],
                  ["Infrastructure development", "Cultural erosion in host communities"],
                ],
                "Benefits and costs of tourism in Kenya",
              ),
            ),
            q1(
              "geo10a-econ-11",
              "standard",
              "Name two types of tourism found in Kenya.",
              text([
                "domestic and international tourism; eco-tourism, safari tourism, beach tourism, cultural tourism",
                "safari and beach tourism",
              ]),
              "e.g. Safari/ecotourism and domestic/international tourism",
              ["Give two valid tourism types.", "Recall classification."],
            ),
            bq({
              key: "geo10a-econ-12",
              difficulty: "standard",
              prompt: "State two ways tourism benefits Kenya's economy.",
              answer: text([
                "earns foreign exchange, creates employment, develops infrastructure, funds conservation",
                "foreign exchange and jobs",
              ]),
              finalAnswer: "e.g. Foreign exchange earnings and job creation",
              steps: [
                ["Identify economic gains from tourism.", "Forex, jobs, infrastructure, conservation.", "M1"],
                ["Give any two correct benefits.", "Award 1 mark per correct benefit, max 2.", "A1"],
              ],
            }),
            q1(
              "geo10a-econ-13",
              "standard",
              "Explain why manufacturing is important to Kenya's economy.",
              text([
                "it adds value to raw materials, creates jobs, earns export income and reduces dependence on raw-material exports",
                "manufacturing adds value, creates employment and boosts exports",
              ]),
              "Manufacturing adds value to raw materials, creates jobs and earns export income",
              ["Explain economic significance.", "State multiple reasons."],
            ),
            q1(
              "geo10a-econ-14",
              "standard",
              "Name two factors that influence where an industry is located.",
              text([
                "availability of raw materials, market access, transport links, labour supply, power supply, government policy",
                "raw materials and transport",
              ]),
              "e.g. Raw material availability and transport links",
              ["Give two location factors.", "Recall industrial geography."],
            ),
            bq({
              key: "geo10a-econ-15",
              difficulty: "standard",
              prompt: "State two problems facing Kenya's manufacturing sector.",
              answer: text([
                "high cost of electricity, imported machinery, competition from cheap imports, unreliable power, high taxes",
                "expensive power and cheap imports competition",
              ]),
              finalAnswer: "e.g. High power costs and competition from imports",
              steps: [
                ["Identify constraints on Kenyan industry.", "Cost of inputs, power, imports, infrastructure.", "M1"],
                ["Give any two correct problems.", "Award 1 mark per correct problem, max 2.", "A1"],
              ],
            }),
            q1(
              "geo10a-econ-16",
              "standard",
              "What is an Export Processing Zone (EPZ)?",
              text([
                "a designated area where firms get tax and duty incentives to produce goods mainly for export",
                "a zone offering incentives for export-oriented manufacturing",
              ]),
              "A zone offering incentives for export-oriented manufacturing",
              ["Define EPZ.", "Recall the policy tool."],
            ),
            q1(
              "geo10a-econ-17",
              "standard",
              "Why is tourism called a 'smokeless industry'?",
              mcq(
                [
                  "It produces no smoke at all",
                  "It earns foreign exchange without heavy pollution like factories",
                  "It only operates at night",
                  "It manufactures nothing"
                ],
                1,
              ),
              "It earns foreign exchange without heavy pollution like factories",
              ["Tourism is relatively non-polluting compared to industry.", "Explain the phrase."],
            ),
            q1(
              "geo10a-econ-18",
              "standard",
              "Give one negative impact of tourism on Kenya's wildlife parks.",
              text([
                "vehicle congestion disturbing animals, litter and pollution, habitat degradation from off-road driving",
                "congestion and litter disturbing wildlife",
              ]),
              "e.g. Vehicle congestion and litter disturbing wildlife",
              ["Name a park-related problem.", "Recall tourism impacts."],
            ),
            q1(
              "geo10a-econ-19",
              "standard",
              "Cottage industries differ from large-scale factories because they:",
              mcq(
                ["Use more machinery", "Are small, home-based operations using simple tools", "Export only", "Employ thousands"],
                1,
              ),
              "Are small, home-based operations using simple tools",
              ["Cottage = small-scale, often home-based.", "Contrast the scales."],
            ),
            bq({
              key: "geo10a-econ-20",
              difficulty: "standard",
              prompt:
                "A cement factory is located near Mombasa. Suggest two reasons why a coastal location might be favoured.",
              answer: text([
                "proximity to the port for importing machinery and exporting cement, and access to limestone raw materials and markets",
                "port access for imports/exports and market access",
              ]),
              finalAnswer: "Port access for imports/exports and market access",
              steps: [
                ["Think of transport and market factors for a coastal site.", "Port, markets, raw materials.", "M1"],
                ["Give two plausible reasons.", "Award 1 mark per valid reason, max 2.", "A1"],
              ],
              notes: ["Accept limestone availability and labour supply."],
            }),
            q1(
              "geo10a-econ-21",
              "advanced",
              "Evaluate the statement: 'Tourism is Kenya's most important economic sector.'",
              text([
                "partly true — tourism earns major foreign exchange and jobs, but agriculture still employs the most people and contributes more to GDP for many counties; tourism is vital but not the sole most important sector",
                "tourism is important but agriculture remains larger in employment",
              ]),
              "Tourism is a major forex earner but agriculture remains vital; both are crucial",
              ["Weigh tourism against other sectors.", "Evaluate, don't just agree."],
            ),
            q1(
              "geo10a-econ-22",
              "advanced",
              "Explain how Kenya could increase the benefits it earns from tourism while reducing its negative impacts.",
              text([
                "promote domestic tourism and local ownership to reduce leakage; enforce park rules, limit vehicle numbers and invest in community conservancies",
                "encourage local ownership and regulate visitor numbers in parks",
              ]),
              "Local ownership plus regulation and conservation reduce leakage and impacts",
              ["Propose practical measures.", "Apply sustainable tourism."],
            ),
            q1(
              "geo10a-econ-23",
              "advanced",
              "Why might Kenya struggle to compete with Asian manufacturers in textiles?",
              text([
                "Asian countries have cheaper labour, larger scale production and better infrastructure, while Kenya faces high power costs and imported inputs",
                "higher costs of production and cheaper competition abroad",
              ]),
              "Higher production costs and cheaper foreign competition limit Kenyan textiles",
              ["Compare cost structures.", "Analyse competitiveness."],
            ),
            bq({
              key: "geo10a-econ-24",
              difficulty: "advanced",
              prompt:
                "Discuss two opportunities and two challenges facing Kenya's tourism industry today.",
              answer: text([
                "opportunities: growing domestic tourism and new attractions; challenges: congestion in parks, insecurity in some areas, leakage of profits and competition from other destinations",
                "opportunities are growth markets; challenges are management and security",
              ]),
              finalAnswer:
                "Opportunities: domestic tourism and diversification; challenges: congestion, insecurity, leakage",
              steps: [
                ["Identify two growth opportunities.", "Domestic market, new products, regional tourism.", "M1"],
                ["Identify two real challenges.", "Congestion, insecurity, leakage, competition.", "A1"],
                ["Support each with an example or reason.", "Link to Kenya's situation.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "geographic-information-systems",
          title: "Geographic Information Systems (GIS)",
          summary:
            "Explain what GIS is, its components and applications, plus GPS and remote sensing basics.",
          lesson: {
            objectives: [
              "Define GIS, GPS and remote sensing",
              "Describe the components of a GIS and how it works",
              "Give applications of GIS in Kenya",
            ],
            explanation: [
              "A Geographic Information System (GIS) is a computer-based tool that captures, stores, analyses and displays geographic data. It links spatial data (where things are) with attribute data (what they are) on layers — e.g. roads, rivers, land use and population can be overlaid on one map.",
              "A GIS has four components: hardware (computers), software (GIS programs), data (maps, satellite images, field records) and people (skilled users). Data enters through GPS surveys, remote sensing, digitising paper maps and field collection. Analysis can answer questions such as 'which areas are suitable for a school?' by overlaying layers.",
              "GPS (Global Positioning System) uses satellites to give precise location coordinates (latitude, longitude, altitude) anywhere on Earth — essential for surveying, navigation and mapping. Remote sensing collects data about the Earth's surface from satellites and aircraft without touching it — used for monitoring vegetation, drought, floods and land-use change.",
              "GIS is widely applied in Kenya: county governments use it for land-use planning, election delimitation and disaster management; NGOs use remote sensing to monitor deforestation and drought; farmers use GPS-guided precision agriculture. GIS turns scattered geographic data into decisions.",
            ],
            keyFacts: [
              {
                title: "GIS",
                statement: "Computer system for capturing, analysing and displaying geographic data.",
              },
              {
                title: "GPS",
                statement: "Satellite system giving precise location coordinates.",
              },
              {
                title: "Remote sensing",
                statement: "Collecting surface data from satellites/aircraft.",
              },
              {
                title: "Applications",
                statement: "Land-use planning, census mapping, disaster management, agriculture.",
              },
            ],
            workedExample: {
              problem:
                "A county wants to find sites for new boreholes. How could GIS help?",
              steps: [
                "Overlay layers of geology, water table, population and existing boreholes.",
                "Analyse the combined data to identify areas with water and need.",
              ],
              answer:
                "GIS overlays layers to reveal where water is available and demand is high.",
            },
            commonMistakes: [
              "Confusing GIS (the whole system) with GPS (the location technology)",
              "Thinking remote sensing requires physically visiting the area",
              "Believing GIS only makes pretty maps — its power is analysis",
              "Forgetting that GIS needs skilled people, not just software",
            ],
            realLifeLink:
              "Kenya's census and electoral commissions use GIS to map settlements and delimit constituencies; drought-monitoring satellites warn ASAL counties of failed rains.",
            diagrams: [gisParts],
          },
          principles: [
            {
              kind: "definition",
              title: "GIS",
              statement:
                "A computer system that captures, analyses and displays geographic data.",
            },
            {
              kind: "definition",
              title: "GPS",
              statement: "Satellite-based system for precise location coordinates.",
            },
            {
              kind: "definition",
              title: "Remote sensing",
              statement: "Gathering surface information from satellites or aircraft.",
            },
            {
              kind: "principle",
              title: "GIS layers",
              statement:
                "Spatial and attribute data are combined on layers for analysis.",
            },
          ],
          questions: [
            q1(
              "geo10a-gis-01",
              "foundation",
              "GIS stands for:",
              mcq(
                [
                  "Global Internet System",
                  "Geographic Information System",
                  "General Image Software",
                  "Government Information Service",
                ],
                1,
              ),
              "Geographic Information System",
              ["Expand the acronym.", "Recall the term."],
            ),
            q1(
              "geo10a-gis-02",
              "foundation",
              "GPS stands for:",
              mcq(
                [
                  "General Positioning System",
                  "Global Positioning System",
                  "Geographic Picture System",
                  "Ground Position Sensor",
                ],
                1,
              ),
              "Global Positioning System",
              ["Expand the acronym.", "Recall the technology."],
            ),
            q1(
              "geo10a-gis-03",
              "foundation",
              "Remote sensing is:",
              mcq(
                [
                  "Visiting a place to collect data",
                  "Collecting information about the Earth's surface from satellites or aircraft",
                  "A type of map",
                  "A GPS device",
                ],
                1,
              ),
              "Collecting information about the Earth's surface from satellites or aircraft",
              ["Define remote sensing.", "Recall the term."],
            ),
            q1(
              "geo10a-gis-04",
              "foundation",
              "Which of the following is a component of a GIS?",
              mcq(["Hardware, software, data and people", "Only computers", "Only satellites", "Only maps"], 0),
              "Hardware, software, data and people",
              ["GIS needs all four components.", "Recall the components."],
            ),
            q1(
              "geo10a-gis-05",
              "foundation",
              "A satellite image used in GIS is an example of:",
              mcq(["Field data", "Remote sensing data", "Census data", "Soil samples"], 1),
              "Remote sensing data",
              ["Satellites collect data remotely.", "Classify the data source."],
            ),
            q1(
              "geo10a-gis-06",
              "foundation",
              "GPS provides:",
              mcq(
                ["Weather forecasts", "Precise location coordinates (latitude, longitude, altitude)", "Population counts", "Rainfall data"],
                1,
              ),
              "Precise location coordinates (latitude, longitude, altitude)",
              ["GPS gives position on Earth.", "State what GPS outputs."],
            ),
            q1(
              "geo10a-gis-07",
              "foundation",
              "In GIS, 'layers' refer to:",
              mcq(
                [
                  "Different types of soil only",
                  "Overlaid datasets such as roads, rivers and land use",
                  "Layers of rock underground",
                  "Cloud layers",
                ],
                1,
              ),
              "Overlaid datasets such as roads, rivers and land use",
              ["Layers stack geographic themes.", "Define GIS layers."],
            ),
            q1(
              "geo10a-gis-08",
              "foundation",
              "The main advantage of GIS over a paper map is that GIS can:",
              mcq(
                [
                  "Only be viewed once",
                  "Store and analyse multiple data layers and update them easily",
                  "Never show rivers",
                  "Be drawn only by hand",
                ],
                1,
              ),
              "Store and analyse multiple data layers and update them easily",
              ["GIS is dynamic and analytical.", "Compare with paper maps."],
            ),
            q1(
              "geo10a-gis-09",
              "foundation",
              "Which of the following uses GIS in Kenya?",
              mcq(
                ["Counting livestock only", "County land-use planning and election delimitation", "Measuring rainfall only", "Growing tea"],
                1,
              ),
              "County land-use planning and election delimitation",
              ["GIS supports planning and demarcation.", "Identify an application."],
            ),
            q1(
              "geo10a-gis-10",
              "standard",
              "Study the flow chart. Which of the following completes the missing step?",
              mcq(["Data capture", "Analysis", "Printing", "Storage"], 1),
              "Analysis",
              ["Processing/analysis sits between storage and output.", "Recall the workflow."],
              flow("How a GIS works", [
                ["Data capture", "GPS surveys and satellite images are collected."],
                ["Data storage", "Data are stored in a database."],
                ["?", "Layers are overlaid and processed to answer questions."],
                ["Output", "Maps and reports are produced."],
              ]),
            ),
            bq({
              key: "geo10a-gis-11",
              difficulty: "standard",
              prompt: "State two applications of GIS in Kenya.",
              answer: text([
                "land-use planning, census and election mapping, disaster/flood management, drought monitoring, precision agriculture",
                "land-use planning and drought monitoring",
              ]),
              finalAnswer: "e.g. Land-use planning and disaster management",
              steps: [
                ["Identify real GIS uses.", "Planning, mapping, monitoring, agriculture.", "M1"],
                ["Give any two correct applications.", "Award 1 mark per correct application, max 2.", "A1"],
              ],
            }),
            q1(
              "geo10a-gis-12",
              "standard",
              "Explain how remote sensing helps monitor drought in Kenya.",
              text([
                "satellites measure vegetation greenness and soil moisture, revealing where crops are failing so agencies can target relief before famine",
                "satellite images show vegetation health and moisture, enabling early drought warning",
              ]),
              "Satellite data reveals vegetation and moisture stress, enabling early drought response",
              ["Explain the monitoring mechanism.", "Apply remote sensing."],
            ),
            q1(
              "geo10a-gis-13",
              "standard",
              "Why is GPS important for land surveyors?",
              text([
                "GPS gives accurate latitude, longitude and altitude, so surveyors can map boundaries and features precisely",
                "it provides precise coordinates for accurate mapping",
              ]),
              "GPS gives precise coordinates needed for accurate boundary and feature mapping",
              ["Link GPS to surveying.", "Explain the application."],
            ),
            bq({
              key: "geo10a-gis-14",
              difficulty: "standard",
              prompt: "Name two components of a GIS and state the role of each.",
              answer: text([
                "hardware (computers to run GIS), software (programs for analysis), data (maps/images), people (skilled users)",
                "software performs analysis; data provides the geographic information",
              ]),
              finalAnswer: "e.g. Software analyses data; people operate the system",
              steps: [
                ["Name a component and its role.", "Hardware/software/data/people.", "M1"],
                ["Name a second component and its role.", "Complete the pair.", "A1"],
              ],
            }),
            q1(
              "geo10a-gis-15",
              "standard",
              "How does GIS help in planning flood control in a town?",
              text([
                "by overlaying layers of topography, drainage, rainfall and buildings to identify flood-prone areas and plan defences",
                "GIS maps flood risk zones so planners can site defences and avoid building there",
              ]),
              "GIS overlays terrain, drainage and rainfall layers to map flood risk and guide planning",
              ["Explain the analysis process.", "Apply GIS to a problem."],
            ),
            q1(
              "geo10a-gis-16",
              "standard",
              "What kind of data does a GIS combine?",
              mcq(
                [
                  "Only text",
                  "Spatial data (location) and attribute data (descriptions)",
                  "Only numbers",
                  "Only photographs",
                ],
                1,
              ),
              "Spatial data (location) and attribute data (descriptions)",
              ["GIS links where with what.", "Define the data types."],
            ),
            q1(
              "geo10a-gis-17",
              "standard",
              "List three steps in creating a simple GIS map.",
              text([
                "collect/gather data, enter it into the GIS, overlay layers, analyse and produce the map",
                "data capture, data entry, analysis and display",
              ]),
              "Data capture, data entry, analysis and display",
              ["Outline the workflow.", "Recall the process."],
            ),
            q1(
              "geo10a-gis-18",
              "standard",
              "Name two limitations of GIS.",
              text([
                "high cost of software/hardware, need for skilled personnel, data quality issues, power/internet dependence",
                "cost and need for skilled users",
              ]),
              "e.g. High cost and need for skilled personnel",
              ["Give two real constraints.", "Recall limitations."],
            ),
            bq({
              key: "geo10a-gis-19",
              difficulty: "standard",
              prompt: "Give two advantages of GIS over traditional paper maps.",
              answer: text([
                "GIS can update data easily, analyse multiple layers, produce different map types and share data digitally; paper maps are static",
                "updatable, analytical and shareable unlike static paper maps",
              ]),
              finalAnswer: "GIS is updatable, analytical and shareable unlike paper maps",
              steps: [
                ["Identify a GIS capability absent from paper.", "Analysis, updating, multiple outputs.", "M1"],
                ["Give a second advantage.", "Digital sharing, automation, accuracy.", "A1"],
              ],
            }),
            q1(
              "geo10a-gis-20",
              "advanced",
              "Explain how GIS supports precision agriculture for a Kenyan farmer.",
              text([
                "GPS-guided machines apply fertiliser and seed only where needed; GIS maps soil and yield zones so inputs match each area's requirements",
                "GIS maps variability so inputs are applied precisely, saving cost and boosting yield",
              ]),
              "GIS maps field variability so inputs are applied precisely where needed",
              ["Link GIS to farm management.", "Apply to agriculture."],
            ),
            q1(
              "geo10a-gis-21",
              "advanced",
              "How does GIS help in electoral delimitation in Kenya?",
              text([
                "GIS maps population density and settlement boundaries so constituencies have roughly equal populations and respect geographic features",
                "it ensures constituencies have equal populations using mapped census data",
              ]),
              "GIS ensures constituencies have equal populations using mapped census data",
              ["Explain the delimitation application.", "Apply GIS to elections."],
            ),
            q1(
              "geo10a-gis-22",
              "advanced",
              "Distinguish between GPS and remote sensing in one sentence each.",
              text([
                "GPS uses satellites to locate a receiver's position on Earth, while remote sensing collects surface data from satellites or aircraft",
                "GPS gives location; remote sensing gathers surface information",
              ]),
              "GPS locates positions; remote sensing gathers surface data",
              ["Contrast the two technologies.", "Clarify common confusion."],
            ),
            bq({
              key: "geo10a-gis-23",
              difficulty: "advanced",
              prompt:
                "A county lacks funds for a full GIS system. Suggest two low-cost alternatives or partial uses of GIS technology that could still help planning.",
              answer: text([
                "use free/open-source GIS software (e.g. QGIS) and freely available satellite imagery (e.g. Sentinel) for basic mapping; start with GPS data collection on phones",
                "open-source software and free satellite data, or smartphone GPS",
              ]),
              finalAnswer: "Free/open-source GIS software and satellite imagery, or smartphone GPS",
              steps: [
                ["Identify cost barriers.", "Software, hardware, data, skills.", "M1"],
                ["Propose a low-cost alternative.", "Open-source GIS, free imagery, smartphone GPS.", "A1"],
                ["Explain how it still supports planning.", "Basic mapping and data collection possible.", "A1"],
              ],
              notes: ["Accept mobile mapping apps and paper-to-digital conversion."],
            }),
            bq({
              key: "geo10a-gis-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the usefulness of GIS for a Kenyan county government responsible for land, water and disaster management.",
              answer: text([
                "GIS is highly useful — it integrates land records, water sources and hazard maps to plan services and respond to disasters; however high cost, skills shortage and poor data quality limit its use",
                "GIS is valuable for planning and disaster response but cost and skills are barriers",
              ]),
              finalAnswer:
                "GIS is valuable for integrated planning and disaster response but cost and skills limit it",
              steps: [
                ["Give two concrete county uses.", "Land records, water planning, flood/drought maps.", "M1"],
                ["Give two limitations.", "Cost, skills, data quality, infrastructure.", "A1"],
                ["Reach a balanced judgement.", "Benefits outweigh costs if managed well.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
