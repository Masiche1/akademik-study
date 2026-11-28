import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Geography, Strand 1: Practical Geography.
 * Sub-strands: Introduction to Geography; Map Reading and Interpretation;
 * Statistical Methods. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const branchesTable = table(
  ["Branch", "What it studies"],
  [
    ["Geomorphology", "Landforms and the processes that shape them"],
    ["Climatology", "Weather and climate patterns"],
    ["Biogeography", "The distribution of plants and animals"],
    ["Economic geography", "How people use resources and make a living"],
    ["Population geography", "The distribution, growth and movement of people"],
    ["Political geography", "Boundaries, states and political organisation"],
  ],
  "Branches of geography",
);

const mapFeaturesTable = table(
  ["Map feature", "What it tells you"],
  [
    ["Scale", "The ratio between map distance and ground distance"],
    ["Grid references", "A code that locates any point on the map"],
    ["Contour lines", "Lines joining points of equal height"],
    [
      "Symbols and legend",
      "Signs that stand for features such as roads, rivers and buildings",
    ],
    ["Direction", "Usually shown by a north arrow or compass rose"],
  ],
  "Key features of a map",
);

const statsFlow = flow(
  "From raw data to a conclusion in geography",
  [
    ["Collect data", "Measure rainfall, count people, record crop yields."],
    ["Organise data", "Sort results into tables and charts."],
    ["Calculate statistics", "Find totals, averages and percentages."],
    ["Interpret", "Look for patterns and trends in the results."],
    ["Conclude", "Explain what the data means and suggest actions."],
  ],
  {
    caption:
      "Geography uses statistics to turn measurements into evidence for decisions.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Practical Geography                                          */
/* ------------------------------------------------------------------ */

export const practicalGeography: StrandSeed = {
  slug: "practical-geography",
  title: "Practical Geography",
  subStrands: [
    {
      slug: "introduction-to-geography",
      title: "Introduction to Geography",
      description:
        "Understand what geography studies, its branches, and how it helps solve real-world problems.",
      concepts: [
        makeConcept({
          slug: "scope-and-branches-of-geography",
          title: "The scope and branches of geography",
          summary:
            "Define geography, distinguish its physical and human branches, and explain how geographic skills solve real problems.",
          lesson: {
            objectives: [
              "Define geography and its core themes",
              "Distinguish physical from human geography",
              "Name the branches of geography and give examples",
            ],
            explanation: [
              "Geography is the study of the Earth, its people and the relationships between them, in the context of place, space, environment and time. It asks where things are, why they are there, how they interact and how they change. Geographers study both the natural environment — landforms, weather, water, plants and animals — and human activities — farming, settlement, trade, transport and government.",
              "Geography has two main branches. Physical geography studies the natural environment: landforms and the processes that shape them (geomorphology), weather and climate (climatology), and the distribution of plants and animals (biogeography). Human geography studies people: how they make a living (economic geography), where they live and move (population geography), and how they organise territory (political geography).",
              "What makes geography practical is its set of skills — map work, fieldwork, statistics, surveys and Geographic Information Systems (GIS). These skills turn questions into evidence. A county planning office uses GIS to decide where to build a school or borehole; a farmer uses weather maps to choose planting dates; a trader uses population maps to find new markets.",
              "Geography also helps us understand global challenges. Climate change, food security, water shortages and rapid urbanisation are all geographic problems — they involve the interaction of environment and people across place and time. Learning geography equips learners to analyse these issues and contribute to solutions.",
            ],
            keyFacts: [
              {
                title: "Geography",
                statement:
                  "The study of the Earth, people and their relationships in the context of place, space, environment and time.",
              },
              {
                title: "Physical geography",
                statement:
                  "Studies the natural environment — landforms, climate, plants and animals.",
              },
              {
                title: "Human geography",
                statement:
                  "Studies people — settlement, economy, population and politics.",
              },
              {
                title: "Geographic skills",
                statement:
                  "Map work, fieldwork, statistics, surveys and GIS turn questions into evidence.",
              },
            ],
            workedExample: {
              problem:
                "Classify each topic as physical or human geography: (a) river erosion forming a gorge, (b) migration from rural areas to towns, (c) distribution of rainfall in Kenya.",
              steps: [
                "River erosion and rainfall are natural processes — physical geography.",
                "Migration of people is a human activity — human geography.",
              ],
              answer:
                "(a) and (c) are physical geography; (b) is human geography.",
            },
            commonMistakes: [
              "Thinking geography is only about maps — maps are one skill; geography also studies processes and relationships",
              "Confusing physical and human geography",
              "Believing geography only describes places — it explains why things happen and predicts change",
            ],
            realLifeLink:
              "When Nairobi's population exploded, geographers mapped informal settlements, studied land use and population growth, and their findings helped county governments plan housing and services.",
            diagrams: [branchesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Geography",
              statement:
                "The study of the Earth, people and their relationships in place, space, environment and time.",
            },
            {
              kind: "definition",
              title: "Physical geography",
              statement: "The branch studying the natural environment.",
            },
            {
              kind: "definition",
              title: "Human geography",
              statement: "The branch studying human activities and settlement.",
            },
            {
              kind: "property",
              title: "Branches",
              statement:
                "Geomorphology, climatology, biogeography (physical); economic, population, political (human).",
            },
          ],
          questions: [
            vq({
              key: "geo10-intro-1",
              difficulty: "foundation",
              prompt: "Which of the following best defines geography?",
              answer: mcq(
                [
                  "The study of maps only",
                  "The study of the Earth, people and their relationships",
                  "The study of history",
                  "The study of rocks only",
                ],
                1,
              ),
              finalAnswer:
                "The study of the Earth, people and their relationships",
              steps: [
                s(
                  "Recall the definition of geography.",
                  "Core definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-intro-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Branch", "Example topic"],
                [
                  ["Physical geography", "River erosion"],
                  ["Human geography", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Distribution of rainfall",
                  "Migration from rural to urban areas",
                  "Formation of volcanic mountains",
                  "Types of soil",
                ],
                1,
              ),
              finalAnswer: "Migration from rural to urban areas",
              steps: [
                s(
                  "Migration is a human activity, so it is human geography",
                  "Classify the topic.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-intro-3",
              difficulty: "standard",
              prompt:
                "Name two branches of physical geography and one branch of human geography.",
              answer: text(
                "physical: e.g. geomorphology, climatology, biogeography; human: e.g. economic, population or political geography",
                "any two physical branches and one human branch",
              ),
              finalAnswer:
                "Two physical branches (e.g. geomorphology, climatology) and one human branch (e.g. population geography)",
              steps: [
                s(
                  "Name two correct physical branches",
                  "Recall branches.",
                  "B1",
                ),
                s("Name one correct human branch", "Recall branches.", "B1"),
              ],
            }),
            vq({
              key: "geo10-intro-4",
              difficulty: "standard",
              prompt:
                "Explain how geographical skills help county governments plan development.",
              answer: text(
                "geographers use maps, GIS, surveys and statistics to show where people live, where resources are and where services are needed, so governments can site schools, hospitals and boreholes where they are most needed",
                "geographic data helps locate services and resources efficiently",
              ),
              finalAnswer:
                "Geographic skills map population and resources so services can be sited where they are needed",
              steps: [
                s(
                  "Explain the skills used",
                  "Maps, GIS, surveys, statistics.",
                  "M1",
                ),
                s(
                  "Give a planning application",
                  "Siting schools/hospitals/boreholes.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo10-intro-5",
              difficulty: "advanced",
              prompt:
                "Discuss why geography is described as an integrative subject, using two examples.",
              answer: text(
                "it integrates natural and social sciences: e.g. studying drought involves climatology (physical) and its effects on food production and migration (human); studying cities involves geology and drainage (physical) and population growth and economic activity (human)",
                "it combines physical and human factors, e.g. drought affects climate and food/migration; cities combine drainage and population/economy",
              ),
              finalAnswer:
                "Geography integrates physical and human factors — e.g. drought (climate + food + migration) and cities (drainage + population + economy)",
              steps: [
                s(
                  "Explain the integration idea",
                  "Natural + human factors together.",
                  "M1",
                ),
                s(
                  "Give two correct examples",
                  "Drought and cities or similar.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "map-reading-and-interpretation",
      title: "Map Reading and Interpretation",
      description:
        "Learn to use scale, grid references, contours, symbols and direction to read and interpret maps.",
      concepts: [
        makeConcept({
          slug: "reading-and-interpreting-maps",
          title: "Reading and interpreting maps",
          summary:
            "Use scale, grid references, contour lines, symbols and direction to extract information from maps.",
          lesson: {
            objectives: [
              "Identify the key features of a map",
              "Use scale to convert map distances to ground distances",
              "Use grid references and contours to locate places and describe relief",
            ],
            explanation: [
              "A map is a reduced, simplified representation of an area. Every map has a title, a scale, a legend (key) of symbols, a north arrow for direction, and often a grid for location. Reading a map means extracting information from these features to answer questions about the real world.",
              "Scale states the relationship between distance on the map and distance on the ground — for example 1:50,000 means 1 cm on the map represents 50,000 cm (500 m) on the ground. To find a real distance, measure the map distance and multiply by the scale's second number, then convert to kilometres or metres.",
              "A grid divides the map into squares labelled with numbers and letters. A four-figure grid reference gives the easting (along the bottom) and northing (up the side) of a square; a six-figure reference pinpoints a point within it. Contour lines join points of equal height: closely spaced contours mean steep slopes, widely spaced contours mean gentle slopes, and closed contours with increasing values inward indicate hills.",
              "Map symbols stand for features such as roads, rivers, buildings, forests and schools, and the legend explains them. Direction is shown by a north arrow or compass rose. Interpreting a map means combining all these — for example, 'the school is 2 km north-east of the market on gently sloping land' uses scale, direction, symbols and contours together.",
            ],
            keyFacts: [
              {
                title: "Scale",
                statement:
                  "Ratio of map distance to ground distance; 1:50,000 means 1 cm = 500 m.",
              },
              {
                title: "Grid reference",
                statement:
                  "Easting then northing; four figures locate a square, six figures a point.",
              },
              {
                title: "Contour lines",
                statement:
                  "Join points of equal height; close spacing = steep, wide spacing = gentle.",
              },
              {
                title: "Legend",
                statement: "Explains the symbols used on the map.",
              },
            ],
            workedExample: {
              problem:
                "On a map with scale 1:50,000, two market towns are 4 cm apart. How far apart are they on the ground?",
              steps: [
                "Ground distance = map distance × scale denominator.",
                "4 cm × 50,000 = 200,000 cm = 2,000 m = 2 km.",
              ],
              answer: "2 km",
            },
            commonMistakes: [
              "Reading the grid reference in the wrong order — easting comes before northing",
              "Forgetting to convert centimetres to kilometres when using scale",
              "Thinking widely spaced contours are steep — they are gentle; close spacing is steep",
              "Ignoring the legend and guessing what symbols mean",
            ],
            realLifeLink:
              "Hikers and rescue teams rely on Ordnance Survey and topographic maps: contour spacing warns them of cliffs, and grid references let them call for help with an exact location.",
            diagrams: [mapFeaturesTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Scale",
              statement:
                "1:50,000 means 1 cm on the map equals 500 m on the ground.",
            },
            {
              kind: "convention",
              title: "Grid reference",
              statement:
                "Easting first, then northing; four figures = square, six figures = point.",
            },
            {
              kind: "property",
              title: "Contours",
              statement:
                "Close spacing indicates steep slopes; wide spacing indicates gentle slopes.",
            },
            {
              kind: "definition",
              title: "Legend",
              statement: "The key explaining the map's symbols.",
            },
          ],
          questions: [
            vq({
              key: "geo10-map-1",
              difficulty: "foundation",
              prompt:
                "On a map of scale 1:50,000, what ground distance does 1 cm represent?",
              answer: mcq(["50 m", "500 m", "5 km", "50 km"], 1),
              finalAnswer: "500 m",
              steps: [s("50,000 cm = 500 m", "Convert using the scale.", "B1")],
            }),
            vq({
              key: "geo10-map-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Map feature", "Purpose"],
                [
                  ["Scale", "Shows map-to-ground distance"],
                  ["?", "Explains the map symbols"],
                  ["Contour lines", "Show points of equal height"],
                ],
              ),
              answer: mcq(
                ["Title", "Legend (key)", "North arrow", "Border"],
                1,
              ),
              finalAnswer: "Legend (key)",
              steps: [
                s("The legend explains symbols", "Recall map features.", "B1"),
              ],
            }),
            vq({
              key: "geo10-map-3",
              difficulty: "standard",
              prompt:
                "Two towns are 6 cm apart on a 1:50,000 map. Calculate the real distance between them in kilometres.",
              answer: { type: "numeric", value: 3, unit: "km" },
              finalAnswer: "3 km",
              steps: [
                s(
                  "Ground distance = 6 cm × 50,000 = 300,000 cm",
                  "Apply the scale.",
                  "M1",
                ),
                s(
                  "300,000 cm = 3,000 m = 3 km",
                  "Convert to kilometres.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo10-map-4",
              difficulty: "standard",
              prompt:
                "On a topographic map, contour lines are close together in one area and far apart in another. What does this tell you about the land?",
              answer: text(
                "close contours mean steep slopes; widely spaced contours mean gentle slopes",
                "steep where contours are close, gentle where they are far apart",
              ),
              finalAnswer:
                "Steep slopes where contours are close together; gentle slopes where they are far apart",
              steps: [
                s(
                  "Link close spacing to steepness",
                  "Contour interpretation.",
                  "B1",
                ),
                s(
                  "Link wide spacing to gentleness",
                  "Contour interpretation.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-map-5",
              difficulty: "advanced",
              prompt:
                "Explain why a six-figure grid reference is more accurate than a four-figure grid reference for locating a feature on a map.",
              answer: text(
                "a four-figure reference identifies only the 1 km square containing the feature, while a six-figure reference divides that square into tenths and pinpoints the feature within about 100 m",
                "six figures locates a point within the square; four figures only the square",
              ),
              finalAnswer:
                "Four figures locate a 1 km square; six figures pinpoint a point within about 100 m",
              steps: [
                s(
                  "Explain what four figures give",
                  "The grid square only.",
                  "M1",
                ),
                s(
                  "Explain what six figures add",
                  "Position within the square.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "statistical-methods",
      title: "Statistical Methods",
      description:
        "Collect, organise, present and interpret geographical data using tables, graphs and averages.",
      concepts: [
        makeConcept({
          slug: "statistical-methods-in-geography",
          title: "Statistical methods in geography",
          summary:
            "Use data collection, sampling, tables, graphs and averages to analyse geographical information.",
          lesson: {
            objectives: [
              "Distinguish primary from secondary data and describe sampling",
              "Present data using tables and graphs",
              "Calculate and interpret mean, median and mode",
            ],
            explanation: [
              "Geography depends on data. Primary data is collected first-hand — rainfall readings from a weather station, a questionnaire survey of farmers, or counts of vehicles on a road. Secondary data already exists — census reports, satellite images, published climate records. Both are useful; primary data is specific to your study, while secondary data saves time and covers wider areas.",
              "When a population is too large to measure, geographers sample it — study a representative part. A good sample is large enough and chosen fairly, for example every tenth household in a village or a random selection of schools in a county. Biased samples, like only interviewing people near the market, give misleading results.",
              "Data is presented in tables and graphs to reveal patterns. Tables list values exactly; bar charts compare categories, line graphs show change over time, pie charts show proportions of a whole, and histograms show frequency distributions. Choosing the right graph matters: a pie chart suits shares of a total, while a line graph suits trends.",
              "Summary statistics compress data into single numbers. The mean is the total divided by the count — useful but sensitive to extreme values. The median is the middle value when data is ordered — better for skewed data. The mode is the most frequent value. Interpretation means reading beyond the numbers: a rising line on a rainfall graph may signal a wetting trend that affects farming.",
            ],
            keyFacts: [
              {
                title: "Primary data",
                statement: "Collected first-hand for your own study.",
              },
              {
                title: "Secondary data",
                statement:
                  "Already published — census, satellite images, records.",
              },
              {
                title: "Mean",
                statement:
                  "Sum of values divided by the count; sensitive to extremes.",
              },
              {
                title: "Median",
                statement:
                  "The middle value of ordered data; better for skewed data.",
              },
            ],
            workedExample: {
              problem:
                "A geographer records monthly rainfall (mm) at a station: 20, 35, 40, 60, 120. Find the mean and median.",
              steps: [
                "Mean = (20+35+40+60+120) ÷ 5 = 275 ÷ 5 = 55 mm.",
                "Ordered data is already sorted; the median is the middle value = 40 mm.",
              ],
              answer: "Mean = 55 mm; median = 40 mm",
            },
            commonMistakes: [
              "Using a biased sample, like only interviewing people at the market",
              "Choosing the wrong graph — pie charts show shares, not trends",
              "Confusing mean and median — the mean is pulled by extreme values",
              "Presenting data without interpreting what it means",
            ],
            realLifeLink:
              "Kenya's national census uses sampling and statistics to estimate the population of every county, which determines how many MPs and government resources each county receives.",
            diagrams: [statsFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Primary data",
              statement: "Data collected first-hand for the study.",
            },
            {
              kind: "definition",
              title: "Sampling",
              statement: "Studying a representative part of a population.",
            },
            {
              kind: "formula",
              title: "Mean",
              statement:
                "$\\text{mean}=\\frac{\\text{sum of values}}{\\text{number of values}}$",
            },
            {
              kind: "definition",
              title: "Median",
              statement: "The middle value of data arranged in order.",
            },
          ],
          questions: [
            vq({
              key: "geo10-stat-1",
              difficulty: "foundation",
              prompt:
                "Rainfall records from a school weather station are an example of:",
              answer: mcq(
                ["Secondary data", "Primary data", "A sample", "An average"],
                1,
              ),
              finalAnswer: "Primary data",
              steps: [
                s(
                  "Data collected first-hand is primary data",
                  "Recall the data types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-stat-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Graph type", "Best for"],
                [
                  ["Bar chart", "Comparing categories"],
                  ["Line graph", "?"],
                  ["Pie chart", "Shares of a total"],
                ],
              ),
              answer: mcq(
                [
                  "Showing proportions of a whole",
                  "Showing change over time",
                  "Comparing unrelated categories",
                  "Showing frequency distribution",
                ],
                1,
              ),
              finalAnswer: "Showing change over time",
              steps: [
                s(
                  "Line graphs show trends over time",
                  "Match graph to purpose.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-stat-3",
              difficulty: "standard",
              prompt:
                "The temperatures (°C) recorded on five days are: 18, 22, 25, 30, 35. Calculate the mean temperature.",
              answer: { type: "numeric", value: 26, unit: "°C" },
              finalAnswer: "26 °C",
              steps: [
                s("Sum = 18+22+25+30+35 = 130", "Add the values.", "M1"),
                s("Mean = 130 ÷ 5 = 26 °C", "Divide by the count.", "A1"),
              ],
            }),
            vq({
              key: "geo10-stat-4",
              difficulty: "standard",
              prompt:
                "Explain why a geographer studying all secondary schools in Kenya might survey only 50 of them.",
              answer: text(
                "surveying every school is too costly and time-consuming, so a representative sample of 50 schools gives reliable results much faster",
                "sampling saves time and cost while giving representative results",
              ),
              finalAnswer:
                "A sample of 50 schools is faster and cheaper while still giving representative results",
              steps: [
                s(
                  "Explain why a sample is needed",
                  "Population too large to measure all.",
                  "M1",
                ),
                s(
                  "State the benefit",
                  "Faster, cheaper, still representative.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo10-stat-5",
              difficulty: "advanced",
              prompt:
                "The monthly rainfall figures (mm) at a station are: 10, 15, 12, 8, 200. Explain why the median might describe the typical month better than the mean, and calculate both.",
              answer: text(
                "mean = (10+15+12+8+200) ÷ 5 = 245 ÷ 5 = 49 mm; median = 12 mm (ordered: 8,10,12,15,200); the extreme 200 mm rainfall pulls the mean up, so the median better represents a typical month",
                "mean 49 mm vs median 12 mm; the outlier inflates the mean",
              ),
              finalAnswer:
                "Mean = 49 mm, median = 12 mm; the 200 mm outlier makes the mean misleading, so the median is better",
              steps: [
                s("Calculate the mean correctly", "245 ÷ 5 = 49.", "M1"),
                s(
                  "Calculate the median and explain the outlier effect",
                  "Median 12; 200 skews the mean.",
                  "A1",
                ),
              ],
              notes: [
                "Both values must be correct and the explanation must mention the extreme value.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
