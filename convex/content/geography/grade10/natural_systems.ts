import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Geography, Strand 2: Natural Systems and Processes.
 * Sub-strands: Rocks; Earth Movements; Vulcanicity. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const rockTable = table(
  ["Rock type", "How it forms", "Examples"],
  [
    [
      "Igneous",
      "Cooled from molten magma or lava",
      "Granite, basalt, obsidian",
    ],
    [
      "Sedimentary",
      "Compressed layers of sediment",
      "Limestone, sandstone, shale",
    ],
    [
      "Metamorphic",
      "Existing rocks changed by heat and pressure",
      "Marble, slate, gneiss",
    ],
  ],
  "The three main rock types",
);

const rockCycleFlow = flow(
  "The rock cycle",
  [
    ["Magma", "Molten rock beneath the surface."],
    ["Igneous rock", "Forms when magma or lava cools and solidifies."],
    ["Weathering and erosion", "Igneous rocks break down into sediments."],
    ["Sedimentary rock", "Sediments are compressed and cemented into layers."],
    ["Metamorphic rock", "Heat and pressure change existing rocks."],
    ["Melting", "Rocks melt back into magma, completing the cycle."],
  ],
  {
    cycle: true,
    caption:
      "Rocks are recycled: igneous, sedimentary and metamorphic rocks all transform into each other.",
  },
);

const plateFlow = flow(
  "Plate tectonics and landforms",
  [
    [
      "Plates move",
      "The Earth's lithosphere is broken into plates that float on the mantle.",
    ],
    [
      "Convergent boundaries",
      "Plates collide: mountains fold, trenches and volcanoes form.",
    ],
    [
      "Divergent boundaries",
      "Plates pull apart: rift valleys and mid-ocean ridges form.",
    ],
    [
      "Transform boundaries",
      "Plates slide past each other: earthquakes and faults occur.",
    ],
  ],
  {
    caption:
      "Plate movements build mountains, volcanoes, rift valleys and earthquakes.",
  },
);

const volcanoTable = table(
  ["Feature", "Description"],
  [
    ["Magma", "Molten rock beneath the Earth's surface"],
    ["Lava", "Magma that reaches the surface during an eruption"],
    ["Crater", "The bowl-shaped opening at the top of a volcano"],
    ["Caldera", "A large depression formed when a magma chamber collapses"],
    [
      "Volcanic gases",
      "Steam, carbon dioxide, sulphur dioxide released during eruptions",
    ],
    [
      "Pyroclastic flow",
      "Fast-moving hot ash and gas that destroys everything in its path",
    ],
  ],
  "Parts and products of a volcano",
);

/* ------------------------------------------------------------------ */
/* Strand: Natural Systems and Processes                               */
/* ------------------------------------------------------------------ */

export const naturalSystems: StrandSeed = {
  slug: "natural-systems-and-processes",
  title: "Natural Systems and Processes",
  subStrands: [
    {
      slug: "rocks",
      title: "Rocks",
      description:
        "Understand the three rock types, how they form and how the rock cycle transforms them.",
      concepts: [
        makeConcept({
          slug: "rock-types-and-the-rock-cycle",
          title: "Rock types and the rock cycle",
          summary:
            "Describe igneous, sedimentary and metamorphic rocks and explain how the rock cycle transforms them.",
          lesson: {
            objectives: [
              "Define and give examples of the three rock types",
              "Explain how each rock type forms",
              "Describe the rock cycle",
            ],
            explanation: [
              "Rocks are natural aggregates of minerals that form the Earth's crust. Geologists classify rocks into three main types based on how they form. Igneous rocks form when molten magma or lava cools and solidifies — granite forms underground from slow cooling, while basalt forms when lava cools quickly on the surface. Obsidian is volcanic glass, also igneous.",
              "Sedimentary rocks form from layers of sediment — sand, mud, shells and organic material — that are deposited, buried, compressed and cemented over time. Limestone forms from sea shells, sandstone from sand grains, and shale from compacted mud. Sedimentary rocks often contain fossils because they form where living things once existed.",
              "Metamorphic rocks form when existing rocks are changed by intense heat and pressure deep within the Earth, without melting. Limestone becomes marble, shale becomes slate, and sandstone becomes quartzite. The original rock's minerals are recrystallised into new forms.",
              "The rock cycle describes how rocks transform into each other. Magma cools into igneous rock; igneous rock weathers into sediments that become sedimentary rock; sedimentary rock heated and pressed becomes metamorphic rock; and any rock can melt back into magma. No rock type is permanent — all are stages in a continuous cycle driven by Earth's internal heat and surface processes.",
            ],
            keyFacts: [
              {
                title: "Igneous",
                statement: "Cooled magma or lava — e.g. granite, basalt.",
              },
              {
                title: "Sedimentary",
                statement: "Compressed sediments — e.g. limestone, sandstone.",
              },
              {
                title: "Metamorphic",
                statement: "Changed by heat and pressure — e.g. marble, slate.",
              },
              {
                title: "Rock cycle",
                statement:
                  "Igneous → sediments → sedimentary → metamorphic → magma.",
              },
            ],
            workedExample: {
              problem:
                "A geologist finds a rock with fossilised shells embedded in it. What type of rock is it, and why does it contain fossils?",
              steps: [
                "Fossils are preserved in sedimentary rocks, which form from accumulated sediments.",
                "Shells in limestone or similar sedimentary rock indicate ancient sea life.",
              ],
              answer:
                "A sedimentary rock — fossils are preserved because sedimentary rocks form where living things once lived.",
            },
            commonMistakes: [
              "Confusing igneous (from magma) with sedimentary (from sediments)",
              "Thinking metamorphic rocks melt — they change by heat and pressure WITHOUT melting",
              "Believing rock types are permanent — the rock cycle transforms them continuously",
              "Forgetting that sedimentary rocks often contain fossils",
            ],
            realLifeLink:
              "Kenya's Great Rift Valley exposes rocks from many stages of the rock cycle — geologists study them to understand how the Earth's crust has changed over millions of years.",
            diagrams: [rockTable, rockCycleFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Igneous rock",
              statement: "Forms from cooled magma or lava.",
            },
            {
              kind: "definition",
              title: "Sedimentary rock",
              statement: "Forms from compressed and cemented sediments.",
            },
            {
              kind: "definition",
              title: "Metamorphic rock",
              statement:
                "Forms when heat and pressure change existing rocks without melting.",
            },
            {
              kind: "principle",
              title: "Rock cycle",
              statement:
                "All rocks transform between igneous, sedimentary and metamorphic forms.",
            },
          ],
          questions: [
            vq({
              key: "geo10-rock-1",
              difficulty: "foundation",
              prompt: "Which rock type forms from cooled magma or lava?",
              answer: mcq(
                ["Sedimentary", "Metamorphic", "Igneous", "Organic"],
                2,
              ),
              finalAnswer: "Igneous",
              steps: [
                s(
                  "Igneous rocks form from cooled magma/lava",
                  "Recall the types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-rock-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Rock type", "Example"],
                [
                  ["Igneous", "Granite"],
                  ["Sedimentary", "?"],
                  ["Metamorphic", "Marble"],
                ],
              ),
              answer: mcq(["Basalt", "Limestone", "Slate", "Obsidian"], 1),
              finalAnswer: "Limestone",
              steps: [
                s(
                  "Limestone is a sedimentary rock",
                  "Match type to example.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-rock-3",
              difficulty: "standard",
              prompt: "Explain how sedimentary rocks form, giving one example.",
              answer: text(
                "layers of sediment — sand, mud, shells — are deposited, buried, compressed and cemented into rock over time; e.g. limestone forms from sea shells",
                "sediments compressed and cemented; e.g. limestone from shells",
              ),
              finalAnswer:
                "Sediments are compressed and cemented into rock; e.g. limestone from sea shells",
              steps: [
                s(
                  "Describe the formation process",
                  "Deposit, compress, cement.",
                  "M1",
                ),
                s("Give a correct example", "Limestone/sandstone/shale.", "A1"),
              ],
            }),
            vq({
              key: "geo10-rock-4",
              difficulty: "standard",
              prompt: "What is the rock cycle, and why is it called a 'cycle'?",
              answer: text(
                "the continuous process by which rocks transform between igneous, sedimentary and metamorphic forms and back to magma; it is a cycle because no rock type is permanent — all are stages in an ongoing loop",
                "rocks transform between the three types and back to magma in an ongoing loop",
              ),
              finalAnswer:
                "Rocks continuously transform between igneous, sedimentary and metamorphic forms in an ongoing cycle",
              steps: [
                s(
                  "Define the rock cycle",
                  "Transformation between types.",
                  "B1",
                ),
                s(
                  "Explain why 'cycle'",
                  "No permanent rock type; ongoing loop.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-rock-5",
              difficulty: "advanced",
              prompt:
                "A geologist finds a rock that was originally limestone but now looks crystalline and is called marble. Explain what happened to it.",
              answer: text(
                "the limestone was subjected to intense heat and pressure deep within the Earth, which recrystallised its minerals without melting; this process forms metamorphic rock — limestone became marble",
                "heat and pressure changed limestone into marble (metamorphism) without melting",
              ),
              finalAnswer:
                "Heat and pressure metamorphosed the limestone into marble without melting",
              steps: [
                s("Identify the process", "Metamorphism.", "M1"),
                s(
                  "Explain the change",
                  "Limestone → marble by heat/pressure.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "earth-movements",
      title: "Earth Movements",
      description:
        "Understand plate tectonics, the types of plate boundaries and the landforms they create.",
      concepts: [
        makeConcept({
          slug: "plate-tectonics-and-landforms",
          title: "Plate tectonics and landforms",
          summary:
            "Describe the Earth's plates, the three boundary types and the landforms each creates.",
          lesson: {
            objectives: [
              "Explain the theory of plate tectonics",
              "Distinguish convergent, divergent and transform boundaries",
              "Relate plate movements to landforms such as mountains, rift valleys and earthquakes",
            ],
            explanation: [
              "The Earth's outer shell — the lithosphere — is broken into large plates that float on the semi-molten mantle below. These plates move slowly, a few centimetres per year, driven by heat from the Earth's interior. The theory of plate tectonics explains how these movements shape the Earth's surface.",
              "At convergent boundaries, plates move toward each other. When an oceanic plate meets a continental plate, the denser oceanic plate is forced under the continental plate in a process called subduction — creating deep ocean trenches, volcanic mountain ranges like the Andes, and frequent earthquakes. When two continental plates collide, neither is forced under, so the crust buckles upward into great fold mountain ranges like the Himalayas.",
              "At divergent boundaries, plates move apart. Magma rises to fill the gap, creating new crust. On land this forms rift valleys like the East African Rift — which is slowly splitting eastern Africa; under the oceans it forms mid-ocean ridges. At transform boundaries, plates slide past each other horizontally — the San Andreas Fault in California is a famous example — producing shallow earthquakes but few volcanoes.",
              "Plate movements are slow but unstoppable, and they explain the distribution of earthquakes and volcanoes. The 'Ring of Fire' around the Pacific Ocean marks where plates collide or slide past each other. Understanding plate tectonics helps geographers explain why some regions have mountains, others have rift valleys, and where earthquakes and volcanic eruptions are most likely.",
            ],
            keyFacts: [
              {
                title: "Convergent",
                statement:
                  "Plates collide: mountains, trenches, volcanoes, earthquakes.",
              },
              {
                title: "Divergent",
                statement:
                  "Plates pull apart: rift valleys, mid-ocean ridges, new crust.",
              },
              {
                title: "Transform",
                statement:
                  "Plates slide past: earthquakes, faults, few volcanoes.",
              },
              {
                title: "Ring of Fire",
                statement:
                  "Pacific region of frequent earthquakes and volcanoes at plate boundaries.",
              },
            ],
            workedExample: {
              problem:
                "The East African Rift is a long valley where the African plate is slowly splitting apart. What type of plate boundary causes this, and what is happening?",
              steps: [
                "A valley forming as a plate splits apart indicates a divergent boundary.",
                "Magma rises to fill the gap, and the crust stretches and drops into a rift valley.",
              ],
              answer:
                "A divergent boundary — the African plate is pulling apart, magma rises, and the crust forms a rift valley.",
            },
            commonMistakes: [
              "Confusing convergent (collide) with divergent (pull apart) boundaries",
              "Thinking plates move quickly — they move only centimetres per year",
              "Forgetting that transform boundaries cause earthquakes but few volcanoes",
              "Thinking all mountains form the same way — fold mountains from collision, volcanic mountains from subduction",
            ],
            realLifeLink:
              "Kenya's Great Rift Valley is a live example of a divergent boundary — the African plate is splitting, which is why the valley has volcanoes like Mt Kenya and why the region has many earthquakes.",
            diagrams: [plateFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Plate tectonics",
              statement:
                "The theory that the Earth's lithosphere is broken into moving plates.",
            },
            {
              kind: "property",
              title: "Convergent boundary",
              statement:
                "Plates collide — mountains, trenches, volcanoes, earthquakes.",
            },
            {
              kind: "property",
              title: "Divergent boundary",
              statement:
                "Plates pull apart — rift valleys, mid-ocean ridges, new crust.",
            },
            {
              kind: "property",
              title: "Transform boundary",
              statement: "Plates slide past — earthquakes and faults.",
            },
          ],
          questions: [
            vq({
              key: "geo10-plate-1",
              difficulty: "foundation",
              prompt:
                "What are the large pieces into which the Earth's outer shell is divided called?",
              answer: mcq(
                [
                  "Continents",
                  "Tectonic plates",
                  "Ocean floors",
                  "Crust blocks",
                ],
                1,
              ),
              finalAnswer: "Tectonic plates",
              steps: [
                s(
                  "The lithosphere is broken into tectonic plates",
                  "Recall the theory.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-plate-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing boundary type?",
              diagram: flow("Types of plate boundaries", [
                ["Convergent", "Plates collide: mountains form."],
                ["Divergent", "Plates pull apart: rift valleys form."],
                ["?", "Plates slide past: earthquakes occur."],
              ]),
              answer: mcq(
                ["Convergent", "Divergent", "Transform", "Subduction"],
                2,
              ),
              finalAnswer: "Transform",
              steps: [
                s(
                  "Sliding past each other is a transform boundary",
                  "Recall the types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-plate-3",
              difficulty: "standard",
              prompt:
                "Explain what happens when two continental plates collide at a convergent boundary.",
              answer: text(
                "neither plate is forced under the other because both are relatively light, so the crust is compressed and buckles upward into fold mountain ranges such as the Himalayas",
                "continental collision buckles crust into fold mountains, e.g. Himalayas",
              ),
              finalAnswer:
                "Continental collision compresses and buckles the crust into fold mountains like the Himalayas",
              steps: [
                s(
                  "Explain the collision",
                  "Neither plate subducts; crust compresses.",
                  "M1",
                ),
                s(
                  "State the result",
                  "Fold mountains like the Himalayas.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo10-plate-4",
              difficulty: "standard",
              prompt:
                "Name the boundary type and landform associated with each: (a) the San Andreas Fault, (b) the East African Rift.",
              answer: text(
                "(a) transform boundary — the plates slide past each other; (b) divergent boundary — the plate is pulling apart forming a rift valley",
                "transform for San Andreas; divergent for East African Rift",
              ),
              finalAnswer: "(a) Transform boundary; (b) divergent boundary",
              steps: [
                s(
                  "Identify San Andreas as transform",
                  "Sliding boundary.",
                  "B1",
                ),
                s(
                  "Identify East African Rift as divergent",
                  "Pulling-apart boundary.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-plate-5",
              difficulty: "advanced",
              prompt:
                "Explain why the 'Ring of Fire' around the Pacific Ocean experiences frequent earthquakes and volcanic eruptions.",
              answer: text(
                "the Ring of Fire marks the boundaries of the Pacific plate where it meets surrounding plates; at these convergent and transform boundaries, plates collide, subduct or slide past, generating earthquakes and providing magma for volcanoes",
                "it marks Pacific plate boundaries where collisions and subduction cause earthquakes and volcanoes",
              ),
              finalAnswer:
                "The Ring of Fire marks Pacific plate boundaries where plate collisions and subduction cause earthquakes and volcanoes",
              steps: [
                s(
                  "Identify the plate boundaries",
                  "Ring of Fire = plate edges.",
                  "M1",
                ),
                s(
                  "Explain the causes",
                  "Subduction/collision → earthquakes and magma → volcanoes.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "vulcanicity",
      title: "Vulcanicity",
      description:
        "Study volcanoes — their parts, how they erupt, their effects and their distribution.",
      concepts: [
        makeConcept({
          slug: "volcanoes-and-eruptions",
          title: "Volcanoes and eruptions",
          summary:
            "Describe the parts of a volcano, the types of eruption, their effects and where volcanoes are found.",
          lesson: {
            objectives: [
              "Describe the parts of a volcano",
              "Explain how and why volcanoes erupt",
              "Discuss the effects of volcanic eruptions",
            ],
            explanation: [
              "A volcano is an opening in the Earth's crust through which molten rock, ash and gases escape. Underground, magma collects in a magma chamber. When pressure builds, magma rises through a central vent and erupts at the surface as lava, ash and volcanic gases. The erupted material builds up around the vent to form the volcano's cone, which may have a crater at the top.",
              "Volcanoes are closely linked to plate tectonics. Most volcanoes occur at convergent boundaries where one plate subducts beneath another — the subducted plate melts and the magma rises to form volcanoes, as in the Andes and Japan. Others form at divergent boundaries where plates pull apart, like Iceland's volcanoes. Some, like Hawaii's, form over hotspots — plumes of hot mantle material far from plate boundaries.",
              "Eruptions vary in violence. Gentle eruptions produce fluid lava flows — basaltic lava is low in silica and flows easily, as in Hawaii. Explosive eruptions produce thick, sticky lava and huge ash clouds — rhyolitic lava is high in silica. Pyroclastic flows — fast-moving hot ash and gas — are the most dangerous volcanic product, capable of destroying everything in their path.",
              "Volcanic eruptions have both destructive and beneficial effects. Destructive: loss of life, destroyed buildings and crops, ash clouds that disrupt aviation, and lahars (mudflows of ash and water). Beneficial: volcanic ash creates fertile soils that support farming, geothermal energy can be harnessed, and volcanic landscapes attract tourism. The key is that volcanoes occur where plates interact — understanding plate tectonics predicts where eruptions are likely.",
            ],
            keyFacts: [
              {
                title: "Magma vs lava",
                statement:
                  "Magma is underground; lava is magma that reaches the surface.",
              },
              {
                title: "Convergent volcanoes",
                statement:
                  "Most volcanoes form where plates collide and subduct.",
              },
              {
                title: "Pyroclastic flow",
                statement:
                  "Fast hot ash and gas — the most dangerous volcanic product.",
              },
              {
                title: "Fertile soils",
                statement: "Volcanic ash weathers into rich soil for farming.",
              },
            ],
            workedExample: {
              problem:
                "Why do most of the world's volcanoes lie along the 'Ring of Fire' around the Pacific Ocean?",
              steps: [
                "The Ring of Fire marks convergent plate boundaries around the Pacific.",
                "At these boundaries, subduction melts rock and magma rises to form volcanoes.",
              ],
              answer:
                "Because the Ring of Fire follows convergent plate boundaries where subduction produces the magma that feeds volcanoes.",
            },
            commonMistakes: [
              "Confusing magma (underground) with lava (on the surface)",
              "Thinking all volcanoes erupt the same way — basaltic eruptions are gentle, rhyolitic explosive",
              "Forgetting that volcanic ash creates fertile soils — a benefit alongside destruction",
              "Thinking volcanoes only occur at plate boundaries — hotspots like Hawaii are exceptions",
            ],
            realLifeLink:
              "Mount Kenya and the volcanoes of the Rift Valley remind Kenyans that their country sits on active geology — and the fertile volcanic soils of the highlands are why Kenya's tea and coffee grow so well.",
            diagrams: [volcanoTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Volcano",
              statement:
                "An opening in the crust through which magma, ash and gases escape.",
            },
            {
              kind: "property",
              title: "Magma chamber",
              statement:
                "Underground reservoir of molten rock beneath a volcano.",
            },
            {
              kind: "property",
              title: "Pyroclastic flow",
              statement:
                "Fast-moving hot ash and gas — most dangerous volcanic product.",
            },
            {
              kind: "property",
              title: "Distribution",
              statement:
                "Most volcanoes at convergent boundaries; some at hotspots.",
            },
          ],
          questions: [
            vq({
              key: "geo10-vol-1",
              difficulty: "foundation",
              prompt: "What is the difference between magma and lava?",
              answer: mcq(
                [
                  "They are the same thing",
                  "Magma is underground; lava is magma that reaches the surface",
                  "Lava is underground; magma is on the surface",
                  "Magma is solid; lava is liquid",
                ],
                1,
              ),
              finalAnswer:
                "Magma is underground; lava is magma that reaches the surface",
              steps: [
                s(
                  "Magma = underground; lava = on surface",
                  "Recall the terms.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-vol-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Volcanic feature", "Description"],
                [
                  ["Magma chamber", "Underground reservoir of molten rock"],
                  ["?", "Bowl-shaped opening at the top of a volcano"],
                  ["Lava", "Magma that reaches the surface"],
                ],
              ),
              answer: mcq(
                ["Craters", "Crater", "Caldera only", "Vent only"],
                1,
              ),
              finalAnswer: "Crater",
              steps: [
                s(
                  "The bowl-shaped top opening is the crater",
                  "Recall volcano parts.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-vol-3",
              difficulty: "standard",
              prompt:
                "Explain why most of the world's volcanoes are found along convergent plate boundaries.",
              answer: text(
                "at convergent boundaries an oceanic plate subducts beneath another plate; the subducted plate melts, and the magma rises through the crust to form volcanoes",
                "subduction at convergent boundaries melts rock, and rising magma forms volcanoes",
              ),
              finalAnswer:
                "Subduction at convergent boundaries melts rock, and rising magma forms volcanoes",
              steps: [
                s("Explain subduction", "Plate melts beneath another.", "M1"),
                s("Explain magma rise", "Magma rises to form volcanoes.", "A1"),
              ],
            }),
            vq({
              key: "geo10-vol-4",
              difficulty: "standard",
              prompt:
                "Give one destructive and one beneficial effect of volcanic eruptions.",
              answer: text(
                "destructive: loss of life, destroyed buildings/crops, pyroclastic flows, lahars; beneficial: fertile volcanic soils for farming, geothermal energy, tourism",
                "destruction (deaths/damage) vs benefits (fertile soil/geothermal/tourism)",
              ),
              finalAnswer:
                "Destructive: deaths and destruction; beneficial: fertile soils, geothermal energy, tourism",
              steps: [
                s(
                  "Give a correct destructive effect",
                  "Loss of life/damage.",
                  "B1",
                ),
                s(
                  "Give a correct beneficial effect",
                  "Fertile soil/geothermal/tourism.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-vol-5",
              difficulty: "advanced",
              prompt:
                "Compare gentle (Hawaiian-style) and explosive volcanic eruptions, relating the difference to the lava's silica content.",
              answer: text(
                "gentle eruptions produce fluid basaltic lava low in silica that flows easily; explosive eruptions involve thick rhyolitic lava high in silica that traps gases, building pressure that releases violently as ash clouds and pyroclastic flows",
                "low-silica basalt flows gently; high-silica rhyolite traps gas and erupts explosively",
              ),
              finalAnswer:
                "Low-silica basaltic lava flows gently; high-silica rhyolitic lava traps gases and erupts explosively",
              steps: [
                s(
                  "Explain the gentle type",
                  "Basaltic, low silica, fluid.",
                  "M1",
                ),
                s(
                  "Explain the explosive type",
                  "Rhyolitic, high silica, gas pressure.",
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
