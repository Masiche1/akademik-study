import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Grade 6 Science and Technology, Strand: Force and Energy.
 * Sub-strands: light; levers as simple machines; slopes as simple machines. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});
const num = (value: number, unit?: string) => ({
  type: "numeric" as const,
  value,
  ...(unit ? { unit } : {}),
});
const txt = (accepted: string[]) => ({ type: "text" as const, accepted });

/* ------------------------------------------------------------------ */
/* Light: shared diagrams                                             */
/* ------------------------------------------------------------------ */

const periscopeFlow = (missing: boolean) =>
  flow(
    "Making a periscope",
    [
      [
        "Collect materials",
        "Get a long cardboard box or an empty juice carton, two small plane mirrors, scissors and sticky tape.",
        "box",
      ],
      [
        "Cut two windows",
        "Cut one window near the top on the front. Cut another near the bottom on the opposite side.",
        "ruler",
      ],
      missing
        ? ["?"]
        : [
            "Fix mirrors at 45 degrees",
            "Stick one mirror behind each window, facing each other and tilted at 45 degrees, so light turns a corner.",
            "search",
          ],
      [
        "Seal and test",
        "Close the box with tape. Look into the bottom window to see over a wall or a fence.",
        "eye",
      ],
    ],
    { caption: "A periscope lets you see over or around obstacles." },
  );

const rainbowFlow = (missing: boolean) =>
  flow(
    "How a rainbow forms",
    [
      [
        "Sunlight meets a raindrop",
        "White sunlight, made of seven colours, shines on a tiny drop of rain in the air.",
        "sun",
      ],
      [
        "Light bends on entering",
        "The light slows down as it enters water, so it bends. This is refraction.",
        "droplet",
      ],
      missing
        ? ["?"]
        : [
            "Colours spread out",
            "Each colour bends by a different amount, so the white light splits into its colours. This is dispersion.",
            "bubbles",
          ],
      [
        "Light reflects inside",
        "The coloured light bounces off the back of the raindrop.",
        "search",
      ],
      [
        "Light bends again on leaving",
        "The colours bend once more as they leave the drop and spread out further.",
        "rain",
      ],
      [
        "We see a rainbow",
        "Millions of drops send colours to your eyes. You see red on the outside and violet on the inside.",
        "eye",
      ],
    ],
    { caption: "The sun must be behind you and the rain in front of you." },
  );

const colourTable = (missing: boolean) =>
  table(
    ["Position from outside", "Colour"],
    [
      ["1", "Red"],
      ["2", "Orange"],
      ["3", "Yellow"],
      ["4", "Green"],
      ["5", missing ? "?" : "Blue"],
      ["6", "Indigo"],
      ["7", "Violet"],
    ],
    "Colours of the rainbow",
  );

/* ------------------------------------------------------------------ */
/* 1. Reflection and the periscope                                    */
/* ------------------------------------------------------------------ */

const reflection = makeConcept({
  slug: "g6-reflection-and-periscope",
  title: "Reflection and the periscope",
  summary:
    "Describe how light is reflected by plane mirrors, state the law of reflection and make a periscope.",
  lesson: {
    objectives: [
      "Explain that light travels in straight lines and forms shadows",
      "Describe reflection of light on a plane mirror",
      "State that the angle of incidence equals the angle of reflection",
      "Make a periscope and explain how it works",
    ],
    explanation: [
      "Light comes from sources such as the sun, a torch and a jiko fire. Light travels in straight lines. When an object blocks the light, a dark shadow forms behind it. A shadow is bigger when the object is closer to the torch and smaller when it is further away.",
      "When light hits a smooth, shiny surface it bounces back. This bouncing back of light is called reflection. A plane mirror is a flat mirror, like the one in a bathroom. It reflects light so well that you see an image of yourself. Still water in a pond or in Lake Victoria on a calm morning can also act as a mirror.",
      "The ray of light that hits the mirror is the incident ray. The ray that bounces off is the reflected ray. The angle of incidence is equal to the angle of reflection. In a plane mirror, the image is the same size as you, it is upside right but left and right are swapped, and it seems to be as far behind the mirror as you are in front of it.",
      "A periscope uses two plane mirrors to see over a wall or around a corner. Light from the object hits the top mirror and is reflected down the tube. It then hits the bottom mirror and is reflected into your eye. Each mirror is fixed at 45 degrees. Submarines use periscopes to see above the water, and you can make one at school from a carton.",
    ],
    keyFacts: [
      {
        title: "Straight lines",
        statement:
          "Light travels in straight lines, which is why shadows form.",
      },
      {
        title: "Law of reflection",
        statement: "The angle of incidence equals the angle of reflection.",
      },
      {
        title: "Periscope",
        statement:
          "A periscope has two plane mirrors at 45 degrees. It lets you see over obstacles.",
      },
    ],
    workedExample: {
      problem:
        "A ray of light hits a plane mirror with an angle of incidence of 30 degrees. What is the angle of reflection?",
      steps: [
        "Recall the law of reflection: the angle of incidence equals the angle of reflection.",
        "The angle of incidence is 30 degrees.",
        "So the angle of reflection is also 30 degrees.",
      ],
      answer: "30 degrees",
    },
    commonMistakes: [
      "Thinking light bends round corners; it travels in straight lines and needs mirrors to turn",
      "Measuring angles from the mirror surface instead of from the normal, the line at right angles to it",
      "Fixing the periscope mirrors parallel to the sides of the tube instead of at 45 degrees",
    ],
    realLifeLink:
      "Matatu drivers use side mirrors to see traffic behind them, and boda boda riders have small round mirrors on their handles. A periscope helps a learner at the back of a crowd see over the heads in front.",
    diagrams: [
      img(
        IMG.mirrors,
        "Light rays reflecting from plane mirrors",
        "Light bounces off a mirror at the same angle it arrives.",
      ),
      periscopeFlow(false),
      sim(
        { kind: "shadow", distance: 30 },
        {
          caption:
            "Move the object closer to the torch and watch the shadow grow.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Law of reflection",
      statement: "The angle of incidence is equal to the angle of reflection.",
    },
    {
      kind: "definition",
      title: "Reflection",
      statement: "Reflection is the bouncing back of light from a surface.",
    },
  ],
  questions: [
    vq({
      key: "st6-light-1",
      difficulty: "foundation",
      prompt:
        "What is the name of the bouncing back of light from a smooth surface?",
      answer: txt([
        "reflection",
        "reflecting",
        "reflection of light",
        "it is reflection",
      ]),
      finalAnswer: "Reflection",
      steps: [
        s(
          "Reflection",
          "Light bounces back when it hits a smooth shiny surface.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-light-2",
      difficulty: "foundation",
      prompt: "Which of these is a plane mirror?",
      answer: mcq(
        [
          "A curved spoon",
          "A flat bathroom mirror",
          "A wet rock",
          "A dull stone",
        ],
        1,
      ),
      finalAnswer: "A flat bathroom mirror",
      steps: [
        s("Plane means flat", "A flat mirror gives a clear image.", "B1"),
      ],
    }),
    vq({
      key: "st6-light-3",
      difficulty: "standard",
      prompt:
        "A ray of light hits a plane mirror with an angle of incidence of 40 degrees. What is the angle of reflection in degrees?",
      answer: num(40, "degrees"),
      finalAnswer: "40 degrees",
      steps: [
        s(
          "The angle of reflection equals the angle of incidence",
          "This is the law of reflection.",
          "M1",
        ),
        s("The angle is 40 degrees", "Angle of incidence is 40 degrees.", "A1"),
      ],
    }),
    vq({
      key: "st6-light-4",
      difficulty: "standard",
      prompt:
        "A 5 cm object is held 20 cm from a torch. Use the simulation. How tall is the shadow on the screen, in cm?",
      diagram: sim(
        { kind: "shadow", distance: 20, hideResult: true },
        { interactive: false },
      ),
      answer: num(15, "cm"),
      finalAnswer: "15 cm",
      steps: [
        s(
          "Shadow height = 300 divided by the distance",
          "The screen is 60 cm from the torch and the object is 5 cm tall.",
          "M1",
        ),
        s("300 divided by 20 is 15", "The shadow is 15 cm tall.", "A1"),
      ],
    }),
    vq({
      key: "st6-light-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to make a periscope. What is the missing step?",
      diagram: periscopeFlow(true),
      answer: mcq(
        [
          "Paint the box red",
          "Fix the two mirrors at 45 degrees",
          "Fill the box with water",
          "Cut the mirrors in half",
        ],
        1,
      ),
      finalAnswer: "Fix the two mirrors at 45 degrees",
      steps: [
        s(
          "The windows are cut, but light still cannot turn",
          "Mirrors are needed to turn the light.",
          "M1",
        ),
        s(
          "Mirrors are fixed at 45 degrees facing each other",
          "This reflects light down the tube to the eye.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-light-6",
      difficulty: "advanced",
      prompt:
        "Achieng stands 2 m in front of a plane mirror. How far is she from her image, in metres?",
      answer: num(4, "m"),
      finalAnswer: "4 m",
      steps: [
        s(
          "The image is as far behind the mirror as she is in front",
          "So the image is 2 m behind the mirror.",
          "M1",
        ),
        s(
          "Distance from her to the image is 2 + 2 = 4 m",
          "Add the two distances.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Refraction and dispersion                                       */
/* ------------------------------------------------------------------ */

const refraction = makeConcept({
  slug: "g6-refraction-and-rainbow",
  title: "Refraction and the rainbow",
  summary:
    "Explain refraction using a pencil in water and describe how raindrops split sunlight into a rainbow.",
  lesson: {
    objectives: [
      "Describe refraction as the bending of light",
      "Explain why a pencil in water looks bent",
      "Name the seven colours of the rainbow in order",
      "Explain how a rainbow forms by dispersion",
    ],
    explanation: [
      "Light travels fastest in air. When it goes into water or glass it slows down and changes direction. This bending of light as it passes from one material into another is called refraction. Refraction happens at the boundary between the two materials.",
      "Put a pencil in a glass of water and look from the side. The pencil looks bent where it meets the water. The light from the part under water bends as it leaves the water and enters the air. Your eyes think the light came in a straight line, so the pencil looks broken. A coin at the bottom of a basin also looks closer to the top than it really is.",
      "Sunlight looks white but it is made of seven colours. When white light passes through a glass prism or a raindrop, each colour bends by a different amount. The white light splits into its colours. This splitting of white light into colours is called dispersion.",
      "A rainbow is made when sunlight is refracted, reflected and dispersed by raindrops. You see a rainbow when the sun is behind you and rain is in front of you. The colours in order are red, orange, yellow, green, blue, indigo and violet. Red is on the outside and violet is on the inside. Rainbows are often seen after rain over Mount Kenya and the Aberdare hills.",
    ],
    keyFacts: [
      {
        title: "Refraction",
        statement:
          "Refraction is the bending of light as it passes from one material to another.",
      },
      {
        title: "Dispersion",
        statement:
          "Dispersion is the splitting of white light into seven colours.",
      },
      {
        title: "Rainbow order",
        statement:
          "Red, orange, yellow, green, blue, indigo, violet, with red on the outside.",
      },
    ],
    workedExample: {
      problem: "Why does a straw look bent in a glass of water?",
      steps: [
        "Light from the part of the straw under water travels through water and then into air.",
        "Light bends (refracts) as it moves from water to air.",
        "Your eyes see the light as if it came straight, so the straw looks bent.",
      ],
      answer: "Light bends as it leaves the water, so the straw looks bent.",
    },
    commonMistakes: [
      "Thinking the pencil really bends; only its image looks bent because of refraction",
      "Mixing up refraction (bending) and reflection (bouncing back)",
      "Putting violet on the outside of the rainbow; red is on the outside",
    ],
    realLifeLink:
      "A fish in Lake Victoria looks nearer the surface than it really is, so fishermen aim their spears lower. After the rains, a rainbow over the shamba shows white sunlight being split into colours.",
    diagrams: [rainbowFlow(false), colourTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Refraction",
      statement:
        "Refraction is the bending of light when it passes from one material into another.",
    },
    {
      kind: "definition",
      title: "Dispersion",
      statement:
        "Dispersion is the splitting of white light into its seven colours.",
    },
  ],
  questions: [
    vq({
      key: "st6-light-7",
      difficulty: "foundation",
      prompt:
        "What do we call the bending of light as it passes from air into water?",
      answer: mcq(["Reflection", "Refraction", "Shadow", "Evaporation"], 1),
      finalAnswer: "Refraction",
      steps: [
        s(
          "Bending of light is refraction",
          "Reflection is bouncing back.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-light-8",
      difficulty: "foundation",
      prompt: "How many colours are in a rainbow?",
      answer: num(7),
      finalAnswer: "7",
      steps: [
        s(
          "Seven colours",
          "Red, orange, yellow, green, blue, indigo and violet.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-light-9",
      difficulty: "standard",
      prompt: "A pencil in a glass of water looks bent. Why?",
      answer: mcq(
        [
          "The water makes the pencil soft",
          "Light bends as it leaves the water and enters the air",
          "The glass is dirty",
          "The pencil really bends in water",
        ],
        1,
      ),
      finalAnswer: "Light bends as it leaves the water and enters the air",
      steps: [
        s(
          "Light is refracted at the water surface",
          "So the part under water looks displaced.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-light-10",
      difficulty: "standard",
      prompt: "Use the table. What is the colour marked ? in the rainbow?",
      diagram: colourTable(true),
      answer: txt(["blue", "it is blue", "colour blue"]),
      finalAnswer: "Blue",
      steps: [
        s(
          "Blue comes after green and before indigo",
          "Follow the order of the rainbow.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-light-11",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a rainbow forms. What is the missing step?",
      diagram: rainbowFlow(true),
      answer: mcq(
        [
          "The raindrop disappears",
          "White light splits into colours (dispersion)",
          "The sun goes out",
          "The colours turn white",
        ],
        1,
      ),
      finalAnswer: "White light splits into colours (dispersion)",
      steps: [
        s(
          "Light has entered the drop and bent",
          "The colours bend by different amounts.",
          "M1",
        ),
        s("White light splits into seven colours", "This is dispersion.", "A1"),
      ],
    }),
    vq({
      key: "st6-light-12",
      difficulty: "advanced",
      prompt:
        "Wafula wants to see a rainbow after rain in the afternoon. Where must he stand?",
      answer: mcq(
        [
          "With the sun in front of him and the rain behind him",
          "With the sun behind him and the rain in front of him",
          "Under a tree where there is no sunlight",
          "Indoors with the door closed",
        ],
        1,
      ),
      finalAnswer: "With the sun behind him and the rain in front of him",
      steps: [
        s(
          "Sunlight must enter the raindrops from behind him",
          "Raindrops refract, reflect and disperse the light.",
          "M1",
        ),
        s(
          "The coloured light comes back towards his eyes from the rain in front",
          "So the rain must be in front of him.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Levers: shared diagrams                                            */
/* ------------------------------------------------------------------ */

const leverChart = (missing: boolean) =>
  net(
    "Which class of lever is it?",
    [
      ["lever", "Look at the lever", 0.5, 0, "search"],
      ["mid", "What is in the middle?", 0.5, 0.45, "search", "decision"],
      ["c1", "Class 1 lever, e.g. see-saw", 0.1, 1, "scale", "result"],
      ["c2", "Class 2 lever, e.g. wheelbarrow", 0.5, 1, "box", "result"],
      [
        "c3",
        missing ? "?" : "Class 3 lever, e.g. tweezers",
        0.9,
        1,
        "hand",
        "result",
      ],
    ],
    [
      ["lever", "mid", "Find the three parts"],
      ["mid", "c1", "Fulcrum"],
      ["mid", "c2", "Load"],
      ["mid", "c3", "Effort"],
    ],
    missing
      ? []
      : [
          [
            "Look at the lever",
            "Find the fulcrum (pivot), the load and the effort on the lever.",
            "search",
          ],
          [
            "What is in the middle?",
            "Check which of the three parts lies between the other two.",
            "search",
          ],
          [
            "Fulcrum in the middle",
            "A class 1 lever, such as a see-saw, scissors or a crowbar.",
            "scale",
          ],
          [
            "Load in the middle",
            "A class 2 lever, such as a wheelbarrow or a nutcracker.",
            "box",
          ],
          [
            "Effort in the middle",
            "A class 3 lever, such as tweezers, a fishing rod or a spade.",
            "hand",
          ],
        ],
    { aspect: 0.85, caption: "A decision chart for classifying a lever." },
  );

const leverExamplesTable = (missing: boolean) =>
  table(
    ["Tool", "What is in the middle", "Class"],
    [
      ["Scissors", "Fulcrum", missing ? "?" : "Class 1"],
      ["Wheelbarrow", "Load", "Class 2"],
      ["Tweezers", "Effort", "Class 3"],
    ],
    "Levers around us",
  );

/* ------------------------------------------------------------------ */
/* 3. Levers: parts and classes                                       */
/* ------------------------------------------------------------------ */

const leverClasses = makeConcept({
  slug: "g6-levers-parts-and-classes",
  title: "Levers: effort, load and fulcrum",
  summary:
    "Name the parts of a lever and classify levers into three classes by what is in the middle.",
  lesson: {
    objectives: [
      "Explain that a lever is a simple machine that makes work easier",
      "Identify the effort, the load and the fulcrum",
      "Name examples of the three classes of levers",
      "Classify a lever using what is in the middle",
    ],
    explanation: [
      "A machine is a tool that makes work easier. A lever is a simple machine made of a stiff bar that turns on a fixed point. The fixed point is called the fulcrum. The force we apply is the effort. The object we want to lift or move is the load.",
      "Levers are grouped into three classes by the position of the fulcrum, load and effort. In a class 1 lever the fulcrum is in the middle. Examples are a see-saw, scissors, pliers and a crowbar. In a class 2 lever the load is in the middle. Examples are a wheelbarrow, a nutcracker and a bottle opener.",
      "In a class 3 lever the effort is in the middle. Examples are tweezers, a fishing rod, a broom and the human forearm. Class 3 levers do not make the effort smaller, but they make movements quick and give good control.",
      "To classify a lever, ask what is in the middle. If it is the fulcrum, it is class 1. If it is the load, it is class 2. If it is the effort, it is class 3. A farmer using a long pole to lift a heavy stone with a small rock as a fulcrum is using a class 1 lever.",
    ],
    keyFacts: [
      {
        title: "Parts of a lever",
        statement:
          "Effort is the force applied, load is what is moved, fulcrum is the fixed turning point.",
      },
      {
        title: "Three classes",
        statement:
          "Class 1 has the fulcrum in the middle, class 2 has the load in the middle, class 3 has the effort in the middle.",
      },
      {
        title: "Classifying",
        statement: "Ask what is in the middle to find the class of a lever.",
      },
    ],
    workedExample: {
      problem:
        "A wheelbarrow has its wheel at one end, the handles at the other end and the load in the middle. Which class of lever is it?",
      diagram: leverChart(false),
      steps: [
        "The wheel is the fulcrum, at one end.",
        "The handles are where we apply the effort, at the other end.",
        "The load is in the middle, so it is a class 2 lever.",
      ],
      answer: "A class 2 lever.",
    },
    commonMistakes: [
      "Mixing up the effort (the force we push with) and the load (what we lift)",
      "Thinking the fulcrum is always in the middle; it is only in the middle for class 1",
      "Saying that every lever makes the effort smaller; class 3 levers do not",
    ],
    realLifeLink:
      "Children play on a see-saw in the school field, farmers push loads of maize in a wheelbarrow and mothers use tongs to lift hot sufurias. All of these use levers.",
    diagrams: [
      img(
        IMG.levers,
        "Examples of levers: a see-saw, a wheelbarrow and tweezers",
        "The three classes of levers.",
      ),
      leverChart(false),
      leverExamplesTable(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Lever",
      statement:
        "A lever is a bar that turns about a fixed point called the fulcrum.",
    },
    {
      kind: "convention",
      title: "Classes of levers",
      statement:
        "Class 1 has the fulcrum in the middle, class 2 the load in the middle and class 3 the effort in the middle.",
    },
  ],
  questions: [
    vq({
      key: "st6-levers-1",
      difficulty: "foundation",
      prompt: "What is the fixed point on which a lever turns called?",
      answer: txt(["fulcrum", "the fulcrum", "pivot", "a fulcrum"]),
      finalAnswer: "Fulcrum",
      steps: [
        s("The fulcrum", "It is the fixed point on which a lever turns.", "B1"),
      ],
    }),
    vq({
      key: "st6-levers-2",
      difficulty: "foundation",
      prompt: "How many classes of levers are there?",
      answer: num(3),
      finalAnswer: "3",
      steps: [s("Three classes", "Class 1, class 2 and class 3.", "B1")],
    }),
    vq({
      key: "st6-levers-3",
      difficulty: "standard",
      prompt:
        "Use the table. Scissors have the fulcrum in the middle. Which class of lever are they?",
      diagram: leverExamplesTable(true),
      answer: mcq(["Class 1", "Class 2", "Class 3", "Not a lever"], 0),
      finalAnswer: "Class 1",
      steps: [
        s("The fulcrum is in the middle", "Look at the second column.", "M1"),
        s(
          "Fulcrum in the middle means class 1",
          "So scissors are a class 1 lever.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-levers-4",
      difficulty: "standard",
      prompt:
        "In the decision chart, tweezers have the effort in the middle. What goes in the box marked ?",
      diagram: leverChart(true),
      answer: mcq(
        ["Class 1 lever", "Class 2 lever", "Class 3 lever", "Not a lever"],
        2,
      ),
      finalAnswer: "Class 3 lever",
      steps: [
        s(
          "The branch is for effort in the middle",
          "Follow the arrow labelled Effort.",
          "M1",
        ),
        s(
          "Effort in the middle is a class 3 lever",
          "So the box shows class 3 lever.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-levers-5",
      difficulty: "standard",
      prompt: "Which of these is a class 2 lever?",
      answer: mcq(
        ["A see-saw", "A pair of scissors", "A wheelbarrow", "A fishing rod"],
        2,
      ),
      finalAnswer: "A wheelbarrow",
      steps: [
        s(
          "A wheelbarrow has the load in the middle",
          "Load in the middle is a class 2 lever.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-levers-6",
      difficulty: "advanced",
      prompt:
        "A nutcracker has a hinge at one end, the nut in the middle and the hand pressing at the other end. Which class of lever is it and why?",
      diagram: leverChart(false),
      answer: mcq(
        [
          "Class 1, because the hinge is the fulcrum",
          "Class 2, because the load (the nut) is in the middle",
          "Class 3, because the hand is the effort",
          "It is not a lever",
        ],
        1,
      ),
      finalAnswer: "Class 2, because the load (the nut) is in the middle",
      steps: [
        s(
          "The hinge is the fulcrum, the nut is the load and the hand gives the effort",
          "Identify the three parts.",
          "M1",
        ),
        s("The load is in the middle", "So it is a class 2 lever.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Levers: balancing                                               */
/* ------------------------------------------------------------------ */

const balanceTable = (missingPart: "distance" | "force") =>
  table(
    ["Side", "Force (N)", "Distance from fulcrum (cm)", "Force x distance"],
    missingPart === "distance"
      ? [
          ["Left", "10", "20", "200"],
          ["Right", "5", "?", "200"],
        ]
      : [
          ["Left", "8", "25", "200"],
          ["Right", "?", "20", "200"],
        ],
    "A balanced see-saw",
  );

const balance = makeConcept({
  slug: "g6-levers-balance",
  title: "Balancing a see-saw",
  summary:
    "Use force times distance to explain when a see-saw balances and why a long handle makes work easier.",
  lesson: {
    objectives: [
      "Explain the turning effect of a force on a lever",
      "Calculate the turning effect as force multiplied by distance",
      "Predict whether a see-saw will balance",
      "Explain why pushing far from the fulcrum needs less effort",
    ],
    explanation: [
      "A force can make a lever turn about its fulcrum. The turning effect depends on two things: the size of the force and the distance of the force from the fulcrum. We find it by multiplying: turning effect = force $\\times$ distance. We can measure it in newton centimetres (N cm).",
      "A see-saw balances when the turning effect on the left equals the turning effect on the right. For example, 10 N at 20 cm gives $10 \\times 20 = 200$ N cm. If 5 N is placed on the other side, it must be 40 cm from the fulcrum, because $5 \\times 40 = 200$ N cm.",
      "If one side has a bigger turning effect, that side goes down. A heavy child can balance a lighter child by sitting closer to the middle. The lighter child sits further from the fulcrum.",
      "This also explains why levers make work easier. A long crowbar lets you push far from the fulcrum, so a small effort gives a big turning effect to lift a heavy stone. That is why a door handle is placed far from the hinges. It is easier to open the door by pushing at the handle than near the hinges.",
    ],
    keyFacts: [
      {
        title: "Turning effect",
        statement:
          "Turning effect = force $\\times$ distance from the fulcrum.",
      },
      {
        title: "Balance",
        statement:
          "A lever balances when the left turning effect equals the right turning effect.",
      },
      {
        title: "Easier work",
        statement: "Pushing further from the fulcrum needs a smaller effort.",
      },
    ],
    workedExample: {
      problem:
        "On a see-saw, 10 N sits 20 cm to the left of the fulcrum. A force of 5 N sits on the right. How far from the fulcrum must it be to balance?",
      diagram: balanceTable("distance"),
      steps: [
        "Left turning effect = $10 \\times 20 = 200$ N cm.",
        "For balance, the right turning effect is also 200 N cm.",
        "Distance = $200 \\div 5 = 40$ cm.",
      ],
      answer: "40 cm",
    },
    commonMistakes: [
      "Adding force and distance instead of multiplying them",
      "Forgetting that distance is measured from the fulcrum, not from the end of the bar",
      "Thinking the heavier side always goes down; the distance matters too",
    ],
    realLifeLink:
      "Two children of different sizes can balance on a see-saw in the school field if the lighter child sits further out. A long spade handle or a long crowbar also makes digging and lifting easier.",
    diagrams: [
      sim(
        {
          kind: "moments",
          leftForce: 10,
          leftDistance: 20,
          rightForce: 5,
          rightDistance: 40,
        },
        {
          caption:
            "Change the forces and distances and find when the see-saw balances.",
        },
      ),
      balanceTable("distance"),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Balance",
      statement:
        "A lever balances when left force $\\times$ left distance equals right force $\\times$ right distance.",
    },
  ],
  questions: [
    vq({
      key: "st6-levers-7",
      difficulty: "foundation",
      prompt: "Does this see-saw balance?",
      diagram: sim(
        {
          kind: "moments",
          leftForce: 10,
          leftDistance: 20,
          rightForce: 10,
          rightDistance: 20,
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(
        [
          "Yes, it balances",
          "No, the left side goes down",
          "No, the right side goes down",
          "It is impossible to tell",
        ],
        0,
      ),
      finalAnswer: "Yes, it balances",
      steps: [
        s(
          "Both sides are 10 N at 20 cm",
          "Both turning effects are 200 N cm, so it balances.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-levers-8",
      difficulty: "foundation",
      prompt: "What do we multiply the force by to find the turning effect?",
      answer: txt([
        "distance",
        "the distance",
        "distance from the fulcrum",
        "the distance from the fulcrum",
      ]),
      finalAnswer: "The distance from the fulcrum",
      steps: [
        s(
          "Turning effect = force times distance",
          "The distance is from the fulcrum.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-levers-9",
      difficulty: "standard",
      prompt:
        "Use the table. A 10 N force is 20 cm to the left and a 5 N force is on the right. How far from the fulcrum, in cm, must the 5 N force be to balance?",
      diagram: balanceTable("distance"),
      answer: num(40, "cm"),
      finalAnswer: "40 cm",
      steps: [
        s(
          "Left turning effect = 10 x 20 = 200 N cm",
          "The right side must also be 200 N cm.",
          "M1",
        ),
        s(
          "Distance = 200 divided by 5 = 40 cm",
          "Divide the turning effect by the force.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-levers-10",
      difficulty: "standard",
      prompt:
        "Use the table. A force of 8 N is 25 cm to the left. The right force is 20 cm from the fulcrum. What force, in N, balances it?",
      diagram: balanceTable("force"),
      answer: num(10, "N"),
      finalAnswer: "10 N",
      steps: [
        s(
          "Left turning effect = 8 x 25 = 200 N cm",
          "The right side must also be 200 N cm.",
          "M1",
        ),
        s(
          "Force = 200 divided by 20 = 10 N",
          "Divide the turning effect by the distance.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-levers-11",
      difficulty: "standard",
      prompt: "Does this see-saw balance?",
      diagram: sim(
        {
          kind: "moments",
          leftForce: 6,
          leftDistance: 30,
          rightForce: 9,
          rightDistance: 20,
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(
        [
          "Yes, it balances",
          "No, the left side goes down",
          "No, the right side goes down",
          "It is impossible to tell",
        ],
        0,
      ),
      finalAnswer: "Yes, it balances",
      steps: [
        s(
          "Left: 6 x 30 = 180 N cm. Right: 9 x 20 = 180 N cm",
          "Work out each turning effect.",
          "M1",
        ),
        s("The turning effects are equal", "So the see-saw balances.", "A1"),
      ],
    }),
    vq({
      key: "st6-levers-12",
      difficulty: "advanced",
      prompt: "Which side of this see-saw goes down?",
      diagram: sim(
        {
          kind: "moments",
          leftForce: 10,
          leftDistance: 30,
          rightForce: 12,
          rightDistance: 20,
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(
        [
          "The left side",
          "The right side",
          "Neither, it balances",
          "Both sides go up",
        ],
        0,
      ),
      finalAnswer: "The left side",
      steps: [
        s(
          "Left: 10 x 30 = 300 N cm. Right: 12 x 20 = 240 N cm",
          "Work out each turning effect.",
          "M1",
        ),
        s(
          "The left turning effect is bigger",
          "So the left side goes down.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Slopes: shared diagrams                                            */
/* ------------------------------------------------------------------ */

const rampTable = (missing: boolean) =>
  table(
    ["Ramp", "Height (m)", "Length (m)", "Effort needed"],
    [
      ["A", "1", "2", "Large"],
      ["B", "1", "5", missing ? "?" : "Small"],
    ],
    "Two ramps to the same height",
  );

/* ------------------------------------------------------------------ */
/* 5. Inclined planes                                                 */
/* ------------------------------------------------------------------ */

const inclinedPlanes = makeConcept({
  slug: "g6-inclined-planes",
  title: "Slopes, ramps and winding roads",
  summary:
    "Identify slopes as simple machines and explain why a longer, gentler slope needs less effort.",
  lesson: {
    objectives: [
      "Identify an inclined plane as a simple machine",
      "Give examples of slopes: ramps, staircases and winding roads",
      "Explain why a longer, gentler slope needs less effort",
      "Explain the trade-off of a longer distance",
    ],
    explanation: [
      "A slope, or inclined plane, is a flat surface that is tilted. It is a simple machine because it makes it easier to raise a load. It is easier to push a heavy drum up a ramp than to lift it straight up.",
      "Slopes are all around us. A ramp helps people in wheelchairs to enter a building and helps workers roll sacks of maize onto a lorry. A staircase is a set of small slopes that makes climbing easier. A winding road, like the road down the Rift Valley escarpment at Kijabe or the road up Mount Elgon, climbs a hill in a gentle slope instead of going straight up.",
      "The longer and gentler the slope, the less effort we need. Think of two ramps to the same height. A short, steep ramp needs a large effort. A long, gentle ramp needs a small effort. The load is the same and the height is the same, but the long ramp spreads the work over a bigger distance.",
      "There is a price to pay. With a long ramp you push the load over a longer distance. You use less effort, but you must move further. This is why winding mountain roads are long but easier for a lorry to climb.",
    ],
    keyFacts: [
      {
        title: "Inclined plane",
        statement:
          "An inclined plane is a tilted surface that makes it easier to raise a load.",
      },
      {
        title: "Gentler is easier",
        statement:
          "A longer, gentler slope needs less effort than a short, steep slope.",
      },
      {
        title: "Trade-off",
        statement: "Less effort means pushing over a longer distance.",
      },
    ],
    workedExample: {
      problem:
        "Ramp A is 2 m long and Ramp B is 5 m long. Both raise a drum by 1 m. Which needs less effort?",
      diagram: rampTable(false),
      steps: [
        "Both ramps raise the load to the same height of 1 m.",
        "Ramp B is longer, so it is gentler.",
        "A longer, gentler slope needs less effort.",
      ],
      answer: "Ramp B needs less effort.",
    },
    commonMistakes: [
      "Thinking a steeper slope is easier; a gentler slope needs less effort",
      "Thinking a slope reduces the work; you push over a longer distance",
      "Forgetting that a staircase is also a slope",
    ],
    realLifeLink:
      "Loaders at the market push sacks of potatoes up a plank onto a lorry. The Kijabe and Mai Mahiu roads wind down the escarpment so that matatus and lorries can travel safely.",
    diagrams: [
      img(
        IMG.machines,
        "Simple machines including a ramp, a lever and a wheel",
        "Slopes are simple machines.",
      ),
      rampTable(false),
      sim(
        { kind: "slope", load: 100, height: 2, length: 4 },
        { caption: "Make the slope longer and watch the effort fall." },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Gentler slope",
      statement:
        "A longer, gentler slope needs less effort to raise the same load to the same height.",
    },
  ],
  questions: [
    vq({
      key: "st6-slopes-1",
      difficulty: "foundation",
      prompt: "Which of these is an inclined plane?",
      answer: mcq(["A ramp", "A scissors", "A see-saw", "A balance"], 0),
      finalAnswer: "A ramp",
      steps: [
        s("A ramp is a tilted surface", "So it is an inclined plane.", "B1"),
      ],
    }),
    vq({
      key: "st6-slopes-2",
      difficulty: "foundation",
      prompt:
        "Which kind of slope needs less effort: a steep slope or a gentle slope?",
      answer: txt([
        "gentle",
        "gentle slope",
        "a gentle slope",
        "the gentle slope",
        "gentler",
        "a gentler slope",
        "longer slope",
      ]),
      finalAnswer: "A gentle slope",
      steps: [
        s("A gentle slope", "A longer, gentler slope needs less effort.", "B1"),
      ],
    }),
    vq({
      key: "st6-slopes-3",
      difficulty: "standard",
      prompt:
        "Use the table. Ramp A and Ramp B both lift a load to a height of 1 m. What effort does Ramp B need?",
      diagram: rampTable(true),
      answer: mcq(["Large", "Small", "The same as Ramp A", "None at all"], 1),
      finalAnswer: "Small",
      steps: [
        s(
          "Ramp B is 5 m long and Ramp A is 2 m long",
          "Ramp B is longer and gentler.",
          "M1",
        ),
        s(
          "A longer ramp needs less effort",
          "So Ramp B needs a small effort.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-slopes-4",
      difficulty: "standard",
      prompt: "A staircase is an example of which simple machine?",
      answer: mcq(
        ["A lever", "A series of small slopes", "A pulley", "A wheel"],
        1,
      ),
      finalAnswer: "A series of small slopes",
      steps: [
        s(
          "Each step helps raise a person a small height",
          "Together they form a slope that is easier to climb.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-slopes-5",
      difficulty: "standard",
      prompt:
        "A ramp is 4 m long and raises a drum by 1 m. How many times longer is the ramp than the height?",
      answer: num(4),
      finalAnswer: "4 times",
      steps: [
        s("Divide the length by the height", "4 divided by 1.", "M1"),
        s(
          "The answer is 4",
          "The ramp is 4 times as long as the height.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-slopes-6",
      difficulty: "advanced",
      prompt:
        "A lorry driver climbs a hill by a winding road instead of a straight steep road. What is the price he pays?",
      answer: mcq(
        [
          "He needs more effort",
          "He travels a longer distance",
          "The lorry becomes heavier",
          "He reaches a lower height",
        ],
        1,
      ),
      finalAnswer: "He travels a longer distance",
      steps: [
        s(
          "A winding road is a longer, gentler slope",
          "It needs less effort to climb.",
          "M1",
        ),
        s(
          "The longer slope means a longer distance to travel",
          "This is the price of less effort.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Effort on a slope                                               */
/* ------------------------------------------------------------------ */

const slopeEffort = makeConcept({
  slug: "g6-effort-on-a-slope",
  title: "Effort needed on a slope",
  summary:
    "Calculate the effort needed to push a load up a smooth slope using load, height and length.",
  lesson: {
    objectives: [
      "State the formula for the effort needed on a smooth slope",
      "Calculate the effort from load, height and length",
      "Predict how the effort changes when the slope is made longer",
    ],
    explanation: [
      "Pushing a load straight up needs an effort equal to the load. A slope lets us use a smaller effort. On a smooth slope, the effort depends on the load, the height we want to reach and the length of the slope.",
      "The rule is: $\\text{effort} = \\frac{\\text{load} \\times \\text{height}}{\\text{length}}$. The load and effort are in newtons (N). The height and length are in metres (m).",
      "Look at an example. A drum of 100 N is pushed up a ramp that is 5 m long to a height of 2 m. The effort is $\\frac{100 \\times 2}{5} = 40$ N. This is much smaller than the 100 N needed to lift it straight up.",
      "If the ramp is made longer while the height stays the same, the effort gets smaller. Doubling the length halves the effort. This is why a long, gentle ramp is easier. Remember that the push is over a longer distance.",
    ],
    keyFacts: [
      {
        title: "Formula",
        statement:
          "$\\text{effort} = \\frac{\\text{load} \\times \\text{height}}{\\text{length}}$ for a smooth slope.",
      },
      {
        title: "Longer slope",
        statement: "A longer slope to the same height needs less effort.",
      },
      {
        title: "Units",
        statement:
          "Load and effort are in newtons; height and length are in metres.",
      },
    ],
    workedExample: {
      problem:
        "A load of 100 N is pushed up a smooth ramp 5 m long to a height of 2 m. Find the effort.",
      diagram: sim(
        { kind: "slope", load: 100, height: 2, length: 5 },
        { caption: "The effort is shown for this ramp." },
      ),
      steps: [
        "Write the formula: effort = load $\\times$ height $\\div$ length.",
        "Substitute: effort = $100 \\times 2 \\div 5$.",
        "$100 \\times 2 = 200$ and $200 \\div 5 = 40$.",
      ],
      answer: "40 N",
    },
    commonMistakes: [
      "Dividing by the height instead of the length",
      "Mixing up the load and the effort",
      "Forgetting the units; effort is in newtons (N)",
    ],
    realLifeLink:
      "A worker at a hardware shop in Nakuru uses a long plank to roll a 300 N drum onto a lorry. A longer plank means he needs less effort to push.",
    diagrams: [
      sim(
        { kind: "slope", load: 200, height: 2, length: 8 },
        { caption: "Change the load, height and length and read the effort." },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Effort on a slope",
      statement:
        "On a smooth slope, effort = load $\\times$ height $\\div$ length.",
    },
  ],
  questions: [
    vq({
      key: "st6-slopes-7",
      difficulty: "foundation",
      prompt: "Which formula gives the effort needed on a smooth slope?",
      answer: mcq(
        [
          "effort = load x length / height",
          "effort = load x height / length",
          "effort = load + height + length",
          "effort = height x length / load",
        ],
        1,
      ),
      finalAnswer: "effort = load x height / length",
      steps: [
        s(
          "Effort = load x height / length",
          "This is the rule for a smooth slope.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-slopes-8",
      difficulty: "foundation",
      prompt:
        "A load of 60 N is pushed up a ramp 2 m long to a height of 1 m. What is the effort in N?",
      answer: num(30, "N"),
      finalAnswer: "30 N",
      steps: [
        s("Effort = 60 x 1 divided by 2", "Use load x height / length.", "M1"),
        s("The effort is 30 N", "60 divided by 2 is 30.", "A1"),
      ],
    }),
    vq({
      key: "st6-slopes-9",
      difficulty: "standard",
      prompt:
        "Use the simulation. Find the effort in N needed to push this load up the slope.",
      diagram: sim(
        { kind: "slope", load: 200, height: 2, length: 8, hideResult: true },
        { interactive: false },
      ),
      answer: num(50, "N"),
      finalAnswer: "50 N",
      steps: [
        s(
          "Effort = 200 x 2 divided by 8",
          "Load 200 N, height 2 m, length 8 m.",
          "M1",
        ),
        s("400 divided by 8 is 50 N", "The effort is 50 N.", "A1"),
      ],
    }),
    vq({
      key: "st6-slopes-10",
      difficulty: "standard",
      prompt:
        "A ramp 4 m long lifts a load to a height of 1 m. The ramp is changed to 8 m long with the same height. What happens to the effort?",
      answer: mcq(
        ["It doubles", "It stays the same", "It is halved", "It becomes zero"],
        2,
      ),
      finalAnswer: "It is halved",
      steps: [
        s(
          "Effort is load x height divided by length",
          "Length doubles, load and height stay the same.",
          "M1",
        ),
        s(
          "A bigger length gives a smaller effort, half as much",
          "So the effort is halved.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-slopes-11",
      difficulty: "standard",
      prompt: "Find the effort in N for this slope.",
      diagram: sim(
        { kind: "slope", load: 100, height: 2, length: 5, hideResult: true },
        { interactive: false },
      ),
      answer: num(40, "N"),
      finalAnswer: "40 N",
      steps: [
        s(
          "Effort = 100 x 2 divided by 5",
          "Load 100 N, height 2 m, length 5 m.",
          "M1",
        ),
        s("200 divided by 5 is 40 N", "The effort is 40 N.", "A1"),
      ],
    }),
    vq({
      key: "st6-slopes-12",
      difficulty: "advanced",
      prompt:
        "Wanjiru pushes a 500 N drum onto a lorry 1.5 m high using a smooth ramp 5 m long. What effort in N does she need?",
      answer: num(150, "N"),
      finalAnswer: "150 N",
      steps: [
        s(
          "Effort = 500 x 1.5 divided by 5",
          "Use load x height / length.",
          "M1",
        ),
        s(
          "750 divided by 5 is 150 N",
          "The effort is 150 N, much less than 500 N.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const forceAndEnergy6: StrandSeed = {
  slug: "force-and-energy",
  title: "Force and Energy",
  subStrands: [
    {
      slug: "light-g6",
      title: "Light",
      description:
        "Reflection on plane mirrors, making a periscope, refraction and the rainbow.",
      concepts: [reflection, refraction],
    },
    {
      slug: "levers-as-simple-machines",
      title: "Levers as Simple Machines",
      description:
        "Effort, load and fulcrum, the three classes of levers and balancing a see-saw.",
      concepts: [leverClasses, balance],
    },
    {
      slug: "slopes-as-simple-machines",
      title: "Slopes as Simple Machines",
      description:
        "Ramps, staircases and winding roads, and the effort needed on a slope.",
      concepts: [inclinedPlanes, slopeEffort],
    },
  ],
};
