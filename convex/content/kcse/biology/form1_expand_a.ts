import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Biology — expansion A                                   */
/* Covers: kingdoms of life in detail, classification keys, microscopy, */
/* plant nutrition (photosynthesis factors, leaf structure, minerals),  */
/* transport in plants and gaseous exchange.                           */
/* ------------------------------------------------------------------ */

const kingdomsDetail = makeConcept({
  slug: "kingdoms-of-life-in-detail",
  title: "Kingdoms of life in detail",
  summary:
    "Describe the characteristic features of each of the five kingdoms — Monera, Protoctista, Fungi, Plantae and Animalia — and place unfamiliar organisms in the correct kingdom.",
  lesson: {
    objectives: [
      "State the main features of each of the five kingdoms",
      "Compare the kingdoms using cell type, number of cells and mode of nutrition",
      "Classify an unfamiliar organism into the correct kingdom",
    ],
    explanation: [
      "The five-kingdom system groups all living things by cell type (prokaryotic or eukaryotic), number of cells (unicellular or multicellular) and mode of nutrition. Monera contains only bacteria: they are prokaryotic (no true nucleus), unicellular and feed by absorption or photosynthesis. Their DNA is not enclosed in a nucleus.",
      "Protoctista contains unicellular eukaryotes such as amoeba, paramecium, euglena and unicellular algae. They have a true nucleus and may be autotrophic (algae) or heterotrophic (protozoa). Fungi (yeasts, moulds, mushrooms) are eukaryotic and mostly multicellular; they feed saprophytically by absorbing nutrients through their body surface and have cell walls made of chitin, not cellulose.",
      "Plantae are multicellular eukaryotes with cellulose cell walls that photosynthesise, while Animalia are multicellular eukaryotes that ingest food and lack cell walls. When classifying an organism, first decide prokaryotic or eukaryotic, then unicellular or multicellular, then how it feeds.",
    ],
    keyFacts: [
      {
        title: "Monera",
        statement:
          "Prokaryotic, unicellular organisms — bacteria. No true nucleus.",
      },
      {
        title: "Protoctista",
        statement:
          "Unicellular eukaryotes such as amoeba, paramecium, euglena and unicellular algae.",
      },
      {
        title: "Fungi",
        statement:
          "Eukaryotic absorptive feeders with chitin cell walls — yeasts, moulds, mushrooms.",
      },
      {
        title: "Plantae",
        statement:
          "Multicellular photosynthetic eukaryotes with cellulose cell walls.",
      },
      {
        title: "Animalia",
        statement:
          "Multicellular heterotrophs that ingest food and have no cell walls.",
      },
    ],
    workedExample: {
      problem:
        "An organism is unicellular, has a true nucleus and feeds by ingestion. Which kingdom?",
      steps: [
        "A true nucleus means it is eukaryotic, ruling out Monera.",
        "Unicellular eukaryotes that are not fungi belong to Protoctista.",
      ],
      answer: "Protoctista (e.g. amoeba).",
    },
    commonMistakes: [
      "Calling bacteria eukaryotic — bacteria are prokaryotic and have no true nucleus",
      "Putting unicellular algae in Plantae — they belong to Protoctista",
      "Thinking all fungi are unicellular — most are multicellular",
      "Saying fungi have cellulose walls — they have chitin walls",
    ],
    realLifeLink:
      "Yoghurt and cheese are made by bacteria (Monera); bread rises because yeast (Fungi) respires; pond water teems with Protoctista such as paramecium.",
  },
  principles: [
    {
      kind: "definition",
      title: "Kingdom",
      statement:
        "The largest grouping in classification; the five kingdoms are Monera, Protoctista, Fungi, Plantae and Animalia.",
    },
    {
      kind: "property",
      title: "Prokaryotic",
      statement:
        "Cell without a true nucleus; the genetic material floats freely in the cytoplasm.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-king-01",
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
      "kcbio-a-king-02",
      "foundation",
      "The kingdom that contains unicellular eukaryotes such as amoeba and paramecium is:",
      mcq(["Monera", "Protoctista", "Plantae", "Fungi"], 1),
      "Protoctista",
      [
        "Protoctista contains unicellular eukaryotes.",
        "Amoeba and paramecium have a true nucleus.",
      ],
    ),
    q1(
      "kcbio-a-king-03",
      "foundation",
      "Which feature is shared by all members of the kingdom Monera?",
      mcq(
        [
          "They have a true nucleus",
          "They are prokaryotic and unicellular",
          "They photosynthesise",
          "They are multicellular",
        ],
        1,
      ),
      "They are prokaryotic and unicellular",
      [
        "Bacteria lack a true nucleus.",
        "All bacteria are single prokaryotic cells.",
      ],
    ),
    q1(
      "kcbio-a-king-04",
      "foundation",
      "Yeast and mushrooms belong to which kingdom?",
      mcq(["Plantae", "Animalia", "Fungi", "Protoctista"], 2),
      "Fungi",
      [
        "Fungi include yeasts, moulds and mushrooms.",
        "They feed by absorption.",
      ],
    ),
    q1(
      "kcbio-a-king-05",
      "foundation",
      "Fungi obtain their food by:",
      mcq(
        [
          "Photosynthesis",
          "Ingesting solid food",
          "Absorbing nutrients through their body surface",
          "Capturing prey",
        ],
        2,
      ),
      "Absorbing nutrients through their body surface",
      [
        "Fungi are saprophytes or parasites.",
        "They secrete enzymes and absorb the products.",
      ],
    ),
    q1(
      "kcbio-a-king-06",
      "standard",
      "An organism is multicellular, has cellulose cell walls and makes its own food using sunlight. Which kingdom?",
      mcq(["Animalia", "Plantae", "Fungi", "Protoctista"], 1),
      "Plantae",
      [
        "Photosynthesis plus cellulose walls and multicellularity = Plantae.",
        "Plants are autotrophs.",
      ],
    ),
    q1(
      "kcbio-a-king-07",
      "standard",
      "Which statement about the cell wall of fungi is correct?",
      mcq(
        [
          "It is made of cellulose like plants",
          "It is made of chitin",
          "Fungi have no cell wall",
          "It is made of peptidoglycan like bacteria",
        ],
        1,
      ),
      "It is made of chitin",
      [
        "Fungal walls contain chitin, not cellulose.",
        "Bacterial walls contain peptidoglycan.",
      ],
    ),
    q1(
      "kcbio-a-king-08",
      "standard",
      "Unicellular algae such as Chlorella belong to which kingdom?",
      mcq(["Plantae", "Protoctista", "Monera", "Fungi"], 1),
      "Protoctista",
      [
        "Unicellular algae are eukaryotic but unicellular.",
        "Only multicellular plants go to Plantae.",
      ],
    ),
    q1(
      "kcbio-a-king-09",
      "standard",
      "Which organism is prokaryotic?",
      mcq(["Amoeba", "Paramecium", "Bacterium", "Yeast"], 2),
      "Bacterium",
      [
        "Only bacteria lack a true nucleus.",
        "Amoeba, paramecium and yeast are all eukaryotic.",
      ],
    ),
    q1(
      "kcbio-a-king-10",
      "standard",
      "Members of the kingdom Animalia are characterised by:",
      mcq(
        [
          "Cell walls and photosynthesis",
          "Ingesting food and lacking cell walls",
          "Absorbing nutrients and having chitin walls",
          "Being unicellular and prokaryotic",
        ],
        1,
      ),
      "Ingesting food and lacking cell walls",
      [
        "Animals are heterotrophs that ingest food.",
        "Animal cells have no cell wall.",
      ],
    ),
    q1(
      "kcbio-a-king-11",
      "standard",
      "A student finds an organism that is unicellular, eukaryotic and photosynthetic. The best kingdom is:",
      mcq(["Monera", "Protoctista", "Plantae", "Fungi"], 1),
      "Protoctista",
      [
        "Unicellular eukaryotes belong to Protoctista.",
        "Plantae are multicellular.",
      ],
    ),
    bq({
      key: "kcbio-a-king-12",
      difficulty: "standard",
      prompt:
        "Give two features that distinguish kingdom Fungi from kingdom Plantae.",
      answer: text([
        "fungi feed by absorption, plants photosynthesise",
        "fungi have chitin cell walls, plants have cellulose cell walls",
        "fungi are heterotrophs, plants are autotrophs",
      ]),
      finalAnswer:
        "Fungi feed by absorption (saprophytes/parasites) and have chitin cell walls, while plants photosynthesise and have cellulose cell walls.",
      steps: [
        [
          "Compare mode of nutrition.",
          "Fungi absorb nutrients; plants make food by photosynthesis.",
          "M1",
        ],
        [
          "Compare cell wall composition.",
          "Chitin in fungi, cellulose in plants.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcbio-a-king-13",
      difficulty: "standard",
      prompt: "State three differences between a bacterium and an amoeba.",
      answer: text([
        "bacterium is prokaryotic, amoeba is eukaryotic",
        "bacterium has no nucleus, amoeba has a nucleus",
        "bacterium is smaller",
      ]),
      finalAnswer:
        "A bacterium is prokaryotic with no true nucleus and is unicellular, while an amoeba is a eukaryote with a nucleus and other organelles.",
      steps: [
        [
          "Compare cell type.",
          "Bacteria are prokaryotes; amoeba is a eukaryote.",
          "M1",
        ],
        [
          "Compare cell structure.",
          "No nucleus in bacteria; nucleus and organelles in amoeba.",
          "A1",
        ],
      ],
      notes: [
        "Award one mark per correct difference, maximum two marks if only two given.",
      ],
    }),
    q1(
      "kcbio-a-king-14",
      "standard",
      "Which pair of organisms both belong to the kingdom Protoctista?",
      mcq(
        [
          "Mushroom and yeast",
          "Amoeba and paramecium",
          "Grass and maize",
          "Lion and hyena",
        ],
        1,
      ),
      "Amoeba and paramecium",
      [
        "Both are unicellular eukaryotes.",
        "Yeast is a fungus; grass and lion are multicellular.",
      ],
    ),
    q1(
      "kcbio-a-king-15",
      "advanced",
      "Explain why unicellular algae are placed in Protoctista rather than Plantae.",
      text([
        "algae are unicellular whereas plants are multicellular",
        "unicellular algae are eukaryotes but not multicellular like plants",
        "Plantae is reserved for multicellular photosynthetic organisms",
      ]),
      "Unicellular algae are eukaryotic but unicellular, and the kingdom Plantae is reserved for multicellular photosynthetic organisms.",
      [
        "The key criterion is number of cells.",
        "Unicellular eukaryotes go to Protoctista.",
      ],
    ),
    q1(
      "kcbio-a-king-16",
      "advanced",
      "A mould grows on stale bread and absorbs nutrients from it. To which kingdom and mode of nutrition does it belong?",
      mcq(
        [
          "Plantae — photosynthesis",
          "Animalia — holozoic nutrition",
          "Fungi — saprophytic nutrition",
          "Monera — parasitic nutrition",
        ],
        2,
      ),
      "Fungi — saprophytic nutrition",
      [
        "Moulds are fungi that absorb nutrients from dead matter.",
        "Saprophytic = feeding on dead organic matter.",
      ],
    ),
    q1(
      "kcbio-a-king-17",
      "advanced",
      "Compare the genetic material of a bacterium with that of an amoeba.",
      text([
        "bacterial DNA is not enclosed in a nucleus; amoeba DNA is inside a nucleus",
        "bacterium has no nucleus, amoeba has a nuclear membrane around its DNA",
        "prokaryotic DNA floats free; eukaryotic DNA is in the nucleus",
      ]),
      "In a bacterium the DNA is not enclosed by a nuclear membrane (prokaryotic), while in an amoeba the DNA is inside a nucleus (eukaryotic).",
      [
        "Define prokaryotic and eukaryotic.",
        "Link to the presence of a nucleus.",
      ],
    ),
  ],
});

const classificationKeys = makeConcept({
  slug: "hierarchical-classification-and-keys",
  title: "Hierarchical classification and dichotomous keys",
  summary:
    "Use the taxonomic hierarchy to place organisms into nested groups and identify organisms using a dichotomous key.",
  lesson: {
    objectives: [
      "List the taxonomic ranks in order",
      "Explain how each rank groups organisms",
      "Use a dichotomous key to identify an unknown organism",
    ],
    explanation: [
      "Classification arranges organisms into a hierarchy of nested groups. The ranks from largest to smallest are kingdom, phylum (or division for plants), class, order, family, genus and species. Each rank contains all the groups below it: a family contains several genera, and a genus contains one or more species.",
      "The species is the smallest unit of classification. Organisms of the same species can interbreed and produce fertile offspring. The genus groups closely related species, and the higher ranks group organisms with progressively fewer shared features.",
      "A dichotomous key is a tool for identifying organisms. It consists of a series of paired statements (couplets); each statement leads to another pair or to the name of the organism. At each step choose the statement that best fits the specimen until you reach the organism's name. Keys may be used to identify plants, animals or even rocks and minerals.",
    ],
    keyFacts: [
      {
        title: "Taxonomic ranks",
        statement:
          "Kingdom → phylum → class → order → family → genus → species (largest to smallest).",
      },
      {
        title: "Species",
        statement:
          "The smallest classification unit; members can interbreed to produce fertile offspring.",
      },
      {
        title: "Dichotomous key",
        statement:
          "A series of paired statements used to identify an organism step by step.",
      },
      {
        title: "Couplet",
        statement: "A pair of contrasting statements in a dichotomous key.",
      },
    ],
    workedExample: {
      problem:
        "A key asks: 1a. Has wings — go to 2; 1b. No wings — go to 3. An insect has wings. What does the key tell you to do next?",
      steps: [
        "Read the couplet and choose the statement that matches the specimen.",
        "The insect has wings, so follow 1a to step 2 of the key.",
      ],
      answer: "Go to step 2 and continue identifying.",
    },
    commonMistakes: [
      "Listing ranks in the wrong order — species is smallest, kingdom is largest",
      "Thinking a genus contains only one species — it may contain several",
      "Choosing both statements in a couplet instead of the one that fits",
    ],
    realLifeLink:
      "Field guides for birds, plants and insects all use dichotomous keys so that anyone can identify organisms found in the wild.",
  },
  principles: [
    {
      kind: "definition",
      title: "Dichotomous key",
      statement:
        "A series of paired, contrasting statements that leads step by step to the identity of an organism.",
    },
    {
      kind: "definition",
      title: "Species",
      statement:
        "A group of organisms that can interbreed to produce fertile offspring.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-key-01",
      "foundation",
      "Which is the correct order of taxonomic ranks from largest to smallest group?",
      mcq(
        [
          "Species, genus, family, order, class, phylum, kingdom",
          "Kingdom, phylum, class, order, family, genus, species",
          "Phylum, kingdom, class, order, family, genus, species",
          "Kingdom, species, genus, family, order, class, phylum",
        ],
        1,
      ),
      "Kingdom, phylum, class, order, family, genus, species",
      [
        "The hierarchy runs from kingdom (largest) to species (smallest).",
        "Remember KPCOFGS.",
      ],
    ),
    q1(
      "kcbio-a-key-02",
      "foundation",
      "The smallest unit of classification is the:",
      mcq(["Genus", "Family", "Species", "Order"], 2),
      "Species",
      ["Species is the lowest rank.", "Members of a species can interbreed."],
    ),
    q1(
      "kcbio-a-key-03",
      "foundation",
      "A dichotomous key consists of:",
      mcq(
        [
          "A list of all organisms in a habitat",
          "Pairs of contrasting statements used to identify an organism",
          "A table of food chains",
          "Drawings of cell organelles",
        ],
        1,
      ),
      "Pairs of contrasting statements used to identify an organism",
      [
        "Each couplet has two opposite choices.",
        "You follow the matching choice at each step.",
      ],
    ),
    q1(
      "kcbio-a-key-04",
      "foundation",
      "In a dichotomous key, a 'couplet' is:",
      mcq(
        [
          "The final name of the organism",
          "A pair of contrasting statements at each step",
          "A diagram of the specimen",
          "The largest classification group",
        ],
        1,
      ),
      "A pair of contrasting statements at each step",
      [
        "Each step of the key offers two alternatives.",
        "That pair is called a couplet.",
      ],
    ),
    q1(
      "kcbio-a-key-05",
      "standard",
      "The lion (Panthera leo) and the leopard (Panthera pardus) share the same genus. To which other ranks must they also belong?",
      mcq(
        [
          "Same species only",
          "Same family, order, class, phylum and kingdom",
          "Same class only",
          "Different family and order",
        ],
        1,
      ),
      "Same family, order, class, phylum and kingdom",
      [
        "Organisms in the same genus share all higher ranks.",
        "They differ only at species level.",
      ],
    ),
    q1(
      "kcbio-a-key-06",
      "standard",
      "Two organisms belong to the same family. Which taxonomic ranks must they share?",
      mcq(
        [
          "Only family",
          "Family, order, class, phylum and kingdom",
          "Family and species",
          "Family and genus only",
        ],
        1,
      ),
      "Family, order, class, phylum and kingdom",
      [
        "Same family means same order, class, phylum and kingdom.",
        "They may be in different genera.",
      ],
    ),
    q1(
      "kcbio-a-key-07",
      "standard",
      "Why is the species considered the most important rank in classification?",
      mcq(
        [
          "It is the largest group",
          "Its members can interbreed and produce fertile offspring",
          "It contains the most organisms",
          "It has no sub-groups",
        ],
        1,
      ),
      "Its members can interbreed and produce fertile offspring",
      [
        "The biological species concept defines species by interbreeding.",
        "Higher ranks are defined by shared features.",
      ],
    ),
    q1(
      "kcbio-a-key-08",
      "standard",
      "A student uses a key: '1a. Has a backbone — go to 2. 1b. No backbone — go to 3.' A fish has a backbone. Where should the student go?",
      mcq(["Step 1b", "Step 2", "Step 3", "The key has failed"], 1),
      "Step 2",
      [
        "Choose the statement that matches: has a backbone = 1a.",
        "1a directs to step 2.",
      ],
    ),
    q1(
      "kcbio-a-key-09",
      "standard",
      "Which of the following is a use of a dichotomous key?",
      mcq(
        [
          "Measuring the mass of an organism",
          "Identifying an unknown plant or animal",
          "Counting population size",
          "Drawing a food web",
        ],
        1,
      ),
      "Identifying an unknown plant or animal",
      [
        "Keys lead step by step to the organism's name.",
        "They are used in field guides and laboratories.",
      ],
    ),
    q1(
      "kcbio-a-key-10",
      "standard",
      "In the hierarchy, which rank comes immediately above genus?",
      mcq(["Species", "Family", "Order", "Class"], 1),
      "Family",
      [
        "The order is kingdom, phylum, class, order, family, genus, species.",
        "Family sits directly above genus.",
      ],
    ),
    q1(
      "kcbio-a-key-11",
      "advanced",
      "Explain how a dichotomous key works, using the term 'couplet' in your answer.",
      text([
        "the key presents paired contrasting statements; at each step you choose the one that fits and follow it to the next couplet until the organism is named",
        "each couplet offers two alternatives; selecting the correct one leads through the key to the organism's identity",
        "a series of couplets narrows down the possibilities step by step",
      ]),
      "A dichotomous key presents a series of couplets (paired contrasting statements); at each step you choose the statement that best matches the specimen and follow it to the next couplet until you reach the organism's name.",
      [
        "Describe the choice at each step.",
        "Mention that couplets narrow possibilities.",
      ],
    ),
    bq({
      key: "kcbio-a-key-12",
      difficulty: "advanced",
      prompt:
        "A key to four insects reads: 1a. Two pairs of wings — go to 2; 1b. One pair of wings — go to 3; 2a. Wings folded flat — Beetle; 2b. Wings held upright — Dragonfly; 3a. Mouthparts for piercing — Mosquito; 3b. Mouthparts for chewing — Housefly. Use the key to identify an insect with one pair of wings and chewing mouthparts.",
      answer: text(["housefly", "a housefly"]),
      finalAnswer: "Housefly",
      steps: [
        [
          "The insect has one pair of wings, so choose 1b and go to step 3.",
          "Match the specimen to the couplet.",
          "M1",
        ],
        [
          "It has chewing mouthparts, so choose 3b — Housefly.",
          "Follow the key to the final name.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio-a-key-13",
      "advanced",
      "Why might two organisms of the same genus be placed in different species?",
      text([
        "they cannot interbreed to produce fertile offspring",
        "they are different species because they do not produce fertile offspring together",
        "species differ because members cannot interbreed successfully",
      ]),
      "Because members of different species cannot interbreed to produce fertile offspring, even though they share the same genus.",
      [
        "Recall the species definition.",
        "Genus groups related species; species are separated by interbreeding.",
      ],
    ),
    q1(
      "kcbio-a-key-14",
      "standard",
      "Which sequence shows groups arranged from the most to the least similar?",
      mcq(
        [
          "Kingdom, phylum, class, order, family, genus, species",
          "Species, genus, family, order, class, phylum, kingdom",
          "Genus, family, order, class, phylum, kingdom, species",
          "Family, genus, species, order, class, phylum, kingdom",
        ],
        1,
      ),
      "Species, genus, family, order, class, phylum, kingdom",
      [
        "Organisms within a species are most similar.",
        "Similarity decreases up the hierarchy.",
      ],
    ),
    q1(
      "kcbio-a-key-15",
      "foundation",
      "A 'phylum' in animals is equivalent to a 'division' in:",
      mcq(["Animals", "Plants", "Fungi", "Bacteria"], 1),
      "Plants",
      [
        "Plant classification uses division instead of phylum.",
        "Both ranks sit below kingdom.",
      ],
    ),
    q1(
      "kcbio-a-key-16",
      "advanced",
      "A biologist finds two beetles that look identical but cannot produce fertile offspring when mated. What does this tell you about their classification?",
      text([
        "they belong to different species despite looking identical",
        "they are different species because they cannot interbreed",
        "they are the same genus but different species",
      ]),
      "They are different species (possibly same genus) because members of the same species must be able to interbreed and produce fertile offspring.",
      [
        "Apply the biological species concept.",
        "Appearance alone does not define species.",
      ],
    ),
    q1(
      "kcbio-a-key-17",
      "standard",
      "In binomial nomenclature, the name 'Homo sapiens' consists of:",
      mcq(
        [
          "Family name and species name",
          "Genus name and species name",
          "Kingdom name and phylum name",
          "Order name and class name",
        ],
        1,
      ),
      "Genus name and species name",
      [
        "The first name is the genus; the second is the species.",
        "Genus is capitalised; species is not.",
      ],
    ),
  ],
});

const lightMicroscope = makeConcept({
  slug: "the-light-microscope",
  title: "The light microscope",
  summary:
    "Identify the parts of a light microscope, calculate total magnification and describe how to prepare and view a specimen.",
  lesson: {
    objectives: [
      "Name the main parts of a light microscope",
      "Calculate total magnification from eyepiece and objective lenses",
      "Describe the preparation of a wet mount specimen",
    ],
    explanation: [
      "The light microscope uses visible light and lenses to magnify small objects such as cells. The main parts are: the eyepiece (or ocular lens) at the top through which you look; the objective lenses on the revolving nosepiece (usually ×4, ×10 and ×40); the stage where the slide rests; the stage clips that hold the slide; the coarse and fine focus knobs; the diaphragm that controls the amount of light; the condenser that concentrates light onto the specimen; and the mirror or light source below.",
      "Total magnification is calculated by multiplying the eyepiece magnification by the objective lens magnification. For example, a ×10 eyepiece with a ×40 objective gives a total magnification of ×400.",
      "To prepare a wet mount: place a thin specimen on a clean slide, add a drop of water or stain, lower a coverslip at an angle to avoid air bubbles, then clip the slide onto the stage. Start with the lowest-power objective, focus with the coarse then fine knobs, and increase magnification as needed.",
    ],
    keyFacts: [
      {
        title: "Total magnification",
        statement: "Eyepiece magnification × objective lens magnification.",
      },
      {
        title: "Eyepiece",
        statement: "The lens at the top of the microscope you look through.",
      },
      {
        title: "Objective lenses",
        statement:
          "Lenses on the nosepiece, e.g. ×4, ×10 and ×40 low/high power.",
      },
      {
        title: "Stage and clips",
        statement:
          "The flat platform holding the slide, secured by stage clips.",
      },
      {
        title: "Diaphragm",
        statement:
          "An adjustable hole that controls the amount of light reaching the specimen.",
      },
    ],
    workedExample: {
      problem:
        "A microscope has a ×10 eyepiece and a ×40 objective lens. What is the total magnification?",
      steps: ["Total magnification = eyepiece × objective.", "10 × 40 = 400."],
      answer: "×400",
    },
    commonMistakes: [
      "Adding magnifications instead of multiplying them",
      "Using the coarse focus knob on high power — it can crack the slide",
      "Forgetting the coverslip when making a wet mount",
      "Thinking the stage is where you look through — the eyepiece is",
    ],
    realLifeLink:
      "Hospital laboratories use microscopes to examine blood smears for malaria parasites and to identify bacteria causing infections.",
  },
  principles: [
    {
      kind: "formula",
      title: "Total magnification",
      statement:
        "Total magnification = eyepiece magnification × objective lens magnification.",
    },
    {
      kind: "definition",
      title: "Wet mount",
      statement:
        "A slide preparation in which the specimen is mounted in a drop of water or stain under a coverslip.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-micro-01",
      "foundation",
      "The lens at the top of the microscope that you look through is called the:",
      mcq(["Objective lens", "Eyepiece", "Condenser", "Mirror"], 1),
      "Eyepiece",
      [
        "The eyepiece is also called the ocular lens.",
        "It magnifies the image formed by the objective.",
      ],
    ),
    q1(
      "kcbio-a-micro-02",
      "foundation",
      "Objective lenses are mounted on the:",
      mcq(["Stage", "Arm", "Revolving nosepiece", "Base"], 2),
      "Revolving nosepiece",
      [
        "The nosepiece rotates to bring different objectives into position.",
        "It holds the ×4, ×10 and ×40 lenses.",
      ],
    ),
    q1(
      "kcbio-a-micro-03",
      "foundation",
      "The slide is placed on which part of the microscope?",
      mcq(["The eyepiece", "The stage", "The arm", "The diaphragm"], 1),
      "The stage",
      [
        "The stage is the flat platform for the slide.",
        "Stage clips hold the slide in place.",
      ],
    ),
    q1(
      "kcbio-a-micro-04",
      "foundation",
      "The part that controls the amount of light passing through the specimen is the:",
      mcq(["Coarse focus", "Diaphragm", "Nosepiece", "Eyepiece"], 1),
      "Diaphragm",
      [
        "The diaphragm is an adjustable aperture under the stage.",
        "It regulates light intensity.",
      ],
    ),
    q1(
      "kcbio-a-micro-05",
      "foundation",
      "Total magnification is calculated by:",
      mcq(
        [
          "Adding eyepiece and objective magnifications",
          "Multiplying eyepiece and objective magnifications",
          "Subtracting objective from eyepiece",
          "Dividing objective by eyepiece",
        ],
        1,
      ),
      "Multiplying eyepiece and objective magnifications",
      [
        "Magnifications multiply because each lens magnifies the image of the previous one.",
        "Example: 10 × 40 = 400.",
      ],
    ),
    q1(
      "kcbio-a-micro-06",
      "standard",
      "A microscope has a ×5 eyepiece and a ×20 objective. What is the total magnification?",
      num(100, "times"),
      "×100",
      ["Total magnification = 5 × 20 = 100.", "Multiply the two lens powers."],
    ),
    q1(
      "kcbio-a-micro-07",
      "standard",
      "A specimen is viewed at ×400 total magnification using a ×10 eyepiece. What is the magnification of the objective lens?",
      num(40, "times"),
      "×40",
      [
        "Objective = total ÷ eyepiece = 400 ÷ 10 = 40.",
        "Rearrange the magnification formula.",
      ],
    ),
    q1(
      "kcbio-a-micro-08",
      "standard",
      "When preparing a wet mount, the coverslip should be lowered:",
      mcq(
        [
          "Flat onto the slide quickly",
          "At an angle to avoid trapping air bubbles",
          "Before adding the specimen",
          "Directly on top of the objective lens",
        ],
        1,
      ),
      "At an angle to avoid trapping air bubbles",
      [
        "Lowering at an angle pushes air out.",
        "Flat lowering traps bubbles that distort the image.",
      ],
    ),
    q1(
      "kcbio-a-micro-09",
      "standard",
      "Which objective lens should be used first when viewing a new slide?",
      mcq(["×40 high power", "×10", "×4 low power", "×100 oil immersion"], 2),
      "×4 low power",
      [
        "Always start at the lowest power to locate the specimen.",
        "Then move to higher powers gradually.",
      ],
    ),
    q1(
      "kcbio-a-micro-10",
      "standard",
      "Why is the diaphragm adjusted when using a microscope?",
      text([
        "to control the amount of light reaching the specimen",
        "to change the magnification",
        "to focus the image",
      ]),
      "To control the amount of light reaching the specimen, giving a clearer image.",
      [
        "Too much light washes out the image.",
        "Too little makes it hard to see.",
      ],
    ),
    q1(
      "kcbio-a-micro-11",
      "standard",
      "On high power, only the fine focus knob should be used because:",
      mcq(
        [
          "The coarse knob does not work at high power",
          "The coarse knob moves the stage too far and may crack the slide",
          "The fine knob gives lower magnification",
          "The coarse knob changes the light intensity",
        ],
        1,
      ),
      "The coarse knob moves the stage too far and may crack the slide",
      [
        "High power lenses are very close to the slide.",
        "Small movements are needed — use fine focus.",
      ],
    ),
    q1(
      "kcbio-a-micro-12",
      "advanced",
      "A student calculates total magnification as 400 + 10 = 410 for a ×10 eyepiece and ×40 objective. Identify the error and give the correct answer.",
      text([
        "magnifications are multiplied not added: 10 × 40 = 400",
        "the correct total magnification is 400, not 410",
        "should multiply: 10 times 40 equals 400",
      ]),
      "The error is adding instead of multiplying: total magnification = 10 × 40 = ×400.",
      [
        "Magnification formula is eyepiece × objective.",
        "Lenses magnify successively.",
      ],
    ),
    q1(
      "kcbio-a-micro-13",
      "advanced",
      "Explain why the condenser is used with the light microscope.",
      text([
        "it concentrates light onto the specimen to give a brighter, clearer image",
        "the condenser focuses light on the specimen",
        "it directs light through the specimen for better illumination",
      ]),
      "The condenser concentrates and directs light onto the specimen, producing a brighter and clearer image.",
      [
        "Light must pass through the specimen to the objective.",
        "Concentrating light improves resolution.",
      ],
    ),
    bq({
      key: "kcbio-a-micro-14",
      difficulty: "standard",
      prompt:
        "Describe the correct procedure for viewing a specimen under a light microscope, starting from placing the slide on the stage.",
      answer: text([
        "clip slide, use lowest power, focus with coarse then fine knobs, centre specimen, switch to higher power and use fine focus",
        "secure slide, start at low power, focus, then increase magnification with fine focus only",
        "place slide, clip it, focus with coarse knob at low power, then fine focus, then higher objectives",
      ]),
      finalAnswer:
        "Clip the slide to the stage, focus at the lowest power using the coarse then fine focus knobs, centre the specimen, then rotate to a higher power objective and refocus using only the fine focus knob.",
      steps: [
        [
          "Secure the slide with the stage clips and select the lowest-power objective.",
          "Always begin at low power.",
          "M1",
        ],
        [
          "Focus using the coarse focus knob, then refine with the fine focus knob.",
          "Coarse first, fine second.",
          "M1",
        ],
        [
          "Move to higher power and refocus with the fine focus knob only.",
          "Avoid the coarse knob at high power.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio-a-micro-15",
      "foundation",
      "The fine focus knob is used to:",
      mcq(
        [
          "Move the slide quickly up and down",
          "Make small adjustments to sharpen the image",
          "Change the objective lens",
          "Open and close the diaphragm",
        ],
        1,
      ),
      "Make small adjustments to sharpen the image",
      [
        "Fine focus gives precise focusing.",
        "It is used after the coarse focus.",
      ],
    ),
    q1(
      "kcbio-a-micro-16",
      "advanced",
      "A wet mount shows many air bubbles under the coverslip. Explain how this happened and how to avoid it.",
      text([
        "the coverslip was lowered flat, trapping air; lower it at an angle to push air out",
        "air bubbles are trapped when the coverslip is placed flat on the slide",
        "lower the coverslip slowly at an angle to avoid bubbles",
      ]),
      "Air bubbles are trapped when the coverslip is lowered flat onto the slide; the coverslip should be lowered at an angle so air is pushed out from under it.",
      ["Identify the cause of the bubbles.", "Give the correct technique."],
    ),
    q1(
      "kcbio-a-micro-17",
      "standard",
      "Which set of lenses gives the highest total magnification?",
      mcq(
        [
          "×5 eyepiece, ×10 objective",
          "×10 eyepiece, ×40 objective",
          "×5 eyepiece, ×40 objective",
          "×10 eyepiece, ×10 objective",
        ],
        1,
      ),
      "×10 eyepiece, ×40 objective",
      [
        "10 × 40 = ×400, the highest of the options.",
        "Compare the products of each pair.",
      ],
    ),
  ],
});

const photosynthesisFactors = makeConcept({
  slug: "photosynthesis-factors-and-experiments",
  title: "Photosynthesis: factors and experiments",
  summary:
    "Describe the factors that affect the rate of photosynthesis, explain limiting factors and interpret simple experiments on photosynthesis.",
  lesson: {
    objectives: [
      "State the factors affecting the rate of photosynthesis",
      "Explain what a limiting factor is",
      "Describe experiments that test photosynthesis and its requirements",
    ],
    explanation: [
      "Photosynthesis needs light energy, carbon dioxide, water, chlorophyll and a suitable temperature. Light is trapped by chlorophyll in the chloroplasts; carbon dioxide enters through the stomata; water is absorbed by the roots and carried to the leaves.",
      "The rate of photosynthesis increases as light intensity, carbon dioxide concentration and temperature rise — but only up to a point. When one factor is in shortest supply it becomes the limiting factor: for example, on a cold morning light may be abundant but temperature limits the rate. At very high light, other factors such as CO2 or temperature take over as limiting.",
      "Experiments show these requirements: a leaf kept in the dark produces no starch; a leaf with its stomata blocked by grease produces no starch (no CO2); a plant without water wilts and cannot photosynthesise; pondweed releases bubbles of oxygen in bright light, and the rate of bubbling shows the rate of photosynthesis. The starch test uses iodine solution — blue-black shows starch is present.",
    ],
    keyFacts: [
      {
        title: "Requirements",
        statement:
          "Light, carbon dioxide, water, chlorophyll and suitable temperature.",
      },
      {
        title: "Limiting factor",
        statement:
          "The factor in shortest supply that limits the rate of photosynthesis.",
      },
      {
        title: "Starch test",
        statement:
          "Iodine solution turns blue-black in the presence of starch.",
      },
      {
        title: "Oxygen test",
        statement:
          "Pondweed releases bubbles of oxygen in bright light; faster bubbling = faster photosynthesis.",
      },
    ],
    workedExample: {
      problem:
        "A farmer grows tomatoes under greenhouse lights. On a very sunny day the rate of photosynthesis stops increasing even though light is strong. Suggest a reason.",
      steps: [
        "Light is no longer limiting — it is abundant.",
        "Some other factor, such as carbon dioxide or temperature, has become limiting.",
      ],
      answer:
        "Carbon dioxide or temperature has become the limiting factor, so extra light cannot speed up photosynthesis further.",
    },
    commonMistakes: [
      "Saying photosynthesis needs oxygen — it releases oxygen",
      "Thinking more light always means faster photosynthesis — other factors become limiting",
      "Forgetting that CO2 enters through the stomata",
      "Using the starch test without first boiling the leaf in alcohol to remove chlorophyll",
    ],
    realLifeLink:
      "Greenhouses use extra CO2 and controlled temperature to maximise crop growth; farmers know shade reduces yield on cloudy days.",
  },
  principles: [
    {
      kind: "law",
      title: "Limiting factor",
      statement:
        "The rate of a process is limited by the factor present in the shortest supply.",
    },
    {
      kind: "property",
      title: "Starch test",
      statement: "Iodine solution turns blue-black when starch is present.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-photo-01",
      "foundation",
      "Which of the following is NOT needed for photosynthesis?",
      mcq(["Light", "Carbon dioxide", "Oxygen", "Chlorophyll"], 2),
      "Oxygen",
      [
        "Oxygen is a product of photosynthesis, not a requirement.",
        "Plants need light, CO2, water and chlorophyll.",
      ],
    ),
    q1(
      "kcbio-a-photo-02",
      "foundation",
      "Carbon dioxide enters the leaf through the:",
      mcq(["Xylem", "Stomata", "Chloroplasts", "Root hairs"], 1),
      "Stomata",
      ["Stomata are pores in the leaf epidermis.", "They allow gas exchange."],
    ),
    q1(
      "kcbio-a-photo-03",
      "foundation",
      "A limiting factor is:",
      mcq(
        [
          "The factor present in the largest amount",
          "The factor in shortest supply that limits the rate of a process",
          "A factor that stops photosynthesis completely",
          "Any factor needed for photosynthesis",
        ],
        1,
      ),
      "The factor in shortest supply that limits the rate of a process",
      [
        "The process cannot go faster than its scarcest resource allows.",
        "Other factors cannot compensate.",
      ],
    ),
    q1(
      "kcbio-a-photo-04",
      "foundation",
      "Iodine solution turns which colour in the presence of starch?",
      mcq(["Red", "Blue-black", "Green", "Yellow"], 1),
      "Blue-black",
      [
        "The starch-iodine test gives a blue-black colour.",
        "No starch leaves iodine brown/orange.",
      ],
    ),
    q1(
      "kcbio-a-photo-05",
      "foundation",
      "Pondweed releases bubbles in bright light because it is producing:",
      mcq(["Carbon dioxide", "Oxygen", "Nitrogen", "Starch"], 1),
      "Oxygen",
      [
        "Photosynthesis releases oxygen gas.",
        "The bubbles are oxygen escaping from the plant.",
      ],
    ),
    q1(
      "kcbio-a-photo-06",
      "standard",
      "Why does a leaf kept in complete darkness fail to produce starch?",
      text([
        "without light there is no energy for photosynthesis so no glucose or starch is made",
        "darkness removes the energy source needed for photosynthesis",
        "no light means no photosynthesis and hence no starch",
      ]),
      "Light provides the energy for photosynthesis; without it no glucose (and therefore no starch) is produced.",
      [
        "Starch is a storage form of the glucose made in photosynthesis.",
        "Light is essential.",
      ],
    ),
    q1(
      "kcbio-a-photo-07",
      "standard",
      "A leaf has grease smeared on its lower surface. After exposure to light it shows no starch. Explain this result.",
      text([
        "grease blocks the stomata so carbon dioxide cannot enter for photosynthesis",
        "the grease prevented CO2 from entering through the stomata",
        "blocking stomata stops carbon dioxide uptake so no photosynthesis",
      ]),
      "The grease blocked the stomata, preventing carbon dioxide from entering the leaf, so photosynthesis could not occur and no starch formed.",
      [
        "Grease seals the stomatal pores.",
        "CO2 is a raw material for photosynthesis.",
      ],
    ),
    q1(
      "kcbio-a-photo-08",
      "standard",
      "In an experiment, pondweed bubbles faster when the light is moved closer. What does this show?",
      mcq(
        [
          "The plant is respiring faster",
          "Increasing light intensity increases the rate of photosynthesis",
          "The plant needs less water",
          "Oxygen dissolves in water",
        ],
        1,
      ),
      "Increasing light intensity increases the rate of photosynthesis",
      [
        "More bubbles = more oxygen = faster photosynthesis.",
        "Light is a factor in the rate.",
      ],
    ),
    q1(
      "kcbio-a-photo-09",
      "standard",
      "Which factor becomes limiting first on a cold, bright morning?",
      mcq(
        ["Light intensity", "Temperature", "Carbon dioxide", "Chlorophyll"],
        1,
      ),
      "Temperature",
      [
        "On a cold morning light is plentiful but temperature is low.",
        "Low temperature slows the enzymes of photosynthesis.",
      ],
    ),
    q1(
      "kcbio-a-photo-10",
      "standard",
      "A greenhouse farmer adds extra carbon dioxide and keeps the temperature warm. What is the purpose?",
      text([
        "to remove limiting factors so photosynthesis and growth are faster",
        "to increase the rate of photosynthesis by supplying more CO2 and suitable temperature",
        "extra CO2 and warmth prevent other factors from limiting growth",
      ]),
      "To supply more carbon dioxide and maintain a suitable temperature so that neither limits the rate of photosynthesis, increasing crop growth.",
      [
        "Identify what the additions do to limiting factors.",
        "Faster photosynthesis means faster growth.",
      ],
    ),
    q1(
      "kcbio-a-photo-11",
      "standard",
      "Before testing a leaf for starch, why is it boiled in alcohol?",
      mcq(
        [
          "To kill bacteria on the leaf",
          "To remove the green chlorophyll so the colour change is visible",
          "To make the leaf produce more starch",
          "To soften the leaf for cutting",
        ],
        1,
      ),
      "To remove the green chlorophyll so the colour change is visible",
      [
        "Chlorophyll masks the blue-black iodine colour.",
        "Alcohol dissolves and removes chlorophyll.",
      ],
    ),
    q1(
      "kcbio-a-photo-12",
      "advanced",
      "Explain why the rate of photosynthesis does not keep increasing forever as light intensity rises.",
      text([
        "at high light another factor such as CO2 or temperature becomes limiting",
        "other factors become limiting so light can no longer be the limiting factor",
        "once light is abundant, CO2 or temperature limits the rate",
      ]),
      "Beyond a certain light intensity, light is no longer the limiting factor — carbon dioxide or temperature becomes limiting, so the rate levels off or stops increasing.",
      [
        "Apply the concept of limiting factors.",
        "Only one factor can be limiting at a time.",
      ],
    ),
    q1(
      "kcbio-a-photo-13",
      "advanced",
      "A student tests two leaves for starch: leaf A was kept in the dark, leaf B in bright light. Both turn out blue-black with iodine. Suggest an explanation.",
      text([
        "leaf A must have been exposed to light or starch was already present; the dark treatment failed",
        "leaf A may not have been kept dark properly or contained stored starch",
        "the experiment is flawed — leaf A should show no starch if truly kept in darkness",
      ]),
      "If leaf A was genuinely kept in complete darkness it should show no starch; the result suggests it received light or already contained stored starch, so the experiment needs repeating with better light exclusion.",
      [
        "Recall that darkness prevents photosynthesis.",
        "Question the experimental control.",
      ],
    ),
    q1(
      "kcbio-a-photo-14",
      "advanced",
      "Design a simple experiment to show that carbon dioxide is necessary for photosynthesis.",
      text([
        "place a plant in a sealed container with potassium hydroxide which absorbs CO2; after light exposure test a leaf for starch — no starch shows CO2 is needed",
        "exclude CO2 using soda lime or KOH and show no starch forms",
        "grow a plant without CO2 (e.g. with CO2 absorbent) and test leaf for starch — negative result",
      ]),
      "Enclose a plant in a container with a CO2 absorbent such as potassium hydroxide, expose it to light, then test a leaf for starch — the absence of starch shows carbon dioxide is necessary for photosynthesis.",
      ["Name a CO2 absorbent.", "Link absence of starch to absence of CO2."],
    ),
    bq({
      key: "kcbio-a-photo-15",
      difficulty: "standard",
      prompt:
        "State three factors that affect the rate of photosynthesis and explain how each one does so.",
      answer: text([
        "light intensity — more light gives more energy; carbon dioxide concentration — more CO2 allows faster reaction; temperature — enzymes work faster up to an optimum",
        "light provides energy, CO2 is a raw material, temperature affects enzyme activity",
        "light intensity, carbon dioxide and temperature all increase the rate up to a limit",
      ]),
      finalAnswer:
        "Light intensity (provides energy), carbon dioxide concentration (a raw material) and temperature (affects enzyme activity) — each increases the rate of photosynthesis up to the point where another factor becomes limiting.",
      steps: [
        [
          "Name light intensity and explain its role.",
          "Light supplies the energy for photosynthesis.",
          "M1",
        ],
        [
          "Name carbon dioxide and temperature.",
          "CO2 is a raw material; temperature affects enzymes.",
          "A1",
        ],
      ],
      notes: [
        "Award one mark per correct factor with explanation, maximum three.",
      ],
    }),
    q1(
      "kcbio-a-photo-16",
      "foundation",
      "Where in the plant cell does photosynthesis take place?",
      mcq(["Nucleus", "Chloroplast", "Mitochondrion", "Vacuole"], 1),
      "Chloroplast",
      [
        "Chloroplasts contain chlorophyll.",
        "They are the sites of photosynthesis.",
      ],
    ),
    q1(
      "kcbio-a-photo-17",
      "standard",
      "Why do plants near a window often grow towards the light?",
      text([
        "auxins in the shoot cause cells on the shaded side to grow faster, bending the plant towards light",
        "uneven distribution of growth hormones makes the shaded side grow more",
        "hormones cause the stem to bend towards the light source",
      ]),
      "Growth hormones (auxins) accumulate on the shaded side of the shoot, making those cells grow faster, so the plant bends towards the light — a response called phototropism.",
      [
        "This is a plant coordination response.",
        "Unequal growth causes bending.",
      ],
    ),
  ],
});

const leafStructure = makeConcept({
  slug: "leaf-structure-and-mineral-nutrition",
  title: "Leaf structure and mineral nutrition",
  summary:
    "Describe the structure of a leaf and how its tissues are adapted for photosynthesis, and state the mineral elements plants need and the deficiency symptoms of each.",
  lesson: {
    objectives: [
      "Describe the layers of a leaf and their functions",
      "Explain how leaf structure is adapted for photosynthesis",
      "State the mineral elements needed by plants and their deficiency symptoms",
    ],
    explanation: [
      "A leaf is the main photosynthetic organ. The upper epidermis is a thin transparent layer that protects the leaf. Below it is the palisade mesophyll — elongated cells packed with chloroplasts that carry out most photosynthesis. The spongy mesophyll has loosely arranged cells with air spaces for gas exchange. The lower epidermis contains stomata (pores) each guarded by two guard cells that control opening and closing. Vascular bundles (veins) contain xylem and phloem that transport water, minerals and food.",
      "Leaf adaptations for photosynthesis include: broad, flat shape to capture maximum light; thinness so gases diffuse quickly; transparent epidermis to let light through; many chloroplasts in palisade cells; stomata for CO2 entry and O2 exit; and veins to supply water and remove food.",
      "Besides CO2 and water, plants need mineral elements absorbed from the soil. Nitrogen is needed for making proteins and chlorophyll — deficiency causes stunted growth and yellowing leaves. Phosphorus is needed for root growth, flowering and seed formation — deficiency causes poor root growth and delayed flowering. Magnesium is needed for chlorophyll — deficiency causes yellowing between leaf veins. Potassium helps enzyme action and disease resistance. Potassium and phosphorus deficiencies also cause purple/reddish leaf edges and poor fruiting respectively.",
    ],
    keyFacts: [
      {
        title: "Palisade mesophyll",
        statement:
          "Elongated cells rich in chloroplasts; main site of photosynthesis.",
      },
      {
        title: "Stomata",
        statement:
          "Pores in the lower epidermis guarded by guard cells; allow gas exchange.",
      },
      {
        title: "Vascular bundles",
        statement: "Veins containing xylem (water up) and phloem (food down).",
      },
      {
        title: "Nitrogen deficiency",
        statement: "Stunted growth and yellowing (chlorosis) of leaves.",
      },
      {
        title: "Magnesium",
        statement:
          "Needed to make chlorophyll; deficiency causes yellowing between veins.",
      },
    ],
    workedExample: {
      problem:
        "A maize plant has yellow leaves with green veins. Which mineral is likely deficient?",
      steps: [
        "Yellowing between veins while veins stay green is interveinal chlorosis.",
        "This is the classic symptom of magnesium deficiency, needed for chlorophyll.",
      ],
      answer: "Magnesium.",
    },
    commonMistakes: [
      "Thinking stomata are on both leaf surfaces equally — they are mainly on the lower epidermis",
      "Confusing xylem and phloem directions — xylem carries water up, phloem carries food",
      "Saying nitrogen deficiency causes purple leaves — that is more typical of phosphorus",
      "Thinking roots absorb CO2 — CO2 enters through stomata",
    ],
    realLifeLink:
      "Farmers apply NPK fertilisers — nitrogen for leaf growth, phosphorus for roots and flowers, potassium for disease resistance — and symptoms like yellow maize leaves warn of deficiencies.",
  },
  principles: [
    {
      kind: "definition",
      title: "Stoma",
      statement:
        "A pore in the leaf epidermis, bordered by guard cells, that controls gas exchange.",
    },
    {
      kind: "property",
      title: "Leaf adaptations",
      statement:
        "Broad flat shape, thinness, transparent epidermis, many chloroplasts and stomata all adapt the leaf for photosynthesis.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-leaf-01",
      "foundation",
      "The layer of the leaf just below the upper epidermis, containing many chloroplasts, is the:",
      mcq(
        [
          "Spongy mesophyll",
          "Palisade mesophyll",
          "Lower epidermis",
          "Cuticle",
        ],
        1,
      ),
      "Palisade mesophyll",
      [
        "Palisade cells are elongated and packed with chloroplasts.",
        "They are the main photosynthetic tissue.",
      ],
    ),
    q1(
      "kcbio-a-leaf-02",
      "foundation",
      "Stomata are mostly found on the:",
      mcq(["Upper epidermis", "Lower epidermis", "Veins", "Cuticle"], 1),
      "Lower epidermis",
      [
        "Most stomata open on the shaded lower surface.",
        "This reduces water loss.",
      ],
    ),
    q1(
      "kcbio-a-leaf-03",
      "foundation",
      "Guard cells control:",
      mcq(
        [
          "The colour of the leaf",
          "The opening and closing of stomata",
          "The flow of water in xylem",
          "The production of flowers",
        ],
        1,
      ),
      "The opening and closing of stomata",
      [
        "Guard cells swell or shrink to open or close the pore.",
        "They regulate gas exchange.",
      ],
    ),
    q1(
      "kcbio-a-leaf-04",
      "foundation",
      "The veins of a leaf contain which two tissues?",
      mcq(
        [
          "Xylem and phloem",
          "Epidermis and mesophyll",
          "Chloroplasts and nuclei",
          "Stomata and guard cells",
        ],
        0,
      ),
      "Xylem and phloem",
      [
        "Veins are vascular bundles.",
        "Xylem carries water; phloem carries food.",
      ],
    ),
    q1(
      "kcbio-a-leaf-05",
      "foundation",
      "Which mineral element is needed for making chlorophyll?",
      mcq(["Nitrogen", "Phosphorus", "Magnesium", "Calcium"], 2),
      "Magnesium",
      [
        "Magnesium is a component of the chlorophyll molecule.",
        "Its deficiency causes yellowing between veins.",
      ],
    ),
    q1(
      "kcbio-a-leaf-06",
      "standard",
      "Yellowing of leaves with stunted growth in a crop most likely indicates a deficiency of:",
      mcq(["Phosphorus", "Nitrogen", "Magnesium only", "Potassium"], 1),
      "Nitrogen",
      [
        "Nitrogen is needed for proteins and chlorophyll.",
        "General yellowing and stunting indicate nitrogen deficiency.",
      ],
    ),
    q1(
      "kcbio-a-leaf-07",
      "standard",
      "A plant has poor root development and delayed flowering. Which mineral is probably deficient?",
      mcq(["Nitrogen", "Phosphorus", "Magnesium", "Iron"], 1),
      "Phosphorus",
      [
        "Phosphorus is needed for root growth, flowering and seed formation.",
        "Its deficiency causes poor roots and late flowering.",
      ],
    ),
    q1(
      "kcbio-a-leaf-08",
      "standard",
      "Why is the leaf thin?",
      mcq(
        [
          "To make it easier to tear",
          "So gases can diffuse quickly to all cells",
          "To reduce the weight of the plant",
          "To allow more sunlight to pass through to lower leaves",
        ],
        1,
      ),
      "So gases can diffuse quickly to all cells",
      [
        "A thin leaf has a short diffusion distance for CO2 and O2.",
        "This supports fast photosynthesis.",
      ],
    ),
    q1(
      "kcbio-a-leaf-09",
      "standard",
      "Why does the upper epidermis of a leaf appear transparent?",
      mcq(
        [
          "To reflect heat",
          "To allow light to pass through to the mesophyll",
          "To store water",
          "To protect against insects",
        ],
        1,
      ),
      "To allow light to pass through to the mesophyll",
      [
        "Light must reach the chloroplasts in the mesophyll.",
        "A transparent epidermis transmits light.",
      ],
    ),
    q1(
      "kcbio-a-leaf-10",
      "standard",
      "What is the function of the spongy mesophyll?",
      mcq(
        [
          "It is the main site of photosynthesis",
          "Its air spaces allow gas exchange between cells and stomata",
          "It transports water to the leaf",
          "It protects the leaf from damage",
        ],
        1,
      ),
      "Its air spaces allow gas exchange between cells and stomata",
      [
        "Spongy mesophyll has large air spaces for diffusion.",
        "Palisade mesophyll is the main photosynthetic tissue.",
      ],
    ),
    q1(
      "kcbio-a-leaf-11",
      "advanced",
      "Explain the yellowing-between-veins symptom of magnesium deficiency.",
      text([
        "magnesium is needed for chlorophyll; without it the green pigment breaks down between the veins while veins stay greener",
        "chlorophyll cannot be made without magnesium so mesophyll yellows but veins remain",
        "magnesium deficiency causes interveinal chlorosis because chlorophyll production fails",
      ]),
      "Magnesium is required to make chlorophyll; when deficient, chlorophyll cannot be produced in the mesophyll, so the leaf yellows between the veins while the veins remain greener.",
      [
        "Link magnesium to chlorophyll.",
        "Explain the distribution of the symptom.",
      ],
    ),
    q1(
      "kcbio-a-leaf-12",
      "advanced",
      "Compare the palisade and spongy mesophyll layers of a leaf.",
      text([
        "palisade cells are elongated, packed with chloroplasts and main site of photosynthesis; spongy cells are loosely arranged with air spaces for gas exchange",
        "palisade = elongated chloroplast-rich photosynthetic cells; spongy = loose cells with air spaces",
        "palisade does most photosynthesis; spongy allows gas diffusion",
      ]),
      "Palisade mesophyll consists of elongated cells packed with chloroplasts and is the main site of photosynthesis; spongy mesophyll has loosely arranged cells with air spaces that facilitate gas exchange.",
      ["Compare cell arrangement.", "Compare function."],
    ),
    q1(
      "kcbio-a-leaf-13",
      "advanced",
      "A plant shows purple-reddish leaf edges and stunted growth. Which mineral deficiency is most likely and why?",
      mcq(
        [
          "Nitrogen — causes yellowing",
          "Phosphorus — needed for root and seed development",
          "Magnesium — causes interveinal chlorosis",
          "Calcium — causes blossom end rot",
        ],
        1,
      ),
      "Phosphorus — needed for root and seed development",
      [
        "Phosphorus deficiency causes purpling of leaves and poor growth.",
        "It is essential for energy transfer and root development.",
      ],
    ),
    bq({
      key: "kcbio-a-leaf-14",
      difficulty: "standard",
      prompt:
        "State two ways in which leaf structure is adapted for photosynthesis.",
      answer: text([
        "broad flat shape to absorb maximum light; thin with air spaces for quick gas diffusion",
        "many chloroplasts in palisade cells; stomata for gas exchange",
        "transparent epidermis lets light through; broad surface captures light",
      ]),
      finalAnswer:
        "Any two: broad flat shape to capture light; thinness for rapid gas diffusion; transparent upper epidermis; many chloroplasts in palisade cells; stomata for CO2 entry and O2 exit.",
      steps: [
        [
          "Identify a structural feature.",
          "Broad shape, thinness, transparent epidermis, chloroplasts, stomata.",
          "M1",
        ],
        [
          "Link it to photosynthesis.",
          "Light capture, gas exchange, light penetration.",
          "A1",
        ],
      ],
      notes: [
        "Award one mark per correct adaptation with explanation, maximum two.",
      ],
    }),
    q1(
      "kcbio-a-leaf-15",
      "standard",
      "Which tissue in the leaf transports water to the photosynthetic cells?",
      mcq(["Phloem", "Xylem", "Spongy mesophyll", "Guard cells"], 1),
      "Xylem",
      [
        "Xylem carries water and dissolved minerals upward.",
        "Phloem carries food away.",
      ],
    ),
    q1(
      "kcbio-a-leaf-16",
      "foundation",
      "The waxy layer covering the leaf surface is called the:",
      mcq(["Cuticle", "Cutin", "Epidermis", "Mesophyll"], 0),
      "Cuticle",
      [
        "The cuticle is a waxy waterproof layer.",
        "It reduces water loss from the leaf.",
      ],
    ),
    q1(
      "kcbio-a-leaf-17",
      "advanced",
      "Explain why a plant deficient in nitrogen shows stunted growth and yellowing leaves.",
      text([
        "nitrogen is needed for making proteins and chlorophyll; deficiency reduces chlorophyll (yellowing) and growth (stunting)",
        "lack of nitrogen limits protein and chlorophyll production causing chlorosis and poor growth",
        "nitrogen deficiency reduces chlorophyll and protein synthesis leading to yellow leaves and stunted growth",
      ]),
      "Nitrogen is essential for making proteins and chlorophyll; without it chlorophyll production falls (leaves yellow) and growth is stunted.",
      [
        "Link nitrogen to chlorophyll and proteins.",
        "Connect to the symptoms.",
      ],
    ),
  ],
});

const plantTransport = makeConcept({
  slug: "transport-in-plants",
  title: "Transport in plants",
  summary:
    "Describe the structure and function of xylem and phloem, explain transpiration and translocation, and outline experiments that demonstrate transport in plants.",
  lesson: {
    objectives: [
      "Describe the structure and function of xylem and phloem",
      "Explain transpiration and its role in water movement",
      "Describe translocation of food in the phloem",
      "Relate experiments to the transport processes",
    ],
    explanation: [
      "Plants have two vascular tissues. Xylem consists of dead, hollow tubes (vessels and tracheids) that carry water and dissolved minerals upward from roots to leaves. Phloem consists of living sieve tubes and companion cells that carry food (sucrose and amino acids) both up and down the plant in a process called translocation.",
      "Water enters the root through root hairs by osmosis, moves across the root cortex into the xylem, then rises through the stem to the leaves. Transpiration — the evaporation of water from the leaves through stomata — creates a suction force (transpiration pull) that draws water up the xylem. Cohesion between water molecules and adhesion to xylem walls help the continuous column of water rise.",
      "Food made in the leaves (photosynthate) is loaded into phloem and transported to growing regions, roots, fruits and storage organs. Classic experiments: placing a white flower in coloured water shows the xylem pathway (petals turn colour); ringing (girdling) a stem stops food from reaching roots and causes swelling above the ring; a shoot in a potometer measures water uptake.",
    ],
    keyFacts: [
      {
        title: "Xylem",
        statement: "Dead hollow vessels carrying water and minerals upward.",
      },
      {
        title: "Phloem",
        statement:
          "Living sieve tubes carrying food (translocation) in both directions.",
      },
      {
        title: "Transpiration",
        statement:
          "Evaporation of water from leaves that pulls water up the xylem.",
      },
      {
        title: "Translocation",
        statement: "Transport of food through the phloem.",
      },
      {
        title: "Root hairs",
        statement:
          "Root extensions that absorb water and minerals by osmosis and active transport.",
      },
    ],
    workedExample: {
      problem:
        "A farmer notices a tree wilt on a windy day but it recovers overnight. Explain.",
      steps: [
        "Wind increases transpiration, so water is lost faster than it can be absorbed.",
        "When transpiration falls, water uptake balances loss and the plant becomes turgid again.",
      ],
      answer:
        "Wind speeds up transpiration beyond root absorption, causing temporary wilting; at night loss decreases and the plant recovers.",
    },
    commonMistakes: [
      "Saying xylem carries food — it carries water and minerals",
      "Thinking phloem carries water — it carries food (translocation)",
      "Believing transpiration only loses water — it also drives water uptake",
      "Confusing translocation with transpiration",
    ],
    realLifeLink:
      "Cut flowers last longer in water because transpiration continues; girdling demonstrates why farmers do not damage tree bark — phloem just under the bark carries food to the roots.",
  },
  principles: [
    {
      kind: "definition",
      title: "Transpiration",
      statement:
        "The loss of water vapour from the aerial parts of a plant, mainly through stomata.",
    },
    {
      kind: "definition",
      title: "Translocation",
      statement: "The transport of food materials through the phloem.",
    },
    {
      kind: "law",
      title: "Transpiration pull",
      statement:
        "Evaporation of water from leaves generates a suction force that pulls water up the xylem.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-plant-t-01",
      "foundation",
      "Which tissue carries water and dissolved minerals from roots to leaves?",
      mcq(["Phloem", "Xylem", "Epidermis", "Mesophyll"], 1),
      "Xylem",
      ["Xylem vessels carry water upward.", "Phloem carries food."],
    ),
    q1(
      "kcbio-a-plant-t-02",
      "foundation",
      "Transpiration is the loss of which substance from plants?",
      mcq(["Carbon dioxide", "Oxygen", "Water vapour", "Glucose"], 2),
      "Water vapour",
      [
        "Transpiration is evaporation of water from leaves.",
        "It occurs mainly through stomata.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-03",
      "foundation",
      "Food manufactured in the leaves is transported by the:",
      mcq(["Xylem", "Phloem", "Cuticle", "Guard cells"], 1),
      "Phloem",
      [
        "Phloem carries food in translocation.",
        "Sieve tubes and companion cells make up phloem.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-04",
      "foundation",
      "Water enters a plant mainly through the:",
      mcq(["Leaves", "Stem", "Root hairs", "Flowers"], 2),
      "Root hairs",
      [
        "Root hairs increase surface area for absorption.",
        "Water enters by osmosis.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-05",
      "foundation",
      "Translocation refers to the transport of:",
      mcq(
        [
          "Water up the xylem",
          "Food through the phloem",
          "Oxygen out of leaves",
          "Minerals into roots",
        ],
        1,
      ),
      "Food through the phloem",
      [
        "Translocation moves sucrose and amino acids in phloem.",
        "It can move both upward and downward.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-06",
      "standard",
      "Explain how transpiration helps to move water up a plant.",
      text([
        "evaporation of water from leaves creates a suction force that pulls the water column up the xylem",
        "transpiration pull draws water upward; cohesion between water molecules keeps the column continuous",
        "water loss from leaves generates suction pulling water up the xylem",
      ]),
      "Transpiration (evaporation of water from leaves) creates a suction force that pulls the continuous column of water up the xylem; cohesion between water molecules and adhesion to xylem walls help the column rise.",
      [
        "Identify the force — transpiration pull.",
        "Mention cohesion/adhesion.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-07",
      "standard",
      "A white flower is placed in water containing red dye. After some hours the petals turn red. What does this show?",
      mcq(
        [
          "Food is transported by the phloem",
          "Water and dissolved substances move up the xylem",
          "The flower respires through petals",
          "Stomata absorb coloured water",
        ],
        1,
      ),
      "Water and dissolved substances move up the xylem",
      [
        "The dye travels with water in the xylem.",
        "It demonstrates the xylem pathway.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-08",
      "standard",
      "What happens if a ring of bark (phloem) is removed from around a tree trunk?",
      mcq(
        [
          "Water cannot reach the leaves",
          "Food cannot reach the roots and the area above the ring swells",
          "The tree stops respiring",
          "The leaves turn yellow immediately",
        ],
        1,
      ),
      "Food cannot reach the roots and the area above the ring swells",
      [
        "Girdling removes phloem, blocking translocation downward.",
        "Food accumulates above the ring causing swelling.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-09",
      "standard",
      "Xylem vessels are described as dead tubes because:",
      mcq(
        [
          "They contain living protoplasm",
          "Their end walls break down leaving hollow tubes for water flow",
          "They carry food substances",
          "They are made of phloem cells",
        ],
        1,
      ),
      "Their end walls break down leaving hollow tubes for water flow",
      [
        "Mature xylem vessels lose their contents.",
        "The hollow lumen allows efficient water transport.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-10",
      "standard",
      "Which conditions would increase the rate of transpiration?",
      mcq(
        [
          "High humidity and still air",
          "Windy, dry and warm conditions",
          "Cool, damp and windless conditions",
          "Night-time and high humidity",
        ],
        1,
      ),
      "Windy, dry and warm conditions",
      [
        "Wind removes moist air, dryness increases the gradient, warmth speeds evaporation.",
        "All three factors increase transpiration.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-11",
      "standard",
      "Why do root hairs increase the efficiency of water absorption?",
      text([
        "they greatly increase the surface area of the root for absorbing water",
        "root hairs provide a large surface area for osmosis",
        "many root hairs increase contact with soil water",
      ]),
      "Root hairs are numerous thin extensions that greatly increase the root's surface area, allowing faster absorption of water and minerals by osmosis.",
      ["Link structure to function.", "Mention osmosis."],
    ),
    q1(
      "kcbio-a-plant-t-12",
      "advanced",
      "Distinguish between transpiration and translocation.",
      text([
        "transpiration is loss of water vapour from leaves; translocation is transport of food through phloem",
        "transpiration = water loss; translocation = food transport in phloem",
        "transpiration moves water vapour out; translocation moves sugars in phloem",
      ]),
      "Transpiration is the loss of water vapour from the aerial parts of the plant (mainly leaves), while translocation is the transport of food materials through the phloem.",
      [
        "Name the substance and tissue for each.",
        "Note direction: transpiration is outward, translocation can be both ways.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-13",
      "advanced",
      "Explain the role of cohesion and adhesion in the movement of water up the xylem.",
      text([
        "cohesion holds water molecules together forming a continuous column; adhesion sticks water to xylem walls preventing the column breaking",
        "cohesion between water molecules keeps the column continuous; adhesion to xylem walls supports it",
        "water molecules stick together (cohesion) and to the xylem walls (adhesion) so the column does not break under tension",
      ]),
      "Cohesion (attraction between water molecules) keeps the water column continuous, while adhesion (attraction between water and xylem walls) prevents the column from breaking under tension, allowing water to be pulled upward.",
      ["Define cohesion and adhesion.", "Link to the continuous water column."],
    ),
    q1(
      "kcbio-a-plant-t-14",
      "advanced",
      "A potted plant is sealed in a plastic bag and left in bright light for several hours. Water droplets form inside the bag. Explain.",
      text([
        "the droplets are water vapour lost by transpiration that condenses on the cooler bag",
        "transpired water vapour condenses on the bag walls",
        "water evaporates from leaves by transpiration and condenses on the bag",
      ]),
      "The droplets are water vapour released by transpiration; it condenses on the cooler plastic bag, demonstrating that the plant loses water through its leaves.",
      ["Identify transpiration as the source.", "Explain condensation."],
    ),
    bq({
      key: "kcbio-a-plant-t-15",
      difficulty: "advanced",
      prompt:
        "Describe the pathway of water from the soil to the leaf of a plant.",
      answer: text([
        "soil water enters root hairs by osmosis, crosses the root cortex into xylem, rises up the stem xylem to the leaf and moves into mesophyll cells",
        "root hair -> root cortex -> xylem -> stem -> leaf mesophyll",
        "water is absorbed by root hairs, travels through root and stem xylem to the leaves",
      ]),
      finalAnswer:
        "Water enters root hairs by osmosis, passes across the root cortex into the xylem, rises through the stem's xylem (pulled by transpiration), reaches the leaf veins and diffuses into the mesophyll cells.",
      steps: [
        [
          "Absorption at the root.",
          "Water enters root hairs by osmosis.",
          "M1",
        ],
        [
          "Movement through root and stem.",
          "Water crosses cortex into xylem and rises upward.",
          "M1",
        ],
        [
          "Delivery to leaf.",
          "Water reaches leaf veins and diffuses to mesophyll.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio-a-plant-t-16",
      "standard",
      "Which cells in the phloem help sieve tubes function?",
      mcq(["Guard cells", "Companion cells", "Root hairs", "Xylem vessels"], 1),
      "Companion cells",
      [
        "Companion cells provide energy and support to sieve tubes.",
        "They are living cells associated with sieve tubes.",
      ],
    ),
    q1(
      "kcbio-a-plant-t-17",
      "foundation",
      "Transpiration is greatest in which conditions?",
      mcq(
        [
          "Cold and humid",
          "Hot, dry and windy",
          "Still and cloudy",
          "Night-time",
        ],
        1,
      ),
      "Hot, dry and windy",
      [
        "Heat speeds evaporation; dryness steepens the gradient; wind removes moist air.",
        "These maximise water loss.",
      ],
    ),
  ],
});

const humanBreathing = makeConcept({
  slug: "gaseous-exchange-in-humans",
  title: "Gaseous exchange in humans",
  summary:
    "Describe the structure of the breathing system, the mechanism of breathing and the exchange of gases in the alveoli.",
  lesson: {
    objectives: [
      "Identify the parts of the breathing system",
      "Explain inspiration and expiration",
      "Describe gaseous exchange across the alveoli",
    ],
    explanation: [
      "The breathing system consists of the nose or mouth, trachea (windpipe), bronchi, bronchioles and lungs. The trachea is supported by C-shaped cartilage rings that keep it open. In the lungs, bronchi branch into smaller bronchioles ending in alveoli — tiny air sacs surrounded by capillaries.",
      "Breathing is driven by the diaphragm and intercostal muscles. During inspiration the diaphragm contracts and flattens while the external intercostal muscles contract, increasing thoracic volume; air rushes in down the pressure gradient. During expiration the diaphragm relaxes and domes upward while the intercostal muscles relax, decreasing thoracic volume; air is pushed out.",
      "Gaseous exchange happens in the alveoli by diffusion. Oxygen diffuses from the alveolar air (high concentration) into the blood in capillaries (low concentration), while carbon dioxide diffuses from the blood into the alveoli to be exhaled. Alveoli are adapted for this: thin walls (one cell thick), moist lining, huge surface area and a rich blood supply.",
    ],
    keyFacts: [
      {
        title: "Trachea",
        statement:
          "Windpipe supported by C-shaped cartilage rings to keep it open.",
      },
      {
        title: "Alveoli",
        statement:
          "Tiny air sacs where gaseous exchange occurs; thin-walled and richly supplied with blood.",
      },
      {
        title: "Inspiration",
        statement:
          "Diaphragm contracts and flattens; thoracic volume increases; air is drawn in.",
      },
      {
        title: "Expiration",
        statement:
          "Diaphragm relaxes and domes up; thoracic volume decreases; air is forced out.",
      },
      {
        title: "Gaseous exchange",
        statement:
          "Oxygen diffuses into blood; carbon dioxide diffuses into alveoli.",
      },
    ],
    workedExample: {
      problem:
        "During exercise a person breathes faster and deeper. Explain what happens to the diaphragm.",
      steps: [
        "More air is needed, so inspiration must be stronger.",
        "The diaphragm contracts more fully and flattens further to increase thoracic volume.",
      ],
      answer:
        "The diaphragm contracts more strongly and flattens, increasing thoracic volume so more air is drawn into the lungs.",
    },
    commonMistakes: [
      "Thinking lungs actively suck in air — muscles do the work",
      "Saying oxygen is actively transported — it diffuses",
      "Confusing inspiration and expiration muscle actions",
      "Forgetting that CO2 moves from blood into alveoli, not the reverse",
    ],
    realLifeLink:
      "Asthma narrows the bronchioles making breathing difficult; smokers damage alveoli, reducing the surface area for gas exchange and causing breathlessness.",
  },
  principles: [
    {
      kind: "law",
      title: "Diffusion in alveoli",
      statement:
        "Gases diffuse down their concentration gradients: oxygen into the blood, carbon dioxide into the alveoli.",
    },
    {
      kind: "definition",
      title: "Inspiration",
      statement:
        "Breathing in — diaphragm and intercostal muscles contract, increasing thoracic volume and drawing air in.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-breath-01",
      "foundation",
      "The tube that carries air from the throat to the lungs is the:",
      mcq(["Bronchus", "Trachea", "Alveolus", "Diaphragm"], 1),
      "Trachea",
      ["The trachea is the windpipe.", "It divides into two bronchi."],
    ),
    q1(
      "kcbio-a-breath-02",
      "foundation",
      "Gaseous exchange in humans takes place in the:",
      mcq(["Bronchi", "Trachea", "Alveoli", "Larynx"], 2),
      "Alveoli",
      [
        "Alveoli are tiny air sacs in the lungs.",
        "They are surrounded by capillaries.",
      ],
    ),
    q1(
      "kcbio-a-breath-03",
      "foundation",
      "The rings that keep the trachea open are made of:",
      mcq(["Bone", "Cartilage", "Muscle", "Chitin"], 1),
      "Cartilage",
      [
        "C-shaped cartilage rings support the trachea.",
        "They prevent the airway collapsing.",
      ],
    ),
    q1(
      "kcbio-a-breath-04",
      "foundation",
      "During inspiration the diaphragm:",
      mcq(
        [
          "Relaxes and domes upward",
          "Contracts and flattens",
          "Stays unchanged",
          "Expands into a ball",
        ],
        1,
      ),
      "Contracts and flattens",
      [
        "A flattening diaphragm increases thoracic volume.",
        "This draws air into the lungs.",
      ],
    ),
    q1(
      "kcbio-a-breath-05",
      "foundation",
      "Which gas moves from the alveoli into the blood during gaseous exchange?",
      mcq(["Carbon dioxide", "Oxygen", "Nitrogen", "Water vapour"], 1),
      "Oxygen",
      [
        "Oxygen diffuses down its gradient into the blood.",
        "CO2 diffuses the opposite way.",
      ],
    ),
    q1(
      "kcbio-a-breath-06",
      "standard",
      "Explain how air enters the lungs during inspiration.",
      text([
        "diaphragm and intercostal muscles contract, thoracic volume increases, pressure drops and air is drawn in",
        "muscle contraction increases chest volume lowering pressure so air flows in",
        "thoracic volume increases, pressure decreases and air is sucked in",
      ]),
      "The diaphragm and external intercostal muscles contract, increasing thoracic volume; the pressure inside falls below atmospheric pressure, so air is drawn into the lungs.",
      ["Name the muscles.", "Link volume change to pressure change."],
    ),
    q1(
      "kcbio-a-breath-07",
      "standard",
      "What happens to the diaphragm and thoracic volume during expiration?",
      mcq(
        [
          "Diaphragm contracts; volume increases",
          "Diaphragm relaxes and domes up; volume decreases",
          "Diaphragm contracts; volume decreases",
          "Diaphragm relaxes; volume increases",
        ],
        1,
      ),
      "Diaphragm relaxes and domes up; volume decreases",
      [
        "Relaxation of breathing muscles reduces thoracic volume.",
        "Air is pushed out by the elastic lungs.",
      ],
    ),
    q1(
      "kcbio-a-breath-08",
      "standard",
      "Why are alveoli well adapted for gaseous exchange? Give two reasons.",
      text([
        "thin walls (one cell thick) for short diffusion distance and huge surface area with rich blood supply",
        "thin walls allow rapid diffusion; many alveoli give a large surface area",
        "large surface area and thin walls make diffusion fast",
      ]),
      "Alveoli have extremely thin walls (one cell thick) giving a short diffusion distance, a huge total surface area, and a rich capillary blood supply — all speeding up gas exchange.",
      ["Mention wall thickness.", "Mention surface area or blood supply."],
    ),
    q1(
      "kcbio-a-breath-09",
      "standard",
      "Which direction does carbon dioxide move during gaseous exchange in the lungs?",
      mcq(
        [
          "From blood into alveoli",
          "From alveoli into blood",
          "From blood into bronchi",
          "From alveoli into trachea",
        ],
        0,
      ),
      "From blood into alveoli",
      [
        "CO2 is at higher concentration in blood than in alveolar air.",
        "It diffuses down the gradient into alveoli to be exhaled.",
      ],
    ),
    q1(
      "kcbio-a-breath-10",
      "standard",
      "The trachea is lined with mucus and cilia. What is their role?",
      text([
        "mucus traps dust and germs; cilia sweep them upward to be swallowed or coughed out",
        "they trap particles and move them away from the lungs",
        "mucus catches debris; cilia waft it upward",
      ]),
      "Mucus traps dust, germs and other particles; the cilia beat to sweep the mucus and trapped particles upward so they can be swallowed or coughed out, keeping the lungs clean.",
      ["Explain mucus.", "Explain cilia."],
    ),
    q1(
      "kcbio-a-breath-11",
      "standard",
      "Why does gaseous exchange occur by diffusion rather than active transport?",
      mcq(
        [
          "Diffusion is faster than active transport",
          "Gases move down their concentration gradients without needing energy",
          "The alveoli cannot respire",
          "Active transport cannot cross cell membranes",
        ],
        1,
      ),
      "Gases move down their concentration gradients without needing energy",
      [
        "O2 and CO2 diffuse passively.",
        "No energy is needed — gradients drive exchange.",
      ],
    ),
    q1(
      "kcbio-a-breath-12",
      "advanced",
      "A person who smokes develops emphysema — the alveoli walls break down. Explain why this causes breathlessness.",
      text([
        "fewer intact alveoli means less surface area for gaseous exchange so less oxygen reaches the blood",
        "damaged alveoli reduce surface area and gas exchange efficiency",
        "broken alveoli walls reduce the area available for oxygen diffusion",
      ]),
      "Emphysema destroys alveolar walls, reducing the total surface area for gaseous exchange; less oxygen can diffuse into the blood per breath, so the person breathes faster and feels breathless.",
      [
        "Link structural damage to reduced surface area.",
        "Link to oxygen uptake.",
      ],
    ),
    q1(
      "kcbio-a-breath-13",
      "advanced",
      "Explain why athletes train at high altitude may initially breathe faster.",
      text([
        "air at altitude has less oxygen so the body increases breathing rate to get enough oxygen",
        "lower oxygen concentration triggers faster breathing to compensate",
        "reduced oxygen at altitude means faster, deeper breathing is needed",
      ]),
      "At high altitude the air contains less oxygen, so the concentration gradient for oxygen is smaller; the body compensates by breathing faster and deeper to take in enough oxygen.",
      [
        "Identify the cause — low oxygen.",
        "Explain the compensatory response.",
      ],
    ),
    bq({
      key: "kcbio-a-breath-14",
      difficulty: "standard",
      prompt:
        "Describe what happens to the rib cage, diaphragm and air pressure in the lungs during inspiration.",
      answer: text([
        "ribs move up and out, diaphragm contracts and flattens, thoracic volume increases and air pressure drops drawing air in",
        "external intercostal muscles contract lifting ribs; diaphragm flattens; volume up, pressure down, air in",
        "thoracic cavity expands, pressure falls and air enters",
      ]),
      finalAnswer:
        "The external intercostal muscles contract lifting the ribs up and out, and the diaphragm contracts and flattens; thoracic volume increases, the pressure inside drops below atmospheric pressure, and air is drawn into the lungs.",
      steps: [
        [
          "Describe rib and diaphragm action.",
          "Intercostals contract, ribs up/out; diaphragm contracts and flattens.",
          "M1",
        ],
        [
          "Relate volume to pressure and airflow.",
          "Volume up, pressure down, air flows in.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio-a-breath-15",
      "standard",
      "Which sequence correctly orders the air passages from outside to the alveoli?",
      mcq(
        [
          "Nose, bronchioles, bronchi, alveoli",
          "Nose, trachea, bronchi, bronchioles, alveoli",
          "Trachea, nose, bronchi, alveoli, bronchioles",
          "Alveoli, bronchioles, bronchi, trachea, nose",
        ],
        1,
      ),
      "Nose, trachea, bronchi, bronchioles, alveoli",
      [
        "Air enters the nose, passes the trachea, splits into bronchi, then bronchioles ending in alveoli.",
        "Each passage narrows progressively.",
      ],
    ),
    q1(
      "kcbio-a-breath-16",
      "advanced",
      "Explain why the alveolar walls are moist.",
      text([
        "moisture helps gases dissolve so they can diffuse across the alveolar wall into the blood",
        "a moist lining allows oxygen and carbon dioxide to dissolve and diffuse readily",
        "water film on alveoli lets gases dissolve for diffusion",
      ]),
      "The moist lining allows oxygen and carbon dioxide to dissolve in the fluid film so they can diffuse quickly across the thin alveolar walls into and out of the blood.",
      ["Gases must dissolve to diffuse.", "Dry walls would slow exchange."],
    ),
    q1(
      "kcbio-a-breath-17",
      "foundation",
      "The two bronchi lead into which organs?",
      mcq(["The heart", "The lungs", "The liver", "The trachea"], 1),
      "The lungs",
      [
        "The trachea divides into two bronchi.",
        "Each bronchus enters one lung.",
      ],
    ),
  ],
});

const plantGaseousExchange = makeConcept({
  slug: "gaseous-exchange-in-plants",
  title: "Gaseous exchange in plants",
  summary:
    "Explain how plants exchange gases through stomata and lenticels, describe the role of guard cells and relate gas exchange to photosynthesis and respiration.",
  lesson: {
    objectives: [
      "Describe the structure and function of stomata and guard cells",
      "Explain how gases enter and leave plant tissues",
      "Distinguish gaseous exchange from transpiration",
      "State factors that affect stomatal opening",
    ],
    explanation: [
      "Plants exchange gases mainly through tiny pores called stomata, mostly on the lower epidermis of leaves. Each stoma is bordered by two specialised guard cells. When guard cells take in water they become turgid and curve apart, opening the stoma; when they lose water they become flaccid and the stoma closes.",
      "When stomata are open, carbon dioxide diffuses in for photosynthesis and oxygen produced by photosynthesis diffuses out. Oxygen needed for respiration also enters, and carbon dioxide produced by respiration leaves. At night, when photosynthesis stops, stomata usually close to conserve water, though some gas exchange still occurs through lenticels — small pores in the bark of woody stems.",
      "Stomatal opening is affected by light (open in light, close in dark), water availability, carbon dioxide concentration and temperature. The same stomata that let CO2 in also let water vapour out — which is why transpiration and photosynthesis are linked: opening stomata for CO2 inevitably loses water.",
    ],
    keyFacts: [
      {
        title: "Stoma",
        statement:
          "A pore in the leaf epidermis for gas exchange, bordered by guard cells.",
      },
      {
        title: "Guard cells",
        statement:
          "Control stomatal opening by changing turgor — turgid opens, flaccid closes.",
      },
      {
        title: "Lenticels",
        statement:
          "Pores in woody stems that allow gas exchange in addition to stomata.",
      },
      {
        title: "Trade-off",
        statement:
          "Open stomata admit CO2 for photosynthesis but lose water by transpiration.",
      },
    ],
    workedExample: {
      problem:
        "A leaf's stomata are closed at midday on a hot dry day. Predict the effect on photosynthesis.",
      steps: [
        "Closed stomata block carbon dioxide entry.",
        "Without CO2, photosynthesis slows even though light and water are available.",
      ],
      answer:
        "Photosynthesis will slow or stop because carbon dioxide cannot enter through the closed stomata.",
    },
    commonMistakes: [
      "Thinking plants breathe only through roots — most gas exchange is via stomata and lenticels",
      "Believing stomata only release oxygen — CO2 enters through them too",
      "Confusing stomatal opening (gas exchange) with transpiration (water loss) — they share the same pores",
      "Thinking guard cells are photosynthetic — they mainly regulate the pore",
    ],
    realLifeLink:
      "Cacti have few, sunken stomata that open at night to reduce water loss; farmers know wilting reduces gas exchange and photosynthesis.",
  },
  principles: [
    {
      kind: "law",
      title: "Gas exchange by diffusion",
      statement:
        "Gases move into and out of plant tissues by diffusion through stomata and lenticels down their concentration gradients.",
    },
    {
      kind: "property",
      title: "Guard cell mechanism",
      statement:
        "Turgid guard cells bow apart and open the stoma; flaccid guard cells close it.",
    },
  ],
  questions: [
    q1(
      "kcbio-a-pg-01",
      "foundation",
      "The pores through which most gas exchange occurs in leaves are called:",
      mcq(["Lenticels", "Stomata", "Hydathodes", "Spiracles"], 1),
      "Stomata",
      [
        "Stomata are pores mainly on the lower leaf epidermis.",
        "Lenticels are in woody stems.",
      ],
    ),
    q1(
      "kcbio-a-pg-02",
      "foundation",
      "Each stoma is bordered by two:",
      mcq(
        ["Epidermal cells", "Guard cells", "Mesophyll cells", "Xylem vessels"],
        1,
      ),
      "Guard cells",
      ["Guard cells flank each stoma.", "They control its opening."],
    ),
    q1(
      "kcbio-a-pg-03",
      "foundation",
      "When guard cells are turgid, the stoma is:",
      mcq(["Closed", "Open", "Half open only", "Sealed"], 1),
      "Open",
      [
        "Turgid guard cells bow apart, opening the pore.",
        "Flaccid cells close it.",
      ],
    ),
    q1(
      "kcbio-a-pg-04",
      "foundation",
      "Which gas enters a leaf through open stomata for photosynthesis?",
      mcq(["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 1),
      "Carbon dioxide",
      [
        "CO2 is the raw material for photosynthesis.",
        "It diffuses in down its gradient.",
      ],
    ),
    q1(
      "kcbio-a-pg-05",
      "foundation",
      "Gaseous exchange in woody stems occurs through:",
      mcq(["Stomata", "Lenticels", "Root hairs", "Spiracles"], 1),
      "Lenticels",
      ["Lenticels are pores in bark.", "They allow gas exchange in stems."],
    ),
    q1(
      "kcbio-a-pg-06",
      "standard",
      "Explain how guard cells open and close a stoma.",
      text([
        "when guard cells take in water they become turgid and bow apart opening the stoma; when they lose water they become flaccid and close it",
        "turgid guard cells open the stoma; flaccid guard cells close it",
        "water enters guard cells making them turgid and open; water loss makes them flaccid and close",
      ]),
      "When guard cells absorb water and become turgid they bow apart, opening the stoma; when they lose water and become flaccid they collapse together, closing the stoma.",
      ["Describe the turgid state.", "Describe the flaccid state."],
    ),
    q1(
      "kcbio-a-pg-07",
      "standard",
      "Why do stomata usually close at night?",
      mcq(
        [
          "There is no light for photosynthesis so CO2 is not needed",
          "To reduce water loss by transpiration when photosynthesis is not occurring",
          "Guard cells cannot function at night",
          "Oxygen is not produced at night",
        ],
        1,
      ),
      "To reduce water loss by transpiration when photosynthesis is not occurring",
      [
        "Without photosynthesis there is no need for CO2.",
        "Closing stomata conserves water.",
      ],
    ),
    q1(
      "kcbio-a-pg-08",
      "standard",
      "Name two gases that pass through stomata and state their directions.",
      text([
        "carbon dioxide enters for photosynthesis and oxygen leaves; oxygen enters for respiration and carbon dioxide leaves",
        "CO2 in and O2 out for photosynthesis; O2 in and CO2 out for respiration",
        "carbon dioxide diffuses in, oxygen diffuses out",
      ]),
      "Carbon dioxide diffuses into the leaf for photosynthesis while oxygen diffuses out; for respiration, oxygen diffuses in and carbon dioxide diffuses out.",
      [
        "Give both gases and directions.",
        "Cover photosynthesis and respiration.",
      ],
    ),
    q1(
      "kcbio-a-pg-09",
      "standard",
      "Which factors cause stomata to open during the day?",
      mcq(
        [
          "Darkness and low temperature",
          "Light, adequate water and low CO2",
          "High CO2 and dryness",
          "Wind and high temperature only",
        ],
        1,
      ),
      "Light, adequate water and low CO2",
      [
        "Light triggers opening; water keeps guard cells turgid; low CO2 stimulates opening.",
        "These favour photosynthesis.",
      ],
    ),
    q1(
      "kcbio-a-pg-10",
      "standard",
      "Why is there a 'trade-off' for a plant at the stoma?",
      text([
        "opening stomata lets CO2 in for photosynthesis but also lets water vapour out by transpiration",
        "open stomata admit CO2 but lose water — the plant must balance the two",
        "gas exchange and water loss both occur through the same pores",
      ]),
      "The same stomatal pore that admits carbon dioxide for photosynthesis also allows water vapour to escape by transpiration, so the plant must balance CO2 uptake against water loss.",
      ["Name both processes.", "Explain the conflict."],
    ),
    q1(
      "kcbio-a-pg-11",
      "standard",
      "A plant in a dark cupboard shows no starch in its leaves even though water and CO2 are available. Explain.",
      text([
        "without light there is no energy for photosynthesis so no starch is made regardless of CO2",
        "darkness stops photosynthesis so no glucose or starch forms",
        "light is essential; without it photosynthesis stops and no starch is produced",
      ]),
      "Although CO2 and water are available, photosynthesis needs light energy; in darkness no glucose (and hence no starch) is produced.",
      ["Recall the requirements of photosynthesis.", "Light is essential."],
    ),
    q1(
      "kcbio-a-pg-12",
      "advanced",
      "Explain why plants cannot simply keep all stomata open all the time.",
      text([
        "open stomata lose water by transpiration faster than roots can absorb it, so the plant would wilt and die",
        "constant opening causes excessive water loss leading to wilting",
        "keeping stomata open would transpire water faster than it can be replaced",
      ]),
      "Keeping stomata open continuously would cause water to be lost by transpiration faster than the roots can absorb it, leading to wilting and possibly death — so plants regulate stomatal opening.",
      ["Link stomatal opening to water loss.", "Connect to wilting."],
    ),
    q1(
      "kcbio-a-pg-13",
      "advanced",
      "A potted plant is placed in a sealed container with soda lime (which absorbs CO2) in bright light. Predict the effect on the plant and explain.",
      text([
        "photosynthesis stops because CO2 is removed, so the plant cannot make food even in light",
        "no starch will form because CO2 is unavailable for photosynthesis",
        "growth stops as photosynthesis needs CO2 which has been absorbed",
      ]),
      "Soda lime removes carbon dioxide from the container; without CO2, photosynthesis cannot occur even in bright light, so the plant cannot produce food and will eventually weaken.",
      ["Identify CO2 removal.", "Link to photosynthesis requirement."],
    ),
    q1(
      "kcbio-a-pg-14",
      "advanced",
      "Compare gas exchange in a leaf with gas exchange in the human lung.",
      text([
        "both use diffusion down concentration gradients; leaves use stomata while lungs use alveoli",
        "both rely on diffusion; plant uses stomata/lenticels, human uses alveoli",
        "diffusion occurs in both, but through different structures — stomata vs alveoli",
      ]),
      "Both rely on diffusion down concentration gradients: plants exchange gases through stomata (and lenticels) while humans exchange gases across the thin walls of alveoli; the principle of passive diffusion is the same.",
      [
        "State the common mechanism — diffusion.",
        "Name the structures in each.",
      ],
    ),
    bq({
      key: "kcbio-a-pg-15",
      difficulty: "standard",
      prompt:
        "Explain the relationship between photosynthesis, respiration and gas exchange in a green leaf during the day.",
      answer: text([
        "during the day photosynthesis uses CO2 and releases O2 while respiration uses O2 and releases CO2; net gas exchange depends on which is faster",
        "photosynthesis absorbs CO2 and releases O2; respiration does the opposite; stomata serve both",
        "gas exchange through stomata supports both photosynthesis and respiration simultaneously",
      ]),
      finalAnswer:
        "During the day a leaf photosynthesises (taking in CO2, releasing O2) and respires (taking in O2, releasing CO2) at the same time through the stomata; the net gas exchange depends on which process is faster — usually photosynthesis dominates in bright light.",
      steps: [
        [
          "State the gas exchanges of both processes.",
          "Photosynthesis: CO2 in, O2 out. Respiration: O2 in, CO2 out.",
          "M1",
        ],
        [
          "Explain net exchange.",
          "Both occur through stomata; net depends on rates.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio-a-pg-16",
      "foundation",
      "Stomata are most numerous on which leaf surface?",
      mcq(
        ["Upper epidermis", "Lower epidermis", "Both equally", "The veins"],
        1,
      ),
      "Lower epidermis",
      [
        "Most stomata open on the lower (shaded) surface.",
        "This reduces water loss in sunlight.",
      ],
    ),
    q1(
      "kcbio-a-pg-17",
      "standard",
      "What happens to the rate of photosynthesis if stomata close during bright light?",
      mcq(
        [
          "It increases because water is saved",
          "It decreases because carbon dioxide cannot enter",
          "It stays the same because light is unchanged",
          "It stops because oxygen cannot leave",
        ],
        1,
      ),
      "It decreases because carbon dioxide cannot enter",
      ["CO2 is needed for photosynthesis.", "Closed stomata block its entry."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand exports                                                       */
/* ------------------------------------------------------------------ */

export const kcseBioF1ExpandA: StrandSeed[] = [
  {
    slug: "classification-and-microscopy",
    title: "Classification and Microscopy",
    subStrands: [
      {
        slug: "kingdoms-of-life",
        title: "Kingdoms of life",
        description:
          "The features of the five kingdoms and how organisms are identified with hierarchical classification and dichotomous keys.",
        concepts: [kingdomsDetail, classificationKeys],
      },
      {
        slug: "microscopy",
        title: "Microscopy",
        description:
          "The parts of a light microscope, calculating magnification and preparing specimens.",
        concepts: [lightMicroscope],
      },
    ],
  },
  {
    slug: "plant-nutrition",
    title: "Plant Nutrition",
    subStrands: [
      {
        slug: "photosynthesis",
        title: "Photosynthesis",
        description:
          "Factors affecting the rate of photosynthesis, experiments that demonstrate it, leaf structure and mineral nutrition.",
        concepts: [photosynthesisFactors, leafStructure],
      },
      {
        slug: "plant-transport-and-gas-exchange",
        title: "Transport and gas exchange in plants",
        description:
          "Xylem and phloem, transpiration, translocation, stomata and gas exchange in leaves and stems.",
        concepts: [plantTransport, plantGaseousExchange],
      },
    ],
  },
  {
    slug: "gaseous-exchange-in-humans",
    title: "Gaseous Exchange in Humans",
    subStrands: [
      {
        slug: "the-breathing-system",
        title: "The breathing system",
        description:
          "Parts of the breathing system, the mechanism of breathing and gaseous exchange in the alveoli.",
        concepts: [humanBreathing],
      },
    ],
  },
];
