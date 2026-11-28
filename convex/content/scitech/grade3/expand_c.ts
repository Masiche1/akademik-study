import { bq, flow, ring, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 3 Science and Technology — expansion strand C.
 * Covers new topics: the human body and its systems, forces, motion and
 * friction, light and electricity, and the environment and climate.
 * Question keys are prefixed "st3c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const bodyTable = table(
  ["Body part / system", "What it does"],
  [
    ["Heart", "Pumps blood around the body"],
    ["Lungs", "Take in air (oxygen) for breathing"],
    ["Stomach", "Digests food so the body can use it"],
    ["Skeleton (bones)", "Supports the body and protects organs"],
    ["Skin", "Covers the body and senses touch"],
  ],
  "Parts of the human body and what they do",
);

const sensesTable = table(
  ["Sense", "Body part used", "Example"],
  [
    ["Sight", "Eyes", "Seeing a bird in a tree"],
    ["Hearing", "Ears", "Hearing a bell ring"],
    ["Smell", "Nose", "Smelling food cooking"],
    ["Taste", "Tongue", "Tasting sweet mango"],
    ["Touch", "Skin", "Feeling hot and cold"],
  ],
  "The five senses",
);

const forcesTable = table(
  ["Kind of force or motion", "Example"],
  [
    ["Push", "Pushing a shopping trolley or a door open"],
    ["Pull", "Pulling a door, drawing water from a well"],
    ["Gravity", "Things falling down to the ground"],
    ["Friction", "A ball slowing down on rough ground"],
    ["Magnetism", "A magnet pulling iron nails"],
  ],
  "Forces we meet every day",
);

const lightTable = table(
  ["Object", "Makes its own light?", "Example"],
  [
    ["Sun", "Yes — a natural light source", "Daylight"],
    ["Fire / candle", "Yes — gives out light and heat", "A lit candle"],
    ["Electric bulb", "Yes — uses electricity", "A torch bulb"],
    ["Moon", "No — reflects sunlight", "Moonlight"],
    ["Mirror", "No — reflects light", "Seeing your face"],
  ],
  "Light sources and reflectors",
);

const electricityTable = table(
  ["Item", "Safe or unsafe use"],
  [
    ["Touching a socket or bare wire", "Unsafe — can cause a shock"],
    ["Using a dry stick to move a wire", "Safer than using hands"],
    ["Playing near electrical poles", "Unsafe — wires are high and dangerous"],
    ["Switching off before repairing", "Safe — stops the flow of current"],
  ],
  "Using electricity safely",
);

const envTable = table(
  ["Environmental problem", "Cause", "What we can do"],
  [
    ["Air and water pollution", "Smoke, chemicals, rubbish", "Use clean energy, dispose waste safely"],
    ["Deforestation", "Cutting trees without planting more", "Plant trees; use firewood wisely"],
    ["Soil erosion", "Wind and water washing away soil", "Plant trees, use terraces, cover soil"],
    ["Climate change", "Too much greenhouse gas in the air", "Reduce burning; protect forests"],
  ],
  "Environmental problems and solutions",
);

const waterCycleFlow = ring(
  "The water cycle",
  [
    ["Evaporation", "The sun heats water in rivers, lakes and seas; it rises as vapour."],
    ["Condensation", "The vapour cools high in the sky and forms clouds."],
    ["Precipitation", "Water falls as rain, hail or snow."],
    ["Collection", "Water gathers in rivers, lakes and the ground, ready to start again."],
  ],
  { caption: "Water keeps moving between the ground, the air and back again." },
);

/* ------------------------------------------------------------------ */
/* 1. The human body and its systems                                   */
/* ------------------------------------------------------------------ */

const humanBody = makeConcept({
  slug: "g3-human-body-systems",
  title: "The human body and its systems",
  summary:
    "Name the main body parts — heart, lungs, stomach, skeleton — and the five senses, and say what each does.",
  lesson: {
    objectives: [
      "Name the main organs: heart, lungs, stomach and skeleton",
      "Explain what each organ does",
      "Name the five senses and the body parts that help us sense",
    ],
    explanation: [
      "The human body is made of many parts working together like a team. The heart is a pump that pushes blood around the body, carrying food and oxygen to every part. The lungs take in air so the body can get oxygen; we breathe in through the nose and mouth. The stomach digests food, breaking it down so the body can use the nutrients.",
      "The skeleton is made of bones. It supports the body so we can stand and move, and it protects soft organs like the brain and heart. Muscles attached to bones let us move. Skin covers the whole body and helps us feel touch, hot and cold.",
      "We learn about the world through our five senses: sight (eyes), hearing (ears), smell (nose), taste (tongue) and touch (skin). Our brain receives messages from all the senses and tells the body what to do — like pulling a hand away from something hot.",
    ],
    keyFacts: [
      {
        title: "The heart",
        statement: "Pumps blood around the body, carrying food and oxygen.",
      },
      {
        title: "The lungs",
        statement: "Take in air so the body gets oxygen when we breathe.",
      },
      {
        title: "Skeleton and muscles",
        statement: "Bones support the body and protect organs; muscles help us move.",
      },
      {
        title: "The five senses",
        statement: "Sight, hearing, smell, taste and touch.",
      },
    ],
    workedExample: {
      problem: "Why do we breathe faster after running?",
      steps: [
        "Running makes muscles work harder and need more oxygen.",
        "The lungs take in more air to supply the extra oxygen.",
        "So we breathe faster to meet the body's needs.",
      ],
      answer: "The body needs more oxygen, so the lungs work faster.",
    },
    commonMistakes: [
      "Thinking the heart only beats when we are excited; it beats all the time",
      "Forgetting that we have five senses, not just sight and hearing",
      "Thinking bones grow muscles; muscles attach to bones but are different",
    ],
    realLifeLink:
      "When a Kenyan child runs to school, the heart pumps faster to carry oxygen, the lungs breathe harder, muscles pull the legs, and the eyes watch the road — all body systems working together.",
    diagrams: [bodyTable, sensesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Body system",
      statement:
        "A group of body parts that work together to do a job, like the heart and blood for circulation.",
    },
    {
      kind: "definition",
      title: "Sense organ",
      statement:
        "A body part that helps us sense the world — eyes, ears, nose, tongue and skin.",
    },
  ],
  questions: [
    q1(
      "st3c-body-01",
      "foundation",
      "What is the main job of the heart?",
      mcq(
        [
          "To digest food",
          "To pump blood around the body",
          "To take in air",
          "To help us see",
        ],
        1,
      ),
      "To pump blood around the body",
      ["The heart is a pump for blood.", "Blood carries food and oxygen to all parts."],
    ),
    q1(
      "st3c-body-02",
      "foundation",
      "Which organ takes in air when we breathe?",
      mcq(["The stomach", "The lungs", "The heart", "The skin"], 1),
      "The lungs",
      ["Lungs take in air (oxygen).", "We breathe in through the nose and mouth into the lungs."],
    ),
    q1(
      "st3c-body-03",
      "foundation",
      "What does the stomach do?",
      mcq(
        [
          "Pumps blood",
          "Digests food so the body can use it",
          "Holds the skeleton",
          "Helps us hear",
        ],
        1,
      ),
      "Digests food",
      ["The stomach breaks food down.", "The body then absorbs the nutrients."],
    ),
    q1(
      "st3c-body-04",
      "foundation",
      "The skeleton is made of...",
      mcq(["Muscles only", "Bones", "Skin", "Blood"], 1),
      "Bones",
      ["The skeleton is the framework of bones.", "It supports the body and protects organs."],
    ),
    q1(
      "st3c-body-05",
      "foundation",
      "Which sense do we use to see a bird in a tree?",
      mcq(["Hearing", "Sight", "Smell", "Taste"], 1),
      "Sight",
      ["We see with our eyes.", "Sight is one of the five senses."],
    ),
    q1(
      "st3c-body-06",
      "foundation",
      "We smell food cooking with our...",
      mcq(["Ears", "Eyes", "Nose", "Tongue"], 2),
      "Nose",
      ["The nose is the sense organ for smell.", "Smell warns us of food, smoke and danger."],
    ),
    q1(
      "st3c-body-07",
      "foundation",
      "How many senses do humans have?",
      mcq(["Two", "Three", "Five", "Ten"], 2),
      "Five",
      ["Sight, hearing, smell, taste and touch.", "Each has its own sense organ."],
    ),
    q1(
      "st3c-body-08",
      "foundation",
      "Which body part helps us taste whether food is sweet or sour?",
      mcq(["The nose", "The tongue", "The ears", "The fingers"], 1),
      "The tongue",
      ["The tongue senses sweet, sour, salty and bitter.", "Taste works together with smell."],
    ),
    q1(
      "st3c-body-11",
      "standard",
      "Look at the table. Which part pumps blood around the body?",
      mcq(["Lungs", "Stomach", "Heart", "Skin"], 2),
      "Heart",
      ["The heart is the blood pump.", "It is listed under what each part does."],
      bodyTable,
    ),
    q1(
      "st3c-body-12",
      "standard",
      "Why does the skeleton need protection?",
      mcq(
        [
          "So it can digest food",
          "Because bones support the body but soft organs inside need protection",
          "So we can breathe better",
          "It does not need protection",
        ],
        1,
      ),
      "It protects soft organs inside",
      ["The skull protects the brain; ribs protect the heart and lungs.", "Bones form a strong but careful frame."],
    ),
    q1(
      "st3c-body-13",
      "standard",
      "When you touch a hot cup and pull your hand away quickly, which parts worked together?",
      mcq(
        [
          "Only the eyes",
          "Skin (sensing heat), nerves and muscles moving the hand, guided by the brain",
          "Only the stomach",
          "Only the ears",
        ],
        1,
      ),
      "Skin senses heat; nerves and muscles act; brain decides",
      ["Touch is sensed by the skin.", "The brain tells the muscles to pull the hand away."],
    ),
    q1(
      "st3c-body-15",
      "standard",
      "Which pair of organs work together to give the body energy from food and air?",
      mcq(
        [
          "Heart and lungs",
          "Stomach and skeleton",
          "Skin and hair",
          "Eyes and ears",
        ],
        0,
      ),
      "Heart and lungs",
      ["The stomach digests food; the heart and lungs supply oxygen.", "Together they give the body energy."],
    ),
    q1(
      "st3c-body-17",
      "standard",
      "What is the job of the brain in the body?",
      mcq(
        [
          "To pump blood",
          "To receive messages from the senses and control what the body does",
          "To digest food",
          "To grow hair",
        ],
        1,
      ),
      "It controls the body using messages from the senses",
      ["The brain is the control centre.", "It tells muscles and organs what to do."],
    ),
    q1(
      "st3c-body-18",
      "standard",
      "Which is the correct order of food moving through the body after eating?",
      mcq(
        [
          "Stomach, mouth, intestines",
          "Mouth, stomach, intestines",
          "Intestines, stomach, mouth",
          "Heart, stomach, mouth",
        ],
        1,
      ),
      "Mouth, stomach, intestines",
      ["Food is chewed in the mouth.", "It is digested in the stomach, then absorbed in the intestines."],
    ),
    q1(
      "st3c-body-19",
      "advanced",
      "A person eats ugali and sukuma. Describe what happens to the food inside the body.",
      mcq(
        [
          "It stays in the mouth forever",
          "It is chewed, digested in the stomach, and nutrients absorbed to give energy",
          "It turns into air",
          "The heart digests it",
        ],
        1,
      ),
      "Chewed, digested, then absorbed for energy",
      ["Digestion breaks food into usable nutrients.", "The body uses them for energy and growth."],
    ),
    q1(
      "st3c-body-20",
      "advanced",
      "Why do doctors listen to your heartbeat and breathing when you are sick?",
      mcq(
        [
          "To check if your ears work",
          "Because the heart and lungs show how well the body is working",
          "To make you hungry",
          "Because bones make noise",
        ],
        1,
      ),
      "Heart and lungs show how well the body works",
      ["Heartbeat shows blood is circulating.", "Breathing shows oxygen is reaching the body."],
    ),
    bq({
      key: "st3c-body-21",
      difficulty: "standard",
      prompt: "Name two body parts and state what each one does.",
      answer: text([
        "heart pumps blood",
        "lungs breathe air",
        "stomach digests food",
        "skeleton supports",
        "brain controls",
        "skin senses touch",
        "muscles move",
      ]),
      finalAnswer: "e.g. The heart pumps blood; the lungs take in air",
      steps: [
        ["Name one body part and its job", "Heart pumps blood, lungs breathe, stomach digests, etc.", "M1"],
        ["Name a second body part and its job", "Any different correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct part-and-function pair, maximum two."],
    }),
    bq({
      key: "st3c-body-22",
      difficulty: "advanced",
      prompt: "Explain how the heart, lungs and stomach work together when you eat and then play football.",
      answer: text([
        "stomach digests food",
        "heart pumps blood",
        "lungs take in air",
        "oxygen to muscles",
        "energy for play",
      ]),
      finalAnswer:
        "The stomach digests food for energy; the heart pumps blood and the lungs supply oxygen so muscles can work",
      steps: [
        ["Explain the stomach's role", "It digests food into nutrients and energy.", "M1"],
        ["Explain the heart and lungs' role", "Heart pumps blood; lungs supply oxygen to working muscles.", "A1"],
        ["Link to playing", "Muscles need energy and oxygen to run and kick.", "A1"],
      ],
      notes: ["Award marks for each correct organ role and the link to activity."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Forces, motion and friction                                     */
/* ------------------------------------------------------------------ */

const forcesMotion = makeConcept({
  slug: "g3-forces-motion-friction",
  title: "Forces, motion and friction",
  summary:
    "Describe pushes and pulls, explain gravity and friction, and tell how forces make things move or stop.",
  lesson: {
    objectives: [
      "Give examples of push and pull forces",
      "Explain what gravity does",
      "Explain what friction does and when it helps or hinders",
    ],
    explanation: [
      "A force is a push or a pull. We push a door open, pull a drawer, kick a ball or lift a bucket. Forces can make things start moving, speed up, slow down, stop or change direction. A bigger push usually makes a ball travel further.",
      "Gravity is the force that pulls everything towards the Earth. It is why a ball thrown up comes down, why water flows downhill, and why we stay on the ground instead of floating away. Without gravity, a kicked ball would keep going straight forever.",
      "Friction is the force that acts when two surfaces rub together. It slows moving things down — a ball rolling on grass stops sooner than on smooth glass. Friction also lets us walk without slipping and lets tyres grip the road. Shoes with rough soles use friction to stop us sliding.",
    ],
    keyFacts: [
      {
        title: "Push and pull",
        statement:
          "Forces that move or stop things; a stronger push usually moves things further or faster.",
      },
      {
        title: "Gravity",
        statement:
          "The force pulling everything towards the Earth; makes objects fall down.",
      },
      {
        title: "Friction",
        statement:
          "The rubbing force between surfaces; it slows motion but also helps us grip and walk.",
      },
    ],
    workedExample: {
      problem: "Why does a ball roll further on a smooth floor than on rough grass?",
      steps: [
        "Friction acts between the ball and the ground.",
        "Rough grass creates more friction than smooth floor.",
        "More friction slows the ball faster, so it stops sooner.",
      ],
      answer: "Less friction on the smooth floor lets the ball roll further.",
    },
    commonMistakes: [
      "Thinking friction is always bad; it helps us walk and grip",
      "Thinking gravity only affects heavy things; it pulls on everything",
      "Confusing a push and a pull; pushing moves away, pulling moves towards",
    ],
    realLifeLink:
      "A Kenyan farmer pulls a jembe through soil (friction helps it bite), pushes a wheelbarrow to market, and watches water flow downhill thanks to gravity.",
    diagrams: [forcesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Force",
      statement:
        "A push or a pull that can make an object move, stop, speed up or change direction.",
    },
    {
      kind: "definition",
      title: "Friction",
      statement:
        "The force between two surfaces that rub together, resisting motion.",
    },
  ],
  questions: [
    q1(
      "st3c-force-01",
      "foundation",
      "What is a force?",
      mcq(
        [
          "A kind of food",
          "A push or a pull",
          "A type of weather",
          "A body part",
        ],
        1,
      ),
      "A push or a pull",
      ["Forces push or pull on objects.", "They can move things or stop them."],
    ),
    q1(
      "st3c-force-02",
      "foundation",
      "Opening a door by pushing it is an example of a...",
      mcq(["Pull force", "Push force", "Magnet", "Light"], 1),
      "Push force",
      ["We push the door away from us.", "Pushing moves the door open."],
    ),
    q1(
      "st3c-force-04",
      "foundation",
      "A ball thrown up in the air comes back down because of...",
      mcq(["Wind", "Gravity", "Magnetism", "Friction"], 1),
      "Gravity",
      ["Gravity pulls everything towards the Earth.", "It makes the ball fall back down."],
    ),
    q1(
      "st3c-force-05",
      "foundation",
      "Friction is the force that...",
      mcq(
        [
          "Pushes objects up",
          "Acts between surfaces that rub together and slows motion",
          "Makes objects lighter",
          "Stops all sounds",
        ],
        1,
      ),
      "It acts between rubbing surfaces and slows motion",
      ["Friction resists sliding or rolling.", "It slows moving objects down."],
    ),
    q1(
      "st3c-force-07",
      "foundation",
      "A magnet can pull which of these?",
      mcq(["A plastic toy", "An iron nail", "A wooden spoon", "A rubber band"], 1),
      "An iron nail",
      ["Magnets attract iron and steel.", "Plastic, wood and rubber are not magnetic."],
    ),
    q1(
      "st3c-force-10",
      "foundation",
      "Water flows downhill because of...",
      mcq(["Wind only", "Gravity", "Magnetism", "Push from fish"], 1),
      "Gravity",
      ["Gravity pulls water downwards.", "Water always flows to lower ground."],
    ),
    q1(
      "st3c-force-11",
      "standard",
      "A ball rolls on smooth glass and on rough grass. On which does it roll further and why?",
      mcq(
        [
          "Grass — rough surfaces push harder",
          "Glass — less friction so it slows down less",
          "Both the same",
          "Grass — gravity is weaker there",
        ],
        1,
      ),
      "Glass — less friction",
      ["Smooth surfaces have less friction.", "Less friction means the ball keeps moving longer."],
    ),
    q1(
      "st3c-force-12",
      "standard",
      "A strong push sends a ball further than a weak push. What does this show?",
      mcq(
        [
          "Forces do not matter",
          "A stronger force produces a bigger change in motion",
          "Balls dislike weak pushes",
          "Gravity stops strong pushes",
        ],
        1,
      ),
      "A stronger force produces a bigger change",
      ["More force gives the ball more speed.", "It travels further before friction stops it."],
    ),
    q1(
      "st3c-force-13",
      "standard",
      "Why do vehicles have tyres with tread (rough patterns)?",
      mcq(
        [
          "To look fast",
          "To increase friction so tyres grip the road and do not slip",
          "To make the car heavier",
          "To stop gravity",
        ],
        1,
      ),
      "To increase grip through friction",
      ["Tread increases friction between tyre and road.", "This prevents skidding, especially in rain."],
    ),
    q1(
      "st3c-force-15",
      "standard",
      "Why is friction sometimes useful?",
      mcq(
        [
          "It is never useful",
          "It helps us walk, write and hold things without slipping",
          "It makes things float",
          "It stops gravity",
        ],
        1,
      ),
      "It helps us grip and walk",
      ["Without friction feet would slip.", "Pencils would slide off paper; we could not hold cups."],
    ),
    q1(
      "st3c-force-16",
      "standard",
      "A book pushed off a table falls straight down. Which force causes this?",
      mcq(
        ["Friction", "Gravity", "Magnetism", "The push keeps pushing down"],
        1,
      ),
      "Gravity",
      ["Once off the table the push is gone.","Gravity pulls the book towards the ground."],
    ),
    q1(
      "st3c-force-17",
      "standard",
      "A farmer slides a sack of maize along the floor. What could make it easier?",
      mcq(
        [
          "Making the floor rougher",
          "Putting rollers or wheels under it to reduce friction",
          "Pulling harder only",
          "Adding more sand",
        ],
        1,
      ),
      "Reduce friction with rollers or wheels",
      ["Less friction means less force needed to move.","Machines like wheelbarrows use this idea."],
    ),
    q1(
      "st3c-force-19",
      "advanced",
      "A cyclist stops pedalling on level ground but keeps rolling for a while. Explain what happens.",
      mcq(
        [
          "The bike stops instantly because gravity pulls it",
          "Friction between tyres and ground gradually slows it until it stops",
          "The wheels push the bike backwards",
          "Nothing slows it; it rolls forever",
        ],
        1,
      ),
      "Friction gradually slows the bike",
      ["Gravity holds the bike on the ground; it does not stop rolling.","Friction between tyres and road slows it."],
    ),
    q1(
      "st3c-force-20",
      "advanced",
      "Astronauts on the Moon can jump very high. What does this suggest about gravity on the Moon?",
      mcq(
        [
          "The Moon has no gravity at all",
          "Gravity on the Moon is weaker than on Earth, so things fall more slowly",
          "The Moon has stronger gravity",
          "Friction is stronger there",
        ],
        1,
      ),
      "Gravity on the Moon is weaker",
      ["Weaker gravity means objects fall slower and jumps go higher.","They still fall, so gravity is not zero."],
    ),
    bq({
      key: "st3c-force-21",
      difficulty: "standard",
      prompt: "Name two examples of forces and state what each does.",
      answer: text([
        "push moves",
        "pull moves",
        "gravity pulls down",
        "friction slows",
        "magnet attracts",
        "gravity makes fall",
      ]),
      finalAnswer: "e.g. A push moves a ball; gravity pulls things down",
      steps: [
        ["Name one force and its effect", "Push/pull moves things; gravity pulls down; friction slows.", "M1"],
        ["Name a second force and its effect", "Any different correct force-effect pair.", "A1"],
      ],
      notes: ["Award one mark per correct force and its effect, maximum two."],
    }),
    bq({
      key: "st3c-force-22",
      difficulty: "advanced",
      prompt: "Explain why it is hard to push a heavy box on a rough floor but easier on a smooth tiled floor.",
      answer: text([
        "friction",
        "rough floor more friction",
        "smooth less friction",
        "less force needed",
        "rub surfaces",
      ]),
      finalAnswer:
        "The rough floor creates more friction, so more force is needed; the smooth floor has less friction",
      steps: [
        ["Identify the force involved", "Friction acts between the box bottom and the floor.", "M1"],
        ["Compare the surfaces", "Rough floor gives more friction than smooth tiles.", "A1"],
        ["Conclude", "More friction needs a bigger push; less friction is easier.", "A1"],
      ],
      notes: ["Award marks for naming friction and correctly comparing the surfaces."],
    }),
    q1(
      "st3c-force-23",
      "standard",
      "Why do we oil the hinges of a door?",
      mcq(
        [
          "To make the door heavier",
          "To reduce friction so the door opens smoothly",
          "To stop gravity",
          "To make it magnetic",
        ],
        1,
      ),
      "To reduce friction",
      ["Oil makes surfaces smoother.","Less friction means the door swings easily."],
    ),
    q1(
      "st3c-force-24",
      "advanced",
      "A ball is thrown upwards. Describe the forces acting on it during its flight.",
      mcq(
        [
          "Only gravity acts; it pulls the ball back down the whole time",
          "The push from the throw acts only at release; gravity pulls it down throughout",
          "Friction pushes it up",
          "No forces act once it leaves the hand",
        ],
        1,
      ),
      "Push acts at release; gravity pulls it down throughout",
      ["Forces do not keep pushing after release.","Gravity acts on the ball the whole time it is in the air."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Light, shadows and electricity                                   */
/* ------------------------------------------------------------------ */

const lightElectricity = makeConcept({
  slug: "g3-light-shadows-electricity",
  title: "Light, shadows and electricity",
  summary:
    "Name light sources, explain how we see and how shadows form, and describe electricity and its safe use.",
  lesson: {
    objectives: [
      "Distinguish light sources from objects that reflect light",
      "Explain why shadows form and why they change size",
      "Describe electricity and name rules for using it safely",
    ],
    explanation: [
      "Light sources make their own light — the sun, fire, candles, torches and electric bulbs. Objects like the moon, mirrors and our hands do not make light; they reflect light from a source so we can see them. We see an object when light from a source (or reflected by the object) enters our eyes.",
      "A shadow forms when an opaque object blocks light. Light travels in straight lines, so it cannot pass through the object and the dark area behind it is the shadow. Shadows are longest in the early morning and late afternoon when the sun is low, and shortest at midday when the sun is high. Transparent objects like glass let light pass and make faint or no shadows.",
      "Electricity is a form of energy that flows through wires and powers lights, radios, TVs and phones. It comes from power stations and can also come from batteries and solar panels. Electricity must be used carefully: never touch sockets or bare wires, never play near electrical poles, and switch off before repairing. Water and electricity are dangerous together.",
    ],
    keyFacts: [
      {
        title: "Light sources",
        statement: "The sun, fire, candles, torches and bulbs make their own light.",
      },
      {
        title: "Shadows",
        statement: "Dark shapes formed when an opaque object blocks light travelling in straight lines.",
      },
      {
        title: "Electricity",
        statement: "Energy that flows through wires to power machines; must be used safely.",
      },
    ],
    workedExample: {
      problem: "Why is your shadow shortest at midday?",
      steps: [
        "At midday the sun is high overhead.",
        "Light hits you almost from above, so the shadow falls short underneath.",
        "In the morning and evening the low sun makes long shadows.",
      ],
      answer: "The high sun casts light almost straight down, making a short shadow.",
    },
    commonMistakes: [
      "Thinking the moon makes its own light; it only reflects sunlight",
      "Thinking light bends around objects; it travels in straight lines",
      "Playing with sockets or wet hands near electricity",
    ],
    realLifeLink:
      "At home in Kenya, a solar lamp or bulb lights the room at night, a torch helps during a blackout, and children learn never to touch sockets or climb near power lines.",
    diagrams: [lightTable, electricityTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Light source",
      statement: "An object that makes its own light, like the sun, fire or an electric bulb.",
    },
    {
      kind: "definition",
      title: "Opaque object",
      statement: "An object that does not let light pass through, so it blocks light and casts a shadow.",
    },
  ],
  questions: [
    q1(
      "st3c-light-01",
      "foundation",
      "Which of these makes its own light?",
      mcq(["The moon", "The sun", "A mirror", "A white wall"], 1),
      "The sun",
      ["The sun is a natural light source.", "Moon, mirror and wall only reflect light."],
    ),
    q1(
      "st3c-light-02",
      "foundation",
      "A torch bulb is a light source because it...",
      mcq(
        ["Reflects sunlight",
         "Makes its own light using electricity",
         "Is made of glass",
         "Is always on during the day"],
        1,
      ),
      "It makes its own light using electricity",
      ["Bulbs convert electricity into light.", "They are artificial light sources."],
    ),
    q1(
      "st3c-light-03",
      "foundation",
      "We can see a chair in a dark room only when...",
      mcq(
        ["The chair makes light",
         "Light from a source falls on it and reflects to our eyes",
         "We close our eyes",
         "The chair is warm"],
        1,
      ),
      "Light falls on it and reflects to our eyes",
      ["We see objects by reflected light.", "No light means no sight."],
    ),
    q1(
      "st3c-light-05",
      "foundation",
      "A shadow is formed when...",
      mcq(
        ["Light bends around an object",
         "An object blocks light travelling in straight lines",
         "The air turns black",
         "Sound hits the object"],
        1,
      ),
      "An object blocks light",
      ["Light travels in straight lines.", "The blocked area behind the object is the shadow."],
    ),
    q1(
      "st3c-light-06",
      "foundation",
      "Your shadow is shortest at...",
      mcq(["Sunrise", "Midday", "Sunset", "Midnight"], 1),
      "Midday",
      ["At midday the sun is high overhead.", "Light falls almost straight down."],
    ),
    q1(
      "st3c-light-08",
      "foundation",
      "Electricity powers which of these?",
      mcq(["A mango tree", "An electric bulb", "A river", "A rock"], 1),
      "An electric bulb",
      ["Bulbs use electricity to give light.", "Trees, rivers and rocks are natural."],
    ),
    q1(
      "st3c-light-09",
      "foundation",
      "Which is a safe thing to do with electricity?",
      mcq(
        ["Touching a socket with wet hands",
         "Switching off the power before repairing",
         "Playing near electric poles",
         "Putting fingers in a socket"],
        1,
      ),
      "Switching off before repairing",
      ["Switching off stops the current.", "The other options risk electric shock."],
    ),
    q1(
      "st3c-light-11",
      "standard",
      "Look at the table. Which object is a light source?",
      mcq(["The moon", "A mirror", "The sun", "A white wall"], 2),
      "The sun",
      ["The sun makes its own light.", "The others only reflect light."],
      lightTable,
    ),
    q1(
      "st3c-light-12",
      "standard",
      "Why does a shadow become longer in the morning than at midday?",
      mcq(
        [
          "Because the sun is weaker",
          "Because the low sun casts light at a slant, stretching the shadow",
          "Because shadows only exist in the morning",
          "Because the Earth stops turning",
        ],
        1,
      ),
      "The low sun casts slanted light",
      ["A low sun angle stretches shadows.", "A high sun makes short shadows."],
    ),
    q1(
      "st3c-light-13",
      "standard",
      "Why is it dangerous to touch electrical wires or sockets with wet hands?",
      mcq(
        [
          "Water makes wires pretty",
          "Water conducts electricity, so the current can pass through the body",
          "It is not dangerous at all",
          "Wires only work when wet"],
        1,
      ),
      "Water conducts electricity through the body",
      ["Wet skin lowers resistance to current.", "Electricity can cause serious shock or burns."],
    ),
    q1(
      "st3c-light-14",
      "standard",
      "A ball blocks a torch beam. What appears on the screen behind it?",
      mcq(
        ["A bright spot",
         "A dark shadow where light is blocked",
         "A rainbow",
         "Nothing changes"],
        1,
      ),
      "A dark shadow",
      ["The ball is opaque and blocks the straight light rays.","The dark area is the shadow."],
    ),
    q1(
      "st3c-light-16",
      "standard",
      "Why do we see lightning before we hear thunder?",
      mcq(
        [
          "Because light is faster than sound",
          "Because thunder is quiet",
          "Because lightning happens first always",
          "Because our ears are broken"],
        0,
      ),
      "Light travels faster than sound",
      ["Light reaches us almost instantly; sound takes seconds.","Counting seconds estimates distance to the storm."],
    ),
    q1(
      "st3c-light-18",
      "standard",
      "Look at the table. Which action is safe around electricity?",
      mcq(
        ["Touching a bare wire",
         "Switching off the power before repairing",
         "Playing near electric poles",
         "Putting fingers into a socket"],
        1,
      ),
      "Switching off before repairing",
      ["Switching off stops current flow.","The other actions risk electric shock."],
      electricityTable,
    ),
    q1(
      "st3c-light-19",
      "advanced",
      "Why does a shadow disappear when you shine a torch from behind you onto a screen? Explain.",
      mcq(
        [
          "Shadows cannot exist indoors",
          "The light now comes from behind you, so it no longer hits the object between you and the screen",
          "Torches do not make shadows",
          "The screen absorbs shadows"],
        1,
      ),
      "Light now comes from behind, not through the object",
      ["Shadows need an object between the light and the screen.","Moving the light changes where shadows fall or removes them."],
    ),
    q1(
      "st3c-light-20",
      "advanced",
      "A student says 'the moon makes its own light like the sun'. What is the correct explanation?",
      mcq(
        [
          "The student is right",
          "The moon only reflects sunlight; it is not a light source",
          "The moon makes light only at night",
          "The sun borrows light from the moon"],
        1,
      ),
      "The moon reflects sunlight; it is not a light source",
      ["Moonlight is reflected sunlight.","The moon has no light of its own."],
    ),
    bq({
      key: "st3c-light-21",
      difficulty: "standard",
      prompt: "Name two light sources and two objects that only reflect light.",
      answer: text([
        "sun fire candle bulb",
        "moon mirror wall",
        "sun torch moon mirror",
        "reflect moon mirror",
      ]),
      finalAnswer: "e.g. Sources: sun and candle. Reflectors: moon and mirror",
      steps: [
        ["Name two light sources", "Sun, fire, candle, torch or bulb.", "M1"],
        ["Name two reflectors", "Moon, mirror, wall or any non-source object.", "A1"],
      ],
      notes: ["Award one mark for correct sources and one for correct reflectors."],
    }),
    bq({
      key: "st3c-light-22",
      difficulty: "advanced",
      prompt: "Explain how you could show a class that light travels in straight lines using a shadow.",
      answer: text([
        "block light",
        "opaque object",
        "straight lines",
        "shadow forms",
        "moves with light",
      ]),
      finalAnswer:
        "Shine a torch at an opaque object; the straight rays it blocks leave a dark shadow on the screen",
      steps: [
        ["Set up torch, object and screen", "Place an opaque object between the torch and a screen.", "M1"],
        ["Observe the shadow", "A dark shadow appears where light rays are blocked.", "A1"],
        ["Explain the conclusion", "Light travels in straight lines; it cannot bend around the object.", "A1"],
      ],
      notes: ["Award marks for a valid method and the correct explanation."],
    }),
    q1(
      "st3c-light-24",
      "advanced",
      "During a storm you see lightning, then count about 10 seconds before thunder. What does this tell you?",
      mcq(
        [
          "The storm is far away — sound takes about 3 seconds per kilometre",
          "The storm is very close",
          "Lightning has no light",
          "Thunder travels faster than light"],
        0,
      ),
      "The storm is some distance away",
      ["Sound travels about 1 km every 3 seconds.","10 seconds suggests a storm roughly 3 km away."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. The environment and climate                                      */
/* ------------------------------------------------------------------ */

const environmentClimate = makeConcept({
  slug: "g3-environment-climate",
  title: "The environment and climate",
  summary:
    "Name environmental problems like pollution, deforestation and soil erosion, and explain how human activities affect the climate.",
  lesson: {
    objectives: [
      "Name environmental problems: pollution, deforestation, soil erosion",
      "Explain how human activities harm the environment",
      "Say what individuals and communities can do to care for the environment",
    ],
    explanation: [
      "The environment is everything around us — air, water, soil, plants, animals and people. Human activities can harm it. Pollution happens when harmful substances enter air, water or land — smoke from factories and cars, chemicals in rivers, and litter. Dirty air causes breathing problems; polluted water makes people and animals sick.",
      "Deforestation is cutting down trees faster than they are replanted. Trees give oxygen, hold soil and rain, and provide homes for animals. Without trees, soil washes away (soil erosion), floods increase and the climate changes. Soil erosion happens when wind and rain carry away the fertile topsoil that crops need.",
      "Climate is the usual weather pattern of a place over many years — whether it is usually hot or cold, wet or dry. Burning fossil fuels like firewood, charcoal and petrol releases gases that trap heat and cause climate change — making weather more extreme, with heavier rains, longer droughts and rising temperatures. We can help by planting trees, using clean energy like solar power, reducing waste, and farming in ways that protect the soil.",
    ],
    keyFacts: [
      {
        title: "Pollution",
        statement:
          "Harmful substances in air, water or soil that damage health and nature.",
      },
      {
        title: "Deforestation and soil erosion",
        statement:
          "Cutting trees without replacing them leads to soil loss, floods and climate change.",
      },
      {
        title: "Climate and climate change",
        statement:
          "Climate is the usual weather of a place; burning fuels changes it by trapping heat.",
      },
    ],
    workedExample: {
      problem: "A village cuts down all the trees on a hill to grow maize. What problems might follow?",
      steps: [
        "Trees hold soil; without them rain washes the soil downhill.",
        "Less soil means weaker crops and more floods.",
        "Fewer trees also means less rain and changing climate.",
      ],
      answer: "Soil erosion, floods, weaker crops and climate change may follow.",
    },
    commonMistakes: [
      "Thinking climate and weather are the same; weather is day-to-day, climate is the long-term pattern",
      "Thinking cutting trees has no effect; it causes erosion, floods and climate change",
      "Believing only big factories pollute; households pollute too through smoke and litter",
    ],
    realLifeLink:
      "In Kenya, 'shamba' farming can protect soil with trees and terraces, 'mango' and 'mugumo' trees give shade and prevent erosion, and solar panels are replacing firewood for clean energy.",
    diagrams: [envTable, waterCycleFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Pollution",
      statement:
        "The introduction of harmful substances into the environment that damage air, water, soil or health.",
    },
    {
      kind: "definition",
      title: "Climate",
      statement:
        "The usual pattern of weather in a place over many years.",
    },
  ],
  questions: [
    q1(
      "st3c-env-01",
      "foundation",
      "What is pollution?",
      mcq(
        [
          "Clean air and water",
          "Harmful substances entering air, water or soil",
          "A type of weather",
          "Growing more trees"],
        1,
      ),
      "Harmful substances entering air, water or soil",
      ["Pollution harms health and nature.","Smoke, chemicals and litter are pollutants."],
    ),
    q1(
      "st3c-env-03",
      "foundation",
      "Deforestation means...",
      mcq(
        [
          "Planting many trees",
          "Cutting down trees faster than they are replaced",
          "A type of soil",
          "A rain storm"],
        1,
      ),
      "Cutting trees faster than replacing them",
      ["Deforestation removes forest cover.","It leads to erosion, floods and climate change."],
    ),
    q1(
      "st3c-env-04",
      "foundation",
      "Soil erosion is...",
      mcq(
        [
          "Adding soil to fields",
          "Wind or water carrying away the topsoil",
          "Growing crops",
          "Making compost"],
        1,
      ),
      "Wind or water carrying away topsoil",
      ["Erosion removes fertile soil.","Crops need that soil to grow."],
    ),
    q1(
      "st3c-env-05",
      "foundation",
      "Climate is...",
      mcq(
        [
          "The weather today only",
          "The usual weather pattern of a place over many years",
          "A type of cloud",
          "The temperature right now"],
        1,
      ),
      "The usual weather pattern over many years",
      ["Weather changes daily; climate is the long-term pattern.","Nairobi and Lodwar have different climates."],
    ),
    q1(
      "st3c-env-06",
      "foundation",
      "Which activity helps protect the environment?",
      mcq(
        [
          "Burning plastic waste",
          "Planting trees",
          "Dumping rubbish in the river",
          "Cutting all trees for firewood"],
        1,
      ),
      "Planting trees",
      ["Trees give oxygen, hold soil and fight climate change.","The other options harm the environment."],
    ),
    q1(
      "st3c-env-08",
      "foundation",
      "Trees help the environment by...",
      mcq(
        [
          "Making the air dirty",
          "Giving oxygen, holding soil and providing homes for animals",
          "Causing floods",
          "Stopping all rain"],
        1,
      ),
      "Oxygen, soil holding and animal homes",
      ["Trees absorb carbon dioxide and release oxygen.","Their roots hold soil against erosion."],
    ),
    q1(
      "st3c-env-10",
      "foundation",
      "Which is a renewable way to get energy?",
      mcq(
        [
          "Charcoal",
          "Solar panels",
          "Petrol",
          "Diesel"],
        1,
      ),
      "Solar panels",
      ["Sunlight is free and renewable.","Fossil fuels like charcoal and petrol run out."],
    ),
    q1(
      "st3c-env-11",
      "standard",
      "Look at the table. Which problem is caused by cutting down trees?",
      mcq(
        ["Soil erosion and floods", "Air pollution", "Loud noise", "More oxygen"],
        0,
      ),
      "Soil erosion and floods",
      ["Trees hold soil and soak up rain.","Removing them leads to erosion and flooding."],
      envTable,
    ),
    q1(
      "st3c-env-13",
      "standard",
      "How does climate change affect farming in Kenya?",
      mcq(
        [
          "It makes all crops grow bigger",
          "It can bring droughts, floods and unpredictable rains that harm crops",
          "It has no effect on farms",
          "It makes every season the same"],
        1,
      ),
      "Droughts, floods and unpredictable rains",
      ["Changing climate makes weather extremes more common.","Crops need predictable rain to grow well."],
    ),
    q1(
      "st3c-env-14",
      "standard",
      "A farmer notices soil washing downhill after heavy rain. What is happening?",
      mcq(
        [
          "The soil is being eroded",
          "The soil is being fertilised",
          "New soil is being created",
          "The rain is cleaning the soil"],
        0,
      ),
      "The soil is being eroded",
      ["Rain washes away the topsoil on bare or sloping land.","Planting trees and covering soil prevents it."],
    ),
    q1(
      "st3c-env-15",
      "standard",
      "Which practice helps prevent soil erosion on a farm?",
      mcq(
        [
          "Leaving soil bare",
          "Planting trees and crops that cover the soil",
          "Burning all the vegetation",
          "Overgrazing animals"],
        1,
      ),
      "Covering the soil with plants",
      ["Plant roots and leaves hold soil in place.","Bare soil is easily washed or blown away."],
    ),
    q1(
      "st3c-env-16",
      "standard",
      "What is the difference between weather and climate?",
      mcq(
        [
          "They mean the same thing",
          "Weather is day-to-day; climate is the usual pattern over many years",
          "Climate changes every hour",
          "Weather never changes"],
        1,
      ),
      "Weather is daily; climate is the long-term pattern",
      ["It may rain today (weather) but the region is usually dry (climate).","Both describe atmospheric conditions."],
    ),
    q1(
      "st3c-env-17",
      "standard",
      "Why is deforestation linked to climate change?",
      mcq(
        [
          "Trees make the air colder",
          "Trees absorb carbon dioxide; cutting them lets more heat-trapping gases stay in the air",
          "Forests cause droughts",
          "It is not linked"],
        1,
      ),
      "Fewer trees means more heat-trapping gases remain",
      ["Trees absorb carbon dioxide.","Less forest means less absorption and more warming."],
    ),
    q1(
      "st3c-env-19",
      "advanced",
      "A town burns rubbish every day and dumps waste in a nearby river. Explain two ways this harms the environment and people.",
      mcq(
        [
          "It cleans the air and water for everyone",
          "Smoke pollutes the air causing breathing problems; waste pollutes the river harming fish and water users",
          "It only harms the rubbish",
          "It makes the town more beautiful"],
        1,
      ),
      "Air pollution and water pollution",
      ["Burning rubbish releases harmful smoke.","River waste contaminates water and harms life."],
    ),
    q1(
      "st3c-env-20",
      "advanced",
      "Why might a farmer plant trees around a field and use compost instead of only chemical fertiliser?",
      mcq(
        [
          "To make the field look busy",
          "Trees hold soil and give shade; compost feeds soil naturally without pollution",
          "Trees stop all rain",
          "Compost makes crops poisonous"],
        1,
      ),
      "Trees protect soil; compost feeds it naturally",
      ["Trees reduce erosion and provide some benefits.","Compost improves soil without chemical pollution."],
    ),
    bq({
      key: "st3c-env-21",
      difficulty: "standard",
      prompt: "Name two environmental problems and one way to solve each.",
      answer: text([
        "pollution reduce waste",
        "deforestation plant trees",
        "soil erosion plant cover",
        "climate change clean energy",
        "pollution clean energy",
        "erosion terraces",
      ]),
      finalAnswer: "e.g. Pollution — use clean energy and dispose waste safely; deforestation — plant trees",
      steps: [
        ["Name one problem and a solution", "Pollution, deforestation, soil erosion or climate change with a matching solution.", "M1"],
        ["Name a second problem and solution", "Any different correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct problem-solution pair, maximum two."],
    }),
    bq({
      key: "st3c-env-22",
      difficulty: "advanced",
      prompt: "Explain how burning firewood for cooking can contribute to climate change, and suggest one cleaner alternative.",
      answer: text([
        "smoke",
        "carbon dioxide",
        "traps heat",
        "climate change",
        "solar",
        "gas",
        "alternative",
      ]),
      finalAnswer:
        "Firewood smoke releases heat-trapping gases that warm the climate; solar cookers or gas are cleaner",
      steps: [
        ["Explain the problem", "Burning wood releases gases that trap heat and change the climate.", "M1"],
        ["Suggest an alternative", "Solar energy, biogas or improved cookstoves use less fuel.", "A1"],
      ],
      notes: ["Award marks for the correct explanation and a reasonable alternative."],
    }),
    q1(
      "st3c-env-24",
      "advanced",
      "A community plants trees on a bare hill and builds terraces on farmland. What environmental problems are they addressing?",
      mcq(
        [
          "Air pollution and noise",
          "Soil erosion and deforestation",
          "Water pollution and litter",
          "Climate change and flooding only"],
        1,
      ),
      "Soil erosion and deforestation",
      ["Trees and terraces hold soil on slopes.","Reforestation restores what was lost."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand export                                                       */
/* ------------------------------------------------------------------ */

export const scitech3ExpandC: StrandSeed = {
  slug: "body-forces-light-environment",
  title: "Body, Forces, Light and Environment",
  subStrands: [
    {
      slug: "body-and-forces",
      title: "Body and Forces",
      description:
        "The human body's organs and senses, and the forces of push, pull, gravity and friction that move things.",
      concepts: [humanBody, forcesMotion],
    },
    {
      slug: "light-electricity-environment",
      title: "Light, Electricity and Environment",
      description:
        "Light sources, shadows and safe electricity, plus environmental problems and climate.",
      concepts: [lightElectricity, environmentClimate],
    },
  ],
};
