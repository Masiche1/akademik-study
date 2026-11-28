import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 4 Science and Technology, Strand: Health, Safety and Environment.
 * Sub-strands: nutrition and health; environment. */

const foodGroupsTable = (missing: boolean) =>
  table(
    ["Food group", "Examples", "Main job"],
    [
      ["Carbohydrates", "Ugali, rice, bread, potatoes", "Give energy"],
      ["Proteins", "Beans, meat, fish, eggs, milk", "Build and repair the body"],
      ["Vitamins", "Fruits and vegetables", missing ? "?" : "Protect the body from disease"],
      ["Minerals", "Vegetables, milk, meat", "Keep bones and blood healthy"],
      ["Fats and oils", "Cooking oil, butter, avocado", "Give energy and keep skin healthy"],
      ["Water", "Clean drinking water", "Carry food and help digestion"],
    ],
    "The six food groups",
  );

const mealTable = (missing: boolean) =>
  table(
    ["Meal", "Foods that belong"],
    [
      ["Breakfast", "Porridge, bread, fruit, milk"],
      ["Lunch", "Ugali, vegetables, meat or beans"],
      ["Supper", "Rice or ugali, greens, protein food"],
      ["Snack", missing ? "?" : "Fruit or a little bread"],
    ],
    "A balanced day of eating",
  );

const hygieneTable = (missing: boolean) =>
  table(
    ["Hygiene habit", "Why it matters"],
    [
      ["Washing hands with soap", "Removes germs that cause disease"],
      ["Brushing teeth twice a day", "Prevents tooth decay"],
      ["Bathing every day", "Keeps the body clean and fresh"],
      ["Drinking boiled or treated water", "Kills germs in water"],
      ["Covering food", missing ? "?" : "Keeps flies and germs away"],
    ],
    "Healthy hygiene habits",
  );

const germPath = flow(
  "How germs spread",
  [
    [
      "Germs live everywhere",
      "Tiny living things called germs live on hands, in water, on food and in the air.",
      "leaf",
    ],
    [
      "Germs enter the body",
      "We pick up germs when we touch dirty things or eat unclean food, and they enter through the mouth or skin.",
      "hand",
    ],
    [
      "Germs multiply",
      "Inside the body the germs multiply quickly and make us feel sick.",
      "droplet",
    ],
    [
      "We fall ill",
      "The body fights the germs, causing fever, vomiting or other signs of disease.",
      "heart",
    ],
  ],
  { caption: "Simple hygiene habits stop germs before they enter the body." },
);

const pollutionTable = (missing: boolean) =>
  table(
    ["Type of pollution", "Example", "Harm it causes"],
    [
      ["Air pollution", "Smoke from burning rubbish", "Breathing problems"],
      ["Water pollution", "Factory waste in a river", "Fish die; people get sick"],
      ["Land pollution", "Litter dumped on the ground", "Ugly and unsafe places"],
      ["Noise pollution", "Very loud music or machines", missing ? "?" : "Stress and poor hearing"],
    ],
    "Types of pollution",
  );

const soilTable = (missing: boolean) =>
  table(
    ["Part of soil", "What it does"],
    [
      ["Minerals (sand, clay, silt)", "Give nutrients to plants"],
      ["Humus (decayed plants and animals)", "Makes soil fertile"],
      ["Air", "Helps roots breathe"],
      ["Water", "Dissolves nutrients for roots"],
      ["Living things", missing ? "?" : "Earthworms loosen the soil"],
    ],
    "What soil is made of",
  );

const landTable = (missing: boolean) =>
  table(
    ["Problem", "Cause", "What we can do"],
    [
      ["Soil erosion", "Heavy rain and bare soil", "Plant trees and cover crops"],
      ["Deforestation", "Cutting trees without planting new ones", "Plant trees; avoid cutting"],
      ["Soil exhaustion", "Growing crops without resting the land", "Rotate crops and add manure"],
      ["Litter", missing ? "?" : "People throwing rubbish anywhere", "Dispose of waste properly"],
    ],
    "Keeping the land healthy",
  );

/* ================================================================== */
/* Sub-strand 1: Nutrition and Health                                  */
/* ================================================================== */

const dietConcept = makeConcept({
  slug: "g4-balanced-diet-and-food-groups",
  title: "Balanced diet and food groups",
  summary:
    "Name the six food groups, explain the job of each, and describe a balanced diet.",
  lesson: {
    objectives: [
      "Name the six food groups",
      "Explain the job of each food group",
      "Describe what a balanced diet is",
    ],
    explanation: [
      "The food we eat gives our body energy and materials to grow and stay healthy. All foods belong to six food groups. Carbohydrates, found in ugali, rice, bread and potatoes, give the body energy. Proteins, found in beans, meat, fish, eggs and milk, build and repair the body. Vitamins, found in fruits and vegetables, protect the body from disease.",
      "Minerals, found in vegetables, milk and meat, keep bones and blood healthy. Fats and oils, found in cooking oil, butter and avocado, give extra energy and keep the skin healthy. Water carries food to all parts of the body and helps digestion.",
      "A balanced diet is a meal that contains the right amounts of foods from the different food groups. Eating only one type of food, such as only ugali, is not balanced because the body misses the other nutrients. A balanced diet keeps the body strong and helps it fight disease.",
      "We should eat three main meals a day — breakfast, lunch and supper — with healthy snacks such as fruit between meals. The more different colours of food we eat, the more nutrients our body gets.",
    ],
    keyFacts: [
      {
        title: "Six food groups",
        statement:
          "Carbohydrates, proteins, vitamins, minerals, fats and oils, and water.",
      },
      {
        title: "Energy",
        statement: "Carbohydrates and fats give the body energy.",
      },
      {
        title: "Growth",
        statement: "Proteins build and repair the body.",
      },
      {
        title: "Balanced diet",
        statement:
          "A balanced diet has the right amounts of foods from all the food groups.",
      },
    ],
    workedExample: {
      problem: "A child eats only rice and ugali every day. What is missing from this diet?",
      diagram: foodGroupsTable(false),
      steps: [
        "Rice and ugali are carbohydrates; they only give energy.",
        "The diet has no proteins, vitamins, minerals, fats or water from other foods.",
        "Vegetables, fruit, beans or meat should be added to make it balanced.",
      ],
      answer:
        "Proteins, vitamins, minerals and fats are missing; the child needs vegetables, fruit and protein foods too.",
    },
    commonMistakes: [
      "Thinking one food group alone is enough; a balanced diet needs all six groups",
      "Saying fats are always bad; small amounts of fats and oils are needed",
      "Forgetting that water is a food group",
    ],
    realLifeLink:
      "At home, a balanced plate has ugali or rice (energy), beans or meat (protein) and sukuma wiki or other greens (vitamins and minerals).",
    diagrams: [foodGroupsTable(false), mealTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Balanced diet",
      statement:
        "A balanced diet is a diet containing the right amounts of foods from all six food groups.",
    },
    {
      kind: "definition",
      title: "Food group",
      statement:
        "A food group is a class of foods that give a particular kind of nutrient to the body.",
    },
  ],
  questions: [
    q1(
      "st4b-diet-01",
      "foundation",
      "How many food groups are there?",
      mcq(["Three", "Four", "Five", "Six"], 3),
      "Six",
      ["There are six food groups."],
    ),
    q1(
      "st4b-diet-02",
      "foundation",
      "Ugali and rice belong to which food group?",
      mcq(
        ["Proteins", "Vitamins", "Carbohydrates", "Water"],
        2,
      ),
      "Carbohydrates",
      ["Ugali and rice are carbohydrates that give energy."],
    ),
    q1(
      "st4b-diet-03",
      "foundation",
      "Which food group builds and repairs the body?",
      mcq(
        ["Carbohydrates", "Proteins", "Minerals", "Water"],
        1,
      ),
      "Proteins",
      ["Proteins build and repair body tissues."],
    ),
    q1(
      "st4b-diet-04",
      "foundation",
      "Which of these is a source of protein?",
      mcq(["Rice", "Beans", "Bread", "Sugar"], 1),
      "Beans",
      ["Beans are a protein food."],
    ),
    q1(
      "st4b-diet-05",
      "foundation",
      "Fruits and vegetables are rich in ...",
      text(["vitamins", "carbohydrates", "water only", "salt"]),
      "Vitamins",
      ["Fruits and vegetables give vitamins that protect the body."],
    ),
    q1(
      "st4b-diet-06",
      "standard",
      "Use the table. Which food group protects the body from disease?",
      mcq(["Carbohydrates", "Vitamins", "Fats", "Water"], 1),
      "Vitamins",
      ["Vitamins protect the body from disease."],
      foodGroupsTable(true),
    ),
    q1(
      "st4b-diet-07",
      "foundation",
      "Minerals keep bones and ... healthy.",
      text(["blood", "hair only", "nails only", "stomach"], ),
      "Blood",
      ["Minerals keep bones and blood healthy."],
    ),
    q1(
      "st4b-diet-08",
      "standard",
      "Which food gives extra energy and keeps the skin healthy?",
      mcq(
        ["Vitamins", "Water", "Fats and oils", "Minerals"],
        2,
      ),
      "Fats and oils",
      ["Fats and oils give energy and keep skin healthy."],
    ),
    q1(
      "st4b-diet-09",
      "standard",
      "Water is important in a diet because it ...",
      mcq(
        ["gives the most energy", "carries food and helps digestion", "makes bones hard", "kills germs"],
        1,
      ),
      "Carries food and helps digestion",
      ["Water carries food to all body parts and helps digestion."],
    ),
    q1(
      "st4b-diet-10",
      "standard",
      "A balanced diet is one that ...",
      mcq(
        ["contains only proteins", "has the right amounts of all food groups", "is very expensive", "has only fruits"],
        1,
      ),
      "Has the right amounts of all food groups",
      ["A balanced diet includes foods from all six groups in the right amounts."],
    ),
    q1(
      "st4b-diet-11",
      "standard",
      "A child who eats only ugali and rice every day may suffer from ...",
      mcq(
        ["Better health", "Lack of some nutrients", "Too much energy", "Strong bones only"],
        1,
      ),
      "Lack of some nutrients",
      ["Eating only carbohydrates misses proteins, vitamins, minerals and fats."],
    ),
    q1(
      "st4b-diet-12",
      "advanced",
      "Why is it wrong to say 'fats are always bad for the body'?",
      text([
        "small amounts of fats are needed",
        "fats give energy and keep skin healthy",
        "the body needs some fats",
        "fats are one of the food groups",
      ]),
      "Small amounts of fats are needed by the body",
      [
        "Fats and oils give energy and keep skin healthy.",
        "Only too much fat is harmful; the body still needs some.",
      ],
    ),
    q1(
      "st4b-diet-13",
      "foundation",
      "Which meal should a balanced diet start with every day?",
      mcq(["Supper", "Breakfast", "Snack only", "Lunch only"], 1),
      "Breakfast",
      ["Breakfast gives energy for the day."],
    ),
    q1(
      "st4b-diet-14",
      "standard",
      "Use the table. Which of these is a healthy snack?",
      mcq(
        ["A packet of sweets only", "A piece of fruit", "Fizzy drink", "Very salty crisps only"],
        1,
      ),
      "A piece of fruit",
      ["Fruit gives vitamins and is a healthy snack."],
      mealTable(true),
    ),
    bq({
      key: "st4b-diet-15",
      difficulty: "standard",
      prompt: "State two food groups and the job each does in the body.",
      answer: text([
        "carbohydrates energy, proteins build body",
        "proteins build and vitamins protect",
        "vitamins protect and minerals keep bones healthy",
        "any two correct pairs",
      ]),
      finalAnswer: "e.g. Carbohydrates give energy and proteins build and repair the body",
      steps: [
        ["Name two correct food groups.", "Recall the six food groups.", "M1"],
        ["Give the correct job for each.", "Award 1 mark for two correct jobs.", "A1"],
      ],
      notes: ["Accept any two correct group–job pairs."],
    }),
    q1(
      "st4b-diet-16",
      "standard",
      "Which food is a good source of calcium and helps build strong bones?",
      mcq(["Milk", "Soda", "Candy", "White bread only"], 0),
      "Milk",
      ["Milk contains minerals that build strong bones."],
    ),
    q1(
      "st4b-diet-17",
      "advanced",
      "A growing child needs more protein than an adult. Why?",
      text([
        "the body is growing and needs repair",
        "proteins build new body tissues",
        "children need to build and repair the body",
        "growth needs protein building materials",
      ]),
      "Because the body is growing and needs proteins to build new tissues",
      [
        "Growing bodies make new cells and tissues.",
        "Proteins supply the materials needed for this growth and repair.",
      ],
    ),
    q1(
      "st4b-diet-18",
      "foundation",
      "Which of these is NOT a food group?",
      mcq(["Proteins", "Vitamins", "Minerals", "Salt water"], 3),
      "Salt water",
      ["Salt water is not one of the six food groups."],
    ),
    q1(
      "st4b-diet-19",
      "advanced",
      "A meal of ugali, beans and sukuma wiki is better than ugali alone because it ...",
      mcq(
        ["costs less", "contains more food groups and nutrients", "is faster to cook", "has more carbohydrates only"],
        1,
      ),
      "Contains more food groups and nutrients",
      ["Adding beans and greens brings in protein, vitamins and minerals."],
    ),
    q1(
      "st4b-diet-20",
      "advanced",
      "Why should we eat different coloured fruits and vegetables?",
      text([
        "different colours give different vitamins",
        "more nutrients keep us healthy",
        "each colour has its own vitamins and minerals",
        "it makes the diet balanced",
      ]),
      "Different colours provide different vitamins and minerals",
      [
        "Each coloured food gives different nutrients.",
        "Eating many colours gives a wider range of nutrients for health.",
      ],
    ),
    bq({
      key: "st4b-diet-21",
      difficulty: "advanced",
      prompt: "Design a balanced lunch and explain why each food is included.",
      answer: text([
        "ugali and vegetables and beans or meat",
        "carbohydrate plus protein plus vitamins",
        "any balanced meal with correct reasons",
      ]),
      finalAnswer: "e.g. Ugali (energy), beans (protein) and sukuma wiki (vitamins and minerals) form a balanced lunch",
      steps: [
        ["Choose foods from at least three food groups.", "A balanced meal includes several food groups.", "M1"],
        ["Explain the job of each chosen food.", "Link each food to its nutrient.", "M1"],
        ["Conclude that the meal gives energy, growth and protection.", "Summarise the benefit of balance.", "A1"],
      ],
      notes: ["Accept any meal that includes carbohydrate, protein and a vegetable or fruit with correct reasons."],
    }),
  ],
});

const hygieneConcept = makeConcept({
  slug: "g4-hygiene-and-preventing-disease",
  title: "Hygiene and preventing disease",
  summary:
    "Describe good hygiene habits and explain how germs cause disease and how we prevent it.",
  lesson: {
    objectives: [
      "Define germs and explain how they cause disease",
      "Name important hygiene habits",
      "Explain how hygiene prevents disease",
    ],
    explanation: [
      "Germs are tiny living things, too small to see, that live everywhere — on hands, in water, on food and in the air. Some germs cause disease. They enter our body through the mouth when we eat dirty food, or through cuts in the skin, and they multiply quickly inside the body.",
      "As the germs multiply, the body fights them and we feel sick. Signs of disease include fever, vomiting, diarrhoea, cough and tiredness. Diseases caused by germs include cholera, typhoid, malaria and flu.",
      "We prevent disease by keeping germs away from our body. This is called hygiene. Washing hands with soap before eating and after visiting the toilet removes germs. Brushing teeth twice a day prevents tooth decay. Bathing daily keeps the skin clean. Drinking boiled or treated water kills germs in water. Covering food keeps away flies that carry germs.",
      "Other ways to prevent disease include sleeping under a mosquito net to avoid malaria, taking medicine when sick as advised by a doctor or nurse, and keeping the home and surroundings clean. Immunization (vaccination) also protects children from many diseases.",
    ],
    keyFacts: [
      {
        title: "Germs",
        statement:
          "Germs are tiny living things that can cause disease; they live on hands, in water, on food and in the air.",
      },
      {
        title: "Entry",
        statement:
          "Germs enter the body through the mouth or through cuts in the skin.",
      },
      {
        title: "Hygiene",
        statement:
          "Hygiene is keeping clean to stop germs from entering the body.",
      },
      {
        title: "Habits",
        statement:
          "Wash hands with soap, brush teeth, bathe, boil drinking water and cover food.",
      },
    ],
    workedExample: {
      problem: "Why should we wash hands with soap before eating?",
      diagram: germPath,
      steps: [
        "Germs live on our hands after touching dirty things.",
        "If we eat without washing, germs enter through the mouth and cause disease.",
        "Soap removes germs from hands, stopping them before they enter the body.",
      ],
      answer: "Washing hands with soap removes germs so they cannot enter the body and cause disease.",
    },
    commonMistakes: [
      "Thinking germs can be seen; germs are too small to see without a microscope",
      "Rinsing hands with water only; soap is needed to remove germs",
      "Believing disease comes only from bad luck; hygiene prevents most germ diseases",
    ],
    realLifeLink:
      "Many schools have hand-washing stations with soap near the latrines so learners wash hands after using the toilet.",
    diagrams: [germPath, hygieneTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Germ",
      statement:
        "A germ is a tiny living thing that can cause disease in humans, animals and plants.",
    },
    {
      kind: "definition",
      title: "Hygiene",
      statement:
        "Hygiene is the practice of keeping the body and surroundings clean to prevent disease.",
    },
  ],
  questions: [
    q1(
      "st4b-hygiene-01",
      "foundation",
      "What are germs?",
      mcq(
        ["Tiny living things that can cause disease", "Large animals in the dirt", "Medicines for sickness", "Types of food"],
        0,
      ),
      "Tiny living things that can cause disease",
      ["Germs are microscopic living things; some cause disease."],
    ),
    q1(
      "st4b-hygiene-02",
      "foundation",
      "Germs enter our body mainly through the ...",
      mcq(["skin only", "mouth and cuts in the skin", "ears only", "hair"], 1),
      "Mouth and cuts in the skin",
      ["Germs enter through the mouth or through breaks in the skin."],
    ),
    q1(
      "st4b-hygiene-03",
      "foundation",
      "Which habit prevents tooth decay?",
      mcq(
        ["Brushing teeth twice a day", "Eating only sweets", "Drinking cold water", "Sleeping late"],
        0,
      ),
      "Brushing teeth twice a day",
      ["Brushing removes food and germs that cause decay."],
    ),
    q1(
      "st4b-hygiene-04",
      "foundation",
      "We should wash our hands with soap ...",
      mcq(
        ["once a week", "before eating and after using the toilet", "only when they smell", "never"],
        1,
      ),
      "Before eating and after using the toilet",
      ["Soap removes germs that could enter the body."],
    ),
    q1(
      "st4b-hygiene-05",
      "standard",
      "Use the table. Why do we cover food?",
      mcq(
        ["To keep it warm only", "To keep flies and germs away", "To make it taste better", "To save space"],
        1,
      ),
      "To keep flies and germs away",
      ["Flies carry germs; covering food keeps it clean."],
      hygieneTable(true),
    ),
    q1(
      "st4b-hygiene-06",
      "foundation",
      "Drinking boiled water helps because boiling ...",
      mcq(
        ["makes water sweet", "kills germs in the water", "adds vitamins", "cools the water"],
        1,
      ),
      "Kills germs in the water",
      ["Boiling water kills the germs that cause disease."],
    ),
    q1(
      "st4b-hygiene-07",
      "standard",
      "What is hygiene?",
      text([
        "keeping clean to prevent disease",
        "taking medicine when sick",
        "eating only one food",
        "washing clothes only",
      ]),
      "Keeping clean to prevent disease",
      ["Hygiene means keeping the body and surroundings clean."],
    ),
    q1(
      "st4b-hygiene-08",
      "standard",
      "Which disease is spread by mosquitoes?",
      mcq(["Malaria", "Tooth decay", "Broken arm", "Common cold only"], 0),
      "Malaria",
      ["Mosquitoes carry the germs that cause malaria."],
    ),
    q1(
      "st4b-hygiene-09",
      "standard",
      "Sleeping under a mosquito net helps prevent ...",
      mcq(
        ["tooth decay", "malaria", "headache only", "cold weather"],
        1,
      ),
      "Malaria",
      ["The net stops mosquitoes from biting and spreading malaria."],
    ),
    q1(
      "st4b-hygiene-10",
      "advanced",
      "Explain why washing hands with water alone is not as good as using soap.",
      text([
        "soap removes germs; water alone does not",
        "soap kills germs stuck to the skin",
        "water alone leaves germs behind",
        "soap cleans better and removes germs",
      ]),
      "Soap removes germs that water alone leaves on the hands",
      [
        "Germs stick to the skin and to dirt.",
        "Soap loosens and removes germs; plain water may leave them behind.",
      ],
    ),
    q1(
      "st4b-hygiene-11",
      "foundation",
      "Which of these is a sign of disease in a person?",
      mcq(
        ["Feeling strong and happy", "Fever and vomiting", "Playing football", "Eating well"],
        1,
      ),
      "Fever and vomiting",
      ["Fever and vomiting are signs that the body is fighting germs."],
    ),
    q1(
      "st4b-hygiene-12",
      "standard",
      "When germs multiply inside the body, we ...",
      mcq(
        ["get stronger", "fall ill", "grow taller faster", "need no food"],
        1,
      ),
      "Fall ill",
      ["Multiplying germs cause the body to show signs of disease."],
    ),
    q1(
      "st4b-hygiene-13",
      "standard",
      "Which is the best way to treat water before drinking it?",
      mcq(
        ["Add sugar", "Boil or treat it", "Add salt", "Leave it in the sun only"],
        1,
      ),
      "Boil or treat it",
      ["Boiling or treating water kills germs."],
    ),
    bq({
      key: "st4b-hygiene-14",
      difficulty: "standard",
      prompt: "Name two hygiene habits and explain what each prevents.",
      answer: text([
        "handwashing germs, brushing teeth decay",
        "bathing germs, boiling water disease",
        "any two correct habit-prevention pairs",
      ]),
      finalAnswer: "e.g. Washing hands prevents germ diseases; brushing teeth prevents tooth decay",
      steps: [
        ["Name two correct hygiene habits.", "Recall good hygiene practices.", "M1"],
        ["State what each habit prevents.", "Award 1 mark for two correct links.", "A1"],
      ],
      notes: ["Accept any two correct habit–prevention pairs."],
    }),
    q1(
      "st4b-hygiene-15",
      "advanced",
      "A family always washes hands before meals and drinks boiled water, yet some members still fall sick sometimes. What is the most likely reason?",
      mcq(
        ["Hygiene never works", "They may still catch diseases from other sources like mosquitoes", "Soap is useless", "Water cannot carry germs"],
        1,
      ),
      "They may still catch diseases from other sources like mosquitoes",
      ["Hygiene reduces disease but cannot stop every source, such as mosquito bites."],
    ),
    q1(
      "st4b-hygiene-16",
      "foundation",
      "We should bath every day to keep the ... clean.",
      text(["body", "clothes only", "house only", "food"], ),
      "Body",
      ["Daily bathing keeps the body clean and removes germs."],
    ),
    q1(
      "st4b-hygiene-17",
      "standard",
      "Vaccination (immunization) helps prevent disease by ...",
      mcq(
        ["killing all germs instantly", "training the body to fight certain germs", "giving more food", "making germs visible"],
        1,
      ),
      "Training the body to fight certain germs",
      ["Vaccines prepare the body to resist specific diseases."],
    ),
    q1(
      "st4b-hygiene-18",
      "advanced",
      "Why is it important to keep the home and compound clean?",
      text([
        "it reduces germs and disease",
        "flies and pests find fewer places to breed",
        "clean surroundings keep people healthy",
        "it stops germs spreading",
      ]),
      "It reduces germs and disease in the home",
      [
        "Dirty surroundings harbour germs, flies and pests.",
        "Cleaning removes these, lowering the chance of disease.",
      ],
    ),
    q1(
      "st4b-hygiene-19",
      "foundation",
      "Which food should be covered to keep flies away?",
      mcq(
        ["Any cooked or stored food", "Only cold drinks", "Only fruit juice", "Only bread in the fridge"],
        0,
      ),
      "Any cooked or stored food",
      ["Covering food keeps flies and germs away from it."],
    ),
    q1(
      "st4b-hygiene-20",
      "advanced",
      "Two children eat the same unwashed fruit; one falls ill and the other does not. What does this show about germs?",
      text([
        "not all germs cause disease",
        "the body sometimes fights germs successfully",
        "germs affect people differently",
        "some germs are harmless",
      ]),
      "Not all germs cause disease and the body can fight some germs",
      [
        "Different germs have different effects.",
        "A strong body may fight off germs that make others sick.",
      ],
    ),
    bq({
      key: "st4b-hygiene-21",
      difficulty: "advanced",
      prompt: "Explain the chain from dirty hands to a stomach illness, and how handwashing breaks the chain.",
      answer: text([
        "germs on hands enter mouth cause illness; washing removes germs",
        "dirty hands carry germs to food then to body; soap stops this",
        "any correct chain with handwashing breaking it",
      ]),
      finalAnswer: "Germs on dirty hands enter the body through food and cause illness; washing with soap removes germs before they enter",
      steps: [
        ["Germs live on dirty hands and on food.", "Identify where germs come from.", "M1"],
        ["Eating without washing lets germs enter the mouth and cause illness.", "Trace the path of infection.", "M1"],
        ["Washing with soap removes the germs and breaks the chain.", "Show how hygiene prevents disease.", "A1"],
      ],
      notes: ["Accept any correct sequence from germs to illness with handwashing as the prevention."],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 2: Environment                                           */
/* ================================================================== */

const pollutionConcept = makeConcept({
  slug: "g4-pollution-and-a-clean-environment",
  title: "Pollution and a clean environment",
  summary:
    "Identify the main types of pollution, their causes and effects, and ways to keep the environment clean.",
  lesson: {
    objectives: [
      "Define pollution",
      "Name types of pollution and their causes",
      "Explain how pollution harms people and the environment",
      "Describe ways to keep the environment clean",
    ],
    explanation: [
      "Pollution is the addition of harmful substances or unwanted materials to the environment — air, water or land. When we pollute, we make our surroundings dirty and dangerous for people, animals and plants.",
      "Air pollution happens when smoke, fumes or dust fill the air. Burning rubbish, vehicle exhaust and factory smoke cause it. Breathing polluted air causes breathing problems and diseases.",
      "Water pollution happens when harmful substances enter rivers, lakes or wells. Factory waste, sewage and chemicals poured into water kill fish and make water unsafe to drink. Land pollution happens when we litter the ground with rubbish, plastics and waste that do not rot.",
      "Noise pollution is very loud sound from machines, loud music or traffic that can cause stress and hearing problems. To keep the environment clean, we should avoid littering, dispose of waste properly, avoid burning rubbish, and keep drains and rivers free of waste.",
    ],
    keyFacts: [
      {
        title: "Pollution",
        statement:
          "Pollution is adding harmful substances or unwanted materials to the environment.",
      },
      {
        title: "Air pollution",
        statement: "Smoke from burning rubbish, vehicles and factories pollutes the air.",
      },
      {
        title: "Water pollution",
        statement: "Factory waste and sewage in water kill fish and make it unsafe to drink.",
      },
      {
        title: "Clean environment",
        statement:
          "Do not litter, dispose of waste properly and keep water sources clean.",
      },
    ],
    workedExample: {
      problem: "A factory pours chemical waste into a river. What type of pollution is this and what harm does it cause?",
      diagram: pollutionTable(false),
      steps: [
        "The waste enters water, so it is water pollution.",
        "Chemicals kill fish and make the water unsafe for people and animals.",
        "The factory should treat waste before releasing it.",
      ],
      answer: "Water pollution; it kills fish and makes water unsafe to drink.",
    },
    commonMistakes: [
      "Thinking pollution only means litter; it also includes air, water and noise pollution",
      "Believing a little rubbish does not matter; all litter adds up and harms the environment",
      "Thinking burning rubbish cleans the air; it causes air pollution",
    ],
    realLifeLink:
      "In many Kenyan towns, community clean-up days are organised where people collect litter along rivers and streets to keep water sources clean.",
    diagrams: [pollutionTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Pollution",
      statement:
        "Pollution is the introduction of harmful substances or unwanted materials into the environment.",
    },
    {
      kind: "definition",
      title: "Clean environment",
      statement:
        "A clean environment is one free from harmful waste, litter and pollution, safe for living things.",
    },
  ],
  questions: [
    q1(
      "st4b-pollution-01",
      "foundation",
      "What is pollution?",
      mcq(
        ["Adding harmful substances to the environment", "Cleaning the environment", "Growing crops", "Making machines"],
        0,
      ),
      "Adding harmful substances to the environment",
      ["Pollution makes air, water or land dirty and harmful."],
    ),
    q1(
      "st4b-pollution-02",
      "foundation",
      "Smoke from burning rubbish causes which pollution?",
      mcq(["Water pollution", "Air pollution", "Soil pollution", "Noise pollution"], 1),
      "Air pollution",
      ["Smoke enters the air and makes breathing difficult."],
    ),
    q1(
      "st4b-pollution-03",
      "foundation",
      "Litter thrown on the ground causes which pollution?",
      mcq(["Air", "Water", "Land", "Noise"], 2),
      "Land",
      ["Rubbish on the ground pollutes the land."],
    ),
    q1(
      "st4b-pollution-04",
      "foundation",
      "Very loud music for long periods causes ...",
      text(["noise pollution", "air pollution", "water pollution", "soil pollution"]),
      "Noise pollution",
      ["Loud sounds that harm ears are noise pollution."],
    ),
    q1(
      "st4b-pollution-05",
      "standard",
      "Use the table. Factory waste poured into a river causes which pollution?",
      mcq(["Air", "Water", "Land", "Noise"], 1),
      "Water",
      ["Waste in water is water pollution."],
      pollutionTable(true),
    ),
    q1(
      "st4b-pollution-06",
      "foundation",
      "Which of these is the best way to get rid of rubbish?",
      mcq(
        ["Throw it in the river", "Burn it in the open", "Dispose of it properly in a bin", "Hide it under bushes"],
        2,
      ),
      "Dispose of it properly in a bin",
      ["Bins collect waste safely; rivers and burning cause pollution."],
    ),
    q1(
      "st4b-pollution-07",
      "standard",
      "Water pollution can make people sick because ...",
      mcq(
        ["dirty water carries germs", "fish are too big", "water becomes cold", "rivers are wide"],
        0,
      ),
      "Dirty water carries germs",
      ["Polluted water contains germs and harmful chemicals."],
    ),
    q1(
      "st4b-pollution-08",
      "standard",
      "Why should we avoid burning plastic and rubbish?",
      mcq(
        ["It wastes food", "It produces harmful smoke", "It makes noise only", "It is expensive only"],
        1,
      ),
      "It produces harmful smoke",
      ["Burning waste releases smoke that pollutes the air."],
    ),
    q1(
      "st4b-pollution-09",
      "standard",
      "Which of these harms fish in a river?",
      mcq(
        ["Clean rain", "Factory chemicals poured into water", "Water plants", "Small stones"],
        1,
      ),
      "Factory chemicals poured into water",
      ["Chemicals in water kill fish and other water animals."],
    ),
    q1(
      "st4b-pollution-10",
      "advanced",
      "A town has smoky air, a dirty river and litter everywhere. What single habit would help most to clean it up?",
      mcq(
        ["Planting more plastic", "Proper waste disposal and keeping water clean", "Burning more rubbish", "Throwing waste in rivers"],
        1,
      ),
      "Proper waste disposal and keeping water clean",
      ["Most pollution comes from mishandled waste."],
    ),
    q1(
      "st4b-pollution-11",
      "foundation",
      "Which is a clean environment?",
      mcq(
        ["One with litter and smoke", "One free from harmful waste and pollution", "One full of rubbish bins only", "One with noisy machines"],
        1,
      ),
      "One free from harmful waste and pollution",
      ["A clean environment is safe and free of pollution."],
    ),
    q1(
      "st4b-pollution-12",
      "standard",
      "Vehicle exhaust fumes pollute the ...",
      mcq(["soil", "air", "rivers only", "food"], 1),
      "Air",
      ["Exhaust fumes enter the air and pollute it."],
    ),
    q1(
      "st4b-pollution-13",
      "standard",
      "Why do we keep drains and rivers free of waste?",
      mcq(
        ["So water stays clean for people and animals", "So rubbish disappears", "To make roads wider", "To catch more fish only"],
        0,
      ),
      "So water stays clean for people and animals",
      ["Waste in water harms fish and makes it unsafe to use."],
    ),
    bq({
      key: "st4b-pollution-14",
      difficulty: "standard",
      prompt: "Name two types of pollution and give one cause of each.",
      answer: text([
        "air pollution smoke, water pollution waste",
        "air pollution burning, water pollution factory waste",
        "any two correct type-cause pairs",
      ]),
      finalAnswer: "e.g. Air pollution from smoke; water pollution from factory waste in rivers",
      steps: [
        ["Name two correct types of pollution.", "Recall the types of pollution.", "M1"],
        ["Give a correct cause for each.", "Award 1 mark for two correct causes.", "A1"],
      ],
      notes: ["Accept any two correct pollution-type and cause pairs."],
    }),
    q1(
      "st4b-pollution-15",
      "advanced",
      "Why is littering a problem even if the rubbish is small?",
      text([
        "small litter adds up and harms the environment",
        "all litter pollutes land and water",
        "rubbish attracts germs and pests",
        "it makes places unsafe and ugly",
      ]),
      "Small litter adds up and harms the environment",
      [
        "Each piece of litter stays in the environment for a long time.",
        "Over time, litter accumulates and pollutes land and water.",
      ],
    ),
    q1(
      "st4b-pollution-16",
      "foundation",
      "Sewage and dirty water poured into a well causes ...",
      mcq(["air pollution", "water pollution", "noise pollution", "no pollution"], 1),
      "Water pollution",
      ["Waste entering water makes it polluted and unsafe."],
    ),
    q1(
      "st4b-pollution-17",
      "standard",
      "Which action keeps the environment clean?",
      mcq(
        ["Throwing waste in the bush", "Using dustbins and cleaning regularly", "Burning plastics openly", "Pouring oil into rivers"],
        1,
      ),
      "Using dustbins and cleaning regularly",
      ["Bins and regular cleaning stop litter and pollution."],
    ),
    q1(
      "st4b-pollution-18",
      "advanced",
      "Factories should treat their waste before releasing it because untreated waste ...",
      text([
        "harms people, animals and plants",
        "pollutes rivers and air",
        "kills fish and makes water unsafe",
        "spreads disease",
      ]),
      "Untreated waste pollutes water and air and harms living things",
      [
        "Untreated waste contains harmful chemicals and germs.",
        "Releasing it directly pollutes rivers and air.",
      ],
    ),
    q1(
      "st4b-pollution-19",
      "foundation",
      "Noise pollution is caused by ...",
      mcq(
        ["very loud sounds", "smoke", "dirty water", "litter only"],
        0,
      ),
      "Very loud sounds",
      ["Loud machines, music or traffic cause noise pollution."],
    ),
    q1(
      "st4b-pollution-20",
      "advanced",
      "A school wants to reduce pollution in its compound. Which plan is best?",
      mcq(
        ["Burn all waste every day", "Provide bins, clean regularly and avoid burning plastics", "Throw waste into the school garden", "Keep everything hidden"],
        1,
      ),
      "Provide bins, clean regularly and avoid burning plastics",
      ["Bins and cleaning reduce litter; avoiding burning prevents air pollution."],
    ),
    bq({
      key: "st4b-pollution-21",
      difficulty: "advanced",
      prompt: "Explain how air, water and land pollution are connected, and why cleaning one does not clean the others.",
      answer: text([
        "pollution affects air water and land separately; each needs its own control",
        "each type enters a different part of the environment",
        "any correct explanation that they are separate problems",
      ]),
      finalAnswer: "Each type of pollution affects a different part of the environment, so each needs its own way of control",
      steps: [
        ["Air pollution is smoke and fumes in the air.", "Recall what air pollution is.", "M1"],
        ["Water pollution is waste in water; land pollution is litter on the ground.", "Recall the other types.", "M1"],
        ["Each affects a different part of the environment, so each needs separate control.", "Explain why they are connected but distinct.", "A1"],
      ],
      notes: ["Accept any explanation showing pollution types affect different environments."],
    }),
  ],
});

const soilConcept = makeConcept({
  slug: "g4-soil-and-trees-land-health",
  title: "Soil, trees and land health",
  summary:
    "Describe what soil is made of, why soil and trees are important, and how to keep the land healthy.",
  lesson: {
    objectives: [
      "Describe what soil is made of",
      "Explain why soil and trees are important",
      "Describe soil erosion, deforestation and ways to keep land healthy",
    ],
    explanation: [
      "Soil is the loose top layer of the Earth where plants grow. It is made of minerals such as sand, silt and clay, humus (decayed plants and animals), air, water and many tiny living things. Humus makes soil fertile, which means good for growing plants.",
      "Soil is very important. It holds water, gives plants nutrients, and is home to many living things such as earthworms. Without soil, plants cannot grow and there would be no food for people and animals.",
      "Trees are also important. They give us fruits, timber, shade and medicine. Their roots hold the soil together and stop it from being washed away by rain. Trees also clean the air.",
      "The land can become unhealthy. Soil erosion happens when rain or wind washes or blows away the topsoil, especially from bare ground. Deforestation is cutting down trees without planting new ones. Soil exhaustion happens when farmers grow crops on the same land without resting it. To keep the land healthy, we should plant trees, cover bare soil with crops or grass, and rotate crops.",
    ],
    keyFacts: [
      {
        title: "Soil",
        statement:
          "Soil is the loose top layer of the Earth made of minerals, humus, air, water and living things.",
      },
      {
        title: "Fertile soil",
        statement: "Fertile soil has enough humus and nutrients to grow healthy plants.",
      },
      {
        title: "Soil erosion",
        statement: "Soil erosion is the washing or blowing away of topsoil by rain or wind.",
      },
      {
        title: "Healthy land",
        statement:
          "Plant trees, cover bare soil and rotate crops to keep the land healthy.",
      },
    ],
    workedExample: {
      problem: "Why do farmers plant trees on the edges of their shambas?",
      diagram: landTable(false),
      steps: [
        "Tree roots hold the soil together.",
        "This stops rain from washing the topsoil away — soil erosion.",
        "Trees also give shade and fruits, helping the farm stay healthy.",
      ],
      answer: "Trees hold the soil and stop erosion while providing shade and other benefits.",
    },
    commonMistakes: [
      "Thinking soil is just dirt; it is made of minerals, humus, air, water and living things",
      "Thinking deforestation only removes trees; it also causes soil erosion and climate problems",
      "Thinking soil erosion only happens on hills; it happens wherever bare soil is exposed to rain or wind",
    ],
    realLifeLink:
      "Many Kenyan schools hold tree-planting days where learners plant seedlings to restore forests and reduce soil erosion.",
    diagrams: [soilTable(false), landTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Soil",
      statement:
        "Soil is the loose top layer of the Earth's surface in which plants grow.",
    },
    {
      kind: "definition",
      title: "Soil erosion",
      statement:
        "Soil erosion is the removal of the topsoil by wind or water.",
    },
  ],
  questions: [
    q1(
      "st4b-soil-01",
      "foundation",
      "Soil is the loose top layer of the Earth where ... grow.",
      text(["plants", "rocks only", "buildings", "rivers"], ),
      "Plants",
      ["Soil is where plants grow."],
    ),
    q1(
      "st4b-soil-02",
      "foundation",
      "Which of these is part of soil?",
      mcq(
        ["Minerals such as sand and clay", "Only water", "Only air", "Only living things"],
        0,
      ),
      "Minerals such as sand and clay",
      ["Soil contains minerals, humus, air, water and living things."],
    ),
    q1(
      "st4b-soil-03",
      "foundation",
      "Humus is made of ...",
      mcq(
        ["rocks", "decayed plants and animals", "plastic", "sand only"],
        1,
      ),
      "Decayed plants and animals",
      ["Humus forms when plants and animals decay."],
    ),
    q1(
      "st4b-soil-04",
      "foundation",
      "Fertile soil means soil that is ...",
      mcq(
        ["very dry", "good for growing plants", "full of stones", "completely bare"],
        1,
      ),
      "Good for growing plants",
      ["Fertile soil has nutrients and humus for healthy plant growth."],
    ),
    q1(
      "st4b-soil-05",
      "standard",
      "Use the table. Which part of soil makes it fertile?",
      mcq(["Sand", "Humus", "Air only", "Water only"], 1),
      "Humus",
      ["Humus is decayed matter that makes soil fertile."],
      soilTable(true),
    ),
    q1(
      "st4b-soil-06",
      "foundation",
      "Earthworms in soil are important because they ...",
      mcq(
        ["eat all the plants", "loosen the soil", "make soil dry", "carry water away"],
        1,
      ),
      "Loosen the soil",
      ["Earthworms burrow and loosen soil, helping plants."],
    ),
    q1(
      "st4b-soil-07",
      "standard",
      "Soil erosion is caused by ...",
      mcq(
        ["planting trees", "rain and wind washing or blowing topsoil", "adding manure", "growing grass"],
        1,
      ),
      "Rain and wind washing or blowing topsoil",
      ["Water and wind remove topsoil, especially from bare ground."],
    ),
    q1(
      "st4b-soil-08",
      "standard",
      "Deforestation means ...",
      mcq(
        ["planting many trees", "cutting down trees without replacing them", "growing crops", "watering plants"],
        1,
      ),
      "Cutting down trees without replacing them",
      ["Deforestation is removing trees faster than they are replaced."],
    ),
    q1(
      "st4b-soil-09",
      "standard",
      "Tree roots help the land by ...",
      mcq(
        ["making soil dry", "holding the soil together", "eating the topsoil", "blocking all rain"],
        1,
      ),
      "Holding the soil together",
      ["Roots bind soil and prevent erosion."],
    ),
    q1(
      "st4b-soil-10",
      "advanced",
      "Why is bare soil more easily eroded than soil covered with grass or crops?",
      text([
        "roots hold the soil; without them rain washes it away",
        "plants protect soil from rain and wind",
        "cover prevents water and wind from removing soil",
        "grass and crops keep topsoil in place",
      ]),
      "Plants hold the soil so rain and wind cannot wash or blow it away",
      [
        "Plant roots bind soil particles together.",
        "Bare soil has no protection, so rain and wind erode it easily.",
      ],
    ),
    q1(
      "st4b-soil-11",
      "foundation",
      "Which is a way to keep the land healthy?",
      mcq(
        ["Cutting all trees", "Planting trees and covering bare soil", "Growing nothing", "Burning grass"],
        1,
      ),
      "Planting trees and covering bare soil",
      ["Trees and ground cover prevent erosion and keep soil fertile."],
    ),
    q1(
      "st4b-soil-12",
      "standard",
      "Rotating crops helps keep soil healthy because ...",
      mcq(
        ["the same crop grows faster", "different crops use different nutrients", "it saves water only", "it makes soil harder"],
        1,
      ),
      "Different crops use different nutrients",
      ["Rotation prevents one crop from exhausting all soil nutrients."],
    ),
    q1(
      "st4b-soil-13",
      "standard",
      "Adding manure to soil helps because it ...",
      mcq(
        ["makes soil hard", "adds nutrients and humus", "kills all plants", "dries the soil"],
        1,
      ),
      "Adds nutrients and humus",
      ["Manure is decayed matter that fertilises soil."],
    ),
    bq({
      key: "st4b-soil-14",
      difficulty: "standard",
      prompt: "State two things soil is made of and explain why soil is important.",
      answer: text([
        "minerals and humus; grows plants",
        "air and water; holds nutrients for plants",
        "any two correct parts plus a correct importance",
      ]),
      finalAnswer: "e.g. Soil contains minerals and humus; it is important because plants grow in it",
      steps: [
        ["Name two correct parts of soil.", "Recall soil composition.", "M1"],
        ["Explain one correct importance of soil.", "Link soil to plant growth or nutrients.", "A1"],
      ],
      notes: ["Accept any two correct soil parts and any correct importance."],
    }),
    q1(
      "st4b-soil-15",
      "advanced",
      "A hillside is being cleared of trees and left bare. What will most likely happen to the soil?",
      mcq(
        ["It will become more fertile", "Rain will wash away the topsoil — erosion", "More plants will grow", "Soil will turn to rock"],
        1,
      ),
      "Rain will wash away the topsoil — erosion",
      ["Without trees and cover, rain erodes the bare soil."],
    ),
    q1(
      "st4b-soil-16",
      "foundation",
      "Trees give us ...",
      mcq(
        ["only shade", "fruits, timber, shade and medicine", "only firewood", "nothing useful"],
        1,
      ),
      "Fruits, timber, shade and medicine",
      ["Trees provide many useful products and services."],
    ),
    q1(
      "st4b-soil-17",
      "standard",
      "Which action is worst for the land?",
      mcq(
        ["Planting grass on bare soil", "Cutting trees and leaving the land bare", "Rotating crops", "Adding manure"],
        1,
      ),
      "Cutting trees and leaving the land bare",
      ["Removing trees and leaving soil bare causes erosion."],
    ),
    q1(
      "st4b-soil-18",
      "advanced",
      "Why do scientists encourage tree planting even in towns and schools?",
      text([
        "trees clean air and hold soil",
        "they provide shade and beauty",
        "roots prevent erosion",
        "they give oxygen and food",
      ]),
      "Trees clean the air, hold soil, give shade and produce oxygen",
      [
        "Trees take in carbon dioxide and give out oxygen.",
        "Their roots hold soil and their shade cools the area.",
      ],
    ),
    q1(
      "st4b-soil-19",
      "foundation",
      "Which of these is NOT part of soil?",
      mcq(["Sand", "Humus", "Air", "A plastic bottle"], 3),
      "A plastic bottle",
      ["A plastic bottle is litter, not a natural part of soil."],
    ),
    q1(
      "st4b-soil-20",
      "advanced",
      "A farmer grows maize on the same shamba every year and the harvest keeps getting smaller. What is the likely cause and solution?",
      mcq(
        ["Too much rain; plant trees", "Soil exhaustion; rotate crops and add manure", "Too many trees; cut them", "Pests only; ignore it"],
        1,
      ),
      "Soil exhaustion; rotate crops and add manure",
      ["Repeated cropping uses up nutrients; rotation and manure restore them."],
    ),
    bq({
      key: "st4b-soil-21",
      difficulty: "advanced",
      prompt: "Explain how soil erosion and deforestation are connected, and describe two ways to protect the land.",
      answer: text([
        "cutting trees removes roots so soil erodes; plant trees and cover soil",
        "deforestation causes erosion; replant and protect soil",
        "any correct link plus two protection methods",
      ]),
      finalAnswer: "Deforestation removes tree roots, causing soil erosion; plant trees and cover bare soil to protect the land",
      steps: [
        ["Tree roots hold soil and stop erosion.", "Recall the role of roots.", "M1"],
        ["Cutting trees removes this protection, so erosion increases.", "Link deforestation to erosion.", "M1"],
        ["Give two correct ways to protect the land.", "Award 1 mark for two valid methods.", "A1"],
      ],
      notes: ["Accept tree planting, ground cover, crop rotation, terraces, manure."],
    }),
  ],
});

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

export const scitech4ExpandB: StrandSeed = {
  slug: "health-safety-environment",
  title: "Health, Safety and Environment",
  subStrands: [
    {
      slug: "nutrition-and-health",
      title: "Nutrition and Health",
      description:
        "The six food groups, a balanced diet, germs, hygiene and preventing disease.",
      concepts: [dietConcept, hygieneConcept],
    },
    {
      slug: "environment",
      title: "Environment",
      description:
        "Types of pollution, keeping the environment clean, soil, trees and land health.",
      concepts: [pollutionConcept, soilConcept],
    },
  ],
};
