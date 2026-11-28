import { bq, flow, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 1 Science and Technology — expansion strand.
 * Covers new topics: the five senses, taking care of the body,
 * simple machines (wheels, levers, ramps, pulleys) and materials we use.
 * Question keys are prefixed "st1a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const sensesTable = table(
  ["Sense", "Body part", "What it does"],
  [
    ["Sight", "Eyes", "See things around us"],
    ["Hearing", "Ears", "Hear sounds like birds and bells"],
    ["Smell", "Nose", "Smell things like flowers and food"],
    ["Taste", "Tongue", "Taste sweet, sour and bitter food"],
    ["Touch", "Skin", "Feel hot, cold, soft and hard things"],
  ],
  "The five senses",
);

const bodyPartsTable = table(
  ["Body part", "What it does"],
  [
    ["Head", "Holds the brain, eyes, ears, nose and mouth"],
    ["Arms and hands", "Hold, carry and play"],
    ["Legs and feet", "Stand, walk and run"],
    ["Tummy", "Holds our food while it is digested"],
    ["Heart", "Pumps blood all over the body"],
  ],
  "Main parts of the body",
);

const careFlow = flow(
  "Keeping the body healthy",
  [
    ["Eat good food", "Eat vegetables, fruit, ugali and proteins."],
    ["Drink clean water", "Water keeps the body working well."],
    ["Keep clean", "Wash hands, bath and brush teeth."],
    ["Sleep and play", "Sleep enough and exercise your body."],
  ],
  { caption: "Healthy habits keep the body strong." },
);

const machinesTable = table(
  ["Object", "Simple machine it uses", "What it helps us do"],
  [
    ["Bicycle wheel", "Wheel and axle", "Move easily and go far"],
    ["Bottle opener", "Lever", "Open a bottle with less effort"],
    ["Loading ramp", "Inclined plane", "Roll heavy boxes up easily"],
    ["Flag pole rope", "Pulley", "Raise the flag up high"],
  ],
  "Simple machines we use every day",
);

const materialsTable = table(
  ["Material", "Example of a thing made from it", "What it is good for"],
  [
    ["Wood", "Chair or jembe handle", "Strong and easy to shape"],
    ["Metal", "Knife or spoon", "Very strong and hard"],
    ["Plastic", "Bucket or plate", "Light, cheap and does not rust"],
    ["Cloth", "Shirt or shuka", "Soft and can be washed"],
    ["Paper", "Exercise book", "Light and good for writing on"],
  ],
  "Materials we use to make things",
);

/* ------------------------------------------------------------------ */
/* 1. The five senses                                                 */
/* ------------------------------------------------------------------ */

const fiveSenses = makeConcept({
  slug: "g1-five-senses",
  title: "The five senses",
  summary: "Name the five senses and the body part that helps each one work.",
  lesson: {
    objectives: [
      "Name the five senses: sight, hearing, smell, taste and touch",
      "Say which body part helps each sense work",
      "Give examples of how each sense helps us",
    ],
    explanation: [
      "Our body has five senses. A sense is a way we learn about the world around us. We see with our eyes, hear with our ears, smell with our nose, taste with our tongue and feel with our skin.",
      "Sight lets us see colours, people and animals. Hearing lets us hear birds singing, bells ringing and people talking. Smell tells us about flowers, cooking food and smoke. Taste tells us if food is sweet, sour or bitter. Touch tells us if something is hot, cold, soft or rough.",
      "We use all five senses together. When you eat a mango, your eyes see it, your nose smells it, your tongue tastes it and your hands feel it. Our senses also keep us safe: we see a snake, hear a dog barking or smell smoke, and we know to be careful.",
    ],
    keyFacts: [
      {
        title: "Five senses",
        statement:
          "Sight, hearing, smell, taste and touch are the five senses.",
      },
      {
        title: "Body parts",
        statement:
          "Eyes see, ears hear, nose smells, tongue tastes and skin feels.",
      },
      {
        title: "Safety",
        statement:
          "Our senses warn us about danger, like smoke or a loud noise.",
      },
    ],
    workedExample: {
      problem: "Which sense do we use when we hear a hen clucking?",
      steps: [
        "A hen clucking is a sound.",
        "We hear sounds with our ears.",
        "So we use the sense of hearing.",
      ],
      answer: "Hearing, using our ears.",
    },
    commonMistakes: [
      "Thinking the nose is only for breathing, not for smelling",
      "Forgetting that the skin is the organ for touch",
      "Thinking we have only four or six senses",
    ],
    realLifeLink:
      "At the market in Kenya you see colourful kitenge, hear sellers calling out, smell fresh sukuma wiki and mangoes, taste sugarcane and feel the soft cloth. All five senses work together every day.",
    diagrams: [sensesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Sense",
      statement:
        "A sense is a way the body learns about the world. Humans have five senses: sight, hearing, smell, taste and touch.",
    },
    {
      kind: "property",
      title: "Sense organs",
      statement:
        "Eyes are for sight, ears for hearing, nose for smell, tongue for taste and skin for touch.",
    },
  ],
  questions: [
    q1(
      "st1a-senses-01",
      "foundation",
      "Which body part do we use to see?",
      mcq(["Ears", "Nose", "Eyes", "Tongue"], 2),
      "Eyes",
      ["Eyes are the body part for sight.", "Sight is the sense of seeing."],
    ),
    q1(
      "st1a-senses-02",
      "foundation",
      "Which body part do we use to hear?",
      mcq(["Eyes", "Ears", "Skin", "Hands"], 1),
      "Ears",
      ["Ears are the body part for hearing.", "Hearing is the sense of sound."],
    ),
    q1(
      "st1a-senses-03",
      "foundation",
      "Which body part do we use to smell?",
      mcq(["Mouth", "Nose", "Feet", "Elbows"], 1),
      "Nose",
      [
        "The nose is for smelling and breathing.",
        "Smell is one of the five senses.",
      ],
    ),
    q1(
      "st1a-senses-04",
      "foundation",
      "Which body part do we use to taste food?",
      mcq(["Tongue", "Ear", "Eye", "Nail"], 0),
      "Tongue",
      [
        "The tongue is the body part for taste.",
        "We taste sweet, sour and bitter food.",
      ],
    ),
    q1(
      "st1a-senses-05",
      "foundation",
      "Which body part do we use to feel if something is hot?",
      mcq(["Hair", "Skin", "Nose", "Tooth"], 1),
      "Skin",
      [
        "Skin covers the whole body and feels touch.",
        "Touch tells us hot and cold.",
      ],
    ),
    q1(
      "st1a-senses-06",
      "foundation",
      "Which sense do we use to see a beautiful butterfly?",
      mcq(["Hearing", "Smell", "Taste", "Sight"], 3),
      "Sight",
      ["Seeing is the sense of sight.", "We see the butterfly with our eyes."],
    ),
    q1(
      "st1a-senses-07",
      "foundation",
      "Which sense do we use when we hear the school bell?",
      mcq(["Smell", "Hearing", "Taste", "Touch"], 1),
      "Hearing",
      ["A bell makes a sound.", "We hear sounds with our ears."],
    ),
    q1(
      "st1a-senses-08",
      "foundation",
      "Which sense tells you that the ugali is ready to eat?",
      mcq(["Touch only", "Smell", "Taste only", "Hearing only"], 1),
      "Smell",
      [
        "Cooking food gives off a smell.",
        "Our nose smells it and tells us it is ready.",
      ],
    ),
    q1(
      "st1a-senses-09",
      "foundation",
      "Which sense do we use when we taste sweet mango?",
      mcq(["Sight", "Touch", "Taste", "Smell"], 2),
      "Taste",
      ["Tasting is done with the tongue.", "Sweet is a taste."],
    ),
    q1(
      "st1a-senses-10",
      "foundation",
      "Which sense do we use when we feel a soft kitten?",
      mcq(["Hearing", "Touch", "Taste", "Smell"], 1),
      "Touch",
      ["Feeling soft or rough is touch.", "Our skin feels the kitten."],
    ),
    q1(
      "st1a-senses-11",
      "foundation",
      "How many senses does a human body have?",
      mcq(["Three", "Four", "Five", "Seven"], 2),
      "Five",
      [
        "Sight, hearing, smell, taste and touch make five.",
        "Count the five senses.",
      ],
    ),
    q1(
      "st1a-senses-12",
      "foundation",
      "Which sense helps you know that water in the cup is too hot to drink?",
      mcq(["Sight", "Smell", "Taste", "Touch"], 3),
      "Touch",
      [
        "We feel hot water with our skin or hands.",
        "Touch warns us it is hot.",
      ],
    ),
    q1(
      "st1a-senses-13",
      "foundation",
      "You close your eyes and still know a car is passing. Which sense is working?",
      mcq(["Hearing", "Taste", "Smell", "Sight"], 0),
      "Hearing",
      [
        "A car makes engine sounds.",
        "We hear it with our ears even with eyes closed.",
      ],
    ),
    q1(
      "st1a-senses-14",
      "foundation",
      "Which sense do we use when we smell smoke from a fire?",
      mcq(["Taste", "Smell", "Touch", "Hearing"], 1),
      "Smell",
      ["Smoke has a smell.", "Our nose tells us there may be fire."],
    ),
    q1(
      "st1a-senses-15",
      "foundation",
      "Look at the table of senses. Which body part helps us taste?",
      mcq(["Eyes", "Ears", "Tongue", "Skin"], 2),
      "Tongue",
      ["The table shows tongue is for taste.", "Taste is the fifth sense."],
      sensesTable,
    ),
    q1(
      "st1a-senses-16",
      "standard",
      "Which two senses do we use together when we eat a ripe pawpaw?",
      mcq(
        [
          "Sight and hearing",
          "Smell and taste",
          "Touch and hearing",
          "Taste and sight only",
        ],
        1,
      ),
      "Smell and taste",
      ["We smell the pawpaw and taste it.", "Nose smells; tongue tastes."],
    ),
    q1(
      "st1a-senses-17",
      "standard",
      "Why is it dangerous to play near a fire even if you cannot see it?",
      mcq(
        [
          "Fire is not dangerous",
          "Our other senses, like smell and heat, can warn us",
          "We only have one sense",
          "Eyes are the only sense that matters",
        ],
        1,
      ),
      "Our other senses can warn us",
      [
        "We can smell smoke and feel heat.",
        "All five senses work together for safety.",
      ],
    ),
    q1(
      "st1a-senses-18",
      "standard",
      "Amina wants to know if the milk has gone bad. Which sense should she use?",
      mcq(["Sight only", "Smell and taste", "Hearing", "Touch only"], 1),
      "Smell and taste",
      [
        "Bad milk smells sour and tastes sour.",
        "Nose and tongue both help here.",
      ],
    ),
    q1(
      "st1a-senses-19",
      "standard",
      "Which sense do we use when we feel the wind blowing on our face?",
      mcq(["Smell", "Taste", "Touch", "Hearing"], 2),
      "Touch",
      ["Wind moving on skin is felt by touch.", "Skin feels movement and air."],
    ),
    q1(
      "st1a-senses-20",
      "standard",
      "Why do we have five senses instead of only one?",
      mcq(
        [
          "To make the body look nice",
          "So we can learn more about the world and stay safe",
          "Because other animals have five too",
          "Senses are not useful",
        ],
        1,
      ),
      "So we can learn about the world and stay safe",
      [
        "Each sense gives different information.",
        "Together they keep us safe.",
      ],
    ),
    bq({
      key: "st1a-senses-21",
      difficulty: "standard",
      prompt: "Name any two senses and the body part that helps each one work.",
      answer: text([
        "sight eyes",
        "hearing ears",
        "smell nose",
        "taste tongue",
        "touch skin",
        "eyes sight",
        "ears hearing",
        "nose smell",
        "tongue taste",
        "skin touch",
      ]),
      finalAnswer: "e.g. Sight uses the eyes; hearing uses the ears",
      steps: [
        ["Name a sense and its body part", "Any correct pair scores.", "M1"],
        ["Name a second correct pair", "Any two of the five pairs.", "A1"],
      ],
      notes: ["Award one mark per correct sense-body part pair, maximum two."],
    }),
    bq({
      key: "st1a-senses-22",
      difficulty: "standard",
      prompt: "Give one example of how our senses keep us safe.",
      answer: text([
        "smell smoke",
        "hear a loud noise",
        "see a snake",
        "feel hot water",
        "feel a sharp thing",
        "smell fire",
        "hear a dog barking",
      ]),
      finalAnswer: "e.g. We smell smoke and know there may be fire",
      steps: [
        [
          "A sense gives a warning",
          "Smell, hearing, sight, touch or taste.",
          "M1",
        ],
        ["The warning helps us be careful", "Example: smoke means fire.", "A1"],
      ],
      notes: ["Accept any reasonable example where a sense warns of danger."],
    }),
    q1(
      "st1a-senses-23",
      "standard",
      "It is dark at night and you cannot see. Which sense can still help you know your friend is near?",
      mcq(["Sight only", "Hearing or smell", "Taste", "No sense can work"], 1),
      "Hearing or smell",
      [
        "Sound and smell do not need light.",
        "Ears and nose still work in the dark.",
      ],
    ),
    q1(
      "st1a-senses-24",
      "standard",
      "Which sense do we use when we know the tea is bitter?",
      mcq(["Sight", "Touch", "Taste", "Smell"], 2),
      "Taste",
      ["Bitter is a taste.", "The tongue tells us it is bitter."],
    ),
    q1(
      "st1a-senses-25",
      "standard",
      "A dog barks loudly at night. Which sense warns the family to wake up?",
      mcq(["Sight", "Hearing", "Taste", "Touch"], 1),
      "Hearing",
      ["A bark is a loud sound.", "We hear it with our ears."],
    ),
    q1(
      "st1a-senses-26",
      "advanced",
      "Why is it important not to put small objects like beans or stones in your ears or nose?",
      mcq(
        [
          "It makes you grow faster",
          "It can block or damage the ears and nose that help us hear and smell",
          "It makes food taste better",
          "It has no effect",
        ],
        1,
      ),
      "It can damage the sense organs",
      [
        "Ears and nose are delicate sense organs.",
        "Blocking them stops us hearing and smelling.",
      ],
    ),
    q1(
      "st1a-senses-27",
      "advanced",
      "If your nose is blocked by a cold, which other sense could still tell you that food is cooked?",
      mcq(
        [
          "Hearing only",
          "Sight or hearing",
          "No other sense can help",
          "Only taste, after eating",
        ],
        1,
      ),
      "Sight or hearing",
      [
        "Sight can show steam; sound can show bubbling.",
        "Taste tells us only after eating.",
      ],
    ),
    q1(
      "st1a-senses-28",
      "advanced",
      "Which of these uses the sense of touch to do a job?",
      mcq(
        [
          "Looking at a map",
          "Feeling if the water in the river is cold before bathing",
          "Listening to the radio",
          "Smelling flowers",
        ],
        1,
      ),
      "Feeling if the water is cold before bathing",
      ["Feeling temperature is touch.", "Skin tells us the water is cold."],
    ),
    bq({
      key: "st1a-senses-29",
      difficulty: "advanced",
      prompt:
        "Amina cannot see. Explain two ways her other senses still help her stay safe and enjoy life.",
      answer: text([
        "hear sounds",
        "smell danger",
        "feel hot or cold",
        "taste food",
        "hear the teacher",
        "smell smoke",
        "feel the path",
      ]),
      finalAnswer: "e.g. She hears sounds and smells smoke to stay safe",
      steps: [
        [
          "Name one sense that still works",
          "Hearing, smell, taste or touch.",
          "M1",
        ],
        [
          "Give a safety or life example",
          "Hear a voice, smell smoke, feel a step.",
          "A1",
        ],
        [
          "Give a second sense with an example",
          "Any other correct sense and use.",
          "A1",
        ],
      ],
      notes: ["Accept any two senses with a sensible example each."],
    }),
    bq({
      key: "st1a-senses-30",
      difficulty: "advanced",
      prompt:
        "Sort these activities into the sense they mostly use: hearing a drum, tasting sugarcane, feeling a hot iron, seeing a rainbow.",
      answer: text([
        "drum hearing",
        "sugarcane taste",
        "iron touch",
        "rainbow sight",
        "hear drum smell sugarcane feel iron see rainbow",
      ]),
      finalAnswer: "Drum—hearing, sugarcane—taste, iron—touch, rainbow—sight",
      steps: [
        ["Match drum to hearing", "A drum makes a sound.", "M1"],
        [
          "Match sugarcane to taste",
          "We taste sugarcane with the tongue.",
          "A1",
        ],
        ["Match iron to touch", "Hot iron is felt by the skin.", "A1"],
        ["Match rainbow to sight", "A rainbow is seen with the eyes.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum four."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Taking care of the body                                         */
/* ------------------------------------------------------------------ */

const bodyCare = makeConcept({
  slug: "g1-body-care",
  title: "Body parts and keeping the body healthy",
  summary:
    "Name main parts of the body and describe habits that keep the body healthy.",
  lesson: {
    objectives: [
      "Name main parts of the body such as head, arms, legs and heart",
      "Describe healthy habits: eating good food, drinking water, keeping clean, sleeping and exercising",
      "Say why we must take care of our bodies",
    ],
    explanation: [
      "Our body has many parts. The head holds our brain and our sense organs: eyes, ears, nose and mouth. Our arms and hands help us hold and carry things. Our legs and feet help us stand, walk and run. Our tummy holds food, and our heart pumps blood to all parts of the body.",
      "We must take care of our body every day. We eat good food like vegetables, fruit, ugali, meat or beans, and we drink clean water. We keep clean by washing hands before eating, bathing and brushing our teeth. We sleep enough at night and exercise by playing and running.",
      "When we take care of our body, we stay strong and do not get sick easily. If we do not take care, we can get sick or get hurt. If we are sick or hurt, we tell our parents or a teacher, and they take us to a health centre or hospital.",
    ],
    keyFacts: [
      {
        title: "Body parts",
        statement:
          "The head, arms, legs, tummy and heart are main parts of the body.",
      },
      {
        title: "Healthy habits",
        statement:
          "Eat good food, drink clean water, keep clean, sleep and exercise.",
      },
      {
        title: "When sick",
        statement:
          "Tell an adult and go to a health centre when you are sick or hurt.",
      },
    ],
    workedExample: {
      problem: "Name one healthy habit and say why it helps the body.",
      steps: [
        "Washing hands before eating keeps germs away.",
        "Germs can make us sick.",
        "So washing hands keeps us healthy.",
      ],
      answer:
        "Washing hands before eating keeps germs away, so we do not get sick.",
    },
    commonMistakes: [
      "Thinking only grown-ups need to wash their hands",
      "Thinking playing is not exercise",
      "Forgetting that the heart is a body part",
    ],
    realLifeLink:
      "In Kenya, children wash hands with soap before meals, brush teeth every morning, drink clean water from boreholes or treated water, and sleep early so they can play and learn at school.",
    diagrams: [bodyPartsTable, careFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Healthy body",
      statement:
        "A healthy body is strong and does not get sick easily. We keep it healthy by eating well, drinking clean water, keeping clean, sleeping and exercising.",
    },
    {
      kind: "property",
      title: "Main body parts",
      statement:
        "The head, arms, legs, tummy and heart are important parts of the human body.",
    },
  ],
  questions: [
    q1(
      "st1a-body-01",
      "foundation",
      "Which body part do we use to walk?",
      mcq(["Arms", "Legs", "Ears", "Nose"], 1),
      "Legs",
      ["Legs and feet help us walk and run.", "Walking uses the legs."],
    ),
    q1(
      "st1a-body-02",
      "foundation",
      "Which body part holds the brain?",
      mcq(["Tummy", "Arm", "Head", "Foot"], 2),
      "Head",
      [
        "The head holds the brain and sense organs.",
        "The brain helps us think.",
      ],
    ),
    q1(
      "st1a-body-03",
      "foundation",
      "Which body part pumps blood around the body?",
      mcq(["Heart", "Liver", "Tooth", "Nail"], 0),
      "Heart",
      ["The heart pumps blood.", "Blood carries food and air to the body."],
    ),
    q1(
      "st1a-body-04",
      "foundation",
      "Which body part should we wash before eating?",
      mcq(["Feet only", "Hands", "Ears", "Hair only"], 1),
      "Hands",
      [
        "Hands touch food and can carry germs.",
        "Washing hands keeps us healthy.",
      ],
    ),
    q1(
      "st1a-body-05",
      "foundation",
      "Which of these is a healthy habit?",
      mcq(
        [
          "Eating only sweets",
          "Washing hands before eating",
          "Not sleeping",
          "Playing with fire",
        ],
        1,
      ),
      "Washing hands before eating",
      ["It keeps germs away.", "Healthy habits keep the body strong."],
    ),
    q1(
      "st1a-body-06",
      "foundation",
      "Which of these foods helps keep the body healthy?",
      mcq(
        ["Only soda", "Vegetables and fruit", "Only sweets", "Only crisps"],
        1,
      ),
      "Vegetables and fruit",
      [
        "Vegetables and fruit give the body vitamins.",
        "They help us not get sick.",
      ],
    ),
    q1(
      "st1a-body-07",
      "foundation",
      "What do we drink to keep the body healthy?",
      mcq(
        ["Only soda", "Clean water", "Only juice with sugar", "Milk only"],
        1,
      ),
      "Clean water",
      [
        "Clean water keeps the body working well.",
        "Dirty water can make us sick.",
      ],
    ),
    q1(
      "st1a-body-08",
      "foundation",
      "Why do we brush our teeth every morning?",
      mcq(
        [
          "To make them white only",
          "To keep them clean and healthy",
          "To eat faster",
          "Teeth do not need care",
        ],
        1,
      ),
      "To keep them clean and healthy",
      ["Brushing removes food and germs.", "Healthy teeth help us eat well."],
    ),
    q1(
      "st1a-body-09",
      "foundation",
      "Why do we need enough sleep at night?",
      mcq(
        [
          "To grow and have energy",
          "To stay awake all night",
          "To eat more",
          "Sleep is not important",
        ],
        0,
      ),
      "To grow and have energy",
      [
        "Sleep helps the body rest and grow.",
        "We wake up with energy for the day.",
      ],
    ),
    q1(
      "st1a-body-10",
      "foundation",
      "Look at the table of body parts. Which part helps us hold things?",
      mcq(["Legs", "Heart", "Arms and hands", "Tummy"], 2),
      "Arms and hands",
      ["Hands hold and carry things.", "Arms help us lift."],
      bodyPartsTable,
    ),
    q1(
      "st1a-body-11",
      "foundation",
      "Which of these is a good way to exercise the body?",
      mcq(
        [
          "Sitting all day",
          "Playing and running",
          "Watching TV only",
          "Sleeping all day",
        ],
        1,
      ),
      "Playing and running",
      ["Running and playing move the body.", "Exercise keeps the body strong."],
    ),
    q1(
      "st1a-body-12",
      "foundation",
      "What should you do if you feel sick at school?",
      mcq(
        [
          "Keep quiet and hope it goes away",
          "Tell the teacher or a parent",
          "Run around the field",
          "Eat only sweets",
        ],
        1,
      ),
      "Tell the teacher or a parent",
      [
        "An adult can help you get treatment.",
        "Health centres treat sickness.",
      ],
    ),
    q1(
      "st1a-body-13",
      "foundation",
      "Which body part do we use to smell food cooking?",
      mcq(["Nose", "Elbow", "Knee", "Tooth"], 0),
      "Nose",
      ["The nose smells.", "It tells us food is cooking."],
    ),
    q1(
      "st1a-body-14",
      "foundation",
      "Why do we bath every day?",
      mcq(
        [
          "To smell nice only",
          "To keep our body clean and free of germs",
          "Bathing is not needed",
          "To grow taller",
        ],
        1,
      ),
      "To keep our body clean and free of germs",
      ["Bathing washes away dirt and germs.", "A clean body stays healthy."],
    ),
    q1(
      "st1a-body-15",
      "foundation",
      "Which of these is a non-living part we must not confuse with a body part?",
      mcq(["Heart", "Leg", "Toy robot arm", "Hand"], 2),
      "Toy robot arm",
      [
        "A toy is not alive and not part of our body.",
        "Body parts belong to a living person.",
      ],
    ),
    q1(
      "st1a-body-16",
      "standard",
      "Why is it important to eat different kinds of food, not only ugali?",
      mcq(
        [
          "Different foods give the body different good things it needs",
          "It is only to make meals look nice",
          "Ugali is not food",
          "The body does not need other foods",
        ],
        0,
      ),
      "Different foods give the body different good things",
      [
        "Vegetables give vitamins, proteins help growth.",
        "A mix of foods keeps us healthy.",
      ],
    ),
    q1(
      "st1a-body-17",
      "standard",
      "What is the job of the heart?",
      mcq(
        [
          "To help us breathe only",
          "To pump blood to all parts of the body",
          "To hold our food",
          "To help us see",
        ],
        1,
      ),
      "To pump blood to all parts of the body",
      ["The heart is a pump.", "Blood carries food and air around."],
    ),
    q1(
      "st1a-body-18",
      "standard",
      "Look at the flow of keeping the body healthy. Which habit comes first?",
      mcq(
        ["Sleep and play", "Eat good food", "Keep clean", "Drink clean water"],
        1,
      ),
      "Eat good food",
      [
        "The flow starts with eating good food.",
        "Then water, cleanliness, sleep and play.",
      ],
      careFlow,
    ),
    q1(
      "st1a-body-19",
      "standard",
      "Which of these habits can make the body get sick?",
      mcq(
        [
          "Drinking clean water",
          "Not washing hands before eating",
          "Brushing teeth",
          "Sleeping early",
        ],
        1,
      ),
      "Not washing hands before eating",
      ["Germs on hands can cause sickness.", "Washing hands prevents disease."],
    ),
    q1(
      "st1a-body-20",
      "standard",
      "Why do we cut our nails short and keep them clean?",
      mcq(
        [
          "Long nails look ugly",
          "Dirt and germs hide under long nails and can make us sick",
          "Nails do not matter",
          "To play faster",
        ],
        1,
      ),
      "Dirt and germs hide under long nails",
      [
        "Germs under nails can get into food.",
        "Clean short nails are healthier.",
      ],
    ),
    bq({
      key: "st1a-body-21",
      difficulty: "standard",
      prompt: "Name any two main parts of the body and say what each one does.",
      answer: text([
        "head thinks",
        "heart pumps blood",
        "legs walk",
        "hands hold",
        "tummy holds food",
        "eyes see",
        "ears hear",
        "feet run",
      ]),
      finalAnswer: "e.g. The heart pumps blood; the legs help us walk",
      steps: [
        ["Name one body part and its job", "e.g. heart pumps blood.", "M1"],
        [
          "Name a second body part and its job",
          "e.g. legs walk and run.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct body part with its function."],
    }),
    bq({
      key: "st1a-body-22",
      difficulty: "standard",
      prompt: "Give two healthy habits that keep your body strong.",
      answer: text([
        "wash hands",
        "eat vegetables",
        "drink clean water",
        "sleep enough",
        "brush teeth",
        "exercise",
        "bathe",
      ]),
      finalAnswer: "e.g. Washing hands and eating vegetables",
      steps: [
        ["Give one healthy habit", "Any from the list.", "M1"],
        ["Give a second healthy habit", "Any different correct habit.", "A1"],
      ],
      notes: ["Award one mark per correct habit, maximum two."],
    }),
    q1(
      "st1a-body-23",
      "standard",
      "Which is the best reason to exercise by playing every day?",
      mcq(
        [
          "It makes food taste better",
          "It makes muscles strong and the heart work well",
          "It stops us needing water",
          "It makes us grow a second head",
        ],
        1,
      ),
      "It makes muscles strong and the heart work well",
      ["Exercise strengthens the body.", "A strong heart pumps blood well."],
    ),
    q1(
      "st1a-body-24",
      "standard",
      "Why should we not eat too many sweets and crisps?",
      mcq(
        [
          "They are too expensive",
          "They do not give the body the good things it needs and can make us sick",
          "They are too healthy",
          "They help us grow faster",
        ],
        1,
      ),
      "They lack what the body needs and can make us sick",
      [
        "Sweets and crisps are not balanced food.",
        "Too much can cause tooth decay and sickness.",
      ],
    ),
    q1(
      "st1a-body-25",
      "advanced",
      "A child eats only ugali and does not eat vegetables or meat. What could happen to the body?",
      mcq(
        [
          "The body gets all it needs from ugali alone",
          "The body may not grow well or may get sick because it misses other foods",
          "The child will never get hungry",
          "Nothing will happen",
        ],
        1,
      ),
      "The body may not grow well or may get sick",
      [
        "Ugali gives energy but not all nutrients.",
        "Vegetables, proteins and fruits are also needed.",
      ],
    ),
    q1(
      "st1a-body-26",
      "advanced",
      "Which of these is the safest thing to do when your knee is hurt?",
      mcq(
        [
          "Keep running on it",
          "Tell an adult and rest the knee",
          "Hide it and play on",
          "Put soil on it",
        ],
        1,
      ),
      "Tell an adult and rest the knee",
      ["Rest lets the body heal.", "An adult can treat the injury."],
    ),
    q1(
      "st1a-body-27",
      "advanced",
      "Why do doctors tell us to wash hands with soap and not just water?",
      mcq(
        [
          "Soap makes hands smell nice only",
          "Soap kills germs that water alone cannot remove",
          "Water is not clean",
          "Soap makes us grow",
        ],
        1,
      ),
      "Soap kills germs that water alone cannot remove",
      [
        "Germs stick to skin.",
        "Soap removes dirt and germs better than water.",
      ],
    ),
    bq({
      key: "st1a-body-28",
      difficulty: "advanced",
      prompt:
        "Explain why taking care of our bodies is important, using two healthy habits in your answer.",
      answer: text([
        "stay healthy",
        "not get sick",
        "grow well",
        "have energy",
        "wash hands",
        "eat good food",
        "sleep",
        "exercise",
      ]),
      finalAnswer:
        "e.g. Taking care keeps us healthy; washing hands and eating good food help us not get sick",
      steps: [
        [
          "Say why body care matters",
          "We stay healthy, strong and do not get sick.",
          "M1",
        ],
        [
          "Give one healthy habit with a reason",
          "e.g. washing hands stops germs.",
          "A1",
        ],
        [
          "Give a second habit or reason",
          "e.g. good food helps us grow.",
          "A1",
        ],
      ],
      notes: ["Award marks for a correct reason plus two sensible habits."],
    }),
    q1(
      "st1a-body-29",
      "advanced",
      "Which of these shows a healthy daily routine?",
      mcq(
        [
          "Wake late, skip breakfast, eat only chips, no sleep",
          "Wake early, eat a good breakfast, play outside, sleep early",
          "Play all night and sleep all day",
          "Never wash hands or bath",
        ],
        1,
      ),
      "Wake early, eat well, play and sleep early",
      [
        "It includes food, exercise, cleanliness and sleep.",
        "Healthy routines keep the body strong.",
      ],
    ),
    q1(
      "st1a-body-30",
      "advanced",
      "Amina's hands are dirty after playing outside. What is the best next step before she eats?",
      mcq(
        [
          "Wipe them on her shirt",
          "Wash them with soap and clean water",
          "Lick them clean",
          "Do nothing",
        ],
        1,
      ),
      "Wash them with soap and clean water",
      ["Soap and water remove germs.", "Clean hands prevent sickness."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Simple machines                                                 */
/* ------------------------------------------------------------------ */

const simpleMachines = makeConcept({
  slug: "g1-simple-machines",
  title: "Simple machines: wheels, levers, ramps and pulleys",
  summary:
    "Identify simple machines in everyday objects and say how they make work easier.",
  lesson: {
    objectives: [
      "Name simple machines: wheel and axle, lever, inclined plane and pulley",
      "Match everyday objects to the simple machine they use",
      "Say how simple machines make work easier",
    ],
    explanation: [
      "A machine is something that helps us do work. A simple machine is a basic machine with few or no moving parts. The wheel and axle helps things roll. A lever helps us lift or move heavy things. An inclined plane, or ramp, helps us move heavy things up. A pulley helps us lift things up using a rope.",
      "We use simple machines every day. A bicycle uses wheels to move easily. A wheelbarrow uses a wheel and two handles to carry heavy loads. A see-saw and scissors use levers. A slide and a loading ramp use inclined planes. A flag pole uses a pulley to raise the flag.",
      "Simple machines make work easier by changing the direction of a force or by letting us use less effort. Pushing a box up a ramp is easier than lifting it straight up. Pulling a rope on a pulley lifts a bucket from a well with less effort.",
    ],
    keyFacts: [
      {
        title: "Simple machines",
        statement:
          "Wheel and axle, lever, inclined plane and pulley are simple machines.",
      },
      {
        title: "Everyday use",
        statement:
          "Bicycles use wheels, see-saws use levers, slides use ramps and flag poles use pulleys.",
      },
      {
        title: "Why they help",
        statement:
          "Simple machines make work easier by changing direction or reducing effort.",
      },
    ],
    workedExample: {
      problem:
        "What simple machine does a wheelbarrow use and how does it help?",
      steps: [
        "A wheelbarrow has a wheel and handles.",
        "It uses a wheel and axle.",
        "The wheel lets heavy loads roll with less effort.",
      ],
      answer:
        "A wheelbarrow uses a wheel and axle, which makes carrying heavy loads easier.",
    },
    commonMistakes: [
      "Thinking a machine must be big or electric",
      "Forgetting that a ramp is also called an inclined plane",
      "Thinking a pulley and a lever are the same thing",
    ],
    realLifeLink:
      "In Kenya we see simple machines everywhere: boda boda bicycles and wheelbarrows at the market, slides at schools, ramps for loading lorries and pulleys on water tanks.",
    diagrams: [machinesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Simple machine",
      statement:
        "A simple machine is a basic machine that helps us do work with less effort. Wheels, levers, ramps and pulleys are simple machines.",
    },
    {
      kind: "principle",
      title: "How simple machines help",
      statement:
        "Simple machines change the direction of a force or reduce the effort needed to do work.",
    },
  ],
  questions: [
    q1(
      "st1a-machines-01",
      "foundation",
      "Which simple machine helps a bicycle move easily?",
      mcq(["Lever", "Wheel and axle", "Pulley", "Ramp"], 1),
      "Wheel and axle",
      ["Bicycle wheels roll.", "The wheel and axle make moving easy."],
    ),
    q1(
      "st1a-machines-02",
      "foundation",
      "A see-saw is an example of which simple machine?",
      mcq(["Ramp", "Pulley", "Lever", "Wheel"], 2),
      "Lever",
      [
        "A see-saw board rests on a point and lifts up and down.",
        "That is a lever.",
      ],
    ),
    q1(
      "st1a-machines-03",
      "foundation",
      "What do we call a sloping surface that helps us move heavy things up?",
      mcq(["Wheel", "Lever", "Pulley", "Ramp (inclined plane)"], 3),
      "Ramp (inclined plane)",
      ["A ramp is also called an inclined plane.", "It makes lifting easier."],
    ),
    q1(
      "st1a-machines-04",
      "foundation",
      "A flag pole uses a rope and wheel to raise the flag. Which simple machine is this?",
      mcq(["Pulley", "Lever", "Wheelbarrow", "Ramp"], 0),
      "Pulley",
      ["The rope goes over a wheel on top of the pole.", "That is a pulley."],
    ),
    q1(
      "st1a-machines-05",
      "foundation",
      "Why do simple machines help us?",
      mcq(
        [
          "They make work harder",
          "They make work easier",
          "They make us tired",
          "They do no work",
        ],
        1,
      ),
      "They make work easier",
      ["Machines reduce the effort needed.", "That is why we use them."],
    ),
    q1(
      "st1a-machines-06",
      "foundation",
      "Which of these is a simple machine?",
      mcq(["A bicycle wheel", "A mango", "A stone", "A cow"], 0),
      "A bicycle wheel",
      ["A wheel is a simple machine.", "The others are not machines."],
    ),
    q1(
      "st1a-machines-07",
      "foundation",
      "Scissors use which simple machine to cut paper?",
      mcq(["Pulley", "Ramp", "Lever", "Wheel"], 2),
      "Lever",
      [
        "The two blades of scissors work like levers.",
        "They make cutting easier.",
      ],
    ),
    q1(
      "st1a-machines-08",
      "foundation",
      "Which simple machine does a slide at school use?",
      mcq(["Lever", "Wheel", "Inclined plane (ramp)", "Pulley"], 2),
      "Inclined plane (ramp)",
      ["A slide is a sloping surface.", "That is an inclined plane."],
    ),
    q1(
      "st1a-machines-09",
      "foundation",
      "What is a machine?",
      mcq(
        [
          "Something that only makes noise",
          "Something that helps us do work",
          "Only big machines like tractors",
          "Something that eats food",
        ],
        1,
      ),
      "Something that helps us do work",
      ["Machines help us do work.", "Simple machines have few parts."],
    ),
    q1(
      "st1a-machines-10",
      "foundation",
      "A wheelbarrow helps us carry heavy things. Which simple machine does it mainly use?",
      mcq(["Lever", "Wheel and axle", "Pulley", "Ramp"], 1),
      "Wheel and axle",
      [
        "The wheel lets the load roll.",
        "The handles act as levers too, but the wheel helps most.",
      ],
    ),
    q1(
      "st1a-machines-11",
      "foundation",
      "Which of these would be easiest to move up a hill: lifting straight up or using a ramp?",
      mcq(
        [
          "Lifting straight up",
          "Using a ramp",
          "Throwing it",
          "Pushing it through water",
        ],
        1,
      ),
      "Using a ramp",
      [
        "A ramp is an inclined plane.",
        "It takes less effort to push up a ramp.",
      ],
    ),
    q1(
      "st1a-machines-12",
      "foundation",
      "What is a lever?",
      mcq(
        [
          "A rope that lifts things",
          "A bar that rests on a point and helps lift or move things",
          "A round thing that rolls",
          "A sloping road",
        ],
        1,
      ),
      "A bar that rests on a point",
      ["Think of a see-saw board.", "It rests on a point in the middle."],
    ),
    q1(
      "st1a-machines-13",
      "foundation",
      "Look at the table. Which object uses a pulley?",
      mcq(
        ["Bicycle wheel", "Bottle opener", "Loading ramp", "Flag pole rope"],
        3,
      ),
      "Flag pole rope",
      ["The pulley lifts the flag with a rope.", "It is in the table."],
      machinesTable,
    ),
    q1(
      "st1a-machines-14",
      "foundation",
      "A bottle opener helps open a bottle. It works like which simple machine?",
      mcq(["Wheel", "Lever", "Ramp", "Pulley"], 1),
      "Lever",
      [
        "You press down on one end to lift the cap.",
        "That is how a lever works.",
      ],
    ),
    q1(
      "st1a-machines-15",
      "foundation",
      "Which of these is NOT a simple machine?",
      mcq(["Wheel", "Lever", "Mango", "Pulley"], 2),
      "Mango",
      [
        "A mango is a fruit, not a machine.",
        "Wheel, lever and pulley are simple machines.",
      ],
    ),
    q1(
      "st1a-machines-16",
      "standard",
      "How does a wheel make work easier?",
      mcq(
        [
          "It makes things heavier",
          "It lets things roll instead of being dragged or lifted",
          "It stops movement",
          "It makes things break",
        ],
        1,
      ),
      "It lets things roll instead of being dragged",
      [
        "Rolling needs less effort than dragging.",
        "That is why we use wheels.",
      ],
    ),
    q1(
      "st1a-machines-17",
      "standard",
      "A lorry driver uses a ramp to load heavy boxes. Which simple machine is the ramp?",
      mcq(["Lever", "Pulley", "Inclined plane", "Wheelbarrow"], 2),
      "Inclined plane",
      ["A ramp is an inclined plane.", "Boxes roll up with less effort."],
    ),
    q1(
      "st1a-machines-18",
      "standard",
      "Why is it easier to raise a bucket from a well with a pulley than pulling it straight up?",
      mcq(
        [
          "The pulley makes the bucket heavier",
          "The pulley changes the direction of the pull and reduces effort",
          "Pulleys do not help at all",
          "The rope becomes shorter",
        ],
        1,
      ),
      "The pulley changes direction and reduces effort",
      ["You pull down on the rope.", "The wheel lifts the bucket up."],
    ),
    q1(
      "st1a-machines-19",
      "standard",
      "Which object uses BOTH a wheel and a lever?",
      mcq(
        ["A flag pole", "A wheelbarrow", "A slide", "A bottle opener only"],
        1,
      ),
      "A wheelbarrow",
      ["The wheel rolls the load.", "The handles act like a lever to lift it."],
    ),
    q1(
      "st1a-machines-20",
      "standard",
      "A wheelbarrow is harder to push on soft sand than on a smooth road. What does this show?",
      mcq(
        [
          "Simple machines never work",
          "The surface matters; a smooth surface makes rolling easier",
          "Wheels only work in water",
          "Sand makes wheels spin faster",
        ],
        1,
      ),
      "A smooth surface makes rolling easier",
      [
        "Soft sand sinks and stops the wheel.",
        "Machines work best on firm surfaces.",
      ],
    ),
    bq({
      key: "st1a-machines-21",
      difficulty: "standard",
      prompt: "Name two simple machines and one object that uses each.",
      answer: text([
        "wheel bicycle",
        "lever see-saw",
        "ramp slide",
        "pulley flag pole",
        "lever scissors",
        "wheel wheelbarrow",
        "ramp loading ramp",
      ]),
      finalAnswer: "e.g. Wheel—bicycle; lever—see-saw",
      steps: [
        [
          "Name a simple machine with an object",
          "e.g. wheel and bicycle.",
          "M1",
        ],
        [
          "Name a second machine with an object",
          "e.g. lever and see-saw.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct machine-object pair."],
    }),
    bq({
      key: "st1a-machines-22",
      difficulty: "standard",
      prompt:
        "Explain how a ramp (inclined plane) makes it easier to move a heavy box into a lorry.",
      answer: text([
        "less effort",
        "roll up",
        "push instead of lift",
        "easier",
        "sloping",
      ]),
      finalAnswer:
        "The ramp lets us push the box up with less effort than lifting it",
      steps: [
        ["A ramp is a sloping surface", "It is an inclined plane.", "M1"],
        [
          "We push or roll the box up",
          "Instead of lifting it straight up.",
          "A1",
        ],
        ["This needs less effort", "The work is easier.", "A1"],
      ],
      notes: [
        "Accept any answer that says the ramp reduces the effort needed.",
      ],
    }),
    q1(
      "st1a-machines-23",
      "standard",
      "A door handle helps us open a heavy door easily. Which simple machine idea does it use?",
      mcq(
        [
          "A pulley",
          "A lever — pushing or pulling far from the hinge needs less effort",
          "A ramp",
          "A wheel only",
        ],
        1,
      ),
      "A lever",
      [
        "The handle is far from the hinge.",
        "A small push moves the door a lot.",
      ],
    ),
    q1(
      "st1a-machines-24",
      "standard",
      "Which of these is a correct way simple machines help us?",
      mcq(
        [
          "They make us use more strength always",
          "They change the direction of a force or reduce effort",
          "They only work for grown-ups",
          "They make heavy things heavier",
        ],
        1,
      ),
      "They change direction or reduce effort",
      [
        "That is the main job of a simple machine.",
        "Examples: ramps and pulleys.",
      ],
    ),
    q1(
      "st1a-machines-25",
      "advanced",
      "A school wants children to climb onto a stage safely. Which simple machine would help most?",
      mcq(
        [
          "A pulley on the roof",
          "A ramp or steps",
          "A lever balanced on one point",
          "A wheelbarrow",
        ],
        1,
      ),
      "A ramp or steps",
      [
        "A ramp is an inclined plane.",
        "It lets children walk up with less effort and safely.",
      ],
    ),
    q1(
      "st1a-machines-26",
      "advanced",
      "Which is the best example of a lever in the home?",
      mcq(
        [
          "A rolling pin",
          "A bottle opener or a pair of scissors",
          "A bucket",
          "A pillow",
        ],
        1,
      ),
      "A bottle opener or scissors",
      ["Both work by pushing on one end to move another.", "That is a lever."],
    ),
    q1(
      "st1a-machines-27",
      "advanced",
      "Why is a long ramp sometimes better than a short steep ramp for loading a lorry?",
      mcq(
        [
          "Long ramps are prettier",
          "A gentler slope needs less effort to push the load up",
          "Short ramps do not work",
          "Long ramps make boxes heavier",
        ],
        1,
      ),
      "A gentler slope needs less effort",
      [
        "A gentle slope is easier to climb.",
        "Less force is needed on a longer ramp.",
      ],
    ),
    bq({
      key: "st1a-machines-28",
      difficulty: "advanced",
      prompt:
        "A pulley is used to raise a flag. Draw or describe how the pulley makes the job easier.",
      answer: text([
        "rope",
        "pull down",
        "flag goes up",
        "less effort",
        "wheel",
        "change direction",
      ]),
      finalAnswer:
        "You pull the rope down and the pulley lifts the flag up with less effort",
      steps: [
        ["The flag rope goes over a wheel", "The wheel is the pulley.", "M1"],
        [
          "Pulling down lifts the flag up",
          "The pulley changes the direction.",
          "A1",
        ],
        ["It needs less effort", "Raising the flag is easier.", "A1"],
      ],
      notes: [
        "Award marks for mentioning the rope, direction change and reduced effort.",
      ],
    }),
    q1(
      "st1a-machines-29",
      "advanced",
      "Which simple machine would be MOST useful for lifting a heavy sack onto a high shelf?",
      mcq(
        [
          "A wheelbarrow",
          "A pulley or a lever",
          "A ramp on the floor",
          "A slide",
        ],
        1,
      ),
      "A pulley or a lever",
      ["A pulley lifts things up.", "A lever can lift with less effort."],
    ),
    q1(
      "st1a-machines-30",
      "advanced",
      "A farmer wants to move a heavy drum of water up a steep bank. Which TWO simple machines could help?",
      mcq(
        [
          "Pulley and wheelbarrow only",
          "Inclined plane (ramp) and lever",
          "Ramp and pulley",
          "Lever and wheel",
        ],
        2,
      ),
      "Ramp and pulley",
      ["A ramp lets the drum roll up.", "A pulley can lift it over the bank."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Materials we use                                                */
/* ------------------------------------------------------------------ */

const materials = makeConcept({
  slug: "g1-materials-we-use",
  title: "Materials we use to make things",
  summary:
    "Name common materials such as wood, metal, plastic and cloth, and say what each is good for.",
  lesson: {
    objectives: [
      "Name common materials: wood, metal, plastic, cloth, paper, glass and stone",
      "Say what each material is good for",
      "Choose a suitable material for a given job",
    ],
    explanation: [
      "Everything around us is made from materials. Wood comes from trees and is strong and easy to shape, so we make chairs, tables, jembes and houses from it. Metal, like iron and aluminium, is very strong and hard, so we make knives, spoons, bicycles and gates from it.",
      "Plastic is light, cheap and does not rust, so we make buckets, plates, basins and toys from it. Cloth, like cotton and kitenge, is soft and can be washed, so we make shirts, dresses and shukas from it. Paper is light and good for writing on, so we make books and exercise books from it.",
      "Some materials need care. Glass is hard but breaks easily and can cut us, so we must be careful with it. We choose materials for jobs: a raincoat is made of plastic because plastic does not soak up water. We must not waste materials and must use sharp or breakable things safely.",
    ],
    keyFacts: [
      {
        title: "Common materials",
        statement:
          "Wood, metal, plastic, cloth, paper, glass and stone are common materials.",
      },
      {
        title: "Good for jobs",
        statement:
          "Wood for furniture, metal for strong tools, plastic for buckets, cloth for clothes.",
      },
      {
        title: "Safety",
        statement:
          "Glass breaks easily and metal can be sharp, so we handle them carefully.",
      },
    ],
    workedExample: {
      problem: "Why is a raincoat made of plastic and not of paper?",
      steps: [
        "A raincoat must keep rain out.",
        "Plastic does not soak up water; paper does.",
        "So plastic is the better material for a raincoat.",
      ],
      answer:
        "Plastic is used because it does not soak up water, unlike paper.",
    },
    commonMistakes: [
      "Thinking all materials are the same",
      "Forgetting that glass can break and cut",
      "Thinking paper is strong",
    ],
    realLifeLink:
      "In a Kenyan home you sit on a wooden chair, eat with a metal spoon, carry water in a plastic jerrycan, wear a kitenge shirt, read an exercise book and look through a glass window.",
    diagrams: [materialsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Material",
      statement:
        "A material is what things are made from. Wood, metal, plastic, cloth and paper are materials.",
    },
    {
      kind: "property",
      title: "Choosing materials",
      statement:
        "We choose a material that suits the job, like plastic for a raincoat because it keeps out water.",
    },
  ],
  questions: [
    q1(
      "st1a-materials-01",
      "foundation",
      "Which material is a wooden chair mostly made from?",
      mcq(["Metal", "Wood", "Glass", "Cloth"], 1),
      "Wood",
      ["Chairs are made from wood.", "Wood is strong and easy to shape."],
    ),
    q1(
      "st1a-materials-02",
      "foundation",
      "Which material do we use to make a shirt?",
      mcq(["Glass", "Stone", "Cloth", "Metal"], 2),
      "Cloth",
      [
        "Cloth is soft and can be washed.",
        "Shirts and dresses are made of cloth.",
      ],
    ),
    q1(
      "st1a-materials-03",
      "foundation",
      "Which material is a plastic bucket made from?",
      mcq(["Wood", "Paper", "Plastic", "Glass"], 2),
      "Plastic",
      ["Buckets are made of plastic.", "Plastic does not rust and is light."],
    ),
    q1(
      "st1a-materials-04",
      "foundation",
      "Which material is a knife mostly made from?",
      mcq(["Cloth", "Paper", "Wood only", "Metal"], 3),
      "Metal",
      ["Knives are made of metal.", "Metal is hard and strong for cutting."],
    ),
    q1(
      "st1a-materials-05",
      "foundation",
      "Which material is an exercise book made from?",
      mcq(["Paper", "Metal", "Cloth", "Glass"], 0),
      "Paper",
      [
        "Books and exercise books are made of paper.",
        "Paper is good for writing on.",
      ],
    ),
    q1(
      "st1a-materials-06",
      "foundation",
      "What is a material?",
      mcq(
        [
          "What things are made from",
          "A kind of animal",
          "A weather pattern",
          "A type of food only",
        ],
        0,
      ),
      "What things are made from",
      [
        "Materials are the substances things are made of.",
        "Wood, metal and plastic are materials.",
      ],
    ),
    q1(
      "st1a-materials-07",
      "foundation",
      "Which material is soft and can be washed?",
      mcq(["Glass", "Metal", "Cloth", "Stone"], 2),
      "Cloth",
      ["Cloth is soft.", "We wash clothes made of cloth."],
    ),
    q1(
      "st1a-materials-08",
      "foundation",
      "Which material does NOT soak up water easily?",
      mcq(["Paper", "Cloth dry", "Plastic", "Wood wet"], 2),
      "Plastic",
      ["Plastic repels water.", "That is why buckets are plastic."],
    ),
    q1(
      "st1a-materials-09",
      "foundation",
      "Which material is used to make a window?",
      mcq(["Wood", "Paper", "Glass", "Cloth"], 2),
      "Glass",
      ["Windows are made of glass.", "Glass lets light through."],
    ),
    q1(
      "st1a-materials-10",
      "foundation",
      "Which material comes from trees?",
      mcq(["Metal", "Plastic", "Wood", "Glass"], 2),
      "Wood",
      ["Wood comes from trees.", "We use it for furniture and houses."],
    ),
    q1(
      "st1a-materials-11",
      "foundation",
      "Which of these is the hardest material?",
      mcq(["Paper", "Cloth", "Metal", "Feather"], 2),
      "Metal",
      ["Metal is very hard and strong.", "It is used for tools and gates."],
    ),
    q1(
      "st1a-materials-12",
      "foundation",
      "Which material is light and cheap and does not rust?",
      mcq(["Iron", "Plastic", "Wood", "Glass"], 1),
      "Plastic",
      ["Plastic is light and cheap.", "It does not rust like metal."],
    ),
    q1(
      "st1a-materials-13",
      "foundation",
      "A jerrycan for carrying water is made of which material?",
      mcq(["Paper", "Cloth", "Plastic", "Glass"], 2),
      "Plastic",
      ["Jerrycans are made of plastic.", "Plastic does not leak or rust."],
    ),
    q1(
      "st1a-materials-14",
      "foundation",
      "Which material should NOT be used to make a raincoat?",
      mcq(["Plastic", "Cloth treated", "Paper", "Rubber"], 2),
      "Paper",
      ["Paper soaks up water.", "A raincoat must keep rain out."],
    ),
    q1(
      "st1a-materials-15",
      "foundation",
      "Look at the table. Which material is good for making clothes?",
      mcq(["Metal", "Glass", "Cloth", "Paper"], 2),
      "Cloth",
      ["Cloth is soft and washable.", "It is in the table."],
      materialsTable,
    ),
    q1(
      "st1a-materials-16",
      "standard",
      "Why is a cooking spoon often made of wood or plastic and not metal?",
      mcq(
        [
          "Metal spoons do not exist",
          "Wood and plastic do not get as hot and are safe to hold",
          "Metal is too soft",
          "Spoons must float",
        ],
        1,
      ),
      "Wood and plastic stay cooler and are safe to hold",
      [
        "Metal conducts heat and can burn the hand.",
        "Wood and plastic insulate better.",
      ],
    ),
    q1(
      "st1a-materials-17",
      "standard",
      "Which material would be best for a school desk top that must last a long time?",
      mcq(["Paper", "Wood or metal", "Cloth", "Glass only"], 1),
      "Wood or metal",
      ["Both are strong and durable.", "Paper and cloth would tear quickly."],
    ),
    q1(
      "st1a-materials-18",
      "standard",
      "Why is glass NOT used to make a football?",
      mcq(
        [
          "Glass is too light",
          "Glass breaks easily and cannot bounce like a ball needs to",
          "Glass is too soft",
          "Glass is too cheap",
        ],
        1,
      ),
      "Glass breaks easily and cannot bounce",
      [
        "A ball must be tough and bouncy.",
        "Leather or plastic is used instead.",
      ],
    ),
    q1(
      "st1a-materials-19",
      "standard",
      "A kitenge shirt is made of cloth. Why is cloth a good choice for a shirt?",
      mcq(
        [
          "Cloth is very hard",
          "Cloth is soft, comfortable and can be washed",
          "Cloth does not breathe",
          "Cloth is heavy and hot",
        ],
        1,
      ),
      "Cloth is soft, comfortable and washable",
      ["Clothes must be comfortable.", "Cloth can be washed and dried."],
    ),
    q1(
      "st1a-materials-20",
      "standard",
      "Which material is used for the soles of many shoes because it is tough and does not soak water easily?",
      mcq(["Paper", "Cloth", "Rubber or plastic", "Feather"], 2),
      "Rubber or plastic",
      [
        "Shoe soles need to be tough and water-resistant.",
        "Rubber and plastic fit the job.",
      ],
    ),
    bq({
      key: "st1a-materials-21",
      difficulty: "standard",
      prompt: "Name two materials and one thing made from each.",
      answer: text([
        "wood chair",
        "metal spoon",
        "plastic bucket",
        "cloth shirt",
        "paper book",
        "glass window",
        "stone wall",
      ]),
      finalAnswer: "e.g. Wood—chair; plastic—bucket",
      steps: [
        ["Name a material with a product", "e.g. metal and knife.", "M1"],
        [
          "Name a second material with a product",
          "e.g. cloth and shirt.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct material-product pair."],
    }),
    bq({
      key: "st1a-materials-22",
      difficulty: "standard",
      prompt: "Explain why a raincoat is made of plastic and not of paper.",
      answer: text([
        "plastic waterproof",
        "paper soaks water",
        "keep dry",
        "does not soak",
        "rain",
      ]),
      finalAnswer:
        "Plastic does not soak up water, but paper does, so plastic keeps us dry",
      steps: [
        [
          "A raincoat must keep out rain",
          "It must not let water through.",
          "M1",
        ],
        ["Plastic does not soak water", "Paper soaks up water easily.", "A1"],
        ["So plastic is the right material", "It keeps the wearer dry.", "A1"],
      ],
      notes: ["Award marks for identifying the water-resistance property."],
    }),
    q1(
      "st1a-materials-23",
      "standard",
      "Which material is best for a window because it lets light through?",
      mcq(["Wood", "Metal sheet", "Glass", "Cloth"], 2),
      "Glass",
      ["Glass is transparent.", "Light passes through glass."],
    ),
    q1(
      "st1a-materials-24",
      "standard",
      "Why must we be careful with glass?",
      mcq(
        [
          "Glass is too expensive",
          "Glass is hard but breaks easily and the pieces can cut us",
          "Glass melts in the sun",
          "Glass is soft",
        ],
        1,
      ),
      "Glass breaks easily and can cut us",
      ["Broken glass is sharp.", "We must handle glass carefully."],
    ),
    q1(
      "st1a-materials-25",
      "advanced",
      "A farmer needs a container to carry water from the river to the shamba. Which material is best and why?",
      mcq(
        [
          "Paper — it is cheap",
          "Plastic — it does not leak or rust",
          "Cloth — it is soft",
          "Glass — it is clear",
        ],
        1,
      ),
      "Plastic — it does not leak or rust",
      [
        "A water container must not leak.",
        "Plastic is strong, light and waterproof.",
      ],
    ),
    q1(
      "st1a-materials-26",
      "advanced",
      "Why is a metal spoon good for stirring a hot pot of tea but a plastic one may melt?",
      mcq(
        [
          "Metal is prettier",
          "Metal can withstand high heat without melting, plastic cannot",
          "Plastic spoons do not exist",
          "Metal is cheaper",
        ],
        1,
      ),
      "Metal withstands heat; plastic can melt",
      [
        "Heat resistance matters when choosing materials.",
        "Plastic melts at lower temperatures.",
      ],
    ),
    q1(
      "st1a-materials-27",
      "advanced",
      "Which material property makes metal good for a gate that must last for years?",
      mcq(
        [
          "It is soft",
          "It is strong, hard and does not rot",
          "It is cheap paper",
          "It is transparent",
        ],
        1,
      ),
      "It is strong, hard and does not rot",
      ["Gates need strength and durability.", "Metal lasts long outdoors."],
    ),
    bq({
      key: "st1a-materials-28",
      difficulty: "advanced",
      prompt:
        "Choose a material for a school bag that must be strong, light and washable. Explain your choice.",
      answer: text([
        "plastic",
        "cloth",
        "strong",
        "light",
        "washable",
        "canvas",
        "nylon",
      ]),
      finalAnswer:
        "e.g. Plastic or strong cloth — it is strong, light and can be washed",
      steps: [
        ["Name a suitable material", "Plastic, nylon or strong cloth.", "M1"],
        [
          "Give a reason that matches the job",
          "It is strong, light and washable.",
          "A1",
        ],
        [
          "Reject a poor material with reason",
          "e.g. paper tears; glass breaks.",
          "A1",
        ],
      ],
      notes: ["Award marks for a sensible material and matching reasons."],
    }),
    q1(
      "st1a-materials-29",
      "advanced",
      "Which material is MOST suitable for a drinking cup and why?",
      mcq(
        [
          "Paper — cheapest",
          "Plastic or glass — hard, washable and does not soak",
          "Cloth — soft",
          "Wood — natural",
        ],
        1,
      ),
      "Plastic or glass — hard, washable and waterproof",
      ["A cup must hold liquid.", "It must not leak or soak."],
    ),
    q1(
      "st1a-materials-30",
      "advanced",
      "A broken window has sharp pieces of glass on the floor. What is the safest thing to do?",
      mcq(
        [
          "Walk over it carefully",
          "Tell an adult and do not touch the pieces with bare hands",
          "Pick up pieces with fingers",
          "Ignore it",
        ],
        1,
      ),
      "Tell an adult; do not touch with bare hands",
      [
        "Glass pieces are sharp and can cut.",
        "An adult can clean it up safely.",
      ],
    ),
  ],
});

export const scitech1ExpandA: StrandSeed = {
  slug: "my-body-and-simple-machines",
  title: "My Body and Simple Machines",
  subStrands: [
    {
      slug: "my-body",
      title: "My Body",
      description:
        "The five senses, main body parts and habits that keep the body healthy.",
      concepts: [fiveSenses, bodyCare],
    },
    {
      slug: "simple-machines",
      title: "Simple Machines and Materials",
      description:
        "Wheels, levers, ramps and pulleys, and the materials we use to make things.",
      concepts: [simpleMachines, materials],
    },
  ],
};
