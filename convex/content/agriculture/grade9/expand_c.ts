import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, ring, table, text } from "../../_bulk.ts";

/* KICD Grade 9 Agriculture (Junior School) — expansion strand C.
 * Covers topics not in the seeded strands or expand_a/expand_b: animal
 * feeding (roughages, concentrates, silage, balanced rations, water),
 * livestock housing, breeding and weaning, farm records and livestock
 * products. Question keys are prefixed "ag9c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const feedTable = table(
  ["Feed group", "Examples", "Main role"],
  [
    ["Roughages", "Grass, hay, silage, maize stalks", "Fibre for digestion and filling the stomach"],
    ["Concentrates", "Maize bran, cottonseed cake, dairy meal", "Energy and protein for growth and production"],
    ["Succulents", "Napier grass, sweet potato vines, legumes", "Moisture and nutrients in fresh form"],
    ["Fodder crops", "Napier, lucerne, desmodium", "Grown on the farm to feed animals"],
    ["Additives", "Salt licks, mineral premixes, vitamins", "Supply minerals and trace elements"],
  ],
  "Main groups of livestock feeds",
);

const feedRing = ring(
  "A good daily feeding routine",
  [
    ["Provide clean water", "Animals drink freely through the day."],
    ["Give roughage first", "Grass, hay or silage fills the stomach and aids digestion."],
    ["Give concentrates", "Maize bran or dairy meal supplies energy and protein."],
    ["Offer minerals", "A salt lick or premix prevents deficiencies."],
    ["Observe and record", "Check feed intake, health and production daily."],
  ],
  {
    centre: "Healthy animals",
    caption:
      "Fresh water, roughage, concentrates and minerals together keep animals healthy and productive.",
  },
);

const housingTable = table(
  ["Housing", "Animals kept", "Key features"],
  [
    ["Kraal or boma", "Cattle, goats, sheep", "Secure enclosure with shelter and drainage"],
    ["Poultry house or run", "Chickens, ducks, turkeys", "Ventilated, dry floor, nesting boxes"],
    ["Pigsty", "Pigs", "Sloped floor for drainage, wallowing area"],
    ["Rabbit hutch", "Rabbits", "Raised, ventilated cages"],
    ["Dairy parlour", "Dairy cows", "Clean milking area with holding pen"],
  ],
  "Types of livestock housing in Kenya",
);

const recordsTable = table(
  ["Record", "What it tracks", "Why it matters"],
  [
    ["Breeding record", "Service date, expected birth date", "Plans for young ones and feed needs"],
    ["Production record", "Milk per day, eggs per week, weight gain", "Shows which animals perform best"],
    ["Health record", "Vaccinations, deworming, treatments", "Keeps animals healthy and disease-free"],
    ["Stock record", "Numbers born, died, sold or bought", "Tracks the size and value of the herd"],
  ],
  "Important farm records for livestock",
);

const productionRing = ring(
  "The livestock production cycle",
  [
    ["Mating", "Select healthy parents of good breed."],
    ["Gestation", "The mother carries young for the gestation period."],
    ["Birth", "Young animals are born and given colostrum."],
    ["Weaning and growth", "Young animals are weaned and reared."],
    ["Production", "Animals give milk, eggs or meat for sale."],
    ["Next mating", "The cycle repeats for the next generation."],
  ],
  {
    centre: "Production",
    caption:
      "Good breeding, feeding and care keep the production cycle going year after year.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Animal Production and Management                            */
/* ------------------------------------------------------------------ */

export const agriculture9ExpandC: StrandSeed = {
  slug: "animal-production-and-management",
  title: "Animal Production and Management",
  subStrands: [
    {
      slug: "livestock-husbandry",
      title: "Livestock Husbandry",
      description:
        "Describe animal feeds and feeding, livestock housing, breeding, records and products.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "animal-feeds-and-feeding",
          title: "Animal feeds and feeding",
          summary:
            "Identify roughages, concentrates, succulents and additives and describe balanced feeding and water for livestock.",
          lesson: {
            objectives: [
              "Identify the main groups of livestock feeds",
              "Explain what a balanced ration is",
              "Describe feeding routines and water requirements for livestock",
            ],
            explanation: [
              "Livestock need different types of feed to stay healthy and produce well. Roughages are fibrous feeds such as grass, hay, silage and maize stalks; they fill the stomach and aid digestion. Concentrates like maize bran, cottonseed cake and dairy meal are rich in energy and protein and support growth, milk and egg production. Succulents such as napier grass and sweet potato vines are fresh, moist feeds.",
              "Fodder crops are crops grown specifically to feed animals — napier grass, lucerne and desmodium are common examples. Additives such as salt licks and mineral premixes supply the minerals and trace elements that roughages alone may lack.",
              "A balanced ration is a daily feed mixture that supplies all the nutrients an animal needs for its stage of life — a growing calf, a lactating cow or a laying hen each need different amounts. Feeding too much concentrate and too little roughage causes digestive problems; animals also need clean water at all times, since water is used for digestion, milk, egg production and temperature control.",
              "A good feeding routine provides clean water first, then roughage, then concentrates and minerals, and ends with observing the animals and recording their intake and production. Feeding at regular times keeps digestion steady. Silage and hay preserve fodder so animals can be fed well even in the dry season when fresh grass is scarce.",
            ],
            keyFacts: [
              {
                title: "Roughage",
                statement: "Fibrous feed such as grass, hay or silage that aids digestion.",
              },
              {
                title: "Concentrate",
                statement: "Energy and protein feed such as maize bran or dairy meal.",
              },
              {
                title: "Balanced ration",
                statement: "A daily feed mixture supplying all needed nutrients.",
              },
              {
                title: "Silage",
                statement: "Fermented fodder stored for use in the dry season.",
              },
            ],
            workedExample: {
              problem:
                "A dairy farmer in Nakuru zero-grazes three cows. Suggest a simple daily feeding plan for them.",
              steps: [
                "Provide fresh napier grass or silage as roughage each morning and evening.",
                "Give each cow about 4 kg of maize bran or dairy meal as concentrate.",
                "Keep clean water available all day and provide a salt lick.",
              ],
              answer:
                "Napier or silage plus maize bran/dairy meal, clean water and a salt lick",
            },
            commonMistakes: [
              "Feeding only concentrates — animals still need roughage for digestion",
              "Forgetting minerals — salt licks prevent deficiencies",
              "Giving dirty or insufficient water",
              "Feeding at irregular times or changing feed suddenly",
            ],
            realLifeLink:
              "Zero-grazing dairy farmers in Kenya feed napier grass, maize stalks and dairy meal to high-yielding cows, and many grow napier and lucerne on small plots as fodder crops.",
            diagrams: [feedTable, feedRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Roughage",
              statement: "Fibrous feed that fills the stomach and aids digestion.",
            },
            {
              kind: "definition",
              title: "Concentrate",
              statement: "Energy- and protein-rich feed for growth and production.",
            },
            {
              kind: "principle",
              title: "Balanced feeding",
              statement:
                "Animals need roughage, concentrates, water and minerals in the right amounts.",
            },
          ],
          questions: [
            q1(
              "ag9c-feed-01",
              "foundation",
              "Roughages are feeds that are rich in:",
              mcq(
                [
                  "Fibre, like grass and hay",
                  "Only water",
                  "Only sugar",
                  "Pesticides",
                ],
                0,
              ),
              "Fibre, like grass and hay",
              ["Roughages are fibrous feeds such as grass, hay and silage.", "Recall feed groups."],
            ),
            q1(
              "ag9c-feed-02",
              "foundation",
              "Concentrates such as maize bran and cottonseed cake are rich in:",
              mcq(
                [
                  "Energy and protein",
                  "Only fibre",
                  "Only water",
                  "Only vitamins",
                ],
                0,
              ),
              "Energy and protein",
              ["Concentrates supply energy and protein for growth and production.", "Recall concentrates."],
            ),
            q1(
              "ag9c-feed-03",
              "foundation",
              "Silage is:",
              mcq(
                [
                  "Fermented fodder stored for use in the dry season",
                  "Fresh grass cut daily",
                  "A mineral lick",
                  "A type of vaccine",
                ],
                0,
              ),
              "Fermented fodder stored for use in the dry season",
              ["Silage preserves fodder through fermentation.", "Recall silage."],
            ),
            q1(
              "ag9c-feed-04",
              "foundation",
              "Hay is:",
              mcq(
                [
                  "Grass or legumes dried for storage",
                  "Wet fodder kept in a pit",
                  "A liquid feed",
                  "A mineral supplement",
                ],
                0,
              ),
              "Grass or legumes dried for storage",
              ["Hay is dried fodder used as roughage.", "Recall hay."],
            ),
            q1(
              "ag9c-feed-05",
              "foundation",
              "Fodder crops grown specifically to feed animals include:",
              mcq(
                ["Napier grass and lucerne", "Maize grain and rice", "Cotton and sisal", "Tea and coffee"],
                0,
              ),
              "Napier grass and lucerne",
              ["Napier and lucerne are common fodder crops in Kenya.", "Recall fodder crops."],
            ),
            q1(
              "ag9c-feed-06",
              "foundation",
              "A salt lick supplies livestock with:",
              mcq(
                [
                  "Minerals such as sodium and phosphorus",
                  "Only water",
                  "Pesticides",
                  "Extra fibre only",
                ],
                0,
              ),
              "Minerals such as sodium and phosphorus",
              ["Salt licks provide minerals and trace elements.", "Recall additives."],
            ),
            q1(
              "ag9c-feed-07",
              "foundation",
              "Grazing animals get most of their roughage from:",
              mcq(
                [
                  "Grass and pasture",
                  "Concentrates",
                  "Milk",
                  "Soil",
                ],
                0,
              ),
              "Grass and pasture",
              ["Grazers feed mainly on grass.", "Recall roughage sources."],
            ),
            q1(
              "ag9c-feed-08",
              "foundation",
              "Study the table. Which feed in the table is a concentrate?",
              mcq(["Maize bran", "Napier grass", "Silage", "Hay"], 0),
              "Maize bran",
              ["Concentrates are energy- and protein-rich feeds such as maize bran.", "Read the feed table."],
              feedTable,
            ),
            q1(
              "ag9c-feed-09",
              "standard",
              "Why should livestock feed be balanced?",
              text([
                "a balanced ration supplies all the nutrients an animal needs for growth, health and production",
                "to give animals all the nutrients they need",
              ]),
              "A balanced ration supplies all needed nutrients",
              ["Animals need energy, protein, fibre, minerals and water in the right amounts.", "Explain balanced feeding."],
            ),
            q1(
              "ag9c-feed-10",
              "standard",
              "Give two examples of roughages and two examples of concentrates.",
              text([
                "roughages: grass, hay, silage or maize stalks; concentrates: maize bran, cottonseed cake or dairy meal",
                "grass/hay and maize bran/cottonseed cake",
              ]),
              "Roughages: grass or hay; concentrates: maize bran or dairy meal",
              ["Name one feed from each group twice.", "List feed examples."],
            ),
            q1(
              "ag9c-feed-11",
              "standard",
              "Why do lactating dairy cows need more nutrients than dry (non-lactating) cattle?",
              text([
                "a lactating cow loses nutrients in milk every day, so she needs more energy and protein to keep producing",
                "milk production removes nutrients so more feed is needed",
              ]),
              "Milk production removes nutrients, so more feed is needed",
              ["Production increases nutrient demand.", "Explain nutrient demand."],
            ),
            q1(
              "ag9c-feed-12",
              "standard",
              "State two reasons why clean water must always be available to livestock.",
              text([
                "water is needed for digestion, temperature control and milk or egg production; dirty water spreads disease",
                "digestion and production need water; clean water prevents disease",
              ]),
              "Needed for digestion and production; clean water prevents disease",
              ["Water supports body functions and hygiene.", "List water requirements."],
            ),
            q1(
              "ag9c-feed-13",
              "standard",
              "Why is silage made from fresh fodder?",
              text([
                "to preserve fodder through fermentation so it can be fed during the dry season when fresh grass is scarce",
                "to store fodder for the dry season",
              ]),
              "To preserve fodder for the dry season",
              ["Silage stores nutrients when fresh feed is unavailable.", "Explain silage purpose."],
            ),
            q1(
              "ag9c-feed-14",
              "standard",
              "A farmer feeds his dairy cows only maize bran. Explain one problem this causes.",
              text([
                "maize bran alone lacks fibre and other nutrients; cows need roughage for proper digestion, so they may develop digestive problems and produce less milk",
                "no roughage means poor digestion and less milk",
              ]),
              "Lack of roughage causes digestive problems and lower milk",
              ["Concentrate-only feeding is unbalanced.", "Diagnose the feeding problem."],
            ),
            q1(
              "ag9c-feed-15",
              "standard",
              "What is a balanced ration?",
              text([
                "a daily feed mixture that supplies all the nutrients an animal needs for its stage of life and production",
                "a feed mix giving all needed nutrients",
              ]),
              "A daily feed mix supplying all needed nutrients",
              ["Recall the definition of a balanced ration."],
            ),
            q1(
              "ag9c-feed-16",
              "advanced",
              "Design a simple daily feeding plan for a lactating dairy cow on a zero-grazing unit.",
              text([
                "fresh napier or silage as roughage morning and evening, about 4 kg maize bran or dairy meal as concentrate, clean water all day and a salt lick",
                "napier/silage plus maize bran or dairy meal, water and salt lick",
              ]),
              "Roughage plus concentrate, clean water and a salt lick",
              ["Combine roughage, concentrate, water and minerals.", "Plan the ration."],
            ),
            bq({
              key: "ag9c-feed-17",
              difficulty: "advanced",
              prompt:
                "A farmer has 60 kg of maize bran. Each of his 3 dairy cows is fed 4 kg of maize bran daily. How many days will the maize bran last?",
              answer: num(5, "days"),
              finalAnswer: "5 days",
              steps: [
                [
                  "Daily use for all cows",
                  "3 cows × 4 kg = 12 kg of maize bran per day.",
                  "M1",
                ],
                [
                  "Days the feed lasts",
                  "60 kg ÷ 12 kg/day = 5 days.",
                  "A1",
                ],
              ],
              notes: ["Accept 5 days or 5.0 days."],
            }),
            q1(
              "ag9c-feed-18",
              "advanced",
              "Evaluate the statement: 'Animals can be kept healthy on grass alone all year round.'",
              text([
                "false; grass alone lacks enough energy and protein for growth and milk or egg production, grass is scarce in the dry season, and animals still need concentrates, minerals and water",
                "false; animals need concentrates and minerals too",
              ]),
              "False; animals also need concentrates, minerals and water",
              ["Weigh the claim against nutritional needs.", "Evaluate the statement."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "animal-housing-breeding-and-products",
          title: "Animal housing, breeding and products",
          summary:
            "Describe livestock housing, breeding and weaning, farm records and the products animals provide.",
          lesson: {
            objectives: [
              "Identify types of livestock housing and their requirements",
              "Explain breeding, gestation, birth and weaning",
              "Describe important farm records and livestock products",
            ],
            explanation: [
              "Good housing protects animals from weather, predators and disease. A kraal or boma keeps cattle, goats and sheep; it should be secure, dry and well drained with a sheltered sleeping area. Poultry are kept in a clean, ventilated house or run with nesting boxes. Pigs need a pigsty with a sloped floor for drainage and a wallowing area, while rabbits are kept in raised hutches. Dairy cows need a clean parlour for milking.",
              "Healthy housing is clean, dry, well ventilated and free of sharp objects and waste build-up. Regular cleaning and disinfection prevent parasites and disease. Overcrowding causes stress, fights and rapid spread of disease, so animals need enough space.",
              "Breeding starts with selecting healthy parents of good breed. After mating, the female carries young for the gestation period — about nine months in cows, five months in goats and sixteen days in rabbits. Newborn animals should get colostrum, the first milk rich in antibodies, soon after birth. Weaning is gradually separating young animals from their mother's milk so they can eat solid feed.",
              "Farm records are essential: a breeding record tracks service and expected birth dates, a production record tracks milk, eggs and weight gain, a health record tracks vaccinations and treatments, and a stock record tracks births, deaths and sales. Livestock provide many products — milk, eggs, meat, hides and wool — which farmers sell or use at home.",
            ],
            keyFacts: [
              {
                title: "Kraal or boma",
                statement: "Enclosure for keeping cattle, goats and sheep.",
              },
              {
                title: "Gestation",
                statement: "The period a female carries young — about 9 months in cows.",
              },
              {
                title: "Weaning",
                statement: "Gradually separating young animals from milk.",
              },
              {
                title: "Farm records",
                statement: "Breeding, production, health and stock records guide farm decisions.",
              },
            ],
            workedExample: {
              problem:
                "A farmer keeps 10 dairy cows and wants to know when each will calve. What should she record and why?",
              steps: [
                "Record the service or mating date for each cow in a breeding record.",
                "Add about nine months to estimate the calving date.",
                "Use the dates to plan feed, housing and care before calving.",
              ],
              answer:
                "Record service dates; add nine months to predict calving dates",
            },
            commonMistakes: [
              "Keeping animals overcrowded — stress and disease spread fast",
              "Skipping colostrum for newborns — they lose vital antibodies",
              "Not keeping records — breeding and production cannot be planned",
              "Weaning suddenly — young animals get stressed and growth checks",
            ],
            realLifeLink:
              "Kenyan dairy cooperatives require members to keep milk production records, and most successful smallholders keep simple notebooks tracking breeding, health and sales.",
            diagrams: [housingTable, recordsTable, productionRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Housing",
              statement:
                "Shelter that protects animals from weather, predators and disease.",
            },
            {
              kind: "definition",
              title: "Weaning",
              statement: "Gradually separating young animals from milk.",
            },
            {
              kind: "principle",
              title: "Records",
              statement:
                "Breeding, production, health and stock records improve farm decisions.",
            },
          ],
          questions: [
            q1(
              "ag9c-prod-01",
              "foundation",
              "A kraal or boma is used for keeping:",
              mcq(
                [
                  "Cattle, goats and sheep",
                  "Only poultry",
                  "Fish",
                  "Only rabbits",
                ],
                0,
              ),
              "Cattle, goats and sheep",
              ["Kraals and bomas enclose large livestock.", "Recall housing types."],
            ),
            q1(
              "ag9c-prod-02",
              "foundation",
              "Poultry are best kept in:",
              mcq(
                [
                  "A clean, ventilated house or run",
                  "A pigsty",
                  "A rabbit hutch",
                  "A cattle kraal",
                ],
                0,
              ),
              "A clean, ventilated house or run",
              ["Poultry houses protect birds and allow nesting.", "Recall poultry housing."],
            ),
            q1(
              "ag9c-prod-03",
              "foundation",
              "A rabbit hutch is housing for:",
              mcq(["Rabbits", "Pigs", "Chickens", "Goats"], 0),
              "Rabbits",
              ["Hutches are raised cages for rabbits.", "Recall rabbit housing."],
            ),
            q1(
              "ag9c-prod-04",
              "foundation",
              "A pigsty houses:",
              mcq(["Pigs", "Chickens", "Sheep", "Ducks"], 0),
              "Pigs",
              ["A pigsty is a shelter for pigs.", "Recall pig housing."],
            ),
            q1(
              "ag9c-prod-05",
              "foundation",
              "Weaning means:",
              mcq(
                [
                  "Gradually separating young animals from their mother's milk",
                  "Vaccinating young animals",
                  "Cleaning the housing",
                  "Selling all the eggs",
                ],
                0,
              ),
              "Gradually separating young animals from their mother's milk",
              ["Weaning moves young animals to solid feed.", "Recall weaning."],
            ),
            q1(
              "ag9c-prod-06",
              "foundation",
              "Dairy products include:",
              mcq(
                ["Milk, ghee and yoghurt", "Maize and beans", "Tea and coffee", "Wood and charcoal"],
                0,
              ),
              "Milk, ghee and yoghurt",
              ["Milk can be processed into ghee and yoghurt.", "Recall livestock products."],
            ),
            q1(
              "ag9c-prod-07",
              "foundation",
              "A breeding record helps the farmer to:",
              mcq(
                [
                  "Track service dates and expected birth dates",
                  "Grow better crops",
                  "Irrigate fields",
                  "Make silage",
                ],
                0,
              ),
              "Track service dates and expected birth dates",
              ["Breeding records plan for births and young animals.", "Recall farm records."],
            ),
            q1(
              "ag9c-prod-08",
              "foundation",
              "Study the table. Which animals are kept in a kraal or boma?",
              mcq(["Cattle, goats and sheep", "Chickens", "Pigs", "Rabbits"], 0),
              "Cattle, goats and sheep",
              ["Kraals and bomas house cattle, goats and sheep.", "Read the housing table."],
              housingTable,
            ),
            q1(
              "ag9c-prod-09",
              "standard",
              "State two features of good livestock housing.",
              text([
                "clean and dry, well ventilated, secure from predators and with good drainage",
                "clean, ventilated and secure",
              ]),
              "Clean, dry, ventilated and secure",
              ["Good housing protects animals from weather and disease.", "List housing features."],
            ),
            q1(
              "ag9c-prod-10",
              "standard",
              "Why is good ventilation important in a poultry house?",
              text([
                "it removes stale air and moisture, prevents respiratory diseases and heat stress, and reduces harmful ammonia smells",
                "prevents respiratory diseases and heat stress",
              ]),
              "Prevents respiratory diseases and heat stress",
              ["Ventilation keeps air fresh and dry.", "Explain ventilation."],
            ),
            q1(
              "ag9c-prod-11",
              "standard",
              "Explain why a dairy parlour should be kept clean.",
              text([
                "cleanliness prevents mastitis and other infections and ensures the milk is safe and hygienic for sale",
                "prevents mastitis and keeps milk hygienic",
              ]),
              "Prevents mastitis and keeps milk hygienic",
              ["Clean parlours protect udder health and milk quality.", "Explain parlour hygiene."],
            ),
            q1(
              "ag9c-prod-12",
              "standard",
              "Give two reasons for keeping farm records on a livestock enterprise.",
              text([
                "records track breeding, production and health so the farmer can plan and improve; they also help in budgeting and selling",
                "planning and improving the enterprise; budgeting and selling",
              ]),
              "To plan and improve the enterprise and support budgeting and selling",
              ["Records support decisions and business management.", "List record benefits."],
            ),
            q1(
              "ag9c-prod-13",
              "standard",
              "Approximately how long is the gestation period of a cow?",
              mcq(
                ["About 9 months", "About 1 month", "About 2 weeks", "About 2 years"],
                0,
              ),
              "About 9 months",
              ["Cows carry young for about nine months.", "Recall gestation periods."],
            ),
            q1(
              "ag9c-prod-14",
              "standard",
              "Study the table. Which record tells a farmer when a goat is expected to kid?",
              mcq(
                ["The breeding record", "The stock record", "The health record", "The feed record"],
                0,
              ),
              "The breeding record",
              ["Service and expected birth dates are kept in the breeding record.", "Read the records table."],
              recordsTable,
            ),
            q1(
              "ag9c-prod-15",
              "standard",
              "Name two products a poultry enterprise can sell.",
              text([
                "eggs and meat (also chicks and manure)",
                "eggs and meat",
              ]),
              "Eggs and meat",
              ["Poultry give eggs, meat, chicks and manure.", "List poultry products."],
            ),
            q1(
              "ag9c-prod-16",
              "standard",
              "Why should young animals be weaned gradually rather than suddenly?",
              text([
                "gradual weaning lets the young animal's digestive system adjust to solid feed and reduces stress and growth checks",
                "to let the digestive system adjust and reduce stress",
              ]),
              "To let the digestive system adjust and reduce stress",
              ["Sudden weaning shocks young animals.", "Explain gradual weaning."],
            ),
            q1(
              "ag9c-prod-17",
              "advanced",
              "A farmer wants to start a small zero-grazing dairy unit for 3 cows. Suggest housing, feeding and record-keeping measures.",
              text([
                "a clean, ventilated kraal or parlour with bedding and drainage; napier or silage plus maize bran and a salt lick with clean water; keep breeding, health and milk production records",
                "clean kraal, napier plus concentrates, and breeding/production records",
              ]),
              "Clean kraal, balanced feed and proper records",
              ["Address housing, nutrition and management together.", "Design the unit."],
            ),
            bq({
              key: "ag9c-prod-18",
              difficulty: "advanced",
              prompt:
                "A dairy cow gives 8 litres of milk daily. Milk is sold at KSh 55 per litre. Calculate the cow's weekly income from milk.",
              answer: num(3080, "KSh"),
              finalAnswer: "KSh 3080 per week",
              steps: [
                [
                  "Daily income",
                  "8 litres × KSh 55 = KSh 440 per day.",
                  "M1",
                ],
                [
                  "Weekly income",
                  "KSh 440 × 7 = KSh 3080 per week.",
                  "A1",
                ],
              ],
              notes: ["Accept KSh 3 080 or 3080."],
            }),
            q1(
              "ag9c-prod-19",
              "advanced",
              "A farmer keeps 20 chickens in a small, dirty, overcrowded house; egg production has dropped and the birds look weak. Explain two causes and two remedies.",
              text([
                "causes: overcrowding and poor hygiene cause stress, parasites and disease; remedies: enlarge or reduce numbers, clean and disinfect regularly, and improve feed and water",
                "overcrowding and dirt cause disease; clean the house and reduce numbers",
              ]),
              "Overcrowding and poor hygiene; clean, disinfect and reduce numbers",
              ["Diagnose housing problems and prescribe fixes.", "Analyse and recommend."],
            ),
            q1(
              "ag9c-prod-20",
              "advanced",
              "Evaluate the statement: 'Keeping animals in overcrowded, dirty housing saves money.'",
              text([
                "false; overcrowding and dirt spread disease, cause stress and lower production, and cost more in treatment and losses than any savings",
                "false; disease and lost production cost more than saved",
              ]),
              "False; disease and lost production cost more than saved",
              ["Weigh short-term savings against long-term losses.", "Evaluate the claim."],
            ),
          ],
        }),
      ],
    },
  ],
};
