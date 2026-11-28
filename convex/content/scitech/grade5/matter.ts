import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  s,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Grade 5 Science and Technology, strand: Matter.
 * Sub-strands: mixtures; water pollution. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});
const text = (accepted: string[]) => ({ type: "text" as const, accepted });
const num = (value: number) => ({ type: "numeric" as const, value });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const mixtureExamplesTable = (missing: boolean) =>
  table(
    ["Mixture", "What is mixed", "Kind of mixture"],
    [
      ["Githeri", "Maize and beans", "Solid and solid"],
      ["Salty water", "Salt and water", "Solid and liquid"],
      ["Muddy water", "Soil and water", "Solid and liquid"],
      ["Tea with milk", "Tea and milk", "Liquid and liquid"],
      [
        "Air",
        "Oxygen, nitrogen and other gases",
        missing ? "?" : "Gas and gas",
      ],
    ],
    "Mixtures around us",
  );

const chooseMethodChart = (missing: boolean) =>
  net(
    "Choosing a method of separating a mixture",
    [
      ["start", "Look at the mixture", 0.5, 0, "search"],
      ["ask", "What is mixed together?", 0.5, 0.3, "search", "decision"],
      ["magnet", "Use a magnet", 0.06, 1, "magnet", "result"],
      ["sieve", missing ? "?" : "Sieve", 0.28, 1, "layers", "result"],
      ["decant", "Decant", 0.5, 1, "beaker", "result"],
      ["filter", "Filter", 0.72, 1, "testTube", "result"],
      ["evaporate", "Evaporate", 0.94, 1, "sun", "result"],
    ],
    [
      ["start", "ask"],
      ["ask", "magnet", "Iron with other solids"],
      ["ask", "sieve", "Solids of different sizes"],
      ["ask", "decant", "Heavy solid settled in liquid"],
      ["ask", "filter", "Fine solid in liquid"],
      ["ask", "evaporate", "Dissolved solid"],
    ],
    missing
      ? []
      : [
          [
            "Look at the mixture",
            "First find out which things are mixed and in what state they are: solids, liquids or both.",
            "search",
          ],
          [
            "Magnet",
            "If the mixture has iron or steel pieces, such as nails mixed with sand, a magnet pulls them out.",
            "magnet",
          ],
          [
            "Sieve",
            "If the solids are different sizes, such as stones in maize flour, the small pieces fall through the holes of a sieve.",
            "layers",
          ],
          [
            "Decant",
            "If a heavy solid has settled at the bottom of a liquid, gently pour off the clear liquid on top.",
            "beaker",
          ],
          [
            "Filter",
            "If tiny bits are floating in a liquid, pour it through a cloth or filter paper to trap them.",
            "testTube",
          ],
          [
            "Evaporate",
            "If a solid is dissolved in a liquid, such as salt in water, heat the liquid until the water goes off as vapour.",
            "sun",
          ],
        ],
    {
      aspect: 0.8,
      caption: "A decision chart for choosing how to separate a mixture.",
    },
  );

const sandSaltIronFlow = (missing: boolean) =>
  flow(
    "Separating iron nails, sand and salt",
    [
      [
        "Use a magnet",
        "Move a magnet over the mixture. The iron nails stick to it and are taken out first.",
        "magnet",
      ],
      missing
        ? ["?"]
        : [
            "Add water and stir",
            "The salt dissolves in the water but the sand does not. The salt is now in the water and the sand stays as a solid.",
            "beaker",
          ],
      [
        "Filter the mixture",
        "Pour the mixture through filter paper. The sand stays on the paper and the salty water passes through.",
        "testTube",
      ],
      [
        "Evaporate the salty water",
        "Heat the salty water, or leave it in the sun, until the water has gone. The salt is left behind.",
        "sun",
      ],
    ],
    { caption: "Each step takes out one part of the mixture." },
  );

const filterSteps = (missing: boolean) =>
  flow(
    "Filtering muddy water",
    [
      [
        "Fold the filter paper",
        "Fold a round piece of filter paper into a cone and place it in a funnel.",
        "box",
      ],
      [
        "Place the funnel",
        "Put the funnel over a clean container. The container will collect the clear liquid.",
        "beaker",
      ],
      missing
        ? ["?"]
        : [
            "Pour in the muddy water",
            "Pour the muddy water slowly into the filter paper so it does not spill over the edge.",
            "droplet",
          ],
      [
        "Collect the filtrate",
        "The clear water that drips into the container is the filtrate. The mud left on the paper is the residue.",
        "check",
      ],
    ],
    { caption: "A clean cloth can be used instead of filter paper." },
  );

const pollutionCausesTable = (missing: boolean) =>
  table(
    ["Cause", "How it pollutes water"],
    [
      [
        "Throwing rubbish in rivers",
        "Plastic and other waste float in the water or sink to the bottom",
      ],
      ["Washing clothes in the river", "Soap and dirt enter the water"],
      ["Waste from factories", "Poisonous liquids flow into rivers"],
      [
        "Toilets close to streams",
        missing ? "?" : "Germs from human waste enter the water",
      ],
      [
        "Oil spills from vehicles and boats",
        "Oil forms a layer on top of the water",
      ],
    ],
    "Causes of water pollution",
  );

const preventionTable = table(
  ["Do this", "Do not do this"],
  [
    ["Put rubbish in a dustbin", "Throw rubbish into rivers"],
    ["Build toilets far from rivers", "Use the bush near a stream as a toilet"],
    ["Wash clothes away from the stream", "Wash clothes inside the stream"],
    ["Plant trees on river banks", "Cut down trees on river banks"],
  ],
  "Keeping water clean",
);

const treatWaterFlow = (missing: boolean) =>
  flow(
    "Making dirty water safe to drink",
    [
      [
        "Let it settle",
        "Leave the water in a container for some time. Heavy soil sinks to the bottom.",
        "layers",
      ],
      [
        "Filter",
        "Pour the water through a clean cloth or filter. This removes the dirt that is still floating.",
        "testTube",
      ],
      missing
        ? ["?"]
        : [
            "Boil or add chlorine",
            "Boil the water for at least 3 minutes, or add chlorine as the label says. This kills the germs.",
            "flame",
          ],
      [
        "Cool and store",
        "Let the water cool and keep it in a clean container with a lid. Now it is safe to drink.",
        "droplets",
      ],
    ],
    { caption: "Filtering removes dirt. Boiling or chlorination kills germs." },
  );

/* ------------------------------------------------------------------ */
/* 1. Types of mixtures                                               */
/* ------------------------------------------------------------------ */

const typesOfMixtures = makeConcept({
  slug: "g5-types-of-mixtures",
  title: "Types of mixtures",
  summary:
    "A mixture is made of two or more things mixed together. Learn the kinds of mixtures we meet at home.",
  lesson: {
    objectives: [
      "Say what a mixture is",
      "Give examples of mixtures found at home and school",
      "Group mixtures as solid and solid, solid and liquid, or liquid and liquid",
    ],
    explanation: [
      "A mixture is made when two or more things are put together but do not change into something new. Each part keeps its own features. In githeri, the maize is still maize and the beans are still beans. You can see each part and pick them out if you wish.",
      "Mixtures are all around us. Sukuma wiki with onions and tomatoes is a mixture of solids. Salty water and sugar in tea are mixtures of a solid and a liquid, because the salt or sugar dissolves in the water. Muddy water is also a mixture of a solid and a liquid, but the soil does not dissolve and settles at the bottom.",
      "Liquids can mix with liquids. Milk and tea make chai, which is a mixture of two liquids. Some liquids do not mix, such as cooking oil and water. The oil floats on top of the water in a separate layer. Air is a mixture of gases, mainly nitrogen and oxygen.",
      "We can group mixtures by the kind of things mixed. The groups are solid and solid, solid and liquid, and liquid and liquid. Knowing the kind of mixture helps us choose the best way of separating it.",
    ],
    keyFacts: [
      {
        title: "Mixture",
        statement:
          "Two or more things put together that keep their own features.",
      },
      {
        title: "Dissolving",
        statement:
          "Salt and sugar dissolve in water and seem to disappear, but they are still there.",
      },
      {
        title: "Kinds of mixtures",
        statement:
          "Solid and solid, solid and liquid, liquid and liquid, and gas and gas.",
      },
    ],
    workedExample: {
      problem: "Which kind of mixture is muddy water?",
      diagram: mixtureExamplesTable(false),
      steps: [
        "Find what is mixed: soil and water.",
        "Soil is a solid and water is a liquid.",
      ],
      answer: "A solid and liquid mixture.",
    },
    commonMistakes: [
      "Thinking that a mixture must be made of solids only",
      "Thinking that dissolved salt has disappeared; it is still in the water",
      "Saying that oil and water make one liquid; they stay in two layers",
    ],
    realLifeLink:
      "A plate of ugali, sukuma wiki and beans, a glass of chai and the water from the river all contain mixtures.",
    diagrams: [
      mixtureExamplesTable(false),
      img(
        IMG.solidWaste,
        "A heap of mixed rubbish",
        "Mixed rubbish is a mixture of many different solids.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mixture",
      statement:
        "A mixture is two or more things put together that keep their own features.",
    },
  ],
  questions: [
    vq({
      key: "st5-mix-1",
      difficulty: "foundation",
      prompt: "Which of these is a mixture?",
      answer: mcq(["Githeri", "A single stone", "One nail", "A bean"], 0),
      finalAnswer: "Githeri",
      steps: [
        s(
          "Githeri has maize and beans",
          "Two things are put together, so it is a mixture.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-mix-2",
      difficulty: "foundation",
      prompt: "Name one mixture that you can find in your kitchen at home.",
      answer: text([
        "tea",
        "chai",
        "githeri",
        "salt water",
        "salty water",
        "sugar water",
        "uji",
        "milk tea",
        "sukuma wiki and onions",
        "water and sugar",
        "juice",
        "soup",
        "stew",
      ]),
      finalAnswer: "For example chai, githeri or salty water",
      steps: [
        s(
          "Name something made of two or more things",
          "Chai is tea and milk together.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-mix-3",
      difficulty: "standard",
      prompt: "Use the table. What kind of mixture is air?",
      diagram: mixtureExamplesTable(true),
      answer: mcq(
        [
          "Solid and solid",
          "Solid and liquid",
          "Gas and gas",
          "Liquid and liquid",
        ],
        2,
      ),
      finalAnswer: "Gas and gas",
      steps: [
        s(
          "Air has oxygen, nitrogen and other gases",
          "All the parts are gases.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-mix-4",
      difficulty: "standard",
      prompt:
        "Salt is stirred into water and seems to disappear. Which statement is true?",
      answer: mcq(
        [
          "The salt has been destroyed",
          "The salt has dissolved and is still in the water",
          "The water has turned into salt",
          "The salt has turned into air",
        ],
        1,
      ),
      finalAnswer: "The salt has dissolved and is still in the water",
      steps: [
        s(
          "Dissolved salt stays in the water",
          "Tasting a little would show it is still salty, and evaporating the water brings the salt back.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-mix-5",
      difficulty: "standard",
      prompt:
        "Count the mixtures in the table that have a liquid in them. How many are there?",
      diagram: mixtureExamplesTable(false),
      answer: num(3),
      finalAnswer: "3",
      steps: [
        s(
          "Salty water, muddy water and tea with milk have a liquid",
          "Githeri has only solids and air has only gases.",
          "B1",
        ),
        s("Count them: 3", "There are three mixtures with a liquid.", "B1"),
      ],
    }),
    vq({
      key: "st5-mix-6",
      difficulty: "advanced",
      prompt:
        "Wanjiru pours cooking oil into a glass of water and stirs. After some time, the oil floats on top. Is this a mixture of two liquids, and why does the oil float?",
      answer: mcq(
        [
          "No, because oil and water make one new liquid",
          "Yes, a mixture of two liquids that do not mix, so oil forms a layer on top",
          "No, because oil is a solid",
          "Yes, but the oil dissolved in the water",
        ],
        1,
      ),
      finalAnswer:
        "Yes, a mixture of two liquids that do not mix, so the oil forms a layer on top",
      steps: [
        s(
          "Oil and water are both liquids put together",
          "So they form a mixture of two liquids.",
          "M1",
        ),
        s(
          "Oil does not mix with water",
          "It is lighter than water and floats in a separate layer.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Sieving, picking, decanting and using a magnet                  */
/* ------------------------------------------------------------------ */

const simpleSeparation = makeConcept({
  slug: "g5-sieving-picking-decanting-magnet",
  title: "Sieving, picking, decanting and magnets",
  summary:
    "Separate mixtures by sieving, picking, decanting and using a magnet, and choose the right method with a decision chart.",
  lesson: {
    objectives: [
      "Separate mixtures by picking, sieving, decanting and using a magnet",
      "Say which property of the parts makes each method work",
      "Use a decision chart to choose a method of separating a mixture",
    ],
    explanation: [
      "Picking is the simplest method. We use our hands to take out the unwanted parts. A mother picks stones and bad grains out of rice or beans before cooking. Picking works when the pieces are big enough to see and hold.",
      "Sieving separates solids of different sizes. The mixture is shaken in a sieve with small holes. Small pieces fall through the holes and big pieces stay on top. Maize flour is sieved to take out the bran and small stones. Builders sieve sand to take out stones.",
      "Decanting separates a liquid from a heavy solid that has settled at the bottom. We leave the mixture to stand, then pour the clear liquid on top slowly into another container. Muddy water is left to stand so the soil sinks, then the clear water is poured off. A magnet separates magnetic things, such as iron nails or pins, from things that are not magnetic, such as sand or sawdust.",
      "To choose a method, we ask what is mixed. Iron mixed with other solids needs a magnet. Solids of different sizes need a sieve. A heavy solid settled in a liquid needs decanting. Fine bits floating in a liquid need filtering. A dissolved solid needs evaporation. A decision chart helps us follow these questions step by step.",
    ],
    keyFacts: [
      {
        title: "Sieving",
        statement:
          "Small pieces pass through the holes of a sieve and big pieces stay behind.",
      },
      {
        title: "Decanting",
        statement: "Pour off the clear liquid from a solid that has settled.",
      },
      {
        title: "Magnet",
        statement: "A magnet pulls out iron and steel things from a mixture.",
      },
    ],
    workedExample: {
      problem:
        "Nails are mixed with sand at a building site. How can you separate them?",
      diagram: chooseMethodChart(false),
      steps: [
        "Find what is mixed: iron nails and sand.",
        "Iron is magnetic and sand is not.",
        "Move a magnet over the mixture. The nails stick to it.",
      ],
      answer: "Use a magnet to pull out the nails.",
    },
    commonMistakes: [
      "Using a magnet to separate things that are not made of iron or steel",
      "Shaking the container when decanting, which mixes the solid in again",
      "Using a sieve with holes too big, so small pieces do not stay behind",
    ],
    realLifeLink:
      "Mothers sieve flour for chapati, picking removes stones from rice, and farmers decant clear water from a drum after the soil has settled.",
    diagrams: [
      chooseMethodChart(false),
      img(
        IMG.magnets,
        "Magnets attracting iron objects",
        "A magnet attracts iron objects.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Choosing a method",
      statement:
        "Choose a method that uses a difference between the parts, such as size, weight or magnetism.",
    },
  ],
  questions: [
    vq({
      key: "st5-sep-1",
      difficulty: "foundation",
      prompt: "Which method do we use to take stones out of rice by hand?",
      answer: mcq(["Picking", "Evaporation", "Decanting", "Filtering"], 0),
      finalAnswer: "Picking",
      steps: [
        s(
          "Using the hands to take out parts is picking",
          "The stones are big enough to see and pick.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-sep-2",
      difficulty: "foundation",
      prompt: "Which tool separates maize flour from small stones and bran?",
      answer: text(["sieve", "a sieve", "sifter", "sieving", "strainer"]),
      finalAnswer: "A sieve",
      steps: [
        s(
          "Flour falls through the holes",
          "The bigger pieces stay in the sieve.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-sep-3",
      difficulty: "standard",
      prompt:
        "Use the chart. Which method is used for solids of different sizes? Give the missing word.",
      diagram: chooseMethodChart(true),
      answer: mcq(["Evaporate", "Sieve", "Decant", "Filter"], 1),
      finalAnswer: "Sieve",
      steps: [
        s(
          "Solids of different sizes are separated by a sieve",
          "Small pieces pass through the holes.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-sep-4",
      difficulty: "standard",
      prompt:
        "Muddy water has stood in a bucket and the soil has settled at the bottom. How do you get the clear water out?",
      answer: mcq(
        [
          "Pour off the clear water slowly (decant)",
          "Use a magnet",
          "Shake the bucket",
          "Sieve the water",
        ],
        0,
      ),
      finalAnswer: "Pour off the clear water slowly (decant)",
      steps: [
        s(
          "Soil has settled below clear water",
          "Pouring gently takes the water without the soil. This is decanting.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-sep-5",
      difficulty: "standard",
      prompt:
        "A pile has 12 things: 5 iron nails, 4 plastic buttons and 3 steel pins. How many things can a magnet pull out?",
      answer: num(8),
      finalAnswer: "8",
      steps: [
        s(
          "Nails and pins are iron or steel",
          "Plastic buttons are not magnetic.",
          "B1",
        ),
        s("5 + 3 = 8", "So 8 things stick to the magnet.", "B1"),
      ],
    }),
    vq({
      key: "st5-sep-6",
      difficulty: "advanced",
      prompt:
        "A mixture has iron nails and sand. Why is a sieve not the best way to separate them, but a magnet is?",
      answer: mcq(
        [
          "Sand is magnetic",
          "The nails and sand may be about the same size, but only the nails are attracted to a magnet",
          "Nails dissolve in water",
          "A magnet pulls sand",
        ],
        1,
      ),
      finalAnswer:
        "The nails and sand may be about the same size, but only the nails stick to a magnet",
      steps: [
        s(
          "A sieve works by size",
          "Nails and sand grains might not be separated well by size.",
          "M1",
        ),
        s(
          "A magnet works by magnetism",
          "Only iron nails are attracted, so they are pulled out cleanly.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Filtering and evaporation                                       */
/* ------------------------------------------------------------------ */

const filterEvaporate = makeConcept({
  slug: "g5-filtering-and-evaporation",
  title: "Filtering and evaporation",
  summary:
    "Separate a solid from a liquid by filtering and evaporation, and combine methods in one flow of steps.",
  lesson: {
    objectives: [
      "Separate a mixture of a solid and a liquid by filtering",
      "Separate a dissolved solid from water by evaporation",
      "Put the steps of separating a mixture in the right order",
    ],
    explanation: [
      "Filtering separates a solid that does not dissolve from a liquid. We pour the mixture through filter paper or a clean cloth in a funnel. The tiny holes let the liquid pass through but trap the solid. The solid that stays on the paper is the residue. The liquid that drips through is the filtrate.",
      "Filtering will not separate a dissolved solid. When salt dissolves in water, the pieces of salt are too small to be trapped, so salty water passes through the filter. For this we use evaporation. Heat salty water in a dish, or leave it in the hot sun. The water changes to vapour and goes into the air, and the salt is left behind.",
      "In Kenya, people at the coast make salt by evaporation. They let sea water stand in shallow pans in the hot sun, and when the water has gone off, the salt remains. Always be careful with heat. Ask a teacher or an adult to help when heating anything.",
      "Often we need more than one method. To separate iron nails, sand and salt, we first use a magnet, then add water to dissolve the salt, then filter out the sand, and last evaporate the salty water to get the salt. Doing the steps in the right order is important.",
    ],
    keyFacts: [
      {
        title: "Filtering",
        statement:
          "Traps an undissolved solid (residue) and lets the liquid (filtrate) pass.",
      },
      {
        title: "Evaporation",
        statement:
          "Water leaves as vapour and the dissolved solid is left behind.",
      },
      {
        title: "Combining methods",
        statement:
          "Use several methods in the right order to separate a mixture of many parts.",
      },
    ],
    workedExample: {
      problem: "How do you get salt from a mixture of nails, sand and salt?",
      diagram: sandSaltIronFlow(false),
      steps: [
        "Use a magnet to remove the nails.",
        "Add water and stir so the salt dissolves.",
        "Filter to take out the sand.",
        "Evaporate the salty water to get the salt.",
      ],
      answer: "Magnet, add water, filter, then evaporate.",
    },
    commonMistakes: [
      "Trying to filter salt out of salty water; the salt passes through",
      "Mixing up the residue (left on the paper) and the filtrate (the liquid)",
      "Evaporating before filtering, so the sand and salt end up dry together again",
    ],
    realLifeLink:
      "Salt makers at the Kenyan coast use the sun to evaporate sea water, and many homes filter water through a clean cloth.",
    diagrams: [
      sandSaltIronFlow(false),
      filterSteps(false),
      chooseMethodChart(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Residue and filtrate",
      statement:
        "The residue is the solid left on the filter paper. The filtrate is the liquid that passes through.",
    },
    {
      kind: "principle",
      title: "Evaporation",
      statement:
        "Evaporation removes the liquid as vapour and leaves a dissolved solid behind.",
    },
  ],
  questions: [
    vq({
      key: "st5-filt-1",
      difficulty: "foundation",
      prompt: "What is the solid left on the filter paper called?",
      answer: mcq(["Filtrate", "Residue", "Vapour", "Solution"], 1),
      finalAnswer: "Residue",
      steps: [
        s(
          "The solid left behind is the residue",
          "The liquid that passes through is the filtrate.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-filt-2",
      difficulty: "foundation",
      prompt: "Which method gets salt from salty water?",
      answer: text([
        "evaporation",
        "evaporate",
        "evaporating",
        "boiling the water",
        "heating",
        "leaving it in the sun",
      ]),
      finalAnswer: "Evaporation",
      steps: [s("Water goes off as vapour", "The salt is left behind.", "B1")],
    }),
    vq({
      key: "st5-filt-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows filtering muddy water. What is the missing step?",
      diagram: filterSteps(true),
      answer: mcq(
        [
          "Pour in the muddy water",
          "Burn the paper",
          "Throw away the funnel",
          "Add salt",
        ],
        0,
      ),
      finalAnswer: "Pour in the muddy water",
      steps: [
        s(
          "The filtrate is collected after pouring",
          "The muddy water must be poured into the filter paper first.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-filt-4",
      difficulty: "standard",
      prompt:
        "Can you separate salt from salty water by filtering? Choose the best answer.",
      answer: mcq(
        [
          "Yes, the salt stays on the paper",
          "No, the dissolved salt passes through with the water",
          "Yes, the water stays on the paper",
          "No, because salt is a gas",
        ],
        1,
      ),
      finalAnswer: "No, the dissolved salt passes through with the water",
      steps: [
        s(
          "Dissolved salt is too small to be trapped",
          "So it goes through the filter with the water.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-filt-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to separate nails, sand and salt. What is the missing second step?",
      diagram: sandSaltIronFlow(true),
      answer: mcq(
        [
          "Evaporate the mixture",
          "Add water and stir",
          "Sieve the nails",
          "Pour away the sand",
        ],
        1,
      ),
      finalAnswer: "Add water and stir",
      steps: [
        s(
          "Salt must dissolve before sand is filtered",
          "Adding water dissolves the salt so the sand can be filtered out.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-filt-6",
      difficulty: "advanced",
      prompt:
        "A mixture has 4 iron nails, sand and salt. After using a magnet, adding water and filtering, what is in the filtrate, and what is the last step to get the salt?",
      answer: mcq(
        [
          "Sand; use a magnet",
          "Salty water; evaporate it",
          "Nails; sieve it",
          "Clean water only; filter again",
        ],
        1,
      ),
      finalAnswer: "Salty water; evaporate it",
      steps: [
        s(
          "Sand is trapped as residue and salt dissolved",
          "So the filtrate is salty water.",
          "M1",
        ),
        s(
          "Evaporate the salty water",
          "The water leaves and the salt remains.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Causes and effects of water pollution                           */
/* ------------------------------------------------------------------ */

const causesEffects = makeConcept({
  slug: "g5-causes-and-effects-of-water-pollution",
  title: "Causes and effects of water pollution",
  summary:
    "Find out how water gets dirty and what dirty water does to people, animals and plants.",
  lesson: {
    objectives: [
      "Say what water pollution is",
      "Name causes of water pollution in rivers, lakes and wells",
      "Describe the effects of polluted water on people, animals and plants",
    ],
    explanation: [
      "Water pollution happens when harmful things get into water and make it dirty and unsafe. Polluted water may look dirty, smell bad or taste strange. Sometimes it looks clear but still has germs in it.",
      "People cause much water pollution. Throwing rubbish and plastic into rivers pollutes them. Washing clothes and vehicles in streams adds soap and dirt. Factories may let poisonous liquids flow into rivers. Toilets and animal waste near water sources let germs get into the water. Oil from boats and vehicles can spill on lakes such as Lake Victoria. Farmers' chemicals can also wash into streams when it rains.",
      "Polluted water harms people. Drinking it can cause diseases such as cholera, typhoid and diarrhoea. Fish and other water animals can die when the water has poison or oil in it. Livestock that drink dirty water can fall sick. Plants watered with polluted water may grow badly or die.",
      "Polluted water also makes life harder. People have to walk far to find clean water. Families spend money on medicine, and children miss school when they are sick. This is why it is important to keep our water clean.",
    ],
    keyFacts: [
      {
        title: "Water pollution",
        statement: "Harmful things in water that make it dirty and unsafe.",
      },
      {
        title: "Causes",
        statement: "Rubbish, soap, factory waste, human waste and oil spills.",
      },
      {
        title: "Effects",
        statement:
          "Diseases such as cholera and typhoid, dead fish and poor plant growth.",
      },
    ],
    workedExample: {
      problem:
        "A river has plastic bags, soap foam and dead fish. Name two causes of the pollution.",
      diagram: pollutionCausesTable(false),
      steps: [
        "Plastic bags come from people throwing rubbish in the river.",
        "Soap foam comes from washing clothes in or near the river.",
      ],
      answer: "Throwing rubbish and washing clothes in the river.",
    },
    commonMistakes: [
      "Thinking that clear water is always clean; it can have germs",
      "Thinking that only factories pollute water; everyday home actions also do",
      "Forgetting that pollution harms animals and plants as well as people",
    ],
    realLifeLink:
      "In many towns, rivers such as the Nairobi River are polluted by rubbish and waste, and families who use polluted water can get cholera or typhoid.",
    diagrams: [
      pollutionCausesTable(false),
      img(
        IMG.waterConservation,
        "People looking after a clean water source",
        "Clean water sources need care.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Water pollution",
      statement:
        "Water pollution is the addition of harmful things to water, making it unsafe.",
    },
  ],
  questions: [
    vq({
      key: "st5-poll-1",
      difficulty: "foundation",
      prompt: "Which action pollutes a river?",
      answer: mcq(
        [
          "Planting trees on the bank",
          "Throwing rubbish into the river",
          "Putting rubbish in a dustbin",
          "Fencing the river",
        ],
        1,
      ),
      finalAnswer: "Throwing rubbish into the river",
      steps: [
        s(
          "Rubbish in a river makes the water dirty",
          "It is a cause of pollution.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-poll-2",
      difficulty: "foundation",
      prompt:
        "Name one disease that people can get from drinking polluted water.",
      answer: text([
        "cholera",
        "typhoid",
        "diarrhoea",
        "diarrhea",
        "dysentery",
        "amoeba",
        "amoebic dysentery",
      ]),
      finalAnswer: "Cholera (also typhoid or diarrhoea)",
      steps: [
        s(
          "Germs in polluted water cause diseases",
          "Cholera, typhoid and diarrhoea are examples.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-poll-3",
      difficulty: "standard",
      prompt:
        "Use the table. What goes in the missing box for toilets close to streams?",
      diagram: pollutionCausesTable(true),
      answer: mcq(
        [
          "Oil forms a layer on the water",
          "Germs from human waste enter the water",
          "Plastic floats in the water",
          "Soap enters the water",
        ],
        1,
      ),
      finalAnswer: "Germs from human waste enter the water",
      steps: [
        s(
          "Toilets hold human waste",
          "If they are near a stream, the germs can get into the water.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-poll-4",
      difficulty: "standard",
      prompt: "Oil spills on a lake. What is one effect on the lake animals?",
      answer: mcq(
        [
          "Fish grow faster",
          "Fish and other water animals can die",
          "Fish become clean",
          "Nothing happens",
        ],
        1,
      ),
      finalAnswer: "Fish and other water animals can die",
      steps: [
        s(
          "Oil covers the water and has poison",
          "Water animals cannot get enough air or are poisoned.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-poll-5",
      difficulty: "standard",
      prompt:
        "A family of 6 all get cholera from polluted water. Each person misses 3 days of school or work. How many days are missed in total?",
      answer: num(18),
      finalAnswer: "18",
      steps: [
        s("Multiply the number of people by the days each", "6 × 3", "M1"),
        s("6 × 3 = 18", "So 18 days are missed.", "A1"),
      ],
    }),
    vq({
      key: "st5-poll-6",
      difficulty: "advanced",
      prompt:
        'Mwangi says, "This stream water is clear, so it is safe to drink." Why might he be wrong?',
      answer: mcq(
        [
          "Clear water is always safe",
          "Clear water can still have germs from waste that cannot be seen",
          "Only dirty water has germs",
          "Streams never have germs",
        ],
        1,
      ),
      finalAnswer: "Clear water can still have germs that cannot be seen",
      steps: [
        s(
          "Germs are too small to see",
          "Water can look clear and still have them.",
          "M1",
        ),
        s(
          "Such water can cause disease",
          "It must be treated before drinking.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Preventing water pollution                                      */
/* ------------------------------------------------------------------ */

const preventing = makeConcept({
  slug: "g5-preventing-water-pollution",
  title: "Preventing water pollution",
  summary:
    "Learn what each of us can do at home, school and in the community to keep water clean.",
  lesson: {
    objectives: [
      "Suggest ways of preventing water pollution at home and school",
      "Explain why trees on river banks protect water",
      "Take part in keeping water sources clean",
    ],
    explanation: [
      "The best way to deal with water pollution is to stop it before it happens. At home and school we can put all rubbish in dustbins and not throw it in drains or rivers. We can reuse or recycle plastic bottles and bags so less waste gets into water.",
      "We should build toilets far from rivers, wells and boreholes so that germs do not get into the water. We should wash clothes, vehicles and animals away from the stream, and pour the used water on the ground and not into the river. People should not use the water source as a toilet.",
      "Trees and grass on river banks hold the soil with their roots. This stops soil from being washed into the river when it rains, so the water stays cleaner. We can plant trees along rivers and fence springs. Farmers should use fertilisers and chemicals carefully, and factories should treat their waste before letting it go.",
      "Everyone has a part to play. Pupils can form a school environment club to clean a local stream, make posters about clean water and remind others not to pollute. Laws also say that people who pollute water can be punished.",
    ],
    keyFacts: [
      {
        title: "Rubbish",
        statement: "Put rubbish in dustbins, not in rivers.",
      },
      {
        title: "Toilets and washing",
        statement: "Keep toilets and washing places away from water sources.",
      },
      {
        title: "Trees",
        statement:
          "Trees on river banks stop soil from washing into the water.",
      },
    ],
    workedExample: {
      problem:
        "Pupils see people washing motorbikes in a river. What should they tell them to do instead?",
      diagram: preventionTable,
      steps: [
        "Washing in the river adds soap, oil and dirt to the water.",
        "Move the washing away from the river and pour the used water on the ground.",
      ],
      answer: "Wash the motorbikes away from the river.",
    },
    commonMistakes: [
      "Thinking that one person cannot make a difference; small actions add up",
      "Burying or throwing plastic near streams, where rain washes it in",
      "Thinking that planting trees has nothing to do with clean water",
    ],
    realLifeLink:
      "School environment clubs in Kenya plant trees on river banks and clean up streams, and communities protect springs by fencing them.",
    diagrams: [
      preventionTable,
      img(
        IMG.waterConservation,
        "Keeping water sources clean and protected",
        "Protecting a water source keeps it clean.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Prevention",
      statement:
        "Stopping pollution before it happens is better than cleaning dirty water afterwards.",
    },
  ],
  questions: [
    vq({
      key: "st5-prev-1",
      difficulty: "foundation",
      prompt: "Where should we put rubbish so that it does not pollute water?",
      answer: mcq(
        ["In the river", "In a dustbin", "Near the well", "In the stream"],
        1,
      ),
      finalAnswer: "In a dustbin",
      steps: [
        s(
          "A dustbin keeps rubbish away from water",
          "Then rain cannot wash it into rivers.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-prev-2",
      difficulty: "foundation",
      prompt: "Name one way of keeping a river clean.",
      answer: text([
        "plant trees",
        "planting trees",
        "not throwing rubbish",
        "put rubbish in a dustbin",
        "do not throw rubbish in the river",
        "wash clothes away from the river",
        "clean the river",
        "build toilets far from the river",
        "fence the river",
      ]),
      finalAnswer:
        "For example planting trees on the bank or not throwing rubbish in the river",
      steps: [
        s(
          "Give one correct way",
          "Stopping things from entering water keeps it clean.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-prev-3",
      difficulty: "standard",
      prompt: "Why should toilets be built far from wells and rivers?",
      answer: mcq(
        [
          "To make the toilet look nice",
          "So that germs from waste do not get into the water",
          "So that fish can use them",
          "Because rivers are too small",
        ],
        1,
      ),
      finalAnswer: "So that germs from waste do not get into the water",
      steps: [
        s(
          "Waste has germs",
          "A long distance stops the germs from reaching the water.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-prev-4",
      difficulty: "standard",
      prompt: "How do trees on a river bank help to keep the water clean?",
      answer: mcq(
        [
          "Their roots hold soil so it is not washed into the river",
          "They make the river dry",
          "They add soap to the river",
          "They melt plastic",
        ],
        0,
      ),
      finalAnswer:
        "Their roots hold the soil so it is not washed into the river",
      steps: [
        s(
          "Roots hold soil in place",
          "Less soil enters the river when it rains, so the water stays cleaner.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-prev-5",
      difficulty: "standard",
      prompt:
        "A school club has 20 pupils. Each pupil plants 3 trees on a river bank. How many trees are planted?",
      answer: num(60),
      finalAnswer: "60",
      steps: [
        s("Multiply pupils by trees each", "20 × 3", "M1"),
        s("20 × 3 = 60", "So 60 trees are planted.", "A1"),
      ],
    }),
    vq({
      key: "st5-prev-6",
      difficulty: "advanced",
      prompt: "Look at the table. Which pair is correct for protecting water?",
      diagram: preventionTable,
      answer: mcq(
        [
          "Wash clothes inside the stream",
          "Cut trees on river banks",
          "Put rubbish in a dustbin instead of throwing it in rivers",
          "Use the bush near a stream as a toilet",
        ],
        2,
      ),
      finalAnswer: "Put rubbish in a dustbin instead of throwing it in rivers",
      steps: [
        s(
          "The 'Do this' column shows good actions",
          "Dustbin use is on that side.",
          "M1",
        ),
        s(
          "The other three are in the 'Do not' column",
          "They pollute water.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Making dirty water safe                                         */
/* ------------------------------------------------------------------ */

const makingSafe = makeConcept({
  slug: "g5-making-dirty-water-safe",
  title: "Making dirty water safe to drink",
  summary:
    "Learn how filtering, boiling and chlorination make dirty water safe, and the steps to follow.",
  lesson: {
    objectives: [
      "Explain how filtering, boiling and chlorination make water safe",
      "Put the steps of treating dirty water in the right order",
      "Store treated water safely",
    ],
    explanation: [
      "Water from rivers, ponds and open wells may have dirt and germs. We must treat it before drinking. First we remove the dirt. We leave the water to stand so heavy soil settles, then we filter it through a clean cloth or filter. This takes out the dirt we can see, but germs may remain.",
      "To kill germs, we can boil the water. We heat it until it bubbles strongly and let it boil for at least 3 minutes. Boiling needs firewood, charcoal or gas, and the water must cool before we drink it. Boiling kills germs and makes the water safe to drink.",
      "Another way is chlorination. Chlorine is a chemical that kills germs. Tablets or drops such as Water Guard are added to water, following the instructions on the label. We stir and wait for about 30 minutes before drinking. Chlorine is useful when we cannot boil, and town water works also add chlorine to tap water.",
      "After treatment, store the water in a clean, covered container, and use a clean cup or tap to take it out. Do not put dirty hands into the container. Treated water can become dirty again if it is not kept covered.",
    ],
    keyFacts: [
      {
        title: "Filtering",
        statement: "Removes dirt but may not remove all germs.",
      },
      {
        title: "Boiling",
        statement:
          "Boil for at least 3 minutes to kill germs, then let it cool.",
      },
      {
        title: "Chlorination",
        statement:
          "Chlorine kills germs; wait about 30 minutes before drinking.",
      },
    ],
    workedExample: {
      problem:
        "Put these in order: boil the water, let it settle, filter it, cool and store it.",
      diagram: treatWaterFlow(false),
      steps: [
        "First let the heavy soil settle.",
        "Then filter to take out the floating dirt.",
        "Next boil to kill germs.",
        "Last cool it and store it covered.",
      ],
      answer: "Let it settle, filter, boil, cool and store.",
    },
    commonMistakes: [
      "Thinking that filtering alone kills germs",
      "Drinking water as soon as the chlorine is added, without waiting",
      "Storing treated water in an open or dirty container",
    ],
    realLifeLink:
      "Many Kenyan families boil water or use Water Guard drops, and water companies add chlorine to tap water to make it safe.",
    diagrams: [
      treatWaterFlow(false),
      img(
        IMG.waterConservation,
        "Clean water being kept safe",
        "Treated water must be kept covered.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Safe water",
      statement:
        "Dirty water is made safe by removing dirt (filtering) and killing germs (boiling or chlorination).",
    },
  ],
  questions: [
    vq({
      key: "st5-safe-1",
      difficulty: "foundation",
      prompt: "Which of these kills germs in drinking water?",
      answer: mcq(["Boiling", "Stirring", "Pouring", "Freezing a spoon"], 0),
      finalAnswer: "Boiling",
      steps: [s("Heat kills germs", "Boiling makes the water safe.", "B1")],
    }),
    vq({
      key: "st5-safe-2",
      difficulty: "foundation",
      prompt: "Name the chemical that is added to water to kill germs.",
      answer: text([
        "chlorine",
        "water guard",
        "chlorine tablets",
        "chlorine tablet",
        "jik",
        "chlorination",
      ]),
      finalAnswer: "Chlorine",
      steps: [
        s("Chlorine kills germs", "Adding it is called chlorination.", "B1"),
      ],
    }),
    vq({
      key: "st5-safe-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to make dirty water safe. What is the missing step?",
      diagram: treatWaterFlow(true),
      answer: mcq(
        [
          "Boil or add chlorine",
          "Add soil",
          "Pour it into a river",
          "Drink it at once",
        ],
        0,
      ),
      finalAnswer: "Boil or add chlorine",
      steps: [
        s(
          "Germs must be killed after filtering",
          "Boiling or chlorination does this.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-safe-4",
      difficulty: "standard",
      prompt:
        "Why is filtering alone not enough to make river water safe to drink?",
      answer: mcq(
        [
          "Filtering adds dirt",
          "Filtering takes out the dirt we can see but may not kill germs",
          "Filtering makes water salty",
          "Filtering turns water to steam",
        ],
        1,
      ),
      finalAnswer:
        "Filtering takes out the dirt we can see but may not kill germs",
      steps: [
        s(
          "Germs are very small",
          "They can pass through a cloth or filter, so we also need to boil or chlorinate.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-safe-5",
      difficulty: "standard",
      prompt:
        "A mother starts boiling water at 6:00 pm. It boils at 6:20 pm and she keeps it boiling for 3 minutes. How many minutes after 6:00 pm does she remove it from the fire?",
      answer: num(23),
      finalAnswer: "23",
      steps: [
        s("20 minutes to start boiling plus 3 more", "20 + 3", "M1"),
        s("20 + 3 = 23", "So she removes it 23 minutes after 6:00 pm.", "A1"),
      ],
    }),
    vq({
      key: "st5-safe-6",
      difficulty: "advanced",
      prompt:
        "Otieno treated water well, but then stored it in an open bucket and dipped his dirty hands in. Why can the water become unsafe again?",
      answer: mcq(
        [
          "Treated water cannot be stored",
          "Dirty hands and open containers can put germs back into the water",
          "Boiled water turns into soil",
          "Chlorine comes back",
        ],
        1,
      ),
      finalAnswer:
        "Dirty hands and open containers can put germs back into the water",
      steps: [
        s(
          "Germs come from hands, dust and insects",
          "An open bucket lets them in.",
          "M1",
        ),
        s(
          "Store treated water in a clean, covered container",
          "And use a clean cup to take it out.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const matter5: StrandSeed = {
  slug: "matter",
  title: "Matter",
  subStrands: [
    {
      slug: "mixtures",
      title: "Mixtures",
      description:
        "Types of mixtures and separating mixtures by sieving, picking, decanting, filtering, evaporation and using a magnet.",
      concepts: [typesOfMixtures, simpleSeparation, filterEvaporate],
    },
    {
      slug: "water-pollution",
      title: "Water pollution",
      description:
        "Causes and effects of water pollution, ways of preventing it and making dirty water safe to drink.",
      concepts: [causesEffects, preventing, makingSafe],
    },
  ],
};
