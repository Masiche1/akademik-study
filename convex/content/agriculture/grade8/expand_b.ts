import {
  bq,
  flow,
  mcq,
  net,
  num,
  q1,
  ring,
  table,
  text,
  makeConcept,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 8 Agriculture — expansion strand B.
 * Covers NEW topics not in content.ts or expand_a.ts: soil fertility and
 * fertilisers, soil conservation, irrigation and drainage, farm tools and
 * power, and farm records and enterprise planning.
 * Question keys are prefixed "ag8b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const fertilizerTable = table(
  ["Input", "Type", "Main role"],
  [
    [
      "Farmyard manure",
      "Organic",
      "Adds nutrients and improves soil structure",
    ],
    ["Compost", "Organic", "Adds humus and improves water holding"],
    ["DAP", "Inorganic", "Supplies nitrogen and phosphorus"],
    ["CAN", "Inorganic", "Supplies nitrogen and calcium"],
    ["NPK", "Inorganic", "Supplies nitrogen, phosphorus and potassium"],
  ],
  "Common soil fertility inputs",
);

const nutrientCycle = net(
  "Farm nutrient cycle",
  [
    ["soil", "Soil nutrients", 0.12, 0.68, "leaf", "store"],
    ["crop", "Crop uptake", 0.5, 0.28, "wheat", "process"],
    ["produce", "Harvest and residues", 0.86, 0.62, "tractor", "store"],
    ["manure", "Manure and compost", 0.52, 0.78, "recycle", "process"],
    ["losses", "Leaching and erosion", 0.16, 0.18, "warning", "process"],
  ],
  [
    ["soil", "crop", "nutrient uptake"],
    ["crop", "produce", "growth and harvest"],
    ["produce", "manure", "residues returned"],
    ["manure", "soil", "decomposition"],
    ["soil", "losses", "leaching and erosion", { dashed: true }],
  ],
  [
    ["Crops take nutrients from the soil.", "Roots absorb dissolved nutrients."],
    ["Harvest removes nutrients in grain and leaves.", "Some residues can be returned."],
    ["Manure and compost feed decomposers.", "Decomposition releases nutrients again."],
    ["Nutrients return to soil for the next crop.", "Good management reduces losses."],
  ],
  { caption: "Nutrients move through soil, crops, residues and back to the soil.", aspect: 0.75 },
);

const conservationRing = ring(
  "Soil conservation cycle",
  [
    ["Cover the soil", "Use mulch, crop residues or a cover crop."],
    ["Reduce runoff", "Contour ploughing and grass strips slow water."],
    ["Build terraces", "Terraces break long slopes into smaller steps."],
    ["Rotate crops", "Different crops protect and feed the soil."],
    ["Monitor and repair", "Fill gullies and replace damaged conservation works."],
  ],
  {
    centre: "Protect soil",
    caption: "Soil conservation is a repeating cycle of cover, control, repair and monitoring.",
  },
);

const conservationTable = table(
  ["Problem", "Cause", "Control measure"],
  [
    ["Sheet erosion", "Rain washes a thin layer of soil", "Mulch and cover crops"],
    ["Rill erosion", "Small channels form on bare slopes", "Contour ploughing and grass strips"],
    ["Gully erosion", "Channels deepen after heavy rain", "Check dams and vegetated banks"],
    ["Wind erosion", "Strong wind blows dry loose soil", "Windbreaks and residue cover"],
  ],
  "Common soil erosion problems and controls",
);

const irrigationTable = table(
  ["Method", "How water reaches crops", "Best suited to"],
  [
    ["Rain-fed", "Natural rainfall only", "Areas with reliable rain"],
    ["Furrow", "Channels carry water along rows", "Row crops such as maize"],
    ["Basin", "Water pools around each plant", "Trees, vines and orchards"],
    ["Sprinkler", "Water is sprayed over the field", "Vegetables and large farms"],
    ["Drip", "Water drips to each root zone", "Vegetables and water-scarce areas"],
  ],
  "Common irrigation methods",
);

const irrigationFlow = flow(
  "Steps in planning irrigation",
  [
    ["Assess the crop", "Identify the crop stage and water need."],
    ["Check the soil", "Sandy soil needs frequent light watering."],
    ["Choose a method", "Select furrow, basin, sprinkler or drip."],
    ["Time the watering", "Water early in the morning or evening."],
    ["Monitor results", "Check plants for stress or waterlogging."],
  ],
  { caption: "Good irrigation matches amount, method and timing to the crop." },
);

const waterSourceTable = table(
  ["Water source", "Example", "Main advantage"],
  [
    ["Rain", "Seasonal showers", "Free and natural"],
    ["Surface water", "Rivers, streams and ponds", "Easy to collect"],
    ["Groundwater", "Wells and boreholes", "Reliable in dry seasons"],
    ["Stored water", "Dams, tanks and pans", "Available when needed"],
  ],
  "Sources of farm water",
);

const drainageFlow = flow(
  "Managing excess water on a farm",
  [
    ["Identify waterlogging", "Look for puddles, yellowing and poor roots."],
    ["Open drains", "Dig channels to carry water away."],
    ["Subsurface drains", "Use pipes below the soil to remove water."],
    ["Shape the land", "Make ridges, furrows or raised beds."],
    ["Maintain works", "Clear debris so drains continue to flow."],
  ],
  { caption: "Drainage removes surplus water before roots are damaged." },
);

const toolTable = table(
  ["Tool or machine", "Main use", "Care"],
  [
    ["Jembe", "Digging, weeding and planting", "Clean blade and tighten handle"],
    ["Panga", "Clearing weeds and cutting", "Sharpen and oil blade"],
    ["Spade", "Digging holes and trenches", "Keep handle secure"],
    ["Sprayer", "Applying pesticides and foliar feed", "Rinse after use"],
    ["Wheelbarrow", "Carrying manure, harvest and water", "Clean and check wheel"],
    ["Tractor", "Ploughing, planting and transport", "Service engine and tyres"],
  ],
  "Common farm tools and machines",
);

const powerFlow = flow(
  "Choosing farm power for a task",
  [
    ["Identify the task", "Decide whether the work needs digging, cutting or transport."],
    ["Estimate the size", "Consider the area or number of animals involved."],
    ["Choose the power", "Select human, animal or mechanical power."],
    ["Prepare equipment", "Check tools, machines and safety gear."],
    ["Operate and maintain", "Use correctly and clean or service after work."],
  ],
  { caption: "The right power balances cost, labour, safety and the size of the job." },
);

const recordTable = table(
  ["Record", "What the farmer writes"],
  [
    ["Farm diary", "Daily activities and observations"],
    ["Input record", "Seeds, fertiliser, feed and chemicals used"],
    ["Output record", "Harvest, sales and prices received"],
    ["Financial record", "Money earned, spent and profit or loss"],
  ],
  "Important farm records",
);

const budgetFlow = flow(
  "Steps in preparing a simple farm budget",
  [
    ["Choose the enterprise", "Decide what crop or animal to produce."],
    ["Estimate costs", "List seeds, feed, labour, chemicals and transport."],
    ["Estimate income", "Predict the quantity sold and expected price."],
    ["Calculate profit", "Subtract total costs from total income."],
    ["Record and review", "Compare actual results with the plan."],
  ],
  { caption: "A budget helps a farmer decide whether an enterprise is worthwhile." },
);

/* ------------------------------------------------------------------ */
/* Strand: Soil, Water, Farm Equipment and Management                    */
/* ------------------------------------------------------------------ */

export const agriculture8ExpandB: StrandSeed = {
  slug: "soil-water-farm-equipment-and-management",
  title: "Soil, Water, Farm Equipment and Management",
  subStrands: [
    /* ================================================================ */
    {
      slug: "soil-fertility-and-conservation",
      title: "Soil Fertility and Conservation",
      description:
        "Explain soil fertility and fertilisers, and protect soil from erosion and degradation.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "soil-fertility-and-fertilizers",
          title: "Soil fertility and fertilisers",
          summary:
            "Explain soil fertility, distinguish organic and inorganic inputs, and choose fertilisers safely.",
          lesson: {
            objectives: [
              "Define soil fertility and the nutrients plants need",
              "Distinguish organic fertilisers from inorganic fertilisers",
              "Explain how to choose and apply fertilisers correctly",
            ],
            explanation: [
              "Soil fertility is the ability of soil to supply plants with water, air and nutrients for healthy growth. It depends on the amount and balance of nutrients, soil structure, organic matter, pH and living organisms. A fertile soil is dark, crumbly and contains earthworms.",
              "Plants need major nutrients called macronutrients: nitrogen (N), phosphorus (P) and potassium (K), shown on fertiliser bags as NPK. They also need secondary nutrients such as calcium, magnesium and sulphur, plus small amounts of micronutrients such as iron, zinc and boron. Nitrogen supports leaf growth, phosphorus supports roots and flowering, and potassium supports strong stems and fruit development.",
              "Organic fertilisers come from living or once-living material. Farmyard manure, compost, green manure from legumes and crop residues add nutrients slowly and improve soil structure, water holding and biological activity. Inorganic fertilisers such as DAP, CAN, SSP and NPK supply nutrients quickly. DAP contains nitrogen and phosphorus; CAN supplies nitrogen and calcium; NPK blends contain all three major nutrients in different ratios.",
              "A soil test should guide fertiliser use because soils differ in pH and nutrient levels. Fertiliser should be applied at the right time, often before planting or during early growth, and placed near the roots rather than broadcast on leaves. Over-application wastes money, can burn plants and may pollute water. Combining manure, legumes and correct inorganic fertiliser gives better long-term fertility than relying on one input.",
            ],
            keyFacts: [
              {
                title: "Soil fertility",
                statement:
                  "The soil's ability to supply water, air and nutrients to plants.",
              },
              {
                title: "NPK",
                statement:
                  "Nitrogen, phosphorus and potassium, the major plant nutrients.",
              },
              {
                title: "Organic fertiliser",
                statement:
                  "Manure, compost and residues that improve soil slowly.",
              },
              {
                title: "Inorganic fertiliser",
                statement:
                  "Manufactured fertilisers such as DAP, CAN and NPK that act quickly.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to apply DAP at 40 kg per hectare on a 0.5 hectare field. How much DAP should be used?",
              steps: [
                "Rate = 40 kg per hectare.",
                "Area = 0.5 hectare.",
                "Fertiliser = 40 x 0.5 = 20 kg.",
              ],
              answer: "20 kg of DAP",
            },
            commonMistakes: [
              "Thinking all fertilisers are the same — organic inputs improve soil structure while inorganic inputs act faster",
              "Applying too much fertiliser — excess nutrients can burn roots and pollute water",
              "Ignoring soil tests — different soils need different nutrients and pH correction",
            ],
            realLifeLink:
              "Kenyan farmers often combine manure with DAP or CAN to improve maize yields while building long-term soil fertility.",
            diagrams: [fertilizerTable, nutrientCycle],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil fertility",
              statement:
                "The ability of soil to supply plants with water, air and nutrients.",
            },
            {
              kind: "property",
              title: "Major nutrients",
              statement:
                "Nitrogen, phosphorus and potassium are the main nutrients shown as NPK.",
            },
            {
              kind: "principle",
              title: "Balanced fertiliser use",
              statement:
                "Use soil tests, correct rates and a mix of organic and inorganic inputs.",
            },
          ],
          questions: [
            q1(
              "ag8b-fert-01",
              "foundation",
              "What is soil fertility?",
              mcq(
                [
                  "The colour of the topsoil",
                  "The ability of soil to supply plants with water, air and nutrients",
                  "The amount of sand in the soil",
                  "The size of the farmland",
                ],
                1,
              ),
              "The ability of soil to supply plants with water, air and nutrients",
              ["Fertility is about plant supply.", "Define soil fertility."],
            ),
            q1(
              "ag8b-fert-02",
              "foundation",
              "Which group contains the three major plant nutrients?",
              mcq(
                [
                  "Nitrogen, phosphorus and potassium",
                  "Carbon, oxygen and hydrogen",
                  "Calcium, magnesium and sulphur",
                  "Iron, zinc and boron",
                ],
                0,
              ),
              "Nitrogen, phosphorus and potassium",
              ["NPK are major nutrients.", "Recall NPK."],
            ),
            q1(
              "ag8b-fert-03",
              "foundation",
              "Farmyard manure is classified as:",
              mcq(
                ["An inorganic fertiliser", "An organic fertiliser", "A pesticide", "An irrigation method"],
                1,
              ),
              "An organic fertiliser",
              ["Manure comes from animals and bedding.", "Classify manure."],
            ),
            q1(
              "ag8b-fert-04",
              "foundation",
              "DAP mainly supplies:",
              mcq(
                [
                  "Nitrogen and phosphorus",
                  "Nitrogen and potassium",
                  "Phosphorus and potassium only",
                  "Only potassium",
                ],
                0,
              ),
              "Nitrogen and phosphorus",
              ["DAP stands for diammonium phosphate.", "Identify DAP nutrients."],
            ),
            q1(
              "ag8b-fert-05",
              "foundation",
              "CAN mainly supplies:",
              mcq(
                [
                  "Phosphorus and potassium",
                  "Nitrogen and calcium",
                  "Only potassium",
                  "Only sulphur",
                ],
                1,
              ),
              "Nitrogen and calcium",
              ["CAN contains nitrogen and calcium.", "Identify CAN."],
            ),
            q1(
              "ag8b-fert-06",
              "foundation",
              "The numbers on an NPK 17-17-17 fertiliser bag show:",
              mcq(
                [
                  "The percentages of nitrogen, phosphorus and potassium",
                  "The bag size and price",
                  "The moisture and weight",
                  "The expiry date and country of origin",
                ],
                0,
              ),
              "The percentages of nitrogen, phosphorus and potassium",
              ["NPK figures show nutrient percentages.", "Interpret fertiliser labels."],
            ),
            q1(
              "ag8b-fert-07",
              "foundation",
              "Which nutrient is especially important for strong stems, roots and fruit development?",
              mcq(["Nitrogen", "Phosphorus", "Potassium", "Chlorine"], 2),
              "Potassium",
              ["Potassium supports sturdy growth and fruiting.", "Match nutrient to function."],
            ),
            q1(
              "ag8b-fert-08",
              "foundation",
              "Compost improves soil mainly by:",
              mcq(
                [
                  "Adding humus and improving structure",
                  "Making the soil dry and hard",
                  "Killing all soil organisms",
                  "Removing all nutrients",
                ],
                0,
              ),
              "Adding humus and improving structure",
              ["Compost adds decayed organic matter.", "State compost benefit."],
            ),
            q1(
              "ag8b-fert-09",
              "foundation",
              "Study the table. Which input supplies nitrogen and phosphorus?",
              mcq(["Farmyard manure", "DAP", "CAN", "Compost"], 1),
              "DAP",
              ["DAP supplies N and P.", "Read the fertiliser table."],
              fertilizerTable,
            ),
            q1(
              "ag8b-fert-10",
              "standard",
              "Distinguish between organic and inorganic fertilisers.",
              text([
                "organic fertilisers come from plant and animal waste and improve soil structure; inorganic fertilisers are manufactured and supply nutrients quickly",
                "organic inputs are natural and slow-acting; inorganic inputs are chemical and fast-acting",
              ]),
              "Organic fertilisers are natural and improve soil; inorganic fertilisers are manufactured and act quickly",
              ["Compare source and speed.", "Distinguish fertiliser types."],
            ),
            q1(
              "ag8b-fert-11",
              "standard",
              "Why do leguminous crops such as beans improve soil fertility?",
              mcq(
                [
                  "They absorb all water from the soil",
                  "They fix atmospheric nitrogen through root nodules",
                  "They kill soil pests immediately",
                  "They make the soil more acidic",
                ],
                1,
              ),
              "They fix atmospheric nitrogen through root nodules",
              ["Legumes add nitrogen to soil.", "Explain legume benefit."],
            ),
            q1(
              "ag8b-fert-12",
              "standard",
              "Pale or yellow older leaves may indicate a shortage of:",
              mcq(["Potassium", "Nitrogen", "Sulphur", "Zinc"], 1),
              "Nitrogen",
              ["Nitrogen deficiency causes yellowing.", "Identify nutrient deficiency."],
            ),
            q1(
              "ag8b-fert-13",
              "standard",
              "Poor root growth, weak flowering and delayed maturity may indicate a shortage of:",
              mcq(["Nitrogen", "Phosphorus", "Potassium", "Iron"], 1),
              "Phosphorus",
              ["Phosphorus supports roots and flowering.", "Match deficiency to symptom."],
            ),
            q1(
              "ag8b-fert-14",
              "standard",
              "Weak stems and brown edges on leaves may indicate a shortage of:",
              mcq(["Nitrogen", "Phosphorus", "Potassium", "Calcium"], 2),
              "Potassium",
              ["Potassium strengthens stems and fruit.", "Identify deficiency."],
            ),
            q1(
              "ag8b-fert-15",
              "standard",
              "Which fertiliser is most suitable for promoting leafy growth in vegetables?",
              mcq(["DAP", "CAN", "SSP", "Rock phosphate"], 1),
              "CAN",
              ["CAN is rich in nitrogen for leaf growth.", "Choose fertiliser by nutrient."],
            ),
            q1(
              "ag8b-fert-16",
              "standard",
              "A farmer needs 40 kg of DAP per hectare on 0.5 hectare. Calculate the amount of DAP required.",
              num(20, "kg"),
              "20 kg",
              ["40 kg/ha x 0.5 ha = 20 kg.", "Multiply rate by area."],
            ),
            q1(
              "ag8b-fert-17",
              "standard",
              "When is basal fertiliser usually applied?",
              mcq(
                [
                  "After the crop has flowered",
                  "At planting, near the developing roots",
                  "Only during harvesting",
                  "After the crop is stored",
                ],
                1,
              ),
              "At planting, near the developing roots",
              ["Basal fertiliser supports early growth.", "Recall application timing."],
            ),
            q1(
              "ag8b-fert-18",
              "advanced",
              "Why is fertiliser sometimes applied in splits?",
              mcq(
                [
                  "To make the bag last longer",
                  "To reduce losses and improve nutrient uptake",
                  "To increase weeds",
                  "To cool the soil",
                ],
                1,
              ),
              "To reduce losses and improve nutrient uptake",
              ["Split application matches crop needs.", "Explain split fertilising."],
            ),
            q1(
              "ag8b-fert-19",
              "standard",
              "Why should a farmer test the soil before applying fertiliser?",
              mcq(
                [
                  "To find the exact price of fertiliser",
                  "To know the soil pH and nutrient needs",
                  "To measure the rainfall",
                  "To identify crop diseases",
                ],
                1,
              ),
              "To know the soil pH and nutrient needs",
              ["Soil tests guide correct inputs.", "Explain soil testing."],
            ),
            bq({
              key: "ag8b-fert-20",
              difficulty: "advanced",
              prompt:
                "Compare farmyard manure and DAP in terms of speed of nutrient release and long-term soil improvement.",
              answer: text([
                "DAP acts quickly but mainly supplies nutrients; farmyard manure releases nutrients slowly and improves soil structure and organic matter",
                "inorganic fertiliser is fast; manure is slow but builds long-term fertility",
              ]),
              finalAnswer:
                "DAP acts quickly; manure improves soil slowly and builds long-term fertility",
              steps: [
                ["Speed", "DAP releases nutrients quickly; manure releases slowly.", "M1"],
                ["Long-term effect", "Manure improves structure and organic matter.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-fert-21",
              difficulty: "advanced",
              prompt:
                "Maize leaves turn pale after heavy rain on a sandy field. Suggest two likely causes and two management responses.",
              answer: text([
                "nitrogen may have leached or the crop may be deficient; apply CAN or manure and mulch to reduce losses",
                "nutrient leaching or deficiency; top-dress nitrogen and conserve soil moisture",
              ]),
              finalAnswer:
                "Nitrogen loss or deficiency; top-dress nitrogen and mulch the soil",
              steps: [
                ["Causes", "Leaching or nitrogen deficiency.", "M1"],
                ["Responses", "Top-dress nitrogen and add mulch.", "A1"],
              ],
            }),
            q1(
              "ag8b-fert-22",
              "advanced",
              "Study the nutrient cycle. Which process returns nutrients to the soil for the next crop?",
              mcq(
                ["Crop uptake by roots", "Decomposition of manure and residues", "Harvesting grain", "Leaching into rivers"],
                1,
              ),
              "Decomposition of manure and residues",
              ["Decomposers release nutrients back to soil.", "Read the nutrient cycle."],
              nutrientCycle,
            ),
            bq({
              key: "ag8b-fert-23",
              difficulty: "advanced",
              prompt:
                "Design a fertiliser plan for a maize-bean rotation that builds fertility over two seasons.",
              answer: text([
                "apply manure and DAP before maize; top-dress maize with CAN; plant beans next to fix nitrogen and reduce the need for fertiliser",
                "manure and basal fertiliser for maize; beans restore nitrogen for the following crop",
              ]),
              finalAnswer:
                "Use manure and basal fertiliser for maize, then beans to restore nitrogen",
              steps: [
                ["Maize season", "Use manure, DAP and CAN for strong growth.", "M1"],
                ["Bean season", "Beans fix nitrogen and reduce fertiliser demand.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "soil-erosion-and-land-conservation",
          title: "Soil erosion and land conservation",
          summary:
            "Identify causes and types of soil erosion and select suitable conservation practices.",
          lesson: {
            objectives: [
              "Explain the causes and types of soil erosion",
              "Describe soil conservation methods",
              "Choose conservation practices for different farm situations",
            ],
            explanation: [
              "Soil erosion is the removal of topsoil by water, wind or tillage. It is serious because topsoil contains most nutrients and organic matter. Erosion is caused by heavy rain on bare soil, steep slopes, poor drainage, overgrazing, deforestation and repeated cultivation without conservation.",
              "Water erosion appears as sheet erosion, where a thin layer of soil is washed away evenly; rill erosion, where small channels form; and gully erosion, where channels deepen into large ravines. Wind erosion occurs in dry areas when loose soil is blown away. Both forms reduce fertility, damage crops and can silt rivers and dams.",
              "Conservation begins by covering the soil. Mulch, crop residues, cover crops and grass strips protect the surface from rain impact and slow runoff. Contour ploughing follows level lines across a slope so water cannot run straight downhill. Terraces turn a steep slope into flat steps, while check dams and vegetated gully banks trap sediment. Agroforestry uses trees and shrubs to stabilise soil and provide extra products.",
              "The best plan combines several methods. A farmer should keep soil covered, avoid leaving fields bare, use contour cultivation on slopes, control grazing, maintain drainage and repair gullies early. Conservation is not a one-time activity; it must be monitored and maintained every season to protect long-term productivity.",
            ],
            keyFacts: [
              {
                title: "Erosion",
                statement:
                  "The removal of topsoil by water, wind or tillage.",
              },
              {
                title: "Water erosion types",
                statement:
                  "Sheet, rill and gully erosion increase in severity.",
              },
              {
                title: "Cover the soil",
                statement:
                  "Mulch, residues and cover crops reduce rain impact.",
              },
              {
                title: "Contour work",
                statement:
                  "Ploughing and planting along level lines slows runoff.",
              },
            ],
            workedExample: {
              problem:
                "A farmer grows maize on a steep slope and finds small channels forming after rain. Suggest two conservation measures.",
              steps: [
                "Small channels indicate rill erosion caused by runoff.",
                "Contour ploughing and grass strips would slow water and trap soil.",
              ],
              answer:
                "Contour ploughing and grass strips, with mulching to protect the soil",
            },
            commonMistakes: [
              "Leaving soil bare after harvest — exposed soil washes or blows away",
              "Ploughing up and down a slope — this accelerates runoff and erosion",
              "Ignoring small rills — they can deepen into gullies if not controlled",
            ],
            realLifeLink:
              "Many Kenyan highland farmers use terraces, contour planting and grass strips to protect tea and vegetable farms on steep slopes.",
            diagrams: [conservationRing, conservationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil erosion",
              statement:
                "The removal of topsoil by water, wind or tillage.",
            },
            {
              kind: "principle",
              title: "Cover and slow runoff",
              statement:
                "Covered soil and contour works reduce erosion on slopes.",
            },
            {
              kind: "property",
              title: "Topsoil value",
              statement:
                "Topsoil contains most nutrients and organic matter needed by crops.",
            },
          ],
          questions: [
            q1(
              "ag8b-conserve-01",
              "foundation",
              "What is soil erosion?",
              mcq(
                [
                  "The addition of nutrients to soil",
                  "The removal of topsoil by water, wind or tillage",
                  "The process of planting crops",
                  "The breakdown of rocks underground",
                ],
                1,
              ),
              "The removal of topsoil by water, wind or tillage",
              ["Erosion removes soil.", "Define erosion."],
            ),
            q1(
              "ag8b-conserve-02",
              "foundation",
              "Water erosion is mainly caused by:",
              mcq(
                ["Heavy rain on bare soil", "Strong wind over wet soil", "Planting trees", "Adding manure"],
                0,
              ),
              "Heavy rain on bare soil",
              ["Rain washes exposed soil away.", "Identify erosion cause."],
            ),
            q1(
              "ag8b-conserve-03",
              "foundation",
              "Wind erosion is most common where soil is:",
              mcq(
                ["Wet and compacted", "Dry, loose and bare", "Covered with grass", "Rich in clay"],
                1,
              ),
              "Dry, loose and bare",
              ["Wind moves dry loose particles.", "Recall wind erosion."],
            ),
            q1(
              "ag8b-conserve-04",
              "foundation",
              "Which sign most clearly shows soil erosion on a farm?",
              mcq(
                ["Deep green leaves", "Gullies and exposed roots", "Earthworms in soil", "High soil moisture"],
                1,
              ),
              "Gullies and exposed roots",
              ["Gullies show severe erosion.", "Identify erosion signs."],
            ),
            q1(
              "ag8b-conserve-05",
              "foundation",
              "What is the simplest way to protect soil on a slope?",
              mcq(
                ["Leave it completely bare", "Cover it with mulch or vegetation", "Plough up and down", "Remove all trees"],
                1,
              ),
              "Cover it with mulch or vegetation",
              ["Cover reduces raindrop impact.", "Choose protection method."],
            ),
            q1(
              "ag8b-conserve-06",
              "foundation",
              "Contour ploughing means ploughing:",
              mcq(
                ["Up and down the slope", "Along level lines across the slope", "In circles around trees", "Only beside rivers"],
                1,
              ),
              "Along level lines across the slope",
              ["Contour lines slow runoff.", "Define contour ploughing."],
            ),
            q1(
              "ag8b-conserve-07",
              "foundation",
              "Terraces are used to:",
              mcq(
                ["Store rainwater in tanks", "Break a steep slope into flat steps", "Kill weeds quickly", "Increase wind speed"],
                1,
              ),
              "Break a steep slope into flat steps",
              ["Terraces reduce slope length.", "Explain terraces."],
            ),
            q1(
              "ag8b-conserve-08",
              "foundation",
              "Grass strips along a contour mainly help by:",
              mcq(
                ["Supplying nitrogen to crops", "Trapping runoff and sediment", "Increasing evaporation", "Removing rocks"],
                1,
              ),
              "Trapping runoff and sediment",
              ["Grass slows and filters water.", "State grass strip function."],
            ),
            q1(
              "ag8b-conserve-09",
              "foundation",
              "Study the table. Which control best matches rill erosion?",
              mcq(
                ["Contour ploughing and grass strips", "Burning all residues", "Deep ploughing downhill", "Removing trees"],
                0,
              ),
              "Contour ploughing and grass strips",
              ["Rills are controlled by slowing runoff.", "Match problem to control."],
              conservationTable,
            ),
            q1(
              "ag8b-conserve-10",
              "standard",
              "Distinguish sheet, rill and gully erosion.",
              text([
                "sheet erosion removes a thin layer evenly; rill erosion forms small channels; gully erosion creates deep channels or ravines",
                "sheet is thin loss, rill is small channels, gully is deep erosion",
              ]),
              "Sheet is thin loss; rill forms small channels; gully forms deep ravines",
              ["Compare severity.", "Distinguish erosion types."],
            ),
            q1(
              "ag8b-conserve-11",
              "standard",
              "Name three human activities that increase soil erosion.",
              text([
                "overgrazing, removing trees and cultivating bare steep slopes",
                "deforestation, overgrazing and leaving soil bare",
              ]),
              "e.g. overgrazing, deforestation and bare steep cultivation",
              ["Activities expose soil.", "List erosion causes."],
            ),
            q1(
              "ag8b-conserve-12",
              "standard",
              "How does mulching reduce soil erosion?",
              mcq(
                [
                  "It makes soil harder",
                  "It absorbs raindrop impact and slows runoff",
                  "It removes nutrients",
                  "It attracts pests",
                ],
                1,
              ),
              "It absorbs raindrop impact and slows runoff",
              ["Mulch protects the surface.", "Explain mulching."],
            ),
            q1(
              "ag8b-conserve-13",
              "standard",
              "Why are terraces especially useful on steep land?",
              mcq(
                [
                  "They increase the slope",
                  "They reduce slope length and slow runoff",
                  "They remove all weeds",
                  "They store grain",
                ],
                1,
              ),
              "They reduce slope length and slow runoff",
              ["Terraces break long slopes.", "Explain terrace benefit."],
            ),
            q1(
              "ag8b-conserve-14",
              "standard",
              "What is the main purpose of check dams in gullies?",
              mcq(
                [
                  "To block animal movement",
                  "To trap sediment and slow water",
                  "To irrigate crops directly",
                  "To store drinking water only",
                ],
                1,
              ),
              "To trap sediment and slow water",
              ["Check dams control gully erosion.", "State check dam purpose."],
            ),
            bq({
              key: "ag8b-conserve-15",
              difficulty: "standard",
              prompt:
                "Explain two benefits of agroforestry for soil conservation.",
              answer: text([
                "tree roots hold soil and reduce erosion; tree cover protects soil from rain and wind",
                "roots stabilise soil and canopy cover reduces erosion",
              ]),
              finalAnswer:
                "Tree roots stabilise soil and tree cover protects it from rain and wind",
              steps: [
                ["Roots", "Tree roots bind soil and reduce gully formation.", "M1"],
                ["Canopy", "Cover reduces raindrop impact and wind erosion.", "A1"],
              ],
            }),
            q1(
              "ag8b-conserve-16",
              "standard",
              "How does a cover crop protect soil?",
              mcq(
                [
                  "It removes all nutrients",
                  "It covers the surface and reduces erosion",
                  "It increases runoff",
                  "It prevents all rainfall",
                ],
                1,
              ),
              "It covers the surface and reduces erosion",
              ["Cover crops protect bare soil.", "Explain cover crops."],
            ),
            q1(
              "ag8b-conserve-17",
              "standard",
              "What is an advantage of reduced tillage?",
              mcq(
                [
                  "It always increases weeds",
                  "It disturbs soil less and helps retain moisture and structure",
                  "It removes all crop residues",
                  "It makes slopes steeper",
                ],
                1,
              ),
              "It disturbs soil less and helps retain moisture and structure",
              ["Less tillage protects soil.", "State reduced tillage benefit."],
            ),
            q1(
              "ag8b-conserve-18",
              "standard",
              "Controlled grazing helps prevent erosion by:",
              mcq(
                [
                  "Allowing animals to eat all vegetation",
                  "Limiting grazing so vegetation can recover",
                  "Removing all grass",
                  "Increasing bare patches",
                ],
                1,
              ),
              "Limiting grazing so vegetation can recover",
              ["Controlled grazing protects cover.", "Explain grazing control."],
            ),
            bq({
              key: "ag8b-conserve-19",
              difficulty: "advanced",
              prompt:
                "Compare contour ploughing with ploughing up and down a slope.",
              answer: text([
                "contour ploughing follows level lines and slows runoff; ploughing downhill creates channels and increases erosion",
                "contour work reduces erosion while downhill ploughing accelerates water flow",
              ]),
              finalAnswer:
                "Contour ploughing slows runoff; downhill ploughing increases erosion",
              steps: [
                ["Contour", "Level furrows intercept water and soil.", "M1"],
                ["Downhill", "Channels speed runoff and deepen erosion.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-conserve-20",
              difficulty: "advanced",
              prompt:
                "A farmer has a steep field with sheet erosion and wants a practical conservation plan. Recommend three measures.",
              answer: text([
                "plant cover crops or grass strips on contours; build terraces or contour bunds; maintain drainage and repair gullies",
                "cover the soil, contour the land and control runoff with terraces and drains",
              ]),
              finalAnswer:
                "Use cover crops, contour terraces and maintained drainage",
              steps: [
                ["Cover", "Use mulch, cover crops or grass strips.", "M1"],
                ["Land shaping", "Use terraces, contour bunds and drains.", "A1"],
              ],
            }),
            q1(
              "ag8b-conserve-21",
              "advanced",
              "How does erosion reduce crop yields indirectly?",
              mcq(
                [
                  "It makes soil wetter",
                  "It removes fertile topsoil and its nutrients",
                  "It increases sunlight",
                  "It improves drainage everywhere",
                ],
                1,
              ),
              "It removes fertile topsoil and its nutrients",
              ["Topsoil loss lowers fertility.", "Link erosion to yield."],
            ),
            bq({
              key: "ag8b-conserve-22",
              difficulty: "advanced",
              prompt:
                "A farmer burns crop residues after harvest to clear the field quickly. Evaluate this practice for soil fertility and erosion.",
              answer: text([
                "burning removes organic matter and nutrients and leaves soil bare, increasing erosion; residues should be returned as mulch or compost",
                "burning reduces fertility and exposes soil; use residues as mulch instead",
              ]),
              finalAnswer:
                "Burning removes nutrients and exposes soil; return residues as mulch or compost",
              steps: [
                ["Problem", "Burning loses nutrients and cover.", "M1"],
                ["Alternative", "Mulch or compost residues instead.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-conserve-23",
              difficulty: "advanced",
              prompt:
                "Design a conservation plan for a smallholder who farms a sloping field and also keeps livestock.",
              answer: text([
                "plant grass strips and cover crops on contours; control grazing with rotation or zero grazing; maintain drains and repair gullies",
                "use contours, controlled grazing and maintained drainage to protect the sloping field",
              ]),
              finalAnswer:
                "Use contour conservation, controlled grazing and drainage maintenance",
              steps: [
                ["Crop land", "Contour planting, grass strips and cover crops.", "M1"],
                ["Livestock", "Control grazing and maintain drains.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "water-management",
      title: "Water Management",
      description:
        "Choose irrigation methods, schedule watering and manage farm water sources and drainage.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "irrigation-methods-and-scheduling",
          title: "Irrigation methods and scheduling",
          summary:
            "Compare irrigation methods and decide when and how much water crops need.",
          lesson: {
            objectives: [
              "Compare common irrigation methods",
              "Explain factors affecting irrigation scheduling",
              "Select a suitable irrigation method for a crop and farm",
            ],
            explanation: [
              "Irrigation is the artificial supply of water to crops when rainfall is insufficient. Rain-fed farming depends entirely on natural rain, while irrigated farming gives more control over yield. The amount of water needed depends on the crop, growth stage, soil type, weather and the previous moisture in the soil.",
              "Common methods include furrow irrigation, where channels carry water along crop rows; basin irrigation, where water pools around trees or vines; sprinkler irrigation, where water is sprayed like rain over a field; and drip irrigation, where water drips slowly to each plant root. Furrow is simple for row crops, basin suits orchards, sprinkler covers large areas quickly, and drip saves water but needs investment.",
              "Crops need water at every stage, but critical periods such as germination, flowering and fruit set are most sensitive to shortage. Sandy soils dry quickly and need frequent light watering, while clay soils hold water longer and may need less frequent but deeper irrigation. Farmers can judge scheduling by checking soil moisture, watching for wilting and using simple tools such as tensiometers.",
              "Timing matters. Water should usually be applied early in the morning or late in the afternoon to reduce evaporation. Too little water causes wilting and poor yield; too much causes waterlogging, weak roots, diseases and wasted water. In dry areas, drip irrigation and mulching can improve water use efficiency. The best method balances crop needs, water availability, labour, cost and the farmer's resources.",
            ],
            keyFacts: [
              {
                title: "Irrigation",
                statement:
                  "Artificial supply of water to crops when rainfall is insufficient.",
              },
              {
                title: "Furrow and basin",
                statement:
                  "Furrow suits row crops; basin suits trees and vines.",
              },
              {
                title: "Drip irrigation",
                statement:
                  "Water drips to each root zone and saves water.",
              },
              {
                title: "Critical stages",
                statement:
                  "Germination, flowering and fruit set need reliable water.",
              },
            ],
            workedExample: {
              problem:
                "A farmer grows vegetables on sandy soil and has limited water. Which irrigation method and schedule should she choose?",
              steps: [
                "Sandy soil dries quickly, so water is needed frequently but in small amounts.",
                "Drip irrigation delivers water to roots with little loss and can be scheduled often.",
              ],
              answer:
                "Drip irrigation with frequent light watering",
            },
            commonMistakes: [
              "Watering at midday — much water evaporates before reaching roots",
              "Using the same schedule for all soils — sandy and clay soils behave differently",
              "Ignoring critical crop stages — flowering and fruiting need reliable water",
            ],
            realLifeLink:
              "Many Kenyan vegetable farmers use drip kits and water tanks to grow crops during dry spells with less water.",
            diagrams: [irrigationTable, irrigationFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Irrigation",
              statement:
                "The artificial supply of water to crops when rainfall is insufficient.",
            },
            {
              kind: "principle",
              title: "Match method to farm",
              statement:
                "Choose irrigation based on crop, soil, water availability and cost.",
            },
            {
              kind: "property",
              title: "Water timing",
              statement:
                "Water early morning or evening and increase supply at critical crop stages.",
            },
          ],
          questions: [
            q1(
              "ag8b-irrig-01",
              "foundation",
              "What is irrigation?",
              mcq(
                [
                  "Removing water from fields",
                  "Artificial supply of water to crops",
                  "Planting trees near rivers",
                  "Measuring rainfall",
                ],
                1,
              ),
              "Artificial supply of water to crops",
              ["Irrigation supplies water artificially.", "Define irrigation."],
            ),
            q1(
              "ag8b-irrig-02",
              "foundation",
              "The main advantage of irrigation is that it:",
              mcq(
                [
                  "Removes all weeds",
                  "Supplements rainfall when water is scarce",
                  "Makes soil more acidic",
                  "Prevents all pests",
                ],
                1,
              ),
              "Supplements rainfall when water is scarce",
              ["Irrigation adds water when needed.", "State irrigation benefit."],
            ),
            q1(
              "ag8b-irrig-03",
              "foundation",
              "Furrow irrigation is best suited to:",
              mcq(["Trees only", "Row crops such as maize", "Fish ponds", "Greenhouses only"], 1),
              "Row crops such as maize",
              ["Furrows run along crop rows.", "Match method to crop."],
            ),
            q1(
              "ag8b-irrig-04",
              "foundation",
              "Basin irrigation is commonly used for:",
              mcq(["Maize rows", "Trees and vines", "Greenhouse floors", "Fish tanks"], 1),
              "Trees and vines",
              ["Basins pool water around plants.", "Recall basin use."],
            ),
            q1(
              "ag8b-irrig-05",
              "foundation",
              "Drip irrigation delivers water:",
              mcq(
                [
                  "Over the whole field like rain",
                  "Directly to each plant root zone",
                  "Only through furrows",
                  "By flooding the whole farm",
                ],
                1,
              ),
              "Directly to each plant root zone",
              ["Drip targets roots.", "Describe drip irrigation."],
            ),
            q1(
              "ag8b-irrig-06",
              "foundation",
              "Sprinkler irrigation is especially useful for:",
              mcq(
                ["Small home gardens only", "Large areas that need even coverage", "Underground pipes only", "Fish farming"],
                1,
              ),
              "Large areas that need even coverage",
              ["Sprinklers cover wide areas.", "State sprinkler advantage."],
            ),
            q1(
              "ag8b-irrig-07",
              "foundation",
              "The best time of day to irrigate is usually:",
              mcq(
                ["Midday when the sun is hottest", "Early morning or evening", "At midnight only", "During heavy rain"],
                1,
              ),
              "Early morning or evening",
              ["Cooler times reduce evaporation.", "Choose irrigation timing."],
            ),
            q1(
              "ag8b-irrig-08",
              "foundation",
              "Which crop stage is especially sensitive to water shortage?",
              mcq(
                ["Harvesting only", "Flowering and fruit set", "Storage", "Marketing"],
                1,
              ),
              "Flowering and fruit set",
              ["Critical stages need reliable water.", "Identify sensitive stage."],
            ),
            q1(
              "ag8b-irrig-09",
              "foundation",
              "Study the table. Which method best suits water-scarce vegetable growing?",
              mcq(["Furrow", "Basin", "Drip", "Open flooding"], 2),
              "Drip",
              ["Drip saves water at the root zone.", "Read irrigation table."],
              irrigationTable,
            ),
            bq({
              key: "ag8b-irrig-10",
              difficulty: "standard",
              prompt:
                "Compare furrow irrigation and drip irrigation in terms of water use and suitable crops.",
              answer: text([
                "furrow irrigation channels water along rows and suits row crops; drip delivers water to roots, uses less water and suits vegetables",
                "furrow is simpler for rows; drip is efficient for water-scarce crops",
              ]),
              finalAnswer:
                "Furrow suits row crops; drip saves water and suits vegetables",
              steps: [
                ["Furrow", "Channels water along crop rows.", "M1"],
                ["Drip", "Targets roots and saves water.", "A1"],
              ],
            }),
            q1(
              "ag8b-irrig-11",
              "standard",
              "How should irrigation be scheduled on sandy soil?",
              mcq(
                ["Rarely and deeply", "Frequently in small amounts", "Only once a year", "Never"],
                1,
              ),
              "Frequently in small amounts",
              ["Sandy soil dries quickly.", "Schedule for sandy soil."],
            ),
            q1(
              "ag8b-irrig-12",
              "standard",
              "Clay soil usually needs irrigation:",
              mcq(
                ["Every hour", "Less frequently but with deeper watering", "Only at night", "Never because it is fertile"],
                1,
              ),
              "Less frequently but with deeper watering",
              ["Clay holds water longer.", "Schedule for clay soil."],
            ),
            bq({
              key: "ag8b-irrig-13",
              difficulty: "standard",
              prompt:
                "A farmer notices water pooling and yellowing leaves after irrigation. Explain two likely causes.",
              answer: text([
                "too much water may be causing waterlogging and weak roots; irrigation may be too frequent or the field may need drainage",
                "excess water waterlogs soil and damages roots; reduce frequency and improve drainage",
              ]),
              finalAnswer:
                "Over-irrigation causes waterlogging and root damage; reduce water and improve drainage",
              steps: [
                ["Cause", "Excess water waterlogs the soil.", "M1"],
                ["Response", "Reduce frequency and improve drainage.", "A1"],
              ],
            }),
            q1(
              "ag8b-irrig-14",
              "standard",
              "Wilting during the day may indicate:",
              mcq(
                ["Too much water", "Too little water", "Too much fertiliser only", "Too much sunlight only"],
                1,
              ),
              "Too little water",
              ["Wilting signals water stress.", "Identify under-irrigation."],
            ),
            q1(
              "ag8b-irrig-15",
              "standard",
              "If 300 plants each need 2 litres of water daily, calculate the total daily requirement.",
              num(600, "litres"),
              "600 litres",
              ["300 x 2 = 600 litres.", "Multiply plants by litres per plant."],
            ),
            q1(
              "ag8b-irrig-16",
              "standard",
              "Which irrigation method is most suitable for a mango orchard?",
              mcq(["Furrow", "Basin", "Drip only", "No irrigation"], 1),
              "Basin",
              ["Basins pool water around trees.", "Match method to orchard."],
            ),
            bq({
              key: "ag8b-irrig-17",
              difficulty: "standard",
              prompt:
                "State one advantage and one disadvantage of sprinkler irrigation.",
              answer: text([
                "advantage: covers large areas evenly; disadvantage: water may evaporate or wet leaves and spread disease",
                "even coverage but possible evaporation and leaf wetting",
              ]),
              finalAnswer:
                "Even coverage, but evaporation and leaf wetting are possible",
              steps: [
                ["Advantage", "Covers large areas evenly.", "M1"],
                ["Disadvantage", "Evaporation and leaf wetting.", "A1"],
              ],
            }),
            q1(
              "ag8b-irrig-18",
              "standard",
              "How does irrigated farming differ from rain-fed farming?",
              mcq(
                [
                  "It uses no water",
                  "It supplies water artificially to supplement rainfall",
                  "It grows only trees",
                  "It requires no labour",
                ],
                1,
              ),
              "It supplies water artificially to supplement rainfall",
              ["Irrigation supplements rain.", "Compare farming systems."],
            ),
            bq({
              key: "ag8b-irrig-19",
              difficulty: "advanced",
              prompt:
                "Recommend three ways a farmer can conserve water when irrigating a vegetable garden.",
              answer: text([
                "use drip irrigation, mulch the soil and water early morning or evening",
                "drip, mulching and correct timing reduce water loss",
              ]),
              finalAnswer:
                "Use drip irrigation, mulch and water at cooler times",
              steps: [
                ["Method", "Drip reduces evaporation and runoff.", "M1"],
                ["Practice", "Mulch and time watering to reduce loss.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-irrig-20",
              difficulty: "advanced",
              prompt:
                "Design an irrigation plan for a small vegetable nursery on sandy soil with limited water.",
              answer: text([
                "use drip irrigation for frequent light watering; mulch beds to retain moisture; water early morning and monitor soil moisture",
                "drip plus mulch and morning watering suits sandy soil and saves water",
              ]),
              finalAnswer:
                "Use drip, mulch and morning watering for the sandy nursery",
              steps: [
                ["Method", "Drip gives frequent light water to roots.", "M1"],
                ["Management", "Mulch and monitor soil moisture.", "A1"],
              ],
            }),
            q1(
              "ag8b-irrig-21",
              "advanced",
              "A farmer waters vegetables lightly every day at midday. Explain why this may be inefficient.",
              mcq(
                [
                  "Midday sun increases evaporation and light daily watering may not reach roots deeply",
                  "It always improves yield",
                  "It prevents all disease",
                  "It cools the soil",
                ],
                0,
              ),
              "Midday sun increases evaporation and light daily watering may not reach roots deeply",
              ["Timing and depth affect efficiency.", "Evaluate watering practice."],
            ),
            bq({
              key: "ag8b-irrig-22",
              difficulty: "advanced",
              prompt:
                "Compare the water efficiency and cost of drip irrigation with furrow irrigation for a small vegetable farm.",
              answer: text([
                "drip uses less water and targets roots but costs more to install; furrow is cheaper but loses more water through evaporation and runoff",
                "drip is efficient but costly; furrow is cheaper but less efficient",
              ]),
              finalAnswer:
                "Drip is water-efficient but costly; furrow is cheaper but less efficient",
              steps: [
                ["Efficiency", "Drip loses less water than furrow.", "M1"],
                ["Cost", "Drip needs more investment than furrow.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-irrig-23",
              difficulty: "advanced",
              prompt:
                "A farmer in a dry area wants to grow vegetables but has limited water. Recommend a crop and irrigation strategy.",
              answer: text([
                "choose drought-tolerant vegetables and use drip irrigation with mulch and rainwater harvesting",
                "drought-tolerant crops plus drip, mulch and stored water",
              ]),
              finalAnswer:
                "Choose drought-tolerant crops and use drip, mulch and stored water",
              steps: [
                ["Crop choice", "Select crops that tolerate dry conditions.", "M1"],
                ["Water strategy", "Use drip, mulch and stored water.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "drainage-water-sources-and-storage",
          title: "Drainage, water sources and storage",
          summary:
            "Manage excess water, identify farm water sources and store water safely.",
          lesson: {
            objectives: [
              "Explain why drainage is needed on farms",
              "Identify common sources of farm water",
              "Describe methods of storing and harvesting water",
            ],
            explanation: [
              "Drainage is the removal of excess water from farmland. Too much water causes waterlogging, which fills soil pores and reduces oxygen around roots. Waterlogged crops may yellow, wilt, develop diseases and fail to absorb nutrients even when the soil looks wet.",
              "Open drains are channels dug on the surface to carry water away. Subsurface drains are pipes placed below the soil to remove water without disturbing the surface. Ridges, furrows and raised beds shape the land so water moves away from roots. Drainage works must be kept clear of soil, weeds and rubbish so they continue to flow.",
              "Farm water comes from rain, rivers, streams, springs, wells, boreholes, dams and stored tanks. Rain is free but unreliable; surface water is easy to collect but may flood or dry up; groundwater from wells and boreholes is often more reliable in dry seasons. The best source depends on location, quantity, quality, cost and distance from the farm.",
              "Water can be harvested from roofs, roads and land surfaces into tanks, ponds, pans or sand dams. Storage helps during dry spells, but water must be covered to prevent contamination by animals, dust and sunlight. Good water management combines a reliable source, safe storage, efficient use and proper drainage so crops receive enough water without being waterlogged.",
            ],
            keyFacts: [
              {
                title: "Drainage",
                statement:
                  "Removal of excess water so roots receive enough air.",
              },
              {
                title: "Open drains",
                statement:
                  "Surface channels that carry surplus water away.",
              },
              {
                title: "Groundwater",
                statement:
                  "Water from wells and boreholes; often reliable in dry seasons.",
              },
              {
                title: "Water storage",
                statement:
                  "Tanks, ponds, pans and sand dams store water for later use.",
              },
            ],
            workedExample: {
              problem:
                "A maize field near a river stays waterlogged after rain. Suggest two drainage improvements.",
              steps: [
                "Waterlogging shows drainage is poor.",
                "Dig open drains or raise beds so water can leave the root zone.",
              ],
              answer:
                "Open drainage channels and raised beds",
            },
            commonMistakes: [
              "Thinking more water is always better — excess water damages roots",
              "Ignoring drainage maintenance — blocked drains cause waterlogging",
              "Using contaminated water — crops and people can become sick",
            ],
            realLifeLink:
              "Kenyan farmers use roof tanks, earth dams and sand dams to store water for irrigation during dry seasons.",
            diagrams: [waterSourceTable, drainageFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Drainage",
              statement:
                "The removal of excess water from soil so roots can breathe.",
            },
            {
              kind: "property",
              title: "Waterlogging",
              statement:
                "Waterlogged soil has too little air and damages roots.",
            },
            {
              kind: "principle",
              title: "Safe water management",
              statement:
                "Use clean, reliable water and maintain drainage and storage works.",
            },
          ],
          questions: [
            q1(
              "ag8b-drain-01",
              "foundation",
              "What is drainage on a farm?",
              mcq(
                [
                  "Adding water to crops",
                  "Removing excess water from soil",
                  "Planting grass",
                  "Measuring rainfall",
                ],
                1,
              ),
              "Removing excess water from soil",
              ["Drainage removes surplus water.", "Define drainage."],
            ),
            q1(
              "ag8b-drain-02",
              "foundation",
              "Waterlogging harms crops mainly because it:",
              mcq(
                [
                  "Gives roots too much air",
                  "Reduces oxygen around roots",
                  "Makes soil too dry",
                  "Kills all pests",
                ],
                1,
              ),
              "Reduces oxygen around roots",
              ["Water fills soil pores.", "Explain waterlogging harm."],
            ),
            q1(
              "ag8b-drain-03",
              "foundation",
              "Open drains are used to:",
              mcq(
                [
                  "Store drinking water",
                  "Carry surplus water away on the surface",
                  "Raise the water table",
                  "Block rainfall",
                ],
                1,
              ),
              "Carry surplus water away on the surface",
              ["Open drains remove surface water.", "State open drain purpose."],
            ),
            q1(
              "ag8b-drain-04",
              "foundation",
              "Subsurface drains are placed:",
              mcq(
                ["On top of crops", "Below the soil surface", "Inside grain stores", "Above trees only"],
                1,
              ),
              "Below the soil surface",
              ["Subsurface drains remove water below ground.", "Locate subsurface drains."],
            ),
            q1(
              "ag8b-drain-05",
              "foundation",
              "Raised beds help drainage by:",
              mcq(
                [
                  "Making soil wetter",
                  "Keeping roots above excess water",
                  "Removing all nutrients",
                  "Increasing evaporation only",
                ],
                1,
              ),
              "Keeping roots above excess water",
              ["Raised beds lift roots.", "Explain raised beds."],
            ),
            q1(
              "ag8b-drain-06",
              "foundation",
              "Rivers and streams are examples of:",
              mcq(["Groundwater", "Surface water", "Stored water", "Rain only"], 1),
              "Surface water",
              ["Rivers flow on the surface.", "Classify water source."],
            ),
            q1(
              "ag8b-drain-07",
              "foundation",
              "Water from a borehole is classified as:",
              mcq(["Rainwater", "Surface water", "Groundwater", "Sea water"], 2),
              "Groundwater",
              ["Boreholes tap underground water.", "Classify borehole water."],
            ),
            q1(
              "ag8b-drain-08",
              "foundation",
              "A water tank on a farm is used for:",
              mcq(
                [
                  "Growing crops directly",
                  "Storing water for later use",
                  "Measuring rainfall",
                  "Controlling pests",
                ],
                1,
              ),
              "Storing water for later use",
              ["Tanks store water.", "State tank purpose."],
            ),
            q1(
              "ag8b-drain-09",
              "foundation",
              "Study the table. Which source is often most reliable in the dry season?",
              mcq(["Rain", "Surface stream", "Borehole", "Puddle"], 2),
              "Borehole",
              ["Groundwater is less affected by dry weather.", "Choose reliable source."],
              waterSourceTable,
            ),
            q1(
              "ag8b-drain-10",
              "standard",
              "Distinguish between irrigation and drainage.",
              text([
                "irrigation adds water to crops; drainage removes excess water from soil",
                "irrigation supplies water while drainage removes surplus water",
              ]),
              "Irrigation adds water; drainage removes excess water",
              ["One adds, one removes water.", "Compare irrigation and drainage."],
            ),
            q1(
              "ag8b-drain-11",
              "standard",
              "Name two causes of waterlogging on a farm.",
              text([
                "poor drainage and over-irrigation or compacted soil",
                "heavy rain on poorly drained land and excessive watering",
              ]),
              "e.g. poor drainage, over-irrigation or compacted soil",
              ["Water cannot leave the soil.", "List waterlogging causes."],
            ),
            q1(
              "ag8b-drain-12",
              "standard",
              "Compare open drains and subsurface drains.",
              mcq(
                [
                  "Both are identical",
                  "Open drains are surface channels; subsurface drains are pipes below the soil",
                  "Subsurface drains are always better for all farms",
                  "Open drains store water",
                ],
                1,
              ),
              "Open drains are surface channels; subsurface drains are pipes below the soil",
              ["Compare location and use.", "Distinguish drains."],
            ),
            q1(
              "ag8b-drain-13",
              "advanced",
              "What should a farmer consider when choosing a water source?",
              mcq(
                [
                  "Only the colour of the water",
                  "Quantity, quality, reliability and distance",
                  "Only the size of the tank",
                  "The number of trees nearby",
                ],
                1,
              ),
              "Quantity, quality, reliability and distance",
              ["Water source must be usable.", "List selection factors."],
            ),
            q1(
              "ag8b-drain-14",
              "standard",
              "Roof water harvesting means:",
              mcq(
                [
                  "Collecting rainwater from roofs into storage",
                  "Pumping river water uphill",
                  "Drilling a borehole",
                  "Building a fish pond",
                ],
                0,
              ),
              "Collecting rainwater from roofs into storage",
              ["Roof runoff can be stored.", "Define roof harvesting."],
            ),
            bq({
              key: "ag8b-drain-15",
              difficulty: "standard",
              prompt:
                "Explain two advantages of storing water on a farm.",
              answer: text([
                "stored water is available during dry seasons; it reduces dependence on unreliable rainfall",
                "storage ensures supply and allows irrigation when rain fails",
              ]),
              finalAnswer:
                "Stored water is available during dry seasons and reduces rain dependence",
              steps: [
                ["Availability", "Water can be used when rain is scarce.", "M1"],
                ["Reliability", "Storage reduces dependence on rainfall.", "A1"],
              ],
            }),
            q1(
              "ag8b-drain-16",
              "standard",
              "Why should drainage channels be cleared regularly?",
              mcq(
                [
                  "To make them deeper each day",
                  "To remove blockages so water can flow",
                  "To attract fish",
                  "To increase weeds",
                ],
                1,
              ),
              "To remove blockages so water can flow",
              ["Clear drains prevent waterlogging.", "Explain maintenance."],
            ),
            q1(
              "ag8b-drain-17",
              "standard",
              "Why is water quality important for irrigation?",
              mcq(
                [
                  "Dirty water improves growth",
                  "Contaminated water can harm crops and people",
                  "Quality does not matter",
                  "Only colour matters",
                ],
                1,
              ),
              "Contaminated water can harm crops and people",
              ["Clean water protects health.", "State water quality importance."],
            ),
            q1(
              "ag8b-drain-18",
              "standard",
              "A storage tank should be covered mainly to:",
              mcq(
                [
                  "Make it heavier",
                  "Prevent contamination and reduce evaporation",
                  "Block all sunlight always",
                  "Stop water flow completely",
                ],
                1,
              ),
              "Prevent contamination and reduce evaporation",
              ["Covers protect stored water.", "Explain tank cover."],
            ),
            q1(
              "ag8b-drain-19",
              "standard",
              "If a 1000 litre tank is 60 percent full, how much water does it contain?",
              num(600, "litres"),
              "600 litres",
              ["1000 x 0.6 = 600 litres.", "Calculate percentage of capacity."],
            ),
            bq({
              key: "ag8b-drain-20",
              difficulty: "advanced",
              prompt:
                "A flat clay field near a river floods during heavy rain. Recommend a drainage plan.",
              answer: text([
                "dig open drains around and through the field; add raised beds or ridges and maintain the drains before each rainy season",
                "surface drains plus raised beds and regular maintenance",
              ]),
              finalAnswer:
                "Use open drains, raised beds and regular maintenance",
              steps: [
                ["Problem", "Flat clay near river floods and waterlogs.", "M1"],
                ["Plan", "Open drains, raised beds and maintenance.", "A1"],
              ],
            }),
            q1(
              "ag8b-drain-21",
              "advanced",
              "A remote farm has no river but receives occasional rain. Recommend a water source and storage method.",
              mcq(
                [
                  "Drill many boreholes",
                  "Harvest roof runoff into tanks or build a pan or sand dam",
                  "Use only river water",
                  "Store water in open uncovered pits",
                ],
                1,
              ),
              "Harvest roof runoff into tanks or build a pan or sand dam",
              ["Rain can be stored locally.", "Recommend source and storage."],
            ),
            bq({
              key: "ag8b-drain-22",
              difficulty: "advanced",
              prompt:
                "Why should farm workers avoid using the same untreated water source for drinking and crop irrigation without care?",
              answer: text([
                "contaminated water can spread disease to people and crops; water should be treated or kept clean",
                "shared untreated water may carry pathogens; clean or treat it",
              ]),
              finalAnswer:
                "Contaminated water can spread disease; keep or treat water safely",
              steps: [
                ["Risk", "Untreated water may carry disease.", "M1"],
                ["Control", "Treat or keep water clean.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-drain-23",
              difficulty: "advanced",
              prompt:
                "Plan a simple water harvesting system for a school garden with a corrugated iron roof.",
              answer: text([
                "fit gutters and downpipes to the roof, direct water into a covered tank and use it for irrigation during dry periods",
                "roof gutters channel rain into a covered storage tank for irrigation",
              ]),
              finalAnswer:
                "Use gutters and a covered tank to harvest roof rainwater",
              steps: [
                ["Collection", "Gutters collect roof runoff.", "M1"],
                ["Storage", "A covered tank stores water safely.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "farm-equipment-and-management",
      title: "Farm Equipment and Management",
      description:
        "Use farm tools and power safely and manage records and farm enterprises.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-tools-machinery-and-power",
          title: "Farm tools, machinery and farm power",
          summary:
            "Identify farm tools and machines, choose suitable power and apply safe maintenance.",
          lesson: {
            objectives: [
              "Name common farm tools and their uses",
              "Distinguish human, animal and mechanical power",
              "Explain tool care, safety and maintenance",
            ],
            explanation: [
              "Farm tools are implements used for digging, cutting, planting, spraying and carrying. Hand tools include the jembe for digging and weeding, the panga for clearing vegetation, the spade for holes and trenches, the rake for levelling, the watering can for seedlings and the sprayer for pesticides or foliar feeds. A wheelbarrow carries manure, harvest and water across the farm.",
              "Farm power is the energy used to do work. Human power uses hands and simple tools and suits small gardens and careful work. Animal power uses oxen, donkeys or horses for ploughing, harrowing and transport. Mechanical power uses tractors, planters, harvesters, pumps and threshers for large farms where speed and heavy work are needed.",
              "The right tool depends on the task, plot size, soil, cost and availability. A farmer may use a jembe for weeding a small bed, oxen for ploughing two hectares or a tractor for a large commercial farm. Before use, tools should be inspected for damage and machines checked for fuel, tyres, belts and safety guards.",
              "Maintenance keeps tools safe and efficient. Blades should be sharpened, wooden handles checked for cracks, moving parts oiled and machines cleaned after use. Tools must be stored dry to prevent rust. Workers should wear protective clothing, keep children away from machines and follow safety instructions to prevent injury.",
            ],
            keyFacts: [
              {
                title: "Hand tools",
                statement:
                  "Jembe, panga, spade, rake, watering can and sprayer.",
              },
              {
                title: "Human power",
                statement:
                  "Work done by hands and simple tools; suits small jobs.",
              },
              {
                title: "Animal power",
                statement:
                  "Oxen or donkeys used for ploughing and transport.",
              },
              {
                title: "Mechanical power",
                statement:
                  "Tractors, pumps and harvesters used for large or heavy work.",
              },
            ],
            workedExample: {
              problem:
                "A farmer must weed a small vegetable bed and plough two hectares. Suggest suitable tools and power for each task.",
              steps: [
                "Weeding a small bed needs a jembe or hand hoe.",
                "Ploughing two hectares is heavy work suited to animal or mechanical power.",
              ],
              answer:
                "Use a jembe for weeding and oxen or a tractor for ploughing",
            },
            commonMistakes: [
              "Using the wrong tool for the task — it wastes time and can damage crops",
              "Ignoring maintenance — blunt or broken tools are unsafe",
              "Letting children operate machines — accidents can be serious",
            ],
            realLifeLink:
              "Many Kenyan smallholders use jembes and ox-drawn ploughs, while larger farms use tractors for planting and harvesting.",
            diagrams: [toolTable, powerFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm tool",
              statement:
                "An implement used for digging, cutting, spraying or carrying on the farm.",
            },
            {
              kind: "property",
              title: "Farm power",
              statement:
                "Energy from humans, animals or machines used to do farm work.",
            },
            {
              kind: "principle",
              title: "Safe maintenance",
              statement:
                "Inspect, clean, sharpen and store tools and machines correctly.",
            },
          ],
          questions: [
            q1("ag8b-tools-01","foundation","What is a farm tool?",mcq(["A type of crop","An implement used for farm work","A weather report","A market price"],1),"An implement used for farm work",["Tools help farm work.","Define farm tool."]),
            q1("ag8b-tools-02","foundation","The jembe is mainly used for:",mcq(["Milking cows","Digging, weeding and planting","Selling produce","Storing grain"],1),"Digging, weeding and planting",["Jembe is a digging tool.","Identify jembe use."]),
            q1("ag8b-tools-03","foundation","The panga is best used for:",mcq(["Watering seedlings","Clearing weeds and cutting","Weighing produce","Drawing water"],1),"Clearing weeds and cutting",["Panga cuts vegetation.","Identify panga use."]),
            q1("ag8b-tools-04","foundation","A sprayer is used to:",mcq(["Dig holes","Apply pesticides or foliar feed","Harvest maize","Carry water only"],1),"Apply pesticides or foliar feed",["Sprayers apply liquids.","Identify sprayer use."]),
            q1("ag8b-tools-05","foundation","A wheelbarrow is mainly used for:",mcq(["Carrying loads around the farm","Ploughing deep soil","Milking animals","Selling eggs"],0),"Carrying loads around the farm",["Wheelbarrow transports materials.","Identify wheelbarrow use."]),
            q1("ag8b-tools-06","foundation","Which is an example of human power on a farm?",mcq(["Tractor","Oxen","Hands using a hoe","Water pump"],2),"Hands using a hoe",["Human power uses hands.","Classify farm power."]),
            q1("ag8b-tools-07","foundation","Oxen pulling a plough is an example of:",mcq(["Mechanical power","Animal power","Solar power","Wind power"],1),"Animal power",["Animals provide farm power.","Classify animal power."]),
            q1("ag8b-tools-08","foundation","A tractor is an example of:",mcq(["Human power","Animal power","Mechanical power","Water power"],2),"Mechanical power",["Machines use mechanical power.","Classify mechanical power."]),
            q1("ag8b-tools-09","foundation","Study the table. Which care step keeps a panga effective?",mcq(["Leave it in water","Sharpen and oil the blade","Store it in mud","Remove the handle"],1),"Sharpen and oil the blade",["Sharp clean blades work best.","Read tool care table."],toolTable),
            q1("ag8b-tools-10","standard","Which tool is most suitable for weeding a small vegetable bed?",mcq(["Tractor","Jembe or hand hoe","Fishing net","Water pump"],1),"Jembe or hand hoe",["Small beds need hand tools.","Match tool to task."]),
            q1("ag8b-tools-11","standard","Compare human power and animal power for farm work.",text(["human power is cheap and precise but slow; animal power is stronger and faster but needs feed and care","human power suits small jobs; animal power suits ploughing and transport"]),"Human power is cheap but slow; animal power is stronger but needs care",["Compare labour sources.","Contrast power types."]),
            q1("ag8b-tools-12","standard","When is mechanical power most appropriate?",mcq(["Weeding one small bed","Large farms needing fast heavy work","Picking one ripe fruit","Cleaning a small coop"],1),"Large farms needing fast heavy work",["Machines suit large jobs.","Choose power by size."]),
            q1("ag8b-tools-13","standard","Why is regular maintenance of farm tools important?",text(["maintenance keeps tools safe, efficient and durable; broken tools can injure users","clean sharp maintained tools last longer and work safely"]),"Maintenance improves safety and efficiency",["Care prevents damage.","Explain maintenance."]),
            q1("ag8b-tools-14","standard","Before using a farm machine, a farmer should:",mcq(["Check fuel, tyres, guards and safety devices","Start it immediately","Remove all safety covers","Ask children to operate it"],0),"Check fuel, tyres, guards and safety devices",["Inspect machines first.","State safety check."]),
            q1("ag8b-tools-15","standard","Which power is most suitable for ploughing five hectares?",mcq(["Hands only","Oxen or a tractor","A watering can","A panga"],1),"Oxen or a tractor",["Large area needs strong power.","Choose power for area."]),
            q1("ag8b-tools-16","standard","Which tool is best for clearing thick bushes?",mcq(["Spoon","Panga or machete","Watering can","Sprayer"],1),"Panga or machete",["Cutting tools clear bushes.","Match tool to task."]),
            bq({key:"ag8b-tools-17",difficulty:"standard",prompt:"Explain two safety precautions when using farm tools and machines.",answer:text(["wear protective clothing and keep children away; inspect tools and machines before use","inspect equipment and use protective gear safely"]),finalAnswer:"Inspect equipment and use protective gear",steps:[["Precaution","Wear protection and keep children safe.","M1"],["Equipment","Inspect tools before use.","A1"]]}),
            q1("ag8b-tools-18","standard","Tools should be stored:",mcq(["In mud","Clean and dry to prevent rust","Inside animal feed","Under water"],1),"Clean and dry to prevent rust",["Dry storage prevents rust.","Recall storage practice."]),
            q1("ag8b-tools-19","advanced","A smallholder has limited money but needs to clear land and plough one hectare. Recommend a power plan.",mcq(["Buy a large tractor immediately","Use hand tools and ox-drawn plough where possible","Use no tools","Burn all vegetation"],1),"Use hand tools and ox-drawn plough where possible",["Match power to resources.","Recommend practical power."]),
            bq({key:"ag8b-tools-20",difficulty:"advanced",prompt:"Compare ox-drawn ploughing with tractor ploughing for a five-hectare farm.",answer:text(["oxen are cheaper but slower and need feed; tractors are faster and stronger but costly to buy and maintain","animal power is economical; mechanical power is fast but expensive"]),finalAnswer:"Oxen are economical but slow; tractors are fast but costly",steps:[["Animal power","Oxen are cheaper but slower.","M1"],["Mechanical power","Tractors are faster but cost more.","A1"]]}),
            q1("ag8b-tools-21","advanced","Why might a farmer choose animal power instead of a tractor on a hilly small farm?",mcq(["Tractors cannot move","Animals may be cheaper and more suitable for rough terrain","Animals need no care","Tractors are always unsafe"],1),"Animals may be cheaper and more suitable for rough terrain",["Match power to terrain and cost.","Evaluate power choice."]),
            bq({key:"ag8b-tools-22",difficulty:"advanced",prompt:"Design a simple maintenance routine for a farm's hand tools and one machine.",answer:text(["clean tools after use, sharpen blades, oil moving parts and store dry; service the machine regularly and check safety guards","clean, sharpen, oil and store tools; maintain machine regularly"]),finalAnswer:"Clean, sharpen, oil and store tools; service machine",steps:[["Tools","Clean, sharpen and store dry.","M1"],["Machine","Service engine and check guards.","A1"]]}),
            bq({key:"ag8b-tools-23",difficulty:"advanced",prompt:"A farmer wants to improve efficiency on a mixed crop and livestock farm. Suggest three tool or power improvements.",answer:text(["use a wheelbarrow for transport, maintain cutting tools and choose animal power for heavy work","improve transport, tool maintenance and power choice"]),finalAnswer:"Improve transport, tool care and power choice",steps:[["Tools","Maintain and use suitable tools.","M1"],["Power","Choose efficient power for tasks.","A1"]]}),
          ],
        }),
        makeConcept({
          slug: "farm-records-and-enterprise-planning",
          title: "Farm records and enterprise planning",
          summary:
            "Keep farm records, calculate profit and plan profitable agricultural enterprises.",
          lesson: {
            objectives: [
              "Explain the importance of farm records",
              "Calculate simple farm profit or loss",
              "Plan an agricultural enterprise using a budget",
            ],
            explanation: [
              "Farm records are written notes about daily activities, inputs, outputs and money. A farm diary records operations and observations; input records track seeds, fertiliser, feed, labour and chemicals; output records track harvest, sales and prices; financial records track income, expenses and profit or loss.",
              "Records help a farmer know whether the farm is making money. Profit is calculated by subtracting total expenses from total income. If income is greater than expenses, the farm makes a profit; if expenses are greater, it makes a loss. A simple budget estimates expected income and costs before the enterprise begins, helping the farmer decide whether the plan is worthwhile.",
              "Good records support planning and decision-making. They show which crops or animals are profitable, how much was spent on each input, when activities were done and what problems occurred. Records can also help a farmer access loans, sell produce, compare enterprises and improve management in the next season.",
              "Enterprise planning means choosing what to produce and how. A farmer should consider land, capital, labour, market, risk and skills. Diversifying enterprises can spread risk, while specialisation may improve efficiency. Value addition, such as processing milk into yoghurt or maize into flour, can increase income. Records and budgets turn farming from guesswork into planned management.",
            ],
            keyFacts: [
              {
                title: "Farm record",
                statement:
                  "A written note about activities, inputs, outputs or money.",
              },
              {
                title: "Profit",
                statement:
                  "Total income minus total expenses.",
              },
              {
                title: "Budget",
                statement:
                  "A plan estimating income and expenses before production.",
              },
              {
                title: "Enterprise planning",
                statement:
                  "Choosing what to produce based on resources, market and risk.",
              },
            ],
            workedExample: {
              problem:
                "A farmer sells 20 bags of maize at KSh 3,500 per bag and spends KSh 45,000 on inputs. Calculate the profit.",
              steps: [
                "Income = 20 x KSh 3,500 = KSh 70,000.",
                "Profit = KSh 70,000 - KSh 45,000 = KSh 25,000.",
              ],
              answer: "KSh 25,000 profit",
            },
            commonMistakes: [
              "Keeping records only when there is a problem — daily records are more useful",
              "Forgetting to record expenses — profit is wrong if costs are missing",
              "Choosing an enterprise without checking the market — produce may not sell",
            ],
            realLifeLink:
              "Banks and cooperatives often ask farmers for records before giving loans or buying produce.",
            diagrams: [recordTable, budgetFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm record",
              statement:
                "A written record of farm activities, inputs, outputs and finances.",
            },
            {
              kind: "property",
              title: "Profit",
              statement:
                "Profit equals total income minus total expenses.",
            },
            {
              kind: "principle",
              title: "Plan before producing",
              statement:
                "Use a budget to estimate costs, income and risk before starting.",
            },
          ],
          questions: [
            q1(
              "ag8b-records-01",
              "foundation",
              "What is a farm record?",
              mcq(
                [
                  "A type of crop",
                  "A written note about farm activities, inputs or money",
                  "A farm building",
                  "A weather report only",
                ],
                1,
              ),
              "A written note about farm activities, inputs or money",
              ["Records document the farm.", "Define farm record."],
            ),
            q1(
              "ag8b-records-02",
              "foundation",
              "A farm diary mainly records:",
              mcq(
                [
                  "Only profits",
                  "Daily activities and observations",
                  "Only prices",
                  "Only weather",
                ],
                1,
              ),
              "Daily activities and observations",
              ["Diary tracks daily work.", "State diary purpose."],
            ),
            q1(
              "ag8b-records-03",
              "foundation",
              "Which item belongs in an input record?",
              mcq(
                ["Fertiliser used", "Maize harvested", "Milk sold", "Rainfall only"],
                0,
              ),
              "Fertiliser used",
              ["Inputs are resources used.", "Classify farm record."],
            ),
            q1(
              "ag8b-records-04",
              "foundation",
              "An output record tracks:",
              mcq(
                ["Seeds bought", "Harvest and sales", "Labour hours only", "Soil colour"],
                1,
              ),
              "Harvest and sales",
              ["Outputs are produce and sales.", "Classify output record."],
            ),
            q1(
              "ag8b-records-05",
              "foundation",
              "A financial record shows:",
              mcq(
                [
                  "Only weather",
                  "Income, expenses and profit or loss",
                  "Only seed names",
                  "Only crop height",
                ],
                1,
              ),
              "Income, expenses and profit or loss",
              ["Financial records track money.", "State financial record."],
            ),
            q1(
              "ag8b-records-06",
              "foundation",
              "Profit is calculated as:",
              mcq(
                [
                  "Income plus expenses",
                  "Income minus expenses",
                  "Expenses minus income always",
                  "Harvest minus seeds",
                ],
                1,
              ),
              "Income minus expenses",
              ["Profit = income - expenses.", "State profit formula."],
            ),
            q1(
              "ag8b-records-07",
              "foundation",
              "An agricultural enterprise is:",
              mcq(
                [
                  "A single farming activity or business on the farm",
                  "A type of soil",
                  "A weather pattern",
                  "A government office",
                ],
                0,
              ),
              "A single farming activity or business on the farm",
              ["Enterprise means farming activity.", "Define enterprise."],
            ),
            q1(
              "ag8b-records-08",
              "foundation",
              "If expenses exceed income, the farm makes a:",
              mcq(["Profit", "Loss", "Grant", "Loan"], 1),
              "Loss",
              ["Expenses greater than income means loss.", "Identify loss."],
            ),
            q1(
              "ag8b-records-09",
              "foundation",
              "Study the table. Which record tracks money earned and spent?",
              mcq(["Farm diary", "Financial record", "Input record", "Output record"], 1),
              "Financial record",
              ["Money belongs in financial records.", "Match record type."],
              recordTable,
            ),
            q1(
              "ag8b-records-10",
              "standard",
              "Why should a farmer keep farm records?",
              mcq(
                [
                  "To make the farm look busy",
                  "To track performance, plan and prove income or expenses",
                  "To avoid all work",
                  "To store seeds",
                ],
                1,
              ),
              "To track performance, plan and prove income or expenses",
              ["Records support management.", "Explain record keeping."],
            ),
            q1(
              "ag8b-records-11",
              "standard",
              "A farmer sells 20 bags of maize at KSh 3,500 per bag. Calculate the income.",
              num(70000, "KSh"),
              "KSh 70,000",
              ["20 x 3,500 = 70,000.", "Multiply quantity by price."],
            ),
            q1(
              "ag8b-records-12",
              "standard",
              "If income is KSh 70,000 and expenses are KSh 45,000, calculate the profit.",
              num(25000, "KSh"),
              "KSh 25,000",
              ["70,000 - 45,000 = 25,000.", "Subtract expenses from income."],
            ),
            q1(
              "ag8b-records-13",
              "standard",
              "What is the purpose of a farm budget?",
              mcq(
                [
                  "To predict yield only",
                  "To estimate income and expenses before production",
                  "To replace soil testing",
                  "To sell produce",
                ],
                1,
              ),
              "To estimate income and expenses before production",
              ["Budget plans finances.", "State budget purpose."],
            ),
            q1(
              "ag8b-records-14",
              "standard",
              "Which factors should guide enterprise choice?",
              mcq(
                [
                  "Only the colour of the soil",
                  "Land, capital, labour, market and risk",
                  "Only the number of workers",
                  "Only rainfall",
                ],
                1,
              ),
              "Land, capital, labour, market and risk",
              ["Many factors affect choice.", "List planning factors."],
            ),
            bq({
              key: "ag8b-records-15",
              difficulty: "standard",
              prompt:
                "Explain two benefits of keeping input and output records.",
              answer: text([
                "records show how much was spent and produced; they help compare enterprises and plan future seasons",
                "inputs and outputs reveal costs, yields and profitable activities",
              ]),
              finalAnswer:
                "Records reveal costs, yields and help compare enterprises",
              steps: [
                ["Costs and yields", "Records show spending and production.", "M1"],
                ["Planning", "Records guide future decisions.", "A1"],
              ],
            }),
            q1(
              "ag8b-records-16",
              "standard",
              "Diversifying farm enterprises means:",
              mcq(
                [
                  "Growing only one crop",
                  "Producing more than one enterprise to spread risk",
                  "Selling all animals",
                  "Removing all records",
                ],
                1,
              ),
              "Producing more than one enterprise to spread risk",
              ["Diversification reduces risk.", "Define diversification."],
            ),
            q1(
              "ag8b-records-17",
              "standard",
              "Before choosing a crop for sale, a farmer should check:",
              mcq(
                [
                  "Only soil colour",
                  "Market demand and expected price",
                  "Only the number of bags",
                  "Only rainfall",
                ],
                1,
              ),
              "Market demand and expected price",
              ["Market research prevents losses.", "State market check."],
            ),
            q1(
              "ag8b-records-18",
              "standard",
              "Labour records help a farmer:",
              mcq(
                [
                  "Know how much work was done and labour costs",
                  "Measure rainfall",
                  "Identify diseases",
                  "Store grain",
                ],
                0,
              ),
              "Know how much work was done and labour costs",
              ["Labour records track work and pay.", "Explain labour record."],
            ),
            bq({
              key: "ag8b-records-19",
              difficulty: "advanced",
              prompt:
                "Distinguish between profit and cash flow using a simple farm example.",
              answer: text([
                "profit is income minus expenses over a period; cash flow is the actual money received and paid at a given time, which may differ from profit",
                "profit measures net earnings while cash flow tracks money movement",
              ]),
              finalAnswer:
                "Profit is net income; cash flow tracks actual money in and out",
              steps: [
                ["Profit", "Income minus expenses shows net result.", "M1"],
                ["Cash flow", "Cash flow tracks timing of payments.", "A1"],
              ],
            }),
            q1(
              "ag8b-records-20",
              "advanced",
              "A farm earns KSh 95,000 and spends KSh 60,000. What is the profit?",
              num(35000, "KSh"),
              "KSh 35,000",
              ["95,000 - 60,000 = 35,000.", "Subtract expenses from income."],
            ),
            bq({
              key: "ag8b-records-21",
              difficulty: "advanced",
              prompt:
                "A farmer finds tomato farming unprofitable because transport costs are high. Suggest two management responses.",
              answer: text([
                "sell nearer markets or add value locally; reduce transport costs by grouping sales or changing enterprise",
                "reduce transport costs or switch to a less costly enterprise",
              ]),
              finalAnswer:
                "Reduce transport costs or choose a more profitable enterprise",
              steps: [
                ["Problem", "High transport costs reduce profit.", "M1"],
                ["Response", "Reduce costs or change enterprise.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-records-22",
              difficulty: "advanced",
              prompt:
                "Prepare a simple budget outline for a school vegetable garden.",
              answer: text([
                "estimate seed, manure, labour and water costs; estimate expected sales; subtract costs from income to find profit",
                "list expected costs and income, then calculate profit",
              ]),
              finalAnswer:
                "Estimate costs and income, then calculate expected profit",
              steps: [
                ["Costs", "List seeds, manure, labour and water.", "M1"],
                ["Profit", "Subtract costs from expected income.", "A1"],
              ],
            }),
            bq({
              key: "ag8b-records-23",
              difficulty: "advanced",
              prompt:
                "Explain how farm records can help a farmer access a loan or sell produce.",
              answer: text([
                "records provide evidence of production, income and expenses; lenders and buyers can see the farm is well managed",
                "records prove performance and financial history",
              ]),
              finalAnswer:
                "Records provide evidence of production and finances for lenders and buyers",
              steps: [
                ["Evidence", "Records show production and money.", "M1"],
                ["Use", "Evidence supports loans and sales.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    // End of sub-strands
  ],
};
