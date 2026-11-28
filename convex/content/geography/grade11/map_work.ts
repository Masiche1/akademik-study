import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Geography, additional strand: Map Work and Cartography. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const mapElementsTable = table(
  ["Element", "What it shows", "Example"],
  [
    ["Title", "Name of the map", "Map of Kenya"],
    [
      "Scale",
      "Ratio of map distance to ground distance",
      "1:50,000 means 1 cm = 500 m",
    ],
    [
      "Legend/key",
      "Symbols used on the map",
      "Blue line = river, black dot = town",
    ],
    ["Direction", "Orientation of the map", "North arrow or compass rose"],
    ["Grid references", "Location coordinates", "36P 123456"],
  ],
  "Elements of a map",
);

const scaleFlow = flow(
  "Using map scale",
  [
    ["Read the scale", "Note the representative fraction (e.g. 1:50,000)."],
    ["Measure map distance", "Use a ruler to measure between two points."],
    ["Apply the scale", "Multiply map distance by the scale denominator."],
    ["Convert units", "Convert to km or m as needed."],
  ],
  { caption: "Scale converts map measurements to real-world distances." },
);

export const mapWork: StrandSeed = {
  slug: "map-work",
  title: "Map Work",
  subStrands: [
    {
      slug: "elements-of-a-map",
      title: "Elements of a Map",
      description:
        "Identify the essential elements of a map and their functions.",
      concepts: [
        makeConcept({
          slug: "elements-and-scale-of-maps",
          title: "Elements and scale of maps",
          summary:
            "Identify map elements and use scale to calculate real distances.",
          lesson: {
            objectives: [
              "Identify essential elements of a map",
              "Explain the function of each element",
              "Use map scale to calculate distances",
            ],
            explanation: [
              "A map is a reduced representation of an area. Essential elements include: title, scale, legend (key), direction, boundaries and grid references. Without these, a map cannot be properly interpreted.",
              "The scale shows the relationship between map distance and ground distance. A scale of 1:50,000 means 1 cm on the map = 50,000 cm = 500 m on the ground. Large-scale maps (1:5,000) show more detail; small-scale maps (1:1,000,000) show larger areas.",
              "The legend explains symbols used on the map — a blue line might be a river, a black dot a town, a green area a forest. The direction indicator (north arrow) shows orientation. Grid references locate features precisely.",
              "To calculate distance: measure the map distance with a ruler, multiply by the scale denominator, then convert to appropriate units. For example, 4 cm on a 1:50,000 map = 4 × 500 m = 2 km.",
            ],
            keyFacts: [
              { title: "Title", statement: "Name and subject of the map." },
              {
                title: "Scale",
                statement: "Ratio of map distance to ground distance.",
              },
              {
                title: "Legend",
                statement: "Explains symbols used on the map.",
              },
              {
                title: "Direction",
                statement: "Shows orientation, usually with a north arrow.",
              },
              {
                title: "Grid reference",
                statement: "Coordinates to locate features precisely.",
              },
            ],
            workedExample: {
              problem:
                "On a 1:25,000 map, two towns are 6 cm apart. Calculate the real distance.",
              steps: [
                "1 cm = 25,000 cm = 250 m on ground.",
                "6 cm × 250 m = 1,500 m = 1.5 km.",
              ],
              answer: "1.5 km",
            },
            commonMistakes: [
              "Confusing large-scale and small-scale maps",
              "Forgetting to convert cm to km or m",
              "Not checking the legend before interpreting symbols",
            ],
            realLifeLink:
              "Kenyan surveyors and planners use maps with scale and grid references for land planning and construction.",
            diagrams: [mapElementsTable, scaleFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Scale",
              statement: "Ratio of map distance to ground distance.",
            },
            {
              kind: "definition",
              title: "Legend",
              statement: "Key explaining symbols on a map.",
            },
            {
              kind: "principle",
              title: "Map reading",
              statement:
                "Always check title, scale, legend and direction before interpreting.",
            },
          ],
          questions: [
            vq({
              key: "geo11-map-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: mapElementsTable,
              answer: mcq(["Title", "Scale", "Legend", "Direction"], 2),
              finalAnswer: "Legend",
              steps: [
                s("Legend explains the symbols", "Recall map elements.", "B1"),
              ],
            }),
            vq({
              key: "geo11-map-2",
              difficulty: "foundation",
              prompt: "On a 1:50,000 map, 1 cm represents:",
              answer: mcq(["50 m", "500 m", "5 km", "50 km"], 1),
              finalAnswer: "500 m",
              steps: [
                s(
                  "1:50,000 means 1 cm = 50,000 cm = 500 m",
                  "Apply scale.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo11-map-3",
              difficulty: "standard",
              prompt:
                "On a 1:25,000 map, two schools are 8 cm apart. Calculate the real distance in km.",
              answer: num(2, "km"),
              finalAnswer: "2 km",
              steps: [
                s("8 cm × 250 m/cm = 2,000 m", "Apply scale.", "M1"),
                s("2,000 m = 2 km", "Convert units.", "A1"),
              ],
            }),
            vq({
              key: "geo11-map-4",
              difficulty: "standard",
              prompt: "State two functions of a map legend.",
              answer: text(
                "it explains symbols used on the map and helps interpret features",
                "explains symbols and helps interpret",
              ),
              finalAnswer:
                "It explains symbols and helps interpret map features",
              steps: [
                s("Name one function", "Explain symbols.", "B1"),
                s("Name another", "Help interpret features.", "B1"),
              ],
            }),
            vq({
              key: "geo11-map-5",
              difficulty: "advanced",
              prompt:
                "A map has scale 1:10,000. A farmer measures 5 cm from his home to the nearest market on the map. Calculate the real distance and suggest why this distance matters.",
              answer: text(
                "5 cm × 100 m/cm = 500 m; short distance means easy access to market for selling produce",
                "500 m; easy access to market",
              ),
              finalAnswer: "500 m; short distance means easy market access",
              steps: [
                s("Calculate distance", "5 × 100 = 500 m.", "M1"),
                s("Explain significance", "Easy access to market.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "map-projections-and-gis",
          title: "Map projections and GIS",
          summary: "Explain map projections and the role of GIS in geography.",
          lesson: {
            objectives: [
              "Explain why map projections are needed",
              "Describe types of map projections",
              "Explain the role of GIS in geography",
            ],
            explanation: [
              "The Earth is round (spherical), but maps are flat. Map projections are methods of representing the Earth's curved surface on a flat plane. No projection is perfect — each distorts shape, area, distance or direction differently.",
              "Common projections include Mercator (preserves angles, distorts areas near poles), Peters (equal-area but distorts shapes), and Robinson (compromise). Kenya often uses the UTM (Universal Transverse Mercator) projection for accurate surveying.",
              "GIS (Geographic Information System) is a computer system for capturing, storing, analysing and displaying geographic data. GIS combines maps with data about population, rainfall, soil and infrastructure to support planning and decision-making.",
              "GIS is used in Kenya for land-use planning, disaster management, agriculture (crop mapping), urban planning and resource management. It helps answer 'where' questions: where are the floods? Where should schools be built?",
            ],
            keyFacts: [
              {
                title: "Map projection",
                statement:
                  "Method of representing Earth's curved surface on a flat map.",
              },
              {
                title: "Distortion",
                statement:
                  "All projections distort some property (shape, area, distance, direction).",
              },
              {
                title: "GIS",
                statement:
                  "Computer system for geographic data analysis and display.",
              },
              {
                title: "GIS applications",
                statement:
                  "Land planning, agriculture, disaster management, urban planning.",
              },
            ],
            workedExample: {
              problem: "Why can't a flat map perfectly represent the Earth?",
              steps: [
                "The Earth is spherical; maps are flat.",
                "Flattening causes distortion of shape, area or distance.",
              ],
              answer:
                "Because the Earth is curved and maps are flat, causing distortion",
            },
            commonMistakes: [
              "Thinking all maps are equally accurate — projections distort differently",
              "Confusing GIS with just maps — GIS includes data analysis",
              "Ignoring that scale choice affects accuracy",
            ],
            realLifeLink:
              "Kenya's National Land Commission uses GIS to map land parcels and resolve boundary disputes.",
            diagrams: [mapElementsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Map projection",
              statement:
                "Method of representing Earth's surface on a flat map.",
            },
            {
              kind: "definition",
              title: "GIS",
              statement:
                "System for capturing, analysing and displaying geographic data.",
            },
            {
              kind: "principle",
              title: "Distortion",
              statement:
                "All projections distort some aspect of the Earth's surface.",
            },
          ],
          questions: [
            vq({
              key: "geo11-gis-1",
              difficulty: "foundation",
              prompt: "A map projection is needed because:",
              answer: mcq(
                [
                  "Maps are too expensive",
                  "The Earth is curved and maps are flat",
                  "People prefer flat maps",
                  "Computers cannot draw curves",
                ],
                1,
              ),
              finalAnswer: "The Earth is curved and maps are flat",
              steps: [
                s(
                  "Projection solves the flat-vs-curved problem",
                  "Recall the reason.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo11-gis-2",
              difficulty: "foundation",
              prompt: "GIS stands for:",
              answer: mcq(
                [
                  "Global Information System",
                  "Geographic Information System",
                  "General Infrastructure Survey",
                  "Government Inspection Service",
                ],
                1,
              ),
              finalAnswer: "Geographic Information System",
              steps: [
                s(
                  "GIS = Geographic Information System",
                  "Recall the acronym.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo11-gis-3",
              difficulty: "standard",
              prompt:
                "Explain one advantage of GIS over traditional paper maps.",
              answer: text(
                "GIS can analyse and display multiple layers of data (population, rainfall, roads) for better planning",
                "GIS analyses multiple data layers for planning",
              ),
              finalAnswer:
                "GIS can analyse multiple data layers for better planning",
              steps: [
                s(
                  "Identify GIS capability",
                  "Data layering and analysis.",
                  "M1",
                ),
                s("State advantage", "Better planning and decisions.", "A1"),
              ],
            }),
            vq({
              key: "geo11-gis-4",
              difficulty: "standard",
              prompt: "State two uses of GIS in Kenya.",
              answer: text(
                "land-use planning and disaster management; also agriculture and urban planning",
                "land planning and disaster management",
              ),
              finalAnswer: "Land-use planning and disaster management",
              steps: [
                s("Name one use", "Land planning.", "B1"),
                s("Name another", "Disaster management.", "B1"),
              ],
            }),
            vq({
              key: "geo11-gis-5",
              difficulty: "advanced",
              prompt:
                "A county wants to build new schools. Explain how GIS could help decide locations.",
              answer: text(
                "GIS can map population density, existing schools, roads and terrain to identify underserved areas with good access",
                "map population, schools and access to find underserved areas",
              ),
              finalAnswer:
                "GIS maps population density, existing schools and access to find underserved areas",
              steps: [
                s("Identify data needed", "Population, schools, roads.", "M1"),
                s(
                  "Explain the benefit",
                  "Find underserved areas for new schools.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
