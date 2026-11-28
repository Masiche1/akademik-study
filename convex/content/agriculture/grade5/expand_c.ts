import { bq, flow, mcq, num, q1, table, text, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 5 Agriculture (Upper Primary) — expansion strand C.
 * Covers new topics: planning a farm enterprise, weather and climate,
 * marketing agricultural produce and value addition/processing.
 * Question keys are prefixed "ag5c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const planFlow = flow(
  "Planning a farm enterprise",
  [
    ["Choose the enterprise", "Pick a crop or animal activity that suits the farm."],
    ["Research the market", "Find out prices, demand and the best time to sell."],
    ["Write a budget", "List expected income and all the expenses."],
    ["Produce", "Plant, care for and harvest the crop or rear the animals."],
    ["Sell and record", "Sell the produce and record income, expenses and profit."],
  ],
  { caption: "Planning before planting reduces losses and raises profit." },
);

const zoneTable = table(
  ["Area of Kenya", "Climate", "Crops suited to it"],
  [
    ["Highlands (e.g. Kericho, Nyeri)", "Cool, wet", "Tea, coffee, maize, potatoes"],
    ["Lake Victoria basin", "Warm, reliable rainfall", "Maize, cassava, sugarcane"],
    ["Rift Valley (semi-arid)", "Hot, little rainfall", "Sorghum, millet, beans"],
    ["Coast", "Hot and humid", "Coconuts, cashew, rice, mangoes"],
    ["North-eastern Kenya", "Very hot and dry", "Drought crops, pastoralism"],
  ],
  "Climate zones of Kenya and suitable crops",
);

const channelTable = table(
  ["Marketing channel", "How it works"],
  [
    ["Farm gate", "Buyer comes to the farm to buy produce"],
    ["Local market", "Farmer takes produce to the market to sell"],
    ["Broker or middleman", "Buys from farmers and resells at a profit"],
    ["Cooperative", "Group of farmers sells pooled produce together"],
    ["Contract farming", "Farmer supplies a buyer at an agreed price"],
  ],
  "Channels for selling farm produce",
);

const valueTable = table(
  ["Raw produce", "Value-added product", "How it is made"],
  [
    ["Maize grain", "Maize flour", "Milled and sieved"],
    ["Mangoes", "Mango juice or dried mangoes", "Pressed or sun-dried"],
    ["Milk", "Yoghurt, ghee, cheese", "Fermented, churned or processed"],
    ["Tomatoes", "Tomato sauce", "Cooked, seasoned and bottled"],
    ["Fish", "Smoked or dried fish", "Smoked or sun-dried"],
  ],
  "Examples of value addition",
);

/* ------------------------------------------------------------------ */
/* Strand: Farm Enterprise, Marketing and Value Addition               */
/* ------------------------------------------------------------------ */

export const agriculture5ExpandC: StrandSeed = {
  slug: "enterprise-markets-value",
  title: "Farm Enterprise, Marketing and Value Addition",
  subStrands: [
    {
      slug: "planning-the-farm",
      title: "Planning the Farm Enterprise",
      description:
        "Plan what to grow, check market demand and the weather, and keep records of income and expenses.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "planning-farm-enterprises",
          title: "Planning a farm enterprise",
          summary:
            "Explain how farmers choose an enterprise, research the market and write a budget.",
          lesson: {
            objectives: [
              "Define a farm enterprise and an enterprise budget",
              "Explain market research and why it matters",
              "Calculate profit from income and expenses",
            ],
            explanation: [
              "A farm enterprise is any activity on the farm that produces goods or income — growing maize, rearing dairy cows or keeping bees. Before starting an enterprise, a farmer must plan. Planning means deciding what to produce, how much, where to sell it and how much money is needed.",
              "Market research means finding out prices, demand and the best time to sell before planting. A farmer who plants tomatoes without checking the market may harvest when prices are very low and lose money. Research also shows which crops buyers want and where they buy them.",
              "An enterprise budget is a written plan that lists expected income (sales) and all the expenses — seed, fertiliser, labour, transport and tools. The budget helps the farmer know if the enterprise is worth starting and whether it makes a profit. Profit equals income minus expenses.",
              "Farm records are written notes of everything that happens on the farm — sales, expenses, harvest amounts and animal numbers. Records help a farmer compare seasons, spot losses and plan the next enterprise better. Without records, decisions are based on guesswork.",
            ],
            keyFacts: [
              {
                title: "Farm enterprise",
                statement: "An activity on the farm that produces goods or income.",
              },
              {
                title: "Market research",
                statement: "Finding out prices and demand for produce before producing.",
              },
              {
                title: "Enterprise budget",
                statement: "A plan listing expected income and expenses.",
              },
              {
                title: "Profit",
                statement: "Profit = income − expenses.",
              },
            ],
            workedExample: {
              problem:
                "Kamau grows sukuma wiki and records income of KSh 60,000 and expenses of KSh 45,000 for the season. What is his profit?",
              steps: [
                "Profit = income − expenses.",
                "Profit = 60,000 − 45,000 = KSh 15,000.",
              ],
              answer: "KSh 15,000 profit",
            },
            commonMistakes: [
              "Planting a crop without checking if anyone will buy it",
              "Forgetting to include all expenses in the budget",
              "Not writing down records — relying on memory loses information",
              "Choosing an enterprise the farm cannot support — too much labour or water needed",
            ],
            realLifeLink:
              "In Kenya, farmer groups and cooperatives research prices together at market days, and the Ministry of Agriculture gives crop price information to help farmers plan.",
            diagrams: [planFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm enterprise",
              statement:
                "An activity on the farm, such as growing a crop or rearing animals, that produces income.",
            },
            {
              kind: "definition",
              title: "Enterprise budget",
              statement:
                "A written plan of expected income and expenses for a farm activity.",
            },
            {
              kind: "principle",
              title: "Market before planting",
              statement:
                "Always research demand and prices before choosing what to grow.",
            },
          ],
          questions: [
            q1(
              "ag5c-plan-01",
              "foundation",
              "What is a farm enterprise?",
              mcq(
                [
                  "Any activity on the farm that produces goods or income",
                  "Only the sale of animals",
                  "A type of fertiliser",
                  "A large tractor",
                ],
                0,
              ),
              "Any activity on the farm that produces goods or income",
              ["An enterprise produces goods or income.", "Define the term."],
            ),
            q1(
              "ag5c-plan-02",
              "foundation",
              "What is an enterprise budget?",
              mcq(
                [
                  "A list of farm tools",
                  "A plan listing expected income and expenses",
                  "A type of seed",
                  "A record of animal diseases",
                ],
                1,
              ),
              "A plan listing expected income and expenses",
              ["A budget plans income and expenses.", "Define the term."],
            ),
            q1(
              "ag5c-plan-03",
              "foundation",
              "What does market research mean for a farmer?",
              mcq(
                [
                  "Selling everything at once",
                  "Finding out prices and demand before planting",
                  "Building a market shed",
                  "Counting the crops in the field",
                ],
                1,
              ),
              "Finding out prices and demand before planting",
              ["Research checks prices and demand first.", "Define market research."],
            ),
            q1(
              "ag5c-plan-04",
              "foundation",
              "Why do farmers keep farm records?",
              mcq(
                [
                  "To make the farm look busy",
                  "To know income, expenses and profit",
                  "To attract buyers",
                  "To replace fertiliser",
                ],
                1,
              ),
              "To know income, expenses and profit",
              ["Records show money in and out.", "Explain record keeping."],
            ),
            q1(
              "ag5c-plan-05",
              "foundation",
              "Which of these should NOT mainly decide which crop a farmer grows?",
              mcq(
                ["Soil type", "Climate and rainfall", "Market demand", "The farmer's favourite colour"],
                3,
              ),
              "The farmer's favourite colour",
              ["Choice depends on soil, climate and market.", "Identify the irrelevant factor."],
            ),
            q1(
              "ag5c-plan-06",
              "foundation",
              "Profit is calculated as:",
              mcq(
                ["Income plus expenses", "Income minus expenses", "Expenses minus income", "Income times expenses"],
                1,
              ),
              "Income minus expenses",
              ["Profit = income − expenses.", "Recall the formula."],
            ),
            q1(
              "ag5c-plan-07",
              "foundation",
              "Before growing a new crop, a farmer should first:",
              mcq(
                [
                  "Buy all the fertiliser",
                  "Find out if there is a market for it",
                  "Build a kraal",
                  "Cut down all the trees",
                ],
                1,
              ),
              "Find out if there is a market for it",
              ["Market research comes first.", "Recall planning order."],
            ),
            q1(
              "ag5c-plan-08",
              "standard",
              "A farmer finds that tomato prices are very low this season. What is the smartest action?",
              mcq(
                [
                  "Plant tomatoes anyway and hope",
                  "Choose another crop with better prices or delay planting",
                  "Sell tomatoes at the farm gate only",
                  "Give the tomatoes to neighbours",
                ],
                1,
              ),
              "Choose another crop with better prices or delay planting",
              ["Low prices mean low profit; adjust the plan.", "Apply market research."],
            ),
            q1(
              "ag5c-plan-09",
              "standard",
              "Name two things a farmer should check before choosing a crop enterprise.",
              text([
                "market demand and prices; soil and climate suitability",
                "soil type and rainfall; market demand",
                "demand, prices, soil, climate",
              ]),
              "Market demand/prices and soil/climate suitability",
              ["Check the market and the land.", "List two planning factors."],
            ),
            q1(
              "ag5c-plan-10",
              "standard",
              "A farmer records income of KSh 80,000 and expenses of KSh 55,000. What is the profit?",
              num(25000, "KSh"),
              "KSh 25,000",
              ["80,000 − 55,000 = 25,000", "Subtract expenses from income."],
            ),
            q1(
              "ag5c-plan-11",
              "standard",
              "Which record helps a farmer compare sales between two seasons?",
              mcq(
                [
                  "A list of tools owned",
                  "A sales record showing quantities and prices",
                  "A map of the shamba",
                  "A list of neighbours",
                ],
                1,
              ),
              "A sales record showing quantities and prices",
              ["Sales records allow comparison.", "Choose the right record."],
            ),
            bq({
              key: "ag5c-plan-12",
              difficulty: "standard",
              prompt:
                "Explain two advantages of writing an enterprise budget before starting a new crop.",
              answer: text([
                "it shows if the enterprise will make a profit; it helps the farmer plan money for seeds, fertiliser and labour",
                "shows expected profit; helps plan expenses in advance",
              ]),
              finalAnswer: "Shows profit and helps plan expenses",
              steps: [
                ["Advantage one", "Budget shows whether the enterprise will profit.", "B1"],
                ["Advantage two", "It plans money for all expenses in advance.", "B1"],
              ],
            }),
            q1(
              "ag5c-plan-13",
              "standard",
              "Why can a cooperative often get better prices than a single farmer?",
              mcq(
                [
                  "It grows bigger crops",
                  "It sells in bulk, which gives bargaining power",
                  "It uses no fertiliser",
                  "It sells only at night",
                ],
                1,
              ),
              "It sells in bulk, which gives bargaining power",
              ["Bulk selling improves prices.", "Explain cooperative advantage."],
            ),
            q1(
              "ag5c-plan-14",
              "standard",
              "Aisha wants to rear dairy cows but her shamba has little pasture and no borehole. What should she consider first?",
              text([
                "whether her land, feed and water can support dairy cows before starting",
                "if she has enough feed and water for the cows",
              ]),
              "Whether her land, feed and water can support the cows",
              ["Match enterprise to farm resources.", "Apply planning."],
            ),
            q1(
              "ag5c-plan-15",
              "standard",
              "A farmer sells 50 kg of maize at KSh 40 per kg. What is the total income?",
              num(2000, "KSh"),
              "KSh 2,000",
              ["50 × 40 = 2,000", "Multiply quantity by price."],
            ),
            q1(
              "ag5c-plan-17",
              "standard",
              "Why is it wise to grow more than one crop or keep more than one animal type?",
              mcq(
                [
                  "It makes the farm noisier",
                  "It spreads risk — if one enterprise fails others may still earn",
                  "It uses less land",
                  "It needs no records",
                ],
                1,
              ),
              "It spreads risk — if one enterprise fails others may still earn",
              ["Diversification reduces risk.", "Explain mixed farming."],
            ),
            q1(
              "ag5c-plan-18",
              "advanced",
              "Explain why a crop that is very popular at the market may still be a bad choice for a small farmer with little water.",
              text([
                "the popular crop may need much water or inputs the farmer cannot afford; a less popular but drought-tolerant crop would be safer",
                "it may require more water or money than the farmer has",
              ]),
              "The crop may need more water or money than the farmer has",
              ["Match enterprise to resources, not just demand.", "Evaluate the choice."],
            ),
            bq({
              key: "ag5c-plan-19",
              difficulty: "advanced",
              prompt:
                "A farmer's budget expects income of KSh 100,000 and expenses of KSh 70,000, but actual sales are only KSh 90,000 while expenses stay KSh 70,000. Calculate expected and actual profit, and suggest one reason for the shortfall.",
              answer: text([
                "expected profit = 30,000 KSh; actual profit = 20,000 KSh; lower prices, losses or unsold produce",
                "expected 30,000; actual 20,000; sales were lower than planned",
              ]),
              finalAnswer: "Expected KSh 30,000; actual KSh 20,000 — sales fell short",
              steps: [
                ["Expected profit", "100,000 − 70,000 = 30,000.", "M1"],
                ["Actual profit", "90,000 − 70,000 = 20,000.", "M1"],
                ["Reason", "Lower prices, losses or unsold produce caused the gap.", "A1"],
              ],
            }),
            q1(
              "ag5c-plan-20",
              "advanced",
              "A farmer with little capital wants to start an enterprise. Which choice is most sensible and why?",
              text([
                "a low-cost enterprise she can manage with few inputs — like keeping chickens or growing sukuma wiki — because losses will be small if it fails",
                "a cheap, manageable enterprise with low risk",
              ]),
              "A low-cost, manageable enterprise with low risk",
              ["Match enterprise to capital available.", "Evaluate options."],
            ),
            q1(
              "ag5c-plan-21",
              "advanced",
              "Two farmers grow the same crop. One keeps records and budgets, the other does not. Predict two ways the recording farmer is likely to do better.",
              text([
                "he can spot which expenses are too high and which crops earn most; he can plan next season using real figures",
                "he knows his profits and can improve decisions",
              ]),
              "He can spot problems and plan better with real figures",
              ["Records improve decisions.", "Infer benefits of records."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "weather-climate-and-crops",
          title: "Weather, climate and crops",
          summary:
            "Describe weather and climate, Kenya's climate zones, seasons and how they affect crop choice.",
          lesson: {
            objectives: [
              "Distinguish weather from climate",
              "Name the elements of weather",
              "Describe Kenya's climate zones and seasons",
              "Explain how climate affects crop choice",
            ],
            explanation: [
              "Weather is the state of the atmosphere at a particular time and place — hot or cold, raining or sunny. It changes from day to day. Climate is the average weather pattern of a place over many years. Kenya has different climates: the highlands are cool and wet, the Rift Valley is semi-arid, the coast is hot and humid, and north-eastern Kenya is very hot and dry.",
              "The elements of weather are temperature, rainfall, wind, humidity (water vapour in the air) and sunshine or cloud cover. Farmers watch these elements to plan planting, weeding, spraying and harvesting.",
              "Kenya has two main rainy seasons: the long rains from about March to May and the short rains from about October to December. The dry season runs roughly from June to September and again from January to February in many areas.",
              "Climate decides which crops can grow where. Maize, tea and potatoes do well in the cool wet highlands; sorghum, millet and cassava survive in dry areas; rice needs lots of water. During dry spells farmers use drought-tolerant crops, mulching, water harvesting and irrigation to protect their crops.",
            ],
            keyFacts: [
              {
                title: "Weather",
                statement: "The state of the atmosphere at a particular time and place.",
              },
              {
                title: "Climate",
                statement: "The average weather of a place over many years.",
              },
              {
                title: "Rainy seasons",
                statement: "Long rains March–May; short rains October–December.",
              },
              {
                title: "Drought crops",
                statement: "Sorghum, millet and cassava tolerate dry conditions.",
              },
            ],
            workedExample: {
              problem:
                "A region receives 300 mm of rain per year. Would maize or sorghum be the safer crop choice?",
              steps: [
                "Maize needs fairly reliable rainfall; 300 mm is low.",
                "Sorghum tolerates dry conditions, so it is safer.",
              ],
              answer: "Sorghum is the safer choice",
            },
            commonMistakes: [
              "Confusing weather with climate — weather is daily, climate is long-term",
              "Planting the same crop in dry and wet areas without checking rainfall",
              "Ignoring the seasons — planting at the wrong time wastes seed",
              "Thinking all of Kenya has the same rainfall",
            ],
            realLifeLink:
              "Kenyan farmers watch radio weather forecasts and plant with the rains; in dry areas they dig water pans and plant early-maturing, drought-resistant varieties.",
            diagrams: [zoneTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Weather",
              statement:
                "The condition of the atmosphere — temperature, rain, wind — at a particular time and place.",
            },
            {
              kind: "definition",
              title: "Climate",
              statement:
                "The average weather conditions of a place measured over many years.",
            },
            {
              kind: "principle",
              title: "Match crops to climate",
              statement:
                "Choose crops that suit the rainfall and temperature of the area.",
            },
          ],
          questions: [
            q1(
              "ag5c-weather-01",
              "foundation",
              "What is weather?",
              mcq(
                [
                  "The average climate over 50 years",
                  "The state of the atmosphere at a particular time and place",
                  "The type of soil in a field",
                  "The price of crops at market",
                ],
                1,
              ),
              "The state of the atmosphere at a particular time and place",
              ["Weather changes daily.", "Define weather."],
            ),
            q1(
              "ag5c-weather-02",
              "foundation",
              "What is climate?",
              mcq(
                [
                  "Rain on one particular day",
                  "The average weather pattern of a place over many years",
                  "A strong wind",
                  "The soil moisture",
                ],
                1,
              ),
              "The average weather pattern of a place over many years",
              ["Climate is long-term average weather.", "Define climate."],
            ),
            q1(
              "ag5c-weather-03",
              "foundation",
              "Which of the following is an element of weather?",
              mcq(
                ["Soil type", "Crop yield", "Rainfall", "Market price"],
                2,
              ),
              "Rainfall",
              ["Weather elements include rain, wind, temperature.", "Pick the weather element."],
            ),
            q1(
              "ag5c-weather-04",
              "foundation",
              "Kenya's long rains occur roughly between:",
              mcq(
                ["June and August", "March and May", "December and February", "October and December"],
                1,
              ),
              "March and May",
              ["Long rains are March–May.", "Recall the seasons."],
            ),
            q1(
              "ag5c-weather-05",
              "foundation",
              "Kenya's short rains occur roughly between:",
              mcq(
                ["March and May", "October and December", "June and August", "January and February"],
                1,
              ),
              "October and December",
              ["Short rains are October–December.", "Recall the seasons."],
            ),
            q1(
              "ag5c-weather-06",
              "foundation",
              "Which crop is best suited to dry areas of Kenya?",
              mcq(
                ["Rice", "Tea", "Sorghum", "Sugarcane"],
                2,
              ),
              "Sorghum",
              ["Sorghum tolerates little rainfall.", "Match crop to dry climate."],
            ),
            q1(
              "ag5c-weather-07",
              "foundation",
              "What is humidity?",
              mcq(
                [
                  "The speed of wind",
                  "The amount of water vapour in the air",
                  "The depth of soil",
                  "The height of a crop",
                ],
                1,
              ),
              "The amount of water vapour in the air",
              ["Humidity measures air moisture.", "Define humidity."],
            ),
            q1(
              "ag5c-weather-08",
              "standard",
              "Why do farmers listen to weather forecasts?",
              mcq(
                [
                  "To know market prices",
                  "To plan planting, spraying and harvesting",
                  "To choose farm tools",
                  "To count livestock",
                ],
                1,
              ),
              "To plan planting, spraying and harvesting",
              ["Forecasts guide farm work timing.", "Explain the use of forecasts."],
            ),
            q1(
              "ag5c-weather-09",
              "standard",
              "Heavy rain falls on a bare sloping field. What is the main danger and how can it be reduced?",
              mcq(
                [
                  "Soil erosion — controlled by ridges, cover crops or terraces",
                  "Too much sunshine — controlled by watering",
                  "Pest attack — controlled by spraying",
                  "Frost — controlled by mulching only",
                ],
                0,
              ),
              "Soil erosion — controlled by ridges, cover crops or terraces",
              ["Rain on bare slopes washes soil away.", "Link rain to erosion."],
            ),
            q1(
              "ag5c-weather-10",
              "standard",
              "A farm receives an average of 40 mm of rain each week for 10 weeks. What is the total rainfall?",
              num(400, "mm"),
              "400 mm",
              ["40 × 10 = 400", "Multiply weekly rain by number of weeks."],
            ),
            q1(
              "ag5c-weather-11",
              "standard",
              "Which trait makes sorghum and millet good crops for dry regions?",
              mcq(
                [
                  "They need lots of standing water",
                  "They tolerate low rainfall and store well",
                  "They only grow in swamps",
                  "They need no sun at all",
                ],
                1,
              ),
              "They tolerate low rainfall and store well",
              ["Drought crops survive with little water.", "Explain drought tolerance."],
            ),
            q1(
              "ag5c-weather-12",
              "standard",
              "Name two ways a farmer can conserve soil moisture during a dry season.",
              text([
                "mulching the soil; harvesting rainwater into pans or tanks",
                "mulching and water harvesting",
                "covering soil and storing rainwater",
              ]),
              "Mulching and rainwater harvesting",
              ["Both keep water in the soil.", "Name two moisture-saving methods."],
            ),
            q1(
              "ag5c-weather-13",
              "standard",
              "Why is it good to plant crops early with the onset of rains?",
              mcq(
                [
                  "The seeds are cheaper then",
                  "The crop gets water while young and matures before the dry spell",
                  "Weeds grow faster then",
                  "The soil is always dry",
                ],
                1,
              ),
              "The crop gets water while young and matures before the dry spell",
              ["Early planting uses the rains well.", "Explain timing."],
            ),
            q1(
              "ag5c-weather-14",
              "standard",
              "Compare the climate of the Kenyan highlands with that of north-eastern Kenya.",
              text([
                "highlands are cool with reliable rainfall; north-east is very hot and dry",
                "highlands cool and wet; north-east hot and dry",
              ]),
              "Highlands: cool and wet; north-east: hot and dry",
              ["Kenya has many climate zones.", "Compare two zones."],
            ),
            q1(
              "ag5c-weather-16",
              "advanced",
              "A region gets only about 300 mm of rain per year. Suggest two suitable crops and two farming practices for it.",
              text([
                "sorghum or millet; water harvesting into pans and mulching to keep moisture",
                "drought crops like sorghum; harvest rainwater and mulch",
              ]),
              "Sorghum/millet with rainwater harvesting and mulching",
              ["Match crops and practices to low rainfall.", "Apply climate knowledge."],
            ),
            bq({
              key: "ag5c-weather-17",
              difficulty: "advanced",
              prompt:
                "The table shows monthly rainfall for a farm. In which two months should the farmer plant so the crop receives the most rain while growing? Explain your choice.",
              answer: text([
                "plant in the two months just before the heaviest rainfall — e.g. if the heaviest rain is in April and May, plant in late February and March",
                "plant just before the wettest months so young plants get water",
              ]),
              finalAnswer: "Plant just before the wettest months",
              steps: [
                ["Read the data", "Find the months with the highest rainfall.", "M1"],
                ["Choose planting time", "Plant earlier so crops grow during the wet months.", "A1"],
              ],
              diagram: table(
                ["Month", "Rainfall (mm)"],
                [
                  ["Jan", "20"],
                  ["Feb", "30"],
                  ["Mar", "80"],
                  ["Apr", "150"],
                  ["May", "140"],
                  ["Jun", "20"],
                ],
              ),
            }),
            q1(
              "ag5c-weather-18",
              "advanced",
              "Climate change is making rainfall less predictable in many parts of Kenya. Explain two ways farmers can adapt.",
              text([
                "plant drought-tolerant crops and harvest/store rainwater; also plant early-maturing varieties",
                "use drought-resistant crops and conserve water",
              ]),
              "Grow drought-tolerant crops and conserve/store water",
              ["Adapt crops and water use to uncertainty.", "Evaluate adaptation."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "marketing-and-value-addition",
      title: "Marketing Produce and Value Addition",
      description:
        "Sell farm produce through different channels and add value by processing it into better products.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "marketing-produce",
          title: "Marketing agricultural produce",
          summary:
            "Describe channels for selling produce, grading and packing, and how to get better prices.",
          lesson: {
            objectives: [
              "Define marketing and name channels for selling produce",
              "Explain grading, sorting and packing",
              "Describe the role of brokers, markets and cooperatives",
            ],
            explanation: [
              "Marketing means selling farm produce to buyers for money. Farmers can sell at the farm gate, in the local market, to brokers (middlemen), through a cooperative, or under a contract with a buyer such as a supermarket or processor.",
              "Selling at the farm gate is easy but prices are usually lowest because the buyer knows the farmer has no transport. Taking produce to the market can earn more but costs transport, time and market fees. Brokers buy from farmers and resell at a profit — convenient but they pay less. Cooperatives pool produce so members sell in bulk and bargain for better prices.",
              "Grading means sorting produce by size, colour and quality. Buyers pay more for clean, well-graded produce. Packing in crates, baskets or bags protects produce from damage during transport and makes it look attractive. Harvesting early in the morning keeps vegetables fresh and longer-lasting.",
              "To get better prices, farmers should harvest at the right time, sort and grade carefully, pack produce properly, compare prices in different markets, and consider joining a cooperative or signing a contract that guarantees a price.",
            ],
            keyFacts: [
              {
                title: "Marketing channels",
                statement: "Farm gate, local market, broker, cooperative, contract buyer.",
              },
              {
                title: "Grading",
                statement: "Sorting produce by quality so buyers pay more.",
              },
              {
                title: "Packing",
                statement: "Crates and baskets protect produce and ease transport.",
              },
              {
                title: "Cooperatives",
                statement: "Groups that sell pooled produce in bulk for better prices.",
              },
            ],
            workedExample: {
              problem:
                "A farmer sells 20 crates of tomatoes at KSh 800 per crate. What is the total income?",
              steps: [
                "Total income = number of crates × price per crate.",
                "Total income = 20 × 800 = KSh 16,000.",
              ],
              answer: "KSh 16,000",
            },
            commonMistakes: [
              "Selling everything at the farm gate without comparing prices",
              "Not sorting produce — mixed quality lowers the price",
              "Packing loosely so produce is damaged in transport",
              "Accepting the first price a broker offers without bargaining",
            ],
            realLifeLink:
              "In Kenya, many farmers sell through cooperatives like the Kenya Coffee and Dairy Board channels, or directly to supermarkets and processors under contract.",
            diagrams: [channelTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Marketing",
              statement:
                "Selling farm produce to buyers for money through a chosen channel.",
            },
            {
              kind: "property",
              title: "Grading and packing",
              statement:
                "Quality sorting and proper packing raise the price buyers are willing to pay.",
            },
            {
              kind: "principle",
              title: "Compare before selling",
              statement:
                "Compare prices and channels before choosing where to sell.",
            },
          ],
          questions: [
            q1(
              "ag5c-market-01",
              "foundation",
              "What does marketing of farm produce mean?",
              mcq(
                [
                  "Growing more crops",
                  "Selling produce to buyers for money",
                  "Storing grain in a silo",
                  "Feeding animals",
                ],
                1,
              ),
              "Selling produce to buyers for money",
              ["Marketing is selling produce.", "Define the term."],
            ),
            q1(
              "ag5c-market-02",
              "foundation",
              "Selling at the farm gate means:",
              mcq(
                [
                  "The farmer travels to the city",
                  "The buyer comes to the farm to buy produce",
                  "Produce is exported by air",
                  "The farmer gives produce away",
                ],
                1,
              ),
              "The buyer comes to the farm to buy produce",
              ["Farm gate means buying at the farm.", "Define the channel."],
            ),
            q1(
              "ag5c-market-03",
              "foundation",
              "What is a broker or middleman?",
              mcq(
                [
                  "A farmer who grows crops",
                  "A person who buys from farmers and resells at a profit",
                  "A type of fertiliser",
                  "A market building",
                ],
                1,
              ),
              "A person who buys from farmers and resells at a profit",
              ["Middlemen resell for profit.", "Define broker."],
            ),
            q1(
              "ag5c-market-04",
              "foundation",
              "What is a cooperative?",
              mcq(
                [
                  "A single large farm",
                  "A group of farmers who pool produce and sell together",
                  "A government office",
                  "A type of crop",
                ],
                1,
              ),
              "A group of farmers who pool produce and sell together",
              ["Cooperatives sell in bulk.", "Define cooperative."],
            ),
            q1(
              "ag5c-market-05",
              "foundation",
              "Why do farmers sort and grade their produce?",
              mcq(
                [
                  "To make it look messy",
                  "Buyers pay more for clean, good-quality produce",
                  "To confuse the buyers",
                  "To dry it faster",
                ],
                1,
              ),
              "Buyers pay more for clean, good-quality produce",
              ["Grading raises the price.", "Explain grading."],
            ),
            q1(
              "ag5c-market-06",
              "foundation",
              "What is a market?",
              mcq(
                [
                  "A place where buyers and sellers meet to trade",
                  "A farm tool",
                  "A store for animals",
                  "A type of rain",
                ],
                0,
              ),
              "A place where buyers and sellers meet to trade",
              ["Markets bring buyers and sellers together.", "Define market."],
            ),
            q1(
              "ag5c-market-07",
              "foundation",
              "Why is produce packed in crates or baskets?",
              mcq(
                [
                  "To make it heavier",
                  "To protect it from damage and ease transport",
                  "To hide it from buyers",
                  "To stop it from growing",
                ],
                1,
              ),
              "To protect it from damage and ease transport",
              ["Packing protects produce.", "Explain packing."],
            ),
            q1(
              "ag5c-market-08",
              "standard",
              "What is the main advantage of selling graded tomatoes in crates at the market?",
              mcq(
                [
                  "They sell for less",
                  "Buyers pay more for good quality and packing",
                  "They need no water",
                  "They last forever",
                ],
                1,
              ),
              "Buyers pay more for good quality and packing",
              ["Quality plus packing raises price.", "Apply marketing rules."],
            ),
            q1(
              "ag5c-market-09",
              "standard",
              "Why do cooperatives usually get better prices than individual farmers?",
              mcq(
                [
                  "They sell smaller amounts",
                  "Bulk selling gives bargaining power with buyers",
                  "They grow different crops",
                  "They use no records",
                ],
                1,
              ),
              "Bulk selling gives bargaining power with buyers",
              ["Bulk = better bargaining.", "Explain cooperative prices."],
            ),
            q1(
              "ag5c-market-10",
              "standard",
              "A farmer sells 20 crates of tomatoes at KSh 800 per crate. What is the total income?",
              num(16000, "KSh"),
              "KSh 16,000",
              ["20 × 800 = 16,000", "Multiply crates by price."],
            ),
            q1(
              "ag5c-market-11",
              "standard",
              "Name two problems farmers face when selling produce at a local market.",
              text([
                "low prices from middlemen; losses from poor storage or transport",
                "low prices and damaged or spoiled produce",
                "transport costs and low demand",
              ]),
              "Low prices and losses/damage of produce",
              ["Identify two selling problems.", "List two challenges."],
            ),
            q1(
              "ag5c-market-12",
              "standard",
              "What is contract farming?",
              mcq(
                [
                  "Farming without a contract",
                  "A farmer agrees in advance to supply a buyer at an agreed price",
                  "Growing only one crop",
                  "Selling animals only",
                ],
                1,
              ),
              "A farmer agrees in advance to supply a buyer at an agreed price",
              ["Contracts fix price and supply.", "Define contract farming."],
            ),
            bq({
              key: "ag5c-market-13",
              difficulty: "standard",
              prompt:
                "Explain why selling fresh, crisp vegetables early in the morning can earn a farmer a better price than selling wilted vegetables in the afternoon.",
              answer: text([
                "fresh vegetables look and taste better so buyers pay more; wilted ones are less attractive and may be rejected or sold cheaply",
                "fresh produce is more attractive and keeps longer",
              ]),
              finalAnswer: "Fresh produce attracts better prices",
              steps: [
                ["Freshness", "Crisp vegetables are more attractive to buyers.", "M1"],
                ["Price", "Buyers pay more for fresh; wilted ones sell cheap or spoil.", "A1"],
              ],
            }),
            q1(
              "ag5c-market-15",
              "standard",
              "Why should farmers harvest vegetables early in the morning for market?",
              mcq(
                [
                  "Prices are lowest then",
                  "Vegetables stay fresh and lose less water",
                  "Buyers sleep then",
                  "Weeds grow faster",
                ],
                1,
              ),
              "Vegetables stay fresh and lose less water",
              ["Cool morning keeps produce fresh.", "Explain harvest timing."],
            ),
            q1(
              "ag5c-market-16",
              "advanced",
              "A farmer can sell 100 kg of maize at the farm gate for KSh 35 per kg, or take it to the market for KSh 45 per kg but spends KSh 600 on transport. Which option earns more and by how much?",
              text([
                "farm gate: 3,500 KSh; market: 4,500 − 600 = 3,900 KSh, so the market earns 400 KSh more",
                "market earns about 400 KSh more after transport",
              ]),
              "Market sale earns about KSh 400 more after transport",
              ["Compare both options net of costs.", "Calculate and compare."],
            ),
            bq({
              key: "ag5c-market-17",
              difficulty: "advanced",
              prompt:
                "A tomato farmer loses about 30% of his harvest because tomatoes are packed loosely and transported badly. Suggest three improvements to reduce these losses.",
              answer: text([
                "sort and grade tomatoes; pack them gently in crates with cushioning; transport early in the morning on a covered vehicle",
                "grade, pack gently in crates, transport early and covered",
              ]),
              finalAnswer: "Grade, pack gently, and transport early and covered",
              steps: [
                ["Improvement one", "Sort and grade to remove damaged fruit.", "M1"],
                ["Improvements two and three", "Pack gently in crates; transport early and covered.", "A1"],
              ],
            }),
            q1(
              "ag5c-market-18",
              "advanced",
              "Compare selling produce to a broker versus joining a cooperative. Give two differences.",
              text([
                "broker pays lower prices immediately; cooperative sells in bulk for better prices but may pay later",
                "broker: quick but low price; cooperative: better price but slower payment",
              ]),
              "Broker pays less but quickly; cooperative pays better but may take longer",
              ["Weigh price against convenience and time.", "Compare channels."],
            ),
            q1(
              "ag5c-market-19",
              "advanced",
              "A farmer always sells his sukuma wiki to the same broker at a fixed low price. Explain two reasons this may not be the best marketing decision.",
              text([
                "he may get better prices elsewhere or by bargaining; he has no choice if the broker stops buying — he should compare prices and maybe join a cooperative",
                "he might earn more elsewhere and risks depending on one buyer",
              ]),
              "He may earn more elsewhere and risks depending on one buyer",
              ["Single channel carries risk.", "Evaluate the decision."],
            ),
            q1(
              "ag5c-market-20",
              "advanced",
              "Under a contract, a farmer agrees to supply a processor 500 kg of tomatoes at KSh 30 per kg, but only delivers 400 kg because of a drought. If the contract penalty is KSh 2 per kg short, calculate the penalty.",
              num(200, "KSh"),
              "KSh 200",
              ["Shortfall = 500 − 400 = 100 kg; penalty = 100 × 2 = 200", "Find shortfall then multiply by penalty."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "value-addition-and-processing",
          title: "Value addition and processing",
          summary:
            "Explain value addition, processing and preservation methods, and the benefits for farmers.",
          lesson: {
            objectives: [
              "Define value addition and give examples",
              "Describe processing and preservation methods",
              "Explain the benefits of value addition",
            ],
            explanation: [
              "Value addition means processing raw farm produce into products that are worth more money. Raw maize grain can be milled into flour; mangoes can become juice or dried slices; milk can become yoghurt, ghee or cheese; tomatoes can become sauce. The finished product usually sells for much more than the raw produce.",
              "Processing includes milling, juicing, cooking into sauces, making jams and jellies, and fermenting milk into yoghurt or maas. Preservation methods keep produce edible for longer: drying (maize, fruits, fish), salting or curing (meat, fish), smoking (fish, meat), fermenting (milk into yoghurt) and bottling or canning (juices, sauces).",
              "Drying removes water so mould and insects cannot grow; it also makes produce lighter and easier to store and transport. Salting draws out moisture so bacteria cannot multiply. Smoking adds flavour and preserves fish and meat. Fermenting uses bacteria to turn milk sour — safe and nutritious — as in yoghurt and maas.",
              "Value addition benefits farmers in several ways: higher prices, less waste because produce lasts longer, food available in the dry season, new jobs in processing and transport, and products that can be exported. A farmer who sells fresh milk for a little money may earn much more by selling yoghurt or ghee.",
            ],
            keyFacts: [
              {
                title: "Value addition",
                statement: "Processing raw produce into products worth more money.",
              },
              {
                title: "Preservation",
                statement: "Drying, salting, smoking, fermenting and canning keep food safe longer.",
              },
              {
                title: "Benefits",
                statement: "Higher prices, less waste, year-round food and new jobs.",
              },
              {
                title: "Examples",
                statement: "Maize flour, mango juice, yoghurt, tomato sauce, smoked fish.",
              },
            ],
            workedExample: {
              problem:
                "A farmer sells 50 kg of fresh tomatoes at KSh 40 per kg, or processes them into sauce that sells for KSh 3,000. How much more does processing earn?",
              steps: [
                "Fresh sale: 50 × 40 = KSh 2,000.",
                "Processed sale: KSh 3,000.",
                "Difference: 3,000 − 2,000 = KSh 1,000 more.",
              ],
              answer: "KSh 1,000 more",
            },
            commonMistakes: [
              "Thinking value addition means only selling",
              "Using unclean water or containers when processing — this causes disease",
              "Drying produce in the rain or on dirty surfaces",
              "Ignoring the cost of processing — it can be expensive",
            ],
            realLifeLink:
              "Kenyan women groups process mangoes into juice and dried slices, milk into yoghurt and ghee, and fish into smoked and dried products sold in towns and exported.",
            diagrams: [valueTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Value addition",
              statement:
                "Turning raw farm produce into processed products that sell for more.",
            },
            {
              kind: "property",
              title: "Preservation",
              statement:
                "Removing water, adding salt or smoking stops decay and extends storage life.",
            },
            {
              kind: "principle",
              title: "Clean processing",
              statement:
                "Use clean water, hands and containers to keep processed food safe.",
            },
          ],
          questions: [
            q1(
              "ag5c-value-01",
              "foundation",
              "What is value addition?",
              mcq(
                [
                  "Selling raw produce cheaply",
                  "Processing raw produce into products worth more money",
                  "Adding water to crops",
                  "Counting the harvest",
                ],
                1,
              ),
              "Processing raw produce into products worth more money",
              ["Value addition raises the product's value.", "Define the term."],
            ),
            q1(
              "ag5c-value-02",
              "foundation",
              "Why are maize grains dried after harvest?",
              mcq(
                [
                  "To make them heavier",
                  "To preserve them and stop mould and insects",
                  "To change their colour",
                  "To sell them fresh",
                ],
                1,
              ),
              "To preserve them and stop mould and insects",
              ["Drying removes moisture pests need.", "Explain drying."],
            ),
            q1(
              "ag5c-value-03",
              "foundation",
              "Milling maize grain into flour is an example of:",
              mcq(["Marketing", "Value addition", "Irrigation", "Weeding"], 1),
              "Value addition",
              ["Processing raises value.", "Classify the activity."],
            ),
            q1(
              "ag5c-value-05",
              "foundation",
              "Which method is used to preserve fish?",
              mcq(
                ["Smoking or salting", "Irrigation", "Broadcasting", "Ploughing"],
                0,
              ),
              "Smoking or salting",
              ["Smoking and salting preserve fish.", "Recall preservation."],
            ),
            q1(
              "ag5c-value-06",
              "foundation",
              "What is the main benefit of value addition for a farmer?",
              mcq(
                [
                  "Lower prices",
                  "Higher selling prices for processed products",
                  "More weeds",
                  "Less food",
                ],
                1,
              ),
              "Higher selling prices for processed products",
              ["Processed products earn more.", "Recall the benefit."],
            ),
            q1(
              "ag5c-value-07",
              "foundation",
              "Yoghurt is made from:",
              mcq(
                ["Maize grain", "Milk", "Cassava", "Sorghum"],
                1,
              ),
              "Milk",
              ["Yoghurt is processed milk.", "Recall the raw material."],
            ),
            q1(
              "ag5c-value-08",
              "standard",
              "Why is it better to dry fruits before selling them?",
              mcq(
                [
                  "Fresh fruits are always rejected",
                  "Dried fruits do not rot and can be sold later at a good price",
                  "Drying makes them taste bitter",
                  "It is faster than selling fresh",
                ],
                1,
              ),
              "Dried fruits do not rot and can be sold later at a good price",
              ["Drying preserves and extends selling time.", "Explain the benefit."],
            ),
            q1(
              "ag5c-value-09",
              "standard",
              "Which of the following is an example of fermentation?",
              mcq(
                ["Sun-drying maize", "Making yoghurt or maas from milk", "Ploughing a field", "Weeding vegetables"],
                1,
              ),
              "Making yoghurt or maas from milk",
              ["Fermentation uses bacteria on milk.", "Identify fermentation."],
            ),
            q1(
              "ag5c-value-10",
              "standard",
              "A farmer's 50 kg of fresh tomatoes sell for KSh 2,000, but as sauce they sell for KSh 3,000. How much more does processing earn?",
              num(1000, "KSh"),
              "KSh 1,000",
              ["3,000 − 2,000 = 1,000", "Subtract fresh-sale value from processed value."],
            ),
            q1(
              "ag5c-value-11",
              "standard",
              "Name two benefits of value addition for a farmer.",
              text([
                "higher selling price; less waste because produce lasts longer",
                "better prices and longer storage of produce",
                "more money and less spoilage",
              ]),
              "Higher prices and less waste/longer storage",
              ["Value addition raises price and shelf life.", "List two benefits."],
            ),
            q1(
              "ag5c-value-12",
              "standard",
              "Which of the following is NOT value addition?",
              mcq(
                [
                  "Milling maize into flour",
                  "Making mango juice",
                  "Selling raw maize grain as harvested",
                  "Making yoghurt from milk",
                ],
                2,
              ),
              "Selling raw maize grain as harvested",
              ["Raw sales add no processing value.", "Pick the non-example."],
            ),
            bq({
              key: "ag5c-value-13",
              difficulty: "standard",
              prompt:
                "Describe the steps to make dried mangoes from ripe mangoes.",
              answer: text([
                "harvest ripe mangoes, wash and peel or slice them, sun-dry the slices until hard, then pack and store them",
                "wash, slice, sun-dry, pack",
              ]),
              finalAnswer: "Wash, slice, sun-dry, then pack",
              steps: [
                ["Preparation", "Wash ripe mangoes and peel or slice them.", "M1"],
                ["Drying and packing", "Sun-dry until hard, then pack and store.", "A1"],
              ],
            }),
            q1(
              "ag5c-value-14",
              "standard",
              "How does salting help preserve meat or fish?",
              mcq(
                [
                  "It adds water",
                  "It draws out moisture so bacteria cannot grow",
                  "It makes them heavier",
                  "It stops them from being eaten",
                ],
                1,
              ),
              "It draws out moisture so bacteria cannot grow",
              ["Salt removes the water germs need.", "Explain salting."],
            ),
            q1(
              "ag5c-value-15",
              "standard",
              "Name two value-added products that can be made from milk.",
              text([
                "yoghurt and ghee (also butter or cheese)",
                "yoghurt and cheese",
                "ghee and butter",
              ]),
              "Yoghurt and ghee/butter/cheese",
              ["Milk processes into many products.", "Name two products."],
            ),
            q1(
              "ag5c-value-16",
              "advanced",
              "Explain two advantages a dairy farmer gains by processing milk into yoghurt or ghee instead of selling fresh milk daily.",
              text([
                "processed products earn higher prices; milk that would spoil can be stored and sold later",
                "higher income and less waste",
              ]),
              "Higher prices and less waste of milk",
              ["Compare fresh sale with processing.", "Evaluate value addition."],
             ),
            bq({
              key: "ag5c-value-17",
              difficulty: "advanced",
              prompt:
                "A farmer wants to start a fruit-juice business. List three things she needs before she can start.",
              answer: text([
                "clean water and clean equipment; enough fruit supply; buyers or a market for the juice",
                "clean water, equipment, fruit supply and a market",
              ]),
              finalAnswer: "Clean water/equipment, fruit supply and a market",
              steps: [
                ["Hygiene", "Clean water, hands and equipment for safe juice.", "M1"],
                ["Supply and market", "Enough fruit and buyers for the product.", "A1"],
              ],
            }),
            q1(
              "ag5c-value-18",
              "advanced",
              "Why does value addition create jobs in a community?",
              text([
                "processing needs workers to prepare, pack and transport products; selling them needs shopkeepers and sellers",
                "processors, transporters and sellers all get work",
              ]),
              "It creates work in processing, transport and selling",
              ["Processing chains employ people.", "Infer employment effects."],
            ),
            q1(
              "ag5c-value-19",
              "advanced",
              "A farmer dries 100 kg of mangoes into 20 kg of dried mangoes that sell for KSh 400 per kg. Fresh mangoes sell for KSh 30 per kg. Which earns more?",
              text([
                "fresh: 100 × 30 = 3,000 KSh; dried: 20 × 400 = 8,000 KSh, so dried mangoes earn 5,000 KSh more",
                "dried earns about 5,000 KSh more",
              ]),
              "Dried mangoes earn about KSh 5,000 more",
              ["Compare both sales values.", "Calculate and compare."],
            ),
            q1(
              "ag5c-value-20",
              "advanced",
              "Explain why drying or smoking fish is especially important for fishing communities.",
              text([
                "fish spoils quickly; drying or smoking preserves it so it can be stored, transported and sold later — reducing waste and earning more",
                "it keeps fish edible longer so it can be sold later",
              ]),
              "It preserves fish for storage and later sale",
              ["Preservation extends fish shelf life.", "Evaluate for fishers."],
            ),
          ],
        }),
      ],
    },
  ],
};
