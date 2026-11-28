import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 10 Geography, expansion strand B.
 * Covers remaining Grade 10 topics not in practical_geography.ts,
 * natural_systems.ts or human_economic.ts: types of maps and
 * fieldwork, map projections / GIS / remote sensing, earthquakes
 * and natural hazard management, irrigation and food security, and
 * sustainable resource use. Key prefix: geo10b-. */

const mapTypesTable = table(
  ["Map type", "What it shows"],
  [
    ["Physical (topographic)", "Landforms, rivers, relief and heights"],
    ["Political", "Country and county boundaries, major towns"],
    ["Thematic", "One theme such as rainfall, population or crops"],
    ["Economic", "Resources, industries, transport and trade"],
    ["Atlas", "A collection of many maps bound together"],
  ],
  "Types of maps used in geography",
);

const gisFlow = flow(
  "How GIS supports decision making",
  [
    ["Collect data", "Gather spatial data from satellites, surveys and maps."],
    ["Store in layers", "Keep roads, rivers, boundaries and land use as separate layers."],
    ["Analyse", "Overlay layers to find patterns and relationships."],
    ["Decide", "Use the results to site services, predict hazards or plan development."],
  ],
  {
    caption:
      "GIS turns many separate maps into one powerful planning tool.",
  },
);

const waveTable = table(
  ["Seismic wave", "Type", "Key feature"],
  [
    ["P-waves", "Primary, compressional", "Fastest; travel through solids and liquids"],
    ["S-waves", "Secondary, shear", "Slower; travel through solids only"],
    ["Surface waves", "Loving and Rayleigh", "Slowest; cause most surface damage"],
  ],
  "The three groups of seismic waves",
);

const hazardRing = ring(
  "The disaster risk cycle",
  [
    ["Hazard", "A natural event such as an earthquake or eruption."],
    ["Exposure", "People, buildings and farms lie in the hazard zone."],
    ["Vulnerability", "Weak buildings and poor preparedness raise risk."],
    ["Disaster", "The hazard strikes and causes loss and damage."],
    ["Recovery", "Communities rebuild and learn to prepare better."],
  ],
  {
    centre: "Risk",
    caption: "Reducing vulnerability breaks the cycle before disaster strikes.",
  },
);

const irrigationTable = table(
  ["Scheme", "County", "Main crop"],
  [
    ["Mwea", "Kirinyaga", "Rice"],
    ["Ahero", "Kisumu", "Rice and vegetables"],
    ["Perkerra", "Baringo", "Maize and rice"],
    ["Bura", "Tana River", "Maize, beans and vegetables"],
  ],
  "Major irrigation schemes in Kenya",
);

const conservationTable = table(
  ["Problem", "Cause", "Solution"],
  [
    ["Soil erosion", "Overgrazing, poor tillage, deforestation", "Terracing, contour ploughing, cover crops"],
    ["Deforestation", "Charcoal, timber, settlement expansion", "Afforestation, fuel-efficient stoves, woodlots"],
    ["Water pollution", "Sewage, agrochemicals, factories", "Treatment, buffer zones, safe disposal"],
    ["Land degradation", "Overcultivation, mining, poor land use", "Rotation, reclamation, controlled stocking"],
  ],
  "Environmental problems and their solutions",
);

/* ------------------------------------------------------------------ */
/* Strand: Maps, Hazards and Resources                                 */
/* ------------------------------------------------------------------ */

export const geography10ExpandB: StrandSeed = {
  slug: "maps-hazards-and-resources",
  title: "Maps, Hazards and Resources",
  subStrands: [
    {
      slug: "maps-gis-and-fieldwork",
      title: "Maps, GIS and Fieldwork",
      description:
        "Extend map skills to map types and fieldwork methods, and study projections, GIS and remote sensing.",
      concepts: [
        /* -------------------------------------------------------- */
        makeConcept({
          slug: "types-of-maps-and-fieldwork",
          title: "Types of maps and fieldwork",
          summary:
            "Distinguish physical, political and thematic maps, and describe the methods geographers use to collect data in the field.",
          lesson: {
            objectives: [
              "Identify the main types of maps and their uses",
              "Explain how thematic maps present geographical data",
              "Describe the methods used in geographical fieldwork",
            ],
            explanation: [
              "Geography uses many kinds of maps, each designed for a purpose. A physical or topographic map shows the natural landscape — mountains, rivers, valleys and heights using contour lines. A political map shows boundaries of countries, counties and major towns. An economic map shows resources, industries, transport and trade. An atlas is a collection of maps bound together, often with tables and graphs.",
              "Thematic maps focus on a single theme. A climatic map shows rainfall or temperature; a population map shows where people live; a crop map shows what is grown where. Thematic maps present data in special ways — choropleth maps shade regions darker for higher values, dot maps place one dot per fixed number of people or units, and flow maps use arrows to show movement such as migration or trade.",
              "Fieldwork is the collection of data directly in the area being studied. Geographers observe and measure features such as river width and depth, soil type and vegetation. They interview residents, give questionnaires, and use instruments like thermometers, rain gauges and measuring tapes. Fieldwork produces primary data — first-hand evidence gathered for a specific study.",
              "Good fieldwork requires planning: choose a clear aim, select a suitable site and method, record data accurately in tables, then analyse and conclude. A map can show where to go, but only fieldwork reveals what is really happening on the ground — this combination of map work and fieldwork is the heart of practical geography.",
            ],
            keyFacts: [
              {
                title: "Topographic map",
                statement: "Shows landforms, rivers, relief and heights.",
              },
              {
                title: "Political map",
                statement: "Shows boundaries of countries, counties and towns.",
              },
              {
                title: "Thematic map",
                statement: "Focuses on one theme — rainfall, population, crops.",
              },
              {
                title: "Fieldwork",
                statement:
                  "Collecting data directly — observation, measurement, interviews, questionnaires.",
              },
            ],
            workedExample: {
              problem:
                "A geographer wants to show which counties of Kenya have the highest population density. Which type of map should she draw, and how could she present the data?",
              steps: [
                "Population density is a single theme, so a thematic map is needed.",
                "A choropleth map could shade each county darker for higher density, or a dot map could place one dot per 10,000 people.",
              ],
              answer:
                "A thematic map — e.g. a choropleth map shading counties by density, or a dot map with one dot per fixed number of people.",
            },
            commonMistakes: [
              "Thinking a political map shows landforms — it shows boundaries; a topographic map shows relief",
              "Confusing a thematic map (one theme) with an atlas (a book of many maps)",
              "Assuming fieldwork means only looking around — it includes measurement, interviews and questionnaires",
              "Believing maps alone answer geographical questions — fieldwork verifies what maps show",
            ],
            realLifeLink:
              "Kenya's census and county planning teams combine satellite maps with field surveys — enumerators visit every household while GIS maps guide where to send them.",
            diagrams: [mapTypesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Topographic map",
              statement:
                "A physical map showing landforms, rivers, relief and heights.",
            },
            {
              kind: "definition",
              title: "Thematic map",
              statement:
                "A map that presents one theme such as rainfall or population.",
            },
            {
              kind: "definition",
              title: "Fieldwork",
              statement:
                "Collecting data directly in the field through observation, measurement and surveys.",
            },
            {
              kind: "property",
              title: "Choropleth map",
              statement:
                "Shades regions darker to show higher values of a theme.",
            },
          ],
          questions: [
            q1(
              "geo10b-maps-01",
              "foundation",
              "Which type of map shows landforms, rivers, valleys and heights?",
              mcq(
                [
                  "Political map",
                  "Topographic (physical) map",
                  "Economic map",
                  "Dot map",
                ],
                1,
              ),
              "Topographic (physical) map",
              ["Topographic maps show the physical landscape."],
            ),
            q1(
              "geo10b-maps-02",
              "foundation",
              "A map that shows the boundaries of countries, counties and major towns is called a:",
              mcq(
                ["Thematic map", "Political map", "Relief map", "Flow map"],
                1,
              ),
              "Political map",
              ["Political maps show boundaries and places."],
            ),
            q1(
              "geo10b-maps-03",
              "foundation",
              "A map showing rainfall across Kenya is an example of a:",
              mcq(
                ["Political map", "Topographic map", "Thematic map", "Atlas"],
                2,
              ),
              "Thematic map",
              ["Thematic maps focus on one theme, here rainfall."],
            ),
            q1(
              "geo10b-maps-04",
              "foundation",
              "An atlas is best described as:",
              mcq(
                [
                  "A single very large map",
                  "A collection of maps bound together",
                  "A type of compass",
                  "A measuring instrument",
                ],
                1,
              ),
              "A collection of maps bound together",
              ["An atlas is a book of maps."],
            ),
            q1(
              "geo10b-maps-05",
              "foundation",
              "In a choropleth map, higher values of a theme are shown by:",
              mcq(
                [
                  "Bigger dots",
                  "Darker shading of regions",
                  "More arrows",
                  "Thicker contour lines",
                ],
                1,
              ),
              "Darker shading of regions",
              ["Choropleth maps shade areas by value."],
            ),
            q1(
              "geo10b-maps-06",
              "foundation",
              "In a dot map of population, each dot usually represents:",
              mcq(
                [
                  "One single person",
                  "A fixed number of people, such as 1,000",
                  "One village",
                  "One county",
                ],
                1,
              ),
              "A fixed number of people, such as 1,000",
              ["Dots stand for a set quantity, not one person."],
            ),
            q1(
              "geo10b-maps-07",
              "foundation",
              "Fieldwork in geography means:",
              mcq(
                [
                  "Drawing maps at home",
                  "Collecting data directly in the area being studied",
                  "Reading textbooks",
                  "Watching videos",
                ],
                1,
              ),
              "Collecting data directly in the area being studied",
              ["Fieldwork is first-hand data collection."],
            ),
            q1(
              "geo10b-maps-08",
              "foundation",
              "Which of the following is NOT a method of collecting primary data during fieldwork?",
              mcq(
                ["Observation", "Interviewing residents", "Using a rain gauge", "Guessing"],
                3,
              ),
              "Guessing",
              ["Guessing is not a valid data collection method."],
            ),
            q1(
              "geo10b-maps-09",
              "foundation",
              "Name two methods geographers use to collect data during fieldwork.",
              text([
                "observation and measurement; interviews and questionnaires",
                "observing, measuring, interviewing, using questionnaires",
                "field observation and taking measurements",
              ]),
              "e.g. observation and measurement, or interviews and questionnaires",
              ["Any two valid fieldwork methods."],
            ),
            q1(
              "geo10b-maps-10",
              "foundation",
              "Study the table. Which of the following completes the cell marked ??",
              mcq(
                [
                  "Shows country boundaries and towns",
                  "Shows rainfall or population for the whole country",
                  "Shows heights and rivers",
                  "Shows industries and trade routes",
                ],
                1,
              ),
              "Shows rainfall or population for the whole country",
              ["Thematic maps show one theme across regions."],
              table(
                ["Map type", "Main use"],
                [
                  ["Political", "Shows country boundaries and towns"],
                  ["Thematic", "?"],
                  ["Topographic", "Shows heights and rivers"],
                ],
              ),
            ),
            q1(
              "geo10b-maps-11",
              "standard",
              "Explain the difference between a topographic map and a thematic map.",
              text([
                "a topographic map shows the physical landscape — landforms, rivers and heights; a thematic map presents one specific theme such as rainfall or population",
                "topographic = physical features; thematic = one theme like rainfall or population",
              ]),
              "Topographic shows landforms; thematic shows one theme",
              ["Contrast the two map types clearly."],
            ),
            q1(
              "geo10b-maps-12",
              "standard",
              "Why do thematic maps of population density usually shade regions with different colours or shades?",
              text([
                "shading lets the reader compare values at a glance — darker shades show higher density and lighter shades show lower density",
                "different shades make differences in density easy to see and compare",
              ]),
              "Shading makes it easy to compare values across regions",
              ["Visual contrast communicates the data."],
            ),
            q1(
              "geo10b-maps-13",
              "standard",
              "State two advantages of using an atlas in geography.",
              text([
                "it contains many maps of different regions and scales; it saves carrying many separate maps",
                "variety of maps in one book; convenient and organised reference",
              ]),
              "e.g. many maps in one place and easy reference",
              ["Any two valid advantages."],
            ),
            q1(
              "geo10b-maps-14",
              "standard",
              "Explain why fieldwork is important in geography.",
              text([
                "fieldwork collects first-hand primary data that maps alone cannot provide, such as soil conditions, river measurements and people's views; it makes conclusions accurate and evidence-based",
                "it gathers real, first-hand data that verifies what maps show and gives accurate evidence",
              ]),
              "Fieldwork provides first-hand evidence that makes conclusions accurate",
              ["Fieldwork grounds geography in real data."],
            ),
            q1(
              "geo10b-maps-15",
              "standard",
              "Give one example of primary data and one of secondary data used in geography.",
              text([
                "primary: own rainfall readings or a field survey; secondary: census reports or published climate records",
                "primary = data collected first-hand; secondary = already published data",
              ]),
              "e.g. own survey (primary) and census report (secondary)",
              ["One of each data type."],
            ),
            q1(
              "geo10b-maps-16",
              "standard",
              "On a dot map, one dot represents 5,000 people and a town has 8 dots. How many people live in the town?",
              num(40000),
              "40,000 people",
              ["8 × 5,000 = 40,000", "Multiply dots by the value per dot."],
            ),
            bq({
              key: "geo10b-maps-17",
              difficulty: "standard",
              prompt:
                "State three features of a well-designed questionnaire used in geographical fieldwork.",
              answer: text([
                "clear and simple questions; relevant to the aim; includes a mix of closed and open questions; avoids leading questions",
                "simple wording, relevant questions, closed and open types, no leading questions",
              ]),
              finalAnswer:
                "e.g. clear simple questions, relevant to the aim, mix of closed and open questions",
              steps: [
                [
                  "Give a correct feature.",
                  "Clarity, relevance, question types or neutrality.",
                  "A1",
                ],
                [
                  "Give a second correct feature.",
                  "Another valid questionnaire feature.",
                  "A1",
                ],
                [
                  "Give a third correct feature.",
                  "Another valid questionnaire feature.",
                  "A1",
                ],
              ],
              notes: ["Accept any three valid features."],
            }),
            q1(
              "geo10b-maps-18",
              "standard",
              "Explain why different maps in an atlas are drawn at different scales.",
              text([
                "small-scale maps show large regions like the whole world; large-scale maps show small areas like a town in detail — the scale is chosen to suit the area and purpose",
                "scale depends on area shown — world maps need small scale, town maps need large scale",
              ]),
              "Scale matches the area shown and the map's purpose",
              ["Large areas need small scale; small areas need large scale."],
            ),
            q1(
              "geo10b-maps-19",
              "standard",
              "Describe how a geographer would use field observation to study soil erosion on a farm.",
              text([
                "visit the farm and measure or record signs of erosion — rills, gullies, exposed roots and bare patches; compare with a stable area; record findings in a table",
                "observe and measure erosion features like gullies and bare soil, then record the data",
              ]),
              "Observe and record erosion signs such as gullies and bare patches",
              ["Observation plus recording is the method."],
            ),
            q1(
              "geo10b-maps-20",
              "advanced",
              "Evaluate the usefulness of maps compared with fieldwork for solving a local problem such as where to site a new borehole.",
              text([
                "maps show the wider context — geology, drainage and settlement — quickly, but fieldwork verifies water availability, soil and actual conditions at each site; the best answer combines both",
                "maps give regional overview; fieldwork confirms local conditions — use both together",
              ]),
              "Maps give the regional picture; fieldwork confirms local conditions — both are needed",
              [
                "Weigh strengths of each method.",
                "Conclude that combining them is best.",
              ],
            ),
            q1(
              "geo10b-maps-21",
              "advanced",
              "Discuss why the choice of symbols and class intervals is important when drawing a thematic map.",
              text([
                "symbols must be clear, consistent and explained in the legend, or readers misread the map; class intervals decide how values are grouped — poorly chosen intervals can hide differences or exaggerate them",
                "clear symbols prevent misreading; good intervals show true differences without distortion",
              ]),
              "Clear symbols and sensible class intervals make the data honest and readable",
              ["Both design choices affect accuracy of interpretation."],
            ),
            q1(
              "geo10b-maps-22",
              "advanced",
              "'A political map is of little use to a farmer deciding where to plant.' Discuss this statement.",
              text([
                "a political map shows boundaries and towns, not soil, rainfall or relief that a farmer needs; the farmer needs a topographic or thematic map of soils and climate — the statement is largely correct",
                "farmers need physical data like soil and rainfall, which political maps do not show",
              ]),
              "The statement is largely correct — farmers need physical/thematic maps, not boundary maps",
              ["Match map type to user needs."],
            ),
            bq({
              key: "geo10b-maps-23",
              difficulty: "advanced",
              prompt:
                "Outline the steps a geographer should follow when carrying out a fieldwork investigation into river pollution in a local river.",
              answer: text([
                "decide the aim; select the study site and sampling points; collect water samples and record observations; test the samples in a laboratory; record results in tables; analyse and conclude",
                "aim, site selection, data collection, recording, analysis, conclusion",
              ]),
              finalAnswer:
                "e.g. set aim → choose site → collect samples and data → record → analyse → conclude",
              steps: [
                [
                  "Plan: aim, site and methods.",
                  "Clear aim and suitable sampling design.",
                  "M1",
                ],
                [
                  "Collect and record data accurately.",
                  "Samples, measurements and careful recording.",
                  "A1",
                ],
                [
                  "Analyse and conclude.",
                  "Interpret results and state findings.",
                  "A1",
                ],
              ],
              notes: ["Accept any logical fieldwork sequence."],
            }),
          ],
        }),
        /* -------------------------------------------------------- */
        makeConcept({
          slug: "projections-gis-and-remote-sensing",
          title: "Map projections, GIS and remote sensing",
          summary:
            "Explain how curved Earth is flattened into maps, and how GIS and remote sensing gather and analyse geographical data.",
          lesson: {
            objectives: [
              "Explain what a map projection is and why distortions occur",
              "Compare the Mercator and conic projections",
              "Describe GIS and remote sensing and their uses in Kenya",
            ],
            explanation: [
              "The Earth is a sphere, but maps are flat — so every flat map distorts the curved surface somehow. A map projection is a mathematical method for representing the Earth's surface on a flat sheet. No projection can show shape, area, distance and direction perfectly at once; each sacrifices one property to preserve others. For example, the Mercator projection preserves direction and shape, which makes it excellent for navigation, but it hugely enlarges areas near the poles — Greenland looks as big as Africa when it is really much smaller.",
              "Different projections suit different purposes. The conic (or conical) projection wraps a cone around the Earth and preserves area well, so it is often used for countries in mid-latitudes like Kenya. Cylindrical projections wrap a cylinder around the globe. Equal-area projections keep sizes correct but distort shapes. Choosing the right projection depends on the map's purpose — navigation, measuring area, or showing the whole world.",
              "A Geographic Information System (GIS) is a computer tool that stores, layers and analyses geographical data — roads, rivers, boundaries, land use, rainfall. By overlaying layers, a GIS can answer questions like 'which villages lack access to clean water?' or 'where is flood risk highest?' Kenyan county governments use GIS to plan schools, boreholes and roads.",
              "Remote sensing collects information about the Earth from a distance — satellites and aircraft take photographs and measure reflected energy without touching the ground. In Kenya, remote sensing monitors drought in ASALs, tracks deforestation, maps floods and crop health, and supports disaster response. It provides up-to-date data over large areas where ground surveys would be slow and expensive.",
            ],
            keyFacts: [
              {
                title: "Map projection",
                statement:
                  "A method of representing the curved Earth on a flat map; all projections distort something.",
              },
              {
                title: "Mercator",
                statement:
                  "Preserves direction and shape; enlarges areas near the poles.",
              },
              {
                title: "GIS",
                statement:
                  "Layers and analyses geographical data for planning and decision making.",
              },
              {
                title: "Remote sensing",
                statement:
                  "Collects data about Earth from satellites or aircraft without contact.",
              },
            ],
            workedExample: {
              problem:
                "Why does the Mercator projection make Greenland appear similar in size to Africa when Africa is actually about fourteen times larger?",
              steps: [
                "Mercator preserves direction and shape but distorts area, especially near the poles.",
                "Greenland is far north, so it is stretched enormously; Africa lies near the equator and is less distorted.",
              ],
              answer:
                "Mercator's area distortion near the poles makes Greenland look far bigger than it really is.",
            },
            commonMistakes: [
              "Thinking a flat map can show the whole Earth perfectly — all projections distort",
              "Confusing GIS (an analysis system) with remote sensing (data collection)",
              "Believing Mercator is 'wrong' — it is excellent for navigation; it just distorts area",
              "Forgetting that remote sensing works without physically visiting the area",
            ],
            realLifeLink:
              "Kenya's drought monitoring uses satellite remote sensing to track vegetation health in the north, while the census and county GIS teams overlay population, roads and water data to plan services.",
            diagrams: [gisFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Map projection",
              statement:
                "A method of representing the curved Earth on a flat map, always with some distortion.",
            },
            {
              kind: "property",
              title: "Mercator projection",
              statement:
                "Preserves direction and shape; distorts area near the poles.",
            },
            {
              kind: "definition",
              title: "GIS",
              statement:
                "A system that stores, layers and analyses spatial data for decisions.",
            },
            {
              kind: "definition",
              title: "Remote sensing",
              statement:
                "Gathering information about the Earth from satellites or aircraft.",
            },
          ],
          questions: [
            q1(
              "geo10b-proj-01",
              "foundation",
              "A map projection is:",
              mcq(
                [
                  "A type of compass rose",
                  "A method of representing the curved Earth on a flat map",
                  "A way of drawing contours",
                  "A satellite photograph",
                ],
                1,
              ),
              "A method of representing the curved Earth on a flat map",
              ["Projections flatten the globe."],
            ),
            q1(
              "geo10b-proj-02",
              "foundation",
              "Which projection is best known for preserving direction and shape, making it popular for navigation?",
              mcq(
                ["Conic projection", "Mercator projection", "Equal-area projection", "Topographic projection"],
                1,
              ),
              "Mercator projection",
              ["Mercator preserves angles for navigation."],
            ),
            q1(
              "geo10b-proj-03",
              "foundation",
              "The conic projection is often used for mapping:",
              mcq(
                [
                  "The whole world only",
                  "Countries in mid-latitudes such as Kenya",
                  "Only the poles",
                  "Only oceans",
                ],
                1,
              ),
              "Countries in mid-latitudes such as Kenya",
              ["Conic suits mid-latitude countries."],
            ),
            q1(
              "geo10b-proj-04",
              "foundation",
              "In map projections, 'distortion' refers to:",
              mcq(
                [
                  "Making the map look messy",
                  "Errors in shape, area, distance or direction introduced when flattening the globe",
                  "Changing the colours",
                  "Removing the legend",
                ],
                1,
              ),
              "Errors in shape, area, distance or direction introduced when flattening the globe",
              ["Distortion is the unavoidable error of flattening."],
            ),
            q1(
              "geo10b-proj-05",
              "foundation",
              "GIS stands for:",
              mcq(
                [
                  "Global Information System",
                  "Geographic Information System",
                  "General Image Survey",
                  "Ground Investigation Service",
                ],
                1,
              ),
              "Geographic Information System",
              ["GIS = Geographic Information System."],
            ),
            q1(
              "geo10b-proj-06",
              "foundation",
              "In a GIS, geographical data such as roads, rivers and boundaries are stored as:",
              mcq(
                ["One single picture", "Separate layers", "Paper files only", "A book"],
                1,
              ),
              "Separate layers",
              ["GIS organises data into layers."],
            ),
            q1(
              "geo10b-proj-07",
              "foundation",
              "Remote sensing collects information about the Earth using:",
              mcq(
                [
                  "Geologists digging holes",
                  "Satellites and aircraft measuring energy reflected from the surface",
                  "Questionnaires only",
                  "Maps drawn by hand",
                ],
                1,
              ),
              "Satellites and aircraft measuring energy reflected from the surface",
              ["Remote sensing is contactless data collection."],
            ),
            q1(
              "geo10b-proj-08",
              "foundation",
              "Which of the following is an application of remote sensing in Kenya?",
              mcq(
                [
                  "Building roads",
                  "Monitoring drought and vegetation health in ASALs",
                  "Teaching geography",
                  "Selling maps in bookshops",
                ],
                1,
              ),
              "Monitoring drought and vegetation health in ASALs",
              ["Satellites track vegetation and drought."],
            ),
            q1(
              "geo10b-proj-09",
              "foundation",
              "Name two uses of GIS in Kenya.",
              text([
                "planning schools, boreholes and roads; monitoring land use and disasters",
                "siting services, flood and hazard mapping, resource management",
                "county planning, election mapping, drought monitoring",
              ]),
              "e.g. planning service locations and monitoring hazards",
              ["Any two valid GIS uses."],
            ),
            q1(
              "geo10b-proj-10",
              "foundation",
              "Why can no flat map show the whole Earth perfectly?",
              mcq(
                [
                  "Maps are too small",
                  "The Earth is curved while a map is flat, so some distortion is unavoidable",
                  "Printers are not accurate",
                  "The Earth changes shape daily",
                ],
                1,
              ),
              "The Earth is curved while a map is flat, so some distortion is unavoidable",
              ["Sphere to flat always distorts."],
            ),
            q1(
              "geo10b-proj-11",
              "standard",
              "Explain why all map projections involve some distortion.",
              text([
                "the Earth is a sphere with no edges, but a map is a flat rectangle; flattening a curved surface inevitably stretches, tears or compresses some parts, so no projection can preserve shape, area, distance and direction perfectly",
                "a curved surface cannot be flattened without stretching or tearing something",
              ]),
              "Flattening a curved Earth inevitably distorts some property",
              ["Geometric reason required."],
            ),
            q1(
              "geo10b-proj-12",
              "standard",
              "Compare the Mercator and conic projections in terms of what they preserve and where they are used.",
              text([
                "Mercator preserves direction and shape and is used for navigation; the conic preserves area better and suits mid-latitude countries like Kenya",
                "Mercator for navigation/shape; conic for area/mid-latitudes",
              ]),
              "Mercator = direction/shape for navigation; conic = area for mid-latitude maps",
              ["Compare preserved properties and uses."],
            ),
            q1(
              "geo10b-proj-13",
              "standard",
              "Explain what a GIS does with geographical data.",
              text([
                "it stores data as layers — such as roads, rivers, boundaries and rainfall — then overlays and analyses them to reveal patterns and support decisions like siting a borehole or predicting flood risk",
                "stores spatial data in layers and analyses them to answer questions and guide decisions",
              ]),
              "GIS stores data in layers and analyses them for decisions",
              ["Layers plus analysis is the key idea."],
            ),
            q1(
              "geo10b-proj-14",
              "standard",
              "How does remote sensing help Kenya monitor drought in ASALs?",
              text([
                "satellites measure the greenness and health of vegetation regularly over large areas; when vegetation declines, geographers can identify drought-affected zones early without visiting every location",
                "satellite images track vegetation health across wide areas to detect drought early",
              ]),
              "Satellites track vegetation health to detect drought early",
              ["Link remote sensing to drought monitoring."],
            ),
            q1(
              "geo10b-proj-15",
              "standard",
              "State two benefits of using satellite imagery in agriculture.",
              text([
                "it shows crop health and stress over large areas; it helps estimate yields and detect disease or drought early",
                "crop monitoring, yield estimation, early detection of pests or drought",
              ]),
              "e.g. monitoring crop health and estimating yields",
              ["Any two valid benefits."],
            ),
            q1(
              "geo10b-proj-16",
              "standard",
              "Explain why the choice of projection matters when drawing a map of Kenya compared with a world map.",
              text([
                "Kenya lies in mid-latitudes, so an equal-area or conic projection keeps its shape and size accurate; a world map must cover all latitudes, so it accepts more distortion — the purpose decides the projection",
                "mid-latitude Kenya suits area-preserving projections; world maps accept more distortion",
              ]),
              "Projection choice depends on location and purpose",
              ["Match projection to map purpose."],
            ),
            bq({
              key: "geo10b-proj-17",
              difficulty: "standard",
              prompt:
                "Describe the steps a county government would follow to use GIS when deciding where to site a new borehole.",
              answer: text([
                "collect layers — geology, rainfall, population, existing boreholes, roads; overlay them to find areas with water potential, people nearby and no existing borehole; analyse and choose the best site; mark it on the map for drilling",
                "gather data layers, overlay and analyse, select best site, mark for drilling",
              ]),
              finalAnswer:
                "e.g. collect layers → overlay and analyse → choose best site → drill",
              steps: [
                [
                  "Collect relevant GIS layers.",
                  "Geology, population, water, existing facilities.",
                  "M1",
                ],
                [
                  "Overlay and analyse the layers.",
                  "Find suitable locations by combining data.",
                  "A1",
                ],
                [
                  "Select and mark the site.",
                  "Choose the best location for the borehole.",
                  "A1",
                ],
              ],
              notes: ["Accept any logical GIS siting sequence."],
            }),
            q1(
              "geo10b-proj-18",
              "standard",
              "What is the difference between remotely sensed data and ground-collected primary data?",
              text([
                "remote sensing gathers data from satellites or aircraft without touching the ground; ground data is collected first-hand by people on site through measurement, observation or surveys",
                "remote sensing = contactless satellite data; ground data = first-hand field collection",
              ]),
              "Remote sensing is contactless; ground data is collected by people on site",
              ["Contrast the two sources clearly."],
            ),
            q1(
              "geo10b-proj-19",
              "standard",
              "Explain how GIS helps county governments plan development.",
              text([
                "GIS combines population, settlement, resources and infrastructure layers to show where services are needed and where they already exist, so schools, clinics and roads can be sited efficiently",
                "GIS maps population and resources to site services where they are most needed",
              ]),
              "GIS maps need and resources so services are sited efficiently",
              ["Planning application required."],
            ),
            q1(
              "geo10b-proj-20",
              "advanced",
              "Discuss the limitations of the Mercator projection for a geographer studying Africa's true sizes.",
              text([
                "Mercator preserves direction and shape but distorts area increasingly toward the poles; Africa near the equator is shown smaller than it really is relative to northern lands, so area comparisons using Mercator are misleading",
                "area distortion, worst near poles, makes size comparisons on Mercator unreliable",
              ]),
              "Mercator's area distortion misleads size comparisons, especially for equatorial regions",
              ["Identify distortion and its consequence."],
            ),
            q1(
              "geo10b-proj-21",
              "advanced",
              "Evaluate the use of remote sensing versus ground surveys for mapping land use in a county.",
              text([
                "remote sensing covers large areas quickly and repeatedly at low cost, ideal for regional land-use maps; ground surveys give accurate detail and ground truth but are slow and expensive — a combination is strongest",
                "remote sensing is fast and wide; ground surveys are accurate but slow — combine them",
              ]),
              "Remote sensing is fast and wide; ground surveys are detailed but slow — best combined",
              ["Weigh both methods fairly."],
            ),
            q1(
              "geo10b-proj-22",
              "advanced",
              "Discuss how GIS can support disaster management in Kenya, using earthquakes or floods as an example.",
              text([
                "GIS maps hazard zones, population density, roads and buildings to show who is at risk and where help is needed; during a disaster it guides rescue and relief, and afterwards it supports reconstruction planning",
                "GIS maps risk zones and guides rescue, relief and reconstruction",
              ]),
              "GIS maps risk and guides disaster response and recovery",
              ["Hazard mapping plus response uses required."],
            ),
            bq({
              key: "geo10b-proj-23",
              difficulty: "advanced",
              prompt:
                "Design a short GIS project for a Kenyan county: state the objective, two data layers you would use, and the expected output.",
              answer: text([
                "objective: e.g. identify villages lacking health facilities; layers: settlement locations and health facility locations (plus roads/population); output: a map showing underserved areas for planning",
                "clear objective; two relevant layers; a mapped output for decision making",
              ]),
              finalAnswer:
                "e.g. objective to site services; layers like population and facilities; output a planning map",
              steps: [
                [
                  "State a clear objective.",
                  "A specific question the GIS will answer.",
                  "A1",
                ],
                [
                  "Name two appropriate layers.",
                  "Relevant spatial data such as population and facilities.",
                  "A1",
                ],
                [
                  "Describe the output.",
                  "A map or analysis supporting a decision.",
                  "A1",
                ],
              ],
              notes: ["Any sensible county-level GIS project is acceptable."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "earthquakes-and-natural-hazards",
      title: "Earthquakes and Natural Hazards",
      description:
        "Study earthquakes — their causes, waves, measurement and effects — and how societies manage natural hazards.",
      concepts: [
        /* -------------------------------------------------------- */
        makeConcept({
          slug: "earthquakes-causes-waves-and-effects",
          title: "Earthquakes: causes, waves and effects",
          summary:
            "Explain how earthquakes occur, describe seismic waves and scales, and discuss their effects.",
          lesson: {
            objectives: [
              "Explain the causes of earthquakes",
              "Describe seismic waves and how earthquakes are measured",
              "Discuss the effects of earthquakes",
            ],
            explanation: [
              "Earthquakes are sudden vibrations of the Earth's crust caused by the sudden release of built-up stress. The Earth's crust is broken into plates that move slowly; where they meet, rocks are locked together and stress accumulates. When the stress exceeds the strength of the rocks, they break or slip suddenly along a fault — a fracture in the crust — releasing energy as seismic waves. This is called elastic rebound.",
              "Every earthquake has a focus — the point underground where it originates — and an epicentre — the point on the surface directly above the focus. Seismic waves radiate from the focus in three groups. P-waves (primary) are compressional and fastest, travelling through solids and liquids. S-waves (secondary) are shear waves, slower, and cannot pass through liquids. Surface waves (Love and Rayleigh) travel along the surface and, although slowest, cause most of the shaking damage.",
              "Earthquakes are measured in two ways. The Richter scale measures magnitude — the energy released at the focus, a single number for the whole event. The Mercalli scale measures intensity — the observed effects and damage at different places, which varies with distance from the epicentre. A magnitude 7 earthquake is far more powerful than magnitude 5 because each whole-number step releases about thirty-two times more energy.",
              "Earthquake effects include building collapse, ground shaking, landslides, tsunamis in coastal areas, fires from broken gas lines, and liquefaction where water-saturated soil temporarily behaves like a liquid. Kenya's Rift Valley experiences earthquakes because it lies on active plate boundaries where the African plate is splitting — towns like Nakuru and Naivasha have recorded damaging quakes. Preparedness — strong buildings, early warning and drills — greatly reduces loss of life.",
            ],
            keyFacts: [
              {
                title: "Focus",
                statement:
                  "The underground point where an earthquake originates.",
              },
              {
                title: "Epicentre",
                statement:
                  "The surface point directly above the focus.",
              },
              {
                title: "P-waves",
                statement:
                  "Fastest compressional waves; pass through solids and liquids.",
              },
              {
                title: "Richter vs Mercalli",
                statement:
                  "Richter measures energy (magnitude); Mercalli measures observed effects (intensity).",
              },
            ],
            workedExample: {
              problem:
                "An earthquake is recorded with its epicentre 20 km from a town. Explain where the earthquake actually started underground and why the town felt strong shaking.",
              steps: [
                "The earthquake started at the focus, directly below the epicentre.",
                "Seismic waves travel outward from the focus; the town lies within the zone of strong surface-wave shaking.",
              ],
              answer:
                "It began at the focus below the epicentre; waves radiated outward and shook the town strongly.",
            },
            commonMistakes: [
              "Confusing focus (underground origin) with epicentre (surface point above it)",
              "Thinking P-waves are the most damaging — surface waves cause most damage",
              "Believing S-waves pass through liquid — they cannot; that is how we know the outer core is liquid",
              "Confusing magnitude (energy) with intensity (local effects)",
            ],
            realLifeLink:
              "Kenya's Rift Valley is one of Africa's most earthquake-prone regions — the same tectonic splitting that formed the valley and its lakes continues to release energy along faults near Nakuru and Baringo.",
            diagrams: [waveTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Earthquake",
              statement:
                "A sudden release of energy along a fault, producing seismic waves.",
            },
            {
              kind: "property",
              title: "Focus and epicentre",
              statement:
                "Focus = underground origin; epicentre = surface point above it.",
            },
            {
              kind: "property",
              title: "Seismic waves",
              statement:
                "P-waves fastest through all; S-waves through solids only; surface waves most damaging.",
            },
            {
              kind: "definition",
              title: "Magnitude vs intensity",
              statement:
                "Magnitude = energy released (Richter); intensity = local effects (Mercalli).",
            },
          ],
          questions: [
            q1(
              "geo10b-quake-01",
              "foundation",
              "Earthquakes are mainly caused by:",
              mcq(
                [
                  "Heavy rainfall",
                  "Sudden movement along faults as tectonic stress is released",
                  "Volcanic ash falling",
                  "Strong winds",
                ],
                1,
              ),
              "Sudden movement along faults as tectonic stress is released",
              ["Fault slip releases stored energy."],
            ),
            q1(
              "geo10b-quake-02",
              "foundation",
              "The point underground where an earthquake originates is called the:",
              mcq(
                ["Epicentre", "Focus (hypocentre)", "Crater", "Fault line"],
                1,
              ),
              "Focus (hypocentre)",
              ["Focus is underground; epicentre is above it."],
            ),
            q1(
              "geo10b-quake-03",
              "foundation",
              "The point on the Earth's surface directly above the focus is the:",
              mcq(["Focus", "Epicentre", "Hypocentre", "Seismic gap"], 1),
              "Epicentre",
              ["Epicentre is the surface point above the focus."],
            ),
            q1(
              "geo10b-quake-04",
              "foundation",
              "P-waves are also called:",
              mcq(
                ["Shear waves", "Primary compressional waves", "Surface waves", "Love waves"],
                1,
              ),
              "Primary compressional waves",
              ["P = primary, compressional, fastest."],
            ),
            q1(
              "geo10b-quake-05",
              "foundation",
              "S-waves cannot travel through:",
              mcq(["Solid rock", "Liquids", "The crust", "Mountains"], 1),
              "Liquids",
              ["S-waves need a rigid medium."],
            ),
            q1(
              "geo10b-quake-06",
              "foundation",
              "The Richter scale measures:",
              mcq(
                [
                  "The depth of the focus",
                  "The magnitude — energy released by the earthquake",
                  "The number of aftershocks",
                  "The temperature of lava",
                ],
                1,
              ),
              "The magnitude — energy released by the earthquake",
              ["Richter = magnitude/energy."],
            ),
            q1(
              "geo10b-quake-07",
              "foundation",
              "The Mercalli scale measures:",
              mcq(
                [
                  "Energy released at the focus",
                  "The intensity — observed effects and damage",
                  "The speed of seismic waves",
                  "The number of faults",
                ],
                1,
              ),
              "The intensity — observed effects and damage",
              ["Mercalli = intensity/effects."],
            ),
            q1(
              "geo10b-quake-08",
              "foundation",
              "A fault is best described as:",
              mcq(
                [
                  "A type of volcano",
                  "A fracture in the Earth's crust along which blocks of rock move",
                  "A river valley",
                  "A measure of rainfall",
                ],
                1,
              ),
              "A fracture in the Earth's crust along which blocks of rock move",
              ["Faults are crustal fractures."],
            ),
            q1(
              "geo10b-quake-09",
              "foundation",
              "Name two effects of earthquakes.",
              text([
                "building collapse and landslides; fires and liquefaction; tsunamis in coastal areas",
                "destruction of buildings, loss of life, landslides, fires",
              ]),
              "e.g. building collapse and landslides",
              ["Any two valid effects."],
            ),
            q1(
              "geo10b-quake-10",
              "foundation",
              "Study the table. Which of the following completes the cell marked ??",
              mcq(
                [
                  "Travel through solids and liquids; fastest",
                  "Travel through solids only; slower than P-waves",
                  "Cause the most surface damage",
                  "Are electromagnetic waves",
                ],
                1,
              ),
              "Travel through solids only; slower than P-waves",
              ["S-waves are shear waves through solids only."],
              table(
                ["Seismic wave", "Key feature"],
                [
                  ["P-waves", "Fastest; pass through solids and liquids"],
                  ["S-waves", "?"],
                  ["Surface waves", "Slowest; most damaging"],
                ],
              ),
            ),
            q1(
              "geo10b-quake-11",
              "standard",
              "Explain the difference between the focus and the epicentre of an earthquake.",
              text([
                "the focus is the point underground where the earthquake originates; the epicentre is the point on the surface directly above the focus",
                "focus = underground origin; epicentre = surface point above it",
              ]),
              "Focus is underground; epicentre is directly above it on the surface",
              ["Contrast the two points clearly."],
            ),
            q1(
              "geo10b-quake-12",
              "standard",
              "Distinguish between P-waves, S-waves and surface waves.",
              text([
                "P-waves are primary compressional waves, fastest, through solids and liquids; S-waves are secondary shear waves, through solids only; surface waves travel along the surface, are slowest and cause most damage",
                "P = fast compressional all media; S = shear solids only; surface = slowest, most damaging",
              ]),
              "P fast/compressional, S shear/solids only, surface waves most damaging",
              ["Cover all three wave types."],
            ),
            q1(
              "geo10b-quake-13",
              "standard",
              "Why can S-waves not travel through the Earth's liquid outer core?",
              text([
                "S-waves are shear waves that need a rigid medium to transmit; liquids cannot resist shear, so S-waves are blocked — this is how scientists know the outer core is liquid",
                "shear waves need rigid material; liquids cannot carry them",
              ]),
              "S-waves need rigid material; liquids cannot transmit shear",
              ["Link wave behaviour to Earth's structure."],
            ),
            q1(
              "geo10b-quake-14",
              "standard",
              "Distinguish between earthquake magnitude and intensity.",
              text([
                "magnitude is the total energy released, measured once on the Richter scale; intensity is the observed shaking and damage at different places, measured on the Mercalli scale",
                "magnitude = energy released (one value); intensity = local effects (varies by place)",
              ]),
              "Magnitude = energy; intensity = local observed effects",
              ["One value vs varying local effects."],
            ),
            q1(
              "geo10b-quake-15",
              "standard",
              "Besides plate boundary movement, name two other causes of earthquakes.",
              text([
                "volcanic activity stressing the crust; mining and dam filling adding weight; underground nuclear tests; landslides",
                "volcanic activity, mining, dam construction, landslides",
              ]),
              "e.g. volcanic activity and mining or dam construction",
              ["Any two valid causes."],
            ),
            q1(
              "geo10b-quake-16",
              "standard",
              "How does a seismograph record an earthquake?",
              text([
                "it has a sensitive pendulum or sensor that detects ground vibrations and draws the motion on a drum or digital record, showing the arrival times and sizes of P, S and surface waves",
                "a sensor detects ground shaking and records wave arrival times on a seismogram",
              ]),
              "A sensor records ground vibrations and wave arrivals",
              ["Detection plus recording is the key."],
            ),
            bq({
              key: "geo10b-quake-17",
              difficulty: "standard",
              prompt:
                "Compare the Richter and Mercalli scales used to describe earthquakes.",
              answer: text([
                "Richter measures magnitude — the energy released, a single number; Mercalli measures intensity — the observed effects at different places, giving several values; a quake has one Richter value but many Mercalli values",
                "Richter = one magnitude figure (energy); Mercalli = intensity varying by location (effects)",
              ]),
              finalAnswer:
                "Richter = single magnitude/energy value; Mercalli = intensity/effects varying by place",
              steps: [
                [
                  "State what the Richter scale measures.",
                  "Magnitude — energy released, one value.",
                  "M1",
                ],
                [
                  "State what the Mercalli scale measures.",
                  "Intensity — local effects, varies by place.",
                  "A1",
                ],
              ],
              notes: ["The contrast between one value and varying values is essential."],
            }),
            q1(
              "geo10b-quake-18",
              "standard",
              "Explain why Kenya's Rift Valley experiences frequent earthquakes.",
              text([
                "the Rift Valley lies where the African plate is splitting apart at a divergent boundary; as the crust stretches and faults form, stress builds and is released as earthquakes",
                "active plate splitting builds stress along faults that releases as earthquakes",
              ]),
              "Plate divergence builds stress along Rift Valley faults",
              ["Link tectonics to Kenyan earthquakes."],
            ),
            q1(
              "geo10b-quake-19",
              "standard",
              "Explain how building design reduces damage during an earthquake.",
              text([
                "earthquake-resistant buildings use reinforced concrete, flexible joints and deep foundations that absorb shaking instead of collapsing; following building codes saves lives",
                "flexible, reinforced structures that absorb shaking rather than collapse",
              ]),
              "Flexible reinforced structures absorb shaking",
              ["Structural strength plus flexibility."],
            ),
            q1(
              "geo10b-quake-20",
              "advanced",
              "Discuss why scientists find it difficult to predict exactly when and where an earthquake will occur.",
              text([
                "stress builds underground invisibly and faults behave irregularly; small foreshocks are not reliable warnings, and the precise timing of rupture cannot be forecast — scientists can only identify risk zones and probabilities",
                "underground stress is invisible and fault behaviour is irregular; only risk zones can be identified",
              ]),
              "Fault stress is invisible and irregular; only risk probabilities can be estimated",
              ["Explain unpredictability honestly."],
            ),
            q1(
              "geo10b-quake-21",
              "advanced",
              "Analyse the relationship between plate boundaries and the global distribution of earthquakes.",
              text([
                "most earthquakes occur along plate boundaries — convergent zones where plates collide and subduct, divergent zones where they pull apart, and transform zones where they slide; the Ring of Fire marks these boundaries",
                "earthquakes cluster at plate boundaries where plates collide, separate or slide",
              ]),
              "Earthquakes concentrate along convergent, divergent and transform boundaries",
              ["Boundary types plus distribution required."],
            ),
            q1(
              "geo10b-quake-22",
              "advanced",
              "Evaluate Kenya's level of preparedness for earthquakes, considering its Rift Valley location.",
              text([
                "Kenya faces real risk in the Rift Valley but has limited seismic monitoring, older buildings in towns like Nakuru and weak public awareness; investment in building codes, early warning and drills is needed",
                "real risk exists but monitoring, building standards and awareness are limited",
              ]),
              "Risk is real but preparedness lags — monitoring, codes and drills needed",
              ["Balanced evaluation required."],
            ),
            bq({
              key: "geo10b-quake-23",
              difficulty: "advanced",
              prompt:
                "A magnitude 6.0 earthquake strikes near Nakuru at night. Describe the likely effects on the town and the immediate responses needed.",
              answer: text([
                "effects: strong shaking, possible building collapse especially older mud buildings, landslides on steep slopes, fires and injuries; responses: rescue and first aid, shelter for displaced families, damage assessment and rebuilding with stronger standards",
                "shaking and collapse damage; rescue, shelter, assessment and safer rebuilding",
              ]),
              finalAnswer:
                "e.g. shaking/collapse and injuries; rescue, shelter, assessment and safer rebuilding",
              steps: [
                [
                  "Describe likely effects.",
                  "Shaking, collapse, landslides, fires, injuries.",
                  "A1",
                ],
                [
                  "Describe immediate responses.",
                  "Rescue, shelter, assessment, rebuilding.",
                  "A1",
                ],
                [
                  "Link effects to the local setting.",
                  "Rift Valley risk and building quality.",
                  "A1",
                ],
              ],
              notes: ["Accept any realistic effects and responses."],
            }),
          ],
        }),
        /* -------------------------------------------------------- */
        makeConcept({
          slug: "hazard-management-and-preparedness",
          title: "Hazard management and preparedness",
          summary:
            "Distinguish hazards from disasters and describe how communities prepare for and manage natural hazards.",
          lesson: {
            objectives: [
              "Distinguish natural hazards, risk and disasters",
              "Describe hazard mapping and early warning systems",
              "Explain preparedness and mitigation measures for communities",
            ],
            explanation: [
              "A natural hazard is a natural event — earthquake, volcanic eruption, flood, drought — that has the potential to threaten human life and property. It only becomes a disaster when it affects a vulnerable community that cannot cope. A hazard in an empty desert is not a disaster; the same hazard in a crowded city with weak buildings is. Disaster risk depends on three factors: the hazard itself, exposure (people and property in the zone) and vulnerability (how easily they are harmed).",
              "Hazard mapping identifies which areas are at risk and how severe the risk is. Geographers combine geology, rainfall records, population and building data in GIS maps to show flood zones, earthquake faults and volcanic ash fall areas. These maps guide land-use planning — keeping schools and hospitals away from the most dangerous zones — and help emergency services plan.",
              "Early warning systems detect a hazard before it strikes and alert people. Seismometers detect earthquake waves and can warn areas seconds before strong shaking arrives; volcanic monitoring tracks gas, ground movement and earthquakes to warn of eruptions; flood gauges warn of rising rivers. Warnings only save lives if people know what to do — drills, clear evacuation routes and radio alerts are essential.",
              "Preparedness reduces disaster impact. Communities can strengthen buildings to earthquake standards, keep emergency kits, practise evacuation drills, clear drainage channels before rains, plant trees on slopes to stop landslides, and follow official warnings. Kenya's National Disaster Management Unit and county disaster committees coordinate response. The best strategy combines mitigation (reducing risk before the event), preparedness (ready to respond) and response (rescue and relief during and after).",
            ],
            keyFacts: [
              {
                title: "Natural hazard",
                statement:
                  "A natural event that can threaten life and property.",
              },
              {
                title: "Disaster",
                statement:
                  "Occurs when a hazard strikes a vulnerable community.",
              },
              {
                title: "Hazard map",
                statement:
                  "Shows which areas face which hazards and how severe the risk is.",
              },
              {
                title: "Early warning",
                statement:
                  "Alerts people before a hazard strikes so they can prepare or evacuate.",
              },
            ],
            workedExample: {
              problem:
                "A small eruption of ash falls on a town 50 km from a volcano, but no one is hurt. Was this a disaster? Explain.",
              steps: [
                "A disaster requires harm to a vulnerable community.",
                "The ash fall was a hazard event, but with no injuries or major damage it remained a hazard, not a disaster.",
              ],
              answer:
                "No — it was a hazard event without serious impact on a vulnerable community, so it was not a disaster.",
            },
            commonMistakes: [
              "Using 'hazard' and 'disaster' as if they mean the same thing",
              "Thinking disasters are purely natural — vulnerability and poor preparedness make them worse",
              "Believing early warning alone prevents disasters — communities must act on warnings",
              "Forgetting that land-use planning can keep people away from hazard zones",
            ],
            realLifeLink:
              "Kenya's Red Cross and county disaster committees run earthquake and flood drills in schools and markets, teaching families evacuation routes before the rains and tremors arrive.",
            diagrams: [hazardRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Natural hazard",
              statement:
                "A natural event with the potential to threaten people and property.",
            },
            {
              kind: "definition",
              title: "Disaster",
              statement:
                "The result when a hazard overwhelms a vulnerable community.",
            },
            {
              kind: "principle",
              title: "Risk",
              statement:
                "Risk = hazard × exposure × vulnerability.",
            },
            {
              kind: "definition",
              title: "Mitigation",
              statement:
                "Actions that reduce risk before a hazard occurs.",
            },
          ],
          questions: [
            q1(
              "geo10b-hazard-01",
              "foundation",
              "A natural hazard is best defined as:",
              mcq(
                [
                  "Any strong storm",
                  "A natural event that can threaten human life and property",
                  "A man-made fire",
                  "A flood that has already happened",
                ],
                1,
              ),
              "A natural event that can threaten human life and property",
              ["Hazard = potential threat."],
            ),
            q1(
              "geo10b-hazard-02",
              "foundation",
              "A natural event only becomes a disaster when:",
              mcq(
                [
                  "It is reported on television",
                  "It affects a vulnerable community that cannot cope",
                  "Scientists predict it",
                  "It happens at night",
                ],
                1,
              ),
              "It affects a vulnerable community that cannot cope",
              ["Disaster needs vulnerability plus impact."],
            ),
            q1(
              "geo10b-hazard-03",
              "foundation",
              "Which of the following is a volcanic hazard?",
              mcq(
                [
                  "Tidal wave only",
                  "Pyroclastic flow and volcanic ash",
                  "Drought",
                  "Frost",
                ],
                1,
              ),
              "Pyroclastic flow and volcanic ash",
              ["Pyroclastic flows and ash are volcanic hazards."],
            ),
            q1(
              "geo10b-hazard-04",
              "foundation",
              "Which of the following is an earthquake hazard effect?",
              mcq(
                [
                  "Crop failure from drought",
                  "Building collapse and soil liquefaction",
                  "Coastal erosion",
                  "Forest fires",
                ],
                1,
              ),
              "Building collapse and soil liquefaction",
              ["Collapse and liquefaction are seismic effects."],
            ),
            q1(
              "geo10b-hazard-05",
              "foundation",
              "Hazard mapping is used to:",
              mcq(
                [
                  "Predict exact earthquake dates",
                  "Identify which areas face which hazards and how severe the risk is",
                  "Count the number of volcanoes",
                  "Measure rainfall",
                ],
                1,
              ),
              "Identify which areas face which hazards and how severe the risk is",
              ["Hazard maps show risk zones."],
            ),
            q1(
              "geo10b-hazard-06",
              "foundation",
              "Early warning systems help communities by:",
              mcq(
                [
                  "Stopping the hazard completely",
                  "Alerting people before the hazard strikes so they can prepare or evacuate",
                  "Building stronger houses",
                  "Predicting weather next month",
                ],
                1,
              ),
              "Alerting people before the hazard strikes so they can prepare or evacuate",
              ["Warnings give time to act."],
            ),
            q1(
              "geo10b-hazard-07",
              "foundation",
              "Evacuation means:",
              mcq(
                [
                  "Cleaning up after a flood",
                  "Moving people to safe areas before or during a disaster",
                  "Building new houses",
                  "Sending food donations",
                ],
                1,
              ),
              "Moving people to safe areas before or during a disaster",
              ["Evacuation = moving to safety."],
            ),
            q1(
              "geo10b-hazard-08",
              "foundation",
              "Name two ways a community can prepare for earthquakes.",
              text([
                "strengthening buildings; practising evacuation drills; keeping emergency kits ready",
                "drills, emergency kits, safe building standards",
              ]),
              "e.g. building drills and keeping emergency kits",
              ["Any two valid preparedness measures."],
            ),
            q1(
              "geo10b-hazard-09",
              "foundation",
              "Which Kenyan body coordinates disaster management at national level?",
              mcq(
                ["Kenya Red Cross only", "The National Disaster Management Unit / NEMA", "The police only", "County assemblies"],
                1,
              ),
              "The National Disaster Management Unit / NEMA",
              ["NEMA coordinates disaster management."],
            ),
            q1(
              "geo10b-hazard-10",
              "foundation",
              "Building codes in earthquake-prone areas require:",
              mcq(
                [
                  "Only one-storey houses",
                  "Earthquake-resistant construction standards",
                  "Wooden roofs everywhere",
                  "Houses near fault lines",
                ],
                1,
              ),
              "Earthquake-resistant construction standards",
              ["Codes enforce safer building."],
            ),
            q1(
              "geo10b-hazard-11",
              "standard",
              "Explain the difference between a natural hazard and a disaster.",
              text([
                "a hazard is a natural event that can threaten people; it becomes a disaster only when it causes serious harm to a vulnerable community",
                "hazard = potential threat; disaster = harm actually caused to a vulnerable community",
              ]),
              "Hazard is the threat; disaster is the realised harm",
              ["Potential vs realised harm."],
            ),
            q1(
              "geo10b-hazard-12",
              "standard",
              "Describe how hazard maps are made and used.",
              text([
                "geographers combine geological, rainfall, population and building data in GIS to show risk zones; the maps guide land-use planning and emergency preparation",
                "GIS combines hazard, exposure and vulnerability data to map risk for planning",
              ]),
              "GIS combines data to map risk zones for planning",
              ["Data sources plus use required."],
            ),
            q1(
              "geo10b-hazard-13",
              "standard",
              "Explain how an early warning system works for earthquakes.",
              text([
                "seismometers detect the fast P-waves that arrive before the damaging S and surface waves; the system calculates the quake's location and strength and alerts nearby areas seconds before strong shaking",
                "P-waves are detected first and trigger alerts before damaging waves arrive",
              ]),
              "Fast P-waves trigger alerts before damaging waves arrive",
              ["Wave speed difference is the mechanism."],
            ),
            q1(
              "geo10b-hazard-14",
              "standard",
              "State three measures that reduce earthquake damage in a town.",
              text([
                "earthquake-resistant building codes; hazard mapping and land-use planning; public drills and early warning",
                "strong buildings, avoiding building on faults, drills and warnings",
              ]),
              "e.g. building codes, land-use planning and drills",
              ["Any three valid measures."],
            ),
            q1(
              "geo10b-hazard-15",
              "standard",
              "Describe how a community living near a volcano can prepare for an eruption.",
              text([
                "monitor volcanic warning signs, agree evacuation routes and shelters, keep emergency kits, protect water from ash and follow official alerts",
                "evacuation plans, monitoring warnings, emergency kits, ash protection",
              ]),
              "e.g. evacuation planning and monitoring warnings",
              ["Any valid volcanic preparedness measures."],
            ),
            q1(
              "geo10b-hazard-16",
              "standard",
              "Describe the role of NEMA in Kenya's disaster management.",
              text([
                "NEMA coordinates disaster prevention, preparedness and response nationwide; it works with county disaster committees, the Red Cross and communities to manage hazards and relief",
                "NEMA coordinates prevention, preparedness and response across Kenya",
              ]),
              "NEMA coordinates national disaster prevention and response",
              ["Coordination role required."],
            ),
            bq({
              key: "geo10b-hazard-17",
              difficulty: "standard",
              prompt:
                "List four disaster preparedness measures a school should have in an earthquake-prone area.",
              answer: text([
                "earthquake drills; a clearly marked evacuation plan; emergency kits; reinforced buildings and safe furniture fixing",
                "drills, evacuation plan, emergency kits, safe buildings",
              ]),
              finalAnswer:
                "e.g. drills, evacuation plan, emergency kits, reinforced buildings",
              steps: [
                [
                  "Give a correct preparedness measure.",
                  "Drills, plans, kits or building safety.",
                  "A1",
                ],
                [
                  "Give a second correct measure.",
                  "Another valid measure.",
                  "A1",
                ],
                [
                  "Give a third correct measure.",
                  "Another valid measure.",
                  "A1",
                ],
                [
                  "Give a fourth correct measure.",
                  "Another valid measure.",
                  "A1",
                ],
              ],
              notes: ["Accept any four valid measures."],
            }),
            q1(
              "geo10b-hazard-18",
              "standard",
              "Explain the difference between predicting a hazard and being prepared for it.",
              text([
                "prediction means forecasting when and where a hazard will strike, which is often impossible; preparedness means taking steps — drills, strong buildings, kits — so a community copes well whenever it happens",
                "prediction forecasts timing; preparedness ensures coping ability regardless of timing",
              ]),
              "Prediction guesses timing; preparedness builds coping capacity",
              ["Contrast the two concepts."],
            ),
            q1(
              "geo10b-hazard-19",
              "standard",
              "Explain how land-use planning reduces the risk from natural hazards.",
              text([
                "planning keeps homes, schools and hospitals away from flood plains, fault lines and slopes prone to landslides; it directs development to safer ground and reserves open spaces for drainage and evacuation",
                "keeping development away from hazard zones reduces exposure and damage",
              ]),
              "Planning avoids building in hazard zones",
              ["Reduce exposure is the key idea."],
            ),
            q1(
              "geo10b-hazard-20",
              "advanced",
              "Evaluate the effectiveness of early warning systems compared with structural mitigation in reducing earthquake deaths.",
              text([
                "early warning gives seconds to drop, cover and hold — saving lives if acted on — but cannot stop shaking; structural mitigation (earthquake-resistant buildings) prevents collapse itself; both together are far stronger than either alone",
                "warnings buy seconds; strong buildings prevent collapse — combining them is best",
              ]),
              "Warnings and strong buildings complement each other; both together are best",
              ["Fair comparison plus judgement required."],
            ),
            q1(
              "geo10b-hazard-21",
              "advanced",
              "Discuss why poorer communities often suffer more from natural disasters than wealthier ones.",
              text([
                "poor communities live in hazard-prone areas with weak housing, lack savings and insurance, and have weaker services; the same hazard causes far more deaths and damage than in wealthy, prepared communities",
                "weak housing, hazard-zone locations and few resources raise vulnerability",
              ]),
              "Higher vulnerability — housing, location, resources — worsens disaster impact",
              ["Vulnerability explanation required."],
            ),
            q1(
              "geo10b-hazard-22",
              "advanced",
              "Propose a hazard management plan for a county in Kenya's Rift Valley, which faces earthquakes and occasional volcanic risk.",
              text([
                "map fault and hazard zones; enforce earthquake-resistant building codes; run public drills and school programmes; install monitoring and early warning; plan evacuation routes; coordinate through the county disaster committee",
                "mapping, building codes, drills, monitoring, evacuation planning, coordination",
              ]),
              "e.g. hazard mapping, building codes, drills, early warning, evacuation routes",
              ["Any comprehensive plan covering map, prepare, warn, respond."],
            ),
            bq({
              key: "geo10b-hazard-23",
              difficulty: "advanced",
              prompt:
                "An earthquake destroys homes in a poor Nairobi settlement while a wealthy suburb nearby suffers little damage. Analyse why the impacts differed and what lessons should be learned.",
              answer: text([
                "the settlement had weaker buildings, denser housing, more people per structure and less preparedness; the suburb had stronger buildings and open space; lessons: enforce building codes, decongest informal settlements, and invest in preparedness for all",
                "vulnerability differed — building quality, density, preparedness; enforce codes and prepare communities",
              ]),
              finalAnswer:
                "e.g. weaker housing and density worsened damage; enforce codes and improve preparedness",
              steps: [
                [
                  "Explain the difference in vulnerability.",
                  "Building quality, density and preparedness.",
                  "A1",
                ],
                [
                  "Draw a lesson for the future.",
                  "Codes, decongestion, preparedness for all.",
                  "A1",
                ],
                [
                  "Link to disaster risk factors.",
                  "Hazard same, vulnerability different.",
                  "A1",
                ],
              ],
              notes: ["Must identify vulnerability, not just the earthquake, as the cause."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "agriculture-and-resource-sustainability",
      title: "Agriculture and Resource Sustainability",
      description:
        "Study irrigation, food security and the sustainable use of Kenya's agricultural, mineral and energy resources.",
      concepts: [
        /* -------------------------------------------------------- */
        makeConcept({
          slug: "irrigation-and-food-security",
          title: "Irrigation and food security in Kenya",
          summary:
            "Explain rain-fed and irrigated agriculture, describe Kenya's irrigation schemes, and analyse food security challenges.",
          lesson: {
            objectives: [
              "Distinguish rain-fed from irrigated agriculture",
              "Describe major irrigation schemes in Kenya",
              "Explain food security and Kenya's food production challenges",
            ],
            explanation: [
              "Most Kenyan farming is rain-fed — crops depend entirely on natural rainfall. This works in the highlands and western regions with reliable rain, but fails in ASALs where drought is common. Irrigation supplies water to crops artificially through canals, pipes, sprinklers or drip systems, making farming possible in dry areas and allowing more than one crop per year even in wetter zones.",
              "Kenya has several large irrigation schemes. Mwea in Kirinyaga County, supplied by the Tana River, is famous for rice and feeds much of Kenya. Ahero in Kisumu County grows rice and vegetables; Perkerra in Baringo is one of the oldest schemes; Bura in Tana River produces maize, beans and vegetables in the dry east. Irrigation schemes provide employment, raise incomes and stabilise food supplies, but they are expensive to build and maintain, and water must be shared fairly between upstream and downstream users.",
              "Food security exists when all people, at all times, have access to sufficient, safe and nutritious food. It has three parts: availability (enough food produced), access (people can afford or reach it) and utilisation (food is nutritious and safe). Kenya faces challenges on all fronts — droughts cause crop failure, land fragmentation shrinks farms, pests destroy harvests, poor roads raise prices, and population growth increases demand faster than production.",
              "Kenya's food situation is mixed: the country is self-sufficient in some staples in good years but imports maize, wheat and rice in poor years. Improving food security requires better seeds, fertiliser, irrigation, storage to reduce post-harvest losses, and policies that help smallholder farmers — who produce most of Kenya's food — access markets and credit.",
            ],
            keyFacts: [
              {
                title: "Rain-fed farming",
                statement:
                  "Depends entirely on natural rainfall; fails in drought-prone ASALs.",
              },
              {
                title: "Irrigation",
                statement:
                  "Artificial water supply to crops; enables farming in dry areas.",
              },
              {
                title: "Mwea scheme",
                statement:
                  "Kirinyaga County; Tana River water; major rice producer.",
              },
              {
                title: "Food security",
                statement:
                  "All people have access to sufficient, safe, nutritious food at all times.",
              },
            ],
            workedExample: {
              problem:
                "Why does Mwea irrigation scheme succeed in growing rice while nearby rain-fed farms often fail?",
              steps: [
                "Mwea receives water from the Tana River through canals, independent of rainfall.",
                "Rain-fed farms depend on rainfall, which is unreliable in the area.",
              ],
              answer:
                "Irrigation supplies reliable water, so Mwea can grow rice even when rainfall fails.",
            },
            commonMistakes: [
              "Confusing rain-fed farming with irrigation",
              "Thinking irrigation is free — schemes need expensive construction and maintenance",
              "Believing food security means only growing more food — access and nutrition matter too",
              "Forgetting that smallholder farmers produce most of Kenya's food",
            ],
            realLifeLink:
              "Mwea's rice feeds millions of Kenyans, but the scheme also employs thousands — from canal cleaners to mill workers — showing how irrigation drives both food security and rural employment.",
            diagrams: [irrigationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Rain-fed agriculture",
              statement: "Farming that depends entirely on natural rainfall.",
            },
            {
              kind: "definition",
              title: "Irrigation",
              statement:
                "Artificially supplying water to crops through canals or pipes.",
            },
            {
              kind: "definition",
              title: "Food security",
              statement:
                "All people having access to sufficient, safe, nutritious food at all times.",
            },
            {
              kind: "property",
              title: "Mwea scheme",
              statement:
                "Kirinyaga County rice scheme supplied by the Tana River.",
            },
          ],
          questions: [
            q1(
              "geo10b-irrig-01",
              "foundation",
              "Rain-fed agriculture depends on:",
              mcq(
                [
                  "Water pumped from rivers",
                  "Natural rainfall only",
                  "Boreholes",
                  "Desalination",
                ],
                1,
              ),
              "Natural rainfall only",
              ["Rain-fed means no artificial water."],
            ),
            q1(
              "geo10b-irrig-02",
              "foundation",
              "Irrigation is best defined as:",
              mcq(
                [
                  "Planting crops in the rain",
                  "Artificially supplying water to crops",
                  "Draining swamps",
                  "Digging wells for drinking",
                ],
                1,
              ),
              "Artificially supplying water to crops",
              ["Irrigation = artificial water supply."],
            ),
            q1(
              "geo10b-irrig-03",
              "foundation",
              "Which is a major irrigation scheme in Kenya's Kirinyaga County?",
              mcq(["Ahero", "Mwea", "Perkerra", "Bura"], 1),
              "Mwea",
              ["Mwea is in Kirinyaga."],
            ),
            q1(
              "geo10b-irrig-04",
              "foundation",
              "Mwea irrigation scheme mainly produces:",
              mcq(["Coffee", "Rice", "Tea", "Sugarcane"], 1),
              "Rice",
              ["Mwea is famous for rice."],
            ),
            q1(
              "geo10b-irrig-05",
              "foundation",
              "Food security means:",
              mcq(
                [
                  "Growing the most maize possible",
                  "All people having access to sufficient, safe and nutritious food at all times",
                  "Having large farms",
                  "Exporting food",
                ],
                1,
              ),
              "All people having access to sufficient, safe and nutritious food at all times",
              ["Food security = availability + access + nutrition."],
            ),
            q1(
              "geo10b-irrig-06",
              "foundation",
              "A severe drought most directly causes:",
              mcq(
                [
                  "Flooding",
                  "Crop failure and food shortages",
                  "Landslides",
                  "Volcanic eruptions",
                ],
                1,
              ),
              "Crop failure and food shortages",
              ["Drought kills crops and reduces food."],
            ),
            q1(
              "geo10b-irrig-07",
              "foundation",
              "Which crop is widely grown under irrigation in Kenya?",
              mcq(["Coffee", "Rice", "Tea", "Avocado"], 1),
              "Rice",
              ["Rice needs standing water — ideal for irrigation."],
            ),
            q1(
              "geo10b-irrig-08",
              "foundation",
              "Name two benefits of irrigation for farmers.",
              text([
                "reliable water supply; higher and more frequent yields; farming in dry areas",
                "year-round growing, drought protection, more income",
              ]),
              "e.g. reliable water and higher yields",
              ["Any two valid benefits."],
            ),
            q1(
              "geo10b-irrig-09",
              "foundation",
              "The 'Green Revolution' in agriculture refers to:",
              mcq(
                [
                  "Planting trees everywhere",
                  "Introducing high-yielding seeds, fertilisers and better methods to raise production",
                  "Stopping all farming",
                  "Using only organic methods",
                ],
                1,
              ),
              "Introducing high-yielding seeds, fertilisers and better methods to raise production",
              ["Green Revolution = yield-boosting technology."],
            ),
            q1(
              "geo10b-irrig-10",
              "foundation",
              "Irrigation is most important in which part of Kenya?",
              mcq(
                [
                  "The wet highlands",
                  "The dry ASALs where rainfall is unreliable",
                  "The coast only",
                  "Urban areas",
                ],
                1,
              ),
              "The dry ASALs where rainfall is unreliable",
              ["Irrigation substitutes for missing rain."],
            ),
            q1(
              "geo10b-irrig-11",
              "standard",
              "Explain why irrigation is important in Kenya's ASALs.",
              text([
                "ASALs receive little and unreliable rainfall, so rain-fed crops often fail; irrigation provides water for crops and livestock, enabling food production and income in dry areas",
                "irrigation supplies water where rainfall is scarce and unreliable",
              ]),
              "Irrigation provides water where rain fails",
              ["Link ASAL climate to irrigation need."],
            ),
            q1(
              "geo10b-irrig-12",
              "standard",
              "Compare rain-fed and irrigated agriculture.",
              text([
                "rain-fed depends on natural rainfall — cheap but risky in dry areas; irrigated uses artificial water — costly but reliable, allowing more crops per year",
                "rain-fed = free but unreliable; irrigated = costly but reliable",
              ]),
              "Rain-fed is cheap/unreliable; irrigation is costly/reliable",
              ["Compare cost, reliability, yield."],
            ),
            q1(
              "geo10b-irrig-13",
              "standard",
              "Describe how the Mwea irrigation scheme works.",
              text([
                "water is diverted from the Tana River into canals that distribute it across the scheme's fields; farmers grow rice — often in paddies — with water managed by the scheme's rules",
                "Tana River water flows through canals to irrigate rice fields",
              ]),
              "Tana River water is channelled by canals to irrigate rice",
              ["Source, distribution and crop required."],
            ),
            q1(
              "geo10b-irrig-14",
              "standard",
              "State two challenges facing irrigation schemes in Kenya.",
              text([
                "high construction and maintenance costs; water disputes between upstream and downstream users; siltation of canals; limited farmer capital",
                "costs, water sharing conflicts, canal siltation",
              ]),
              "e.g. high costs and water-sharing disputes",
              ["Any two valid challenges."],
            ),
            q1(
              "geo10b-irrig-15",
              "standard",
              "Explain the three components of food security.",
              text([
                "availability — enough food is produced or imported; access — people can afford or reach the food; utilisation — the food is safe and nutritious enough to support health",
                "availability, access and utilisation",
              ]),
              "Availability, access and utilisation",
              ["All three components required."],
            ),
            q1(
              "geo10b-irrig-16",
              "standard",
              "Explain how the Green Revolution increased food production.",
              text([
                "high-yielding seed varieties, chemical fertilisers, pesticides and better farming methods produced much larger harvests per hectare than traditional varieties",
                "HYV seeds plus fertiliser and improved methods raised yields",
              ]),
              "Improved seeds and inputs raised yields per hectare",
              ["Technology raising yield is the key."],
            ),
            bq({
              key: "geo10b-irrig-17",
              difficulty: "standard",
              prompt:
                "State three reasons for low food production in Kenya.",
              answer: text([
                "drought and unreliable rainfall; land fragmentation shrinking farms; pests and diseases; poor storage causing post-harvest losses",
                "drought, land fragmentation, pests, poor storage",
              ]),
              finalAnswer:
                "e.g. drought, land fragmentation and pests",
              steps: [
                [
                  "Give a correct reason.",
                  "Climate, land, pests or storage.",
                  "A1",
                ],
                [
                  "Give a second correct reason.",
                  "Another valid reason.",
                  "A1",
                ],
                [
                  "Give a third correct reason.",
                  "Another valid reason.",
                  "A1",
                ],
              ],
              notes: ["Accept any three valid reasons."],
            }),
            q1(
              "geo10b-irrig-18",
              "standard",
              "Explain how land fragmentation affects food production in Kenya.",
              text([
                "as farms are divided among heirs each generation, plots become too small to be efficient; farmers cannot afford machinery or modern inputs on tiny plots, so yields and incomes fall",
                "smaller inherited plots reduce efficiency and income",
              ]),
              "Fragmented plots are too small for efficient, profitable farming",
              ["Inheritance plus economic consequence."],
            ),
            q1(
              "geo10b-irrig-19",
              "standard",
              "Explain how irrigation can raise rural incomes in Kenya.",
              text([
                "irrigation enables year-round cropping and higher-value crops like vegetables and rice, giving farmers more harvests to sell; schemes also create jobs in construction, canal maintenance and processing",
                "more harvests, better crops and scheme jobs raise incomes",
              ]),
              "Year-round harvests and jobs raise rural incomes",
              ["Production plus employment link required."],
            ),
            q1(
              "geo10b-irrig-20",
              "advanced",
              "Evaluate irrigation versus rain-fed farming as a strategy for achieving food security in Kenya.",
              text([
                "irrigation gives reliable yields and buffers drought but is costly and limited to schemes with water; rain-fed farming covers most land cheaply but fails in drought; a mix — irrigation in dry zones plus improved rain-fed farming elsewhere — is most sustainable",
                "irrigation is reliable but costly; rain-fed is cheap but risky — a mixed strategy is best",
              ]),
              "A mixed strategy — irrigation plus improved rain-fed farming — is most sustainable",
              ["Fair evaluation of both approaches."],
            ),
            q1(
              "geo10b-irrig-21",
              "advanced",
              "Discuss the sustainability challenges facing large irrigation schemes in Kenya.",
              text([
                "schemes depend on rivers that may run dry in drought, suffer canal siltation and breakdown, face water disputes, and can cause waterlogging and salinisation of soils if poorly managed",
                "water scarcity, maintenance, disputes and soil problems threaten schemes",
              ]),
              "Drought dependence, maintenance, disputes and soil degradation are the risks",
              ["Multiple sustainability issues required."],
            ),
            q1(
              "geo10b-irrig-22",
              "advanced",
              "Analyse why Kenya imports maize in some years despite being an agricultural country.",
              text([
                "droughts and pests cause harvest failures in rain-fed areas; population growth raises demand; poor storage loses grain after harvest; land fragmentation limits output — imports fill the gap in deficit years",
                "drought, demand growth, storage losses and small farms cause deficits",
              ]),
              "Drought, demand, storage losses and small farms create deficits filled by imports",
              ["Multiple causes required for the analysis."],
            ),
            bq({
              key: "geo10b-irrig-23",
              difficulty: "advanced",
              prompt:
                "Design a small-scale irrigation project for a dry area of Kenya: state the water source, the irrigation method and two benefits expected.",
              answer: text([
                "source: a river, dam or borehole; method: drip or sprinkler irrigation to save water; benefits: year-round crops, higher yields, drought protection, extra income",
                "a reliable water source; efficient method like drip; benefits such as year-round growing and income",
              ]),
              finalAnswer:
                "e.g. river/borehole water, drip irrigation, year-round crops and higher income",
              steps: [
                [
                  "Identify a suitable water source.",
                  "River, dam, borehole or rainwater.",
                  "A1",
                ],
                [
                  "Choose an efficient method.",
                  "Drip or sprinkler saves water.",
                  "A1",
                ],
                [
                  "State two expected benefits.",
                  "Year-round growing, yields, income, drought protection.",
                  "A1",
                ],
              ],
              notes: ["Any sensible small-scale design is acceptable."],
            }),
          ],
        }),
        /* -------------------------------------------------------- */
        makeConcept({
          slug: "sustainable-use-of-resources",
          title: "Sustainable use of resources",
          summary:
            "Explain environmental problems caused by farming, mining and energy use, and describe sustainable practices.",
          lesson: {
            objectives: [
              "Define sustainable development and resource use",
              "Describe environmental problems from agriculture, mining and energy",
              "Explain sustainable practices such as soil conservation and renewable energy",
            ],
            explanation: [
              "Sustainable development meets the needs of the present without harming the ability of future generations to meet theirs. Applied to resources, it means using soil, water, minerals and energy at a rate that does not exhaust or permanently damage them. The 'tragedy of the commons' explains why this is hard: resources like communal grazing land or rivers are shared, so each user gains by taking more while everyone shares the cost of depletion — leading to overgrazing and pollution unless rules are enforced.",
              "Agriculture causes soil erosion when rain and wind wash away topsoil, especially on steep or bare fields; overgrazing destroys vegetation and leads to desertification; excessive fertiliser and pesticide run-off pollutes rivers and lakes. Mining produces waste rock and chemicals that contaminate soil and water, and open pits scar the landscape. Energy use — especially charcoal and firewood — drives deforestation, while poor waste disposal pollutes cities and waterways.",
              "Kenya faces visible consequences: soil erosion reduces farm yields in the highlands, deforestation shrinks forests like the Mau and coastal mangroves, Lake Victoria suffers pollution and algae blooms, and charcoal burning degrades ASAL rangelands. Climate change intensifies droughts and floods, making sustainable practices urgent.",
              "Sustainable practices include soil conservation — terracing, contour ploughing, cover crops, agroforestry and controlled stocking; water conservation — dams, efficient irrigation and protecting catchments; afforestation and woodlots to replace charcoal; sustainable mining with rehabilitation of mined land; and the shift to renewable energy — geothermal, solar and wind — already making Kenya a leader. Sustainable resource use protects both the environment and the livelihoods that depend on it.",
            ],
            keyFacts: [
              {
                title: "Sustainable development",
                statement:
                  "Meeting present needs without harming future generations.",
              },
              {
                title: "Tragedy of the commons",
                statement:
                  "Shared resources are overused because each user gains while all share the cost.",
              },
              {
                title: "Soil conservation",
                statement:
                  "Terracing, contour ploughing, cover crops and controlled stocking.",
              },
              {
                title: "Renewable energy",
                statement:
                  "Geothermal, solar and wind — sustainable alternatives to charcoal and fossil fuels.",
              },
            ],
            workedExample: {
              problem:
                "A village depends on a shared forest for firewood and grazing. Explain why the forest is shrinking and what could stop it.",
              steps: [
                "Each family gains by taking more wood and grazing more animals, but the cost of depletion is shared — the tragedy of the commons.",
                "Community rules — limited cutting, woodlots, rotational grazing — can protect the forest.",
              ],
              answer:
                "Overuse of a shared resource (tragedy of the commons); community-managed rules and woodlots can protect it.",
            },
            commonMistakes: [
              "Thinking sustainability means stopping all use — it means using resources wisely",
              "Believing only factories pollute — farming and charcoal use cause major damage too",
              "Ignoring that shared resources need rules — without them, the commons is overused",
              "Thinking Kenya's geothermal/solar success is luck — it is deliberate sustainable policy",
            ],
            realLifeLink:
              "Kenya's Green Belt movement, founded by Wangari Maathai, has planted millions of trees — turning soil conservation and afforestation into a national programme that won a Nobel Peace Prize.",
            diagrams: [conservationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Sustainable development",
              statement:
                "Meeting present needs without compromising future generations.",
            },
            {
              kind: "definition",
              title: "Tragedy of the commons",
              statement:
                "Overuse of shared resources because individual gain outweighs shared cost.",
            },
            {
              kind: "principle",
              title: "Soil conservation",
              statement:
                "Terracing, contour ploughing, cover crops and controlled stocking.",
            },
            {
              kind: "property",
              title: "Renewable energy",
              statement:
                "Geothermal, solar and wind provide sustainable power.",
            },
          ],
          questions: [
            q1(
              "geo10b-sust-01",
              "foundation",
              "Sustainable development means:",
              mcq(
                [
                  "Stopping all economic activity",
                  "Meeting present needs without harming the ability of future generations to meet theirs",
                  "Using resources as fast as possible",
                  "Developing only cities",
                ],
                1,
              ),
              "Meeting present needs without harming the ability of future generations to meet theirs",
              ["Sustainability = present + future."],
            ),
            q1(
              "geo10b-sust-02",
              "foundation",
              "Which of the following is a soil conservation method?",
              mcq(
                ["Overgrazing", "Terracing", "Burning bushes", "Deep ploughing uphill"],
                1,
              ),
              "Terracing",
              ["Terracing reduces runoff and erosion."],
            ),
            q1(
              "geo10b-sust-03",
              "foundation",
              "Deforestation is best described as:",
              mcq(
                [
                  "Planting new forests",
                  "Cutting down forests faster than they can regrow",
                  "Building roads",
                  "Growing crops",
                ],
                1,
              ),
              "Cutting down forests faster than they can regrow",
              ["Deforestation = forest loss exceeding regrowth."],
            ),
            q1(
              "geo10b-sust-04",
              "foundation",
              "Charcoal production in Kenya mainly causes:",
              mcq(
                [
                  "Soil fertility",
                  "Deforestation and soil erosion",
                  "Increased rainfall",
                  "Tourism",
                ],
                1,
              ),
              "Deforestation and soil erosion",
              ["Charcoal demand strips forests."],
            ),
            q1(
              "geo10b-sust-05",
              "foundation",
              "Sustainable mining means:",
              mcq(
                [
                  "Mining everywhere at once",
                  "Extracting minerals without permanently destroying the environment",
                  "Stopping all mining",
                  "Only small-scale mining",
                ],
                1,
              ),
              "Extracting minerals without permanently destroying the environment",
              ["Sustainable = extract with care."],
            ),
            q1(
              "geo10b-sust-06",
              "foundation",
              "Energy sources like solar and geothermal are sustainable because:",
              mcq(
                [
                  "They are cheap",
                  "They are naturally replenished and do not run out",
                  "They cause no pollution ever",
                  "They are easy to transport",
                ],
                1,
              ),
              "They are naturally replenished and do not run out",
              ["Renewable = replenished."],
            ),
            q1(
              "geo10b-sust-07",
              "foundation",
              "Which practice helps conserve soil on a farm?",
              mcq(
                ["Contour ploughing", "Clearing all trees", "Burning crop residue", "Ploughing up and down slopes"],
                0,
              ),
              "Contour ploughing",
              ["Contour ploughing follows contours to reduce runoff."],
            ),
            q1(
              "geo10b-sust-08",
              "foundation",
              "Name two soil conservation methods.",
              text([
                "terracing and contour ploughing; cover crops, agroforestry, controlled stocking",
                "terracing, contour ploughing, cover crops, planting trees",
              ]),
              "e.g. terracing and contour ploughing",
              ["Any two valid methods."],
            ),
            q1(
              "geo10b-sust-09",
              "foundation",
              "Overgrazing leads to:",
              mcq(
                [
                  "Lush grass",
                  "Bare land and desertification",
                  "More rainfall",
                  "Deeper soils",
                ],
                1,
              ),
              "Bare land and desertification",
              ["Too many animals strip vegetation."],
            ),
            q1(
              "geo10b-sust-10",
              "foundation",
              "The 'tragedy of the commons' refers to:",
              mcq(
                [
                  "A famous Kenyan novel",
                  "Shared resources being overused because each user gains while all share the cost",
                  "A type of crop disease",
                  "Government land grabbing",
                ],
                1,
              ),
              "Shared resources being overused because each user gains while all share the cost",
              ["Commons = shared resources overused."],
            ),
            q1(
              "geo10b-sust-11",
              "standard",
              "Explain why soil erosion is a serious problem in Kenya.",
              text([
                "erosion removes fertile topsoil, reducing crop yields and causing sediment to clog rivers and dams; it is worsened by deforestation, overgrazing and poor tillage on steep land",
                "topsoil loss reduces yields and silts rivers and dams",
              ]),
              "Topsoil loss cuts yields and silts water bodies",
              ["Impact plus causes required."],
            ),
            q1(
              "geo10b-sust-12",
              "standard",
              "Describe how terracing conserves soil.",
              text([
                "terraces are flat steps cut into steep slopes; they slow rainwater runoff, trap soil and allow crops to be grown safely without washing the hillside away",
                "steps on slopes slow runoff and hold soil",
              ]),
              "Terraces slow runoff and hold soil on slopes",
              ["Mechanism of terracing required."],
            ),
            q1(
              "geo10b-sust-13",
              "standard",
              "Explain the link between charcoal use and deforestation in Kenya.",
              text([
                "charcoal is made by burning wood, and rising demand for cooking fuel drives cutting of trees faster than they regrow, especially around cities and ASALs",
                "charcoal demand cuts trees faster than they regrow",
              ]),
              "Charcoal demand drives unsustainable tree cutting",
              ["Demand-to-deforestation link required."],
            ),
            q1(
              "geo10b-sust-14",
              "standard",
              "State three sustainable energy practices Kenya is promoting.",
              text([
                "geothermal power; solar and wind energy; fuel-efficient stoves to reduce charcoal use",
                "geothermal, solar, wind, efficient stoves",
              ]),
              "e.g. geothermal, solar and fuel-efficient stoves",
              ["Any three valid practices."],
            ),
            q1(
              "geo10b-sust-15",
              "standard",
              "Explain how mining can be made more sustainable.",
              text([
                "reclaim and rehabilitate mined land, treat waste and chemicals before discharge, control dust and erosion, involve local communities, and plan mine closure with restoration",
                "reclaim land, treat waste, control pollution, involve communities",
              ]),
              "Rehabilitation, pollution control and community involvement",
              ["Any valid sustainability measures."],
            ),
            q1(
              "geo10b-sust-16",
              "standard",
              "Give a Kenyan example of the tragedy of the commons and explain it.",
              text([
                "communal grazing land or a shared river: each herder gains by adding more animals or taking more water, but the land or water is depleted for everyone; rules and rotation are needed",
                "overgrazing of communal land or overuse of shared water",
              ]),
              "e.g. communal grazing land overgrazed by individual herders",
              ["Example plus explanation required."],
            ),
            bq({
              key: "geo10b-sust-17",
              difficulty: "standard",
              prompt:
                "List four soil conservation methods and state briefly how each works.",
              answer: text([
                "terracing — steps slow runoff; contour ploughing — furrows follow contours; cover crops — protect soil between seasons; controlled stocking — limits grazing pressure",
                "terracing, contour ploughing, cover crops, controlled stocking",
              ]),
              finalAnswer:
                "e.g. terracing slows runoff; contour ploughing follows contours; cover crops protect soil; controlled stocking limits grazing",
              steps: [
                [
                  "Name and explain a first method.",
                  "Terracing or contour ploughing with mechanism.",
                  "A1",
                ],
                [
                  "Name and explain a second method.",
                  "Cover crops, agroforestry or stocking.",
                  "A1",
                ],
                [
                  "Name and explain a third method.",
                  "Another valid method with mechanism.",
                  "A1",
                ],
                [
                  "Name and explain a fourth method.",
                  "Another valid method with mechanism.",
                  "A1",
                ],
              ],
              notes: ["Accept any four valid methods with brief explanations."],
            }),
            q1(
              "geo10b-sust-18",
              "standard",
              "Explain why Kenya is promoting renewable energy sources.",
              text([
                "renewables like geothermal, solar and wind reduce dependence on imported fuels, cut carbon emissions, are sustainable long-term, and expand electricity access to rural areas",
                "energy security, lower emissions, sustainability, wider access",
              ]),
              "Renewables cut imports, emissions and extend access",
              ["Multiple benefits required."],
            ),
            q1(
              "geo10b-sust-19",
              "standard",
              "Describe how a community can manage a shared water source sustainably.",
              text([
                "set agreed withdrawal limits, rotate usage times, protect the source from pollution, plant trees on the catchment, and enforce rules through a water user association",
                "usage rules, pollution control, catchment protection, community enforcement",
              ]),
              "Rules, protection and community enforcement manage shared water",
              ["Management measures required."],
            ),
            q1(
              "geo10b-sust-20",
              "advanced",
              "Evaluate the balance between economic development and environmental protection in Kenya.",
              text([
                "development brings jobs and growth but can degrade land, water and forests; protection preserves resources for future growth but may slow short-term gains; sustainable development seeks both — e.g. geothermal gives growth and clean energy",
                "both are needed; sustainable development balances growth with protection",
              ]),
              "Sustainable development balances growth with protection — e.g. geothermal",
              ["Balanced judgement required."],
            ),
            q1(
              "geo10b-sust-21",
              "advanced",
              "Discuss why sustainable resource practices are difficult for communities to adopt.",
              text([
                "they often cost more upfront, yield benefits slowly, require coordination among many users, and compete with immediate needs like food and fuel — without enforcement or incentives, short-term gain wins",
                "costs, delayed benefits, coordination problems and immediate needs block adoption",
              ]),
              "Cost, delayed benefits, coordination and immediate needs hinder adoption",
              ["Economic and social barriers required."],
            ),
            q1(
              "geo10b-sust-22",
              "advanced",
              "Propose a conservation plan for a degraded catchment area in Kenya.",
              text([
                "ban or control cultivation on steep slopes; plant trees and grass on bare land; build check dams and terraces; protect the riverbank; involve the community in a water user association; monitor progress",
                "reforestation, terracing, check dams, community involvement, monitoring",
              ]),
              "e.g. reforestation, terracing, check dams and community management",
              ["Any comprehensive catchment plan."],
            ),
            bq({
              key: "geo10b-sust-23",
              difficulty: "advanced",
              prompt:
                "Lake Victoria faces pollution from sewage, farm chemicals and waste. Analyse the causes and recommend three solutions.",
              answer: text([
                "causes: untreated sewage, agrochemical run-off, plastic and industrial waste entering the lake; solutions: treat sewage before discharge, regulate agrochemicals and buffer zones, clean-up campaigns and enforce anti-pollution laws",
                "sewage, agrochemicals, waste; treat effluent, regulate chemicals, enforce laws",
              ]),
              finalAnswer:
                "e.g. sewage and chemicals pollute the lake; treat effluent, regulate run-off and enforce laws",
              steps: [
                [
                  "Identify the pollution sources.",
                  "Sewage, agrochemicals, waste, industry.",
                  "A1",
                ],
                [
                  "Recommend a solution to pollution.",
                  "Treatment, regulation or enforcement.",
                  "A1",
                ],
                [
                  "Recommend a second solution.",
                  "Another valid solution.",
                  "A1",
                ],
              ],
              notes: ["Accept any three valid solutions to lake pollution."],
            }),
          ],
        }),
      ],
    },
  ],
};
