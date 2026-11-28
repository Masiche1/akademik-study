import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  bq,
  flow,
  img,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 4 Science and Technology, Strand: Weather and Sound.
 * Sub-strands: weather; sound. */

const weatherTable = (missing: boolean) =>
  table(
    ["Weather", "Sky looks like", "What we feel"],
    [
      ["Sunny", "Bright blue, few clouds", "Hot and dry"],
      ["Cloudy", "Grey, covered with clouds", "Cool"],
      ["Rainy", "Dark clouds", "Cold rain"],
      ["Windy", "Trees and flags move", missing ? "?" : "Strong moving air"],
    ],
    "Types of weather",
  );

const instrumentsTable = (missing: boolean) =>
  table(
    ["Instrument", "What it measures"],
    [
      ["Thermometer", "Temperature"],
      ["Rain gauge", "Amount of rain"],
      ["Wind vane", "Direction of wind"],
      ["Anemometer", missing ? "?" : "Speed of wind"],
      ["Barometer", "Air pressure"],
    ],
    "Weather instruments",
  );

const rainCycle = flow(
  "How rain forms",
  [
    [
      "Sun heats water",
      "The Sun heats water in rivers, lakes and the sea, turning some of it into water vapour.",
      "sun",
    ],
    [
      "Vapour rises and cools",
      "The warm vapour rises high into the air where it is cold and forms tiny droplets in clouds.",
      "cloud",
    ],
    [
      "Drops grow heavy",
      "The droplets join together and become heavier until they fall as rain.",
      "droplet",
    ],
    [
      "Rain falls to the ground",
      "Rain returns water to rivers, lakes, soil and the sea, where the cycle starts again.",
      "leaf",
    ],
  ],
  { cycle: true, caption: "The water cycle keeps rain falling again and again." },
);

const soundSourceTable = (missing: boolean) =>
  table(
    ["Source of sound", "How it makes sound"],
    [
      ["Drum", "Hitting the skin makes it vibrate"],
      ["Guitar string", "Plucking it makes it vibrate"],
      ["Bell", "Being struck makes it vibrate"],
      ["Human voice", missing ? "?" : "Vocal cords vibrate when we speak"],
    ],
    "How sound is made",
  );

const mediumsTable = (missing: boolean) =>
  table(
    ["Medium", "Does sound travel through it?"],
    [
      ["Air", "Yes"],
      ["Water", "Yes"],
      ["Wood", "Yes"],
      ["Metal rail", "Yes"],
      ["Empty space (vacuum)", missing ? "?" : "No"],
    ],
    "Sound needs a medium",
  );

const hearingTable = (missing: boolean) =>
  table(
    ["Sound", "Loud or soft?", "Safe to hear?"],
    [
      ["Whisper", "Soft", "Safe"],
      ["Normal talking", "Medium", "Safe"],
      ["Loud music at a concert", "Loud", "Not for long"],
      ["Thunder", "Very loud", missing ? "?" : "Can damage ears"],
    ],
    "Loudness of sounds",
  );

/* ================================================================== */
/* Sub-strand 1: Weather                                               */
/* ================================================================== */

const weatherConcept = makeConcept({
  slug: "g4-weather-and-weather-instruments",
  title: "Weather and weather instruments",
  summary:
    "Describe different types of weather and name the instruments used to measure temperature, rain, wind and air pressure.",
  lesson: {
    objectives: [
      "Describe sunny, cloudy, rainy and windy weather",
      "Name weather instruments and what each measures",
      "Explain why we use weather instruments",
    ],
    explanation: [
      "Weather is the condition of the air around us at a particular time and place. On a sunny day the sky is bright blue and the weather is hot and dry. When the sky is covered with grey clouds, the weather is cloudy and cool. When dark clouds bring rain, the weather is rainy. When the wind blows strongly, flags and tree branches move and the weather is windy.",
      "Weather can also be foggy, when the air near the ground is full of tiny water droplets, or stormy, with thunder, lightning and heavy rain. Weather changes from day to day and from season to season.",
      "We measure weather using special instruments. A thermometer measures temperature, which tells us how hot or cold the air is. A rain gauge measures the amount of rain that falls. A wind vane shows the direction the wind blows from. An anemometer measures the speed of the wind. A barometer measures air pressure.",
      "Weather forecasters use these instruments every day. By watching the instruments they can say if it will rain tomorrow, so farmers know when to plant and people know when to carry an umbrella.",
    ],
    keyFacts: [
      {
        title: "Weather",
        statement:
          "Weather is the condition of the air at a particular time and place.",
      },
      {
        title: "Types",
        statement:
          "Weather can be sunny, cloudy, rainy, windy, foggy or stormy.",
      },
      {
        title: "Thermometer",
        statement: "A thermometer measures temperature.",
      },
      {
        title: "Other instruments",
        statement:
          "A rain gauge measures rain, a wind vane shows wind direction, an anemometer measures wind speed and a barometer measures air pressure.",
      },
    ],
    workedExample: {
      problem: "A farmer wants to know how much rain fell last night. Which instrument does he need?",
      diagram: instrumentsTable(false),
      steps: [
        "The farmer needs to measure the amount of rain.",
        "Look at the table: the rain gauge measures the amount of rain.",
        "So the rain gauge is the correct instrument.",
      ],
      answer: "A rain gauge, because it measures the amount of rain.",
    },
    commonMistakes: [
      "Mixing up a thermometer and a barometer; the thermometer measures temperature, the barometer measures air pressure",
      "Thinking the thermometer measures rain; it measures how hot or cold the air is",
      "Saying weather never changes; weather changes from day to day",
    ],
    realLifeLink:
      "Before a school picnic, learners watch the weather forecast. If rain is expected, they postpone the picnic or carry raincoats.",
    diagrams: [weatherTable(false), instrumentsTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Weather",
      statement:
        "Weather is the condition of the air around us at a particular time and place.",
    },
    {
      kind: "definition",
      title: "Weather instrument",
      statement:
        "A weather instrument is a tool that measures something about the weather, such as temperature or rain.",
    },
  ],
  questions: [
    q1(
      "st4a-weather-01",
      "foundation",
      "Weather is the condition of ...",
      mcq(
        ["The soil", "The air", "The water", "The animals"],
        1,
      ),
      "The air",
      ["Weather is the condition of the air around us."],
    ),
    q1(
      "st4a-weather-02",
      "foundation",
      "Which of these is a type of weather?",
      mcq(
        ["Sunny", "Soil", "Seed", "Stone"],
        0,
      ),
      "Sunny",
      ["Sunny is a type of weather; the others are not."],
    ),
    q1(
      "st4a-weather-03",
      "foundation",
      "Which instrument measures temperature?",
      mcq(
        ["Rain gauge", "Thermometer", "Wind vane", "Anemometer"],
        1,
      ),
      "Thermometer",
      ["A thermometer measures temperature."],
    ),
    q1(
      "st4a-weather-04",
      "foundation",
      "On a rainy day, the sky is covered with ...",
      text(["dark clouds", "dark cloud", "clouds", "rain clouds"]),
      "Dark clouds",
      ["Dark clouds bring rain."],
    ),
    q1(
      "st4a-weather-05",
      "foundation",
      "A wind vane shows the ... of the wind.",
      text(["direction", "speed", "amount", "colour"]),
      "Direction",
      ["A wind vane shows the direction the wind blows from."],
    ),
    q1(
      "st4a-weather-06",
      "foundation",
      "Which weather is described as 'cool and grey, covered with clouds'?",
      mcq(
        ["Sunny", "Windy", "Cloudy", "Foggy"],
        2,
      ),
      "Cloudy",
      ["Grey skies covered with clouds mean cloudy weather."],
    ),
    q1(
      "st4a-weather-07",
      "standard",
      "Use the table. What goes in the box marked ? for windy weather?",
      mcq(
        ["Cold rain", "Strong moving air", "Hot and dry", "Very little light"],
        1,
      ),
      "Strong moving air",
      ["On a windy day the wind blows strongly, moving air, trees and flags."],
      weatherTable(true),
    ),
    q1(
      "st4a-weather-08",
      "foundation",
      "Which instrument measures the speed of the wind?",
      mcq(
        ["Thermometer", "Rain gauge", "Anemometer", "Barometer"],
        2,
      ),
      "Anemometer",
      ["An anemometer measures wind speed."],
    ),
    q1(
      "st4a-weather-09",
      "standard",
      "A barometer measures ...",
      text(["air pressure", "temperature", "rainfall", "wind speed"]),
      "Air pressure",
      ["A barometer measures air pressure."],
    ),
    q1(
      "st4a-weather-10",
      "standard",
      "Foggy weather happens when the air near the ground is full of ...",
      text(["tiny water droplets", "big rocks", "strong wind", "hot sun"]),
      "Tiny water droplets",
      ["Fog is tiny water droplets floating near the ground."],
    ),
    q1(
      "st4a-weather-11",
      "standard",
      "A weather forecaster uses instruments to tell us ...",
      mcq(
        ["What the animals eat", "What the weather will be like", "How deep the soil is", "Which seeds to plant"],
        1,
      ),
      "What the weather will be like",
      ["Instruments help forecasters predict the weather."],
    ),
    q1(
      "st4a-weather-12",
      "standard",
      "Which is NOT a type of weather?",
      mcq(
        ["Rainy", "Windy", "Cloudy", "Grassy"],
        3,
      ),
      "Grassy",
      ["Grassy describes plants, not weather."],
    ),
    q1(
      "st4a-weather-13",
      "standard",
      "A thermometer shows 32 °C. This tells us the air is ...",
      mcq(
        ["Very cold", "Cool", "Hot", "Wet"],
        2,
      ),
      "Hot",
      ["32 °C is a high temperature, so the air is hot."],
    ),
    q1(
      "st4a-weather-14",
      "foundation",
      "Which instrument would you use to find out how much rain fell in a day?",
      mcq(
        ["Thermometer", "Rain gauge", "Wind vane", "Barometer"],
        1,
      ),
      "Rain gauge",
      ["A rain gauge measures the amount of rain."],
    ),
    bq({
      key: "st4a-weather-15",
      difficulty: "standard",
      prompt: "State two types of weather and describe each in one sentence.",
      answer: text([
        "sunny and cloudy",
        "sunny and rainy",
        "cloudy and windy",
        "rainy and windy",
        "foggy and stormy",
        "any two correct types with descriptions",
      ]),
      finalAnswer: "e.g. Sunny weather has a bright blue sky and is hot; rainy weather has dark clouds and rain",
      steps: [
        ["Name any two types: sunny, cloudy, rainy, windy, foggy, stormy.", "Types of weather are conditions of the air.", "M1"],
        ["Describe each correctly, e.g. sunny = hot and dry, rainy = rain falls.", "Award 1 mark per correct description, max 1.", "A1"],
      ],
      notes: ["Accept any two correct types with a correct description."],
    }),
    q1(
      "st4a-weather-16",
      "standard",
      "On a windy day, which of these moves most?",
      mcq(
        ["A stone on the ground", "Flags and tree branches", "A buried pot", "A book on a table"],
        1,
      ),
      "Flags and tree branches",
      ["Wind blows things that are light and loose."],
    ),
    q1(
      "st4a-weather-17",
      "advanced",
      "Why do farmers use weather forecasts before planting crops? Give a reason.",
      text([
        "to know when to plant",
        "to know if it will rain",
        "to choose the right time to plant",
        "rain is needed for crops to grow",
        "so they plant when rain is expected",
      ]),
      "To know when to plant, especially when rain is expected",
      [
        "Crops need rain and suitable weather to grow.",
        "A forecast tells the farmer when conditions will be right.",
      ],
    ),
    q1(
      "st4a-weather-18",
      "standard",
      "A weather station records: temperature 18 °C, dark clouds, light rain falling. Which weather is it most likely?",
      mcq(
        ["Sunny", "Windy", "Rainy", "Foggy"],
        2,
      ),
      "Rainy",
      ["Dark clouds and falling rain mean rainy weather."],
    ),
    q1(
      "st4a-weather-19",
      "advanced",
      "A thermometer reads 15 °C in the morning and 28 °C at noon. By how many degrees did the temperature rise?",
      num(13, "°C"),
      "13 °C",
      ["$28 - 15 = 13$", "Subtract the morning temperature from the noon temperature."],
    ),
    q1(
      "st4a-weather-20",
      "advanced",
      "Why do weather forecasters check the barometer every day? Because air pressure ...",
      mcq(
        ["never changes", "changes before weather changes", "measures temperature", "measures wind speed"],
        1,
      ),
      "Changes before weather changes",
      ["Changes in air pressure often warn of coming rain or storms."],
    ),
    q1(
      "st4a-weather-21",
      "foundation",
      "A rainbow usually appears after ...",
      mcq(
        ["Sunny weather", "Rain", "Wind", "Fog"],
        1,
      ),
      "Rain",
      ["Sunlight through raindrops makes a rainbow."],
    ),
    q1(
      "st4a-weather-22",
      "standard",
      "Which weather is dangerous because of thunder, lightning and heavy rain?",
      mcq(
        ["Sunny", "Cloudy", "Stormy", "Foggy"],
        2,
      ),
      "Stormy",
      ["Stormy weather has thunder, lightning and heavy rain."],
    ),
    bq({
      key: "st4a-weather-23",
      difficulty: "standard",
      prompt: "Match each instrument to what it measures: thermometer, rain gauge, wind vane.",
      answer: text([
        "thermometer temperature, rain gauge rain, wind vane wind direction",
        "thermometer - temperature; rain gauge - rain; wind vane - wind direction",
      ]),
      finalAnswer: "Thermometer - temperature; rain gauge - amount of rain; wind vane - direction of wind",
      steps: [
        ["A thermometer measures temperature.", "Recall the instrument functions.", "M1"],
        ["A rain gauge measures the amount of rain.", "Recall the instrument functions.", "M1"],
        ["A wind vane shows the direction of the wind.", "Recall the instrument functions.", "A1"],
      ],
      notes: ["Accept correct pairings even in different order."],
    }),
    q1(
      "st4a-weather-24",
      "foundation",
      "On a sunny day the sky is usually ...",
      text(["blue", "grey", "dark", "cloudy"]),
      "Blue",
      ["A sunny day has a bright blue sky with few clouds."],
    ),
    q1(
      "st4a-weather-25",
      "foundation",
      "Which instrument measures air pressure?",
      mcq(
        ["Thermometer", "Anemometer", "Barometer", "Rain gauge"],
        2,
      ),
      "Barometer",
      ["A barometer measures air pressure."],
    ),
    q1(
      "st4a-weather-26",
      "standard",
      "If flags and leaves move strongly all day, the weather is ...",
      mcq(
        ["Sunny", "Windy", "Foggy", "Rainy"],
        1,
      ),
      "Windy",
      ["Moving flags and leaves show strong wind."],
    ),
    q1(
      "st4a-weather-27",
      "advanced",
      "A school cancels sports day because heavy rain is forecast. This shows weather instruments help us ...",
      text([
        "make it rain",
        "plan our activities",
        "grow crops",
        "measure temperature only",
      ]),
      "Plan our activities",
      ["Knowing the weather helps people plan what they do."],
    ),
    q1(
      "st4a-weather-28",
      "foundation",
      "Which of these is an artificial source of light, not weather?",
      mcq(
        ["The Sun", "A torch", "Rain", "Wind"],
        1,
      ),
      "A torch",
      ["A torch is made by people; the others are natural."],
    ),
    q1(
      "st4a-weather-29",
      "advanced",
      "Two weather stations record the same day: Station A has 5 mm of rain, Station B has 0 mm. Which statement is correct?",
      mcq(
        ["Both stations had the same weather", "Only Station A had rain", "Only Station B had rain", "Both had storms"],
        1,
      ),
      "Only Station A had rain",
      ["Station A measured rain while Station B measured none."],
    ),
    bq({
      key: "st4a-weather-30",
      difficulty: "advanced",
      prompt: "Explain why weather changes from one day to the next, using what you know about air and water.",
      answer: text([
        "the air and water conditions change",
        "weather depends on the condition of the air",
        "clouds and wind move and change",
        "the condition of air changes daily",
      ]),
      finalAnswer: "Weather changes because the condition of the air changes as clouds, wind and moisture move",
      steps: [
        ["Weather is the condition of the air.", "Recall the definition of weather.", "M1"],
        ["The air changes as clouds move, wind blows and water evaporates.", "Identify what changes in the air.", "M1"],
        ["So different conditions give different weather on different days.", "Link the change to different weather.", "A1"],
      ],
      notes: ["Accept any reasonable explanation that links changing air conditions to changing weather."],
    }),
  ],
});

const rainConcept = makeConcept({
  slug: "g4-rain-and-predicting-weather",
  title: "How rain forms and how we predict weather",
  summary:
    "Explain how rain forms through the water cycle and describe how weather forecasts are made.",
  lesson: {
    objectives: [
      "Describe how water evaporates, forms clouds and falls as rain",
      "Explain what a weather forecast is",
      "Give examples of how forecasts help people",
    ],
    explanation: [
      "Water on the Earth is always moving. The Sun heats water in rivers, lakes, the sea and wet soil. Some of this water turns into an invisible gas called water vapour. This is called evaporation.",
      "The warm vapour rises high into the sky where the air is cold. There the vapour cools and tiny drops of water form around dust. Many tiny drops join together to make clouds. When the drops become too heavy to float, they fall to the ground as rain. This is called condensation and precipitation.",
      "This repeating journey of water is called the water cycle. Water evaporates, forms clouds, falls as rain and returns to rivers and the sea, then the cycle starts again.",
      "Scientists called meteorologists study weather. They use thermometers, rain gauges, wind vanes, anemometers and barometers, together with satellite pictures, to predict the weather. A prediction of the weather is called a weather forecast. Forecasts help farmers decide when to plant, fishermen know when it is safe to go to sea, and people decide what to wear and whether to carry an umbrella.",
    ],
    keyFacts: [
      {
        title: "Evaporation",
        statement: "The Sun heats water and turns it into water vapour.",
      },
      {
        title: "Condensation",
        statement:
          "Water vapour cools high in the sky and forms tiny drops that make clouds.",
      },
      {
        title: "Precipitation",
        statement: "Heavy cloud drops fall to the ground as rain.",
      },
      {
        title: "Weather forecast",
        statement:
          "A weather forecast is a prediction of the weather made using instruments and observations.",
      },
    ],
    workedExample: {
      problem: "Why does water appear on a cold lid of a pot of boiling water?",
      steps: [
        "Water vapour rises from the boiling water.",
        "The cold lid cools the vapour.",
        "Cooled vapour turns back into tiny drops of water, just as vapour forms clouds in the sky.",
      ],
      answer: "Water vapour cooled on the lid and condensed into tiny drops.",
      diagram: img(IMG.waterCycle, "The water cycle: evaporation, clouds, rain", "Water keeps moving in a cycle."),
    },
    commonMistakes: [
      "Saying rain comes from holes in the sky; rain is water that has evaporated and cooled",
      "Thinking evaporation needs boiling; it happens at any temperature, faster when hot",
      "Thinking a forecast is always right; forecasts are predictions and can be wrong",
    ],
    realLifeLink:
      "After a long dry season, heavy rains refill rivers and dams, and farmers celebrate because their crops can grow.",
    diagrams: [rainCycle],
  },
  principles: [
    {
      kind: "definition",
      title: "Water cycle",
      statement:
        "The water cycle is the repeating journey of water as it evaporates, forms clouds, falls as rain and returns to the sea.",
    },
    {
      kind: "definition",
      title: "Weather forecast",
      statement:
        "A weather forecast is a prediction of future weather made from observations and measurements.",
    },
  ],
  questions: [
    q1(
      "st4a-rain-01",
      "foundation",
      "The Sun heats water and turns it into an invisible gas called ...",
      text(["water vapour", "water vapor", "vapour", "steam only"]),
      "Water vapour",
      ["Heated water becomes water vapour, an invisible gas."],
    ),
    q1(
      "st4a-rain-02",
      "foundation",
      "Water vapour rising into the cold sky forms ...",
      mcq(
        ["Rocks", "Clouds", "Sand", "Smoke"],
        1,
      ),
      "Clouds",
      ["Cooled vapour forms tiny drops that make clouds."],
    ),
    q1(
      "st4a-rain-03",
      "foundation",
      "When cloud drops become too heavy, they fall as ...",
      text(["rain", "snow", "sand", "dust"]),
      "Rain",
      ["Heavy drops fall as rain."],
    ),
    q1(
      "st4a-rain-04",
      "foundation",
      "The repeating journey of water is called the ...",
      text(["water cycle", "rain cycle", "food cycle", "day cycle"]),
      "Water cycle",
      ["The water cycle is evaporation, clouds, rain and return."],
    ),
    q1(
      "st4a-rain-05",
      "foundation",
      "A prediction of the weather is called a ...",
      text(["weather forecast", "weather map", "rain report", "temperature count"]),
      "Weather forecast",
      ["A forecast predicts future weather."],
    ),
    q1(
      "st4a-rain-06",
      "foundation",
      "Which scientist studies and predicts weather?",
      mcq(
        ["A biologist", "A meteorologist", "A geologist", "A botanist"],
        1,
      ),
      "A meteorologist",
      ["Meteorologists study the weather."],
    ),
    q1(
      "st4a-rain-07",
      "standard",
      "Use the water cycle diagram. What happens first when water is heated by the Sun?",
      mcq(
        ["It falls as rain", "It turns into water vapour", "It forms clouds on the ground", "It becomes ice"],
        1,
      ),
      "It turns into water vapour",
      ["Heating turns water into vapour, which is evaporation."],
      rainCycle,
    ),
    q1(
      "st4a-rain-08",
      "foundation",
      "Water vapour cools high in the sky and forms tiny drops. This change is called ...",
      text(["condensation", "evaporation", "precipitation", "melting"]),
      "Condensation",
      ["Vapour cooling into drops is condensation."],
    ),
    q1(
      "st4a-rain-09",
      "foundation",
      "Heavy drops falling from clouds to the ground is called ...",
      text(["evaporation", "condensation", "precipitation", "collection"],),
      "Precipitation",
      ["Precipitation is water falling from clouds as rain, snow or hail."],
    ),
    q1(
      "st4a-rain-10",
      "standard",
      "Why does wet clothes dry faster on a hot sunny day?",
      mcq(
        ["The Sun makes the water turn into vapour faster", "The clothes soak up the Sun", "Hot air makes clothes smaller", "The water turns into rain"],
        0,
      ),
      "The Sun makes the water turn into vapour faster",
      ["Heat speeds up evaporation of the water in the clothes."],
    ),
    q1(
      "st4a-rain-11",
      "standard",
      "A farmer hears a weather forecast of heavy rain tomorrow. What should the farmer most likely do?",
      mcq(
        ["Harvest all crops today", "Plant seeds before the rain", "Burn the field", "Ignore the forecast"],
        1,
      ),
      "Plant seeds before the rain",
      ["Rain helps seeds germinate and crops grow."],
    ),
    q1(
      "st4a-rain-12",
      "standard",
      "Which is NOT part of the water cycle?",
      mcq(
        ["Evaporation", "Cloud formation", "Rain falling", "Photosynthesis"],
        3,
      ),
      "Photosynthesis",
      ["Photosynthesis is how plants make food, not part of the water cycle."],
    ),
    q1(
      "st4a-rain-13",
      "standard",
      "Water on the surface of a lake disappears on a hot day because it ...",
      mcq(
        ["Sinks into the air as vapour", "Turns into rocks", "Freezes solid", "Becomes soil"],
        0,
      ),
      "Sinks into the air as vapour",
      ["Heat evaporates the water into vapour."],
    ),
    q1(
      "st4a-rain-14",
      "standard",
      "Meteorologists use weather instruments AND ... to predict the weather.",
      mcq(
        ["Guesses only", "Satellite pictures and observations", "Animal behaviour only", "Reading stars"],
        1,
      ),
      "Satellite pictures and observations",
      ["Forecasts combine instrument data with observations and satellites."],
    ),
    bq({
      key: "st4a-rain-15",
      difficulty: "standard",
      prompt: "Describe the water cycle in order, naming the four main stages.",
      answer: text([
        "evaporation, condensation, precipitation, collection",
        "evaporation clouds rain return to sea",
        "water evaporates forms clouds falls as rain returns to rivers and sea",
      ]),
      finalAnswer: "Evaporation → condensation (clouds) → precipitation (rain) → return to rivers and sea",
      steps: [
        ["Water is heated and evaporates into vapour.", "First stage of the water cycle.", "M1"],
        ["Vapour cools and condenses into clouds, then falls as rain (precipitation).", "Second and third stages.", "M1"],
        ["Rain returns to rivers, lakes and the sea, and the cycle repeats.", "Final stage.", "A1"],
      ],
      notes: ["Accept any correct ordered description of the four stages."],
    }),
    q1(
      "st4a-rain-16",
      "standard",
      "Why is the water cycle important? Because it ...",
      text([
        "keeps water moving and available",
        "makes the sea dry up",
        "stops all rain",
        "turns water into air",
      ]),
      "Keeps water moving and available",
      ["The cycle returns water to the sea and air so rain can fall again."],
    ),
    q1(
      "st4a-rain-17",
      "advanced",
      "On a cool morning, drops of water form on the outside of a cold bottle of water. Which process made them?",
      mcq(
        ["Evaporation", "Condensation", "Precipitation", "Collection"],
        1,
      ),
      "Condensation",
      ["Water vapour in the air cooled on the bottle and condensed into drops."],
    ),
    q1(
      "st4a-rain-18",
      "advanced",
      "A weather forecast says 'rain expected tomorrow'. Give TWO things people might do because of this forecast.",
      text([
        "carry umbrella and delay sports day",
        "carry an umbrella and postpone a picnic",
        "take a raincoat and cancel fishing",
        "any two reasonable preparations for rain",
      ]),
      "e.g. Carry an umbrella and postpone outdoor activities",
      [
        "A forecast helps people prepare for rain.",
        "Any two sensible preparations score.",
      ],
    ),
    q1(
      "st4a-rain-19",
      "advanced",
      "Why is it easier for water to evaporate from a hot road than from a cold pond?",
      mcq(
        ["Heat gives water energy to turn into vapour faster", "Cold water is too heavy to evaporate", "Hot roads have no water", "Cold water sinks"],
        0,
      ),
      "Heat gives water energy to turn into vapour faster",
      ["Higher temperature speeds up evaporation."],
    ),
    q1(
      "st4a-rain-20",
      "advanced",
      "If the Sun did not heat water, what would most likely happen to the water cycle?",
      text([
        "it would stop because nothing would evaporate",
        "it would speed up",
        "rain would fall more",
        "nothing would change",
      ]),
      "It would stop because nothing would evaporate",
      ["Evaporation needs heat from the Sun to start the cycle."],
    ),
    q1(
      "st4a-rain-21",
      "foundation",
      "Clouds are made of ...",
      mcq(
        ["Smoke", "Tiny water drops", "Dust only", "Ice cream"],
        1,
      ),
      "Tiny water drops",
      ["Clouds are made of millions of tiny water drops."],
    ),
    q1(
      "st4a-rain-22",
      "standard",
      "A learner puts a wet handkerchief in the sun. After one hour it is dry. What happened to the water?",
      mcq(
        ["It soaked into the cloth", "It evaporated into the air", "It turned into rain", "It froze"],
        1,
      ),
      "It evaporated into the air",
      ["The Sun's heat turned the water into vapour."],
    ),
    bq({
      key: "st4a-rain-23",
      difficulty: "standard",
      prompt: "Name the four stages of the water cycle and give one example of each.",
      answer: text([
        "evaporation clouds rain return to sea",
        "evaporation condensation precipitation collection",
        "evaporation from a lake, clouds, rain, water returning to rivers",
      ]),
      finalAnswer: "Evaporation (lake water), condensation (clouds), precipitation (rain), collection (water in rivers and sea)",
      steps: [
        ["Evaporation: Sun heats water into vapour.", "First stage.", "M1"],
        ["Condensation: vapour cools into clouds.", "Second stage.", "M1"],
        ["Precipitation: rain falls; collection: water returns to rivers and sea.", "Last two stages.", "A1"],
      ],
      notes: ["Accept correct names with any sensible examples."],
    }),
    q1(
      "st4a-rain-24",
      "foundation",
      "Dew on grass in the morning is an example of ...",
      mcq(
        ["Evaporation", "Condensation", "Rain", "Wind"],
        1,
      ),
      "Condensation",
      ["Vapour in the air cooled overnight and condensed into drops."],
    ),
    q1(
      "st4a-rain-25",
      "foundation",
      "Which instrument helps meteorologists measure how much rain fell?",
      mcq(
        ["Thermometer", "Rain gauge", "Wind vane", "Anemometer"],
        1,
      ),
      "Rain gauge",
      ["A rain gauge measures the amount of rain."],
    ),
    q1(
      "st4a-rain-26",
      "standard",
      "Fishermen listen to the weather forecast before going to sea because ...",
      text([
        "storms make the sea dangerous",
        "they need calm weather to fish safely",
        "rain fills the sea with fish",
        "the forecast tells them what to eat",
      ]),
      "Storms make the sea dangerous",
      ["Forecasts warn of storms so fishermen stay safe."],
    ),
    q1(
      "st4a-rain-27",
      "standard",
      "A student writes: 'Rain is made in clouds.' Which part of the water cycle does this sentence describe best?",
      mcq(
        ["Evaporation", "Precipitation", "Collection", "Melting"],
        1,
      ),
      "Precipitation",
      ["Rain falling from clouds is precipitation."],
    ),
    q1(
      "st4a-rain-28",
      "foundation",
      "Warm water vapour rises because ...",
      text([
        "it is heavier than air",
        "warm air rises",
        "clouds pull it up",
        "wind pushes it down",
      ]),
      "Warm air rises",
      ["Warm air and vapour rise into the colder sky."],
    ),
    q1(
      "st4a-rain-29",
      "advanced",
      "Two identical wet cloths are hung out: one in the sun and one in a shady, windy place. Which dries first and why?",
      mcq(
        ["The sunny one; heat speeds up evaporation", "The shady one; wind cannot dry cloth", "Both dry at the same speed", "Neither will dry"],
        0,
      ),
      "The sunny one; heat speeds up evaporation",
      ["The Sun's heat makes evaporation faster than shade."],
    ),
    bq({
      key: "st4a-rain-30",
      difficulty: "advanced",
      prompt: "Explain why a weather forecast is useful. Give two examples.",
      answer: text([
        "farmers know when to plant and people carry umbrellas",
        "forecasts help people plan for rain, storms or sunshine",
        "any two correct uses of a forecast",
      ]),
      finalAnswer: "e.g. Farmers plant before expected rain; people carry umbrellas or cancel outdoor plans",
      steps: [
        ["A forecast predicts future weather.", "Recall what a forecast is.", "M1"],
        ["It helps people prepare for rain, storms or good weather.", "Explain the usefulness.", "M1"],
        ["Give two correct examples.", "Award 1 mark for two valid examples.", "A1"],
      ],
      notes: ["Accept any two sensible uses."],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 2: Sound                                                 */
/* ================================================================== */

const soundConcept = makeConcept({
  slug: "g4-how-sound-is-made-and-travels",
  title: "How sound is made and how it travels",
  summary:
    "Explain that sound is made by vibrations and that it travels through solids, liquids and gases but not through empty space.",
  lesson: {
    objectives: [
      "Explain that sound is made by vibrations",
      "Name solids, liquids and gases as sound carriers",
      "Describe how sound travels from a source to our ears",
    ],
    explanation: [
      "Sound is made when something vibrates, that is, moves quickly back and forth. When you pluck a guitar string it vibrates and makes a sound. When you speak, your vocal cords inside your throat vibrate. When a drum skin is hit, it vibrates. If you touch a ringing bell you can feel it shaking.",
      "You can see vibrations too. Sprinkle small pieces of paper on a drum skin and hit the drum. The paper jumps because the skin is vibrating. A tuning fork held in water makes ripples on the surface.",
      "The vibrations travel through the air as waves, like ripples moving out from a stone dropped in water. Sound can also travel through other materials: we can hear footsteps through a wooden floor, sounds through water, and a railway worker can hear a train by putting an ear to the metal rail.",
      "Sound needs a material to travel through. This material is called a medium. Sound travels through solids, liquids and gases, but it cannot travel through empty space. This is why there is no sound in space, even though the Sun and stars are always 'making' energy.",
    ],
    keyFacts: [
      {
        title: "Vibration",
        statement:
          "Sound is made when an object vibrates (moves back and forth quickly).",
      },
      {
        title: "Medium",
        statement:
          "Sound travels through solids, liquids and gases; it cannot travel through empty space.",
      },
      {
        title: "Fastest in solids",
        statement:
          "Sound usually travels fastest through solids and slowest through gases.",
      },
    ],
    workedExample: {
      problem: "A tuning fork is struck and held near a running tap. The water ripples. What does this show?",
      diagram: soundSourceTable(false),
      steps: [
        "The struck fork vibrates and makes a sound.",
        "The vibrating fork also makes the water ripple.",
        "So the sound is connected to vibration; the ripples show the vibration.",
      ],
      answer: "Sound is made by vibrations; the ripples show the fork is vibrating.",
    },
    commonMistakes: [
      "Thinking sound travels through empty space; it needs a medium such as air",
      "Thinking only musical instruments make sound; any vibrating object makes sound",
      "Confusing vibration with movement; vibration is quick back-and-forth movement",
    ],
    realLifeLink:
      "When your phone rings inside your pocket, the sound travels through the air to your ear; when you listen to music through earphones, the sound travels through the air inside the earphones.",
    diagrams: [soundSourceTable(false), mediumsTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Sound",
      statement:
        "Sound is a form of energy made by vibrating objects and heard when it reaches our ears.",
    },
    {
      kind: "definition",
      title: "Medium",
      statement:
        "A medium is the material (solid, liquid or gas) through which sound travels.",
    },
  ],
  questions: [
    q1(
      "st4a-sound-01",
      "foundation",
      "Sound is made when an object ...",
      mcq(
        ["Shines", "Vibrates", "Melts", "Grows"],
        1,
      ),
      "Vibrates",
      ["Sound is produced by vibrating objects."],
    ),
    q1(
      "st4a-sound-02",
      "foundation",
      "Vibrate means to move quickly ...",
      text(["back and forth", "up only", "in circles", "sideways once"]),
      "Back and forth",
      ["Vibration is quick back-and-forth movement."],
    ),
    q1(
      "st4a-sound-03",
      "foundation",
      "Which of these makes sound by vibrating?",
      mcq(
        ["A stone", "A drum when hit", "A book", "A brick"],
        1,
      ),
      "A drum when hit",
      ["The drum skin vibrates when struck."],
    ),
    q1(
      "st4a-sound-04",
      "foundation",
      "Sound can travel through ...",
      mcq(
        ["Empty space", "Air, water and wood", "Nothing at all", "Only light"],
        1,
      ),
      "Air, water and wood",
      ["Sound travels through solids, liquids and gases."],
    ),
    q1(
      "st4a-sound-05",
      "foundation",
      "Sound CANNOT travel through ...",
      mcq(
        ["Air", "Water", "Wood", "Empty space"],
        3,
      ),
      "Empty space",
      ["There is no medium in empty space, so sound cannot travel."],
    ),
    q1(
      "st4a-sound-06",
      "foundation",
      "When we speak, what inside our throat makes the sound?",
      mcq(
        ["Our teeth", "Our vocal cords", "Our tongue", "Our nose"],
        1,
      ),
      "Our vocal cords",
      ["Vocal cords vibrate when we speak or sing."],
    ),
    q1(
      "st4a-sound-07",
      "standard",
      "Use the table. How does a guitar string make sound?",
      mcq(
        ["It shines bright", "It vibrates when plucked", "It heats up", "It changes colour"],
        1,
      ),
      "It vibrates when plucked",
      ["Plucking the string makes it vibrate."],
      soundSourceTable(true),
    ),
    q1(
      "st4a-sound-08",
      "foundation",
      "Paper bits jump on a drum skin when it is hit. This shows ...",
      text(["the skin vibrates", "the paper is magnetic", "sound is light", "the drum is hot"],),
      "The skin vibrates",
      ["The jumping paper shows the vibration of the skin."],
    ),
    q1(
      "st4a-sound-09",
      "standard",
      "A railway worker puts an ear to a metal rail to hear a train far away. Sound travels best through ...",
      mcq(
        ["Empty space", "Solids like metal", "Only water", "Only air"],
        1,
      ),
      "Solids like metal",
      ["Sound travels fastest and furthest through solids."],
    ),
    q1(
      "st4a-sound-10",
      "standard",
      "Why is there no sound in space?",
      text([
        "there is no air or other medium",
        "space is too dark",
        "stars are silent",
        "sound stops at the Moon",
      ]),
      "There is no air or other medium",
      ["Sound needs a medium; space is mostly empty."],
    ),
    q1(
      "st4a-sound-11",
      "standard",
      "A tuning fork makes ripples in water. This proves that sound is made by ...",
      mcq(
        ["Light", "Vibration", "Heat", "Electricity"],
        1,
      ),
      "Vibration",
      ["The ripples show the fork is vibrating."],
    ),
    q1(
      "st4a-sound-12",
      "foundation",
      "Which medium carries sound the FASTEST?",
      mcq(
        ["Air", "Water", "Wood", "Empty space"],
        2,
      ),
      "Wood",
      ["Sound travels fastest through solids like wood."],
    ),
    q1(
      "st4a-sound-13",
      "standard",
      "You can hear someone talking through a closed door because sound travels through ...",
      mcq(
        ["Empty space only", "The air and the wood of the door", "Light only", "Nothing"],
        1,
      ),
      "The air and the wood of the door",
      ["Sound passes through both gases (air) and solids (wood)."],
    ),
    q1(
      "st4a-sound-14",
      "standard",
      "Whales and dolphins make sounds underwater. This shows sound can travel through ...",
      mcq(
        ["Only air", "Water", "Only wood", "Empty space"],
        1,
      ),
      "Water",
      ["Sound travels through liquids such as water."],
    ),
    bq({
      key: "st4a-sound-15",
      difficulty: "standard",
      prompt: "Explain why a bell makes a sound when it is struck.",
      answer: text([
        "the bell vibrates when struck",
        "striking makes the bell vibrate and vibration makes sound",
        "hitting the bell makes it shake back and forth",
      ]),
      finalAnswer: "The bell vibrates when struck, and vibrating objects make sound",
      steps: [
        ["Sound is made by vibrating objects.", "Recall the rule for sound.", "M1"],
        ["Striking the bell makes it vibrate back and forth.", "Apply the rule to the bell.", "M1"],
        ["The vibration produces the sound we hear.", "Link vibration to sound.", "A1"],
      ],
    }),
    q1(
      "st4a-sound-16",
      "foundation",
      "Which of these is a medium for sound?",
      mcq(
        ["Empty space", "Air", "Darkness", "Shadow"],
        1,
      ),
      "Air",
      ["Air is a gas medium through which sound travels."],
    ),
    q1(
      "st4a-sound-17",
      "advanced",
      "A tuning fork is struck and held just above a bowl of water without touching it. No ripples form. What does this tell you?",
      mcq(
        ["The fork is not vibrating", "Sound cannot travel through air", "Sound waves are invisible", "Water cannot carry sound"],
        2,
      ),
      "Sound waves are invisible",
      ["Sound travels through air as invisible waves; you cannot see them."],
    ),
    q1(
      "st4a-sound-18",
      "standard",
      "If you cover your ears and a drum is beaten far away, you hear less. This shows sound reaches us through ...",
      mcq(
        ["Only our eyes", "The air to our ears", "Our skin", "Nothing"],
        1,
      ),
      "The air to our ears",
      ["Sound waves travel through air and enter our ears."],
    ),
    q1(
      "st4a-sound-19",
      "advanced",
      "A person underwater can hear a boat engine clearly. Compared with air, sound travels ...",
      mcq(
        ["Only through air", "Through water too, often better than air", "Only through solids", "Not at all underwater"],
        1,
      ),
      "Through water too, often better than air",
      ["Sound travels through liquids and can travel far in water."],
    ),
    q1(
      "st4a-sound-20",
      "advanced",
      "Why do we sometimes hear an aeroplane before we see it?",
      text([
        "sound travels faster than we can see",
        "sound travels through air faster than the plane appears",
        "the plane is invisible until close",
        "sound travels faster than light",
      ]),
      "Sound travels through air and reaches us before the plane is visible",
      [
        "Sound moves through air quickly and can reach us before we see the source.",
      ],
    ),
    q1(
      "st4a-sound-21",
      "foundation",
      "A guitar makes sound because its strings ...",
      text(["shine", "vibrate", "are heavy", "are long"],),
      "Vibrate",
      ["Vibrating strings produce sound."],
    ),
    q1(
      "st4a-sound-22",
      "standard",
      "Which list contains only things that make sound by vibrating?",
      mcq(
        ["Bell, drum, guitar", "Stone, book, brick", "Sun, moon, star", "Chair, table, bed"],
        0,
      ),
      "Bell, drum, guitar",
      ["Each can vibrate and produce sound when struck or played."],
    ),
    bq({
      key: "st4a-sound-23",
      difficulty: "standard",
      prompt: "Name three materials through which sound can travel.",
      answer: text([
        "air water wood",
        "solids liquids and gases",
        "air, water and metal",
        "any three of air water wood metal",
      ]),
      finalAnswer: "e.g. Air, water and wood (any solid, liquid or gas)",
      steps: [
        ["Sound travels through solids, liquids and gases.", "Recall the media for sound.", "M1"],
        ["Give any three correct examples.", "Award 1 mark per correct medium, max 2.", "A1"],
      ],
      notes: ["Accept any three correct media."],
    }),
    q1(
      "st4a-sound-24",
      "foundation",
      "When you touch a ringing bell you feel it ...",
      mcq(
        ["Hot", "Shaking/vibrating", "Cold", "Soft"],
        1,
      ),
      "Shaking/vibrating",
      ["A ringing bell vibrates, which you can feel."],
    ),
    q1(
      "st4a-sound-25",
      "standard",
      "Use the table. Does sound travel through empty space?",
      mcq(
        ["Yes", "No", "Only at night", "Only in space"],
        1,
      ),
      "No",
      ["Empty space has no medium, so sound cannot travel."],
      mediumsTable(true),
    ),
    q1(
      "st4a-sound-26",
      "standard",
      "A mosquito's wings beat very fast. The buzzing sound is made because the wings ...",
      mcq(
        ["Are colourful", "Vibrate very fast", "Are heavy", "Glow"],
        1,
      ),
      "Vibrate very fast",
      ["Fast vibration of the wings produces the buzz."],
    ),
    q1(
      "st4a-sound-27",
      "advanced",
      "Two identical drums are hit with the same force. One has a tight skin, the other a loose skin. Which makes a louder, clearer sound and why?",
      mcq(
        ["The loose skin; loose things vibrate more", "The tight skin; it vibrates more strongly and steadily", "Both sound the same", "Neither makes sound"],
        1,
      ),
      "The tight skin; it vibrates more strongly and steadily",
      ["A tight skin vibrates better, giving a louder clear sound."],
    ),
    q1(
      "st4a-sound-28",
      "foundation",
      "Sound travels as ...",
      mcq(
        ["Light rays", "Waves", "Smoke", "Water only"],
        1,
      ),
      "Waves",
      ["Sound travels as waves through a medium."],
    ),
    q1(
      "st4a-sound-29",
      "advanced",
      "A stone is dropped into a pond. Ripples spread out in circles. Sound spreading through air is similar because ...",
      text([
        "both spread out as waves from a source",
        "both are made of water",
        "both need light",
        "they are unrelated",
      ]),
      "Both spread out as waves from a source",
      ["Sound waves spread outwards from a vibrating source like ripples."],
    ),
    bq({
      key: "st4a-sound-30",
      difficulty: "advanced",
      prompt: "Explain why astronauts on the Moon need radios to talk to each other.",
      answer: text([
        "there is no air on the Moon so sound cannot travel",
        "sound needs a medium and the Moon has no air",
        "the Moon is empty space so voice cannot travel",
      ]),
      finalAnswer: "There is no air (medium) on the Moon, so sound cannot travel; radios use signals instead",
      steps: [
        ["Sound needs a medium such as air to travel.", "Recall the medium rule.", "M1"],
        ["The Moon has no air, so sound cannot travel between astronauts.", "Apply the rule to the Moon.", "M1"],
        ["Radios send signals that do not need air, so they can talk.", "Explain the solution.", "A1"],
      ],
      notes: ["Accept any answer linking no air to no sound and radios as the solution."],
    }),
  ],
});

const hearingConcept = makeConcept({
  slug: "g4-hearing-loudness-and-protecting-ears",
  title: "Hearing, loudness and protecting our ears",
  summary:
    "Describe loud and soft sounds, explain how our ears hear, and state how to protect our hearing.",
  lesson: {
    objectives: [
      "Describe loud and soft sounds and give examples",
      "Explain how sound reaches our brain through the ear",
      "State ways to protect our ears from loud sounds",
    ],
    explanation: [
      "Sounds can be loud or soft. A whisper, a rustling leaf and a ticking clock are soft sounds. A drum being beaten, thunder, a lorry horn and loud music at a concert are loud sounds. The loudness of a sound depends on how strongly the object vibrates: harder hits and bigger vibrations make louder sounds.",
      "Our ears collect sound waves and turn them into messages for the brain. Sound enters the ear through the outer ear, passes through the ear canal to the eardrum, which vibrates. Small bones inside the ear carry the vibration to the inner ear, where nerve endings send messages to the brain. The brain then tells us what the sound is.",
      "Very loud sounds can damage the eardrum and the nerves in the ear, causing hearing loss. We protect our ears by not standing too close to loudspeakers, keeping music at a reasonable volume, covering our ears during thunder or explosions, and wearing earplugs or earmuffs at noisy places like construction sites or discos.",
      "Some animals hear sounds we cannot. Dogs hear high-pitched whistles and bats use sound to find their way in the dark, a skill called echolocation.",
    ],
    keyFacts: [
      {
        title: "Loudness",
        statement:
          "Loud sounds come from strong vibrations; soft sounds from gentle vibrations.",
      },
      {
        title: "The ear",
        statement:
          "Sound enters the ear, vibrates the eardrum, and messages go to the brain.",
      },
      {
        title: "Hearing loss",
        statement:
          "Very loud sounds can damage the ears and cause hearing loss.",
      },
      {
        title: "Protection",
        statement:
          "We protect our ears by keeping away from loud noise and using earplugs or earmuffs.",
      },
    ],
    workedExample: {
      problem: "Ambani listens to music on earphones at full volume every day. What is the risk and what should she do?",
      diagram: hearingTable(false),
      steps: [
        "Music at full volume is a loud sound.",
        "Loud sounds can damage the eardrum and nerves.",
        "She should lower the volume and take breaks.",
      ],
      answer: "Her hearing could be damaged; she should lower the volume and rest her ears.",
    },
    commonMistakes: [
      "Thinking only very loud sounds hurt ears; even long exposure to moderate loud sounds can damage hearing",
      "Thinking sound stops at the ear; it enters and is turned into messages for the brain",
      "Thinking deafness cannot be prevented; protecting ears from loud noise helps",
    ],
    realLifeLink:
      "Road workers and airport staff wear earmuffs to protect their ears, and students are told to keep earphone volume low to protect their hearing.",
    diagrams: [hearingTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Loudness",
      statement:
        "Loudness is how strong a sound is; it depends on how strongly the source vibrates.",
    },
    {
      kind: "definition",
      title: "Hearing",
      statement:
        "Hearing is the ability to detect sound, done by the ear sending messages to the brain.",
    },
  ],
  questions: [
    q1(
      "st4a-hear-01",
      "foundation",
      "Which of these is a SOFT sound?",
      mcq(
        ["Thunder", "A whisper", "A drum being beaten", "A lorry horn"],
        1,
      ),
      "A whisper",
      ["A whisper is a soft sound; the others are loud."],
    ),
    q1(
      "st4a-hear-02",
      "foundation",
      "Which of these is a LOUD sound?",
      mcq(
        ["A ticking clock", "Rustling leaves", "Thunder", "A cat purring"],
        2,
      ),
      "Thunder",
      ["Thunder is a very loud sound."],
    ),
    q1(
      "st4a-hear-03",
      "foundation",
      "Sound enters our ear through the ...",
      mcq(
        ["Mouth", "Outer ear", "Nose", "Throat"],
        1,
      ),
      "Outer ear",
      ["Sound waves are collected by the outer ear."],
    ),
    q1(
      "st4a-hear-04",
      "foundation",
      "Which part of the ear vibrates when sound reaches it?",
      mcq(
        ["The eardrum", "The nose", "The tongue", "The hair"],
        0,
      ),
      "The eardrum",
      ["The eardrum vibrates and carries sound to the inner ear."],
    ),
    q1(
      "st4a-hear-05",
      "foundation",
      "Hearing loss means ...",
      text(["not being able to hear well", "losing your voice", "losing your sight", "losing your hair"],),
      "Not being able to hear well",
      ["Hearing loss reduces or removes the ability to hear."],
    ),
    q1(
      "st4a-hear-06",
      "foundation",
      "Which should you use at a very noisy place like a construction site?",
      mcq(
        ["Sunglasses", "Earplugs or earmuffs", "A raincoat", "A hat"],
        1,
      ),
      "Earplugs or earmuffs",
      ["Ear protection reduces loud noise reaching the ears."],
    ),
    q1(
      "st4a-hear-07",
      "standard",
      "Use the table. Which sound is safe to hear for a long time?",
      mcq(
        ["Whisper", "Thunder", "Loud music", "Explosion"],
        0,
      ),
      "Whisper",
      ["Soft sounds like a whisper are safe."],
      hearingTable(true),
    ),
    q1(
      "st4a-hear-08",
      "foundation",
      "The loudness of a sound depends on ...",
      mcq(
        ["The colour of the source", "How strongly the source vibrates", "How far the Sun is", "The shape of the room"],
        1,
      ),
      "How strongly the source vibrates",
      ["Stronger vibrations produce louder sounds."],
    ),
    q1(
      "st4a-hear-09",
      "foundation",
      "After sound enters the ear, messages are sent to the ...",
      mcq(
        ["Heart", "Brain", "Stomach", "Lungs"],
        1,
      ),
      "Brain",
      ["Nerve endings in the inner ear send messages to the brain."],
    ),
    q1(
      "st4a-hear-10",
      "standard",
      "A dog hears a whistle that humans cannot hear. This shows ...",
      text([
        "dogs have better hearing than humans",
        "some animals hear sounds we cannot",
        "whistles are magic",
        "dogs cannot hear music",
      ]),
      "Some animals hear sounds we cannot",
      ["Animals like dogs and bats hear a wider range of sounds."],
    ),
    q1(
      "st4a-hear-11",
      "standard",
      "Listening to very loud music through earphones for hours every day can cause ...",
      mcq(
        ["Better eyesight", "Hearing loss", "Stronger bones", "Faster running"],
        1,
      ),
      "Hearing loss",
      ["Loud sounds over long periods damage the ears."],
    ),
    q1(
      "st4a-hear-12",
      "standard",
      "Bats find their way in the dark using ...",
      mcq(
        ["Their eyes", "Sound (echolocation)", "Their nose", "Their wings"],
        1,
      ),
      "Sound (echolocation)",
      ["Bats send out sounds and use the echoes to locate objects."],
    ),
    q1(
      "st4a-hear-13",
      "standard",
      "During a thunderstorm you should cover your ears because ...",
      text([
        "thunder is a very loud sound that can hurt ears",
        "thunder is cold",
        "rain makes ears wet",
        "covering ears stops the rain",
      ]),
      "Thunder is a very loud sound that can hurt ears",
      ["Loud sounds can damage hearing."],
    ),
    q1(
      "st4a-hear-14",
      "standard",
      "Which is a good way to protect your hearing?",
      mcq(
        ["Standing in front of loudspeakers", "Keeping music volume low", "Listening to loud music daily", "Putting fingers in ears always"],
        1,
      ),
      "Keeping music volume low",
      ["Lower volume protects the ears from damage."],
    ),
    bq({
      key: "st4a-hear-15",
      difficulty: "standard",
      prompt: "Name two loud sounds and two soft sounds.",
      answer: text([
        "thunder and drum loud; whisper and ticking clock soft",
        "any two loud and any two soft correct examples",
      ]),
      finalAnswer: "e.g. Loud: thunder, drum; Soft: whisper, ticking clock",
      steps: [
        ["Loud sounds: thunder, drum, horn, loud music.", "Identify loud sounds.", "M1"],
        ["Soft sounds: whisper, ticking clock, rustling leaves.", "Identify soft sounds.", "M1"],
        ["Give two of each.", "Award 1 mark for two correct pairs.", "A1"],
      ],
      notes: ["Accept any correct examples."],
    }),
    q1(
      "st4a-hear-16",
      "foundation",
      "The eardrum vibrates and passes sound to small bones inside the ear. These bones pass it to the ...",
      mcq(
        ["Nose", "Inner ear", "Throat", "Tongue"],
        1,
      ),
      "Inner ear",
      ["Small bones carry vibration to the inner ear."],
    ),
    q1(
      "st4a-hear-17",
      "advanced",
      "Why do factories and airports provide earmuffs for workers?",
      text([
        "to keep ears warm",
        "to protect ears from loud noise",
        "to help them hear better",
        "to look smart",
      ]),
      "To protect ears from loud noise",
      ["Earmuffs reduce loud sounds reaching the ears and prevent hearing damage."],
    ),
    q1(
      "st4a-hear-18",
      "advanced",
      "A learner listens to loud music daily for years. Later in life they find it hard to hear soft sounds. The most likely cause is ...",
      mcq(
        ["Getting older only", "Hearing loss from loud noise", "Weak legs", "Poor eyesight"],
        1,
      ),
      "Hearing loss from loud noise",
      ["Long exposure to loud sounds damages the ears."],
    ),
    q1(
      "st4a-hear-19",
      "advanced",
      "A bat emits a high-pitched sound and listens to the echo to find insects. This ability is called ...",
      mcq(
        ["Photosynthesis", "Echolocation", "Hibernation", "Migration"],
        1,
      ),
      "Echolocation",
      ["Using echoes of sounds to locate objects is echolocation."],
    ),
    q1(
      "st4a-hear-20",
      "advanced",
      "Two identical drums are struck: one gently, one very hard. Which sound is louder and why?",
      mcq(
        ["The gentle one; soft is louder", "The hard one; stronger vibration gives louder sound", "Both equal", "Neither makes sound"],
        1,
      ),
      "The hard one; stronger vibration gives louder sound",
      ["Harder hits make stronger vibrations, which are louder."],
    ),
    q1(
      "st4a-hear-21",
      "foundation",
      "Which organ do we use to hear sounds?",
      mcq(
        ["The eye", "The ear", "The nose", "The skin"],
        1,
      ),
      "The ear",
      ["The ear detects sound."],
    ),
    q1(
      "st4a-hear-22",
      "standard",
      "Which of these is harmful to your ears?",
      mcq(
        ["Reading quietly", "Listening to very loud music for long periods", "Wearing earmuffs at a construction site", "Talking softly"],
        1,
      ),
      "Listening to very loud music for long periods",
      ["Long exposure to loud sounds damages hearing."],
    ),
    bq({
      key: "st4a-hear-23",
      difficulty: "standard",
      prompt: "Describe the path of sound from outside the ear to the brain in order.",
      answer: text([
        "outer ear, eardrum, small bones, inner ear, brain",
        "ear canal, eardrum, bones, inner ear, brain",
        "sound enters ear vibrates eardrum reaches inner ear then brain",
      ]),
      finalAnswer: "Outer ear → eardrum → small bones → inner ear → brain",
      steps: [
        ["Sound enters through the outer ear to the eardrum.", "First stage.", "M1"],
        ["The eardrum vibrates and small bones pass vibration to the inner ear.", "Middle stage.", "M1"],
        ["The inner ear sends messages to the brain, which we hear.", "Final stage.", "A1"],
      ],
      notes: ["Accept any correct ordered path."],
    }),
    q1(
      "st4a-hear-24",
      "foundation",
      "A whisper is a ... sound.",
      mcq(
        ["Loud", "Soft", "Painful", "Fast"],
        1,
      ),
      "Soft",
      ["A whisper is a soft sound."],
    ),
    q1(
      "st4a-hear-25",
      "standard",
      "Very loud sounds can damage the ...",
      mcq(
        ["Brain", "Eardrum and ear nerves", "Nose", "Tongue"],
        1,
      ),
      "Eardrum and ear nerves",
      ["Loud sounds harm the eardrum and nerve endings."],
    ),
    q1(
      "st4a-hear-26",
      "standard",
      "Which animal uses echolocation to find food in the dark?",
      mcq(
        ["A cow", "A bat", "A goat", "A hen"],
        1,
      ),
      "A bat",
      ["Bats use echoes of their sounds to locate insects."],
    ),
    q1(
      "st4a-hear-27",
      "advanced",
      "Why should you not stand too close to loudspeakers at a concert?",
      text([
        "the sound is too loud and can damage ears",
        "it is rude",
        "you cannot see the stage",
        "the speakers are hot",
      ]),
      "The sound is too loud and can damage ears",
      ["Close loud sounds are very strong and can harm hearing."],
    ),
    q1(
      "st4a-hear-28",
      "foundation",
      "We hear a sound because it reaches our ...",
      mcq(
        ["Eyes", "Ears", "Nose", "Mouth"],
        1,
      ),
      "Ears",
      ["Sound is detected by the ears."],
    ),
    q1(
      "st4a-hear-29",
      "standard",
      "If the eardrum is damaged, what happens?",
      mcq(
        ["You see better", "You may not hear well", "You smell better", "Nothing changes"],
        1,
      ),
      "You may not hear well",
      ["The eardrum carries sound; damage causes hearing problems."],
    ),
    bq({
      key: "st4a-hear-30",
      difficulty: "advanced",
      prompt: "Explain why it is wise to protect your ears from loud sounds, and give two ways to do it.",
      answer: text([
        "loud sounds damage ears causing hearing loss; use earplugs and lower volume",
        "protect ears to prevent hearing loss by lowering volume and wearing earmuffs",
        "any two correct protection methods",
      ]),
      finalAnswer: "Loud sounds cause hearing loss; protect ears by lowering volume and using earplugs or earmuffs",
      steps: [
        ["Loud sounds can damage the eardrum and nerves.", "Explain the risk.", "M1"],
        ["Hearing loss makes it hard to hear, sometimes permanently.", "Explain the consequence.", "M1"],
        ["Give two correct protection methods.", "Award 1 mark for two valid methods.", "A1"],
      ],
      notes: ["Accept earplugs, earmuffs, lower volume, moving away from noise."],
    }),
  ],
});

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

export const scitech4ExpandA: StrandSeed = {
  slug: "weather-and-sound",
  title: "Weather and Sound",
  subStrands: [
    {
      slug: "weather",
      title: "Weather",
      description:
        "Types of weather, weather instruments, the water cycle and weather forecasts.",
      concepts: [weatherConcept, rainConcept],
    },
    {
      slug: "sound",
      title: "Sound",
      description:
        "How sound is made by vibrations, how it travels, and how we hear and protect our ears.",
      concepts: [soundConcept, hearingConcept],
    },
  ],
};
