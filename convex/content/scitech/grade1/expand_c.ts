import { bq, flow, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 1 Science and Technology — expansion strand C.
 * Covers new topics: fruits and vegetables we eat, uses of water,
 * rubbish and recycling, and simple science tools like the magnifying
 * glass and thermometer.
 * Question keys are prefixed "st1c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const fruitVegTable = table(
  ["What we eat", "Examples we grow in Kenya", "Good thing it gives the body"],
  [
    ["Fruit", "Mango, orange, banana, pawpaw", "Vitamins that keep us healthy"],
    ["Vegetable", "Sukuma wiki, spinach, carrots", "Keeps our bodies strong"],
    ["Staple food", "Ugali, rice, maize, beans", "Energy to play and learn"],
  ],
  "Foods we eat every day",
);

const foodFlow = flow(
  "Keeping food safe",
  [
    ["Wash hands", "Wash hands with soap before eating food."],
    ["Wash the food", "Rinse vegetables and fruit with clean water."],
    ["Keep it covered", "Cover food so flies and dirt do not touch it."],
    ["Eat while fresh", "Eat food while it is fresh and clean."],
  ],
  { caption: "Clean food keeps us well." },
);

const waterTable = table(
  ["Use of water", "Example"],
  [
    ["Drinking", "We drink clean water every day"],
    ["Cooking", "We use water to cook ugali, rice and tea"],
    ["Washing", "We wash hands, dishes and clothes with water"],
    ["Watering plants", "We water our sukuma wiki and flowers"],
    ["Bathing", "We bathe to keep our bodies clean"],
  ],
  "Ways we use water",
);

const saveWaterTable = table(
  ["What to do", "Why it helps"],
  [
    ["Turn off taps", "Stops clean water from running away"],
    ["Repair leaking taps", "A drip wastes many litres of water"],
    ["Use a cup to rinse", "Uses less water than running the tap"],
    ["Water plants in the morning", "Less water is lost to the sun"],
  ],
  "Saving clean water",
);

const rubbishTable = table(
  ["Material", "Example", "Can we reuse or recycle it?"],
  [
    ["Paper", "Old exercise books", "Yes, make new paper"],
    ["Plastic", "Old bottles and bags", "Yes, make new items"],
    ["Metal", "Old cans and tins", "Yes, melt and make new things"],
    ["Glass", "Broken bottles", "Yes, make new bottles"],
    ["Food scraps", "Peels and leftovers", "Yes, make manure for the shamba"],
  ],
  "Rubbish and things we can reuse",
);

const toolsTable = table(
  ["Tool", "What it helps us do"],
  [
    ["Magnifying glass", "Make small things look bigger"],
    ["Thermometer", "Measure how hot or cold something is"],
    ["Ruler", "Measure how long or tall things are"],
    ["Balance", "Measure how heavy things are"],
    ["Torch", "Give light when it is dark"],
  ],
  "Simple tools scientists use",
);

/* ------------------------------------------------------------------ */
/* 1. Fruits and vegetables we eat                                   */
/* ------------------------------------------------------------------ */

const fruitsVegetables = makeConcept({
  slug: "g1-fruits-and-vegetables",
  title: "Fruits and vegetables we eat",
  summary:
    "Name common fruits and vegetables grown in Kenya and say why we must eat them.",
  lesson: {
    objectives: [
      "Name common fruits and vegetables we eat in Kenya",
      "Explain why eating fruits and vegetables keeps us healthy",
      "Describe how to keep food clean and safe to eat",
    ],
    explanation: [
      "Fruits and vegetables give our bodies vitamins and minerals that keep us strong and healthy. In Kenya we eat fruits like mangoes, bananas, oranges and pawpaws, and vegetables like sukuma wiki, spinach and carrots. Staples like ugali, rice, maize and beans give us energy.",
      "We must eat a variety of foods. Eating only one kind of food does not give the body everything it needs. Fruits and vegetables also help our bodies fight sickness.",
      "We must also keep our food clean. We wash our hands with soap before eating, rinse vegetables and fruit with clean water, and cover food so flies and dirt do not land on it. Food that is dirty or left open can make us sick.",
    ],
    keyFacts: [
      {
        title: "Fruits",
        statement:
          "Mangoes, bananas, oranges and pawpaws are fruits we eat in Kenya.",
      },
      {
        title: "Vegetables",
        statement:
          "Sukuma wiki, spinach and carrots are vegetables that keep us healthy.",
      },
      {
        title: "Clean food",
        statement:
          "Wash hands and food, and keep food covered so it stays safe.",
      },
    ],
    workedExample: {
      problem: "Why should Amina eat sukuma wiki and a mango with her ugali?",
      steps: [
        "Ugali gives energy to the body.",
        "Sukuma wiki is a vegetable and the mango is a fruit.",
        "Fruits and vegetables give vitamins that keep us healthy.",
      ],
      answer:
        "Eating fruit and vegetables with staples gives the body energy and vitamins, keeping it healthy.",
    },
    commonMistakes: [
      "Thinking only meat and ugali are food; fruits and vegetables are food too",
      "Eating dirty vegetables without washing them",
      "Leaving food open so flies land on it",
    ],
    realLifeLink:
      "At the Kenyan market you can buy sukuma wiki, tomatoes, onions, mangoes and bananas. Families cook sukuma wiki with ugali almost every day because it is cheap and healthy.",
    diagrams: [fruitVegTable, foodFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Fruit and vegetable",
      statement:
        "Fruits and vegetables are plant foods that give the body vitamins and minerals. Examples: mango, banana, sukuma wiki, carrot.",
    },
    {
      kind: "property",
      title: "Healthy eating",
      statement:
        "Eat a variety of foods — staples, vegetables, fruit and proteins — and keep food clean.",
    },
  ],
  questions: [
    q1(
      "st1c-food-01",
      "foundation",
      "Which of these is a fruit?",
      mcq(["Sukuma wiki", "Mango", "Carrot", "Maize"], 1),
      "Mango",
      ["Mangoes grow on trees and are fruits.", "Sukuma wiki and carrot are vegetables; maize is a staple."],
    ),
    q1(
      "st1c-food-02",
      "foundation",
      "Which of these is a vegetable?",
      mcq(["Banana", "Orange", "Sukuma wiki", "Pawpaw"], 2),
      "Sukuma wiki",
      ["Sukuma wiki is a leafy vegetable.", "Banana, orange and pawpaw are fruits."],
    ),
    q1(
      "st1c-food-04",
      "foundation",
      "Which food is a vegetable we grow in Kenya?",
      mcq(["Pineapple", "Spinach", "Sugar", "Salt"], 1),
      "Spinach",
      ["Spinach is a leafy green vegetable.", "Pineapple is a fruit; sugar and salt are not vegetables."],
    ),
    q1(
      "st1c-food-05",
      "foundation",
      "Why do we eat fruits and vegetables?",
      mcq(
        ["They taste nice only",
         "They give the body vitamins and keep us healthy",
         "They make us grow hair",
         "They are not food"],
        1,
      ),
      "They give vitamins and keep us healthy",
      ["Fruits and vegetables have vitamins and minerals.", "These keep the body strong and fight sickness."],
    ),
    q1(
      "st1c-food-07",
      "foundation",
      "Vegetables like sukuma wiki should be washed with what before cooking?",
      mcq(["Milk", "Clean water", "Tea", "Oil"], 1),
      "Clean water",
      ["Washing removes dirt and germs.", "Clean water is safe for washing vegetables."],
    ),
    q1(
      "st1c-food-08",
      "foundation",
      "Why do we cover food after cooking?",
      mcq(
        ["To make it cold",
         "To stop flies and dirt from landing on it",
         "To make it taste sweet",
         "To keep it warm only"],
        1,
      ),
      "To stop flies and dirt",
      ["Flies and dust carry germs.", "Covering food keeps it clean and safe."],
    ),
    q1(
      "st1c-food-10",
      "foundation",
      "Look at the table of foods. Which is a staple food?",
      mcq(["Mango", "Ugali", "Orange", "Spinach"], 1),
      "Ugali",
      ["Ugali is a staple made from maize or millet.", "The table shows staples give energy."],
      fruitVegTable,
    ),
    q1(
      "st1c-food-12",
      "foundation",
      "Which food should we NOT eat if it has flies all over it?",
      mcq(["Clean rice", "Food covered with a lid", "Open leftover food with flies", "Washed fruit"], 2),
      "Open leftover food with flies",
      ["Flies carry germs.", "Dirty food can make us sick."],
    ),
    q1(
      "st1c-food-13",
      "standard",
      "Which meal gives the body the most variety of good foods?",
      mcq(
        ["Ugali alone",
         "Ugali with sukuma wiki and a piece of meat or beans",
         "Sweets only",
         "Only drinking water"],
        1,
      ),
      "Ugali with sukuma wiki and meat or beans",
      ["Staple gives energy; vegetables give vitamins; meat or beans give protein.", "A mixed meal keeps the body healthy."],
    ),
    q1(
      "st1c-food-14",
      "standard",
      "Kamau eats only ugali every day and gets sick often. What is the likely reason?",
      mcq(
        ["Ugali is bad food",
         "He is not eating fruits, vegetables and other foods the body needs",
         "He does not drink water",
         "He sleeps too much"],
        1,
      ),
      "He is missing other needed foods",
      ["The body needs a variety of foods.", "Only eating ugali misses vitamins and other nutrients."],
    ),
    q1(
      "st1c-food-15",
      "standard",
      "Why should we rinse bought vegetables like sukuma wiki before cooking?",
      mcq(
        ["To make them grow",
         "To remove dirt and germs that can make us sick",
         "To make them taste bitter",
         "There is no need"],
        1,
      ),
      "To remove dirt and germs",
      ["Vegetables may carry soil and germs.", "Washing with clean water makes them safe to eat."],
    ),
    q1(
      "st1c-food-16",
      "standard",
      "Which of these is a fruit that grows on a tree in Kenya?",
      mcq(["Carrot", "Mango", "Potato", "Cabbage"], 1),
      "Mango",
      ["Mangoes grow on mango trees.", "Carrot, potato and cabbage grow on the ground or in leaves."],
    ),
    bq({
      key: "st1c-food-17",
      difficulty: "standard",
      prompt: "Name two fruits and two vegetables we eat in Kenya.",
      answer: text([
        "mango banana orange pawpaw",
        "sukuma wiki spinach carrot cabbage",
        "banana mango sukuma wiki spinach",
        "orange pawpaw carrot cabbage",
      ]),
      finalAnswer: "e.g. Fruits: mango and banana; vegetables: sukuma wiki and carrot",
      steps: [
        ["Name two correct fruits", "Any of mango, banana, orange, pawpaw.", "M1"],
        ["Name two correct vegetables", "Any of sukuma wiki, spinach, carrot, cabbage.", "A1"],
      ],
      notes: ["Award one mark for two fruits and one mark for two vegetables."],
    }),
    q1(
      "st1c-food-18",
      "standard",
      "Amina leaves cooked rice open on the table. What could go wrong?",
      mcq(
        ["Nothing will happen",
         "Flies and dust may land on it and make it unsafe to eat",
         "The rice will turn to water",
         "It will become a fruit"],
        1,
      ),
      "Flies and dust can make it unsafe",
      ["Open food attracts flies.", "Covered food stays clean and safe."],
    ),
    q1(
      "st1c-food-19",
      "advanced",
      "Why is it better to eat a meal of ugali, vegetables and a little meat or beans instead of sweets only?",
      mcq(
        ["Sweets give no food energy",
         "The mixed meal gives energy, vitamins and body-building food that keep us healthy",
         "Meat is only for adults",
         "Vegetables are not real food"],
        1,
      ),
      "The mixed meal gives all needed nutrients",
      ["Staples give energy, vegetables give vitamins, proteins build the body.", "Sweets alone cannot keep the body healthy."],
    ),
    q1(
      "st1c-food-20",
      "standard",
      "Otieno's vegetables were sprayed with chemicals at the shamba. Before eating them, what should his family do?",
      mcq(
        ["Eat them at once without washing",
         "Wash them well with clean running water, and peel or cook them properly",
         "Throw them away without trying",
         "Only wash them with dirty water"],
        1,
      ),
      "Wash them well with clean water",
      ["Chemicals on the surface can be washed off.", "Peeling and cooking also make food safer."],
    ),
    bq({
      key: "st1c-food-21",
      difficulty: "advanced",
      prompt:
        "Explain three ways we keep the food we eat clean and safe.",
      answer: text([
        "wash hands with soap",
        "wash vegetables and fruit",
        "cover food",
        "keep food covered",
        "wash food with clean water",
        "eat fresh food",
        "keep flies away",
      ]),
      finalAnswer: "e.g. Wash hands, wash the vegetables and cover the food",
      steps: [
        ["Wash hands with soap before eating", "Germs on hands can spoil food.", "M1"],
        ["Wash vegetables and fruit with clean water", "Removes dirt and germs.", "A1"],
        ["Cover food after cooking", "Keeps flies and dust away.", "A1"],
      ],
      notes: ["Accept any three correct food-safety habits."],
    }),
    q1(
      "st1c-food-22",
      "standard",
      "Which statement about fruits and vegetables is TRUE?",
      mcq(
        ["They are not food",
         "They give the body vitamins that keep us healthy",
         "They should be eaten only by sick people",
         "They make the body weak"],
        1,
      ),
      "They give vitamins that keep us healthy",
      ["Fruits and vegetables contain vitamins and minerals.", "They are an important part of a healthy diet."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Uses of water                                                  */
/* ------------------------------------------------------------------ */

const waterUses = makeConcept({
  slug: "g1-uses-of-water",
  title: "Uses of water",
  summary:
    "Describe the many ways we use water and say how we can save clean water.",
  lesson: {
    objectives: [
      "Name ways we use water: drinking, cooking, washing, bathing and watering plants",
      "Explain why clean water is important for life",
      "Describe ways of saving water, like turning off taps and repairing leaks",
    ],
    explanation: [
      "Water is very important for life. People, animals and plants all need water. We drink clean water every day. We use water to cook food like ugali, rice and tea, and to wash our hands, dishes and clothes. We bathe to keep our bodies clean, and we water our plants and flowers on the shamba.",
      "Clean water keeps us healthy. Dirty or dirty-looking water can carry germs that make us sick, so we must drink boiled or treated clean water. Animals also need clean water to drink.",
      "In many parts of Kenya clean water is not always available, so we must save it. We turn off taps when not using water, repair leaking taps, use a cup to rinse instead of running water, and water plants early in the morning so less water is lost to the sun.",
    ],
    keyFacts: [
      {
        title: "Uses of water",
        statement:
          "We use water for drinking, cooking, washing, bathing and watering plants.",
      },
      {
        title: "Clean water",
        statement:
          "Clean water keeps us healthy; dirty water can carry germs.",
      },
      {
        title: "Saving water",
        statement:
          "Turn off taps, repair leaks and use water carefully.",
      },
    ],
    workedExample: {
      problem: "Give two ways to save clean water at home.",
      steps: [
        "A leaking tap wastes clean water every day.",
        "Turning off the tap when not using it saves water.",
        "Repairing leaks and using a cup to rinse also save water.",
      ],
      answer: "Turn off taps and repair leaking taps to save clean water.",
    },
    commonMistakes: [
      "Leaving taps running while playing or washing",
      "Thinking rainwater in a dirty pond is safe to drink",
      "Thinking only people need water; plants and animals need it too",
    ],
    realLifeLink:
      "Many Kenyan homes fetch water from rivers, boreholes or water ATMs. Saving water matters because dry seasons can make clean water scarce in places like Kitui and Turkana.",
    diagrams: [waterTable, saveWaterTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Water",
      statement:
        "Water is a liquid that all living things need. We use it for drinking, cooking, washing and growing plants.",
    },
    {
      kind: "property",
      title: "Clean water",
      statement:
        "Clean water is safe to drink; dirty water can carry germs that cause sickness.",
    },
  ],
  questions: [
    q1(
      "st1c-water-01",
      "foundation",
      "Which is the most important use of water for our bodies?",
      mcq(["Washing cars", "Drinking clean water", "Watering the road", "Washing windows only"], 1),
      "Drinking clean water",
      ["Our bodies need water to live.", "We must drink clean, safe water every day."],
    ),
    q1(
      "st1c-water-02",
      "foundation",
      "Which of these is a use of water?",
      mcq(["Cooking ugali", "Writing a letter", "Reading a book", "Sleeping"], 0),
      "Cooking ugali",
      ["We use water to cook foods like ugali and rice.", "Cooking needs water."],
    ),
    q1(
      "st1c-water-04",
      "foundation",
      "Plants on the shamba need water to do what?",
      mcq(["Sleep", "Grow", "Fly", "Sing"], 1),
      "Grow",
      ["Water helps plants grow well.", "Without water plants dry up and die."],
    ),
    q1(
      "st1c-water-05",
      "foundation",
      "Which water is safe to drink?",
      mcq(["Dirty pond water", "Water from a dirty puddle", "Boiled or treated clean water", "Water with oil floating on it"], 2),
      "Boiled or treated clean water",
      ["Boiling or treating kills germs.", "Dirty water can make us sick."],
    ),
    q1(
      "st1c-water-07",
      "foundation",
      "We use water to bathe so that our bodies stay what?",
      mcq(["Cold", "Clean", "Hungry", "Tired"], 1),
      "Clean",
      ["Bathing washes away dirt and germs.", "A clean body stays healthy."],
    ),
    q1(
      "st1c-water-08",
      "foundation",
      "Which of these does NOT use water?",
      mcq(["Washing dishes", "Cooking rice", "Watering flowers", "Listening to the radio"], 3),
      "Listening to the radio",
      ["Radio does not need water.", "The other three all use water."],
    ),
    q1(
      "st1c-water-10",
      "foundation",
      "Look at the table. Which is a way to save water?",
      mcq(["Leave the tap running", "Use a cup to rinse", "Waste water on the road", "Ignore leaks"], 1),
      "Use a cup to rinse",
      ["A cup uses less water than a running tap.", "The table shows ways to save water."],
      saveWaterTable,
    ),
    q1(
      "st1c-water-12",
      "standard",
      "During the dry season, rivers may get low. What should we do to help?",
      mcq(
        ["Waste more water",
         "Use water carefully and save it for drinking and cooking",
         "Drink dirty water",
         "Water plants at midday every hour"],
        1,
      ),
      "Use water carefully",
      ["Water is scarce in the dry season.", "Saving water keeps enough for drinking and cooking."],
    ),
    q1(
      "st1c-water-13",
      "standard",
      "Why is it better to water plants early in the morning?",
      mcq(
        ["Plants sleep at night only",
         "Less water is lost to the strong sun during the day",
         "The soil is hotter in the morning",
         "There is no reason"],
        1,
      ),
      "Less water is lost to the sun",
      ["Sun and heat dry the water quickly.", "Morning watering lets plants drink before evaporation."],
    ),
    q1(
      "st1c-water-14",
      "standard",
      "Which is the BEST way to save water while washing hands?",
      mcq(
        ["Let the tap run the whole time",
         "Wet hands, turn off the tap, use soap, then rinse quickly",
         "Use a whole bucket for one hand wash",
         "Do not wash hands at all"],
        1,
      ),
      "Turn off the tap while using soap",
      ["Turning off the tap between steps saves water.", "We still wash hands well with soap."],
    ),
    q1(
      "st1c-water-15",
      "standard",
      "Wanjiru's family fetches water from a river. Which water is safe to drink after treatment?",
      mcq(
        ["River water drunk raw",
         "Water boiled or treated with a water guard",
         "Water from a stagnant puddle",
         "Sea water"],
        1,
      ),
      "Boiled or treated river water",
      ["Boiling or treating kills germs.", "River water must be treated before drinking."],
    ),
    bq({
      key: "st1c-water-16",
      difficulty: "standard",
      prompt: "Name any three ways we use water at home.",
      answer: text([
        "drinking",
        "cooking",
        "washing",
        "bathing",
        "watering plants",
        "washing dishes",
        "washing clothes",
      ]),
      finalAnswer: "e.g. Drinking, cooking and washing",
      steps: [
        ["Name a water use", "Drinking, cooking, washing, bathing or watering.", "M1"],
        ["Name two more uses", "Any three correct uses.", "A1"],
      ],
      notes: ["Award marks for any three correct uses of water."],
    }),
    q1(
      "st1c-water-17",
      "standard",
      "Why do we need water to grow food crops like maize and sukuma wiki?",
      mcq(
        ["Crops do not need water",
         "Water helps the roots take food from the soil and keeps plants growing",
         "Water makes crops turn into animals",
         "Only animals need water"],
        1,
      ),
      "Water helps crops grow",
      ["Roots absorb water from the soil.", "Water carries food to all parts of the plant."],
    ),
    q1(
      "st1c-water-18",
      "advanced",
      "A family wastes water by leaving the tap running. Which is the BEST reason this is a problem?",
      mcq(
        ["It is only a small problem",
         "Clean water is limited, and wasting it means less for drinking, cooking and farming",
         "Running water is good for plants",
         "Taps cannot waste water"],
        1,
      ),
      "Clean water is limited",
      ["Clean water is precious, especially in dry seasons.", "Saving it ensures enough for all uses."],
    ),
    q1(
      "st1c-water-19",
      "standard",
      "Which of these is NOT a good way to save water?",
      mcq(
        ["Repairing a leaking tap",
         "Using a cup to rinse dishes",
         "Watering plants at midday in hot sun every hour",
         "Turning off the tap while soaping hands"],
        2,
      ),
      "Watering at midday every hour",
      ["Midday sun makes water evaporate fast.", "Frequent midday watering wastes water."],
    ),
    bq({
      key: "st1c-water-20",
      difficulty: "advanced",
      prompt:
        "Your school wants to save water. Suggest two practical ways the school can save water.",
      answer: text([
        "repair leaking taps",
        "turn off taps",
        "use a cup to rinse",
        "water plants early",
        "collect rainwater",
        "fix leaking pipes",
      ]),
      finalAnswer: "e.g. Repair leaking taps and turn off taps when not in use",
      steps: [
        ["Suggest a way to stop water waste", "Repair leaks or turn off taps.", "M1"],
        ["Suggest a second way", "Cup rinsing, rainwater harvesting or morning watering.", "A1"],
      ],
      notes: ["Accept any two practical water-saving ideas."],
    }),
    q1(
      "st1c-water-21",
      "advanced",
      "Why is clean water called a precious resource?",
      mcq(
        ["It is found everywhere for free",
         "Clean water is limited and all living things need it to survive",
         "It is only used for swimming",
         "It is made in factories"],
        1,
      ),
      "It is limited and needed by all life",
      ["Not all water is clean or available.", "People, animals and plants all need it."],
    ),
    q1(
      "st1c-water-22",
      "advanced",
      "Baraka drinks water from a stream that looks clear but is near a latrine. What is the safest advice?",
      mcq(
        ["Drink it because it looks clear",
         "Boil or treat the water before drinking, because clear water can still carry germs",
         "Add salt and drink it",
         "Only children should drink it"],
        1,
      ),
      "Boil or treat the water first",
      ["Clear water may still contain germs.", "Boiling or treating makes water safe."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Rubbish and recycling                                          */
/* ------------------------------------------------------------------ */

const rubbishRecycling = makeConcept({
  slug: "g1-rubbish-and-recycling",
  title: "Rubbish and recycling",
  summary:
    "Identify rubbish, say why it is harmful, and describe ways to reuse or recycle it.",
  lesson: {
    objectives: [
      "Define rubbish and give examples like plastic bags and leftover food",
      "Explain why rubbish is harmful to people, animals and the environment",
      "Describe ways to reduce, reuse and recycle rubbish",
    ],
    explanation: [
      "Rubbish is waste that we throw away. It includes old plastic bags, broken bottles, food scraps and paper. Rubbish is harmful because it can block drains, spread disease, and animals like goats and cows may eat plastic and get sick. Plastic bags can also choke animals.",
      "We can reduce rubbish by using less. We can reuse things — an old tin can become a pen holder or a flower pot, and old exercise books can be used for drawing. We can recycle materials: old paper is made into new paper, plastic bottles are melted to make new items, and metal cans are melted to make new things.",
      "Food scraps can be made into manure (compost) for the shamba instead of being thrown away. Keeping our homes, school and environment clean protects everyone's health.",
    ],
    keyFacts: [
      {
        title: "Rubbish",
        statement:
          "Rubbish is waste like plastic bags, bottles, food scraps and old paper.",
      },
      {
        title: "Harm",
        statement:
          "Rubbish spreads germs, blocks drains and can make animals sick.",
      },
      {
        title: "Reduce, reuse, recycle",
        statement:
          "Use less, reuse old things and recycle materials into new things.",
      },
    ],
    workedExample: {
      problem: "Give one example of recycling rubbish.",
      steps: [
        "Old paper is collected from rubbish.",
        "It is cleaned and made into new paper.",
        "So old paper is recycled into new paper.",
      ],
      answer: "Old paper can be recycled into new paper.",
    },
    commonMistakes: [
      "Thinking rubbish thrown in a bush is fine; it still harms animals and the environment",
      "Thinking plastic bags can be eaten by animals safely",
      "Thinking everything must be thrown away; many things can be reused",
    ],
    realLifeLink:
      "In Kenya, plastic bags are a big problem. Some towns now charge for carrier bags, and many schools collect bottles and cans for recycling. Compost pits turn kitchen waste into manure for shambas.",
    diagrams: [rubbishTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Rubbish",
      statement:
        "Rubbish is unwanted waste material, such as plastic bags, broken bottles, food scraps and old paper.",
    },
    {
      kind: "property",
      title: "Recycling",
      statement:
        "Recycling means changing waste materials like paper, plastic and metal into new useful things.",
    },
  ],
  questions: [
    q1(
      "st1c-rubbish-01",
      "foundation",
      "What is rubbish?",
      mcq(
        ["Clean water",
         "Waste material that we throw away",
         "Fresh food",
         "A school bag"],
        1,
      ),
      "Waste material we throw away",
      ["Rubbish is unwanted waste.", "Examples: plastic bags, bottles, food scraps."],
    ),
    q1(
      "st1c-rubbish-03",
      "foundation",
      "Which of these can be recycled?",
      mcq(["A banana peel", "An old paper exercise book", "A flower", "A clean cup"], 1),
      "An old paper exercise book",
      ["Paper can be recycled into new paper.", "Banana peels can be composted; the book is recycled."],
    ),
    q1(
      "st1c-rubbish-04",
      "foundation",
      "Why is rubbish harmful?",
      mcq(
        ["It makes the place look nice",
         "It spreads germs, blocks drains and can make animals sick",
         "It helps plants grow",
         "It has no effect"],
        1,
      ),
      "It spreads germs and harms animals",
      ["Rubbish carries germs and blocks water flow.", "Animals may eat plastic and get sick."],
    ),
    q1(
      "st1c-rubbish-05",
      "foundation",
      "What can we do with food scraps like peels instead of throwing them in rubbish?",
      mcq(["Burn them in class", "Make manure (compost) for the shamba", "Throw them in the river", "Hide them under the desk"], 1),
      "Make manure for the shamba",
      ["Food scraps decompose into manure.", "Compost helps plants grow."],
    ),
    q1(
      "st1c-rubbish-07",
      "foundation",
      "Where should we throw rubbish?",
      mcq(["In the river", "In a dustbin or rubbish pit", "Under the bed", "In the classroom corner"], 1),
      "In a dustbin or rubbish pit",
      ["Dustbins collect rubbish safely.", "Throwing in rivers or rooms spreads germs."],
    ),
    q1(
      "st1c-rubbish-08",
      "foundation",
      "Plastic bags are harmful to animals because they can do what?",
      mcq(["Feed them", "Choke or block their stomachs if eaten", "Make them fly", "Clean their fur"], 1),
      "Choke or block their stomachs",
      ["Animals may swallow plastic bags.", "Plastic cannot be digested and harms them."],
    ),
    q1(
      "st1c-rubbish-10",
      "foundation",
      "Look at the table. Which material can be melted and made into new things?",
      mcq(["Paper", "Metal cans", "Banana peels", "Leaves"], 1),
      "Metal cans",
      ["Metal can be melted and reshaped.", "The table shows metal is recycled."],
      rubbishTable,
    ),
    q1(
      "st1c-rubbish-12",
      "standard",
      "Why should we not throw rubbish into the river?",
      mcq(
        ["It makes the water taste sweet",
         "It blocks the water flow, spreads germs and harms fish and people",
         "Fish eat rubbish happily",
         "It has no effect"],
        1,
      ),
      "It blocks flow and spreads germs",
      ["Rubbish clogs rivers and spreads disease.", "Fish and people who use the water are harmed."],
    ),
    q1(
      "st1c-rubbish-13",
      "standard",
      "What does 'reduce' mean when we talk about rubbish?",
      mcq(
        ["Throw more rubbish",
         "Use less so less rubbish is made",
         "Burn all rubbish",
         "Hide rubbish"],
        1,
      ),
      "Use less so less rubbish is made",
      ["Reduce means cutting down on waste.", "Buying less and wasting less means less rubbish."],
    ),
    q1(
      "st1c-rubbish-14",
      "standard",
      "Wanjiru's class collects empty bottles for recycling. Why is this a good idea?",
      mcq(
        ["It makes the bottles break faster",
         "The bottles can be melted and made into new useful things instead of polluting",
         "It wastes more plastic",
         "Bottles cannot be reused"],
        1,
      ),
      "Bottles become new useful things",
      ["Recycling turns waste into new products.", "It keeps the environment cleaner."],
    ),
    bq({
      key: "st1c-rubbish-15",
      difficulty: "standard",
      prompt: "Name two ways we can reduce the amount of rubbish we make.",
      answer: text([
        "use less packaging",
        "reuse old things",
        "buy less",
        "use a cloth bag",
        "avoid plastic bags",
        "reuse bottles",
      ]),
      finalAnswer: "e.g. Use a cloth bag instead of plastic and reuse old bottles",
      steps: [
        ["Name a way to reduce rubbish", "Use less packaging or a cloth bag.", "M1"],
        ["Name a second way", "Reuse old things or buy less.", "A1"],
      ],
      notes: ["Accept any two correct rubbish-reduction ideas."],
    }),
    q1(
      "st1c-rubbish-16",
      "standard",
      "Why is it dangerous for a goat to eat a plastic bag?",
      mcq(
        ["Plastic gives the goat energy",
         "The plastic can block its stomach and make it very sick",
         "The goat will turn into a bird",
         "It is not dangerous"],
        1,
      ),
      "Plastic can block its stomach",
      ["Animals cannot digest plastic.", "It can choke or sicken the animal."],
    ),
    q1(
      "st1c-rubbish-17",
      "standard",
      "Which of these is an example of reusing rubbish?",
      mcq(
        ["Throwing a bottle in the river",
         "Using an old tin as a flower pot",
         "Burning paper in the classroom",
         "Burying glass in the school field"],
        1,
      ),
      "Using an old tin as a flower pot",
      ["Reusing means using an old item again.", "The tin still has a useful purpose."],
    ),
    q1(
      "st1c-rubbish-18",
      "advanced",
      "Your school compound is full of plastic bags and bottles. What is the BEST thing the school can do?",
      mcq(
        ["Leave it; rubbish is harmless",
         "Collect the rubbish, separate recyclables like bottles and paper, and make a compost pit for food scraps",
         "Burn everything including plastic, which makes safe smoke",
         "Throw it all into the nearest river"],
        1,
      ),
      "Collect, separate recyclables and compost",
      ["Separating recyclables allows reuse.", "Composting food scraps makes manure."],
    ),
    q1(
      "st1c-rubbish-19",
      "advanced",
      "Why is composting better than throwing food scraps in a dustbin?",
      mcq(
        ["Compost smells worse",
         "Compost turns scraps into manure that helps plants grow, while dustbin waste can rot and smell",
         "Dustbin waste feeds animals",
         "There is no difference"],
        1,
      ),
      "Compost makes useful manure",
      ["Food scraps decompose into manure.", "Manure improves soil for farming."],
    ),
    bq({
      key: "st1c-rubbish-20",
      difficulty: "advanced",
      prompt:
        "Explain why keeping rubbish out of the environment protects both people and animals.",
      answer: text([
        "prevents disease",
        "stops animals eating plastic",
        "keeps water clean",
        "prevents blocked drains",
        "stops germs spreading",
      ]),
      finalAnswer: "e.g. It stops germs spreading and prevents animals eating plastic",
      steps: [
        ["Link rubbish to human health", "Rubbish spreads germs and disease.", "M1"],
        ["Link rubbish to animal safety", "Animals may eat plastic and get sick.", "A1"],
        ["Link rubbish to clean water", "Rubbish in rivers blocks flow and dirties water.", "A1"],
      ],
      notes: ["Award marks for health, animal and water/environment points."],
    }),
    q1(
      "st1c-rubbish-21",
      "advanced",
      "Which statement about recycling is TRUE?",
      mcq(
        ["Recycling means burning rubbish",
         "Recycling changes waste materials into new useful things",
         "Recycling makes more rubbish",
         "Only plastic can be recycled"],
        1,
      ),
      "Recycling makes new useful things",
      ["Paper, plastic, metal and glass can be recycled.", "Recycling reduces the need for new materials."],
    ),
    q1(
      "st1c-rubbish-22",
      "advanced",
      "Amina wants to help her shamba. Which rubbish item should she NOT use as manure?",
      mcq(
        ["Vegetable peels",
         "Old plastic bags",
         "Maize stalks",
         "Fruit scraps"],
        1,
      ),
      "Old plastic bags",
      ["Plastic does not decompose into manure.", "It would pollute the soil instead."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Simple science tools                                            */
/* ------------------------------------------------------------------ */

const scienceTools = makeConcept({
  slug: "g1-science-tools",
  title: "Simple science tools",
  summary:
    "Identify simple tools like the magnifying glass, thermometer, ruler and balance, and say what each measures.",
  lesson: {
    objectives: [
      "Name simple tools: magnifying glass, thermometer, ruler and balance",
      "Say what each tool does: magnify, measure temperature, length and weight",
      "Use tools carefully and correctly",
    ],
    explanation: [
      "Scientists use special tools to study things more closely. A magnifying glass makes small things look bigger, so we can see details like the lines on a leaf or the legs of an ant. A thermometer measures how hot or cold something is — like the temperature of the air or of water. A ruler measures how long or tall things are. A balance measures how heavy things are.",
      "A torch gives us light when it is dark so we can see. Using tools helps us make better observations and learn more about the world.",
      "We must use tools carefully. Never look at the sun through a magnifying glass because it can hurt our eyes. We handle a thermometer gently because it is delicate. We keep tools clean so they work well and last long.",
    ],
    keyFacts: [
      {
        title: "Magnifying glass",
        statement:
          "A magnifying glass makes small things look bigger so we can see details.",
      },
      {
        title: "Thermometer",
        statement:
          "A thermometer measures how hot or cold something is.",
      },
      {
        title: "Ruler and balance",
        statement:
          "A ruler measures length; a balance measures weight.",
      },
    ],
    workedExample: {
      problem: "Which tool would you use to see the tiny hairs on a leaf?",
      steps: [
        "The hairs are too small to see clearly.",
        "A magnifying glass makes small things look bigger.",
        "So a magnifying glass is the right tool.",
      ],
      answer: "A magnifying glass, because it makes small things look bigger.",
    },
    commonMistakes: [
      "Looking at the sun through a magnifying glass, which can damage eyes",
      "Using a ruler to measure weight instead of a balance",
      "Dropping or breaking a thermometer",
    ],
    realLifeLink:
      "Doctors use thermometers to check if we have fever. Farmers use magnifying glasses to look at pests on crops. Nurses use thermometers in hospitals and clinics all over Kenya.",
    diagrams: [toolsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Science tool",
      statement:
        "A science tool is an instrument that helps us observe or measure things more closely.",
    },
    {
      kind: "property",
      title: "Using tools",
      statement:
        "Use tools carefully: do not look at the sun through a magnifying glass, and handle thermometers gently.",
    },
  ],
  questions: [
    q1(
      "st1c-tools-01",
      "foundation",
      "Which tool makes small things look bigger?",
      mcq(["Ruler", "Magnifying glass", "Balance", "Torch"], 1),
      "Magnifying glass",
      ["A magnifying glass enlarges small objects.", "We can see details like leaf veins."],
    ),
    q1(
      "st1c-tools-02",
      "foundation",
      "Which tool measures how hot or cold something is?",
      mcq(["Magnifying glass", "Ruler", "Thermometer", "Balance"], 2),
      "Thermometer",
      ["A thermometer measures temperature.", "It tells us if something is hot or cold."],
    ),
    q1(
      "st1c-tools-03",
      "foundation",
      "Which tool measures how long or tall something is?",
      mcq(["Balance", "Thermometer", "Ruler", "Magnifying glass"], 2),
      "Ruler",
      ["A ruler measures length.", "We use it to measure pencils and books."],
    ),
    q1(
      "st1c-tools-04",
      "foundation",
      "Which tool measures how heavy something is?",
      mcq(["Ruler", "Magnifying glass", "Torch", "Balance"], 3),
      "Balance",
      ["A balance compares weight.", "We use it to weigh things like sugar or maize."],
    ),
    q1(
      "st1c-tools-05",
      "foundation",
      "Which tool gives light when it is dark?",
      mcq(["Magnifying glass", "Ruler", "Torch", "Thermometer"], 2),
      "Torch",
      ["A torch produces light.", "It helps us see in the dark."],
    ),
    q1(
      "st1c-tools-07",
      "foundation",
      "You want to see the tiny lines on a leaf. Which tool helps?",
      mcq(["Balance", "Torch", "Magnifying glass", "Thermometer"], 2),
      "Magnifying glass",
      ["Leaf veins and lines are small.", "A magnifying glass makes them bigger."],
    ),
    q1(
      "st1c-tools-10",
      "foundation",
      "Look at the table. Which tool measures temperature?",
      mcq(["Magnifying glass", "Ruler", "Thermometer", "Balance"], 2),
      "Thermometer",
      ["The table shows a thermometer measures temperature.", "Temperature is how hot or cold something is."],
      toolsTable,
    ),
    q1(
      "st1c-tools-12",
      "standard",
      "It is very hot at noon. Which tool could tell you how hot the air is?",
      mcq(["Magnifying glass", "Ruler", "Balance", "Thermometer"], 3),
      "Thermometer",
      ["Temperature tells how hot the air is.", "A thermometer measures temperature."],
    ),
    q1(
      "st1c-tools-13",
      "standard",
      "Why must we NEVER look at the sun through a magnifying glass?",
      mcq(
        ["It makes the sun disappear",
         "It can focus sunlight and badly hurt our eyes",
         "The glass will break",
         "It is safe to do so"],
        1,
      ),
      "It can hurt our eyes",
      ["The lens concentrates sunlight.", "Looking at the sun can damage the eyes."],
    ),
    q1(
      "st1c-tools-14",
      "standard",
      "A farmer wants to check if a tiny pest is on a maize leaf. Which tool should he use?",
      mcq(["Balance", "Magnifying glass", "Torch only", "Thermometer"], 1),
      "Magnifying glass",
      ["Pests are small and hard to see.", "A magnifying glass makes them visible."],
    ),
    bq({
      key: "st1c-tools-15",
      difficulty: "standard",
      prompt: "Match each tool to what it measures: ruler, balance, thermometer, magnifying glass.",
      answer: text([
        "ruler length",
        "balance weight",
        "thermometer temperature",
        "magnifying glass small things",
      ]),
      finalAnswer: "Ruler—length, balance—weight, thermometer—temperature, magnifier—small things",
      steps: [
        ["Match ruler to length", "A ruler measures length.", "M1"],
        ["Match balance to weight", "A balance measures weight.", "A1"],
        ["Match thermometer to temperature", "A thermometer measures hot/cold.", "A1"],
        ["Match magnifier to small things", "A magnifying glass enlarges objects.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum four."],
    }),
    q1(
      "st1c-tools-16",
      "standard",
      "Why should we handle a thermometer gently?",
      mcq(
        ["It is made of soft rubber",
         "It is delicate and can break easily, spilling the liquid inside",
         "It is heavy and strong",
         "It does not matter how we handle it"],
        1,
      ),
      "It is delicate and can break",
      ["Thermometers contain liquid that can spill.", "Breaking one wastes the tool and can be unsafe."],
    ),
    q1(
      "st1c-tools-17",
      "standard",
      "Which tool would help you compare which of two mangoes is heavier?",
      mcq(["Ruler", "Magnifying glass", "Balance", "Thermometer"], 2),
      "Balance",
      ["Weight is measured by a balance.", "A ruler measures length, not weight."],
    ),
    q1(
      "st1c-tools-18",
      "advanced",
      "Kamau wants to find out which of two cups of water is warmer. What should he use?",
      mcq(
        ["Magnifying glass",
         "A thermometer for each cup, then compare the readings",
         "A ruler",
         "His eyes only, always"],
        1,
      ),
      "A thermometer for each cup",
      ["Temperature is measured with a thermometer.", "Comparing two readings shows which is warmer."],
    ),
    q1(
      "st1c-tools-19",
      "advanced",
      "Why is it important to keep science tools clean?",
      mcq(
        ["Dirty tools look nice",
         "Clean tools work well, give correct results and last longer",
         "It does not matter",
         "Cleaning makes them heavier"],
        1,
      ),
      "Clean tools work better and last longer",
      ["Dirt can block lenses and affect readings.", "Well-kept tools give reliable results."],
    ),
    bq({
      key: "st1c-tools-20",
      difficulty: "advanced",
      prompt:
        "Choose the correct tool for each job and explain why: seeing an ant's legs, measuring how long a pencil is, finding out if water is hot, weighing a bag of beans.",
      answer: text([
        "ant legs magnifying glass",
        "pencil length ruler",
        "water hot thermometer",
        "beans weight balance",
        "magnifying glass ruler thermometer balance",
      ]),
      finalAnswer: "Ant legs—magnifier, pencil—ruler, water—thermometer, beans—balance",
      steps: [
        ["Match ant legs to magnifying glass", "Small details need magnification.", "M1"],
        ["Match pencil to ruler", "Length is measured with a ruler.", "A1"],
        ["Match water to thermometer", "Hot/cold is measured with a thermometer.", "A1"],
        ["Match beans to balance", "Weight is measured with a balance.", "A1"],
      ],
      notes: ["Award one mark per correct tool choice with a reason."],
    }),
    q1(
      "st1c-tools-21",
      "standard",
      "Which is the SAFEST way to use a magnifying glass?",
      mcq(
        ["Use it to look at the sun",
         "Use it on small objects away from bright sunlight, and never on the sun",
         "Point it at your friend's eyes",
         "Drop it on hard ground"],
        1,
      ),
      "Use it on small objects, never the sun",
      ["The lens can burn eyes if pointed at the sun.", "It is meant for enlarging small objects."],
    ),
    q1(
      "st1c-tools-22",
      "advanced",
      "Amina uses a thermometer and sees the red line has gone up high. What does this tell her?",
      mcq(
        ["The thing she measured is heavy",
         "The thing she measured is hot — the temperature is high",
         "The thermometer is broken",
         "The thing is very long"],
        1,
      ),
      "The temperature is high — it is hot",
      ["A thermometer measures temperature.", "A high reading means hot."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const scitech1ExpandC: StrandSeed = {
  slug: "science-around-us",
  title: "Science Around Us",
  subStrands: [
    {
      slug: "food-and-water",
      title: "Food and Water",
      description:
        "Fruits and vegetables we eat, keeping food clean, and uses and saving of water.",
      concepts: [fruitsVegetables, waterUses],
    },
    {
      slug: "environment-and-tools",
      title: "Environment and Tools",
      description:
        "Rubbish, recycling and composting, and simple science tools like magnifiers and thermometers.",
      concepts: [rubbishRecycling, scienceTools],
    },
  ],
};
