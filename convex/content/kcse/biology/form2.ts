import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseBioF2ExpandA } from "./form2_expand_a.ts";
import { kcseBioF2ExpandB } from "./form2_expand_b.ts";

/* KCSE Form 2 Biology — old 8-4-4 syllabus.
 * Covers: photosynthesis and nutrition in plants, nutrition in animals,
 * transport in plants and animals, gas exchange, coordination and
 * response, and reproduction. */

/* ------------------------------------------------------------------ */
/* Nutrition in plants                                                  */
/* ------------------------------------------------------------------ */

const photosynthesis = makeConcept({
  slug: "photosynthesis",
  title: "Photosynthesis in green plants",
  summary:
    "Describe the process of photosynthesis, its raw materials, conditions and products, and the factors that affect its rate.",
  lesson: {
    objectives: [
      "State the word and chemical equations for photosynthesis",
      "Identify the raw materials, conditions and products",
      "Explain how light intensity, temperature and carbon dioxide affect the rate",
    ],
    explanation: [
      "Photosynthesis is the process by which green plants manufacture food using light energy. It occurs in the chloroplasts, which contain the green pigment chlorophyll.",
      "The word equation is: carbon dioxide + water →(light energy, chlorophyll) glucose + oxygen. The raw materials are carbon dioxide (from air, entering through stomata) and water (absorbed by roots); light energy and chlorophyll are the conditions; glucose and oxygen are the products.",
      "The rate of photosynthesis increases with light intensity up to a point, increases with temperature up to about 40°C (then enzymes denature), and increases with carbon dioxide concentration. At night photosynthesis stops because there is no light.",
    ],
    keyFacts: [
      {
        title: "Site",
        statement: "Chloroplasts — contain chlorophyll.",
      },
      {
        title: "Equation",
        statement: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light energy, chlorophyll).",
      },
      {
        title: "Raw materials",
        statement: "Carbon dioxide (via stomata) and water (via roots).",
      },
      {
        title: "Products",
        statement: "Glucose (food) and oxygen (released).",
      },
      {
        title: "Limiting factors",
        statement:
          "Light intensity, temperature, carbon dioxide concentration.",
      },
    ],
    workedExample: {
      problem: "Write the word equation for photosynthesis.",
      steps: [
        "Reactants: carbon dioxide and water.",
        "Conditions: light energy and chlorophyll.",
        "Products: glucose and oxygen.",
      ],
      answer:
        "Carbon dioxide + water → glucose + oxygen (light energy, chlorophyll).",
    },
    commonMistakes: [
      "Saying photosynthesis occurs in all plant cells — only cells with chlorophyll",
      "Confusing the products (glucose and oxygen, not carbon dioxide)",
      "Forgetting that light is required — it does not happen at night",
    ],
    realLifeLink:
      "All food chains begin with photosynthesis — nearly every organism on Earth depends directly or indirectly on the glucose plants make.",
  },
  principles: [
    {
      kind: "definition",
      title: "Photosynthesis",
      statement:
        "The process by which green plants use light energy to convert carbon dioxide and water into glucose and oxygen.",
    },
    {
      kind: "formula",
      title: "Photosynthesis equation",
      statement: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bio-photo-1",
      difficulty: "foundation",
      prompt: "In which part of the plant does photosynthesis mainly occur?",
      answer: {
        type: "mcq",
        options: ["Roots", "Leaves (chloroplasts)", "Stem", "Flowers"],
        correctIndex: 1,
      },
      finalAnswer: "Leaves — specifically the chloroplasts.",
      steps: [
        s(
          "Chloroplasts containing chlorophyll are concentrated in leaves.",
          "Chlorophyll is needed for photosynthesis.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-photo-2",
      difficulty: "foundation",
      prompt: "Name the two raw materials needed for photosynthesis.",
      answer: {
        type: "text",
        accepted: [
          "carbon dioxide and water",
          "CO2 and water",
          "carbon dioxide, water",
        ],
      },
      finalAnswer: "Carbon dioxide and water.",
      steps: [
        s(
          "Carbon dioxide enters through stomata; water is absorbed by roots.",
          "Both are reactants in the equation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-photo-3",
      difficulty: "standard",
      prompt: "Write the word equation for photosynthesis.",
      answer: {
        type: "text",
        accepted: [
          "carbon dioxide + water → glucose + oxygen",
          "carbon dioxide and water produce glucose and oxygen",
          "CO2 + water → glucose + oxygen",
        ],
      },
      finalAnswer:
        "Carbon dioxide + water →(light, chlorophyll) glucose + oxygen.",
      steps: [
        s("Reactants: carbon dioxide and water.", "Identify reactants.", "M1"),
        s(
          "Products: glucose and oxygen; conditions: light and chlorophyll.",
          "Identify products and conditions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-photo-4",
      difficulty: "standard",
      prompt: "State two factors that affect the rate of photosynthesis.",
      answer: {
        type: "text",
        accepted: [
          "light intensity and temperature",
          "light intensity, temperature, carbon dioxide",
          "light, temperature, CO2",
        ],
      },
      finalAnswer:
        "Light intensity, temperature and carbon dioxide concentration.",
      steps: [
        s(
          "Light, temperature and carbon dioxide are the main limiting factors.",
          "Recall the factors.",
          "B1",
        ),
        s("Any two of the three are acceptable.", "Name two.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-bio-photo-5",
      difficulty: "advanced",
      prompt:
        "A plant is kept in a dark cupboard for two days. Explain what happens to its rate of photosynthesis and why.",
      answer: {
        type: "text",
        accepted: [
          "rate drops to zero because light is essential — no light means no photosynthesis",
          "photosynthesis stops in the dark because light energy is required",
        ],
      },
      finalAnswer:
        "Photosynthesis stops completely — light energy is essential for the process.",
      steps: [
        s(
          "Light energy is a necessary condition for photosynthesis.",
          "Light is required.",
          "M1",
        ),
        s(
          "In darkness there is no light energy, so glucose cannot be manufactured.",
          "Consequence of darkness.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Nutrition in animals                                                 */
/* ------------------------------------------------------------------ */

const nutritionInAnimals = makeConcept({
  slug: "nutrition-in-animals",
  title: "Nutrition in animals",
  summary:
    "Describe the modes of nutrition in animals and the human alimentary canal with its digestive processes.",
  lesson: {
    objectives: [
      "Distinguish autotrophic and heterotrophic nutrition",
      "Describe the main types of heterotrophic nutrition",
      "Trace food through the alimentary canal and name digestive enzymes",
    ],
    explanation: [
      "Animals are heterotrophs — they cannot manufacture their own food and must obtain it from other organisms. Modes include holozoic (ingesting solid food, e.g. humans), saprophytic (feeding on dead organic matter, e.g. fungi) and parasitic (living on or in a host, e.g. tapeworms).",
      "The human alimentary canal is a long tube: mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus. Food is pushed along by peristalsis (wave-like muscle contractions).",
      "Digestion begins in the mouth where amylase (ptyalin) in saliva breaks starch into sugar. In the stomach, hydrochloric acid kills bacteria and pepsin digests proteins. In the small intestine, bile emulsifies fats and enzymes (trypsin, lipase) complete digestion; villi absorb the products into the blood.",
    ],
    keyFacts: [
      {
        title: "Heterotrophs",
        statement:
          "Animals cannot make food — holozoic, saprophytic, parasitic.",
      },
      {
        title: "Alimentary canal",
        statement:
          "Mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus.",
      },
      {
        title: "Enzymes",
        statement:
          "Amylase (starch), pepsin (protein), lipase (fats), trypsin (protein).",
      },
      {
        title: "Absorption",
        statement: "Villi in the small intestine absorb digested food.",
      },
    ],
    workedExample: {
      problem: "Where does most digestion and absorption of food occur?",
      steps: [
        "Most chemical digestion finishes in the small intestine.",
        "Villi there absorb the products into the bloodstream.",
      ],
      answer: "The small intestine.",
    },
    commonMistakes: [
      "Saying animals are autotrophs — they are heterotrophs",
      "Forgetting bile emulsifies fats (does not digest them)",
      "Confusing peristalsis with digestion",
    ],
    realLifeLink:
      "Understanding digestion explains dietary advice — fibre aids peristalsis, vitamins are absorbed in the small intestine.",
  },
  principles: [
    {
      kind: "definition",
      title: "Heterotrophic nutrition",
      statement:
        "Nutrition in which organisms obtain food from other organisms — they cannot synthesise it.",
    },
    {
      kind: "law",
      title: "Peristalsis",
      statement:
        "Food is moved through the alimentary canal by wave-like muscular contractions.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bio-nutan-1",
      difficulty: "foundation",
      prompt: "Animals are classified as:",
      answer: {
        type: "mcq",
        options: [
          "Autotrophs",
          "Heterotrophs",
          "Saprophytes only",
          "Parasites only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Heterotrophs.",
      steps: [
        s(
          "Heterotrophs cannot manufacture their own food.",
          "Definition of heterotroph.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-nutan-2",
      difficulty: "foundation",
      prompt: "Name the enzyme in saliva that begins starch digestion.",
      answer: {
        type: "text",
        accepted: ["amylase", "ptyalin", "salivary amylase"],
      },
      finalAnswer: "Amylase (ptyalin).",
      steps: [s("Saliva contains amylase.", "Enzyme in saliva.", "B1")],
    }),
    vq({
      key: "kcse-f2-bio-nutan-3",
      difficulty: "standard",
      prompt:
        "Trace the path of food through the human alimentary canal in order.",
      answer: {
        type: "text",
        accepted: [
          "mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus",
          "mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus",
        ],
      },
      finalAnswer:
        "Mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus.",
      steps: [
        s(
          "Food enters the mouth, passes down the oesophagus to the stomach.",
          "First part of the canal.",
          "M1",
        ),
        s(
          "Then small intestine, large intestine, rectum and anus.",
          "Second part of the canal.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-nutan-4",
      difficulty: "standard",
      prompt: "What is the role of bile in digestion?",
      answer: {
        type: "text",
        accepted: [
          "it emulsifies fats — breaks them into smaller droplets",
          "emulsifies fats",
          "breaks fats into smaller droplets for lipase",
        ],
      },
      finalAnswer: "Bile emulsifies fats into smaller droplets.",
      steps: [
        s(
          "Bile is produced by the liver and stored in the gall bladder.",
          "Source of bile.",
          "M1",
        ),
        s(
          "Emulsification increases the surface area for fat digestion by lipase.",
          "Function of bile.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-nutan-5",
      difficulty: "advanced",
      prompt:
        "A student claims 'the stomach digests all food completely'. Explain why this is wrong.",
      answer: {
        type: "text",
        accepted: [
          "most digestion and absorption occur in the small intestine; the stomach only begins protein digestion",
          "digestion continues in the small intestine — stomach only starts it",
        ],
      },
      finalAnswer:
        "Digestion is completed in the small intestine, not the stomach.",
      steps: [
        s(
          "The stomach mainly digests proteins with pepsin and HCl.",
          "Role of the stomach.",
          "M1",
        ),
        s(
          "Carbohydrate and fat digestion finish in the small intestine, where absorption occurs.",
          "Role of the small intestine.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Transport in plants                                                  */
/* ------------------------------------------------------------------ */

const transportInPlants = makeConcept({
  slug: "transport-in-plants",
  title: "Transport in plants",
  summary:
    "Describe how water and minerals move through xylem, how food moves through phloem, and the role of transpiration.",
  lesson: {
    objectives: [
      "Distinguish xylem and phloem tissues",
      "Explain transpiration pull and root pressure",
      "Describe translocation of food through the phloem",
    ],
    explanation: [
      "Plants have two transport tissues. Xylem carries water and dissolved minerals upward from roots to leaves — a one-way, dead-tissue pathway. Phloem carries manufactured food (sugars) from leaves to other parts — a two-way, living-tissue pathway.",
      "Water movement is driven by transpiration pull: water evaporates from leaf surfaces through stomata, creating suction that pulls water up the xylem. Root pressure also pushes water upward. Cohesion (water molecules sticking together) and adhesion (water sticking to xylem walls) keep the water column continuous.",
      "Translocation is the movement of food through the phloem from sources (leaves, where food is made) to sinks (roots, fruits, growing tissues). It requires energy and occurs in living sieve tube cells.",
    ],
    keyFacts: [
      {
        title: "Xylem",
        statement:
          "Dead tissue; carries water and minerals upward, root → leaf.",
      },
      {
        title: "Phloem",
        statement:
          "Living tissue; carries food (sugars) both ways, leaf → other parts.",
      },
      {
        title: "Transpiration",
        statement:
          "Water loss from leaves through stomata — drives upward water movement.",
      },
      {
        title: "Translocation",
        statement: "Movement of food through phloem from source to sink.",
      },
    ],
    workedExample: {
      problem:
        "Which tissue carries water up a plant, and what force mainly drives it?",
      steps: [
        "Water travels in the xylem.",
        "Transpiration pull (evaporation from leaves) is the main force.",
      ],
      answer: "Xylem; transpiration pull.",
    },
    commonMistakes: [
      "Saying phloem carries water — it carries food",
      "Confusing transpiration (water loss) with translocation (food movement)",
      "Forgetting xylem is dead tissue and phloem is living",
    ],
    realLifeLink:
      "Transpiration explains why plants wilt in hot, dry weather and why watering is most effective in the morning.",
  },
  principles: [
    {
      kind: "definition",
      title: "Transpiration",
      statement: "The loss of water vapour from plant leaves through stomata.",
    },
    {
      kind: "definition",
      title: "Translocation",
      statement:
        "The transport of food through the phloem from sources to sinks.",
    },
    {
      kind: "property",
      title: "Xylem vs phloem",
      statement:
        "Xylem: dead, water upward. Phloem: living, food both directions.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bio-transp-1",
      difficulty: "foundation",
      prompt: "Which tissue carries water and minerals up a plant?",
      answer: {
        type: "mcq",
        options: ["Phloem", "Xylem", "Cortex", "Pith"],
        correctIndex: 1,
      },
      finalAnswer: "Xylem.",
      steps: [s("Xylem transports water upward.", "Tissue function.", "B1")],
    }),
    vq({
      key: "kcse-f2-bio-transp-2",
      difficulty: "foundation",
      prompt: "What is the main force that pulls water up the xylem?",
      answer: {
        type: "text",
        accepted: [
          "transpiration pull",
          "transpiration",
          "suction from transpiration",
        ],
      },
      finalAnswer: "Transpiration pull.",
      steps: [
        s(
          "Water evaporates from leaves, creating suction that pulls water up.",
          "Mechanism of ascent of sap.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-transp-3",
      difficulty: "standard",
      prompt: "Distinguish between transpiration and translocation.",
      answer: {
        type: "text",
        accepted: [
          "transpiration is water loss from leaves; translocation is food movement through phloem",
          "transpiration = water vapour loss; translocation = food transport",
        ],
      },
      finalAnswer:
        "Transpiration = water loss from leaves; translocation = food movement through phloem.",
      steps: [
        s(
          "Transpiration is the evaporation of water through stomata.",
          "Define transpiration.",
          "M1",
        ),
        s(
          "Translocation is the movement of food (sugars) through the phloem to sinks.",
          "Define translocation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-transp-4",
      difficulty: "standard",
      prompt: "State two differences between xylem and phloem tissue.",
      answer: {
        type: "text",
        accepted: [
          "xylem is dead and carries water up; phloem is living and carries food both ways",
          "xylem: dead, water, upward; phloem: living, food, both directions",
        ],
      },
      finalAnswer:
        "Xylem is dead and carries water upward; phloem is living and carries food in both directions.",
      steps: [
        s(
          "Xylem consists of dead cells and transports water and minerals upward only.",
          "Xylem features.",
          "M1",
        ),
        s(
          "Phloem consists of living sieve tubes and transports food in both directions.",
          "Phloem features.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-transp-5",
      difficulty: "advanced",
      prompt:
        "A plant wilts on a hot, dry day. Explain the connection between transpiration and wilting.",
      answer: {
        type: "text",
        accepted: [
          "high transpiration rate loses water faster than roots absorb it; loss of turgor causes wilting",
          "transpiration exceeds water uptake → cells lose turgor → plant wilts",
        ],
      },
      finalAnswer:
        "Transpiration exceeds water absorption, cells lose turgor pressure, and the plant wilts.",
      steps: [
        s(
          "Heat and dry air increase the transpiration rate from leaves.",
          "Rate increases.",
          "M1",
        ),
        s(
          "Water loss exceeds root absorption; cells lose turgor and the plant droops.",
          "Mechanism of wilting.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Transport in animals                                                 */
/* ------------------------------------------------------------------ */

const transportInAnimals = makeConcept({
  slug: "transport-in-animals",
  title: "Transport in animals",
  summary:
    "Describe the human circulatory system: the heart, blood vessels and the double circulation of blood.",
  lesson: {
    objectives: [
      "Identify the components of the circulatory system",
      "Describe the structure and function of the heart",
      "Explain double circulation and the roles of arteries, veins and capillaries",
    ],
    explanation: [
      "The circulatory system transports oxygen, nutrients, hormones and wastes. Its main parts are the heart (a muscular pump), blood vessels (arteries, veins, capillaries) and blood (a fluid tissue containing red blood cells, white blood cells, platelets and plasma).",
      "The human heart has four chambers: two atria (receiving chambers) and two ventricles (pumping chambers). The right side pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body. This is called double circulation.",
      "Arteries carry blood away from the heart (usually oxygenated, except the pulmonary artery); veins carry blood back to the heart (usually deoxygenated, except the pulmonary vein); capillaries are microscopic vessels where exchange of gases and nutrients occurs.",
    ],
    keyFacts: [
      {
        title: "Heart chambers",
        statement: "Two atria (receive) and two ventricles (pump).",
      },
      {
        title: "Double circulation",
        statement:
          "Right side → lungs → left side → body (pulmonary + systemic).",
      },
      {
        title: "Arteries",
        statement: "Carry blood away from the heart; thick muscular walls.",
      },
      {
        title: "Veins",
        statement: "Carry blood to the heart; have valves to prevent backflow.",
      },
      {
        title: "Capillaries",
        statement: "Microscopic; site of exchange between blood and tissues.",
      },
    ],
    workedExample: {
      problem: "Why is the left ventricular wall thicker than the right?",
      steps: [
        "The left ventricle pumps blood to the whole body.",
        "Greater distance and pressure require thicker muscle.",
      ],
      answer:
        "It must generate enough pressure to pump blood to all body tissues.",
    },
    commonMistakes: [
      "Saying arteries always carry oxygenated blood — the pulmonary artery carries deoxygenated blood",
      "Confusing atria (receive) with ventricles (pump)",
      "Thinking veins have no valves",
    ],
    realLifeLink:
      "Exercise raises heart rate because muscles need more oxygen; smokers damage arteries, raising blood pressure.",
  },
  principles: [
    {
      kind: "definition",
      title: "Double circulation",
      statement:
        "Blood passes through the heart twice per complete circuit — once to the lungs and once to the body.",
    },
    {
      kind: "property",
      title: "Blood vessel types",
      statement:
        "Arteries: away from heart, thick walls. Veins: to heart, valves. Capillaries: exchange.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bio-circ-1",
      difficulty: "foundation",
      prompt: "How many chambers does the human heart have?",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "Four chambers.",
      steps: [s("Two atria and two ventricles.", "Heart structure.", "B1")],
    }),
    vq({
      key: "kcse-f2-bio-circ-2",
      difficulty: "foundation",
      prompt: "Which blood vessels carry blood away from the heart?",
      answer: {
        type: "mcq",
        options: ["Veins", "Capillaries", "Arteries", "Venules"],
        correctIndex: 2,
      },
      finalAnswer: "Arteries.",
      steps: [
        s(
          "Arteries carry blood away from the heart.",
          "Vessel function.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-circ-3",
      difficulty: "standard",
      prompt: "Explain what is meant by 'double circulation'.",
      answer: {
        type: "text",
        accepted: [
          "blood passes through the heart twice — once to the lungs for oxygenation and once to the body",
          "two circuits: pulmonary (heart-lungs) and systemic (heart-body)",
        ],
      },
      finalAnswer:
        "Blood circulates twice: heart → lungs → heart → body → heart.",
      steps: [
        s(
          "The right side pumps blood to the lungs (pulmonary circuit).",
          "First circuit.",
          "M1",
        ),
        s(
          "The left side pumps oxygenated blood to the body (systemic circuit), then it returns.",
          "Second circuit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-circ-4",
      difficulty: "standard",
      prompt: "State the function of capillaries.",
      answer: {
        type: "text",
        accepted: [
          "exchange of gases, nutrients and wastes between blood and tissues",
          "site of exchange between blood and body cells",
          "where oxygen and nutrients diffuse into tissues",
        ],
      },
      finalAnswer:
        "Capillaries are the site of exchange between blood and tissues.",
      steps: [
        s(
          "Their thin walls allow diffusion of gases and nutrients.",
          "Structural adaptation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-circ-5",
      difficulty: "advanced",
      prompt: "Explain why veins contain valves but arteries do not need them.",
      answer: {
        type: "text",
        accepted: [
          "veins carry blood at low pressure against gravity; valves prevent backflow; arterial pressure is high enough to keep blood moving",
          "valves prevent backflow in low-pressure veins; arteries have high pressure",
        ],
      },
      finalAnswer:
        "Veins have low pressure and fight gravity, so valves prevent backflow; arterial pressure is high.",
      steps: [
        s(
          "Blood in veins flows slowly and must travel upward against gravity.",
          "Low-pressure system.",
          "M1",
        ),
        s(
          "Valves close to stop backflow; arteries have high pressure from the heart, so valves are unnecessary.",
          "Why arteries lack valves.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Gas exchange and respiration                                         */
/* ------------------------------------------------------------------ */

const gasExchange = makeConcept({
  slug: "gas-exchange",
  title: "Gas exchange and respiration",
  summary:
    "Distinguish breathing from respiration, describe aerobic respiration, and identify gas exchange surfaces in plants and animals.",
  lesson: {
    objectives: [
      "Distinguish breathing from respiration",
      "Write the equation for aerobic respiration",
      "Identify gas exchange surfaces in leaves and animals",
    ],
    explanation: [
      "Breathing is the mechanical process of moving air in and out of the body — it is physical. Respiration is the chemical release of energy from food molecules — it happens inside cells. Photosynthesis and respiration are opposite processes.",
      "Aerobic respiration releases energy using oxygen: glucose + oxygen → carbon dioxide + water + energy. It occurs in the mitochondria of cells.",
      "Gas exchange surfaces are adapted for diffusion: in plants, the stomata in leaves; in animals, the alveoli in lungs (huge surface area, thin walls, moist lining), gills in fish, and tracheal tubes in insects.",
    ],
    keyFacts: [
      {
        title: "Breathing vs respiration",
        statement:
          "Breathing = mechanical air movement; respiration = chemical energy release.",
      },
      {
        title: "Aerobic respiration",
        statement:
          "Glucose + oxygen → carbon dioxide + water + energy (mitochondria).",
      },
      {
        title: "Alveoli",
        statement:
          "Air sacs with huge surface area — site of gas exchange in lungs.",
      },
      {
        title: "Stomata",
        statement: "Pores in leaves for gas exchange in plants.",
      },
    ],
    workedExample: {
      problem: "Write the word equation for aerobic respiration.",
      steps: [
        "Reactants: glucose and oxygen.",
        "Products: carbon dioxide, water and energy.",
      ],
      answer: "Glucose + oxygen → carbon dioxide + water + energy.",
    },
    commonMistakes: [
      "Confusing breathing (lungs) with respiration (cells)",
      "Saying respiration produces oxygen — it consumes it",
      "Forgetting alveoli are the exchange surface",
    ],
    realLifeLink:
      "Smoking damages alveoli and reduces gas exchange; athletes train to improve oxygen delivery to respiring cells.",
  },
  principles: [
    {
      kind: "definition",
      title: "Aerobic respiration",
      statement:
        "The release of energy from glucose using oxygen, producing carbon dioxide and water.",
    },
    {
      kind: "property",
      title: "Gas exchange surfaces",
      statement:
        "Large surface area, thin walls and moist lining maximise diffusion.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bio-gas-1",
      difficulty: "foundation",
      prompt: "Which of these is a chemical process rather than mechanical?",
      answer: {
        type: "mcq",
        options: ["Breathing", "Respiration", "Inhaling", "Exhaling"],
        correctIndex: 1,
      },
      finalAnswer: "Respiration.",
      steps: [
        s(
          "Respiration releases energy chemically inside cells; the others are mechanical.",
          "Distinguish the processes.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-gas-2",
      difficulty: "foundation",
      prompt: "Write the word equation for aerobic respiration.",
      answer: {
        type: "text",
        accepted: [
          "glucose + oxygen → carbon dioxide + water + energy",
          "glucose and oxygen produce carbon dioxide, water and energy",
        ],
      },
      finalAnswer: "Glucose + oxygen → carbon dioxide + water + energy.",
      steps: [
        s("Reactants: glucose and oxygen.", "Identify reactants.", "M1"),
        s(
          "Products: carbon dioxide, water, energy.",
          "Identify products.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-gas-3",
      difficulty: "standard",
      prompt:
        "Name the structures in the lungs where gas exchange takes place.",
      answer: {
        type: "text",
        accepted: ["alveoli", "the alveoli", "air sacs"],
      },
      finalAnswer: "The alveoli.",
      steps: [
        s(
          "Alveoli are tiny air sacs with enormous surface area.",
          "Structure adapted for exchange.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-gas-4",
      difficulty: "standard",
      prompt:
        "State two features of alveoli that make them efficient for gas exchange.",
      answer: {
        type: "text",
        accepted: [
          "large surface area and thin walls",
          "thin walls, large surface area, moist lining",
          "large surface area, thin walls, good blood supply",
        ],
      },
      finalAnswer:
        "Large surface area and very thin walls (also moist lining).",
      steps: [
        s(
          "Millions of alveoli give a huge surface area for diffusion.",
          "Surface area.",
          "M1",
        ),
        s(
          "Walls are one cell thick, so gases diffuse quickly; a moist lining dissolves gases.",
          "Thin walls and moisture.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-gas-5",
      difficulty: "advanced",
      prompt:
        "Explain why photosynthesis and respiration are described as opposite processes.",
      answer: {
        type: "text",
        accepted: [
          "photosynthesis uses CO2 and water to make glucose and O2; respiration uses glucose and O2 to make CO2 and water",
          "they are reverses: photosynthesis stores energy, respiration releases it",
        ],
      },
      finalAnswer:
        "Photosynthesis makes glucose and oxygen from CO₂ and water; respiration reverses this, releasing energy.",
      steps: [
        s(
          "Photosynthesis: CO₂ + H₂O → glucose + O₂ (stores energy).",
          "Photosynthesis direction.",
          "M1",
        ),
        s(
          "Respiration: glucose + O₂ → CO₂ + H₂O + energy (releases energy).",
          "Respiration direction.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Coordination and response                                            */
/* ------------------------------------------------------------------ */

const coordinationAndResponse = makeConcept({
  slug: "coordination-and-response",
  title: "Coordination and response",
  summary:
    "Describe the human nervous system and hormonal coordination, and how they produce responses to stimuli.",
  lesson: {
    objectives: [
      "Identify the parts of the nervous system",
      "Describe the reflex arc",
      "Explain hormonal coordination using examples",
    ],
    explanation: [
      "Coordination means detecting changes (stimuli) and producing appropriate responses. Animals use two systems: the nervous system (fast, electrical, short-lived) and the hormonal (endocrine) system (slow, chemical, long-lasting).",
      "The nervous system consists of the brain, spinal cord and nerves. A reflex arc is the rapid automatic pathway: receptor → sensory neurone → spinal cord → motor neurone → effector. It protects the body — e.g. pulling your hand from a hot surface before you feel pain.",
      "Hormones are chemical messengers secreted by endocrine glands into the blood. Examples: insulin controls blood sugar, adrenaline prepares the body for action ('fight or flight'), and growth hormone controls development.",
    ],
    keyFacts: [
      {
        title: "Nervous system",
        statement: "Brain + spinal cord + nerves; fast electrical signals.",
      },
      {
        title: "Reflex arc",
        statement:
          "Receptor → sensory neurone → spinal cord → motor neurone → effector.",
      },
      {
        title: "Hormonal system",
        statement: "Glands secrete hormones into blood; slow but long-lasting.",
      },
      {
        title: "Adrenaline",
        statement:
          "Prepares the body for action — increases heart rate, blood pressure.",
      },
    ],
    workedExample: {
      problem: "List the parts of a reflex arc in order.",
      steps: [
        "Stimulus detected by receptor.",
        "Signal travels via sensory neurone to spinal cord, then motor neurone to effector.",
      ],
      answer:
        "Receptor → sensory neurone → spinal cord → motor neurone → effector.",
    },
    commonMistakes: [
      "Thinking the brain is always involved in reflexes — simple reflexes bypass it",
      "Confusing hormones (chemical, slow) with nerves (electrical, fast)",
      "Forgetting effectors are muscles or glands",
    ],
    realLifeLink:
      "Adrenaline kicks in during emergencies; insulin balance explains why diabetics monitor blood sugar.",
  },
  principles: [
    {
      kind: "definition",
      title: "Reflex action",
      statement:
        "An automatic, rapid response to a stimulus that does not require conscious thought.",
    },
    {
      kind: "principle",
      title: "Two coordination systems",
      statement:
        "Nervous: fast, electrical, short-lived. Hormonal: slow, chemical, long-lasting.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bio-coord-1",
      difficulty: "foundation",
      prompt: "Which system gives faster responses — nervous or hormonal?",
      answer: {
        type: "mcq",
        options: ["Hormonal", "Nervous", "Both equal", "Neither"],
        correctIndex: 1,
      },
      finalAnswer: "Nervous.",
      steps: [
        s(
          "Nervous signals are electrical and nearly instant; hormones travel in blood slowly.",
          "Compare speeds.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-coord-2",
      difficulty: "foundation",
      prompt: "Name the hormone that controls blood sugar levels.",
      answer: {
        type: "text",
        accepted: ["insulin", "the hormone insulin"],
      },
      finalAnswer: "Insulin.",
      steps: [s("Insulin lowers blood sugar.", "Hormone function.", "B1")],
    }),
    vq({
      key: "kcse-f2-bio-coord-3",
      difficulty: "standard",
      prompt:
        "Arrange the reflex arc in order: effector, receptor, motor neurone, sensory neurone, spinal cord.",
      answer: {
        type: "text",
        accepted: [
          "receptor, sensory neurone, spinal cord, motor neurone, effector",
          "receptor → sensory neurone → spinal cord → motor neurone → effector",
        ],
      },
      finalAnswer:
        "Receptor → sensory neurone → spinal cord → motor neurone → effector.",
      steps: [
        s(
          "The receptor detects the stimulus and sends a signal to the spinal cord.",
          "First half of the arc.",
          "M1",
        ),
        s(
          "The spinal cord relays to the motor neurone, which triggers the effector.",
          "Second half of the arc.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-coord-4",
      difficulty: "standard",
      prompt: "What is the role of adrenaline in the body?",
      answer: {
        type: "text",
        accepted: [
          "prepares the body for action — increases heart rate and blood pressure",
          "fight or flight response; increases heart rate, breathing rate",
          "prepares body for emergency action",
        ],
      },
      finalAnswer: "Adrenaline prepares the body for action (fight or flight).",
      steps: [
        s(
          "Secreted in emergencies to boost heart rate, breathing and alertness.",
          "Hormone function.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-coord-5",
      difficulty: "advanced",
      prompt:
        "Explain why a reflex action is faster than a voluntary response to the same stimulus.",
      answer: {
        type: "text",
        accepted: [
          "the reflex arc goes through the spinal cord only, not the brain, so fewer synapses and no conscious processing",
          "reflexes bypass the brain — shorter pathway, no conscious thought needed",
        ],
      },
      finalAnswer:
        "The reflex pathway is shorter — it goes through the spinal cord without conscious brain processing.",
      steps: [
        s(
          "Voluntary responses must travel to the brain for conscious decision-making.",
          "Longer voluntary pathway.",
          "M1",
        ),
        s(
          "Reflexes are processed in the spinal cord directly — fewer steps, faster reaction, protective.",
          "Shorter reflex pathway.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Reproduction                                                         */
/* ------------------------------------------------------------------ */

const reproduction = makeConcept({
  slug: "reproduction",
  title: "Reproduction in plants and animals",
  summary:
    "Distinguish asexual and sexual reproduction, and describe reproduction in flowering plants and humans.",
  lesson: {
    objectives: [
      "Distinguish asexual from sexual reproduction",
      "Describe the structure and function of flower parts",
      "Outline human reproduction and fertilisation",
    ],
    explanation: [
      "Asexual reproduction produces offspring from one parent without gametes — offspring are genetically identical (e.g. budding in yeast, runners in strawberries, cuttings). Sexual reproduction involves two parents and the fusion of male and female gametes, producing genetically varied offspring.",
      "In flowering plants, the flower contains the reproductive organs: the stamen (anther produces pollen; filament supports it) and the carpel/pistil (stigma receives pollen, style is the tube, ovary contains ovules). Pollination transfers pollen to the stigma; fertilisation joins pollen nucleus with ovule nucleus to form a seed inside a fruit.",
      "In humans, the male gamete (sperm) is produced in the testes; the female gamete (ovum) in the ovaries. Fertilisation usually occurs in the oviduct; the zygote implants in the uterus and develops into an embryo, nourished by the placenta.",
    ],
    keyFacts: [
      {
        title: "Asexual",
        statement: "One parent, no gametes, genetically identical offspring.",
      },
      {
        title: "Sexual",
        statement: "Two parents, gametes fuse, genetically varied offspring.",
      },
      {
        title: "Flower parts",
        statement:
          "Stamen: anther + filament. Carpel: stigma + style + ovary (ovules).",
      },
      {
        title: "Pollination",
        statement: "Transfer of pollen from anther to stigma.",
      },
      {
        title: "Fertilisation",
        statement: "Fusion of male and female nuclei → zygote → seed/embryo.",
      },
    ],
    workedExample: {
      problem: "Name the male and female parts of a flower.",
      steps: [
        "Male: stamen (anther + filament).",
        "Female: carpel (stigma + style + ovary + ovules).",
      ],
      answer: "Stamen (male); carpel (female).",
    },
    commonMistakes: [
      "Confusing pollination (pollen transfer) with fertilisation (nuclei fusion)",
      "Saying asexual offspring are all different — they are identical",
      "Forgetting seeds form inside the ovary which becomes the fruit",
    ],
    realLifeLink:
      "Plant breeding relies on controlled pollination; understanding human reproduction underpins health education.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sexual reproduction",
      statement:
        "Reproduction involving the fusion of male and female gametes from two parents.",
    },
    {
      kind: "definition",
      title: "Pollination",
      statement:
        "The transfer of pollen grains from the anther to the stigma of a flower.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bio-repro-1",
      difficulty: "foundation",
      prompt:
        "Which type of reproduction produces genetically identical offspring?",
      answer: {
        type: "mcq",
        options: [
          "Sexual reproduction",
          "Asexual reproduction",
          "Fertilisation",
          "Pollination",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Asexual reproduction.",
      steps: [
        s(
          "Asexual reproduction uses one parent — no gametes — so offspring are clones.",
          "Definition of asexual reproduction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-repro-2",
      difficulty: "foundation",
      prompt: "Name the male reproductive part of a flower.",
      answer: {
        type: "text",
        accepted: ["stamen", "the stamen", "anther and filament"],
      },
      finalAnswer: "The stamen (anther + filament).",
      steps: [
        s("The stamen produces pollen in its anther.", "Male part.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f2-bio-repro-3",
      difficulty: "standard",
      prompt: "Distinguish between pollination and fertilisation.",
      answer: {
        type: "text",
        accepted: [
          "pollination is transfer of pollen to the stigma; fertilisation is fusion of male and female nuclei",
          "pollination = pollen transfer; fertilisation = nuclei fusion",
        ],
      },
      finalAnswer:
        "Pollination transfers pollen to the stigma; fertilisation is the fusion of nuclei.",
      steps: [
        s(
          "Pollination moves pollen from anther to stigma — it is transport, not fusion.",
          "Define pollination.",
          "M1",
        ),
        s(
          "Fertilisation joins the male and female nuclei inside the ovule to form a zygote.",
          "Define fertilisation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-repro-4",
      difficulty: "standard",
      prompt: "Where in the human body does fertilisation usually occur?",
      answer: {
        type: "text",
        accepted: [
          "in the oviduct",
          "the oviduct/fallopian tube",
          "oviduct (fallopian tube)",
        ],
      },
      finalAnswer: "In the oviduct (fallopian tube).",
      steps: [
        s(
          "Sperm meets the ovum in the oviduct after ovulation.",
          "Site of fertilisation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bio-repro-5",
      difficulty: "advanced",
      prompt:
        "Explain two advantages of sexual reproduction over asexual reproduction.",
      answer: {
        type: "text",
        accepted: [
          "produces genetic variation so offspring can adapt to changing environments; combines traits from two parents",
          "variation increases survival chances; avoids accumulation of harmful mutations",
        ],
      },
      finalAnswer:
        "Sexual reproduction creates genetic variation, improving adaptation to changing environments.",
      steps: [
        s(
          "Fusion of gametes from two parents produces varied offspring.",
          "Source of variation.",
          "M1",
        ),
        s(
          "Variation increases the chance that some offspring survive environmental changes or disease.",
          "Advantage of variation.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 2 Biology seed, kept separate from CBE grades. */
export const kcseBiologyForm2: GradeSeed = {
  subject: "kcse-biology",
  grade: 2,
  strands: [
    {
      slug: "nutrition",
      title: "Nutrition",
      subStrands: [
        {
          slug: "photosynthesis",
          title: "Photosynthesis",
          description:
            "The process, equation, raw materials, products and limiting factors.",
          concepts: [photosynthesis],
        },
        {
          slug: "nutrition-in-animals",
          title: "Nutrition in animals",
          description: "Modes of nutrition and the human alimentary canal.",
          concepts: [nutritionInAnimals],
        },
      ],
    },
    {
      slug: "transport",
      title: "Transport",
      subStrands: [
        {
          slug: "transport-in-plants",
          title: "Transport in plants",
          description: "Xylem, phloem, transpiration and translocation.",
          concepts: [transportInPlants],
        },
        {
          slug: "transport-in-animals",
          title: "Transport in animals",
          description:
            "The circulatory system: heart, blood vessels and double circulation.",
          concepts: [transportInAnimals],
        },
      ],
    },
    {
      slug: "respiration",
      title: "Respiration and Gas Exchange",
      subStrands: [
        {
          slug: "gas-exchange",
          title: "Gas exchange",
          description:
            "Breathing vs respiration, aerobic respiration and exchange surfaces.",
          concepts: [gasExchange],
        },
      ],
    },
    {
      slug: "coordination-and-reproduction",
      title: "Coordination and Reproduction",
      subStrands: [
        {
          slug: "coordination-and-response",
          title: "Coordination and response",
          description:
            "Nervous and hormonal systems, reflex arcs and hormones.",
          concepts: [coordinationAndResponse],
        },
        {
          slug: "reproduction",
          title: "Reproduction",
          description: "Asexual and sexual reproduction in plants and humans.",
          concepts: [reproduction],
        },
      ],
    },
    ...kcseBioF2ExpandA,
    ...kcseBioF2ExpandB,
  ],
};
