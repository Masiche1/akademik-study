import type { StrandSeed, SubStrandSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 1 Biology — gap-fill content.
 * Adds the missing Form 1 topics: active transport (cell physiology),
 * modes of nutrition, reproduction basics and an introduction to
 * variation and evolution. */

const activeTransport = makeConcept({
  slug: "active-transport",
  title: "Active transport",
  summary:
    "Define active transport, compare it with diffusion and osmosis, and give examples in plants and animals.",
  lesson: {
    objectives: [
      "Define active transport as movement against a concentration gradient",
      "Compare active transport with diffusion and osmosis",
      "Give examples of active transport in roots and the gut",
    ],
    explanation: [
      "Active transport is the movement of substances across a cell membrane from a region of lower concentration to a region of higher concentration — against the concentration gradient. Because it moves substances 'uphill', it requires energy released from respiration in the cell.",
      "Diffusion and osmosis are passive — they move substances down the concentration gradient without energy. Active transport goes the opposite way and needs energy, which is why cells respire continuously.",
      "Examples: root hair cells absorb mineral ions from soil water even when the soil solution is more dilute than the cell sap — essential for plant nutrition. Cells lining the small intestine actively absorb glucose and amino acids from digested food into the blood. Some single-celled organisms use active transport to take in food particles.",
    ],
    keyFacts: [
      {
        title: "Definition",
        statement:
          "Movement of substances against the concentration gradient, requiring energy.",
      },
      {
        title: "vs diffusion/osmosis",
        statement:
          "Active goes against the gradient and needs energy; diffusion and osmosis go with it and are passive.",
      },
      {
        title: "Examples",
        statement:
          "Mineral ions into root hairs; glucose and amino acids across the gut wall.",
      },
    ],
    workedExample: {
      problem:
        "Root hair cells contain more mineral ions than the surrounding soil water. How do the ions still enter the cell?",
      steps: [
        "Movement is from lower to higher concentration — against the gradient.",
        "This requires energy, so it is active transport.",
      ],
      answer: "By active transport, using energy from respiration.",
    },
    commonMistakes: [
      "Confusing active transport with facilitated diffusion (which is still down the gradient)",
      "Saying active transport needs no energy — it does",
      "Forgetting that root hairs absorb mineral ions against the gradient",
    ],
    realLifeLink:
      "Fertilisers work because root hairs actively absorb mineral ions; the small intestine actively absorbs digested food into the blood.",
  },
  principles: [
    {
      kind: "definition",
      title: "Active transport",
      statement:
        "Movement of substances across a membrane against the concentration gradient, using energy from respiration.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-active-01",
      difficulty: "foundation",
      prompt: "Define active transport.",
      answer: {
        type: "text",
        accepted: [
          "movement of substances against the concentration gradient using energy",
          "movement of substances from low to high concentration requiring energy",
          "transport across a membrane against the gradient, needing energy from respiration",
        ],
      },
      finalAnswer:
        "Active transport is the movement of substances across a cell membrane against the concentration gradient, using energy released from respiration.",
      steps: [
        s(
          "Against gradient + needs energy.",
          "Definition of active transport.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-active-02",
      difficulty: "foundation",
      prompt: "How does active transport differ from diffusion and osmosis?",
      answer: {
        type: "text",
        accepted: [
          "active transport moves substances against the gradient and needs energy; diffusion and osmosis move down the gradient and are passive",
          "active transport needs energy and goes against the concentration gradient; diffusion and osmosis do not need energy",
          "active = against gradient + energy; diffusion/osmosis = with gradient, no energy",
        ],
      },
      finalAnswer:
        "Active transport moves substances against the concentration gradient and requires energy; diffusion and osmosis move substances down the gradient and require no energy.",
      steps: [
        s(
          "Compare direction and energy requirement.",
          "Active is against gradient and needs energy.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-active-03",
      difficulty: "standard",
      prompt:
        "Explain why root hair cells use active transport to absorb mineral ions from soil water.",
      answer: {
        type: "text",
        accepted: [
          "the cell sap contains more mineral ions than the soil solution so ions move against the concentration gradient, which needs energy",
          "because the soil solution is more dilute than the cell, ions must be pumped in against the gradient using energy from respiration",
          "mineral ions must be absorbed against the concentration gradient, requiring energy from respiration",
        ],
      },
      finalAnswer:
        "The cell sap is more concentrated in mineral ions than the soil water, so ions move against the concentration gradient — this requires energy from respiration, making it active transport.",
      steps: [
        s(
          "Cell sap is more concentrated than soil solution.",
          "Gradient direction determines the mechanism.",
          "M1",
        ),
        s(
          "Moving against the gradient needs energy — active transport.",
          "Apply the definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-active-04",
      difficulty: "advanced",
      prompt:
        "Suggest why cells that carry out active transport need to respire continuously.",
      answer: {
        type: "text",
        accepted: [
          "respiration releases the energy needed to pump substances against the concentration gradient",
          "because active transport requires energy, which is released by respiration",
          "respiration provides the energy needed to move substances against the gradient",
        ],
      },
      finalAnswer:
        "Respiration releases the energy that active transport needs to move substances against the concentration gradient.",
      steps: [
        s(
          "Active transport needs energy.",
          "Energy comes from respiration.",
          "B1",
        ),
        s(
          "Continuous transport means continuous energy demand.",
          "Explain the link.",
          "A1",
        ),
      ],
    }),
  ],
});

const modesOfNutrition = makeConcept({
  slug: "modes-of-nutrition",
  title: "Modes of nutrition",
  summary:
    "Distinguish autotrophic and heterotrophic nutrition, describe the types of heterotrophs and introduce photosynthesis.",
  lesson: {
    objectives: [
      "Distinguish autotrophic from heterotrophic nutrition",
      "Describe holozoic, saprophytic and parasitic nutrition",
      "Describe photosynthesis and the raw materials it needs",
    ],
    explanation: [
      "Nutrition is the way organisms obtain food. Autotrophic nutrition is making food — green plants manufacture their own food by photosynthesis using carbon dioxide, water and sunlight. Heterotrophic nutrition is taking in food from other sources.",
      "Photosynthesis is the process by which green plants make glucose using sunlight energy trapped by chlorophyll. The raw materials are carbon dioxide (from air) and water (from soil); the products are glucose and oxygen. Glucose is used for growth and energy; oxygen is released.",
      "Heterotrophs are divided by how they feed: holozoic feeders ingest solid food and digest it internally (humans, animals); saprophytes feed on dead organic matter (mushrooms, moulds, bacteria); parasites live on or in a living host and absorb nutrients from it (tapeworms, dodder, aphids, mistletoe).",
    ],
    keyFacts: [
      {
        title: "Autotrophic",
        statement:
          "Making own food by photosynthesis — green plants and some bacteria.",
      },
      {
        title: "Heterotrophic",
        statement:
          "Obtaining food from other organisms: holozoic, saprophytic, parasitic.",
      },
      {
        title: "Photosynthesis",
        statement:
          "CO2 + water + sunlight -> glucose + oxygen, using chlorophyll.",
      },
      {
        title: "Saprophytes",
        statement: "Feed on dead organic matter — mushrooms, moulds, bacteria.",
      },
    ],
    workedExample: {
      problem:
        "A mushroom feeds on a dead tree trunk. What mode of nutrition does it use?",
      steps: [
        "The mushroom feeds on dead organic matter.",
        "Feeding on dead matter = saprophytic nutrition.",
      ],
      answer: "Saprophytic nutrition.",
    },
    commonMistakes: [
      "Saying all heterotrophs eat the same way — holozoic, saprophytic and parasitic differ",
      "Forgetting that fungi are saprophytes, not plants",
      "Confusing the products of photosynthesis — glucose and oxygen are products; CO2 and water are reactants",
    ],
    realLifeLink:
      "Farmers grow crops using sunlight, CO2 and water; decomposers like mushrooms recycle nutrients; parasites like tapeworms live inside hosts.",
  },
  principles: [
    {
      kind: "definition",
      title: "Autotrophic nutrition",
      statement: "Making food from inorganic substances by photosynthesis.",
    },
    {
      kind: "definition",
      title: "Heterotrophic nutrition",
      statement:
        "Obtaining food by ingesting or absorbing nutrients from other organisms.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-nutrition-01",
      difficulty: "foundation",
      prompt: "Distinguish between autotrophic and heterotrophic nutrition.",
      answer: {
        type: "text",
        accepted: [
          "autotrophic organisms make their own food; heterotrophic organisms obtain food from other organisms",
          "autotrophic = make own food (plants); heterotrophic = feed on others (animals)",
          "autotrophs manufacture food by photosynthesis; heterotrophs take in food",
        ],
      },
      finalAnswer:
        "Autotrophic nutrition is making food (as green plants do by photosynthesis); heterotrophic nutrition is obtaining food from other organisms.",
      steps: [
        s("Autotrophic = self-feeding.", "Make own food.", "B1"),
        s(
          "Heterotrophic = feeding on others.",
          "Obtain food externally.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-nutrition-02",
      difficulty: "foundation",
      prompt: "Write the word equation for photosynthesis.",
      answer: {
        type: "text",
        accepted: [
          "carbon dioxide + water -> glucose + oxygen",
          "CO2 + water -> glucose + O2",
          "carbon dioxide and water produce glucose and oxygen",
        ],
      },
      finalAnswer:
        "Carbon dioxide + water -> glucose + oxygen (using sunlight and chlorophyll).",
      steps: [
        s("Reactants: CO2 and water.", "Products: glucose and oxygen.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f1-bio-nutrition-03",
      difficulty: "standard",
      prompt:
        "Name the three types of heterotrophic nutrition and give one example of each.",
      answer: {
        type: "text",
        accepted: [
          "holozoic (humans/animals), saprophytic (mushrooms/moulds), parasitic (tapeworms/dodder)",
          "holozoic — ingest solid food; saprophytic — feed on dead matter; parasitic — live on a host",
          "holozoic e.g. lion, saprophytic e.g. mushroom, parasitic e.g. tapeworm",
        ],
      },
      finalAnswer:
        "Holozoic (ingest solid food, e.g. humans), saprophytic (feed on dead organic matter, e.g. mushrooms), parasitic (live on or in a host, e.g. tapeworms).",
      steps: [
        s("Name the three types.", "Holozoic, saprophytic, parasitic.", "B1"),
        s("Give examples.", "Each type has distinct feeding.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-bio-nutrition-04",
      difficulty: "advanced",
      prompt:
        "A student claims fungi are plants because they do not move. Evaluate this claim.",
      answer: {
        type: "text",
        accepted: [
          "incorrect — fungi are saprophytes that feed on dead matter and lack chlorophyll; they are not autotrophs like plants",
          "false — fungi feed saprophytically on dead organic matter, unlike plants which photosynthesise",
          "wrong — fungi are heterotrophs (saprophytes), not autotrophic plants",
        ],
      },
      finalAnswer:
        "The claim is incorrect: fungi are saprophytes that feed on dead organic matter and do not photosynthesise, unlike green plants which are autotrophs.",
      steps: [
        s("Fungi lack chlorophyll.", "Cannot photosynthesise.", "B1"),
        s(
          "They feed on dead matter — saprophytic.",
          "Heterotrophic, not plant-like.",
          "A1",
        ),
      ],
    }),
  ],
});

const reproductionIntro = makeConcept({
  slug: "reproduction",
  title: "Reproduction",
  summary:
    "Distinguish asexual and sexual reproduction, give examples of each, and describe the role of gametes.",
  lesson: {
    objectives: [
      "Define reproduction as the production of offspring",
      "Distinguish asexual from sexual reproduction",
      "Give examples of each type",
      "Describe the role of gametes and fertilisation",
    ],
    explanation: [
      "Reproduction is the process by which living organisms produce offspring of their own kind — it ensures the continuation of the species. Without reproduction a species would die out.",
      "Asexual reproduction involves only one parent and produces offspring that are genetically identical (clones) to the parent. Methods include binary fission (bacteria, amoeba), budding (yeast, hydra), spore formation (moulds, ferns), vegetative propagation (potatoes, strawberries) and fragmentation (flatworms, some algae).",
      "Sexual reproduction involves two parents producing gametes — male sperm and female ovum/egg. Fertilisation is the fusion of a male and female gamete to form a zygote, which develops into a new organism. The offspring are genetically different from both parents, which provides variation for evolution. Most plants and animals reproduce sexually.",
    ],
    keyFacts: [
      {
        title: "Purpose",
        statement: "Production of offspring to continue the species.",
      },
      {
        title: "Asexual",
        statement:
          "One parent; offspring are clones — binary fission, budding, spores, vegetative propagation.",
      },
      {
        title: "Sexual",
        statement:
          "Two parents; gametes fuse in fertilisation to form a zygote.",
      },
      {
        title: "Variation",
        statement:
          "Sexual reproduction produces genetic variation; asexual produces clones.",
      },
    ],
    workedExample: {
      problem:
        "A yeast cell produces a small outgrowth that detaches and grows into a new cell. What type of reproduction is this?",
      steps: [
        "Only one parent is involved — the original yeast cell.",
        "The outgrowth is a bud — this is budding, a type of asexual reproduction.",
      ],
      answer: "Asexual reproduction by budding.",
    },
    commonMistakes: [
      "Thinking asexual reproduction needs two parents — it needs only one",
      "Confusing spores (asexual in fungi, sexual in ferns)",
      "Forgetting that fertilisation is the fusion of gametes to form a zygote",
    ],
    realLifeLink:
      "Farmers propagate potatoes and strawberries vegetatively; yeast reproduces by budding in baking; most animals and flowering plants reproduce sexually.",
  },
  principles: [
    {
      kind: "definition",
      title: "Reproduction",
      statement:
        "The process by which organisms produce offspring of their own kind.",
    },
    {
      kind: "definition",
      title: "Fertilisation",
      statement:
        "The fusion of a male gamete (sperm) and a female gamete (ovum) to form a zygote.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-repro-01",
      difficulty: "foundation",
      prompt: "Define reproduction.",
      answer: {
        type: "text",
        accepted: [
          "the production of offspring by living organisms",
          "the process by which organisms produce offspring of their own kind",
          "producing new organisms of the same species",
        ],
      },
      finalAnswer:
        "Reproduction is the process by which living organisms produce offspring of their own kind.",
      steps: [s("Offspring of own kind.", "Definition of reproduction.", "B1")],
    }),
    vq({
      key: "kcse-f1-bio-repro-02",
      difficulty: "foundation",
      prompt: "Give two examples of asexual reproduction.",
      answer: {
        type: "text",
        accepted: [
          "binary fission, budding, spore formation, vegetative propagation, fragmentation",
          "budding in yeast, binary fission in bacteria",
          "any two of: binary fission, budding, spore formation, vegetative propagation, fragmentation",
        ],
      },
      finalAnswer:
        "Any two of: binary fission (bacteria), budding (yeast), spore formation (moulds), vegetative propagation (potatoes), fragmentation (flatworms).",
      steps: [s("List two methods.", "Asexual methods.", "B1")],
    }),
    vq({
      key: "kcse-f1-bio-repro-03",
      difficulty: "standard",
      prompt: "Distinguish between asexual and sexual reproduction.",
      answer: {
        type: "text",
        accepted: [
          "asexual: one parent, clones; sexual: two parents, gametes fuse, genetically different offspring",
          "asexual reproduction involves one parent and produces identical offspring; sexual involves two parents and produces varied offspring",
          "asexual = one parent, clones; sexual = two parents, gametes, variation",
        ],
      },
      finalAnswer:
        "Asexual reproduction involves one parent and produces genetically identical offspring (clones); sexual reproduction involves two parents whose gametes fuse to produce genetically varied offspring.",
      steps: [
        s(
          "Number of parents and offspring similarity.",
          "Key differences.",
          "B1",
        ),
        s(
          "Mention gametes/fertilisation for sexual.",
          "Sexual involves gamete fusion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-repro-04",
      difficulty: "advanced",
      prompt:
        "Explain why sexual reproduction provides an advantage over asexual reproduction for a species.",
      answer: {
        type: "text",
        accepted: [
          "sexual reproduction produces genetic variation, allowing the species to adapt to changing environments; asexual produces clones with no variation",
          "variation from sexual reproduction helps the species survive diseases and environmental changes",
          "sexual reproduction gives genetic variation which aids survival and adaptation",
        ],
      },
      finalAnswer:
        "Sexual reproduction produces genetically varied offspring, giving the species variation that helps it adapt to changing environments and resist diseases — a key advantage over asexual reproduction which produces identical clones.",
      steps: [
        s("Sexual produces variation.", "Genetic mixing of two parents.", "B1"),
        s(
          "Variation aids survival and adaptation.",
          "Apply to species survival.",
          "A1",
        ),
      ],
    }),
  ],
});

const evolutionIntro = makeConcept({
  slug: "variation-and-evolution",
  title: "Variation and evolution",
  summary:
    "Describe variation within species, explain natural selection and introduce the idea of evolution.",
  lesson: {
    objectives: [
      "Describe continuous and discontinuous variation",
      "Explain natural selection",
      "Relate variation to survival and evolution",
    ],
    explanation: [
      "Variation is the difference between individuals of the same species. Continuous variation shows a range of values with no clear categories — height, mass, leaf length. Discontinuous variation shows distinct categories — blood group (A, B, AB, O), tongue rolling (can/cannot), attached vs free earlobes.",
      "Natural selection is the process by which individuals with advantageous variations are more likely to survive, reproduce and pass on their genes, while less fit individuals are less likely to survive. Over many generations, advantageous traits become more common in the population.",
      "Evolution is the change in inherited characteristics of a population over many generations. Charles Darwin proposed natural selection as the mechanism. Evolution explains the diversity of life — species change gradually as favourable variations accumulate.",
    ],
    keyFacts: [
      {
        title: "Variation",
        statement:
          "Differences between individuals — continuous (height) or discontinuous (blood group).",
      },
      {
        title: "Natural selection",
        statement:
          "Favourable variations survive and reproduce; unfavourable ones decline.",
      },
      {
        title: "Evolution",
        statement:
          "Change in inherited characteristics of a population over generations.",
      },
      {
        title: "Darwin",
        statement: "Proposed natural selection as the mechanism of evolution.",
      },
    ],
    workedExample: {
      problem:
        "In a population of beetles, some are green and some brown. Green beetles survive better on green leaves. Explain what happens over generations.",
      steps: [
        "Green beetles survive and reproduce more than brown ones on green leaves.",
        "More green offspring are produced each generation — the green trait becomes more common.",
        "This is natural selection leading to evolution of the population.",
      ],
      answer:
        "Green beetles are selected for survival; over generations the population becomes mostly green — natural selection.",
    },
    commonMistakes: [
      "Thinking individuals evolve — populations evolve, not individuals",
      "Confusing continuous and discontinuous variation",
      "Thinking natural selection is 'survival of the fittest' as the strongest — it means best adapted",
    ],
    realLifeLink:
      "Pesticide resistance in insects and antibiotic resistance in bacteria are examples of natural selection in action.",
  },
  principles: [
    {
      kind: "definition",
      title: "Variation",
      statement:
        "Differences between individuals of the same species, continuous or discontinuous.",
    },
    {
      kind: "law",
      title: "Natural selection",
      statement:
        "Individuals with favourable variations survive and reproduce more, passing on their genes.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-evo-01",
      difficulty: "foundation",
      prompt: "Distinguish between continuous and discontinuous variation.",
      answer: {
        type: "text",
        accepted: [
          "continuous shows a range of values (height, mass); discontinuous shows distinct categories (blood group, tongue rolling)",
          "continuous = range of values; discontinuous = distinct categories",
          "continuous variation has intermediate values; discontinuous has separate groups",
        ],
      },
      finalAnswer:
        "Continuous variation shows a continuous range of values (e.g. height); discontinuous variation shows distinct categories with no intermediates (e.g. blood group).",
      steps: [
        s("Define each type.", "Range vs categories.", "B1"),
        s("Give examples.", "Height vs blood group.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-bio-evo-02",
      difficulty: "foundation",
      prompt: "Define natural selection.",
      answer: {
        type: "text",
        accepted: [
          "the process by which individuals with advantageous variations survive and reproduce more",
          "favourable variations survive and are passed on; unfavourable ones are selected against",
          "survival and reproduction of the best adapted individuals",
        ],
      },
      finalAnswer:
        "Natural selection is the process by which individuals with advantageous variations are more likely to survive, reproduce and pass on their genes.",
      steps: [
        s(
          "Favourable traits survive.",
          "Definition of natural selection.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-evo-03",
      difficulty: "standard",
      prompt:
        "Explain how antibiotic resistance in bacteria is an example of natural selection.",
      answer: {
        type: "text",
        accepted: [
          "bacteria with resistance genes survive antibiotic treatment and reproduce, passing on resistance; sensitive bacteria die",
          "resistant bacteria survive the antibiotic and multiply while non-resistant ones die, increasing resistance in the population",
          "antibiotics kill non-resistant bacteria; resistant ones survive and reproduce, spreading resistance",
        ],
      },
      finalAnswer:
        "Antibiotics kill susceptible bacteria while resistant ones survive and reproduce, passing on resistance genes — over time the population becomes more resistant, demonstrating natural selection.",
      steps: [
        s(
          "Antibiotic kills susceptible bacteria.",
          "Selection pressure.",
          "M1",
        ),
        s(
          "Resistant bacteria survive and reproduce.",
          "Resistance spreads.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-evo-04",
      difficulty: "advanced",
      prompt:
        "A student says 'individual organisms evolve to survive'. Correct this statement.",
      answer: {
        type: "text",
        accepted: [
          "incorrect — populations evolve over generations, not individuals; individuals either survive or die",
          "wrong — it is populations, not individuals, that change over generations through natural selection",
          "incorrect — evolution is a change in populations over many generations, not in individuals",
        ],
      },
      finalAnswer:
        "The statement is incorrect: evolution is the change in inherited characteristics of a population over many generations — individuals do not evolve; they either survive and reproduce or they do not.",
      steps: [
        s("Evolution acts on populations.", "Not on individuals.", "B1"),
        s("Change occurs over generations.", "Clarify the timescale.", "A1"),
      ],
    }),
  ],
});

const cellPhysiologyExtras: SubStrandSeed[] = [
  {
    slug: "active-transport",
    title: "Active transport",
    description: "Movement of substances against the concentration gradient.",
    concepts: [activeTransport],
  },
];

const nutritionStrand: StrandSeed = {
  slug: "nutrition",
  title: "Nutrition",
  subStrands: [
    {
      slug: "modes-of-nutrition",
      title: "Modes of nutrition",
      description:
        "Autotrophic and heterotrophic nutrition, photosynthesis and feeding types.",
      concepts: [modesOfNutrition],
    },
  ],
};

const reproductionStrand: StrandSeed = {
  slug: "reproduction",
  title: "Reproduction",
  subStrands: [
    {
      slug: "types-of-reproduction",
      title: "Types of reproduction",
      description: "Asexual and sexual reproduction and the role of gametes.",
      concepts: [reproductionIntro],
    },
  ],
};

const evolutionStrand: StrandSeed = {
  slug: "evolution",
  title: "Evolution",
  subStrands: [
    {
      slug: "variation-and-natural-selection",
      title: "Variation and natural selection",
      description:
        "Variation within species and Darwin's theory of natural selection.",
      concepts: [evolutionIntro],
    },
  ],
};

export const kcseBiologyF1Extras: {
  cellPhysiology: SubStrandSeed[];
  strands: StrandSeed[];
} = {
  cellPhysiology: cellPhysiologyExtras,
  strands: [nutritionStrand, reproductionStrand, evolutionStrand],
};
