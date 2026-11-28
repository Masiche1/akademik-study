import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseBiologyF1Extras } from "./form1_extra.ts";
import { kcseBioF1ExpandA } from "./form1_expand_a.ts";
import { kcseBioF1ExpandB } from "./form1_expand_b.ts";

const livingThings = makeConcept({
  slug: "characteristics-of-living-things",
  title: "Characteristics of living things",
  summary:
    "Identify the seven characteristics that distinguish living things from non-living things and apply them to unfamiliar organisms.",
  lesson: {
    objectives: [
      "State the seven characteristics of living things",
      "Distinguish between living, dead and non-living things",
      "Classify unfamiliar objects as living or non-living using the characteristics",
    ],
    explanation: [
      "Biology is the study of life. All living things, from the smallest bacterium to the largest whale, share a set of basic characteristics that non-living things lack. These are often remembered by the mnemonic MRS GREN: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion and Nutrition.",
      "Movement means change in position of the whole organism or part of it. Respiration is the release of energy from food. Sensitivity is the ability to detect and respond to changes in the environment. Growth is a permanent increase in size. Reproduction is producing offspring. Excretion is removing metabolic wastes such as urea and carbon dioxide. Nutrition is taking in food for growth, repair and energy.",
      "A dead organism once showed all these characteristics but no longer does. A non-living thing, such as a stone or a bicycle, has never shown them. When classifying something unfamiliar, check whether it shows the characteristics over its lifetime rather than at a single instant.",
    ],
    keyFacts: [
      {
        title: "MRS GREN",
        statement:
          "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition — the seven characteristics of living things.",
      },
      {
        title: "Living vs dead",
        statement:
          "A dead organism was once living; a non-living thing never was.",
      },
      {
        title: "Sensitivity",
        statement:
          "The ability to detect changes in the environment and respond to them, e.g. a plant bending towards light.",
      },
    ],
    workedExample: {
      problem:
        "A student finds a seed in the soil. Is it a living thing? Explain.",
      steps: [
        "The seed does not move, respire visibly or respond quickly, so at first glance it seems non-living.",
        "However, under suitable conditions the seed will germinate: it grows, respires, takes in nutrients and eventually reproduces.",
        "Because it can carry out all the life processes, the seed is a living thing.",
      ],
      answer:
        "The seed is a living thing because it can grow, respire, take in nutrition and reproduce.",
    },
    commonMistakes: [
      "Thinking movement means only locomotion — plants move their leaves and roots too",
      "Classifying a seed or spore as non-living because it is inactive",
      "Confusing respiration with breathing — respiration happens in every cell",
    ],
    realLifeLink:
      "Farmers test whether stored seeds are still alive by soaking them: living seeds absorb water and swell, while dead seeds do not.",
  },
  principles: [
    {
      kind: "definition",
      title: "Living thing",
      statement:
        "An organism that carries out all the life processes: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-living-1",
      difficulty: "foundation",
      prompt:
        "Which of the following is NOT a characteristic of living things?",
      answer: {
        type: "mcq",
        options: ["Movement", "Reproduction", "Inertia", "Sensitivity"],
        correctIndex: 2,
      },
      finalAnswer: "Inertia",
      steps: [
        s(
          "MRS GREN lists Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion and Nutrition.",
          "Inertia is a property of matter, not a life process.",
          "A1",
        ),
      ],
      notes: ["Inertia belongs to physics, not biology."],
    }),
    vq({
      key: "kcse-f1-bio-living-2",
      difficulty: "standard",
      prompt:
        "A hen sits on eggs for three weeks. Which characteristic of living things is she showing?",
      answer: {
        type: "mcq",
        options: ["Growth", "Reproduction", "Nutrition", "Sensitivity"],
        correctIndex: 1,
      },
      finalAnswer: "Reproduction",
      steps: [
        s(
          "The hen is producing new offspring from the eggs.",
          "Producing offspring is reproduction.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-living-3",
      difficulty: "standard",
      prompt:
        "A potted plant is placed near a window. After a week its leaves lean towards the light. Explain this observation using one characteristic of living things.",
      answer: {
        type: "text",
        accepted: [
          "sensitivity",
          "the plant detects light and responds by bending towards it",
          "sensitivity — the ability to respond to changes in the environment",
        ],
      },
      finalAnswer:
        "Sensitivity — the plant detects the light (a change in its environment) and responds by growing towards it.",
      steps: [
        s(
          "The leaves changed direction after the light position changed.",
          "Detecting a change and responding is sensitivity.",
          "B1",
        ),
        s(
          "The plant is not being moved by an external force; it responds on its own.",
          "This distinguishes sensitivity from passive movement.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-living-4",
      difficulty: "advanced",
      prompt:
        "State two differences between a living thing and a dead organism of the same species.",
      answer: {
        type: "text",
        accepted: [
          "a dead organism no longer carries out life processes",
          "living things respire, grow, respond and reproduce; dead ones do not",
          "a dead organism once lived but has stopped all life processes",
        ],
      },
      finalAnswer:
        "A living thing carries out all life processes (respiration, growth, sensitivity, reproduction); a dead organism once did but has stopped, so it no longer grows, respires or responds.",
      steps: [
        s(
          "Both were once living, so structure alone cannot separate them.",
          "The difference is in activity, not appearance.",
          "B1",
        ),
        s(
          "A living thing respires, grows, responds to stimuli and can reproduce; a dead one cannot.",
          "Life processes define the living state.",
          "B1",
        ),
      ],
    }),
  ],
});

const branchesOfBiology = makeConcept({
  slug: "branches-of-biology",
  title: "Branches of Biology",
  summary:
    "Name the main branches of Biology and match each branch to the organisms or processes it studies.",
  lesson: {
    objectives: [
      "Define Biology and state its main branches",
      "Identify what each branch of Biology studies",
      "Match a biological study to its correct branch",
    ],
    explanation: [
      "Biology is the scientific study of living things and life processes. Because life is vast, Biology is divided into branches, each focusing on a particular group of organisms or a particular life process.",
      "Zoology studies animals, Botany studies plants, and Microbiology studies microscopic organisms such as bacteria, viruses and fungi. Ecology studies interactions between organisms and their environment. Genetics studies heredity and variation. Anatomy studies the structure of organisms, while Physiology studies how their parts function.",
      "Other important branches include Cytology (cells), Entomology (insects), Ornithology (birds), Herpetology (reptiles and amphibians), Ichthyology (fish) and Parasitology (parasites). When a question asks which branch studies a topic, first identify whether it concerns an organism group or a life process.",
    ],
    keyFacts: [
      {
        title: "Zoology",
        statement: "The branch of Biology that studies animals.",
      },
      {
        title: "Botany",
        statement: "The branch of Biology that studies plants.",
      },
      {
        title: "Microbiology",
        statement:
          "The branch that studies microscopic organisms: bacteria, viruses, fungi and protozoa.",
      },
      {
        title: "Ecology",
        statement:
          "The branch that studies interactions between organisms and their environment.",
      },
      {
        title: "Genetics",
        statement: "The branch that studies heredity and variation.",
      },
    ],
    workedExample: {
      problem:
        "A scientist studies how bacteria cause disease. Which branch of Biology is this?",
      steps: [
        "Bacteria are microscopic organisms.",
        "The study of microscopic organisms is Microbiology.",
      ],
      answer: "Microbiology.",
    },
    commonMistakes: [
      "Confusing Zoology (animals) with Botany (plants)",
      "Thinking Ecology studies only habitats — it studies all interactions with the environment",
      "Mixing up Genetics (heredity) with Cytology (cells)",
    ],
    realLifeLink:
      "Medical laboratories employ microbiologists to identify disease-causing microbes, while ecologists advise on conserving forests and wetlands.",
  },
  principles: [
    {
      kind: "definition",
      title: "Biology",
      statement: "The scientific study of living things and life processes.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-branches-1",
      difficulty: "foundation",
      prompt: "Which branch of Biology studies plants?",
      answer: {
        type: "mcq",
        options: ["Zoology", "Botany", "Microbiology", "Ecology"],
        correctIndex: 1,
      },
      finalAnswer: "Botany",
      steps: [
        s(
          "Botany is the study of plants; Zoology is the study of animals.",
          "Match the branch to the group of organisms it studies.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-branches-2",
      difficulty: "standard",
      prompt:
        "A researcher studies how rainfall and soil type affect the plants and animals of a grassland. Which two branches of Biology is she using?",
      answer: {
        type: "text",
        accepted: [
          "ecology and botany",
          "ecology and zoology",
          "ecology",
          "botany and zoology",
        ],
      },
      finalAnswer:
        "Ecology (interactions with the environment) together with Botany and Zoology (the plants and animals studied).",
      steps: [
        s(
          "Rainfall, soil and the grassland environment are ecological factors.",
          "Studying interactions with the environment is Ecology.",
          "B1",
        ),
        s(
          "The plants and animals themselves fall under Botany and Zoology.",
          "Organism groups have their own branches.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-branches-3",
      difficulty: "standard",
      prompt:
        "Match each branch to what it studies: (i) Genetics, (ii) Microbiology, (iii) Entomology.",
      answer: {
        type: "mcq",
        options: [
          "(i) cells (ii) heredity (iii) birds",
          "(i) heredity (ii) microscopic organisms (iii) insects",
          "(i) heredity (ii) diseases only (iii) fish",
          "(i) environment (ii) microscopic organisms (iii) insects",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "(i) Genetics — heredity; (ii) Microbiology — microscopic organisms; (iii) Entomology — insects.",
      steps: [
        s(
          "Genetics studies heredity and variation between parents and offspring.",
          "Heredity is the key word for Genetics.",
          "A1",
        ),
        s(
          "Microbiology covers bacteria, viruses and other microscopic organisms; Entomology is the study of insects.",
          "Match each branch to its definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-branches-4",
      difficulty: "advanced",
      prompt:
        "A biologist compares the wings of a bat and a bird to explain how flight evolved. Which branches of Biology are most relevant? Give two.",
      answer: {
        type: "text",
        accepted: [
          "zoology and evolution",
          "zoology, genetics and evolution",
          "zoology and genetics",
        ],
      },
      finalAnswer:
        "Zoology (studying the animals) and Evolution/Genetics (explaining how the wings developed through heredity and natural selection).",
      steps: [
        s(
          "Bats and birds are animals, so Zoology is involved.",
          "Identify the organism group first.",
          "B1",
        ),
        s(
          "Explaining how flight evolved involves heredity, variation and evolution.",
          "Evolutionary questions also draw on Genetics.",
          "B1",
        ),
      ],
    }),
  ],
});

const classificationIntro = makeConcept({
  slug: "classification-of-living-things",
  title: "Classification of living things",
  summary:
    "Explain why organisms are classified and describe the five-kingdom system of classification.",
  lesson: {
    objectives: [
      "Explain the need for classifying living things",
      "Name the five kingdoms and their main features",
      "Classify an organism into the correct kingdom",
    ],
    explanation: [
      "There are millions of different species of living things. Classification is the orderly arrangement of organisms into groups based on their similarities and differences. It makes the study of living things easier: once you know an organism's group, you can predict many of its characteristics.",
      "The modern five-kingdom system groups organisms into Monera (bacteria — prokaryotic, unicellular), Protoctista (unicellular eukaryotes such as amoeba and algae), Fungi (e.g. mushrooms, moulds, yeasts — feed by absorption), Plantae (multicellular photosynthetic plants) and Animalia (multicellular animals that feed by ingestion).",
      "Viruses are not included in any kingdom because they are not considered fully living: they can only reproduce inside a living host cell. When classifying, first ask whether the organism is a virus, then whether it is prokaryotic or eukaryotic, unicellular or multicellular, and how it obtains nutrition.",
    ],
    keyFacts: [
      {
        title: "Classification",
        statement:
          "The orderly grouping of organisms according to similarities and differences.",
      },
      {
        title: "Five kingdoms",
        statement: "Monera, Protoctista, Fungi, Plantae, Animalia.",
      },
      {
        title: "Viruses",
        statement:
          "Not placed in any kingdom because they are not fully living — they reproduce only inside host cells.",
      },
    ],
    workedExample: {
      problem: "To which kingdom does a mushroom belong?",
      steps: [
        "A mushroom is multicellular and cannot photosynthesise.",
        "It obtains nutrients by absorbing them through its body surface.",
        "Absorptive feeders that are multicellular eukaryotes belong to Fungi.",
      ],
      answer: "Fungi.",
    },
    commonMistakes: [
      "Putting viruses in Monera — viruses are acellular and not fully living",
      "Classifying algae with plants — unicellular algae belong to Protoctista",
      "Forgetting that fungi feed by absorption, not ingestion",
    ],
    realLifeLink:
      "Classification helps doctors identify disease-causing organisms and helps farmers choose the right pesticides for crop pests.",
  },
  principles: [
    {
      kind: "definition",
      title: "Classification",
      statement:
        "The orderly arrangement of organisms into groups according to their similarities and differences.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-classify-1",
      difficulty: "foundation",
      prompt:
        "Which is the correct order of classification from the largest to the smallest group?",
      answer: {
        type: "mcq",
        options: [
          "Species, genus, family, order, class, phylum, kingdom",
          "Kingdom, phylum, class, order, family, genus, species",
          "Kingdom, species, genus, family, order, class, phylum",
          "Phylum, kingdom, class, order, family, genus, species",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "Kingdom → phylum → class → order → family → genus → species.",
      steps: [
        s(
          "The hierarchy starts at kingdom (largest) and ends at species (smallest).",
          "Remember the sequence KPCOFGS.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-classify-2",
      difficulty: "standard",
      prompt:
        "An organism is unicellular, eukaryotic and feeds by ingestion. To which kingdom does it most likely belong?",
      answer: {
        type: "mcq",
        options: ["Monera", "Protoctista", "Fungi", "Animalia"],
        correctIndex: 1,
      },
      finalAnswer: "Protoctista",
      steps: [
        s(
          "Unicellular eukaryotes that are not bacteria belong to Protoctista.",
          "Protoctista includes unicellular eukaryotes such as amoeba.",
          "A1",
        ),
        s(
          "Monera are prokaryotic; Fungi and Animalia are mostly multicellular.",
          "Eliminate kingdoms that do not match the features.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-classify-3",
      difficulty: "standard",
      prompt:
        "Give two reasons why viruses are not placed in any of the five kingdoms.",
      answer: {
        type: "text",
        accepted: [
          "viruses are not fully living",
          "viruses can only reproduce inside a living host cell",
          "viruses are acellular and lack cell structure",
        ],
      },
      finalAnswer:
        "Viruses are not fully living — they lack the structure and independent life processes of cells, and they can reproduce only inside a living host cell.",
      steps: [
        s(
          "Viruses are acellular: they have no true cell structure with cytoplasm and organelles.",
          "They cannot carry out life processes independently.",
          "B1",
        ),
        s(
          "A virus cannot reproduce outside a host cell, so it is not considered fully alive.",
          "This is why no kingdom includes viruses.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-classify-4",
      difficulty: "advanced",
      prompt:
        "A student classifies a mushroom under Plantae because it grows in soil and does not move. Identify two errors in this classification.",
      answer: {
        type: "text",
        accepted: [
          "mushrooms are fungi not plants",
          "fungi feed by absorption not photosynthesis",
          "plants photosynthesise; mushrooms cannot",
        ],
      },
      finalAnswer:
        "A mushroom is a fungus, not a plant: it cannot photosynthesise (it lacks chlorophyll) and obtains nutrients by absorption rather than by making its own food.",
      steps: [
        s(
          "Plantae are multicellular photosynthetic organisms; a mushroom cannot photosynthesise.",
          "Lack of chlorophyll places it outside Plantae.",
          "B1",
        ),
        s(
          "Fungi feed saprophytically by absorbing nutrients through their body surface.",
          "Absorptive nutrition is the defining feature of Fungi.",
          "B1",
        ),
      ],
    }),
  ],
});

const binomialNomenclature = makeConcept({
  slug: "binomial-nomenclature",
  title: "Binomial nomenclature",
  summary:
    "Write and interpret scientific names using the binomial system of naming organisms.",
  lesson: {
    objectives: [
      "Explain the binomial system of naming organisms",
      "Write a correct scientific name with proper conventions",
      "Identify the genus and species parts of a scientific name",
    ],
    explanation: [
      "Common names differ from place to place: the same animal may be called a lion in English and simba in Swahili. To avoid confusion, scientists use a universal two-part naming system called binomial nomenclature, introduced by Carolus Linnaeus.",
      "Every organism is given a scientific name of two Latinised words: the first is the genus (capital letter) and the second is the species (small letter). For example, humans are Homo sapiens and the domestic dog is Canis familiaris. When written, the name is underlined or printed in italics.",
      "The conventions are strict: the genus name begins with a capital letter and the species name with a small letter; both are Latinised; the name is underlined when handwritten or italicised when printed. Organisms in the same genus share similar characteristics and are more closely related than organisms in different genera.",
    ],
    keyFacts: [
      {
        title: "Binomial nomenclature",
        statement:
          "The two-part scientific naming system: genus name + species name.",
      },
      {
        title: "Writing rules",
        statement:
          "Genus capitalised, species in small letters; underline or italicise the full name.",
      },
      {
        title: "Examples",
        statement:
          "Homo sapiens (humans), Canis familiaris (domestic dog), Panthera leo (lion).",
      },
    ],
    workedExample: {
      problem:
        "Write the correct scientific name for a domestic cat given the genus is Felis.",
      steps: [
        "The domestic cat's species name is catus.",
        "Genus first with a capital letter: Felis.",
        "Species second in small letters: catus.",
      ],
      answer: "Felis catus (underlined or italicised).",
    },
    commonMistakes: [
      "Capitalising both words or writing the species name first",
      "Writing the name without underlining or italics",
      "Using common names instead of Latinised scientific names",
    ],
    realLifeLink:
      "Scientific names are used worldwide on specimen labels, in medical records and in international research, avoiding confusion across languages.",
  },
  principles: [
    {
      kind: "convention",
      title: "Binomial name",
      statement:
        "A scientific name consists of two Latinised words: genus (capital letter) followed by species (small letter), underlined or italicised.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-binomial-1",
      difficulty: "foundation",
      prompt: "Who introduced the binomial system of naming organisms?",
      answer: {
        type: "mcq",
        options: [
          "Charles Darwin",
          "Carolus Linnaeus",
          "Gregor Mendel",
          "Robert Hooke",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Carolus Linnaeus",
      steps: [
        s(
          "Linnaeus developed binomial nomenclature and the hierarchical classification system.",
          "Darwin proposed evolution; Mendel studied heredity.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-binomial-2",
      difficulty: "standard",
      prompt:
        "Which of the following is written correctly as a scientific name?",
      answer: {
        type: "mcq",
        options: [
          "Homo Sapiens",
          "homo sapiens",
          "Homo sapiens",
          "Homo sapiens (no italics needed)",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Homo sapiens",
      steps: [
        s(
          "The genus Homo takes a capital letter; the species sapiens takes a small letter.",
          "Only the first word is capitalised.",
          "A1",
        ),
        s(
          "The full name should also be italicised or underlined.",
          "Formatting is part of the convention.",
          "A1",
        ),
      ],
      notes: [
        "Option 4 is wrong because the name must still be italicised or underlined.",
      ],
    }),
    vq({
      key: "kcse-f1-bio-binomial-3",
      difficulty: "standard",
      prompt: "In the name Panthera leo, what do the two parts represent?",
      answer: {
        type: "mcq",
        options: [
          "Species and genus",
          "Genus and species",
          "Family and order",
          "Kingdom and phylum",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Genus and species",
      steps: [
        s(
          "The first word Panthera is the genus; the second word leo is the species.",
          "Binomial names always follow genus-then-species order.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-binomial-4",
      difficulty: "advanced",
      prompt:
        "Give two advantages of using scientific names instead of common names when identifying organisms.",
      answer: {
        type: "text",
        accepted: [
          "scientific names are universal and unambiguous",
          "one scientific name is used worldwide regardless of language",
          "they avoid confusion caused by different common names",
        ],
      },
      finalAnswer:
        "Scientific names are universal: the same name is used worldwide regardless of language, avoiding the confusion caused by many different common names for one organism.",
      steps: [
        s(
          "Common names vary between regions and languages; one organism may have several.",
          "This creates ambiguity.",
          "B1",
        ),
        s(
          "A binomial name is unique and understood internationally by scientists.",
          "This gives precision in communication and research.",
          "B1",
        ),
      ],
    }),
  ],
});

const cellStructure = makeConcept({
  slug: "structure-of-the-cell",
  title: "Structure of the cell",
  summary:
    "Describe the structure and functions of plant and animal cells and their organelles.",
  lesson: {
    objectives: [
      "Define a cell as the basic unit of life",
      "Name and state the functions of the main cell organelles",
      "Distinguish between plant and animal cells",
    ],
    explanation: [
      "The cell is the basic structural and functional unit of all living organisms. Robert Hooke first observed cells in cork in 1665. All cells are bounded by a cell membrane and contain cytoplasm, a nucleus and organelles.",
      "The nucleus controls the cell's activities and contains the chromosomes. Mitochondria release energy through respiration. Ribosomes make proteins. The endoplasmic reticulum transports materials, the Golgi apparatus packages them, and lysosomes digest unwanted materials. The cell membrane controls what enters and leaves the cell.",
      "Plant cells have three features animal cells lack: a cell wall (made of cellulose, giving support), chloroplasts (containing chlorophyll for photosynthesis) and a large permanent vacuole (storing cell sap). Both cell types share the nucleus, cytoplasm, mitochondria, ribosomes, endoplasmic reticulum and cell membrane.",
    ],
    keyFacts: [
      {
        title: "Cell membrane",
        statement:
          "Controls the movement of substances into and out of the cell.",
      },
      {
        title: "Nucleus",
        statement: "Controls cell activities and contains the chromosomes.",
      },
      {
        title: "Mitochondria",
        statement: "Release energy during respiration.",
      },
      {
        title: "Chloroplasts",
        statement:
          "Found only in plant cells; contain chlorophyll for photosynthesis.",
      },
      {
        title: "Cell wall and vacuole",
        statement:
          "Cellulose wall and large permanent vacuole are found only in plant cells.",
      },
    ],
    workedExample: {
      problem:
        "A leaf cell is placed in a solution. Name two organelles you would expect to find in it that are absent from a cheek cell.",
      steps: [
        "A leaf cell is a plant cell; a cheek cell is an animal cell.",
        "Plant cells have a cell wall and chloroplasts.",
      ],
      answer: "Cell wall and chloroplasts (also a large permanent vacuole).",
    },
    commonMistakes: [
      "Saying the nucleus 'controls respiration' — mitochondria release energy",
      "Forgetting that chloroplasts are absent from animal cells",
      "Thinking the cell wall is found in animal cells",
    ],
    realLifeLink:
      "Muscle cells contain many mitochondria because they need large amounts of energy for contraction.",
  },
  principles: [
    {
      kind: "definition",
      title: "Cell",
      statement:
        "The basic structural and functional unit of all living organisms.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-cell-1",
      difficulty: "foundation",
      prompt: "Which organelle releases energy during respiration?",
      answer: {
        type: "mcq",
        options: ["Nucleus", "Ribosome", "Mitochondrion", "Vacuole"],
        correctIndex: 2,
      },
      finalAnswer: "Mitochondrion",
      steps: [
        s(
          "Mitochondria are the sites of respiration where energy is released from food.",
          "The nucleus controls activities; ribosomes make proteins.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-cell-2",
      difficulty: "standard",
      prompt:
        "State three structures found in plant cells but NOT in animal cells.",
      answer: {
        type: "text",
        accepted: [
          "cell wall, chloroplasts, large vacuole",
          "chloroplasts and cell wall",
          "cell wall, chloroplast, permanent vacuole",
        ],
      },
      finalAnswer: "Cell wall, chloroplasts and a large permanent vacuole.",
      steps: [
        s(
          "The cell wall is made of cellulose and gives plant cells support.",
          "Animal cells lack a cell wall.",
          "B1",
        ),
        s(
          "Chloroplasts contain chlorophyll for photosynthesis; plant cells also have one large permanent vacuole.",
          "Animal cells have only small temporary vacuoles, if any.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-cell-3",
      difficulty: "standard",
      prompt: "What is the function of the nucleus in a cell?",
      answer: {
        type: "mcq",
        options: [
          "Releases energy",
          "Controls cell activities",
          "Makes proteins",
          "Stores water",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Controls cell activities",
      steps: [
        s(
          "The nucleus contains the chromosomes and controls all cell activities.",
          "Energy release is the role of mitochondria.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-cell-4",
      difficulty: "advanced",
      prompt:
        "Explain why a red blood cell contains many mitochondria, while a xylem vessel element contains none.",
      answer: {
        type: "text",
        accepted: [
          "red blood cells need energy; xylem vessels are dead",
          "xylem vessels are dead so they have no mitochondria",
          "red blood cells respire actively; xylem elements are dead cells",
        ],
      },
      finalAnswer:
        "Red blood cells are alive and need energy to transport oxygen, so they contain mitochondria; xylem vessel elements are dead hollow tubes that only transport water and therefore have no mitochondria.",
      steps: [
        s(
          "Energy-releasing organelles are needed only by living, metabolically active cells.",
          "Mitochondria support respiration in living cells.",
          "B1",
        ),
        s(
          "Xylem vessel elements are dead cells specialised for water transport and contain no living contents.",
          "Specialisation removes functions not needed.",
          "B1",
        ),
      ],
    }),
  ],
});

const diffusionOsmosis = makeConcept({
  slug: "diffusion-and-osmosis",
  title: "Diffusion and osmosis",
  summary:
    "Explain diffusion and osmosis and predict the effect of different concentrations on cells.",
  lesson: {
    objectives: [
      "Define diffusion and osmosis",
      "State the conditions necessary for diffusion and osmosis",
      "Predict what happens to cells placed in solutions of different concentrations",
    ],
    explanation: [
      "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration until they are evenly distributed. It occurs in gases, liquids and solutions, requires a concentration gradient and happens passively — no energy is needed.",
      "Osmosis is a special type of diffusion: the net movement of water molecules from a region of higher water concentration (dilute solution) to a region of lower water concentration (concentrated solution) through a partially permeable membrane. The membrane lets water through but not the dissolved solute particles.",
      "When a cell is placed in a solution: in a hypotonic solution (more dilute than the cell sap) water enters by osmosis and the cell becomes turgid (plant) or may burst (animal). In a hypertonic solution water leaves and the cell shrivels — plasmolysis in plants, crenation in animals. In an isotonic solution there is no net movement.",
    ],
    keyFacts: [
      {
        title: "Diffusion",
        statement:
          "Net movement of particles from high to low concentration; passive, no energy needed.",
      },
      {
        title: "Osmosis",
        statement:
          "Net movement of water through a partially permeable membrane from high to low water concentration.",
      },
      {
        title: "Hypotonic solution",
        statement:
          "More dilute than the cell: water enters, cell becomes turgid or bursts.",
      },
      {
        title: "Hypertonic solution",
        statement:
          "More concentrated than the cell: water leaves, cell plasmolyses or shrivels.",
      },
    ],
    workedExample: {
      problem:
        "A red blood cell is placed in distilled water. What happens and why?",
      steps: [
        "Distilled water has a higher water concentration than the cell sap.",
        "Water enters the cell by osmosis.",
        "The animal cell has no cell wall, so it swells and bursts (haemolysis).",
      ],
      answer:
        "The cell swells and bursts because water enters by osmosis from the dilute solution into the more concentrated cell sap.",
    },
    commonMistakes: [
      "Saying osmosis is movement of solute — it is movement of water",
      "Thinking a plant cell bursts in pure water — the cell wall prevents this; it becomes turgid",
      "Reversing hypotonic and hypertonic solutions",
    ],
    realLifeLink:
      "Salt is sprinkled on slugs and snails to kill them: the concentrated salt draws water out of their bodies by osmosis.",
  },
  principles: [
    {
      kind: "law",
      title: "Osmosis",
      statement:
        "Water moves by osmosis from a region of higher water concentration to a region of lower water concentration through a partially permeable membrane.",
    },
    {
      kind: "law",
      title: "Diffusion",
      statement:
        "Particles diffuse from a region of higher concentration to a region of lower concentration until evenly distributed.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-osmosis-1",
      difficulty: "foundation",
      prompt: "Define osmosis.",
      answer: {
        type: "text",
        accepted: [
          "movement of water through a partially permeable membrane",
          "net movement of water molecules from high to low water concentration through a partially permeable membrane",
        ],
      },
      finalAnswer:
        "The net movement of water molecules from a region of higher water concentration to a region of lower water concentration through a partially permeable membrane.",
      steps: [
        s(
          "Osmosis involves water only, not the dissolved solute.",
          "The key word is water moving across a membrane.",
          "B1",
        ),
        s(
          "It moves from higher to lower water concentration (dilute to concentrated solution).",
          "Direction is defined by water concentration.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-osmosis-2",
      difficulty: "standard",
      prompt:
        "A plant cell is placed in a solution more concentrated than its cell sap. What is this solution called, and what happens to the cell?",
      answer: {
        type: "mcq",
        options: [
          "Hypotonic; the cell becomes turgid",
          "Hypertonic; the cell plasmolyses",
          "Isotonic; nothing changes",
          "Hypotonic; the cell bursts",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "Hypertonic solution; water leaves the cell and it plasmolyses.",
      steps: [
        s(
          "A solution more concentrated than the cell sap is hypertonic.",
          "Hypertonic means higher solute concentration outside.",
          "A1",
        ),
        s(
          "Water leaves the cell by osmosis, so the protoplast shrinks away from the cell wall — plasmolysis.",
          "Water always moves towards the higher solute concentration.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-osmosis-3",
      difficulty: "standard",
      prompt:
        "Why does a plant cell placed in pure water become turgid rather than burst, while an animal cell bursts?",
      answer: {
        type: "text",
        accepted: [
          "cell wall prevents bursting",
          "the cellulose cell wall resists pressure",
          "plant cells have a cell wall; animal cells do not",
        ],
      },
      finalAnswer:
        "Water enters both cells by osmosis, but the plant cell's rigid cellulose cell wall resists the pressure and makes it turgid, while the animal cell has no cell wall and bursts.",
      steps: [
        s(
          "In pure water, water enters both cells because the cell sap is more concentrated.",
          "Osmosis occurs in both cell types.",
          "B1",
        ),
        s(
          "The plant cell wall provides support; the animal cell membrane cannot withstand the pressure.",
          "Structural difference determines the outcome.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-osmosis-4",
      difficulty: "advanced",
      prompt:
        "A student places three identical plant cells in distilled water, 5% sugar solution and 15% sugar solution. Predict and explain the state of each cell.",
      answer: {
        type: "text",
        accepted: [
          "turgid, flaccid/plasmolysed, plasmolysed",
          "distilled water turgid, 5% flaccid, 15% plasmolysed",
          "water enters in distilled water, leaves in concentrated sugar",
        ],
      },
      finalAnswer:
        "In distilled water the cell is turgid (water enters); in 5% sugar it may be flaccid or plasmolysed depending on concentration relative to cell sap; in 15% sugar it plasmolyses (water leaves).",
      steps: [
        s(
          "Distilled water is hypotonic, so water enters and the cell becomes turgid.",
          "Compare water concentrations.",
          "B1",
        ),
        s(
          "The sugar solutions are hypertonic, so water leaves by osmosis and the cell loses turgor or plasmolyses.",
          "Higher solute outside means water exits.",
          "B1",
        ),
      ],
      notes: [
        "The exact state in 5% depends on the cell sap concentration; accept any reasonable prediction with correct osmosis reasoning.",
      ],
    }),
  ],
});

const ecosystems = makeConcept({
  slug: "ecosystems-and-food-chains",
  title: "Ecosystems and food chains",
  summary:
    "Describe the components of an ecosystem and construct food chains and food webs.",
  lesson: {
    objectives: [
      "Define ecosystem, habitat and niche",
      "Identify producers, consumers and decomposers",
      "Construct a food chain and a food web",
    ],
    explanation: [
      "An ecosystem is a community of living organisms interacting with each other and with their non-living environment. A habitat is the natural home of an organism, while a niche describes the organism's role — what it eats, where it lives and how it interacts.",
      "Every ecosystem has producers (green plants that make food by photosynthesis), consumers (herbivores eat plants, carnivores eat other animals, omnivores eat both) and decomposers (bacteria and fungi that break down dead matter and recycle nutrients).",
      "A food chain shows the feeding relationships in an ecosystem as a linear sequence: producer → herbivore → carnivore → decomposer. A food web consists of many interconnected food chains and gives a more complete picture of feeding relationships. Energy flows one way through a food chain, decreasing at each level.",
    ],
    keyFacts: [
      {
        title: "Ecosystem",
        statement:
          "A community of organisms interacting with each other and their non-living environment.",
      },
      {
        title: "Producers",
        statement: "Green plants that make their own food by photosynthesis.",
      },
      {
        title: "Consumers",
        statement:
          "Organisms that feed on other organisms: herbivores, carnivores, omnivores.",
      },
      {
        title: "Decomposers",
        statement:
          "Bacteria and fungi that break down dead organic matter and recycle nutrients.",
      },
      {
        title: "Food chain",
        statement:
          "A linear feeding sequence: producer → consumer → consumer → decomposer.",
      },
    ],
    workedExample: {
      problem:
        "Write a food chain for a grassland ecosystem containing grass, grasshopper, frog and snake.",
      steps: [
        "Grass is the producer.",
        "The grasshopper eats grass (primary consumer).",
        "The frog eats the grasshopper; the snake eats the frog.",
      ],
      answer: "Grass → grasshopper → frog → snake → decomposers.",
    },
    commonMistakes: [
      "Putting decomposers in the middle of the food chain — they break down all levels",
      "Starting a food chain with a carnivore — producers always come first",
      "Forgetting that arrows show the direction of energy flow, not 'eaten by' reversed",
    ],
    realLifeLink:
      "Removing decomposers or top predators from an ecosystem can cause pest outbreaks or population explosions, which is why conservation protects whole food webs.",
  },
  principles: [
    {
      kind: "definition",
      title: "Food chain",
      statement:
        "A linear sequence showing how energy flows from producers through consumers to decomposers.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bio-eco-1",
      difficulty: "foundation",
      prompt: "Which organisms are producers in an ecosystem?",
      answer: {
        type: "mcq",
        options: ["Herbivores", "Green plants", "Bacteria", "Carnivores"],
        correctIndex: 1,
      },
      finalAnswer: "Green plants",
      steps: [
        s(
          "Producers make their own food by photosynthesis; green plants are the producers.",
          "Consumers feed on other organisms; decomposers break down dead matter.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-eco-2",
      difficulty: "standard",
      prompt:
        "Arrange the following into a correct food chain: snake, grass, frog, grasshopper.",
      answer: {
        type: "text",
        accepted: [
          "grass, grasshopper, frog, snake",
          "grass → grasshopper → frog → snake",
        ],
      },
      finalAnswer: "Grass → grasshopper → frog → snake",
      steps: [
        s(
          "Grass is the producer and must come first.",
          "Food chains always begin with producers.",
          "B1",
        ),
        s(
          "The grasshopper eats grass, the frog eats the grasshopper, and the snake eats the frog.",
          "Each arrow shows the direction of energy flow.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-eco-3",
      difficulty: "standard",
      prompt: "What is the role of decomposers in an ecosystem?",
      answer: {
        type: "mcq",
        options: [
          "They produce food by photosynthesis",
          "They break down dead matter and recycle nutrients",
          "They hunt and kill herbivores",
          "They provide shelter for consumers",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "Decomposers break down dead organic matter and recycle nutrients back into the ecosystem.",
      steps: [
        s(
          "Bacteria and fungi decompose dead plants and animals.",
          "This returns nutrients like nitrogen to the soil.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bio-eco-4",
      difficulty: "advanced",
      prompt: "Explain two differences between a food chain and a food web.",
      answer: {
        type: "text",
        accepted: [
          "food chain is linear, food web is interconnected",
          "food web shows many feeding relationships, food chain shows one",
          "food chain is simple, food web is complex",
        ],
      },
      finalAnswer:
        "A food chain is a single linear feeding sequence, while a food web consists of many interconnected food chains and shows the complex feeding relationships in an ecosystem more completely.",
      steps: [
        s(
          "A food chain shows one pathway of energy flow.",
          "It is linear and simple.",
          "B1",
        ),
        s(
          "A food web shows many chains linked together, reflecting that most organisms eat several things.",
          "It gives a realistic picture of feeding relationships.",
          "B1",
        ),
      ],
    }),
  ],
});

/** KCSE Form 1 Biology seed, kept separate from CBE grades. */
export const kcseBiologyForm1: GradeSeed = {
  subject: "kcse-biology",
  grade: 1,
  strands: [
    {
      slug: "introduction-to-biology",
      title: "Introduction to Biology",
      subStrands: [
        {
          slug: "what-is-biology",
          title: "What is Biology?",
          description:
            "Characteristics of living things and the branches of Biology in the old 8-4-4 syllabus.",
          concepts: [livingThings, branchesOfBiology],
        },
      ],
    },
    {
      slug: "classification-of-living-things",
      title: "Classification of Living Things",
      subStrands: [
        {
          slug: "classification-systems",
          title: "Classification systems",
          description:
            "The need for classification, the five kingdoms and binomial nomenclature.",
          concepts: [classificationIntro, binomialNomenclature],
        },
      ],
    },
    {
      slug: "the-cell",
      title: "The Cell",
      subStrands: [
        {
          slug: "cell-structure",
          title: "Cell structure",
          description: "Plant and animal cell organelles and their functions.",
          concepts: [cellStructure],
        },
        {
          slug: "cell-physiology",
          title: "Cell physiology",
          description: "Diffusion and osmosis and their effects on cells.",
          concepts: [diffusionOsmosis],
        },
        ...kcseBiologyF1Extras.cellPhysiology,
      ],
    },
    {
      slug: "ecology",
      title: "Ecology",
      subStrands: [
        {
          slug: "ecosystems",
          title: "Ecosystems",
          description: "Components of ecosystems, food chains and food webs.",
          concepts: [ecosystems],
        },
      ],
    },
    ...kcseBiologyF1Extras.strands,
    ...kcseBioF1ExpandA,
    ...kcseBioF1ExpandB,
  ],
};
