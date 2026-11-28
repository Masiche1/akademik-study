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
import { waterCycle, waterCycleMissing } from "../../science/cycles.ts";

/* KICD Grade 4 Science and Technology, strand: Matter.
 * Sub-strands: properties of matter; management of solid waste; water conservation. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const statesExamplesTable = table(
  ["Solids", "Liquids", "Gases"],
  [
    ["Stone", "Water", "Air"],
    ["Chair", "Milk", "Oxygen"],
    ["Book", "Cooking oil", "Steam"],
    ["Maize grain", "Juice", "Smoke from a jiko"],
  ],
  "Examples of the three states of matter",
);

const waterStatesNet = (missing: boolean) =>
  net(
    "Water changes state",
    [
      ["ice", "Ice (solid)", 0, 0.5, "snow"],
      ["water", "Water (liquid)", 0.5, 0.5, "droplet"],
      ["vapour", "Water vapour (gas)", 1, 0.5, "vapour"],
    ],
    [
      ["ice", "water", missing ? "?" : "Melting", { bend: 0.25 }],
      ["water", "ice", "Freezing", { bend: 0.25 }],
      ["water", "vapour", "Evaporation", { bend: 0.25 }],
      ["vapour", "water", "Condensation", { bend: 0.25 }],
    ],
    missing
      ? []
      : [
          [
            "Melting",
            "When ice is heated, for example in the sun, it changes from a solid to a liquid. This change is called melting.",
            "sun",
          ],
          [
            "Freezing",
            "When water is cooled in a freezer, it changes from a liquid to a solid. This change is called freezing.",
            "snow",
          ],
          [
            "Evaporation",
            "When water is heated, for example in a sufuria on the jiko, it changes to water vapour, a gas.",
            "flame",
          ],
          [
            "Condensation",
            "When water vapour touches something cold, it changes back to liquid water droplets. This change is called condensation.",
            "droplets",
          ],
        ],
    {
      aspect: 0.55,
      caption:
        "Heating and cooling change the state of water. It is still the same water.",
    },
  );

const propertiesTable = (missing: boolean) =>
  table(
    ["Property", "Solid", "Liquid", "Gas"],
    [
      [
        "Shape",
        "Has its own fixed shape",
        "Takes the shape of its container",
        missing ? "?" : "Takes the shape of its container",
      ],
      ["Volume", "Fixed", "Fixed", "Spreads to fill the whole container"],
      [
        "Flow",
        "Does not flow",
        "Flows and can be poured",
        "Flows and spreads in all directions",
      ],
      [
        "Squashing",
        "Cannot be squashed",
        "Can hardly be squashed",
        "Can be squashed easily",
      ],
    ],
    "Properties of solids, liquids and gases",
  );

const wasteTypesTable = (missing: boolean) =>
  table(
    ["Waste item", "Type of waste"],
    [
      ["Maize cobs and banana peels", "Organic waste"],
      ["Old newspapers and boxes", "Paper waste"],
      ["Empty water bottles and polythene bags", "Plastic waste"],
      ["Used tins and old nails", "Metal waste"],
      ["Broken bottle", missing ? "?" : "Glass waste"],
      ["Used batteries", "Hazardous waste"],
    ],
    "Types of solid waste",
  );

const threeRsTable = table(
  ["The 3Rs", "What it means", "Example at home"],
  [
    ["Reduce", "Make less waste", "Buy only what you need; carry a cloth bag"],
    ["Reuse", "Use an item again", "Use an empty tin as a flower pot"],
    [
      "Recycle",
      "Make old items into new ones",
      "Old plastic made into new buckets",
    ],
  ],
  "Reduce, reuse and recycle",
);

const compostFlow = (missing: boolean) =>
  flow(
    "Making compost",
    [
      [
        "Choose a spot and dig a pit",
        "Pick a shady place away from the house and the well. Dig a pit or make a heap on the ground.",
        "shovel",
      ],
      [
        "Add layers of waste",
        "Put a layer of green waste such as sukuma wiki leaves and vegetable peels. Then add a layer of dry waste such as dry grass and leaves.",
        "leaf",
      ],
      missing
        ? ["?"]
        : [
            "Add water and a little soil",
            "Sprinkle water so the heap is damp like a squeezed sponge. A little soil adds tiny living things that start the rotting.",
            "droplet",
          ],
      [
        "Cover and turn the heap",
        "Cover with banana leaves or a sack. Turn the heap every two weeks so air gets in and helps the waste rot.",
        "worm",
      ],
      [
        "Wait and use the compost",
        "After about two to three months the waste turns into dark, crumbly compost. Spread it in the shamba to feed the crops.",
        "sprout",
      ],
    ],
    {
      caption:
        "Compost is made from waste that rots. Never add plastic, glass or tins.",
    },
  );

const waterSourcesTable = table(
  ["Natural sources", "Sources made by people"],
  [
    ["Rain", "Dams"],
    ["Rivers and streams", "Boreholes"],
    ["Lakes, for example Lake Victoria", "Wells"],
    ["Springs", "Piped water from taps"],
  ],
  "Sources of water",
);

const tapHouseholdsTable = table(
  ["Source used by households", "Number of households"],
  [
    ["Tap water", "20"],
    ["Borehole", "15"],
    ["River", "10"],
    ["Rainwater tank", "5"],
  ],
  "Water sources in a village of 50 households",
);

const rainHarvestFlow = (missing: boolean) =>
  flow(
    "Rainwater harvesting",
    [
      [
        "Rain falls on the roof",
        "Rain falls on a clean iron sheet roof. The roof acts like a big plate that catches the water.",
        "rain",
      ],
      missing
        ? ["?"]
        : [
            "Gutters collect the water",
            "Gutters are long channels fixed along the edge of the roof. They catch the water and lead it to one end.",
            "house",
          ],
      [
        "Water flows through a pipe",
        "A pipe carries the water from the gutter down to a tank. A mesh or cloth on top stops leaves and dirt.",
        "droplets",
      ],
      [
        "Water is stored in a tank",
        "The tank has a lid to keep out mosquitoes and dirt. The water is stored for the dry season.",
        "box",
      ],
      [
        "Water is used carefully",
        "Use the water for washing, cleaning and watering plants. Boil or treat it before drinking.",
        "check",
      ],
    ],
    {
      caption:
        "Many homes in Kenya store rainwater in tanks for the dry months.",
    },
  );

/* ------------------------------------------------------------------ */
/* 1. States of matter                                                */
/* ------------------------------------------------------------------ */

const statesConcept = makeConcept({
  slug: "g4-states-of-matter",
  title: "States of matter",
  summary:
    "Name the three states of matter, give examples of each and describe how water changes from one state to another.",
  lesson: {
    objectives: [
      "Define matter",
      "Name the three states of matter and give examples of each",
      "Describe how heating and cooling change the state of water",
    ],
    explanation: [
      "Matter is anything that takes up space and has mass. Stones, water, milk, air and your school bag are all matter. Matter exists in three states: solid, liquid and gas.",
      "Solids, like a stone, a chair or a maize grain, keep their shape. Liquids, like water, milk and cooking oil, can be poured. Gases, like the air around us, oxygen and the smoke from a jiko, are all around us but we often cannot see them.",
      "Matter can change from one state to another when it is heated or cooled. Ice is water in the solid state. When the sun warms the ice, it melts and becomes liquid water. When water is boiled on a jiko, it evaporates and becomes water vapour, which is a gas.",
      "The changes can go the other way too. Water vapour from a boiling sufuria touches a cold lid and condenses into drops of water. Water put in a freezer freezes into ice. It is the same water each time. Only its state has changed.",
    ],
    keyFacts: [
      {
        title: "Matter",
        statement: "Matter is anything that has mass and takes up space.",
      },
      {
        title: "Three states",
        statement: "Matter exists as a solid, a liquid or a gas.",
      },
      {
        title: "Changes of state",
        statement:
          "Heating and cooling can change water from ice to water to vapour and back.",
      },
    ],
    workedExample: {
      problem:
        "Mama puts water in the freezer. It turns into ice. Which change of state happened?",
      diagram: waterStatesNet(false),
      steps: [
        "Water is a liquid. Ice is a solid.",
        "Cooling changed the liquid to a solid.",
        "A liquid changing to a solid is called freezing.",
      ],
      answer: "Freezing.",
    },
    commonMistakes: [
      "Thinking air is not matter because we cannot see it; air takes up space and has mass",
      "Mixing up melting (solid to liquid) and freezing (liquid to solid)",
      "Saying steam is a liquid; steam is water vapour, a gas",
    ],
    realLifeLink:
      "Water from Lake Victoria evaporates in the sun. A cold glass of juice gets drops on the outside because water vapour in the air condenses on it.",
    diagrams: [
      statesExamplesTable,
      waterStatesNet(false),
      img(
        IMG.waterCycle,
        "Water moving from the ocean and rivers to clouds and rain",
        "Water changes state as it moves around.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Matter",
      statement: "Matter is anything that has mass and takes up space.",
    },
    {
      kind: "principle",
      title: "Changing state",
      statement:
        "Heating or cooling can change matter from one state to another.",
    },
  ],
  questions: [
    vq({
      key: "st4-states-1",
      difficulty: "foundation",
      prompt: "Which of these is a liquid?",
      answer: mcq(["Stone", "Milk", "Air", "Wood"], 1),
      finalAnswer: "Milk",
      steps: [s("Milk can be poured", "Liquids flow and can be poured.", "B1")],
    }),
    vq({
      key: "st4-states-2",
      difficulty: "foundation",
      prompt: "What state of matter is the air we breathe?",
      answer: {
        type: "text",
        accepted: ["gas", "a gas", "gaseous", "it is a gas"],
      },
      finalAnswer: "Gas",
      steps: [s("Air is a gas", "It spreads out and is all around us.", "B1")],
    }),
    vq({
      key: "st4-states-3",
      difficulty: "standard",
      prompt:
        "The chart shows changes of water. What is the change marked ? when ice becomes water?",
      diagram: waterStatesNet(true),
      answer: mcq(["Freezing", "Melting", "Evaporation", "Condensation"], 1),
      finalAnswer: "Melting",
      steps: [
        s(
          "Ice is a solid and water is a liquid",
          "So a solid changes to a liquid.",
          "M1",
        ),
        s(
          "A solid changing to a liquid is melting",
          "So the answer is melting.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-states-4",
      difficulty: "standard",
      prompt:
        "Drops of water form on the outside of a cold glass of juice. Which change of state causes this?",
      answer: mcq(["Melting", "Freezing", "Condensation", "Evaporation"], 2),
      finalAnswer: "Condensation",
      steps: [
        s(
          "Water vapour in the air touches the cold glass and becomes liquid",
          "A gas changing to a liquid is condensation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-states-5",
      difficulty: "standard",
      prompt:
        "A learner lists these: stone, milk, chair, steam, juice, oxygen, book, cooking oil. How many of them are solids?",
      diagram: statesExamplesTable,
      answer: { type: "numeric", value: 3 },
      finalAnswer: "3",
      steps: [
        s(
          "Solids keep their own shape: stone, chair and book",
          "Milk, juice and cooking oil are liquids; steam and oxygen are gases.",
          "M1",
        ),
        s("Count them: 3", "There are three solids.", "A1"),
      ],
    }),
    vq({
      key: "st4-states-6",
      difficulty: "advanced",
      prompt:
        "A block of ice is left on a table in the sun. It melts, and later the puddle dries up. Which two changes of state happened, in order?",
      diagram: waterStatesNet(false),
      answer: mcq(
        [
          "Freezing then condensation",
          "Melting then evaporation",
          "Evaporation then melting",
          "Condensation then freezing",
        ],
        1,
      ),
      finalAnswer: "Melting then evaporation",
      steps: [
        s("Ice (solid) became liquid water", "That change is melting.", "M1"),
        s(
          "The liquid water dried up as vapour",
          "That change is evaporation.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Properties of solids, liquids and gases                         */
/* ------------------------------------------------------------------ */

const propertiesConcept = makeConcept({
  slug: "g4-properties-of-solids-liquids-gases",
  title: "Properties of solids, liquids and gases",
  summary:
    "Compare solids, liquids and gases by their shape, volume and how they flow.",
  lesson: {
    objectives: [
      "Describe the shape and volume of solids, liquids and gases",
      "Explain which states of matter can flow",
      "Compare the three states using a table",
    ],
    explanation: [
      "A solid has its own shape. A stone stays a stone shape whether it is in a cup or on a table. A solid has a fixed volume. Volume is the amount of space something takes up. Solids do not flow, and we cannot squash them.",
      "A liquid has no shape of its own. It takes the shape of the container it is in. Water in a cup is round, but the same water in a basin is wide and flat. A liquid has a fixed volume. One litre of milk is still one litre when you pour it from a packet into a jug. Liquids flow and can be poured.",
      "A gas has no shape and no fixed volume. It spreads out to fill the whole container. When you pump air into a bicycle tyre, the air spreads out and fills the whole tyre. Gases flow in all directions. Gases can also be squashed into a smaller space, which is why a lot of air can be pumped into a tyre.",
      "Some solids look as if they flow. Maize flour, sugar and sand can be poured. But each tiny grain is a solid with its own shape. They pile up in a heap, but a liquid spreads out flat.",
    ],
    keyFacts: [
      { title: "Solids", statement: "Fixed shape, fixed volume, do not flow." },
      {
        title: "Liquids",
        statement: "Take the shape of the container, fixed volume, flow.",
      },
      {
        title: "Gases",
        statement:
          "Take the shape of the container, fill all of it, flow and can be squashed.",
      },
    ],
    workedExample: {
      problem:
        "One litre of water is poured from a bottle into a wide basin. Has the volume changed?",
      diagram: propertiesTable(false),
      steps: [
        "The shape of the water changes because a liquid takes the shape of its container.",
        "A liquid has a fixed volume.",
        "So the volume stays the same.",
      ],
      answer: "No. The shape changes but the volume stays one litre.",
    },
    commonMistakes: [
      "Saying a liquid has its own shape; it takes the shape of its container",
      "Thinking sand or flour is a liquid because it pours; each grain is a solid",
      "Believing gases have no volume; a gas fills the whole container it is in",
    ],
    realLifeLink:
      "A bicycle pump squashes air into a tyre. Water takes the shape of a jerrycan, and a stone keeps its shape wherever it is.",
    diagrams: [propertiesTable(false), statesExamplesTable],
  },
  principles: [
    {
      kind: "property",
      title: "Solids",
      statement: "A solid has a fixed shape and a fixed volume.",
    },
    {
      kind: "property",
      title: "Liquids and gases",
      statement:
        "Liquids and gases take the shape of their container and can flow.",
    },
  ],
  questions: [
    vq({
      key: "st4-props-1",
      difficulty: "foundation",
      prompt: "Which state of matter has its own fixed shape?",
      answer: mcq(["Solid", "Liquid", "Gas", "Steam"], 0),
      finalAnswer: "Solid",
      steps: [
        s(
          "Solids keep their own shape",
          "Liquids and gases take the shape of the container.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-props-2",
      difficulty: "foundation",
      prompt:
        "Which state of matter can be poured, takes the shape of its container, but has a fixed volume?",
      answer: {
        type: "text",
        accepted: ["liquid", "a liquid", "liquids", "it is a liquid"],
      },
      finalAnswer: "Liquid",
      steps: [
        s(
          "Liquids pour and take the shape of the container",
          "Their volume stays the same.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-props-3",
      difficulty: "standard",
      prompt:
        "A bottle holds 1 litre of juice. 1 litre is 1000 mL. The juice is poured equally into cups that each hold 250 mL. How many cups are filled?",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "4 cups",
      steps: [
        s(
          "Divide the volume by the cup size: 1000 / 250",
          "The juice keeps the same volume.",
          "M1",
        ),
        s("The answer is 4", "Four cups are filled.", "A1"),
      ],
    }),
    vq({
      key: "st4-props-4",
      difficulty: "standard",
      prompt:
        "Use the table. What goes in the box marked ? for the shape of a gas?",
      diagram: propertiesTable(true),
      answer: mcq(
        [
          "Has its own fixed shape",
          "Takes the shape of its container",
          "Never changes shape",
          "Is always round",
        ],
        1,
      ),
      finalAnswer: "Takes the shape of its container",
      steps: [
        s(
          "A gas fills any container it is put in",
          "So it takes the shape of the container.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-props-5",
      difficulty: "standard",
      prompt:
        "A bicycle pump squeezes a lot of air into a small tyre. Which state of matter can be squashed easily?",
      answer: {
        type: "text",
        accepted: ["gas", "a gas", "gases", "air", "it is a gas"],
      },
      finalAnswer: "Gas",
      steps: [
        s(
          "Air is a gas, and gases can be squashed",
          "Solids and liquids can hardly be squashed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-props-6",
      difficulty: "advanced",
      prompt:
        "Maize flour can be poured from a packet, just like water. Why is it still a solid?",
      answer: mcq(
        [
          "It has no shape at all",
          "Each tiny grain is a solid with its own shape",
          "It is a gas in disguise",
          "It is a liquid in a packet",
        ],
        1,
      ),
      finalAnswer: "Each tiny grain is a solid with its own shape",
      steps: [
        s("Look closely at the flour", "It is made of many tiny grains.", "M1"),
        s(
          "Each grain keeps its own shape",
          "So flour is a solid, even though it pours and makes a heap.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Types of solid waste                                            */
/* ------------------------------------------------------------------ */

const wasteTypesConcept = makeConcept({
  slug: "g4-types-of-solid-waste",
  title: "Types of solid waste",
  summary:
    "Name and sort the common types of solid waste and explain why waste must be managed.",
  lesson: {
    objectives: [
      "Define solid waste",
      "Name types of solid waste found at home and school",
      "Explain why solid waste must be managed",
    ],
    explanation: [
      "Solid waste is rubbish that we throw away and that is not a liquid or a gas. It is made at home, at school, in the market and in shops. Examples are maize cobs, banana peels, old newspapers, plastic bottles, tins and broken glass.",
      "We can group solid waste by what it is made of. Organic waste comes from plants and animals, like vegetable peels, leaves and food left-overs. It rots, so we call it biodegradable. Paper, plastic, metal and glass waste are made from materials people have made. Hazardous waste, such as used batteries and old medicines, can harm people and animals.",
      "Waste that is not managed causes problems. Rotting waste smells bad and attracts flies and rats that spread diseases. Plastic bags block drains and gutters, which causes flooding. Animals can eat plastic and get sick. Waste also makes the environment look dirty.",
      "Good management keeps places clean and healthy. We put different types of waste into separate bins, collect them regularly and take them to the right place. Pupils can keep the school compound clean by using dustbins and picking up litter.",
    ],
    keyFacts: [
      {
        title: "Solid waste",
        statement:
          "Solid waste is rubbish that is thrown away, such as peels, paper, plastic, tins and glass.",
      },
      {
        title: "Biodegradable",
        statement: "Organic waste rots and goes back into the soil.",
      },
      {
        title: "Hazardous waste",
        statement:
          "Used batteries and old medicines can harm people and animals.",
      },
    ],
    workedExample: {
      problem:
        "Sort these into organic waste and plastic waste: banana peel, water bottle, vegetable leaves, polythene bag.",
      diagram: wasteTypesTable(false),
      steps: [
        "Banana peel and vegetable leaves come from plants.",
        "A water bottle and a polythene bag are made of plastic.",
      ],
      answer:
        "Organic: banana peel, vegetable leaves. Plastic: water bottle, polythene bag.",
    },
    commonMistakes: [
      "Throwing all waste in one bin instead of sorting it",
      "Thinking plastic rots quickly like a banana peel",
      "Burning waste in the open; the smoke is harmful to breathe",
    ],
    realLifeLink:
      "In Nairobi, Mombasa and Kisumu, traders collect and sort plastic bottles and tins from the street. At school, bins for paper, plastic and food waste keep the compound clean.",
    diagrams: [
      img(
        IMG.solidWaste,
        "Different kinds of solid waste such as peels, paper, plastic bottles, tins and glass",
        "Solid waste found at home and school.",
      ),
      wasteTypesTable(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Solid waste",
      statement:
        "Solid waste is rubbish that is not a liquid or a gas, such as peels, paper, plastic, tins and glass.",
    },
    {
      kind: "principle",
      title: "Waste management",
      statement:
        "Sorting, collecting and disposing of waste properly keeps people and the environment healthy.",
    },
  ],
  questions: [
    vq({
      key: "st4-types-1",
      difficulty: "foundation",
      prompt:
        "Which of these waste items rots easily and goes back into the soil?",
      answer: mcq(
        ["Plastic bottle", "Banana peel", "Metal tin", "Glass bottle"],
        1,
      ),
      finalAnswer: "Banana peel",
      steps: [
        s(
          "A banana peel is organic waste",
          "It comes from a plant and rots.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-types-2",
      difficulty: "foundation",
      prompt:
        "What do we call rubbish such as peels, paper, tins and plastic that we throw away?",
      answer: {
        type: "text",
        accepted: [
          "solid waste",
          "waste",
          "rubbish",
          "garbage",
          "solid wastes",
        ],
      },
      finalAnswer: "Solid waste",
      steps: [
        s(
          "Rubbish that is not a liquid or gas is solid waste",
          "Peels, paper, tins and plastic are all solid.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-types-3",
      difficulty: "standard",
      prompt: "Use the table. What type of waste is a broken bottle?",
      diagram: wasteTypesTable(true),
      answer: mcq(
        ["Organic waste", "Paper waste", "Glass waste", "Metal waste"],
        2,
      ),
      finalAnswer: "Glass waste",
      steps: [
        s(
          "Bottles are made of glass",
          "So a broken bottle is glass waste.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-types-4",
      difficulty: "standard",
      prompt:
        "In one week a school collected 12 kg of organic waste, 5 kg of paper, 3 kg of plastic, 2 kg of metal and 1 kg of glass. What is the total mass of waste in kg?",
      diagram: table(
        ["Type of waste", "Mass in kg"],
        [
          ["Organic", "12"],
          ["Paper", "5"],
          ["Plastic", "3"],
          ["Metal", "2"],
          ["Glass", "1"],
        ],
        "Waste collected at a school in one week",
      ),
      answer: { type: "numeric", value: 23 },
      finalAnswer: "23 kg",
      steps: [
        s(
          "Add all the masses: 12 + 5 + 3 + 2 + 1",
          "The total is the sum of all types.",
          "M1",
        ),
        s("Total is 23 kg", "Check the addition.", "A1"),
      ],
    }),
    vq({
      key: "st4-types-5",
      difficulty: "standard",
      prompt:
        "Which of these is hazardous waste that can harm people and animals?",
      answer: mcq(
        ["Banana peel", "Used batteries", "Newspaper", "Egg shells"],
        1,
      ),
      finalAnswer: "Used batteries",
      steps: [
        s(
          "Used batteries contain harmful chemicals",
          "They can poison people, animals and soil.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-types-6",
      difficulty: "advanced",
      prompt:
        "Plastic bags thrown on the ground block drains and cause water to flood the road. Why do plastic bags stay for a very long time?",
      answer: mcq(
        [
          "They are eaten by flies",
          "They do not rot easily like organic waste",
          "They are made of water",
          "They disappear in the sun",
        ],
        1,
      ),
      finalAnswer: "They do not rot easily like organic waste",
      steps: [
        s(
          "Plastic is not organic waste",
          "Bacteria and fungi cannot break it down quickly.",
          "M1",
        ),
        s(
          "It stays in the environment for a long time",
          "So it blocks drains and harms animals.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Reduce, reuse, recycle and compost                              */
/* ------------------------------------------------------------------ */

const threeRsConcept = makeConcept({
  slug: "g4-reduce-reuse-recycle-compost",
  title: "Reduce, reuse, recycle and compost",
  summary: "Use the 3Rs to manage waste and make compost from organic waste.",
  lesson: {
    objectives: [
      "Explain reduce, reuse and recycle with examples",
      "Make compost from organic waste",
      "Say why the 3Rs and composting help the environment",
    ],
    explanation: [
      "The 3Rs help us make less rubbish. Reduce means making less waste, for example by buying only what we need and carrying a cloth bag to the market. Reuse means using an item again, for example using an empty tin as a flower pot or an old jerrycan to store water. Recycle means making old materials into new things, for example melting old plastic to make new buckets or turning old paper into new paper.",
      "Organic waste can be made into compost. Compost is a dark, crumbly material made when plant waste rots. It is used as manure, which feeds the soil so crops grow better. To make compost, we put layers of green waste, like sukuma wiki leaves and vegetable peels, and dry waste, like dry grass, into a pit or heap. We add a little water and soil, cover the heap and turn it. After two to three months the compost is ready.",
      "Never put plastic, glass, tins or batteries in a compost heap. They do not rot, and some can harm the soil. These items should be reused or recycled instead.",
      "The 3Rs save money because we buy less. They keep our surroundings clean and reduce the rubbish going to dumpsites. Compost lets farmers feed their shamba without buying expensive fertiliser.",
    ],
    keyFacts: [
      {
        title: "The 3Rs",
        statement:
          "Reduce means make less waste, reuse means use again, recycle means make into new items.",
      },
      {
        title: "Compost",
        statement: "Compost is made when plant waste rots. It feeds the soil.",
      },
      {
        title: "Do not compost",
        statement: "Plastic, glass, tins and batteries do not rot.",
      },
    ],
    workedExample: {
      problem:
        "Put these steps of making compost in order: cover and turn, dig a pit, add layers of waste, use the compost.",
      diagram: compostFlow(false),
      steps: [
        "First we dig a pit or make a heap.",
        "Next we add layers of waste, then cover and turn the heap.",
        "Last we use the compost on the crops.",
      ],
      answer:
        "Dig a pit, add layers of waste, cover and turn, use the compost.",
    },
    commonMistakes: [
      "Mixing up reuse and recycle; reuse uses the same item again, recycle changes it into something new",
      "Putting plastic and tins in the compost heap",
      "Forgetting to turn the heap so air can get in",
    ],
    realLifeLink:
      "Many Kenyan schools and farms make compost from sukuma wiki leaves, banana peels and dry grass. Old plastic jerrycans are reused to carry water.",
    diagrams: [
      img(
        IMG.solidWaste,
        "Solid waste sorted for reuse, recycling and composting",
        "Sorting waste makes the 3Rs easier.",
      ),
      threeRsTable,
      compostFlow(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Reduce, reuse, recycle",
      statement:
        "Reduce means make less waste, reuse means use again and recycle means make into new items.",
    },
    {
      kind: "definition",
      title: "Compost",
      statement: "Compost is a natural manure made from rotted plant waste.",
    },
  ],
  questions: [
    vq({
      key: "st4-3rs-1",
      difficulty: "foundation",
      prompt: "What does reuse mean?",
      answer: mcq(
        [
          "Use an item again",
          "Throw an item away",
          "Burn an item",
          "Buy a new item",
        ],
        0,
      ),
      finalAnswer: "Use an item again",
      steps: [
        s(
          "Reuse means using something again",
          "For example, using a tin as a flower pot.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-3rs-2",
      difficulty: "foundation",
      prompt:
        "What do we call the dark, crumbly manure made when plant waste rots?",
      answer: {
        type: "text",
        accepted: ["compost", "compost manure", "manure", "organic manure"],
      },
      finalAnswer: "Compost",
      steps: [
        s(
          "Rotted plant waste makes compost",
          "It is used to feed the soil.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-3rs-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to make compost. What is the missing step?",
      diagram: compostFlow(true),
      answer: mcq(
        [
          "Add plastic bags",
          "Burn the heap",
          "Add water and a little soil",
          "Pour in cooking oil",
        ],
        2,
      ),
      finalAnswer: "Add water and a little soil",
      steps: [
        s(
          "The heap needs to be damp and to have tiny living things",
          "Layers of waste come before covering and turning.",
          "M1",
        ),
        s("Add water and a little soil", "This starts the rotting.", "A1"),
      ],
    }),
    vq({
      key: "st4-3rs-4",
      difficulty: "standard",
      prompt: "Which of these is an example of recycling?",
      answer: mcq(
        [
          "Using an empty tin as a flower pot",
          "Old plastic is melted to make new buckets",
          "Buying only what you need",
          "Carrying a cloth bag",
        ],
        1,
      ),
      finalAnswer: "Old plastic is melted to make new buckets",
      steps: [
        s(
          "Recycling makes old materials into new things",
          "The other examples are reuse or reduce.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-3rs-5",
      difficulty: "standard",
      prompt:
        "A family uses 4 polythene bags every week. They decide to carry a cloth bag instead. How many polythene bags do they avoid in 8 weeks?",
      answer: { type: "numeric", value: 32 },
      finalAnswer: "32 bags",
      steps: [
        s(
          "Multiply bags per week by weeks: 4 x 8",
          "Each week they avoid 4 bags.",
          "M1",
        ),
        s("The answer is 32", "This is an example of reducing waste.", "A1"),
      ],
    }),
    vq({
      key: "st4-3rs-6",
      difficulty: "advanced",
      prompt: "Which set of items is suitable for a compost heap?",
      answer: mcq(
        [
          "Plastic bottles, tins and glass",
          "Sukuma wiki stalks, banana peels and dry grass",
          "Batteries, nails and polythene bags",
          "Broken bottles and old shoes",
        ],
        1,
      ),
      finalAnswer: "Sukuma wiki stalks, banana peels and dry grass",
      steps: [
        s(
          "Compost is made from waste that rots",
          "Plant waste rots, but plastic, tins and glass do not.",
          "M1",
        ),
        s(
          "Choose the plant waste set",
          "Stalks, peels and dry grass are suitable.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Sources of water                                                */
/* ------------------------------------------------------------------ */

const sourcesConcept = makeConcept({
  slug: "g4-sources-of-water",
  title: "Sources of water",
  summary:
    "Name natural sources of water and sources made by people, and say how rain refills them.",
  lesson: {
    objectives: [
      "Name natural sources of water",
      "Name sources of water made by people",
      "Explain that rain feeds most water sources",
    ],
    explanation: [
      "We need water for drinking, cooking, washing, farming and animals. Water comes from different sources. Natural sources are those found in nature. They are rain, rivers, streams, lakes such as Lake Victoria, and springs, where water comes out of the ground.",
      "People also make sources of water. A dam is a wall built across a river to store water. A borehole is a deep hole drilled to reach water under the ground. A well is a hole dug to reach underground water. Piped water comes from a water works to taps in homes and schools.",
      "Most water sources are refilled by rain. Rain soaks into the ground and fills boreholes, wells and springs. It also flows into rivers, lakes and dams. The water cycle shows how water moves: it evaporates from the sea and lakes, forms clouds, falls again as rain and flows back to the sea.",
      "Water from rivers, ponds and open wells can have germs. We must boil or treat it before we drink it. Clean, safe water keeps us healthy and prevents diseases like typhoid and cholera.",
    ],
    keyFacts: [
      {
        title: "Natural sources",
        statement: "Rain, rivers, streams, lakes and springs.",
      },
      {
        title: "Made by people",
        statement: "Dams, boreholes, wells and piped water.",
      },
      {
        title: "Safe water",
        statement:
          "Water from rivers and open wells should be boiled or treated before drinking.",
      },
    ],
    workedExample: {
      problem:
        "A village uses a dam, a spring, a borehole and a river. Which of these sources were made by people?",
      diagram: waterSourcesTable,
      steps: [
        "A spring and a river are found in nature.",
        "A dam is built by people. A borehole is drilled by people.",
      ],
      answer: "The dam and the borehole.",
    },
    commonMistakes: [
      "Thinking all water from a river is safe to drink",
      "Forgetting that rain is the main source that refills rivers, lakes and underground water",
      "Calling a dam a natural source; people build dams",
    ],
    realLifeLink:
      "People near Lake Victoria fetch water from the lake, while towns like Nakuru get piped water. Dry areas such as Turkana depend on boreholes.",
    diagrams: [waterSourcesTable, waterCycle],
  },
  principles: [
    {
      kind: "principle",
      title: "Rain refills sources",
      statement: "Rain refills rivers, lakes, dams and underground water.",
    },
    {
      kind: "principle",
      title: "Safe water",
      statement:
        "Water from open sources must be boiled or treated before we drink it.",
    },
  ],
  questions: [
    vq({
      key: "st4-sources-1",
      difficulty: "foundation",
      prompt: "Which of these is a natural source of water?",
      answer: mcq(["Borehole", "River", "Dam", "Water tap"], 1),
      finalAnswer: "River",
      steps: [
        s(
          "A river is found in nature",
          "Boreholes, dams and taps are made by people.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-sources-2",
      difficulty: "foundation",
      prompt:
        "What do we call a place where water comes out of the ground naturally?",
      answer: {
        type: "text",
        accepted: ["spring", "a spring", "springs", "natural spring"],
      },
      finalAnswer: "A spring",
      steps: [
        s(
          "Water coming out of the ground by itself is a spring",
          "It is a natural source.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-sources-3",
      difficulty: "standard",
      prompt:
        "Look at the water cycle. What is the process marked ? when water falls from the clouds onto the land?",
      diagram: waterCycleMissing,
      answer: mcq(
        ["Evaporation", "Precipitation (rain)", "Condensation", "Run-off"],
        1,
      ),
      finalAnswer: "Precipitation (rain)",
      steps: [
        s(
          "The arrow goes from clouds to land",
          "Water falls out of the clouds.",
          "M1",
        ),
        s(
          "Water falling from clouds is rain, or precipitation",
          "So the answer is precipitation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-sources-4",
      difficulty: "standard",
      prompt: "Which of these sources of water is made by people?",
      answer: mcq(["Lake Victoria", "A spring", "Rain", "A borehole"], 3),
      finalAnswer: "A borehole",
      steps: [
        s(
          "People drill a borehole to reach water under the ground",
          "The others are natural sources.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-sources-5",
      difficulty: "standard",
      prompt:
        "The table shows where 50 households in a village get water. How many households do NOT use tap water?",
      diagram: tapHouseholdsTable,
      answer: { type: "numeric", value: 30 },
      finalAnswer: "30 households",
      steps: [
        s(
          "Subtract tap households from all households: 50 - 20",
          "We want those who do not use tap water.",
          "M1",
        ),
        s("The answer is 30", "Check: 15 + 10 + 5 = 30.", "A1"),
      ],
    }),
    vq({
      key: "st4-sources-6",
      difficulty: "advanced",
      prompt: "Why should we boil river water before drinking it?",
      answer: mcq(
        [
          "To make it cold",
          "To kill germs that can cause diseases",
          "To make it taste of salt",
          "To add more water",
        ],
        1,
      ),
      finalAnswer: "To kill germs that can cause diseases",
      steps: [
        s(
          "River water can have germs from animals and waste",
          "Germs cause typhoid and cholera.",
          "M1",
        ),
        s(
          "Boiling kills the germs",
          "So the water becomes safe to drink.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Conserving water                                                */
/* ------------------------------------------------------------------ */

const conserveConcept = makeConcept({
  slug: "g4-conserving-water",
  title: "Conserving water",
  summary:
    "Describe ways of saving water at home and school, including rainwater harvesting.",
  lesson: {
    objectives: [
      "Explain why we must conserve water",
      "List ways of saving water at home and school",
      "Describe how rainwater is harvested",
    ],
    explanation: [
      "To conserve water means to use it carefully and not waste it. Water is needed by people, animals and plants. In many parts of Kenya, such as Kitui and Turkana, water is scarce in the dry season. If we waste it, there will not be enough for everyone.",
      "There are many ways to save water. We can close the tap while brushing our teeth. We can repair leaking taps and pipes, because a dripping tap wastes many litres. We can use a basin to wash instead of running water, and use left-over washing water to water plants. We can plant trees, which help rain soak into the ground, and keep rivers and springs clean.",
      "Rainwater harvesting is collecting and storing rain. Rain falls on a roof and runs into gutters. A pipe takes it to a tank, which has a lid. The water is stored for the dry season and used for washing, cleaning and watering plants. It should be boiled or treated before drinking.",
      "Conserving water also means not making it dirty. We should not throw waste into rivers or wash clothes in them. Clean water sources keep people healthy. Everyone at home and school can help to save water.",
    ],
    keyFacts: [
      {
        title: "Conserve",
        statement:
          "Conserving water means using it carefully and not wasting it.",
      },
      {
        title: "Ways to save",
        statement:
          "Close taps, repair leaks, reuse washing water and harvest rainwater.",
      },
      {
        title: "Rainwater harvesting",
        statement:
          "Rain from the roof is collected by gutters and stored in a tank.",
      },
    ],
    workedExample: {
      problem:
        "A tank holds 1000 litres. A family uses 50 litres from it each day. For how many days will the water last?",
      steps: [
        "The tank holds 1000 litres.",
        "The family uses 50 litres a day.",
        "Divide: 1000 / 50 = 20.",
      ],
      answer: "20 days.",
    },
    commonMistakes: [
      "Leaving the tap running while brushing teeth or washing",
      "Thinking rain tank water is safe to drink without boiling",
      "Ignoring small leaks; a drip adds up to many litres",
    ],
    realLifeLink:
      "Many schools in Kenya put gutters and tanks on their roofs to store rain. Families reuse water from washing vegetables to water the kitchen garden.",
    diagrams: [
      img(
        IMG.waterConservation,
        "Ways of saving water such as rainwater tanks, closing taps and watering plants",
        "Ways of saving water.",
      ),
      rainHarvestFlow(false),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Save water",
      statement:
        "Using water carefully makes sure there is enough for everyone.",
    },
    {
      kind: "definition",
      title: "Rainwater harvesting",
      statement:
        "Rainwater harvesting is collecting and storing rain from roofs.",
    },
  ],
  questions: [
    vq({
      key: "st4-conserve-1",
      difficulty: "foundation",
      prompt: "Which action helps to save water?",
      answer: mcq(
        [
          "Leaving the tap running",
          "Closing the tap while brushing teeth",
          "Washing a car every day",
          "Ignoring a leaking pipe",
        ],
        1,
      ),
      finalAnswer: "Closing the tap while brushing teeth",
      steps: [
        s(
          "Closing the tap stops water running to waste",
          "The other actions waste water.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-conserve-2",
      difficulty: "foundation",
      prompt: "What do we call collecting and storing rain from roofs?",
      answer: {
        type: "text",
        accepted: [
          "rainwater harvesting",
          "harvesting rainwater",
          "rain water harvesting",
          "water harvesting",
          "rainwater harvest",
        ],
      },
      finalAnswer: "Rainwater harvesting",
      steps: [
        s(
          "Collecting and storing rain is rainwater harvesting",
          "Gutters and tanks are used.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-conserve-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows rainwater harvesting. What is the missing step after rain falls on the roof?",
      diagram: rainHarvestFlow(true),
      answer: mcq(
        [
          "Gutters collect the water",
          "The water is poured on the road",
          "The roof is painted",
          "The tank is emptied",
        ],
        0,
      ),
      finalAnswer: "Gutters collect the water",
      steps: [
        s(
          "Rain from the roof must be caught and guided to the pipe",
          "Something has to catch it at the roof's edge.",
          "M1",
        ),
        s(
          "Gutters collect the water",
          "They lead it to the pipe and tank.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-conserve-4",
      difficulty: "standard",
      prompt:
        "A dripping tap wastes 3 litres of water every hour. How many litres does it waste in 8 hours?",
      answer: { type: "numeric", value: 24 },
      finalAnswer: "24 litres",
      steps: [
        s(
          "Multiply litres per hour by hours: 3 x 8",
          "Each hour wastes 3 litres.",
          "M1",
        ),
        s("The answer is 24", "This shows why leaks must be repaired.", "A1"),
      ],
    }),
    vq({
      key: "st4-conserve-5",
      difficulty: "standard",
      prompt:
        "After washing vegetables, a mother has a basin of clean water left. What is a good way to use it to save water?",
      answer: mcq(
        [
          "Pour it down the drain",
          "Use it to water plants in the garden",
          "Throw it into the river",
          "Leave it in the sun",
        ],
        1,
      ),
      finalAnswer: "Use it to water plants in the garden",
      steps: [
        s(
          "Reusing water saves water",
          "Plants can use water that is only a little dirty.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-conserve-6",
      difficulty: "advanced",
      prompt:
        "A school has a rainwater tank holding 2000 litres. The school uses 50 litres from it each day. For how many days will the water last?",
      answer: { type: "numeric", value: 40 },
      finalAnswer: "40 days",
      steps: [
        s(
          "Divide the water in the tank by the daily use: 2000 / 50",
          "Each day uses 50 litres.",
          "M1",
        ),
        s("The answer is 40", "The water lasts 40 days.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const matter4: StrandSeed = {
  slug: "matter",
  title: "Matter",
  subStrands: [
    {
      slug: "properties-of-matter",
      title: "Properties of Matter",
      description:
        "States of matter, changes of state in water, and the shape, volume and flow of solids, liquids and gases.",
      concepts: [statesConcept, propertiesConcept],
    },
    {
      slug: "management-of-solid-waste",
      title: "Management of Solid Waste",
      description:
        "Types of solid waste, the 3Rs (reduce, reuse, recycle) and making compost.",
      concepts: [wasteTypesConcept, threeRsConcept],
    },
    {
      slug: "water-conservation",
      title: "Water Conservation",
      description:
        "Sources of water, ways of saving water and rainwater harvesting.",
      concepts: [sourcesConcept, conserveConcept],
    },
  ],
};
