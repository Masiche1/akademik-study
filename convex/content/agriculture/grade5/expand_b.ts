import { bq, flow, mcq, num, q1, table, text, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 5 Agriculture (Upper Primary) — expansion strand B.
 * Covers NEW topics not in expand_a.ts or content.ts: soil types and soil
 * conservation, fertilisers and manures, water for crops and irrigation,
 * feeding and housing livestock, animal diseases and vaccination, and farm
 * tools, records and budgeting.
 * Question keys are prefixed "ag5b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const soilTable = table(
  ["Soil type", "Texture", "Water behaviour", "Best suited to"],
  [
    ["Sandy soil", "Coarse and gritty", "Drains very fast, dries quickly", "Root crops like cassava"],
    ["Clay soil", "Fine and sticky", "Holds water, waterlogs easily", "Rice in flooded fields"],
    ["Loam soil", "Fine and crumbly", "Holds moisture but drains well", "Most crops, especially maize"],
    ["Silty soil", "Soft and smooth", "Holds nutrients, moderate drainage", "Vegetables and fruit trees"],
  ],
  "The four main soil types",
);

const fertTable = table(
  ["Fertiliser", "Type", "Main nutrient it supplies"],
  [
    ["Farmyard manure", "Organic", "All nutrients plus improves soil structure"],
    ["Compost", "Organic", "Nitrogen and other nutrients from rotted waste"],
    ["DAP", "Inorganic", "Phosphorus and nitrogen"],
    ["CAN", "Inorganic", "Nitrogen for leaf growth"],
    ["NPK", "Inorganic", "Nitrogen, phosphorus and potassium"],
  ],
  "Common fertilisers and manures",
);

const irrigationFlow = flow(
  "Ways of supplying water to crops",
  [
    ["Rain-fed", "Crops depend entirely on natural rainfall."],
    ["Furrow irrigation", "Channels carry water along crop rows."],
    ["Basin irrigation", "Water pools in basins around each plant."],
    ["Sprinkler irrigation", "Water is sprayed over the crop like rain."],
    ["Drip irrigation", "Water drips slowly to each plant root."],
  ],
  { caption: "Choose an irrigation method that suits the crop, soil and water available." },
);

const feedTable = table(
  ["Type of feed", "Examples", "Main use"],
  [
    ["Roughage", "Grass, hay, maize stalks", "Keeps the gut healthy; bulk feed"],
    ["Concentrates", "Dairy meal, maize bran, pollard", "Growth, milk and egg production"],
    ["Succulent feeds", "Napier grass, sweet potato vines", "High moisture, palatable feed"],
    ["Protein feeds", "Bean meal, fish meal, sunflower cake", "Builds muscles and supports milk"],
  ],
  "Types of livestock feed",
);

const animalDiseaseTable = table(
  ["Disease", "Animal affected", "Sign / prevention"],
  [
    ["Foot-and-mouth disease", "Cattle, goats, sheep", "Sores in mouth and on feet; vaccinate"],
    ["Newcastle disease", "Chickens, ducks", "Sudden death and twisted neck; vaccinate"],
    ["Mastitis", "Dairy cattle", "Swollen udder and watery milk; keep clean"],
    ["Worms", "Cattle, goats, sheep, pigs", "Weight loss and dull coat; deworm regularly"],
    ["Trypanosomiasis", "Cattle, goats", "Fever and weakness in tsetse areas; control flies"],
  ],
  "Common livestock diseases in Kenya",
);

const toolsTable = table(
  ["Farm item", "Use", "Crop or animal work"],
  [
    ["Jembe", "Digging, weeding, planting holes", "Crop production"],
    ["Panga", "Clearing weeds and cutting", "Land clearing"],
    ["Rake and fork", "Gathering leaves and manure", "Garden and compost work"],
    ["Knapsack sprayer", "Spraying pesticides and foliar feed", "Crop protection"],
    ["Wheelbarrow", "Carrying manure, harvest and water", "Transport on the farm"],
  ],
  "Common farm tools and their uses",
);

/* ------------------------------------------------------------------ */
/* Strand: Farm Management                                             */
/* ------------------------------------------------------------------ */

export const agriculture5ExpandB: StrandSeed = {
  slug: "farm-management",
  title: "Farm Management",
  subStrands: [
    /* ================================================================ */
    {
      slug: "soil-water-inputs",
      title: "Soil, Water and Farm Inputs",
      description:
        "Identify soil types, use fertilisers and manures, and supply water to crops through suitable irrigation.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "soil-types-and-management",
          title: "Soil types and soil management",
          summary:
            "Identify the main soil types, describe their properties and explain how soil is conserved.",
          lesson: {
            objectives: [
              "Identify the four main soil types",
              "Describe the properties of each soil type",
              "Explain soil conservation methods",
            ],
            explanation: [
              "Soil is the top layer of the earth where plants grow. Its texture — how fine or coarse the particles are — decides how it behaves. Sandy soil has large particles, drains fast and dries quickly, so it suits root crops like cassava but needs frequent watering. Clay soil has tiny sticky particles, holds water for long and waterlogs easily, so it suits rice but may need drainage. Loam is a mixture of sand, silt and clay — it holds moisture yet drains well and is the best soil for most crops, especially maize. Silty soil is soft, smooth and holds nutrients well.",
              "Soil also has fertility — its ability to supply nutrients. Over-cultivation, overgrazing and erosion strip soil of fertility. Farmers conserve soil by covering it with mulch or grass, making terraces on slopes, planting trees and grasses along contours, practising crop rotation, and avoiding burning crop remains.",
              "Erosion — the washing or blowing away of soil — is the biggest enemy of soil. Heavy rain on bare slopes carries soil to rivers, leaving gullies. Keeping the soil covered and planting grass or trees on slopes slows water and holds the soil in place.",
            ],
            keyFacts: [
              {
                title: "Sandy soil",
                statement: "Coarse, drains fast, dries quickly; suits root crops but needs watering.",
              },
              {
                title: "Clay soil",
                statement: "Fine and sticky, holds water and waterlogs; suits paddy rice.",
              },
              {
                title: "Loam soil",
                statement: "Balanced mixture; holds moisture and drains well; best for most crops.",
              },
              {
                title: "Soil conservation",
                statement: "Mulching, terraces, contour planting and crop rotation protect soil from erosion.",
              },
            ],
            workedExample: {
              problem:
                "A farmer near a river wants to grow paddy rice but the soil waterlogs after rain. Which soil type is this, and why does it suit rice?",
              steps: [
                "Waterlogging means the soil holds water for a long time.",
                "Clay soil holds water and drains slowly, which suits paddy rice that grows in flooded fields.",
              ],
              answer: "Clay soil — it holds standing water which rice needs",
            },
            commonMistakes: [
              "Calling all soil 'dirt' — soils differ in texture and fertility",
              "Thinking sandy soil is always bad — it is good for root crops and drains well",
              "Leaving soil bare on slopes — it washes away in heavy rain (erosion)",
            ],
            realLifeLink:
              "Kenyan farmers test soil by feeling it — sandy soil feels gritty, clay feels sticky, loam feels crumbly and is preferred for most shambas.",
            diagrams: [soilTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil texture",
              statement:
                "Soil texture is how fine or coarse the soil particles are; it controls drainage and water-holding.",
            },
            {
              kind: "property",
              title: "Fertility",
              statement:
                "Fertility is the soil's ability to supply nutrients to plants; it is lost through erosion and overuse.",
            },
            {
              kind: "principle",
              title: "Soil conservation",
              statement:
                "Covering soil with mulch, terraces and trees prevents erosion and keeps soil fertile.",
            },
          ],
          questions: [
            q1(
              "ag5b-soil-01",
              "foundation",
              "What is soil?",
              mcq(
                [
                  "The layer of rocks deep underground",
                  "The top layer of earth where plants grow",
                  "Any hard surface on a farm",
                  "The water found in rivers",
                ],
                1,
              ),
              "The top layer of earth where plants grow",
              ["Soil is where plants grow.", "Define soil."],
            ),
            q1(
              "ag5b-soil-02",
              "foundation",
              "Which soil type has coarse, gritty particles and drains very fast?",
              mcq(["Clay soil", "Sandy soil", "Loam soil", "Silty soil"], 1),
              "Sandy soil",
              ["Sandy soil drains fast.", "Recall soil properties."],
            ),
            q1(
              "ag5b-soil-03",
              "foundation",
              "Which soil type is best for growing most crops?",
              mcq(
                ["Sandy soil", "Clay soil", "Loam soil", "Rocky soil"],
                2,
              ),
              "Loam soil",
              ["Loam balances moisture and drainage.", "Recall soil suitability."],
            ),
            q1(
              "ag5b-soil-04",
              "foundation",
              "What does fertility of soil mean?",
              mcq(
                [
                  "The colour of the soil",
                  "The soil's ability to supply nutrients to plants",
                  "The amount of sand in the soil",
                  "The size of the farm",
                ],
                1,
              ),
              "The soil's ability to supply nutrients to plants",
              ["Fertile soil feeds plants well.", "Define fertility."],
            ),
            q1(
              "ag5b-soil-05",
              "foundation",
              "Which soil type holds water for long and may waterlog?",
              mcq(["Sandy", "Clay", "Loam", "Peat"], 1),
              "Clay",
              ["Clay holds water and drains slowly.", "Match soil to behaviour."],
            ),
            q1(
              "ag5b-soil-06",
              "foundation",
              "Which of the following is a method of conserving soil?",
              mcq(
                [
                  "Burning all crop remains",
                  "Planting grass or trees on slopes",
                  "Leaving soil bare on hills",
                  "Overgrazing the land",
                ],
                1,
              ),
              "Planting grass or trees on slopes",
              ["Plants hold soil and stop erosion.", "Recall conservation methods."],
            ),
            q1(
              "ag5b-soil-07",
              "foundation",
              "What is erosion?",
              mcq(
                [
                  "The washing or blowing away of soil",
                  "The planting of trees",
                  "The digging of a well",
                  "The sale of farm produce",
                ],
                0,
              ),
              "The washing or blowing away of soil",
              ["Erosion removes soil.", "Define erosion."],
            ),
            q1(
              "ag5b-soil-08",
              "foundation",
              "Which crops suit sandy soil because they need little water?",
              mcq(
                ["Rice and sugarcane", "Cassava and sweet potato", "Tea and coffee", "Cabbage and spinach"],
                1,
              ),
              "Cassava and sweet potato",
              ["Sandy soil drains fast; root crops suit it.", "Match crops to soil."],
            ),
            q1(
              "ag5b-soil-09",
              "standard",
              "A farmer wants to grow paddy rice. Which soil type and condition should the field have?",
              mcq(
                [
                  "Sandy soil that dries quickly",
                  "Clay soil that holds standing water",
                  "Sandy soil on a hill",
                  "Any soil as long as it is fertilised",
                ],
                1,
              ),
              "Clay soil that holds standing water",
              ["Rice needs flooded fields; clay holds water.", "Link crop to soil."],
            ),
            q1(
              "ag5b-soil-10",
              "standard",
              "Why do farmers avoid leaving soil bare on slopes during rainy seasons?",
              mcq(
                [
                  "Bare soil becomes too fertile",
                  "Rain washes the soil away (erosion)",
                  "Weeds cannot grow on bare soil",
                  "Crops grow faster on bare soil",
                ],
                1,
              ),
              "Rain washes the soil away (erosion)",
              ["Bare soil erodes in rain.", "Explain erosion."],
            ),
            q1(
              "ag5b-soil-11",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Drains fast and dries quickly", "Holds water and waterlogs", "Holds moisture and drains well", "Is always infertile"],
                0,
              ),
              "Drains fast and dries quickly",
              ["Sandy soil drains fast.", "Recall the table."],
              table(
                ["Soil type", "Water behaviour"],
                [
                  ["Sandy soil", "?"],
                  ["Clay soil", "Holds water and waterlogs"],
                ],
              ),
            ),
            q1(
              "ag5b-soil-12",
              "standard",
              "What is the main benefit of mulching the soil around crops?",
              mcq(
                [
                  "It makes the soil harder",
                  "It keeps moisture and stops weeds growing",
                  "It attracts more pests",
                  "It removes nutrients from soil",
                ],
                1,
              ),
              "It keeps moisture and stops weeds growing",
              ["Mulch covers soil like a blanket.", "Explain mulching."],
            ),
            q1(
              "ag5b-soil-13",
              "standard",
              "What are terraces on a farm?",
              mcq(
                [
                  "Flat paved paths for walking",
                  "Stepped levels cut into a slope to stop soil washing away",
                  "Raised beds for flowers only",
                  "Pits dug to store water",
                ],
                1,
              ),
              "Stepped levels cut into a slope to stop soil washing away",
              ["Terraces slow runoff on slopes.", "Define terraces."],
            ),
            q1(
              "ag5b-soil-14",
              "standard",
              "Why is crop rotation good for soil?",
              mcq(
                [
                  "It makes farming easier only",
                  "Different crops use different nutrients, so soil stays fertile",
                  "It stops all pests forever",
                  "It needs no fertiliser at all",
                ],
                1,
              ),
              "Different crops use different nutrients, so soil stays fertile",
              ["Rotation prevents nutrient exhaustion.", "Explain rotation."],
            ),
            q1(
              "ag5b-soil-15",
              "standard",
              "Kamau's soil feels gritty and water runs straight through it. What type of soil does he likely have?",
              mcq(
                ["Clay soil", "Sandy soil", "Loam soil", "Silty soil"],
                1,
              ),
              "Sandy soil",
              ["Gritty and fast-draining means sandy.", "Apply soil properties."],
            ),
            q1(
              "ag5b-soil-16",
              "standard",
              "Which of the following is a sign of soil erosion on a farm?",
              mcq(
                [
                  "Crops growing very tall",
                  "Gullies and washed soil after heavy rain",
                  "Many earthworms in the soil",
                  "Dark green leaves on crops",
                ],
                1,
              ),
              "Gullies and washed soil after heavy rain",
              ["Gullies show soil was washed away.", "Recognise erosion."],
            ),
            q1(
              "ag5b-soil-20",
              "advanced",
              "A shamba has both a low wet area and a dry sandy ridge. Suggest two different crops for each area and explain why each suits its soil.",
              text([
                "rice or taro in the wet clay area because it holds water; cassava or sweet potato on the sandy ridge because they need little water",
                "water-loving crop in wet soil, drought crop on sandy soil",
              ]),
              "Water-loving crop in the wet soil; drought crop on the sandy ridge",
              ["Match each soil condition to a suitable crop.", "Apply soil properties."],
            ),
            bq({
              key: "ag5b-soil-21",
              difficulty: "advanced",
              prompt:
                "Explain why a farmer should NOT burn crop remains on the field after harvest, giving two reasons.",
              answer: text([
                "burning destroys nutrients and organic matter that would return to soil; it also kills beneficial organisms and can cause erosion on bare soil",
                "burning removes nutrients and leaves soil bare to erode",
              ]),
              finalAnswer: "Burning removes nutrients and leaves soil bare to erode",
              steps: [
                ["Reason one", "Burning destroys nutrients and organic matter.", "M1"],
                ["Reason two", "It kills useful organisms and leaves soil bare to erode.", "A1"],
              ],
            }),
            q1(
              "ag5b-soil-22",
              "advanced",
              "Two fields have the same size. Field A is loam and Field B is sandy. After a week without rain, crops in Field A look healthier. Explain why.",
              text([
                "loam holds moisture better than sandy soil, so crops in loam survive longer without rain",
                "loam retains water; sandy soil dries fast",
              ]),
              "Loam retains moisture while sandy soil dries quickly",
              ["Compare water-holding of the two soils.", "Link texture to drought."],
            ),
            q1(
              "ag5b-soil-24",
              "advanced",
              "Why is it important to know your soil type before choosing what to plant?",
              mcq(
                [
                  "It makes no difference to crops",
                  "Different soils suit different crops and need different management",
                  "Soil type only matters for animals",
                  "It decides the price of seed",
                ],
                1,
              ),
              "Different soils suit different crops and need different management",
              ["Soil type guides crop choice and care.", "Synthesis of soil knowledge."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "fertilisers-and-manures",
          title: "Fertilisers and manures",
          summary:
            "Distinguish organic manures from inorganic fertilisers and explain how each improves soil fertility.",
          lesson: {
            objectives: [
              "Distinguish organic manures from inorganic fertilisers",
              "Name common fertilisers and manures used in Kenya",
              "Explain correct use of fertiliser on crops",
            ],
            explanation: [
              "Crops take nutrients out of the soil every season, so farmers must return them. Manures and fertilisers replace these nutrients and keep the soil fertile.",
              "Organic manures come from living or once-living material. Farmyard manure is dung and urine mixed with bedding from kraals — it improves soil structure and feeds many nutrients slowly. Compost is rotted kitchen and farm waste. Green manure is a crop like mucuna or sun hemp that is grown and then buried to rot in the soil.",
              "Inorganic fertilisers are manufactured chemicals. They act fast. Common ones in Kenya are DAP (diammonium phosphate) which supplies phosphorus and nitrogen, CAN (calcium ammonium nitrate) rich in nitrogen for leaf growth, and NPK which contains nitrogen, phosphorus and potassium in one bag. Fertilisers are applied as basal dressing at planting or as top dressing during growth.",
              "Fertilisers must be used carefully. Too much burns plant roots, pollutes water and wastes money. Always follow the recommended rate, apply to moist soil and keep fertiliser bags dry and away from children.",
            ],
            keyFacts: [
              {
                title: "Farmyard manure",
                statement: "Dung, urine and bedding from kraals; improves soil structure and feeds slowly.",
              },
              {
                title: "Compost",
                statement: "Rotted kitchen and farm waste; cheap, safe and rich in nutrients.",
              },
              {
                title: "DAP",
                statement: "Inorganic fertiliser supplying phosphorus and nitrogen; used as basal dressing.",
              },
              {
                title: "Top dressing",
                statement: "Adding fertiliser to growing crops, e.g. CAN on maize at knee height.",
              },
            ],
            workedExample: {
              problem:
                "A maize farmer applies DAP at planting and CAN when the crop reaches knee height. Why are two different fertilisers used at two times?",
              steps: [
                "DAP is basal dressing — it supplies phosphorus and nitrogen for early root and shoot growth.",
                "CAN is top dressing — its nitrogen boosts leaf growth when the crop is growing fast.",
              ],
              answer: "DAP feeds early growth; CAN top-dresses the growing crop with nitrogen",
            },
            commonMistakes: [
              "Applying too much fertiliser — burns roots and wastes money",
              "Applying fertiliser on dry soil — nutrients do not dissolve properly",
              "Thinking manure and fertiliser are the same — manure also improves soil structure",
              "Leaving fertiliser where children or animals can reach it",
            ],
            realLifeLink:
              "Most Kenyan smallholders use farmyard manure from cattle and goats plus a little DAP or CAN bought from agrovet shops; composting is growing in popularity.",
            diagrams: [fertTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Manure",
              statement:
                "Organic material like dung and compost that improves soil fertility and structure.",
            },
            {
              kind: "definition",
              title: "Fertiliser",
              statement:
                "A substance, organic or inorganic, added to soil to supply plant nutrients.",
            },
            {
              kind: "principle",
              title: "Correct use",
              statement:
                "Apply fertiliser at the right rate and time; too much burns plants and pollutes water.",
            },
          ],
          questions: [
            q1(
              "ag5b-fert-01",
              "foundation",
              "What is manure?",
              mcq(
                [
                  "A chemical spray for pests",
                  "Organic material like dung that improves soil fertility",
                  "A type of seed",
                  "A farm building",
                ],
                1,
              ),
              "Organic material like dung that improves soil fertility",
              ["Manure feeds and improves soil.", "Define manure."],
            ),
            q1(
              "ag5b-fert-02",
              "foundation",
              "Which of the following is an organic manure?",
              mcq(
                ["DAP", "CAN", "Farmyard manure", "NPK"],
                2,
              ),
              "Farmyard manure",
              ["Farmyard manure comes from animals.", "Classify inputs."],
            ),
            q1(
              "ag5b-fert-03",
              "foundation",
              "What is compost?",
              mcq(
                [
                  "Dried maize cobs",
                  "Rotted kitchen and farm waste used as manure",
                  "A type of pesticide",
                  "A fertiliser bag brand",
                ],
                1,
              ),
              "Rotted kitchen and farm waste used as manure",
              ["Compost is rotted waste.", "Define compost."],
            ),
            q1(
              "ag5b-fert-04",
              "foundation",
              "Which fertiliser supplies nitrogen, phosphorus and potassium together?",
              mcq(["DAP", "CAN", "NPK", "Urea"], 2),
              "NPK",
              ["NPK has all three nutrients.", "Recall fertiliser composition."],
            ),
            q1(
              "ag5b-fert-05",
              "foundation",
              "What does DAP mainly supply to crops?",
              mcq(
                [
                  "Only potassium",
                  "Phosphorus and nitrogen",
                  "Only nitrogen",
                  "Calcium only",
                ],
                1,
              ),
              "Phosphorus and nitrogen",
              ["DAP = phosphorus + nitrogen.", "Recall DAP composition."],
            ),
            q1(
              "ag5b-fert-06",
              "foundation",
              "Why do farmers add manure to soil?",
              mcq(
                [
                  "To make weeds grow faster",
                  "To replace nutrients and improve soil structure",
                  "To attract birds",
                  "To dry the soil",
                ],
                1,
              ),
              "To replace nutrients and improve soil structure",
              ["Manure feeds soil and improves it.", "Explain manure."],
            ),
            q1(
              "ag5b-fert-07",
              "foundation",
              "What is top dressing?",
              mcq(
                [
                  "Planting seeds in rows",
                  "Adding fertiliser to growing crops",
                  "Watering crops at dawn",
                  "Weeding by hand",
                ],
                1,
              ),
              "Adding fertiliser to growing crops",
              ["Top dressing feeds growing crops.", "Define top dressing."],
            ),
            q1(
              "ag5b-fert-08",
              "foundation",
              "Where should fertiliser bags be stored?",
              mcq(
                [
                  "In the open sun",
                  "Dry, safe places away from children and animals",
                  "Inside the kitchen",
                  "Under water",
                ],
                1,
              ),
              "Dry, safe places away from children and animals",
              ["Keep fertiliser dry and safe.", "Recall safe storage."],
            ),
            q1(
              "ag5b-fert-09",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Supplies nitrogen for leaf growth", "Supplies phosphorus and nitrogen", "Only improves soil colour", "Kills soil pests"],
                0,
              ),
              "Supplies nitrogen for leaf growth",
              ["CAN is nitrogen-rich.", "Recall the table."],
              table(
                ["Fertiliser", "Main nutrient"],
                [
                  ["DAP", "Phosphorus and nitrogen"],
                  ["CAN", "?"],
                ],
              ),
            ),
            q1(
              "ag5b-fert-10",
              "standard",
              "Why is farmyard manure better than some fertilisers for poor sandy soil?",
              mcq(
                [
                  "It is cheaper only",
                  "It adds nutrients AND improves the soil's ability to hold water",
                  "It kills all pests",
                  "It needs no water",
                ],
                1,
              ),
              "It adds nutrients AND improves the soil's ability to hold water",
              ["Manure improves structure as well as nutrients.", "Compare manure and fertiliser."],
            ),
            q1(
              "ag5b-fert-11",
              "standard",
              "What happens if a farmer applies too much fertiliser to crops?",
              mcq(
                [
                  "Crops grow perfectly",
                  "The fertiliser burns plant roots and can pollute water",
                  "Soil becomes more fertile forever",
                  "Nothing happens",
                ],
                1,
              ),
              "The fertiliser burns plant roots and can pollute water",
              ["Excess fertiliser burns and pollutes.", "Explain over-fertilising."],
            ),
            q1(
              "ag5b-fert-12",
              "standard",
              "What is green manure?",
              mcq(
                [
                  "Fertiliser sprayed on leaves",
                  "A crop grown and then buried to rot and enrich the soil",
                  "Manure from green grass only",
                  "A type of compost bin",
                ],
                1,
              ),
              "A crop grown and then buried to rot and enrich the soil",
              ["Green manure is a ploughed-in crop.", "Define green manure."],
            ),
            q1(
              "ag5b-fert-13",
              "standard",
              "Why should fertiliser be applied to moist soil?",
              mcq(
                [
                  "So that it dissolves and reaches plant roots properly",
                  "So that it stays on top of the soil",
                  "So that birds can eat it",
                  "It makes no difference",
                ],
                0,
              ),
              "So that it dissolves and reaches plant roots properly",
              ["Moisture dissolves fertiliser.", "Explain timing."],
            ),
            q1(
              "ag5b-fert-14",
              "standard",
              "A farmer wants to make compost cheaply. What should he collect?",
              mcq(
                [
                  "Only plastic bags",
                  "Kitchen scraps, crop remains and animal dung layered together",
                  "Only sand and stones",
                  "Metal and glass",
                ],
                1,
              ),
              "Kitchen scraps, crop remains and animal dung layered together",
              ["Compost needs organic waste layered.", "Plan compost."],
            ),
            q1(
              "ag5b-fert-15",
              "standard",
              "Which nutrient does nitrogen mainly help crops produce?",
              mcq(
                ["Strong roots only",
                  "Green leaves and stems",
                  "Large fruits only",
                  "Deep tubers only"],
                1,
              ),
              "Green leaves and stems",
              ["Nitrogen promotes leaf growth.", "Recall nutrient roles."],
            ),
            q1(
              "ag5b-fert-16",
              "standard",
              "What is the difference between basal dressing and top dressing?",
              mcq(
                [
                  "They are the same thing",
                  "Basal is applied at planting; top dressing is applied to growing crops",
                  "Basal is for animals only",
                  "Top dressing is only for trees",
                ],
                1,
              ),
              "Basal is applied at planting; top dressing is applied to growing crops",
              ["Basal at planting, top dressing later.", "Compare applications."],
            ),
            q1(
              "ag5b-fert-20",
              "advanced",
              "A school garden has poor sandy soil and little money. Suggest two cheap ways to improve soil fertility without buying chemical fertiliser, and explain each.",
              text([
                "make and apply compost from kitchen and garden waste; keep livestock manure and spread it on beds — both are organic and improve soil structure",
                "compost and farmyard manure; cheap and improve fertility",
              ]),
              "Compost and farmyard manure — cheap organic ways to build fertility",
              ["Choose low-cost organic inputs.", "Apply fertility knowledge."],
            ),
            bq({
              key: "ag5b-fert-21",
              difficulty: "advanced",
              prompt:
                "Otieno applied a full bag of fertiliser to a small vegetable plot and the plants wilted within days. Explain what happened and give two rules for correct fertiliser use.",
              answer: text([
                "too much fertiliser burned the roots; use recommended rates and apply to moist soil",
                "over-application burned plants; follow rates and apply to damp soil",
              ]),
              finalAnswer: "Over-application burned the roots; use recommended rates on moist soil",
              steps: [
                ["Cause", "Excess fertiliser burns roots.", "M1"],
                ["Rules", "Follow recommended rate; apply to moist soil.", "A1"],
              ],
            }),
            q1(
              "ag5b-fert-22",
              "advanced",
              "Compare farmyard manure and DAP on two points: source and effect on soil structure.",
              text([
                "manure comes from animals (organic) and improves soil structure; DAP is manufactured (inorganic) and mainly feeds nutrients",
                "manure organic and improves structure; DAP chemical and feeds nutrients",
              ]),
              "Manure is organic and improves structure; DAP is chemical and feeds nutrients",
              ["Contrast source and structure effect.", "Compare inputs."],
            ),
            bq({
              key: "ag5b-fert-24",
              difficulty: "advanced",
              prompt:
                "Design a simple compost heap for a Grade 5 farm club: name the materials to layer and one thing to do to make it rot faster.",
              answer: text([
                "layer green materials (kitchen scraps, fresh grass) with brown materials (dry leaves, maize stalks) and animal dung; turn the heap regularly and keep it moist to speed rotting",
                "greens, browns and dung layered; turned and kept moist",
              ]),
              finalAnswer: "Layer greens, browns and dung; turn and keep moist",
              steps: [
                ["Materials", "Greens, browns and animal dung.", "M1"],
                ["Speed rotting", "Turn regularly and keep moist.", "A1"],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "water-for-crops",
          title: "Water for crops and irrigation",
          summary:
            "Explain how crops get water, recognise water stress, and describe common irrigation methods.",
          lesson: {
            objectives: [
              "Explain how crops take up water",
              "Recognise signs of water stress in crops",
              "Describe rain-fed, furrow, sprinkler, basin and drip irrigation",
            ],
            explanation: [
              "All crops need water to grow. Roots absorb water and dissolved nutrients from the soil and carry them up to the leaves, where most is lost as vapour through tiny pores — a process called transpiration. Water also keeps plant cells firm, so a well-watered plant stands upright while a thirsty plant wilts.",
              "Crops need different amounts at different stages. Seedlings and young plants need water most because their roots are shallow. Mature crops with deep roots survive drier spells better. Too little water causes wilting, yellowing leaves and poor yields; too much water waterlogs soil, rots roots and encourages fungal diseases.",
              "Most Kenyan crops depend on rain (rain-fed farming). Where rain is unreliable, farmers irrigate. Furrow irrigation channels water along rows. Basin irrigation floods small basins around each plant. Sprinkler irrigation sprays water like rain over large areas. Drip irrigation releases water drop by drop at each plant's roots — it saves the most water but costs more to install.",
              "Good water management also means harvesting rainwater in tanks or dams, mulching to reduce evaporation, and planting drought-resistant crops like sorghum and millet in dry areas.",
            ],
            keyFacts: [
              {
                title: "Transpiration",
                statement: "Water lost as vapour from leaves; roots pull up replacement water.",
              },
              {
                title: "Water stress",
                statement: "Signs: wilting, yellowing leaves, poor growth and low yield.",
              },
              {
                title: "Drip irrigation",
                statement: "Water drips to each root; most water-efficient but costly.",
              },
              {
                title: "Rain-fed farming",
                statement: "Crops depend fully on rainfall; common in most of Kenya.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Kitui grows vegetables but rains are unreliable. Which irrigation method gives the most water per shilling spent and why?",
              steps: [
                "Drip irrigation delivers water directly to roots with little waste.",
                "It saves the most water, so it is cheapest per litre used over time.",
              ],
              answer: "Drip irrigation — it wastes the least water",
            },
            commonMistakes: [
              "Thinking all crops need the same water — young plants need more",
              "Watering at midday in hot sun — much water evaporates",
              "Believing more water is always better — waterlogging rots roots",
              "Ignoring rain-fed options — many areas need no irrigation",
            ],
            realLifeLink:
              "Large horticulture farms in Kenya's flower and vegetable belt use drip irrigation; smallholders often rely on rain plus a watering can or bucket.",
            diagrams: [irrigationFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Transpiration",
              statement:
                "The loss of water vapour from leaves; it pulls water up from roots.",
            },
            {
              kind: "property",
              title: "Water stress",
              statement:
                "Lack of water shows as wilting, yellow leaves and stunted growth.",
            },
            {
              kind: "principle",
              title: "Right method, right water",
              statement:
                "Choose irrigation to match crop, soil and water availability; avoid waste and waterlogging.",
            },
          ],
          questions: [
            q1(
              "ag5b-water-01",
              "foundation",
              "How do plant roots take up water?",
              mcq(
                [
                  "Roots drink water like animals",
                  "Roots absorb water and nutrients from the soil",
                  "Leaves pull water from the air only",
                  "Stems store all the water",
                ],
                1,
              ),
              "Roots absorb water and nutrients from the soil",
              ["Roots take up water from soil.", "Recall water uptake."],
            ),
            q1(
              "ag5b-water-02",
              "foundation",
              "What is transpiration?",
              mcq(
                [
                  "The planting of trees",
                  "The loss of water vapour from plant leaves",
                  "The drying of harvested grain",
                  "The sale of crops",
                ],
                1,
              ),
              "The loss of water vapour from plant leaves",
              ["Transpiration is water loss from leaves.", "Define the term."],
            ),
            q1(
              "ag5b-water-03",
              "foundation",
              "Which of the following is a sign that a crop needs water?",
              mcq(
                [
                  "Leaves are dark green and firm",
                  "Leaves wilt and droop",
                  "Fruits are ripening",
                  "Roots are deep",
                ],
                1,
              ),
              "Leaves wilt and droop",
              ["Wilting shows water stress.", "Recognise water stress."],
            ),
            q1(
              "ag5b-water-04",
              "foundation",
              "What does rain-fed farming mean?",
              mcq(
                [
                  "Crops are watered by sprinklers only",
                  "Crops depend entirely on natural rainfall",
                  "Crops are grown in greenhouses",
                  "Crops are watered every hour",
                ],
                1,
              ),
              "Crops depend entirely on natural rainfall",
              ["Rain-fed = natural rain only.", "Define the term."],
            ),
            q1(
              "ag5b-water-05",
              "foundation",
              "In which irrigation method does water drip slowly to each plant's roots?",
              mcq(
                ["Furrow", "Sprinkler", "Drip", "Basin"],
                2,
              ),
              "Drip",
              ["Drip gives water drop by drop.", "Recall irrigation types."],
            ),
            q1(
              "ag5b-water-06",
              "foundation",
              "Which stage of a crop's life needs the most water?",
              mcq(
                [
                  "When it is being harvested",
                  "When it is a young seedling with shallow roots",
                  "When it is fully mature",
                  "Water need never changes",
                ],
                1,
              ),
              "When it is a young seedling with shallow roots",
              ["Seedlings have shallow roots and dry fast.", "Recall water needs."],
            ),
            q1(
              "ag5b-water-07",
              "foundation",
              "What happens if soil is waterlogged for too long?",
              mcq(
                [
                  "Crops grow faster",
                  "Roots rot and plants may die",
                  "Soil becomes more fertile",
                  "Weeds stop growing only",
                ],
                1,
              ),
              "Roots rot and plants may die",
              ["Waterlogging rots roots.", "Explain excess water."],
            ),
            q1(
              "ag5b-water-08",
              "foundation",
              "Which crop is most suited to a flooded rice field?",
              mcq(
                ["Maize", "Paddy rice", "Coffee", "Tea"],
                1,
              ),
              "Paddy rice",
              ["Paddy rice grows in standing water.", "Match crop to water."],
            ),
            q1(
              "ag5b-water-09",
              "standard",
              "Study the diagram. Which of the following completes the cell marked ?",
              mcq(
                ["Channels carry water along crop rows", "Water pools in basins around each plant", "Water is sprayed like rain", "Water drips to each root"],
                1,
              ),
              "Water pools in basins around each plant",
              ["Basin irrigation floods small basins.", "Recall the diagram."],
              flow(
                "Irrigation methods",
                [
                  ["Furrow", "Channels carry water along crop rows"],
                  ["Basin", "?"],
                ],
              ),
            ),
            q1(
              "ag5b-water-10",
              "standard",
              "Why is drip irrigation said to 'save water'?",
              mcq(
                [
                  "It uses no water at all",
                  "It delivers water directly to roots with little waste",
                  "It only works at night",
                  "It makes crops not need water",
                ],
                1,
              ),
              "It delivers water directly to roots with little waste",
              ["Drip wastes the least water.", "Explain efficiency."],
            ),
            q1(
              "ag5b-water-11",
              "standard",
              "A farmer waters his vegetables at midday on a hot day and most water is wasted. Explain why and suggest a better time.",
              text([
                "much water evaporates in hot midday sun; water early morning or late afternoon to reduce evaporation",
                "midday heat evaporates water; water in the morning or evening",
              ]),
              "Water early morning or late afternoon; midday water evaporates",
              ["Identify evaporation loss and better timing.", "Apply water timing."],
            ),
            q1(
              "ag5b-water-12",
              "standard",
              "Which irrigation method is most suitable for a small vegetable garden with limited money?",
              mcq(
                ["Drip irrigation", "Basin or furrow irrigation using cans and channels", "Computerised sprinklers", "None — vegetables cannot be irrigated"],
                1,
              ),
              "Basin or furrow irrigation using cans and channels",
              ["Cheap methods suit small gardens.", "Choose practical method."],
            ),
            q1(
              "ag5b-water-13",
              "standard",
              "What is a benefit of mulching around crops in a dry area?",
              mcq(
                [
                  "It increases evaporation",
                  "It reduces water loss from the soil surface",
                  "It makes soil harder",
                  "It attracts pests only",
                ],
                1,
              ),
              "It reduces water loss from the soil surface",
              ["Mulch keeps soil moist.", "Link mulch to water."],
            ),
            q1(
              "ag5b-water-14",
              "standard",
              "Why do young seedlings need more frequent watering than mature crops?",
              mcq(
                [
                  "They are taller",
                  "Their roots are shallow and dry out faster",
                  "They have bigger leaves only",
                  "They do not need water",
                ],
                1,
              ),
              "Their roots are shallow and dry out faster",
              ["Shallow roots dry quickly.", "Explain water need."],
            ),
            q1(
              "ag5b-water-15",
              "standard",
              "In which method is water sprayed over the crop like artificial rain?",
              mcq(["Drip", "Basin", "Sprinkler", "Furrow"], 2),
              "Sprinkler",
              ["Sprinkler sprays water like rain.", "Recall irrigation types."],
            ),
            q1(
              "ag5b-water-16",
              "standard",
              "A farmer's cabbage plants have pale yellow leaves and refuse to grow. Soil is very dry. What should he do?",
              mcq(
                [
                  "Add more fertiliser",
                  "Water the plants regularly",
                  "Remove all the soil",
                  "Plant more cabbage seeds",
                ],
                1,
              ),
              "Water the plants regularly",
              ["Dry soil causes yellow stunted growth.", "Diagnose and treat."],
            ),
            q1(
              "ag5b-water-20",
              "advanced",
              "A farmer in an arid area plants maize every season but gets poor yields because rain is scarce. Suggest two strategies to improve the crop's water situation.",
              text([
                "plant drought-resistant varieties like sorghum or millet; harvest rainwater and use basin irrigation",
                "drought-resistant crops and rainwater harvesting with irrigation",
              ]),
              "Plant drought-resistant crops and harvest rainwater for irrigation",
              ["Adapt crop choice and water supply.", "Solve drought problem."],
            ),
            q1(
              "ag5b-water-21",
              "advanced",
              "Compare furrow and drip irrigation on two points: water efficiency and cost.",
              text([
                "drip is more water-efficient because water goes straight to roots; furrow is cheaper to set up but loses more water",
                "drip efficient but costly; furrow cheap but wastes water",
              ]),
              "Drip is efficient but costly; furrow is cheap but wastes water",
              ["Contrast efficiency and cost.", "Compare methods."],
            ),
            bq({
              key: "ag5b-water-22",
              difficulty: "advanced",
              prompt:
                "A tomato farmer's plants look healthy but no fruit forms. Soil moisture is very high. Explain the likely problem and suggest a solution.",
              answer: text([
                "waterlogging starves roots of air and can rot them; reduce watering, improve drainage with ridges, and allow soil to dry between waterings",
                "too much water; improve drainage and reduce watering",
              ]),
              finalAnswer: "Waterlogging; improve drainage and reduce watering",
              steps: [
                ["Problem", "Waterlogged soil starves roots.", "M1"],
                ["Solution", "Improve drainage; allow soil to dry.", "A1"],
              ],
            }),
            bq({
              key: "ag5b-water-24",
              difficulty: "advanced",
              prompt:
                "A farmer must choose between sprinkler and drip irrigation for a one-hectare vegetable farm with a limited water supply. Recommend one method and justify your choice.",
              answer: text([
                "drip irrigation — it delivers water directly to roots, wastes the least water and suits a limited supply; sprinklers lose water to evaporation and wet leaves",
                "drip; most water-efficient for limited supply",
              ]),
              finalAnswer: "Drip irrigation — most water-efficient for limited supply",
              steps: [
                ["Evaluate methods", "Drip wastes least; sprinkler loses water.", "M1"],
                ["Justify", "Limited supply needs efficient method.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    /* ================================================================ */
    {
      slug: "livestock-and-farm-management",
      title: "Livestock Care and Farm Management",
      description:
        "Describe feeding and housing for livestock, recognise animal diseases and keep farm tools and records.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "feeding-and-housing-livestock",
          title: "Feeding and housing livestock",
          summary:
            "Classify animal feeds, state feeding rules, and describe suitable housing for livestock.",
          lesson: {
            objectives: [
              "Classify types of livestock feed",
              "Explain feeding rules for healthy animals",
              "Describe suitable housing for livestock",
            ],
            explanation: [
              "Livestock need balanced feed to grow, produce milk and eggs, and stay healthy. Feeds are grouped into roughages like grass, hay and maize stalks which keep the gut working; concentrates like dairy meal, maize bran and pollard which give energy for growth and production; succulent feeds like Napier grass and sweet potato vines which are moist and palatable; and protein feeds like bean meal, fish meal and sunflower cake which build muscles and support milk production.",
              "Animals also need clean drinking water at all times, salt licks for minerals, and feeding at regular times. Overfeeding concentrates causes digestive problems like bloat in cattle. Feeding must match the animal — chicks need chick mash, dairy cows need dairy meal, and dry-season feeding often needs hay or silage when grass is scarce.",
              "Good housing protects animals from rain, sun, predators and disease. Cattle and goats need a kraal with a roof or shelter, a dry resting area, space to move, and proper drainage so it does not become muddy. Poultry need a clean chicken house or coop with perches, nests for layers, and protection from hawks and rats. Clean housing, fresh bedding and regular removal of dung prevent disease and parasites.",
            ],
            keyFacts: [
              {
                title: "Roughage",
                statement: "Grass, hay, stalks — keeps the gut healthy; the bulk of the diet.",
              },
              {
                title: "Concentrates",
                statement: "Dairy meal, maize bran — energy for growth, milk and eggs.",
              },
              {
                title: "Protein feeds",
                statement: "Bean meal, fish meal, sunflower cake — build muscles and milk.",
              },
              {
                title: "Housing",
                statement: "Shelter from weather and predators; clean, dry and well-drained.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's dairy cow gives less milk. The cow eats only grass. Suggest a feeding improvement and explain why it helps.",
              steps: [
                "Grass alone lacks enough energy and protein for milk production.",
                "Add concentrates like dairy meal and protein feeds like sunflower cake to raise milk yield.",
              ],
              answer: "Add concentrates and protein feeds to the grass diet",
            },
            commonMistakes: [
              "Feeding only grass to dairy animals — milk and growth drop",
              "Overfeeding concentrates — causes bloat and waste",
              "Dirty, damp kraals — spread disease and parasites",
              "No clean water — animals must have water at all times",
            ],
            realLifeLink:
              "Kenyan dairy farmers often feed Napier grass (fodder), maize stalks and dairy meal; improved chicken keepers use layers mash and keep clean coops on wire or raised floors.",
            diagrams: [feedTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Roughage",
              statement:
                "Fibrous feeds like grass and hay that keep the animal's gut healthy.",
            },
            {
              kind: "property",
              title: "Balanced feeding",
              statement:
                "Animals need roughage, concentrates, protein and minerals plus clean water.",
            },
            {
              kind: "principle",
              title: "Clean housing",
              statement:
                "Shelter, dryness and cleanliness protect animals from disease and predators.",
            },
          ],
          questions: [
            q1(
              "ag5b-feed-01",
              "foundation",
              "Which type of feed keeps an animal's gut healthy and forms the bulk of the diet?",
              mcq(["Concentrates", "Roughage", "Minerals", "Salt"], 1),
              "Roughage",
              ["Roughage is fibrous bulk feed.", "Recall feed types."],
            ),
            q1(
              "ag5b-feed-02",
              "foundation",
              "Which of the following is a concentrate feed?",
              mcq(
                ["Grass", "Dairy meal", "Maize stalks", "Hay"],
                1,
              ),
              "Dairy meal",
              ["Concentrates are energy-dense feeds.", "Classify feeds."],
            ),
            q1(
              "ag5b-feed-03",
              "foundation",
              "What is hay?",
              mcq(
                [
                  "Fresh green grass",
                  "Grass or legumes cut and dried for feed",
                  "A type of fence",
                  "Dried manure",
                ],
                1,
              ),
              "Grass or legumes cut and dried for feed",
              ["Hay is dried grass feed.", "Define hay."],
            ),
            q1(
              "ag5b-feed-04",
              "foundation",
              "Why do animals need clean drinking water?",
              mcq(
                [
                  "It is only for cleaning them",
                  "Water is needed for digestion, milk production and health",
                  "It makes them heavier only",
                  "Animals do not need water",
                ],
                1,
              ),
              "Water is needed for digestion, milk production and health",
              ["Water is essential for animals.", "Explain water need."],
            ),
            q1(
              "ag5b-feed-05",
              "foundation",
              "Which feed is rich in protein for building muscles?",
              mcq(
                ["Maize stalks", "Sunflower cake", "Dry grass", "Salt lick"],
                1,
              ),
              "Sunflower cake",
              ["Protein feeds build muscle.", "Recall protein feeds."],
            ),
            q1(
              "ag5b-feed-06",
              "foundation",
              "What is a kraal?",
              mcq(
                [
                  "A type of crop",
                  "An enclosure for keeping livestock",
                  "A watering hole",
                  "A feed store only",
                ],
                1,
              ),
              "An enclosure for keeping livestock",
              ["A kraal houses animals.", "Define kraal."],
            ),
            q1(
              "ag5b-feed-07",
              "foundation",
              "What do poultry need in their house besides food and water?",
              mcq(
                ["Nothing else", "Perches, nests and protection from predators", "A swimming pool", "Thick mud floors"],
                1,
              ),
              "Perches, nests and protection from predators",
              ["Coops need perches, nests and safety.", "Describe poultry housing."],
            ),
            q1(
              "ag5b-feed-08",
              "foundation",
              "What is a salt lick used for?",
              mcq(
                [
                  "To flavour meat",
                  "To supply minerals animals need",
                  "To stop animals eating",
                  "To clean the kraal",
                ],
                1,
              ),
              "To supply minerals animals need",
              ["Salt licks provide minerals.", "Recall minerals."],
            ),
            q1(
              "ag5b-feed-09",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Sunflower cake", "Napier grass", "Maize stalks", "Dry grass"],
                1,
              ),
              "Napier grass",
              ["Succulent feeds are moist and palatable.", "Recall the table."],
              table(
                ["Feed type", "Example"],
                [
                  ["Roughage", "Maize stalks"],
                  ["Succulent feed", "?"],
                ],
              ),
            ),
            q1(
              "ag5b-feed-10",
              "standard",
              "Why should a dairy cow's diet include concentrates like dairy meal?",
              mcq(
                [
                  "To make her heavier only",
                  "To supply energy and nutrients needed for milk production",
                  "To stop her eating grass",
                  "Concentrates have no use",
                ],
                1,
              ),
              "To supply energy and nutrients needed for milk production",
              ["Milk production needs extra energy.", "Link feed to production."],
            ),
            q1(
              "ag5b-feed-11",
              "standard",
              "What problem can too many concentrates cause in cattle?",
              mcq(
                [
                  "Faster growth only",
                  "Digestive problems like bloat",
                  "Better milk only",
                  "Nothing",
                ],
                1,
              ),
              "Digestive problems like bloat",
              ["Overfeeding concentrates causes bloat.", "Explain overfeeding."],
            ),
            q1(
              "ag5b-feed-12",
              "standard",
              "Why is a dry, well-drained kraal important for livestock?",
              mcq(
                [
                  "It makes animals look fat",
                  "It prevents disease and foot problems from mud and damp",
                  "It stops animals from eating",
                  "It is only for show",
                ],
                1,
              ),
              "It prevents disease and foot problems from mud and damp",
              ["Dry housing keeps animals healthy.", "Explain housing."],
            ),
            q1(
              "ag5b-feed-13",
              "standard",
              "What should a farmer do when grass is scarce in the dry season?",
              mcq(
                [
                  "Stop feeding animals",
                  "Feed hay, silage or conserved fodder like Napier",
                  "Give only salt",
                  "Sell all the animals at once",
                ],
                1,
              ),
              "Feed hay, silage or conserved fodder like Napier",
              ["Conserved feeds replace scarce grass.", "Plan dry-season feeding."],
            ),
            q1(
              "ag5b-feed-14",
              "standard",
              "Which of the following is a good feeding rule?",
              mcq(
                [
                  "Feed animals once a week",
                  "Feed at regular times with clean water always available",
                  "Give only concentrates",
                  "Feed mouldy feed to save money",
                ],
                1,
              ),
              "Feed at regular times with clean water always available",
              ["Regular feeding and water keep animals healthy.", "State feeding rule."],
            ),
            q1(
              "ag5b-feed-15",
              "standard",
              "Why do chickens need a raised or wire floor coop?",
              mcq(
                [
                  "It makes eggs taste better",
                  "It keeps birds dry and protects them from wet litter and predators",
                  "It is cheaper only",
                  "It stops them laying eggs",
                ],
                1,
              ),
              "It keeps birds dry and protects them from wet litter and predators",
              ["Raised floors keep poultry healthy.", "Explain coop design."],
            ),
            q1(
              "ag5b-feed-16",
              "standard",
              "A farmer keeps cattle in a muddy, uncovered kraal. Predict two problems.",
              text([
                "animals may get foot diseases and skin infections; mud can also spread parasites — animals need dry shelter",
                "foot rot and parasites from mud; animals need dry housing",
              ]),
              "Foot diseases and parasites from the muddy, unsheltered kraal",
              ["Link dirty housing to disease.", "Apply housing knowledge."],
            ),
            q1(
              "ag5b-feed-20",
              "advanced",
              "Compare the housing needs of cattle and chickens on two points.",
              text([
                "cattle need a kraal with dry resting space and drainage; chickens need a raised coop with perches and nests — both need shelter from weather and predators",
                "kraal vs coop; both need shelter and protection",
              ]),
              "Cattle need a kraal; chickens need a coop — both need shelter and protection",
              ["Contrast species housing.", "Compare housing needs."],
            ),
            bq({
              key: "ag5b-feed-21",
              difficulty: "advanced",
              prompt:
                "During a long drought, a farmer has almost no grass. Plan a feeding strategy for his dairy cows for one month.",
              answer: text([
                "feed hay or silage made earlier, supplement with concentrates like dairy meal and maize stalks, and provide salt licks and clean water",
                "hay/silage plus concentrates and water",
              ]),
              finalAnswer: "Feed conserved fodder plus concentrates, salt and water",
              steps: [
                ["Conserved feed", "Hay, silage or maize stalks replace grass.", "M1"],
                ["Supplements", "Concentrates, salt and clean water.", "A1"],
              ],
            }),
            q1(
              "ag5b-feed-22",
              "advanced",
              "Explain why a farmer should feed animals at the same time each day.",
              text([
                "regular feeding times help digestion and let the farmer manage feed; animals also learn routine and eat better",
                "regular times aid digestion and routine",
              ]),
              "Regular feeding aids digestion and management",
              ["Explain routine feeding benefit.", "Synthesis of feeding rules."],
            ),
            q1(
              "ag5b-feed-24",
              "advanced",
              "Why is it wrong to feed only concentrates to growing pigs?",
              mcq(
                [
                  "It makes them grow too fast",
                  "They still need roughage for gut health; concentrates alone upset digestion",
                  "Concentrates are too cheap",
                  "Pigs cannot eat concentrates",
                ],
                1,
              ),
              "They still need roughage for gut health; concentrates alone upset digestion",
              ["Balanced diet needs roughage too.", "Apply feed balance."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "animal-diseases-and-vaccination",
          title: "Animal diseases and vaccination",
          summary:
            "Recognise common livestock diseases, explain vaccination and deworming, and describe disease prevention.",
          lesson: {
            objectives: [
              "Name common livestock diseases in Kenya",
              "Recognise signs of common animal diseases",
              "Explain vaccination, deworming and disease prevention",
            ],
            explanation: [
              "Livestock can catch diseases that reduce production or kill them. Foot-and-mouth disease affects cattle, goats and sheep — it causes sores in the mouth and on the feet and spreads fast through saliva and shared water. Newcastle disease strikes chickens and ducks suddenly, twisting the neck and killing many birds; it is prevented by vaccination. Anthrax kills cattle suddenly and can infect humans who handle carcasses.",
              "Mastitis is an udder infection in dairy animals — the udder swells, milk becomes watery or clotted, and milk yield drops. Worms are internal parasites that make animals lose weight, have dull coats and produce less milk or eggs; animals should be dewormed regularly. Trypanosomiasis (nagana) is spread by tsetse flies in some areas and causes fever and weakness.",
              "Vaccination gives animals protection against specific diseases before they catch them — calves and young stock are vaccinated on a schedule set by a vet or animal health assistant. Deworming removes internal parasites using drenches given by mouth or injection. Prevention also includes clean housing, quarantine of new animals, dipping or spraying to control external parasites like ticks, and reporting sick animals early.",
            ],
            keyFacts: [
              {
                title: "Foot-and-mouth disease",
                statement: "Sores in mouth and on feet of cattle, goats, sheep; controlled by vaccination and movement control.",
              },
              {
                title: "Newcastle disease",
                statement: "Sudden death and twisted neck in chickens; prevented by regular vaccination.",
              },
              {
                title: "Worms",
                statement: "Internal parasites causing weight loss; controlled by regular deworming.",
              },
              {
                title: "Mastitis",
                statement: "Udder infection in dairy animals; prevented by clean milking and housing.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's chickens die suddenly with twisted necks. Name the likely disease and the prevention method.",
              steps: [
                "Sudden death and twisted neck in chickens is classic Newcastle disease.",
                "Vaccinate chicks regularly and keep the house clean.",
              ],
              answer: "Newcastle disease — prevented by vaccination",
            },
            commonMistakes: [
              "Thinking vaccines cure sick animals — they prevent disease, not cure it",
              "Deworming only once — animals need regular deworming",
              "Introducing new animals without quarantine — they may carry disease",
              "Ignoring dead animals — carcasses can spread disease like anthrax",
            ],
            realLifeLink:
              "Kenya runs mass vaccination campaigns for livestock; many counties have animal health assistants who vaccinate and deworm animals at subsidised rates.",
            diagrams: [animalDiseaseTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Vaccination",
              statement:
                "Giving animals a vaccine so their bodies resist a specific disease.",
            },
            {
              kind: "property",
              title: "Disease signs",
              statement:
                "Sudden death, sores, swelling, weight loss or drop in production signal disease.",
            },
            {
              kind: "principle",
              title: "Prevention first",
              statement:
                "Vaccinate, deworm, keep clean housing and quarantine new animals to prevent disease.",
            },
          ],
          questions: [
            q1(
              "ag5b-vet-01",
              "foundation",
              "What is vaccination?",
              mcq(
                [
                  "Giving medicine to cure a sick animal",
                  "Giving animals a vaccine so they resist a disease",
                  "Washing animals with soap",
                  "Killing sick animals",
                ],
                1,
              ),
              "Giving animals a vaccine so they resist a disease",
              ["Vaccines prevent disease.", "Define vaccination."],
            ),
            q1(
              "ag5b-vet-02",
              "foundation",
              "Which animals does foot-and-mouth disease affect?",
              mcq(
                ["Only chickens", "Cattle, goats and sheep", "Only pigs", "Only rabbits"],
                1,
              ),
              "Cattle, goats and sheep",
              ["FMD affects cloven-hoofed animals.", "Recall disease hosts."],
            ),
            q1(
              "ag5b-vet-03",
              "foundation",
              "What is the main sign of Newcastle disease in chickens?",
              mcq(
                [
                  "Laying more eggs",
                  "Sudden death and twisted neck",
                  "Growing bigger",
                  "Laying coloured eggs",
                ],
                1,
              ),
              "Sudden death and twisted neck",
              ["Newcastle kills suddenly with twisted neck.", "Recall disease signs."],
            ),
            q1(
              "ag5b-vet-04",
              "foundation",
              "What are worms in livestock?",
              mcq(
                [
                  "A type of feed",
                  "Internal parasites that live inside the animal's body",
                  "External flies",
                  "A vaccine type",
                ],
                1,
              ),
              "Internal parasites that live inside the animal's body",
              ["Worms are internal parasites.", "Define worms."],
            ),
            q1(
              "ag5b-vet-05",
              "foundation",
              "What is deworming?",
              mcq(
                [
                  "Washing the animal",
                  "Giving medicine that removes internal parasites",
                  "Cutting the animal's hair",
                  "Vaccinating against flu",
                ],
                1,
              ),
              "Giving medicine that removes internal parasites",
              ["Deworming removes worms.", "Define deworming."],
            ),
            q1(
              "ag5b-vet-06",
              "foundation",
              "Which disease causes a swollen udder and watery milk in dairy cows?",
              mcq(["Newcastle", "Mastitis", "Anthrax", "FMD"], 1),
              "Mastitis",
              ["Mastitis is an udder infection.", "Recall disease signs."],
            ),
            q1(
              "ag5b-vet-07",
              "foundation",
              "Which insect spreads trypanosomiasis (nagana)?",
              mcq(["Mosquito", "Tsetse fly", "Housefly", "Bee"], 1),
              "Tsetse fly",
              ["Tsetse flies spread nagana.", "Recall disease vector."],
            ),
            q1(
              "ag5b-vet-08",
              "foundation",
              "Why should new animals be kept separate before joining the herd?",
              mcq(
                [
                  "So they can eat first",
                  "To quarantine them and check they do not carry disease",
                  "To make them fatter",
                  "It is not necessary",
                ],
                1,
              ),
              "To quarantine them and check they do not carry disease",
              ["Quarantine prevents disease spread.", "Recall prevention."],
            ),
            q1(
              "ag5b-vet-09",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Mastitis", "Newcastle disease", "Worms", "Trypanosomiasis"],
                2,
              ),
              "Worms",
              ["Weight loss and dull coat suggest worms.", "Recall the table."],
              table(
                ["Disease", "Sign / prevention"],
                [
                  ["Foot-and-mouth disease", "Sores in mouth and feet; vaccinate"],
                  ["Weight loss and dull coat", "?"],
                ],
              ),
            ),
            q1(
              "ag5b-vet-10",
              "standard",
              "A dairy cow's udder is swollen and the milk is watery. What disease is likely and what caused it?",
              mcq(
                [
                  "Newcastle disease from bad feed",
                  "Mastitis from infection, often from unclean milking or housing",
                  "Anthrax from eating grass",
                  "Worms from dirty water",
                ],
                1,
              ),
              "Mastitis from infection, often from unclean milking or housing",
              ["Swollen udder and watery milk = mastitis.", "Diagnose disease."],
            ),
            q1(
              "ag5b-vet-11",
              "standard",
              "Why should animals be dewormed regularly?",
              mcq(
                [
                  "To make them heavier only",
                  "Worms steal nutrients and lower milk, meat and egg production",
                  "To change their colour",
                  "Deworming has no benefit",
                ],
                1,
              ),
              "Worms steal nutrients and lower milk, meat and egg production",
              ["Worms reduce production.", "Explain deworming."],
            ),
            q1(
              "ag5b-vet-12",
              "standard",
              "A farmer's goats have sores in their mouths and feet. What should he suspect and do?",
              mcq(
                [
                  "Worms — deworm them",
                  "Foot-and-mouth disease — report it and keep animals isolated",
                  "Mastitis — milk them",
                  "Nothing is wrong",
                ],
                1,
              ),
              "Foot-and-mouth disease — report it and keep animals isolated",
              ["Mouth and foot sores suggest FMD; isolate and report.", "Diagnose and act."],
            ),
            q1(
              "ag5b-vet-13",
              "standard",
              "Which of the following is a sign of anthrax in cattle?",
              mcq(
                [
                  "Laying fewer eggs",
                  "Sudden death with bleeding from body openings",
                  "Growing a longer tail",
                  "Producing more milk",
                ],
                1,
              ),
              "Sudden death with bleeding from body openings",
              ["Anthrax kills suddenly with bleeding.", "Recall disease signs."],
            ),
            q1(
              "ag5b-vet-14",
              "standard",
              "How does vaccination differ from treatment of a sick animal?",
              mcq(
                [
                  "They are the same",
                  "Vaccination prevents disease before it occurs; treatment cures after illness",
                  "Vaccination only works on plants",
                  "Treatment prevents disease",
                ],
                1,
              ),
              "Vaccination prevents disease before it occurs; treatment cures after illness",
              ["Vaccines prevent; medicine treats.", "Compare concepts."],
            ),
            q1(
              "ag5b-vet-15",
              "standard",
              "Why is it dangerous to handle carcasses of animals that died suddenly?",
              mcq(
                [
                  "Carcasses are always safe",
                  "Some diseases like anthrax can infect humans",
                  "It makes meat taste better",
                  "There is no danger",
                ],
                1,
              ),
              "Some diseases like anthrax can infect humans",
              ["Sudden death may signal zoonotic disease.", "Explain risk."],
            ),
            q1(
              "ag5b-vet-16",
              "standard",
              "Which of these helps prevent external parasites like ticks on cattle?",
              mcq(
                ["Feeding more concentrates",
                  "Dipping or spraying animals regularly",
                  "Keeping animals indoors always",
                  "Giving only water"],
                1,
              ),
              "Dipping or spraying animals regularly",
              ["Dipping controls ticks and flies.", "Recall parasite control."],
            ),
            q1(
              "ag5b-vet-20",
              "advanced",
              "Compare vaccination and deworming on two points: what each targets and how often each is needed.",
              text([
                "vaccines prevent specific diseases and are given on a schedule; deworming removes internal parasites and is repeated regularly",
                "vaccine prevents diseases; deworming removes worms; both repeat",
              ]),
              "Vaccines prevent diseases; deworming removes parasites; both need repeating",
              ["Contrast purpose and frequency.", "Compare prevention methods."],
            ),
            bq({
              key: "ag5b-vet-21",
              difficulty: "advanced",
              prompt:
                "Several of Kamau's goats died suddenly with sores around their mouths. He wants to buy new goats. Explain three mistakes he may have made and what he should do now.",
              answer: text([
                "he may have bought diseased animals without quarantine, failed to vaccinate, or let sick and healthy animals mix; he should isolate remaining animals, disinfect the kraal and consult an animal health assistant",
                "poor sourcing, no vaccination, mixing; isolate, disinfect and get help",
              ]),
              finalAnswer: "Poor sourcing, no vaccination, mixing; isolate, disinfect, get vet help",
              steps: [
                ["Mistakes", "No quarantine, no vaccination, mixing sick and healthy.", "M1"],
                ["Action", "Isolate, disinfect and consult animal health assistant.", "A1"],
              ],
            }),
            q1(
              "ag5b-vet-22",
              "advanced",
              "Why is anthrax considered more dangerous than many other livestock diseases?",
              mcq(
                [
                  "It only affects chickens",
                  "It kills suddenly and can also infect humans who handle carcasses",
                  "It is cured by drinking water",
                  "It has no effect on animals",
                ],
                1,
              ),
              "It kills suddenly and can also infect humans who handle carcasses",
              ["Anthrax is zoonotic and fatal.", "Explain severity."],
            ),
            q1(
              "ag5b-vet-24",
              "advanced",
              "Explain why a vaccination programme must be repeated even after animals are vaccinated once.",
              text([
                "immunity can fade over time and new animals born need their own doses; boosters keep protection strong",
                "immunity fades and new animals need doses",
              ]),
              "Immunity fades and newborn animals need their own doses",
              ["Vaccines need boosters and cover new stock.", "Explain schedule."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-tools-and-records",
          title: "Farm tools, records and budgeting",
          summary:
            "Identify farm tools and their uses, and explain record keeping and simple farm budgeting.",
          lesson: {
            objectives: [
              "Identify common farm tools and their uses",
              "Explain why farm records are kept",
              "Calculate simple farm profit and explain budgeting",
            ],
            explanation: [
              "Farmers use simple hand tools and machines. The jembe is the most common tool — it digs, weeds and makes planting holes. The panga cuts weeds and clears bush. A rake and fork gather leaves, manure and hay. A knapsack sprayer sprays pesticides and foliar feed on crops. A wheelbarrow carries manure, harvest and water around the farm. On bigger farms, tractors pull ploughs and harrows, and irrigation pumps move water.",
              "Tools must be kept clean, sharp and stored safely. A blunt jembe wastes energy and tears plants; a sharp panga cuts cleanly and is safer. Tools should be cleaned after use so rust does not set in, and stored away from children.",
              "Good farmers keep records — notes of what was planted, when, costs like seed and fertiliser, and money earned from sales. Records show whether the farm is making profit. A budget plans expected income and expenses for a season; the difference between income and expenses is profit (or loss). Knowing profit helps a farmer decide what to plant next season and whether to expand.",
            ],
            keyFacts: [
              {
                title: "Jembe",
                statement: "The most common hand tool — digs, weeds and plants.",
              },
              {
                title: "Panga",
                statement: "Cuts weeds and clears bush; must be sharp for safety.",
              },
              {
                title: "Knapsack sprayer",
                statement: "Sprays pesticides and foliar feeds onto crops.",
              },
              {
                title: "Farm records",
                statement: "Notes of planting, costs and sales; reveal profit or loss.",
              },
            ],
            workedExample: {
              problem:
                "A farmer spends KSh 8,000 on seed and fertiliser and earns KSh 15,000 from selling maize. What is the profit?",
              steps: [
                "Profit = income − expenses = 15,000 − 8,000.",
                "Profit = KSh 7,000.",
              ],
              answer: "KSh 7,000",
            },
            commonMistakes: [
              "Using blunt tools — wastes energy and damages crops",
              "Leaving tools in the rain — they rust quickly",
              "Not keeping records — cannot tell if farm makes profit",
              "Forgetting to count all costs — labour and transport too",
            ],
            realLifeLink:
              "Kenyan farmers' groups often keep shared record books to track sales and costs; many agrovets teach farmers simple budgeting on paper.",
            diagrams: [toolsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm tool",
              statement:
                "A hand tool or machine used for digging, cutting, carrying or spraying on the farm.",
            },
            {
              kind: "definition",
              title: "Farm budget",
              statement:
                "A plan of expected income and expenses for a season or activity.",
            },
            {
              kind: "principle",
              title: "Profit",
              statement:
                "Profit = total income − total expenses; records reveal whether the farm earns.",
            },
          ],
          questions: [
            q1(
              "ag5b-tools-01",
              "foundation",
              "Which tool is used most for digging, weeding and making planting holes?",
              mcq(["Panga", "Jembe", "Rake", "Sprayer"], 1),
              "Jembe",
              ["The jembe is the most common hand tool.", "Recall tools."],
            ),
            q1(
              "ag5b-tools-02",
              "foundation",
              "Which tool is used for cutting weeds and clearing bush?",
              mcq(["Jembe", "Panga", "Fork", "Wheelbarrow"], 1),
              "Panga",
              ["The panga cuts and clears.", "Match tool to use."],
            ),
            q1(
              "ag5b-tools-03",
              "foundation",
              "What is a knapsack sprayer used for?",
              mcq(
                [
                  "Digging holes",
                  "Spraying pesticides and foliar feed on crops",
                  "Carrying water only",
                  "Harvesting maize",
                ],
                1,
              ),
              "Spraying pesticides and foliar feed on crops",
              ["Sprayers apply liquids to crops.", "Recall tool use."],
            ),
            q1(
              "ag5b-tools-04",
              "foundation",
              "Why should farm tools be kept clean and sharp?",
              mcq(
                [
                  "To make them heavier",
                  "Blunt or dirty tools waste energy, rust and can injure the user",
                  "Sharp tools break crops always",
                  "Clean tools are only for show",
                ],
                1,
              ),
              "Blunt or dirty tools waste energy, rust and can injure the user",
              ["Tool care protects crops and people.", "Explain care."],
            ),
            q1(
              "ag5b-tools-05",
              "foundation",
              "What is a wheelbarrow used for on a farm?",
              mcq(
                [
                  "Planting seeds",
                  "Carrying manure, harvest and water",
                  "Spraying crops",
                  "Milking cows",
                ],
                1,
              ),
              "Carrying manure, harvest and water",
              ["Wheelbarrows carry loads.", "Recall tool use."],
            ),
            q1(
              "ag5b-tools-06",
              "foundation",
              "What are farm records?",
              mcq(
                [
                  "Official government documents",
                  "Notes of planting, costs and sales kept by the farmer",
                  "A type of fence",
                  "Photos of the farm",
                ],
                1,
              ),
              "Notes of planting, costs and sales kept by the farmer",
              ["Records track farm activities.", "Define records."],
            ),
            q1(
              "ag5b-tools-07",
              "foundation",
              "Profit is calculated as:",
              mcq(
                [
                  "Income + expenses",
                  "Income − expenses",
                  "Expenses − income",
                  "Income × expenses",
                ],
                1,
              ),
              "Income − expenses",
              ["Profit = income minus expenses.", "Recall formula."],
            ),
            q1(
              "ag5b-tools-08",
              "foundation",
              "Which tool is used to gather hay or leaves into piles?",
              mcq(["Panga", "Rake", "Sprayer", "Jembe"], 1),
              "Rake",
              ["Rakes gather loose material.", "Match tool to use."],
            ),
            q1(
              "ag5b-tools-09",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Spraying pesticides", "Digging planting holes", "Carrying loads", "Cutting weeds"],
                0,
              ),
              "Spraying pesticides",
              ["The knapsack sprayer sprays.", "Recall the table."],
              table(
                ["Tool", "Use"],
                [
                  ["Jembe", "Digging planting holes"],
                  ["Knapsack sprayer", "?"],
                ],
              ),
            ),
            q1(
              "ag5b-tools-10",
              "standard",
              "Why should tools be stored away from children after use?",
              mcq(
                [
                  "So they stay shiny",
                  "Sharp tools can injure children who play with them",
                  "Children will break them",
                  "It has no reason",
                ],
                1,
              ),
              "Sharp tools can injure children who play with them",
              ["Safe storage prevents injury.", "Explain safety."],
            ),
            q1(
              "ag5b-tools-11",
              "standard",
              "A farmer earns KSh 20,000 from tomato sales and spends KSh 12,000 on inputs. What is his profit?",
              num(8000, "KSh"),
              "KSh 8,000",
              ["20,000 − 12,000 = 8,000", "Subtract expenses from income."],
            ),
            q1(
              "ag5b-tools-12",
              "standard",
              "Why do farmers keep records of what they plant and spend?",
              mcq(
                [
                  "Only for government rules",
                  "To know which crops earn profit and plan next season",
                  "To sell the records",
                  "Records have no use",
                ],
                1,
              ),
              "To know which crops earn profit and plan next season",
              ["Records guide farm decisions.", "Explain record keeping."],
            ),
            q1(
              "ag5b-tools-13",
              "standard",
              "A blunt panga is dangerous mainly because it:",
              mcq(
                [
                  "Cuts weeds too fast",
                  "Needs more force and can slip, causing injury",
                  "Sprays chemicals",
                  "Weighs less",
                ],
                1,
              ),
              "Needs more force and can slip, causing injury",
              ["Blunt blades slip and injure.", "Explain tool sharpness."],
            ),
            q1(
              "ag5b-tools-14",
              "standard",
              "What should a farmer include in a farm budget?",
              mcq(
                [
                  "Only the cost of seed",
                  "Expected income and all expenses like seed, fertiliser, labour",
                  "Only the sale price",
                  "Nothing — budgets are useless",
                ],
                1,
              ),
              "Expected income and all expenses like seed, fertiliser, labour",
              ["Budgets list income and expenses.", "Define budget content."],
            ),
            q1(
              "ag5b-tools-15",
              "standard",
              "Which tool would a farmer use to spray foliar fertiliser on sukuma wiki?",
              mcq(["Jembe", "Panga", "Knapsack sprayer", "Wheelbarrow"], 2),
              "Knapsack sprayer",
              ["Sprayers apply liquid feed.", "Match tool to task."],
            ),
            q1(
              "ag5b-tools-16",
              "standard",
              "A farmer's records show he lost money on cabbages but earned well on sukuma wiki. What should he do next season?",
              mcq(
                [
                  "Plant only cabbages again",
                  "Grow more sukuma wiki and fewer cabbages",
                  "Stop farming",
                  "Sell the records",
                ],
                1,
              ),
              "Grow more sukuma wiki and fewer cabbages",
              ["Records guide crop choice.", "Apply record analysis."],
            ),
            q1(
              "ag5b-tools-20",
              "advanced",
              "A farmer wants to expand from vegetables to dairy cows. List three record entries he should start keeping for the new enterprise and why each matters.",
              text([
                "feed and vet costs, milk yield per day, and sales of milk — these show profit and health of the herd",
                "costs, milk yield and sales; they show profit and herd health",
              ]),
              "Costs, milk yield and sales records for the dairy enterprise",
              ["Choose records that track profit and health.", "Plan record system."],
            ),
            q1(
              "ag5b-tools-21",
              "advanced",
              "A farmer spent KSh 25,000 on a vegetable shamba and earned KSh 40,000. Calculate profit and express it as a percentage of income.",
              text([
                "profit = 15,000 KSh; as a percentage of income = 15,000/40,000 × 100 = 37.5%",
                "KSh 15,000 profit; 37.5% of income",
              ]),
              "KSh 15,000 profit (37.5% of income)",
              ["Subtract expenses, then divide profit by income.", "Calculate profit and percentage."],
            ),
            bq({
              key: "ag5b-tools-22",
              difficulty: "advanced",
              prompt:
                "A farmer's budget says he will earn KSh 60,000 and spend KSh 45,000, but sales only reach KSh 50,000 while costs stayed KSh 45,000. Calculate the expected and actual profit and explain what the farmer should check.",
              answer: text([
                "expected profit = 15,000 KSh; actual profit = 5,000 KSh; he should check why sales were lower — prices, losses or unsold produce",
                "expected 15,000; actual 5,000; check sales shortfall",
              ]),
              finalAnswer: "Expected KSh 15,000; actual KSh 5,000 — check why sales fell",
              steps: [
                ["Expected profit", "60,000 − 45,000 = 15,000.", "M1"],
                ["Actual profit", "50,000 − 45,000 = 5,000.", "M1"],
                ["Check", "Investigate lower sales — prices, losses, unsold stock.", "A1"],
              ],
            }),
            bq({
              key: "ag5b-tools-24",
              difficulty: "advanced",
              prompt:
                "A group of farmers shares tools. Propose three rules for sharing tools fairly and keeping them in good condition.",
              answer: text([
                "keep a borrowing record and return tools on time; clean and sharpen tools before returning; store tools safely locked away from children",
                "record borrowing, clean before return, store safely",
              ]),
              finalAnswer: "Borrowing record, clean before return, safe storage",
              steps: [
                ["Rule one", "Keep a borrowing record; return on time.", "M1"],
                ["Rules two and three", "Clean/sharpen before return; store safely.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
