import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 2 Biology — expansion A                                   */
/* Covers: five kingdoms and animal classification, cell ultrastructure */
/* and microscopy, enzymes, balanced diet and deficiency diseases,     */
/* the alimentary canal in detail, the circulatory system in detail and */
/* the mechanism of breathing.                                         */
/* ------------------------------------------------------------------ */

const kingdomsOfLife = makeConcept({
  slug: "five-kingdoms-of-life-in-detail",
  title: "The five kingdoms of life in detail",
  summary:
    "Describe the characteristic features of each of the five kingdoms — Monera, Protoctista, Fungi, Plantae and Animalia — compare them and classify unfamiliar organisms.",
  lesson: {
    objectives: [
      "State the cell type, number of cells and mode of nutrition of each kingdom",
      "Give examples of organisms in each kingdom",
      "Classify an unfamiliar organism into the correct kingdom",
    ],
    explanation: [
      "Living organisms are placed in five kingdoms using three criteria: cell type (prokaryotic or eukaryotic), number of cells (unicellular or multicellular) and mode of nutrition (autotrophic or heterotrophic). The kingdoms are Monera, Protoctista, Fungi, Plantae and Animalia.",
      "Monera contains only bacteria — prokaryotic, unicellular cells with no true nucleus; they feed by absorption or photosynthesis. Protoctista contains unicellular eukaryotes such as amoeba, paramecium, euglena and unicellular algae; some are autotrophic and some heterotrophic. Fungi (yeasts, moulds, mushrooms, toadstools) are mostly multicellular eukaryotes that feed saprophytically by absorption and have chitin cell walls.",
      "Plantae are multicellular eukaryotes with cellulose cell walls that photosynthesise. Animalia are multicellular eukaryotes that ingest food and lack cell walls. When classifying an organism, work through the criteria in order: first prokaryotic or eukaryotic, then unicellular or multicellular, then how it feeds.",
    ],
    keyFacts: [
      {
        title: "Monera",
        statement:
          "Prokaryotic unicellular bacteria; no true nucleus; feed by absorption or photosynthesis.",
      },
      {
        title: "Protoctista",
        statement:
          "Unicellular eukaryotes — amoeba, paramecium, euglena, unicellular algae.",
      },
      {
        title: "Fungi",
        statement:
          "Mostly multicellular eukaryotes; saprophytic absorbers with chitin cell walls.",
      },
      {
        title: "Plantae",
        statement:
          "Multicellular photosynthetic eukaryotes with cellulose cell walls.",
      },
      {
        title: "Animalia",
        statement:
          "Multicellular heterotrophs that ingest food; no cell walls.",
      },
    ],
    workedExample: {
      problem:
        "An organism is unicellular, has a true nucleus and feeds by ingestion. Which kingdom?",
      steps: [
        "A true nucleus means eukaryotic, ruling out Monera.",
        "A unicellular eukaryote that ingests food is a protozoan — Protoctista.",
      ],
      answer: "Protoctista (e.g. amoeba).",
    },
    commonMistakes: [
      "Calling bacteria eukaryotic — bacteria are prokaryotic with no nucleus",
      "Placing unicellular algae in Plantae — they belong to Protoctista",
      "Thinking fungi have cellulose walls — their walls contain chitin",
      "Saying all Protoctista are heterotrophic — some algae photosynthesise",
    ],
    realLifeLink:
      "Yoghurt and cheese rely on bacteria (Monera), bread rises because yeast (Fungi) respires, and pond water teems with Protoctista such as paramecium.",
  },
  principles: [
    {
      kind: "definition",
      title: "Prokaryotic cell",
      statement:
        "A cell without a true nucleus; genetic material lies free in the cytoplasm.",
    },
    {
      kind: "definition",
      title: "Saprophytic nutrition",
      statement:
        "Feeding on dead organic matter by secreting enzymes and absorbing the products.",
    },
    {
      kind: "law",
      title: "Classification criteria",
      statement:
        "Kingdoms are separated by cell type, number of cells and mode of nutrition.",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-kin-01",
      "foundation",
      "Which kingdom contains only bacteria?",
      mcq(["Protoctista", "Monera", "Fungi", "Animalia"], 1),
      "Monera",
      [
        "Monera is the kingdom of bacteria.",
        "Bacteria are prokaryotic and unicellular.",
      ],
    ),
    q1(
      "kcbio2-a-kin-02",
      "foundation",
      "Yeast and mushrooms belong to which kingdom?",
      mcq(["Plantae", "Animalia", "Fungi", "Protoctista"], 2),
      "Fungi",
      ["Yeasts, moulds and mushrooms are fungi.", "They feed by absorption."],
    ),
    q1(
      "kcbio2-a-kin-03",
      "foundation",
      "Unicellular eukaryotes such as amoeba and paramecium belong to:",
      mcq(["Monera", "Plantae", "Protoctista", "Animalia"], 2),
      "Protoctista",
      [
        "Protoctista holds unicellular eukaryotes.",
        "Amoeba and paramecium have a true nucleus.",
      ],
    ),
    q1(
      "kcbio2-a-kin-04",
      "foundation",
      "The cell wall of fungi is made of:",
      mcq(["Cellulose", "Chitin", "Peptidoglycan", "Lignin"], 1),
      "Chitin",
      [
        "Fungal walls contain chitin.",
        "Cellulose is the plant wall material; peptidoglycan is bacterial.",
      ],
    ),
    q1(
      "kcbio2-a-kin-05",
      "foundation",
      "Members of the kingdom Plantae obtain their food by:",
      mcq(
        [
          "Ingesting other organisms",
          "Absorbing nutrients",
          "Photosynthesis",
          "Capturing prey",
        ],
        2,
      ),
      "Photosynthesis",
      ["Plants are autotrophs.", "They use light energy to make glucose."],
    ),
    q1(
      "kcbio2-a-kin-06",
      "standard",
      "What is the main difference between a bacterium and an amoeba?",
      mcq(
        [
          "Bacteria are larger",
          "Bacteria are prokaryotic with no nucleus; amoeba is a eukaryote with a nucleus",
          "Bacteria photosynthesise but amoeba does not",
          "Bacteria are multicellular",
        ],
        1,
      ),
      "Bacteria are prokaryotic with no nucleus; amoeba is a eukaryote with a nucleus",
      [
        "Prokaryotes lack a true nucleus.",
        "Amoeba has a nucleus and other organelles.",
      ],
    ),
    q1(
      "kcbio2-a-kin-07",
      "standard",
      "Which pair of organisms are both members of the kingdom Fungi?",
      mcq(
        [
          "Yeast and mushroom",
          "Amoeba and paramecium",
          "Maize and moss",
          "Tapeworm and roundworm",
        ],
        0,
      ),
      "Yeast and mushroom",
      [
        "Both are fungi.",
        "Amoeba is Protoctista; maize is Plantae; worms are Animalia.",
      ],
    ),
    q1(
      "kcbio2-a-kin-08",
      "standard",
      "Euglena can photosynthesise yet is placed in Protoctista because it is:",
      mcq(
        [
          "Prokaryotic",
          "Unicellular and eukaryotic",
          "Multicellular",
          "A fungus",
        ],
        1,
      ),
      "Unicellular and eukaryotic",
      [
        "Protoctista are unicellular eukaryotes.",
        "Euglena is not multicellular, so not Plantae.",
      ],
    ),
    q1(
      "kcbio2-a-kin-09",
      "standard",
      "A tapeworm lives inside the gut of a human and absorbs digested food. Its kingdom and mode of nutrition are:",
      mcq(
        [
          "Fungi — saprophytic",
          "Animalia — parasitic",
          "Protoctista — holozoic",
          "Monera — saprophytic",
        ],
        1,
      ),
      "Animalia — parasitic",
      ["Tapeworms are animals.", "Living on a host makes them parasites."],
    ),
    q1(
      "kcbio2-a-kin-10",
      "standard",
      "Why are bacteria placed in Monera rather than Protoctista?",
      mcq(
        [
          "Bacteria are multicellular",
          "Bacteria are prokaryotic — they have no true nucleus",
          "Bacteria are fungi",
          "Bacteria photosynthesise",
        ],
        1,
      ),
      "Bacteria are prokaryotic — they have no true nucleus",
      [
        "Monera is defined by prokaryotic cells.",
        "Protoctista are eukaryotic.",
      ],
    ),
    q1(
      "kcbio2-a-kin-11",
      "standard",
      "Which feature distinguishes kingdom Animalia from kingdom Plantae?",
      mcq(
        [
          "Animals have cell walls",
          "Animals ingest food and lack cell walls; plants photosynthesise and have cellulose walls",
          "Animals are unicellular",
          "Animals have chitin walls",
        ],
        1,
      ),
      "Animals ingest food and lack cell walls; plants photosynthesise and have cellulose walls",
      [
        "Nutrition and cell wall are the key differences.",
        "Plants are autotrophic; animals are heterotrophic.",
      ],
    ),
    q1(
      "kcbio2-a-kin-12",
      "advanced",
      "Explain the criteria used to place organisms into the five kingdoms.",
      text([
        "cell type (prokaryotic/eukaryotic), number of cells (unicellular/multicellular) and mode of nutrition (autotrophic/heterotrophic)",
        "prokaryotic or eukaryotic, unicellular or multicellular, and how the organism feeds",
        "the three criteria are cell type, cell number and nutrition",
      ]),
      "The five kingdoms are distinguished by three criteria: whether cells are prokaryotic or eukaryotic, whether the organism is unicellular or multicellular, and its mode of nutrition (autotrophic or heterotrophic).",
      ["List the three criteria.", "Explain each briefly."],
    ),
    q1(
      "kcbio2-a-kin-13",
      "advanced",
      "An organism is multicellular, has no cell walls and ingests food. Which kingdom does it belong to, and why?",
      mcq(
        [
          "Plantae — it is multicellular",
          "Animalia — multicellular heterotroph without cell walls",
          "Fungi — it absorbs food",
          "Protoctista — it is eukaryotic",
        ],
        1,
      ),
      "Animalia — multicellular heterotroph without cell walls",
      [
        "Multicellular rules out Protoctista and Monera.",
        "Ingesting food without cell walls places it in Animalia.",
      ],
    ),
    q1(
      "kcbio2-a-kin-14",
      "advanced",
      "A student says 'all unicellular organisms belong to Monera'. Correct this statement.",
      text([
        "unicellular eukaryotes belong to Protoctista; only prokaryotic unicellular organisms belong to Monera",
        "Monera contains only prokaryotes; unicellular eukaryotes like amoeba go to Protoctista",
        "not all unicellular organisms are bacteria — protozoa and unicellular algae are eukaryotic",
      ]),
      "The statement is wrong because Monera contains only prokaryotic unicellular organisms (bacteria); unicellular eukaryotes such as amoeba, paramecium and unicellular algae belong to Protoctista.",
      [
        "Identify the error.",
        "Give the correct kingdom for unicellular eukaryotes.",
      ],
    ),
    bq({
      key: "kcbio2-a-kin-15",
      difficulty: "standard",
      prompt: "State three differences between the kingdoms Fungi and Plantae.",
      answer: text([
        "fungi feed by absorption, plants photosynthesise; fungi have chitin walls, plants cellulose; fungi are heterotrophs, plants autotrophs",
        "mode of nutrition, cell wall composition and autotrophic vs heterotrophic",
        "fungi are saprophytes with chitin walls; plants photosynthesise with cellulose walls",
      ]),
      finalAnswer:
        "Fungi feed by absorption (saprophytes/parasites) and have chitin cell walls, while plants photosynthesise and have cellulose cell walls; fungi are heterotrophic and plants autotrophic.",
      steps: [
        [
          "Compare mode of nutrition.",
          "Fungi absorb nutrients; plants photosynthesise.",
          "M1",
        ],
        [
          "Compare cell wall and nutrition type.",
          "Chitin vs cellulose walls; heterotroph vs autotroph.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct difference, maximum two marks."],
    }),
    q1(
      "kcbio2-a-kin-16",
      "standard",
      "A mushroom growing on a decaying log feeds by absorbing nutrients. It belongs to kingdom:",
      mcq(["Plantae", "Animalia", "Fungi", "Protoctista"], 2),
      "Fungi",
      [
        "Absorptive feeding on dead matter is saprophytic — a fungal trait.",
        "Mushrooms are multicellular fungi.",
      ],
    ),
    q1(
      "kcbio2-a-kin-17",
      "advanced",
      "Compare the genetic material of a bacterium with that of a plant cell.",
      text([
        "bacterial DNA is free in the cytoplasm (no nucleus); plant DNA is inside a membrane-bound nucleus",
        "bacterium is prokaryotic with naked DNA; plant cell is eukaryotic with nuclear DNA",
        "in bacteria the DNA is not enclosed by a nuclear membrane; in plants it is",
      ]),
      "In a bacterium the DNA floats freely in the cytoplasm because it is prokaryotic, while in a plant cell the DNA is enclosed within a membrane-bound nucleus because it is eukaryotic.",
      ["Define prokaryotic vs eukaryotic.", "Relate to the nucleus."],
    ),
  ],
});

const animalClassification = makeConcept({
  slug: "classification-of-animals-vertebrates-and-invertebrates",
  title: "Classification of animals: vertebrates and invertebrates",
  summary:
    "Describe the main classes of vertebrates and invertebrates, their distinguishing features and give examples of each.",
  lesson: {
    objectives: [
      "Define vertebrates and invertebrates",
      "Describe the five classes of vertebrates and their features",
      "Name the major groups of invertebrates and their features",
    ],
    explanation: [
      "Animals are divided into vertebrates — those with a backbone (spinal column) — and invertebrates — those without one. Vertebrates include five classes: fish, amphibians, reptiles, birds and mammals.",
      "Fish live in water, breathe through gills, have scales and fins, and are cold-blooded (poikilothermic). Amphibians live on land and in water, breathe through moist skin and lungs, have a larval stage (tadpole) and are cold-blooded. Reptiles have dry scaly skin, lay shelled eggs on land and are cold-blooded. Birds have feathers, wings, a beak, lay hard-shelled eggs and are warm-blooded (homeothermic). Mammals have hair or fur, produce milk for their young and are warm-blooded.",
      "Invertebrates include protozoans (unicellular), coelenterates such as hydra and jellyfish, flatworms, roundworms, annelids such as earthworms, molluscs such as snails and squids, arthropods (insects, arachnids, crustaceans) and echinoderms such as starfish. Arthropods have jointed legs and an exoskeleton; annelids have segmented bodies; molluscs have soft bodies often with a shell.",
    ],
    keyFacts: [
      {
        title: "Vertebrate classes",
        statement:
          "Fish, amphibians, reptiles, birds and mammals — all have a backbone.",
      },
      {
        title: "Warm vs cold blooded",
        statement:
          "Birds and mammals are warm-blooded (homeothermic); fish, amphibians and reptiles are cold-blooded (poikilothermic).",
      },
      {
        title: "Arthropods",
        statement:
          "Jointed legs and a chitinous exoskeleton — insects, spiders, crabs.",
      },
      {
        title: "Molluscs",
        statement:
          "Soft-bodied animals, many with shells — snails, slugs, squids, octopuses.",
      },
      {
        title: "Annelids",
        statement: "Segmented worms — earthworms, leeches.",
      },
    ],
    workedExample: {
      problem:
        "An animal has feathers, lays hard-shelled eggs and is warm-blooded. Which class?",
      steps: [
        "Feathers and a beak indicate birds.",
        "Warm-blooded with hard-shelled eggs confirms the bird class.",
      ],
      answer: "Aves (birds).",
    },
    commonMistakes: [
      "Calling all animals with backbones warm-blooded — only birds and mammals are",
      "Thinking reptiles are cold-blooded vertebrates without scales — they have dry scales",
      "Confusing insects (6 legs, 3 body parts) with arachnids (8 legs, 2 body parts)",
      "Saying all invertebrates are worms — arthropods and molluscs are also invertebrates",
    ],
    realLifeLink:
      "Kenya's wildlife — fish in Lake Victoria, amphibians in forests, reptiles like the savannah monitor lizard, birds such as the crowned crane and mammals like the lion — illustrates each vertebrate class.",
  },
  principles: [
    {
      kind: "definition",
      title: "Vertebrate",
      statement: "An animal possessing a backbone (vertebral column).",
    },
    {
      kind: "definition",
      title: "Invertebrate",
      statement: "An animal without a backbone.",
    },
    {
      kind: "property",
      title: "Homeothermic",
      statement:
        "Warm-blooded — body temperature is maintained at a constant level (birds, mammals).",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-ani-01",
      "foundation",
      "Vertebrates are animals that possess:",
      mcq(["A shell", "A backbone", "Feathers", "Scales only"], 1),
      "A backbone",
      ["Vertebrates have a vertebral column.", "Invertebrates lack it."],
    ),
    q1(
      "kcbio2-a-ani-02",
      "foundation",
      "Which of the following is NOT a class of vertebrates?",
      mcq(["Fish", "Amphibians", "Insects", "Mammals"], 2),
      "Insects",
      [
        "Insects are invertebrates (arthropods).",
        "The five vertebrate classes are fish, amphibians, reptiles, birds, mammals.",
      ],
    ),
    q1(
      "kcbio2-a-ani-03",
      "foundation",
      "Fish breathe using:",
      mcq(["Lungs", "Gills", "Skin", "Tracheae"], 1),
      "Gills",
      [
        "Fish extract oxygen from water through gills.",
        "They also have fins and scales.",
      ],
    ),
    q1(
      "kcbio2-a-ani-04",
      "foundation",
      "Which class of vertebrates is characterised by feathers and a beak?",
      mcq(["Mammals", "Reptiles", "Birds", "Amphibians"], 2),
      "Birds",
      [
        "Feathers and a beak are unique to birds.",
        "Birds lay hard-shelled eggs.",
      ],
    ),
    q1(
      "kcbio2-a-ani-05",
      "foundation",
      "Mammals are distinguished from other vertebrates by producing:",
      mcq(["Eggs", "Milk for their young", "Feathers", "Scales"], 1),
      "Milk for their young",
      ["All female mammals produce milk.", "They also have hair or fur."],
    ),
    q1(
      "kcbio2-a-ani-06",
      "standard",
      "Which pair of features is correct for reptiles?",
      mcq(
        [
          "Moist skin and gills",
          "Dry scaly skin and shelled eggs laid on land",
          "Feathers and warm blood",
          "Hair and milk production",
        ],
        1,
      ),
      "Dry scaly skin and shelled eggs laid on land",
      [
        "Reptiles have dry scales and lay shelled eggs on land.",
        "They are cold-blooded.",
      ],
    ),
    q1(
      "kcbio2-a-ani-07",
      "standard",
      "Amphibians differ from reptiles mainly because amphibians:",
      mcq(
        [
          "Have dry scaly skin",
          "Have moist skin and undergo a larval (tadpole) stage",
          "Lay hard-shelled eggs",
          "Are warm-blooded",
        ],
        1,
      ),
      "Have moist skin and undergo a larval (tadpole) stage",
      [
        "Frogs and toads start life as aquatic tadpoles.",
        "Reptiles have dry scales and no larval stage.",
      ],
    ),
    q1(
      "kcbio2-a-ani-08",
      "standard",
      "Which of the following animals is warm-blooded?",
      mcq(["A lizard", "A frog", "A sparrow", "A Nile crocodile"], 2),
      "A sparrow",
      [
        "Birds are warm-blooded (homeothermic).",
        "Lizards, frogs and crocodiles are cold-blooded.",
      ],
    ),
    q1(
      "kcbio2-a-ani-09",
      "standard",
      "Earthworms belong to which invertebrate group?",
      mcq(["Arthropods", "Molluscs", "Annelids", "Coelenterates"], 2),
      "Annelids",
      ["Annelids are segmented worms.", "Earthworms and leeches are annelids."],
    ),
    q1(
      "kcbio2-a-ani-10",
      "standard",
      "Snails and squids are examples of:",
      mcq(["Arthropods", "Annelids", "Molluscs", "Nematodes"], 2),
      "Molluscs",
      [
        "Molluscs have soft bodies, many with shells.",
        "Squids lack shells but are still molluscs.",
      ],
    ),
    q1(
      "kcbio2-a-ani-11",
      "standard",
      "The main difference between insects and arachnids is that insects have:",
      mcq(
        [
          "Eight legs",
          "Six legs and three body parts",
          "Two pairs of antennae",
          "No exoskeleton",
        ],
        1,
      ),
      "Six legs and three body parts",
      [
        "Insects have 6 legs and 3 body segments.",
        "Arachnids (spiders) have 8 legs and 2 body parts.",
      ],
    ),
    q1(
      "kcbio2-a-ani-12",
      "advanced",
      "Explain why birds and mammals are grouped together as warm-blooded animals.",
      text([
        "they maintain a constant body temperature regardless of environmental temperature",
        "birds and mammals are homeothermic — their body temperature stays constant",
        "they regulate body temperature internally rather than depending on the surroundings",
      ]),
      "Birds and mammals are homeothermic (warm-blooded) because they maintain a constant internal body temperature through metabolic heat production, independent of the environmental temperature.",
      ["Define homeothermic.", "Contrast with poikilothermic animals."],
    ),
    q1(
      "kcbio2-a-ani-13",
      "advanced",
      "A biologist finds an animal with a backbone, dry scaly skin and lungs that lays eggs on land. Identify the class and give a reason.",
      mcq(
        [
          "Amphibian — moist skin",
          "Reptile — dry scaly skin and shelled eggs",
          "Bird — feathers",
          "Mammal — hair",
        ],
        1,
      ),
      "Reptile — dry scaly skin and shelled eggs",
      [
        "Dry scales and shelled land eggs are reptilian features.",
        "Amphibians have moist skin and need water to breed.",
      ],
    ),
    bq({
      key: "kcbio2-a-ani-14",
      difficulty: "standard",
      prompt: "State two differences between fish and amphibians.",
      answer: text([
        "fish breathe through gills and have scales; amphibians breathe through moist skin and lungs and have a tadpole stage",
        "fish are fully aquatic with gills; amphibians live on land and water with moist skin",
        "fish have gills, scales and fins; amphibians have moist skin and undergo metamorphosis",
      ]),
      finalAnswer:
        "Fish breathe through gills, have scales and fins and live entirely in water, while amphibians breathe through moist skin and lungs, have a larval tadpole stage and live both on land and in water.",
      steps: [
        [
          "Compare breathing and skin.",
          "Gills/scales vs moist skin/lungs.",
          "M1",
        ],
        [
          "Compare habitat and development.",
          "Fully aquatic vs land-water; no larva vs tadpole.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct difference, maximum two marks."],
    }),
    q1(
      "kcbio2-a-ani-15",
      "advanced",
      "Why are insects, spiders and crabs grouped together as arthropods despite their differences?",
      text([
        "they all have jointed legs and a hard exoskeleton made of chitin",
        "arthropods share jointed appendages and a chitinous exoskeleton",
        "the common features are jointed legs and an external skeleton",
      ]),
      "They are all arthropods because they share jointed legs (appendages) and a hard external skeleton (exoskeleton) made of chitin, even though they differ in number of legs and body segments.",
      [
        "Identify the shared features.",
        "Acknowledge differences in legs/body parts.",
      ],
    ),
    q1(
      "kcbio2-a-ani-16",
      "foundation",
      "Which invertebrate group includes hydra and jellyfish?",
      mcq(["Molluscs", "Annelids", "Coelenterates", "Nematodes"], 2),
      "Coelenterates",
      [
        "Coelenterates are simple aquatic animals with stinging cells.",
        "Hydra, jellyfish and corals belong here.",
      ],
    ),
    q1(
      "kcbio2-a-ani-17",
      "standard",
      "Reptiles are described as cold-blooded (poikilothermic) because they:",
      mcq(
        [
          "Produce their own body heat",
          "Their body temperature varies with the environment",
          "Have feathers to keep warm",
          "Live only in hot places",
        ],
        1,
      ),
      "Their body temperature varies with the environment",
      [
        "Poikilotherms cannot regulate body temperature internally.",
        "Their temperature rises and falls with surroundings.",
      ],
    ),
    q1(
      "kcbio2-a-ani-18",
      "advanced",
      "Explain how the presence or absence of a backbone is used to classify animals, and name the two resulting groups.",
      text([
        "animals with a backbone are vertebrates; those without are invertebrates",
        "vertebrates possess a spinal column; invertebrates lack one",
        "the two groups are vertebrates (with backbone) and invertebrates (without)",
      ]),
      "Animals are classified as vertebrates if they possess a backbone (vertebral column) and as invertebrates if they lack one.",
      ["State the criterion.", "Name both groups."],
    ),
  ],
});

const cellUltrastructure = makeConcept({
  slug: "cell-structure-and-ultrastructure",
  title: "Cell structure and ultrastructure",
  summary:
    "Describe the structure and functions of cell organelles, compare plant and animal cells, distinguish prokaryotic and eukaryotic cells and explain the electron microscope.",
  lesson: {
    objectives: [
      "Identify the main cell organelles and their functions",
      "Compare plant and animal cells",
      "Distinguish prokaryotic from eukaryotic cells",
      "Describe the electron microscope and its advantages",
    ],
    explanation: [
      "The nucleus controls cell activities and contains DNA; the nuclear membrane surrounds it. The cytoplasm is the jelly-like medium where organelles float. Mitochondria release energy through respiration and are called the 'powerhouse' of the cell. Ribosomes are tiny sites of protein synthesis.",
      "The endoplasmic reticulum transports materials — rough ER (studded with ribosomes) makes proteins while smooth ER makes lipids. The Golgi bodies package and secrete substances. Lysosomes contain digestive enzymes. Vacuoles store water, food and waste. Chloroplasts (in plant cells) contain chlorophyll for photosynthesis. The cell membrane controls what enters and leaves the cell; the cell wall (plants, fungi, bacteria) gives support.",
      "Prokaryotic cells (bacteria) lack a true nucleus and membrane-bound organelles; their DNA is free in the cytoplasm. Eukaryotic cells (plants, animals, fungi, protoctists) have a nucleus and membrane-bound organelles. Plant cells have a cell wall, chloroplasts and a large vacuole that animal cells lack.",
    ],
    keyFacts: [
      {
        title: "Nucleus",
        statement: "Controls cell activities; contains DNA.",
      },
      {
        title: "Mitochondria",
        statement: "Release energy during respiration — the cell's powerhouse.",
      },
      {
        title: "Ribosomes",
        statement: "Tiny sites of protein synthesis.",
      },
      {
        title: "Golgi bodies",
        statement: "Package and secrete substances from the cell.",
      },
      {
        title: "Chloroplasts",
        statement:
          "Contain chlorophyll; site of photosynthesis (plant cells only).",
      },
      {
        title: "Cell wall",
        statement:
          "Rigid support layer outside the cell membrane (plants, fungi, bacteria).",
      },
    ],
    workedExample: {
      problem:
        "A cell has a nucleus, mitochondria and chloroplasts but no cell wall. Is it plant or animal?",
      steps: [
        "Chloroplasts suggest plant, but animal cells lack them too.",
        "No cell wall rules out a plant cell — it must be an animal cell (e.g. some algae-like protoctist aside).",
      ],
      answer:
        "It cannot be a typical plant cell (no cell wall); it is an animal-type cell with unusual chloroplasts, or a protoctist.",
    },
    commonMistakes: [
      "Thinking the nucleus makes proteins — ribosomes do",
      "Confusing chloroplasts (photosynthesis) with mitochondria (respiration)",
      "Saying animal cells have cell walls — only plant, fungal and bacterial cells do",
      "Believing the cell membrane is the same as the cell wall",
    ],
    realLifeLink:
      "Muscle cells contain many mitochondria to release the energy needed for contraction; leaf palisade cells are packed with chloroplasts.",
  },
  principles: [
    {
      kind: "definition",
      title: "Organelle",
      statement:
        "A membrane-bound structure inside a eukaryotic cell with a specific function.",
    },
    {
      kind: "property",
      title: "Cell membrane",
      statement:
        "Selectively permeable — controls the movement of substances in and out of the cell.",
    },
    {
      kind: "law",
      title: "Division of labour",
      statement:
        "Each organelle performs a specific function, like organs in a body.",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-cel-01",
      "foundation",
      "Which organelle is known as the 'powerhouse of the cell'?",
      mcq(["Nucleus", "Ribosome", "Mitochondrion", "Vacuole"], 2),
      "Mitochondrion",
      [
        "Mitochondria release energy by respiration.",
        "They are abundant in active cells.",
      ],
    ),
    q1(
      "kcbio2-a-cel-02",
      "foundation",
      "The control centre of the cell that contains DNA is the:",
      mcq(["Cytoplasm", "Nucleus", "Cell membrane", "Ribosome"], 1),
      "Nucleus",
      [
        "The nucleus houses the chromosomes/DNA.",
        "It controls all cell activities.",
      ],
    ),
    q1(
      "kcbio2-a-cel-03",
      "foundation",
      "Protein synthesis in the cell takes place at the:",
      mcq(["Lysosomes", "Golgi bodies", "Ribosomes", "Chloroplasts"], 2),
      "Ribosomes",
      [
        "Ribosomes are the sites of protein synthesis.",
        "They may be free or attached to rough ER.",
      ],
    ),
    q1(
      "kcbio2-a-cel-04",
      "foundation",
      "Which organelle is found only in plant cells?",
      mcq(["Mitochondria", "Ribosomes", "Chloroplast", "Nucleus"], 2),
      "Chloroplast",
      [
        "Chloroplasts contain chlorophyll for photosynthesis.",
        "Animal cells lack chloroplasts.",
      ],
    ),
    q1(
      "kcbio2-a-cel-05",
      "foundation",
      "The cell membrane functions to:",
      mcq(
        [
          "Give the cell its shape",
          "Control what enters and leaves the cell",
          "Store water",
          "Produce proteins",
        ],
        1,
      ),
      "Control what enters and leaves the cell",
      [
        "The membrane is selectively permeable.",
        "It regulates exchange with the environment.",
      ],
    ),
    q1(
      "kcbio2-a-cel-06",
      "standard",
      "Which structure packages and secretes substances such as enzymes from the cell?",
      mcq(["Lysosome", "Golgi body", "Ribosome", "Vacuole"], 1),
      "Golgi body",
      [
        "Golgi bodies modify, package and secrete products.",
        "They work like a dispatch office.",
      ],
    ),
    q1(
      "kcbio2-a-cel-07",
      "standard",
      "Lysosomes contain enzymes that:",
      mcq(
        [
          "Build proteins",
          "Digest worn-out cell parts and foreign material",
          "Release energy",
          "Store water",
        ],
        1,
      ),
      "Digest worn-out cell parts and foreign material",
      [
        "Lysosomes are the digestive system of the cell.",
        "They break down debris and pathogens.",
      ],
    ),
    q1(
      "kcbio2-a-cel-08",
      "standard",
      "The rough endoplasmic reticulum is called 'rough' because it is studded with:",
      mcq(["Chloroplasts", "Ribosomes", "Lysosomes", "Vacuoles"], 1),
      "Ribosomes",
      [
        "Ribosomes attached to ER give it a rough appearance.",
        "It transports proteins made on the ribosomes.",
      ],
    ),
    q1(
      "kcbio2-a-cel-09",
      "standard",
      "Which three structures are present in a plant cell but absent in an animal cell?",
      mcq(
        [
          "Nucleus, mitochondria, ribosomes",
          "Cell wall, chloroplasts, large permanent vacuole",
          "Cell membrane, cytoplasm, lysosomes",
          "Golgi bodies, ER, mitochondria",
        ],
        1,
      ),
      "Cell wall, chloroplasts, large permanent vacuole",
      [
        "Plant cells have a wall, chloroplasts and a large vacuole.",
        "Animal cells have none of these.",
      ],
    ),
    q1(
      "kcbio2-a-cel-10",
      "standard",
      "Prokaryotic cells differ from eukaryotic cells because they:",
      mcq(
        [
          "Have a nucleus",
          "Lack a true nucleus and membrane-bound organelles",
          "Are always multicellular",
          "Have chloroplasts",
        ],
        1,
      ),
      "Lack a true nucleus and membrane-bound organelles",
      [
        "Prokaryotes have free-floating DNA.",
        "Only eukaryotes have a nucleus and organelles.",
      ],
    ),
    q1(
      "kcbio2-a-cel-11",
      "standard",
      "The large central vacuole in plant cells mainly functions to:",
      mcq(
        [
          "Release energy",
          "Store water, food and waste; maintain turgor",
          "Synthesise proteins",
          "Control cell division",
        ],
        1,
      ),
      "Store water, food and waste; maintain turgor",
      [
        "The vacuole stores substances and keeps the cell turgid.",
        "It pushes the cell membrane against the cell wall.",
      ],
    ),
    q1(
      "kcbio2-a-cel-12",
      "advanced",
      "Explain why a muscle cell contains many more mitochondria than a skin cell.",
      text([
        "muscle cells need large amounts of energy for contraction; mitochondria release that energy through respiration",
        "active cells like muscle require more ATP so they have more mitochondria",
        "mitochondria supply the energy needed for muscle contraction so there are many",
      ]),
      "Muscle cells contract constantly and therefore need large amounts of energy (ATP); since mitochondria release energy through respiration, muscle cells contain many more mitochondria than less active cells like skin cells.",
      ["Link mitochondria to energy release.", "Relate to muscle activity."],
    ),
    q1(
      "kcbio2-a-cel-13",
      "advanced",
      "A bacterial cell and a plant cell are compared. State two differences in their structure.",
      text([
        "bacterium is prokaryotic with no nucleus; plant cell is eukaryotic with a nucleus and organelles",
        "bacteria lack a nucleus and membrane-bound organelles; plants have both",
        "bacterial DNA is free in cytoplasm; plant DNA is inside a nucleus",
      ]),
      "A bacterium is prokaryotic — it has no true nucleus and no membrane-bound organelles, with DNA free in the cytoplasm — while a plant cell is eukaryotic with a nucleus, mitochondria, ribosomes and other organelles.",
      ["Compare nucleus presence.", "Compare organelles."],
    ),
    bq({
      key: "kcbio2-a-cel-14",
      difficulty: "standard",
      prompt:
        "State the function of each of the following: nucleus, mitochondria, ribosomes, Golgi bodies.",
      answer: text([
        "nucleus controls activities; mitochondria release energy; ribosomes synthesise proteins; Golgi bodies package and secrete substances",
        "control centre, powerhouse, protein factories, packaging",
        "nucleus = control; mitochondria = energy; ribosomes = protein synthesis; Golgi = secretion",
      ]),
      finalAnswer:
        "Nucleus — controls cell activities and holds DNA; mitochondria — release energy through respiration; ribosomes — synthesise proteins; Golgi bodies — package and secrete substances.",
      steps: [
        [
          "State function of nucleus and mitochondria.",
          "Control centre and energy release.",
          "M1",
        ],
        [
          "State function of ribosomes and Golgi bodies.",
          "Protein synthesis and packaging/secretion.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct function, maximum four."],
    }),
    q1(
      "kcbio2-a-cel-15",
      "advanced",
      "The electron microscope has a much higher magnification than the light microscope. Explain why.",
      text([
        "it uses a beam of electrons which has a much shorter wavelength than light, giving greater resolving power",
        "electrons have shorter wavelengths than visible light so finer detail can be resolved",
        "the electron beam provides higher resolution because its wavelength is smaller",
      ]),
      "The electron microscope uses a beam of electrons instead of light; electrons have a much shorter wavelength than visible light, giving far greater resolving power and allowing organelles (ultrastructure) to be seen.",
      ["Compare light vs electron source.", "Link wavelength to resolution."],
    ),
    q1(
      "kcbio2-a-cel-16",
      "foundation",
      "The jelly-like substance in which cell organelles are suspended is called:",
      mcq(["Nucleoplasm", "Cytoplasm", "Chloroplast", "Cell sap"], 1),
      "Cytoplasm",
      ["Cytoplasm fills the cell.", "Many reactions occur in the cytoplasm."],
    ),
    q1(
      "kcbio2-a-cel-17",
      "standard",
      "Smooth endoplasmic reticulum is mainly involved in the synthesis of:",
      mcq(["Proteins", "Lipids and steroids", "DNA", "Cellulose"], 1),
      "Lipids and steroids",
      [
        "Smooth ER lacks ribosomes.",
        "It makes lipids, steroids and detoxifies substances.",
      ],
    ),
    q1(
      "kcbio2-a-cel-18",
      "advanced",
      "A cell placed in a hypertonic solution shrinks. Which cell structure is responsible for this behaviour and why?",
      text([
        "the cell membrane is selectively permeable and allows water to leave by osmosis, so the cell shrinks",
        "water moves out by osmosis through the partially permeable membrane",
        "the cell membrane controls water movement; in hypertonic solution water leaves the cell",
      ]),
      "The cell membrane is selectively (partially) permeable; in a hypertonic solution water leaves the cell by osmosis, causing it to shrink (plasmolysis in plant cells).",
      ["Identify the membrane's role.", "Explain water movement by osmosis."],
    ),
  ],
});

const enzymes = makeConcept({
  slug: "enzymes-and-their-action",
  title: "Enzymes and their action",
  summary:
    "Describe the nature of enzymes, the lock-and-key model of enzyme action, enzyme specificity and the factors that affect enzyme activity including temperature and pH.",
  lesson: {
    objectives: [
      "Define enzymes and state their chemical nature",
      "Explain enzyme action using the lock-and-key model",
      "Describe enzyme specificity",
      "Explain how temperature and pH affect enzyme activity",
    ],
    explanation: [
      "Enzymes are biological catalysts — proteins produced by living cells that speed up chemical reactions without being used up. Most enzymes are proteins, though a few RNA molecules (ribozymes) also act as catalysts. Because they are catalysts, a small amount of enzyme can act on a large amount of substrate.",
      "In the lock-and-key model, each enzyme has an active site with a specific shape that fits only one substrate — like a key fitting a lock. When the substrate fits the active site, an enzyme-substrate complex forms, the reaction occurs and the products are released, leaving the enzyme unchanged and free to act again.",
      "Enzyme activity is affected by temperature and pH. Each enzyme has an optimum temperature (usually around 37°C in humans) and optimum pH (e.g. pepsin in acid, trypsin in alkaline). Beyond the optimum the enzyme denatures — its active site loses shape and it stops working. Low temperatures slow the reaction because molecules move less; high temperatures denature the enzyme.",
    ],
    keyFacts: [
      {
        title: "Enzyme",
        statement:
          "A biological catalyst — a protein that speeds up reactions without being used up.",
      },
      {
        title: "Active site",
        statement:
          "The part of the enzyme with a specific shape that binds the substrate.",
      },
      {
        title: "Specificity",
        statement:
          "Each enzyme acts on only one substrate (or a few closely related ones).",
      },
      {
        title: "Optimum",
        statement:
          "Each enzyme works fastest at an optimum temperature and pH.",
      },
      {
        title: "Denaturation",
        statement:
          "Permanent loss of enzyme shape and activity at extreme temperature or pH.",
      },
    ],
    workedExample: {
      problem:
        "Pepsin works best in the acidic stomach but is destroyed in the alkaline small intestine. Explain.",
      steps: [
        "Pepsin's optimum pH is acidic (around 2).",
        "In alkaline conditions the active site changes shape — the enzyme denatures.",
      ],
      answer:
        "Pepsin is specific to acidic conditions; at the alkaline pH of the small intestine its active site loses shape and it denatures, stopping protein digestion.",
    },
    commonMistakes: [
      "Saying enzymes are used up in reactions — they are recycled",
      "Thinking all enzymes work at the same pH — each has an optimum",
      "Confusing denaturation with reversible inhibition",
      "Believing enzymes work faster at any temperature — high temperatures denature them",
    ],
    realLifeLink:
      "Laundry detergents contain protease and lipase enzymes that digest stains at low temperatures, saving energy; biological washing powders exploit enzyme specificity.",
  },
  principles: [
    {
      kind: "definition",
      title: "Enzyme",
      statement:
        "A protein catalyst produced by living cells that speeds up biochemical reactions.",
    },
    {
      kind: "law",
      title: "Lock and key",
      statement:
        "An enzyme's active site has a specific shape complementary to its substrate.",
    },
    {
      kind: "law",
      title: "Denaturation",
      statement:
        "Extreme temperature or pH permanently changes an enzyme's shape, destroying its activity.",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-enz-01",
      "foundation",
      "Enzymes are best described as:",
      mcq(
        [
          "Reactants in reactions",
          "Biological catalysts",
          "Types of carbohydrate",
          "Cell organelles",
        ],
        1,
      ),
      "Biological catalysts",
      [
        "Enzymes speed up reactions without being consumed.",
        "They are protein catalysts.",
      ],
    ),
    q1(
      "kcbio2-a-enz-02",
      "foundation",
      "The chemical nature of most enzymes is:",
      mcq(["Carbohydrate", "Lipid", "Protein", "Nucleic acid only"], 2),
      "Protein",
      [
        "Enzymes are proteins.",
        "A few ribozymes are RNA but most are proteins.",
      ],
    ),
    q1(
      "kcbio2-a-enz-03",
      "foundation",
      "The part of an enzyme that binds the substrate is the:",
      mcq(["Nucleus", "Active site", "Cell wall", "Membrane"], 1),
      "Active site",
      [
        "The active site has the shape that fits the substrate.",
        "It is where catalysis occurs.",
      ],
    ),
    q1(
      "kcbio2-a-enz-04",
      "foundation",
      "Enzyme specificity means that an enzyme:",
      mcq(
        [
          "Works on any substrate",
          "Acts on only one substrate or a few related ones",
          "Works only once",
          "Is destroyed after use",
        ],
        1,
      ),
      "Acts on only one substrate or a few related ones",
      [
        "The active site fits only complementary substrates.",
        "One enzyme — one substrate (mostly).",
      ],
    ),
    q1(
      "kcbio2-a-enz-05",
      "foundation",
      "In the lock-and-key model, the substrate fits into the enzyme's:",
      mcq(["Nucleus", "Active site", "Membrane", "Wall"], 1),
      "Active site",
      [
        "The substrate is the key; the active site is the lock.",
        "They must be complementary in shape.",
      ],
    ),
    q1(
      "kcbio2-a-enz-06",
      "standard",
      "What happens to an enzyme's activity as temperature rises beyond its optimum?",
      mcq(
        [
          "It increases forever",
          "It decreases because the enzyme denatures",
          "It stays constant",
          "It becomes a reactant",
        ],
        1,
      ),
      "It decreases because the enzyme denatures",
      [
        "High temperature changes the active site's shape.",
        "Denatured enzymes cannot bind substrate.",
      ],
    ),
    q1(
      "kcbio2-a-enz-07",
      "standard",
      "Pepsin digests protein in the stomach. Its optimum pH is:",
      mcq(["Alkaline", "Neutral", "Acidic", "Any pH"], 2),
      "Acidic",
      [
        "The stomach produces hydrochloric acid.",
        "Pepsin works best at low pH.",
      ],
    ),
    q1(
      "kcbio2-a-enz-08",
      "standard",
      "Denaturation of an enzyme means:",
      mcq(
        [
          "It works faster",
          "Its active site loses its shape permanently and activity stops",
          "It is digested",
          "It becomes a substrate",
        ],
        1,
      ),
      "Its active site loses its shape permanently and activity stops",
      [
        "Denaturation is a permanent change in shape.",
        "The enzyme cannot be renatured.",
      ],
    ),
    q1(
      "kcbio2-a-enz-09",
      "standard",
      "Low temperatures slow enzyme reactions because:",
      mcq(
        [
          "Enzymes are destroyed",
          "Molecules move less and collide less frequently",
          "The pH changes",
          "Substrate is used up",
        ],
        1,
      ),
      "Molecules move less and collide less frequently",
      [
        "Lower temperature = less kinetic energy.",
        "Fewer enzyme-substrate collisions per second.",
      ],
    ),
    q1(
      "kcbio2-a-enz-10",
      "standard",
      "Which enzyme begins the digestion of starch in the mouth?",
      mcq(["Pepsin", "Lipase", "Amylase", "Trypsin"], 2),
      "Amylase",
      [
        "Salivary amylase (ptyalin) digests starch to maltose.",
        "It works in the slightly alkaline mouth.",
      ],
    ),
    q1(
      "kcbio2-a-enz-11",
      "standard",
      "An enzyme-substrate complex forms when:",
      mcq(
        [
          "The enzyme is destroyed",
          "The substrate fits the enzyme's active site",
          "The product is formed",
          "The cell divides",
        ],
        1,
      ),
      "The substrate fits the enzyme's active site",
      [
        "Binding of substrate to active site forms the complex.",
        "Products are released after the reaction.",
      ],
    ),
    q1(
      "kcbio2-a-enz-12",
      "advanced",
      "Explain why enzymes are described as catalysts.",
      text([
        "they speed up reactions without being used up or changing the products",
        "enzymes lower the activation energy of reactions and are unchanged at the end",
        "they accelerate reactions but are not consumed in the process",
      ]),
      "Enzymes are catalysts because they speed up biochemical reactions by lowering the activation energy, and they emerge from the reaction unchanged and free to be reused — they are not consumed.",
      ["Define catalyst.", "State that enzyme is unchanged after reaction."],
    ),
    q1(
      "kcbio2-a-enz-13",
      "advanced",
      "A student adds more substrate to an enzyme reaction and finds the rate increases up to a point, then levels off. Explain.",
      text([
        "all active sites become occupied (saturated) so extra substrate cannot speed the reaction further",
        "the rate plateaus when every enzyme molecule is working at maximum capacity",
        "once substrate is in excess, enzyme concentration becomes the limiting factor",
      ]),
      "As substrate increases the rate rises until all the enzyme's active sites are occupied; beyond that point the reaction rate is limited by enzyme concentration and cannot increase further.",
      ["Link rate to active site availability.", "Mention saturation."],
    ),
    q1(
      "kcbio2-a-enz-14",
      "advanced",
      "Trypsin works in the small intestine but is inactive in the stomach. Explain in terms of pH and denaturation.",
      text([
        "trypsin's optimum pH is alkaline; the acidic stomach denatures it, so it only works once it reaches the alkaline intestine",
        "the stomach acid destroys trypsin because it is not adapted to acidic pH",
        "trypsin requires alkaline conditions; stomach acid denatures its active site",
      ]),
      "Trypsin has an alkaline optimum pH; in the acidic stomach its active site loses shape and it denatures, so it only becomes active when it reaches the alkaline conditions of the small intestine.",
      ["State trypsin's optimum pH.", "Explain denaturation by acid."],
    ),
    bq({
      key: "kcbio2-a-enz-15",
      difficulty: "standard",
      prompt:
        "State three factors that affect the rate of enzyme action and explain each.",
      answer: text([
        "temperature — higher up to optimum increases collisions, then denaturation; pH — each enzyme has an optimum; substrate concentration — more substrate increases rate up to saturation",
        "temperature, pH and substrate concentration all affect enzyme activity",
        "optimum temperature, optimum pH and substrate availability",
      ]),
      finalAnswer:
        "Temperature (increases rate up to optimum then denatures), pH (each enzyme has an optimum — extremes denature it) and substrate concentration (more substrate increases rate until all active sites are saturated).",
      steps: [
        [
          "Name temperature and pH effects.",
          "Both have optima; extremes denature the enzyme.",
          "M1",
        ],
        [
          "Name substrate concentration effect.",
          "Rate rises until active sites are saturated.",
          "A1",
        ],
      ],
      notes: ["Award one mark per factor with explanation, maximum three."],
    }),
    q1(
      "kcbio2-a-enz-16",
      "foundation",
      "Which enzyme digests proteins in the stomach?",
      mcq(["Amylase", "Lipase", "Pepsin", "Bile"], 2),
      "Pepsin",
      ["Pepsin is the gastric protease.", "It works in acid conditions."],
    ),
    q1(
      "kcbio2-a-enz-17",
      "standard",
      "Why are enzymes said to be 'specific' in their action?",
      text([
        "each enzyme's active site fits only one substrate, like a key in a lock",
        "the active site shape is complementary to only one substrate",
        "an enzyme catalyses only the reaction of its specific substrate",
      ]),
      "Each enzyme has an active site with a shape complementary to only one substrate (or a few closely related ones), so it catalyses only that specific reaction — like a key fitting only its own lock.",
      ["Refer to active site shape.", "Give the lock-and-key analogy."],
    ),
    q1(
      "kcbio2-a-enz-18",
      "advanced",
      "In an experiment, a protease enzyme stops working after being heated to 80°C. Explain what has happened at the molecular level.",
      text([
        "the high temperature denatured the enzyme — the active site changed shape so substrate can no longer bind",
        "heat broke the bonds holding the enzyme's shape, destroying the active site",
        "the enzyme was denatured: its tertiary structure and active site were permanently altered",
      ]),
      "Heating to 80°C denatured the enzyme — the high temperature broke the bonds maintaining its three-dimensional shape, so the active site changed and could no longer bind the substrate, permanently stopping its activity.",
      ["Define denaturation.", "Relate shape change to loss of function."],
    ),
    q1(
      "kcbio2-a-enz-19",
      "foundation",
      "Enzymes are produced by:",
      mcq(
        ["Only plants", "Living cells", "Only animals", "Non-living chemicals"],
        1,
      ),
      "Living cells",
      [
        "All living cells produce enzymes.",
        "They are proteins synthesised by cells.",
      ],
    ),
    q1(
      "kcbio2-a-enz-20",
      "standard",
      "The optimum temperature for most human enzymes is about:",
      mcq(["0°C", "25°C", "37°C", "100°C"], 2),
      "37°C",
      [
        "Human body temperature is about 37°C.",
        "Enzymes work fastest near body temperature.",
      ],
    ),
  ],
});

const balancedDietAndDeficiency = makeConcept({
  slug: "balanced-diet-and-deficiency-diseases",
  title: "Balanced diet and deficiency diseases",
  summary:
    "Describe the components of a balanced diet, the functions of vitamins and minerals and the deficiency diseases caused by lack of each nutrient.",
  lesson: {
    objectives: [
      "List the components of a balanced diet and their functions",
      "State the functions of the main vitamins and minerals",
      "Identify deficiency diseases and their causes",
    ],
    explanation: [
      "A balanced diet contains all the nutrients needed in the right amounts: carbohydrates and fats for energy, proteins for growth and repair, vitamins and minerals for metabolic processes, water for transport and chemical reactions, and roughage (fibre) to aid peristalsis.",
      "Vitamins are needed in small amounts: vitamin A prevents night blindness and keeps skin healthy; vitamin B (B1, B2, B3, B12) is needed for healthy nerves, skin and red blood cells; vitamin C prevents scurvy and helps wound healing; vitamin D helps calcium absorption for strong bones. Minerals: calcium and phosphorus build bones and teeth; iron is needed to make haemoglobin; iodine is needed for the thyroid hormone; sodium and potassium help nerve function.",
      "Deficiency diseases result from lack of a nutrient: scurvy (vitamin C) causes bleeding gums; rickets (vitamin D/calcium) causes soft bones and bow legs; anaemia (iron) causes tiredness and pale skin; goitre (iodine) causes swollen thyroid; kwashiorkor (protein) causes swollen belly and stunted growth; night blindness (vitamin A) causes poor vision in dim light; pellagra (vitamin B3) causes skin lesions and diarrhoea.",
    ],
    keyFacts: [
      {
        title: "Balanced diet",
        statement:
          "Carbohydrates, proteins, fats, vitamins, minerals, water and roughage in the right amounts.",
      },
      {
        title: "Vitamin C",
        statement:
          "Prevents scurvy; needed for healthy gums and wound healing.",
      },
      {
        title: "Vitamin D",
        statement:
          "Needed with calcium for strong bones; deficiency causes rickets.",
      },
      {
        title: "Iron",
        statement: "Needed to make haemoglobin; deficiency causes anaemia.",
      },
      {
        title: "Roughage",
        statement:
          "Fibre that adds bulk and aids peristalsis, preventing constipation.",
      },
    ],
    workedExample: {
      problem:
        "A child has swollen, bleeding gums and poor wound healing. What is the likely deficiency?",
      steps: [
        "Bleeding gums and poor healing are classic scurvy signs.",
        "Scurvy is caused by lack of vitamin C.",
      ],
      answer: "Vitamin C deficiency (scurvy).",
    },
    commonMistakes: [
      "Confusing vitamins (needed in tiny amounts) with proteins (needed in large amounts)",
      "Thinking all deficiency diseases are caused by lack of calories — many are vitamin/mineral lacks",
      "Saying roughage is digested — it is not, it just adds bulk",
      "Linking rickets to lack of iron — it is vitamin D/calcium deficiency",
    ],
    realLifeLink:
      "In Kenya, iodine deficiency causes goitre in some highland areas, so salt is fortified with iodine; vitamin A capsules are given to children to prevent night blindness.",
  },
  principles: [
    {
      kind: "definition",
      title: "Balanced diet",
      statement:
        "A diet containing all nutrients in the correct proportions for health.",
    },
    {
      kind: "law",
      title: "Deficiency disease",
      statement: "A disease caused by lack of a specific nutrient in the diet.",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-die-01",
      "foundation",
      "A balanced diet must contain which of the following?",
      mcq(
        [
          "Only carbohydrates",
          "Carbohydrates, proteins, fats, vitamins, minerals, water and roughage",
          "Only proteins",
          "Only water",
        ],
        1,
      ),
      "Carbohydrates, proteins, fats, vitamins, minerals, water and roughage",
      [
        "All these components are needed in a balanced diet.",
        "Each has a specific function.",
      ],
    ),
    q1(
      "kcbio2-a-die-02",
      "foundation",
      "Which nutrient is the body's main source of energy?",
      mcq(["Protein", "Vitamin C", "Carbohydrate", "Iron"], 2),
      "Carbohydrate",
      [
        "Carbohydrates are broken down to glucose for energy.",
        "Fats also provide energy but carbs are primary.",
      ],
    ),
    q1(
      "kcbio2-a-die-03",
      "foundation",
      "Roughage (fibre) in the diet helps to:",
      mcq(
        [
          "Provide energy",
          "Add bulk and aid peristalsis, preventing constipation",
          "Build bones",
          "Carry oxygen",
        ],
        1,
      ),
      "Add bulk and aid peristalsis, preventing constipation",
      ["Roughage is not digested but gives bulk.", "It keeps the gut moving."],
    ),
    q1(
      "kcbio2-a-die-04",
      "foundation",
      "Scurvy is caused by deficiency of:",
      mcq(["Vitamin A", "Vitamin C", "Iron", "Iodine"], 1),
      "Vitamin C",
      [
        "Scurvy causes bleeding gums and poor wound healing.",
        "It is prevented by citrus fruits.",
      ],
    ),
    q1(
      "kcbio2-a-die-05",
      "foundation",
      "Rickets in children is caused by lack of:",
      mcq(["Vitamin C", "Vitamin D and calcium", "Protein", "Iodine"], 1),
      "Vitamin D and calcium",
      [
        "Rickets causes soft, bowed bones.",
        "Vitamin D helps calcium absorption.",
      ],
    ),
    q1(
      "kcbio2-a-die-06",
      "standard",
      "Iron deficiency in the diet leads to:",
      mcq(
        [
          "Scurvy",
          "Anaemia — reduced haemoglobin and tiredness",
          "Rickets",
          "Goitre",
        ],
        1,
      ),
      "Anaemia — reduced haemoglobin and tiredness",
      [
        "Iron is needed to make haemoglobin.",
        "Less haemoglobin means less oxygen carried.",
      ],
    ),
    q1(
      "kcbio2-a-die-07",
      "standard",
      "Goitre (swelling of the thyroid gland) is caused by deficiency of:",
      mcq(["Calcium", "Iodine", "Vitamin C", "Protein"], 1),
      "Iodine",
      [
        "Iodine is needed for thyroid hormone.",
        "Its lack causes the thyroid to enlarge.",
      ],
    ),
    q1(
      "kcbio2-a-die-08",
      "standard",
      "Night blindness is associated with deficiency of:",
      mcq(["Vitamin A", "Vitamin D", "Iron", "Iodine"], 0),
      "Vitamin A",
      [
        "Vitamin A is needed for vision in dim light.",
        "Its lack causes poor night vision.",
      ],
    ),
    q1(
      "kcbio2-a-die-09",
      "standard",
      "Kwashiorkor in children is caused by severe lack of:",
      mcq(["Carbohydrates", "Protein", "Water", "Roughage"], 1),
      "Protein",
      [
        "Kwashiorkor causes swollen belly and stunted growth.",
        "It is protein-energy malnutrition.",
      ],
    ),
    q1(
      "kcbio2-a-die-10",
      "standard",
      "The main function of proteins in the diet is:",
      mcq(
        [
          "To provide quick energy",
          "Growth, repair of tissues and making enzymes and hormones",
          "To insulate the body",
          "To transport oxygen",
        ],
        1,
      ),
      "Growth, repair of tissues and making enzymes and hormones",
      [
        "Proteins build and repair body tissues.",
        "They are also needed for enzymes and hormones.",
      ],
    ),
    q1(
      "kcbio2-a-die-11",
      "standard",
      "Which mineral is essential for making haemoglobin in red blood cells?",
      mcq(["Calcium", "Iodine", "Iron", "Sodium"], 2),
      "Iron",
      ["Haemoglobin contains iron.", "Iron deficiency causes anaemia."],
    ),
    q1(
      "kcbio2-a-die-12",
      "advanced",
      "Explain why a diet consisting only of carbohydrates and fats, even in large amounts, cannot be considered balanced.",
      text([
        "it lacks proteins, vitamins, minerals and roughage needed for growth, repair and metabolic functions",
        "a balanced diet needs all nutrients; carbs and fats alone cause deficiency diseases",
        "missing proteins, vitamins, minerals and fibre leads to malnutrition despite adequate calories",
      ]),
      "A diet of only carbohydrates and fats provides energy but lacks proteins (for growth and repair), vitamins and minerals (for metabolic processes) and roughage — leading to deficiency diseases even if calorie needs are met.",
      ["Identify missing nutrients.", "Link to deficiency diseases."],
    ),
    q1(
      "kcbio2-a-die-13",
      "advanced",
      "A patient shows symptoms of scurvy. State the deficient nutrient and suggest two foods that would correct it.",
      mcq(
        [
          "Vitamin D — milk and fish",
          "Vitamin C — citrus fruits and green vegetables",
          "Iron — liver and spinach",
          "Iodine — iodised salt",
        ],
        1,
      ),
      "Vitamin C — citrus fruits and green vegetables",
      [
        "Scurvy is vitamin C deficiency.",
        "Citrus fruits, guavas and green vegetables are rich in vitamin C.",
      ],
    ),
    bq({
      key: "kcbio2-a-die-14",
      difficulty: "standard",
      prompt:
        "Match each deficiency disease to its cause: scurvy, rickets, anaemia, goitre.",
      answer: text([
        "scurvy — vitamin C; rickets — vitamin D/calcium; anaemia — iron; goitre — iodine",
        "scurvy=vitamin C, rickets=vitamin D, anaemia=iron, goitre=iodine",
        "vitamin C, vitamin D/calcium, iron, iodine respectively",
      ]),
      finalAnswer:
        "Scurvy — vitamin C deficiency; rickets — vitamin D/calcium deficiency; anaemia — iron deficiency; goitre — iodine deficiency.",
      steps: [
        ["Identify each disease's cause.", "Match nutrient to disease.", "M1"],
        ["State all four correctly.", "One mark per correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum four."],
    }),
    q1(
      "kcbio2-a-die-15",
      "advanced",
      "Explain the role of vitamin D in the body and why its deficiency causes rickets.",
      text([
        "vitamin D helps the body absorb calcium; without it bones cannot harden properly causing soft bowed bones (rickets)",
        "vitamin D is needed for calcium absorption and bone formation; deficiency causes weak bones",
        "lack of vitamin D reduces calcium uptake so bones remain soft — rickets",
      ]),
      "Vitamin D is needed for the absorption of calcium from the diet; without it calcium cannot be deposited properly in bones, so they remain soft and weak — producing rickets with bowed legs in children.",
      ["State vitamin D's role.", "Link calcium to bone formation."],
    ),
    q1(
      "kcbio2-a-die-16",
      "foundation",
      "Which food is a good source of vitamin C?",
      mcq(
        ["Rice", "Citrus fruits such as oranges", "Cooking oil", "White bread"],
        1,
      ),
      "Citrus fruits such as oranges",
      [
        "Oranges, lemons and guavas are rich in vitamin C.",
        "Fresh fruits and vegetables supply vitamins.",
      ],
    ),
    q1(
      "kcbio2-a-die-17",
      "standard",
      "Why is water considered an essential component of the diet even though it has no caloric value?",
      text([
        "water is needed for transporting substances, chemical reactions, temperature regulation and removing waste",
        "it is the medium for all body reactions and transports nutrients and waste",
        "water dissolves and carries substances, regulates temperature and aids excretion",
      ]),
      "Water is essential because it is the medium for all chemical reactions, transports nutrients and waste, helps regulate body temperature and is needed for digestion and excretion — despite having no calories.",
      ["List water's functions.", "Note it has no energy value but is vital."],
    ),
    q1(
      "kcbio2-a-die-18",
      "advanced",
      "A diet lacking in iodine leads to goitre. Explain the chain of events from iodine deficiency to the symptom.",
      text([
        "iodine is needed to make thyroid hormone; without it the thyroid gland enlarges trying to compensate causing goitre",
        "lack of iodine reduces thyroid hormone so the thyroid swells — goitre",
        "iodine deficiency -> less thyroid hormone -> thyroid enlargement (goitre)",
      ]),
      "Iodine is required to synthesise the thyroid hormone thyroxine; when iodine is deficient the thyroid gland enlarges in an attempt to produce more hormone, causing the visible swelling known as goitre.",
      [
        "Link iodine to thyroid hormone.",
        "Explain the compensatory enlargement.",
      ],
    ),
  ],
});

const alimentaryCanalDetail = makeConcept({
  slug: "the-alimentary-canal-in-detail",
  title: "The alimentary canal in detail",
  summary:
    "Describe the structure and function of each part of the human alimentary canal, the digestive enzymes involved and the processes of ingestion, digestion, absorption, assimilation and egestion.",
  lesson: {
    objectives: [
      "Trace food through each part of the alimentary canal",
      "Name the enzymes and secretions acting at each site",
      "Explain mechanical and chemical digestion",
      "Describe absorption in the small intestine",
    ],
    explanation: [
      "Ingestion occurs in the mouth, where teeth grind food (mechanical digestion) and salivary amylase begins starch digestion (chemical digestion). The oesophagus pushes food to the stomach by peristalsis. In the stomach, hydrochloric acid kills bacteria and pepsin digests proteins into peptides; the churning action continues mechanical digestion.",
      "The small intestine is the main site of digestion and absorption. Bile from the liver (stored in gall bladder) emulsifies fats; pancreatic juice and intestinal juice supply trypsin (protein), lipase (fats) and amylase (carbohydrates). The products — glucose, amino acids, fatty acids and glycerol — are absorbed through the villi into the blood and lymph.",
      "The large intestine absorbs water and salts, forming faeces. Peristalsis moves waste to the rectum for storage before egestion through the anus. Assimilation is the use of absorbed nutrients by body cells for energy, growth and repair.",
    ],
    keyFacts: [
      {
        title: "Mouth",
        statement:
          "Mechanical digestion by teeth; salivary amylase starts starch digestion.",
      },
      {
        title: "Stomach",
        statement:
          "HCl kills bacteria; pepsin digests proteins; churning continues.",
      },
      {
        title: "Small intestine",
        statement:
          "Main digestion and absorption site; villi absorb products into blood.",
      },
      {
        title: "Bile",
        statement:
          "From liver; emulsifies fats (does not digest them chemically).",
      },
      {
        title: "Large intestine",
        statement: "Absorbs water and salts; forms and stores faeces.",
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
      "Thinking bile digests fats — it only emulsifies them",
      "Saying the stomach completes digestion — it only begins protein digestion",
      "Confusing absorption (small intestine) with egestion (anus)",
      "Forgetting peristalsis is muscular movement, not digestion",
    ],
    realLifeLink:
      "Understanding the alimentary canal explains dietary advice — fibre aids peristalsis, and the small intestine's villi explain why it is so long and folded.",
  },
  principles: [
    {
      kind: "definition",
      title: "Peristalsis",
      statement:
        "Wave-like muscular contractions that push food along the alimentary canal.",
    },
    {
      kind: "definition",
      title: "Emulsification",
      statement:
        "Breaking fats into smaller droplets to increase surface area for lipase action.",
    },
    {
      kind: "definition",
      title: "Assimilation",
      statement:
        "The use of absorbed nutrients by body cells for energy, growth and repair.",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-dig-01",
      "foundation",
      "Ingestion of food in humans takes place in the:",
      mcq(["Stomach", "Mouth", "Small intestine", "Oesophagus"], 1),
      "Mouth",
      [
        "Food enters through the mouth.",
        "Teeth and tongue begin mechanical digestion.",
      ],
    ),
    q1(
      "kcbio2-a-dig-02",
      "foundation",
      "The enzyme in saliva that begins starch digestion is:",
      mcq(["Pepsin", "Trypsin", "Amylase", "Lipase"], 2),
      "Amylase",
      [
        "Salivary amylase (ptyalin) acts on starch.",
        "It breaks starch into maltose.",
      ],
    ),
    q1(
      "kcbio2-a-dig-03",
      "foundation",
      "Food is pushed from the mouth to the stomach through the:",
      mcq(["Trachea", "Oesophagus", "Duodenum", "Rectum"], 1),
      "Oesophagus",
      ["The oesophagus is the food pipe.", "Peristalsis moves food along it."],
    ),
    q1(
      "kcbio2-a-dig-04",
      "foundation",
      "Hydrochloric acid in the stomach functions to:",
      mcq(
        [
          "Digest starch",
          "Kill bacteria and provide acid conditions for pepsin",
          "Emulsify fats",
          "Absorb water",
        ],
        1,
      ),
      "Kill bacteria and provide acid conditions for pepsin",
      [
        "HCl creates the acidic environment pepsin needs.",
        "It also kills most microbes in food.",
      ],
    ),
    q1(
      "kcbio2-a-dig-05",
      "foundation",
      "Most digestion and absorption of food occurs in the:",
      mcq(["Mouth", "Stomach", "Small intestine", "Large intestine"], 2),
      "Small intestine",
      [
        "The small intestine completes digestion and absorbs products.",
        "Villi provide huge surface area.",
      ],
    ),
    q1(
      "kcbio2-a-dig-06",
      "standard",
      "What is the role of bile in digestion?",
      mcq(
        [
          "It digests proteins",
          "It emulsifies fats into smaller droplets",
          "It kills bacteria",
          "It absorbs glucose",
        ],
        1,
      ),
      "It emulsifies fats into smaller droplets",
      [
        "Bile breaks fats into droplets.",
        "This increases surface area for lipase.",
      ],
    ),
    q1(
      "kcbio2-a-dig-07",
      "standard",
      "Bile is produced by the:",
      mcq(["Stomach", "Pancreas", "Liver", "Gall bladder"], 2),
      "Liver",
      ["The liver produces bile.", "It is stored in the gall bladder."],
    ),
    q1(
      "kcbio2-a-dig-08",
      "standard",
      "Peristalsis refers to:",
      mcq(
        [
          "Chemical digestion",
          "Wave-like muscular contractions moving food along the canal",
          "Absorption of nutrients",
          "Secretion of enzymes",
        ],
        1,
      ),
      "Wave-like muscular contractions moving food along the canal",
      [
        "Peristalsis is mechanical movement.",
        "It pushes food through the gut.",
      ],
    ),
    q1(
      "kcbio2-a-dig-09",
      "standard",
      "The villi in the small intestine function to:",
      mcq(
        [
          "Secrete bile",
          "Increase surface area for absorption of digested food",
          "Store faeces",
          "Produce enzymes",
        ],
        1,
      ),
      "Increase surface area for absorption of digested food",
      [
        "Villi are finger-like projections.",
        "They absorb glucose, amino acids and fats into blood/lymph.",
      ],
    ),
    q1(
      "kcbio2-a-dig-10",
      "standard",
      "Which substance is absorbed in the large intestine?",
      mcq(["Glucose", "Amino acids", "Water and salts", "Fatty acids"], 2),
      "Water and salts",
      [
        "The large intestine absorbs water and mineral salts.",
        "Most nutrients are absorbed earlier in the small intestine.",
      ],
    ),
    q1(
      "kcbio2-a-dig-11",
      "standard",
      "Trypsin, which digests proteins, is secreted by the:",
      mcq(["Liver", "Stomach", "Pancreas", "Gall bladder"], 2),
      "Pancreas",
      [
        "Pancreatic juice contains trypsin.",
        "It acts in the alkaline small intestine.",
      ],
    ),
    q1(
      "kcbio2-a-dig-12",
      "advanced",
      "Distinguish between mechanical and chemical digestion, giving one example of each.",
      text([
        "mechanical digestion is physical breakdown of food (chewing, churning); chemical digestion uses enzymes to break food into simpler substances",
        "mechanical = physical breakdown like chewing; chemical = enzymatic breakdown into simple molecules",
        "physical processes (teeth, muscles) vs enzyme action (amylase, pepsin)",
      ]),
      "Mechanical digestion is the physical breakdown of food into smaller pieces by teeth, tongue and stomach churning; chemical digestion is the breakdown of food into simple substances by enzymes such as amylase, pepsin and lipase.",
      ["Define each type.", "Give an example of each."],
    ),
    q1(
      "kcbio2-a-dig-13",
      "advanced",
      "Explain why the small intestine is long and folded into villi rather than being a short straight tube.",
      text([
        "the length and villi increase surface area massively, allowing faster and more complete absorption of digested food",
        "villi and folds increase surface area for absorption",
        "the folded structure with villi maximises absorption surface",
      ]),
      "The small intestine is long and folded with millions of villi to greatly increase its surface area, allowing digested food products to be absorbed quickly and completely into the blood and lymph.",
      ["Link structure to function.", "Mention surface area."],
    ),
    q1(
      "kcbio2-a-dig-14",
      "advanced",
      "Trace the path of a starch molecule from the mouth to absorption, naming the enzymes that act on it.",
      text([
        "mouth — salivary amylase breaks starch to maltose; stomach — little starch digestion; small intestine — pancreatic amylase completes it to glucose which is absorbed",
        "amylase in mouth then pancreatic amylase in intestine; glucose absorbed by villi",
        "starch -> maltose (salivary amylase) -> glucose (pancreatic amylase) -> absorbed",
      ]),
      "Starch is first acted on by salivary amylase in the mouth (breaking it to maltose), then by pancreatic amylase in the small intestine completing the breakdown to glucose, which is absorbed through the villi into the blood.",
      ["Name enzymes at each site.", "Name the final product absorbed."],
    ),
    bq({
      key: "kcbio2-a-dig-15",
      difficulty: "standard",
      prompt:
        "State the function of each part: mouth, stomach, small intestine, large intestine.",
      answer: text([
        "mouth — ingestion and start of starch digestion; stomach — protein digestion and churning; small intestine — digestion and absorption; large intestine — water absorption and faeces formation",
        "ingestion, protein digestion, absorption, water absorption respectively",
        "mouth=ingestion, stomach=protein digestion, small intestine=absorption, large intestine=water uptake",
      ]),
      finalAnswer:
        "Mouth — ingestion and start of chemical digestion; stomach — churning and protein digestion with pepsin; small intestine — completion of digestion and absorption; large intestine — absorption of water and formation of faeces.",
      steps: [
        [
          "State mouth and stomach functions.",
          "Ingestion/starch start; protein digestion.",
          "M1",
        ],
        [
          "State small and large intestine functions.",
          "Digestion/absorption; water/faeces.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct function, maximum four."],
    }),
    q1(
      "kcbio2-a-dig-16",
      "foundation",
      "Faeces are stored in the:",
      mcq(["Stomach", "Small intestine", "Rectum", "Oesophagus"], 2),
      "Rectum",
      [
        "The rectum stores faeces before egestion.",
        "It is the last part of the large intestine.",
      ],
    ),
    q1(
      "kcbio2-a-dig-17",
      "standard",
      "Which enzyme digests fats in the small intestine?",
      mcq(["Amylase", "Pepsin", "Lipase", "Trypsin"], 2),
      "Lipase",
      [
        "Lipase breaks fats into fatty acids and glycerol.",
        "Bile first emulsifies the fats.",
      ],
    ),
    q1(
      "kcbio2-a-dig-18",
      "advanced",
      "Explain the difference between absorption and assimilation.",
      text([
        "absorption is taking digested food into the blood through the villi; assimilation is using those nutrients in cells for energy, growth and repair",
        "absorption = uptake into blood; assimilation = use of nutrients by cells",
        "absorption happens in the intestine; assimilation happens in the body cells",
      ]),
      "Absorption is the movement of digested food products from the small intestine into the blood (through the villi); assimilation is the subsequent use of those absorbed nutrients by body cells for energy, growth and repair.",
      ["Define each term.", "Give where each occurs."],
    ),
  ],
});

const circulatorySystemDetail = makeConcept({
  slug: "the-circulatory-system-in-detail",
  title: "The circulatory system in detail",
  summary:
    "Describe the structure and function of the heart, the types of blood vessels, the components of blood and the processes of circulation and blood pressure.",
  lesson: {
    objectives: [
      "Describe the structure of the human heart and its chambers",
      "Explain double circulation and the role of valves",
      "Compare arteries, veins and capillaries",
      "State the components and functions of blood",
    ],
    explanation: [
      "The heart is a muscular pump with four chambers: two atria (upper) and two ventricles (lower). The right side receives deoxygenated blood and pumps it to the lungs; the left side receives oxygenated blood and pumps it to the body. Valves between chambers and at vessel entrances prevent backflow of blood.",
      "Double circulation means blood passes through the heart twice per complete circuit: pulmonary circulation (heart → lungs → heart) oxygenates the blood, and systemic circulation (heart → body → heart) delivers oxygen and nutrients to tissues. This separates oxygenated and deoxygenated blood completely.",
      "Arteries carry blood away from the heart under high pressure — thick, muscular, elastic walls. Veins carry blood back to the heart under low pressure — thinner walls with valves to prevent backflow. Capillaries are single-cell-thick vessels where exchange of gases, nutrients and waste occurs by diffusion. Blood consists of red blood cells (carry oxygen via haemoglobin), white blood cells (defence), platelets (clotting) and plasma (transport medium).",
    ],
    keyFacts: [
      {
        title: "Heart chambers",
        statement:
          "Two atria (receive blood) and two ventricles (pump blood out).",
      },
      {
        title: "Double circulation",
        statement:
          "Pulmonary (heart-lungs) and systemic (heart-body) circuits.",
      },
      {
        title: "Valves",
        statement: "Prevent backflow of blood in the heart and veins.",
      },
      {
        title: "Arteries vs veins",
        statement:
          "Arteries: thick, high pressure, away from heart. Veins: thin, low pressure, valves, toward heart.",
      },
      {
        title: "Blood components",
        statement:
          "RBCs (oxygen), WBCs (defence), platelets (clotting), plasma (transport).",
      },
    ],
    workedExample: {
      problem: "Why do veins have valves but arteries do not?",
      steps: [
        "Blood in veins flows under low pressure toward the heart.",
        "Valves prevent backflow; arteries have high pressure so valves are unnecessary.",
      ],
      answer:
        "Veins carry blood under low pressure and rely on valves to prevent backflow; arteries carry blood under high pressure so valves are not needed.",
    },
    commonMistakes: [
      "Thinking arteries always carry oxygenated blood — the pulmonary artery carries deoxygenated blood",
      "Confusing capillaries with veins — capillaries are for exchange",
      "Saying the left side of the heart receives deoxygenated blood — it receives oxygenated blood from lungs",
      "Believing blood is only red cells — it has plasma, WBCs and platelets too",
    ],
    realLifeLink:
      "A stethoscope detects heart valve sounds; varicose veins result from faulty vein valves; anaemia is low haemoglobin reducing oxygen carriage.",
  },
  principles: [
    {
      kind: "definition",
      title: "Double circulation",
      statement:
        "Blood passes through the heart twice per circuit: pulmonary and systemic.",
    },
    {
      kind: "law",
      title: "Capillary exchange",
      statement:
        "Gases, nutrients and waste diffuse across single-cell-thick capillary walls.",
    },
    {
      kind: "property",
      title: "Blood pressure",
      statement:
        "Highest in arteries, drops through capillaries, lowest in veins.",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-cir-01",
      "foundation",
      "The human heart has how many chambers?",
      mcq(["Two", "Three", "Four", "Five"], 2),
      "Four",
      [
        "Two atria and two ventricles.",
        "This allows complete separation of oxygenated and deoxygenated blood.",
      ],
    ),
    q1(
      "kcbio2-a-cir-02",
      "foundation",
      "The upper chambers of the heart that receive blood are the:",
      mcq(["Ventricles", "Atria", "Septum", "Valves"], 1),
      "Atria",
      ["Atria receive blood from veins.", "Ventricles pump blood out."],
    ),
    q1(
      "kcbio2-a-cir-03",
      "foundation",
      "Blood vessels that carry blood away from the heart are:",
      mcq(["Veins", "Capillaries", "Arteries", "Venules"], 2),
      "Arteries",
      [
        "Arteries carry blood away from the heart.",
        "They have thick muscular walls.",
      ],
    ),
    q1(
      "kcbio2-a-cir-04",
      "foundation",
      "The liquid part of blood in which cells are suspended is:",
      mcq(["Serum", "Plasma", "Lymph", "Tissue fluid"], 1),
      "Plasma",
      [
        "Plasma is the straw-coloured liquid.",
        "It transports dissolved substances.",
      ],
    ),
    q1(
      "kcbio2-a-cir-05",
      "foundation",
      "Red blood cells contain which pigment that carries oxygen?",
      mcq(["Chlorophyll", "Haemoglobin", "Melanin", "Keratin"], 1),
      "Haemoglobin",
      ["Haemoglobin binds oxygen in RBCs.", "It gives blood its red colour."],
    ),
    q1(
      "kcbio2-a-cir-06",
      "standard",
      "What is the function of valves in the heart and veins?",
      mcq(
        [
          "To pump blood",
          "To prevent backflow of blood",
          "To carry oxygen",
          "To filter blood",
        ],
        1,
      ),
      "To prevent backflow of blood",
      [
        "Valves act like one-way doors.",
        "They ensure blood flows in one direction.",
      ],
    ),
    q1(
      "kcbio2-a-cir-07",
      "standard",
      "Double circulation refers to blood passing through the heart:",
      mcq(
        [
          "Once per circuit",
          "Twice per complete circuit",
          "Only through arteries",
          "Only through veins",
        ],
        1,
      ),
      "Twice per complete circuit",
      [
        "Pulmonary circuit (heart-lungs-heart) and systemic circuit (heart-body-heart).",
        "This ensures efficient oxygenation.",
      ],
    ),
    q1(
      "kcbio2-a-cir-08",
      "standard",
      "Which blood vessel has the thinnest wall to allow exchange of substances?",
      mcq(["Artery", "Vein", "Capillary", "Aorta"], 2),
      "Capillary",
      [
        "Capillary walls are one cell thick.",
        "This allows diffusion of gases and nutrients.",
      ],
    ),
    q1(
      "kcbio2-a-cir-09",
      "standard",
      "White blood cells function mainly to:",
      mcq(
        [
          "Carry oxygen",
          "Defend the body against pathogens",
          "Clot blood",
          "Transport hormones",
        ],
        1,
      ),
      "Defend the body against pathogens",
      ["WBCs fight infection.", "Some produce antibodies."],
    ),
    q1(
      "kcbio2-a-cir-10",
      "standard",
      "Platelets in blood are essential for:",
      mcq(
        [
          "Oxygen transport",
          "Blood clotting",
          "Digestion",
          "Hormone production",
        ],
        1,
      ),
      "Blood clotting",
      ["Platelets form clots to stop bleeding.", "They seal wounds."],
    ),
    q1(
      "kcbio2-a-cir-11",
      "standard",
      "The pulmonary artery carries blood that is:",
      mcq(["Oxygenated", "Deoxygenated", "Mixed", "Filtered"], 1),
      "Deoxygenated",
      [
        "The pulmonary artery carries deoxygenated blood to the lungs.",
        "It is an exception — arteries usually carry oxygenated blood.",
      ],
    ),
    q1(
      "kcbio2-a-cir-12",
      "advanced",
      "Explain why the left ventricle wall is thicker than the right ventricle wall.",
      text([
        "the left ventricle pumps blood to the whole body against high resistance so needs more muscle",
        "systemic circulation requires higher pressure than pulmonary so the left ventricle is more muscular",
        "the left ventricle has thicker walls to generate the force needed to pump blood around the body",
      ]),
      "The left ventricle has a thicker wall because it must pump oxygenated blood to the entire body through the systemic circulation against high resistance, requiring more muscular force than the right ventricle which only pumps blood to the nearby lungs.",
      [
        "Compare the two circulations.",
        "Link wall thickness to pressure needed.",
      ],
    ),
    q1(
      "kcbio2-a-cir-13",
      "advanced",
      "Compare the structure and function of arteries and veins.",
      text([
        "arteries have thick muscular walls and carry blood away from heart under high pressure; veins have thinner walls with valves and carry blood to heart under low pressure",
        "arteries = thick, high pressure, away from heart; veins = thin, valves, toward heart",
        "thick-walled arteries pump blood out; thin-walled veins with valves return blood",
      ]),
      "Arteries have thick muscular and elastic walls to withstand high pressure and carry blood away from the heart; veins have thinner walls with valves to prevent backflow and carry blood back to the heart under low pressure.",
      ["Compare wall structure.", "Compare pressure and direction."],
    ),
    q1(
      "kcbio2-a-cir-14",
      "advanced",
      "Describe the path of blood through the heart during one complete circulation.",
      text([
        "deoxygenated blood enters right atrium -> right ventricle -> pulmonary artery -> lungs -> pulmonary vein -> left atrium -> left ventricle -> aorta -> body -> back to heart",
        "right side to lungs, left side to body, returning via veins",
        "right atrium/ventricle to lungs, left atrium/ventricle to body",
      ]),
      "Deoxygenated blood enters the right atrium, passes to the right ventricle and is pumped via the pulmonary artery to the lungs; oxygenated blood returns via the pulmonary vein to the left atrium, passes to the left ventricle and is pumped via the aorta to the body, returning through veins to the heart.",
      ["Trace pulmonary circuit.", "Trace systemic circuit."],
    ),
    bq({
      key: "kcbio2-a-cir-15",
      difficulty: "standard",
      prompt: "Name the components of blood and state the function of each.",
      answer: text([
        "red blood cells carry oxygen; white blood cells defend against pathogens; platelets clot blood; plasma transports substances",
        "RBC oxygen, WBC defence, platelets clotting, plasma transport",
        "red cells, white cells, platelets and plasma with their functions",
      ]),
      finalAnswer:
        "Red blood cells — carry oxygen (haemoglobin); white blood cells — defend against pathogens; platelets — clot blood; plasma — transports nutrients, hormones and waste.",
      steps: [
        ["Name the four components.", "RBCs, WBCs, platelets, plasma.", "M1"],
        ["State each function.", "Oxygen, defence, clotting, transport.", "A1"],
      ],
      notes: ["Award one mark per component with function, maximum four."],
    }),
    q1(
      "kcbio2-a-cir-16",
      "foundation",
      "The largest artery in the body is the:",
      mcq(["Pulmonary artery", "Aorta", "Vena cava", "Carotid artery"], 1),
      "Aorta",
      [
        "The aorta carries blood from the left ventricle.",
        "It is the body's main artery.",
      ],
    ),
    q1(
      "kcbio2-a-cir-17",
      "standard",
      "Why do veins need valves but arteries do not?",
      mcq(
        [
          "Veins have higher pressure",
          "Veins carry blood under low pressure so valves prevent backflow; arteries have high pressure",
          "Arteries are wider",
          "Veins are deeper",
        ],
        1,
      ),
      "Veins carry blood under low pressure so valves prevent backflow; arteries have high pressure",
      [
        "Low-pressure venous blood could flow backwards without valves.",
        "Arterial pressure keeps blood moving forward.",
      ],
    ),
    q1(
      "kcbio2-a-cir-18",
      "advanced",
      "A person has a condition where haemoglobin is low. Explain the effect on the blood's ability to transport oxygen and the symptoms this causes.",
      text([
        "less haemoglobin means less oxygen can be carried per red blood cell, causing tiredness, breathlessness and pale skin (anaemia)",
        "low haemoglobin reduces oxygen carriage leading to fatigue and pallor — anaemia",
        "reduced haemoglobin -> less O2 transport -> tiredness and breathlessness",
      ]),
      "Low haemoglobin (anaemia) reduces the amount of oxygen each red blood cell can carry, so tissues receive less oxygen — causing symptoms such as tiredness, breathlessness on exertion and pale skin.",
      ["Link haemoglobin to oxygen carriage.", "List symptoms."],
    ),
  ],
});

const breathingMechanismDetail = makeConcept({
  slug: "the-mechanism-of-breathing-in-detail",
  title: "The mechanism of breathing in detail",
  summary:
    "Describe in detail the mechanism of inspiration and expiration, the role of the diaphragm and intercostal muscles, the pressure changes involved and the effects of physical activity and disease on breathing.",
  lesson: {
    objectives: [
      "Describe the mechanism of inspiration and expiration",
      "Explain the role of the diaphragm and intercostal muscles",
      "Explain pressure changes during breathing",
      "Relate physical activity to breathing rate",
    ],
    explanation: [
      "Breathing involves the lungs inside the thoracic cavity. The diaphragm is a dome-shaped muscle separating the thorax from the abdomen; the intercostal muscles lie between the ribs. During inspiration, the diaphragm contracts and flattens while the external intercostal muscles contract, lifting the ribs upward and outward. This increases thoracic volume, decreases air pressure inside the lungs, and air is drawn in down the pressure gradient.",
      "During expiration (at rest), the diaphragm relaxes and returns to its dome shape while the intercostal muscles relax, lowering the ribs. Thoracic volume decreases, air pressure inside the lungs rises above atmospheric pressure, and air is pushed out. Forced expiration uses the internal intercostal muscles and abdominal muscles to actively squeeze air out.",
      "The trachea is kept open by C-shaped cartilage rings that prevent collapse during breathing. During exercise, breathing rate and depth increase because more oxygen is needed for respiration and more carbon dioxide must be removed; the medulla oblongata in the brain stem controls the breathing rate automatically.",
    ],
    keyFacts: [
      {
        title: "Inspiration",
        statement:
          "Diaphragm and external intercostals contract; thoracic volume increases; air drawn in.",
      },
      {
        title: "Expiration",
        statement:
          "Diaphragm and intercostals relax; thoracic volume decreases; air pushed out.",
      },
      {
        title: "Pressure gradient",
        statement:
          "Air moves from high pressure to low pressure — never actively pumped.",
      },
      {
        title: "Trachea",
        statement: "Supported by C-shaped cartilage rings to stay open.",
      },
      {
        title: "Exercise",
        statement:
          "Breathing rate increases to supply more oxygen and remove more CO2.",
      },
    ],
    workedExample: {
      problem:
        "What happens to the diaphragm and thoracic pressure during inspiration?",
      steps: [
        "The diaphragm contracts and flattens; external intercostal muscles contract.",
        "Thoracic volume increases so pressure inside the lungs drops below atmospheric — air flows in.",
      ],
      answer:
        "Diaphragm contracts and flattens; thoracic volume increases and intrapulmonary pressure falls, drawing air in.",
    },
    commonMistakes: [
      "Thinking the lungs actively suck in air — muscles create the pressure change",
      "Saying air is pushed in during inspiration — it is drawn in by low pressure",
      "Confusing which muscles contract during inspiration vs expiration",
      "Forgetting that at rest expiration is passive (muscles relax)",
    ],
    realLifeLink:
      "After running, you breathe faster and deeper to repay the oxygen debt — your body needs extra oxygen to break down lactic acid built up during exercise.",
  },
  principles: [
    {
      kind: "law",
      title: "Pressure gradient",
      statement:
        "Air flows from high pressure to low pressure; breathing creates these gradients by changing thoracic volume.",
    },
    {
      kind: "definition",
      title: "Inspiration",
      statement:
        "Breathing in — diaphragm contracts, thoracic volume increases, air enters.",
    },
    {
      kind: "definition",
      title: "Expiration",
      statement:
        "Breathing out — diaphragm relaxes, thoracic volume decreases, air exits.",
    },
  ],
  questions: [
    q1(
      "kcbio2-a-bre-01",
      "foundation",
      "During inspiration, the diaphragm:",
      mcq(
        [
          "Relaxes and domes upward",
          "Contracts and flattens",
          "Stops moving",
          "Expands upward",
        ],
        1,
      ),
      "Contracts and flattens",
      [
        "Contraction of the diaphragm increases thoracic volume.",
        "This lowers pressure so air enters.",
      ],
    ),
    q1(
      "kcbio2-a-bre-02",
      "foundation",
      "During inspiration, air enters the lungs because the pressure inside becomes:",
      mcq(["Higher", "Lower than atmospheric", "Equal", "Zero"], 1),
      "Lower than atmospheric",
      [
        "Increased volume lowers internal pressure.",
        "Air flows in down the gradient.",
      ],
    ),
    q1(
      "kcbio2-a-bre-03",
      "foundation",
      "The dome-shaped muscle separating the thorax from the abdomen is the:",
      mcq(["Intercostal muscle", "Diaphragm", "Abdominal muscle", "Heart"], 1),
      "Diaphragm",
      [
        "The diaphragm is the main breathing muscle.",
        "It separates chest from abdomen.",
      ],
    ),
    q1(
      "kcbio2-a-bre-04",
      "foundation",
      "The C-shaped cartilage rings in the trachea function to:",
      mcq(
        [
          "Produce sound",
          "Keep the trachea open during breathing",
          "Filter dust",
          "Warm the air",
        ],
        1,
      ),
      "Keep the trachea open during breathing",
      [
        "The rings prevent the airway collapsing.",
        "The C-shape allows the oesophagus to expand behind it.",
      ],
    ),
    q1(
      "kcbio2-a-bre-05",
      "standard",
      "During expiration at rest, which muscles relax?",
      mcq(
        [
          "Only the diaphragm",
          "Diaphragm and intercostal muscles",
          "Only intercostal muscles",
          "No muscles — air just leaves",
        ],
        1,
      ),
      "Diaphragm and intercostal muscles",
      [
        "Relaxation of both decreases thoracic volume.",
        "This is a passive process at rest.",
      ],
    ),
    q1(
      "kcbio2-a-bre-06",
      "standard",
      "What happens to thoracic volume during expiration?",
      mcq(
        ["It increases", "It decreases", "It stays the same", "It doubles"],
        1,
      ),
      "It decreases",
      [
        "Relaxing muscles reduce thoracic volume.",
        "This raises pressure and pushes air out.",
      ],
    ),
    q1(
      "kcbio2-a-bre-07",
      "standard",
      "Air moves into the lungs during inspiration because:",
      mcq(
        [
          "The lungs actively suck it in",
          "Pressure inside the lungs is lower than atmospheric pressure",
          "The trachea pushes it",
          "The heart pumps it",
        ],
        1,
      ),
      "Pressure inside the lungs is lower than atmospheric pressure",
      [
        "Air always moves from high to low pressure.",
        "Muscles create the low-pressure zone.",
      ],
    ),
    q1(
      "kcbio2-a-bre-08",
      "standard",
      "The intercostal muscles are located:",
      mcq(
        [
          "Between the vertebrae",
          "Between the ribs",
          "In the diaphragm",
          "In the alveoli",
        ],
        1,
      ),
      "Between the ribs",
      [
        "Intercostal = between the ribs (costae).",
        "They help move the rib cage.",
      ],
    ),
    q1(
      "kcbio2-a-bre-09",
      "standard",
      "Forced expiration (e.g. blowing hard) uses which muscles?",
      mcq(
        [
          "Only the diaphragm",
          "Internal intercostal and abdominal muscles",
          "Only external intercostals",
          "No muscles",
        ],
        1,
      ),
      "Internal intercostal and abdominal muscles",
      [
        "These muscles actively squeeze the thorax.",
        "They force air out faster than passive expiration.",
      ],
    ),
    q1(
      "kcbio2-a-bre-10",
      "standard",
      "During exercise, breathing rate increases mainly to:",
      mcq(
        [
          "Cool the body only",
          "Supply more oxygen and remove more carbon dioxide for respiration",
          "Digest food faster",
          "Store more air",
        ],
        1,
      ),
      "Supply more oxygen and remove more carbon dioxide for respiration",
      [
        "Active muscles respire faster.",
        "They need more O2 and produce more CO2.",
      ],
    ),
    q1(
      "kcbio2-a-bre-11",
      "standard",
      "Which part of the brain automatically controls the basic breathing rate?",
      mcq(["Cerebrum", "Cerebellum", "Medulla oblongata", "Hypothalamus"], 2),
      "Medulla oblongata",
      [
        "The medulla in the brain stem controls breathing.",
        "It responds to CO2 levels in blood.",
      ],
    ),
    q1(
      "kcbio2-a-bre-12",
      "advanced",
      "Explain the pressure changes that cause air to move during inspiration and expiration.",
      text([
        "inspiration: thoracic volume increases -> lung pressure drops below atmospheric -> air flows in; expiration: volume decreases -> pressure rises above atmospheric -> air flows out",
        "volume increase lowers pressure drawing air in; volume decrease raises pressure pushing air out",
        "air moves down the pressure gradient created by changing thoracic volume",
      ]),
      "During inspiration, contraction of the diaphragm and intercostal muscles increases thoracic volume, lowering the pressure inside the lungs below atmospheric pressure so air flows in. During expiration, muscle relaxation decreases volume, raising internal pressure above atmospheric so air is pushed out.",
      ["Describe volume change.", "Relate to pressure and air movement."],
    ),
    q1(
      "kcbio2-a-bre-13",
      "advanced",
      "Why does the trachea not collapse when you breathe in, even though pressure inside it drops?",
      text([
        "the C-shaped cartilage rings keep the trachea open and prevent collapse",
        "cartilage rings provide rigid support maintaining the airway",
        "the incomplete C-rings hold the trachea open while allowing the oesophagus behind to expand",
      ]),
      "The trachea is supported by C-shaped rings of cartilage that are rigid enough to keep the airway open even when internal pressure drops during inspiration, while the gap in each C allows the oesophagus behind to expand when swallowing.",
      ["Identify the supporting structure.", "Explain the C-shape advantage."],
    ),
    q1(
      "kcbio2-a-bre-14",
      "advanced",
      "A person holds their breath and the blood CO2 level rises. Explain how the body detects this and responds.",
      text([
        "rising CO2 makes blood more acidic; the medulla oblongata detects this and increases breathing rate to blow off CO2",
        "the brain detects high CO2 via blood pH and stimulates faster breathing",
        "CO2 accumulation triggers the respiratory centre in the medulla to increase ventilation",
      ]),
      "Rising carbon dioxide makes the blood more acidic; chemoreceptors detect this and the respiratory centre in the medulla oblongata responds by increasing the breathing rate and depth to expel more CO2 and restore normal blood pH.",
      ["Link CO2 to blood acidity.", "Name the control centre."],
    ),
    bq({
      key: "kcbio2-a-bre-15",
      difficulty: "standard",
      prompt:
        "Describe what happens to the diaphragm, intercostal muscles and thoracic volume during inspiration.",
      answer: text([
        "diaphragm contracts and flattens; external intercostal muscles contract; thoracic volume increases",
        "muscles contract, diaphragm flattens, volume increases, air drawn in",
        "diaphragm and intercostals contract; thoracic cavity expands",
      ]),
      finalAnswer:
        "During inspiration the diaphragm contracts and flattens while the external intercostal muscles contract, increasing the volume of the thoracic cavity; this lowers the pressure inside the lungs and air is drawn in.",
      steps: [
        [
          "State muscle actions.",
          "Diaphragm contracts/flattens; external intercostals contract.",
          "M1",
        ],
        [
          "State volume and pressure effect.",
          "Thoracic volume increases; pressure falls; air enters.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio2-a-bre-16",
      "foundation",
      "During expiration, air leaves the lungs because the pressure inside becomes:",
      mcq(["Lower", "Higher than atmospheric", "Equal", "Negative"], 1),
      "Higher than atmospheric",
      [
        "Decreased volume raises internal pressure.",
        "Air is pushed out down the gradient.",
      ],
    ),
    q1(
      "kcbio2-a-bre-17",
      "standard",
      "Which sequence correctly describes inspiration?",
      mcq(
        [
          "Diaphragm relaxes -> volume decreases -> air in",
          "Diaphragm contracts -> volume increases -> pressure drops -> air in",
          "Intercostals relax -> pressure rises -> air in",
          "Volume decreases -> pressure drops -> air in",
        ],
        1,
      ),
      "Diaphragm contracts -> volume increases -> pressure drops -> air in",
      ["Contraction increases volume.", "Lower pressure draws air in."],
    ),
    q1(
      "kcbio2-a-bre-18",
      "advanced",
      "After vigorous exercise a person continues to breathe heavily for a while. Explain this 'oxygen debt'.",
      text([
        "during exercise muscles respire anaerobically producing lactic acid; extra oxygen is needed afterwards to break it down — the oxygen debt",
        "heavy breathing repays the oxygen used in anaerobic respiration and removes lactic acid",
        "the body owes oxygen for anaerobic respiration; continued breathing supplies it to oxidise lactic acid",
      ]),
      "During vigorous exercise muscles may respire anaerobically, producing lactic acid and an oxygen debt; afterwards breathing stays heavy to supply the extra oxygen needed to oxidise the lactic acid and restore normal conditions.",
      [
        "Mention anaerobic respiration during exercise.",
        "Explain the oxygen debt.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand exports                                                       */
/* ------------------------------------------------------------------ */

export const kcseBioF2ExpandA: StrandSeed[] = [
  {
    slug: "classification-and-cell-structure",
    title: "Classification and Cell Structure",
    subStrands: [
      {
        slug: "kingdoms-and-animal-groups",
        title: "Kingdoms and animal groups",
        description:
          "The five kingdoms in detail and the classification of animals into vertebrates and invertebrates.",
        concepts: [kingdomsOfLife, animalClassification],
      },
      {
        slug: "cell-ultrastructure",
        title: "Cell ultrastructure",
        description:
          "Cell organelles, plant vs animal cells, prokaryotic vs eukaryotic cells and the electron microscope.",
        concepts: [cellUltrastructure],
      },
    ],
  },
  {
    slug: "nutrition-and-digestion",
    title: "Nutrition and Digestion",
    subStrands: [
      {
        slug: "enzymes",
        title: "Enzymes",
        description:
          "Enzyme action, specificity, and the effects of temperature and pH.",
        concepts: [enzymes],
      },
      {
        slug: "diet-and-digestion",
        title: "Diet and digestion",
        description:
          "Balanced diet, deficiency diseases and the detailed workings of the alimentary canal.",
        concepts: [balancedDietAndDeficiency, alimentaryCanalDetail],
      },
    ],
  },
  {
    slug: "transport-and-respiration",
    title: "Transport and Respiration",
    subStrands: [
      {
        slug: "circulatory-system",
        title: "Circulatory system",
        description:
          "The heart, blood vessels, blood components, double circulation and blood pressure.",
        concepts: [circulatorySystemDetail],
      },
      {
        slug: "breathing-mechanism",
        title: "Breathing mechanism",
        description:
          "The detailed mechanism of inspiration and expiration, pressure changes and control of breathing.",
        concepts: [breathingMechanismDetail],
      },
    ],
  },
];
