import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import {
  IMG,
  img,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Grade 5 Science and Technology, Strand: Force and Energy.
 * Sub-strands: floating and sinking; sound energy; heat transfer. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

/** Frozen float and sink tank; the result is hidden so it does not give the answer away. */
const floatQ = (
  liquid: "water" | "saltWater" | "oil",
  objects: { name: string; density: number }[],
) =>
  sim(
    { kind: "floatSink", liquid, objects, hideResult: true },
    { interactive: false },
  );

/** Frozen heating-ice graph; the readout is hidden in questions. */
const iceQ = (minute: number) =>
  sim({ kind: "heatingIce", minute, hideResult: true }, { interactive: false });

const willItFloat = (missing: boolean) =>
  net(
    "Will it float?",
    [
      ["start", "Place the object gently in water", 0.5, 0, "droplets"],
      [
        "test",
        "Is the object heavier than the same amount of water?",
        0.5,
        0.52,
        "scale",
        "decision",
      ],
      ["floats", missing ? "?" : "It floats", 0.08, 1, "check", "result"],
      ["sinks", "It sinks", 0.92, 1, "cross", "result"],
    ],
    [
      ["start", "test", "Compare with water"],
      ["test", "floats", "No"],
      ["test", "sinks", "Yes"],
    ],
    missing
      ? []
      : [
          [
            "Place it in water",
            "Lower the object gently into a basin of clean water, such as a basin of water from the tap.",
            "droplets",
          ],
          [
            "Compare with water",
            "Ask whether the object is heavier than the same amount of water. Stones and iron nails are. Wood and cork are not.",
            "scale",
          ],
          [
            "No: it floats",
            "An object that is lighter than the same amount of water stays on top, like a dry piece of wood.",
            "check",
          ],
          [
            "Yes: it sinks",
            "An object that is heavier than the same amount of water goes to the bottom, like a stone.",
            "cross",
          ],
        ],
    {
      aspect: 0.8,
      caption: "A decision chart for deciding if an object floats or sinks.",
    },
  );

const floatResultsTable = (missing: boolean) =>
  table(
    ["Object", "In fresh water", "In salty water"],
    [
      ["Egg", "Sinks", "Floats"],
      ["Potato", "Sinks", missing ? "?" : "Floats"],
      ["Stone", "Sinks", "Sinks"],
      ["Cork", "Floats", "Floats"],
    ],
    "Float and sink results",
  );

const heatWaysTable = (missing: boolean) =>
  table(
    ["Way of heat transfer", "Where it happens", "Example"],
    [
      [
        "Conduction",
        "Solids, from particle to particle",
        "Metal spoon in hot tea",
      ],
      [
        missing ? "?" : "Convection",
        "Liquids and gases, by moving currents",
        "Water boiling in a sufuria",
      ],
      ["Radiation", "Anywhere, even empty space", "Warmth of the Sun"],
    ],
    "Three ways heat travels",
  );

const conductorsTable = table(
  ["Good conductors", "Poor conductors (insulators)"],
  [
    ["Iron", "Wood"],
    ["Aluminium", "Plastic"],
    ["Copper", "Cloth"],
    ["Steel", "Rubber"],
  ],
  "Conductors of heat",
);

/* ------------------------------------------------------------------ */
/* 1. Objects that float and sink                                     */
/* ------------------------------------------------------------------ */

const floatSinkObjects = makeConcept({
  slug: "g5-objects-that-float-and-sink",
  title: "Objects that float and sink",
  summary:
    "Test objects in water, sort them into floaters and sinkers, and use a decision chart to decide if an object floats.",
  lesson: {
    objectives: [
      "State what it means to float and to sink",
      "Test everyday objects and sort them into those that float and those that sink",
      "Use a decision chart to decide if an object will float",
    ],
    explanation: [
      "An object floats when it stays on top of a liquid. An object sinks when it goes down to the bottom. A piece of wood floats on water, but a stone sinks. We can find out by placing objects gently in a basin of water and watching what happens.",
      "Objects that float in water include dry wood, cork, a plastic bottle with the cap on, a leaf and a candle. Objects that sink in water include a stone, an iron nail, a coin and a key. Floating and sinking do not depend only on how big or how heavy an object is. A huge log floats while a tiny pin sinks.",
      "What matters is how heavy the object is compared with the same amount of water. An object that is lighter than the same amount of water floats. An object that is heavier than the same amount of water sinks. Scientists call this idea density, but you can simply say lighter or heavier for its size.",
      "Always predict first, then test. Write down what you think will happen, put the object in water, and record what you see in a table. If your prediction was wrong, think about why. This is how scientists learn.",
    ],
    keyFacts: [
      {
        title: "Float",
        statement: "An object floats when it stays on top of a liquid.",
      },
      {
        title: "Sink",
        statement:
          "An object sinks when it goes down to the bottom of a liquid.",
      },
      {
        title: "Heavy or light for its size",
        statement:
          "Objects lighter than the same amount of water float; heavier ones sink.",
      },
    ],
    workedExample: {
      problem:
        "Use the simulation idea: wood has a small density of 0.6 and a stone has a large density of 2.7. Which one floats in water?",
      diagram: willItFloat(false),
      steps: [
        "Water has a density of 1.",
        "Wood (0.6) is less than 1, so it is lighter than the same amount of water.",
        "Stone (2.7) is more than 1, so it is heavier than the same amount of water.",
      ],
      answer: "The wood floats and the stone sinks.",
    },
    commonMistakes: [
      "Thinking that big objects always sink and small objects always float",
      "Thinking that all heavy objects sink; a heavy log still floats",
      "Forgetting to predict first and then test the object",
    ],
    realLifeLink:
      "Children at Lake Victoria watch dry wood and fishing floats stay on top of the water while stones sink. Fishermen choose light material for their floats on purpose.",
    diagrams: [
      sim(
        {
          kind: "floatSink",
          liquid: "water",
          objects: [
            { name: "Dry wood", density: 0.6 },
            { name: "Stone", density: 2.7 },
            { name: "Cork", density: 0.25 },
            { name: "Iron nail", density: 7.8 },
          ],
        },
        { caption: "Watch which objects float and which sink in water." },
      ),
      willItFloat(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Floating",
      statement:
        "An object floats if it is lighter than the same amount of the liquid.",
    },
    {
      kind: "definition",
      title: "Sinking",
      statement:
        "An object sinks if it is heavier than the same amount of the liquid.",
    },
  ],
  questions: [
    vq({
      key: "st5-float-1",
      difficulty: "foundation",
      prompt: "Which of these objects floats on water?",
      answer: mcq(["Stone", "Cork", "Iron nail", "Coin"], 1),
      finalAnswer: "Cork",
      steps: [
        s(
          "Cork",
          "Cork is very light for its size, so it floats. The others sink.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-float-2",
      difficulty: "foundation",
      prompt: "What do we say about an object that stays on top of water?",
      answer: text(
        "it floats",
        "floats",
        "float",
        "floating",
        "it is floating",
      ),
      finalAnswer: "It floats",
      steps: [
        s("It floats", "An object that stays on top of a liquid floats.", "B1"),
      ],
    }),
    vq({
      key: "st5-float-3",
      difficulty: "standard",
      prompt: "Look at the tank. How many of the objects sink in the water?",
      diagram: floatQ("water", [
        { name: "Dry wood", density: 0.6 },
        { name: "Stone", density: 2.7 },
        { name: "Cork", density: 0.25 },
      ]),
      answer: num(1),
      finalAnswer: "1",
      steps: [
        s(
          "Wood and cork are lighter than water",
          "Their densities 0.6 and 0.25 are less than 1, so they float.",
          "M1",
        ),
        s(
          "Only the stone sinks",
          "Its density 2.7 is more than 1, so 1 object sinks.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-float-4",
      difficulty: "standard",
      prompt:
        "Use the decision chart. An object is lighter than the same amount of water. What goes in the box marked ?",
      diagram: willItFloat(true),
      answer: mcq(["It sinks", "It floats", "It melts", "It disappears"], 1),
      finalAnswer: "It floats",
      steps: [
        s(
          "The answer 'No' to the heavier question leads to the box with ?",
          "The object is not heavier than water.",
          "M1",
        ),
        s("It floats", "An object lighter than water floats.", "A1"),
      ],
    }),
    vq({
      key: "st5-float-5",
      difficulty: "standard",
      prompt: "Look at the tank. How many of the objects float in the water?",
      diagram: floatQ("water", [
        { name: "Candle", density: 0.9 },
        { name: "Brick", density: 1.9 },
        { name: "Dry wood", density: 0.6 },
        { name: "Coin", density: 8.9 },
      ]),
      answer: num(2),
      finalAnswer: "2",
      steps: [
        s(
          "Candle (0.9) and wood (0.6) have densities less than 1",
          "They are lighter than the same amount of water.",
          "M1",
        ),
        s(
          "So 2 objects float",
          "The brick and the coin are heavier and sink.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-float-6",
      difficulty: "advanced",
      prompt:
        "A plastic bead is placed in cooking oil, as shown. Oil is lighter than water. Does the bead float or sink in the oil?",
      diagram: floatQ("oil", [{ name: "Plastic bead", density: 0.95 }]),
      answer: mcq(
        [
          "It floats, because it floats in water",
          "It sinks, because it is heavier than the same amount of oil",
          "It floats, because oil is thick",
          "It melts",
        ],
        1,
      ),
      finalAnswer:
        "It sinks, because it is heavier than the same amount of oil",
      steps: [
        s(
          "Oil is lighter than water",
          "Oil has a density of 0.9, which is less than water.",
          "M1",
        ),
        s(
          "The bead has a density of 0.95, which is more than 0.9",
          "So it is heavier than the same amount of oil and sinks.",
          "A1",
        ),
      ],
      notes: ["The same object can float in one liquid and sink in another."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Factors affecting floating                                      */
/* ------------------------------------------------------------------ */

const floatFactors = makeConcept({
  slug: "g5-factors-affecting-floating",
  title: "Factors affecting floating",
  summary:
    "Explain how the material, the shape of an object and salty water affect whether it floats.",
  lesson: {
    objectives: [
      "Explain how the material an object is made of affects floating",
      "Explain how changing the shape of an object can make it float",
      "Explain why salty water helps objects to float",
    ],
    explanation: [
      "The first factor is the material. Wood, cork and plastic foam are light for their size, so they float. Iron, stone and glass are heavy for their size, so they sink. If you make two objects of the same size, one from wood and one from stone, the wooden one floats and the stone one sinks.",
      "The second factor is shape. A ball of clay sinks. If you press the same clay into the shape of a boat with high sides, it floats. The boat shape pushes aside much more water, and the water pushes back up. This is why big steel ships and ferries on Lake Victoria float, even though steel itself sinks.",
      "The third factor is the liquid. Salty water is heavier than fresh water because it has salt dissolved in it. So salty water pushes up more strongly. An egg sinks in fresh water but floats in strong salty water. It is easier to float in the sea at Mombasa, or in salty Lake Magadi, than in fresh water.",
      "To test one factor fairly, change only that factor and keep the others the same. For example, to test salty water, use the same egg and the same amount of water, and add salt to only one of the containers.",
    ],
    keyFacts: [
      {
        title: "Material",
        statement:
          "Light materials such as wood and cork float; heavy ones such as iron and stone sink.",
      },
      {
        title: "Shape",
        statement:
          "A hollow boat shape can float even if the material would sink as a ball.",
      },
      {
        title: "Salty water",
        statement: "Salty water helps objects float better than fresh water.",
      },
    ],
    workedExample: {
      problem:
        "An egg sinks in a glass of fresh water. How can you make it float without changing the egg?",
      diagram: floatResultsTable(false),
      steps: [
        "Salty water pushes up more strongly than fresh water.",
        "Add several spoons of salt to the water and stir until it dissolves.",
        "Place the egg in again. It now floats.",
      ],
      answer: "Dissolve salt in the water, and the egg floats.",
    },
    commonMistakes: [
      "Saying a boat floats because it is made of a light material; steel is heavy but the boat shape lets it float",
      "Changing two things at once when testing, so you cannot tell which one made the difference",
      "Thinking salt makes the object lighter; it is the water that becomes heavier",
    ],
    realLifeLink:
      "Fishermen's wooden boats on Lake Victoria and dhows at the coast float because of their shape. A swimmer floats more easily in the Indian Ocean than in a freshwater pool.",
    diagrams: [
      sim(
        {
          kind: "floatSink",
          liquid: "saltWater",
          objects: [
            { name: "Egg", density: 1.1 },
            { name: "Potato", density: 1.08 },
            { name: "Stone", density: 2.7 },
          ],
        },
        {
          caption:
            "In salty water the egg and potato float but the stone still sinks.",
        },
      ),
      floatResultsTable(false),
      img(
        IMG.energySources,
        "Pictures of sources of energy used in daily life",
        "Many boats are moved by wind or engines.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Effect of shape",
      statement:
        "A hollow shape pushes aside more water, so it can float even when the material alone would sink.",
    },
    {
      kind: "definition",
      title: "Effect of salt",
      statement:
        "Salty water is heavier than fresh water, so it helps objects to float.",
    },
  ],
  questions: [
    vq({
      key: "st5-factor-1",
      difficulty: "foundation",
      prompt:
        "A piece of wood and a piece of stone are the same size. Which one floats on water?",
      answer: mcq(["The stone", "The wood", "Both float", "Neither floats"], 1),
      finalAnswer: "The wood",
      steps: [
        s(
          "The wood",
          "Wood is a light material, so it floats. Stone is heavy for its size.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-factor-2",
      difficulty: "foundation",
      prompt:
        "Which type of water helps objects to float better, fresh water or salty water?",
      answer: text("salty water", "salty", "salt water", "salty water helps"),
      finalAnswer: "Salty water",
      steps: [
        s(
          "Salty water",
          "Dissolved salt makes the water heavier, so it pushes up more.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-factor-3",
      difficulty: "standard",
      prompt:
        "A ball of clay sinks. When Wanjiru shapes the same clay like a boat, it floats. Why?",
      answer: mcq(
        [
          "The clay becomes lighter",
          "The boat shape pushes aside more water",
          "The clay becomes wood",
          "Water is magic",
        ],
        1,
      ),
      finalAnswer: "The boat shape pushes aside more water",
      steps: [
        s(
          "The amount of clay does not change",
          "It is the same clay, so it is not lighter.",
          "M1",
        ),
        s(
          "The boat shape pushes aside more water",
          "The water pushes up more, so the boat floats.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-factor-4",
      difficulty: "standard",
      prompt:
        "The egg is placed in salty water as shown. Does it float or sink?",
      diagram: floatQ("saltWater", [{ name: "Egg", density: 1.1 }]),
      answer: mcq(["It floats", "It sinks", "It dissolves", "It cracks"], 0),
      finalAnswer: "It floats",
      steps: [
        s(
          "Salty water has a density of 1.2",
          "The egg has a density of 1.1, which is less than 1.2.",
          "M1",
        ),
        s(
          "So the egg floats",
          "It is lighter than the same amount of salty water.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-factor-5",
      difficulty: "standard",
      prompt:
        "Use the table. How many objects float in salty water but sink in fresh water?",
      diagram: floatResultsTable(false),
      answer: num(2),
      finalAnswer: "2",
      steps: [
        s(
          "Find objects that sink in fresh water and float in salty water",
          "These are the egg and the potato.",
          "M1",
        ),
        s("Count them", "The answer is 2.", "A1"),
      ],
    }),
    vq({
      key: "st5-factor-6",
      difficulty: "advanced",
      prompt:
        "Why is it easier for a person to float in Lake Magadi, which is very salty, than in fresh Lake Victoria?",
      answer: mcq(
        [
          "Salty water is heavier, so it pushes up more strongly",
          "Salty water is warmer",
          "Fresh water is thicker",
          "People are lighter at Lake Magadi",
        ],
        0,
      ),
      finalAnswer: "Salty water is heavier, so it pushes up more strongly",
      steps: [
        s(
          "Lake Magadi has a lot of dissolved salt",
          "This makes the water heavier than fresh water.",
          "M1",
        ),
        s(
          "The heavier water pushes up more strongly",
          "So a person floats more easily.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Sources of sound and how it travels                             */
/* ------------------------------------------------------------------ */

const soundSources = makeConcept({
  slug: "g5-sources-and-travel-of-sound",
  title: "Sources of sound and how it travels",
  summary:
    "Name sources of sound, explain that sound is made by vibrations, and show that it travels through solids, liquids and gases.",
  lesson: {
    objectives: [
      "Name natural and man-made sources of sound",
      "Explain that sound is made by vibrations",
      "Show that sound travels through solids, liquids and gases but not through empty space",
    ],
    explanation: [
      "Sound is a form of energy that we hear with our ears. Things that make sound are called sources of sound. Natural sources include the human voice, birds, thunder and wind in the trees. Man-made sources include drums, radios, bells, matatu horns and mobile phones.",
      "Sound is made when something vibrates. To vibrate means to move quickly backwards and forwards. When you pluck a guitar string, you can see it shake and hear the sound. When you touch your throat while talking, you can feel the vibrations. When the vibration stops, the sound stops.",
      "Sound needs something to travel through. The vibrations pass from particle to particle in the material around the source. Sound travels through gases such as air, through liquids such as water, and through solids such as wood and metal. You can hear a friend tapping on the other end of a long desk when you press your ear to it. Sound usually travels fastest in solids and slowest in gases.",
      "Sound cannot travel through empty space, called a vacuum, because there are no particles to carry the vibrations. This is why astronauts in space use radios to talk to each other.",
    ],
    keyFacts: [
      { title: "Cause of sound", statement: "Sound is made by vibrations." },
      {
        title: "Travel of sound",
        statement: "Sound travels through solids, liquids and gases.",
      },
      {
        title: "No sound in space",
        statement:
          "Sound cannot travel through a vacuum because there are no particles.",
      },
    ],
    workedExample: {
      problem:
        "Kamau taps a ruler on a desk, then puts his ear to the desk while his friend taps the other end. Through which state of matter does the sound travel to his ear?",
      steps: [
        "The desk is made of wood.",
        "Wood is a solid.",
        "The vibrations pass through the solid desk to his ear.",
      ],
      answer: "The sound travels through a solid.",
    },
    commonMistakes: [
      "Thinking that sound travels only through air",
      "Thinking that sound can travel in space with no air",
      "Thinking that a sound can be made without anything vibrating",
    ],
    realLifeLink:
      "A drummer at a school music festival hits the drum skin, which vibrates. The sound reaches the audience through the air, and you can feel the vibrations if you touch the drum.",
    diagrams: [
      img(
        IMG.sound,
        "Pictures showing sources of sound and vibration",
        "Sound is made when objects vibrate.",
      ),
      sim(
        {
          kind: "wave",
          wave: "longitudinal",
          amplitude: 2,
          wavelength: 6,
          frequency: 3,
        },
        {
          caption:
            "Sound is a wave of squeezed and spread out particles that moves through a material.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Vibration",
      statement:
        "A vibration is a quick movement backwards and forwards; it makes sound.",
    },
    {
      kind: "definition",
      title: "Medium",
      statement:
        "Sound needs a material (solid, liquid or gas) to travel through.",
    },
  ],
  questions: [
    vq({
      key: "st5-sound-1",
      difficulty: "foundation",
      prompt: "What makes a sound?",
      answer: mcq(["Light", "Vibrations", "Shadows", "Cold"], 1),
      finalAnswer: "Vibrations",
      steps: [s("Vibrations", "Sound is made when an object vibrates.", "B1")],
    }),
    vq({
      key: "st5-sound-2",
      difficulty: "foundation",
      prompt:
        "What do we call the quick back-and-forth movement that makes sound?",
      answer: text("vibration", "vibrations", "vibrating", "a vibration"),
      finalAnswer: "Vibration",
      steps: [
        s(
          "Vibration",
          "Moving quickly backwards and forwards is vibrating.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-sound-3",
      difficulty: "standard",
      prompt: "Through which of these can sound travel?",
      answer: mcq(
        [
          "Solids only",
          "Gases only",
          "Solids, liquids and gases",
          "Empty space",
        ],
        2,
      ),
      finalAnswer: "Solids, liquids and gases",
      steps: [
        s(
          "Solids, liquids and gases",
          "Sound passes through any material with particles.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-sound-4",
      difficulty: "standard",
      prompt:
        "Atieno presses her ear to a wooden desk while a friend taps the other end. She hears the taps clearly. Through which state of matter did the sound travel?",
      answer: text("solid", "solids", "a solid", "through a solid", "wood"),
      finalAnswer: "A solid",
      steps: [
        s("The desk is made of wood", "Wood is a solid.", "M1"),
        s(
          "The sound travelled through a solid",
          "Vibrations pass through the desk.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-sound-5",
      difficulty: "standard",
      prompt:
        "Why can astronauts not hear each other speaking in space without radios?",
      answer: mcq(
        [
          "Space is too bright",
          "There is no air or other material to carry sound",
          "Space is too warm",
          "Astronauts speak softly",
        ],
        1,
      ),
      finalAnswer: "There is no air or other material to carry sound",
      steps: [
        s("Space is a vacuum", "There are no particles in it.", "M1"),
        s(
          "Sound needs particles to travel",
          "So it cannot pass through space.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-sound-6",
      difficulty: "advanced",
      prompt:
        "A fisherman on Lake Victoria hits two stones together under water. A diver far away hears it. What does this show?",
      answer: mcq(
        [
          "Sound cannot travel through liquids",
          "Sound travels through liquids",
          "Sound only travels through air",
          "Stones do not vibrate",
        ],
        1,
      ),
      finalAnswer: "Sound travels through liquids",
      steps: [
        s(
          "The sound passed through water to the diver",
          "Water is a liquid.",
          "M1",
        ),
        s(
          "So sound travels through liquids",
          "It is not limited to air.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Loudness, pitch and musical instruments                         */
/* ------------------------------------------------------------------ */

const loudnessPitch = makeConcept({
  slug: "g5-loudness-pitch-and-instruments",
  title: "Loudness, pitch and simple instruments",
  summary:
    "Tell loud from soft sounds and high from low pitch, and make simple musical instruments.",
  lesson: {
    objectives: [
      "Distinguish loud sounds from soft sounds",
      "Distinguish high pitch from low pitch",
      "Make a simple musical instrument and change its sound",
    ],
    explanation: [
      "Loudness tells us how strong a sound is. A loud sound comes from a big vibration; a soft sound comes from a small vibration. If you hit a drum hard, the sound is loud. If you tap it gently, the sound is soft. Loudness does not change the pitch of the sound.",
      "Pitch tells us how high or low a sound is. A bird whistling has a high pitch. A lion roaring has a low pitch. Pitch depends on how fast something vibrates. Fast vibrations give a high pitch and slow vibrations give a low pitch.",
      "We can change pitch in simple ways. Short, thin and tight strings or bands give a high pitch. Long, thick and loose ones give a low pitch. A short air column in a bottle gives a higher note when you blow across it than a long one.",
      "You can make a rubber-band guitar with an empty box and rubber bands of different thickness. You can make a drum with a tin and a balloon stretched over the top. You can make a shaker with dry maize seeds inside a plastic bottle. Always keep your instruments safe and do not play very loud sounds close to people's ears.",
    ],
    keyFacts: [
      {
        title: "Loudness",
        statement:
          "Loudness depends on the size of the vibration; bigger vibrations are louder.",
      },
      {
        title: "Pitch",
        statement:
          "Pitch is how high or low a sound is; faster vibrations give a higher pitch.",
      },
      {
        title: "Changing pitch",
        statement:
          "Short, thin, tight strings give a higher pitch than long, thick, loose strings.",
      },
    ],
    workedExample: {
      problem:
        "Njeri makes a rubber-band guitar with a thin tight band and a thick loose band. Which band gives the higher pitch?",
      diagram: table(
        ["Band", "Thickness", "Tightness", "Pitch"],
        [
          ["A", "Thin", "Tight", "High"],
          ["B", "Thick", "Loose", "Low"],
        ],
        "Rubber-band guitar",
      ),
      steps: [
        "Thin, tight bands vibrate fast.",
        "Fast vibrations give a high pitch.",
        "Band A is thin and tight.",
      ],
      answer: "Band A, the thin tight band, gives the higher pitch.",
    },
    commonMistakes: [
      "Mixing up loud and high; a loud sound can have a low pitch, such as a loud drum",
      "Thinking that a louder sound has a higher pitch",
      "Forgetting that pitch is about how high or low, not about how strong the sound is",
    ],
    realLifeLink:
      "A nyatiti or a guitar has thin strings for high notes and thick strings for low notes. A big drum makes a low sound and a small drum makes a higher sound.",
    diagrams: [
      img(
        IMG.sound,
        "Pictures showing sources of sound and vibration",
        "Different instruments make sounds of different pitch.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Loudness",
      statement:
        "Loudness is how strong a sound is. Bigger vibrations make louder sounds.",
    },
    {
      kind: "definition",
      title: "Pitch",
      statement:
        "Pitch is how high or low a sound is. Faster vibrations give higher pitch.",
    },
  ],
  questions: [
    vq({
      key: "st5-pitch-1",
      difficulty: "foundation",
      prompt: "Mwangi hits a drum very hard. What kind of sound does it make?",
      answer: mcq(
        ["A soft sound", "A loud sound", "No sound", "A cold sound"],
        1,
      ),
      finalAnswer: "A loud sound",
      steps: [
        s(
          "A loud sound",
          "A hard hit makes a big vibration, so the sound is loud.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-pitch-2",
      difficulty: "foundation",
      prompt: "What do we call how high or low a sound is?",
      answer: text("pitch", "the pitch"),
      finalAnswer: "Pitch",
      steps: [s("Pitch", "Pitch describes how high or low a sound is.", "B1")],
    }),
    vq({
      key: "st5-pitch-3",
      difficulty: "standard",
      prompt: "Which rubber band on a homemade guitar gives the highest pitch?",
      answer: mcq(
        [
          "Thick and loose",
          "Thin and tight",
          "Thick and tight",
          "Long and loose",
        ],
        1,
      ),
      finalAnswer: "Thin and tight",
      steps: [
        s(
          "Thin and tight",
          "Thin tight bands vibrate fastest, which gives a high pitch.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-pitch-4",
      difficulty: "standard",
      prompt:
        "Kiprop plucks a guitar string gently and then plucks it harder. What changes?",
      answer: mcq(
        [
          "The sound gets louder",
          "The sound gets softer",
          "The string gets thinner",
          "The sound stops",
        ],
        0,
      ),
      finalAnswer: "The sound gets louder",
      steps: [
        s(
          "A harder pluck makes a bigger vibration",
          "Bigger vibrations carry more energy.",
          "M1",
        ),
        s("The sound gets louder", "The pitch stays the same.", "A1"),
      ],
    }),
    vq({
      key: "st5-pitch-5",
      difficulty: "standard",
      prompt:
        "Amina makes a rubber-band guitar with 6 bands. 4 bands are thin and tight. The rest are thick and loose. How many bands give a low pitch?",
      answer: num(2),
      finalAnswer: "2",
      steps: [
        s(
          "Total bands minus thin bands is 6 - 4",
          "The rest are thick and loose.",
          "M1",
        ),
        s(
          "2 bands are thick and loose, so they give a low pitch",
          "Thick, loose bands vibrate slowly.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-pitch-6",
      difficulty: "advanced",
      prompt:
        "A big drum gives a loud, low sound. Which statement describes it correctly?",
      answer: mcq(
        [
          "It is loud because the vibration is big, and low because it vibrates slowly",
          "It is low because it is loud",
          "It is loud because it vibrates fast",
          "It is soft and high",
        ],
        0,
      ),
      finalAnswer:
        "It is loud because the vibration is big, and low because it vibrates slowly",
      steps: [
        s(
          "Loudness depends on the size of the vibration",
          "A big vibration gives a loud sound.",
          "M1",
        ),
        s(
          "Pitch depends on the speed of vibration",
          "Slow vibrations give a low pitch.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Ways heat is transferred                                        */
/* ------------------------------------------------------------------ */

const heatWays = makeConcept({
  slug: "g5-conduction-convection-radiation",
  title: "Conduction, convection and radiation",
  summary:
    "Describe the three ways that heat moves: conduction, convection and radiation.",
  lesson: {
    objectives: [
      "State that heat moves from a hot place to a cold place",
      "Describe conduction, convection and radiation",
      "Give an example of each way of heat transfer",
    ],
    explanation: [
      "Heat is a form of energy. It always moves from a hotter place to a colder place. Heat can be transferred in three ways: conduction, convection and radiation.",
      "Conduction is the movement of heat through solids. When one end of a metal spoon is put in hot tea, the other end soon gets hot. The particles at the hot end vibrate faster and pass the heat to the particles next to them. Heat moves along the solid without the solid itself moving.",
      "Convection is the movement of heat in liquids and gases. When water in a sufuria is heated, the water at the bottom becomes warm and rises. Cooler water moves down to take its place. These moving currents carry heat through the liquid. In the same way, warm air rises above a jiko and cooler air moves in.",
      "Radiation is the movement of heat as rays, and it does not need any material to travel through. This is how heat from the Sun reaches the Earth across empty space. You also feel radiation when you stand near a hot jiko or a fire. Dark, dull surfaces take in radiation better than light, shiny surfaces.",
    ],
    keyFacts: [
      {
        title: "Conduction",
        statement: "Heat moves through solids from particle to particle.",
      },
      {
        title: "Convection",
        statement: "Heat moves through liquids and gases by moving currents.",
      },
      {
        title: "Radiation",
        statement:
          "Heat moves as rays and needs no material, like heat from the Sun.",
      },
    ],
    workedExample: {
      problem:
        "The handle of a metal spoon left in a hot sufuria of tea becomes hot. Which way of heat transfer is this?",
      diagram: heatWaysTable(false),
      steps: [
        "The spoon is a solid.",
        "Heat moves through a solid from particle to particle.",
        "This way of heat transfer is conduction.",
      ],
      answer: "Conduction.",
    },
    commonMistakes: [
      "Saying that heat moves from cold to hot; it always moves from hot to cold",
      "Thinking convection happens in solids; it happens in liquids and gases",
      "Thinking that radiation needs air; it can travel through empty space",
    ],
    realLifeLink:
      "Cooking ugali on a jiko uses all three ways: radiation from the fire, conduction through the metal sufuria, and convection in the water.",
    diagrams: [
      img(
        IMG.heatTransfer,
        "Pictures showing conduction, convection and radiation",
        "The three ways heat is transferred.",
      ),
      heatWaysTable(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Heat transfer",
      statement: "Heat always moves from a hotter place to a colder place.",
    },
    {
      kind: "definition",
      title: "Three ways",
      statement:
        "Heat moves by conduction in solids, convection in liquids and gases, and radiation as rays.",
    },
  ],
  questions: [
    vq({
      key: "st5-heat-1",
      difficulty: "foundation",
      prompt: "In which direction does heat move?",
      answer: mcq(
        [
          "From cold to hot",
          "From hot to cold",
          "Only upwards",
          "It does not move",
        ],
        1,
      ),
      finalAnswer: "From hot to cold",
      steps: [
        s(
          "From hot to cold",
          "Heat always moves from a hotter place to a colder place.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-heat-2",
      difficulty: "foundation",
      prompt: "How does heat from the Sun reach the Earth?",
      answer: text("radiation", "by radiation", "through radiation"),
      finalAnswer: "Radiation",
      steps: [
        s(
          "Radiation",
          "Radiation needs no material, so heat can cross empty space.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-heat-3",
      difficulty: "standard",
      prompt:
        "The handle of an iron spoon in hot ugali becomes hot. Which way of heat transfer is this?",
      answer: mcq(["Conduction", "Convection", "Radiation", "Evaporation"], 0),
      finalAnswer: "Conduction",
      steps: [s("Conduction", "Heat is moving through a solid.", "B1")],
    }),
    vq({
      key: "st5-heat-4",
      difficulty: "standard",
      prompt: "Use the table. What goes in the box marked ?",
      diagram: heatWaysTable(true),
      answer: text("convection"),
      finalAnswer: "Convection",
      steps: [
        s(
          "The row says heat moves in liquids and gases by moving currents",
          "This describes one way of heat transfer.",
          "M1",
        ),
        s("Convection", "Boiling water in a sufuria is an example.", "A1"),
      ],
    }),
    vq({
      key: "st5-heat-5",
      difficulty: "standard",
      prompt:
        "Warm air rises above a jiko and cooler air moves in. Name the way of heat transfer.",
      answer: text("convection", "by convection", "convection currents"),
      finalAnswer: "Convection",
      steps: [
        s("Air is a gas", "Heat moves in gases by moving currents.", "M1"),
        s("Convection", "Warm air rises and cool air takes its place.", "A1"),
      ],
    }),
    vq({
      key: "st5-heat-6",
      difficulty: "advanced",
      prompt:
        "Why do houses have an opening near the roof for smoke and hot air to leave?",
      answer: mcq(
        [
          "Hot air is lighter and rises by convection",
          "Hot air is heavier and sinks",
          "Radiation pushes air down",
          "Conduction moves air upwards",
        ],
        0,
      ),
      finalAnswer: "Hot air is lighter and rises by convection",
      steps: [
        s("Heated air expands and becomes lighter", "Warm air rises.", "M1"),
        s(
          "This movement is convection",
          "The opening lets the warm air escape and fresh air come in.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Conductors and heating ice                                      */
/* ------------------------------------------------------------------ */

const conductors = makeConcept({
  slug: "g5-good-and-poor-conductors",
  title: "Good and poor conductors of heat",
  summary:
    "Sort materials into good and poor conductors and follow the temperature as ice is heated to boiling.",
  lesson: {
    objectives: [
      "Name good conductors and poor conductors of heat",
      "Explain why handles of cooking pans are made of wood or plastic",
      "Describe what happens to ice as it is heated until it boils",
    ],
    explanation: [
      "A good conductor of heat lets heat pass through easily. Metals such as iron, aluminium, copper and steel are good conductors. This is why sufurias and frying pans are made of metal: the heat from the jiko quickly passes to the food.",
      "A poor conductor of heat, also called an insulator, does not let heat pass easily. Wood, plastic, cloth and rubber are poor conductors. This is why the handles of sufurias are made of wood or plastic and why we use a piece of cloth to hold a hot pan. Air is also a poor conductor, so a woollen sweater traps warm air and keeps us warm.",
      "Now think about heating ice. Ice from a freezer is cold, below 0 degrees Celsius. As it is heated, its temperature rises until it reaches 0 degrees Celsius. Then the ice melts. During melting the temperature stays at 0 degrees Celsius until all the ice has become water.",
      "The water then warms up until it reaches 100 degrees Celsius, the boiling point. At this point the water boils and changes to steam. The temperature stays at 100 degrees Celsius while it boils. Heat is being used to change the state of the water, not to raise the temperature.",
    ],
    keyFacts: [
      {
        title: "Good conductors",
        statement:
          "Metals such as iron, aluminium and copper let heat pass easily.",
      },
      {
        title: "Poor conductors",
        statement:
          "Wood, plastic, cloth and rubber do not let heat pass easily.",
      },
      {
        title: "Ice and boiling",
        statement:
          "Ice melts at 0 degrees Celsius and water boils at 100 degrees Celsius; the temperature stays steady during melting and boiling.",
      },
    ],
    workedExample: {
      problem:
        "A sufuria has a metal body and a wooden handle. Why are they made of different materials?",
      diagram: conductorsTable,
      steps: [
        "Metal is a good conductor, so heat reaches the food quickly.",
        "Wood is a poor conductor, so the handle stays cool enough to hold.",
      ],
      answer:
        "The body is metal to carry heat to the food; the handle is wood so it does not get hot.",
    },
    commonMistakes: [
      "Thinking that all materials conduct heat equally well",
      "Thinking that the temperature keeps rising while ice melts; it stays at 0 degrees Celsius",
      "Thinking that a poor conductor is useless; it keeps heat in or out",
    ],
    realLifeLink:
      "Metal sufurias on a jiko cook food quickly, while wooden spoons and plastic handles keep our hands safe. A thermos flask keeps tea hot with poor conductors and a gap.",
    diagrams: [
      conductorsTable,
      sim(
        { kind: "heatingIce", minute: 6 },
        {
          caption: "Move the time to follow the ice from freezing to boiling.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Conductor",
      statement:
        "A good conductor lets heat pass through it easily; a poor conductor (insulator) does not.",
    },
    {
      kind: "definition",
      title: "Heating ice",
      statement:
        "Ice melts at 0 degrees Celsius and water boils at 100 degrees Celsius; the temperature is steady while the state changes.",
    },
  ],
  questions: [
    vq({
      key: "st5-cond-1",
      difficulty: "foundation",
      prompt: "Which of these is a good conductor of heat?",
      answer: mcq(["Wood", "Plastic", "Iron", "Rubber"], 2),
      finalAnswer: "Iron",
      steps: [s("Iron", "Metals are good conductors of heat.", "B1")],
    }),
    vq({
      key: "st5-cond-2",
      difficulty: "foundation",
      prompt: "Name one material that is a poor conductor of heat.",
      answer: text(
        "wood",
        "plastic",
        "cloth",
        "rubber",
        "air",
        "paper",
        "wool",
      ),
      finalAnswer: "Wood (or plastic, cloth or rubber)",
      steps: [
        s(
          "Wood, plastic, cloth or rubber",
          "These materials do not let heat pass easily.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-cond-3",
      difficulty: "standard",
      prompt:
        "Use the table. Why is the handle of a sufuria made of wood or plastic?",
      diagram: conductorsTable,
      answer: mcq(
        [
          "They are poor conductors, so the handle stays cool",
          "They are good conductors",
          "They are heavy",
          "They are shiny",
        ],
        0,
      ),
      finalAnswer: "They are poor conductors, so the handle stays cool",
      steps: [
        s(
          "Wood and plastic are in the poor conductors column",
          "Heat does not pass through them easily, so the handle stays cool.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-cond-4",
      difficulty: "standard",
      prompt:
        "Ice is heated steadily as shown. What is the temperature of the melting ice, in degrees Celsius?",
      diagram: iceQ(4),
      answer: num(0, "degrees Celsius", 0),
      finalAnswer: "0 degrees Celsius",
      steps: [
        s(
          "At minute 4 the ice is melting (between B and C)",
          "The graph is flat there.",
          "M1",
        ),
        s(
          "The temperature is 0 degrees Celsius",
          "Ice melts at 0 degrees Celsius.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-cond-5",
      difficulty: "standard",
      prompt:
        "Ice is heated steadily. At minute 10 the water is between 0 and 100 degrees Celsius, halfway through the warming part. What is its temperature, in degrees Celsius?",
      diagram: iceQ(10),
      answer: num(50, "degrees Celsius", 2),
      finalAnswer: "50 degrees Celsius",
      steps: [
        s(
          "Warming of water runs from minute 6 (0 degrees) to minute 14 (100 degrees)",
          "Minute 10 is halfway between 6 and 14.",
          "M1",
        ),
        s(
          "Halfway is 50 degrees Celsius",
          "The temperature rises steadily.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-cond-6",
      difficulty: "advanced",
      prompt:
        "At minute 16 the water is boiling although the heater is still on. Why does the temperature stay at 100 degrees Celsius?",
      diagram: iceQ(16),
      answer: mcq(
        [
          "The heat is used to change water into steam",
          "The heater has stopped working",
          "Steam is colder than water",
          "Water cannot get hotter than 50 degrees",
        ],
        0,
      ),
      finalAnswer: "The heat is used to change water into steam",
      steps: [
        s(
          "Boiling happens at 100 degrees Celsius",
          "The graph is flat during boiling.",
          "M1",
        ),
        s(
          "Heat goes into changing water into steam",
          "It does not raise the temperature further.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const forceAndEnergy5: StrandSeed = {
  slug: "force-and-energy",
  title: "Force and Energy",
  subStrands: [
    {
      slug: "floating-and-sinking",
      title: "Floating and Sinking",
      description:
        "Find out which objects float or sink, and how material, shape and salty water affect floating.",
      concepts: [floatSinkObjects, floatFactors],
    },
    {
      slug: "sound-energy",
      title: "Sound Energy",
      description:
        "Learn how sound is made and travels, how loudness and pitch differ, and how to make simple instruments.",
      concepts: [soundSources, loudnessPitch],
    },
    {
      slug: "heat-transfer",
      title: "Heat Transfer",
      description:
        "Learn how heat moves by conduction, convection and radiation, and which materials conduct heat well.",
      concepts: [heatWays, conductors],
    },
  ],
};
