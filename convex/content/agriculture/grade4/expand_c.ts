import { bq, flow, mcq, q1, table, text, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 Agriculture (Upper Primary) — third expansion strand.
 * Covers new topics: marketing of farm produce, value addition and
 * processing of farm products, kitchen gardening, and weather and
 * climate in farming.
 * Question keys are prefixed "ag4c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const marketTable = table(
  ["Place of sale", "Type of market", "What happens there"],
  [
    ["Village market", "Local/retail", "Farmers sell small amounts to neighbours"],
    ["Town market", "Wholesale and retail", "Large amounts sold to traders and buyers"],
    ["Big city (e.g. Nairobi)", "Wholesale", "Produce is transported far for resale"],
  ],
  "Places where farmers sell produce",
);

const marketingFlow = flow(
  "Steps in marketing farm produce",
  [
    ["Harvest", "Crops are harvested when they are ready."],
    ["Grade and pack", "Good produce is sorted and packed for sale."],
    ["Transport", "Produce is carried to the market safely."],
    ["Sell", "The produce is sold at a fair price."],
    ["Record sale", "The farmer notes money received and costs."],
  ],
  { caption: "Good marketing means getting produce to buyers safely and fairly." },
);

const processTable = table(
  ["Farm product", "How it is processed", "Finished product"],
  [
    ["Maize", "Dried, shelled and milled", "Maize flour"],
    ["Beans", "Dried in the sun", "Dry beans for storage and sale"],
    ["Milk", "Churned and heated", "Butter or ghee"],
    ["Vegetables", "Washed and sold fresh", "Fresh sukuma wiki or tomatoes"],
  ],
  "Ways of processing farm products",
);

const gardenTable = table(
  ["Garden job", "What the gardener does", "Why it is done"],
  [
    ["Digging", "Turns and loosens the soil", "Roots grow easily"],
    ["Planting", "Seeds or seedlings go into the soil", "Vegetables start growing"],
    ["Watering", "Moisture is given regularly", "Plants do not dry up"],
    ["Weeding", "Unwanted plants are removed", "Vegetables get food and space"],
    ["Harvesting", "Ready vegetables are picked", "Food is ready to eat or sell"],
  ],
  "Jobs done in a kitchen garden",
);

const seasonTable = table(
  ["Season", "Months (approx.)", "Effect on farming"],
  [
    ["Long rains", "March to May", "Good for planting most crops"],
    ["Dry spell", "June to September", "Some areas dry; irrigation may be needed"],
    ["Short rains", "October to December", "Good for a second planting"],
    ["Dry season", "January to February", "Little rain; crops may need watering"],
  ],
  "Seasons in Kenya and their effect on farming",
);

/* ------------------------------------------------------------------ */
/* Strand: Farm Products and Home Farms                                */
/* ------------------------------------------------------------------ */

export const agriculture4ExpandC: StrandSeed = {
  slug: "farm-products-and-home-farms",
  title: "Farm Products and Home Farms",
  subStrands: [
    {
      slug: "farm-products-and-markets",
      title: "Farm Products and Markets",
      description:
        "Describe how farmers market their produce and explain value addition and processing of farm products.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "marketing-of-produce",
          title: "Marketing of farm produce",
          summary:
            "Explain how farmers sell their produce in markets, the factors that affect prices, and how losses during marketing are reduced.",
          lesson: {
            objectives: [
              "Define marketing of farm produce",
              "Describe the steps of marketing produce",
              "Explain factors that affect market prices",
              "State ways of reducing losses during marketing",
            ],
            explanation: [
              "Marketing means getting farm produce from the farm to buyers and receiving money for it. Farmers sell maize, beans, vegetables, milk, eggs and animals in local markets, town markets or to traders who collect from the farm.",
              "Good marketing follows steps: harvest the produce when it is ready, grade and pack it, transport it to the market safely, sell it at a fair price, and record what was sold and the money received.",
              "Market prices change with supply and demand. When many farmers bring the same produce, supply is high and prices may be low. When produce is scarce or of high quality, prices may be higher. Prices also rise for produce sold in big cities far from the farm.",
              "Losses during marketing include bruising and spoiling during transport, theft, and pests like rodents. Farmers reduce losses by packing produce carefully, selling fresh produce quickly, keeping storage clean, and choosing buyers who pay well and honestly.",
            ],
            keyFacts: [
              {
                title: "Marketing",
                statement:
                  "Getting produce from the farm to buyers and receiving payment.",
              },
              {
                title: "Steps of marketing",
                statement:
                  "Harvest, grade and pack, transport, sell, record the sale.",
              },
              {
                title: "Price factors",
                statement:
                  "Supply and demand, quality of produce and distance to market.",
              },
              {
                title: "Losses",
                statement:
                  "Bruising, spoiling, theft and pests reduce what farmers earn.",
              },
              {
                title: "Freshness",
                statement:
                  "Fresh, clean, well-graded produce sells faster and at better prices.",
              },
            ],
            workedExample: {
              problem:
                "Kamau's tomatoes were cheap at the village market but expensive at the town market. Explain why, and state one way he can earn more.",
              steps: [
                "Town markets have more buyers and higher demand, so prices are often higher.",
                "Selling fresh, graded tomatoes or adding value (e.g. selling in smaller packs) can earn him more.",
              ],
              answer:
                "Prices differ because supply and demand and distance differ; sell fresh graded produce or in town markets",
            },
            commonMistakes: [
              "Thinking prices are fixed — they change with supply and demand",
              "Thinking all markets pay the same — town and city markets often pay more",
              "Selling bruised or spoiled produce and wondering why buyers pay little",
            ],
            realLifeLink:
              "In Kenya, farmers take sukuma wiki, tomatoes and maize to markets like Githurai, Kangemi or Kongowea in Mombasa, or sell to brokers who supply big supermarkets.",
            diagrams: [marketingFlow, marketTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Marketing",
              statement:
                "The process of getting farm produce to buyers and receiving payment for it.",
            },
            {
              kind: "principle",
              title: "Supply and demand",
              statement:
                "Prices rise when produce is scarce and fall when supply is high.",
            },
            {
              kind: "principle",
              title: "Reduce losses",
              statement:
                "Pack, transport and store produce carefully to avoid losses that lower income.",
            },
          ],
          questions: [
            q1(
              "ag4c-market-01",
              "foundation",
              "What is marketing of farm produce?",
              mcq(
                [
                  "Growing crops in the farm",
                  "Getting produce to buyers and receiving payment",
                  "Buying seeds for planting",
                  "Watering crops every day",
                ],
                1,
              ),
              "Getting produce to buyers and receiving payment",
              ["Marketing means selling produce and being paid.", "Recall the definition."],
            ),
            q1(
              "ag4c-market-02",
              "foundation",
              "Which of the following is the FIRST step in marketing farm produce?",
              mcq(
                ["Selling at the market", "Harvesting the crop", "Recording the sale", "Transporting to town"],
                1,
              ),
              "Harvesting the crop",
              ["You must harvest before you can sell.", "Order the marketing steps."],
            ),
            q1(
              "ag4c-market-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Only a few neighbours", "Traders and many buyers", "No buyers at all", "Only the farmer's family"],
                1,
              ),
              "Traders and many buyers",
              ["Town markets have many buyers and traders.", "Read the table row for town market."],
              table(
                ["Market", "Buyers"],
                [
                  ["Village market", "Few neighbours"],
                  ["Town market", "?"],
                ],
              ),
            ),
            q1(
              "ag4c-market-04",
              "foundation",
              "Why do market prices change?",
              mcq(
                [
                  "Because farmers forget to sell",
                  "Because of supply and demand",
                  "Because of the colour of the crops",
                  "Because markets open at night",
                ],
                1,
              ),
              "Because of supply and demand",
              ["More supply or less demand lowers prices.", "Name the price factor."],
            ),
            q1(
              "ag4c-market-05",
              "foundation",
              "When many farmers bring lots of maize to market at the same time, prices usually…",
              mcq(["rise very high", "fall because supply is high", "stay the same always", "become zero"], 1),
              "They fall because supply is high",
              ["High supply lowers prices.", "Apply supply and demand."],
            ),
            q1(
              "ag4c-market-06",
              "foundation",
              "Which produce sells best when it is fresh and clean?",
              mcq(["Bruised tomatoes", "Fresh sukuma wiki", "Rotten fruit", "Mouldy beans"], 1),
              "Fresh sukuma wiki",
              ["Buyers prefer fresh, clean produce.", "Choose the best quality."],
            ),
            bq({
              key: "ag4c-market-07",
              difficulty: "foundation",
              prompt:
                "List the four main steps a farmer follows when marketing produce.",
              answer: text([
                "harvest, grade and pack, transport to market, sell and record",
                "harvest then pack transport sell",
              ]),
              finalAnswer: "Harvest, grade/pack, transport, sell (and record)",
              steps: [
                ["First steps", "Harvest, then grade and pack.", "B1"],
                ["Last steps", "Transport, sell and record the sale.", "B1"],
              ],
            }),
            q1(
              "ag4c-market-08",
              "standard",
              "Why might tomatoes cost more in a big city than in a village market?",
              text([
                "big cities have more buyers and higher demand, so prices are higher",
                "more demand in the city raises prices",
              ]),
              "More buyers and higher demand in the city",
              ["Link demand to price.", "Explain price differences."],
            ),
            q1(
              "ag4c-market-09",
              "standard",
              "A farmer's eggs broke during transport to market. What is this an example of, and how can it be prevented?",
              text([
                "a marketing loss; pack eggs carefully in clean boxes or trays to prevent breakage",
                "loss during transport; use proper packaging",
              ]),
              "A marketing loss; pack eggs carefully",
              ["Name the loss and a prevention.", "Identify cause and solution."],
            ),
            q1(
              "ag4c-market-10",
              "standard",
              "Why should a farmer grade (sort) produce before selling?",
              text([
                "graded produce is of uniform quality; buyers pay better prices for good quality",
                "sorting separates good from poor produce so good produce sells for more",
              ]),
              "Good produce sells for better prices when sorted",
              ["Grading improves sale price.", "Explain grading."],
            ),
            q1(
              "ag4c-market-11",
              "standard",
              "Wanjiru sold her sukuma wiki to a trader who came to her farm instead of taking it to market herself. Give one advantage and one disadvantage of this.",
              text([
                "advantage: no transport cost or time; disadvantage: the trader may pay less than the market price",
                "saves transport but trader may pay lower price",
              ]),
              "Saves transport cost but trader may pay less",
              ["Weigh convenience against price.", "Evaluate selling to a trader."],
            ),
            q1(
              "ag4c-market-12",
              "standard",
              "What should a farmer record after selling produce, and why?",
              text([
                "record what was sold, the price and money received; it helps plan and know profit",
                "sales record helps the farmer know income and plan",
              ]),
              "Sales details to know income and plan",
              ["Recording tracks money earned.", "State record and purpose."],
            ),
            q1(
              "ag4c-market-13",
              "standard",
              "Which of the following is a way of reducing losses when marketing vegetables?",
              mcq(
                [
                  "Leaving vegetables in the sun for days",
                  "Packing them carefully and selling quickly",
                  "Storing them in a damp, dirty place",
                  "Waiting until they rot before selling",
                ],
                1,
              ),
              "Packing them carefully and selling quickly",
              ["Careful packing and quick sale reduce spoilage.", "Pick the best practice."],
            ),
            q1(
              "ag4c-market-14",
              "standard",
              "A trader offers Kamau KSh 20 per bunch of sukuma wiki at the farm gate, but the same bunch sells for KSh 35 at the market. Explain one reason for the price difference.",
              text([
                "the trader takes the risk and cost of transport and resale, so he pays less at the farm",
                "trader pays less because he covers transport and profit",
              ]),
              "The trader covers transport cost and profit",
              ["Middlemen pay less to cover their costs.", "Explain trader's margin."],
            ),
            q1(
              "ag4c-market-15",
              "advanced",
              "After a good harvest, many farmers in the area have surplus maize, but a drought is expected later. As a marketing adviser, suggest two strategies farmers could use.",
              text([
                "sell quickly before prices drop or store some maize for later when prices may rise; sell to different markets",
                "store for later sale or sell in markets with higher demand",
              ]),
              "Sell now or store for later when supply is low",
              [
                "Use supply and demand timing.",
                "Choose two sensible strategies.",
              ],
            ),
            bq({
              key: "ag4c-market-16",
              difficulty: "advanced",
              prompt:
                "Otieno's beans got wet and started to rot before he could sell them, so he lost money. Explain two mistakes he likely made and how he could have prevented the loss.",
              answer: text([
                "he probably stored them in a damp place and delayed selling; dry beans well, store in a clean dry place and sell fresh beans quickly",
                "poor storage and delayed sale caused rot; store dry and sell early",
              ]),
              finalAnswer: "Poor storage/delay caused rot; dry, store cleanly and sell early",
              steps: [
                ["First mistake", "Stored in damp conditions or sold too late.", "M1"],
                ["Prevention", "Dry well, store cleanly, sell quickly.", "A1"],
              ],
            }),
            q1(
              "ag4c-market-17",
              "advanced",
              "Two farmers grow sukuma wiki. Farmer A sells at the village market; Farmer B sells at a big city market. Explain three reasons why Farmer B might earn more.",
              text([
                "city has more buyers and higher demand; prices are higher there; he can sell larger quantities",
                "more demand, higher prices and bigger market in the city",
              ]),
              "Higher demand, higher prices and bigger sales in city",
              [
                "Compare markets on demand and price.",
                "Give three reasons.",
              ],
            ),
            q1(
              "ag4c-market-18",
              "advanced",
              "A farmer wants to start a small business selling eggs. Suggest two ways he can make his eggs more attractive to buyers.",
              text([
                "grade eggs by size, keep them clean and fresh, and pack them in clean trays or cartons",
                "clean fresh graded eggs in proper packaging",
              ]),
              "Clean, graded, fresh eggs in proper packaging",
              [
                "Quality and presentation attract buyers.",
                "Suggest two improvements.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "value-addition",
          title: "Value addition and processing",
          summary:
            "Describe how farm products are processed — dried, milled, churned or preserved — to become more useful and valuable.",
          lesson: {
            objectives: [
              "Define value addition",
              "Describe ways farm products are processed",
              "Explain why processing increases value",
            ],
            explanation: [
              "Value addition means changing a raw farm product into a more useful or valuable product. A raw maize cob is worth less than maize flour; fresh milk is worth less than butter or ghee; fresh fish is worth more when dried or smoked.",
              "Common ways of processing include drying (maize, beans, vegetables and fish in the sun), milling (maize and sorghum into flour), churning (milk into butter), cooking (vegetables into relish), and packing produce properly for sale.",
              "Processing adds value because the finished product lasts longer, is easier to store and transport, is more convenient to use, and often sells for more money. Dried maize keeps for months while fresh maize cobs spoil quickly.",
              "Farmers and families can process at home or in small groups. For example, a family can dry beans, mill maize at the posho mill, make ghee from milk, or make sukuma wiki into a relish for sale.",
            ],
            keyFacts: [
              {
                title: "Value addition",
                statement:
                  "Turning raw produce into a more useful or valuable product.",
              },
              {
                title: "Drying",
                statement:
                  "Sun-drying maize, beans or fish preserves them and makes them lighter to transport.",
              },
              {
                title: "Milling",
                statement:
                  "Maize or sorghum grains are ground into flour for ugali and porridge.",
              },
              {
                title: "Churning",
                statement:
                  "Milk is churned to separate butter, which can be heated into ghee.",
              },
              {
                title: "Benefits",
                statement:
                  "Processed products keep longer, travel better and sell for more.",
              },
            ],
            workedExample: {
              problem:
                "A farmer sells fresh maize cobs for KSh 10 each, but dried maize flour sells for KSh 90 per kilogram. Explain why the flour earns more.",
              steps: [
                "Flour is a processed product that keeps longer and is more useful.",
                "Processing adds value, so buyers pay more for the finished product.",
              ],
              answer: "Flour lasts longer and is more useful, so it sells for more",
            },
            commonMistakes: [
              "Thinking raw produce is always worth the same — processing adds value",
              "Thinking drying only wastes food — drying preserves produce and extends its life",
              "Selling everything fresh and losing produce to spoilage",
            ],
            realLifeLink:
              "In Kenya, most families take maize to the posho mill to grind flour, dry beans for storage, and sell ghee or smoked fish in markets.",
            diagrams: [processTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Value addition",
              statement:
                "Processing a raw farm product into a more useful or valuable product.",
            },
            {
              kind: "principle",
              title: "Preservation",
              statement:
                "Drying and other processing methods make produce last longer.",
            },
            {
              kind: "principle",
              title: "Higher returns",
              statement:
                "Processed products usually sell for more than the raw produce.",
            },
          ],
          questions: [
            q1(
              "ag4c-proc-01",
              "foundation",
              "What is value addition?",
              mcq(
                [
                  "Selling produce at a lower price",
                  "Changing raw produce into a more valuable product",
                  "Throwing away spoiled crops",
                  "Buying more land for farming",
                ],
                1,
              ),
              "Changing raw produce into a more valuable product",
              ["Value addition improves the product.", "Recall the definition."],
            ),
            q1(
              "ag4c-proc-02",
              "foundation",
              "Maize grains are ground into flour. This is called…",
              mcq(["drying", "milling", "churning", "smoking"], 1),
              "Milling",
              ["Grinding grain into flour is milling.", "Name the process."],
            ),
            q1(
              "ag4c-proc-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Fresh milk only", "Butter or ghee", "Cheese only", "Yoghurt only"],
                1,
              ),
              "Butter or ghee",
              ["Churned milk gives butter; heated butter gives ghee.", "Read the milk row."],
              table(
                ["Product", "Processed form"],
                [
                  ["Milk", "?"],
                ],
              ),
            ),
            q1(
              "ag4c-proc-04",
              "foundation",
              "Why do farmers dry maize and beans in the sun?",
              mcq(
                [
                  "To make them grow again",
                  "To preserve them for storage and sale",
                  "To make them taste sweeter",
                  "To remove all the seeds",
                ],
                1,
              ),
              "To preserve them for storage and sale",
              ["Drying removes moisture so produce keeps longer.", "Explain drying."],
            ),
            q1(
              "ag4c-proc-05",
              "foundation",
              "Which of the following is an example of value addition?",
              mcq(
                ["Eating sukuma wiki raw", "Making ghee from milk", "Watering a garden", "Planting maize seeds"],
                1,
              ),
              "Making ghee from milk",
              ["Ghee is a more valuable product from milk.", "Spot value addition."],
            ),
            q1(
              "ag4c-proc-06",
              "foundation",
              "What is a posho mill used for?",
              mcq(
                ["Watering crops", "Grinding maize into flour", "Keeping animals", "Weighing produce"],
                1,
              ),
              "Grinding maize into flour",
              ["Posho mills grind grain.", "Name the machine's job."],
            ),
            bq({
              key: "ag4c-proc-07",
              difficulty: "foundation",
              prompt:
                "Name two ways farm products are processed and the finished product of each.",
              answer: text([
                "maize milled into flour; milk churned into butter/ghee; beans dried; fish smoked",
                "milling maize to flour and churning milk to butter",
              ]),
              finalAnswer: "e.g. maize milled to flour; milk churned to butter/ghee",
              steps: [
                ["First method", "e.g. maize milled into flour.", "B1"],
                ["Second method", "e.g. milk churned into butter.", "B1"],
              ],
            }),
            q1(
              "ag4c-proc-08",
              "standard",
              "Why do processed products like flour and ghee usually sell for more than raw maize or milk?",
              text([
                "they last longer, are more useful and convenient, so buyers pay more",
                "processing adds value so finished products cost more",
              ]),
              "They last longer and are more useful",
              ["Link processing to higher price.", "Explain value addition."],
            ),
            q1(
              "ag4c-proc-09",
              "standard",
              "A farmer has fresh fish that will spoil in two days. Suggest one way he can preserve it.",
              text([
                "dry or smoke the fish in the sun or over smoke to remove moisture",
                "dry or smoke the fish",
              ]),
              "Dry or smoke the fish",
              ["Removing moisture preserves fish.", "Choose a preservation method."],
            ),
            q1(
              "ag4c-proc-10",
              "standard",
              "What happens to milk when it is churned, and what product is made?",
              text([
                "churning separates the fat from the milk to make butter, which can be heated into ghee",
                "butter is separated from milk",
              ]),
              "Butter (and ghee) is made",
              ["Churning separates fat into butter.", "Describe churning."],
            ),
            q1(
              "ag4c-proc-11",
              "standard",
              "Why is dried maize easier to store and transport than fresh maize cobs?",
              text([
                "drying removes moisture so it is lighter, keeps longer and cannot rot easily",
                "dried maize is lighter and lasts longer",
              ]),
              "It is lighter and lasts longer",
              ["Link drying to storage and transport.", "Explain the benefit."],
            ),
            q1(
              "ag4c-proc-12",
              "standard",
              "A family wants to earn money from vegetables. Explain why selling sukuma wiki relish might earn more than selling raw leaves.",
              text([
                "relish is a processed, ready-to-use product that is more valuable and convenient to buy",
                "processed relish sells for more than raw leaves",
              ]),
              "Processed relish is more valuable",
              ["Processing adds value and convenience.", "Compare products."],
            ),
            q1(
              "ag4c-proc-13",
              "standard",
              "Which of the following is NOT a form of value addition?",
              mcq(
                [
                  "Milling maize into flour",
                  "Drying beans in the sun",
                  "Eating fresh mangoes",
                  "Churning milk into butter",
                ],
                2,
              ),
              "Eating fresh mangoes",
              ["Eating raw produce is not processing.", "Spot the odd one out."],
            ),
    q1(
              "ag4c-proc-14",
              "standard",
              "Beans are soaked, boiled and then dried again before sale. Explain how this processing helps the farmer.",
              text([
                "boiled beans cook faster and keep well; the dried product is lighter to transport and keeps longer",
                "processed beans cook faster, keep longer and are easier to carry",
              ]),
              "Keeps longer and is easier to transport",
              ["Processing improves storage and transport.", "Explain the benefit."],
            ),
            q1(
              "ag4c-proc-15",
              "advanced",
              "A cooperative of maize farmers wants to earn more from their harvest. Suggest two value addition activities they could start and explain how each increases income.",
              text([
                "milling maize into flour and selling it, or drying and packing maize for storage; processed products sell for more and last longer",
                "start milling or drying; finished products earn more",
              ]),
              "Milling or drying maize earns more through processed products",
              [
                "Choose processing methods.",
                "Explain income benefit.",
              ],
            ),
            bq({
              key: "ag4c-proc-16",
              difficulty: "advanced",
              prompt:
                "Explain why a farmer who sells dried beans and maize flour may earn more in a year than one who sells only fresh produce, even if they grow the same amount.",
              answer: text([
                "processed products keep longer so less is lost to spoilage; they sell for higher prices and can be sold in lean seasons",
                "less spoilage, higher prices and storage for later sale",
              ]),
              finalAnswer: "Less spoilage, higher prices and storage for later sale",
              steps: [
                ["First reason", "Processed produce lasts longer, reducing losses.", "M1"],
                ["Second reason", "Higher prices and sale in lean seasons.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "home-farms-and-weather",
      title: "Home Farms and Weather",
      description:
        "Describe kitchen gardening for vegetables at home and explain how weather and seasons affect farming.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "kitchen-gardening",
          title: "Kitchen gardening",
          summary:
            "Explain what a kitchen garden is, the jobs done in it, and how it provides fresh food and extra income for families.",
          lesson: {
            objectives: [
              "Define a kitchen garden",
              "Name the main jobs in a kitchen garden",
              "Describe what can be grown and the benefits",
            ],
            explanation: [
              "A kitchen garden is a small garden near the house where a family grows vegetables for home use and sometimes for sale. It may be only a few metres wide but it provides fresh sukuma wiki, tomatoes, onions, carrots, cabbage and traditional vegetables every day.",
              "The main jobs in a kitchen garden are digging the soil, planting seeds or seedlings, watering regularly, weeding, and harvesting ready vegetables. Some families also make small ridges or beds to keep the garden tidy and easy to tend.",
              "A kitchen garden needs sunlight, water, fertile soil and protection from animals like goats and chickens. A fence or thorny hedge keeps animals out. Manure or compost keeps the soil fertile.",
              "The benefits are many: families eat fresh, healthy vegetables; they save money that would be spent buying vegetables; and surplus vegetables can be sold at the market for extra income.",
            ],
            keyFacts: [
              {
                title: "Kitchen garden",
                statement:
                  "A small garden near the house for growing vegetables for home use and sale.",
              },
              {
                title: "Main crops",
                statement:
                  "Sukuma wiki, tomatoes, onions, carrots, cabbage and traditional vegetables.",
              },
              {
                title: "Needs",
                statement:
                  "Sunlight, water, fertile soil and protection from animals.",
              },
              {
                title: "Main jobs",
                statement:
                  "Digging, planting, watering, weeding and harvesting.",
              },
              {
                title: "Benefits",
                statement:
                  "Fresh food, money saved and extra income from sales.",
              },
            ],
            workedExample: {
              problem:
                "The Otieno family wants fresh vegetables daily without buying them. What should they start, and what jobs must they do regularly?",
              steps: [
                "Start a small kitchen garden near the house.",
                "Dig, plant, water, weed and harvest regularly.",
              ],
              answer:
                "A kitchen garden; dig, plant, water, weed and harvest regularly",
            },
            commonMistakes: [
              "Thinking a kitchen garden must be large — even a small space near the house works",
              "Forgetting to protect the garden from goats and chickens",
              "Not watering regularly, so vegetables wilt and die",
            ],
            realLifeLink:
              "In many Kenyan homes, a small shamba behind the kitchen grows sukuma wiki and tomatoes, giving the family fresh vegetables every day.",
            diagrams: [gardenTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Kitchen garden",
              statement:
                "A small garden near the house where vegetables are grown for home use and sale.",
            },
            {
              kind: "principle",
              title: "Garden needs",
              statement:
                "Kitchen gardens need sunlight, water, fertile soil and protection from animals.",
            },
            {
              kind: "principle",
              title: "Home benefits",
              statement:
                "Kitchen gardens give fresh food, save money and can earn income.",
            },
          ],
          questions: [
            q1(
              "ag4c-kitch-01",
              "foundation",
              "What is a kitchen garden?",
              mcq(
                [
                  "A garden for growing trees only",
                  "A small garden near the house for growing vegetables",
                  "A large farm for maize",
                  "A garden for keeping animals",
                ],
                1,
              ),
              "A small garden near the house for growing vegetables",
              ["Kitchen gardens grow vegetables at home.", "Recall the definition."],
            ),
            q1(
              "ag4c-kitch-02",
              "foundation",
              "Which of the following is commonly grown in a kitchen garden?",
              mcq(["Sukuma wiki", "Sugarcane", "Coffee", "Tea"], 0),
              "Sukuma wiki",
              ["Vegetables like sukuma wiki suit small gardens.", "Pick the vegetable."],
            ),
            q1(
              "ag4c-kitch-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Selling vegetables", "Weeding unwanted plants", "Milking cows", "Grinding maize"],
                1,
              ),
              "Weeding unwanted plants",
              ["Weeding removes unwanted plants from the garden.", "Read the garden jobs row."],
              table(
                ["Job", "Description"],
                [
                  ["Weeding", "?"],
                ],
              ),
            ),
            q1(
              "ag4c-kitch-04",
              "foundation",
              "Which of these is NOT a job done in a kitchen garden?",
              mcq(
                ["Watering plants", "Weeding", "Harvesting vegetables", "Milking cows"],
                3,
              ),
              "Milking cows",
              ["Milking is animal care, not a garden job.", "Spot the odd one out."],
            ),
            q1(
              "ag4c-kitch-05",
              "foundation",
              "Why is a kitchen garden usually placed near the house?",
              mcq(
                [
                  "So it is easy to tend and harvest vegetables",
                  "So animals cannot see it",
                  "Because soil is better near houses",
                  "So it can be very large",
                ],
                0,
              ),
              "So it is easy to tend and harvest vegetables",
              ["Near the house means easy care.", "Explain the location."],
            ),
            q1(
              "ag4c-kitch-06",
              "foundation",
              "What keeps animals like goats from eating vegetables in a kitchen garden?",
              mcq(
                ["A fence or thorny hedge", "More sunlight", "Extra water", "More manure"],
                0,
              ),
              "A fence or thorny hedge",
              ["Fencing protects the garden.", "Name the protection."],
            ),
            bq({
              key: "ag4c-kitch-07",
              difficulty: "foundation",
              prompt:
                "List three benefits of having a kitchen garden at home.",
              answer: text([
                "fresh vegetables every day; saves money; surplus can be sold for income",
                "fresh food, money saved and extra income",
              ]),
              finalAnswer: "Fresh food, money saved and extra income",
              steps: [
                ["First benefit", "e.g. fresh vegetables daily.", "B1"],
                ["Two more benefits", "e.g. money saved and income from sales.", "B1"],
              ],
            }),
            q1(
              "ag4c-kitch-08",
              "standard",
              "Why does a kitchen garden need manure or compost?",
              text([
                "manure adds nutrients and humus so vegetables grow healthy and strong",
                "to keep the soil fertile",
              ]),
              "To keep the soil fertile",
              ["Organic matter feeds the vegetables.", "Explain fertilising."],
            ),
            q1(
              "ag4c-kitch-09",
              "standard",
              "A family notices their sukuma wiki is eaten by chickens every morning. What should they do?",
              text([
                "protect the garden with a fence or keep chickens away from the garden",
                "fence off the garden from chickens",
              ]),
              "Fence off the garden",
              ["Animals must be kept out.", "Give a solution."],
            ),
            q1(
              "ag4c-kitch-10",
              "standard",
              "Which of the following is a good reason to water a kitchen garden regularly?",
              mcq(
                [
                  "So vegetables can grow fast",
                  "So vegetables do not dry up and die",
                  "So weeds grow more",
                  "So the soil becomes sandy",
                ],
                1,
              ),
              "So vegetables do not dry up and die",
              ["Water keeps plants alive.", "Explain watering."],
            ),
            q1(
              "ag4c-kitch-11",
              "standard",
              "Kamau wants to start a kitchen garden but has only a small space behind his house. Explain why this is still possible.",
              text([
                "kitchen gardens can be very small; even a few beds can grow enough vegetables for the family",
                "small gardens still grow useful vegetables",
              ]),
              "Even a small space can grow vegetables",
              ["Kitchen gardens need little space.", "Reassure the farmer."],
            ),
            q1(
              "ag4c-kitch-12",
              "standard",
              "Why should weeds be removed from a kitchen garden?",
              text([
                "weeds take water, nutrients and space from the vegetables, so removing them helps crops grow well",
                "weeds compete with vegetables for food and space",
              ]),
              "Weeds compete with vegetables for food and space",
              ["Weeds steal resources from crops.", "Explain weeding."],
            ),
            q1(
              "ag4c-kitch-13",
              "standard",
              "A mother harvests sukuma wiki from her kitchen garden every week. Explain two ways this benefits her family.",
              text([
                "the family eats fresh healthy vegetables and saves money that would be spent buying vegetables",
                "fresh food and money saved",
              ]),
              "Fresh food and money saved",
              ["Give two benefits.", "Link garden to family welfare."],
            ),
    q1(
              "ag4c-kitch-14",
              "standard",
              "Which of these is the best place for a kitchen garden?",
              mcq(
                [
                  "A bare, dry rock",
                  "A sunny spot near the house with good soil",
                  "Inside a dark store",
                  "On a busy road",
                ],
                1,
              ),
              "A sunny spot near the house with good soil",
              ["Sunlight and good soil are needed.", "Choose the best site."],
            ),
            q1(
              "ag4c-kitch-15",
              "advanced",
              "A family's kitchen garden is producing more sukuma wiki than they can eat. Suggest two ways they can use the surplus.",
              text([
                "sell the surplus at the market or share it with neighbours and relatives",
                "sell it or share it with others",
              ]),
              "Sell the surplus or share it",
              [
                "Surplus can earn money or feed others.",
                "Suggest two uses.",
              ],
            ),
            bq({
              key: "ag4c-kitch-16",
              difficulty: "advanced",
              prompt:
                "Baraka's kitchen garden is near his house, but goats keep entering and eating the vegetables. Explain how this problem affects the garden and suggest two solutions.",
              answer: text([
                "goats eat the vegetables so the family loses food; build a fence or thorny hedge and keep goats tied away",
                "animals eat crops; fence the garden and keep animals away",
              ]),
              finalAnswer: "Goats eat vegetables; fence the garden and keep animals away",
              steps: [
                ["Problem", "Goats eat the vegetables, reducing the harvest.", "M1"],
                ["Solutions", "Fence or hedge; keep animals away.", "A1"],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "weather-and-farming",
          title: "Weather and farming",
          summary:
            "Explain weather and seasons in Kenya, how weather affects crops, and how farmers respond to dry or rainy periods.",
          lesson: {
            objectives: [
              "Distinguish weather from climate",
              "Name Kenya's main seasons and their effects",
              "Explain how weather affects farming",
            ],
            explanation: [
              "Weather is the condition of the air at a particular time — rain, sunshine, wind, heat or cold. Climate is the usual weather pattern of a place over many years. Kenya's climate is generally warm, but rainfall varies a lot between regions.",
              "Kenya has two main rainy seasons: the long rains from about March to May and the short rains from about October to December. There are also dry spells — a drier period from June to September and a dry season around January to February.",
              "Rain is very important for farming because crops need water to grow. During the long rains, most farmers plant their main crops like maize and beans. During dry spells, crops may need watering or irrigation, and some farmers grow drought-resistant crops like sorghum and millet.",
              "Farmers use weather knowledge to plan: they plant at the start of the rains, harvest before heavy rains damage crops, and store water during rainy seasons for dry periods. Too much rain can also cause waterlogging and crop diseases.",
            ],
            keyFacts: [
              {
                title: "Weather",
                statement:
                  "The condition of the air at a particular time — rain, sun, wind, heat.",
              },
              {
                title: "Climate",
                statement:
                  "The usual weather pattern of a place over many years.",
              },
              {
                title: "Long rains",
                statement:
                  "March to May; main planting season for most crops.",
              },
              {
                title: "Short rains",
                statement:
                  "October to December; a second planting season.",
              },
              {
                title: "Dry periods",
                statement:
                  "Crops may need irrigation or drought-resistant crops are grown.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Machakos wants to plant maize but it is January, a dry month. What should he consider?",
              steps: [
                "January is a dry season with little rain in many areas.",
                "He may need to wait for the long rains or use irrigation/drought-resistant crops.",
              ],
              answer:
                "Wait for the long rains or use irrigation/drought-resistant crops",
            },
            commonMistakes: [
              "Confusing weather and climate — weather is day-to-day, climate is long-term",
              "Thinking rain is always good — too much rain causes waterlogging and diseases",
              "Planting crops in the dry season without water",
            ],
            realLifeLink:
              "Kenyan farmers watch the skies and listen to weather forecasts; in dry areas like Turkana, they keep camels and goats and grow drought-resistant crops.",
            diagrams: [seasonTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Weather",
              statement:
                "The condition of the air at a particular time, such as rain, sun or wind.",
            },
            {
              kind: "property",
              title: "Seasons",
              statement:
                "Kenya has long rains (March–May), short rains (October–December) and dry spells.",
            },
            {
              kind: "principle",
              title: "Plan with weather",
              statement:
                "Farmers plant, harvest and store according to the seasons and rainfall.",
            },
          ],
          questions: [
            q1(
              "ag4c-weath-01",
              "foundation",
              "What is weather?",
              mcq(
                [
                  "The usual pattern of a place over many years",
                  "The condition of the air at a particular time",
                  "A type of soil",
                  "A farm tool",
                ],
                1,
              ),
              "The condition of the air at a particular time",
              ["Weather is today's air condition.", "Recall the definition."],
            ),
            q1(
              "ag4c-weath-02",
              "foundation",
              "Which of the following is part of weather?",
              mcq(["Climate", "Rainfall today", "Soil type", "Market price"], 1),
              "Rainfall today",
              ["Today's rain is weather.", "Pick the weather element."],
            ),
            q1(
              "ag4c-weath-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["March to May", "June to September", "October to December", "January to February"],
                0,
              ),
              "March to May",
              ["Long rains fall about March to May.", "Read the long rains row."],
              table(
                ["Season", "Months"],
                [
                  ["Long rains", "?"],
                  ["Short rains", "October to December"],
                ],
              ),
            ),
            q1(
              "ag4c-weath-04",
              "foundation",
              "Which season is the main planting time for most crops in Kenya?",
              mcq(["Dry season", "Long rains", "Short dry spell", "Harmattan"], 1),
              "Long rains",
              ["Most crops are planted at the start of long rains.", "Name the season."],
            ),
            q1(
              "ag4c-weath-05",
              "foundation",
              "What do farmers in dry areas like Turkana often grow instead of maize?",
              mcq(
                ["Water lilies", "Drought-resistant crops like sorghum and millet",
                  "Only flowers", "Rice paddies"],
                1,
              ),
              "Drought-resistant crops like sorghum and millet",
              ["Dry areas suit hardy crops.", "Name suitable crops."],
            ),
            q1(
              "ag4c-weath-06",
              "foundation",
              "Why do crops need rain?",
              mcq(
                ["Rain makes soil colourful", "Rain provides water that crops need to grow",
                  "Rain kills all weeds", "Rain makes seeds multiply"],
                1,
              ),
              "Rain provides water that crops need to grow",
              ["Water is essential for growth.", "Explain rain's role."],
            ),
            bq({
              key: "ag4c-weath-07",
              difficulty: "foundation",
              prompt:
                "Name the two rainy seasons in Kenya.",
              answer: text([
                "long rains (March to May) and short rains (October to December)",
                "long rains and short rains",
              ]),
              finalAnswer: "Long rains and short rains",
              steps: [
                ["First season", "Long rains, about March to May.", "B1"],
                ["Second season", "Short rains, about October to December.", "B1"],
              ],
            }),
            q1(
              "ag4c-weath-08",
              "standard",
              "Distinguish between weather and climate.",
              text([
                "weather is the condition of the air at a particular time; climate is the usual weather pattern over many years",
                "weather is day-to-day; climate is long-term average",
              ]),
              "Weather is now; climate is the long-term pattern",
              ["Contrast the two terms.", "Define both."],
            ),
            q1(
              "ag4c-weath-09",
              "standard",
              "Why might a farmer harvest crops quickly when heavy rains are expected?",
              text([
                "heavy rain can damage crops, cause waterlogging or rot produce; harvesting early protects the harvest",
                "rain can damage or rot crops, so harvest early",
              ]),
              "Rain can damage crops; harvest early",
              ["Heavy rain harms crops.", "Explain timing."],
            ),
            q1(
              "ag4c-weath-10",
              "standard",
              "Explain why too much rain can be bad for crops.",
              text([
                "excess rain causes waterlogging which suffocates roots and encourages diseases",
                "waterlogging and diseases harm crops in heavy rain",
              ]),
              "Waterlogging and diseases harm crops",
              ["More rain is not always better.", "Explain the risk."],
            ),
            q1(
              "ag4c-weath-11",
              "standard",
              "A farmer in a dry region wants to grow vegetables during the dry season. Suggest two things he can do.",
              text([
                "use irrigation or water from a well/dam; grow drought-resistant crops; mulch to keep moisture",
                "irrigate and grow drought-resistant crops",
              ]),
              "Irrigate or grow drought-resistant crops",
              [
                "Provide water or choose hardy crops.",
                "Suggest two solutions.",
              ],
            ),
            q1(
              "ag4c-weath-12",
              "standard",
              "Why do farmers store water during the rainy season?",
              text([
                "stored water is used for irrigation and animals during dry periods when rain is scarce",
                "to use in dry seasons for crops and animals",
              ]),
              "To use during dry periods",
              ["Storage bridges the dry season.", "Explain storage."],
            ),
            q1(
              "ag4c-weath-13",
              "standard",
              "Which of the following is a sign that farmers should plant their main crops?",
              mcq(
                [
                  "When the long rains begin",
                  "In the middle of the dry season",
                  "After a hailstorm only",
                  "When markets are closed",
                ],
                0,
              ),
              "When the long rains begin",
              ["Planting follows the rains.", "Time the planting."],
            ),
    q1(
              "ag4c-weath-14",
              "standard",
              "Rainfall differs between regions in Kenya. Explain why a farmer should know the rainfall pattern of his area.",
              text([
                "it helps him choose crops and plan planting, irrigation and harvesting according to available water",
                "to plan farming around local rainfall",
              ]),
              "To plan crops and timing around local rainfall",
              ["Local rainfall guides planning.", "Explain the reason."],
            ),
            q1(
              "ag4c-weath-15",
              "advanced",
              "A farmer planted maize at the start of the long rains, but the rains stopped early. Explain two problems he may face and one thing he can do.",
              text([
                "crops may wilt and yields drop; he can irrigate, mulch to conserve moisture or plant drought-resistant crops next season",
                "crops dry up; irrigate or mulch",
              ]),
              "Crops may wilt; irrigate or mulch",
              [
                "Identify effects of early drought.",
                "Suggest a remedy.",
              ],
            ),
            bq({
              key: "ag4c-weath-16",
              difficulty: "advanced",
              prompt:
                "Compare farming during the long rains and the dry season, giving one advantage and one challenge of each.",
              answer: text([
                "long rains: plenty of water for crops but risk of waterlogging and diseases; dry season: less disease but crops need irrigation",
                "rains give water but may waterlog; dry season needs irrigation",
              ]),
              finalAnswer: "Rains supply water but risk waterlogging; dry season needs irrigation",
              steps: [
                ["Long rains", "Advantage: water; challenge: waterlogging/disease.", "M1"],
                ["Dry season", "Advantage: fewer diseases; challenge: need irrigation.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
