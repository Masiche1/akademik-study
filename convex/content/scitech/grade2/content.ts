import type { StrandSeed } from "../../types.ts";
import {
  flow,
  makeConcept,
  s,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Lower Primary Grade 2 Science and Technology.
 * Strand: Weather and Seasons. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

const text = (accepted: string[]) => ({
  type: "text" as const,
  accepted,
});

const weatherTable = table(
  ["Weather", "What we see"],
  [
    ["Sunny", "The sun shines brightly"],
    ["Rainy", "Dark clouds and rain fall"],
    ["Windy", "Trees move and dust blows"],
    ["Cloudy", "The sky is covered with clouds"],
  ],
  "Types of weather",
);

const seasonTable = table(
  ["Season", "Weather we expect"],
  [
    ["Rainy season", "Rain falls often; plants grow well"],
    ["Dry season", "Little or no rain; sun is hot"],
  ],
  "Seasons in Kenya",
);

const weatherChangeFlow = flow(
  "Weather can change during the day",
  [
    ["Sunny morning", "The sun shines and the day is warm."],
    ["Clouds come", "Dark clouds gather in the sky."],
    ["Wind blows", "The wind pushes the clouds along."],
    ["Rain falls", "Rain falls, then the sun may shine again."],
  ],
  { caption: "Weather changes from time to time." },
);

/* ------------------------------------------------------------------ */
/* 1. Weather: sun, rain and wind                                      */
/* ------------------------------------------------------------------ */

const weather2 = makeConcept({
  slug: "g2-weather",
  title: "Weather: sun, rain, wind and clouds",
  summary:
    "Describe sunny, rainy, windy and cloudy weather, and say that weather changes during the day.",
  lesson: {
    objectives: [
      "Name the sun, rain, wind and clouds as parts of weather",
      "Describe sunny, rainy, windy and cloudy weather",
      "Say that weather can change during the day",
    ],
    explanation: [
      "Weather is what the sky and air are like at a particular time. It can be sunny, rainy, windy or cloudy. The sun gives us light and warmth. We see rain when water falls from clouds. Wind is moving air that we feel on our skin and see moving leaves and dust.",
      "When the sun shines and the sky is blue, the weather is sunny. When dark clouds cover the sky and water falls, the weather is rainy. When the air moves strongly and trees bend, the weather is windy. When the sky is full of white or grey clouds but there is no rain, the weather is cloudy.",
      "Weather is not the same all day. It can be sunny in the morning and rainy in the afternoon. We must watch the sky and listen to weather reports on the radio so that we can be ready. If rain is coming, we carry a raincoat or umbrella.",
    ],
    keyFacts: [
      {
        title: "Weather",
        statement: "Weather is what the sky and air are like at a time.",
      },
      {
        title: "Types of weather",
        statement: "Weather can be sunny, rainy, windy or cloudy.",
      },
      {
        title: "Weather changes",
        statement: "Weather can change during the day.",
      },
    ],
    workedExample: {
      problem:
        "You see dark clouds, hear thunder and feel drops of water. What is the weather?",
      steps: [
        "Dark clouds are in the sky.",
        "Water is falling as rain.",
        "So the weather is rainy.",
      ],
      answer: "The weather is rainy.",
    },
    commonMistakes: [
      "Thinking the weather stays the same all day",
      "Calling windy weather 'sunny' because the sun is still up",
      "Forgetting that clouds can bring rain",
    ],
    realLifeLink:
      "Farmers watch the weather to know when to plant and harvest. When rain is coming, we carry umbrellas and raincoats to school.",
    diagrams: [weatherTable, weatherChangeFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Weather",
      statement:
        "Weather is what the sky and air are like at a particular time. It can be sunny, rainy, windy or cloudy.",
    },
    {
      kind: "principle",
      title: "Weather changes",
      statement: "Weather can change during the day.",
    },
  ],
  questions: [
    vq({
      key: "sci2-weather-1",
      difficulty: "foundation",
      prompt: "Which of these gives us light and warmth during the day?",
      answer: mcq(["The moon", "The sun", "Rain", "Wind"], 1),
      finalAnswer: "The sun",
      steps: [
        s("The sun shines in the sky", "It gives light and warmth.", "B1"),
      ],
    }),
    vq({
      key: "sci2-weather-2",
      difficulty: "foundation",
      prompt: "What do we call moving air that we feel on our skin?",
      answer: text(["wind", "the wind"]),
      finalAnswer: "Wind",
      steps: [
        s("Moving air is wind", "We feel it on our skin.", "B1"),
      ],
    }),
    vq({
      key: "sci2-weather-3",
      difficulty: "standard",
      prompt:
        "Look at the table. Which weather is described as 'the sky is covered with clouds but there is no rain'?",
      diagram: weatherTable,
      answer: mcq(["Sunny", "Rainy", "Windy", "Cloudy"], 3),
      finalAnswer: "Cloudy",
      steps: [
        s("Match the description to the table", "Clouds cover the sky.", "M1"),
        s("Cloudy weather has clouds but no rain", "This is the answer.", "A1"),
      ],
    }),
    vq({
      key: "sci2-weather-4",
      difficulty: "standard",
      prompt:
        "It is sunny in the morning, then dark clouds come and rain falls in the afternoon. What does this show?",
      answer: mcq(
        [
          "The weather stays the same all day",
          "Weather can change during the day",
          "The sun has gone away forever",
          "Rain only falls at night",
        ],
        1,
      ),
      finalAnswer: "Weather can change during the day",
      steps: [
        s("It was sunny, then rainy", "The weather changed.", "M1"),
        s("So weather can change during the day", "This is the lesson.", "A1"),
      ],
    }),
    vq({
      key: "sci2-weather-5",
      difficulty: "standard",
      prompt:
        "Use the flow chart. Which weather usually comes after dark clouds gather?",
      diagram: weatherChangeFlow,
      answer: mcq(["Sunny", "Windy only", "Rainy", "Cloudy only"], 2),
      finalAnswer: "Rainy",
      steps: [
        s("Clouds gather in the sky", "Water builds up in the clouds.", "M1"),
        s("Then rain falls", "So rainy weather comes next.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Seasons                                                          */
/* ------------------------------------------------------------------ */

const seasons2 = makeConcept({
  slug: "g2-seasons",
  title: "Seasons: rainy and dry",
  summary:
    "Name the two seasons in Kenya, describe the weather in each, and say how people dress and behave in each season.",
  lesson: {
    objectives: [
      "Name the rainy season and the dry season in Kenya",
      "Describe the weather in each season",
      "Say how people dress and behave in each season",
    ],
    explanation: [
      "Kenya has two main seasons: the rainy season and the dry season. In the rainy season, rain falls often and the weather is cool. The sky is often cloudy and farmers plant their crops. In the dry season, the sun is hot and there is little or no rain.",
      "In the rainy season, we wear warm clothes and carry umbrellas. The ground becomes wet and muddy, and plants grow well. In the dry season, we wear light clothes and hats to protect us from the sun. Water becomes scarce, so we save water.",
      "We must be ready for each season. In the rainy season, we use raincoats and gumboots. In the dry season, we drink plenty of water and stay in the shade. Both seasons are part of nature and help plants and animals to live.",
    ],
    keyFacts: [
      {
        title: "Two seasons",
        statement:
          "Kenya has a rainy season and a dry season.",
      },
      {
        title: "Rainy season",
        statement: "Rain falls often, plants grow well, and we carry umbrellas.",
      },
      {
        title: "Dry season",
        statement: "The sun is hot, there is little rain, and we save water.",
      },
    ],
    workedExample: {
      problem: "It is hot, there is no rain and the sun shines every day. Which season is it?",
      steps: [
        "Hot weather with little rain is the dry season.",
        "Plants may look dry and water is scarce.",
        "So it is the dry season.",
      ],
      answer: "It is the dry season.",
    },
    commonMistakes: [
      "Thinking Kenya has four seasons like some countries",
      "Thinking the rainy season is always cold",
      "Forgetting to save water in the dry season",
    ],
    realLifeLink:
      "Farmers plant maize and beans in the rainy season. In the dry season, they harvest crops and water animals. We wear gumboots in the rainy season and hats in the dry season.",
    diagrams: [seasonTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Seasons in Kenya",
      statement:
        "Kenya has a rainy season with frequent rain and a dry season with little rain and hot sun.",
    },
    {
      kind: "principle",
      title: "Dressing for seasons",
      statement:
        "We wear warm clothes and umbrellas in the rainy season, and light clothes and hats in the dry season.",
    },
  ],
  questions: [
    vq({
      key: "sci2-season-1",
      difficulty: "foundation",
      prompt: "How many main seasons does Kenya have?",
      answer: mcq(["One", "Two", "Three", "Four"], 1),
      finalAnswer: "Two",
      steps: [
        s("Kenya has two seasons", "Rainy and dry.", "B1"),
      ],
    }),
    vq({
      key: "sci2-season-2",
      difficulty: "foundation",
      prompt: "Name the season when rain falls often.",
      answer: text(["rainy season", "the rainy season", "rain season"]),
      finalAnswer: "Rainy season",
      steps: [
        s("Rain falls often in the rainy season", "Plants grow well then.", "B1"),
      ],
    }),
    vq({
      key: "sci2-season-3",
      difficulty: "standard",
      prompt:
        "Look at the table. Which season has hot sun and little rain?",
      diagram: seasonTable,
      answer: mcq(["Rainy season", "Dry season", "Cloudy season", "Windy season"], 1),
      finalAnswer: "Dry season",
      steps: [
        s("Match the description to the table", "Hot sun and little rain.", "M1"),
        s("The dry season has little rain", "This is the answer.", "A1"),
      ],
    }),
    vq({
      key: "sci2-season-4",
      difficulty: "standard",
      prompt:
        "Why do farmers like the rainy season?",
      answer: mcq(
        [
          "It is too hot to work",
          "Rain waters the crops so they grow well",
          "There is no food",
          "The sun is too strong",
        ],
        1,
      ),
      finalAnswer: "Rain waters the crops so they grow well",
      steps: [
        s("Crops need water to grow", "Rain provides that water.", "M1"),
        s("So farmers plant in the rainy season", "This is the reason.", "A1"),
      ],
    }),
    vq({
      key: "sci2-season-5",
      difficulty: "standard",
      prompt: "What should we wear in the dry season to protect ourselves from the sun?",
      answer: mcq(
        ["Warm coat and gumboots", "Hat and light clothes", "Raincoat and umbrella", "Thick blanket"],
        1,
      ),
      finalAnswer: "Hat and light clothes",
      steps: [
        s("The dry season is hot", "We need light clothes.", "M1"),
        s("A hat protects us from the sun", "This is the correct choice.", "A1"),
      ],
    }),
  ],
});

export const weatherAndSeasons2: StrandSeed = {
  slug: "weather-and-seasons",
  title: "Weather and Seasons",
  subStrands: [
    {
      slug: "weather",
      title: "Weather",
      description:
        "Sunny, rainy, windy and cloudy weather, and how weather changes during the day.",
      concepts: [weather2],
    },
    {
      slug: "seasons",
      title: "Seasons",
      description:
        "The rainy and dry seasons in Kenya, and how people dress and behave in each.",
      concepts: [seasons2],
    },
  ],
};
