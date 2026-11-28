import { bq, flow, ring, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 2 Science and Technology — expansion strand C.
 * Strand: Our World — Earth and Space. Covers new topics not in the base
 * file, expand_a.ts or expand_b.ts: soils and rocks, the water cycle,
 * magnets and forces, and the sun, moon and solar system.
 * Question keys are prefixed "st2c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const soilTypesTable = table(
  ["Soil type", "How it feels", "What grows well in it"],
  [
    ["Sandy soil", "Gritty and light; water drains fast", "Groundnuts, sweet potatoes, cassava"],
    ["Clay soil", "Sticky when wet; holds water", "Rice, bananas, vegetables like sukuma wiki"],
    ["Loamy soil", "Soft, dark and crumbly; balanced", "Most crops: maize, beans, tea, coffee"],
  ],
  "Types of soil in Kenya",
);

const rocksTable = table(
  ["Rock", "How it looks", "We use it for"],
  [
    ["Stone", "Hard, rough pieces", "Building, grinding, making paths"],
    ["Limestone", "Soft, whitish, may have shells", "Making cement and mortar"],
    ["Sandstone", "Made of sand grains stuck together", "Building houses and walls"],
    ["Gravel", "Small loose stones", "Making paths and concrete"],
  ],
  "Some rocks and their uses",
);

const waterCycleFlow = ring(
  "The water cycle",
  [
    ["Evaporation", "Sun heats water in rivers, lakes and the sea; it rises as water vapour."],
    ["Condensation", "Water vapour cools high in the sky and forms clouds."],
    ["Precipitation", "Water falls back as rain, hail or snow."],
    ["Collection", "Water gathers in rivers, lakes and the sea to start again."],
  ],
  { caption: "The same water keeps moving around and around the Earth." },
);

const magnetMaterialsTable = table(
  ["Material", "Is it attracted by a magnet?", "Example"],
  [
    ["Iron", "Yes", "Nails, wire, some gates"],
    ["Steel", "Yes", "Knives, spoons, bicycle frames"],
    ["Plastic", "No", "Buckets, bottles, toys"],
    ["Wood", "No", "Tables, pencils, desks"],
    ["Rubber", "No", "Erasers, tyres, bands"],
  ],
  "What magnets attract",
);

const spaceBodiesTable = table(
  ["Body", "What it is", "What we see"],
  [
    ["Sun", "A star that gives light and heat", "Bright in the day sky"],
    ["Moon", "A rocky body that goes around Earth", "Changes shape: new, half, full"],
    ["Planets", "Large bodies that go around the Sun", "Seen as bright dots at night"],
    ["Stars", "Hot balls of gas far away", "Twinkle in the night sky"],
  ],
  "The Sun, Moon, planets and stars",
);

/* ------------------------------------------------------------------ */
/* 1. Soils and rocks                                                  */
/* ------------------------------------------------------------------ */

const soilsAndRocks = makeConcept({
  slug: "g2-soils-and-rocks",
  title: "Soil types and rocks",
  summary:
    "Identify sandy, clay and loamy soils, and say what rocks are and some of their uses.",
  lesson: {
    objectives: [
      "Name the three main types of soil: sandy, clay and loamy",
      "Say how each soil type feels and what grows well in it",
      "Explain what a rock is and give uses of rocks",
    ],
    explanation: [
      "Soil is the loose top layer of the Earth where plants grow. There are three main types of soil. Sandy soil feels gritty and light, and water drains through it quickly. It is good for plants like groundnuts and sweet potatoes. Clay soil feels sticky when wet and holds water for a long time. It is good for rice, bananas and vegetables. Loamy soil is soft, dark and crumbly; it is the best soil for most crops like maize, beans, tea and coffee.",
      "A rock is a hard material that makes up part of the Earth. Rocks can be big like a boulder, or small like gravel and stones. We use rocks for many things. Stones are used to build houses and walls. Limestone is used to make cement for building. Sandstone is used for building too. Gravel is used to make paths and concrete for floors and roads.",
      "Soil and rocks are natural resources that we must not waste. Soil gives us food because crops grow in it. Rocks give us building materials. If we remove soil carelessly or throw rubbish on it, plants cannot grow well. This is why we plant trees to hold soil, avoid erosion, and keep our environment clean.",
    ],
    keyFacts: [
      {
        title: "Soil types",
        statement:
          "Sandy soil is gritty, clay soil is sticky, loamy soil is soft, dark and crumbly.",
      },
      {
        title: "Rocks",
        statement:
          "Rocks are hard materials used for building, cement, paths and concrete.",
      },
      {
        title: "Conservation",
        statement:
          "Soil and rocks are natural resources; soil grows our food and rocks build our homes.",
      },
    ],
    workedExample: {
      problem:
        "A farmer in Mombasa wants to grow rice. Which soil type should he choose and why?",
      steps: [
        "Rice needs soil that holds water well.",
        "Clay soil is sticky and holds water for a long time.",
        "So the farmer should choose clay soil.",
      ],
      answer:
        "Clay soil, because it holds water well which rice needs to grow.",
    },
    commonMistakes: [
      "Thinking all soil is the same",
      "Thinking soil is not important because it is just dirt",
      "Thinking rocks are useless because they are hard",
    ],
    realLifeLink:
      "In Kenya, black cotton soil (clay) is found in many places and is good for rice. Red soil and loamy soil are common on farms. Stones are used to build fences and houses, and limestone is quarried to make cement.",
    diagrams: [soilTypesTable, rocksTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Soil",
      statement:
        "Soil is the loose top layer of the Earth where plants grow and get nutrients.",
    },
    {
      kind: "principle",
      title: "Right soil for crops",
      statement:
        "Different crops grow best in different soils; clay holds water, sandy drains fast, loam is good for most crops.",
    },
  ],
  questions: [
    q1(
      "st2c-soil-01",
      "foundation",
      "What is soil?",
      mcq(
        [
          "A kind of rock",
          "The loose top layer of the Earth where plants grow",
          "A type of water",
          "A hard stone",
        ],
        1,
      ),
      "The loose top layer where plants grow",
      ["Soil is where plants grow.", "It is the top layer of the Earth."],
    ),
    q1(
      "st2c-soil-02",
      "foundation",
      "Which soil feels gritty and lets water drain quickly?",
      mcq(["Clay soil", "Sandy soil", "Loamy soil", "Rocky soil"], 1),
      "Sandy soil",
      ["Sandy soil has sand grains.", "Water drains fast through it."],
    ),
    q1(
      "st2c-soil-03",
      "foundation",
      "Which soil is sticky when wet and holds water?",
      mcq(["Sandy soil", "Clay soil", "Loamy soil", "Gravel"], 1),
      "Clay soil",
      ["Clay soil becomes sticky when wet.", "It holds water well."],
    ),
    q1(
      "st2c-soil-04",
      "foundation",
      "Which is the best soil for most crops like maize and beans?",
      mcq(["Sandy soil", "Loamy soil", "Pure clay soil", "Gravel"], 1),
      "Loamy soil",
      ["Loamy soil is soft, dark and crumbly.", "It suits most crops."],
    ),
    q1(
      "st2c-soil-05",
      "foundation",
      "What is a rock?",
      mcq(
        [
          "A soft plant",
          "A hard material that makes up part of the Earth",
          "A type of soil only",
          "A kind of water",
        ],
        1,
      ),
      "A hard material that makes up part of the Earth",
      ["Rocks are hard.", "They are part of the Earth."],
    ),
    q1(
      "st2c-soil-06",
      "foundation",
      "Which of these is used to make cement for building?",
      mcq(["Limestone", "Sandy soil", "Grass", "Water"], 0),
      "Limestone",
      ["Limestone is used to make cement.", "Cement is used in building."],
    ),
    q1(
      "st2c-soil-07",
      "foundation",
      "Small loose stones used for paths and concrete are called:",
      mcq(["Limestone", "Sandstone", "Gravel", "Clay"], 2),
      "Gravel",
      ["Gravel is small loose stones.", "It is used for paths."],
    ),
    q1(
      "st2c-soil-08",
      "foundation",
      "How many types of soil are shown in the table?",
      mcq(["Two", "Three", "Four", "Five"], 1),
      "Three",
      [
        "Sandy, clay and loamy.",
        "Count the rows in the soil table.",
      ],
      soilTypesTable,
    ),
    q1(
      "st2c-soil-10",
      "standard",
      "Why is soil important to us?",
      mcq(
        [
          "It gives us toys",
          "Crops grow in it so it gives us food",
          "It is only good for building",
          "It has no use",
        ],
        1,
      ),
      "Crops grow in it so it gives us food",
      ["Plants grow in soil.", "Soil gives us food."],
    ),
    q1(
      "st2c-soil-13",
      "standard",
      "Match the soil to its feel. Sandy soil feels:",
      mcq(
        [
          "Sticky and smooth",
          "Gritty and light",
          "Soft like cotton wool",
          "Slippery like oil",
        ],
        1,
      ),
      "Gritty and light",
      ["Sand grains make it gritty.", "Water drains through it fast."],
    ),
    q1(
      "st2c-soil-14",
      "standard",
      "Why is clay soil good for growing rice?",
      mcq(
        [
          "It is very dry",
          "It holds water for a long time, which rice needs",
          "It has no water at all",
          "It is full of rocks",
        ],
        1,
      ),
      "It holds water which rice needs",
      ["Rice needs lots of water.", "Clay soil holds water well."],
    ),
    q1(
      "st2c-soil-15",
      "standard",
      "Look at the rocks table. Which rock is made of sand grains stuck together?",
      mcq(["Limestone", "Sandstone", "Gravel", "Clay soil"], 1),
      "Sandstone",
      [
        "Sandstone is named after sand.",
        "Sand grains are stuck together in it.",
      ],
      rocksTable,
    ),
    q1(
      "st2c-soil-16",
      "standard",
      "If soil is washed away by heavy rain and rivers, what is this called and what happens to farms?",
      mcq(
        [
          "Erosion; farms lose fertile soil and crops grow poorly",
          "Flooding; farms get more soil",
          "Planting; farms grow better",
          "Harvesting; crops are ready",
        ],
        0,
      ),
      "Erosion; farms lose fertile soil",
      [
        "Soil washing away is erosion.",
        "Farms need soil to grow crops.",
      ],
    ),
    q1(
      "st2c-soil-17",
      "standard",
      "Why do farmers plant trees or grass on bare soil on hills?",
      mcq(
        [
          "To get more stones",
          "To hold the soil and stop it being washed away",
          "To make the soil harder",
          "To stop the rain",
        ],
        1,
      ),
      "To hold the soil and stop erosion",
      ["Roots and leaves hold soil.", "This prevents erosion."],
    ),
    bq({
      key: "st2c-soil-19",
      difficulty: "standard",
      prompt:
        "Name two types of soil and say how each one feels when you touch it.",
      answer: text([
        "sandy gritty",
        "clay sticky",
        "loamy crumbly",
        "sandy light",
        "clay smooth wet",
        "loamy soft dark",
      ]),
      finalAnswer: "e.g. Sandy soil feels gritty; clay soil feels sticky when wet",
      steps: [
        ["Name a soil type", "Sandy, clay or loamy.", "M1"],
        ["Describe how it feels", "Gritty, sticky or crumbly.", "A1"],
        ["Give a second soil with its feel", "Any correct pair.", "A1"],
      ],
      notes: ["Award one mark per correctly paired soil type and texture, maximum two."],
    }),
    bq({
      key: "st2c-soil-20",
      difficulty: "advanced",
      prompt:
        "A farmer in a dry area wants to grow vegetables that need lots of water. Which soil should he choose and what should he do to help the plants?",
      answer: text([
        "clay soil holds water",
        "loamy soil water regularly",
        "clay retains water",
        "water plants often",
        "mulch compost",
      ]),
      finalAnswer:
        "e.g. Choose clay soil because it holds water, and water the plants regularly",
      steps: [
        ["Identify the soil need", "Vegetables need soil that holds water.", "M1"],
        ["Choose clay or loamy soil", "Clay holds water best.", "A1"],
        ["Suggest extra help", "Water regularly or add compost/mulch.", "A1"],
      ],
      notes: ["Accept clay or loamy soil with a sensible water-saving suggestion."],
    }),
    q1(
      "st2c-soil-21",
      "advanced",
      "A school garden has sandy soil and the sukuma wiki keeps wilting even though it is watered. What is the most likely reason?",
      mcq(
        [
          "Sandy soil drains water too fast so plants dry out",
          "The plants get too much water",
          "Sandy soil has too much clay",
          "The garden gets too much sun only",
        ],
        0,
      ),
      "Sandy soil drains water too fast",
      [
        "Sandy soil lets water drain away quickly.",
        "Plants need water to stay firm.",
      ],
    ),
    q1(
      "st2c-soil-22",
      "advanced",
      "Why are rocks called natural resources?",
      mcq(
        [
          "Because they are made by people",
          "Because they come from the Earth and are useful to us",
          "Because they are soft and light",
          "Because they grow like plants",
        ],
        1,
      ),
      "They come from the Earth and are useful",
      [
        "Resources are things from nature we use.",
        "Rocks build houses and make cement.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. The water cycle                                                  */
/* ------------------------------------------------------------------ */

const waterCycle = makeConcept({
  slug: "g2-water-cycle",
  title: "The water cycle",
  summary:
    "Describe the stages of the water cycle — evaporation, condensation, precipitation and collection — and say why water is never wasted.",
  lesson: {
    objectives: [
      "Define the water cycle as water moving around the Earth",
      "Name the stages: evaporation, condensation, precipitation, collection",
      "Explain why we must save water",
    ],
    explanation: [
      "The water cycle is the way water keeps moving around the Earth. Water in rivers, lakes and the sea is heated by the sun and rises into the air as invisible water vapour. This is called evaporation. High in the sky the vapour cools and forms tiny water drops that make clouds. This is condensation.",
      "When the water drops in clouds get heavy, they fall back to the Earth as rain, hail or snow. This is called precipitation. The water then flows into rivers, lakes and the sea again. This is collection. The cycle starts again when the sun heats the water once more. This is why the same water has been going around for millions of years — water is never used up, only recycled.",
      "Even though water is recycled, we must still save it because clean fresh water is limited. Many people share the same water. If we waste water, pollute rivers or leave taps running, there may not be enough clean water for everyone. We should close taps, fix leaks and keep rivers and lakes clean.",
    ],
    keyFacts: [
      {
        title: "Water cycle stages",
        statement:
          "Evaporation, condensation, precipitation and collection — in that order.",
      },
      {
        title: "The sun's role",
        statement:
          "The sun's heat causes water to evaporate from seas, rivers and lakes.",
      },
      {
        title: "Save water",
        statement:
          "Water is recycled but fresh clean water is limited; we must not waste or pollute it.",
      },
    ],
    workedExample: {
      problem:
        "After heavy rain, a puddle dries up on a sunny day. Where did the water go?",
      steps: [
        "The sun heats the puddle water.",
        "The water rises as vapour into the air.",
        "This stage is called evaporation.",
      ],
      answer:
        "The water evaporated into the air as vapour and may later form clouds and rain.",
    },
    commonMistakes: [
      "Thinking rain is new water made by the sky",
      "Thinking water is used up and gone forever",
      "Forgetting that clouds are made of tiny water drops",
    ],
    realLifeLink:
      "In Kenya, rain falls mostly in the rainy seasons and fills rivers like the Tana and Athi. Dams like Masinga store water. In dry areas like parts of Turkana, water is scarce, so saving water matters even more.",
    diagrams: [waterCycleFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Water cycle",
      statement:
        "The water cycle is the continuous movement of water between the Earth and the air through evaporation, condensation, precipitation and collection.",
    },
    {
      kind: "principle",
      title: "Water is recycled",
      statement:
        "The same water keeps cycling; it is never created or destroyed, only changed in form.",
    },
  ],
  questions: [
    q1(
      "st2c-water-01",
      "foundation",
      "What is the water cycle?",
      mcq(
        [
          "A type of bicycle",
          "The way water keeps moving around the Earth",
          "A game we play",
          "A kind of food",
        ],
        1,
      ),
      "The way water keeps moving around the Earth",
      ["Water cycles around the Earth.", "It moves between land, sea and air."],
    ),
    q1(
      "st2c-water-02",
      "foundation",
      "What heats water so it rises as vapour?",
      mcq(["The moon", "The sun", "The wind only", "Clouds"], 1),
      "The sun",
      ["The sun's heat causes evaporation.", "Water vapour rises into the air."],
    ),
    q1(
      "st2c-water-03",
      "advanced",
      "When water vapour cools and forms clouds, this is called:",
      mcq(
        ["Evaporation",
        "Condensation",
        "Precipitation",
        "Collection",
      ],
      1,
      ),
      "Condensation",
      ["Vapour cooling into drops is condensation.", "Clouds are formed this way."],
    ),
    q1(
      "st2c-water-04",
      "foundation",
      "When water falls from clouds as rain, this is called:",
      mcq(
        ["Evaporation",
        "Condensation",
        "Precipitation",
        "Collection",
      ],
      2,
      ),
      "Precipitation",
      ["Rain falling from clouds is precipitation.", "It can also be hail or snow."],
    ),
    q1(
      "st2c-water-05",
      "foundation",
      "Water gathering in rivers, lakes and the sea is called:",
      mcq(["Evaporation", "Condensation", "Precipitation", "Collection"], 3),
      "Collection",
      ["Water collects in bodies of water.","This completes the cycle."],
    ),
    q1(
      "st2c-water-06",
      "foundation",
      "How many stages does the water cycle have?",
      mcq(["Two", "Three", "Four", "Seven"], 2),
      "Four",
      [
        "Evaporation, condensation, precipitation, collection.",
        "Count the stages.",
      ],
    ),
    q1(
      "st2c-water-07",
      "foundation",
      "Which of these is the FIRST stage of the water cycle?",
      mcq(
        ["Rain falling",
        "Water evaporating from the sea",
        "Clouds forming",
        "Water collecting in a lake",
      ],
      1,
      ),
      "Water evaporating",
      ["The cycle starts with evaporation.", "The sun heats the water."],
    ),
    q1(
      "st2c-water-09",
      "standard",
      "A puddle dries up on a hot day. The water has:",
      mcq(
        ["Turned into soil",
        "Evaporated into the air",
        "Run into the sea only",
        "Become rain instantly",
      ],
      1,
      ),
      "Evaporated into the air",
      ["The sun heats the water.", "It rises as invisible vapour."],
    ),
    q1(
      "st2c-water-10",
      "standard",
      "Why must we save water even though it is recycled?",
      mcq(
        [
          "Water is being used up forever",
          "Clean fresh water is limited and we must not waste or pollute it",
          "We like saving money only",
          "Water cannot be recycled",
        ],
        1,
      ),
      "Clean fresh water is limited",
      ["Recycled water may be polluted.", "Fresh clean water is scarce."],
    ),
    q1(
      "st2c-water-12",
      "standard",
      "What should we do to help save water?",
      mcq(
        [
          "Leave taps running",
          "Close taps and fix leaks",
          "Throw rubbish in rivers",
          "Waste water on roads",
        ],
        1,
      ),
      "Close taps and fix leaks",
      ["Saving water means not wasting it.", "Leaks waste lots of water."],
    ),
    q1(
      "st2c-water-13",
      "standard",
      "Put the stages of the water cycle in the correct order:",
      mcq(
        [
          "Precipitation, evaporation, condensation, collection",
          "Evaporation, condensation, precipitation, collection",
          "Collection, precipitation, evaporation, condensation",
          "Condensation, collection, evaporation, precipitation",
        ],
        1,
      ),
      "Evaporation, condensation, precipitation, collection",
      ["Water rises, forms clouds, falls as rain, collects.", "Check the flow diagram."],
      waterCycleFlow,
    ),
    q1(
      "st2c-water-14",
      "standard",
      "Why are clouds white or grey?",
      mcq(
        [
          "They are made of tiny water drops that scatter sunlight",
          "They are made of smoke",
          "They are painted by the wind",
          "They are solid ice only",
        ],
        0,
      ),
      "Made of tiny water drops",
      ["Clouds are collections of tiny water drops.", "They scatter sunlight."],
    ),
    q1(
      "st2c-water-15",
      "standard",
      "A dam like Masinga stores water. What stage of the water cycle does collected water in rivers feed into?",
      mcq(
        ["Evaporation back to the sky",
        "Nothing, dams are separate",
        "Photosynthesis",
        "Soil only",
      ],
        0,
      ),
      "It can evaporate again",
      ["Stored water can evaporate again.", "The cycle continues."],
    ),
    q1(
      "st2c-water-17",
      "standard",
      "Which statement about the water cycle is TRUE?",
      mcq(
        [
          "Water is created new every time it rains",
          "The same water keeps moving around; it is never used up",
          "Only the sea has water",
          "The moon causes the water cycle",
        ],
        1,
      ),
      "The same water keeps moving; it is never used up",
      ["Water is recycled.", "The cycle has run for millions of years."],
    ),
    bq({
      key: "st2c-water-18",
      difficulty: "standard",
      prompt:
        "Name the four stages of the water cycle in order.",
      answer: text([
        "evaporation condensation precipitation collection",
        "evaporation clouds rain collection",
        "water rises clouds rain collects",
        "evaporate condense precipitate collect",
      ]),
      finalAnswer:
        "Evaporation, condensation, precipitation, collection",
      steps: [
        ["Name the first stage", "Evaporation.", "M1"],
        ["Name the remaining stages in order", "Condensation, precipitation, collection.", "A1"],
        ["Give all four correctly", "Full correct sequence.", "A1"],
      ],
      notes: ["Accept the technical names or simple descriptions in order."],
    }),
    bq({
      key: "st2c-water-19",
      difficulty: "standard",
      prompt:
        "Explain why throwing rubbish and dirty water into a river is harmful to the water cycle and to people.",
      answer: text([
        "pollutes water",
        "dirty water unsafe",
        "harms fish plants",
        "people get sick",
        "water not clean",
      ]),
      finalAnswer:
        "e.g. It pollutes the water so fish and plants die and people cannot drink clean water",
      steps: [
        ["Identify pollution", "Rubbish and dirt dirty the water.", "M1"],
        ["Link to living things", "Fish, plants and animals are harmed.", "A1"],
        ["Link to people", "People need clean water for drinking and cooking.", "A1"],
      ],
      notes: ["Accept any two sensible harms plus the pollution point."],
    }),
    q1(
      "st2c-water-20",
      "advanced",
      "On a very hot dry day with no rain for months, a river dries up. Which stage of the water cycle is being interrupted most?",
      mcq(
        [
          "Collection, because there is no new rain to refill it",
          "Evaporation stops completely",
          "The sun stops shining",
          "Clouds stop forming",
        ],
        0,
      ),
      "Collection — no rain to refill the river",
      [
        "Rain (precipitation) refills rivers.",
        "Without rain, collection cannot happen.",
      ],
    ),
    q1(
      "st2c-water-21",
      "advanced",
      "Why does the water cycle never stop?",
      mcq(
        [
          "Because people keep adding new water",
          "Because the sun keeps heating water and gravity pulls it back down",
          "Because clouds never disappear",
          "Because the moon pushes water around",
        ],
        1,
      ),
      "Sun heats water and gravity pulls it back",
      [
        "Evaporation needs the sun's heat.",
        "Rain falls because of gravity.",
      ],
    ),
    q1(
      "st2c-water-22",
      "advanced",
      "Two identical wet cloths are left out: one in the sun, one in a dark cupboard. Which dries faster and why?",
      mcq(
        [
          "The cupboard one, because it is cooler",
          "The one in the sun, because heat makes water evaporate faster",
          "Both dry at the same speed",
          "Neither dries",
        ],
        1,
      ),
      "The one in the sun dries faster",
      [
        "Heat speeds up evaporation.",
        "The dark cupboard has little heat.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Magnets and forces                                               */
/* ------------------------------------------------------------------ */

const magnetsAndForces = makeConcept({
  slug: "g2-magnets-forces",
  title: "Magnets and forces",
  summary:
    "Say what magnets attract, describe push and pull forces, and give examples of forces in daily life.",
  lesson: {
    objectives: [
      "Define a magnet and say what it attracts",
      "Name forces such as push and pull",
      "Give examples of forces in daily life",
    ],
    explanation: [
      "A magnet is an object that pulls certain materials towards it without touching them. Magnets attract iron and steel, like nails, wire, knives and bicycle frames. Magnets do not attract plastic, wood, rubber, paper or cloth. You can test this by moving a magnet over different objects.",
      "A force is a push or a pull. When you kick a ball you push it. When you open a door you pull it. When you lift a jerrycan of water you pull it up. Gravity pulls everything down towards the Earth. When you drop something, it falls because of gravity. Magnets pull iron and steel because of a magnetic force.",
      "Forces are all around us. Wind pushes kites up and moves trees. Muscles push and pull when we walk or carry things. A magnet on a fridge pulls the note to it. A slingshot pulls back and then pushes the stone. Understanding forces helps us use tools and machines better.",
    ],
    keyFacts: [
      {
        title: "Magnets",
        statement:
          "Magnets attract iron and steel but not plastic, wood, rubber or paper.",
      },
      {
        title: "Forces",
        statement:
          "A force is a push or a pull; examples include gravity, wind and magnets.",
      },
      {
        title: "Gravity",
        statement:
          "Gravity pulls everything down towards the Earth.",
      },
    ],
    workedExample: {
      problem:
        "A class has a magnet, a plastic ruler, a steel spoon and a rubber eraser. Which two objects will the magnet attract?",
      steps: [
        "Magnets attract iron and steel only.",
        "The steel spoon is made of steel.",
        "The ruler is plastic and the eraser is rubber, so they are not attracted.",
      ],
      answer:
        "Only the steel spoon, because magnets attract steel (and iron).",
    },
    commonMistakes: [
      "Thinking magnets attract all metals",
      "Thinking magnets attract plastic or wood",
      "Thinking things float up without any force",
    ],
    realLifeLink:
      "In Kenya, magnets are used in fridge doors, school compasses, radios and generators. We use forces when we kick a ball, carry water from the well and when wind blows the kites children fly at the coast.",
    diagrams: [magnetMaterialsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Magnet",
      statement:
        "A magnet is an object that attracts iron and steel without touching them.",
    },
    {
      kind: "principle",
      title: "Force",
      statement:
        "A force is a push or a pull that can move or stop a moving object.",
    },
  ],
  questions: [
    q1(
      "st2c-magnet-01",
      "foundation",
      "What is a magnet?",
      mcq(
        [
          "A type of rock",
          "An object that attracts iron and steel",
          "A kind of water",
          "A tool for cutting",
        ],
        1,
      ),
      "An object that attracts iron and steel",
      ["Magnets pull iron and steel.", "They work without touching."],
    ),
    q1(
      "st2c-magnet-02",
      "foundation",
      "Which of these will a magnet attract?",
      mcq(["Plastic ruler", "Steel spoon", "Wooden pencil", "Rubber eraser"], 1),
      "Steel spoon",
      ["Magnets attract steel.", "The others are not magnetic."],
    ),
    q1(
      "st2c-magnet-04",
      "foundation",
      "What is a force?",
      mcq(
        [
          "A type of food",
          "A push or a pull",
          "A kind of weather",
          "A school subject",
        ],
        1,
      ),
      "A push or a pull",
      ["Forces push or pull objects.", "They can make things move."],
    ),
    q1(
      "st2c-magnet-05",
      "foundation",
      "When you kick a ball, you are applying a:",
      mcq(["Pull", "Push", "Lift", "Magnet"], 1),
      "Push",
      ["Your foot pushes the ball away.", "Kicking is a pushing force."],
    ),
    q1(
      "st2c-magnet-06",
      "foundation",
      "When you open a door towards you, you are applying a:",
      mcq(["Push", "Pull", "Drop", "Magnet"], 1),
      "Pull",
      ["You pull the door handle towards you.", "Opening is a pulling force."],
    ),
    q1(
      "st2c-magnet-07",
      "foundation",
      "What force pulls everything down towards the Earth?",
      mcq(["Magnetism", "Gravity", "Wind", "Push"], 1),
      "Gravity",
      ["Gravity pulls things down.", "Dropped things fall because of it."],
    ),
    q1(
      "st2c-magnet-08",
      "foundation",
      "When you drop a stone, it falls to the ground because of:",
      mcq(["Magnetism", "Gravity", "Wind", "Nothing"], 1),
      "Gravity",
      ["Gravity pulls the stone down.", "Nothing pushes it up."],
    ),
    q1(
      "st2c-magnet-09",
      "foundation",
      "Which of these is attracted by a magnet?",
      mcq(["Wooden ruler", "Iron nail", "Plastic toy", "Paper"], 1),
      "Iron nail",
      ["Nails are made of iron.", "Magnets attract iron."],
    ),
    q1(
      "st2c-magnet-10",
      "foundation",
      "How many materials in the magnet table are attracted by magnets?",
      mcq(["One", "Two", "Three", "Five"], 1),
      "Two",
      [
        "Iron and steel.",
        "Count the yes rows in the table.",
      ],
      magnetMaterialsTable,
    ),
    q1(
      "st2c-magnet-12",
      "standard",
      "Which force moves a kite in the sky?",
      mcq(["Gravity only", "Wind", "Magnetism only", "Push from the ground"], 1),
      "Wind",
      ["Wind pushes the kite.", "It makes the kite fly."],
    ),
    q1(
      "st2c-magnet-13",
      "standard",
      "Match the action to the force. Carrying a jerrycan of water up from the well is a:",
      mcq(["Push", "Pull or lift", "Drop", "Magnet pull"], 1),
      "Pull or lift",
      ["You lift the jerrycan upwards.", "Lifting uses a pulling force."],
    ),
    q1(
      "st2c-magnet-14",
      "standard",
      "Why does a paperclip jump to a magnet held near it?",
      mcq(
        [
          "Because the air pushes it",
          "Because the magnet attracts the steel in the paperclip",
          "Because paperclips are very light only",
          "Because of gravity",
        ],
        1,
      ),
      "The magnet attracts the steel in it",
      ["Paperclips are made of steel.", "Magnets attract steel."],
    ),
    q1(
      "st2c-magnet-15",
      "standard",
      "Look at the magnet materials table. Which everyday object would stick to a fridge door magnet?",
      mcq(
        ["A plastic bottle",
        "A steel spoon",
        "A wooden spoon",
        "A rubber band",
      ],
        1,
      ),
      "A steel spoon",
      ["Steel is attracted by magnets.", "It would stick to the fridge."],
      magnetMaterialsTable,
    ),
    q1(
      "st2c-magnet-16",
      "standard",
      "When you kick a ball, which forces act on it?",
      mcq(
        [
          "Only magnetism",
          "Your push and gravity pulling it down",
          "Only wind",
          "No forces at all",
        ],
        1,
      ),
      "Your push and gravity",
      ["You push the ball when kicking.", "Gravity pulls it down after."],
    ),
    q1(
      "st2c-magnet-17",
      "standard",
      "Why do we use a compass to find direction?",
      mcq(
        [
          "It is made of wood",
          "Its needle is magnetic and points north",
          "It is heavy",
          "It uses water",
        ],
        1,
      ),
      "Its magnetic needle points north",
      ["The needle aligns with Earth's magnetism.", "This shows direction."],
    ),
    bq({
      key: "st2c-magnet-19",
      difficulty: "standard",
      prompt:
        "Give two examples of forces you use at home or at school.",
      answer: text([
        "push door",
        "pull drawer",
        "kick ball",
        "lift water",
        "open window",
        "carry bag",
        "close tap",
      ]),
      finalAnswer: "e.g. Pushing a door open and pulling a drawer",
      steps: [
        ["Identify a force", "A push or a pull.", "M1"],
        ["Give one example", "Any correct push or pull.", "A1"],
        ["Give a second example", "Any other correct example.", "A1"],
      ],
      notes: ["Accept any two reasonable examples of push or pull."],
    }),
    bq({
      key: "st2c-magnet-20",
      difficulty: "advanced",
      prompt:
        "A student claims a magnet will attract a gold ring and a steel key. Is this true? Explain.",
      answer: text([
        "steel key attracted",
        "gold not magnetic",
        "magnets attract iron steel",
        "gold ring not attracted",
      ]),
      finalAnswer:
        "Only partly true: the steel key is attracted, but gold is not magnetic",
      steps: [
        ["Recall what magnets attract", "Iron and steel.", "M1"],
        ["Judge the steel key", "Steel is attracted.", "A1"],
        ["Judge the gold ring", "Gold is not attracted by magnets.", "A1"],
      ],
      notes: ["Accept 'partly true' with correct reasons for each item."],
    }),
    q1(
      "st2c-magnet-21",
      "advanced",
      "A heavy box does not move until two children push it together. What does this tell us about forces?",
      mcq(
        [
          "One small push is enough for everything",
          "Some forces are too weak; a bigger combined force is needed",
          "Gravity does not exist",
          "Boxes cannot be moved",
        ],
        1,
      ),
      "A bigger force was needed",
      [
        "The box was too heavy for one child.",
        "Two pushes together made a bigger force.",
      ],
    ),
    q1(
      "st2c-magnet-22",
      "advanced",
      "Which is the BEST way to test whether an unknown metal spoon is attracted by a magnet?",
      mcq(
        [
          "Taste the spoon",
          "Bring the magnet near the spoon and see if it pulls",
          "Drop the spoon in water",
          "Look at its colour",
        ],
        1,
      ),
      "Bring the magnet near and see if it pulls",
      [
        "Magnets attract iron and steel only.",
        "Testing with a magnet is the direct way.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. The Sun, Moon and solar system                                   */
/* ------------------------------------------------------------------ */

const sunMoonSpace = makeConcept({
  slug: "g2-sun-moon-space",
  title: "The Sun, Moon and space",
  summary:
    "Say what the Sun, Moon, planets and stars are, and explain how the Sun gives us light and warmth.",
  lesson: {
    objectives: [
      "Describe the Sun as a star that gives light and heat",
      "Describe the Moon as Earth's companion that changes shape",
      "Name planets and stars and their place in space",
    ],
    explanation: [
      "Space is the huge empty area beyond the Earth where the Sun, Moon, planets and stars are found. The Sun is a star — a very hot ball of glowing gas. It gives us light and warmth during the day. Without the Sun, the Earth would be dark and cold. Plants need sunlight to make food, and we need the Sun's warmth to stay comfortable.",
      "The Moon is a rocky body that goes around the Earth. We see different shapes of the Moon over about a month: new moon, half moon and full moon. This is called the phases of the Moon. The Moon does not give out its own light; it shines because it reflects the Sun's light. At night the Moon looks bright, but the Sun is still the real source of light.",
      "Planets are large bodies that go around the Sun. Earth is our planet, and there are seven other planets in our solar system. Stars are huge hot balls of gas very far away; we see them twinkling at night. Some stars form patterns called constellations. The Sun is the closest star to Earth.",
    ],
    keyFacts: [
      {
        title: "The Sun",
        statement:
          "The Sun is a star that gives Earth light and heat; it is our closest star.",
      },
      {
        title: "The Moon",
        statement:
          "The Moon goes around Earth and changes shape; it reflects the Sun's light.",
      },
      {
        title: "Planets and stars",
        statement:
          "Planets go around the Sun; stars are far away hot balls of gas.",
      },
    ],
    workedExample: {
      problem:
        "At night the Moon looks bright and full. Where does the Moon's light actually come from?",
      steps: [
        "The Moon does not make its own light.",
        "It reflects light from the Sun.",
        "So the Moon's light is really sunlight.",
      ],
      answer:
        "The Moon's light is reflected sunlight; the Sun is the real light source.",
    },
    commonMistakes: [
      "Thinking the Moon makes its own light",
      "Thinking the Sun is a planet",
      "Thinking stars are small lights close to Earth",
    ],
    realLifeLink:
      "In Kenya, farmers watch the Moon to predict rain and plan planting. Children learn constellations like the Southern Cross in the night sky. The Sun rises in the east and sets in the west each day over Nairobi and every other place.",
    diagrams: [spaceBodiesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Sun",
      statement:
        "The Sun is a star — a hot ball of glowing gas — that gives Earth light and heat.",
    },
    {
      kind: "principle",
      title: "Moon's light",
      statement:
        "The Moon shines by reflecting the Sun's light; it does not make its own light.",
    },
  ],
  questions: [
    q1(
      "st2c-space-01",
      "foundation",
      "What is the Sun?",
      mcq(
        [
          "A planet",
          "A star that gives us light and heat",
          "The Moon",
          "A cloud",
        ],
        1,
      ),
      "A star that gives us light and heat",
      ["The Sun is a star.", "It gives light and warmth to Earth."],
    ),
    q1(
      "st2c-space-02",
      "foundation",
      "Where does the light of day come from?",
      mcq(["The Moon", "The Sun", "Stars only", "Clouds"], 1),
      "The Sun",
      ["The Sun shines in the day.", "It is our closest star."],
    ),
    q1(
      "st2c-space-03",
      "foundation",
      "What is the Moon?",
      mcq(
        [
          "A star",
          "A rocky body that goes around the Earth",
          "A planet like Earth",
          "A type of cloud",
        ],
        1,
      ),
      "A rocky body that goes around Earth",
      ["The Moon orbits Earth.", "It is not a star or planet."],
    ),
    q1(
      "st2c-space-04",
      "advanced",
      "Why do we see the Moon at night?",
      mcq(
        [
          "Because the Moon makes its own light",
          "Because the Moon reflects the Sun's light",
          "Because stars shine on it",
          "Because it is on fire",
        ],
        1,
      ),
      "It reflects the Sun's light",
      ["The Moon does not make light.", "Sunlight bounces off it."],
    ),
    q1(
      "st2c-space-05",
      "foundation",
      "Which of these is a planet?",
      mcq(["The Sun", "Earth", "The Moon", "A star"], 1),
      "Earth",
      ["Earth is our planet.", "It goes around the Sun."],
    ),
    q1(
      "st2c-space-06",
      "foundation",
      "What do planets do?",
      mcq(
        [
          "They go around the Moon",
          "They go around the Sun",
          "They stay still in one place",
          "They fall to Earth",
        ],
        1,
      ),
      "They go around the Sun",
      ["Planets orbit the Sun.", "Earth is one of them."],
    ),
    q1(
      "st2c-space-07",
      "foundation",
      "Stars are:",
      mcq(
        [
          "Small lamps in the sky",
          "Huge hot balls of gas very far away",
          "Pieces of the Moon",
          "Clouds at night",
        ],
        1,
      ),
      "Huge hot balls of gas far away",
      ["Stars are like the Sun but far.", "They twinkle at night."],
    ),
    q1(
      "st2c-space-08",
      "standard",
      "The Moon changes shape over about a month. These shapes are called:",
      mcq(
        ["Seasons",
        "Phases of the Moon",
        "Weather",
        "Eclipses only",
      ],
      1,
      ),
      "Phases of the Moon",
      ["New, half and full moon are phases.", "The shape changes monthly."],
    ),
    q1(
      "st2c-space-09",
      "standard",
      "Without the Sun, the Earth would be:",
      mcq(
        ["Very hot",
        "Dark and cold",
        "Full of water",
        "The same as now",
      ],
      1,
      ),
      "Dark and cold",
      ["The Sun gives light and heat.", "No Sun means no light or warmth."],
    ),
    q1(
      "st2c-space-12",
      "foundation",
      "What does the Sun give to plants so they can make food?",
      mcq(["Water only", "Sunlight", "Soil only", "Wind"], 1),
      "Sunlight",
      ["Plants need sunlight to make food.", "The Sun provides it."],
    ),
    q1(
      "st2c-space-13",
      "standard",
      "Match the body to what it does. The Moon:",
      mcq(
        [
          "Goes around the Sun",
          "Goes around the Earth",
          "Gives us heat",
          "Is the closest star",
        ],
        1,
      ),
      "Goes around the Earth",
      ["The Moon orbits Earth.", "Planets orbit the Sun instead."],
    ),
    q1(
      "st2c-space-14",
      "standard",
      "Why does the Moon look bright at night even though it does not make light?",
      mcq(
        [
          "It is lit by the Sun's reflected light",
          "It burns like a fire",
          "Stars shine on it directly",
          "It makes its own light at night",
        ],
        0,
      ),
      "Sunlight reflects off it",
      ["The Moon reflects sunlight.", "It looks bright when we see the lit side."],
    ),
    q1(
      "st2c-space-15",
      "standard",
      "Look at the space bodies table. Which body gives us warmth?",
      mcq(["The Moon", "The Sun", "A star far away", "Earth only"], 1),
      "The Sun",
      [
        "The Sun gives heat.",
        "Match each body to its role.",
      ],
      spaceBodiesTable,
    ),
    q1(
      "st2c-space-16",
      "standard",
      "The Sun rises in the east and sets in the west because:",
      mcq(
        [
          "The Sun moves around the Earth",
          "The Earth rotates (spins) once every day",
          "The Moon pulls the Sun",
          "Clouds push the Sun",
        ],
        1,
      ),
      "The Earth rotates once a day",
      ["Earth spins on its axis.", "This makes the Sun appear to move."],
    ),
    bq({
      key: "st2c-space-18",
      difficulty: "standard",
      prompt:
        "Name two things the Sun gives us and one thing the Moon does.",
      answer: text([
        "light heat goes around earth",
        "sunlight warmth moon orbits",
        "light warmth moon reflects",
        "sun gives light moon circles earth",
      ]),
      finalAnswer:
        "e.g. The Sun gives light and heat; the Moon goes around the Earth",
      steps: [
        ["Name a Sun gift", "Light or heat.", "M1"],
        ["Name a second Sun gift", "The other of light/heat.", "A1"],
        ["State the Moon's role", "It orbits Earth and reflects sunlight.", "A1"],
      ],
      notes: ["Accept any two Sun gifts plus a correct Moon fact."],
    }),
    bq({
      key: "st2c-space-19",
      difficulty: "advanced",
      prompt:
        "A pupil says, 'The Moon makes its own light, that is why it is bright at night.' Is the pupil correct? Explain.",
      answer: text([
        "moon reflects sunlight",
        "not correct",
        "sun is light source",
        "moon no own light",
      ]),
      finalAnswer:
        "No. The Moon reflects sunlight; it does not make its own light.",
      steps: [
        ["Judge the claim", "The claim is incorrect.", "M1"],
        ["Give the correct reason", "The Moon reflects the Sun's light.", "A1"],
        ["Name the real light source", "The Sun is the source of the light.", "A1"],
      ],
      notes: ["Award marks for identifying the error and the correct explanation."],
    }),
    q1(
      "st2c-space-20",
      "advanced",
      "Why do stars appear as tiny twinkling points even though some are bigger than the Sun?",
      mcq(
        [
          "They are all small",
          "They are extremely far away so they look tiny",
          "They are made of ice",
          "They only shine at night",
        ],
        1,
      ),
      "They are extremely far away",
      [
        "Distance makes stars look small.",
        "Many stars are huge but very far.",
      ],
    ),
    q1(
      "st2c-space-21",
      "advanced",
      "A farmer notices the Moon is full tonight. What does this show about the Moon's position relative to Earth and the Sun?",
      mcq(
        [
          "The Moon has moved to the other side of Earth from the Sun",
          "The Moon has stopped moving",
          "The Sun has gone out",
          "The Moon is closer than usual",
        ],
        0,
      ),
      "The Moon is on the far side from the Sun",
      [
        "A full moon means we see the fully lit side.",
        "The Moon's position changes as it orbits Earth.",
      ],
    ),
    q1(
      "st2c-space-22",
      "advanced",
      "Why is the Sun called our 'closest star'?",
      mcq(
        [
          "Because it is the smallest star",
          "Because it is the nearest star to Earth",
          "Because it is the brightest object always",
          "Because it is the only star",
        ],
        1,
      ),
      "Because it is the nearest star to Earth",
      [
        "Other stars are much farther.",
        "Closest means nearest.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                          */
/* ------------------------------------------------------------------ */

export const scitech2ExpandC: StrandSeed = {
  slug: "earth-and-space",
  title: "Our World: Earth and Space",
  subStrands: [
    {
      slug: "earth-resources",
      title: "Earth's Resources",
      description:
        "Soil types, rocks and how water moves around the Earth in the water cycle.",
      concepts: [soilsAndRocks, waterCycle],
    },
    {
      slug: "forces-and-sky",
      title: "Forces and the Sky",
      description:
        "Magnets, push and pull forces, and the Sun, Moon, planets and stars.",
      concepts: [magnetsAndForces, sunMoonSpace],
    },
  ],
};
