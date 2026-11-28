import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  ring,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";
import { waterCycle, waterCycleMissing } from "../../science/cycles.ts";
import type { Diagram } from "../../../schema/diagram.ts";

/* KICD Grade 6 Science and Technology, Strand: Matter.
 * Sub-strands: change of state; composition of air. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});
const num = (value: number) => ({ type: "numeric" as const, value });
const text = (accepted: string[]) => ({ type: "text" as const, accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const changesRing = (missing: boolean) =>
  ring(
    "The changes of state of water",
    [
      [
        "Melting",
        "Ice takes in heat and changes to liquid water. This happens at 0 degrees Celsius.",
        "snow",
      ],
      [
        "Evaporation",
        "Liquid water takes in heat and changes to water vapour, a gas. Boiling is fast evaporation at 100 degrees Celsius.",
        "vapour",
      ],
      missing
        ? ["?"]
        : [
            "Condensation",
            "Water vapour loses heat when it touches something cold and changes back to liquid droplets.",
            "droplets",
          ],
      [
        "Freezing",
        "Liquid water loses heat and changes to solid ice at 0 degrees Celsius.",
        "thermometer",
      ],
    ],
    {
      centre: "Water",
      caption:
        "Each arrow shows a change of state. Melting and evaporation need heat; condensation and freezing give out heat.",
    },
  );

const changesTable = table(
  ["Change", "From", "To", "Heat"],
  [
    ["Melting", "Solid", "Liquid", "Taken in"],
    ["Freezing", "Liquid", "Solid", "Given out"],
    ["Evaporation / boiling", "Liquid", "Gas", "Taken in"],
    ["Condensation", "Gas", "Liquid", "Given out"],
  ],
  "Changes of state",
);

const stretchesTable = table(
  ["Stretch", "Time (min)", "Temperature", "What is happening"],
  [
    ["AB", "0 to 2", "-10 to 0 degrees Celsius", "Ice warms up"],
    ["BC", "2 to 6", "Stays at 0 degrees Celsius", "Ice melts"],
    ["CD", "6 to 14", "0 to 100 degrees Celsius", "Water warms up"],
    ["DE", "14 to 18", "Stays at 100 degrees Celsius", "Water boils"],
  ],
  "Heating ice: the four stretches",
);

const airPie = (): Diagram => ({
  type: "pieChart",
  slices: [
    { label: "Nitrogen", value: 78 },
    { label: "Oxygen", value: 21 },
    { label: "Carbon dioxide and other gases", value: 1 },
  ],
  showAngles: false,
  caption: "Percentage of each gas in air.",
});

const airUsesTable = table(
  ["Gas", "Amount in air", "Main uses"],
  [
    [
      "Nitrogen",
      "78 %",
      "Helps make plant food; keeps packed food fresh; dilutes oxygen so fires do not burn too fast",
    ],
    [
      "Oxygen",
      "21 %",
      "Breathing (respiration); burning fuels such as wood and charcoal",
    ],
    [
      "Carbon dioxide and other gases",
      "1 %",
      "Photosynthesis in plants; fizzy drinks; fire extinguishers",
    ],
  ],
  "Uses of the gases in air",
);

const candleFlow = (missing: boolean) =>
  flow(
    "Showing that air contains oxygen",
    [
      [
        "Set up the candle",
        "Fix a short candle in a dish of coloured water. Light the candle so that it burns steadily.",
        "flame",
      ],
      missing
        ? ["?"]
        : [
            "Cover with a jar",
            "Quickly place a clear glass jar upside down over the candle so that the rim is under the water. The air in the jar is now trapped.",
            "beaker",
          ],
      [
        "Watch the flame",
        "The flame burns for a short time and then goes out. It goes out because the oxygen in the trapped air has been used up.",
        "eye",
      ],
      [
        "Observe the water level",
        "Water rises into the jar to fill the space left by the oxygen. It fills about one fifth of the jar, which matches the 21 % of oxygen in air.",
        "droplet",
      ],
    ],
    {
      caption:
        "Burning needs oxygen. When the oxygen is finished, the flame goes out.",
    },
  );

const pollutionTable = table(
  ["Source of pollution", "Pollutant", "Harm done"],
  [
    [
      "Matatus, lorries and old cars",
      "Smoke and exhaust gases",
      "Coughing and breathing problems",
    ],
    ["Factories", "Smoke and harmful gases", "Acid rain and sickness"],
    ["Burning rubbish", "Smoke and ash", "Eye and lung irritation"],
    [
      "Charcoal and firewood in a closed room",
      "Smoke and carbon monoxide",
      "Headaches and poisoning",
    ],
    ["Dusty roads and quarries", "Dust", "Breathing problems"],
  ],
  "Sources and effects of air pollution",
);

const pollutionBar = (): Diagram => ({
  type: "barChart",
  categories: ["Vehicles", "Factories", "Burning rubbish", "Charcoal jikos"],
  values: [40, 25, 20, 15],
  xLabel: "Source",
  yLabel: "Share of pollution (%)",
  yStep: 10,
  caption: "Sources of air pollution in a Kenyan town.",
});

/* ------------------------------------------------------------------ */
/* 1. Changes of state                                                */
/* ------------------------------------------------------------------ */

const changesConcept = makeConcept({
  slug: "g6-changes-of-state",
  title: "Melting, freezing, evaporation and condensation",
  summary:
    "Name the changes of state of matter and say whether heat is taken in or given out.",
  lesson: {
    objectives: [
      "Name the three states of matter",
      "Describe melting, freezing, evaporation and condensation",
      "State whether heat is taken in or given out in each change",
      "Use the ring of changes of state to show how water changes",
    ],
    explanation: [
      "Matter exists as a solid, a liquid or a gas. Ice is a solid, water is a liquid and water vapour is a gas. The same substance can be in any of these states. Matter can change from one state to another when it gains or loses heat.",
      "Melting is the change of a solid to a liquid. When ice in a cup is warmed, it takes in heat and melts to water. Freezing is the opposite. When water in a freezer loses heat, it changes to solid ice. Water melts and freezes at the same temperature, 0 degrees Celsius.",
      "Evaporation is the change of a liquid to a gas. Wet clothes on a line dry because the water evaporates into the air. A liquid needs heat to evaporate. Condensation is the opposite change, from a gas to a liquid. Water vapour condenses into droplets on the outside of a cold glass of juice, or on a cold mirror in the bathroom.",
      "We can show the changes as a ring. Melting and evaporation take in heat. Freezing and condensation give out heat. Because the changes can go both ways, we can get the same water back. Changes of state are physical changes: no new substance is made.",
    ],
    keyFacts: [
      {
        title: "Heat taken in",
        statement:
          "Melting and evaporation (boiling) need heat to be taken in.",
      },
      {
        title: "Heat given out",
        statement: "Freezing and condensation give out heat.",
      },
      {
        title: "Physical change",
        statement:
          "A change of state makes no new substance. Ice, water and vapour are all water.",
      },
    ],
    workedExample: {
      problem:
        "A jug of cold water is left on a table. Drops of water appear on the outside of the jug. Name the change of state.",
      diagram: changesRing(false),
      steps: [
        "Water vapour in the warm air touches the cold jug.",
        "The vapour loses heat.",
        "A gas changing to a liquid is called condensation.",
      ],
      answer: "Condensation.",
    },
    commonMistakes: [
      "Mixing up melting (solid to liquid) and freezing (liquid to solid)",
      "Thinking the droplets on a cold glass come from inside the glass; they come from the air",
      "Saying evaporation only happens when water boils; it also happens slowly at lower temperatures",
    ],
    realLifeLink:
      "Mothers dry washing on the line by evaporation. Fishermen on Lake Victoria use ice to keep fish fresh as it melts. A cold bottle of soda sweats when vapour condenses on it.",
    diagrams: [
      changesRing(false),
      changesTable,
      img(
        IMG.kettleScale,
        "A kettle with scale inside",
        "Heating water in a kettle produces steam.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Melting and freezing",
      statement: "Melting is solid to liquid. Freezing is liquid to solid.",
    },
    {
      kind: "definition",
      title: "Evaporation and condensation",
      statement: "Evaporation is liquid to gas. Condensation is gas to liquid.",
    },
  ],
  questions: [
    vq({
      key: "st6-state-1",
      difficulty: "foundation",
      prompt: "What do we call the change of a solid to a liquid?",
      answer: mcq(["Freezing", "Melting", "Condensation", "Evaporation"], 1),
      finalAnswer: "Melting",
      steps: [
        s(
          "Solid to liquid is melting",
          "Ice melting to water is an example.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-state-2",
      difficulty: "foundation",
      prompt: "At what temperature in degrees Celsius does water freeze?",
      answer: num(0),
      finalAnswer: "0",
      steps: [
        s(
          "Water freezes at 0 degrees Celsius",
          "It melts at the same temperature.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-state-3",
      difficulty: "standard",
      prompt: "Use the ring. What is the change of state marked ?",
      diagram: changesRing(true),
      answer: mcq(["Boiling", "Melting", "Condensation", "Sublimation"], 2),
      finalAnswer: "Condensation",
      steps: [
        s(
          "The step before it is evaporation, which gives vapour",
          "The next change must start with vapour.",
          "M1",
        ),
        s(
          "Vapour cooling to liquid is condensation",
          "This leads on to freezing.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-state-4",
      difficulty: "standard",
      prompt:
        "Name the change of state that forms water droplets on the outside of a cold glass of juice.",
      answer: text([
        "condensation",
        "condensing",
        "it is condensation",
        "the change is condensation",
      ]),
      finalAnswer: "Condensation",
      steps: [
        s(
          "Water vapour in the air cools and turns to liquid",
          "A gas changing to a liquid is condensation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-state-5",
      difficulty: "standard",
      prompt:
        "Wet school uniforms dry on a line in the sun. Which change of state takes place?",
      answer: mcq(["Freezing", "Condensation", "Melting", "Evaporation"], 3),
      finalAnswer: "Evaporation",
      steps: [
        s(
          "Liquid water in the cloth turns to water vapour",
          "The Sun's heat makes this happen.",
          "M1",
        ),
        s("Liquid to gas is evaporation", "So the cloth dries.", "A1"),
      ],
    }),
    vq({
      key: "st6-state-6",
      difficulty: "advanced",
      prompt: "Which two changes of state give out heat?",
      diagram: changesTable,
      answer: mcq(
        [
          "Melting and evaporation",
          "Freezing and condensation",
          "Melting and freezing",
          "Evaporation and condensation",
        ],
        1,
      ),
      finalAnswer: "Freezing and condensation",
      steps: [
        s(
          "Melting and evaporation need heat to be taken in",
          "Look at the Heat column in the table.",
          "M1",
        ),
        s(
          "Freezing and condensation are the opposite changes",
          "They give heat out.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Heating ice and boiling                                         */
/* ------------------------------------------------------------------ */

const heatingConcept = makeConcept({
  slug: "g6-heating-ice-and-boiling",
  title: "Heating ice and boiling water",
  summary:
    "Follow the temperature of ice as it is heated through melting and boiling, using the stretches AB, BC, CD and DE.",
  lesson: {
    objectives: [
      "Describe what happens when ice is heated until the water boils",
      "State the melting point and boiling point of water",
      "Name what happens in each stretch AB, BC, CD and DE",
      "Tell the difference between boiling and evaporation",
    ],
    explanation: [
      "Imagine ice taken from a freezer at -10 degrees Celsius and heated steadily on a jiko. Use the simulation to move the time slider. From A to B, the ice warms up from -10 to 0 degrees Celsius. At B the ice starts to melt.",
      "From B to C the temperature stays at 0 degrees Celsius while all the ice melts. The heat is still being taken in, but it is used to change ice to water, not to raise the temperature. The temperature at which a solid melts is its melting point. For ice it is 0 degrees Celsius.",
      "From C to D the water warms up until it reaches 100 degrees Celsius. At D the water starts to boil. From D to E the temperature stays at 100 degrees Celsius while the water changes to steam. The boiling point of water is 100 degrees Celsius, and the thermometer does not rise above it however hard you heat.",
      "Boiling and evaporation are not the same. Evaporation happens only at the surface of a liquid and at any temperature, but slowly. Boiling happens throughout the liquid, with bubbles, at the boiling point only. In the stretches BC and DE, a change of state happens, so the temperature stays flat.",
    ],
    keyFacts: [
      {
        title: "Melting point",
        statement: "Ice melts at 0 degrees Celsius (stretch BC).",
      },
      {
        title: "Boiling point",
        statement: "Water boils at 100 degrees Celsius (stretch DE).",
      },
      {
        title: "Flat stretches",
        statement:
          "While a change of state is happening, the temperature does not change.",
      },
    ],
    workedExample: {
      problem:
        "Ice is heated steadily. In the graph, B is at 2 minutes and C is at 6 minutes. How long does the ice take to melt?",
      diagram: stretchesTable,
      steps: [
        "Melting takes place in stretch BC.",
        "Time at C minus time at B is 6 - 2.",
        "6 - 2 = 4 minutes.",
      ],
      answer: "4 minutes.",
    },
    commonMistakes: [
      "Thinking the temperature keeps rising while the ice melts; it stays at 0 degrees Celsius",
      "Saying boiling happens at the surface only; that is evaporation",
      "Forgetting that steam is a gas, so it is not seen as water drops",
    ],
    realLifeLink:
      "When you boil water for tea on a jiko, the water bubbles at 100 degrees Celsius. Putting more firewood does not make the water hotter, it only makes it boil away faster.",
    diagrams: [
      sim(
        { kind: "heatingIce", minute: 8 },
        {
          caption:
            "Move the time slider. Watch the stretches AB, BC, CD and DE on the graph.",
        },
      ),
      stretchesTable,
      changesRing(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Melting point",
      statement:
        "The melting point is the temperature at which a solid changes to a liquid. For ice it is 0 degrees Celsius.",
    },
    {
      kind: "definition",
      title: "Boiling point",
      statement:
        "The boiling point is the temperature at which a liquid boils. For water it is 100 degrees Celsius.",
    },
  ],
  questions: [
    vq({
      key: "st6-heat-1",
      difficulty: "foundation",
      prompt: "At what temperature in degrees Celsius does pure water boil?",
      answer: num(100),
      finalAnswer: "100",
      steps: [
        s(
          "The boiling point of water is 100 degrees Celsius",
          "This is the flat stretch DE.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-heat-2",
      difficulty: "foundation",
      prompt: "Which of these happens only at the surface of a liquid?",
      answer: mcq(["Boiling", "Evaporation", "Melting", "Freezing"], 1),
      finalAnswer: "Evaporation",
      steps: [
        s(
          "Evaporation happens at the surface",
          "Boiling happens all through the liquid.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-heat-3",
      difficulty: "standard",
      prompt:
        "Ice is being heated, as shown. The graph is at 1 minute, in the stretch AB. What is happening to the ice?",
      diagram: sim(
        { kind: "heatingIce", minute: 1, hideResult: true },
        { interactive: false },
      ),
      answer: mcq(
        [
          "It is melting at 0 degrees Celsius",
          "It is warming up from -10 to 0 degrees Celsius",
          "It is boiling",
          "It is freezing",
        ],
        1,
      ),
      finalAnswer: "It is warming up from -10 to 0 degrees Celsius",
      steps: [
        s(
          "Stretch AB starts at -10 degrees Celsius at 0 minutes",
          "At 1 minute the ice is still solid.",
          "M1",
        ),
        s(
          "The temperature rises to 0 degrees Celsius at B",
          "So the ice is warming up.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-heat-4",
      difficulty: "standard",
      prompt:
        "The graph is at 16 minutes. Which stretch (AB, BC, CD or DE) shows water boiling? Write the two letters.",
      diagram: sim(
        { kind: "heatingIce", minute: 16, hideResult: true },
        { interactive: false },
      ),
      answer: text([
        "de",
        "d e",
        "stretch de",
        "d to e",
        "d-e",
        "the stretch de",
      ]),
      finalAnswer: "DE",
      steps: [
        s(
          "Boiling happens at 100 degrees Celsius",
          "The temperature is flat there.",
          "M1",
        ),
        s(
          "The flat part at the top is DE",
          "So water boils in stretch DE.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-heat-5",
      difficulty: "standard",
      prompt:
        "The graph is at 4 minutes, in the stretch BC. B is at 2 minutes and C is at 6 minutes. For how many minutes does the melting last?",
      diagram: sim(
        { kind: "heatingIce", minute: 4, hideResult: true },
        { interactive: false },
      ),
      answer: num(4),
      finalAnswer: "4",
      steps: [
        s(
          "Melting takes place in stretch BC",
          "The temperature is flat at 0 degrees Celsius.",
          "M1",
        ),
        s("6 - 2 = 4 minutes", "Time at C minus time at B.", "A1"),
      ],
    }),
    vq({
      key: "st6-heat-6",
      difficulty: "advanced",
      prompt:
        "In stretch CD, water warms steadily from 0 degrees Celsius at 6 minutes to 100 degrees Celsius at 14 minutes. What is the temperature in degrees Celsius at 10 minutes?",
      diagram: sim(
        { kind: "heatingIce", minute: 10, hideResult: true },
        { interactive: false },
      ),
      answer: num(50),
      finalAnswer: "50",
      steps: [
        s(
          "CD takes 14 - 6 = 8 minutes, and 10 minutes is 4 minutes after C",
          "4 minutes is half of the 8 minutes.",
          "M1",
        ),
        s(
          "Half of the rise of 100 degrees Celsius is 50",
          "The temperature at 10 minutes is 50 degrees Celsius.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Changes of state in nature                                      */
/* ------------------------------------------------------------------ */

const natureConcept = makeConcept({
  slug: "g6-changes-of-state-in-nature",
  title: "Changes of state in nature",
  summary:
    "Find evaporation, condensation and freezing in the water cycle, salt making, dew and hail.",
  lesson: {
    objectives: [
      "Identify changes of state in the water cycle",
      "Explain how clouds, rain, dew and hail form",
      "Describe salt making by evaporation",
      "State that water is never used up as it changes state",
    ],
    explanation: [
      "Changes of state happen all around us in nature. The best example is the water cycle. The heat of the Sun makes water in Lake Victoria, the Indian Ocean and rivers evaporate into water vapour. Plants also give out water vapour through their leaves. This is called transpiration.",
      "The water vapour rises and cools. It condenses into tiny droplets that form clouds. When the droplets join and become heavy, they fall as rain. Very high up in the cold air, the droplets can freeze into ice and fall as hail. On the snowy peak of Mount Kenya, the snow melts slowly and feeds streams.",
      "Dew forms on grass on cool mornings. Water vapour in the air touches the cold grass and condenses into small drops. Fog on the Kinangop or in Limuru is also made when vapour condenses near the ground. At the coast near Malindi, sea water is left in shallow pans. The Sun makes the water evaporate and salt is left behind.",
      "In the water cycle, water changes its state again and again, but it is never used up. The rain that falls goes back to rivers, lakes and the sea, and the cycle starts again. This is why we must protect forests and water catchments such as the Mau, which help the cycle to work.",
    ],
    keyFacts: [
      {
        title: "Evaporation",
        statement:
          "The Sun's heat changes water in lakes, rivers and the sea into vapour.",
      },
      {
        title: "Condensation",
        statement: "Cooling vapour forms clouds, dew and fog.",
      },
      {
        title: "Never used up",
        statement:
          "Water changes state around the cycle but the total amount stays the same.",
      },
    ],
    workedExample: {
      problem: "Explain how a cloud forms over Lake Victoria.",
      diagram: waterCycle,
      steps: [
        "The Sun heats the lake and water evaporates into vapour.",
        "The vapour rises and cools.",
        "Cooled vapour condenses into tiny droplets that form a cloud.",
      ],
      answer:
        "Water evaporates, the vapour rises and cools, and then it condenses into droplets that make a cloud.",
    },
    commonMistakes: [
      "Saying that clouds are made of water vapour; clouds are tiny liquid droplets",
      "Thinking that rain is new water; it is the same water that evaporated earlier",
      "Mixing up evaporation (liquid to gas) with condensation (gas to liquid)",
    ],
    realLifeLink:
      "Salt makers at Gongoni near Malindi let the sun evaporate sea water. Farmers in Kisii and Kericho wait for rain made by the water cycle.",
    diagrams: [
      waterCycle,
      img(
        IMG.waterCycle,
        "Kenyan landscape showing clouds, rain and rivers",
        "Changes of state happen all through the water cycle.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Water is not used up",
      statement:
        "In the water cycle, water changes state but the total amount stays the same.",
    },
  ],
  questions: [
    vq({
      key: "st6-nat-1",
      difficulty: "foundation",
      prompt: "What makes water in Lake Victoria evaporate?",
      answer: mcq(
        ["Heat from the Sun", "Cold air", "The wind only", "The moon"],
        0,
      ),
      finalAnswer: "Heat from the Sun",
      steps: [
        s(
          "The Sun supplies heat",
          "Heat makes liquid water change to vapour.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-nat-2",
      difficulty: "foundation",
      prompt:
        "Which change of state turns water vapour into the droplets that form clouds?",
      answer: text(["condensation", "condensing", "it is condensation"]),
      finalAnswer: "Condensation",
      steps: [
        s(
          "A gas cooling to a liquid is condensation",
          "Clouds are made of tiny droplets.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-nat-3",
      difficulty: "standard",
      prompt:
        "In the water cycle, what is the process marked ? from the clouds to the land?",
      diagram: waterCycleMissing,
      answer: mcq(
        ["Evaporation", "Precipitation", "Transpiration", "Infiltration"],
        1,
      ),
      finalAnswer: "Precipitation",
      steps: [
        s(
          "Water falls from the clouds to the land",
          "The droplets are too heavy to stay in the air.",
          "M1",
        ),
        s(
          "Falling water as rain, hail or snow is precipitation",
          "This is the missing label.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-nat-4",
      difficulty: "standard",
      prompt:
        "In the cool morning, small water drops are found on grass. Which change of state formed them?",
      answer: mcq(
        [
          "Condensation of water vapour",
          "Melting of ice",
          "Boiling of water",
          "Evaporation of water",
        ],
        0,
      ),
      finalAnswer: "Condensation of water vapour",
      steps: [
        s(
          "The grass is cold and the air has water vapour",
          "The vapour loses heat when it touches the grass.",
          "M1",
        ),
        s(
          "Vapour changing to drops is condensation",
          "The drops are called dew.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-nat-5",
      difficulty: "standard",
      prompt:
        "A sufuria has 2 litres of water. All of it is boiled to steam, and the steam is cooled and collected as liquid water. How many litres of water are collected? Assume no steam escapes.",
      answer: num(2),
      finalAnswer: "2",
      steps: [
        s(
          "Water changes state but is not used up",
          "Steam is the same water as liquid.",
          "M1",
        ),
        s(
          "All of it condenses back to 2 litres",
          "This is like the water cycle.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-nat-6",
      difficulty: "advanced",
      prompt:
        "Why do Kenyan rivers and lakes not run dry even though water evaporates all the time?",
      answer: mcq(
        [
          "The Sun does not heat the water",
          "Evaporated water condenses and falls again as rain",
          "Water is made new in the clouds",
          "Plants make new water from air",
        ],
        1,
      ),
      finalAnswer: "Evaporated water condenses and falls again as rain",
      steps: [
        s(
          "Water vapour cools and condenses to make clouds",
          "Clouds bring rain.",
          "M1",
        ),
        s(
          "Rain flows back to rivers and lakes",
          "The same water goes round the cycle.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Gases in air                                                    */
/* ------------------------------------------------------------------ */

const gasesConcept = makeConcept({
  slug: "g6-gases-in-air",
  title: "Gases in air and their uses",
  summary:
    "Name the gases in air, state their percentages (nitrogen 78 %, oxygen 21 %, other gases 1 %) and give uses of each.",
  lesson: {
    objectives: [
      "Name the main gases in air",
      "State the percentage of nitrogen, oxygen and carbon dioxide and other gases in air",
      "Give uses of nitrogen, oxygen and carbon dioxide",
      "Read a pie chart showing the composition of air",
    ],
    explanation: [
      "Air is a mixture of gases. We cannot see air, but we can feel it as wind. Air is around us everywhere on Earth. The gases in air are not joined together. They are only mixed.",
      "About 78 out of every 100 parts of air is nitrogen. About 21 parts is oxygen. The last 1 part is carbon dioxide and other gases, such as argon and water vapour. We can show these amounts in a pie chart. The nitrogen slice is the largest.",
      "Each gas has uses. Oxygen is used by living things for breathing, and it is needed for burning, as when we light a jiko. Carbon dioxide is used by green plants to make food by photosynthesis, and it is put into fizzy drinks. It is also used in fire extinguishers because it does not burn. Nitrogen is used to make plant food (fertilisers). Bacteria in the roots of beans and peas use it. Packaged foods such as crisps are filled with nitrogen to keep them fresh.",
      "The amount of oxygen in air is just right. If there were more oxygen, fires would burn too fast. If there were less, living things would find it hard to breathe. Nitrogen dilutes the oxygen. High up on a mountain such as Mount Kenya, the air is thin and has fewer gas particles, so climbers find breathing harder.",
    ],
    keyFacts: [
      {
        title: "Composition",
        statement:
          "Air is about 78 % nitrogen, 21 % oxygen and 1 % carbon dioxide and other gases.",
      },
      { title: "Oxygen", statement: "Used for breathing and burning." },
      {
        title: "Carbon dioxide",
        statement: "Used by plants for photosynthesis and in fizzy drinks.",
      },
    ],
    workedExample: {
      problem:
        "Air is 78 % nitrogen and 21 % oxygen. What percentage is carbon dioxide and other gases?",
      diagram: airPie(),
      steps: [
        "All the gases make 100 %.",
        "Add nitrogen and oxygen: $78 + 21 = 99$.",
        "Subtract from 100: $100 - 99 = 1$.",
      ],
      answer: "1 %",
    },
    commonMistakes: [
      "Saying that air is mostly oxygen; it is mostly nitrogen",
      "Thinking that carbon dioxide is the gas we breathe in; we breathe in oxygen",
      "Saying that air is a single gas; it is a mixture",
    ],
    realLifeLink:
      "A farmer who plants beans with maize helps the soil use nitrogen. A fizzy soda has carbon dioxide dissolved in it. A fire extinguisher at school uses carbon dioxide to put out small fires.",
    diagrams: [
      airPie(),
      airUsesTable,
      img(
        IMG.lungs,
        "The lungs breathing in air",
        "We breathe in oxygen from the air.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Air is a mixture",
      statement:
        "Air is a mixture of nitrogen (78 %), oxygen (21 %) and carbon dioxide and other gases (1 %).",
    },
  ],
  questions: [
    vq({
      key: "st6-gas-1",
      difficulty: "foundation",
      prompt: "What percentage of air is nitrogen?",
      answer: num(78),
      finalAnswer: "78",
      steps: [s("Nitrogen makes 78 % of air", "It is the largest part.", "B1")],
    }),
    vq({
      key: "st6-gas-2",
      difficulty: "foundation",
      prompt: "Which gas in the air do living things use for breathing?",
      answer: mcq(["Nitrogen", "Carbon dioxide", "Oxygen", "Argon"], 2),
      finalAnswer: "Oxygen",
      steps: [
        s("Oxygen is used for breathing", "It makes up 21 % of air.", "B1"),
      ],
    }),
    vq({
      key: "st6-gas-3",
      difficulty: "standard",
      prompt: "Look at the pie chart. Which gas is shown by the largest slice?",
      diagram: airPie(),
      answer: mcq(["Oxygen", "Carbon dioxide", "Nitrogen", "Water vapour"], 2),
      finalAnswer: "Nitrogen",
      steps: [s("The largest slice is 78 %", "That is nitrogen.", "B1")],
    }),
    vq({
      key: "st6-gas-4",
      difficulty: "standard",
      prompt:
        "Nitrogen is 78 % of air and oxygen is 21 %. What percentage of air is carbon dioxide and other gases?",
      answer: num(1),
      finalAnswer: "1",
      steps: [
        s("Add: 78 + 21 = 99", "These two gases make 99 %.", "M1"),
        s("Subtract: 100 - 99 = 1", "The rest is 1 %.", "A1"),
      ],
    }),
    vq({
      key: "st6-gas-5",
      difficulty: "standard",
      prompt:
        "Name the gas in the air that green plants use to make food by photosynthesis.",
      answer: text([
        "carbon dioxide",
        "carbon dioxide gas",
        "co2",
        "carbondioxide",
      ]),
      finalAnswer: "Carbon dioxide",
      steps: [
        s(
          "Plants take in carbon dioxide",
          "They use it with water and light to make food.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-gas-6",
      difficulty: "advanced",
      prompt:
        'A learner says, "Air is mostly oxygen because we need it to live." Which reply is correct?',
      answer: mcq(
        [
          "Correct, oxygen is 78 % of air",
          "Wrong, air is mostly nitrogen and oxygen is about 21 %",
          "Wrong, air is mostly carbon dioxide",
          "Correct, air has no other gases",
        ],
        1,
      ),
      finalAnswer: "Wrong, air is mostly nitrogen and oxygen is about 21 %",
      steps: [
        s(
          "Need for oxygen does not decide how much there is",
          "We need to look at the composition of air.",
          "M1",
        ),
        s(
          "Nitrogen is 78 % and oxygen is 21 %",
          "So nitrogen is the main gas.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Oxygen in air experiment                                        */
/* ------------------------------------------------------------------ */

const oxygenConcept = makeConcept({
  slug: "g6-oxygen-in-air-experiment",
  title: "Showing that air contains oxygen",
  summary:
    "Use a burning candle under a jar to show that air contains oxygen and that burning needs oxygen.",
  lesson: {
    objectives: [
      "Carry out the burning candle experiment safely",
      "Explain why the flame goes out",
      "Explain why water rises in the jar",
      "State that burning needs oxygen",
    ],
    explanation: [
      "We can show that air contains oxygen with a simple experiment. A short candle is fixed in a dish of coloured water and lit. A clear glass jar is then placed over it. The air in the jar is trapped.",
      "The candle burns for a short time and then goes out. The candle needs oxygen to burn. When most of the oxygen in the trapped air has been used up, the flame goes out. This shows that the air contained oxygen and that burning needs oxygen.",
      "Water then rises into the jar. It takes the space left by the oxygen that was used up. The water fills about one fifth of the jar. One fifth is 20 out of 100, which is close to the 21 % of oxygen in air. The gas that is left, mostly nitrogen, does not support burning.",
      "Be careful when you do the experiment. Ask your teacher to light the candle. Keep long hair and loose clothes away from the flame. If you use a bigger jar, the candle burns for longer because there is more air, and so more oxygen, in the jar.",
    ],
    keyFacts: [
      {
        title: "Burning needs oxygen",
        statement: "A candle goes out when the oxygen in the jar is used up.",
      },
      {
        title: "One fifth",
        statement:
          "Water rises to fill about one fifth of the jar, showing that about 21 % of air is oxygen.",
      },
      {
        title: "Bigger jar",
        statement:
          "A bigger jar holds more oxygen, so the candle burns longer.",
      },
    ],
    workedExample: {
      problem:
        "A jar holds 100 cm$^3$ of air. About how much of the air is oxygen?",
      diagram: airPie(),
      steps: [
        "Oxygen is about 21 % of air.",
        "21 % of 100 cm$^3$ is $\\frac{21}{100} \\times 100 = 21$ cm$^3$.",
        "Water rises to take up about 21 cm$^3$ in the jar.",
      ],
      answer: "About 21 cm$^3$.",
    },
    commonMistakes: [
      "Saying the flame goes out because the jar is cold; it goes out because the oxygen is used up",
      "Thinking all the air is used up; only the oxygen, about one fifth, is used",
      "Forgetting that the rim of the jar must be under water so that no new air gets in",
    ],
    realLifeLink:
      "When you cover a small fire with a lid or sand, it goes out because oxygen cannot reach it. Mama mboga put out charcoal in the jiko by closing the air vents.",
    diagrams: [
      candleFlow(false),
      airPie(),
      img(
        IMG.labSafety,
        "Laboratory safety rules",
        "Follow safety rules when you work with a flame.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Burning needs oxygen",
      statement:
        "Things burn only when oxygen is present. When the oxygen is finished, the flame goes out.",
    },
  ],
  questions: [
    vq({
      key: "st6-oxy-1",
      difficulty: "foundation",
      prompt: "Which gas does a candle need to keep burning?",
      answer: mcq(["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], 1),
      finalAnswer: "Oxygen",
      steps: [
        s(
          "Burning needs oxygen",
          "The flame goes out when the oxygen is used up.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-oxy-2",
      difficulty: "foundation",
      prompt: "Name the gas that makes up about one fifth of air.",
      answer: text(["oxygen", "oxygen gas", "o2"]),
      finalAnswer: "Oxygen",
      steps: [
        s("One fifth is about 20 to 21 %", "Oxygen is 21 % of air.", "B1"),
      ],
    }),
    vq({
      key: "st6-oxy-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows the candle experiment. What is the missing second step?",
      diagram: candleFlow(true),
      answer: mcq(
        [
          "Pour out the water",
          "Put a lid on the dish",
          "Cover the candle with a clear jar",
          "Blow out the candle",
        ],
        2,
      ),
      finalAnswer: "Cover the candle with a clear jar",
      steps: [
        s(
          "The jar traps the air around the candle",
          "Without a jar the flame would not go out.",
          "M1",
        ),
        s(
          "The jar goes on before the flame is watched",
          "This is the second step.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-oxy-4",
      difficulty: "standard",
      prompt:
        "A jar holds 100 cm$^3$ of air. About how many cm$^3$ of oxygen are in the jar?",
      answer: num(21),
      finalAnswer: "21",
      steps: [
        s("Oxygen is 21 % of air", "21 out of every 100 parts.", "M1"),
        s(
          "21 % of 100 cm$^3$ is 21 cm$^3$",
          "So the water rises by about this amount.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-oxy-5",
      difficulty: "standard",
      prompt:
        "Two candles are burnt, one under a small jar and one under a big jar. What will you see?",
      answer: mcq(
        [
          "Both go out at the same time",
          "The candle under the big jar burns longer",
          "The candle under the small jar burns longer",
          "Neither goes out",
        ],
        1,
      ),
      finalAnswer: "The candle under the big jar burns longer",
      steps: [
        s("A bigger jar holds more air", "More air means more oxygen.", "M1"),
        s("The candle has more oxygen to use", "So it burns for longer.", "A1"),
      ],
    }),
    vq({
      key: "st6-oxy-6",
      difficulty: "advanced",
      prompt:
        "After the flame goes out, most of the air in the jar is still there. Why does the flame still go out?",
      answer: mcq(
        [
          "The air in the jar is too cold",
          "The oxygen is used up and the nitrogen left does not support burning",
          "Water puts out the flame",
          "All the air has gone",
        ],
        1,
      ),
      finalAnswer:
        "The oxygen is used up and the nitrogen left does not support burning",
      steps: [
        s(
          "Only about one fifth of the air is oxygen",
          "The rest, mostly nitrogen, remains in the jar.",
          "M1",
        ),
        s(
          "Nitrogen does not support burning",
          "So when the oxygen is finished the flame goes out.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Air pollution                                                   */
/* ------------------------------------------------------------------ */

const pollutionConcept = makeConcept({
  slug: "g6-air-pollution",
  title: "Air pollution",
  summary:
    "Name the sources and effects of air pollution and ways of keeping the air clean.",
  lesson: {
    objectives: [
      "Define air pollution",
      "Name sources of air pollution",
      "Describe the harm that polluted air does",
      "Suggest ways of keeping the air clean",
    ],
    explanation: [
      "Air pollution is the adding of harmful substances to the air. These substances are called pollutants. Pollutants can be smoke, dust or harmful gases. Clean air has the right amount of each gas, but polluted air is not safe to breathe.",
      "There are many sources of air pollution. Old matatus, lorries and cars give out smoke and exhaust gases. Factories give out smoke and harmful gases. Burning rubbish makes smoke. Charcoal and firewood burnt in a closed room make smoke and poisonous carbon monoxide. Dust comes from dry roads and quarries.",
      "Polluted air harms people, plants and animals. People may cough, have sore eyes, or suffer from asthma and other breathing diseases. Some gases mix with rain to form acid rain, which harms crops and buildings. Too much carbon dioxide from burning fuels traps heat and adds to global warming.",
      "We can keep air clean. Plant trees, because they take in carbon dioxide and give out oxygen. Do not burn rubbish; reuse, recycle or take it to a dump. Cook with clean energy such as biogas, LPG or solar cookers, or use an efficient jiko with a chimney. Service vehicles often, use public transport and walk short distances. Factories should fit filters on their chimneys.",
    ],
    keyFacts: [
      {
        title: "Pollutant",
        statement:
          "A harmful substance added to the air, such as smoke, dust or poisonous gas.",
      },
      {
        title: "Sources",
        statement:
          "Vehicles, factories, burning rubbish and smoky cooking fires.",
      },
      {
        title: "Cleaner air",
        statement: "Plant trees, avoid burning rubbish and use clean energy.",
      },
    ],
    workedExample: {
      problem:
        "A family cooks in a closed kitchen with charcoal. Everyone has headaches. Give a cause and a solution.",
      diagram: pollutionTable,
      steps: [
        "Burning charcoal in a closed room makes smoke and carbon monoxide.",
        "These pollutants are harmful when breathed in.",
        "Cook in a well-aired kitchen or use cleaner energy such as biogas or LPG.",
      ],
      answer:
        "Smoke and carbon monoxide cause the headaches. Cook in an airy place or use clean energy.",
    },
    commonMistakes: [
      "Thinking that only smoke you can see is a pollutant; some harmful gases are invisible",
      "Believing that burning rubbish is a good way to get rid of waste",
      "Forgetting that trees help to keep the air clean",
    ],
    realLifeLink:
      "In Nairobi and Mombasa, traffic jams add smoke to the air. Many schools plant trees on Tree Planting Day to help keep the air clean.",
    diagrams: [
      pollutionTable,
      pollutionBar(),
      img(
        IMG.solidWaste,
        "Solid waste dumped on land",
        "Burning waste like this makes smoke that pollutes the air.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Air pollution",
      statement:
        "Air pollution is the adding of harmful substances to the air.",
    },
    {
      kind: "principle",
      title: "Trees clean the air",
      statement:
        "Trees take in carbon dioxide and give out oxygen, so they help keep the air clean.",
    },
  ],
  questions: [
    vq({
      key: "st6-pol-1",
      difficulty: "foundation",
      prompt: "Which of these is a source of air pollution?",
      answer: mcq(
        [
          "Planting trees",
          "Burning rubbish",
          "Using solar energy",
          "Walking to school",
        ],
        1,
      ),
      finalAnswer: "Burning rubbish",
      steps: [s("Burning rubbish makes smoke", "Smoke is a pollutant.", "B1")],
    }),
    vq({
      key: "st6-pol-2",
      difficulty: "foundation",
      prompt: "What do we call a harmful substance added to the air?",
      answer: text(["pollutant", "a pollutant", "pollutants", "air pollutant"]),
      finalAnswer: "A pollutant",
      steps: [
        s(
          "Harmful substances in the air are pollutants",
          "They cause air pollution.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-pol-3",
      difficulty: "standard",
      prompt: "Which health problem can be caused by breathing smoky air?",
      answer: mcq(
        [
          "Broken bones",
          "Coughing and breathing problems",
          "Sunburn",
          "Hunger",
        ],
        1,
      ),
      finalAnswer: "Coughing and breathing problems",
      steps: [
        s(
          "Smoke goes into the lungs",
          "It irritates the lungs and the throat.",
          "M1",
        ),
        s(
          "This causes coughing and breathing problems",
          "So smoky air is unhealthy.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-pol-4",
      difficulty: "standard",
      prompt:
        "Use the bar chart. What percentage of the pollution comes from vehicles and charcoal jikos together?",
      diagram: pollutionBar(),
      answer: num(55),
      finalAnswer: "55",
      steps: [
        s(
          "Vehicles 40 and jikos 15",
          "Read the heights of the two bars.",
          "M1",
        ),
        s("40 + 15 = 55", "So the share is 55 %.", "A1"),
      ],
    }),
    vq({
      key: "st6-pol-5",
      difficulty: "standard",
      prompt: "Which way of cooking causes the least air pollution?",
      answer: mcq(
        [
          "Open charcoal fire in a closed room",
          "Burning old plastic as fuel",
          "Biogas or a solar cooker",
          "A smoky firewood fire indoors",
        ],
        2,
      ),
      finalAnswer: "Biogas or a solar cooker",
      steps: [
        s(
          "Smoky fuels make pollutants",
          "Charcoal, plastic and firewood all give smoke.",
          "M1",
        ),
        s(
          "Biogas and solar cookers give little or no smoke",
          "So they are cleaner.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-pol-6",
      difficulty: "advanced",
      prompt: "How do trees help to reduce carbon dioxide in the air?",
      answer: mcq(
        [
          "They use carbon dioxide for photosynthesis and give out oxygen",
          "They make more carbon dioxide at night only",
          "They burn carbon dioxide",
          "They turn carbon dioxide into nitrogen",
        ],
        0,
      ),
      finalAnswer:
        "They use carbon dioxide for photosynthesis and give out oxygen",
      steps: [
        s(
          "Green plants take in carbon dioxide",
          "They use it with water and light to make food.",
          "M1",
        ),
        s(
          "Oxygen is released into the air",
          "So trees help keep the air clean.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const matter6: StrandSeed = {
  slug: "matter",
  title: "Matter",
  subStrands: [
    {
      slug: "change-of-state",
      title: "Change of State",
      description:
        "Melting, freezing, evaporation, condensation and boiling, the heating of ice and changes of state in nature.",
      concepts: [changesConcept, heatingConcept, natureConcept],
    },
    {
      slug: "composition-of-air",
      title: "Composition of Air",
      description:
        "Gases in air and their uses, the burning candle experiment for oxygen, and air pollution.",
      concepts: [gasesConcept, oxygenConcept, pollutionConcept],
    },
  ],
};
