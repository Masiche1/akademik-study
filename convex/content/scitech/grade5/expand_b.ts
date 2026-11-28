import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  bq,
  flow,
  foodWeb,
  img,
  makeConcept,
  mcq,
  net,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 5 Science and Technology — expansion strand B.
 * Sub-strands: forces and simple machines; living things and their environment.
 * Covers topics not already present in living_things.ts, matter.ts,
 * force_and_energy.ts or expand_a.ts. All question keys are prefixed "st5b-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const frictionTable = (missing: boolean) =>
  table(
    ["Surface", "Amount of friction", "Example"],
    [
      ["Rough, dry", "High", "Walking on a rough path"],
      ["Smooth and wet", "Low", "Ice or a wet floor"],
      ["Oiled metal", missing ? "?" : "Very low", "Bicycle chain"],
      ["Sand", "High", "Walking on a sandy beach"],
    ],
    "Friction on different surfaces",
  );

const frictionNet = (missing: boolean) =>
  net(
    "Deciding where friction is high or low",
    [
      ["start", "Two surfaces in contact", 0.5, 0, "search", "process"],
      [
        "test",
        "Are the surfaces rough or smooth?",
        0.5,
        0.45,
        "search",
        "decision",
      ],
      ["rough", "Rough surfaces", 0.15, 1, "mountain", "result"],
      ["smooth", "Smooth surfaces", 0.85, 1, "droplet", "result"],
    ],
    [
      ["start", "test", "Look at the touching surfaces"],
      ["test", "rough", "Yes, rough"],
      ["test", "smooth", "No, smooth"],
    ],
    missing
      ? []
      : [
          [
            "Rough surfaces",
            "Rough surfaces have high friction and grip well, like tyres on a road.",
            "mountain",
          ],
          [
            "Smooth surfaces",
            "Smooth surfaces have low friction, so things slide easily, like ice.",
            "droplet",
          ],
        ],
    {
      aspect: 0.9,
      caption: "Rough surfaces grip; smooth surfaces slide.",
    },
  );

const machineTable = (missing: boolean) =>
  table(
    ["Simple machine", "Example", "Main job"],
    [
      ["Lever", "Seesaw, scissors, wheelbarrow", "Lifts or moves a load"],
      ["Pulley", "Flag pole, well bucket", "Lifts and lowers loads with a rope"],
      ["Inclined plane", "Ramp, ladder", "Raises a load with less effort"],
      ["Wheel and axle", "Bicycle wheel, steering wheel", "Turns to move or lift"],
      ["Screw", "Nail, bolt, jar lid", "Holds things together"],
      [
        "Wedge",
        missing ? "?" : "Knife, axe, doorstop",
        "Splits or holds things apart",
      ],
    ],
    "Simple machines and their jobs",
  );

const machineNet = (missing: boolean) =>
  net(
    "Choosing a simple machine",
    [
      ["start", "Work is too hard to do alone", 0.5, 0, "cog", "process"],
      ["test", "What is the job?", 0.5, 0.45, "search", "decision"],
      ["lift", "Lift a heavy load", 0.12, 1, "box", "result"],
      ["slope", "Raise something gradually", 0.5, 1, "mountain", "result"],
      [
        "split",
        missing ? "?" : "Split or hold apart",
        0.88,
        1,
        "layers",
        "result",
      ],
    ],
    [
      ["start", "test", "Name the job first"],
      ["test", "lift", "Yes, lifting"],
      ["test", "slope", "Yes, a slope is needed"],
      ["test", "split", "Yes, splitting"],
    ],
    missing
      ? []
      : [
          [
            "Lift a heavy load",
            "A pulley or a lever lifts heavy loads with less effort.",
            "box",
          ],
          [
            "Raise something gradually",
            "An inclined plane, like a ramp, spreads the work over a longer distance.",
            "mountain",
          ],
          [
            "Split or hold apart",
            "A wedge, like a knife or axe, pushes two surfaces apart.",
            "layers",
          ],
        ],
    {
      aspect: 0.9,
      caption: "Each simple machine is chosen for a different job.",
    },
  );

const foodChainFlow = flow(
  "The path of energy in a food chain",
  [
    ["Sun", "The sun gives energy to all living things.", "sun"],
    [
      "Producer",
      "A plant such as grass traps the sun's energy and makes food.",
      "leaf",
    ],
    [
      "Herbivore",
      "A grasshopper eats the plant and takes in the stored energy.",
      "bug",
    ],
    [
      "Carnivore",
      "A frog eats the grasshopper, passing the energy on.",
      "paw",
    ],
    [
      "Top carnivore",
      "A snake eats the frog and is eaten by nothing in this chain.",
      "worm",
    ],
  ],
  { caption: "Energy moves from the sun through each feeding link." },
);

const savannaFoodWeb = foodWeb(
  [
    ["grass", "Grass", 0, 0.15, "leaf"],
    ["shrub", "Shrub", 0, 0.85, "leaf"],
    ["grasshopper", "Grasshopper", 1, 0.3, "bug"],
    ["zebra", "Zebra", 1, 0.7, "rabbit"],
    ["frog", "Frog", 2, 0.12, "paw"],
    ["lion", "Lion", 3, 0.5, "cat"],
    ["hawk", "Hawk", 3, 0.88, "bird"],
  ],
  [
    "grass>grasshopper",
    "grass>zebra",
    "shrub>zebra",
    "grasshopper>frog",
    "frog>hawk",
    "zebra>lion",
    "grasshopper>hawk",
  ],
  "A savanna food web with several food chains joined together",
);

const habitatTable = (missing: boolean) =>
  table(
    ["Animal", "Habitat", "Adaptation"],
    [
      ["Crocodile", "River", "Lays eggs on land, swims in water"],
      ["Camel", "Desert", "Hump stores fat, long legs"],
      [
        "Frog",
        "Pond and land",
        missing ? "?" : "Webbed feet, moist skin",
      ],
      ["Polar bear", "Cold regions", "Thick fur and blubber for warmth"],
      ["Eagle", "Mountains and forests", "Sharp eyesight and strong wings"],
    ],
    "Animals, their habitats and adaptations",
  );

/* ------------------------------------------------------------------ */
/* 1. Friction and gravity                                             */
/* ------------------------------------------------------------------ */

const frictionGravity = makeConcept({
  slug: "g5-friction-and-gravity",
  title: "Friction and gravity",
  summary:
    "Describe friction and gravity, explain when friction helps or harms, and say how each can be changed.",
  lesson: {
    objectives: [
      "Define friction and gravity",
      "Compare rough and smooth surfaces",
      "Give examples of useful and harmful friction",
      "Explain how friction can be increased or reduced",
    ],
    explanation: [
      "Friction is a force that acts when two surfaces rub or slide against each other. It always resists motion, so it slows moving objects down. Friction is high on rough surfaces and low on smooth surfaces.",
      "Friction is useful when it helps us. It lets us walk without slipping, lets brakes stop a bicycle, and lets our hands hold a pencil. It is harmful when it wears out machine parts and wastes energy, so we oil moving parts to make them slippery.",
      "We can increase friction by making surfaces rougher, like putting treads on tyres or ridges on shoe soles. We can reduce friction by making surfaces smoother, like polishing, oiling or using ball bearings and wheels.",
      "Gravity is the force that pulls everything towards the centre of the earth. It makes objects fall downwards and keeps us on the ground. The pull of gravity on an object is called its weight.",
    ],
    keyFacts: [
      {
        title: "Friction",
        statement: "A force that resists motion between two surfaces.",
      },
      {
        title: "Gravity",
        statement: "The force that pulls objects towards the centre of the earth.",
      },
      {
        title: "High friction",
        statement: "Rough surfaces such as sandpaper or a rough path.",
      },
      {
        title: "Low friction",
        statement: "Smooth or oiled surfaces such as ice or a bicycle chain.",
      },
    ],
    workedExample: {
      problem:
        "A bicycle chain is oiled. What happens to the friction and why?",
      diagram: frictionTable(false),
      steps: [
        "Oil makes the metal surfaces smooth and slippery.",
        "Smooth surfaces have low friction.",
        "The chain moves more easily and wears less.",
      ],
      answer: "Friction decreases because oil makes the surfaces smoother.",
    },
    commonMistakes: [
      "Thinking friction only slows things down; it also helps us walk and grip",
      "Saying gravity pulls objects upwards; it always pulls towards the earth",
      "Thinking smooth surfaces have more friction; they have less",
    ],
    realLifeLink:
      "Car tyres have treads to grip wet roads, and mechanics oil engines to reduce friction. Without gravity, dropped objects would float away from the earth.",
    diagrams: [frictionTable(false), frictionNet(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Friction",
      statement:
        "Friction is the force that resists the sliding of one surface over another.",
    },
    {
      kind: "definition",
      title: "Gravity",
      statement:
        "Gravity is the force that pulls objects towards the centre of the earth.",
    },
    {
      kind: "principle",
      title: "Surface and friction",
      statement:
        "The rougher the touching surfaces, the greater the friction; the smoother they are, the less the friction.",
    },
  ],
  questions: [
    q1(
      "st5b-fr-01",
      "foundation",
      "What is friction?",
      mcq(
        [
          "A force that resists motion between two surfaces",
          "A force that pulls objects to the earth",
          "A kind of energy made by machines",
          "A force that pushes objects upwards",
        ],
        0,
      ),
      "A force that resists motion between two surfaces",
      [
        "Friction acts when surfaces rub together.",
        "Recall the definition of friction.",
      ],
    ),
    q1(
      "st5b-fr-02",
      "foundation",
      "Between what does friction act?",
      text([
        "two surfaces",
        "surfaces in contact",
        "two objects touching",
        "between surfaces",
      ]),
      "Between two surfaces in contact",
      ["Friction needs two surfaces touching.", "Recall where friction acts."],
    ),
    q1(
      "st5b-fr-03",
      "foundation",
      "Which surface gives the MOST friction?",
      mcq(
        ["Smooth glass", "Rough sandpaper", "Wet ice", "Polished metal"],
        1,
      ),
      "Rough sandpaper",
      [
        "Rough surfaces have high friction.",
        "Compare the surfaces.",
      ],
    ),
    q1(
      "st5b-fr-04",
      "foundation",
      "Gravity pulls objects towards the centre of the…",
      mcq(["moon", "sun", "earth", "nearest building"], 2),
      "Earth",
      ["Gravity pulls everything towards the earth.", "Recall the direction of gravity."],
    ),
    q1(
      "st5b-fr-05",
      "foundation",
      "What do we call the force of gravity on an object?",
      text(["weight", "its weight", "the weight"]),
      "Weight",
      [
        "Weight is the pull of gravity on an object.",
        "Recall the meaning of weight.",
      ],
    ),
    q1(
      "st5b-fr-06",
      "foundation",
      "Which force makes a dropped stone fall down?",
      text(["gravity", "gravitational force", "the pull of gravity"]),
      "Gravity",
      ["Gravity pulls the stone towards the earth.", "Identify the force."],
    ),
    q1(
      "st5b-fr-07",
      "foundation",
      "Which force slows a rolling ball until it stops?",
      text(["friction", "friction force"]),
      "Friction",
      ["Friction resists the ball's motion.", "Identify the force."],
    ),
    q1(
      "st5b-fr-08",
      "foundation",
      "Name one way useful friction helps us.",
      text([
        "walking",
        "brakes",
        "grip",
        "it helps us walk",
        "stopping vehicles",
        "holding things",
      ]),
      "e.g. Walking without slipping",
      [
        "Friction lets us walk and lets brakes stop vehicles.",
        "Give one correct example.",
      ],
    ),
    q1(
      "st5b-fr-09",
      "standard",
      "Why do car tyres have raised treads?",
      mcq(
        [
          "To make the car look faster",
          "To grip the road and increase friction",
          "To make the tyres lighter",
          "To cool the engine",
        ],
        1,
      ),
      "To grip the road and increase friction",
      ["Treads make the tyre surface rough.", "Relate treads to friction."],
    ),
    q1(
      "st5b-fr-10",
      "standard",
      "Why do mechanics oil the moving parts of a machine?",
      mcq(
        [
          "To make the parts shiny",
          "To reduce friction between moving parts",
          "To increase friction",
          "To make the machine heavier",
        ],
        1,
      ),
      "To reduce friction between moving parts",
      ["Oil makes surfaces smooth and slippery.", "Relate oil to friction."],
    ),
    q1(
      "st5b-fr-11",
      "standard",
      "Which is easier to walk on: a smooth wet floor or a rough dry path? Why?",
      mcq(
        [
          "The wet floor, because it is smooth",
          "The rough dry path, because it has more friction to grip",
          "Both are the same",
          "The wet floor, because it is slippery",
        ],
        1,
      ),
      "The rough dry path, because it has more friction to grip",
      [
        "More friction means better grip.",
        "Compare friction on the two surfaces.",
      ],
    ),
    q1(
      "st5b-fr-12",
      "standard",
      "Why do the soles of sports shoes have ridges?",
      mcq(
        [
          "To make shoes lighter",
          "To increase friction and stop slipping",
          "To reduce friction",
          "To look colourful",
        ],
        1,
      ),
      "To increase friction and stop slipping",
      ["Ridges make the sole rough.", "Relate ridges to friction."],
    ),
    q1(
      "st5b-fr-13",
      "standard",
      "What force keeps us on the ground instead of floating away?",
      text(["gravity", "the force of gravity"]),
      "Gravity",
      ["Gravity pulls us towards the earth.", "Identify the force."],
    ),
    q1(
      "st5b-fr-14",
      "standard",
      "What happens to friction when two surfaces are pressed harder together?",
      mcq(
        [
          "It stays the same",
          "It decreases",
          "It increases",
          "It disappears",
        ],
        2,
      ),
      "It increases",
      ["Pressing surfaces together increases friction.", "Recall the effect of pressure."],
    ),
    q1(
      "st5b-fr-15",
      "standard",
      "Use the table. What is missing for an oiled bicycle chain?",
      mcq(
        [
          "High friction",
          "Medium friction",
          "Very low friction",
          "No friction at all is impossible",
        ],
        2,
      ),
      "Very low friction",
      [
        "Oil makes the surfaces smooth, so friction is very low.",
        "Read the table row for oiled metal.",
      ],
      frictionTable(true),
    ),
    q1(
      "st5b-fr-16",
      "standard",
      "Why do we rub our hands together quickly when they are cold?",
      mcq(
        [
          "To clean them",
          "Because friction between the hands produces heat",
          "To make them wet",
          "To increase gravity",
        ],
        1,
      ),
      "Because friction between the hands produces heat",
      [
        "Friction between surfaces releases heat energy.",
        "Relate rubbing to heat.",
      ],
    ),
    q1(
      "st5b-fr-17",
      "standard",
      "How is friction different from gravity?",
      mcq(
        [
          "Friction pulls objects to the earth; gravity resists motion",
          "Friction resists motion between surfaces; gravity pulls objects towards the earth",
          "Both pull objects downwards",
          "There is no difference",
        ],
        1,
      ),
      "Friction resists motion between surfaces; gravity pulls objects towards the earth",
      [
        "Friction acts between surfaces; gravity pulls down.",
        "Compare the two forces.",
      ],
    ),
    bq({
      key: "st5b-fr-18",
      difficulty: "advanced",
      prompt:
        "Explain why friction is both useful and harmful, giving one example of each.",
      answer: mcq(
        [
          "Friction is useful because it lets us walk; it is harmful because it wears out machine parts",
          "Friction is only useful",
          "Friction is only harmful",
          "Friction has no effect on machines",
        ],
        0,
      ),
      finalAnswer:
        "Friction is useful for walking and braking, but harmful because it wears parts and wastes energy",
      steps: [
        [
          "Friction helps us walk and lets brakes stop vehicles.",
          "State the useful side with an example.",
          "M1",
        ],
        [
          "Friction wears out machine parts, so we oil moving parts.",
          "State the harmful side with an example.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "st5b-fr-19",
      difficulty: "advanced",
      prompt:
        "Give three ways to reduce friction when pushing a heavy box across the floor.",
      answer: text([
        "rollers or wheels",
        "lubricant or oil",
        "smooth the surface",
        "use ball bearings",
        "put it on wheels",
        "polish the floor",
      ]),
      finalAnswer: "e.g. Use rollers, oil the surface and make the floor smooth",
      steps: [
        [
          "Rollers or wheels replace sliding with rolling, which has less friction.",
          "First way to reduce friction.",
          "M1",
        ],
        [
          "Oil or polish makes the surfaces smooth and slippery.",
          "Second way to reduce friction.",
          "A1",
        ],
        [
          "Any third valid method such as using ball bearings.",
          "Award 1 mark for any third correct method.",
          "A1",
        ],
      ],
      notes: ["Accept any three valid ways of reducing friction."],
    }),
    q1(
      "st5b-fr-20",
      "advanced",
      "Why must bicycles have brakes?",
      mcq(
        [
          "To make the bicycle look fast",
          "Because friction between the brake pads and the wheel slows the bicycle",
          "To increase friction on the road",
          "To make the wheels heavier",
        ],
        1,
      ),
      "Because friction between the brake pads and the wheel slows the bicycle",
      [
        "Brakes use friction to slow the wheel.",
        "Relate brakes to friction.",
      ],
    ),
    q1(
      "st5b-fr-21",
      "advanced",
      "The same toy car rolls much further on a smooth floor than on a carpet. Explain why.",
      mcq(
        [
          "Gravity is stronger on the carpet",
          "The carpet has higher friction, which slows the car more",
          "The car is heavier on the carpet",
          "Smooth floors pull objects forward",
        ],
        1,
      ),
      "The carpet has higher friction, which slows the car more",
      [
        "Rougher surfaces give more friction.",
        "Compare friction on carpet and smooth floor.",
      ],
    ),
    q1(
      "st5b-fr-22",
      "advanced",
      "A surfer and a skier both use wax on their boards. Why?",
      mcq(
        [
          "To make the board heavier",
          "To make the board look bright",
          "To reduce friction so the board slides smoothly",
          "To increase friction so the board grips",
        ],
        2,
      ),
      "To reduce friction so the board slides smoothly",
      [
        "Wax makes the surface smooth and slippery.",
        "Relate wax to friction.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Simple machines                                                  */
/* ------------------------------------------------------------------ */

const simpleMachines = makeConcept({
  slug: "g5-simple-machines",
  title: "Simple machines",
  summary:
    "Name the six simple machines, describe their jobs, and identify levers, pulleys, inclined planes, wheels and axles, screws and wedges.",
  lesson: {
    objectives: [
      "Define a machine and a simple machine",
      "Name the six simple machines and give examples",
      "Describe how a lever, pulley and inclined plane make work easier",
      "Identify which simple machine is used in a given situation",
    ],
    explanation: [
      "A machine is anything that helps us do work by making it easier. A simple machine is a machine with only one or two parts. The six simple machines are the lever, pulley, inclined plane, wheel and axle, screw and wedge.",
      "A lever is a rigid bar that turns on a fixed point called the fulcrum. A seesaw, scissors and a wheelbarrow are levers. There are three classes of lever depending on where the load, effort and fulcrum sit.",
      "A pulley is a wheel with a rope around it, used to lift and lower loads, like a bucket in a well or a flag on a pole. A fixed pulley changes the direction of the pull; a movable pulley reduces the effort needed.",
      "An inclined plane is a sloping surface like a ramp that raises a load over a longer distance with less effort. A wheel and axle is a wheel fixed to a rod, as in a bicycle wheel or steering wheel. A screw is an inclined plane wrapped around a cylinder, and a wedge, like a knife or axe, is two inclined planes joined together.",
    ],
    keyFacts: [
      {
        title: "Machine",
        statement: "Anything that makes work easier.",
      },
      {
        title: "Lever",
        statement: "A bar that turns on a fixed point called the fulcrum.",
      },
      {
        title: "Pulley",
        statement: "A wheel with a rope used to lift or lower loads.",
      },
      {
        title: "Inclined plane",
        statement: "A sloping surface like a ramp that reduces effort.",
      },
    ],
    workedExample: {
      problem:
        "A man uses a ramp to push a lorry tyre up to a truck. Which simple machine is he using and why?",
      diagram: machineTable(false),
      steps: [
        "The ramp is a sloping surface.",
        "A sloping surface is an inclined plane.",
        "It lets him push the load up with less effort.",
      ],
      answer: "An inclined plane (ramp).",
    },
    commonMistakes: [
      "Calling a wheel and axle a pulley; a pulley uses a rope around a wheel",
      "Thinking a screw is only for nails; it is an inclined plane wrapped around a cylinder",
      "Confusing a wedge with a lever; a wedge splits or holds things apart",
    ],
    realLifeLink:
      "A bicycle uses a wheel and axle, levers in its brakes and a screw on its pedals. Builders use ramps and pulleys to lift heavy materials, and knives and axes are wedges we use every day.",
    diagrams: [machineTable(false), machineNet(false), img(IMG.machines, "Simple machines in use", "Machines make lifting and moving easier.")],
  },
  principles: [
    {
      kind: "definition",
      title: "Simple machine",
      statement:
        "A simple machine is a machine with few parts that makes work easier.",
    },
    {
      kind: "principle",
      title: "Choosing a machine",
      statement:
        "Each simple machine is chosen for its job: levers and pulleys lift, inclined planes raise gradually, and wedges split.",
    },
  ],
  questions: [
    q1(
      "st5b-sm-01",
      "foundation",
      "What is a machine?",
      mcq(
        [
          "Anything that makes work easier",
          "Anything that is very heavy",
          "A kind of animal",
          "Only electric devices",
        ],
        0,
      ),
      "Anything that makes work easier",
      [
        "Machines reduce the effort needed to do work.",
        "Recall the definition.",
      ],
    ),
    q1(
      "st5b-sm-02",
      "foundation",
      "Name the six simple machines.",
      text([
        "lever pulley inclined plane wheel and axle screw wedge",
        "lever, pulley, inclined plane, wheel and axle, screw, wedge",
        "lever pulley plane wheel screw wedge",
      ]),
      "Lever, pulley, inclined plane, wheel and axle, screw, wedge",
      ["The six simple machines are listed.", "Recall all six."],
    ),
    q1(
      "st5b-sm-03",
      "foundation",
      "What is the fixed point on which a lever turns called?",
      text(["fulcrum", "the fulcrum"]),
      "Fulcrum",
      [
        "The fulcrum is the fixed turning point of a lever.",
        "Recall the lever part.",
      ],
    ),
    q1(
      "st5b-sm-04",
      "foundation",
      "What is a pulley mainly used for?",
      mcq(
        ["To cut wood",
          "To lift and lower loads with a rope",
          "To hold things apart",
          "To measure distance"],
        1,
      ),
      "To lift and lower loads with a rope",
      ["A pulley lifts loads using a rope.", "Recall the job of a pulley."],
    ),
    q1(
      "st5b-sm-05",
      "foundation",
      "Name one example of an inclined plane.",
      text(["ramp", "slope", "a ramp", "ladder"]),
      "A ramp (or slope)",
      [
        "Ramps and ladders are inclined planes.",
        "Give one correct example.",
      ],
    ),
    q1(
      "st5b-sm-06",
      "foundation",
      "Which of these is a wheel and axle?",
      mcq(
        ["A flag pole rope",
          "A bicycle wheel",
          "A doorstop",
          "A screw in a wall"],
        1,
      ),
      "A bicycle wheel",
      [
        "A wheel fixed to a rod is a wheel and axle.",
        "Match the example to the machine.",
      ],
    ),
    q1(
      "st5b-sm-07",
      "foundation",
      "A screw is made by wrapping which simple machine around a cylinder?",
      mcq(
        ["A pulley",
          "An inclined plane",
          "A wedge",
          "A lever"],
        1,
      ),
      "An inclined plane",
      [
        "A screw is an inclined plane wrapped around a cylinder.",
        "Recall how a screw is made.",
      ],
    ),
    q1(
      "st5b-sm-08",
      "foundation",
      "Name one example of a wedge.",
      text(["knife", "axe", "doorstop", "a knife", "an axe"]),
      "A knife (or axe, doorstop)",
      [
        "Knives, axes and doorstops are wedges.",
        "Give one correct example.",
      ],
    ),
    q1(
      "st5b-sm-09",
      "standard",
      "Use the table. What is missing for a wedge?",
      mcq(
        [
          "Knife",
          "Rope and wheel",
          "Ramp",
          "Seesaw"],
        0,
      ),
      "Knife",
      [
        "A knife is a wedge that splits things.",
        "Read the wedge row of the table.",
      ],
      machineTable(true),
    ),
    q1(
      "st5b-sm-10",
      "standard",
      "Which of these is a FIRST class lever (fulcrum between load and effort)?",
      mcq(
        ["Wheelbarrow",
          "Tongs",
          "Seesaw",
          "Fishing rod"],
        2,
      ),
      "Seesaw",
      [
        "In a seesaw the fulcrum sits between the load and the effort.",
        "Check where the fulcrum is.",
      ],
    ),
    q1(
      "st5b-sm-11",
      "standard",
      "A wheelbarrow is which class of lever?",
      mcq(
        ["First class",
          "Second class",
          "Third class",
          "Not a lever"],
        1,
      ),
      "Second class",
      [
        "In a wheelbarrow the load sits between the fulcrum and the effort.",
        "Identify the lever class.",
      ],
    ),
    q1(
      "st5b-sm-12",
      "standard",
      "Which of these is a THIRD class lever?",
      mcq(
        ["Seesaw",
          "Wheelbarrow",
          "Tweezers",
          "Nutcracker"],
        2,
      ),
      "Tweezers",
      [
        "In tweezers the effort is between the fulcrum and the load.",
        "Check where the effort is applied.",
      ],
    ),
    q1(
      "st5b-sm-13",
      "standard",
      "Why is a long ramp easier to use than a short steep ramp to the same height?",
      mcq(
        [
          "The long ramp is stronger",
          "The load travels a longer distance, so less effort is needed at each push",
          "The short ramp uses more force",
          "There is no difference",
        ],
        1,
      ),
      "The load travels a longer distance, so less effort is needed at each push",
      [
        "An inclined plane spreads the work over distance.",
        "Relate ramp length to effort.",
      ],
    ),
    q1(
      "st5b-sm-14",
      "standard",
      "What does a fixed pulley mainly do?",
      mcq(
        ["Reduces the weight completely",
          "Changes the direction of the pull",
          "Creates electricity",
          "Cuts the rope"],
        1,
      ),
      "Changes the direction of the pull",
      [
        "A fixed pulley lets you pull down to lift a load up.",
        "Recall the job of a fixed pulley.",
      ],
    ),
    q1(
      "st5b-sm-15",
      "standard",
      "Why do we use screws to join wood instead of just pressing pieces together?",
      mcq(
        [
          "Screws are colourful",
          "The screw's thread grips the wood and holds the pieces firmly",
          "Screws make wood lighter",
          "Screws reduce friction only",
        ],
        1,
      ),
      "The screw's thread grips the wood and holds the pieces firmly",
      [
        "The inclined thread of a screw grips the material.",
        "Relate the screw to holding.",
      ],
    ),
    q1(
      "st5b-sm-16",
      "standard",
      "A builder pushes a heavy load up a ramp instead of lifting it straight up. Why is this easier?",
      mcq(
        [
          "The ramp makes the load lighter",
          "The ramp spreads the work over a longer distance, so less force is needed",
          "The ramp removes gravity",
          "The load does not move",
        ],
        1,
      ),
      "The ramp spreads the work over a longer distance, so less force is needed",
      [
        "An inclined plane reduces the effort needed.",
        "Relate the ramp to effort.",
      ],
    ),
    q1(
      "st5b-sm-17",
      "standard",
      "A wedge is best described as…",
      mcq(
        ["Two inclined planes joined together",
          "A wheel with a rope",
          "A bar on a fulcrum",
          "A sloping garden path only"],
        0,
      ),
      "Two inclined planes joined together",
      [
        "A wedge splits material by pushing surfaces apart.",
        "Recall the structure of a wedge.",
      ],
    ),
    q1(
      "st5b-sm-18",
      "advanced",
      "Use the chart. A worker must lift a heavy bucket of water from a well. Which simple machine should he use and why?",
      mcq(
        [
          "A wedge, because it splits",
          "A pulley, because it lifts loads with a rope",
          "An inclined plane, because it is a ramp",
          "A screw, because it holds things"],
        1,
      ),
      "A pulley, because it lifts loads with a rope",
      [
        "Lifting a load with a rope is the job of a pulley.",
        "Follow the decision chart.",
      ],
      machineNet(false),
    ),
    bq({
      key: "st5b-sm-19",
      difficulty: "advanced",
      prompt:
        "A wheelbarrow and tweezers are both levers. State the class of each and explain how you decided.",
      answer: mcq(
        [
          "Wheelbarrow is second class, tweezers are third class",
          "Both are first class",
          "Wheelbarrow is third class, tweezers are second class",
          "Neither is a lever"],
        0,
      ),
      finalAnswer:
        "Wheelbarrow is a second-class lever; tweezers are a third-class lever",
      steps: [
        [
          "In a wheelbarrow the load is between the wheel (fulcrum) and the handles (effort), so it is second class.",
          "Identify the wheelbarrow class.",
          "M1",
        ],
        [
          "In tweezers the effort is between the joined end (fulcrum) and the tips holding the load, so it is third class.",
          "Identify the tweezers class.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "st5b-sm-20",
      difficulty: "advanced",
      prompt:
        "Explain why moving a heavy box up a long gentle ramp needs less force than lifting it straight up.",
      answer: mcq(
        [
          "The ramp makes the box lighter",
          "The same work is spread over a longer distance, so the force needed at each push is smaller",
          "The ramp removes gravity",
          "The box moves faster"],
        1,
      ),
      finalAnswer:
        "The ramp spreads the work over a longer distance, so less force is needed",
      steps: [
        [
          "The box must reach the same height either way.",
          "State what stays the same.",
          "M1",
        ],
        [
          "Over a longer distance the same work needs a smaller force.",
          "Explain the trade-off of an inclined plane.",
          "A1",
        ],
      ],
    }),
    q1(
      "st5b-sm-21",
      "advanced",
      "Why does a screw hold wood better than a smooth nail of the same length?",
      mcq(
        [
          "The screw is always bigger",
          "The screw's inclined thread grips the wood and resists being pulled out",
          "The screw has no thread",
          "The nail is a pulley"],
        1,
      ),
      "The screw's inclined thread grips the wood and resists being pulled out",
      [
        "The thread acts like an inclined plane gripping the wood.",
        "Relate the screw thread to holding power.",
      ],
    ),
    q1(
      "st5b-sm-22",
      "advanced",
      "A flag on a tall pole is raised by pulling a rope. Which simple machine is used and what does it do?",
      mcq(
        [
          "A lever that cuts the rope",
          "A pulley that changes the direction of the pull to lift the flag",
          "A wedge that splits the pole",
          "A wheel and axle that measures height"],
        1,
      ),
      "A pulley that changes the direction of the pull to lift the flag",
      [
        "A rope around a wheel is a pulley used for lifting.",
        "Identify the machine and its job.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Food chains and food webs                                        */
/* ------------------------------------------------------------------ */

const foodChains = makeConcept({
  slug: "g5-food-chains-and-food-webs",
  title: "Food chains and food webs",
  summary:
    "Describe food chains and food webs, name producers, consumers and decomposers, and explain how energy flows.",
  lesson: {
    objectives: [
      "Define a food chain and a food web",
      "Name producers, consumers and decomposers with examples",
      "Read the direction of energy flow in a food chain",
      "Explain what happens when a link in a food chain is removed",
    ],
    explanation: [
      "A food chain is a sequence showing what eats what in an environment. It always starts with a producer, usually a green plant that makes its own food using sunlight. The energy then passes to herbivores (plant-eaters), then to carnivores (meat-eaters) and finally to top carnivores.",
      "Consumers are organisms that cannot make their own food and must eat other organisms. Herbivores eat plants, carnivores eat other animals and omnivores eat both. Decomposers such as bacteria, fungi and earthworms break down dead plants and animals, returning nutrients to the soil for new plants.",
      "Arrows in a food chain point in the direction energy flows: from the food towards the feeder. For example grass to grasshopper to frog to snake means the grasshopper eats grass, the frog eats the grasshopper and the snake eats the frog.",
      "In nature, animals eat many things and are eaten by many predators, so food chains join into a food web. If one link is removed, the populations of the organisms linked to it change: removing snakes lets frogs increase, and removing plants starves the whole chain.",
    ],
    keyFacts: [
      {
        title: "Food chain",
        statement: "A sequence showing who eats whom in an environment.",
      },
      {
        title: "Producer",
        statement: "An organism, usually a plant, that makes its own food.",
      },
      {
        title: "Decomposer",
        statement: "An organism that breaks down dead matter, like bacteria and fungi.",
      },
      {
        title: "Arrow direction",
        statement: "Arrows point from the food towards the feeder (energy flow).",
      },
    ],
    workedExample: {
      problem:
        "Put these organisms into a food chain: snake, grass, grasshopper, frog.",
      diagram: foodChainFlow,
      steps: [
        "Grass is the producer, so it comes first.",
        "The grasshopper eats grass, the frog eats the grasshopper and the snake eats the frog.",
        "Chain: grass, grasshopper, frog, snake.",
      ],
      answer: "Grass → grasshopper → frog → snake.",
    },
    commonMistakes: [
      "Pointing the arrow from eater to food instead of food to eater",
      "Putting an animal before the plant in a food chain",
      "Thinking decomposers are at the top of the chain; they break down all dead matter",
    ],
    realLifeLink:
      "The food we eat comes from food chains on farms and in the wild. Protecting plants and decomposers keeps soil fertile so farmers can keep growing food.",
    diagrams: [foodChainFlow, savannaFoodWeb],
  },
  principles: [
    {
      kind: "definition",
      title: "Food chain",
      statement:
        "A food chain is a sequence of organisms showing who eats whom.",
    },
    {
      kind: "principle",
      title: "Energy flow",
      statement:
        "Energy flows from the sun to producers to consumers; arrows point from food to feeder.",
    },
  ],
  questions: [
    q1(
      "st5b-ff-01",
      "foundation",
      "What is a food chain?",
      mcq(
        [
          "A sequence showing who eats whom",
          "A list of animals in a zoo",
          "A kind of cooking stove",
          "A rope for tying animals"],
        0,
      ),
      "A sequence showing who eats whom",
      ["A food chain shows feeding relationships.", "Recall the definition."],
    ),
    q1(
      "st5b-ff-02",
      "foundation",
      "What is a producer?",
      text(["a plant", "plants", "an organism that makes its own food"]),
      "An organism that makes its own food, usually a plant",
      ["Producers make their own food.", "Recall the definition."],
    ),
    q1(
      "st5b-ff-03",
      "foundation",
      "Which group of organisms makes its own food?",
      text(["producers", "plants", "green plants"]),
      "Producers (plants)",
      ["Plants trap sunlight to make food.", "Identify the group."],
    ),
    q1(
      "st5b-ff-04",
      "foundation",
      "What always comes first in a food chain?",
      text(["a producer", "a plant", "producers"]),
      "A producer (plant)",
      ["Every food chain starts with a producer.", "Recall the start of a chain."],
    ),
    q1(
      "st5b-ff-05",
      "foundation",
      "What is a consumer?",
      text(["an organism that eats other organisms", "an organism that cannot make its own food"]),
      "An organism that eats other organisms",
      ["Consumers must eat to get energy.", "Recall the definition."],
    ),
    q1(
      "st5b-ff-06",
      "foundation",
      "What does a herbivore eat?",
      mcq(
        ["Other animals",
          "Dead wood only",
          "Plants",
          "Nothing"],
        2,
      ),
      "Plants",
      ["Herbivores eat plants.", "Recall what herbivores eat."],
    ),
    q1(
      "st5b-ff-07",
      "foundation",
      "What does a carnivore eat?",
      mcq(
        ["Plants",
          "Other animals",
          "Soil",
          "Water only"],
        1,
      ),
      "Other animals",
      ["Carnivores eat other animals.", "Recall what carnivores eat."],
    ),
    q1(
      "st5b-ff-08",
      "foundation",
      "In a food chain arrow, which way does the energy flow?",
      text(["to the feeder", "from the food to the eater", "from food to feeder"]),
      "From the food towards the feeder",
      ["Arrows show the direction of energy flow.", "Recall arrow direction."],
    ),
    q1(
      "st5b-ff-09",
      "standard",
      "Put these in a food chain: frog, snake, grass, grasshopper.",
      mcq(
        ["Snake, frog, grasshopper, grass",
          "Grass, grasshopper, frog, snake",
          "Grasshopper, grass, snake, frog",
          "Frog, grass, snake, grasshopper"],
        1,
      ),
      "Grass, grasshopper, frog, snake",
      [
        "Producer first, then each feeder.",
        "Order the chain from plant to top carnivore.",
      ],
      foodChainFlow,
    ),
    q1(
      "st5b-ff-10",
      "standard",
      "In the chain grass, zebra, lion, which organism is the producer?",
      text(["grass", "the grass"]),
      "Grass",
      [
        "Grass makes its own food, so it is the producer.",
        "Identify the producer.",
      ],
    ),
    q1(
      "st5b-ff-11",
      "standard",
      "In the chain grass, grasshopper, frog, snake, which is the top carnivore?",
      text(["snake", "the snake"]),
      "Snake",
      [
        "The snake eats the frog and nothing in the chain eats it.",
        "Identify the top carnivore.",
      ],
    ),
    q1(
      "st5b-ff-12",
      "standard",
      "Name two decomposers.",
      text([
        "bacteria and fungi",
        "fungi and bacteria",
        "earthworms and bacteria",
        "bacteria fungi earthworms",
      ]),
      "Bacteria and fungi (or earthworms)",
      [
        "Decomposers break down dead matter.",
        "Give two correct examples.",
      ],
    ),
    q1(
      "st5b-ff-13",
      "standard",
      "What is the main job of decomposers?",
      mcq(
        ["To catch prey",
          "To break down dead plants and animals and return nutrients to the soil",
          "To make sunlight",
          "To pollinate flowers only"],
        1,
      ),
      "To break down dead plants and animals and return nutrients to the soil",
      [
        "Decomposers recycle nutrients.",
        "Recall the role of decomposers.",
      ],
    ),
    q1(
      "st5b-ff-14",
      "standard",
      "What is a food web?",
      mcq(
        ["One simple food chain",
          "Many food chains joined together",
          "A net for catching fish",
          "A spider's home"],
        1,
      ),
      "Many food chains joined together",
      [
        "Animals eat many things, so chains join into a web.",
        "Recall the definition of a food web.",
      ],
    ),
    q1(
      "st5b-ff-15",
      "standard",
      "Use the flow chart. What gives the first energy to the food chain?",
      mcq(
        ["The soil",
          "The sun",
          "The frog",
          "The snake"],
        1,
      ),
      "The sun",
      [
        "The sun's energy is trapped by producers.",
        "Follow the start of the energy path.",
      ],
      foodChainFlow,
    ),
    q1(
      "st5b-ff-16",
      "standard",
      "If all the snakes in a grassland are killed, what is likely to happen to the frog population?",
      mcq(
        ["It will decrease",
          "It will stay the same",
          "It will increase because nothing eats the frogs",
          "It will move to the sea"],
        2,
      ),
      "It will increase because nothing eats the frogs",
      [
        "Removing a predator lets prey increase.",
        "Predict the effect on the chain.",
      ],
    ),
    q1(
      "st5b-ff-17",
      "standard",
      "In the food web, which animal eats both the grasshopper and can be eaten by the lion?",
      mcq(
        ["Grass",
          "Zebra",
          "Frog",
          "Hawk"],
        2,
      ),
      "Frog",
      [
        "The frog eats the grasshopper; check the web links.",
        "Read the food web carefully.",
      ],
      savannaFoodWeb,
    ),
    q1(
      "st5b-ff-18",
      "advanced",
      "Why do food chains usually have only four or five links?",
      mcq(
        [
          "Because there are few animals",
          "Because energy is lost at each feeding step, so too little remains for more links",
          "Because plants are weak",
          "Because decomposers eat everything"],
        1,
      ),
      "Because energy is lost at each feeding step, so too little remains for more links",
      [
        "Only part of the energy passes to the next feeder.",
        "Explain the limit on chain length.",
      ],
    ),
    bq({
      key: "st5b-ff-19",
      difficulty: "advanced",
      prompt:
        "Explain what would happen to a food chain if all the green plants were removed.",
      answer: mcq(
        [
          "Nothing would change",
          "The herbivores would starve, then the carnivores, and the whole chain would collapse",
          "Only the decomposers would die",
          "The chain would grow faster"],
        1,
      ),
      finalAnswer:
        "Herbivores starve first, then carnivores, so the whole chain collapses",
      steps: [
        [
          "Plants are the producers that make food for the whole chain.",
          "Identify the role of producers.",
          "M1",
        ],
        [
          "Without plants the herbivores have no food, and the effects spread up the chain.",
          "Explain the knock-on effect.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "st5b-ff-20",
      difficulty: "advanced",
      prompt:
        "Why is a food web a better description of nature than a single food chain? Give two reasons.",
      answer: mcq(
        [
          "Because most animals eat many kinds of food and are eaten by many predators",
          "Because food webs have no arrows",
          "Because food chains are always wrong",
          "Because decomposers do not exist"],
        0,
      ),
      finalAnswer:
        "Because animals eat many foods and have many predators, so chains join into a web",
      steps: [
        [
          "Most consumers eat more than one kind of organism.",
          "First reason.",
          "M1",
        ],
        [
          "Most organisms are eaten by more than one predator, so chains join.",
          "Second reason.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid reasons."],
    }),
    q1(
      "st5b-ff-21",
      "advanced",
      "Use the food web. If the grasshopper population falls, which animal is most directly affected as its food supply drops?",
      mcq(
        ["The lion",
          "The frog",
          "The zebra",
          "The grass"],
        1,
      ),
      "The frog",
      [
        "The frog eats the grasshopper directly.",
        "Follow the link in the web.",
      ],
      savannaFoodWeb,
    ),
    q1(
      "st5b-ff-22",
      "advanced",
      "Why do decomposers matter to farmers?",
      mcq(
        [
          "They eat the crops",
          "They break down dead matter and return nutrients to the soil for new plants",
          "They pollinate flowers only",
          "They make the soil hard"],
        1,
      ),
      "They break down dead matter and return nutrients to the soil for new plants",
      [
        "Decomposers keep soil fertile.",
        "Relate decomposers to farming.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Habitats and adaptation                                          */
/* ------------------------------------------------------------------ */

const habitats = makeConcept({
  slug: "g5-habitats-and-adaptation",
  title: "Habitats and adaptation",
  summary:
    "Define a habitat, name the main habitat types, describe adaptations of animals to their habitats, and explain habitat conservation.",
  lesson: {
    objectives: [
      "Define a habitat and give examples of habitat types",
      "Describe how animals are adapted to their habitats",
      "Match animals to their habitats",
      "Explain why conserving habitats matters",
    ],
    explanation: [
      "A habitat is the natural home of an organism, the place where it lives, finds food, water and shelter. The main habitat types are forests, grasslands, deserts, mountains, rivers and lakes, and the sea.",
      "An adaptation is a body feature or behaviour that helps an organism survive in its habitat. A camel's hump stores fat that gives water and energy in the desert, webbed feet help a frog swim, thick fur keeps a polar bear warm, and sharp eyesight helps an eagle spot prey from far away.",
      "Every habitat has a balance: it must provide food, water, air and shelter for its organisms. If the habitat is destroyed by cutting trees, pollution or building, the animals lose their home and food and may die or move away.",
      "We must conserve habitats by planting trees, avoiding pollution, not hunting protected animals and keeping rivers clean. Healthy habitats give us clean air, water, food and medicines.",
    ],
    keyFacts: [
      {
        title: "Habitat",
        statement: "The natural home where an organism lives, feeds and shelters.",
      },
      {
        title: "Adaptation",
        statement: "A body feature or behaviour that helps survival in a habitat.",
      },
      {
        title: "Habitat needs",
        statement: "Food, water, air and shelter.",
      },
      {
        title: "Conservation",
        statement: "Protecting habitats so organisms and people can thrive.",
      },
    ],
    workedExample: {
      problem:
        "A camel lives in the desert. Name two adaptations that help it survive there.",
      diagram: habitatTable(false),
      steps: [
        "The camel's hump stores fat that can be used for energy and water.",
        "Its long legs and wide feet keep it off the hot sand.",
        "These adaptations suit the hot, dry desert.",
      ],
      answer: "Fat-storing hump and long legs for the hot desert.",
    },
    commonMistakes: [
      "Thinking an adaptation is anything the animal does; it must help survival in the habitat",
      "Saying all animals can live in any habitat; each is adapted to a specific one",
      "Thinking habitats only matter to animals; people also depend on them",
    ],
    realLifeLink:
      "Kenya's forests, savannas and rivers support crops, livestock, clean water and tourism. Cutting forests or polluting rivers harms both wildlife and people.",
    diagrams: [habitatTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Habitat",
      statement:
        "A habitat is the natural environment where an organism lives and finds what it needs.",
    },
    {
      kind: "principle",
      title: "Adaptation",
      statement:
        "Adaptations are features or behaviours that help an organism survive in its habitat.",
    },
  ],
  questions: [
    q1(
      "st5b-ha-01",
      "foundation",
      "What is a habitat?",
      text(["where an organism lives", "the natural home of an organism", "a place where an animal lives"]),
      "The natural home where an organism lives",
      [
        "A habitat provides food, water, air and shelter.",
        "Recall the definition of habitat.",
      ],
    ),
    q1(
      "st5b-ha-02",
      "foundation",
      "Which of these is a habitat type?",
      mcq(
        ["A kitchen",
          "A desert",
          "A pencil",
          "A school bag"],
        1,
      ),
      "A desert",
      ["Deserts are natural habitats.", "Pick the natural habitat."],
    ),
    q1(
      "st5b-ha-03",
      "foundation",
      "Name one animal that lives in a forest habitat.",
      text(["monkey", "lion", "parrot", "a monkey", "a lion"]),
      "A monkey (or lion, parrot)",
      [
        "Monkeys, lions and parrots live in forests.",
        "Give one correct example.",
      ],
    ),
    q1(
      "st5b-ha-04",
      "foundation",
      "What is an adaptation?",
      mcq(
        [
          "Any movement an animal makes",
          "A body feature or behaviour that helps survival in a habitat",
          "A kind of food",
          "A place to sleep"],
        1,
      ),
      "A body feature or behaviour that helps survival in a habitat",
      [
        "Adaptations help organisms survive where they live.",
        "Recall the definition.",
      ],
    ),
    q1(
      "st5b-ha-05",
      "foundation",
      "What does a camel's hump store?",
      mcq(
        ["Water only",
          "Fat that gives energy and water in the desert",
          "Food for birds",
          "Sand"],
        1,
      ),
      "Fat that gives energy and water in the desert",
      [
        "The hump stores fat used when food and water are scarce.",
        "Recall the function of the hump.",
      ],
    ),
    q1(
      "st5b-ha-06",
      "foundation",
      "What do fish use to breathe in their water habitat?",
      text(["gills", "gill"]),
      "Gills",
      ["Gills take oxygen from water.", "Identify the adaptation."],
    ),
    q1(
      "st5b-ha-07",
      "foundation",
      "Why do polar bears have thick fur?",
      mcq(
        [
          "To look big",
          "To keep warm in cold habitats",
          "To catch fish",
          "To swim faster"],
        1,
      ),
      "To keep warm in cold habitats",
      [
        "Thick fur insulates against the cold.",
        "Relate fur to the cold habitat.",
      ],
    ),
    q1(
      "st5b-ha-08",
      "foundation",
      "What must every habitat provide for its organisms?",
      text(["food water air shelter", "food, water, air and shelter"]),
      "Food, water, air and shelter",
      [
        "Habitats must supply the basics for survival.",
        "List what a habitat provides.",
      ],
    ),
    q1(
      "st5b-ha-09",
      "standard",
      "Use the table. What is missing for the frog's adaptation?",
      mcq(
        [
          "Feathers",
          "Webbed feet and moist skin",
          "Thick fur",
          "A hump"],
        1,
      ),
      "Webbed feet and moist skin",
      [
        "Webbed feet help frogs swim and moist skin helps them breathe.",
        "Read the frog row of the table.",
      ],
      habitatTable(true),
    ),
    q1(
      "st5b-ha-10",
      "standard",
      "Which animal is best matched to a river habitat?",
      mcq(
        ["Camel",
          "Crocodile",
          "Polar bear",
          "Ostrich"],
        1,
      ),
      "Crocodile",
      [
        "Crocodiles live and hunt in rivers.",
        "Match the animal to its habitat.",
      ],
    ),
    q1(
      "st5b-ha-11",
      "standard",
      "Why do desert plants often have deep roots or sharp spines?",
      mcq(
        [
          "To attract birds",
          "Deep roots reach water and spines reduce water loss",
          "To make them taller",
          "To look green"],
        1,
      ),
      "Deep roots reach water and spines reduce water loss",
      [
        "Desert plants are adapted to find and save water.",
        "Relate plant features to the desert.",
      ],
    ),
    q1(
      "st5b-ha-12",
      "standard",
      "Why do animals in cold habitats often have a layer of fat under the skin?",
      mcq(
        [
          "To store food for summer",
          "Blubber insulates the body and keeps it warm",
          "To help them fly",
          "To make them heavy"],
        1,
      ),
      "Blubber insulates the body and keeps it warm",
      [
        "Fat under the skin traps heat.",
        "Relate blubber to cold habitats.",
      ],
    ),
    q1(
      "st5b-ha-13",
      "standard",
      "Why do frogs have long, strong hind legs?",
      mcq(
        [
          "To climb trees",
          "To jump and swim in their water and land habitat",
          "To dig deep burrows",
          "To fly short distances"],
        1,
      ),
      "To jump and swim in their water and land habitat",
      [
        "Hind legs help frogs hop on land and swim in water.",
        "Relate legs to the habitat.",
      ],
    ),
    q1(
      "st5b-ha-14",
      "standard",
      "What is the job of webbed feet on water birds and frogs?",
      mcq(
        [
          "To grip rocks",
          "To help them swim and move on soft mud",
          "To scratch parasites",
          "To look colourful"],
        1,
      ),
      "To help them swim and move on soft mud",
      [
        "Webbed feet push against water and mud.",
        "Relate webbed feet to water.",
      ],
    ),
    q1(
      "st5b-ha-15",
      "standard",
      "Many night animals have large eyes. What habitat feature does this adapt them to?",
      mcq(
        [
          "Bright sunlight",
          "Darkness, so they can see well at night",
          "Very cold weather",
          "High mountains"],
        1,
      ),
      "Darkness, so they can see well at night",
      [
        "Large eyes gather more light in the dark.",
        "Relate eyes to a night habitat.",
      ],
    ),
    q1(
      "st5b-ha-16",
      "standard",
      "What happens to animals when their habitat is destroyed?",
      mcq(
        [
          "They grow stronger",
          "They lose food, water and shelter and may die or move away",
          "They make new habitats instantly",
          "Nothing happens"],
        1,
      ),
      "They lose food, water and shelter and may die or move away",
      [
        "A destroyed habitat cannot meet the animals' needs.",
        "Relate habitat loss to survival.",
      ],
    ),
    q1(
      "st5b-ha-17",
      "standard",
      "Which is NOT a way to conserve a habitat?",
      mcq(
        ["Planting trees",
          "Keeping rivers clean",
          "Cutting down the whole forest for timber",
          "Protecting animals from hunters"],
        2,
      ),
      "Cutting down the whole forest for timber",
      [
        "Deforestation destroys habitats.",
        "Spot the harmful action.",
      ],
    ),
    bq({
      key: "st5b-ha-18",
      difficulty: "advanced",
      prompt:
        "Explain two adaptations of a camel that help it survive in the desert.",
      answer: mcq(
        [
          "Its hump stores fat for energy and water, and its wide feet keep it off the hot sand",
          "It has feathers and lays eggs",
          "It has gills for breathing",
          "It has a shell for protection"],
        0,
      ),
      finalAnswer:
        "The hump stores fat for energy and water, and wide feet keep it off the hot sand",
      steps: [
        [
          "The hump stores fat that gives energy and some water when food is scarce.",
          "First desert adaptation.",
          "M1",
        ],
        [
          "Wide feet spread the weight so the camel does not sink in sand, and long legs keep the body off the hot ground.",
          "Second desert adaptation.",
          "A1",
        ],
      ],
    }),
    q1(
      "st5b-ha-19",
      "advanced",
      "An animal with long legs, sharp eyes and a lean body is moved from a forest to an open grassland. Why might these features help it there?",
      mcq(
        [
          "They help it spot prey and run from predators across open land",
          "They help it breathe underwater",
          "They help it store fat in cold weather",
          "They help it climb trees"],
        0,
      ),
      "They help it spot prey and run from predators across open land",
      [
        "Open grassland rewards speed and good eyesight.",
        "Relate the features to the new habitat.",
      ],
    ),
    bq({
      key: "st5b-ha-20",
      difficulty: "advanced",
      prompt:
        "Why is it important for people to conserve habitats? Give two reasons.",
      answer: mcq(
        [
          "Habitats provide clean air, water, food and medicines for people",
          "Habitats are only for animals",
          "Habitats make buildings cheaper",
          "Habitats have no value"],
        0,
      ),
      finalAnswer:
        "Habitats give clean air, water, food and medicines that people depend on",
      steps: [
        [
          "Forests and wetlands clean the air and water people use.",
          "First reason people benefit.",
          "M1",
        ],
        [
          "Many foods and medicines come from wild habitats.",
          "Second reason people benefit.",
          "A1",
        ],
      ],
    }),
    q1(
      "st5b-ha-21",
      "advanced",
      "A fish is taken out of water and placed in a desert. Predict what would happen and explain using adaptations.",
      mcq(
        [
          "It would thrive because deserts are hot",
          "It would struggle because its gills cannot breathe air and it has no desert adaptations like water storage",
          "It would grow feathers",
          "It would dig a well"],
        1,
      ),
      "It would struggle because its gills cannot breathe air and it has no desert adaptations",
      [
        "A fish is adapted only to water.",
        "Apply the idea of habitat-specific adaptation.",
      ],
    ),
    bq({
      key: "st5b-ha-22",
      difficulty: "advanced",
      prompt:
        "Your class wants to protect a small forest near the school. Suggest two actions and explain how each helps the habitat.",
      answer: text([
        "plant trees",
        "stop littering",
        "do not cut trees",
        "keep the river clean",
        "protect animals",
        "avoid fires",
      ]),
      finalAnswer: "e.g. Planting trees restores cover; stopping littering keeps soil and water clean",
      steps: [
        [
          "Planting trees restores shade, food and shelter for animals.",
          "First protective action with reason.",
          "M1",
        ],
        [
          "Stopping littering or keeping water clean prevents pollution that harms habitat life.",
          "Second protective action with reason.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid conservation actions with reasons."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const scitech5ExpandB: StrandSeed = {
  slug: "forces-machines-and-the-environment",
  title: "Forces, Simple Machines and the Environment",
  subStrands: [
    {
      slug: "forces-and-simple-machines",
      title: "Forces and Simple Machines",
      description:
        "Describe friction and gravity, and name and use the six simple machines.",
      concepts: [frictionGravity, simpleMachines],
    },
    {
      slug: "living-things-and-their-environment",
      title: "Living Things and their Environment",
      description:
        "Describe food chains and food webs, habitats and adaptations, and habitat conservation.",
      concepts: [foodChains, habitats],
    },
  ],
};
