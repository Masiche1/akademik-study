import type { StrandSeed } from "../../types.ts";
import { bq, flow, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";

/* KICD Grade 5 Social Studies (Upper Primary), expansion strand C.
 * Strand: Kenya's Physical Features, Water and Tourism. Covers
 * mountains, lakes, rivers, dams, weather forecasting, tourism and
 * wildlife protection. Kenyan context. Question keys use the ss5c- prefix. */

const physicalTable = table(
  ["Physical feature", "Where in Kenya", "Example"],
  [
    ["Mountains", "Western and central Kenya", "Mount Kenya, Aberdare Range"],
    ["Rift Valley", "Runs north to south", "Naivasha, Nakuru area"],
    ["Lakes", "Rift Valley and western Kenya", "Lake Victoria, Lake Turkana"],
    ["Plains", "Eastern and coastal Kenya", "Tsavo, Athi plains"],
    ["Arid lands", "Northern and north-eastern Kenya", "Turkana, Mandera region"],
  ],
  "Major physical features of Kenya",
);

const lakesTable = table(
  ["Water body", "Type", "Importance"],
  [
    ["Lake Victoria", "Freshwater lake", "Source of Nile, fishing, trade"],
    ["Lake Turkana", "Soda lake", "Birdlife, fishing, tourism"],
    ["Lake Nakuru", "Soda lake", "Flamingos, tourism, fishing"],
    ["Lake Naivasha", "Freshwater lake", "Flowers, fishing, tourism"],
    ["Tana River", "River", "Hydroelectric power, irrigation"],
  ],
  "Important lakes and rivers of Kenya",
);

const forecastFlow = flow(
  "How a weather forecast is made",
  [
    ["Collect data", "Instruments record temperature, rain, wind and pressure."],
    ["Analyse patterns", "Meteorologists study how the data changes over time."],
    ["Predict", "Scientists forecast what the weather will do next."],
    ["Report", "Forecasts are shared on radio, TV, phones and notice boards."],
    ["Act", "People prepare for rain, heat or storms."],
  ],
);

const tourismFlow = flow(
  "Benefits of tourism in Kenya",
  [
    ["Visit parks", "Tourists see lions, elephants, giraffes and landscapes."],
    ["Jobs created", "Guides, drivers, cooks and lodge staff earn income."],
    ["Money earned", "Park fees and spending bring money to the country."],
    ["Conservation", "Tourism money funds protection of animals and parks."],
    ["Communities gain", "Local people get schools, water and roads from tourism income."],
  ],
);

/* ------------------------------------------------------------------ */
/* Strand: Kenya's Physical Features, Water and Tourism                */
/* ------------------------------------------------------------------ */

export const socialStudies5ExpandC: StrandSeed = {
  slug: "physical-features-water-and-tourism",
  title: "Physical Features, Water and Tourism",
  subStrands: [
    {
      slug: "physical-features-and-water",
      title: "Physical Features and Water Resources",
      description:
        "Describe Kenya's major physical features, its lakes and rivers, and explain the importance of water bodies.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "kenya-physical-features",
          title: "Kenya's physical features",
          summary:
            "Identify mountains, the Rift Valley, lakes, plains and arid lands in Kenya and explain what each is used for.",
          lesson: {
            objectives: [
              "Name Kenya's major physical features",
              "Locate mountains, lakes, plains and arid lands",
              "Explain how people use different physical features",
            ],
            explanation: [
              "Kenya has varied physical features because it lies near the equator and along the East African Rift System. The Great Rift Valley runs through the country from north to south, creating lakes and fertile land along its floor.",
              "Kenya has several mountain ranges. Mount Kenya is the highest peak at about 5,199 metres. The Aberdare Range and the Mau Escarpment also receive heavy rain and are important for tea, coffee and water towers.",
              "The coastal plain and eastern Kenya have wide plains used for ranching and farming. Northern and north-eastern Kenya are arid and semi-arid lands with little rainfall, used mainly for nomadic pastoralism.",
              "Physical features influence where people live, what they grow and how they earn a living. Mountains and highlands get rain and grow tea; plains suit crops and livestock; arid lands suit hardy animals like camels and goats.",
            ],
            keyFacts: [
              { title: "Mount Kenya", statement: "Kenya's highest mountain, about 5,199 metres." },
              { title: "Rift Valley", statement: "A deep valley running north to south through Kenya." },
              { title: "Arid lands", statement: "Dry areas in northern Kenya with little rain." },
              { title: "Physical features", statement: "Natural features like mountains, lakes, plains and deserts." },
            ],
            workedExample: {
              problem: "What is the highest mountain in Kenya?",
              steps: [
                "Kenya's mountains include Mount Kenya and the Aberdare Range.",
                "Mount Kenya is the highest at about 5,199 metres.",
              ],
              answer: "Mount Kenya",
            },
            commonMistakes: [
              "Confusing Mount Kilimanjaro (Tanzania) with Mount Kenya",
              "Thinking all of Kenya is flat",
              "Forgetting that the Rift Valley has many lakes",
            ],
            realLifeLink:
              "Tea is grown on the slopes of the Aberdare Range and around Mount Kenya because the highlands are cool and wet.",
            diagrams: [physicalTable],
          },
          principles: [
            { kind: "definition", title: "Physical feature", statement: "A natural feature of the land such as a mountain, lake, valley, plain or desert." },
            { kind: "principle", title: "Feature and livelihood", statement: "People use different physical features for different activities." },
          ],
          questions: [
            q1(
              "ss5c-phys-01",
              "foundation",
              "What is a physical feature?",
              mcq([
                "A building made by people",
                "A natural feature of the land such as a mountain or lake",
                "A type of crop",
                "A road or railway",
              ], 1),
              "A natural feature of the land such as a mountain or lake",
              ["Physical features are natural, not man-made."],
            ),
            q1(
              "ss5c-phys-02",
              "foundation",
              "The highest mountain in Kenya is:",
              mcq(["Mount Elgon", "Mount Kenya", "Kilimanjaro", "Mount Longonot"], 1),
              "Mount Kenya",
              ["Mount Kenya is about 5,199 metres high; Kilimanjaro is in Tanzania."],
            ),
            q1(
              "ss5c-phys-03",
              "foundation",
              "The Great Rift Valley runs through Kenya in which direction?",
              mcq(["East to west", "North to south", "Only along the coast", "In circles"], 1),
              "North to south",
              ["The Rift Valley runs from north to south."],
            ),
            q1(
              "ss5c-phys-04",
              "foundation",
              "The dry lands of northern and north-eastern Kenya are called:",
              mcq(["Rainforest", "Arid and semi-arid lands", "Wetlands", "Highlands"], 1),
              "Arid and semi-arid lands",
              ["Northern Kenya receives very little rain."],
            ),
            q1(
              "ss5c-phys-06",
              "foundation",
              "Tea is mainly grown in which part of Kenya?",
              mcq(["Deserts", "Highlands and mountainsides", "Beaches", "Lake shores only"], 1),
              "Highlands and mountainsides",
              ["Cool wet highlands suit tea."],
            ),
            q1(
              "ss5c-phys-07",
              "foundation",
              "Study the table. Which feature is a deep valley running through Kenya?",
              mcq(["Mountains", "Rift Valley", "Plains", "Arid lands"], 1),
              "Rift Valley",
              ["The Rift Valley is a deep valley."],
              physicalTable,
            ),
            q1(
              "ss5c-phys-08",
              "standard",
              "Why is Mount Kenya important to Kenya?",
              mcq([
                "It is a border with another country",
                "It is a major water tower and tourism site",
                "It produces the most fish",
                "It is the only place with roads",
              ], 1),
              "It is a major water tower and tourism site",
              ["Mount Kenya feeds rivers and attracts climbers."],
            ),
            q1(
              "ss5c-phys-09",
              "standard",
              "Which activity is most suitable for Kenya's arid northern lands?",
              mcq(["Tea growing", "Nomadic pastoralism", "Rice farming", "Logging"], 1),
              "Nomadic pastoralism",
              ["Hardy animals like camels and goats suit dry lands."],
            ),
            bq({
              key: "ss5c-phys-10",
              difficulty: "standard",
              prompt: "Explain how physical features affect where people live in Kenya.",
              answer: text([
                "people live where there is water, good soil and moderate climate",
                "highlands and near lakes are densely populated because of farming",
                "arid northern lands are sparsely populated due to little rain",
              ]),
              finalAnswer: "People settle where water, soil and climate allow farming and living",
              steps: [
                ["Physical features such as water, soil and climate determine where people can live.", "Link features to settlement.", "M1"],
                ["e.g. highlands near water are populated for farming while arid lands are sparsely settled.", "Award for a correct example linking feature to settlement.", "A1"],
              ],
            }),
            q1(
              "ss5c-phys-11",
              "standard",
              "The Mau Escarpment and Aberdare Range are important mainly because they:",
              text([
                "are tourist beaches",
                "receive heavy rain and are water towers for rivers",
                "have the largest cities",
                "are used for mining gold",
              ]),
              "They receive heavy rain and act as water towers for rivers",
              ["Water towers feed Kenya's rivers."],
            ),
            q1(
              "ss5c-phys-12",
              "standard",
              "Name two physical features found in the Rift Valley region.",
              text([
                "lakes and volcanic hills",
                "lakes like Nakuru and Naivasha and escarpments",
                "deep lakes and steep valley walls",
              ]),
              "e.g. lakes (Nakuru, Naivasha) and escarpments",
              ["Must give two Rift Valley features."],
            ),
            q1(
              "ss5c-phys-13",
              "standard",
              "Why do plains in eastern Kenya suit cattle ranching?",
              text([
                "plains have open grassland for grazing and little rainfall suits hardy animals",
                "the grass is thick and there is plenty of rain",
                "plains are near the coast for exports",
              ]),
              "Open grassland and dry conditions suit cattle and other livestock",
              ["Must mention grassland and suitable conditions."],
            ),
            q1(
              "ss5c-phys-14",
              "advanced",
              "Compare how people use highlands and arid lands in Kenya.",
              text([
                "highlands: tea, coffee, crops due to rain; arid lands: livestock and nomadic herding",
                "highlands grow crops while arid lands keep camels and goats",
                "rainy highlands suit farming, dry north suits pastoralism",
              ]),
              "Highlands support crop farming while arid lands support pastoralism",
              ["Must contrast the two uses."],
            ),
            q1(
              "ss5c-phys-15",
              "advanced",
              "The Rift Valley has many lakes. Explain one reason why this happened.",
              text([
                "the valley floor dropped and rainwater collected in depressions forming lakes",
                "volcanic activity and land movement created basins that filled with water",
                "the Great Rift is a fault where land sank, creating lake basins",
              ]),
              "Land movement along the Rift created basins that filled with water to form lakes",
              ["Must explain the geological cause."],
            ),
            q1(
              "ss5c-phys-16",
              "advanced",
              "A new road is planned through northern Kenya. What physical challenges might builders face?",
              text([
                "arid terrain, few rivers for water, and long distances between settlements",
                "hot dry conditions, sandy soil and sparse water sources",
                "desert conditions make construction difficult and water scarce",
              ]),
              "e.g. arid terrain, scarce water and long distances between settlements",
              ["Must name at least two challenges."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "lakes-rivers-and-dams",
          title: "Lakes, rivers and dams",
          summary:
            "Name Kenya's major lakes and rivers and explain the importance of dams and water bodies.",
          lesson: {
            objectives: [
              "Name the major lakes and rivers of Kenya",
              "Explain the importance of water bodies",
              "Describe the role of dams such as Masinga and Turkwel",
            ],
            explanation: [
              "Kenya has many lakes. Lake Victoria is the largest lake in Africa and Kenya's largest, shared with Uganda and Tanzania. Lake Turkana in the north is the world's largest permanent desert lake. The Rift Valley lakes include Nakuru, Naivasha, Elementaita and Baringo.",
              "Kenya's longest river is the Tana River, which flows from Mount Kenya to the Indian Ocean and provides water for irrigation. Other rivers include the Athi, Ewaso Ng'iro and Nzoia.",
              "Dams store water and generate electricity. Masinga Dam on the Tana River is Kenya's largest hydroelectric dam. Turkwel Dam in West Pokot was built to supply water to farms in Kerio Valley.",
              "Water bodies are important for drinking, fishing, transport, hydroelectric power and tourism. Soda lakes like Nakuru and Bogoria attract flamingos and other birds, making them tourist attractions.",
            ],
            keyFacts: [
              { title: "Lake Victoria", statement: "Africa's largest lake, shared by Kenya, Uganda and Tanzania." },
              { title: "Lake Turkana", statement: "World's largest permanent desert lake, in northern Kenya." },
              { title: "Tana River", statement: "Kenya's longest river, used for hydroelectric power." },
              { title: "Masinga Dam", statement: "Kenya's largest hydroelectric dam on the Tana River." },
            ],
            workedExample: {
              problem: "What is the importance of Lake Victoria to Kenya?",
              steps: [
                "Lake Victoria is the largest lake in Africa.",
                "It supports fishing, transport and is the source of the Nile.",
              ],
              answer: "Fishing, transport, trade and the source of the Nile",
            },
            commonMistakes: [
              "Confusing Lake Victoria with Lake Victoria Nyanza",
              "Thinking dams are built only for fishing",
              "Forgetting that soda lakes attract flamingos",
            ],
            realLifeLink:
              "Fish from Lake Victoria and Lake Turkana are sold in markets across Kenya and exported to neighbouring countries.",
            diagrams: [lakesTable],
          },
          principles: [
            { kind: "definition", title: "Dam", statement: "A barrier built across a river to store water or generate electricity." },
            { kind: "principle", title: "Water value", statement: "Lakes and rivers provide water, food, power and income." },
          ],
          questions: [
            q1(
              "ss5c-water-01",
              "foundation",
              "The largest lake in Kenya and Africa is:",
              mcq(["Lake Turkana", "Lake Victoria", "Lake Nakuru", "Lake Naivasha"], 1),
              "Lake Victoria",
              ["Lake Victoria is Africa's largest lake."],
            ),
            q1(
              "ss5c-water-02",
              "foundation",
              "Kenya's longest river is:",
              mcq(["Athi River", "Tana River", "Nzoia River", "Ewaso Ng'iro"], 1),
              "Tana River",
              ["The Tana flows from Mount Kenya to the ocean."],
            ),
            q1(
              "ss5c-water-03",
              "foundation",
              "Lake Turkana is famous for being:",
              mcq([
                "The world's largest permanent desert lake",
                "The smallest lake in Kenya",
                "A freshwater lake in the highlands",
                "A lake made by people",
              ], 0),
              "The world's largest permanent desert lake",
              ["Turkana is a huge alkaline lake in the north."],
            ),
            q1(
              "ss5c-water-05",
              "foundation",
              "Which lake is famous for its flamingos?",
              mcq(["Lake Victoria", "Lake Nakuru", "Lake Baringo", "Lake Naivasha"], 1),
              "Lake Nakuru",
              ["Soda lakes like Nakuru attract flamingos."],
            ),
            q1(
              "ss5c-water-06",
              "foundation",
              "Masinga Dam is located on which river?",
              mcq(["Athi River", "Tana River", "Nzoia River", "Nyando River"], 1),
              "Tana River",
              ["Masinga is on the Tana River."],
            ),
            q1(
              "ss5c-water-07",
              "foundation",
              "Study the table. Which water body is a freshwater lake?",
              mcq(["Lake Turkana", "Lake Naivasha", "Lake Nakuru", "Lake Bogoria"], 1),
              "Lake Naivasha",
              ["Naivasha is freshwater; Turkana and Nakuru are soda lakes."],
              lakesTable,
            ),
            q1(
              "ss5c-water-08",
              "standard",
              "Name two uses of lakes in Kenya.",
              text([
                "fishing and transport",
                "drinking water and tourism",
                "hydroelectric power and irrigation",
              ]),
              "e.g. fishing and transport",
              ["Must name two correct uses."],
            ),
            q1(
              "ss5c-water-09",
              "standard",
              "Why is the Tana River important to Kenya?",
              text([
                "it supplies water for irrigation and hydroelectric power at Masinga Dam",
                "it is the source of the Nile and supports farming",
                "it provides drinking water and generates electricity",
              ]),
              "It provides irrigation water and hydroelectric power",
              ["Must mention power or irrigation."],
            ),
            q1(
              "ss5c-water-10",
              "standard",
              "What is the difference between a freshwater lake and a soda lake?",
              text([
                "freshwater lakes have low salt and support fish; soda lakes are alkaline and attract flamingos",
                "freshwater is drinkable while soda lakes are salty and have few fish",
                "soda lakes are alkaline, freshwater lakes are not",
              ]),
              "Freshwater lakes have little salt while soda lakes are alkaline",
              ["Must contrast salt content or uses."],
            ),
            q1(
              "ss5c-water-11",
              "standard",
              "Turkwel Dam was built mainly to:",
              text([
                "generate electricity for Nairobi only",
                "store water for irrigation in Kerio Valley farms",
                "create a tourist beach",
              ]),
              "To store water for irrigation in Kerio Valley",
              ["Turkwel supplies irrigation water."],
            ),
            q1(
              "ss5c-water-12",
              "standard",
              "How do lakes support tourism in Kenya?",
              text([
                "lakes attract birds, fish and visitors for boat trips and viewing",
                "flamingos and boat rides at soda lakes bring tourists",
                "lakes offer bird watching, fishing and scenic beauty",
              ]),
              "Lakes attract tourists for bird watching, fishing and boat trips",
              ["Must link lakes to tourism."],
            ),
            q1(
              "ss5c-water-13",
              "standard",
              "Why do many people live near Lake Victoria?",
              text([
                "the lake provides water, fish and a means of transport",
                "people fish, trade and farm around the lake",
                "the lake supports fishing, transport and farming",
              ]),
              "The lake provides water, fish, transport and farming opportunities",
              ["Must name at least two reasons."],
            ),
            bq({
              key: "ss5c-water-14",
              difficulty: "advanced",
              prompt: "Explain two benefits and one problem caused by building a dam.",
              answer: text([
                "benefits: electricity and stored water; problem: people and wildlife may be displaced",
                "power and irrigation are gained but land is flooded and fish may be affected",
                "dams give water and power but can flood land and block fish migration",
              ]),
              finalAnswer: "e.g. dams give electricity and water but may flood land and affect fish",
              steps: [
                ["Benefits include stored water, hydroelectric power and irrigation.", "Identify dam benefits.", "M1"],
                ["Problems include flooding land, displacing people and affecting fish.", "Identify at least one problem.", "A1"],
                ["Both benefits and a problem must be stated.", "Award for a balanced answer.", "A1"],
              ],
            }),
            q1(
              "ss5c-water-15",
              "advanced",
              "Lake Victoria is shared by three countries. Why is cooperation needed to protect it?",
              text([
                "all three countries use the lake, so pollution or overfishing by one affects all",
                "shared use means shared responsibility for clean water and fish stocks",
                "one country's actions affect the others, so they must agree on rules",
              ]),
              "Because all three countries depend on the lake, they must cooperate to protect it",
              ["Must explain shared dependency."],
            ),
            q1(
              "ss5c-water-16",
              "advanced",
              "A county wants to build a new dam. What factors should it consider before building?",
              text([
                "river flow, land to be flooded, people to be moved, cost and environmental impact",
                "water availability, displacement of people, cost and wildlife impact",
                "river size, population affected, budget and ecology",
              ]),
              "e.g. river flow, land and people affected, cost and environmental impact",
              ["Must name at least three factors."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "forecasting-and-tourism",
      title: "Weather Forecasting and Tourism",
      description:
        "Explain how weather is forecast and how tourism and wildlife protection benefit Kenya.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "weather-forecasting",
          title: "Weather forecasting",
          summary:
            "Explain how weather forecasts are made and why they are important for farmers and others.",
          lesson: {
            objectives: [
              "Describe how weather forecasts are made",
              "Name instruments used to measure weather",
              "Explain why forecasts matter to farmers and the public",
            ],
            explanation: [
              "Weather forecasting is predicting what the weather will be like in a place at a future time. Scientists called meteorologists collect data using instruments such as thermometers, rain gauges, wind vanes, barometers and satellites.",
              "Instruments measure temperature, rainfall, wind speed and direction, air pressure and humidity. This data is sent to weather stations and analysed by computers and experts to find patterns.",
              "Forecasts are reported on radio, television, newspapers, mobile phones and the Kenya Meteorological Department website and apps. They warn people about heavy rain, drought, storms and heat waves.",
              "Forecasts are very important. Farmers decide when to plant and harvest, pilots check weather before flying, and everyone prepares for floods or dry spells. Accurate forecasts save lives and protect crops and property.",
            ],
            keyFacts: [
              { title: "Forecast", statement: "A prediction of future weather." },
              { title: "Meteorologist", statement: "A scientist who studies and predicts weather." },
              { title: "Rain gauge", statement: "Instrument that measures rainfall." },
              { title: "Kenya Meteorological Department", statement: "Agency that issues weather forecasts in Kenya." },
            ],
            workedExample: {
              problem: "Why do farmers need weather forecasts?",
              steps: [
                "Farmers depend on rain for crops.",
                "Forecasts tell them when to plant, irrigate or harvest.",
              ],
              answer: "To know when to plant, irrigate and harvest crops",
            },
            commonMistakes: [
              "Confusing weather forecast with climate",
              "Thinking forecasts are guesses with no instruments",
              "Forgetting that forecasts help everyone, not just farmers",
            ],
            realLifeLink:
              "Before the long rains, farmers listen to the forecast on the radio to decide when to plant maize.",
            diagrams: [forecastFlow],
          },
          principles: [
            { kind: "definition", title: "Weather forecast", statement: "A prediction of future weather based on collected data." },
            { kind: "principle", title: "Data before prediction", statement: "Instruments and observation come before any forecast." },
          ],
          questions: [
            q1(
              "ss5c-forecast-01",
              "foundation",
              "A weather forecast is:",
              mcq([
                "A record of past weather",
                "A prediction of future weather",
                "The average weather of a place",
                "A type of storm",
              ], 1),
              "A prediction of future weather",
              ["Forecasts predict; records and climate describe the past or averages."],
            ),
            q1(
              "ss5c-forecast-02",
              "foundation",
              "The scientist who studies and predicts weather is called a:",
              mcq(["Geologist", "Meteorologist", "Biologist", "Astronomer"], 1),
              "Meteorologist",
              ["Meteorologists study the atmosphere."],
            ),
            q1(
              "ss5c-forecast-03",
              "foundation",
              "Which instrument measures rainfall?",
              mcq(["Thermometer", "Rain gauge", "Wind vane", "Barometer"], 1),
              "Rain gauge",
              ["A rain gauge collects and measures rain."],
            ),
            q1(
              "ss5c-forecast-05",
              "foundation",
              "Weather forecasts in Kenya are mainly issued by the:",
              mcq([
                "Kenya Meteorological Department",
                "Ministry of Health",
                "Kenya Airports Authority only",
                "National Museum",
              ], 0),
              "Kenya Meteorological Department",
              ["KMD issues official forecasts."],
            ),
            q1(
              "ss5c-forecast-06",
              "foundation",
              "Where are weather forecasts shared with the public?",
              mcq([
                "Only in newspapers",
                "Radio, TV, phones and notice boards",
                "Only at schools",
                "Only in books",
              ], 1),
              "Radio, TV, phones and notice boards",
              ["Forecasts reach people through many channels."],
            ),
            q1(
              "ss5c-forecast-07",
              "foundation",
              "Study the flow. What is the first step in making a forecast?",
              mcq(["Predict the weather", "Collect weather data", "Report to the public", "Act on the forecast"], 1),
              "Collect weather data",
              ["Data must be collected before predicting."],
              forecastFlow,
            ),
            q1(
              "ss5c-forecast-08",
              "standard",
              "Name two instruments used to collect weather data.",
              text([
                "thermometer and rain gauge",
                "barometer and wind vane",
                "rain gauge and thermometer",
              ]),
              "e.g. thermometer and rain gauge",
              ["Must name two correct instruments."],
            ),
            q1(
              "ss5c-forecast-09",
              "standard",
              "Why are weather forecasts important to farmers?",
              text([
                "they tell farmers when to plant, water and harvest",
                "forecasts help farmers avoid losses from drought or floods",
                "farmers use forecasts to plan planting and harvesting",
              ]),
              "Forecasts help farmers plan planting, irrigation and harvesting",
              ["Must link forecast to farming decisions."],
            ),
            q1(
              "ss5c-forecast-10",
              "standard",
              "How do pilots use weather forecasts?",
              text([
                "pilots check forecasts for storms, wind and visibility before flying",
                "pilots avoid flying in heavy rain or strong winds predicted by forecasts",
                "forecasts tell pilots about dangerous weather along the route",
              ]),
              "Pilots check forecasts to avoid dangerous weather",
              ["Must mention flight safety."],
            ),
            q1(
              "ss5c-forecast-11",
              "standard",
              "What is the difference between weather and climate?",
              text([
                "weather is today's conditions while climate is the average over many years",
                "weather changes daily, climate is the long-term pattern",
                "weather is short-term, climate is long-term average",
              ]),
              "Weather is short-term while climate is the long-term average",
              ["Must contrast time scale."],
            ),
            q1(
              "ss5c-forecast-12",
              "standard",
              "How do weather forecasts help people prepare for disasters?",
              text([
                "warnings about floods or storms let people move to safety and protect property",
                "early warnings help people evacuate and secure homes before disasters",
                "forecasts of heavy rain let communities prepare for floods",
              ]),
              "Warnings let people prepare and move to safety before disasters",
              ["Must mention early warning and preparation."],
            ),
            q1(
              "ss5c-forecast-13",
              "standard",
              "A forecast predicts heavy rain in your county. Give two actions a family should take.",
              text([
                "store food and water safely and avoid walking in floods",
                "move animals to higher ground and secure belongings",
                "stay indoors, avoid flooded paths and listen to updates",
              ]),
              "e.g. store food and water safely and avoid walking in floods",
              ["Must give two sensible actions."],
            ),
            q1(
              "ss5c-forecast-14",
              "advanced",
              "Explain how satellites help weather forecasting.",
              text([
                "satellites take pictures of clouds and storm systems from space to track weather",
                "satellites observe weather patterns over large areas and send data to stations",
                "space satellites monitor clouds, rain and storms continuously",
              ]),
              "Satellites observe weather over large areas and send data to forecasters",
              ["Must mention satellites and data."],
            ),
            q1(
              "ss5c-forecast-15",
              "advanced",
              "Why can a forecast sometimes be wrong even with instruments?",
              text([
                "weather systems are complex and small changes can alter outcomes",
                "atmosphere is complex and unexpected changes affect predictions",
                "weather is unpredictable in detail because many factors interact",
              ]),
              "Weather systems are complex and small changes can change the outcome",
              ["Must give a reason for uncertainty."],
            ),
            q1(
              "ss5c-forecast-16",
              "advanced",
              "A village depends on rain for its crops. How could improved forecasting benefit it?",
              text([
                "farmers could plant at the right time and prepare for drought or floods",
                "accurate forecasts reduce crop losses and help plan irrigation",
                "early warnings let farmers protect harvests and stores",
              ]),
              "Better forecasts help farmers plant on time and prepare for drought or floods",
              ["Must link forecast to crop security."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "tourism-in-kenya",
          title: "Tourism in Kenya",
          summary:
            "Describe Kenya's tourist attractions, the benefits of tourism and how visitors are managed.",
          lesson: {
            objectives: [
              "Name Kenya's main tourist attractions",
              "Explain the economic benefits of tourism",
              "Describe how tourism is managed in parks and reserves",
            ],
            explanation: [
              "Tourism means people travelling to visit places for pleasure. Kenya is famous for tourism because of its national parks, wildlife, beaches, mountains and culture. Attractions include Maasai Mara, Amboseli, Tsavo, Lake Nakuru and Diani Beach.",
              "National parks and reserves protect wildlife such as lions, elephants, rhinos, giraffes and zebras. Visitors pay entry fees which fund park management and conservation.",
              "Tourism creates jobs for guides, drivers, cooks, lodge staff and craft sellers. It earns foreign exchange — money from other countries — which helps the economy. Local communities benefit through shops, transport and cultural performances.",
              "Tourism must be managed carefully. Too many visitors or careless behaviour can damage habitats. Rules include staying in vehicles in parks, not feeding animals, and following park rangers' instructions.",
            ],
            keyFacts: [
              { title: "Tourism", statement: "Travelling to visit places for pleasure." },
              { title: "Maasai Mara", statement: "Famous national reserve for the Great Migration." },
              { title: "Foreign exchange", statement: "Money earned from other countries through tourism." },
              { title: "Park rules", statement: "Stay in vehicles, do not feed animals, follow rangers." },
            ],
            workedExample: {
              problem: "Give two benefits of tourism to Kenya.",
              steps: [
                "Tourism creates jobs for many people.",
                "It earns foreign exchange and funds conservation.",
              ],
              answer: "Jobs and foreign exchange",
            },
            commonMistakes: [
              "Thinking tourism only benefits hotel owners",
              "Feeding or disturbing wild animals in parks",
              "Confusing national parks with zoos",
            ],
            realLifeLink:
              "A safari guide in the Maasai Mara earns a living while teaching visitors about lions and the Great Migration.",
            diagrams: [tourismFlow],
          },
          principles: [
            { kind: "definition", title: "Tourism", statement: "Travel for pleasure, visiting places and experiencing culture." },
            { kind: "principle", title: "Tourism and conservation", statement: "Well-managed tourism funds the protection of wildlife." },
          ],
          questions: [
            q1(
              "ss5c-tourism-01",
              "foundation",
              "Tourism means:",
              mcq([
                "Building hotels",
                "Travelling to visit places for pleasure",
                "Trading between countries",
                "Hunting wild animals",
              ], 1),
              "Travelling to visit places for pleasure",
              ["Tourism is travel for pleasure."],
            ),
            q1(
              "ss5c-tourism-02",
              "foundation",
              "The famous national reserve known for the Great Migration is:",
              mcq(["Tsavo", "Maasai Mara", "Samburu", "Hells Gate"], 1),
              "Maasai Mara",
              ["The Mara hosts the wildebeest migration."],
            ),
            q1(
              "ss5c-tourism-03",
              "foundation",
              "A national park is important mainly because it:",
              mcq([
                "sells animals to zoos",
                "protects wildlife and their habitats",
                "grows crops for visitors",
                "builds houses",
              ], 1),
              "protects wildlife and their habitats",
              ["Parks conserve animals and land."],
            ),
            q1(
              "ss5c-tourism-05",
              "foundation",
              "Money earned from tourists visiting Kenya is called:",
              mcq([
                "Import tax",
                "Foreign exchange",
                "County revenue",
                "Bank interest",
              ], 1),
              "Foreign exchange",
              ["Tourism brings foreign money into Kenya."],
            ),
            q1(
              "ss5c-tourism-06",
              "foundation",
              "Visitors entering a national park must:",
              mcq([
                "feed the animals",
                "stay in vehicles and follow ranger rules",
                "hunt small animals",
                "pick flowers everywhere",
              ], 1),
              "stay in vehicles and follow ranger rules",
              ["Rules protect visitors and animals."],
            ),
            q1(
              "ss5c-tourism-07",
              "foundation",
              "Study the flow. Which is a benefit of tourism?",
              mcq([
                "It creates jobs for local people",
                "It destroys forests",
                "It scares all animals away",
                "It makes parks smaller",
              ], 0),
              "It creates jobs for local people",
              ["Jobs are a key benefit."],
              tourismFlow,
            ),
            q1(
              "ss5c-tourism-08",
              "standard",
              "Name two famous tourist attractions in Kenya.",
              text([
                "Maasai Mara and Diani Beach",
                "Amboseli and Lake Nakuru",
                "Tsavo and Mount Kenya",
              ]),
              "e.g. Maasai Mara and Diani Beach",
              ["Must name two real attractions."],
            ),
            q1(
              "ss5c-tourism-09",
              "standard",
              "How does tourism help conserve wildlife?",
              text([
                "park fees from tourists fund protection of animals and habitats",
                "money from visitors pays rangers and anti-poaching patrols",
                "tourism income supports conservation programmes",
              ]),
              "Tourism fees fund conservation and anti-poaching work",
              ["Must link tourism money to conservation."],
            ),
            q1(
              "ss5c-tourism-10",
              "standard",
              "Give two rules visitors must follow in a national park.",
              text([
                "stay in the vehicle and do not feed animals",
                "follow ranger instructions and do not litter",
                "keep noise low and stay on designated tracks",
              ]),
              "e.g. stay in vehicles and do not feed animals",
              ["Must give two correct rules."],
            ),
            q1(
              "ss5c-tourism-11",
              "standard",
              "How does tourism benefit local communities near parks?",
              text([
                "communities earn money from guiding, selling crafts and cultural shows",
                "local people get jobs and sell goods and services to tourists",
                "tourism income builds schools, water and roads nearby",
              ]),
              "Local communities earn income through jobs, crafts and cultural tourism",
              ["Must name at least one benefit."],
            ),
            q1(
              "ss5c-tourism-12",
              "standard",
              "Why is cultural tourism important in Kenya?",
              text([
                "visitors learn about Kenyan cultures like the Maasai and earn money for communities",
                "cultural tourism shares traditions and supports local livelihoods",
                "visitors experience dances, crafts and traditions which benefit communities",
              ]),
              "Cultural tourism preserves traditions and earns income for communities",
              ["Must mention culture and income."],
            ),
            q1(
              "ss5c-tourism-13",
              "standard",
              "What is a safari?",
              text([
                "a journey to observe and photograph wildlife in parks and reserves",
                "a guided trip through national parks to see animals",
                "travelling in a vehicle to view wild animals",
              ]),
              "A journey to observe wildlife in parks and reserves",
              ["Must define safari."],
            ),
            q1(
              "ss5c-tourism-14",
              "advanced",
              "Tourism can harm the environment if badly managed. Explain how.",
              text([
                "too many vehicles damage vegetation, litter pollutes and animals are disturbed",
                "crowds, noise and litter can damage habitats and disturb wildlife",
                "over-visitation leads to soil erosion, pollution and stressed animals",
              ]),
              "e.g. crowds, litter and vehicles can damage habitats and disturb wildlife",
              ["Must give at least two harms."],
            ),
            q1(
              "ss5c-tourism-15",
              "advanced",
              "Evaluate: 'Tourism is the best way to conserve wildlife in Kenya.'",
              text([
                "tourism funds conservation but overuse can harm wildlife, so it must be managed",
                "tourism helps through fees but requires strict rules to avoid damage",
                "it supports conservation if visitor numbers and behaviour are controlled",
              ]),
              "Tourism funds conservation but must be managed to avoid harm",
              ["Must weigh benefits and risks."],
            ),
            q1(
              "ss5c-tourism-16",
              "advanced",
              "A park is becoming crowded and animals are being disturbed. Suggest two management measures.",
              text([
                "limit visitor numbers and enforce rules on vehicles and feeding",
                "raise fees, limit vehicles per day and increase rangers",
                "control access times, educate visitors and patrol more",
              ]),
              "e.g. limit visitor numbers and enforce park rules",
              ["Must give two practical measures."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "wildlife-conservation-and-eco-tourism",
          title: "Wildlife conservation and eco-tourism",
          summary:
            "Explain how Kenya protects wildlife and how eco-tourism supports conservation.",
          lesson: {
            objectives: [
              "Explain why wildlife conservation is necessary",
              "Describe measures used to protect wildlife",
              "Define eco-tourism and its role in conservation",
            ],
            explanation: [
              "Kenya has many wild animals that attract tourists and form part of its natural heritage. These animals face threats from poaching, habitat loss, human-wildlife conflict and climate change.",
              "Conservation means protecting and wisely using wildlife and their habitats. Measures include anti-poaching patrols, national parks and reserves, laws against hunting, community conservancies and breeding programmes for rare animals.",
              "The Big Five animals — lion, elephant, buffalo, leopard and rhinoceros — are Kenya's most famous wildlife. The black rhino and mountain gorilla are endangered and need special protection.",
              "Eco-tourism is tourism that is responsible and low-impact. It benefits local people and funds conservation. Visitors who follow rules, use local guides and buy local products help protect wildlife for future generations.",
            ],
            keyFacts: [
              { title: "Conservation", statement: "Protecting and wisely using wildlife and habitats." },
              { title: "Poaching", statement: "Illegal hunting of protected animals." },
              { title: "Big Five", statement: "Lion, elephant, buffalo, leopard and rhino." },
              { title: "Eco-tourism", statement: "Responsible tourism that benefits communities and conserves nature." },
            ],
            workedExample: {
              problem: "What is eco-tourism?",
              steps: [
                "Eco-tourism is responsible, low-impact tourism.",
                "It supports local people and conservation.",
              ],
              answer: "Responsible tourism that benefits communities and protects nature",
            },
            commonMistakes: [
              "Thinking conservation only means keeping animals in cages",
              "Believing all tourism is eco-tourism",
              "Forgetting that poaching is illegal",
            ],
            realLifeLink:
              "Community conservancies near Amboseli let Maasai landowners earn from tourism while protecting elephants.",
          },
          principles: [
            { kind: "definition", title: "Wildlife conservation", statement: "Protecting wild animals and their habitats for future generations." },
            { kind: "definition", title: "Eco-tourism", statement: "Responsible tourism that supports conservation and local communities." },
          ],
          questions: [
            q1(
              "ss5c-eco-01",
              "foundation",
              "Conservation means:",
              mcq([
                "Hunting animals for sport",
                "Protecting and wisely using wildlife and habitats",
                "Building more zoos",
                "Selling animal skins",
              ], 1),
              "Protecting and wisely using wildlife and habitats",
              ["Conservation protects nature."],
            ),
            q1(
              "ss5c-eco-02",
              "foundation",
              "Poaching is:",
              mcq([
                "Legal hunting with a permit",
                "Illegal hunting of protected animals",
                "Taking photos of animals",
                "Counting animals for census",
              ], 1),
              "Illegal hunting of protected animals",
              ["Poaching is illegal hunting."],
            ),
            q1(
              "ss5c-eco-04",
              "foundation",
              "An endangered animal is one that:",
              mcq([
                "Is very common",
                "Is at risk of disappearing",
                "Lives in zoos only",
                "Is hunted legally",
              ], 1),
              "Is at risk of disappearing",
              ["Endangered means close to extinction."],
            ),
            q1(
              "ss5c-eco-05",
              "foundation",
              "A national reserve differs from a national park mainly because:",
              mcq([
                "Reserves have no animals",
                "Some human activities may be allowed in reserves",
                "Parks are smaller",
                "There is no difference",
              ], 1),
              "Some human activities may be allowed in reserves",
              ["Reserves can allow limited activities like grazing."],
            ),
            q1(
              "ss5c-eco-06",
              "foundation",
              "Eco-tourism means:",
              mcq([
                "Cheap tourism",
                "Responsible tourism that helps communities and nature",
                "Tourism only for rich people",
                "Tourism with no rules",
              ], 1),
              "Responsible tourism that helps communities and nature",
              ["Eco-tourism is low-impact and beneficial."],
            ),
            q1(
              "ss5c-eco-07",
              "foundation",
              "Name the Big Five animals of Kenya.",
              text([
                "lion, elephant, buffalo, leopard and rhino",
                "elephant, lion, rhino, leopard and buffalo",
                "lion, leopard, buffalo, elephant and rhino",
              ]),
              "Lion, elephant, buffalo, leopard and rhinoceros",
              ["Must name all five."],
            ),
            q1(
              "ss5c-eco-08",
              "standard",
              "Why is wildlife conservation necessary in Kenya?",
              text([
                "wildlife attracts tourists, supports ecosystems and is part of our heritage",
                "animals are needed for tourism income and ecological balance",
                "conservation protects species from extinction and keeps ecosystems healthy",
              ]),
              "To protect species from extinction and support ecosystems and tourism",
              ["Must give at least two reasons."],
            ),
            q1(
              "ss5c-eco-09",
              "standard",
              "Name two ways Kenya protects its wildlife.",
              text([
                "national parks and anti-poaching patrols",
                "laws against hunting and community conservancies",
                "reserves and breeding programmes for rare animals",
              ]),
              "e.g. national parks and anti-poaching patrols",
              ["Must name two measures."],
            ),
            q1(
              "ss5c-eco-10",
              "standard",
              "How do community conservancies help wildlife?",
              text([
                "local people earn from tourism and protect wildlife on their land",
                "communities get income from visitors while safeguarding animals and habitats",
                "conservancies let communities benefit while conserving wildlife",
              ]),
              "Communities earn income while protecting wildlife on their land",
              ["Must link community benefit and protection."],
            ),
            q1(
              "ss5c-eco-11",
              "standard",
              "Why is the black rhino endangered?",
              text([
                "it was hunted for its horn and lost much of its habitat",
                "poaching for horn and habitat loss reduced its numbers",
                "illegal hunting and shrinking habitat threatened the species",
              ]),
              "Poaching for its horn and loss of habitat endangered it",
              ["Must name poaching or habitat loss."],
            ),
            q1(
              "ss5c-eco-12",
              "standard",
              "What is human-wildlife conflict? Give one example.",
              text([
                "when animals damage crops or attack livestock and people retaliate",
                "e.g. elephants destroy farms leading to conflict with farmers",
                "conflict arises when wild animals harm people or property",
              ]),
              "e.g. elephants destroying crops leading to conflict with farmers",
              ["Must define and give example."],
            ),
            q1(
              "ss5c-eco-13",
              "standard",
              "How does eco-tourism differ from ordinary tourism?",
              text([
                "eco-tourism is responsible, low-impact and supports local people and conservation",
                "eco-tourism minimises harm and benefits communities and nature",
                "it is tourism that protects the environment and helps locals",
              ]),
              "Eco-tourism is responsible and benefits communities and conservation",
              ["Must mention responsibility or low impact."],
            ),
            q1(
              "ss5c-eco-14",
              "advanced",
              "Explain the causes of wildlife decline in Kenya.",
              text([
                "poaching, habitat loss from farming and building, and human-wildlife conflict",
                "illegal hunting, shrinking habitats and climate change reduce wildlife",
                "poaching, land clearing and competition for land threaten species",
              ]),
              "Poaching, habitat loss and human-wildlife conflict threaten wildlife",
              ["Must name at least two causes."],
            ),
            bq({
              key: "ss5c-eco-15",
              difficulty: "advanced",
              prompt: "Suggest three ways school children can help conserve wildlife.",
              answer: text([
                "learn about wildlife, avoid buying illegal animal products, and join clean-ups",
                "respect park rules, report poaching and plant trees",
                "support conservation groups and educate others",
              ]),
              finalAnswer: "e.g. learn about wildlife, report poaching and join conservation activities",
              steps: [
                ["Children can learn about wildlife and its value.", "First sensible action.", "B1"],
                ["Children can avoid illegal animal products and report poaching.", "Second sensible action.", "B1"],
                ["Children can join clean-ups, plant trees and educate others.", "Third sensible action.", "B1"],
              ],
              notes: ["Award 1 mark per correct action, max 3."],
            }),
            q1(
              "ss5c-eco-16",
              "advanced",
              "Debate: 'Keeping wild animals only in parks is enough to save them.' Agree or disagree with reasons.",
              text([
                "disagree: animals need connected habitats and community support beyond parks",
                "parks help but wildlife also needs habitat corridors and local stewardship",
                "parks alone are not enough because animals move beyond boundaries",
              ]),
              "e.g. parks help but wildlife also needs corridors and community conservation",
              ["Must take a position with reasons."],
            ),
          ],
        }),
      ],
    },
  ],
};
