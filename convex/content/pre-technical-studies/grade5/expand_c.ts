import { bq, makeConcept, mcq, num, q1, table } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (same shape as the bulk `text`, variadic). */
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* KICD Grade 5 Pre-Technical Studies (Upper Primary) — expansion strand.
 * New strand: Water and Food Technology — rainwater harvesting systems,
 * wise water use, food preservation methods and safe storage.
 * Question keys are prefixed "pts5c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const harvestTable = table(
  ["Harvesting method", "Where it works best", "How it works"],
  [
    ["Roof catchment", "Homes and schools with iron-sheet roofs", "Rain flows off the roof through gutters into a tank"],
    ["Sand dam", "Dry sandy river beds in ASAL areas", "A wall traps sand and water underground"],
    ["Rock catchment", "Rocky hillsides", "A wall guides rainwater into a tank"],
    ["Earth pan", "Open land in dry areas", "A shallow dug pond collects runoff"],
  ],
  "Water harvesting methods",
);

const conserveTable = table(
  ["Water problem", "Smart solution"],
  [
    ["Tap left running", "Turn it off while brushing teeth"],
    ["Leaking tap", "Report it and get it repaired"],
    ["Long baths", "Use a bucket and take shorter showers"],
    ["Waste water", "Reuse rinse water for watering plants"],
  ],
  "Saving water at home and school",
);

const preserveTable = table(
  ["Preservation method", "Example food", "What makes it last"],
  [
    ["Sun drying", "Maize, mangoes, fish", "Water is removed so germs cannot grow"],
    ["Smoking", "Fish and meat", "Smoke and heat dry the food and add flavour"],
    ["Salting", "Meat and fish", "Salt draws out water and stops germs"],
    ["Canning", "Fruits and vegetables", "Food is sealed in a can and heated"],
    ["Refrigerating", "Milk, meat, leftovers", "Cold slows germ growth"],
  ],
  "Ways of preserving food",
);

const storeTable = table(
  ["Storage rule", "Why it matters"],
  [
    ["Keep food cool and dry", "Moisture and heat make germs grow"],
    ["Keep food off the floor", "Rats and cockroaches cannot reach it"],
    ["Label with the date", "You know how old the food is"],
    ["Seal in airtight containers", "Air and pests are kept out"],
    ["Use older food first", "Nothing is wasted or left to rot"],
  ],
  "Rules for storing preserved food",
);

/* ------------------------------------------------------------------ */
/* Strand: Water and Food Technology                                   */
/* ------------------------------------------------------------------ */

export const waterAndFoodTechnology5: StrandSeed = {
  slug: "water-and-food-technology",
  title: "Water and Food Technology",
  subStrands: [
    {
      slug: "water-harvesting-and-conservation",
      title: "Water Harvesting and Conservation",
      description:
        "Harvest rainwater using roofs, tanks, sand dams and rock catchments, and use water wisely to avoid waste.",
      concepts: [
        makeConcept({
          slug: "water-harvesting-systems",
          title: "Water harvesting systems",
          summary:
            "Describe ways of collecting and storing rainwater such as roof catchment, sand dams and rock catchments.",
          lesson: {
            objectives: [
              "Define rainwater harvesting",
              "Describe roof catchment systems and their parts",
              "Explain sand dams and rock catchments",
            ],
            explanation: [
              "Rainwater harvesting means collecting rainwater and storing it for later use. In Kenya, where rainfall can be unreliable, harvesting helps families and schools have water even in dry months.",
              "Roof catchment is the most common method. Rain falls on an iron-sheet roof, flows through gutters into pipes, and is stored in a water tank. A first-flush device throws away the first dirty rain so clean water enters the tank. Mesh screens keep mosquitoes and debris out.",
              "In dry areas of northern Kenya, sand dams are used. A wall is built across a dry river bed. When it rains, sand and water pile up behind the wall. The sand stores water underground and keeps it clean, so communities can dig wells near the dam even months after the rains. Rock catchments work similarly: a wall on a rocky hillside guides rainwater into a tank. Earth pans are shallow dug ponds that collect runoff from open land.",
              "All these systems need care. Gutters must be cleaned of leaves, tanks must be washed to kill germs, and openings must be screened. With good maintenance, harvested water can serve a family for many months.",
            ],
            keyFacts: [
              {
                title: "Rainwater harvesting",
                statement: "Collecting rainwater and storing it for later use.",
              },
              {
                title: "Roof catchment",
                statement: "Rain flows off the roof through gutters into a tank.",
              },
              {
                title: "Sand dam",
                statement: "A wall across a dry river bed that stores water in sand.",
              },
              {
                title: "First flush",
                statement: "The first dirty rain is thrown away before clean water enters the tank.",
              },
            ],
            workedExample: {
              problem:
                "A school in a dry county has an iron-sheet roof but no water in the dry season. What system should it build?",
              steps: [
                "The roof can collect rainwater.",
                "Add gutters, pipes and a tank to store the water.",
              ],
              answer: "A roof catchment system with gutters and a water tank",
            },
            commonMistakes: [
              "Thinking harvested rainwater is always clean — it must be filtered, boiled or treated",
              "Forgetting to clean gutters — leaves block the flow",
              "Believing sand dams store water only on the surface — the sand stores it underground",
            ],
            realLifeLink:
              "Many Kenyan schools and homes in dry counties such as Kitui and Turkana now use rainwater tanks and sand dams to survive the dry season.",
            diagrams: [harvestTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Rainwater harvesting",
              statement:
                "Collecting rainwater from roofs, rocks or the ground and storing it for later use.",
            },
            {
              kind: "definition",
              title: "Water tank",
              statement:
                "A container, usually plastic or concrete, that stores harvested rainwater.",
            },
            {
              kind: "definition",
              title: "Sand dam",
              statement:
                "A wall built across a dry river bed that traps sand and stores water underground.",
            },
          ],
          questions: [
            q1(
              "pts5c-wh-01",
              "foundation",
              "What is rainwater harvesting?",
              mcq(
                [
                  "Collecting and storing rainwater for later use",
                  "Pumping water from a deep well",
                  "Buying water from a vendor",
                  "Making water from air",
                ],
                0,
              ),
              "Collecting and storing rainwater for later use",
              [
                "Rainwater harvesting collects rain and stores it.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts5c-wh-02",
              "foundation",
              "In roof catchment, rainwater is collected from the —",
              mcq(["floor", "roof", "garden", "river"], 1),
              "roof",
              [
                "Rain falls on the roof and flows through gutters.",
                "Match the part to its job.",
              ],
            ),
            q1(
              "pts5c-wh-03",
              "foundation",
              "What do gutters do in a roof catchment system?",
              mcq(
                [
                  "They store the water",
                  "They carry rainwater from the roof to the pipes",
                  "They clean the water",
                  "They block the rain",
                ],
                1,
              ),
              "They carry rainwater from the roof to the pipes",
              [
                "Gutters collect water from the roof edge.",
                "Recall the role of gutters.",
              ],
            ),
            q1(
              "pts5c-wh-04",
              "foundation",
              "Where is harvested rainwater usually stored?",
              mcq(["A water tank", "A bucket under the tree", "The classroom", "A plastic bag"], 0),
              "A water tank",
              [
                "A tank stores large amounts of rainwater safely.",
                "Pick the storage container.",
              ],
            ),
            q1(
              "pts5c-wh-05",
              "foundation",
              "A sand dam is built across a —",
              mcq(["roof", "road", "dry river bed", "water tower"], 2),
              "dry river bed",
              [
                "Sand dams are built across dry river beds in arid areas.",
                "Recall where sand dams are built.",
              ],
            ),
            q1(
              "pts5c-wh-06",
              "foundation",
              "A first-flush device is used to —",
              mcq(
                [
                  "store more water",
                  "throw away the first dirty rainwater",
                  "kill mosquitoes",
                  "pump water uphill",
                ],
                1,
              ),
              "throw away the first dirty rainwater",
              [
                "The first rain washes dust off the roof, so it is discarded.",
                "Recall the purpose of first flush.",
              ],
            ),
            q1(
              "pts5c-wh-07",
              "foundation",
              "Which is a water harvesting method used in dry northern Kenya?",
              mcq(["Sand dams", "Swimming pools", "Water towers only", "Deep boreholes only"], 0),
              "Sand dams",
              [
                "Sand dams are common in ASAL areas like Turkana.",
                "Match the method to the region.",
              ],
            ),
            q1(
              "pts5c-wh-08",
              "standard",
              "Why are mesh screens fitted over tank openings and pipes?",
              text(
                "to keep mosquitoes, debris and insects out of the stored water",
                "to stop mosquitoes and dirt entering the tank",
              ),
              "To keep mosquitoes, debris and insects out of the stored water",
              [
                "Screens block insects and dirt.",
                "Explain the safety purpose.",
              ],
            ),
            q1(
              "pts5c-wh-09",
              "standard",
              "Why should a water tank be cleaned regularly?",
              text(
                "to remove germs, algae and dirt that could make the water unsafe",
                "to kill germs and stop algae growing inside",
              ),
              "To remove germs, algae and dirt that could make the water unsafe",
              [
                "Dirty tanks breed germs and algae.",
                "Link cleaning to water safety.",
              ],
            ),
            q1(
              "pts5c-wh-10",
              "standard",
              "State two advantages of harvesting rainwater.",
              text(
                "it provides water in dry months; it is free and reduces reliance on bought water",
                "water is available in dry season and costs nothing",
              ),
              "Water is available in dry months and it is free",
              [
                "Give any two correct advantages.",
                "Recall the benefits of harvesting.",
              ],
            ),
            q1(
              "pts5c-wh-11",
              "standard",
              "What happens if leaves and dirt block the gutters of a roof catchment?",
              text(
                "rainwater cannot flow into the tank and the system stores less water",
                "the gutters overflow and little water reaches the tank",
              ),
              "Rainwater cannot flow into the tank, so less water is stored",
              [
                "Blocked gutters stop the flow of rainwater.",
                "Reason about the effect of blockage.",
              ],
            ),
            q1(
              "pts5c-wh-12",
              "standard",
              "How does a sand dam keep water available long after the rains?",
              text(
                "the sand behind the wall stores water underground and releases it slowly",
                "sand acts like a sponge holding water underground",
              ),
              "The sand stores water underground and releases it slowly",
              [
                "Sand holds water like a sponge.",
                "Explain the storage mechanism.",
              ],
            ),
            q1(
              "pts5c-wh-13",
              "standard",
              "Study the table. Which harvesting method is best for a rocky hillside?",
              mcq(["Roof catchment", "Rock catchment", "Earth pan", "Water tower"], 1),
              "Rock catchment",
              [
                "Rock catchments collect rain running off rocks into a tank.",
                "Read the table and match features.",
              ],
              harvestTable,
            ),
            q1(
              "pts5c-wh-14",
              "standard",
              "Compare roof catchment and sand dams. Give one advantage of each.",
              text(
                "roof catchment is easy for a house with an iron-sheet roof; sand dams serve many people in dry river areas",
                "roof catchment suits homes with roofs; sand dams serve whole communities in ASAL",
              ),
              "Roof catchment suits homes with roofs; sand dams serve whole communities in ASAL",
              [
                "State one advantage of each system.",
                "Compare the two methods.",
              ],
            ),
            bq({
              key: "pts5c-wh-15",
              difficulty: "standard",
              prompt:
                "Describe the steps for setting up a roof catchment system for rainwater.",
              answer: text(
                "fit gutters on the roof edge; connect pipes to a tank; add a first-flush device and screens",
                "gutters, pipes to tank, first-flush and mesh screens",
              ),
              finalAnswer:
                "Gutters on the roof, pipes to a tank, first-flush device and screens",
              steps: [
                [
                  "Fit gutters along the roof edge to collect rain",
                  "Gutters gather rainwater from the roof.",
                  "M1",
                ],
                [
                  "Connect pipes to a storage tank with a first-flush device and screens",
                  "Pipes carry water to the tank; first flush and screens keep it clean.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any correct ordered description of the parts.",
              ],
            }),
            q1(
              "pts5c-wh-16",
              "advanced",
              "Why is the first-flush device important in a roof catchment system?",
              text(
                "the first rain washes dust, bird droppings and germs off the roof, so discarding it keeps the stored water cleaner",
                "it removes dirty water and debris before clean rain enters the tank",
              ),
              "It discards dirty first rain so cleaner water enters the tank",
              [
                "Reason about water quality.",
                "Explain the purpose of the device.",
              ],
            ),
            q1(
              "pts5c-wh-17",
              "advanced",
              "A school in an arid county has no piped water and the dry season lasts five months. Recommend two water harvesting options and explain why each suits the school.",
              text(
                "a roof catchment tank because the school has a large iron-sheet roof; a sand dam or rock catchment because the area is dry and rocky",
                "roof catchment for the roof; sand dam or rock catchment for dry land",
              ),
              "Roof catchment with a tank and a sand dam or rock catchment",
              [
                "Choose systems that match local features.",
                "Reason about what the area offers.",
              ],
            ),
            bq({
              key: "pts5c-wh-18",
              difficulty: "advanced",
              prompt:
                "A village in Turkana builds a sand dam across a dry river. Explain two ways this benefits the community.",
              answer: text(
                "water is stored underground for use in dry months; the sand filters the water so it is cleaner",
                "water stays available after rains and the sand keeps it clean",
              ),
              finalAnswer:
                "Water stays available in dry months and the sand keeps it clean",
              steps: [
                [
                  "Explain one benefit",
                  "Water is stored and available even after rains stop.",
                  "M1",
                ],
                [
                  "Explain a second benefit",
                  "Sand filters the water, making it cleaner; also reduces walking for water.",
                  "A1",
                ],
              ],
              notes: [
                "Accept reduced distance to water as a valid second benefit.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "using-water-wisely",
          title: "Using water wisely",
          summary:
            "Conserve water at home and school by fixing leaks, turning off taps and reusing water safely.",
          lesson: {
            objectives: [
              "Explain why water must be used carefully",
              "List ways to save water at home and school",
              "Describe safe reuse of water",
            ],
            explanation: [
              "Clean water is precious. Many Kenyan families walk long distances to fetch water, and droughts make clean water even harder to get. Wasting water means other people and animals may go without.",
              "The easiest ways to save water are simple habits: turn off taps tightly, do not leave taps running while brushing teeth, take short showers instead of long baths, and report leaking taps so they can be repaired. A dripping tap can waste litres of water every day.",
              "Water can also be reused carefully. Rinse water from washing vegetables can water plants. At school, broken taps and running standpipes must be reported immediately. Water used for washing should not be thrown into rivers because it carries dirt and germs that pollute the water for everyone downstream.",
              "Keeping water safe matters too. Water for drinking should be boiled or treated. Never urinate or throw waste near water sources, because that spreads diseases such as cholera and bilharzia.",
            ],
            keyFacts: [
              {
                title: "Water conservation",
                statement: "Using water carefully so none is wasted.",
              },
              {
                title: "Leaks",
                statement: "A dripping tap can waste many litres every day.",
              },
              {
                title: "Reusing water",
                statement: "Rinse water can water plants, but dirty water must not enter rivers.",
              },
              {
                title: "Safe water",
                statement: "Drinking water should be boiled or treated.",
              },
            ],
            workedExample: {
              problem:
                "A tap at school drips all day. What should the pupils do, and why does it matter?",
              steps: [
                "Report the leak to the teacher or caretaker.",
                "A small drip wastes many litres over time.",
              ],
              answer: "Report it for repair — leaks waste water",
            },
            commonMistakes: [
              "Leaving taps running while doing other things",
              "Throwing dirty washing water into rivers",
              "Thinking a small drip does not matter — it adds up daily",
            ],
            realLifeLink:
              "In many Kenyan towns, water rationing is common during dry months, so saving water at home directly helps the family cope.",
            diagrams: [conserveTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Water conservation",
              statement:
                "Using water carefully and avoiding waste so it lasts longer.",
            },
            {
              kind: "definition",
              title: "Grey water",
              statement:
                "Used water from washing that can be reused for plants or cleaning.",
            },
          ],
          questions: [
            q1(
              "pts5c-wc-01",
              "foundation",
              "What does conserving water mean?",
              mcq(
                [
                  "Using water carefully so none is wasted",
                  "Storing water in tanks",
                  "Drinking more water",
                  "Building dams",
                ],
                0,
              ),
              "Using water carefully so none is wasted",
              [
                "Conservation means not wasting water.",
                "Recall the definition.",
              ],
            ),
            q1(
              "pts5c-wc-02",
              "foundation",
              "Which habit saves water?",
              mcq(
                [
                  "Leaving the tap running while brushing",
                  "Turning off the tap tightly",
                  "Taking very long baths daily",
                  "Washing cars with a hose all day",
                ],
                1,
              ),
              "Turning off the tap tightly",
              [
                "Tight taps do not drip or waste water.",
                "Pick the water-saving habit.",
              ],
            ),
            q1(
              "pts5c-wc-03",
              "foundation",
              "A leaking tap should be —",
              mcq(["ignored", "reported for repair", "covered with a cloth", "used more"], 1),
              "reported for repair",
              [
                "Leaks waste water and must be fixed.",
                "Choose the correct action.",
              ],
            ),
            q1(
              "pts5c-wc-04",
              "foundation",
              "Rinse water from washing vegetables can be reused to —",
              mcq(["drink", "water plants", "wash dishes again", "fill the bath"], 1),
              "water plants",
              [
                "Plant water does not need to be clean drinking water.",
                "Match the reuse to its purpose.",
              ],
            ),
            q1(
              "pts5c-wc-05",
              "foundation",
              "Why should we not throw dirty water into rivers?",
              mcq(
                [
                  "It makes the river look dirty only",
                  "It pollutes the water and spreads diseases",
                  "Fish like dirty water",
                  "It has no effect",
                ],
                1,
              ),
              "It pollutes the water and spreads diseases",
              [
                "Dirty water carries germs downstream.",
                "Link pollution to health.",
              ],
            ),
            q1(
              "pts5c-wc-06",
              "foundation",
              "Water for drinking should be —",
              mcq(["colourful", "boiled or treated", "warm only", "mixed with soap"], 1),
              "boiled or treated",
              [
                "Boiling or treating kills germs in water.",
                "Recall the safe water rule.",
              ],
            ),
            q1(
              "pts5c-wc-07",
              "foundation",
              "Taking a bucket bath instead of a long shower helps because it —",
              mcq(
                [
                  "uses less water",
                  "is more fashionable",
                  "makes the bathroom warmer",
                  "uses more soap",
                ],
                0,
              ),
              "uses less water",
              [
                "A bucket uses a measured amount of water.",
                "Reason about the saving.",
              ],
            ),
            q1(
              "pts5c-wc-08",
              "standard",
              "A tap drips 1 litre of water every hour. How much water is wasted in one day?",
              num(24, "litres"),
              "24 litres — 1 litre per hour for 24 hours",
              [
                "Multiply 1 litre by 24 hours.",
                "Calculate the daily waste.",
              ],
            ),
            q1(
              "pts5c-wc-09",
              "standard",
              "State two ways to save water while washing dishes at home.",
              text(
                "use a basin of water instead of running tap; reuse rinse water for plants",
                "do not run the tap and reuse the water",
              ),
              "Use a basin instead of running water and reuse rinse water",
              [
                "Give any two correct methods.",
                "Apply conservation ideas to dishwashing.",
              ],
            ),
            q1(
              "pts5c-wc-10",
              "standard",
              "Study the table. Why is it important to report a leaking tap at school?",
              text(
                "a leak wastes water every day and the water could be used elsewhere",
                "leaks waste water which is scarce",
              ),
              "A leak wastes water every day that could be used elsewhere",
              [
                "Wasted water cannot be recovered.",
                "Reason from the table about consequences.",
              ],
              conserveTable,
            ),
            q1(
              "pts5c-wc-11",
              "standard",
              "What is grey water? Give one safe use for it.",
              text(
                "used water from washing that can water plants or clean floors",
                "waste water from washing reused for plants",
              ),
              "Used washing water reused for plants or cleaning",
              [
                "Grey water is reused safely, not for drinking.",
                "Define and give an example.",
              ],
            ),
            q1(
              "pts5c-wc-12",
              "standard",
              "Why is it dangerous to bathe or wash near a river used for drinking water?",
              text(
                "soap and dirt enter the water and spread germs to people downstream",
                "it pollutes the drinking water",
              ),
              "Soap and dirt pollute the drinking water and spread germs",
              [
                "Think about what happens to water downstream.",
                "Reason about contamination.",
              ],
            ),
            q1(
              "pts5c-wc-13",
              "standard",
              "List three ways a school can reduce water waste.",
              text(
                "repair leaking taps; turn off taps after use; use buckets instead of running water",
                "fix leaks, close taps, avoid running water",
              ),
              "Repair leaks, turn off taps, and avoid leaving water running",
              [
                "Give any three correct measures.",
                "Apply conservation at school level.",
              ],
            ),
            bq({
              key: "pts5c-wc-14",
              difficulty: "standard",
              prompt:
                "A family's water bill is very high and the taps often drip. Suggest three measures to reduce water use and cost.",
              answer: text(
                "repair dripping taps; turn off taps when not in use; reuse rinse water and take shorter baths",
                "fix leaks, close taps, reuse water",
              ),
              finalAnswer:
                "Fix leaks, turn off taps, and reuse water",
              steps: [
                [
                  "Suggest one measure",
                  "Repair leaking taps or report them.",
                  "M1",
                ],
                [
                  "Suggest two more measures",
                  "Close taps when not in use; reuse rinse water; shorter baths.",
                  "A1",
                ],
              ],
              notes: [
                "Award 1 mark for the leak repair and 1 mark for any two other measures.",
              ],
            }),
            q1(
              "pts5c-wc-15",
              "standard",
              "Why do many Kenyan families walk long distances to fetch water?",
              text(
                "clean water sources are far away and scarce, especially in dry areas",
                "water sources are distant and limited",
              ),
              "Clean water sources are far away and scarce",
              [
                "Scarcity makes water a valuable resource.",
                "Link distance to scarcity.",
              ],
            ),
            q1(
              "pts5c-wc-16",
              "advanced",
              "A school notices its water use is very high. Analyse three possible causes and suggest a solution for each.",
              text(
                "leaking taps — repair them; taps left running — educate pupils to close them; water used for cleaning wastefully — use buckets and reuse rinse water",
                "leaks, running taps and wasteful cleaning; repair, educate and reuse",
              ),
              "Leaks, running taps and wasteful use — repair, educate and reuse",
              [
                "Identify causes and matching solutions.",
                "Analyse the situation and propose fixes.",
              ],
            ),
            q1(
              "pts5c-wc-17",
              "advanced",
              "Explain why protecting rivers and wells is part of saving water.",
              text(
                "if sources are polluted with waste and germs, the water becomes unsafe even if there is plenty of it",
                "pollution makes available water unsafe to drink",
              ),
              "Pollution makes available water unsafe to drink",
              [
                "Quantity is not enough — quality matters too.",
                "Connect protection to safety.",
              ],
            ),
            bq({
              key: "pts5c-wc-18",
              difficulty: "advanced",
              prompt:
                "During a drought, a village must share limited water. Describe two fair ways the community can manage its water supply.",
              answer: text(
                "set a rationing timetable for collection; repair all leaks and ban wasteful uses like long baths",
                "ration water and stop all leaks and waste",
              ),
              finalAnswer:
                "Ration water fairly and stop all leaks and waste",
              steps: [
                [
                  "Describe one fair management way",
                  "Rationing timetable or equal sharing rules.",
                  "M1",
                ],
                [
                  "Describe a second way",
                  "Repair leaks and stop wasteful uses.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any sensible conservation or rationing measure.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "food-preservation-technology",
      title: "Food Preservation Technology",
      description:
        "Preserve food by drying, smoking, salting, canning and refrigerating so it lasts longer and waste is reduced.",
      concepts: [
        makeConcept({
          slug: "methods-of-preserving-food",
          title: "Methods of preserving food",
          summary:
            "Explain why food is preserved and describe methods such as sun drying, smoking, salting, canning and refrigeration.",
          lesson: {
            objectives: [
              "Explain why food spoils and why it is preserved",
              "Describe sun drying, smoking, salting, canning and refrigeration",
              "Choose a suitable method for a given food",
            ],
            explanation: [
              "Food spoils because germs such as bacteria and mould grow on it, especially when it is warm and wet. Spoiled food smells bad, changes colour and can cause sickness. Preserving food stops or slows germ growth so food lasts longer.",
              "Sun drying removes water from food. Maize, mangoes and fish are spread in the sun until dry. Smoke from a fire also dries fish and meat and gives them flavour. Salting draws water out of meat and fish, making it hard for germs to grow.",
              "Canning seals food in a clean tin or jar and heats it to kill germs. The sealed can keeps new germs out, so canned food can last for years. Refrigeration uses cold to slow germ growth, which is why milk, meat and leftovers are kept in a fridge. Freezing is an even colder version of refrigeration.",
              "Each method suits different foods and situations. Drying and salting are cheap and need no electricity, so they are common in rural Kenya. Canning and refrigeration need equipment and cost more, so they are used in towns and cities.",
            ],
            keyFacts: [
              {
                title: "Food spoilage",
                statement: "Germs grow on warm, wet food and make it rot.",
              },
              {
                title: "Sun drying",
                statement: "Removing water in the sun so germs cannot grow.",
              },
              {
                title: "Salting",
                statement: "Salt draws out water and stops germs multiplying.",
              },
              {
                title: "Canning",
                statement: "Sealing and heating food in a tin so it lasts for years.",
              },
            ],
            workedExample: {
              problem:
                "A fisherman catches more fish than his family can eat. Which two cheap preservation methods can he use?",
              steps: [
                "Fish spoils quickly, so it must be dried or salted.",
                "Sun drying and smoking need little money.",
              ],
              answer: "Sun drying or smoking (or salting) the fish",
            },
            commonMistakes: [
              "Thinking refrigeration keeps food forever — it only slows spoilage",
              "Believing all preserved food is safe — it must still be stored properly",
              "Choosing a method that does not suit the food or the budget",
            ],
            realLifeLink:
              "Kenyan markets sell dried mangoes, smoked fish (omena), salted meat and canned foods, and many families sun-dry maize and vegetables after harvest.",
            diagrams: [preserveTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Food preservation",
              statement:
                "Treating food so germs cannot grow and it lasts longer.",
            },
            {
              kind: "definition",
              title: "Sun drying",
              statement:
                "Preserving food by removing its water in the sun.",
            },
            {
              kind: "definition",
              title: "Canning",
              statement:
                "Sealing food in a container and heating it to kill germs.",
            },
          ],
          questions: [
            q1(
              "pts5c-fp-01",
              "foundation",
              "Why do we preserve food?",
              mcq(
                [
                  "To make it taste better only",
                  "To make it last longer without spoiling",
                  "To make it heavier",
                  "To change its colour",
                ],
                1,
              ),
              "To make it last longer without spoiling",
              [
                "Preservation stops germs so food stays edible.",
                "Recall the purpose.",
              ],
            ),
            q1(
              "pts5c-fp-02",
              "foundation",
              "Food spoils mainly because of —",
              mcq(["sunlight only", "germs like bacteria and mould", "colour", "smell"], 1),
              "germs like bacteria and mould",
              [
                "Germs grow on food and make it rot.",
                "Identify the cause of spoilage.",
              ],
            ),
            q1(
              "pts5c-fp-03",
              "foundation",
              "Sun drying preserves food by —",
              mcq(
                ["adding salt",
                "removing water in the sun",
                "putting it in a fridge",
                "smoking it over fire",
                ],
                1,
              ),
              "removing water in the sun",
              [
                "Drying removes the water germs need.",
                "Recall the method.",
              ],
            ),
            q1(
              "pts5c-fp-04",
              "foundation",
              "Which food is commonly sun-dried in Kenya?",
              mcq(["Fresh milk", "Maize", "Ice cream", "Fresh bread"], 1),
              "Maize",
              [
                "Maize is dried after harvest for storage.",
                "Match food to method.",
              ],
            ),
            q1(
              "pts5c-fp-05",
              "foundation",
              "Smoking fish preserves it because smoke —",
              mcq(
                [
                  "makes it bigger",
                  "dries it and adds chemicals that stop germs",
                  "cools it down",
                  "turns it sweet",
                ],
                1,
              ),
              "dries it and adds chemicals that stop germs",
              [
                "Smoke dries food and contains germ-killing compounds.",
                "Reason about how smoking works.",
              ],
            ),
            q1(
              "pts5c-fp-06",
              "foundation",
              "Salting meat helps preserve it by —",
              mcq(
                [
                  "adding flavour only",
                  "drawing out water so germs cannot grow",
                  "freezing it",
                  "boiling it",
                ],
                1,
              ),
              "drawing out water so germs cannot grow",
              [
                "Salt removes water that germs need.",
                "Recall the action of salt.",
              ],
            ),
            q1(
              "pts5c-fp-07",
              "foundation",
              "In canning, food is preserved by —",
              mcq(
                [
                  "freezing it solid",
                  "sealing it in a can and heating it",
                  "drying it in the sun",
                  "adding lots of sugar only",
                ],
                1,
              ),
              "sealing it in a can and heating it",
              [
                "Heat kills germs and the seal keeps new ones out.",
                "Recall the canning process.",
              ],
            ),
            q1(
              "pts5c-fp-08",
              "standard",
              "Why is refrigeration not the only way to preserve food?",
              text(
                "many families have no fridge or electricity, so drying, salting and smoking work without power",
                "drying, smoking and salting need no electricity",
              ),
              "Drying, smoking and salting need no electricity or fridge",
              [
                "Match methods to available resources.",
                "Reason about accessibility.",
              ],
            ),
            q1(
              "pts5c-fp-09",
              "standard",
              "A family wants to keep tomatoes for three months but has no fridge. Suggest a suitable method and explain why.",
              text(
                "sun drying or making tomato paste/sauce because drying removes water and stops spoilage",
                "dry the tomatoes or preserve them as sauce",
              ),
              "Sun drying or preserving as sauce — no electricity needed",
              [
                "Choose a method that needs no power.",
                "Apply knowledge to a scenario.",
              ],
            ),
            q1(
              "pts5c-fp-10",
              "standard",
              "Study the table. Which method would suit fresh milk best?",
              mcq(["Sun drying", "Refrigerating", "Salting", "Smoking"], 1),
              "Refrigerating",
              [
                "Cold keeps milk fresh; drying or salting would ruin it.",
                "Match method to food type.",
              ],
              preserveTable,
            ),
            q1(
              "pts5c-fp-11",
              "standard",
              "State two advantages of sun drying food.",
              text(
                "it is cheap and needs no electricity; dried food is light and keeps for a long time",
                "cheap, no power needed and food lasts long",
              ),
              "It is cheap, needs no electricity, and the food keeps for a long time",
              [
                "Give any two correct advantages.",
                "Recall benefits of drying.",
              ],
            ),
            q1(
              "pts5c-fp-12",
              "standard",
              "Why must food be dried in clean conditions?",
              text(
                "dust, flies and germs on dirty food or mats can contaminate it even after drying",
                "germs and dirt would spoil or contaminate the dried food",
              ),
              "Germs and dirt would contaminate the dried food",
              [
                "Hygiene matters at every step.",
                "Reason about cleanliness.",
              ],
            ),
            q1(
              "pts5c-fp-13",
              "standard",
              "Compare smoking and sun drying fish. Give one difference.",
              text(
                "smoking uses smoke over a fire which adds flavour; sun drying uses only sunlight",
                "smoking adds flavour from smoke; drying uses only the sun",
              ),
              "Smoking adds flavour from smoke; sun drying uses only sunlight",
              [
                "State one correct difference.",
                "Compare the two methods.",
              ],
            ),
            bq({
              key: "pts5c-fp-14",
              difficulty: "standard",
              prompt:
                "A farmer has a large harvest of mangoes that will rot before he can sell them. Describe two ways he can preserve them.",
              answer: text(
                "sun dry them into dried mangoes; make them into juice or jam that is sealed in bottles",
                "dry the mangoes or preserve them as juice or jam",
              ),
              finalAnswer:
                "Sun drying or processing into juice/jam",
              steps: [
                [
                  "Suggest one preservation method",
                  "Sun drying or making juice/jam/sauce.",
                  "M1",
                ],
                [
                  "Suggest a second method",
                  "Any other correct method such as freezing or canning.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any two suitable methods for mangoes.",
              ],
            }),
            q1(
              "pts5c-fp-15",
              "standard",
              "What is fermentation? Give one example of a fermented food.",
              text(
                "a process where germs break down food to change its taste and preserve it; examples include yoghurt, sour porridge or traditional brews",
                "germs change food to preserve it; yoghurt or sour milk",
              ),
              "Germs break down food to preserve it — e.g. yoghurt",
              [
                "Fermentation uses beneficial germs.",
                "Define and give an example.",
              ],
            ),
            q1(
              "pts5c-fp-16",
              "advanced",
              "Explain why dried food must be stored in airtight containers after drying.",
              text(
                "if air and moisture get in, germs can grow again and the dried food will spoil or attract pests",
                "air and moisture would let germs grow again and attract pests",
              ),
              "Air and moisture would let germs grow again and attract pests",
              [
                "Dried food is dry only until it absorbs moisture.",
                "Reason about storage needs.",
              ],
            ),
            q1(
              "pts5c-fp-17",
              "advanced",
              "A school wants to preserve vegetables through the long holidays without electricity. Which method is best and why?",
              text(
                "sun drying or pickling/salting because they need no electricity and vegetables can be dried or salted",
                "sun drying or salting since no power is needed",
              ),
              "Sun drying or salting — no electricity needed",
              [
                "Eliminate methods needing power.",
                "Choose based on constraints.",
              ],
            ),
            bq({
              key: "pts5c-fp-18",
              difficulty: "advanced",
              prompt:
                "Compare canning and refrigeration as food preservation methods. State one advantage and one disadvantage of each.",
              answer: text(
                "canning: lasts for years without power once sealed, but needs special equipment; refrigeration: keeps fresh taste, but needs electricity and only slows spoilage",
                "canning lasts long without power but needs equipment; refrigeration keeps taste but needs electricity",
              ),
              finalAnswer:
                "Canning lasts long without power but needs equipment; refrigeration needs electricity",
              steps: [
                [
                  "Give one advantage and disadvantage of canning",
                  "Lasts years without power; needs special equipment.",
                  "M1",
                ],
                [
                  "Give one advantage and disadvantage of refrigeration",
                  "Keeps fresh taste; needs electricity and only slows spoilage.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any correct advantage/disadvantage pair for each method.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "storing-preserved-food",
          title: "Storing preserved food",
          summary:
            "Store preserved food in cool, dry, clean places using airtight containers, labels and good stock rotation.",
          lesson: {
            objectives: [
              "State the conditions needed for safe food storage",
              "Describe the use of labels and airtight containers",
              "Explain how to spot spoiled food",
            ],
            explanation: [
              "Even preserved food must be stored properly or it will spoil. The main enemies of stored food are moisture, heat, air, light and pests such as rats, cockroaches and weevils.",
              "Food should be kept in a cool, dry, clean place, off the floor and away from walls where pests crawl. Airtight containers or sealed bags keep air, moisture and insects out. In Kenya, hermetic bags such as PICS bags are used to store dry maize safely for many months without chemicals.",
              "Labelling is important. Write the name of the food and the date it was preserved or bought on the container. This helps you know how old the food is. Use the oldest food first — this is called first-in-first-out, or FIFO — so nothing is left to rot.",
              "Before cooking, always check the food. Throw away anything that smells bad, has mould, looks discoloured or has holes chewed by pests. Never taste food that looks or smells suspicious, because spoiled food can cause serious sickness such as food poisoning.",
            ],
            keyFacts: [
              {
                title: "Storage conditions",
                statement: "Keep food cool, dry, clean and off the floor.",
              },
              {
                title: "Hermetic bags",
                statement: "Sealed bags like PICS bags keep air and pests out of stored maize.",
              },
              {
                title: "FIFO",
                statement: "Use the oldest food first so nothing spoils.",
              },
              {
                title: "Spoiled food",
                statement: "Bad smell, mould or holes mean the food must be thrown away.",
              },
            ],
            workedExample: {
              problem:
                "A shopkeeper stores tins of food on the floor of a hot storeroom. What is wrong and how should it be fixed?",
              steps: [
                "Heat and floor contact spoil food and attract pests.",
                "Move food to shelves in a cool, dry place.",
              ],
              answer: "Move food to a cool, dry, clean shelf off the floor",
            },
            commonMistakes: [
              "Storing food on the floor where rats can reach it",
              "Leaving containers open so air and pests get in",
              "Ignoring dates and eating very old food",
            ],
            realLifeLink:
              "Kenyan farmers store harvested maize in hermetic bags to protect it from weevils without using pesticides, and shops label tins with dates so customers know they are fresh.",
            diagrams: [storeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Hermetic storage",
              statement:
                "Keeping food in fully sealed containers so air and pests cannot enter.",
            },
            {
              kind: "definition",
              title: "FIFO",
              statement:
                "First-in-first-out — use the oldest stored food before the newer food.",
            },
            {
              kind: "definition",
              title: "Food spoilage signs",
              statement:
                "Bad smell, mould, odd colour or holes from pests mean food is unsafe.",
            },
          ],
          questions: [
            q1(
              "pts5c-fs-01",
              "foundation",
              "Preserved food should be stored in a place that is —",
              mcq(["hot and damp", "cool and dry", "dark and wet", "open to rain"], 1),
              "cool and dry",
              [
                "Heat and moisture make germs grow.",
                "Recall the storage rule.",
              ],
            ),
            q1(
              "pts5c-fs-02",
              "foundation",
              "Why should food be kept off the floor in a storeroom?",
              mcq(
                ["to look tidy only",
                "to stop rats, cockroaches and dirt reaching it",
                "to save shelf space",
                "to make it colder",
                ],
                1,
              ),
              "to stop rats, cockroaches and dirt reaching it",
              [
                "Pests live on floors and crawl up.",
                "Reason about pest access.",
              ],
            ),
            q1(
              "pts5c-fs-03",
              "foundation",
              "Labelling a food container with the date helps because it —",
              mcq(
                ["makes the food taste better",
                "shows how old the food is",
                "keeps the container closed",
                "adds weight to the container",
                ],
                1,
              ),
              "shows how old the food is",
              [
                "Dates tell you when food was stored.",
                "Recall the purpose of labels.",
              ],
            ),
            q1(
              "pts5c-fs-04",
              "foundation",
              "Airtight containers help preserve food by —",
              mcq(
                [
                  "making food colder",
                  "keeping air, moisture and insects out",
                  "adding flavour",
                  "making food heavier",
                ],
                1,
              ),
              "keeping air, moisture and insects out",
              [
                "Sealing stops the enemies of stored food.",
                "Recall the benefit of sealing.",
              ],
            ),
            q1(
              "pts5c-fs-05",
              "foundation",
              "PICS bags are used to store —",
              mcq(["milk", "dry maize and pulses", "fresh fish", "ice cream"], 1),
              "dry maize and pulses",
              [
                "Hermetic bags protect dry grains from weevils.",
                "Match the bag to its use.",
              ],
            ),
            q1(
              "pts5c-fs-06",
              "foundation",
              "Which sign means stored food has spoiled?",
              mcq(["A clean label", "A bad smell or mould", "A tight lid", "A cool container"], 1),
              "A bad smell or mould",
              [
                "Smell and mould show germs have grown.",
                "Identify the warning sign.",
              ],
            ),
            q1(
              "pts5c-fs-07",
              "foundation",
              "FIFO means —",
              mcq(
                [
                  "freeze food immediately",
                  "use the oldest food first",
                  "label all food at once",
                  "store food near the door",
                ],
                1,
              ),
              "use the oldest food first",
              [
                "FIFO prevents old food from spoiling unused.",
                "Recall the meaning of FIFO.",
              ],
            ),
            q1(
              "pts5c-fs-08",
              "standard",
              "Study the table. List three conditions needed for safe food storage.",
              text(
                "cool, dry and clean; also off the floor and sealed",
                "cool, dry, clean and pest-free",
              ),
              "Cool, dry, clean and away from pests",
              [
                "Give any three correct conditions.",
                "Read the table and list rules.",
              ],
              storeTable,
            ),
            q1(
              "pts5c-fs-09",
              "standard",
              "Why do hermetic bags such as PICS bags protect stored maize?",
              text(
                "they seal out air and insects like weevils so the grain stays dry and safe",
                "they keep air and pests out so weevils cannot attack the grain",
              ),
              "They seal out air and insects so weevils cannot attack the grain",
              [
                "Hermetic means fully airtight.",
                "Explain the protection.",
              ],
            ),
            q1(
              "pts5c-fs-10",
              "standard",
              "A tin of food has a bulging lid and a strange smell. What should you do?",
              text(
                "do not eat it and throw it away because it is spoiled and unsafe",
                "throw it away — bulging and bad smell mean spoilage",
              ),
              "Throw it away — it is spoiled and unsafe",
              [
                "Never risk eating suspicious food.",
                "Apply spoilage signs.",
              ],
            ),
            q1(
              "pts5c-fs-11",
              "standard",
              "Explain why food should be used oldest-first in a store.",
              text(
                "older food spoils sooner, so using it first prevents waste and keeps the store safe",
                "old food spoils first; using it first avoids waste",
              ),
              "Older food spoils sooner, so using it first prevents waste",
              [
                "FIFO reduces waste and spoilage.",
                "Reason about stock order.",
              ],
            ),
            q1(
              "pts5c-fs-12",
              "standard",
              "Name two pests that can spoil stored food and one way to keep them away.",
              text(
                "rats and cockroaches or weevils; keep food sealed and off the floor",
                "weevils and rats; store in airtight containers",
              ),
              "Rats, cockroaches or weevils — kept away by sealing and clean storage",
              [
                "Name pests and a matching control.",
                "Apply pest knowledge.",
              ],
            ),
            q1(
              "pts5c-fs-13",
              "standard",
              "Why is a cool storeroom better than a hot one for keeping dried food?",
              text(
                "heat speeds up germ growth and can make containers sweat, adding moisture",
                "heat makes germs grow faster and can cause condensation",
              ),
              "Heat speeds up germ growth and can add moisture",
              [
                "Cool slows spoilage; heat and moisture speed it.",
                "Reason about temperature effects.",
              ],
            ),
            bq({
              key: "pts5c-fs-14",
              difficulty: "standard",
              prompt:
                "Describe three steps for safely storing a bag of dried maize after harvest.",
              answer: text(
                "dry it fully in the sun; pack it into a clean airtight or hermetic bag; store it cool, dry and off the floor with a date label",
                "dry fully, seal in airtight bag, store cool and dry with label",
              ),
              finalAnswer:
                "Dry fully, seal airtight, store cool/dry/off floor with label",
              steps: [
                [
                  "Dry the maize fully before storage",
                  "Incomplete drying leaves moisture for germs.",
                  "M1",
                ],
                [
                  "Pack in an airtight container and store cool, dry, off the floor",
                  "Sealed, cool, dry storage keeps pests and germs out.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any three correct steps in the right order.",
              ],
            }),
            q1(
              "pts5c-fs-15",
              "standard",
              "A packet of dried beans has tiny holes and you see small insects inside. What does this tell you?",
              text(
                "the beans are infested with pests and must be thrown away or treated",
                "they are spoiled by weevils and are unsafe to eat",
              ),
              "The beans are infested with pests and are unsafe",
              [
                "Holes and insects show pest damage.",
                "Interpret the evidence.",
              ],
            ),
            q1(
              "pts5c-fs-16",
              "advanced",
              "A shop stores tins and packets in a hot, cramped room near an open drain. Analyse three risks and suggest improvements.",
              text(
                "heat speeds spoilage; the drain attracts pests and contaminates food; cramped storage damages containers — move food to a cool dry room on shelves away from the drain",
                "heat, pests from the drain and damaged containers; store cool, dry and clean on shelves",
              ),
              "Heat, pests and damaged containers — move to cool, dry, clean shelves",
              [
                "Identify risks and propose fixes.",
                "Analyse the storage situation.",
              ],
            ),
            q1(
              "pts5c-fs-17",
              "advanced",
              "Compare storing dried maize in a hermetic bag and in an open sack. Which is better and why?",
              text(
                "the hermetic bag is better because it keeps air and weevils out; an open sack lets pests and moisture in",
                "hermetic bag is better — it seals out air and pests",
              ),
              "Hermetic bag — it keeps air, moisture and pests out",
              [
                "Evaluate both methods.",
                "Compare storage options.",
              ],
            ),
            bq({
              key: "pts5c-fs-18",
              difficulty: "advanced",
              prompt:
                "A family wants to store a large harvest of maize for eight months. Design a storage plan including container, location and rotation.",
              answer: text(
                "dry maize fully; pack in hermetic bags or airtight containers; keep in a cool dry pest-free store off the floor; label with dates and use oldest first",
                "dry, seal hermetically, store cool and dry, label and use FIFO",
              ),
              finalAnswer:
                "Dry fully, seal in hermetic bags, store cool/dry/pest-free, use FIFO",
              steps: [
                [
                  "Describe preparation and container",
                  "Dry fully and pack in hermetic or airtight bags.",
                  "M1",
                ],
                [
                  "Describe location and rotation",
                  "Cool, dry, pest-free store off the floor; label dates and use oldest first.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for correct preparation, storage conditions and rotation.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
