import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseBioF3ExpandA } from "./form3_expand_a.ts";
import { kcseBioF3ExpandB } from "./form3_expand_b.ts";

/* KCSE Form 3 Biology — old 8-4-4 syllabus.
 * Covers: genetic inheritance, variation and evolution, human
 * respiration and excretion, homeostasis, and ecology. */

/* ------------------------------------------------------------------ */
/* Genetic inheritance                                                  */
/* ------------------------------------------------------------------ */

const geneticInheritance = makeConcept({
  slug: "genetic-inheritance",
  title: "Genetic inheritance",
  summary:
    "Describe chromosomes, genes and alleles, and predict offspring ratios in monohybrid crosses.",
  lesson: {
    objectives: [
      "Define chromosome, gene, allele and genotype/phenotype",
      "Distinguish homozygous from heterozygous genotypes",
      "Predict offspring ratios in monohybrid crosses",
    ],
    explanation: [
      "Chromosomes are thread-like structures in the nucleus that carry genes — the units of heredity. Genes come in pairs (one from each parent) and exist in different forms called alleles. The genotype is the genetic makeup (e.g. Tt); the phenotype is the observable characteristic (e.g. tall).",
      "A homozygous genotype has two identical alleles (TT or tt); heterozygous has two different alleles (Tt). Dominant alleles express their effect even in heterozygotes; recessive alleles only express when homozygous.",
      "In a monohybrid cross of two heterozygotes (Tt × Tt), the offspring ratio is 1 TT : 2 Tt : 1 tt genotypically, or 3 dominant : 1 recessive phenotypically. Punnett squares are used to predict these ratios.",
    ],
    keyFacts: [
      {
        title: "Gene",
        statement: "Unit of heredity on a chromosome; exists in allelic forms.",
      },
      {
        title: "Allele",
        statement: "Variant form of a gene (dominant or recessive).",
      },
      {
        title: "Genotype vs phenotype",
        statement: "Genetic makeup vs observable characteristic.",
      },
      {
        title: "Monohybrid ratio",
        statement: "Tt × Tt → 3:1 phenotypic, 1:2:1 genotypic.",
      },
      {
        title: "Punnett square",
        statement: "Grid used to predict offspring genotypes.",
      },
    ],
    workedExample: {
      problem:
        "In peas, tall (T) is dominant to short (t). What is the phenotypic ratio of Tt × Tt?",
      steps: [
        "Punnett square gives 1 TT : 2 Tt : 1 tt.",
        "Three have dominant T → tall; one tt → short.",
      ],
      answer: "3 tall : 1 short.",
    },
    commonMistakes: [
      "Confusing genotype (Tt) with phenotype (tall)",
      "Thinking heterozygotes show both traits — dominant allele masks recessive",
      "Using 1:1 ratio instead of 3:1 for Tt × Tt",
    ],
    realLifeLink:
      "Genetic counselling uses these ratios to predict disease inheritance; plant breeding selects desirable traits.",
  },
  principles: [
    {
      kind: "definition",
      title: "Allele",
      statement:
        "A variant form of a gene; dominant alleles mask recessive ones.",
    },
    {
      kind: "law",
      title: "Mendelian inheritance",
      statement:
        "Traits are inherited as discrete units; heterozygote cross gives 3:1 phenotypic ratio.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bio-gen-01",
      difficulty: "foundation",
      prompt: "What is the difference between genotype and phenotype?",
      answer: {
        type: "text",
        accepted: [
          "genotype is the genetic makeup (alleles); phenotype is the observable characteristic",
          "genotype = genes; phenotype = appearance",
          "genetic code vs observable trait",
        ],
      },
      finalAnswer:
        "Genotype is the genetic makeup; phenotype is the observable characteristic.",
      steps: [
        s("Genotype is internal (e.g. Tt).", "Define genotype.", "M1"),
        s("Phenotype is what you see (e.g. tall).", "Define phenotype.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-gen-02",
      difficulty: "foundation",
      prompt: "Define homozygous and heterozygous.",
      answer: {
        type: "text",
        accepted: [
          "homozygous = two identical alleles; heterozygous = two different alleles",
          "homozygous same alleles, heterozygous different",
          "TT/tt homozygous, Tt heterozygous",
        ],
      },
      finalAnswer:
        "Homozygous = identical alleles; heterozygous = different alleles.",
      steps: [
        s("Homozygous: TT or tt.", "Define homozygous.", "M1"),
        s("Heterozygous: Tt.", "Define heterozygous.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-gen-03",
      difficulty: "standard",
      prompt:
        "In peas, tall (T) is dominant to short (t). A Tt plant is crossed with a tt plant. Predict the phenotypic ratio.",
      answer: {
        type: "text",
        accepted: ["1 tall : 1 short", "1:1", "50% tall, 50% short"],
      },
      finalAnswer: "1 tall : 1 short (test cross).",
      steps: [
        s(
          "Tt × tt → TT? No: offspring are Tt, Tt, tt, tt → 2 tall : 2 short.",
          "Set up the cross.",
          "M1",
        ),
        s("Ratio simplifies to 1:1.", "Simplify.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-gen-04",
      difficulty: "standard",
      prompt:
        "What is the phenotypic ratio of offspring from Tt × Tt (tall dominant to short)?",
      answer: {
        type: "text",
        accepted: ["3:1", "3 tall : 1 short", "75% tall, 25% short"],
      },
      finalAnswer: "3 tall : 1 short.",
      steps: [
        s(
          "Offspring genotypes: 1 TT : 2 Tt : 1 tt; three have T → tall.",
          "Apply dominance.",
          "M1",
        ),
        s("Phenotypic ratio = 3:1.", "State ratio.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-gen-05",
      difficulty: "advanced",
      prompt: "Explain why a recessive trait can skip a generation.",
      answer: {
        type: "text",
        accepted: [
          "recessive alleles are masked by dominant alleles in heterozygotes and only express when homozygous recessive",
          "heterozygotes carry but don't show the recessive allele — it appears in later homozygous offspring",
          "dominant allele hides recessive until two copies meet",
        ],
      },
      finalAnswer:
        "Recessive alleles are carried silently in heterozygotes and only express when two copies combine.",
      steps: [
        s(
          "Tt individuals carry t but show the dominant trait.",
          "Masking effect.",
          "M1",
        ),
        s(
          "The trait reappears when tt offspring inherit t from both parents.",
          "When it expresses.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Variation and evolution                                              */
/* ------------------------------------------------------------------ */

const evolution = makeConcept({
  slug: "variation-and-evolution",
  title: "Variation and evolution",
  summary:
    "Distinguish continuous and discontinuous variation, describe natural selection, and outline the evidence for evolution.",
  lesson: {
    objectives: [
      "Distinguish continuous and discontinuous variation",
      "Describe natural selection and its requirements",
      "Outline evidence for evolution",
    ],
    explanation: [
      "Variation is the difference between individuals of a species. Continuous variation shows a range with no distinct categories (height, mass); discontinuous variation shows distinct categories (blood groups, seed colour). Variation arises from mutation, meiosis (independent assortment and crossing over), and random fertilisation.",
      "Natural selection is the process by which organisms best adapted to their environment survive and reproduce, passing favourable traits to offspring. Requirements: variation in a population, heritability of traits, differential survival/reproduction, and environmental pressure. Over generations this leads to evolution — change in allele frequencies.",
      "Evidence for evolution includes the fossil record (transitional fossils), comparative anatomy (homologous structures like vertebrate limbs), embryology, selective breeding, and molecular evidence (DNA similarities).",
    ],
    keyFacts: [
      {
        title: "Continuous variation",
        statement: "Range of values, no categories — height, mass.",
      },
      {
        title: "Discontinuous variation",
        statement: "Distinct categories — blood groups, tongue rolling.",
      },
      {
        title: "Sources of variation",
        statement: "Mutation, meiosis, random fertilisation.",
      },
      {
        title: "Natural selection",
        statement: "Favourable traits increase in frequency over generations.",
      },
      {
        title: "Evidence",
        statement: "Fossils, homologous structures, DNA, selective breeding.",
      },
    ],
    workedExample: {
      problem:
        "Give one example of continuous and one of discontinuous variation.",
      steps: [
        "Continuous: height (range of values).",
        "Discontinuous: blood group (A, B, AB, O — distinct categories).",
      ],
      answer: "Height (continuous); blood group (discontinuous).",
    },
    commonMistakes: [
      "Thinking evolution happens to individuals — it acts on populations",
      "Confusing mutation (random) with natural selection (non-random)",
      "Saying acquired characteristics are inherited — only genetic changes pass on",
    ],
    realLifeLink:
      "Antibiotic resistance in bacteria is natural selection in action — a major medical concern today.",
  },
  principles: [
    {
      kind: "definition",
      title: "Natural selection",
      statement:
        "The process by which better-adapted individuals survive and reproduce more, changing allele frequencies.",
    },
    {
      kind: "principle",
      title: "Variation",
      statement:
        "Differences between individuals provide the raw material for natural selection.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bio-evo-01",
      difficulty: "foundation",
      prompt:
        "Give one example each of continuous and discontinuous variation.",
      answer: {
        type: "text",
        accepted: [
          "continuous: height/weight; discontinuous: blood group/tongue rolling",
          "height (continuous), blood group (discontinuous)",
          "mass continuous, blood type discontinuous",
        ],
      },
      finalAnswer: "Height (continuous); blood group (discontinuous).",
      steps: [
        s("Height shows a continuous range.", "Continuous example.", "M1"),
        s(
          "Blood group has distinct categories.",
          "Discontinuous example.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bio-evo-02",
      difficulty: "foundation",
      prompt: "Define natural selection.",
      answer: {
        type: "text",
        accepted: [
          "the process by which organisms best adapted survive and reproduce, passing favourable traits to offspring",
          "survival of the fittest — better-adapted individuals reproduce more",
          "differential survival and reproduction based on advantageous traits",
        ],
      },
      finalAnswer:
        "Organisms best adapted to their environment survive and reproduce more, passing on favourable traits.",
      steps: [
        s("It acts on variation within a population.", "Mechanism.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-evo-03",
      difficulty: "standard",
      prompt: "Name two sources of variation in a population.",
      answer: {
        type: "text",
        accepted: [
          "mutation and meiosis",
          "mutation, crossing over, random fertilisation",
          "mutation and independent assortment",
        ],
      },
      finalAnswer:
        "Mutation and meiosis (crossing over, independent assortment).",
      steps: [
        s("Mutation creates new alleles.", "Source one.", "M1"),
        s("Meiosis shuffles existing alleles.", "Source two.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-evo-04",
      difficulty: "standard",
      prompt:
        "State two pieces of evidence that support the theory of evolution.",
      answer: {
        type: "text",
        accepted: [
          "fossil record and homologous structures",
          "fossils, comparative anatomy, DNA similarities",
          "fossil record, selective breeding, molecular evidence",
        ],
      },
      finalAnswer:
        "Fossil record and homologous structures (also DNA evidence).",
      steps: [
        s("Fossils show transitional forms.", "Evidence one.", "M1"),
        s("Homologous structures show common ancestry.", "Evidence two.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-evo-05",
      difficulty: "advanced",
      prompt:
        "Explain how antibiotic resistance in bacteria is an example of natural selection.",
      answer: {
        type: "text",
        accepted: [
          "variation exists in bacterial resistance; antibiotic kills susceptible bacteria; resistant survivors reproduce and pass on resistance genes; population becomes resistant",
          "antibiotic selects resistant bacteria which survive and multiply; susceptible ones die",
          "selection pressure favours resistant variants",
        ],
      },
      finalAnswer:
        "The antibiotic kills susceptible bacteria; resistant mutants survive and reproduce, so resistance increases in the population.",
      steps: [
        s(
          "Bacterial populations contain random resistant mutants.",
          "Variation present.",
          "M1",
        ),
        s(
          "Antibiotic kills susceptible bacteria; resistant ones survive and pass resistance to offspring.",
          "Selection in action.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Human respiration and excretion                                      */
/* ------------------------------------------------------------------ */

const respirationExcretion = makeConcept({
  slug: "respiration-and-excretion",
  title: "Respiration and excretion in humans",
  summary:
    "Describe the mechanism of breathing, gaseous exchange in the alveoli, and excretion by the kidneys and skin.",
  lesson: {
    objectives: [
      "Describe the mechanism of breathing (inspiration and expiration)",
      "Explain gaseous exchange at the alveoli",
      "Describe excretion by kidneys and other organs",
    ],
    explanation: [
      "Breathing is driven by the diaphragm and intercostal muscles. During inspiration, the diaphragm contracts and flattens while external intercostal muscles contract — chest volume increases, pressure decreases, and air is drawn in. During expiration, muscles relax — chest volume decreases, pressure increases, and air is expelled.",
      "Gaseous exchange occurs in the alveoli: oxygen diffuses from alveolar air (high concentration) into blood (low concentration), while carbon dioxide diffuses the opposite way. The alveoli's thin walls, huge surface area and rich blood supply maximise this exchange.",
      "Excretion removes metabolic waste. The kidneys filter blood to form urine — removing urea, excess water and salts. The liver breaks down amino acids producing urea; the skin excretes sweat (water, salts, urea); the lungs excrete CO₂ and water vapour.",
    ],
    keyFacts: [
      {
        title: "Inspiration",
        statement:
          "Diaphragm + external intercostals contract; chest expands; air in.",
      },
      {
        title: "Expiration",
        statement: "Muscles relax; chest contracts; air out (passive).",
      },
      {
        title: "Alveoli",
        statement:
          "O₂ diffuses in, CO₂ diffuses out — thin walls, large surface.",
      },
      {
        title: "Kidneys",
        statement: "Filter blood; produce urine (urea, water, salts).",
      },
      {
        title: "Other excretory organs",
        statement: "Skin (sweat), lungs (CO₂ + water), liver (urea formation).",
      },
    ],
    workedExample: {
      problem: "What happens to the diaphragm during inspiration?",
      steps: [
        "The diaphragm contracts and flattens.",
        "Chest volume increases → pressure drops → air rushes in.",
      ],
      answer: "It contracts and flattens, increasing chest volume.",
    },
    commonMistakes: [
      "Saying expiration is active — it's usually passive muscle relaxation",
      "Thinking oxygen diffuses into blood at the bronchi — exchange happens at alveoli",
      "Confusing respiration (cellular) with breathing (mechanical)",
    ],
    realLifeLink:
      "Asthma narrows airways making breathing difficult; dialysis replaces kidney function when kidneys fail.",
  },
  principles: [
    {
      kind: "law",
      title: "Breathing mechanism",
      statement:
        "Muscle contraction changes chest volume and pressure, moving air in or out.",
    },
    {
      kind: "principle",
      title: "Gas exchange",
      statement:
        "Gases diffuse down concentration gradients across thin, moist surfaces.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bio-resp-01",
      difficulty: "foundation",
      prompt: "What happens to the diaphragm during inspiration?",
      answer: {
        type: "text",
        accepted: [
          "it contracts and flattens",
          "diaphragm contracts",
          "flattens and moves downward",
        ],
      },
      finalAnswer: "The diaphragm contracts and flattens.",
      steps: [s("Contraction increases chest volume.", "Mechanism.", "B1")],
    }),
    vq({
      key: "kcse-f3-bio-resp-02",
      difficulty: "foundation",
      prompt: "Where does gaseous exchange take place in the lungs?",
      answer: {
        type: "mcq",
        options: ["Bronchi", "Alveoli", "Trachea", "Larynx"],
        correctIndex: 1,
      },
      finalAnswer: "Alveoli.",
      steps: [
        s("Alveoli are the exchange surfaces.", "Site of exchange.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-resp-03",
      difficulty: "standard",
      prompt: "Describe the mechanism of expiration (normal, quiet breathing).",
      answer: {
        type: "text",
        accepted: [
          "diaphragm and intercostal muscles relax; chest volume decreases; air is expelled passively",
          "muscles relax, chest contracts, air pushed out",
          "passive process — muscle relaxation increases pressure",
        ],
      },
      finalAnswer:
        "Muscles relax → chest volume decreases → pressure rises → air expelled.",
      steps: [
        s(
          "Diaphragm relaxes and domes up; external intercostals relax.",
          "Muscle action.",
          "M1",
        ),
        s(
          "Chest volume decreases → pressure increases → air flows out.",
          "Pressure effect.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bio-resp-04",
      difficulty: "standard",
      prompt: "What is the main excretory product removed by the kidneys?",
      answer: {
        type: "text",
        accepted: ["urea", "urine/urea", "urea in urine"],
      },
      finalAnswer: "Urea (in urine).",
      steps: [
        s("Urea is produced in the liver from amino acids.", "Source.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-resp-05",
      difficulty: "advanced",
      prompt:
        "Explain two features of alveoli that make them efficient for gaseous exchange.",
      answer: {
        type: "text",
        accepted: [
          "thin walls (one cell thick) for short diffusion distance; huge surface area from millions of alveoli",
          "large surface area, thin walls, moist lining, rich blood supply",
          "thin walls and large surface area",
        ],
      },
      finalAnswer:
        "Thin walls (short diffusion path) and enormous surface area (millions of alveoli).",
      steps: [
        s(
          "Walls are one cell thick → gases diffuse rapidly.",
          "Structure one.",
          "M1",
        ),
        s(
          "Millions of alveoli give a massive surface area for exchange.",
          "Structure two.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Homeostasis                                                          */
/* ------------------------------------------------------------------ */

const homeostasis = makeConcept({
  slug: "homeostasis",
  title: "Homeostasis",
  summary:
    "Describe how the body maintains stable internal conditions — temperature, blood sugar and water balance.",
  lesson: {
    objectives: [
      "Define homeostasis and negative feedback",
      "Describe temperature regulation",
      "Describe blood sugar regulation and osmoregulation",
    ],
    explanation: [
      "Homeostasis is the maintenance of a constant internal environment despite external changes. It works through negative feedback: a change is detected, a response is triggered that reverses the change, and the system returns to a set point (e.g. body temperature ≈ 37°C, blood sugar ≈ 90 mg/100 cm³).",
      "Temperature regulation: when hot, sweat glands secrete sweat (evaporative cooling), blood vessels dilate (vasodilation) to increase heat loss, and hairs lie flat. When cold, shivering generates heat, blood vessels constrict (vasoconstriction) to reduce heat loss, and hairs stand erect (goosebumps) trapping air.",
      "Blood sugar is regulated by insulin (lowers glucose by converting it to glycogen in the liver) and glucagon (raises glucose by breaking down glycogen). Water balance (osmoregulation) is controlled by the kidneys using ADH — more ADH → more water reabsorbed → concentrated urine; less ADH → dilute urine.",
    ],
    keyFacts: [
      {
        title: "Homeostasis",
        statement:
          "Maintaining constant internal conditions via negative feedback.",
      },
      {
        title: "Temperature",
        statement:
          "Hot: sweat + vasodilation. Cold: shiver + vasoconstriction.",
      },
      {
        title: "Blood sugar",
        statement:
          "Insulin lowers glucose; glucagon raises it (liver stores glycogen).",
      },
      {
        title: "Osmoregulation",
        statement: "ADH controls water reabsorption in kidneys.",
      },
    ],
    workedExample: {
      problem:
        "What happens to blood sugar after a meal, and which hormone is involved?",
      steps: [
        "Blood glucose rises after eating.",
        "Pancreas secretes insulin → glucose converted to glycogen → level drops.",
      ],
      answer: "Insulin lowers blood sugar by promoting glycogen formation.",
    },
    commonMistakes: [
      "Thinking vasodilation happens when cold — it happens when hot",
      "Confusing insulin (lowers sugar) with glucagon (raises it)",
      "Forgetting homeostasis maintains conditions within a range, not exact constants",
    ],
    realLifeLink:
      "Diabetes is a failure of insulin regulation; dehydration triggers ADH — both are homeostasis in action.",
  },
  principles: [
    {
      kind: "definition",
      title: "Homeostasis",
      statement:
        "The maintenance of a constant internal environment through negative feedback.",
    },
    {
      kind: "principle",
      title: "Negative feedback",
      statement:
        "A change triggers a response that reverses it, returning the system to its set point.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bio-homeo-01",
      difficulty: "foundation",
      prompt: "Define homeostasis.",
      answer: {
        type: "text",
        accepted: [
          "maintaining a constant internal environment despite external changes",
          "keeping internal conditions stable via feedback",
          "regulation of internal conditions to a set point",
        ],
      },
      finalAnswer:
        "Maintaining stable internal conditions despite changes in the environment.",
      steps: [s("It uses negative feedback mechanisms.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f3-bio-homeo-02",
      difficulty: "foundation",
      prompt: "Name the hormone that lowers blood glucose levels.",
      answer: {
        type: "text",
        accepted: ["insulin", "the hormone insulin"],
      },
      finalAnswer: "Insulin.",
      steps: [
        s(
          "Insulin converts glucose to glycogen in the liver.",
          "Function.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bio-homeo-03",
      difficulty: "standard",
      prompt:
        "Describe two responses of the body when the environmental temperature rises.",
      answer: {
        type: "text",
        accepted: [
          "sweating and vasodilation",
          "sweat production, blood vessels dilate",
          "vasodilation and sweating",
        ],
      },
      finalAnswer: "Sweating and vasodilation (blood vessels dilate).",
      steps: [
        s("Sweat evaporates to cool the skin.", "Response one.", "M1"),
        s(
          "Vasodilation increases blood flow to skin for heat loss.",
          "Response two.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bio-homeo-04",
      difficulty: "standard",
      prompt: "What is the role of ADH in osmoregulation?",
      answer: {
        type: "text",
        accepted: [
          "controls water reabsorption in the kidneys — more ADH = more water reabsorbed, concentrated urine",
          "regulates water balance by controlling kidney reabsorption",
          "ADH increases water reabsorption when body is dehydrated",
        ],
      },
      finalAnswer:
        "ADH controls water reabsorption in the kidneys to regulate water balance.",
      steps: [
        s("Secreted by pituitary gland.", "Source.", "M1"),
        s(
          "More ADH → more water reabsorbed → concentrated urine.",
          "Function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bio-homeo-05",
      difficulty: "advanced",
      prompt:
        "Explain how negative feedback maintains blood sugar levels after a meal.",
      answer: {
        type: "text",
        accepted: [
          "meal raises blood glucose; pancreas detects rise and secretes insulin; insulin promotes glucose uptake and glycogen storage; blood sugar returns to normal",
          "rise in glucose → insulin → glucose to glycogen → level drops back to set point",
          "insulin feedback loop lowers glucose after eating",
        ],
      },
      finalAnswer:
        "Rising glucose triggers insulin secretion; insulin lowers glucose by storing it as glycogen.",
      steps: [
        s(
          "Glucose rises after eating; pancreas detects the change.",
          "Stimulus detected.",
          "M1",
        ),
        s(
          "Insulin converts glucose to glycogen; level returns to normal — negative feedback.",
          "Response and restoration.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Ecology                                                              */
/* ------------------------------------------------------------------ */

const ecology = makeConcept({
  slug: "ecology-and-nutrient-cycles",
  title: "Ecology and nutrient cycles",
  summary:
    "Describe population ecology, energy flow through food chains, and the carbon and nitrogen cycles.",
  lesson: {
    objectives: [
      "Describe factors affecting population size",
      "Explain energy flow through food chains and pyramids",
      "Outline the carbon and nitrogen cycles",
    ],
    explanation: [
      "Populations are affected by abiotic factors (temperature, rainfall, light) and biotic factors (predation, competition, disease). Population growth can be exponential or logistic — logistic growth levels off when resources become limiting (carrying capacity).",
      "Energy flows through ecosystems via food chains: producers (plants) → primary consumers (herbivores) → secondary consumers (carnivores) → decomposers. Only ~10% of energy transfers between trophic levels; the rest is lost as heat. Food pyramids show decreasing numbers, biomass and energy at each level.",
      "The carbon cycle: atmospheric CO₂ is taken up by photosynthesis, returned by respiration and decomposition, and locked in fossil fuels. The nitrogen cycle: atmospheric N₂ is fixed by bacteria (in legume root nodules and lightning) into nitrates usable by plants; plants are eaten, waste/death returns nitrogen via decomposition; denitrifying bacteria return N₂ to the atmosphere.",
    ],
    keyFacts: [
      {
        title: "Population factors",
        statement: "Abiotic (climate) and biotic (predation, competition).",
      },
      {
        title: "Carrying capacity",
        statement: "Maximum population an environment can sustain.",
      },
      {
        title: "Energy transfer",
        statement: "Only ~10% of energy passes to the next trophic level.",
      },
      {
        title: "Carbon cycle",
        statement:
          "CO₂ ↔ photosynthesis ↔ respiration/decomposition ↔ fossil fuels.",
      },
      {
        title: "Nitrogen cycle",
        statement:
          "N₂ → fixation → nitrates → plants → animals → decomposition → denitrification → N₂.",
      },
    ],
    workedExample: {
      problem:
        "Why are there fewer lions than gazelles in a savanna food chain?",
      steps: [
        "Only ~10% of energy transfers between trophic levels.",
        "Lions (secondary consumers) get far less energy than gazelles (primary consumers).",
      ],
      answer: "Energy loss between trophic levels limits top predator numbers.",
    },
    commonMistakes: [
      "Thinking energy is recycled — it flows one way and is lost as heat",
      "Forgetting decomposers return nutrients to the soil",
      "Confusing food chains (linear) with food webs (interconnected)",
    ],
    realLifeLink:
      "Eutrophication from fertiliser runoff disrupts nutrient cycles; deforestation affects the carbon cycle.",
  },
  principles: [
    {
      kind: "law",
      title: "Energy flow",
      statement:
        "Only ~10% of energy transfers between trophic levels; energy is not recycled.",
    },
    {
      kind: "principle",
      title: "Nutrient cycling",
      statement:
        "Nutrients (C, N) cycle through biotic and abiotic components; only energy flows one way.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bio-eco-01",
      difficulty: "foundation",
      prompt: "What is carrying capacity?",
      answer: {
        type: "text",
        accepted: [
          "maximum population size an environment can sustain",
          "the limit of population an ecosystem supports",
          "maximum number of organisms the environment can support",
        ],
      },
      finalAnswer:
        "The maximum population an environment can sustain with available resources.",
      steps: [s("It is set by resource availability.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f3-bio-eco-02",
      difficulty: "foundation",
      prompt: "Name the role of decomposers in an ecosystem.",
      answer: {
        type: "text",
        accepted: [
          "break down dead organic matter, returning nutrients to the soil",
          "decompose dead organisms and recycle nutrients",
          "return nutrients to the environment",
        ],
      },
      finalAnswer:
        "Decomposers break down dead matter and recycle nutrients into the soil.",
      steps: [s("They close nutrient cycles.", "Function.", "B1")],
    }),
    vq({
      key: "kcse-f3-bio-eco-03",
      difficulty: "standard",
      prompt: "Why does energy decrease at each trophic level in a food chain?",
      answer: {
        type: "text",
        accepted: [
          "only ~10% transfers; most is lost as heat through respiration",
          "energy lost as heat at each level",
          "most energy is used for life processes and lost as heat",
        ],
      },
      finalAnswer:
        "Only ~10% transfers; most energy is lost as heat through respiration.",
      steps: [
        s(
          "Organisms use most energy for respiration.",
          "Loss mechanism.",
          "M1",
        ),
        s("Only ~10% reaches the next level.", "Transfer rate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-eco-04",
      difficulty: "standard",
      prompt:
        "Describe the first step of the nitrogen cycle — how does atmospheric nitrogen become usable?",
      answer: {
        type: "text",
        accepted: [
          "nitrogen fixation by bacteria (in legume root nodules or lightning) converts N₂ to nitrates",
          "bacteria fix atmospheric nitrogen into nitrates usable by plants",
          "nitrogen-fixing bacteria convert N₂ to ammonia/nitrates",
        ],
      },
      finalAnswer:
        "Nitrogen-fixing bacteria convert atmospheric N₂ into nitrates plants can use.",
      steps: [
        s(
          "Bacteria in legume root nodules (or lightning) fix N₂ into ammonia/nitrates.",
          "Fixation step.",
          "M1",
        ),
        s("Plants absorb these nitrates through roots.", "Plant uptake.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-bio-eco-05",
      difficulty: "advanced",
      prompt: "Explain the difference between a food chain and a food web.",
      answer: {
        type: "text",
        accepted: [
          "food chain is a single linear pathway of energy; food web is interconnected chains showing all feeding relationships",
          "chain = one path; web = many interconnected chains",
          "food web shows realistic complex feeding relationships",
        ],
      },
      finalAnswer:
        "A food chain is a single linear energy pathway; a food web shows interconnected feeding relationships.",
      steps: [
        s(
          "Food chain: producer → herbivore → carnivore (one path).",
          "Define chain.",
          "M1",
        ),
        s(
          "Food web: multiple chains linked — more realistic, shows alternative food sources.",
          "Define web.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 3 Biology seed, kept separate from CBE grades. */
export const kcseBiologyForm3: GradeSeed = {
  subject: "kcse-biology",
  grade: 3,
  strands: [
    {
      slug: "genetics-and-evolution",
      title: "Genetics and Evolution",
      subStrands: [
        {
          slug: "genetic-inheritance",
          title: "Genetic inheritance",
          description: "Chromosomes, genes, alleles and monohybrid crosses.",
          concepts: [geneticInheritance],
        },
        {
          slug: "variation-and-evolution",
          title: "Variation and evolution",
          description:
            "Variation, natural selection and evidence for evolution.",
          concepts: [evolution],
        },
      ],
    },
    {
      slug: "human-physiology",
      title: "Human Physiology",
      subStrands: [
        {
          slug: "respiration-and-excretion",
          title: "Respiration and excretion",
          description: "Breathing mechanism, gaseous exchange and excretion.",
          concepts: [respirationExcretion],
        },
        {
          slug: "homeostasis",
          title: "Homeostasis",
          description: "Temperature, blood sugar and osmoregulation.",
          concepts: [homeostasis],
        },
      ],
    },
    {
      slug: "ecology",
      title: "Ecology",
      subStrands: [
        {
          slug: "ecology-and-nutrient-cycles",
          title: "Ecology and nutrient cycles",
          description: "Populations, energy flow and carbon/nitrogen cycles.",
          concepts: [ecology],
        },
      ],
    },
    ...kcseBioF3ExpandA,
    ...kcseBioF3ExpandB,
  ],
};
