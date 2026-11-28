import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  flow,
  foodWeb,
  img,
  makeConcept,
  ring,
  s,
  sim,
  table,
  vq,
} from "../_helpers.ts";
import {
  carbonCycle,
  carbonCycleMissing,
  energyFlowNet,
  nitrogenCycle,
  photosynthesisNet,
} from "../cycles.ts";

/* KICD Grade 9 Integrated Science, Strand 2: Living Things and the Environment. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const lampTable = table(
  ["Lamp distance (cm)", "Bubbles per minute"],
  [
    ["10", "48"],
    ["20", "24"],
    ["30", "15"],
    ["40", "11"],
    ["50", "8"],
  ],
  "Pondweed results",
  "Bubbles of gas counted from a piece of pondweed at different distances from a lamp.",
);

const savannaWeb = foodWeb(
  [
    ["grass", "Grass", 0, 0.3, "leaf"],
    ["acacia", "Acacia tree", 0, 0.7, "tree"],
    ["zebra", "Zebra", 1, 0.2, "paw"],
    ["gazelle", "Gazelle", 1, 0.5, "paw"],
    ["giraffe", "Giraffe", 1, 0.8, "paw"],
    ["lion", "Lion", 2, 0.2, "cat"],
    ["vulture", "Vulture", 2, 0.5, "bird"],
    ["cheetah", "Cheetah", 2, 0.8, "cat"],
  ],
  [
    "grass>zebra",
    "grass>gazelle",
    "acacia>gazelle",
    "acacia>giraffe",
    "zebra>lion",
    "gazelle>lion",
    "giraffe>lion",
    "gazelle>cheetah",
    "zebra>vulture",
    "gazelle>vulture",
  ],
  "A food web in the Maasai Mara savanna. Arrows point from the food to the feeder.",
);

const lakeWeb = foodWeb(
  [
    ["algae", "Algae", 0, 0.3, "leaf"],
    ["plants", "Water plants", 0, 0.7, "sprout"],
    ["tilapia", "Tilapia", 1, 0.5, "fish"],
    ["perch", "Nile perch", 2, 0.5, "fish"],
    ["eagle", "Fish eagle", 3, 0.25, "bird"],
    ["human", "Human", 3, 0.75, "human"],
  ],
  [
    "algae>tilapia",
    "plants>tilapia",
    "tilapia>perch",
    "tilapia>eagle",
    "perch>eagle",
    "tilapia>human",
    "perch>human",
  ],
  "A food web in Lake Victoria.",
);

const farmWeb = foodWeb(
  [
    ["maize", "Maize", 0, 0.5, "wheat"],
    ["grasshopper", "Grasshopper", 1, 0.25, "bug"],
    ["rat", "Rat", 1, 0.85, "rat"],
    ["frog", "Frog", 2, 0.15, "paw"],
    ["snake", "Snake", 2, 0.55, "worm"],
    ["hawk", "Hawk", 3, 0.35, "bird"],
  ],
  [
    "maize>grasshopper",
    "maize>rat",
    "grasshopper>frog",
    "rat>snake",
    "frog>snake",
    "snake>hawk",
    "rat>hawk",
  ],
  "A food web on a maize farm.",
);

const variegatedTable = table(
  ["Part of leaf", "Colour before test", "Colour after iodine test"],
  [
    ["Green part", "Green", "Blue-black"],
    ["White part", "White (no chlorophyll)", "?"],
  ],
  "Variegated leaf test",
  "A variegated leaf was kept in sunlight, boiled, softened in hot ethanol and then covered with iodine solution.",
);

const coveredLeafTable = table(
  ["Leaf", "Treatment", "Result with iodine"],
  [
    ["A", "Left in sunlight", "Blue-black"],
    ["B", "Covered with black paper", "?"],
  ],
  "Light experiment",
  "Two leaves from the same destarched plant were tested after one day.",
);

const equationTable = table(
  ["Carbon dioxide", "Water", "Glucose", "Oxygen"],
  [["6", "6", "1", "?"]],
  "Molecules in the balanced equation",
  "Number of molecules in the balanced equation for photosynthesis.",
);

const limitingTable = table(
  ["Light intensity", "Rate with low CO2", "Rate with high CO2"],
  [
    ["Low", "10", "10"],
    ["Medium", "20", "30"],
    ["High", "20", "50"],
  ],
  "Rate of photosynthesis (arbitrary units)",
);

const teethFunctionTable = table(
  ["Tooth", "Function"],
  [
    ["Incisor", "Cutting and biting"],
    ["Canine", "?"],
    ["Premolar", "Crushing and grinding"],
    ["Molar", "Grinding food"],
  ],
  "Types of teeth",
);

const humanTeethTable = table(
  ["Tooth type", "Upper jaw (one side)", "Lower jaw (one side)"],
  [
    ["Incisors", "2", "2"],
    ["Canines", "1", "1"],
    ["Premolars", "2", "2"],
    ["Molars", "3", "3"],
  ],
  "Adult human teeth on one side of the mouth",
);

const dentitionTable = table(
  ["Feature", "Animal P", "Animal Q"],
  [
    ["Incisors", "Sharp, chisel-shaped", "Small, sharp"],
    ["Canines", "Small or absent", "Long and pointed"],
    ["Molars and premolars", "Broad, flat and ridged", "Sharp, cutting edges"],
  ],
  "Teeth of two mammals",
);

const dogTeethTable = table(
  ["Tooth type", "Upper jaw (one side)", "Lower jaw (one side)"],
  [
    ["Incisors", "3", "3"],
    ["Canines", "1", "1"],
    ["Premolars", "4", "4"],
    ["Molars", "2", "3"],
  ],
  "Teeth of an adult dog on one side of the mouth",
);

const enzymeTable = table(
  ["Enzyme", "Where it acts", "Food digested", "Product"],
  [
    ["Salivary amylase", "Mouth", "Starch", "Maltose"],
    ["Pepsin", "Stomach", "Protein", "Peptides"],
    ["Lipase", "Small intestine", "?", "Fatty acids and glycerol"],
  ],
  "Digestive enzymes",
);

const phTable = table(
  ["Part of the gut", "Approximate pH", "Enzyme working there"],
  [
    ["Mouth", "7 (neutral)", "Salivary amylase"],
    ["Stomach", "2 (very acidic)", "?"],
    ["Small intestine", "8 (slightly alkaline)", "Lipase and others"],
  ],
  "pH in the gut",
);

const flowerPartsTable = table(
  ["Part", "Function"],
  [
    ["Anther", "Makes pollen grains"],
    ["Stigma", "Catches pollen grains"],
    ["Ovary", "?"],
    ["Petals", "Attract insects"],
  ],
  "Parts of a flower",
);

const pollinationTable = table(
  ["Feature", "Insect-pollinated flower", "Wind-pollinated flower"],
  [
    ["Petals", "Large and brightly coloured", "Small, green or absent"],
    [
      "Pollen",
      "Sticky or spiny, small amount",
      "Light, smooth, very plentiful",
    ],
    [
      "Stigma",
      "Small and sticky, inside the flower",
      "Large and feathery, hanging outside",
    ],
    ["Anthers", "Inside the flower", "Hang outside on long filaments"],
  ],
  "Insect and wind pollination",
);

const afterFertilisationTable = table(
  ["Before fertilisation", "After fertilisation"],
  [
    ["Ovule", "?"],
    ["Ovary", "Fruit"],
    ["Fertilised egg cell", "Embryo in the seed"],
  ],
  "Changes after fertilisation",
);

const dispersalTable = table(
  ["Plant", "Feature of the fruit or seed", "Method of dispersal"],
  [
    ["Bidens (blackjack)", "Hooked barbs on the fruit", "?"],
    ["Jacaranda", "Thin, papery wing on the seed", "Wind"],
    ["Coconut", "Light, fibrous, waterproof husk", "Water"],
    ["Mango", "Sweet, fleshy fruit", "Animals eat the fruit and drop the seed"],
    ["Bean", "Dry pod that twists and splits", "Explosive"],
  ],
  "Seed and fruit dispersal",
);

const relationshipTable = table(
  ["Relationship", "Organism A", "Organism B"],
  [
    ["Predation", "Benefits (feeds)", "Harmed (eaten)"],
    ["Parasitism", "Benefits (feeds)", "Harmed"],
    ["Mutualism", "Benefits", "Benefits"],
    ["Commensalism", "Benefits", "?"],
  ],
  "Feeding relationships",
);

const energyTable = table(
  ["Trophic level", "Organism", "Energy (kJ)"],
  [
    ["1", "Grass", "10000"],
    ["2", "Zebra", "1000"],
    ["3", "Lion", "?"],
  ],
  "Energy in a savanna food chain",
);

const farmEnergyTable = table(
  ["Trophic level", "Organism", "Energy (kJ)"],
  [
    ["1", "Maize", "50000"],
    ["2", "Rat", "?"],
    ["3", "Snake", "?"],
    ["4", "Hawk", "?"],
  ],
  "Energy in a farm food chain",
);

const pyramidTable = table(
  ["Level", "Organism", "Number in the area"],
  [
    ["Producer", "Grass plants", "2000"],
    ["Primary consumer", "Zebra", "100"],
    ["Secondary consumer", "Lion", "5"],
  ],
  "Pyramid of numbers",
);

/* ------------------------------------------------------------------ */
/* Process flow charts (no dollar signs: diagrams are plain text)     */
/* ------------------------------------------------------------------ */

const photosynthesisFlow = flow(
  "How photosynthesis happens in a leaf",
  [
    [
      "Light absorbed",
      "Chlorophyll in the chloroplasts of palisade cells absorbs light energy from the Sun. This energy drives all the later reactions.",
    ],
    [
      "Water split",
      "Water taken up by the roots and carried to the leaf in the xylem is split using the light energy. Oxygen is released as a by-product.",
    ],
    [
      "Carbon dioxide enters",
      "Carbon dioxide from the air diffuses in through the stomata and into the leaf cells, because its concentration is lower inside the leaf.",
    ],
    [
      "Glucose made",
      "Carbon dioxide combines with the products of the split water to make glucose: 6CO2 + 6H2O gives C6H12O6 + 6O2.",
    ],
    [
      "Glucose used or stored",
      "Glucose is used in respiration, changed to starch for storage, to cellulose for cell walls, or to sucrose that is carried in the phloem to other parts.",
    ],
    [
      "Oxygen leaves",
      "Excess oxygen diffuses out through the stomata into the air, where animals can breathe it.",
    ],
  ],
  { caption: "Stages of photosynthesis in a green leaf." },
);

const starchTestFlow = flow(
  "Testing a leaf for starch",
  [
    [
      "Boil in water",
      "Dip the leaf in boiling water for about a minute. This kills the cells and stops chemical reactions, and it softens the leaf so ethanol and iodine can enter.",
    ],
    [
      "Boil in ethanol",
      "Put the leaf in a test tube of ethanol and stand it in a hot water bath, with the flame switched off, because ethanol is flammable. Ethanol dissolves out the chlorophyll, so the leaf turns pale.",
    ],
    [
      "Rinse in warm water",
      "Dip the brittle leaf in warm water to soften it and to wash off the ethanol.",
    ],
    [
      "Spread on a white tile",
      "Lay the leaf flat on a white tile so any colour change is easy to see.",
    ],
    [
      "Add iodine solution",
      "Cover the leaf with brown iodine solution. Iodine reacts only with starch.",
    ],
    [
      "Observe the colour",
      "Blue-black means starch is present, so photosynthesis took place. Yellow-brown means there is no starch.",
    ],
  ],
  { caption: "Steps of the starch test." },
);

const destarchFlow = flow(
  "Preparing and running a light experiment",
  [
    [
      "Destarch the plant",
      "Keep the potted plant in a dark cupboard for 48 hours. With no light it cannot photosynthesise, so it uses up the starch already stored in its leaves.",
    ],
    [
      "Test one leaf",
      "Test one leaf for starch to confirm that it contains no starch and stays yellow-brown. This shows the plant is truly destarched.",
    ],
    [
      "Change one factor",
      "Cover part of a leaf with black paper, or use a variegated leaf. Only one factor, such as light or chlorophyll, is different.",
    ],
    [
      "Leave in bright light",
      "Place the plant in sunlight for several hours so that the uncovered green parts can make starch.",
    ],
    [
      "Test the leaf",
      "Remove the leaf and carry out the starch test. Compare the covered and uncovered parts to draw a conclusion.",
    ],
  ],
  { caption: "Why a plant is destarched first." },
);

const pondweedFlow = flow(
  "Pondweed experiment method",
  [
    [
      "Set up pondweed",
      "Place a piece of pondweed upside down in a beaker of water with a little sodium hydrogencarbonate added. The sodium hydrogencarbonate supplies carbon dioxide, so it is not limiting.",
    ],
    [
      "Place lamp at 10 cm",
      "Put a lamp at a measured distance from the beaker. A cooler lamp or a water screen stops heat from changing the temperature.",
    ],
    [
      "Wait for 2 minutes",
      "Leave the plant to adjust to the new light level so that the bubbles you count come from this light intensity.",
    ],
    [
      "Count bubbles for 1 minute",
      "Count the oxygen bubbles released from the cut end of the stem in one minute. This number shows the rate of photosynthesis.",
    ],
    [
      "Repeat at new distances",
      "Move the lamp to 20, 30, 40 and 50 cm, wait and count again. Keep the temperature and carbon dioxide the same.",
    ],
    [
      "Plot the results",
      "Compare the counts. Closer lamps give more light and more bubbles, until another factor becomes limiting.",
    ],
  ],
  { caption: "Method for measuring the rate of photosynthesis." },
);

const pondweedMissingFlow = flow(
  "Pondweed experiment method",
  [
    [
      "Set up pondweed",
      "Place pondweed in water with sodium hydrogencarbonate added to supply carbon dioxide.",
    ],
    [
      "Place lamp at 10 cm",
      "Put a lamp at a measured distance from the beaker.",
    ],
    ["Wait for 2 minutes", "Leave the plant to adjust to the light."],
    ["?"],
    [
      "Repeat at new distances",
      "Move the lamp to 20, 30, 40 and 50 cm and repeat.",
    ],
  ],
  { caption: "One step in the method is missing." },
);

const starchMissingFlow = flow(
  "Testing a leaf for starch",
  [
    [
      "Boil in water",
      "The leaf is dipped in boiling water to kill it and soften it.",
    ],
    ["?"],
    [
      "Rinse in warm water",
      "The brittle leaf is softened and the ethanol washed off.",
    ],
    ["Add iodine solution", "Iodine is added to the leaf on a white tile."],
    ["Observe the colour", "Blue-black shows that starch is present."],
  ],
  { caption: "One step in the starch test is missing." },
);

const holozoicFlow = flow(
  "Stages of holozoic nutrition",
  [
    [
      "Ingestion",
      "Food is taken into the body through the mouth, where teeth cut and grind it into smaller pieces.",
    ],
    [
      "Digestion",
      "Enzymes break large insoluble food molecules into small soluble ones that can pass through the gut wall.",
    ],
    [
      "Absorption",
      "Soluble food molecules such as glucose and amino acids pass through the wall of the small intestine into the blood.",
    ],
    [
      "Assimilation",
      "Cells take up the absorbed food and use it for energy, growth and repair.",
    ],
    [
      "Egestion",
      "Undigested food, such as fibre, leaves the body through the anus as faeces.",
    ],
  ],
  { caption: "Holozoic nutrition in humans." },
);

const toothDecayFlow = flow(
  "How tooth decay happens",
  [
    [
      "Sugary food eaten",
      "Sugar from sweets and soft drinks remains on and between the teeth after eating.",
    ],
    [
      "Bacteria feed on sugar",
      "Bacteria in the sticky layer of plaque on the teeth feed on the sugar.",
    ],
    ["Acid produced", "The bacteria make acid as a waste product."],
    [
      "Enamel dissolves",
      "The acid dissolves the hard enamel, making a hole called a cavity.",
    ],
    [
      "Pain and infection",
      "If the decay reaches the pulp inside the tooth, the nerves hurt and the tooth may become infected.",
    ],
  ],
  { caption: "Brushing and less sugar break this chain at the start." },
);

const toothDecayMissingFlow = flow("How tooth decay happens", [
  ["Sugary food eaten", "Sugar remains on and between the teeth."],
  ["Bacteria feed on sugar", "Bacteria in plaque feed on the sugar."],
  ["Acid produced", "The bacteria make acid as a waste product."],
  ["?"],
  ["Pain and infection", "The decay reaches the pulp and the nerves hurt."],
]);

const gutFlow = flow(
  "Food moving through the alimentary canal",
  [
    [
      "Mouth",
      "Teeth chew the food into small pieces and the tongue mixes it with saliva. Salivary amylase begins to change starch to maltose.",
    ],
    [
      "Oesophagus",
      "The food is rolled into a ball called a bolus. Waves of muscle contraction called peristalsis push it down to the stomach.",
    ],
    [
      "Stomach",
      "Muscles churn the food. Hydrochloric acid kills bacteria and gives the right pH for pepsin, which starts to digest protein.",
    ],
    [
      "Duodenum",
      "Bile from the liver emulsifies fats, and pancreatic juice and intestinal enzymes digest starch, proteins and fats. Bile also neutralises the acid from the stomach.",
    ],
    [
      "Ileum",
      "Digestion is completed. The villi, with thin walls and many capillaries, absorb glucose, amino acids, fatty acids and glycerol.",
    ],
    [
      "Colon",
      "The large intestine absorbs most of the remaining water, leaving semi-solid waste.",
    ],
    [
      "Rectum and anus",
      "Faeces are stored in the rectum and removed through the anus by egestion.",
    ],
  ],
  { caption: "The path of food and what happens at each stage." },
);

const gutMissingFlow = flow(
  "Food moving through the alimentary canal",
  [
    ["Mouth", "Chewing and salivary amylase begin the digestion of starch."],
    ["Oesophagus", "Peristalsis pushes the food bolus to the stomach."],
    ["Stomach", "Acid and pepsin start to digest protein."],
    ["?"],
    [
      "Ileum",
      "Digestion is completed and digested food is absorbed through the villi.",
    ],
    ["Colon", "Water is absorbed from the remaining waste."],
  ],
  { caption: "Bile and pancreatic juice enter the gut at the missing step." },
);

const pollinationFlow = flow(
  "From pollination to seed",
  [
    [
      "Pollen reaches stigma",
      "Pollination: insects or wind carry pollen from an anther to the stigma of a flower of the same species. The stigma is sticky or feathery to catch it.",
    ],
    [
      "Pollen tube grows",
      "The pollen grain grows a pollen tube down through the style towards the ovary. It is guided by chemicals from the ovule.",
    ],
    [
      "Tube enters ovule",
      "The tip of the pollen tube enters the ovule through a tiny hole called the micropyle.",
    ],
    [
      "Nuclei fuse",
      "The male nucleus travels down the tube and fuses with the nucleus of the egg cell. This is fertilisation.",
    ],
    [
      "Zygote forms",
      "The fertilised egg cell is called a zygote. It divides by mitosis to become the embryo.",
    ],
    [
      "Fruit and seed form",
      "The ovule becomes the seed holding the embryo, the ovary becomes the fruit, and the petals and stamens wither.",
    ],
  ],
  { caption: "Pollination, fertilisation and seed formation." },
);

const pollinationMissingFlow = flow("From pollination to seed", [
  [
    "Pollen reaches stigma",
    "Insects or wind carry pollen from an anther to the stigma.",
  ],
  ["?"],
  [
    "Tube enters ovule",
    "The tip of the pollen tube enters the ovule through the micropyle.",
  ],
  ["Nuclei fuse", "The male nucleus fuses with the nucleus of the egg cell."],
  ["Zygote forms", "The fertilised egg cell becomes an embryo inside a seed."],
]);

const germinationFlow = flow(
  "Germination of a bean seed",
  [
    [
      "Seed absorbs water",
      "The dry seed takes in water through the micropyle and the seed coat. The seed swells and the coat splits.",
    ],
    [
      "Enzymes activate",
      "Water activates enzymes in the seed. Warmth and oxygen are also needed for respiration.",
    ],
    [
      "Stored food digested",
      "Enzymes digest the stored starch and protein in the cotyledons into soluble sugars and amino acids.",
    ],
    [
      "Radicle emerges",
      "The radicle, the young root, grows out first and grows down in response to gravity. It anchors the seed and absorbs water.",
    ],
    [
      "Plumule grows up",
      "The plumule, the young shoot, grows upward towards light and forms the first green leaves.",
    ],
    [
      "Seedling photosynthesises",
      "When the leaves are open and green, the seedling makes its own food and no longer depends on the stored food.",
    ],
  ],
  {
    caption:
      "Seeds need water, oxygen and warmth to germinate. Light is not needed.",
  },
);

const germinationMissingFlow = flow("Germination of a bean seed", [
  ["Seed absorbs water", "Water enters and the seed swells."],
  ["Enzymes activate", "Water activates enzymes in the seed."],
  [
    "Stored food digested",
    "Stored food in the cotyledons is changed to soluble sugars.",
  ],
  ["?"],
  ["Plumule grows up", "The young shoot grows towards light."],
]);

const energyMissingFlow = flow(
  "A farm food chain",
  [
    ["Maize", undefined, "wheat"],
    ["Grasshopper", undefined, "bug"],
    ["?"],
    ["Snake", undefined, "worm"],
    ["Hawk", undefined, "bird"],
  ],
  {
    caption:
      "Arrows go from the food to the feeder. Which organism is missing? Check the farm food web.",
  },
);

const decompositionFlow = ring(
  "Decomposition and recycling of nutrients",
  [
    [
      "Organisms die",
      "Plants and animals die and drop leaves, dung and bodies onto the soil. Their bodies hold carbon, nitrogen and other nutrients.",
      "skull",
    ],
    [
      "Decomposers feed",
      "Bacteria and fungi feed on the dead matter by releasing enzymes that digest it outside their bodies. Warmth, moisture and oxygen speed this up.",
      "bacteria",
    ],
    [
      "Nutrients released",
      "Decomposers release mineral salts such as nitrates into the soil. They respire and release carbon dioxide into the air.",
      "layers",
    ],
    [
      "Plants absorb nutrients",
      "Plant roots absorb mineral salts from the soil, and leaves take in carbon dioxide for photosynthesis.",
      "sprout",
    ],
    [
      "Animals eat plants",
      "Animals get nutrients by feeding on plants. When these organisms die, the cycle begins again.",
      "rabbit",
    ],
  ],
  {
    centre: "Nutrients recycled",
    caption: "Decomposers return nutrients to the soil.",
  },
);

/* ------------------------------------------------------------------ */
/* 1. Photosynthesis                                                  */
/* ------------------------------------------------------------------ */

const photosynthesis = makeConcept({
  slug: "photosynthesis",
  title: "Photosynthesis: the process",
  summary:
    "Understand how green plants make glucose from carbon dioxide and water using light, and how to test a leaf for starch.",
  lesson: {
    objectives: [
      "State the raw materials, conditions and products of photosynthesis",
      "Write the word and balanced equations for photosynthesis",
      "Describe how to test a leaf for starch and explain destarching and the variegated leaf experiment",
    ],
    explanation: [
      "Green plants make their own food by photosynthesis. They take in carbon dioxide from the air through the stomata and water from the soil through the roots. Using light energy trapped by chlorophyll, the green pigment in chloroplasts, they make glucose and release oxygen.",
      "Word equation: carbon dioxide + water, in light and chlorophyll, gives glucose + oxygen. Balanced equation: $6\\text{CO}_2+6\\text{H}_2\\text{O}\\rightarrow\\text{C}_6\\text{H}_{12}\\text{O}_6+6\\text{O}_2$. Glucose is turned into starch for storage, into cellulose for cell walls and into sugar carried to other parts of the plant.",
      "Leaves are adapted for photosynthesis. They are broad and thin so that light reaches all cells and gases move a short distance. The palisade cells near the top hold many chloroplasts. Stomata let carbon dioxide in, and veins bring water and carry sugars away.",
      "To test a leaf for starch, dip it in boiling water to kill it, boil it in ethanol (away from flames) to remove chlorophyll, rinse in warm water to soften it, then add iodine solution. Starch turns iodine from brown to blue-black. Before an experiment a plant is destarched by keeping it in the dark for 48 hours so that any starch already present is used up. A variegated leaf has green and white parts: only the green part, which has chlorophyll, turns blue-black, so chlorophyll is needed. A leaf covered with black paper does not make starch, so light is needed.",
    ],
    keyFacts: [
      {
        title: "Equation",
        statement:
          "$6\\text{CO}_2+6\\text{H}_2\\text{O}\\rightarrow\\text{C}_6\\text{H}_{12}\\text{O}_6+6\\text{O}_2$ (needs light and chlorophyll).",
      },
      {
        title: "Starch test",
        statement:
          "Iodine solution turns blue-black when starch is present and stays yellow-brown when it is not.",
      },
      {
        title: "Needs",
        statement:
          "Photosynthesis needs light, chlorophyll, carbon dioxide and water.",
      },
    ],
    workedExample: {
      problem:
        "A variegated leaf from a destarched plant was placed in sunlight for a day and tested for starch. The green parts turned blue-black. What colour do the white parts stay, and what does this show?",
      diagram: variegatedTable,
      steps: [
        "The white part has no chlorophyll, so it cannot trap light energy.",
        "No photosynthesis happens there, so no starch is made.",
        "With no starch, iodine stays yellow-brown.",
        "This shows that chlorophyll is needed for photosynthesis.",
      ],
      answer: "Yellow-brown; chlorophyll is needed for photosynthesis.",
    },
    commonMistakes: [
      "Saying plants take in oxygen for photosynthesis; they take in carbon dioxide and give out oxygen",
      "Saying iodine turns black with glucose; it is starch that gives the blue-black colour",
      "Heating ethanol over a naked flame instead of in a hot water bath",
    ],
    realLifeLink:
      "Maize, wheat and tea in Kenyan farms grow because their leaves photosynthesise. Forests such as the Aberdares also release the oxygen we breathe.",
    diagrams: [
      sim(
        { kind: "photosynthesis", lampDistance: 30 },
        { caption: "Move the lamp and count the bubbles." },
      ),
      photosynthesisNet,
      variegatedTable,
      photosynthesisFlow,
      starchTestFlow,
      destarchFlow,
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Photosynthesis",
      statement:
        "Carbon dioxide + water gives glucose + oxygen, using light energy trapped by chlorophyll.",
    },
    {
      kind: "principle",
      title: "Starch test",
      statement:
        "Iodine solution turns blue-black with starch, showing photosynthesis has taken place.",
    },
  ],
  questions: [
    vq({
      key: "sci9-photo-1",
      difficulty: "foundation",
      prompt: "Which two substances are the raw materials for photosynthesis?",
      answer: mcq(
        [
          "Carbon dioxide and water",
          "Oxygen and glucose",
          "Oxygen and water",
          "Glucose and carbon dioxide",
        ],
        0,
      ),
      finalAnswer: "Carbon dioxide and water",
      steps: [
        s(
          "Carbon dioxide and water",
          "These are taken in and changed to glucose and oxygen.",
          "B1",
        ),
      ],
      notes: ["Oxygen and glucose are the products, not the raw materials."],
    }),
    vq({
      key: "sci9-photo-2",
      difficulty: "foundation",
      prompt:
        "Name the green pigment in leaves that traps light energy for photosynthesis.",
      answer: {
        type: "text",
        accepted: ["chlorophyll", "chlorophyl", "chorophyll"],
      },
      finalAnswer: "Chlorophyll",
      steps: [
        s(
          "Chlorophyll",
          "It is found in the chloroplasts and absorbs light.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-photo-3",
      difficulty: "standard",
      prompt:
        "A student sets up the experiment shown. Bubbles of gas rise from the pondweed in the light. Which gas is in the bubbles?",
      diagram: sim(
        { kind: "photosynthesis", lampDistance: 20, hideResult: true },
        { interactive: false },
      ),
      answer: mcq(["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 0),
      finalAnswer: "Oxygen",
      steps: [
        s(
          "Oxygen",
          "Oxygen is a product of photosynthesis and is released as bubbles by water plants.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-photo-4",
      difficulty: "standard",
      prompt:
        "Use the table. What colour does the white part of the variegated leaf turn when iodine is added?",
      diagram: variegatedTable,
      answer: mcq(["Blue-black", "Yellow-brown", "Green", "Colourless"], 1),
      finalAnswer: "Yellow-brown (no starch)",
      steps: [
        s("White part has no chlorophyll", "It cannot photosynthesise.", "M1"),
        s(
          "No starch, so iodine stays yellow-brown",
          "Only starch turns iodine blue-black.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-photo-5",
      difficulty: "standard",
      prompt:
        "Leaf B was covered with black paper and did not turn blue-black. Which factor does this experiment show is needed for photosynthesis?",
      diagram: coveredLeafTable,
      answer: mcq(["Carbon dioxide", "Light", "Water", "Oxygen"], 1),
      finalAnswer: "Light",
      steps: [
        s(
          "Leaf A (light) has starch but leaf B (covered) has none",
          "The only difference is light.",
          "M1",
        ),
        s("Light is needed for photosynthesis", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-photo-6",
      difficulty: "advanced",
      prompt:
        "Use the balanced equation for photosynthesis, $6\\text{CO}_2+6\\text{H}_2\\text{O}\\rightarrow\\text{C}_6\\text{H}_{12}\\text{O}_6+6\\text{O}_2$. How many molecules of oxygen are made when 1 molecule of glucose is made?",
      diagram: equationTable,
      answer: { type: "numeric", value: 6 },
      finalAnswer: "6",
      steps: [
        s(
          "Count atoms of oxygen on each side: they must balance",
          "Balanced equation.",
          "M1",
        ),
        s(
          "The coefficient of $\\text{O}_2$ is $6$",
          "Read from the equation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-photo-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows the steps of the starch test. One step is missing. Which step belongs in the gap?",
      diagram: starchMissingFlow,
      answer: mcq(
        [
          "Add iodine solution",
          "Boil the leaf in ethanol in a hot water bath",
          "Place the leaf in the dark for 48 hours",
          "Cover the leaf with black paper",
        ],
        1,
      ),
      finalAnswer: "Boil the leaf in ethanol in a hot water bath",
      steps: [
        s(
          "Chlorophyll must be removed before iodine is added",
          "Green colour would hide the blue-black colour.",
          "M1",
        ),
        s(
          "Ethanol in a hot water bath dissolves the chlorophyll safely",
          "Ethanol is flammable, so no naked flame.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Factors affecting photosynthesis                                */
/* ------------------------------------------------------------------ */

const factors = makeConcept({
  slug: "factors-affecting-photosynthesis",
  title: "Factors affecting photosynthesis",
  summary:
    "Investigate how light intensity, carbon dioxide and temperature change the rate of photosynthesis using the pondweed experiment.",
  lesson: {
    objectives: [
      "Describe how light, carbon dioxide and temperature affect the rate of photosynthesis",
      "Read results tables from the pondweed experiment",
      "Explain a limiting factor in simple terms",
    ],
    explanation: [
      "The rate of photosynthesis is how fast a plant makes glucose. We can measure it with pondweed in water under a lamp: the number of oxygen bubbles released each minute shows the rate.",
      "Light intensity: when the lamp is moved closer, light is brighter and more bubbles appear. When it is moved farther away, fewer bubbles appear. Carbon dioxide: adding a little sodium hydrogencarbonate to the water gives more carbon dioxide and increases the rate. Temperature: the rate rises as it gets warmer because enzymes work faster, but above about 40 degrees Celsius the enzymes are damaged and the rate drops quickly.",
      "A limiting factor is the factor in shortest supply, which stops the rate from rising even if the others are plentiful. On a dull day light is limiting. In a closed greenhouse carbon dioxide can run low. In a cold night temperature is limiting.",
      "Farmers in Kenya use greenhouses for tomatoes and roses to control light, warmth and carbon dioxide, so the plants photosynthesise faster and grow more.",
    ],
    keyFacts: [
      {
        title: "Closer lamp",
        statement:
          "More light gives more bubbles per minute, until another factor becomes limiting.",
      },
      {
        title: "Temperature",
        statement:
          "The rate rises with warmth up to about 40 degrees Celsius, then falls as enzymes are damaged.",
      },
      {
        title: "Limiting factor",
        statement:
          "The factor in shortest supply sets the rate of photosynthesis.",
      },
    ],
    workedExample: {
      problem:
        "Use the table. How many more bubbles per minute are made at 10 cm than at 30 cm?",
      diagram: lampTable,
      steps: [
        "At 10 cm there are 48 bubbles per minute.",
        "At 30 cm there are 15 bubbles per minute.",
        "$48-15=33$",
      ],
      answer: "33 more bubbles per minute",
    },
    commonMistakes: [
      "Saying that more distance gives more light",
      "Thinking a hotter temperature always gives a higher rate",
      "Forgetting that the limiting factor is the one in shortest supply, not the one in greatest supply",
    ],
    realLifeLink:
      "Greenhouse growers in Naivasha adjust light and warmth for flowers and vegetables so that photosynthesis is not held back by a limiting factor.",
    diagrams: [
      sim(
        { kind: "photosynthesis", lampDistance: 30 },
        { caption: "Move the lamp and count the bubbles." },
      ),
      lampTable,
      pondweedFlow,
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Light intensity",
      statement:
        "A closer lamp gives more light and a faster rate of photosynthesis.",
    },
    {
      kind: "definition",
      title: "Limiting factor",
      statement:
        "The factor in shortest supply that stops the rate of a process from increasing.",
    },
  ],
  questions: [
    vq({
      key: "sci9-factor-1",
      difficulty: "foundation",
      prompt:
        "Use the table. At which lamp distance is the rate of photosynthesis highest?",
      diagram: lampTable,
      answer: mcq(["10 cm", "20 cm", "30 cm", "50 cm"], 0),
      finalAnswer: "10 cm",
      steps: [
        s(
          "The most bubbles (48) are at 10 cm",
          "More bubbles means a faster rate.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-factor-2",
      difficulty: "foundation",
      prompt:
        "The lamp is now 20 cm from the pondweed. The lamp is moved to 10 cm. What happens to the number of bubbles per minute?",
      diagram: sim(
        { kind: "photosynthesis", lampDistance: 20, hideResult: true },
        { interactive: false },
      ),
      answer: mcq(
        ["It increases", "It decreases", "It stays the same", "It stops"],
        0,
      ),
      finalAnswer: "It increases",
      steps: [
        s("A closer lamp gives brighter light", "Light intensity rises.", "M1"),
        s("Rate rises, so more bubbles", "Photosynthesis is faster.", "A1"),
      ],
    }),
    vq({
      key: "sci9-factor-3",
      difficulty: "standard",
      prompt:
        "Use the table. How many more bubbles per minute are made at 10 cm than at 30 cm?",
      diagram: lampTable,
      answer: { type: "numeric", value: 33 },
      finalAnswer: "33",
      steps: [
        s("48 and 15 read from the table", "10 cm and 30 cm rows.", "B1"),
        s("$48-15=33$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "sci9-factor-4",
      difficulty: "standard",
      prompt:
        "Use the table. How many bubbles would be counted in 5 minutes with the lamp at 20 cm?",
      diagram: lampTable,
      answer: { type: "numeric", value: 120 },
      finalAnswer: "120",
      steps: [
        s("24 bubbles per minute at 20 cm", "Read from the table.", "B1"),
        s("$24\\times5=120$", "Multiply by time.", "A1"),
      ],
    }),
    vq({
      key: "sci9-factor-5",
      difficulty: "advanced",
      prompt:
        "Use the table. At high light intensity with low carbon dioxide, the rate stays at 20, but with high carbon dioxide it rises to 50. What is the limiting factor at high light intensity with low carbon dioxide?",
      diagram: limitingTable,
      answer: mcq(
        ["Light intensity", "Carbon dioxide", "Chlorophyll", "Oxygen"],
        1,
      ),
      finalAnswer: "Carbon dioxide",
      steps: [
        s(
          "Rate stops rising from medium to high light (20 and 20)",
          "Light is no longer the problem.",
          "M1",
        ),
        s(
          "Adding carbon dioxide raises the rate to 50",
          "Carbon dioxide is in shortest supply.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-factor-6",
      difficulty: "advanced",
      prompt:
        "A greenhouse is heated to 55 degrees Celsius. The rate of photosynthesis falls. What is the best explanation?",
      answer: mcq(
        [
          "The enzymes are damaged by the high temperature",
          "There is too much light",
          "The plants have too much oxygen",
          "Chlorophyll turns into starch",
        ],
        0,
      ),
      finalAnswer: "The enzymes are damaged by the high temperature",
      steps: [
        s("Photosynthesis uses enzymes", "Enzymes are proteins.", "B1"),
        s(
          "They are damaged above about 40 degrees Celsius",
          "The rate drops.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-factor-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows a method for the pondweed experiment. One step is missing. Which step belongs in the gap?",
      diagram: pondweedMissingFlow,
      answer: mcq(
        [
          "Wait for 2 minutes is repeated",
          "Count the bubbles released in 1 minute",
          "Add iodine to the pondweed",
          "Boil the pondweed in ethanol",
        ],
        1,
      ),
      finalAnswer: "Count the bubbles released in 1 minute",
      steps: [
        s(
          "After the plant adjusts, the rate must be measured",
          "The bubble count is the measure of the rate of photosynthesis.",
          "M1",
        ),
        s(
          "The count is then repeated at new distances",
          "This matches the step after the gap.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Modes of nutrition and teeth                                    */
/* ------------------------------------------------------------------ */

const teeth = makeConcept({
  slug: "modes-of-nutrition-and-teeth",
  title: "Modes of nutrition and teeth",
  summary:
    "Compare autotrophic and heterotrophic nutrition, and learn the types of teeth, dentition and dental formulae.",
  lesson: {
    objectives: [
      "Distinguish autotrophic and heterotrophic nutrition, including holozoic, parasitic and saprophytic",
      "State the functions of incisors, canines, premolars and molars",
      "Compare herbivore and carnivore teeth, use dental formulae and describe dental care",
    ],
    explanation: [
      "Autotrophs such as maize and acacia make their own food by photosynthesis. Heterotrophs cannot, so they feed on other organisms. Holozoic nutrition means taking in solid food and digesting it inside the body, as in humans, cows and lions. Parasitic nutrition means feeding on a living host and harming it, as with tapeworms and ticks. Saprophytic nutrition means feeding on dead or decaying matter, as with mushrooms and bread mould.",
      "Mammals have four types of teeth. Incisors are chisel-shaped for cutting and biting. Canines are pointed for tearing. Premolars and molars are broad with ridges for crushing and grinding.",
      "Herbivores such as cows and zebras have broad flat molars and premolars for grinding plant material, and a gap (diastema) in place of canines. Carnivores such as lions and dogs have long pointed canines for killing and holding prey, and sharp cutting cheek teeth for shearing meat.",
      "A dental formula shows teeth on one side of the mouth, upper over lower, for incisors (i), canines (c), premolars (pm) and molars (m). Adult human: $i\\frac{2}{2}\\,c\\frac{1}{1}\\,pm\\frac{2}{2}\\,m\\frac{3}{3}=32$, found by adding all the numbers on one side ($16$) and doubling. Care for teeth by brushing twice a day, limiting sugary foods, not chewing hard objects and visiting a dentist, to prevent decay and gum disease.",
    ],
    keyFacts: [
      {
        title: "Heterotroph types",
        statement:
          "Holozoic eats solid food, parasitic feeds on a living host, saprophytic feeds on dead matter.",
      },
      {
        title: "Tooth functions",
        statement:
          "Incisors cut, canines tear, premolars and molars crush and grind.",
      },
      {
        title: "Adult human",
        statement:
          "$i\\frac{2}{2}\\,c\\frac{1}{1}\\,pm\\frac{2}{2}\\,m\\frac{3}{3}=32$ teeth.",
      },
    ],
    workedExample: {
      problem:
        "Find the total number of teeth in an adult dog with the teeth on one side of the mouth: upper 3, 1, 4, 2 and lower 3, 1, 4, 3 (incisors, canines, premolars, molars).",
      diagram: dogTeethTable,
      steps: [
        "Upper jaw one side: $3+1+4+2=10$",
        "Lower jaw one side: $3+1+4+3=11$",
        "One side total: $10+11=21$",
        "Both sides: $2\\times21=42$",
      ],
      answer: "42 teeth",
    },
    commonMistakes: [
      "Forgetting to double the one-side total to get all the teeth",
      "Saying that herbivores have no incisors; they have incisors but usually no canines",
      "Mixing up parasitic nutrition (living host) with saprophytic (dead matter)",
    ],
    realLifeLink:
      "Cattle in Kenyan farms have flat grinding molars for grass, while lions in the Mara have sharp canines. Brushing teeth with a toothbrush and a little fluoride toothpaste prevents tooth decay.",
    diagrams: [
      teethFunctionTable,
      dentitionTable,
      holozoicFlow,
      toothDecayFlow,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Modes of nutrition",
      statement:
        "Autotrophs make their own food; heterotrophs feed on other organisms (holozoic, parasitic or saprophytic).",
    },
    {
      kind: "convention",
      title: "Dental formula",
      statement:
        "Upper teeth over lower teeth for one side of the mouth; total teeth = twice the sum.",
    },
  ],
  questions: [
    vq({
      key: "sci9-teeth-1",
      difficulty: "foundation",
      prompt:
        "A mushroom grows on a rotting log and absorbs food from it. What type of nutrition is this?",
      answer: mcq(["Saprophytic", "Parasitic", "Holozoic", "Autotrophic"], 0),
      finalAnswer: "Saprophytic",
      steps: [
        s(
          "It feeds on dead, decaying matter",
          "That is saprophytic nutrition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-teeth-2",
      difficulty: "foundation",
      prompt: "Use the table. What is the main function of a canine tooth?",
      diagram: teethFunctionTable,
      answer: mcq(["Cutting", "Tearing", "Grinding", "Crushing"], 1),
      finalAnswer: "Tearing",
      steps: [
        s("Canines are long and pointed", "They tear and hold food.", "B1"),
      ],
    }),
    vq({
      key: "sci9-teeth-3",
      difficulty: "standard",
      prompt:
        "Use the table for an adult human. How many teeth does an adult human have in total?",
      diagram: humanTeethTable,
      answer: { type: "numeric", value: 32 },
      finalAnswer: "32",
      steps: [
        s(
          "One side: upper $2+1+2+3=8$ and lower $8$, total $16$",
          "Add the numbers.",
          "M1",
        ),
        s("Both sides: $2\\times16=32$", "Double.", "A1"),
      ],
    }),
    vq({
      key: "sci9-teeth-4",
      difficulty: "standard",
      prompt:
        "Use the table. Which animal is likely to be a herbivore, and why?",
      diagram: dentitionTable,
      answer: mcq(
        [
          "P, because it has broad flat molars for grinding plants",
          "Q, because it has broad flat molars",
          "P, because it has long canines",
          "Q, because it has no canines",
        ],
        0,
      ),
      finalAnswer: "P, because it has broad flat molars for grinding plants",
      steps: [
        s(
          "P has small or absent canines and flat ridged molars",
          "These suit grinding plants.",
          "M1",
        ),
        s(
          "So P is a herbivore",
          "Q has long canines and cutting teeth, so it is a carnivore.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-teeth-5",
      difficulty: "advanced",
      prompt:
        "Use the table for an adult dog. The dental formula is $i\\frac{3}{3}\\,c\\frac{1}{1}\\,pm\\frac{4}{4}\\,m\\frac{2}{3}$. How many teeth does an adult dog have?",
      diagram: dogTeethTable,
      answer: { type: "numeric", value: 42 },
      finalAnswer: "42",
      steps: [
        s("Upper: $3+1+4+2=10$; lower: $3+1+4+3=11$", "Add each jaw.", "M1"),
        s("One side $=21$", "Add the jaws.", "A1"),
        s("$2\\times21=42$", "Both sides of the mouth.", "A1"),
      ],
    }),
    vq({
      key: "sci9-teeth-6",
      difficulty: "standard",
      prompt: "Which habit best prevents tooth decay?",
      answer: mcq(
        [
          "Brushing after meals and eating fewer sweets",
          "Chewing sugarcane every day",
          "Using teeth to open bottles",
          "Rinsing the mouth with cold water only",
        ],
        0,
      ),
      finalAnswer: "Brushing after meals and eating fewer sweets",
      steps: [
        s(
          "Sugar feeds bacteria that make acid",
          "The acid dissolves enamel.",
          "B1",
        ),
        s("Brushing and less sugar remove the cause", "Prevents decay.", "B1"),
      ],
    }),
    vq({
      key: "sci9-teeth-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how tooth decay happens. Which step is missing?",
      diagram: toothDecayMissingFlow,
      answer: mcq(
        [
          "The enamel is dissolved by the acid",
          "The bacteria make more sugar",
          "The tooth grows a new layer",
          "The saliva digests the tooth",
        ],
        0,
      ),
      finalAnswer: "The enamel is dissolved by the acid",
      steps: [
        s(
          "Acid is made by bacteria feeding on sugar",
          "This is the step before the gap.",
          "M1",
        ),
        s(
          "The acid dissolves the enamel, making a cavity",
          "This leads to the pulp and pain.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Human digestive system                                          */
/* ------------------------------------------------------------------ */

const digestion = makeConcept({
  slug: "human-digestive-system",
  title: "The human digestive system",
  summary:
    "Follow food through the gut, learn the main digestive enzymes and see how villi absorb digested food in the ileum.",
  lesson: {
    objectives: [
      "Name the organs of the alimentary canal in order",
      "State where the main enzymes act and what they digest",
      "Explain absorption in the ileum and egestion",
    ],
    explanation: [
      "Food passes through the mouth, oesophagus, stomach, small intestine (duodenum then ileum), large intestine (colon and rectum) and out of the anus. The liver makes bile, which is stored in the gall bladder, and the pancreas makes digestive juice. Both pour into the small intestine.",
      "Digestion breaks large insoluble food molecules into small soluble ones using enzymes. Salivary amylase in the mouth changes starch to maltose. Pepsin in the stomach, working in acid, breaks proteins into peptides. In the small intestine, enzymes complete digestion: proteins to amino acids, starch to glucose and lipase changes fats into fatty acids and glycerol. Bile does not digest, but it breaks large fat drops into small droplets so lipase works faster.",
      "The ileum is the main place for absorption. Its wall has finger-like villi which give a large surface area. Each villus has a thin wall one cell thick and a network of blood capillaries, so glucose and amino acids pass into the blood quickly. Fatty acids and glycerol enter a lymph vessel called a lacteal.",
      "The large intestine absorbs most of the water. Undigested food such as fibre is stored in the rectum and removed through the anus as faeces. This removal is called egestion.",
    ],
    keyFacts: [
      {
        title: "Order of organs",
        statement:
          "Mouth, oesophagus, stomach, small intestine, large intestine, anus.",
      },
      {
        title: "Enzymes",
        statement:
          "Amylase digests starch, pepsin digests protein and lipase digests fats.",
      },
      {
        title: "Ileum",
        statement:
          "Villi give a large surface area and a good blood supply for absorption.",
      },
    ],
    workedExample: {
      problem: "Use the table. Name the food digested by lipase.",
      diagram: enzymeTable,
      steps: [
        "The product of lipase is fatty acids and glycerol.",
        "These are made from fats.",
      ],
      answer: "Fats (lipids)",
    },
    commonMistakes: [
      "Saying that most absorption of food takes place in the stomach or large intestine; it is the ileum",
      "Saying bile is an enzyme; it only emulsifies fats",
      "Mixing egestion (removal of undigested food) with excretion (removal of metabolic waste)",
    ],
    realLifeLink:
      "Ugali (starch) begins to digest in the mouth, which is why it tastes slightly sweet if chewed for long. Beans and meat provide protein, which pepsin breaks down.",
    diagrams: [
      img(
        IMG.digestive,
        "Illustration of the human digestive system",
        "The human digestive system.",
      ),
      enzymeTable,
      gutFlow,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Digestion",
      statement:
        "Breaking down large insoluble food molecules into small soluble ones using enzymes.",
    },
    {
      kind: "property",
      title: "Villi",
      statement:
        "The ileum has villi for a large surface area and thin walls with a rich blood supply for absorption.",
    },
  ],
  questions: [
    vq({
      key: "sci9-digest-1",
      difficulty: "foundation",
      prompt: "In which order does food pass through the alimentary canal?",
      diagram: img(
        IMG.digestive,
        "Illustration of the human digestive system",
        "The human digestive system.",
      ),
      answer: mcq(
        [
          "Mouth, oesophagus, stomach, small intestine, large intestine",
          "Mouth, stomach, oesophagus, small intestine, large intestine",
          "Mouth, oesophagus, small intestine, stomach, large intestine",
          "Mouth, oesophagus, stomach, large intestine, small intestine",
        ],
        0,
      ),
      finalAnswer:
        "Mouth, oesophagus, stomach, small intestine, large intestine",
      steps: [
        s(
          "Mouth, oesophagus, stomach, small intestine, large intestine",
          "The correct order of the gut.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-digest-2",
      difficulty: "foundation",
      prompt: "Use the table. What food does lipase digest?",
      diagram: enzymeTable,
      answer: mcq(["Starch", "Protein", "Fats", "Vitamins"], 2),
      finalAnswer: "Fats",
      steps: [
        s(
          "Lipase gives fatty acids and glycerol",
          "These are the products of fat digestion.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-digest-3",
      difficulty: "standard",
      prompt:
        "Use the table. Which product is made when salivary amylase acts on starch in the mouth?",
      diagram: enzymeTable,
      answer: mcq(["Peptides", "Maltose", "Amino acids", "Glycerol"], 1),
      finalAnswer: "Maltose",
      steps: [
        s("Salivary amylase digests starch", "Read from the table.", "M1"),
        s("The product is maltose", "Read from the table.", "A1"),
      ],
    }),
    vq({
      key: "sci9-digest-4",
      difficulty: "standard",
      prompt:
        "Which feature of a villus helps it absorb digested food quickly?",
      answer: mcq(
        [
          "A wall one cell thick and many blood capillaries",
          "A thick waterproof wall",
          "A pocket that stores bile",
          "No blood supply",
        ],
        0,
      ),
      finalAnswer: "A wall one cell thick and many blood capillaries",
      steps: [
        s(
          "Thin wall gives a short distance for diffusion",
          "Fast absorption.",
          "B1",
        ),
        s(
          "Many capillaries carry absorbed food away",
          "Keeps concentration gradient steep.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-digest-5",
      difficulty: "standard",
      prompt:
        "Name the part of the small intestine where most digested food is absorbed into the blood.",
      diagram: img(
        IMG.digestive,
        "Illustration of the human digestive system",
        "The human digestive system.",
      ),
      answer: { type: "text", accepted: ["ileum", "the ileum"] },
      finalAnswer: "Ileum",
      steps: [
        s("Ileum", "It has villi and is the main absorption site.", "B1"),
      ],
    }),
    vq({
      key: "sci9-digest-6",
      difficulty: "advanced",
      prompt: "Use the table. Which enzyme works best in the stomach at pH 2?",
      diagram: phTable,
      answer: mcq(["Salivary amylase", "Pepsin", "Lipase", "Maltase"], 1),
      finalAnswer: "Pepsin",
      steps: [
        s("The stomach is very acidic at pH 2", "Read from the table.", "M1"),
        s(
          "Pepsin is the enzyme that digests protein in the stomach in acid",
          "Amylase works at neutral pH.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-digest-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows food moving through the gut. Which stage is missing between the stomach and the ileum?",
      diagram: gutMissingFlow,
      answer: mcq(
        [
          "Rectum, where faeces are stored",
          "Duodenum, where bile and pancreatic enzymes act",
          "Mouth, where chewing happens",
          "Oesophagus, where peristalsis happens",
        ],
        1,
      ),
      finalAnswer: "Duodenum, where bile and pancreatic enzymes act",
      steps: [
        s(
          "After the stomach, food enters the first part of the small intestine",
          "This is the duodenum.",
          "M1",
        ),
        s(
          "Bile and pancreatic juice pour in here",
          "They digest and emulsify food before the ileum.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Parts of a flower and pollination                               */
/* ------------------------------------------------------------------ */

const flower = makeConcept({
  slug: "parts-of-a-flower-and-pollination",
  title: "Parts of a flower and pollination",
  summary:
    "Learn the parts of a flower and their functions, and compare self and cross pollination and insect and wind pollinated flowers.",
  lesson: {
    objectives: [
      "State the functions of the parts of a flower",
      "Distinguish self-pollination from cross-pollination",
      "Compare insect-pollinated and wind-pollinated flowers",
    ],
    explanation: [
      "A flower is the reproductive organ of a flowering plant. Sepals protect the bud. Petals are often bright to attract insects. The stamen is the male part: the anther makes pollen grains and the filament holds the anther up. The carpel is the female part: the stigma catches pollen, the style joins the stigma to the ovary, and the ovary contains the ovules, which hold the egg cells.",
      "Pollination is the transfer of pollen from an anther to a stigma. In self-pollination, pollen goes to a stigma of the same flower or another flower on the same plant. In cross-pollination, pollen goes to a flower on a different plant of the same species. Cross-pollination brings new combinations of features, so offspring show more variation and may survive better in changing conditions.",
      "Insects, such as bees, and wind carry pollen. Insect-pollinated flowers have large, colourful petals, scent and nectar, with sticky or spiny pollen and a small stigma inside the flower. Wind-pollinated flowers, such as maize and grasses, have small dull petals, large amounts of light smooth pollen, and anthers and feathery stigmas that hang outside to catch the wind.",
    ],
    keyFacts: [
      {
        title: "Male and female parts",
        statement:
          "Stamen (anther and filament) is male; carpel (stigma, style and ovary) is female.",
      },
      {
        title: "Pollination",
        statement:
          "Pollination is the transfer of pollen from an anther to a stigma.",
      },
      {
        title: "Cross-pollination",
        statement:
          "Pollen moves to a flower on a different plant of the same species, giving more variation.",
      },
    ],
    workedExample: {
      problem:
        "A flower has small green petals, feathery stigmas hanging outside and long anthers outside the flower. How is it pollinated?",
      diagram: pollinationTable,
      steps: [
        "Feathery, hanging stigmas and exposed anthers match the wind-pollinated column.",
        "Small green petals do not attract insects.",
      ],
      answer: "By wind",
    },
    commonMistakes: [
      "Saying that pollination and fertilisation are the same thing; pollination is the arrival of pollen and fertilisation is the joining of nuclei",
      "Thinking the ovary makes pollen; the anther does",
      "Describing wind-pollinated flowers as having bright petals and sticky pollen",
    ],
    realLifeLink:
      "Bees pollinate coffee, avocado and sunflowers on Kenyan farms, so farmers keep hives near their crops. Maize is pollinated by wind.",
    diagrams: [
      img(
        IMG.flower,
        "Illustration of a flower showing its parts",
        "A flower.",
      ),
      pollinationTable,
      pollinationFlow,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Pollination",
      statement: "The transfer of pollen grains from an anther to a stigma.",
    },
    {
      kind: "property",
      title: "Pollination adaptations",
      statement:
        "Insect flowers are bright and scented; wind flowers have feathery stigmas and light pollen.",
    },
  ],
  questions: [
    vq({
      key: "sci9-flower-1",
      difficulty: "foundation",
      prompt: "Which part of a flower is the male part?",
      diagram: img(
        IMG.flower,
        "Illustration of a flower showing its parts",
        "A flower.",
      ),
      answer: mcq(["Stamen", "Carpel", "Sepal", "Ovule"], 0),
      finalAnswer: "Stamen",
      steps: [
        s(
          "The stamen (anther and filament) makes pollen",
          "Pollen contains the male cells.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-flower-2",
      difficulty: "foundation",
      prompt: "Name the part of the flower that receives pollen grains.",
      diagram: img(
        IMG.flower,
        "Illustration of a flower showing its parts",
        "A flower.",
      ),
      answer: { type: "text", accepted: ["stigma", "the stigma"] },
      finalAnswer: "Stigma",
      steps: [
        s("Stigma", "It is the top of the carpel and catches pollen.", "B1"),
      ],
    }),
    vq({
      key: "sci9-flower-3",
      difficulty: "standard",
      prompt: "Use the table. What is the function of the ovary?",
      diagram: flowerPartsTable,
      answer: mcq(
        [
          "Makes pollen",
          "Contains the ovules",
          "Attracts insects",
          "Catches pollen",
        ],
        1,
      ),
      finalAnswer: "It contains the ovules",
      steps: [
        s("The ovary is in the carpel", "It is the female part.", "M1"),
        s("It holds the ovules", "Ovules contain the egg cells.", "A1"),
      ],
    }),
    vq({
      key: "sci9-flower-4",
      difficulty: "standard",
      prompt:
        "A flower has small green petals, feathery stigmas hanging outside and very light pollen. How is it pollinated?",
      diagram: pollinationTable,
      answer: mcq(
        ["By wind", "By insects", "By birds only", "By self only"],
        0,
      ),
      finalAnswer: "By wind",
      steps: [
        s(
          "Feathery stigmas, outside anthers and light pollen",
          "Matches the wind column.",
          "M1",
        ),
        s(
          "So it is wind-pollinated",
          "Small green petals do not attract insects.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-flower-5",
      difficulty: "standard",
      prompt: "What is cross-pollination?",
      answer: mcq(
        [
          "Pollen moves to a stigma of a different plant of the same species",
          "Pollen moves to a stigma of the same flower",
          "Pollen joins an egg cell in the ovule",
          "Pollen moves to an anther of the same plant",
        ],
        0,
      ),
      finalAnswer:
        "Pollen moves to a stigma of a different plant of the same species",
      steps: [
        s(
          "Pollen goes from an anther to a stigma on a different plant",
          "That defines cross-pollination.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-flower-6",
      difficulty: "advanced",
      prompt: "Why is cross-pollination often an advantage to a species?",
      answer: mcq(
        [
          "It gives more variation, so some offspring may survive changes",
          "It does not need pollen",
          "It guarantees every flower makes a seed",
          "It makes offspring identical to the parent",
        ],
        0,
      ),
      finalAnswer:
        "It gives more variation, so some offspring may survive changes",
      steps: [
        s(
          "Two different parents combine features",
          "More variation in offspring.",
          "M1",
        ),
        s(
          "Some are better suited to new conditions such as disease",
          "Better chance of survival.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-flower-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows what happens after pollen lands on a stigma. Which step is missing?",
      diagram: pollinationMissingFlow,
      answer: mcq(
        [
          "The pollen tube grows down the style",
          "The ovary becomes a seed",
          "The petals attract insects",
          "The anther releases pollen",
        ],
        0,
      ),
      finalAnswer: "The pollen tube grows down the style",
      steps: [
        s(
          "The pollen grain must reach the ovule",
          "It grows a tube from the stigma.",
          "M1",
        ),
        s(
          "The pollen tube grows down the style towards the ovary",
          "Then it enters the ovule through the micropyle.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Fertilisation, seeds, fruits and dispersal                      */
/* ------------------------------------------------------------------ */

const seeds = makeConcept({
  slug: "fertilisation-seeds-and-dispersal",
  title: "Fertilisation, seeds and fruit dispersal",
  summary:
    "Follow a pollen grain to fertilisation, see how seeds and fruits form, and compare methods of dispersal.",
  lesson: {
    objectives: [
      "Describe fertilisation in a flowering plant",
      "State how seeds and fruits develop from the ovule and ovary",
      "Explain dispersal by wind, animals, water and explosive mechanisms with Kenyan examples",
    ],
    explanation: [
      "After pollination, a pollen grain on the stigma grows a pollen tube down the style to the ovary. The nucleus of the male cell travels down the tube, enters the ovule and joins with the nucleus of the egg cell. This joining is fertilisation. The result is a zygote.",
      "After fertilisation, the ovule becomes the seed. The zygote grows into the embryo inside the seed, and the ovary becomes the fruit. The petals, stamens and stigma wither and fall off.",
      "Seeds must be dispersed (spread) to reduce competition for light, water and nutrients, to colonise new places and to avoid overcrowding. Wind-dispersed seeds are light with wings or hairs, such as jacaranda. Animal-dispersed fruits are either sweet and fleshy so that animals eat them and drop the seeds, such as mango, or have hooks that cling to fur and clothing, such as Bidens (blackjack). Coconuts float in water because of their light fibrous husk. In explosive dispersal, a dry bean pod twists and splits open, throwing the seeds away.",
    ],
    keyFacts: [
      {
        title: "Fertilisation",
        statement:
          "The nucleus of a male cell from the pollen tube joins the nucleus of the egg cell in the ovule.",
      },
      {
        title: "After fertilisation",
        statement: "Ovule becomes seed; ovary becomes fruit.",
      },
      {
        title: "Why disperse",
        statement: "To reduce competition and to colonise new areas.",
      },
    ],
    workedExample: {
      problem:
        "Use the table. How are the seeds of Bidens (blackjack) dispersed?",
      diagram: dispersalTable,
      steps: [
        "Bidens fruits have hooked barbs.",
        "The barbs stick to the fur of animals and the clothes of people.",
        "The seeds are carried away.",
      ],
      answer: "By animals (hooks attach to fur and clothing)",
    },
    commonMistakes: [
      "Saying that pollination is the joining of male and female nuclei; that is fertilisation",
      "Saying that the ovary becomes the seed; the ovary becomes the fruit and the ovule becomes the seed",
      "Thinking dispersal is the same as germination",
    ],
    realLifeLink:
      "In Kenya, children carry blackjack seeds home on their clothes, mangoes are spread by animals and people, and coconut palms along the coast started from floating nuts.",
    diagrams: [
      dispersalTable,
      afterFertilisationTable,
      pollinationFlow,
      germinationFlow,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Fertilisation",
      statement:
        "The fusion of a male nucleus with the nucleus of an egg cell to form a zygote.",
    },
    {
      kind: "principle",
      title: "Seed formation",
      statement:
        "After fertilisation the ovule becomes a seed and the ovary becomes a fruit.",
    },
  ],
  questions: [
    vq({
      key: "sci9-seed-1",
      difficulty: "foundation",
      prompt: "Use the table. After fertilisation, what does the ovule become?",
      diagram: afterFertilisationTable,
      answer: mcq(["Seed", "Fruit", "Petal", "Pollen"], 0),
      finalAnswer: "Seed",
      steps: [
        s(
          "The ovule contains the fertilised egg cell",
          "It develops into the seed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-seed-2",
      difficulty: "foundation",
      prompt:
        "Name the structure that grows from a pollen grain down the style to the ovary.",
      answer: { type: "text", accepted: ["pollen tube", "the pollen tube"] },
      finalAnswer: "Pollen tube",
      steps: [
        s("Pollen tube", "It carries the male nucleus to the ovule.", "B1"),
      ],
    }),
    vq({
      key: "sci9-seed-3",
      difficulty: "standard",
      prompt:
        "Use the table. How are the seeds of Bidens (blackjack) dispersed?",
      diagram: dispersalTable,
      answer: mcq(
        ["By animals, using hooks", "By wind", "By water", "Explosively"],
        0,
      ),
      finalAnswer: "By animals, using hooks",
      steps: [
        s("The fruit has hooked barbs", "They cling to fur and clothes.", "M1"),
        s("So animals disperse it", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-seed-4",
      difficulty: "standard",
      prompt:
        "Use the table. Which plant is best adapted for dispersal by water?",
      diagram: dispersalTable,
      answer: mcq(["Mango", "Bean", "Coconut", "Jacaranda"], 2),
      finalAnswer: "Coconut",
      steps: [
        s(
          "It has a light, fibrous, waterproof husk",
          "This allows it to float.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-seed-5",
      difficulty: "standard",
      prompt: "Which is the main advantage of seed dispersal?",
      answer: mcq(
        [
          "It reduces competition between the parent and the seedlings",
          "It makes seeds heavier",
          "It stops pollination",
          "It makes the fruit sweet",
        ],
        0,
      ),
      finalAnswer:
        "It reduces competition between the parent and the seedlings",
      steps: [
        s(
          "Seeds are spread far from the parent",
          "Less competition for light, water and nutrients.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-seed-6",
      difficulty: "advanced",
      prompt: "Use the table. Explain how bean seeds are dispersed.",
      diagram: dispersalTable,
      answer: mcq(
        [
          "The dry pod twists and splits open, throwing seeds out",
          "The seeds float on rivers",
          "The seeds have wings that catch the wind",
          "Birds eat the pods and drop the seeds",
        ],
        0,
      ),
      finalAnswer: "The dry pod twists and splits open, throwing seeds out",
      steps: [
        s(
          "Bean pods dry in the sun",
          "The two sides of the pod shrink unevenly.",
          "M1",
        ),
        s(
          "The pod twists, splits and throws out the seeds",
          "Explosive dispersal.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-seed-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows germination of a bean seed. Which step is missing?",
      diagram: germinationMissingFlow,
      answer: mcq(
        [
          "The seedling makes flowers",
          "The radicle grows out and downwards",
          "The fruit ripens",
          "The seed is dispersed by wind",
        ],
        1,
      ),
      finalAnswer: "The radicle grows out and downwards",
      steps: [
        s(
          "The root is the first part to emerge",
          "It anchors the seed and absorbs water.",
          "M1",
        ),
        s(
          "The radicle comes before the plumule grows up",
          "Correct order of germination.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 7. Food chains and webs                                            */
/* ------------------------------------------------------------------ */

const webs = makeConcept({
  slug: "food-chains-webs-and-trophic-levels",
  title: "Food chains, food webs and trophic levels",
  summary:
    "Use food chains and webs from Kenyan savanna, lake and farm ecosystems to find producers, consumers and the effect of removing an organism.",
  lesson: {
    objectives: [
      "Identify producers, consumers and decomposers in a food chain or web",
      "Describe trophic levels and the direction of energy flow",
      "Predict what happens when one organism is removed from a food web",
    ],
    explanation: [
      "A food chain shows who eats whom. Arrows point from the food to the feeder, which is the direction of energy flow. Producers such as grass and algae make food by photosynthesis and start every chain. Primary consumers eat producers, secondary consumers eat primary consumers, and tertiary consumers eat secondary consumers. Decomposers such as bacteria and fungi break down dead plants and animals and return nutrients to the soil.",
      "A trophic level is the feeding position in a chain: producers are level 1, primary consumers level 2, and so on. In the grass, zebra, lion chain the zebra is a primary consumer on trophic level 2 and the lion is a secondary consumer on level 3. Energy comes from the Sun, is captured by producers and moves along the chain.",
      "Most organisms eat more than one thing, so chains link into food webs. In the Maasai Mara a lion eats zebra, gazelle and giraffe. In Lake Victoria tilapia eat algae and water plants, and Nile perch, fish eagles and people eat tilapia.",
      "Removing an organism affects others. If Nile perch are overfished, tilapia may increase because fewer are eaten, but fish eagles and people lose a food source. If snakes are killed on a farm, rat numbers may rise and eat more maize.",
    ],
    keyFacts: [
      {
        title: "Arrows",
        statement:
          "Arrows point from the food to the feeder, showing energy flow.",
      },
      {
        title: "Producers",
        statement:
          "Producers start every food chain and are on trophic level 1.",
      },
      {
        title: "Decomposers",
        statement:
          "Bacteria and fungi break down dead matter and recycle nutrients.",
      },
    ],
    workedExample: {
      problem:
        "Use the savanna web. How many different animals in the web feed on zebra?",
      diagram: savannaWeb,
      steps: [
        "Find arrows leaving the zebra.",
        "One goes to the lion and one goes to the vulture.",
      ],
      answer: "2",
    },
    commonMistakes: [
      "Drawing arrows from the feeder to the food",
      "Calling a herbivore a secondary consumer; herbivores are primary consumers",
      "Forgetting that decomposers are not on the main chain but recycle nutrients",
    ],
    realLifeLink:
      "In Lake Victoria, overfishing of Nile perch and tilapia affects fish eagles and the families who depend on fishing. Farmers value snakes and hawks because they control rats.",
    diagrams: [
      savannaWeb,
      lakeWeb,
      farmWeb,
      img(
        IMG.savanna,
        "Savanna grassland with grazing animals",
        "Grass is the producer on the savanna.",
      ),
      energyFlowNet,
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Food chain arrows",
      statement:
        "Arrows go from the food to the feeder and show the direction of energy flow.",
    },
    {
      kind: "definition",
      title: "Trophic level",
      statement:
        "The position of an organism in a food chain: producers are level 1.",
    },
  ],
  questions: [
    vq({
      key: "sci9-web-1",
      difficulty: "foundation",
      prompt: "Use the savanna web. Which organisms are the producers?",
      diagram: savannaWeb,
      answer: mcq(
        [
          "Grass and acacia tree",
          "Zebra and giraffe",
          "Lion and cheetah",
          "Vulture and lion",
        ],
        0,
      ),
      finalAnswer: "Grass and acacia tree",
      steps: [
        s(
          "Producers are at the bottom row; they make food by photosynthesis",
          "Grass and acacia are green plants.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-web-2",
      difficulty: "foundation",
      prompt:
        "In the chain grass, zebra, lion, the zebra is a ____ consumer. Fill in the missing word.",
      diagram: savannaWeb,
      answer: {
        type: "text",
        accepted: ["primary", "primary consumer", "first"],
      },
      finalAnswer: "Primary",
      steps: [
        s(
          "The zebra eats the producer",
          "An animal that eats a producer is a primary consumer.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-web-3",
      difficulty: "standard",
      prompt:
        "Use the savanna web. How many different organisms feed on gazelle?",
      diagram: savannaWeb,
      answer: { type: "numeric", value: 3 },
      finalAnswer: "3",
      steps: [
        s(
          "Arrows from the gazelle go to the lion, the cheetah and the vulture",
          "Count the arrows leaving the gazelle.",
          "M1",
        ),
        s("$1+1+1=3$", "Total.", "A1"),
      ],
    }),
    vq({
      key: "sci9-web-4",
      difficulty: "standard",
      prompt:
        "Use the Lake Victoria web. In the chain algae, tilapia, Nile perch, fish eagle, what is the fish eagle?",
      diagram: lakeWeb,
      answer: mcq(
        [
          "Producer",
          "Primary consumer",
          "Secondary consumer",
          "Tertiary consumer",
        ],
        3,
      ),
      finalAnswer: "Tertiary consumer",
      steps: [
        s(
          "Tilapia is the primary consumer, Nile perch the secondary",
          "Count along the chain.",
          "M1",
        ),
        s(
          "The fish eagle is the tertiary consumer, on trophic level 4",
          "Next in the chain.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-web-5",
      difficulty: "advanced",
      prompt:
        "Use the Lake Victoria web. Nile perch are heavily overfished. What is the most likely immediate effect on the tilapia?",
      diagram: lakeWeb,
      answer: mcq(
        [
          "Tilapia increase because fewer are eaten",
          "Tilapia decrease because they lose food",
          "Tilapia stay the same",
          "Tilapia become producers",
        ],
        0,
      ),
      finalAnswer: "Tilapia increase because fewer are eaten",
      steps: [
        s("Nile perch eat tilapia", "Perch are predators of tilapia.", "M1"),
        s(
          "With fewer perch, fewer tilapia are eaten, so their numbers rise at first",
          "Less predation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-web-6",
      difficulty: "advanced",
      prompt:
        "Use the farm web. Farmers kill all the snakes. What is the most likely effect?",
      diagram: farmWeb,
      answer: mcq(
        [
          "Rats increase because fewer are eaten, and more maize is eaten",
          "Rats decrease because they have no food",
          "Hawks increase because they gain a food source",
          "Maize increases because rats die",
        ],
        0,
      ),
      finalAnswer:
        "Rats increase because fewer are eaten, and more maize is eaten",
      steps: [
        s("Snakes eat rats", "Snakes are rat predators.", "M1"),
        s(
          "Without snakes, rats increase and eat more maize",
          "Less predation, more feeding.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-web-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows a farm food chain. Use the farm web to choose the organism missing between the grasshopper and the snake.",
      diagram: energyMissingFlow,
      answer: mcq(["Rat", "Maize", "Frog", "Hawk"], 2),
      finalAnswer: "Frog",
      steps: [
        s(
          "The missing organism eats grasshoppers and is eaten by the snake",
          "Follow the arrows in the farm web.",
          "M1",
        ),
        s(
          "This is the frog, a secondary consumer",
          "Rats do not eat grasshoppers.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 8. Relationships, energy and conservation                          */
/* ------------------------------------------------------------------ */

const ecology = makeConcept({
  slug: "relationships-energy-and-conservation",
  title: "Relationships, energy and biomass in ecosystems",
  summary:
    "Describe feeding relationships, energy loss along food chains with the ten percent rule, pyramids of numbers and conservation in Kenya.",
  lesson: {
    objectives: [
      "Distinguish predation, parasitism, mutualism, commensalism and competition",
      "Apply the ten percent rule to energy in a food chain and describe a pyramid of numbers",
      "Describe human impacts on ecosystems and conservation efforts in Kenya",
    ],
    explanation: [
      "Predation: a predator such as a lion kills and eats prey. Parasitism: a parasite such as a tick or tapeworm lives on or in a host and harms it. Mutualism: both organisms benefit, for example oxpeckers eat ticks on buffalo, and the buffalo loses its ticks. Commensalism: one benefits and the other is not affected, such as an egret following cattle to catch insects they disturb. Competition: organisms use the same limited resource, such as lions and hyenas hunting the same zebra.",
      "Only about 10% of the energy at one trophic level passes to the next. The rest is lost as heat in respiration, used for movement, left in waste and in uneaten parts such as bones. For example, 10000 kJ in grass gives about 1000 kJ in zebra and about 100 kJ in lion. This is why food chains are short, usually no more than four or five levels.",
      "A pyramid of numbers shows how many organisms are at each trophic level. Because energy is lost, there are usually many producers, fewer primary consumers and few top predators, so the pyramid is wide at the base and narrow at the top.",
      "Human activities such as deforestation, poaching, overfishing, pollution and farming can upset ecosystems. In Kenya, national parks and reserves such as Maasai Mara, Amboseli and Nairobi National Park, the Kenya Wildlife Service, community conservancies, tree planting, and controls on fishing nets in Lake Victoria help to protect living things.",
    ],
    keyFacts: [
      {
        title: "Ten percent rule",
        statement:
          "About 10% of energy passes from one trophic level to the next.",
      },
      {
        title: "Mutualism",
        statement: "Both organisms benefit from the relationship.",
      },
      {
        title: "Pyramid of numbers",
        statement: "Numbers usually fall at each higher trophic level.",
      },
    ],
    workedExample: {
      problem:
        "A maize crop holds 50000 kJ of energy. How much energy reaches the hawk in the chain maize, rat, snake, hawk?",
      diagram: farmEnergyTable,
      steps: [
        "Rat: $50000\\times0.1=5000$ kJ",
        "Snake: $5000\\times0.1=500$ kJ",
        "Hawk: $500\\times0.1=50$ kJ",
      ],
      answer: "50 kJ",
    },
    commonMistakes: [
      "Saying that 90% of energy is passed on; 10% is passed on",
      "Mixing up parasitism (host harmed) with commensalism (host not affected)",
      "Saying energy is destroyed; it is lost to the surroundings as heat",
    ],
    realLifeLink:
      "Kenya earns income from wildlife tourism in the Maasai Mara and Amboseli, so protecting predators and prey alike keeps food webs healthy.",
    diagrams: [
      relationshipTable,
      energyTable,
      pyramidTable,
      carbonCycle,
      nitrogenCycle,
      decompositionFlow,
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Ten percent rule",
      statement:
        "About 10% of the energy at one trophic level is passed to the next.",
    },
    {
      kind: "definition",
      title: "Mutualism",
      statement: "A relationship in which both organisms benefit.",
    },
  ],
  questions: [
    vq({
      key: "sci9-eco-1",
      difficulty: "foundation",
      prompt:
        "Oxpeckers eat ticks on the skin of buffalo. The birds get food and the buffalo is rid of ticks. What is this relationship?",
      answer: mcq(["Mutualism", "Parasitism", "Predation", "Competition"], 0),
      finalAnswer: "Mutualism",
      steps: [
        s("Both the bird and the buffalo benefit", "That is mutualism.", "B1"),
      ],
    }),
    vq({
      key: "sci9-eco-2",
      difficulty: "foundation",
      prompt:
        "Use the table. In commensalism, what is the effect on organism B?",
      diagram: relationshipTable,
      answer: mcq(
        ["It is harmed", "It is not affected", "It benefits", "It is eaten"],
        1,
      ),
      finalAnswer: "It is not affected",
      steps: [
        s("Commensalism helps A", "A benefits.", "M1"),
        s("B is not harmed or helped", "Definition.", "A1"),
      ],
    }),
    vq({
      key: "sci9-eco-3",
      difficulty: "standard",
      prompt:
        "Use the table and the ten percent rule. How much energy in kJ is available to the lion?",
      diagram: energyTable,
      answer: { type: "numeric", value: 100, unit: "kJ" },
      finalAnswer: "100 kJ",
      steps: [
        s("Only 10% passes on: $1000\\times0.1$", "Ten percent rule.", "M1"),
        s("$=100$ kJ", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci9-eco-4",
      difficulty: "standard",
      prompt:
        "Use the table and the ten percent rule. How much energy in kJ reaches the hawk?",
      diagram: farmEnergyTable,
      answer: { type: "numeric", value: 50, unit: "kJ" },
      finalAnswer: "50 kJ",
      steps: [
        s("Rat: $50000\\times0.1=5000$", "Level 2.", "M1"),
        s("Snake: $5000\\times0.1=500$", "Level 3.", "M1"),
        s("Hawk: $500\\times0.1=50$ kJ", "Level 4.", "A1"),
      ],
    }),
    vq({
      key: "sci9-eco-5",
      difficulty: "standard",
      prompt: "Use the table. Why are there fewer lions than zebra?",
      diagram: pyramidTable,
      answer: mcq(
        [
          "Less energy is available at higher trophic levels",
          "Lions eat grass",
          "Zebra eat lions",
          "Lions cannot reproduce",
        ],
        0,
      ),
      finalAnswer: "Less energy is available at higher trophic levels",
      steps: [
        s(
          "Energy is lost at each level as heat and waste",
          "Only about 10% is passed on.",
          "M1",
        ),
        s(
          "So fewer top predators can be supported",
          "Numbers fall up the pyramid.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-eco-6",
      difficulty: "advanced",
      prompt: "Which action best protects the savanna ecosystem in Kenya?",
      diagram: img(
        IMG.savanna,
        "Savanna grassland with grazing animals",
        "Savanna ecosystem.",
      ),
      answer: mcq(
        [
          "Protecting parks and stopping poaching and illegal grazing",
          "Burning grassland every month",
          "Hunting predators to protect prey",
          "Cutting down acacia trees for charcoal",
        ],
        0,
      ),
      finalAnswer: "Protecting parks and stopping poaching and illegal grazing",
      steps: [
        s(
          "Parks and anti-poaching keep animals and their habitat safe",
          "Conservation.",
          "M1",
        ),
        s("This keeps food webs balanced", "Healthy ecosystem.", "A1"),
      ],
    }),
    vq({
      key: "sci9-eco-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows the carbon cycle. What is the part of the cycle marked ?",
      diagram: carbonCycleMissing,
      answer: mcq(
        [
          "Animals and plants die and are broken down by decomposers",
          "Plants absorb oxygen to make glucose",
          "Nitrogen is fixed by bacteria",
          "Energy is recycled to the Sun",
        ],
        0,
      ),
      finalAnswer: "Animals and plants die and are broken down by decomposers",
      steps: [
        s(
          "Carbon in dead matter must return to the cycle",
          "Decomposers feed on it.",
          "M1",
        ),
        s(
          "Decomposers break it down and respire, releasing carbon dioxide",
          "This leads to the respiration step.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

export const livingThings: StrandSeed = {
  slug: "living-things-and-the-environment",
  title: "Living Things and the Environment",
  subStrands: [
    {
      slug: "nutrition-in-plants",
      title: "Nutrition in plants",
      description:
        "How green plants make food by photosynthesis and what affects the rate.",
      concepts: [photosynthesis, factors],
    },
    {
      slug: "nutrition-in-animals",
      title: "Nutrition in animals",
      description: "Modes of nutrition, teeth and the human digestive system.",
      concepts: [teeth, digestion],
    },
    {
      slug: "reproduction-in-plants",
      title: "Reproduction in plants",
      description:
        "Flowers, pollination, fertilisation, seeds, fruits and dispersal.",
      concepts: [flower, seeds],
    },
    {
      slug: "interdependence-of-life",
      title: "The interdependence of life",
      description:
        "Food chains and webs, relationships between organisms, energy flow and conservation.",
      concepts: [webs, ecology],
    },
  ],
};
