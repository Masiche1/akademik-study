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

/* KICD Grade 4 Science and Technology, Strand: Force and Energy.
 * Sub-strands: force and its effects; light; heat. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/** Frozen shadow diagram; the shadow height readout is hidden in questions. */
const shadowQ = (distance: number) =>
  sim({ kind: "shadow", distance, hideResult: true }, { interactive: false });
/** Frozen ice-heating diagram; the readout is hidden in questions. */
const iceQ = (minute: number) =>
  sim({ kind: "heatingIce", minute, hideResult: true }, { interactive: false });

/* ================================================================== */
/* Sub-strand 1: Force and its effects                                 */
/* ================================================================== */

const forceEffectsTable = (missing: boolean) =>
  table(
    ["What happens", "Effect of force", "Example"],
    [
      [
        "A ball at rest starts to roll",
        "Moves an object",
        "Kicking a football",
      ],
      ["Clay changes into a pot", "Changes shape", "Moulding clay at school"],
      ["A bicycle goes faster", "Changes speed", "Pedalling harder"],
      [
        missing ? "?" : "A hockey ball turns after a hit",
        "Changes direction",
        "Hitting a ball with a stick",
      ],
    ],
    "Effects of force",
  );

const frictionTable = (missing: boolean) =>
  table(
    ["Surface", "Rough or smooth?", "Friction"],
    [
      ["Tarmac road", "Rough", "Large"],
      ["Wet soap on a tile", "Smooth", "Small"],
      ["Grass on a football pitch", "Rough", "Large"],
      ["Polished floor", "Smooth", missing ? "?" : "Small"],
    ],
    "Friction on different surfaces",
  );

const frictionUseNet = net(
  "Where friction helps or harms",
  [
    ["friction", "Friction between two surfaces", 0.5, 0, "hand"],
    ["good", "Helpful: grip", 0.12, 0.55, "check", "result"],
    ["bad", "Harmful: wears things out", 0.88, 0.55, "warning", "result"],
    ["ex1", "Shoes grip the ground", 0.12, 1, "human"],
    ["ex2", "Tyres wear thin", 0.88, 1, "car"],
  ],
  [
    ["friction", "good", "Useful"],
    ["friction", "bad", "Not useful"],
    ["good", "ex1"],
    ["bad", "ex2"],
  ],
  [
    [
      "Friction acts",
      "Whenever two surfaces rub against each other, friction pulls against the movement.",
      "hand",
    ],
    [
      "Helpful friction",
      "Friction lets shoes grip the ground and brakes stop a bicycle, so we do not slip.",
      "check",
    ],
    [
      "Harmful friction",
      "Friction wears out shoe soles and tyres and makes machines hot, so oil and grease are used to reduce it.",
      "warning",
    ],
  ],
  { aspect: 0.9, caption: "Friction can be useful or harmful." },
);

const pushPullConcept = makeConcept({
  slug: "g4-push-pull-and-effects-of-force",
  title: "Push, pull and the effects of force",
  summary:
    "Describe a force as a push or a pull and state its effects: moving, changing shape, speed and direction.",
  lesson: {
    objectives: [
      "Say that a force is a push or a pull",
      "Give everyday examples of pushes and pulls",
      "State that a force can change the shape, speed or direction of an object",
    ],
    explanation: [
      "A force is a push or a pull. We cannot see a force, but we can see what it does. When you open a door you push or pull it. When a herd boy drives cattle with a stick, he pushes. When you pull water from a well with a rope, you pull.",
      "A force can make a still object start to move. A footballer kicks a ball and it rolls. A force can also make a moving object stop, like a goalkeeper catching the ball.",
      "A force can change the shape of an object. Squeezing clay, pressing dough for chapati or stretching a rubber band all change shape. A force can change the speed of an object. Pedalling harder makes a bicycle go faster; braking makes it slower.",
      "A force can also change the direction of a moving object. A boda boda rider turns the handlebars to go left. A hockey player hits a moving ball to send it another way. We measure force in a unit called the newton (N).",
    ],
    keyFacts: [
      { title: "Force", statement: "A force is a push or a pull." },
      {
        title: "Effects",
        statement:
          "A force can move an object, stop it, change its shape, speed or direction.",
      },
      { title: "Unit", statement: "Force is measured in newtons (N)." },
    ],
    workedExample: {
      problem:
        "A mother kneads dough for chapati. Which effect of force is this?",
      diagram: forceEffectsTable(false),
      steps: [
        "Find what changes: the dough is flattened and stretched.",
        "A change in how the object looks is a change of shape.",
        "So the push of the hands changes the shape of the dough.",
      ],
      answer: "The force changes the shape of the dough.",
    },
    commonMistakes: [
      "Thinking a force is something you can see; we only see its effects",
      "Saying only moving things need a force; a force also stops or bends things",
      "Mixing up a push and a pull; a pull brings an object towards you",
    ],
    realLifeLink:
      "Pushing a wheelbarrow on a shamba, pulling a goat on a rope and kicking a ball at break time all use forces.",
    diagrams: [forceEffectsTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Force",
      statement:
        "A force is a push or a pull that can change how an object moves or looks.",
    },
  ],
  questions: [
    vq({
      key: "st4-force-1",
      difficulty: "foundation",
      prompt: "A force is a ...",
      answer: mcq(["Light and heat", "Push or pull", "Sound", "Shadow"], 1),
      finalAnswer: "Push or pull",
      steps: [
        s("A force is a push or a pull", "This is the meaning of force.", "B1"),
      ],
    }),
    vq({
      key: "st4-force-2",
      difficulty: "foundation",
      prompt: "Which action is a pull?",
      answer: mcq(
        [
          "Kicking a ball",
          "Pushing a door",
          "Drawing water from a well with a rope",
          "Pushing a wheelbarrow",
        ],
        2,
      ),
      finalAnswer: "Drawing water from a well with a rope",
      steps: [
        s(
          "The rope brings the bucket towards you",
          "Bringing something towards you is a pull.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-force-3",
      difficulty: "standard",
      prompt:
        "Squeezing a piece of clay changes it. Which effect of force is this? Write one word.",
      answer: text("shape", "its shape", "change of shape", "changes shape"),
      finalAnswer: "Shape",
      steps: [
        s(
          "The clay looks different after squeezing",
          "The force changes the shape of the clay.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-force-4",
      difficulty: "standard",
      prompt:
        "Use the table. Fill the box marked ?. Which effect of force makes a bicycle go faster?",
      diagram: forceEffectsTable(true),
      answer: mcq(
        ["Changes speed", "Changes shape", "Changes colour", "Changes size"],
        0,
      ),
      finalAnswer: "Changes speed",
      steps: [
        s(
          "Pedalling harder makes the bicycle go faster",
          "That is a change of speed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-force-5",
      difficulty: "standard",
      prompt:
        "A rubber band is pulled with a force of 2 N and then another 3 N pull is added in the same direction. What is the total pulling force in newtons?",
      answer: num(5, "N"),
      finalAnswer: "5 N",
      steps: [
        s("$2 + 3$", "Forces in the same direction add up.", "M1"),
        s("$= 5$ N", "Add the two forces.", "A1"),
      ],
    }),
    vq({
      key: "st4-force-6",
      difficulty: "advanced",
      prompt:
        "A rolling ball is hit by a hockey stick and moves off to the left instead of straight on. Which effect of force happened?",
      answer: mcq(
        [
          "The shape of the ball changed",
          "The direction of the ball changed",
          "The ball became lighter",
          "The ball stopped being a ball",
        ],
        1,
      ),
      finalAnswer: "The direction of the ball changed",
      steps: [
        s("The ball was moving straight", "We note the first movement.", "M1"),
        s(
          "It now moves to the left",
          "A new path means a change of direction.",
          "A1",
        ),
      ],
    }),
  ],
});

const frictionConcept = makeConcept({
  slug: "g4-friction-basics",
  title: "Friction",
  summary:
    "Explain that friction is a force between rubbing surfaces and tell when it is useful or harmful.",
  lesson: {
    objectives: [
      "Say what friction is",
      "Compare friction on rough and smooth surfaces",
      "Give examples where friction is helpful and where it is harmful",
    ],
    explanation: [
      "Friction is a force that acts when two surfaces rub against each other. It works against movement and makes moving objects slow down. If you push a box along the floor and stop pushing, friction soon makes it stop.",
      "Rough surfaces have a lot of friction. A dirt road, a tarmac road and grass give large friction. Smooth surfaces have little friction. A wet floor, ice or a polished table gives small friction, so things slide easily.",
      "Friction is helpful. It lets our shoes grip the ground so we can walk without slipping. It lets bicycle brakes stop the wheels. It helps us hold a pencil. Farmers use tyres with deep patterns to grip muddy roads.",
      "Friction can also be harmful. It wears out shoe soles, tyres and machine parts, and it makes them hot. We reduce friction with oil, grease or water. A wet banana peel or soapy floor is dangerous because friction is very small.",
    ],
    keyFacts: [
      {
        title: "Friction",
        statement:
          "Friction is a force between two rubbing surfaces that opposes movement.",
      },
      {
        title: "Rough and smooth",
        statement:
          "Rough surfaces give more friction; smooth surfaces give less.",
      },
      {
        title: "Reducing friction",
        statement: "Oil and grease reduce friction between moving parts.",
      },
    ],
    workedExample: {
      problem: "A box slides further on a polished floor than on a mat. Why?",
      diagram: frictionTable(false),
      steps: [
        "The polished floor is smooth.",
        "Smooth surfaces have small friction.",
        "With less friction, the box slows down less and goes further.",
      ],
      answer: "A polished floor is smooth, so friction is small.",
    },
    commonMistakes: [
      "Thinking friction only happens on rough ground; any rubbing surfaces have some friction",
      "Thinking friction is always bad; it also lets us walk and brake",
      "Saying oil increases friction; oil reduces it",
    ],
    realLifeLink:
      "Mechanics at a jua kali garage use grease on moving parts, and boda boda riders need good tyres and brakes for grip on wet roads.",
    diagrams: [frictionTable(false), frictionUseNet],
  },
  principles: [
    {
      kind: "definition",
      title: "Friction",
      statement:
        "Friction is the force that opposes movement between two surfaces in contact.",
    },
  ],
  questions: [
    vq({
      key: "st4-friction-1",
      difficulty: "foundation",
      prompt: "Which surface gives the MOST friction?",
      answer: mcq(
        ["Ice", "Wet soapy floor", "Rough ground", "Polished table"],
        2,
      ),
      finalAnswer: "Rough ground",
      steps: [
        s(
          "Rough surfaces have large friction",
          "The other surfaces are smooth.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-friction-2",
      difficulty: "foundation",
      prompt: "What do we put on moving machine parts to reduce friction?",
      answer: text("oil", "grease", "oil or grease", "lubricant"),
      finalAnswer: "Oil or grease",
      steps: [
        s(
          "Oil or grease",
          "They make surfaces slippery so friction is smaller.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-friction-3",
      difficulty: "standard",
      prompt:
        "Use the table. What goes in the box marked ? for a polished floor?",
      diagram: frictionTable(true),
      answer: mcq(["Large", "Small", "None at all", "Very hot"], 1),
      finalAnswer: "Small",
      steps: [
        s(
          "A polished floor is smooth",
          "Smooth surfaces give small friction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-friction-4",
      difficulty: "standard",
      prompt:
        "A learner pushes a box 4 m on a mat and 9 m on a polished floor with the same push. How many metres further did it go on the polished floor?",
      answer: num(5, "m"),
      finalAnswer: "5 m",
      steps: [
        s("$9 - 4$", "Subtract the shorter distance from the longer.", "M1"),
        s("$= 5$ m", "The difference.", "A1"),
      ],
    }),
    vq({
      key: "st4-friction-5",
      difficulty: "standard",
      prompt: "Which is an example of friction being useful?",
      answer: mcq(
        [
          "Shoe soles wearing thin",
          "Brakes stopping a bicycle",
          "A machine getting hot",
          "A tyre becoming bald",
        ],
        1,
      ),
      finalAnswer: "Brakes stopping a bicycle",
      steps: [
        s(
          "Brakes use friction to slow the wheel",
          "The other choices show harm from friction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-friction-6",
      difficulty: "advanced",
      prompt:
        "Why do farmers fit tractors with tyres that have deep patterns when working on muddy fields? Give a reason.",
      answer: text(
        "to increase friction",
        "to increase grip",
        "more friction",
        "for grip",
        "to grip the ground",
        "increase friction",
      ),
      finalAnswer: "To increase friction (grip) so the tyres do not slip",
      steps: [
        s("Mud is slippery with small friction", "Tyres could slip.", "M1"),
        s(
          "Deep patterns increase grip",
          "More friction lets the tractor move forward.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 2: Light                                                 */
/* ================================================================== */

const lightSourcesTable = (missing: boolean) =>
  table(
    ["Source of light", "Natural or artificial?"],
    [
      ["Sun", "Natural"],
      ["Stars", "Natural"],
      ["Firefly", "Natural"],
      ["Electric bulb", missing ? "?" : "Artificial"],
      ["Paraffin lamp (koroga)", "Artificial"],
      ["Torch", "Artificial"],
    ],
    "Sources of light",
  );

const materialsTable = (missing: boolean) =>
  table(
    ["Material", "Light passes through?", "Type"],
    [
      ["Clear glass window", "All of it", "Transparent"],
      ["Tracing paper", "Some of it", "Translucent"],
      ["Wooden door", "None", missing ? "?" : "Opaque"],
      ["Frosted bathroom glass", "Some of it", "Translucent"],
      ["Metal sheet (mabati)", "None", "Opaque"],
    ],
    "Transparent, translucent and opaque materials",
  );

const lightSourceConcept = makeConcept({
  slug: "g4-sources-of-light-and-straight-lines",
  title: "Sources of light and how light travels",
  summary:
    "Name natural and artificial sources of light and show that light travels in straight lines.",
  lesson: {
    objectives: [
      "Name sources of light",
      "Group sources of light as natural or artificial",
      "Show that light travels in straight lines",
    ],
    explanation: [
      "A source of light is an object that gives out its own light. We see things because light from them enters our eyes. The Sun is our biggest source of light. We cannot see in a completely dark room.",
      "Natural sources of light are found in nature. They include the Sun, the stars, lightning and fireflies. Artificial sources of light are made by people. They include electric bulbs, torches, candles, paraffin lamps and solar lamps. The Moon is not a source. It only reflects light from the Sun.",
      "Light travels in straight lines. You can show this with three cards that each have a hole in the middle. Place them in a line and shine a torch through the first hole. You see the light on the last card only when all holes are in a straight line. If you move one card, the light is blocked.",
      "This is why we see sunbeams as straight rays through the gaps of a grass-thatched roof or through morning mist. It also explains why you cannot see around a corner.",
    ],
    keyFacts: [
      {
        title: "Natural sources",
        statement:
          "The Sun, stars, lightning and fireflies give natural light.",
      },
      {
        title: "Artificial sources",
        statement: "Bulbs, torches, candles and lamps are made by people.",
      },
      {
        title: "Straight lines",
        statement: "Light travels in straight lines.",
      },
    ],
    workedExample: {
      problem: "Is a paraffin lamp a natural or an artificial source of light?",
      diagram: lightSourcesTable(false),
      steps: [
        "A paraffin lamp gives out its own light, so it is a source.",
        "It was made by people.",
        "Things made by people are artificial.",
      ],
      answer: "An artificial source of light.",
    },
    commonMistakes: [
      "Saying the Moon is a source of light; it only reflects sunlight",
      "Thinking light bends round corners; it travels in straight lines",
      "Mixing up natural and artificial; natural sources are not made by people",
    ],
    realLifeLink:
      "A solar lamp used for homework, the Sun that dries clothes and the fireflies in the evening are all sources of light.",
    diagrams: [lightSourcesTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Source of light",
      statement: "A source of light is an object that gives out its own light.",
    },
  ],
  questions: [
    vq({
      key: "st4-light-1",
      difficulty: "foundation",
      prompt: "Which of these is a natural source of light?",
      answer: mcq(["Torch", "Candle", "Sun", "Electric bulb"], 2),
      finalAnswer: "Sun",
      steps: [
        s(
          "The Sun",
          "It is found in nature; the others are made by people.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-light-2",
      difficulty: "foundation",
      prompt: "Light travels in ... lines.",
      answer: text("straight", "straight lines", "straight line"),
      finalAnswer: "Straight",
      steps: [
        s(
          "Light travels in straight lines",
          "This is a basic fact about light.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-light-3",
      difficulty: "standard",
      prompt:
        "Use the table. Fill the box marked ?. Is an electric bulb natural or artificial?",
      diagram: lightSourcesTable(true),
      answer: mcq(["Natural", "Artificial", "Neither", "Both"], 1),
      finalAnswer: "Artificial",
      steps: [s("A bulb is made by people", "So it is artificial.", "B1")],
    }),
    vq({
      key: "st4-light-4",
      difficulty: "standard",
      prompt:
        "Use the table. How many of the sources of light listed are natural?",
      diagram: lightSourcesTable(false),
      answer: num(3),
      finalAnswer: "3",
      steps: [
        s(
          "Sun, stars and firefly are natural",
          "Count the rows marked Natural.",
          "M1",
        ),
        s("$= 3$", "Total.", "A1"),
      ],
    }),
    vq({
      key: "st4-light-5",
      difficulty: "standard",
      prompt:
        "Three cards with holes are placed in a line and a torch shines through. The light does not reach the last card when the middle card is moved. What does this show?",
      answer: mcq(
        [
          "Light travels in straight lines",
          "Light is a liquid",
          "Light is heavy",
          "Light makes sound",
        ],
        0,
      ),
      finalAnswer: "Light travels in straight lines",
      steps: [
        s(
          "Light reaches the end only if the holes are in line",
          "Moving a card breaks the straight line.",
          "M1",
        ),
        s("So light travels in straight lines", "The conclusion.", "A1"),
      ],
    }),
    vq({
      key: "st4-light-6",
      difficulty: "advanced",
      prompt:
        "A learner says the Moon is a source of light. Is she right? Give a reason.",
      answer: mcq(
        [
          "Yes, it makes its own light",
          "No, it only reflects light from the Sun",
          "Yes, because it is bright",
          "No, because it is far",
        ],
        1,
      ),
      finalAnswer: "No, it only reflects light from the Sun",
      steps: [
        s(
          "A source gives out its own light",
          "That is the meaning of a source.",
          "M1",
        ),
        s("The Moon reflects sunlight", "So it is not a source.", "A1"),
      ],
    }),
  ],
});

const shadowConcept = makeConcept({
  slug: "g4-materials-and-shadows",
  title: "Transparent, translucent and opaque materials and shadows",
  summary:
    "Sort materials by how much light they let through and explain how shadows form and change size.",
  lesson: {
    objectives: [
      "Group materials as transparent, translucent or opaque",
      "Explain how a shadow is formed",
      "Describe how the distance from the light source changes the size of a shadow",
    ],
    explanation: [
      "Materials let different amounts of light pass through them. Transparent materials let almost all light through, so we see clearly through them. Clear glass, clean water and a clear polythene bag are transparent.",
      "Translucent materials let some light through but we cannot see clearly through them. Tracing paper, frosted glass and a thin white cloth are translucent. Opaque materials let no light through. Wood, metal, stone and a thick book are opaque.",
      "A shadow is a dark area formed when an opaque object blocks light. Light travels in straight lines, so it cannot bend round the object. The space behind the object is dark. A shadow forms only when there is a light source, an opaque object and a screen such as a wall or the ground.",
      "The size of a shadow changes. Use the simulation below. When the object is moved closer to the torch, the shadow gets bigger. When it is moved away from the torch, the shadow gets smaller. Your own shadow is long in the early morning and short at midday for this reason.",
    ],
    keyFacts: [
      {
        title: "Three types",
        statement:
          "Transparent lets all light through, translucent lets some, opaque lets none.",
      },
      {
        title: "Shadow",
        statement: "A shadow forms when an opaque object blocks light.",
      },
      {
        title: "Shadow size",
        statement:
          "The closer the object is to the light, the bigger the shadow.",
      },
    ],
    workedExample: {
      problem: "Which type of material is a wooden door?",
      diagram: materialsTable(false),
      steps: [
        "Can you see through a wooden door? No.",
        "No light passes through it.",
        "A material that lets no light through is opaque.",
      ],
      answer: "Opaque.",
    },
    commonMistakes: [
      "Saying a shadow is a reflection; a shadow is a dark area where light is blocked",
      "Mixing translucent and transparent; you can see clearly through transparent materials only",
      "Thinking a shadow gets smaller when the object is closer to the light; it gets bigger",
    ],
    realLifeLink:
      "Trees give a dark shadow on the school field, frosted glass in bathrooms lets light in but hides you, and your shadow is long in the morning.",
    diagrams: [
      materialsTable(false),
      sim(
        { kind: "shadow", distance: 20 },
        {
          caption:
            "Move the object towards or away from the torch and watch the shadow.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Opaque",
      statement: "An opaque material does not let any light pass through it.",
    },
    {
      kind: "definition",
      title: "Shadow",
      statement:
        "A shadow is a dark area formed behind an opaque object that blocks light.",
    },
  ],
  questions: [
    vq({
      key: "st4-shadow-1",
      difficulty: "foundation",
      prompt: "Which material is transparent?",
      answer: mcq(["Wood", "Clear glass", "Metal sheet", "Stone"], 1),
      finalAnswer: "Clear glass",
      steps: [s("Clear glass", "We can see clearly through it.", "B1")],
    }),
    vq({
      key: "st4-shadow-2",
      difficulty: "foundation",
      prompt: "A material that lets NO light pass through it is called ...",
      answer: text("opaque", "an opaque material", "opaque material"),
      finalAnswer: "Opaque",
      steps: [s("Opaque", "No light passes through opaque materials.", "B1")],
    }),
    vq({
      key: "st4-shadow-3",
      difficulty: "standard",
      prompt:
        "Use the table. Tracing paper is placed on a window. What type of material is it?",
      diagram: materialsTable(false),
      answer: mcq(["Transparent", "Translucent", "Opaque", "Natural"], 1),
      finalAnswer: "Translucent",
      steps: [
        s(
          "Tracing paper lets some light through",
          "That is translucent.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-shadow-4",
      difficulty: "standard",
      prompt:
        "The picture shows an object 15 cm from the torch. It is moved to 40 cm from the torch. What happens to the shadow?",
      diagram: shadowQ(15),
      answer: mcq(
        [
          "It gets bigger",
          "It gets smaller",
          "It stays the same",
          "It disappears",
        ],
        1,
      ),
      finalAnswer: "It gets smaller",
      steps: [
        s(
          "The object moves away from the torch",
          "Further from the light.",
          "M1",
        ),
        s(
          "The shadow gets smaller",
          "Shadows shrink as the object moves away.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-shadow-5",
      difficulty: "standard",
      prompt: "Use the table. How many of the materials listed are opaque?",
      diagram: materialsTable(false),
      answer: num(2),
      finalAnswer: "2",
      steps: [
        s("Wooden door and metal sheet", "Count the rows marked Opaque.", "M1"),
        s("$= 2$", "Total.", "A1"),
      ],
    }),
    vq({
      key: "st4-shadow-6",
      difficulty: "advanced",
      prompt:
        "The picture shows an object 45 cm from the torch. To make the shadow bigger, in which direction should the object be moved?",
      diagram: shadowQ(45),
      answer: mcq(
        [
          "Further from the torch",
          "Closer to the torch",
          "Up to the ceiling",
          "Nowhere; shadow size never changes",
        ],
        1,
      ),
      finalAnswer: "Closer to the torch",
      steps: [
        s(
          "Closer to the light means a bigger shadow",
          "Shadow size depends on distance from the light.",
          "M1",
        ),
        s(
          "Move the object towards the torch",
          "This increases the size.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 3: Heat                                                  */
/* ================================================================== */

const heatSourcesTable = (missing: boolean) =>
  table(
    ["Source of heat", "Use at home"],
    [
      ["Sun", "Drying clothes and grain"],
      ["Charcoal jiko", "Cooking ugali"],
      ["Firewood", "Cooking and warming"],
      ["Electric iron box", missing ? "?" : "Pressing clothes"],
      ["Gas cooker", "Boiling water"],
    ],
    "Sources of heat and their uses",
  );

const conductorTable = (missing: boolean) =>
  table(
    ["Material", "Good or poor conductor?"],
    [
      ["Metal spoon", "Good conductor"],
      ["Aluminium sufuria", "Good conductor"],
      ["Wooden spoon", "Poor conductor"],
      ["Plastic handle", missing ? "?" : "Poor conductor"],
      ["Cloth", "Poor conductor"],
    ],
    "Conductors of heat",
  );

const heatSafetyNet = net(
  "Handling a hot sufuria safely",
  [
    ["hot", "Hot sufuria on the jiko", 0.5, 0, "flame"],
    ["ask", "Is the handle hot?", 0.5, 0.5, "thermometer", "decision"],
    ["cloth", "Use a dry cloth or kitchen gloves", 0.15, 1, "shield", "result"],
    ["touch", "Do not touch with bare hands", 0.85, 1, "warning", "result"],
  ],
  [
    ["hot", "ask"],
    ["ask", "cloth", "Yes, or not sure"],
    ["ask", "touch", "Never"],
  ],
  [
    [
      "Take care",
      "A pot on a jiko is hot and can burn you in seconds, so always stop and think first.",
      "flame",
    ],
    [
      "Protect your hands",
      "Use a dry cloth or kitchen gloves to hold the pot. A wet cloth lets heat pass through quickly and may burn you.",
      "shield",
    ],
    [
      "Never use bare hands",
      "Never touch hot things with bare hands, and keep small children away from the fire.",
      "warning",
    ],
  ],
  { aspect: 0.85, caption: "Always protect your hands from hot objects." },
);

const heatSourcesConcept = makeConcept({
  slug: "g4-sources-uses-and-safety-of-heat",
  title: "Sources and uses of heat and safety with heat",
  summary:
    "Name sources of heat, say how heat is used at home and in industry, and describe how to stay safe.",
  lesson: {
    objectives: [
      "Name natural and artificial sources of heat",
      "Give uses of heat at home and in the community",
      "Follow safety rules when using heat",
    ],
    explanation: [
      "Heat is a form of energy that makes things warm or hot. The Sun is our main natural source of heat. Other sources are fire from burning wood, charcoal and gas, hot springs such as those at Lake Bogoria, and electricity used in a kettle or iron box. Rubbing your hands together also makes heat by friction.",
      "We use heat in many ways. At home we use heat to cook ugali and sukuma wiki, boil water, warm rooms and iron clothes. Farmers use the Sun to dry maize, fish and coffee. Heat is used in factories to melt metals and to dry tea leaves.",
      "Heat can be dangerous. Hot water, hot food and fire can burn skin. Rules for staying safe: use a cloth to hold hot sufurias, keep matches and paraffin away from children, never play near a fire, switch off the iron box after use, and cool a burn under running water.",
      "Never leave a jiko burning in a closed room. It can make a poisonous gas. If clothes catch fire, stop, drop to the ground and roll. Always tell an adult when there is a fire.",
    ],
    keyFacts: [
      {
        title: "Heat",
        statement: "Heat is a form of energy that makes things hot.",
      },
      {
        title: "Sources",
        statement: "The Sun, fire, electricity and hot springs give heat.",
      },
      {
        title: "Safety",
        statement:
          "Use a dry cloth for hot things and keep children away from fire.",
      },
    ],
    workedExample: {
      problem: "Name one use of heat from the Sun on a Kenyan farm.",
      diagram: heatSourcesTable(false),
      steps: [
        "The Sun is a natural source of heat.",
        "Farmers need to remove water from foods to keep them.",
        "Heat from the Sun dries maize, coffee and fish.",
      ],
      answer: "Drying maize (or coffee, or fish).",
    },
    commonMistakes: [
      "Saying only fire gives heat; the Sun and electricity do too",
      "Holding a hot sufuria with a wet cloth; it can burn you",
      "Thinking that heat and light are the same; a fire gives both",
    ],
    realLifeLink:
      "A charcoal jiko cooks the family meal, the Sun dries maize on the roof, and a kettle boils water for tea.",
    diagrams: [heatSourcesTable(false), heatSafetyNet],
  },
  principles: [
    {
      kind: "definition",
      title: "Heat",
      statement: "Heat is a form of energy that makes things warm or hot.",
    },
  ],
  questions: [
    vq({
      key: "st4-heat-1",
      difficulty: "foundation",
      prompt: "What is the main natural source of heat on Earth?",
      answer: text("sun", "the sun"),
      finalAnswer: "The Sun",
      steps: [s("The Sun", "It warms the Earth every day.", "B1")],
    }),
    vq({
      key: "st4-heat-2",
      difficulty: "foundation",
      prompt: "Which is a safe way to hold a hot sufuria?",
      answer: mcq(
        [
          "With bare hands",
          "With a dry cloth",
          "With wet hands",
          "By the hot sides",
        ],
        1,
      ),
      finalAnswer: "With a dry cloth",
      steps: [
        s(
          "A dry cloth protects the hands",
          "It stops heat reaching the skin.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-heat-3",
      difficulty: "standard",
      prompt:
        "Use the table. What goes in the box marked ? for the electric iron box?",
      diagram: heatSourcesTable(true),
      answer: mcq(
        [
          "Pressing clothes",
          "Keeping food cold",
          "Making light",
          "Making sound",
        ],
        0,
      ),
      finalAnswer: "Pressing clothes",
      steps: [
        s("An iron box is hot", "It is used to press clothes flat.", "B1"),
      ],
    }),
    vq({
      key: "st4-heat-4",
      difficulty: "standard",
      prompt:
        "A family dries maize in the Sun for 3 days in the morning and 3 days more in the afternoon, each time for 4 hours. How many hours of drying is that in total?",
      answer: num(24, "hours"),
      finalAnswer: "24 hours",
      steps: [
        s(
          "$(3 + 3) \\times 4$",
          "Total number of drying sessions times hours each.",
          "M1",
        ),
        s("$= 24$", "Work out the total.", "A1"),
      ],
    }),
    vq({
      key: "st4-heat-5",
      difficulty: "standard",
      prompt: "Which is NOT a source of heat?",
      answer: mcq(
        ["Charcoal jiko", "Sun", "Gas cooker", "Cold water in a jug"],
        3,
      ),
      finalAnswer: "Cold water in a jug",
      steps: [
        s("Cold water does not give out heat", "The others make heat.", "B1"),
      ],
    }),
    vq({
      key: "st4-heat-6",
      difficulty: "advanced",
      prompt:
        "A child gets a small burn from hot water. What should you do first?",
      answer: mcq(
        [
          "Rub it with salt",
          "Put it under cool running water",
          "Cover it with a hot cloth",
          "Ignore it",
        ],
        1,
      ),
      finalAnswer: "Put it under cool running water",
      steps: [
        s(
          "Cool the burn quickly",
          "Cool water takes the heat away from the skin.",
          "M1",
        ),
        s("Tell an adult", "Serious burns need a nurse.", "A1"),
      ],
    }),
  ],
});

const conductorConcept = makeConcept({
  slug: "g4-conductors-of-heat-and-melting",
  title: "Good and poor conductors of heat and melting",
  summary:
    "Tell good from poor conductors of heat and describe how ice melts when heated.",
  lesson: {
    objectives: [
      "Say that heat moves through some materials better than others",
      "Name good and poor conductors of heat",
      "Describe how ice melts when it is heated",
    ],
    explanation: [
      "Heat moves from a hot place to a cold place. A material that lets heat pass through it easily is a good conductor of heat. Metals such as iron, aluminium and copper are good conductors. This is why a metal spoon left in hot tea soon becomes hot at the other end.",
      "A material that does not let heat pass through easily is a poor conductor of heat (an insulator). Wood, plastic, cloth and air are poor conductors. Sufuria handles are made of wood or plastic so that our hands do not get burned. A woollen sweater keeps the body warm because wool is a poor conductor.",
      "Heat can also change the state of matter. Ice is solid water. When ice is heated, it melts and becomes liquid water. Melting happens at 0 degrees Celsius. During melting the temperature stays at 0 degrees Celsius until all the ice has melted. Then the water warms up.",
      "Use the heating simulation below to follow the ice as heat is added. A thermometer measures how hot or cold something is. Temperature is measured in degrees Celsius (°C). Cooking pots are metal because metals are good conductors, but the handles are wood or plastic because they are poor conductors.",
    ],
    keyFacts: [
      {
        title: "Good conductors",
        statement: "Metals such as iron and aluminium let heat pass easily.",
      },
      {
        title: "Poor conductors",
        statement: "Wood, plastic, cloth and air do not let heat pass easily.",
      },
      { title: "Melting", statement: "Ice melts at 0 °C when it is heated." },
    ],
    workedExample: {
      problem:
        "Why is a sufuria made of metal, but its handle made of plastic?",
      diagram: conductorTable(false),
      steps: [
        "Metal is a good conductor, so it passes heat to the food quickly.",
        "Plastic is a poor conductor, so the handle stays cooler.",
        "This keeps our hands safe from burns.",
      ],
      answer: "Metal passes heat to the food; the plastic handle stays cool.",
    },
    commonMistakes: [
      "Saying all metals are poor conductors; metals are good conductors",
      "Thinking that ice gets warmer than 0 °C while it is melting; it stays at 0 °C",
      "Confusing heat with temperature; temperature is how hot something is, measured in °C",
    ],
    realLifeLink:
      "Aluminium sufurias, wooden cooking sticks (mwiko) and plastic handles show good and poor conductors in a Kenyan kitchen.",
    diagrams: [
      conductorTable(false),
      img(
        IMG.heatTransfer,
        "Heat moving from a hot object to a cold object",
        "Heat moves from a hot place to a cold place.",
      ),
      sim(
        { kind: "heatingIce", minute: 3 },
        {
          caption: "Move the time and watch the ice melt at 0 degrees Celsius.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Conductor of heat",
      statement:
        "A good conductor of heat lets heat pass through it easily; a poor conductor does not.",
    },
  ],
  questions: [
    vq({
      key: "st4-conduct-1",
      difficulty: "foundation",
      prompt: "Which material is a good conductor of heat?",
      answer: mcq(["Wood", "Plastic", "Aluminium", "Cloth"], 2),
      finalAnswer: "Aluminium",
      steps: [
        s("Aluminium is a metal", "Metals are good conductors of heat.", "B1"),
      ],
    }),
    vq({
      key: "st4-conduct-2",
      difficulty: "foundation",
      prompt: "At what temperature in degrees Celsius does ice melt?",
      answer: num(0, "°C"),
      finalAnswer: "0 °C",
      steps: [
        s("Ice melts at 0 °C", "This is the melting point of ice.", "B1"),
      ],
    }),
    vq({
      key: "st4-conduct-3",
      difficulty: "standard",
      prompt:
        "Use the table. What goes in the box marked ? for a plastic handle?",
      diagram: conductorTable(true),
      answer: mcq(
        ["Good conductor", "Poor conductor", "Natural source", "Opaque"],
        1,
      ),
      finalAnswer: "Poor conductor",
      steps: [
        s(
          "Plastic does not pass heat easily",
          "So it is a poor conductor.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-conduct-4",
      difficulty: "standard",
      prompt:
        "The picture shows ice being heated. Is the ice melting, still solid below 0 °C, or hot water at 100 °C at this minute? Choose the best answer.",
      diagram: iceQ(4),
      answer: mcq(
        [
          "Still solid ice below 0 °C",
          "Melting at 0 °C",
          "Water at 100 °C",
          "Boiling at 100 °C",
        ],
        1,
      ),
      finalAnswer: "Melting at 0 °C",
      steps: [
        s(
          "Ice melts between 2 and 6 minutes",
          "Minute 4 is in this time.",
          "M1",
        ),
        s("The temperature stays at 0 °C", "The ice is melting.", "A1"),
      ],
    }),
    vq({
      key: "st4-conduct-5",
      difficulty: "standard",
      prompt:
        "Ice starts to melt at minute 2 and finishes melting at minute 6. For how many minutes does the ice melt?",
      answer: num(4, "minutes"),
      finalAnswer: "4 minutes",
      steps: [
        s("$6 - 2$", "Subtract the start time from the end time.", "M1"),
        s("$= 4$ minutes", "Work out the time.", "A1"),
      ],
    }),
    vq({
      key: "st4-conduct-6",
      difficulty: "advanced",
      prompt:
        "A mother cooks ugali in an aluminium sufuria. Why is the handle made of wood or plastic and not aluminium?",
      answer: mcq(
        [
          "Aluminium is too heavy",
          "Wood and plastic are poor conductors, so the handle stays cool",
          "Aluminium cannot be heated",
          "Plastic gives out heat",
        ],
        1,
      ),
      finalAnswer:
        "Wood and plastic are poor conductors, so the handle stays cool",
      steps: [
        s(
          "Aluminium passes heat quickly",
          "A metal handle would get hot.",
          "M1",
        ),
        s(
          "Poor conductors keep the handle cool",
          "So hands are not burned.",
          "A1",
        ),
      ],
    }),
  ],
});

export const forceAndEnergy4: StrandSeed = {
  slug: "force-and-energy",
  title: "Force and Energy",
  subStrands: [
    {
      slug: "force-and-its-effects",
      title: "Force and its effects",
      description: "Pushes and pulls, the effects of force, and friction.",
      concepts: [pushPullConcept, frictionConcept],
    },
    {
      slug: "light",
      title: "Light",
      description:
        "Sources of light, how light travels, kinds of materials and shadows.",
      concepts: [lightSourceConcept, shadowConcept],
    },
    {
      slug: "heat",
      title: "Heat",
      description:
        "Sources, uses and safety of heat, conductors of heat and melting.",
      concepts: [heatSourcesConcept, conductorConcept],
    },
  ],
};
