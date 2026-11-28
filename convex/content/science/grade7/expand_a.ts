import type { StrandSeed } from "../../types.ts";
import {
  bq,
  foodWeb,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 7 Integrated Science, new strand: Weather, Climate and Ecology.
 * Sub-strands: weather and climate; ecology (habitats, food chains, adaptation
 * and conservation). None of these topics appear in the existing strands. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const instrumentsTable = table(
  ["Instrument", "What it measures"],
  [
    ["Thermometer", "Temperature in degrees Celsius"],
    ["Rain gauge", "Amount of rainfall in millimetres"],
    ["Wind vane", "Direction of the wind"],
    ["Anemometer", "Speed of the wind"],
    ["Barometer", "Atmospheric pressure in millibars"],
    ["Hygrometer", "Relative humidity as a percentage"],
  ],
  "Weather instruments",
);

const forecastFlow = flow(
  "How a weather forecast is made",
  [
    [
      "Measure the elements",
      "Instruments at stations around the country record temperature, rainfall, pressure, humidity and wind.",
    ],
    [
      "Record the data",
      "Observations are written down and sent to the Kenya Meteorological Department in Nairobi.",
    ],
    [
      "Compare with past records",
      "Current readings are compared with records for the same season to find patterns.",
    ],
    [
      "Predict and inform",
      "Forecasters predict the likely weather and inform the public through radio, TV and the KMD website.",
    ],
  ],
  { caption: "Accurate instruments and records give reliable forecasts." },
);

const forecastFlowMissing = flow("Weather forecasting (one step missing)", [
  [
    "Measure the elements",
    "Instruments record temperature, rainfall and wind.",
  ],
  ["Record the data", "Observations are collected at the KMD."],
  ["?"],
  [
    "Predict and inform",
    "Forecasters tell the public what weather to expect.",
  ],
]);

const waterCycle = ring(
  "The water cycle",
  [
    [
      "Evaporation",
      "The sun heats water in oceans, lakes and rivers. It changes to vapour and rises.",
      "sun",
    ],
    [
      "Condensation",
      "Vapour cools high in the air and forms tiny droplets that make clouds.",
      "cloud",
    ],
    [
      "Precipitation",
      "When droplets grow heavy they fall as rain, hail or snow.",
      "rain",
    ],
    [
      "Collection",
      "Water collects in oceans, lakes and rivers, or soaks into the soil, and the cycle starts again.",
      "droplet",
    ],
  ],
  {
    centre: "No water is lost",
    caption: "The same water keeps moving between land, sea and air.",
  },
);

const waterCycleMissing = ring("The water cycle (one step missing)", [
  [
    "Evaporation",
    "Water changes to vapour and rises.",
  ],
  ["?"],
  ["Precipitation", "Water falls as rain."],
  ["Collection", "Water collects in seas and rivers."],
]);

const rainFormation = flow(
  "How rain forms",
  [
    [
      "Sun heats water",
      "The sun heats water in seas, lakes, rivers and wet soil. Some water changes to vapour and rises.",
    ],
    [
      "Vapour rises and cools",
      "High in the air it is cold, so the vapour condenses into tiny water droplets around dust particles.",
    ],
    [
      "Clouds form",
      "Billions of droplets join to make clouds. The droplets bump and join until they are too heavy to float.",
    ],
    [
      "Rain falls",
      "The heavy droplets fall to the ground as rain, and the cycle continues.",
    ],
  ],
  { caption: "Without dust particles in the air, water vapour cannot condense easily." },
);

const climateZonesTable = table(
  ["Climate zone", "Where", "Rainfall", "Main activity"],
  [
    ["Lake basin", "Around Lake Victoria", "High", "Growing crops such as maize and cassava"],
    ["Highland", "Aberdares, Mt Kenya, parts of Rift Valley", "High and reliable", "Tea and coffee farming"],
    ["Coastal", "The strip near the Indian Ocean", "Moderate to high, two rainy seasons", "Coconuts, cashewnuts, fishing"],
    ["Arid and semi-arid", "Turkana, Garissa, Wajir, Marsabit", "Low and unreliable", "Nomadic pastoralism, goats and camels"],
  ],
  "Climate zones of Kenya",
);

const savannaWeb = foodWeb(
  [
    ["grass", "Grass", 0, 0.1, "leaf"],
    ["acacia", "Acacia tree", 0, 0.5, "tree"],
    ["bush", "Shrubs", 0, 0.9, "sprout"],
    ["grasshopper", "Grasshopper", 1, 0.1, "bug"],
    ["zebra", "Zebra", 1, 0.5, "paw"],
    ["giraffe", "Giraffe", 1, 0.9, "paw"],
    ["lizard", "Lizard", 2, 0.1, "turtle"],
    ["lion", "Lion", 3, 0.4, "paw"],
    ["hyena", "Hyena", 3, 0.7, "paw"],
    ["eagle", "Eagle", 3, 0.95, "bird"],
    ["decomposer", "Bacteria and fungi", 0, 0.3, "bacteria"],
  ],
  [
    "grass>grasshopper",
    "grass>zebra",
    "grass>giraffe",
    "acacia>zebra",
    "acacia>giraffe",
    "grasshopper>lizard",
    "lizard>eagle",
    "zebra>lion",
    "zebra>hyena",
    "giraffe>lion",
    "grasshopper>eagle",
    "grass>decomposer",
    "zebra>decomposer",
  ],
  "A savanna food web",
);

const foodChainFlow = flow(
  "Energy flow in a food chain",
  [
    [
      "Producer",
      "Green plants make their own food by photosynthesis using sunlight.",
      "leaf",
    ],
    [
      "Primary consumer",
      "Herbivores such as grasshoppers and zebras eat the plants.",
      "bug",
    ],
    [
      "Secondary consumer",
      "Carnivores such as lizards and eagles eat the herbivores.",
      "bird",
    ],
    [
      "Decomposers",
      "Bacteria and fungi break down dead matter and return nutrients to the soil.",
      "bacteria",
    ],
  ],
  {
    caption:
      "Arrows point from the food to the feeder, the direction energy flows.",
  },
);

const rolesTable = table(
  ["Role", "What it does", "Examples"],
  [
    ["Producer", "Makes its own food by photosynthesis", "Grass, maize, algae, trees"],
    ["Herbivore", "Eats only plants", "Zebra, rabbit, grasshopper, cow"],
    ["Carnivore", "Eats only animals", "Lion, eagle, snake, hawk"],
    ["Omnivore", "Eats both plants and animals", "Bear, pig, human, crow"],
    ["Decomposer", "Breaks down dead matter", "Bacteria, fungi"],
  ],
  "Roles in an ecosystem",
);

const adaptationTable = table(
  ["Organism", "Adaptation", "How it helps"],
  [
    ["Camel", "Hump stores fat; wide feet; long eyelashes", "Survives long without water in the desert"],
    ["Cactus", "Spines instead of leaves; thick stem stores water", "Loses little water in dry places"],
    ["Chameleon", "Changes colour to match surroundings", "Camouflage hides it from predators"],
    ["Fish", "Streamlined body and fins", "Moves easily through water"],
    ["Eagle", "Sharp eyes and hooked beak", "Spots prey and tears meat"],
  ],
  "Adaptations of living things",
);

const conservationTable = table(
  ["Threat", "Effect", "What we can do"],
  [
    ["Poaching", "Rare animals are killed for ivory, skins and meat", "Anti-poaching patrols, stiff laws"],
    ["Deforestation", "Animals lose homes and soil is washed away", "Plant trees, ban cutting of forests"],
    ["Pollution", "Rivers and soil are poisoned", "Dispose of waste properly, use clean energy"],
    ["Overgrazing", "Grass is eaten faster than it grows", "Controlled grazing and rotational grazing"],
  ],
  "Threats to wildlife and their solutions",
);

/* ================================================================== */
/* Sub-strand 1: Weather and climate                                  */
/* ================================================================== */

const instruments = makeConcept({
  slug: "weather-instruments-and-forecasting",
  title: "Weather instruments and forecasting",
  summary:
    "Distinguish weather from climate, name the instruments that measure weather elements and explain how forecasts are made.",
  lesson: {
    objectives: [
      "Distinguish weather from climate",
      "Name the instruments that measure temperature, rainfall, wind, pressure and humidity",
      "Describe how weather observations are turned into a forecast",
    ],
    explanation: [
      "Weather is the state of the atmosphere at a particular place at a particular time. It changes from hour to hour and day to day. We describe weather using elements such as temperature, rainfall, humidity, wind speed and direction, atmospheric pressure and cloud cover. Climate is the average weather of a place over many years, usually 30 years or more. It does not change quickly. For example, Nairobi may be cool and rainy today but hot next week; its climate is cool and wet all year round.",
      "Each weather element has its own instrument. A thermometer measures temperature in degrees Celsius. A rain gauge measures rainfall in millimetres. A wind vane shows wind direction, while an anemometer measures wind speed. A barometer measures atmospheric pressure in millibars. A hygrometer, or wet and dry bulb thermometer, measures relative humidity as a percentage.",
      "Weather stations around Kenya record these readings every day. The Kenya Meteorological Department (KMD), based in Nairobi, collects the data, compares it with records for the same season, and predicts the likely weather. The forecast is then announced on radio, TV and the KMD website. This helps farmers decide when to plant, fishermen know when storms are coming, and airlines plan flights.",
    ],
    keyFacts: [
      {
        title: "Weather",
        statement:
          "The state of the atmosphere at a place at a particular time; it changes quickly.",
      },
      {
        title: "Climate",
        statement:
          "The average weather of a place over many years; it changes slowly.",
      },
      {
        title: "Barometer",
        statement:
          "Measures atmospheric pressure in millibars; useful for predicting storms.",
      },
    ],
    workedExample: {
      problem: "Which instrument would you use to find out how much rain fell in your area last night?",
      diagram: instrumentsTable,
      steps: [
        "Rainfall is measured as an amount, in millimetres.",
        "A rain gauge collects rain in a cylinder and the level is read against a scale.",
        "The other instruments measure different elements.",
      ],
      answer: "A rain gauge.",
    },
    commonMistakes: [
      "Using thermometer for wind; a thermometer measures temperature only",
      "Thinking climate changes daily; climate is an average over many years",
      "Mixing up wind vane (direction) and anemometer (speed)",
    ],
    realLifeLink:
      "Farmers in the Rift Valley listen to KMD forecasts before planting maize, and fishermen at the coast check wind and pressure readings before going out to sea.",
    diagrams: [instrumentsTable, forecastFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Weather",
      statement:
        "Weather is the state of the atmosphere at a particular place at a particular time.",
    },
    {
      kind: "definition",
      title: "Climate",
      statement:
        "Climate is the average weather of a place over a long period, usually 30 years or more.",
    },
    {
      kind: "definition",
      title: "Atmospheric pressure",
      statement:
        "The weight of the air pressing on the earth, measured with a barometer in millibars.",
    },
  ],
  questions: [
    q1(
      "is7a-wi-01",
      "foundation",
      "Weather is best described as",
      mcq(
        [
          "The average weather over many years",
          "The state of the atmosphere at a place at a particular time",
          "The amount of rainfall in a year",
          "The wind direction only",
        ],
        1,
      ),
      "The state of the atmosphere at a place at a particular time",
      ["Weather changes from hour to hour and day to day.", "It is measured by its elements such as temperature and rainfall."],
    ),
    q1(
      "is7a-wi-02",
      "foundation",
      "Which of these is a weather element?",
      mcq(
        [
          "Soil colour",
          "Number of students in class",
          "Temperature",
          "Price of maize",
        ],
        2,
      ),
      "Temperature",
      ["Weather elements describe the atmosphere.", "Temperature, rainfall, humidity, wind and pressure are all elements."],
    ),
    q1(
      "is7a-wi-03",
      "foundation",
      "Climate is",
      mcq(
        [
          "Rain falling today",
          "The average weather of a place over many years",
          "The wind blowing now",
          "A single day's temperature",
        ],
        1,
      ),
      "The average weather of a place over many years",
      ["Climate is an average taken over about 30 years.", "It changes very slowly."],
    ),
    q1(
      "is7a-wi-04",
      "foundation",
      "A thermometer is used to measure",
      mcq(
        ["Rainfall", "Wind speed", "Temperature", "Humidity"],
        2,
      ),
      "Temperature",
      ["Thermometers measure temperature in degrees Celsius.", "Recall the instrument table."],
    ),
    q1(
      "is7a-wi-05",
      "foundation",
      "A rain gauge measures rainfall in",
      mcq(["millibars", "kilometres", "millimetres", "degrees Celsius"], 2),
      "millimetres",
      ["Rainfall is recorded as a depth in millimetres.", "A rain gauge collects water in a cylinder."],
    ),
    q1(
      "is7a-wi-06",
      "foundation",
      "The instrument that shows the direction from which the wind blows is the",
      mcq(
        ["Anemometer", "Barometer", "Hygrometer", "Wind vane"],
        3,
      ),
      "Wind vane",
      ["A wind vane points into the wind and shows direction.", "The anemometer measures speed instead."],
    ),
    q1(
      "is7a-wi-07",
      "foundation",
      "An anemometer measures",
      mcq(
        ["Wind speed", "Wind direction", "Air pressure", "Rainfall"],
        0,
      ),
      "Wind speed",
      ["Anemometers have rotating cups that turn faster in strong wind.", "Direction is measured by a wind vane."],
    ),
    q1(
      "is7a-wi-08",
      "foundation",
      "A barometer measures",
      mcq(
        ["Atmospheric pressure in millibars", "Relative humidity", "Temperature", "Cloud cover"],
        0,
      ),
      "Atmospheric pressure in millibars",
      ["A barometer measures the weight of the air pressing down.", "Falling pressure often warns of storms."],
    ),
    q1(
      "is7a-wi-09",
      "foundation",
      "Which instrument measures relative humidity?",
      mcq(
        ["Rain gauge", "Hygrometer", "Wind vane", "Thermometer"],
        1,
      ),
      "Hygrometer",
      ["A hygrometer, or wet and dry bulb thermometer, measures humidity as a percentage.", "Humidity is the amount of water vapour in the air."],
    ),
    q1(
      "is7a-wi-10",
      "foundation",
      "The Kenya Meteorological Department is based in",
      mcq(["Mombasa", "Kisumu", "Nairobi", "Nakuru"], 2),
      "Nairobi",
      ["The KMD collects weather data and issues forecasts from Nairobi.", "It uses data from stations across the country."],
    ),
    q1(
      "is7a-wi-11",
      "foundation",
      "Which statement correctly compares weather and climate?",
      mcq(
        [
          "Weather changes slowly; climate changes quickly",
          "Weather is an average over years; climate is today's conditions",
          "Weather is today's conditions; climate is an average over many years",
          "Weather and climate mean the same thing",
        ],
        2,
      ),
      "Weather is today's conditions; climate is an average over many years",
      ["Weather changes quickly, climate changes slowly.", "This is the key difference between the two."],
    ),
    q1(
      "is7a-wi-12",
      "foundation",
      "A falling barometer reading often warns of",
      mcq(
        ["Clear sunny weather continuing", "Possible storms or rain", "Falling temperatures only", "Nothing at all"],
        1,
      ),
      "Possible storms or rain",
      ["Low pressure is usually associated with cloudy, wet weather.", "High pressure usually means settled weather."],
    ),
    bq({
      key: "is7a-wi-13",
      difficulty: "standard",
      prompt: "Use the instruments table. A learner wants to know how fast the wind is blowing at the school. Which instrument should be used?",
      diagram: instrumentsTable,
      answer: mcq(["Wind vane", "Anemometer", "Barometer", "Hygrometer"], 1),
      finalAnswer: "Anemometer",
      steps: [
        ["Wind speed is the required measurement.", "Look at what each instrument measures.", "M1"],
        ["The anemometer measures wind speed.", "The wind vane gives direction instead.", "A1"],
      ],
    }),
    bq({
      key: "is7a-wi-14",
      difficulty: "standard",
      prompt: "The weather forecast flow chart shows how forecasts are made. Which step is missing at the mark ?",
      diagram: forecastFlowMissing,
      answer: mcq(
        [
          "Buy new instruments",
          "Compare current readings with past records",
          "Sell weather data",
          "Close the weather stations",
        ],
        1,
      ),
      finalAnswer: "Compare current readings with past records",
      steps: [
        ["Forecasts need patterns from earlier years.", "The missing step links data collection to prediction.", "M1"],
        ["The missing step is comparing current readings with past records.", "This gives the forecast its basis.", "A1"],
      ],
    }),
    q1(
      "is7a-wi-15",
      "standard",
      "Why do weather stations record wind direction AND wind speed?",
      mcq(
        [
          "Because one instrument cannot measure both",
          "Both pieces of information are different elements of weather",
          "To use up more paper",
          "Direction is useless for forecasting",
        ],
        1,
      ),
      "Both pieces of information are different elements of weather",
      ["Wind direction and wind speed are two separate elements.", "Each needs its own instrument."],
    ),
    q1(
      "is7a-wi-16",
      "standard",
      "Which is an example of climate rather than weather?",
      mcq(
        [
          "It rained heavily in Nairobi this morning",
          "The wind is blowing from the east right now",
          "Nairobi has cool, wet weather most of the year",
          "The temperature at noon today was 28 degrees Celsius",
        ],
        2,
      ),
      "Nairobi has cool, wet weather most of the year",
      ["This describes the average over many years.", "The other options describe one moment."],
    ),
    q1(
      "is7a-wi-17",
      "standard",
      "A farmer hears that heavy rain is expected this week. Why is this forecast useful?",
      mcq(
        [
          "It tells the farmer the exact minute it will rain",
          "The farmer can delay planting or prepare to harvest early",
          "It shows how hot next year will be",
          "It has no use for farmers",
        ],
        1,
      ),
      "The farmer can delay planting or prepare to harvest early",
      ["Rain affects planting, weeding and harvesting times.", "Forecasts help farmers plan their work."],
    ),
    q1(
      "is7a-wi-18",
      "standard",
      "Humidity is best described as",
      mcq(
        [
          "The speed of the wind",
          "The amount of water vapour in the air",
          "The weight of the air",
          "The amount of rain that fell",
        ],
        1,
      ),
      "The amount of water vapour in the air",
      ["High humidity means the air holds much water vapour.", "It is measured as a percentage."],
    ),
    q1(
      "is7a-wi-19",
      "standard",
      "A weather station records the following temperatures over 5 days: 20, 22, 24, 22, 22 degrees Celsius. What is the mean temperature?",
      num(22, "degrees Celsius"),
      "22 degrees Celsius",
      ["(20 + 22 + 24 + 22 + 22) = 110; 110 divided by 5 = 22.", "Mean = sum of readings divided by the number of readings."],
    ),
    q1(
      "is7a-wi-20",
      "standard",
      "Which combination of instruments would a school weather station need to measure ALL the main weather elements?",
      mcq(
        [
          "Thermometer and rain gauge only",
          "Barometer and thermometer only",
          "Thermometer, rain gauge, wind vane, anemometer, barometer and hygrometer",
          "Only a wind vane",
        ],
        2,
      ),
      "Thermometer, rain gauge, wind vane, anemometer, barometer and hygrometer",
      ["Each element needs its own instrument.", "Six instruments cover the six main elements."],
    ),
    q1(
      "is7a-wi-21",
      "standard",
      "Why are weather readings taken at the same time every day at a station?",
      mcq(
        [
          "So the instruments can rest",
          "So the data can be compared fairly with earlier records",
          "Because the sun only rises once",
          "It does not matter what time readings are taken",
        ],
        1,
      ),
      "So the data can be compared fairly with earlier records",
      ["Fair tests need consistent conditions.", "Same-time readings make comparisons valid."],
    ),
    q1(
      "is7a-wi-22",
      "standard",
      "A weather map shows lines joining places of equal pressure. These lines are called",
      mcq(
        ["Isobars", "Thermometers", "Meridians", "Rain gauges"],
        0,
      ),
      "Isobars",
      ["Isobars join places of equal atmospheric pressure.", "Closely spaced isobars suggest strong winds."],
    ),
    q1(
      "is7a-wi-23",
      "standard",
      "Which statement about a barometer is correct?",
      mcq(
        [
          "It measures temperature in degrees Celsius",
          "It measures the amount of rainfall in millimetres",
          "It measures atmospheric pressure and can warn of approaching storms",
          "It measures wind direction",
        ],
        2,
      ),
      "It measures atmospheric pressure and can warn of approaching storms",
      ["Pressure falls before storms in many cases.", "Meteorologists watch pressure trends carefully."],
    ),
    q1(
      "is7a-wi-24",
      "advanced",
      "A weather station recorded pressure falling steadily for three days while clouds thickened and humidity rose. What is the most likely weather coming?",
      mcq(
        [
          "Hot dry weather with clear skies",
          "Rain or storms",
          "Strong winds only with no rain",
          "Snow",
        ],
        1,
      ),
      "Rain or storms",
      ["Falling pressure with thickening clouds and high humidity suggests approaching rain.", "These signs together are a classic warning of wet weather."],
    ),
    q1(
      "is7a-wi-25",
      "advanced",
      "Two students debate: Amina says climate is what the weather is like today; Baraka says climate is the average weather over many years. Who is correct and why?",
      mcq(
        [
          "Amina, because weather and climate are the same",
          "Baraka, because climate is an average taken over many years while weather is moment to moment",
          "Both are correct",
          "Neither is correct",
        ],
        1,
      ),
      "Baraka, because climate is an average taken over many years",
      ["A single day is weather, not climate.", "Climate needs data collected over decades."],
    ),
    q1(
      "is7a-wi-26",
      "advanced",
      "A school wants to set up its own weather station. Which set of instruments would measure ALL the weather elements correctly?",
      mcq(
        [
          "Two thermometers and a rain gauge",
          "Thermometer, rain gauge, wind vane, anemometer, barometer and hygrometer",
          "A wind vane and a barometer",
          "A rain gauge and a thermometer",
        ],
        1,
      ),
      "Thermometer, rain gauge, wind vane, anemometer, barometer and hygrometer",
      ["Six elements need six instruments.", "Each instrument covers one element."],
    ),
    q1(
      "is7a-wi-27",
      "advanced",
      "Why does the KMD compare today's readings with records for the SAME season in past years?",
      mcq(
        [
          "To make the reports longer",
          "Because weather patterns repeat with the seasons, so past data helps predict the future",
          "To avoid using instruments",
          "Because past years were hotter",
        ],
        1,
      ),
      "Because weather patterns repeat with the seasons",
      ["Seasons repeat year after year in Kenya.", "Comparing like with like gives the best forecast."],
    ),
    bq({
      key: "is7a-wi-28",
      difficulty: "standard",
      prompt: "State two weather elements and the instrument used to measure each.",
      answer: text([
        "temperature - thermometer",
        "rainfall - rain gauge",
        "wind speed - anemometer",
        "wind direction - wind vane",
        "atmospheric pressure - barometer",
        "humidity - hygrometer",
      ]),
      finalAnswer: "e.g. Temperature is measured with a thermometer; rainfall with a rain gauge",
      steps: [
        ["Weather elements include temperature, rainfall, wind, pressure and humidity.", "List the elements first.", "B1"],
        ["Each element has a matching instrument.", "Match each element to its instrument.", "B1"],
        ["Any two correct pairs score.", "Award 1 mark per correct pair, max 2.", "A1"],
      ],
      notes: ["Accept any two correct element-instrument pairs."],
    }),
    bq({
      key: "is7a-wi-29",
      difficulty: "advanced",
      prompt: "Explain how a weather forecast is produced, from measurement to public announcement.",
      answer: text([
        "measure elements with instruments",
        "record and send data to KMD",
        "compare with past records",
        "predict and announce on radio TV",
      ]),
      finalAnswer: "Instruments measure elements, data is recorded and sent to the KMD, compared with past records, then a forecast is announced on radio, TV and the KMD website",
      steps: [
        ["Instruments measure temperature, rainfall, wind, pressure and humidity at stations.", "Measurements come first.", "B1"],
        ["Data are recorded and sent to the Kenya Meteorological Department.", "The KMD collects national data.", "B1"],
        ["Readings are compared with past records for the same season.", "Patterns help prediction.", "B1"],
        ["Forecasters predict the weather and announce it on radio, TV and online.", "The public receives the forecast.", "A1"],
      ],
      notes: ["Award marks for a correct sequence of at least three stages."],
    }),
    q1(
      "is7a-wi-30",
      "advanced",
      "A class records daily temperatures for a month: mostly 18 to 24 degrees Celsius with occasional drops. What can they conclude about the CLIMATE of their area?",
      mcq(
        [
          "The climate is very hot",
          "The climate is cool to warm with moderate temperatures",
          "The climate cannot be described",
          "The climate is always cold",
        ],
        1,
      ),
      "The climate is cool to warm with moderate temperatures",
      ["A month of data gives an idea of typical conditions.", "Climate is the average pattern over many years."],
    ),
  ],
});

/* ------------------------------------------------------------------ */

const rainClimate = makeConcept({
  slug: "how-rain-forms-and-kenyas-climate-zones",
  title: "How rain forms and Kenya's climate zones",
  summary:
    "Describe how rain forms through the water cycle and identify the climate zones of Kenya and their effects on people.",
  lesson: {
    objectives: [
      "Describe the stages of the water cycle",
      "Explain how clouds and rain form",
      "Name the climate zones of Kenya and their main features",
    ],
    explanation: [
      "The water cycle is the continuous movement of water between the land, sea and air. The sun heats water in oceans, lakes, rivers and wet soil. Some water changes to vapour and rises (evaporation). High in the air it is cold, so the vapour condenses into tiny droplets around dust particles to form clouds. The droplets join together until they become heavy and fall as precipitation: rain, hail or snow. The water collects in seas, lakes and rivers or soaks into the soil, and the cycle starts again. No water is lost or created; it is only recycled.",
      "Rain forms when cloud droplets grow too heavy to stay in the air. Warm moist air rises, cools and condenses. In Kenya, rain falls in two main seasons: the long rains from about March to May and the short rains from about October to December. The amount and timing vary from place to place.",
      "Kenya lies just south of the equator, so it has a warm climate, but rainfall and temperature change with altitude and location. The lake basin around Lake Victoria and the western highlands receive high, reliable rainfall, good for maize, cassava, tea and coffee. The coastal strip has two rainy seasons and supports coconuts, cashewnuts and fishing. The highlands of the Aberdares, Mount Kenya and parts of the Rift Valley are cool with reliable rain. The arid and semi-arid north, including Turkana, Garissa, Wajir and Marsabit, gets little and unreliable rain, so people practise nomadic pastoralism with goats, sheep and camels.",
    ],
    keyFacts: [
      {
        title: "Evaporation",
        statement:
          "Water changes to vapour when heated by the sun and rises into the air.",
      },
      {
        title: "Condensation",
        statement:
          "Vapour cools and changes back to liquid droplets that form clouds.",
      },
      {
        title: "Kenyan rainy seasons",
        statement:
          "Long rains about March to May; short rains about October to December.",
      },
      {
        title: "Arid zones",
        statement:
          "Low, unreliable rainfall; nomadic pastoralism is common.",
      },
    ],
    workedExample: {
      problem: "Name the stage of the water cycle in which water vapour changes back to liquid droplets.",
      diagram: waterCycle,
      steps: [
        "Vapour rises and cools high in the air.",
        "Cooling changes the vapour back to liquid droplets.",
        "This stage is called condensation.",
      ],
      answer: "Condensation.",
    },
    commonMistakes: [
      "Thinking rain comes from rivers only; most rain starts as water vapour from seas and lakes",
      "Thinking the water cycle loses water; water is recycled",
      "Saying all of Kenya has the same rainfall; it varies with place and altitude",
    ],
    realLifeLink:
      "Tea and coffee farms in Kericho need the reliable highland rains, while Samburu pastoralists move herds to follow grass after the short rains.",
    diagrams: [waterCycle, rainFormation, climateZonesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Evaporation",
      statement:
        "The change of liquid water to vapour when heated, usually by the sun.",
    },
    {
      kind: "definition",
      title: "Condensation",
      statement:
        "The change of water vapour to liquid droplets when it cools; it forms clouds.",
    },
    {
      kind: "law",
      title: "Water cycle",
      statement:
        "Water is continuously recycled between the land, sea and air; it is neither created nor destroyed.",
    },
  ],
  questions: [
    q1(
      "is7a-rz-01",
      "foundation",
      "The water cycle is the continuous movement of water between",
      mcq(
        ["the land, sea and air", "two rivers only", "the soil and rocks", "plants and animals"],
        0,
      ),
      "the land, sea and air",
      ["Water moves between oceans, land surfaces and the atmosphere.", "It never leaves the cycle."],
    ),
    q1(
      "is7a-rz-02",
      "foundation",
      "Evaporation is the change of",
      mcq(
        ["vapour to liquid", "liquid water to water vapour", "ice to water", "clouds to rain"],
        1,
      ),
      "liquid water to water vapour",
      ["The sun heats water and it rises as vapour.", "This usually happens from seas, lakes and wet soil."],
    ),
    q1(
      "is7a-rz-03",
      "foundation",
      "Condensation is the change of",
      mcq(
        ["water vapour to liquid droplets", "liquid to vapour", "solid to liquid", "rain to hail"],
        0,
      ),
      "water vapour to liquid droplets",
      ["Vapour cools high in the air and changes back to liquid.", "This forms clouds."],
    ),
    q1(
      "is7a-rz-04",
      "foundation",
      "Rain, hail and snow are all forms of",
      mcq(["evaporation", "condensation", "precipitation", "collection"], 2),
      "precipitation",
      ["Precipitation is water falling from clouds.", "In Kenya, rain is the common form."],
    ),
    q1(
      "is7a-rz-05",
      "foundation",
      "After rain falls and collects in rivers and seas, the water cycle",
      mcq(
        ["ends", "starts again with evaporation", "turns into ice", "disappears forever"],
        1,
      ),
      "starts again with evaporation",
      ["The cycle is continuous and has no end.", "The same water is used over and over."],
    ),
    q1(
      "is7a-rz-06",
      "foundation",
      "Kenya's long rainy season is about",
      mcq(
        ["January to February", "March to May", "June to August", "December only"],
        1,
      ),
      "March to May",
      ["The long rains fall about March to May.", "The short rains are about October to December."],
    ),
    q1(
      "is7a-rz-07",
      "foundation",
      "Kenya's short rainy season is about",
      mcq(
        ["March to May", "October to December", "July to September", "November only"],
        1,
      ),
      "October to December",
      ["The short rains come about October to December.", "They are lighter than the long rains."],
    ),
    q1(
      "is7a-rz-08",
      "foundation",
      "Which climate zone gets the LEAST reliable rainfall in Kenya?",
      mcq(
        ["Lake basin", "Highland", "Coastal", "Arid and semi-arid north"],
        3,
      ),
      "Arid and semi-arid north",
      ["Areas like Turkana and Wajir get little and unreliable rain.", "People there practise nomadic pastoralism."],
    ),
    q1(
      "is7a-rz-09",
      "foundation",
      "Tea and coffee are mainly grown in Kenya's",
      mcq(
        ["Arid north", "Highland zone", "Desert areas", "Sea beaches"],
        1,
      ),
      "Highland zone",
      ["Highlands such as Kericho and the Aberdares have cool temperatures and reliable rain.", "These crops need those conditions."],
    ),
    q1(
      "is7a-rz-10",
      "foundation",
      "Nomadic pastoralists move with their animals mainly because",
      mcq(
        ["they dislike houses", "rainfall is low and unreliable, so grass is found where it has rained", "they are chasing lions only", "the government forces them"],
        1,
      ),
      "rainfall is low and unreliable, so grass is found where it has rained",
      ["In arid areas grass grows after rain.", "Herders move to find fresh grazing."],
    ),
    q1(
      "is7a-rz-11",
      "foundation",
      "Clouds are made of",
      mcq(
        ["tiny water droplets", "smoke only", "dust only", "ice blocks"],
        0,
      ),
      "tiny water droplets",
      ["Condensation forms billions of tiny droplets.", "They join together to form clouds."],
    ),
    bq({
      key: "is7a-rz-12",
      difficulty: "foundation",
      prompt: "The water cycle diagram shows a stage marked ?. Which stage is it?",
      diagram: waterCycleMissing,
      answer: mcq(
        ["Collection", "Evaporation", "Condensation", "Precipitation"],
        2,
      ),
      finalAnswer: "Condensation",
      steps: [
        ["Vapour must change back to droplets before rain can fall.", "The missing stage comes between evaporation and precipitation.", "M1"],
        ["That change is condensation.", "Condensation forms clouds.", "A1"],
      ],
    }),
    bq({
      key: "is7a-rz-13",
      difficulty: "standard",
      prompt: "Use the water cycle diagram. Which stage follows evaporation?",
      diagram: waterCycle,
      answer: mcq(
        ["Collection", "Condensation", "Precipitation", "Runoff"],
        1,
      ),
      finalAnswer: "Condensation",
      steps: [
        ["After vapour rises it cools and condenses.", "Follow the ring order.", "M1"],
        ["The stage after evaporation is condensation.", "It forms the clouds.", "A1"],
      ],
    }),
    q1(
      "is7a-rz-14",
      "standard",
      "Dust particles in the air are important in rain formation because",
      mcq(
        ["they make the rain smell nice", "water vapour needs surfaces to condense on, forming droplets", "they stop the rain", "they create the sun"],
        1,
      ),
      "water vapour needs surfaces to condense on, forming droplets",
      ["Without particles, droplets struggle to form.", "Condensation needs tiny nuclei such as dust."],
    ),
    q1(
      "is7a-rz-15",
      "standard",
      "Rainfall is measured in",
      mcq(["millibars", "millimetres", "degrees Celsius", "kilometres"], 1),
      "millimetres",
      ["A rain gauge collects rain and the depth is read in millimetres.", "It measures how deep the water would be."],
    ),
    bq({
      key: "is7a-rz-16",
      difficulty: "standard",
      prompt: "Use the climate zones table. Which zone supports fishing and coconuts?",
      diagram: climateZonesTable,
      answer: mcq(
        ["Lake basin", "Highland", "Coastal", "Arid north"],
        2,
      ),
      finalAnswer: "Coastal",
      steps: [
        ["Look at the main activity column of the table.", "Match fishing and coconuts to a zone.", "M1"],
        ["The coastal zone lists fishing and coconuts.", "It has warm humid weather near the sea.", "A1"],
      ],
    }),
    q1(
      "is7a-rz-17",
      "standard",
      "A place has cool temperatures and reliable rainfall all year. It is most likely in Kenya's",
      mcq(
        ["Arid north", "Highland zone", "Coastal desert", "Dry river valley"],
        1,
      ),
      "Highland zone",
      ["Highlands are cooler because of altitude.", "Rain is reliable there."],
    ),
    q1(
      "is7a-rz-18",
      "standard",
      "Which statement about Kenya's climate zones is correct?",
      mcq(
        [
          "All parts of Kenya get the same rainfall",
          "Rainfall and temperature vary from place to place and with altitude",
          "Only the coast gets rain",
          "The north gets the most rain",
        ],
        1,
      ),
      "Rainfall and temperature vary from place to place and with altitude",
      ["Kenya has several distinct climate zones.", "Altitude strongly affects temperature."],
    ),
    q1(
      "is7a-rz-19",
      "standard",
      "Why do highland areas like Kericho grow tea while Turkana does not?",
      mcq(
        [
          "Turkana is too cold for all plants",
          "Kericho has cool temperatures and reliable rainfall, while Turkana is hot and dry",
          "Tea grows only near the equator",
          "There is no soil in Turkana",
        ],
        1,
      ),
      "Kericho has cool temperatures and reliable rainfall, while Turkana is hot and dry",
      ["Different climates suit different crops.", "Tea needs the cool wet highlands."],
    ),
    q1(
      "is7a-rz-20",
      "standard",
      "A rain gauge recorded 8 mm, 12 mm and 4 mm on three days. What is the mean daily rainfall?",
      num(8, "mm"),
      "8 mm",
      ["(8 + 12 + 4) = 24; 24 divided by 3 = 8.", "Mean = total divided by number of days."],
    ),
    q1(
      "is7a-rz-21",
      "standard",
      "Evaporation is fastest on",
      mcq(
        ["cold still mornings", "hot sunny days with wind", "rainy nights", "cloudy winter days"],
        1,
      ),
      "hot sunny days with wind",
      ["Heat and wind speed up evaporation.", "More water changes to vapour."],
    ),
    q1(
      "is7a-rz-22",
      "standard",
      "In the water cycle, collection includes water",
      mcq(
        [
          "turning to vapour",
          "falling as rain",
          "collecting in oceans, lakes, rivers and soil",
          "forming clouds",
        ],
        2,
      ),
      "collecting in oceans, lakes, rivers and soil",
      ["After precipitation, water gathers in bodies of water or soaks in.", "This stage feeds the next evaporation."],
    ),
    q1(
      "is7a-rz-23",
      "standard",
      "Which is a form of precipitation?",
      mcq(["Evaporation", "Condensation", "Rain", "Collection"], 2),
      "Rain",
      ["Precipitation is water falling from clouds.", "In Kenya it is mostly rain."],
    ),
    bq({
      key: "is7a-rz-24",
      difficulty: "advanced",
      prompt: "Use the rain formation flow chart. After vapour rises and cools, what happens next before rain falls?",
      diagram: rainFormation,
      answer: mcq(
        ["The vapour disappears", "Droplets join to form clouds and grow too heavy to float", "The sun stops shining", "The wind stops blowing"],
        1,
      ),
      finalAnswer: "Droplets join to form clouds and grow too heavy to float",
      steps: [
        ["Follow the flow chart order after vapour rises and cools.", "The next step is cloud formation.", "M1"],
        ["Droplets collide, join and grow too heavy to float, then fall as rain.", "This is precipitation.", "A1"],
      ],
    }),
    q1(
      "is7a-rz-25",
      "advanced",
      "A trader wants to grow mangoes. Which Kenyan climate zone would suit best?",
      mcq(
        [
          "The driest part of Turkana",
          "A warm area with reliable rainfall such as the lake basin or coastal zone",
          "A cold mountaintop",
          "Any zone is equally suitable",
        ],
        1,
      ),
      "A warm area with reliable rainfall such as the lake basin or coastal zone",
      ["Mangoes need warmth and regular water.", "Arid zones are unsuitable."],
    ),
    q1(
      "is7a-rz-26",
      "advanced",
      "Why is rainfall more reliable in the highlands than in the arid north?",
      mcq(
        [
          "The north has too many clouds",
          "Moist air is forced to rise over high land, cools and condenses into rain",
          "The highlands are closer to the sea",
          "Rain gauges are broken in the north",
        ],
        1,
      ),
      "Moist air is forced to rise over high land, cools and condenses into rain",
      ["Rising air cools and condenses water vapour.", "This orographic effect gives highlands more rain."],
    ),
    q1(
      "is7a-rz-27",
      "advanced",
      "A student says the water cycle destroys water because rain does not fall everywhere. Which correction is right?",
      mcq(
        [
          "The student is right; water is destroyed",
          "Water is not destroyed; it keeps moving between land, sea and air",
          "Water is created by the sun",
          "Rain only falls in one place forever",
        ],
        1,
      ),
      "Water is not destroyed; it keeps moving between land, sea and air",
      ["The cycle is continuous and water is recycled.", "No water is created or destroyed."],
    ),
    bq({
      key: "is7a-rz-28",
      difficulty: "standard",
      prompt: "Describe how rain forms, naming the processes involved.",
      answer: text([
        "evaporation",
        "condensation",
        "clouds form",
        "droplets grow heavy and fall",
        "precipitation",
      ]),
      finalAnswer: "The sun evaporates water, vapour rises and cools to condense into cloud droplets, which join and grow too heavy and fall as rain",
      steps: [
        ["The sun heats water and it evaporates as vapour.", "Evaporation starts the process.", "B1"],
        ["Vapour rises, cools and condenses into droplets around dust particles.", "Condensation forms clouds.", "B1"],
        ["Droplets join and grow too heavy to float, then fall as rain.", "This falling is precipitation.", "A1"],
      ],
      notes: ["Accept answers naming evaporation, condensation and precipitation."],
    }),
    bq({
      key: "is7a-rz-29",
      difficulty: "advanced",
      prompt: "Name two climate zones of Kenya and describe one activity or crop suited to each.",
      answer: text([
        "highland - tea coffee",
        "lake basin - maize cassava",
        "coastal - coconuts fishing",
        "arid - pastoralism goats camels",
      ]),
      finalAnswer: "e.g. Highlands: cool with reliable rain, suited to tea and coffee. Arid north: hot and dry, suited to nomadic pastoralism",
      steps: [
        ["Kenya has several climate zones based on rainfall and altitude.", "Name any two zones.", "B1"],
        ["Each zone has typical rainfall and temperature.", "Describe the conditions.", "B1"],
        ["Match an activity or crop to each zone.", "Award 1 mark per correct zone-activity pair, max 2.", "A1"],
      ],
      notes: ["Accept any two correct zones with suitable activities."],
    }),
    q1(
      "is7a-rz-30",
      "advanced",
      "Compare the lake basin and the arid north of Kenya. Which statement is correct?",
      mcq(
        [
          "Both get the same rainfall",
          "The lake basin gets high reliable rainfall while the arid north gets low unreliable rainfall",
          "The arid north is better for tea",
          "The lake basin has no rain",
        ],
        1,
      ),
      "The lake basin gets high reliable rainfall while the arid north gets low unreliable rainfall",
      ["The two zones differ greatly in rainfall.", "This affects farming and lifestyle."],
    ),
  ],
});

/* ------------------------------------------------------------------ */

const ecology = makeConcept({
  slug: "habitats-food-chains-and-food-webs",
  title: "Habitats, food chains and food webs",
  summary:
    "Explain habitats and ecosystems, the roles of producers, consumers and decomposers, and how food chains and food webs show energy flow.",
  lesson: {
    objectives: [
      "Define habitat and ecosystem",
      "Name the roles of producers, consumers and decomposers",
      "Construct a food chain and explain what a food web shows",
    ],
    explanation: [
      "A habitat is the natural home of an organism, the place where it lives and finds food, water and shelter. Examples include a forest, a lake, a savanna and a coral reef. An ecosystem is a community of living things together with their physical environment, for example a pond with its fish, plants, water and mud. A habitat is part of an ecosystem.",
      "Organisms in an ecosystem have different roles. Producers, mainly green plants and algae, make their own food by photosynthesis using sunlight, carbon dioxide and water. Consumers cannot make their own food and must eat other organisms. Herbivores eat only plants, carnivores eat only animals, and omnivores eat both. Decomposers, such as bacteria and fungi, break down dead plants and animals and return nutrients to the soil so producers can use them again.",
      "A food chain shows the feeding relationships in a straight line, for example grass to grasshopper to lizard to eagle. The arrows point from the food to the feeder because energy flows that way. In most ecosystems only about one tenth of the energy passes to the next level, so food chains are usually short. A food web is many food chains joined together; it shows that most organisms eat more than one kind of food, so if one food source fails others remain.",
    ],
    keyFacts: [
      {
        title: "Habitat",
        statement:
          "The natural home of an organism where it finds food, water and shelter.",
      },
      {
        title: "Producer",
        statement:
          "A green plant or alga that makes its own food by photosynthesis.",
      },
      {
        title: "Decomposer",
        statement:
          "Bacteria and fungi that break down dead matter and return nutrients to the soil.",
      },
      {
        title: "Food web",
        statement:
          "Many food chains joined together; shows organisms eat several foods.",
      },
    ],
    workedExample: {
      problem: "Identify the producer, primary consumer and secondary consumer in the chain grass, rabbit, fox.",
      diagram: foodChainFlow,
      steps: [
        "Grass makes its own food, so it is the producer.",
        "The rabbit eats grass, so it is the primary consumer.",
        "The fox eats the rabbit, so it is the secondary consumer.",
      ],
      answer:
        "Producer: grass. Primary consumer: rabbit. Secondary consumer: fox.",
    },
    commonMistakes: [
      "Drawing arrows from feeder to food instead of from food to feeder",
      "Calling decomposers consumers; they break down dead matter",
      "Thinking food chains can be very long; energy is lost at each level",
    ],
    realLifeLink:
      "A Kenyan savanna, a school garden, and a pond in the school compound are all ecosystems. Decomposers in soil turn fallen leaves into nutrients for new crops.",
    diagrams: [foodChainFlow, rolesTable, savannaWeb],
  },
  principles: [
    {
      kind: "definition",
      title: "Habitat",
      statement:
        "The natural environment in which an organism lives and finds what it needs.",
    },
    {
      kind: "definition",
      title: "Ecosystem",
      statement:
        "A community of living things and their physical environment interacting together.",
    },
    {
      kind: "law",
      title: "Energy flow",
      statement:
        "Energy flows from producers to consumers along food chains; most energy is lost at each level.",
    },
  ],
  questions: [
    q1(
      "is7a-ec-01",
      "foundation",
      "A habitat is",
      mcq(
        [
          "a food chain",
          "the natural home of an organism where it finds food, water and shelter",
          "a type of soil",
          "a weather forecast",
        ],
        1,
      ),
      "the natural home of an organism where it finds food, water and shelter",
      ["Habitats include forests, lakes and savannas.", "Each organism is suited to its habitat."],
    ),
    q1(
      "is7a-ec-02",
      "foundation",
      "An ecosystem is best described as",
      mcq(
        [
          "only the animals in a place",
          "living things together with their physical environment",
          "a single plant",
          "a food chain diagram",
        ],
        1,
      ),
      "living things together with their physical environment",
      ["Ecosystem = community plus environment.", "A pond with fish, plants, water and mud is an ecosystem."],
    ),
    q1(
      "is7a-ec-03",
      "foundation",
      "Producers are organisms that",
      mcq(
        ["eat only animals", "make their own food by photosynthesis", "break down dead matter", "live in water only"],
        1,
      ),
      "make their own food by photosynthesis",
      ["Green plants and algae are producers.", "They use sunlight, water and carbon dioxide."],
    ),
    q1(
      "is7a-ec-04",
      "foundation",
      "A herbivore is an animal that eats",
      mcq(["only meat", "only plants", "both plants and meat", "nothing"], 1),
      "only plants",
      ["Herbivores such as zebras and rabbits eat plants.", "They are primary consumers."],
    ),
    q1(
      "is7a-ec-05",
      "foundation",
      "A carnivore is an animal that eats",
      mcq(["only plants", "only animals", "both", "insects only"], 1),
      "only animals",
      ["Lions and eagles are carnivores.", "They are secondary or higher consumers."],
    ),
    q1(
      "is7a-ec-06",
      "foundation",
      "An omnivore eats",
      mcq(
        ["only plants", "only meat", "both plants and animals", "only dead matter"],
        2,
      ),
      "both plants and animals",
      ["Pigs, bears and humans are omnivores.", "They eat a mixed diet."],
    ),
    q1(
      "is7a-ec-07",
      "foundation",
      "Decomposers such as bacteria and fungi",
      mcq(
        [
          "make their own food",
          "break down dead matter and return nutrients to the soil",
          "eat only plants",
          "hunt other animals",
        ],
        1,
      ),
      "break down dead matter and return nutrients to the soil",
      ["Decomposers recycle nutrients.", "Without them dead matter would pile up."],
    ),
    q1(
      "is7a-ec-08",
      "foundation",
      "In a food chain, arrows point",
      mcq(
        ["from feeder to food", "from food to feeder, showing energy flow", "in both directions equally", "nowhere"],
        1,
      ),
      "from food to feeder, showing energy flow",
      ["Energy passes from the organism eaten to the eater.", "Grass arrow points to rabbit."],
    ),
    q1(
      "is7a-ec-09",
      "foundation",
      "A food web is",
      mcq(
        [
          "one single food chain",
          "many food chains joined together",
          "a type of habitat",
          "a weather map",
        ],
        1,
      ),
      "many food chains joined together",
      ["Most animals eat several kinds of food.", "Food webs show these links."],
    ),
    q1(
      "is7a-ec-10",
      "foundation",
      "In the chain grass, grasshopper, lizard, eagle, the eagle is the",
      mcq(
        ["producer", "primary consumer", "secondary consumer", "top consumer"],
        3,
      ),
      "top consumer",
      ["The eagle eats the lizard at the top of this chain.", "It has no predator shown here."],
    ),
    q1(
      "is7a-ec-11",
      "foundation",
      "Which is a producer?",
      mcq(["Lion", "Mushroom", "Maize plant", "Earthworm"], 2),
      "Maize plant",
      ["Maize makes food by photosynthesis.", "Mushrooms are decomposers."],
    ),
    q1(
      "is7a-ec-12",
      "foundation",
      "Which pair correctly names a producer and a decomposer?",
      mcq(
        [
          "Lion and eagle",
          "Grass and bacteria",
          "Zebra and hyena",
          "Fungus and maize",
        ],
        1,
      ),
      "Grass and bacteria",
      ["Grass is a producer, bacteria a decomposer.", "Fungi and bacteria break down dead matter."],
    ),
    bq({
      key: "is7a-ec-13",
      difficulty: "standard",
      prompt: "Use the roles table. A crow eats maize grains AND small insects. What is the crow?",
      diagram: rolesTable,
      answer: mcq(
        ["Herbivore", "Carnivore", "Omnivore", "Decomposer"],
        2,
      ),
      finalAnswer: "Omnivore",
      steps: [
        ["The crow eats both plant food (maize) and animal food (insects).", "Eating both types makes it an omnivore.", "M1"],
        ["Omnivores have mixed diets.", "This matches the roles table.", "A1"],
      ],
    }),
    bq({
      key: "is7a-ec-14",
      difficulty: "standard",
      prompt: "Use the food web. What does the grasshopper eat?",
      diagram: savannaWeb,
      answer: mcq(["Zebra", "Grass", "Lion", "Lizard"], 1),
      finalAnswer: "Grass",
      steps: [
        ["In a food web arrows point from food to feeder.", "Find the arrow ending at grasshopper.", "M1"],
        ["The arrow runs from grass to grasshopper.", "So grasshopper eats grass.", "A1"],
      ],
    }),
    bq({
      key: "is7a-ec-15",
      difficulty: "standard",
      prompt: "In the food web, which animals eat the zebra?",
      diagram: savannaWeb,
      answer: mcq(
        ["Grasshopper and eagle", "Lion and hyena", "Giraffe and grass", "Bacteria only"],
        1,
      ),
      finalAnswer: "Lion and hyena",
      steps: [
        ["Arrows from zebra point to its feeders.", "Follow arrows away from zebra.", "M1"],
        ["Both lion and hyena feed on zebra.", "They are the feeders shown.", "A1"],
      ],
    }),
    q1(
      "is7a-ec-16",
      "standard",
      "Why is only about one tenth of energy passed to the next level in a food chain?",
      mcq(
        [
          "Most energy is used for movement, warmth and life processes and is lost as heat",
          "Plants make too little food",
          "Predators waste food",
          "The sun gives too little energy",
        ],
        0,
      ),
      "Most energy is used for movement, warmth and life processes and is lost as heat",
      ["Only a small part is stored for the next level.", "This is why food chains are short."],
    ),
    q1(
      "is7a-ec-17",
      "standard",
      "A food chain grass, rabbit, fox is shorter than a food web because",
      mcq(
        [
          "food webs have no arrows",
          "a food web shows many linked feeding paths, while a chain shows one straight path",
          "chains are drawn bigger",
          "food webs have no decomposers",
        ],
        1,
      ),
      "a food web shows many linked feeding paths, while a chain shows one straight path",
      ["Most organisms eat more than one food.", "A web captures this complexity."],
    ),
    q1(
      "is7a-ec-18",
      "standard",
      "If all the grass in a grassland ecosystem died, which group would be affected FIRST?",
      mcq(
        ["Top carnivores", "Decomposers", "Primary consumers such as grazers", "Nothing"],
        2,
      ),
      "Primary consumers such as grazers",
      ["Grazers eat grass directly.", "The effect then spreads up the food chain."],
    ),
    q1(
      "is7a-ec-19",
      "standard",
      "Decomposers are important because they",
      mcq(
        [
          "eat all the plants",
          "break down dead matter and return nutrients to the soil for producers",
          "make the weather",
          "hunt herbivores",
        ],
        1,
      ),
      "break down dead matter and return nutrients to the soil for producers",
      ["Nutrients cycle back to plants.", "This keeps the ecosystem productive."],
    ),
    q1(
      "is7a-ec-20",
      "standard",
      "A pond ecosystem includes water, mud, algae, fish and frogs. Which is the producer?",
      mcq(["Fish", "Frogs", "Algae", "Mud"], 2),
      "Algae",
      ["Algae are green and make food by photosynthesis.", "Mud and water are the non-living parts."],
    ),
    q1(
      "is7a-ec-21",
      "standard",
      "Why do food chains rarely have more than four or five levels?",
      mcq(
        [
          "There are not enough animals",
          "Energy is lost at each level, so too little remains for higher levels",
          "Chains are hard to draw",
          "Plants refuse to be eaten",
        ],
        1,
      ),
      "Energy is lost at each level, so too little remains for higher levels",
      ["Only about one tenth passes on.", "After a few levels too little energy remains."],
    ),
    q1(
      "is7a-ec-22",
      "standard",
      "In a food web, an animal that eats several kinds of food is",
      mcq(
        [
          "more likely to survive if one food source fails",
          "always a producer",
          "unable to find food",
          "a decomposer",
        ],
        0,
      ),
      "more likely to survive if one food source fails",
      ["Food webs give alternative food sources.", "This makes ecosystems more stable."],
    ),
    q1(
      "is7a-ec-23",
      "advanced",
      "A farmer clears a forest to plant tea. What is the most likely effect on the ecosystem?",
      mcq(
        [
          "Nothing changes",
          "Producers, consumers and decomposers lose habitat; food chains are disrupted",
          "Only decomposers are affected",
          "The ecosystem becomes stronger",
        ],
        1,
      ),
      "Producers, consumers and decomposers lose habitat; food chains are disrupted",
      ["Removing producers affects every level above them.", "Habitat loss reduces biodiversity."],
    ),
    q1(
      "is7a-ec-24",
      "advanced",
      "A student draws grass, rabbit, fox with arrows rabbit to grass and fox to rabbit. What is wrong?",
      mcq(
        [
          "Nothing is wrong",
          "Arrows must point from food to feeder: grass to rabbit to fox",
          "Foxes do not eat rabbits",
          "Grass is not a producer",
        ],
        1,
      ),
      "Arrows must point from food to feeder: grass to rabbit to fox",
      ["Arrows show the direction of energy flow.", "Energy flows from food to feeder."],
    ),
    bq({
      key: "is7a-ec-25",
      difficulty: "advanced",
      prompt: "In the savanna food web, why might the removal of lizards cause the eagle population to FALL?",
      diagram: savannaWeb,
      answer: mcq(
        [
          "Eagles only eat lizards",
          "Lizards are one food source for eagles; losing them reduces available food",
          "Eagles eat grass",
          "It would not affect eagles at all",
        ],
        1,
      ),
      finalAnswer: "Lizards are one food source for eagles; losing them reduces available food",
      steps: [
        ["Check the food web for the lizard-eagle link.", "The web shows lizard feeding eagle.", "M1"],
        ["Losing lizards reduces the food available to eagles.", "Less food can mean fewer eagles.", "A1"],
      ],
    }),
    q1(
      "is7a-ec-26",
      "advanced",
      "Which statement about ecosystems is MOST correct?",
      mcq(
        [
          "Removing any one species has no effect",
          "All parts are linked; removing producers or decomposers affects the whole system",
          "Only carnivores matter",
          "Decomposers are harmful",
        ],
        1,
      ),
      "All parts are linked; removing producers or decomposers affects the whole system",
      ["Ecosystems depend on producers AND decomposers.", "Links in food webs transfer effects widely."],
    ),
    q1(
      "is7a-ec-27",
      "advanced",
      "A food chain in a school garden: cabbage, aphid, ladybird. If ladybirds are all removed, what happens to aphids?",
      mcq(
        ["Aphids decrease", "Aphids increase because their predator is gone", "Cabbage increases", "Nothing changes"],
        1,
      ),
      "Aphids increase because their predator is gone",
      ["Ladybirds eat aphids.", "Without predators, prey numbers rise."],
    ),
    bq({
      key: "is7a-ec-28",
      difficulty: "standard",
      prompt: "Define the terms producer, consumer and decomposer, giving one example of each.",
      answer: text([
        "producer makes own food photosynthesis plant",
        "consumer eats other organisms",
        "decomposer breaks down dead matter bacteria fungi",
      ]),
      finalAnswer: "Producer: makes own food, e.g. grass. Consumer: eats other organisms, e.g. zebra. Decomposer: breaks down dead matter, e.g. bacteria or fungi",
      steps: [
        ["A producer makes its own food by photosynthesis.", "Example: grass, maize, algae.", "B1"],
        ["A consumer eats other organisms.", "Example: zebra, lion, human.", "B1"],
        ["A decomposer breaks down dead matter.", "Example: bacteria, fungi. Award 1 mark per correct definition with example.", "A1"],
      ],
      notes: ["Award up to 3 marks; accept any correct examples."],
    }),
    bq({
      key: "is7a-ec-29",
      difficulty: "advanced",
      prompt: "Explain why a food web is more realistic than a single food chain, using the savanna web as an example.",
      answer: text([
        "many chains joined",
        "organisms eat several foods",
        "stable if one food source fails",
        "shows links between species",
      ]),
      finalAnswer: "A food web joins many food chains, showing that organisms like zebras and eagles eat several foods; if one food source is lost others remain, making the ecosystem more stable",
      steps: [
        ["A food web combines many food chains.", "It shows all feeding links.", "B1"],
        ["Most organisms eat more than one kind of food.", "Example: zebra eats grass and acacia.", "B1"],
        ["If one food source fails, alternatives remain, so the web is more stable than a single chain.", "This is the key advantage.", "A1"],
      ],
      notes: ["Award marks for web structure and stability argument."],
    }),
    q1(
      "is7a-ec-30",
      "advanced",
      "Why must every food chain begin with a producer?",
      mcq(
        [
          "Because producers are the tastiest",
          "Only producers can capture energy from the sun and start the energy flow",
          "Consumers cannot eat anything",
          "Decomposers need plants to live in",
        ],
        1,
      ),
      "Only producers can capture energy from the sun and start the energy flow",
      ["All energy in an ecosystem comes from the sun via photosynthesis.", "Consumers depend on this energy."],
    ),
  ],
});

/* ------------------------------------------------------------------ */

const conservation = makeConcept({
  slug: "adaptation-and-conservation",
  title: "Adaptation and conservation",
  summary:
    "Describe adaptations that help organisms survive and explain threats to wildlife and ways of conserving them.",
  lesson: {
    objectives: [
      "Explain what an adaptation is and give examples",
      "Name major threats to wildlife in Kenya",
      "Describe ways of conserving plants and animals",
    ],
    explanation: [
      "An adaptation is an inherited feature that helps an organism survive in its environment. Desert plants such as cacti have spines instead of leaves and thick stems that store water, so they lose very little water. Camels have humps that store fat, wide feet for walking on sand, and long eyelashes that keep out sand. The chameleon changes colour to match its surroundings, which is camouflage that hides it from predators. Fish have streamlined bodies and fins for swimming, while eagles have sharp eyes and hooked beaks for catching and tearing prey. Some animals are nocturnal, active at night to avoid the heat of the day.",
      "Many Kenyan animals and plants are threatened. Poaching kills animals for ivory, skins and meat; the black rhino, Grevy's zebra and mountain gorilla are endangered. Deforestation for timber, farming and charcoal destroys habitats and causes soil erosion. Pollution poisons rivers, soil and air. Overgrazing by too many animals destroys grassland. Climate change brings irregular rains and drought.",
      "Conservation means protecting and wisely using living things. Kenya has national parks and reserves such as Maasai Mara, Amboseli, Tsavo and Nakuru, managed by the Kenya Wildlife Service (KWS). Anti-poaching patrols and strict laws protect animals. Reforestation and tree planting restore habitats. Community conservancies let local people benefit from wildlife tourism. Proper waste disposal and clean energy reduce pollution. Controlled and rotational grazing prevents overgrazing. International agreements such as CITES control trade in endangered species.",
    ],
    keyFacts: [
      {
        title: "Adaptation",
        statement:
          "An inherited feature that helps an organism survive in its environment.",
      },
      {
        title: "Endangered species",
        statement:
          "Animals at risk of disappearing, such as the black rhino and Grevy's zebra.",
      },
      {
        title: "Conservation",
        statement:
          "Protecting and wisely using living things for present and future generations.",
      },
      {
        title: "KWS",
        statement:
          "The Kenya Wildlife Service manages national parks and protects wildlife.",
      },
    ],
    workedExample: {
      problem: "Give an adaptation of the camel and explain how it helps survival.",
      diagram: adaptationTable,
      steps: [
        "A camel's hump stores fat, which it can use for energy and water when food is scarce.",
        "Wide feet stop it sinking in sand.",
        "These features help it survive in hot dry deserts.",
      ],
      answer:
        "The hump stores fat for energy and water; wide feet help it walk on sand.",
    },
    commonMistakes: [
      "Thinking animals choose to adapt during their lifetime; adaptations are inherited",
      "Confusing adaptation (feature of organism) with conservation (human action)",
      "Saying national parks only protect animals; they also protect habitats and plants",
    ],
    realLifeLink:
      "Visitors pay to see elephants in Amboseli, and that money supports local communities and anti-poaching patrols through conservancies.",
    diagrams: [adaptationTable, conservationTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Adaptation",
      statement:
        "An inherited feature that helps an organism survive and reproduce in its environment.",
    },
    {
      kind: "definition",
      title: "Conservation",
      statement:
        "The protection and wise use of plants, animals and their habitats for future generations.",
    },
    {
      kind: "law",
      title: "Natural selection",
      statement:
        "Organisms best suited to their environment survive and pass on their features to offspring.",
    },
  ],
  questions: [
    q1(
      "is7a-cv-01",
      "foundation",
      "An adaptation is",
      mcq(
        [
          "a disease",
          "an inherited feature that helps an organism survive in its environment",
          "a type of food",
          "a human invention",
        ],
        1,
      ),
      "an inherited feature that helps an organism survive in its environment",
      ["Adaptations are passed from parents to offspring.", "They improve survival chances."],
    ),
    q1(
      "is7a-cv-02",
      "foundation",
      "A cactus has spines instead of leaves mainly to",
      mcq(
        ["attract birds", "reduce water loss in dry conditions", "look nice", "store fat"],
        1,
      ),
      "reduce water loss in dry conditions",
      ["Leaves lose water through pores; spines lose much less.", "The thick stem stores water instead."],
    ),
    q1(
      "is7a-cv-03",
      "foundation",
      "A camel's hump stores",
      mcq(["water only", "fat", "bones", "honey"], 1),
      "fat",
      ["The fat can be used for energy and produces water when broken down.", "It helps the camel survive long journeys."],
    ),
    q1(
      "is7a-cv-04",
      "foundation",
      "The chameleon changes colour mainly for",
      mcq(
        ["decoration", "camouflage to hide from predators or prey", "keeping warm", "attracting mates only"],
        1,
      ),
      "camouflage to hide from predators or prey",
      ["Matching the background hides the animal.", "This is an adaptation for survival."],
    ),
    q1(
      "is7a-cv-05",
      "foundation",
      "Camouflage means",
      mcq(
        [
          "changing colour to attract mates",
          "resembling the surroundings so as to be less visible",
          "digging deep holes",
          "flying fast",
        ],
        1,
      ),
      "resembling the surroundings so as to be less visible",
      ["Camouflaged animals blend into their habitat.", "Examples: chameleon, stick insect."],
    ),
    q1(
      "is7a-cv-06",
      "foundation",
      "Fish have streamlined bodies and fins mainly to",
      mcq(
        ["look attractive", "move easily through water", "catch birds", "store fat"],
        1,
      ),
      "move easily through water",
      ["A smooth shape reduces resistance in water.", "Fins act like paddles and rudders."],
    ),
    q1(
      "is7a-cv-07",
      "foundation",
      "Poaching is",
      mcq(
        [
          "planting trees",
          "the illegal hunting or killing of protected animals",
          "watching birds",
          "feeding wildlife",
        ],
        1,
      ),
      "the illegal hunting or killing of protected animals",
      ["Poachers kill for ivory, skins and meat.", "It threatens many species."],
    ),
    q1(
      "is7a-cv-08",
      "foundation",
      "Which Kenyan animal is endangered?",
      mcq(
        ["Domestic chicken", "Black rhino", "House cat", "Goat"],
        1,
      ),
      "Black rhino",
      ["The black rhino is at risk of extinction.", "Grevy's zebra and mountain gorilla are also endangered."],
    ),
    q1(
      "is7a-cv-09",
      "foundation",
      "Conservation means",
      mcq(
        [
          "killing animals for money",
          "protecting and wisely using living things",
          "cutting all forests",
          "polluting rivers",
        ],
        1,
      ),
      "protecting and wisely using living things",
      ["Conservation is for present and future generations.", "It includes protection and wise use."],
    ),
    q1(
      "is7a-cv-10",
      "foundation",
      "The body that manages Kenya's national parks and protects wildlife is the",
      mcq(
        ["Red Cross",
        "Kenya Wildlife Service (KWS)",
        "Ministry of Education",
        "Tourism Board only",
      ],
        1,
      ),
      "Kenya Wildlife Service (KWS)",
      ["KWS manages parks such as Maasai Mara and Amboseli.", "It runs anti-poaching patrols."],
    ),
    q1(
      "is7a-cv-11",
      "foundation",
      "Deforestation is",
      mcq(
        [
          "planting more trees",
          "the cutting down of forests, which destroys habitats and causes soil erosion",
          "cleaning rivers",
          "building dams",
        ],
        1,
      ),
      "the cutting down of forests, which destroys habitats and causes soil erosion",
      ["Forests are homes to many species.", "Removing them exposes soil to erosion."],
    ),
    q1(
      "is7a-cv-12",
      "foundation",
      "National parks such as Maasai Mara and Amboseli help conservation by",
      mcq(
        [
          "allowing free hunting",
          "protecting animals and their habitats",
          "selling ivory",
          "building houses for animals",
        ],
        1,
      ),
      "protecting animals and their habitats",
      ["Parks provide safe areas for wildlife.", "KWS manages them."],
    ),
    bq({
      key: "is7a-cv-13",
      difficulty: "standard",
      prompt: "Use the adaptation table. Which organism's adaptation helps it survive long periods without water?",
      diagram: adaptationTable,
      answer: mcq(["Eagle", "Camel", "Fish", "Chameleon"], 1),
      finalAnswer: "Camel",
      steps: [
        ["Look at the 'how it helps' column.", "Match adaptations to survival needs.", "M1"],
        ["The camel's hump stores fat and wide feet help on sand, suiting dry deserts.", "It survives long without water.", "A1"],
      ],
    }),
    bq({
      key: "is7a-cv-14",
      difficulty: "standard",
      prompt: "Use the conservation table. Which threat is reduced by anti-poaching patrols and stiff laws?",
      diagram: conservationTable,
      answer: mcq(
        ["Deforestation", "Poaching", "Overgrazing", "Pollution"],
        1,
      ),
      finalAnswer: "Poaching",
      steps: [
        ["Match the action to the threat in the table.", "Anti-poaching targets illegal hunting.", "M1"],
        ["Stiff laws punish poachers, so the threat reduced is poaching.", "This protects endangered animals.", "A1"],
      ],
    }),
    q1(
      "is7a-cv-15",
      "standard",
      "Reforestation helps conservation because it",
      mcq(
        [
          "destroys more forests",
          "restores habitats and reduces soil erosion",
          "increases poaching",
          "uses up water",
        ],
        1,
      ),
      "restores habitats and reduces soil erosion",
      ["Trees give shelter and food to animals.", "Roots hold soil in place."],
    ),
    q1(
      "is7a-cv-16",
      "standard",
      "Community conservancies support conservation because they",
      mcq(
        [
          "let communities kill wildlife",
          "let local people benefit from wildlife tourism, giving them a reason to protect animals",
          "close all schools",
          "ban all farming",
        ],
        1,
      ),
      "let local people benefit from wildlife tourism, giving them a reason to protect animals",
      ["When people gain from wildlife, they protect it.", "This links conservation to livelihoods."],
    ),
    q1(
      "is7a-cv-17",
      "standard",
      "Why is overgrazing harmful to a grassland ecosystem?",
      mcq(
        [
          "It makes grass grow faster",
          "Too many animals eat grass faster than it regrows, destroying food for wildlife",
          "It helps predators",
          "It has no effect",
        ],
        1,
      ),
      "Too many animals eat grass faster than it regrows, destroying food for wildlife",
      ["Overgrazing removes vegetation cover.", "Soil is then exposed to erosion."],
    ),
    q1(
      "is7a-cv-18",
      "standard",
      "Controlled or rotational grazing means",
      mcq(
        [
          "letting animals graze everywhere at once",
          "moving animals between paddocks so grass can recover",
          "never letting animals graze",
          "grazing only at night",
        ],
        1,
      ),
      "moving animals between paddocks so grass can recover",
      ["Rest periods let grass regrow.", "It prevents overgrazing."],
    ),
    q1(
      "is7a-cv-19",
      "standard",
      "Which pair correctly matches an adaptation with its benefit?",
      mcq(
        [
          "Camel hump - storing fat for energy and water",
          "Eagle hooked beak - swimming fast",
          "Cactus spines - attracting pollinators",
          "Fish fins - flying",
        ],
        0,
      ),
      "Camel hump - storing fat for energy and water",
      ["Each adaptation matches the organism's environment.", "The other pairs are mismatched."],
    ),
    q1(
      "is7a-cv-20",
      "standard",
      "A chameleon that matches the colour of leaves is using",
      mcq(
        ["migration", "camouflage", "hibernation", "nocturnal activity"],
        1,
      ),
      "camouflage",
      ["Camouflage hides the animal from predators.","It blends with the background."],
    ),
    q1(
      "is7a-cv-21",
      "standard",
      "Animals that are active at night to avoid daytime heat are called",
      mcq(["diurnal", "nocturnal", "migratory", "herbivores"], 1),
      "nocturnal",
      ["Nocturnal animals avoid heat and some predators.", "Examples include bush babies and owls."],
    ),
    q1(
      "is7a-cv-22",
      "standard",
      "CITES is important in conservation because it",
      mcq(
        [
          "sells wildlife products",
          "controls international trade in endangered species",
          "builds roads",
          "teaches in schools",
        ],
        1,
      ),
      "controls international trade in endangered species",
      ["CITES limits trade that threatens species.","It protects animals across borders."],
    ),
    q1(
      "is7a-cv-23",
      "advanced",
      "A desert has very little rain. Which set of features would best suit a plant there?",
      mcq(
        [
          "Broad thin leaves that lose lots of water",
          "Spines instead of leaves and a thick water-storing stem",
          "No roots at all",
          "Bright flowers only",
        ],
        1,
      ),
      "Spines instead of leaves and a thick water-storing stem",
      ["Both features reduce water loss and store water.","They suit arid conditions."],
    ),
    q1(
      "is7a-cv-24",
      "advanced",
      "Why are adaptations said to be INHERITED rather than learned?",
      mcq(
        [
          "Because animals go to school",
          "Because they are passed from parents to offspring through genes",
          "Because they change every day",
          "Because they are taught by older animals",
        ],
        1,
      ),
      "Because they are passed from parents to offspring through genes",
      ["Adaptations are genetic features.","A camel's hump is present from birth."],
    ),
    bq({
      key: "is7a-cv-25",
      difficulty: "advanced",
      prompt: "Use the conservation table. A community dumps rubbish into a river used by hippos. What is the most likely result?",
      diagram: conservationTable,
      answer: mcq(
        [
          "The river becomes cleaner",
          "Pollution poisons the water and harms the hippos and other organisms",
          "Hippos multiply faster",
          "Nothing happens",
        ],
        1,
      ),
      finalAnswer: "Pollution poisons the water and harms the hippos and other organisms",
      steps: [
        ["Dumping rubbish into a river is pollution.", "Match the action to the threat column.", "M1"],
        ["Polluted water harms hippos and the whole food web.", "This is the likely result.", "A1"],
      ],
    }),
    q1(
      "is7a-cv-26",
      "advanced",
      "Which conservation action addresses BOTH habitat loss and soil erosion?",
      mcq(
        [
          "Anti-poaching patrols",
          "Reforestation and tree planting",
          "Building more roads",
          "Mining for gold",
        ],
        1,
      ),
      "Reforestation and tree planting",
      ["Trees restore habitats and roots hold soil.","They tackle two problems at once."],
    ),
    q1(
      "is7a-cv-27",
      "advanced",
      "An area has many rare animals but few jobs for nearby people. Which conservation strategy would most likely succeed?",
      mcq(
        [
          "Ban all visitors forever",
          "Set up a community conservancy where people earn from wildlife tourism",
          "Allow free poaching",
          "Ignore the animals",
        ],
        1,
      ),
      "Set up a community conservancy where people earn from wildlife tourism",
      ["People protect what benefits them.","Conservancies link wildlife to income."],
    ),
    bq({
      key: "is7a-cv-28",
      difficulty: "standard",
      prompt: "Name two adaptations of desert plants or animals and explain how each helps survival.",
      answer: text([
        "cactus spines reduce water loss",
        "cactus thick stem stores water",
        "camel hump stores fat",
        "camel wide feet walk on sand",
        "camouflage hides from predators",
      ]),
      finalAnswer: "e.g. Cactus spines reduce water loss; a camel's hump stores fat for energy and water",
      steps: [
        ["Choose two organisms suited to dry conditions.", "Examples: cactus, camel.", "B1"],
        ["State the adaptation for each.", "Example: spines instead of leaves.", "B1"],
        ["Explain how each helps survival.", "Award 1 mark per correct adaptation-benefit pair, max 2.", "A1"],
      ],
      notes: ["Accept any two correct adaptations with benefits."],
    }),
    bq({
      key: "is7a-cv-29",
      difficulty: "advanced",
      prompt: "Explain three threats to wildlife in Kenya and one conservation measure for each.",
      answer: text([
        "poaching - anti-poaching patrols",
        "deforestation - reforestation",
        "pollution - proper waste disposal",
        "overgrazing - rotational grazing",
      ]),
      finalAnswer: "e.g. Poaching is countered by anti-poaching patrols; deforestation by reforestation; pollution by proper waste disposal",
      steps: [
        ["Identify three threats such as poaching, deforestation, pollution or overgrazing.", "Name the threats first.", "B1"],
        ["Match each threat with a suitable conservation measure.", "Example: reforestation for deforestation.", "B1"],
        ["Award 1 mark per correct threat-measure pair, max 3.", "Three complete pairs score full marks.", "A1"],
      ],
      notes: ["Accept any three valid threat-conservation pairs."],
    }),
    q1(
      "is7a-cv-30",
      "advanced",
      "Why is it important to conserve wildlife for FUTURE generations, not only for today?",
      mcq(
        [
          "Because future people will have no use for animals",
          "Because ecosystems support life and losing species now cannot be undone later",
          "Because animals are more valuable than people",
          "It is not important",
        ],
        1,
      ),
      "Because ecosystems support life and losing species now cannot be undone later",
      ["Extinct species cannot be brought back.", "Future generations inherit what we leave."],
    ),
  ],
});

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

export const integratedScience7ExpandA: StrandSeed = {
  slug: "weather-climate-and-ecology",
  title: "Weather, Climate and Ecology",
  subStrands: [
    {
      slug: "weather-and-climate",
      title: "Weather and Climate",
      description:
        "Weather instruments and forecasting, and how rain forms together with Kenya's climate zones.",
      concepts: [instruments, rainClimate],
    },
    {
      slug: "ecology",
      title: "Ecology: Habitats, Food Chains and Conservation",
      description:
        "Habitats and ecosystems, feeding relationships, adaptations and the conservation of Kenyan wildlife.",
      concepts: [ecology, conservation],
    },
  ],
};
