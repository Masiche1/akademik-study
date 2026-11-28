import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Geography.
 * Strands: Physical Geography; Human Geography. */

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

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const plateTable = table(
  ["Boundary type", "Movement", "Feature / example"],
  [
    [
      "Constructive (divergent)",
      "Plates move apart",
      "Mid-ocean ridges, rift valleys",
    ],
    [
      "Destructive (convergent)",
      "Plates collide",
      "Fold mountains, trenches, volcanoes",
    ],
    [
      "Conservative (transform)",
      "Plates slide past each other",
      "Faults, earthquakes",
    ],
  ],
  "Types of plate boundaries",
);

const landformsTable = table(
  ["Landform", "Formed by", "Example"],
  [
    ["Fold mountains", "Collision of plates", "Mount Kenya, Atlas Mountains"],
    ["Rift valleys", "Divergence of plates", "East African Rift"],
    [
      "Volcanic mountains",
      "Eruptions at constructive boundaries",
      "Mount Kilimanjaro",
    ],
    ["Trenches", "Subduction at destructive boundaries", "Mariana Trench"],
  ],
  "Landforms and their formation",
);

const populationTable = table(
  ["Concept", "Meaning", "Kenya example"],
  [
    [
      "Population distribution",
      "How people are spread over an area",
      "High density in Central Kenya, low in ASALs",
    ],
    [
      "Population density",
      "Number of people per unit area",
      "People per square kilometre",
    ],
    [
      "Settlement pattern",
      "Arrangement of buildings/homes",
      "Nucleated, linear, dispersed",
    ],
    ["Urbanisation", "Growth of towns and cities", "Nairobi, Mombasa, Kisumu"],
  ],
  "Population and settlement concepts",
);

/* ------------------------------------------------------------------ */
/* Strand: Physical Geography                                           */
/* ------------------------------------------------------------------ */

export const physicalGeography11: StrandSeed = {
  slug: "physical-geography",
  title: "Physical Geography",
  subStrands: [
    {
      slug: "plate-tectonics-and-landforms",
      title: "Plate Tectonics and Landforms",
      description:
        "Explain plate tectonics and how landforms such as mountains and rift valleys are formed.",
      concepts: [
        makeConcept({
          slug: "plate-tectonics-and-landform-formation",
          title: "Plate tectonics and landform formation",
          summary:
            "Describe plate boundaries and explain how mountains, rift valleys and volcanoes form.",
          lesson: {
            objectives: [
              "State the theory of plate tectonics",
              "Identify the three types of plate boundaries",
              "Relate boundary types to landforms such as mountains and rift valleys",
            ],
            explanation: [
              "Plate tectonics is the theory that Earth's lithosphere is divided into large plates that move slowly over the semi-fluid asthenosphere below. This movement causes earthquakes, volcanoes and the formation of landforms.",
              "There are three main boundary types. Constructive (divergent) boundaries occur where plates move apart — magma rises to fill the gap, creating mid-ocean ridges and rift valleys. Destructive (convergent) boundaries occur where plates collide — one may be forced under another (subduction), creating fold mountains, trenches and volcanoes. Conservative (transform) boundaries occur where plates slide past each other, causing earthquakes along faults.",
              "Kenya sits on the East African Rift, a divergent boundary where the African plate is splitting. This has created the Great Rift Valley, volcanic mountains like Mount Kilimanjaro and Mount Kenya, and geothermal activity. Understanding plate tectonics explains why East Africa has many volcanoes and earthquakes.",
              "Landforms are shaped by internal forces (tectonics, volcanism) and external forces (weathering, erosion). Plate tectonics explains the internal forces; rivers, glaciers and wind explain the external ones.",
            ],
            keyFacts: [
              {
                title: "Plate tectonics",
                statement:
                  "Theory that Earth's lithosphere is divided into moving plates.",
              },
              {
                title: "Constructive boundary",
                statement:
                  "Plates move apart; creates ridges and rift valleys.",
              },
              {
                title: "Destructive boundary",
                statement:
                  "Plates collide; creates mountains, trenches and volcanoes.",
              },
              {
                title: "East African Rift",
                statement:
                  "Divergent boundary in Kenya causing rift valleys and volcanoes.",
              },
            ],
            workedExample: {
              problem: "Explain why Mount Kilimanjaro is a volcano.",
              steps: [
                "Mount Kilimanjaro is near the East African Rift, a divergent boundary.",
                "Magma rises along the rift and erupts, building a volcano.",
              ],
              answer:
                "It formed from magma rising along the divergent East African Rift",
            },
            commonMistakes: [
              "Thinking plates move quickly — they move a few centimetres per year",
              "Confusing constructive and destructive boundaries",
              "Ignoring that Kenya sits on a tectonic boundary",
            ],
            realLifeLink:
              "Kenya's geothermal power plants at Olkaria harness heat from the East African Rift, providing clean electricity.",
            diagrams: [plateTable, landformsTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Plate tectonics",
              statement:
                "Earth's lithosphere is divided into plates that move over the asthenosphere.",
            },
            {
              kind: "property",
              title: "Boundary types",
              statement:
                "Constructive (apart), destructive (collide), conservative (slide).",
            },
            {
              kind: "property",
              title: "Landforms",
              statement:
                "Mountains, rift valleys and volcanoes form at plate boundaries.",
            },
          ],
          questions: [
            vq({
              key: "geo11-phy-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Boundary type", "Movement"],
                [
                  ["Constructive", "Plates move apart"],
                  ["Destructive", "Plates collide"],
                  ["Conservative", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Plates move apart",
                  "Plates collide",
                  "Plates slide past each other",
                  "Plates stay still",
                ],
                2,
              ),
              finalAnswer: "Plates slide past each other",
              steps: [
                s(
                  "Conservative boundaries involve sliding past",
                  "Recall boundary types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo11-phy-2",
              difficulty: "foundation",
              prompt: "The East African Rift in Kenya is an example of:",
              answer: mcq(
                [
                  "Destructive boundary",
                  "Constructive boundary",
                  "Conservative boundary",
                  "No boundary",
                ],
                1,
              ),
              finalAnswer: "Constructive boundary",
              steps: [
                s(
                  "The Rift is where plates are moving apart",
                  "Identify the boundary type.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo11-phy-3",
              difficulty: "standard",
              prompt:
                "Explain how fold mountains such as the Atlas Mountains are formed.",
              answer: text(
                "fold mountains form at destructive plate boundaries where plates collide and rock layers are compressed and folded",
                "collision of plates compresses and folds rock layers",
              ),
              finalAnswer:
                "Fold mountains form when plates collide and compress/fold rock layers",
              steps: [
                s("Identify destructive boundary", "Plates collide.", "M1"),
                s(
                  "Explain compression and folding",
                  "Rock layers fold upward.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo11-phy-4",
              difficulty: "standard",
              prompt:
                "Why does Kenya experience volcanic activity and earthquakes?",
              answer: text(
                "Kenya lies on the East African Rift, a divergent plate boundary where magma rises and plates move, causing volcanoes and earthquakes",
                "East African Rift is a plate boundary with magma and movement",
              ),
              finalAnswer:
                "Kenya lies on the East African Rift, a plate boundary causing volcanoes and earthquakes",
              steps: [
                s(
                  "Locate Kenya on a plate boundary",
                  "East African Rift.",
                  "M1",
                ),
                s(
                  "Link to magma and movement",
                  "Volcanoes and earthquakes.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo11-phy-5",
              difficulty: "advanced",
              prompt:
                "Compare the landforms created at constructive and destructive plate boundaries.",
              answer: text(
                "constructive boundaries create rift valleys and mid-ocean ridges as plates move apart; destructive boundaries create fold mountains, trenches and volcanoes as plates collide",
                "constructive: rifts/ridges; destructive: mountains/trenches/volcanoes",
              ),
              finalAnswer:
                "Constructive boundaries form rift valleys and ridges; destructive boundaries form mountains, trenches and volcanoes",
              steps: [
                s("Describe constructive landforms", "Rifts, ridges.", "M1"),
                s(
                  "Describe destructive landforms",
                  "Mountains, trenches, volcanoes.",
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

/* ------------------------------------------------------------------ */
/* Strand: Human Geography                                              */
/* ------------------------------------------------------------------ */

export const humanGeography11: StrandSeed = {
  slug: "human-geography",
  title: "Human Geography",
  subStrands: [
    {
      slug: "population-and-settlement",
      title: "Population and Settlement",
      description:
        "Analyse population distribution, density and settlement patterns in Kenya.",
      concepts: [
        makeConcept({
          slug: "population-distribution-density-and-settlement",
          title: "Population distribution, density and settlement",
          summary:
            "Explain population distribution and density, and identify settlement patterns in Kenya.",
          lesson: {
            objectives: [
              "Define population distribution and density",
              "Describe settlement patterns: nucleated, linear and dispersed",
              "Explain factors affecting population distribution in Kenya",
            ],
            explanation: [
              "Population distribution is how people are spread across an area; population density is the number of people per unit area (e.g. per square kilometre). Kenya has uneven distribution — high densities in the highlands and Lake Victoria region, low densities in the arid and semi-arid lands (ASALs).",
              "Factors affecting distribution include climate, soil fertility, water availability, economic opportunities and infrastructure. The Kenyan highlands have cool temperatures, reliable rainfall and fertile soils, supporting dense populations and farming. ASALs have poor soils, erratic rainfall and limited water, so populations are sparse and pastoralism dominates.",
              "Settlement patterns describe how buildings and homes are arranged. Nucleated settlements have buildings clustered around a central point (e.g. a market or water source). Linear settlements follow a line such as a road or river. Dispersed settlements have scattered homesteads, common in pastoral areas.",
              "Urbanisation is the growth of towns and cities as people move from rural to urban areas. Nairobi, Mombasa and Kisumu are major urban centres. Urbanisation brings economic opportunities but also challenges like congestion, pollution and informal settlements.",
            ],
            keyFacts: [
              {
                title: "Population distribution",
                statement: "How people are spread over an area.",
              },
              {
                title: "Population density",
                statement: "Number of people per unit area.",
              },
              {
                title: "Nucleated settlement",
                statement: "Buildings clustered around a centre.",
              },
              {
                title: "Dispersed settlement",
                statement: "Scattered homesteads, common in pastoral areas.",
              },
              {
                title: "Urbanisation",
                statement: "Growth of towns and cities.",
              },
            ],
            workedExample: {
              problem:
                "A region has 500,000 people in 10,000 km². Calculate the population density.",
              steps: [
                "Density = population / area = 500,000 / 10,000.",
                "Density = 50 people per km².",
              ],
              answer: "50 people per km²",
            },
            commonMistakes: [
              "Confusing population size with density — density is per unit area",
              "Thinking all of Kenya is densely populated — ASALs are sparsely populated",
              "Ignoring factors like climate and soil in explaining distribution",
            ],
            realLifeLink:
              "Kenya's Vision 2030 aims to develop secondary towns to reduce pressure on Nairobi and promote balanced regional development.",
            diagrams: [populationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Population density",
              statement: "Number of people per unit area.",
            },
            {
              kind: "property",
              title: "Distribution factors",
              statement:
                "Climate, soil, water, economy and infrastructure affect where people live.",
            },
            {
              kind: "definition",
              title: "Settlement pattern",
              statement:
                "Arrangement of buildings: nucleated, linear or dispersed.",
            },
          ],
          questions: [
            vq({
              key: "geo11-hum-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Concept", "Meaning"],
                [
                  ["Population distribution", "How people are spread"],
                  ["Population density", "People per unit area"],
                  ["Nucleated settlement", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Scattered homesteads",
                  "Buildings clustered around a centre",
                  "Settlement along a road",
                  "People per km²",
                ],
                1,
              ),
              finalAnswer: "Buildings clustered around a centre",
              steps: [
                s(
                  "Nucleated means clustered around a centre",
                  "Recall settlement types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo11-hum-2",
              difficulty: "foundation",
              prompt: "Population density is calculated as:",
              answer: mcq(
                [
                  "Total population × area",
                  "Total population ÷ area",
                  "Area ÷ population",
                  "Population + area",
                ],
                1,
              ),
              finalAnswer: "Total population ÷ area",
              steps: [
                s(
                  "Density = population per unit area",
                  "Recall the formula.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo11-hum-3",
              difficulty: "standard",
              prompt:
                "A county has 2,000,000 people in 40,000 km². Calculate the population density.",
              answer: num(50, "people/km²"),
              finalAnswer: "50 people/km²",
              steps: [
                s("Density = 2,000,000 / 40,000", "Apply the formula.", "M1"),
                s("= 50 people/km²", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "geo11-hum-4",
              difficulty: "standard",
              prompt:
                "Explain why Kenya's highlands have higher population density than the ASALs.",
              answer: text(
                "highlands have reliable rainfall, fertile soils and better infrastructure, supporting farming and settlement; ASALs have poor soils, erratic rainfall and limited water",
                "highlands have better climate, soil and infrastructure",
              ),
              finalAnswer:
                "Highlands have reliable rainfall, fertile soils and infrastructure; ASALs are dry with poor soils",
              steps: [
                s(
                  "Give highland advantages",
                  "Rain, soil, infrastructure.",
                  "M1",
                ),
                s(
                  "Give ASAL disadvantages",
                  "Drought, poor soil, little water.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo11-hum-5",
              difficulty: "advanced",
              prompt:
                "Distinguish between nucleated and dispersed settlement patterns and give a Kenyan example of each.",
              answer: text(
                "nucleated: buildings clustered around a centre (e.g. a market town); dispersed: scattered homesteads (e.g. pastoral areas in northern Kenya)",
                "nucleated clustered, dispersed scattered",
              ),
              finalAnswer:
                "Nucleated settlements cluster around a centre; dispersed settlements have scattered homesteads",
              steps: [
                s("Define nucleated", "Clustered around centre.", "B1"),
                s(
                  "Define dispersed and give example",
                  "Scattered; pastoral north.",
                  "B1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
