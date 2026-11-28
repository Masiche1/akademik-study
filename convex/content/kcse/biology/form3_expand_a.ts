import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 3 Biology — expansion A                                   */
/* Covers: chromosomes and cell division, monohybrid and dihybrid      */
/* crosses, codominance and incomplete dominance, genetic engineering  */
/* and biotechnology, human evolution evidence, aerobic versus         */
/* anaerobic respiration, and regulation of breathing.                 */
/* ------------------------------------------------------------------ */

const chromosomesAndCellDivision = makeConcept({
  slug: "chromosomes-and-cell-division",
  title: "Chromosomes and cell division",
  summary:
    "Describe the structure of chromosomes and explain the stages and significance of mitosis and meiosis.",
  lesson: {
    objectives: [
      "Describe the structure of a chromosome",
      "State the stages and significance of mitosis",
      "State the stages and significance of meiosis",
      "Compare mitosis and meiosis",
    ],
    explanation: [
      "A chromosome consists of a long thread of DNA coiled around proteins called histones. When the cell is not dividing, the DNA is loosely arranged as chromatin. Before division the DNA replicates, so each chromosome consists of two identical sister chromatids joined at a constriction called the centromere.",
      "Mitosis is nuclear division that produces two genetically identical daughter nuclei. It has four phases: prophase (chromosomes condense and the spindle forms), metaphase (chromosomes line up on the equator), anaphase (centromeres split and chromatids move to opposite poles) and telophase (two nuclei form). It is followed by cytokinesis. Mitosis is used for growth, repair and asexual reproduction, and maintains the chromosome number.",
      "Meiosis is a reduction division producing four genetically different haploid nuclei. It has two divisions. In meiosis I, homologous chromosomes pair up (synapsis) and may exchange segments (crossing over); they then separate. In meiosis II the sister chromatids separate like mitosis. Meiosis produces gametes and is the basis of variation.",
    ],
    keyFacts: [
      {
        title: "Chromosome",
        statement:
          "DNA coiled around histone proteins; two sister chromatids joined at the centromere after replication.",
      },
      {
        title: "Mitosis",
        statement:
          "One nuclear division producing two identical diploid daughter cells — growth, repair, asexual reproduction.",
      },
      {
        title: "Meiosis",
        statement:
          "Two nuclear divisions producing four different haploid gametes — crossing over and independent assortment create variation.",
      },
      {
        title: "Crossing over",
        statement:
          "Exchange of segments between non-sister chromatids of homologous chromosomes during prophase I of meiosis.",
      },
    ],
    workedExample: {
      problem:
        "A human body cell has 46 chromosomes. How many chromosomes will each gamete produced by meiosis contain, and why?",
      steps: [
        "Meiosis halves the chromosome number.",
        "46 divided by 2 = 23 chromosomes per gamete.",
      ],
      answer: "23 chromosomes (haploid number).",
    },
    commonMistakes: [
      "Thinking mitosis creates variation — daughter cells are genetically identical",
      "Confusing chromatids with homologous chromosomes — chromatids are copies of one chromosome; homologous chromosomes are a matched pair from each parent",
      "Saying meiosis produces four identical cells — they are genetically different",
      "Thinking crossing over happens in mitosis — it occurs in prophase I of meiosis only",
    ],
    realLifeLink:
      "When you cut your skin it heals because mitosis replaces the lost cells; every sperm and egg you make is unique because meiosis shuffles the genes.",
  },
  principles: [
    {
      kind: "definition",
      title: "Chromosome",
      statement:
        "A thread of DNA coiled around histone proteins; after replication it consists of two sister chromatids joined at the centromere.",
    },
    {
      kind: "law",
      title: "Mitosis conserves chromosome number",
      statement:
        "Mitosis produces two diploid daughter nuclei identical to the parent nucleus.",
    },
    {
      kind: "law",
      title: "Meiosis halves the chromosome number",
      statement:
        "Meiosis produces four haploid nuclei that are genetically different from each other and from the parent.",
    },
  ],
  questions: [
    q1(
      "kcbio3-a-chrom-01",
      "foundation",
      "The two identical copies of a replicated chromosome are called:",
      mcq(
        [
          "Homologous chromosomes",
          "Sister chromatids",
          "Centromeres",
          "Alleles",
        ],
        1,
      ),
      "Sister chromatids",
      [
        "After replication each chromosome has two identical chromatids joined at the centromere.",
        "They are called sister chromatids.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-02",
      "foundation",
      "The constriction that joins the two sister chromatids is the:",
      mcq(["Nucleolus", "Spindle fibre", "Centromere", "Centrosome"], 2),
      "Centromere",
      [
        "The centromere is the point where sister chromatids are attached.",
        "Spindle fibres attach at the centromere.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-03",
      "foundation",
      "During which phase of mitosis do chromosomes line up on the equator of the cell?",
      mcq(["Prophase", "Metaphase", "Anaphase", "Telophase"], 1),
      "Metaphase",
      [
        "In metaphase the chromosomes align at the cell's equator.",
        "The spindle fibres attach to the centromeres.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-04",
      "foundation",
      "In which phase of mitosis do the centromeres split and sister chromatids move to opposite poles?",
      mcq(["Prophase", "Metaphase", "Anaphase", "Telophase"], 2),
      "Anaphase",
      [
        "Anaphase begins when centromeres divide.",
        "The chromatids are pulled to opposite poles by spindle fibres.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-05",
      "foundation",
      "Mitosis is used by the body for:",
      mcq(
        [
          "Producing gametes",
          "Growth, repair and asexual reproduction",
          "Halving the chromosome number",
          "Creating genetic variation",
        ],
        1,
      ),
      "Growth, repair and asexual reproduction",
      [
        "Mitosis produces identical diploid cells.",
        "It is used for growth, repair and asexual reproduction.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-06",
      "standard",
      "How many nuclear divisions occur in meiosis?",
      mcq(["One", "Two", "Three", "Four"], 1),
      "Two",
      [
        "Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.",
        "Two divisions produce four cells.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-07",
      "standard",
      "The exchange of segments between non-sister chromatids of homologous chromosomes is called:",
      mcq(
        [
          "Independent assortment",
          "Crossing over",
          "Fertilisation",
          "Synapsis",
        ],
        1,
      ),
      "Crossing over",
      [
        "Crossing over exchanges gene segments between chromatids.",
        "It occurs during prophase I of meiosis.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-08",
      "standard",
      "The pairing of homologous chromosomes during prophase I of meiosis is called:",
      mcq(["Crossing over", "Synapsis", "Cytokinesis", "Metaphase plate"], 1),
      "Synapsis",
      [
        "Homologous chromosomes pair up during prophase I.",
        "This pairing is known as synapsis.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-09",
      "standard",
      "A human gamete contains how many chromosomes?",
      num(23),
      "23",
      [
        "Humans have 46 chromosomes in body cells.",
        "Meiosis halves the number to 23 in gametes.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-10",
      "standard",
      "The chromosome number in a human body cell is 46. After fertilisation the zygote will have:",
      num(46),
      "46",
      [
        "Each gamete contributes 23 chromosomes.",
        "23 + 23 = 46 in the zygote.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-11",
      "standard",
      "Which of the following is a product of meiosis?",
      mcq(
        [
          "Two identical daughter cells",
          "Four genetically different haploid nuclei",
          "Two diploid nuclei",
          "One diploid nucleus",
        ],
        1,
      ),
      "Four genetically different haploid nuclei",
      [
        "Meiosis produces four haploid cells that differ genetically.",
        "Mitosis produces two identical diploid cells.",
      ],
    ),
    bq({
      key: "kcbio3-a-chrom-12",
      difficulty: "standard",
      prompt: "State two ways in which meiosis produces genetic variation.",
      answer: text([
        "crossing over",
        "independent assortment",
        "random fertilisation",
        "mutation",
      ]),
      finalAnswer:
        "Crossing over during prophase I and independent assortment of homologous chromosomes during metaphase I both shuffle genes to produce genetically different gametes.",
      steps: [
        [
          "Identify a source of variation in meiosis I.",
          "Crossing over exchanges segments between chromatids.",
          "M1",
        ],
        [
          "Identify a second source.",
          "Independent assortment arranges chromosome pairs randomly at the equator.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-a-chrom-13",
      "standard",
      "The loosely coiled form of DNA in a non-dividing cell is called:",
      mcq(["Chromatin", "Chromatid", "Spindle", "Cytoplasm"], 0),
      "Chromatin",
      [
        "Chromatin is uncondensed DNA and its proteins.",
        "It condenses into visible chromosomes during division.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-14",
      "standard",
      "In which phase of mitosis does the nuclear membrane break down and chromosomes become visible?",
      mcq(["Telophase", "Anaphase", "Prophase", "Cytokinesis"], 2),
      "Prophase",
      [
        "Prophase is when chromosomes condense and become visible.",
        "The nuclear membrane breaks down during prophase.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-15",
      "standard",
      "A grasshopper has 24 chromosomes in its body cells. How many chromosomes will its gametes have?",
      num(12),
      "12",
      ["Meiosis halves the chromosome number.", "24 divided by 2 = 12."],
    ),
    q1(
      "kcbio3-a-chrom-16",
      "advanced",
      "Explain why the four cells produced by meiosis are genetically different from each other.",
      text([
        "crossing over exchanges segments between chromatids",
        "independent assortment shuffles chromosome pairs randomly",
        "random segregation of homologous chromosomes",
      ]),
      "During meiosis I, crossing over exchanges segments between non-sister chromatids and homologous chromosome pairs assort independently, so each of the four products receives a different combination of genes.",
      [
        "Name the two mechanisms.",
        "Link each to how it produces different combinations.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-17",
      "advanced",
      "A cell with 8 chromosomes undergoes mitosis. How many chromosomes will each of the two daughter cells have, and are they genetically identical to the parent?",
      text([
        "8 chromosomes",
        "yes identical",
        "two identical diploid daughter cells",
      ]),
      "Each daughter cell has 8 chromosomes and is genetically identical to the parent cell because mitosis does not change the chromosome number or shuffle genes.",
      [
        "Mitosis keeps the chromosome number the same.",
        "Daughter nuclei are identical copies of the parent nucleus.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-18",
      "advanced",
      "Distinguish between mitosis and meiosis in terms of the number of divisions and the chromosome number of the products.",
      text([
        "mitosis one division produces two diploid cells",
        "meiosis two divisions produces four haploid cells",
        "mitosis maintains chromosome number, meiosis halves it",
      ]),
      "Mitosis involves one nuclear division producing two diploid daughter cells identical to the parent, while meiosis involves two nuclear divisions producing four haploid cells that are genetically different.",
      [
        "Compare the number of divisions.",
        "Compare chromosome number and genetic similarity of products.",
      ],
    ),
    q1(
      "kcbio3-a-chrom-19",
      "advanced",
      "During which stage of meiosis does crossing over occur, and what is its significance?",
      text([
        "prophase I",
        "it exchanges segments between non-sister chromatids producing new gene combinations",
        "prophase of first meiotic division",
      ]),
      "Crossing over occurs during prophase I of meiosis; it exchanges segments between non-sister chromatids of homologous chromosomes, producing new combinations of alleles and increasing genetic variation.",
      ["Identify the stage.", "Explain the genetic consequence."],
    ),
    q1(
      "kcbio3-a-chrom-20",
      "advanced",
      "Explain why gametes must be haploid rather than diploid.",
      text([
        "so fertilisation restores the diploid chromosome number",
        "a diploid gamete would double the chromosome number each generation",
        "fertilisation combines one set of chromosomes from each parent",
      ]),
      "Gametes are haploid so that fertilisation — the fusion of two gametes — restores the diploid chromosome number in the zygote; diploid gametes would double the chromosome number in every generation.",
      [
        "State the function of fertilisation.",
        "Explain what would happen if gametes were diploid.",
      ],
    ),
  ],
});

const monohybridAndDihybridCrosses = makeConcept({
  slug: "monohybrid-and-dihybrid-crosses",
  title: "Monohybrid and dihybrid crosses",
  summary:
    "Construct Punnett squares and predict the phenotypic and genotypic ratios of monohybrid and dihybrid crosses.",
  lesson: {
    objectives: [
      "Define homozygous, heterozygous, dominant and recessive alleles",
      "Construct a Punnett square for a monohybrid cross",
      "Predict offspring ratios for monohybrid crosses",
      "Construct a dihybrid cross and predict the 9:3:3:1 ratio",
    ],
    explanation: [
      "A monohybrid cross follows the inheritance of one characteristic, for example tall versus dwarf plants. Each parent contributes one allele to each offspring. A Punnett square is a grid in which the alleles of one parent are written along the top and the other parent's along the side; the boxes show all possible combinations of alleles in the offspring.",
      "When a homozygous dominant parent (TT) is crossed with a homozygous recessive parent (tt), all offspring are heterozygous (Tt) and show the dominant phenotype — a 100% dominant phenotype ratio. When two heterozygotes (Tt × Tt) are crossed, the offspring ratio is 3 dominant phenotype : 1 recessive phenotype, and the genotypes are 1 TT : 2 Tt : 1 tt. This is the classic 3:1 monohybrid ratio.",
      "A dihybrid cross follows two characteristics at once, for example seed colour and seed shape. When two heterozygotes for both traits are crossed (TtRr × TtRr), independent assortment of the genes gives the phenotypic ratio 9 : 3 : 3 : 1 — nine showing both dominant traits, three showing the first dominant and second recessive, three showing the first recessive and second dominant, and one showing both recessive traits.",
    ],
    keyFacts: [
      {
        title: "Monohybrid cross",
        statement:
          "A cross that follows the inheritance of one characteristic between two parents.",
      },
      {
        title: "3:1 ratio",
        statement:
          "The phenotypic ratio of offspring from a Tt × Tt monohybrid cross: three dominant to one recessive.",
      },
      {
        title: "Test cross",
        statement:
          "Crossing an organism showing the dominant phenotype with a homozygous recessive individual to find out its genotype.",
      },
      {
        title: "9:3:3:1 ratio",
        statement:
          "The phenotypic ratio of offspring from a dihybrid cross between two double heterozygotes.",
      },
    ],
    workedExample: {
      problem:
        "Tall (T) is dominant to dwarf (t). A Tt plant is crossed with another Tt plant. What is the expected phenotypic ratio of the offspring?",
      steps: [
        "Gametes from each parent: T and t.",
        "Offspring genotypes: 1 TT, 2 Tt, 1 tt.",
        "Phenotypes: 3 tall (TT + Tt) and 1 dwarf (tt) → 3:1.",
      ],
      answer: "3 tall : 1 dwarf.",
    },
    commonMistakes: [
      "Writing gametes as TT or tt instead of single alleles T and t",
      "Giving the genotypic ratio 3:1 — the genotypic ratio is 1:2:1; 3:1 is the phenotypic ratio",
      "Thinking a cross between two dominant-looking plants always gives all dominant offspring — they may both be heterozygous",
      "Forgetting that a test cross uses a homozygous recessive parent",
    ],
    realLifeLink:
      "Plant breeders use monohybrid and dihybrid crosses to predict which maize or cowpea varieties will give the best yields before planting a whole field.",
  },
  principles: [
    {
      kind: "definition",
      title: "Punnett square",
      statement:
        "A grid used to show all possible combinations of alleles when two gametes fuse at fertilisation.",
    },
    {
      kind: "law",
      title: "Mendel's first law",
      statement:
        "Each gamete carries only one allele for each characteristic; alleles segregate during gamete formation.",
    },
    {
      kind: "law",
      title: "Mendel's second law",
      statement:
        "Alleles of different genes assort independently of each other during gamete formation.",
    },
  ],
  questions: [
    q1(
      "kcbio3-a-cross-01",
      "foundation",
      "A monohybrid cross is a cross that follows:",
      mcq(
        [
          "The inheritance of two characteristics",
          "The inheritance of one characteristic",
          "The inheritance of three characteristics",
          "The number of chromosomes",
        ],
        1,
      ),
      "The inheritance of one characteristic",
      ["Mono- means one.", "A monohybrid cross tracks a single trait."],
    ),
    q1(
      "kcbio3-a-cross-02",
      "foundation",
      "An organism that carries two identical alleles for a characteristic is said to be:",
      mcq(["Heterozygous", "Homozygous", "Haploid", "Hybrid"], 1),
      "Homozygous",
      [
        "Homozygous means two identical alleles (TT or tt).",
        "Heterozygous means two different alleles (Tt).",
      ],
    ),
    q1(
      "kcbio3-a-cross-03",
      "foundation",
      "In a Punnett square for a Tt × Tt cross, the gametes produced by each parent are:",
      mcq(["TT and tt", "T and t", "Tt only", "T, T and t"], 1),
      "T and t",
      [
        "Each gamete carries one allele for the trait.",
        "A Tt parent produces T gametes and t gametes.",
      ],
    ),
    q1(
      "kcbio3-a-cross-04",
      "foundation",
      "The phenotypic ratio of offspring from a Tt × Tt monohybrid cross is:",
      mcq(["1:1", "3:1", "1:2:1", "9:3:3:1"], 1),
      "3:1",
      [
        "Offspring genotypes are 1 TT : 2 Tt : 1 tt.",
        "Phenotypes are 3 dominant : 1 recessive.",
      ],
    ),
    q1(
      "kcbio3-a-cross-05",
      "foundation",
      "The genotypic ratio of offspring from a Tt × Tt cross is:",
      mcq(["3:1", "1:1", "1:2:1", "9:3:3:1"], 2),
      "1:2:1",
      ["Genotypes are TT, Tt, Tt, tt.", "That gives 1 TT : 2 Tt : 1 tt."],
    ),
    q1(
      "kcbio3-a-cross-06",
      "standard",
      "A homozygous dominant plant (TT) is crossed with a homozygous recessive plant (tt). The phenotype of all the offspring will be:",
      mcq(
        [
          "All recessive",
          "All dominant",
          "Half dominant half recessive",
          "A 3:1 ratio",
        ],
        1,
      ),
      "All dominant",
      [
        "All offspring are Tt, which shows the dominant trait.",
        "A test cross with tt would reveal this.",
      ],
    ),
    q1(
      "kcbio3-a-cross-07",
      "standard",
      "A test cross is used to find out the genotype of an organism showing the dominant phenotype. The test cross is made by crossing it with:",
      mcq(
        [
          "A homozygous dominant individual",
          "A heterozygous individual",
          "A homozygous recessive individual",
          "Another dominant individual",
        ],
        2,
      ),
      "A homozygous recessive individual",
      [
        "Crossing with tt reveals the hidden allele.",
        "If all offspring are dominant, the parent was TT; if half are recessive, it was Tt.",
      ],
    ),
    q1(
      "kcbio3-a-cross-08",
      "standard",
      "In the cross Tt × tt, the phenotypic ratio of the offspring is:",
      mcq(["3:1", "1:1", "1:2:1", "All dominant"], 1),
      "1:1",
      [
        "Gametes: Tt gives T and t; tt gives only t.",
        "Offspring: Tt and tt → 1 dominant : 1 recessive.",
      ],
    ),
    q1(
      "kcbio3-a-cross-09",
      "standard",
      "A dihybrid cross follows the inheritance of:",
      mcq(
        [
          "One characteristic",
          "Two characteristics",
          "Three characteristics",
          "All characteristics",
        ],
        1,
      ),
      "Two characteristics",
      ["Di- means two.", "A dihybrid cross tracks two traits at once."],
    ),
    q1(
      "kcbio3-a-cross-10",
      "standard",
      "The phenotypic ratio of offspring from a TtRr × TtRr dihybrid cross is:",
      mcq(["3:1", "1:1:1:1", "9:3:3:1", "1:2:1"], 2),
      "9:3:3:1",
      [
        "Independent assortment of two gene pairs gives 16 combinations.",
        "Phenotypes: 9 both dominant, 3+3 single dominant, 1 both recessive.",
      ],
    ),
    q1(
      "kcbio3-a-cross-11",
      "standard",
      "In a TtRr × TtRr cross, the genotype of the gametes produced by each parent includes:",
      mcq(
        [
          "TR and tr only",
          "TTRR, TtRr and ttrr",
          "TR, Tr, tR and tr",
          "T and R only",
        ],
        2,
      ),
      "TR, Tr, tR and tr",
      [
        "Each gamete gets one allele for each gene.",
        "Independent assortment gives four combinations.",
      ],
    ),
    bq({
      key: "kcbio3-a-cross-12",
      difficulty: "standard",
      prompt:
        "A plant with genotype Tt is crossed with a plant with genotype tt. Draw a Punnett square and state the phenotypic ratio of the offspring.",
      answer: text([
        "1:1",
        "one dominant to one recessive",
        "half dominant half recessive",
      ]),
      finalAnswer:
        "Offspring genotypes are Tt and tt in equal numbers, giving a phenotypic ratio of 1 dominant : 1 recessive.",
      steps: [
        [
          "Write gametes: Tt gives T and t; tt gives t and t.",
          "Each gamete carries one allele per trait.",
          "M1",
        ],
        [
          "Fill the Punnett square: Tt, Tt, tt, tt → 2 Tt : 2 tt.",
          "Tt shows dominant, tt shows recessive.",
          "A1",
        ],
        [
          "State the phenotypic ratio.",
          "Two dominant phenotype : two recessive phenotype = 1:1.",
          "A1",
        ],
      ],
      notes: ["Accept a clearly drawn Punnett square with correct gametes."],
    }),
    q1(
      "kcbio3-a-cross-13",
      "standard",
      "Which cross would produce offspring that are all heterozygous?",
      mcq(["TT × tt", "Tt × Tt", "TT × Tt", "tt × tt"], 0),
      "TT × tt",
      [
        "TT gives only T gametes; tt gives only t gametes.",
        "Every offspring is Tt — heterozygous.",
      ],
    ),
    q1(
      "kcbio3-a-cross-14",
      "advanced",
      "In peas, round seeds (R) are dominant to wrinkled seeds (r). A plant with round seeds is crossed with a wrinkled-seeded plant and half the offspring have wrinkled seeds. What is the genotype of the round-seeded parent?",
      text(["Rr", "heterozygous"]),
      "Rr (heterozygous)",
      [
        "Wrinkled offspring must be rr, so the round parent must carry a hidden r allele.",
        "Only Rr × rr can give half wrinkled offspring.",
      ],
    ),
    q1(
      "kcbio3-a-cross-15",
      "advanced",
      "In a dihybrid cross TtRr × TtRr, what fraction of the offspring will show both recessive phenotypes?",
      mcq(["9/16", "3/16", "1/16", "1/4"], 2),
      "1/16",
      [
        "Both recessive means genotype tt rr.",
        "One combination out of 16 gives tt rr → 1/16.",
      ],
    ),
    q1(
      "kcbio3-a-cross-16",
      "advanced",
      "Mendel's law of independent assortment states that:",
      text([
        "alleles of different genes assort independently during gamete formation",
        "genes on different chromosomes segregate independently",
        "each gamete carries one allele for each characteristic",
      ]),
      "Alleles of different genes assort independently of each other during the formation of gametes.",
      [
        "This is the second law of inheritance.",
        "It produces the 9:3:3:1 ratio in dihybrid crosses.",
      ],
    ),
    q1(
      "kcbio3-a-cross-17",
      "advanced",
      "Two heterozygous parents (Tt × Tt) produce 400 offspring. How many are expected to show the recessive phenotype?",
      num(100),
      "100",
      [
        "Recessive phenotype appears in 1 of every 4 offspring (1:3 ratio).",
        "400 divided by 4 = 100.",
      ],
    ),
    q1(
      "kcbio3-a-cross-18",
      "advanced",
      "Explain why a cross between two plants that both show the dominant phenotype can produce some offspring showing the recessive phenotype.",
      text([
        "both parents may be heterozygous carrying a hidden recessive allele",
        "each parent can pass on the recessive allele to some offspring",
        "recessive alleles reappear when two recessive alleles combine",
      ]),
      "Both parents may be heterozygous, each carrying a hidden recessive allele; when both pass on the recessive allele, the offspring is homozygous recessive and shows the recessive phenotype.",
      [
        "State the hidden-allele possibility.",
        "Explain the condition needed for the recessive phenotype.",
      ],
    ),
    q1(
      "kcbio3-a-cross-19",
      "advanced",
      "In maize, purple kernels (P) are dominant to yellow kernels (p), and smooth kernels (S) are dominant to wrinkled kernels (s). A PpSs plant is self-pollinated. What phenotypic ratio is expected?",
      mcq(["3:1", "1:1:1:1", "9:3:3:1", "1:2:1"], 2),
      "9:3:3:1",
      [
        "This is a dihybrid cross between two double heterozygotes.",
        "Independent assortment gives 9:3:3:1.",
      ],
    ),
    q1(
      "kcbio3-a-cross-20",
      "advanced",
      "What is the probability that two heterozygous parents produce a homozygous recessive offspring in a monohybrid cross?",
      num(0.25, "or 1/4"),
      "1/4 (0.25)",
      [
        "Tt × Tt gives genotypes TT, Tt, Tt, tt.",
        "Only 1 of the 4 combinations is tt → probability 1/4.",
      ],
    ),
  ],
});

const codominanceAndIncompleteDominance = makeConcept({
  slug: "codominance-and-incomplete-dominance",
  title: "Codominance and incomplete dominance",
  summary:
    "Explain codominance and incomplete dominance and describe examples such as human blood groups, sickle cell trait and roan cattle.",
  lesson: {
    objectives: [
      "Distinguish between complete dominance, codominance and incomplete dominance",
      "Explain the inheritance of ABO blood groups",
      "Describe examples of codominance and incomplete dominance",
    ],
    explanation: [
      "In complete dominance the dominant allele completely masks the effect of the recessive allele in the heterozygote, which shows only the dominant phenotype. In codominance both alleles are fully expressed in the heterozygote — neither masks the other. In incomplete dominance the heterozygote shows an intermediate phenotype between the two homozygotes.",
      "ABO blood groups are a codominance example. The I^A and I^B alleles are codominant, so an AB person shows both A and B antigens on red blood cells. The i allele is recessive, so only the ii genotype produces blood group O.",
      "Sickle cell anaemia is another codominance example: the Hb^A and Hb^S alleles are both expressed, so heterozygotes produce both normal and sickled haemoglobin and show resistance to malaria. Incomplete dominance examples include the four-o'clock flower, where red crossed with white gives pink offspring, and roan cattle where red and white hairs are mixed — though roan is sometimes described as codominance of coat colour.",
    ],
    keyFacts: [
      {
        title: "Codominance",
        statement:
          "Both alleles are fully expressed in the heterozygote — neither is dominant over the other.",
      },
      {
        title: "Incomplete dominance",
        statement:
          "The heterozygote shows an intermediate phenotype between the two homozygous phenotypes.",
      },
      {
        title: "ABO blood groups",
        statement:
          "I^A and I^B are codominant; the i allele is recessive. Genotypes: I^AI^A or I^Ai = A, I^BI^B or I^Bi = B, I^AI^B = AB, ii = O.",
      },
      {
        title: "Sickle cell trait",
        statement:
          "Hb^A and Hb^S are codominant; heterozygotes have both normal and sickled haemoglobin and are resistant to malaria.",
      },
    ],
    workedExample: {
      problem:
        "A mother with blood group A (genotype I^Ai) and a father with blood group B (genotype I^Bi) have a child. What are the possible blood groups of the child?",
      steps: [
        "Mother's gametes: I^A and i. Father's gametes: I^B and i.",
        "Possible offspring: I^AI^B (AB), I^Ai (A), I^Bi (B), ii (O).",
      ],
      answer: "The child could be A, B, AB or O.",
    },
    commonMistakes: [
      "Saying blood group AB is caused by incomplete dominance — it is codominance because both antigens are fully produced",
      "Forgetting that blood group O requires the ii genotype — people with I^Ai are group A, not O",
      "Confusing sickle cell anaemia (homozygous Hb^S Hb^S) with sickle cell trait (heterozygous)",
      "Thinking codominance produces an intermediate phenotype — that is incomplete dominance",
    ],
    realLifeLink:
      "Blood transfusion services must match blood groups because a person with anti-A antibodies will attack A antigens; knowing ABO genetics explains why AB is the universal recipient.",
  },
  principles: [
    {
      kind: "definition",
      title: "Codominance",
      statement:
        "A condition where both alleles of a gene pair are fully expressed in the heterozygote.",
    },
    {
      kind: "definition",
      title: "Incomplete dominance",
      statement:
        "A condition where the heterozygote shows a phenotype intermediate between the two homozygotes.",
    },
    {
      kind: "property",
      title: "ABO alleles",
      statement: "I^A and I^B are codominant and both dominant over i.",
    },
  ],
  questions: [
    q1(
      "kcbio3-a-codom-01",
      "foundation",
      "In codominance, the heterozygote:",
      mcq(
        [
          "Shows only the dominant trait",
          "Shows an intermediate trait",
          "Shows both alleles fully expressed",
          "Shows only the recessive trait",
        ],
        2,
      ),
      "Shows both alleles fully expressed",
      [
        "Neither allele masks the other.",
        "Both traits appear in the heterozygote.",
      ],
    ),
    q1(
      "kcbio3-a-codom-02",
      "foundation",
      "In incomplete dominance, the heterozygote shows:",
      mcq(
        [
          "Both parent traits fully",
          "An intermediate phenotype",
          "Only the dominant trait",
          "A completely new trait",
        ],
        1,
      ),
      "An intermediate phenotype",
      [
        "The heterozygote is intermediate between the two homozygotes.",
        "Example: red + white gives pink.",
      ],
    ),
    q1(
      "kcbio3-a-codom-03",
      "foundation",
      "Which blood group genotype is produced when I^A and I^B alleles combine?",
      text(["I^A I^B", "AB", "I^AI^B"]),
      "I^A I^B (blood group AB)",
      [
        "I^A and I^B are codominant.",
        "The genotype I^AI^B gives blood group AB.",
      ],
    ),
    q1(
      "kcbio3-a-codom-04",
      "foundation",
      "Blood group O is produced by which genotype?",
      text(["ii", "I^Oi", "I^A I^B", "I^B i"]),
      "ii",
      ["The i allele is recessive.", "Only the ii genotype gives group O."],
    ),
    q1(
      "kcbio3-a-codom-05",
      "foundation",
      "In sickle cell anaemia, the heterozygote (Hb^A Hb^S) has:",
      mcq(
        [
          "Only normal haemoglobin",
          "Only sickled haemoglobin",
          "Both normal and sickled haemoglobin",
          "No haemoglobin",
        ],
        2,
      ),
      "Both normal and sickled haemoglobin",
      [
        "Hb^A and Hb^S are codominant.",
        "Both forms of haemoglobin are produced.",
      ],
    ),
    q1(
      "kcbio3-a-codom-06",
      "standard",
      "A person with blood group AB can safely receive blood from:",
      mcq(
        [
          "Only group O",
          "Only group AB",
          "Any ABO blood group",
          "Only groups A and B",
        ],
        2,
      ),
      "Any ABO blood group",
      [
        "AB people have no anti-A or anti-B antibodies.",
        "They can receive A, B, AB or O blood.",
      ],
    ),
    q1(
      "kcbio3-a-codom-07",
      "standard",
      "A red-flowered plant is crossed with a white-flowered plant and all the offspring have pink flowers. This is an example of:",
      mcq(
        [
          "Codominance",
          "Incomplete dominance",
          "Complete dominance",
          "Multiple alleles",
        ],
        1,
      ),
      "Incomplete dominance",
      [
        "Pink is intermediate between red and white.",
        "The heterozygote shows a blended phenotype.",
      ],
    ),
    q1(
      "kcbio3-a-codom-08",
      "standard",
      "In the four-o'clock flower, RR is red and rr is white. The phenotype of an Rr plant is:",
      mcq(["Red", "White", "Pink", "Red and white spots"], 2),
      "Pink",
      [
        "Incomplete dominance gives an intermediate phenotype.",
        "Rr produces pink flowers.",
      ],
    ),
    q1(
      "kcbio3-a-codom-09",
      "standard",
      "Sickle cell trait gives resistance to:",
      mcq(["Tuberculosis", "Malaria", "Cholera", "AIDS"], 1),
      "Malaria",
      [
        "Heterozygotes resist malaria because the parasite cannot thrive in sickled cells.",
        "This explains why the sickle cell allele persists in malaria regions.",
      ],
    ),
    q1(
      "kcbio3-a-codom-10",
      "standard",
      "A person with blood group A could have which genotypes?",
      mcq(["I^AI^A only", "I^AI^A or I^Ai", "I^BI^B only", "ii only"], 1),
      "I^AI^A or I^Ai",
      ["I^A is dominant over i.", "Both I^AI^A and I^Ai produce group A."],
    ),
    q1(
      "kcbio3-a-codom-11",
      "standard",
      "The difference between codominance and incomplete dominance is that in codominance:",
      text([
        "both alleles are fully expressed",
        "the heterozygote shows both traits separately",
        "there is no intermediate phenotype",
      ]),
      "In codominance both alleles are fully and separately expressed in the heterozygote, while in incomplete dominance the heterozygote shows an intermediate/blended phenotype.",
      [
        "Compare how the heterozygote looks.",
        "Codominance: both traits visible; incomplete dominance: intermediate.",
      ],
    ),
    bq({
      key: "kcbio3-a-codom-12",
      difficulty: "standard",
      prompt:
        "A man with blood group AB marries a woman with blood group O. State the possible blood groups of their children.",
      answer: text(["A or B", "group A and group B", "A and B only"]),
      finalAnswer:
        "All children will be either blood group A or blood group B (each with probability 1/2).",
      steps: [
        [
          "Man's gametes: I^A and I^B. Woman's gametes: i and i.",
          "AB genotype is I^AI^B; O genotype is ii.",
          "M1",
        ],
        [
          "Combine gametes: I^Ai (A) and I^Bi (B).",
          "Each child gets one allele from each parent.",
          "A1",
        ],
        [
          "State the possible groups.",
          "Children can be group A or group B.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-a-codom-13",
      "standard",
      "Roan cattle show a mixture of red and white hairs. This is an example of:",
      mcq(
        [
          "Incomplete dominance",
          "Codominance",
          "Recessiveness",
          "Polygenic inheritance",
        ],
        1,
      ),
      "Codominance",
      [
        "Both red and white coat colour alleles are expressed.",
        "Individual hairs are either fully red or fully white.",
      ],
    ),
    q1(
      "kcbio3-a-codom-14",
      "advanced",
      "A person with sickle cell trait (Hb^A Hb^S) marries a person with normal haemoglobin (Hb^A Hb^A). What is the probability of a child having sickle cell anaemia?",
      num(0),
      "0 (zero)",
      [
        "Anaemia requires Hb^S Hb^S.",
        "The Hb^A Hb^A parent cannot pass on Hb^S, so no child can be Hb^S Hb^S.",
      ],
    ),
    q1(
      "kcbio3-a-codom-15",
      "advanced",
      "Both parents have blood group A but their genotypes are I^AI^A and I^Ai. What blood groups can their children have?",
      mcq(["A only", "A or O", "A or B", "O only"], 0),
      "A only",
      [
        "One parent gives only I^A; the other gives I^A or i.",
        "Children are I^AI^A or I^Ai — all group A.",
      ],
    ),
    q1(
      "kcbio3-a-codom-16",
      "advanced",
      "Explain why blood group AB is called the universal recipient.",
      text([
        "AB people have no antibodies against A or B antigens",
        "their red blood cells carry both A and B antigens",
        "no immune reaction occurs with any donor blood",
      ]),
      "People with blood group AB have red blood cells carrying both A and B antigens but produce neither anti-A nor anti-B antibodies, so their immune system does not attack transfused blood of any ABO group.",
      [
        "Identify the genotype and antigens.",
        "Explain the absence of antibodies and its consequence.",
      ],
    ),
    q1(
      "kcbio3-a-codom-17",
      "advanced",
      "In a cross between two pink four-o'clock flowers (Rr × Rr), what phenotypic ratio is expected?",
      mcq(["3:1", "1:2:1", "1:1", "9:3:3:1"], 1),
      "1:2:1",
      [
        "Genotypes: 1 RR : 2 Rr : 1 rr.",
        "Phenotypes under incomplete dominance: 1 red : 2 pink : 1 white.",
      ],
    ),
    q1(
      "kcbio3-a-codom-18",
      "advanced",
      "Why does the sickle cell allele persist in populations living in malaria-endemic regions?",
      text([
        "heterozygotes have resistance to malaria",
        "sickle cell trait protects against malaria giving a survival advantage",
        "natural selection favours carriers of the Hb^S allele",
      ]),
      "Heterozygous carriers of the sickle cell allele (Hb^A Hb^S) are resistant to malaria, so natural selection maintains the allele in populations where malaria is common, even though the homozygote suffers from sickle cell anaemia.",
      [
        "Name the advantage of the heterozygote.",
        "Link it to natural selection.",
      ],
    ),
    q1(
      "kcbio3-a-codom-19",
      "advanced",
      "A woman with blood group B (I^Bi) and a man with blood group AB have a child. What is the probability the child has blood group B?",
      num(0.5, "or 1/2"),
      "1/2 (0.5)",
      [
        "Mother's gametes: I^B and i. Father's gametes: I^A and I^B.",
        "Offspring: I^AI^B (AB), I^BI^B (B), I^Ai (A), I^Bi (B) → 2 of 4 are group B.",
      ],
    ),
    q1(
      "kcbio3-a-codom-20",
      "advanced",
      "Distinguish between codominance and incomplete dominance using one named example for each.",
      text([
        "codominance AB blood group both antigens expressed",
        "incomplete dominance pink four-o'clock flower intermediate phenotype",
        "codominance roan cattle sickle cell",
      ]),
      "In codominance both alleles are fully expressed — e.g. blood group AB produces both A and B antigens, or sickle cell trait produces both normal and sickled haemoglobin. In incomplete dominance the heterozygote is intermediate — e.g. a red × white four-o'clock cross gives pink flowers.",
      ["Give a correct example for each.", "State the phenotypic difference."],
    ),
  ],
});

const geneticEngineeringAndBiotechnology = makeConcept({
  slug: "genetic-engineering-and-biotechnology",
  title: "Genetic engineering and biotechnology",
  summary:
    "Describe the tools and applications of genetic engineering, including recombinant DNA technology, cloning and genetically modified organisms.",
  lesson: {
    objectives: [
      "Define genetic engineering and biotechnology",
      "Describe the role of restriction enzymes, ligase, plasmids and vectors",
      "Explain how recombinant DNA is made",
      "Give applications of genetic engineering in medicine, agriculture and industry",
    ],
    explanation: [
      "Biotechnology is the use of living organisms or their products for human benefit. Genetic engineering is the direct manipulation of an organism's DNA to introduce or remove specific genes. The key tools are restriction enzymes (which cut DNA at specific sites), DNA ligase (which joins DNA fragments), plasmids (small circular DNA molecules used as vectors) and host cells such as bacteria.",
      "To make recombinant DNA, a gene of interest is cut out with a restriction enzyme and inserted into a plasmid vector using ligase. The recombinant plasmid is introduced into a host cell such as a bacterium, which then produces the protein coded for by the inserted gene. This is how human insulin is produced by bacteria — the human insulin gene is inserted into E. coli, which is grown in fermenters to produce insulin.",
      "Other applications include genetically modified crops such as Bt cotton (which produces a bacterial toxin that kills insect pests) and Golden Rice (engineered to produce vitamin A). Cloning uses techniques such as nuclear transfer to produce genetically identical copies of an organism, as in Dolly the sheep. Traditional biotechnology includes fermentation to make bread, beer, yoghurt and antibiotics.",
    ],
    keyFacts: [
      {
        title: "Restriction enzyme",
        statement:
          "An enzyme that cuts DNA at specific recognition sites, producing sticky or blunt ends.",
      },
      {
        title: "DNA ligase",
        statement:
          "An enzyme that joins DNA fragments together, sealing the sugar-phosphate backbone.",
      },
      {
        title: "Plasmid",
        statement:
          "A small circular DNA molecule in bacteria, used as a vector to carry foreign genes.",
      },
      {
        title: "Recombinant DNA",
        statement:
          "DNA containing genes from more than one source, made by joining a foreign gene to a vector.",
      },
      {
        title: "Genetic modification",
        statement:
          "Introducing a foreign gene into an organism to give it a new or improved characteristic.",
      },
    ],
    workedExample: {
      problem:
        "Outline the steps used to produce human insulin using bacteria.",
      steps: [
        "Cut the human insulin gene from human DNA with a restriction enzyme.",
        "Cut a bacterial plasmid with the same enzyme and insert the insulin gene using ligase.",
        "Introduce the recombinant plasmid into E. coli bacteria.",
        "Grow the bacteria in fermenters; they produce human insulin which is harvested.",
      ],
      answer:
        "Human insulin is produced by bacteria carrying the recombinant insulin gene.",
    },
    commonMistakes: [
      "Confusing restriction enzymes (cut DNA) with DNA ligase (joins DNA)",
      "Thinking the host cell is the source of the gene — the gene comes from the donor organism",
      "Saying genetic engineering always produces identical clones — GMOs carry a new gene",
      "Forgetting that bacteria reproduce by binary fission, amplifying the recombinant plasmid",
    ],
    realLifeLink:
      "Diabetics inject insulin that is now mostly made by bacteria carrying the human insulin gene — before genetic engineering it was extracted painfully from animal pancreases.",
  },
  principles: [
    {
      kind: "definition",
      title: "Genetic engineering",
      statement:
        "The direct manipulation of an organism's DNA to introduce, remove or alter specific genes.",
    },
    {
      kind: "definition",
      title: "Vector",
      statement:
        "A DNA molecule such as a plasmid used to carry a foreign gene into a host cell.",
    },
    {
      kind: "law",
      title: "Recombinant DNA principle",
      statement:
        "A foreign gene inserted into a vector and host cell causes the host to produce the protein coded by that gene.",
    },
  ],
  questions: [
    q1(
      "kcbio3-a-ge-01",
      "foundation",
      "Genetic engineering is best defined as:",
      mcq(
        [
          "Breeding animals selectively",
          "Direct manipulation of DNA to introduce or alter genes",
          "Growing microorganisms in fermenters",
          "Cloning an entire organism",
        ],
        1,
      ),
      "Direct manipulation of DNA to introduce or alter genes",
      [
        "It works at the level of DNA.",
        "Selective breeding works at the level of whole organisms.",
      ],
    ),
    q1(
      "kcbio3-a-ge-02",
      "foundation",
      "Restriction enzymes are used in genetic engineering to:",
      mcq(
        [
          "Join DNA fragments",
          "Cut DNA at specific sites",
          "Copy DNA",
          "Separate proteins",
        ],
        1,
      ),
      "Cut DNA at specific sites",
      [
        "Restriction enzymes act as molecular scissors.",
        "They cut DNA at recognition sequences.",
      ],
    ),
    q1(
      "kcbio3-a-ge-03",
      "foundation",
      "The enzyme that joins DNA fragments together is:",
      mcq(["Restriction enzyme", "DNA ligase", "DNA polymerase", "Amylase"], 1),
      "DNA ligase",
      [
        "Ligase seals the sugar-phosphate backbone.",
        "It is the molecular glue of recombinant DNA.",
      ],
    ),
    q1(
      "kcbio3-a-ge-04",
      "foundation",
      "A plasmid is:",
      mcq(
        [
          "A type of virus",
          "A small circular DNA molecule used as a vector",
          "A protein hormone",
          "A plant cell wall",
        ],
        1,
      ),
      "A small circular DNA molecule used as a vector",
      [
        "Plasmids are found naturally in bacteria.",
        "They carry foreign genes into host cells.",
      ],
    ),
    q1(
      "kcbio3-a-ge-05",
      "foundation",
      "Recombinant DNA is DNA that:",
      mcq(
        [
          "Contains only human genes",
          "Contains genes from more than one source",
          "Is identical in all cells",
          "Cannot be copied",
        ],
        1,
      ),
      "Contains genes from more than one source",
      ["Recombinant means recombined.", "It joins a foreign gene to a vector."],
    ),
    q1(
      "kcbio3-a-ge-06",
      "standard",
      "In the production of human insulin by bacteria, the human insulin gene is first:",
      mcq(
        [
          "Inserted into a human cell",
          "Cut from human DNA using a restriction enzyme",
          "Copied by a ribosome",
          "Translated into protein",
        ],
        1,
      ),
      "Cut from human DNA using a restriction enzyme",
      [
        "The gene is excised with a restriction enzyme.",
        "It is then inserted into a plasmid vector.",
      ],
    ),
    q1(
      "kcbio3-a-ge-07",
      "standard",
      "The host cell commonly used to produce human insulin is:",
      mcq(
        [
          "A yeast cell",
          "E. coli bacterium",
          "A red blood cell",
          "A sperm cell",
        ],
        1,
      ),
      "E. coli bacterium",
      [
        "E. coli reproduces rapidly in fermenters.",
        "It can carry recombinant plasmids.",
      ],
    ),
    q1(
      "kcbio3-a-ge-08",
      "standard",
      "Bt cotton is genetically modified to produce:",
      mcq(
        [
          "Higher yields only",
          "A bacterial toxin that kills insect pests",
          "Vitamin A",
          "Drought resistance only",
        ],
        1,
      ),
      "A bacterial toxin that kills insect pests",
      [
        "Bt cotton carries a gene from Bacillus thuringiensis.",
        "It produces a toxin harmful to bollworm larvae.",
      ],
    ),
    q1(
      "kcbio3-a-ge-09",
      "standard",
      "Golden Rice has been genetically modified to produce:",
      mcq(["Vitamin C", "Vitamin A", "Vitamin D", "Protein"], 1),
      "Vitamin A",
      [
        "Golden Rice contains genes that produce beta-carotene.",
        "It was developed to combat vitamin A deficiency.",
      ],
    ),
    q1(
      "kcbio3-a-ge-10",
      "standard",
      "The organism produced by genetic engineering that was the first mammal cloned from an adult cell is:",
      mcq(
        [
          "Dolly the sheep",
          "Moo the cow",
          "Polly the parrot",
          "ANDi the monkey",
        ],
        0,
      ),
      "Dolly the sheep",
      [
        "Dolly was cloned in 1996 by nuclear transfer.",
        "She was genetically identical to her donor.",
      ],
    ),
    q1(
      "kcbio3-a-ge-11",
      "standard",
      "The role of a vector in genetic engineering is to:",
      mcq(
        [
          "Cut the foreign gene",
          "Carry the foreign gene into the host cell",
          "Translate the gene into protein",
          "Destroy the host cell",
        ],
        1,
      ),
      "Carry the foreign gene into the host cell",
      [
        "A vector transports the gene.",
        "Plasmids and viruses can act as vectors.",
      ],
    ),
    bq({
      key: "kcbio3-a-ge-12",
      difficulty: "standard",
      prompt: "Outline the steps involved in making recombinant DNA.",
      answer: text([
        "cut gene and plasmid with restriction enzyme",
        "insert gene into plasmid using ligase",
        "introduce recombinant plasmid into host cell",
      ]),
      finalAnswer:
        "Cut the gene of interest and a plasmid with the same restriction enzyme, join them with DNA ligase to form recombinant DNA, then introduce it into a host cell such as a bacterium.",
      steps: [
        [
          "Identify the cutting step.",
          "A restriction enzyme cuts both the foreign gene and the plasmid at matching sites.",
          "M1",
        ],
        [
          "Identify the joining step.",
          "DNA ligase joins the gene to the plasmid forming recombinant DNA.",
          "M1",
        ],
        [
          "Identify the delivery step.",
          "The recombinant plasmid is introduced into a host cell for expression.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-a-ge-13",
      "standard",
      "Fermentation is an example of:",
      mcq(
        [
          "Genetic engineering",
          "Traditional biotechnology",
          "Selective breeding",
          "Cloning",
        ],
        1,
      ),
      "Traditional biotechnology",
      [
        "Fermentation uses microorganisms to make products like bread, yoghurt and antibiotics.",
        "It does not involve altering DNA directly.",
      ],
    ),
    q1(
      "kcbio3-a-ge-14",
      "advanced",
      "Explain why bacteria are useful hosts for producing human proteins such as insulin.",
      text([
        "bacteria reproduce rapidly producing large amounts",
        "bacteria can carry recombinant plasmids with the human gene",
        "bacteria have the machinery to express the gene and secrete the protein",
      ]),
      "Bacteria reproduce rapidly by binary fission, so a single transformed bacterium produces millions of copies carrying the human insulin gene; the bacteria then express the gene and produce the protein, which is harvested from the culture.",
      [
        "Give the reproduction advantage.",
        "Explain how the gene is carried and expressed.",
      ],
    ),
    q1(
      "kcbio3-a-ge-15",
      "advanced",
      "Distinguish between traditional biotechnology and genetic engineering.",
      text([
        "traditional biotechnology uses organisms as they are",
        "genetic engineering alters the DNA of organisms",
        "fermentation is traditional, recombinant DNA is genetic engineering",
      ]),
      "Traditional biotechnology uses living organisms or their products as they naturally occur — for example fermentation to make bread or antibiotics. Genetic engineering directly manipulates DNA to introduce new genes, as in producing human insulin in bacteria or Bt cotton.",
      ["Define each term.", "Give a correct example for each."],
    ),
    q1(
      "kcbio3-a-ge-16",
      "advanced",
      "What is the advantage of producing human insulin in bacteria rather than extracting it from animals?",
      text([
        "it is cheaper and more hygienic",
        "bacteria produce human insulin identical to the natural hormone",
        "it avoids animal sources and can be produced in large quantities",
      ]),
      "Bacterial production is cheaper, more hygienic and scalable; the insulin produced is identical to human insulin because the gene inserted is human, avoiding the risk of contamination or differences found in animal-derived insulin.",
      [
        "Give economic/production advantages.",
        "Explain the purity/identity advantage.",
      ],
    ),
    q1(
      "kcbio3-a-ge-17",
      "advanced",
      "A gene for resistance to a disease is identified in a wild plant. Describe how it could be transferred to a crop plant by genetic engineering.",
      text([
        "cut the resistance gene with a restriction enzyme",
        "insert it into a plasmid vector and then into the crop plant",
        "the crop plant then expresses the resistance gene",
      ]),
      "The resistance gene is cut from the wild plant's DNA with a restriction enzyme, inserted into a vector (such as a plasmid or Ti plasmid of Agrobacterium) using ligase, the vector is introduced into the crop plant's cells, and the transformed plants are grown on to express the resistance gene.",
      [
        "Describe isolation of the gene.",
        "Describe insertion and expression in the crop.",
      ],
    ),
    q1(
      "kcbio3-a-ge-18",
      "advanced",
      "Give two potential benefits and two concerns about genetically modified crops.",
      text([
        "benefits higher yield pest resistance",
        "concerns unknown long-term effects gene transfer to wild plants",
        "benefits disease resistance reduced pesticide use",
      ]),
      "Benefits: GM crops can have higher yields, pest or disease resistance (reducing pesticide use), and improved nutritional content such as Golden Rice. Concerns: unknown long-term effects on health and the environment, gene transfer to wild relatives, and loss of biodiversity.",
      ["Give two correct benefits.", "Give two correct concerns."],
    ),
    q1(
      "kcbio3-a-ge-19",
      "advanced",
      "Explain the role of DNA ligase in the formation of recombinant DNA.",
      text([
        "it joins the foreign gene to the plasmid vector",
        "it seals the sugar-phosphate backbone forming continuous DNA",
        "it forms phosphodiester bonds between DNA fragments",
      ]),
      "DNA ligase catalyses the formation of phosphodiester bonds that join the foreign gene fragment to the cut plasmid vector, producing a continuous recombinant DNA molecule that can be replicated in the host cell.",
      ["State what ligase joins.", "Explain the chemical bond formed."],
    ),
    q1(
      "kcbio3-a-ge-20",
      "advanced",
      "Why are restriction enzymes described as 'molecular scissors'?",
      text([
        "they cut DNA at specific recognition sites",
        "they produce fragments with sticky ends for joining",
        "different enzymes cut at different sequences",
      ]),
      "Restriction enzymes cut DNA at precise, specific nucleotide sequences, acting like scissors that snip the DNA molecule at chosen points; the resulting fragments often have sticky ends that allow them to be joined to complementary fragments.",
      ["Explain the cutting action.", "Mention the sticky-end feature."],
    ),
  ],
});

const humanEvolutionEvidence = makeConcept({
  slug: "human-evolution-evidence",
  title: "Evidence for human evolution",
  summary:
    "Describe the fossil, biochemical and archaeological evidence for human evolution and outline the main stages in the evolution of modern humans.",
  lesson: {
    objectives: [
      "Describe the fossil evidence for human evolution",
      "Outline the main stages from Australopithecus to Homo sapiens",
      "Explain biochemical and archaeological evidence for evolution",
      "Describe the role of mutation and natural selection in human evolution",
    ],
    explanation: [
      "Fossils of early hominids found in Africa provide the main evidence for human evolution. Australopithecus (about 4 million years ago) walked upright but had a small brain. Homo habilis ('handy man', about 2.4 million years ago) made simple stone tools. Homo erectus ('upright man', about 1.9 million years ago) used fire and spread out of Africa. Homo sapiens (modern humans, about 300,000 years ago) evolved in Africa and spread across the world.",
      "Biochemical evidence shows that humans share many proteins and DNA sequences with other primates — for example, human and chimpanzee DNA is about 98% identical. Archaeological evidence includes stone tools, cave paintings and burial sites that show increasing brain size and cultural development over time.",
      "Human evolution is driven by mutation, which creates new alleles, and natural selection, which favours traits that improve survival and reproduction. For example, mutations that improved the ability to digest cooked food or cope with new environments were favoured as humans migrated into different climates.",
    ],
    keyFacts: [
      {
        title: "Australopithecus",
        statement:
          "Early hominid, about 4 million years old, walked upright but had a small brain.",
      },
      {
        title: "Homo habilis",
        statement:
          "About 2.4 million years old; made simple stone tools ('handy man').",
      },
      {
        title: "Homo erectus",
        statement:
          "About 1.9 million years old; used fire, made better tools, migrated out of Africa.",
      },
      {
        title: "Homo sapiens",
        statement:
          "Modern humans, about 300,000 years old; large brain, complex culture, spread worldwide.",
      },
      {
        title: "DNA similarity",
        statement:
          "Human and chimpanzee DNA is about 98% identical, evidence of common ancestry.",
      },
    ],
    workedExample: {
      problem:
        "A fossil skull has a large brain case, a flat face and is found with stone tools and evidence of fire. Which species is it most likely to be?",
      steps: [
        "Large brain and flat face suggest Homo sapiens.",
        "Stone tools and fire use fit Homo erectus or Homo sapiens; the modern features point to Homo sapiens.",
      ],
      answer: "Homo sapiens.",
    },
    commonMistakes: [
      "Thinking humans evolved from modern apes — humans and apes share a common ancestor",
      "Confusing the order of species — Australopithecus came first, then Homo habilis, erectus, sapiens",
      "Saying evolution happens to individuals — populations evolve, not individuals",
      "Forgetting that Africa is the birthplace of human evolution",
    ],
    realLifeLink:
      "The 'Out of Africa' theory explains why all living humans share mitochondrial DNA that can be traced back to a small population in Africa hundreds of thousands of years ago.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hominid",
      statement:
        "A member of the family Hominidae — humans and their extinct ancestors.",
    },
    {
      kind: "law",
      title: "Natural selection drives evolution",
      statement:
        "Traits that improve survival and reproduction become more common in a population over generations.",
    },
    {
      kind: "principle",
      title: "Common ancestry",
      statement:
        "Species that share a recent common ancestor show similar DNA, proteins and body structures.",
    },
  ],
  questions: [
    q1(
      "kcbio3-a-evo-01",
      "foundation",
      "The earliest known hominid genus is:",
      mcq(["Homo sapiens", "Australopithecus", "Homo erectus", "Pan"], 1),
      "Australopithecus",
      [
        "Australopithecus lived about 4 million years ago.",
        "It walked upright but had a small brain.",
      ],
    ),
    q1(
      "kcbio3-a-evo-02",
      "foundation",
      "Homo habilis is known as the 'handy man' because it:",
      mcq(
        [
          "Used fire",
          "Made simple stone tools",
          "Hunted with bows",
          "Wrote symbols",
        ],
        1,
      ),
      "Made simple stone tools",
      [
        "Homo habilis made the first stone tools.",
        "It lived about 2.4 million years ago.",
      ],
    ),
    q1(
      "kcbio3-a-evo-03",
      "foundation",
      "Which species of Homo first used fire and migrated out of Africa?",
      mcq(
        ["Australopithecus", "Homo habilis", "Homo erectus", "Homo sapiens"],
        2,
      ),
      "Homo erectus",
      [
        "Homo erectus used fire and spread beyond Africa.",
        "It lived about 1.9 million years ago.",
      ],
    ),
    q1(
      "kcbio3-a-evo-04",
      "foundation",
      "Modern humans belong to the species:",
      mcq(
        ["Homo habilis", "Homo erectus", "Homo sapiens", "Australopithecus"],
        2,
      ),
      "Homo sapiens",
      ["Homo sapiens means 'wise man'.", "It evolved about 300,000 years ago."],
    ),
    q1(
      "kcbio3-a-evo-05",
      "standard",
      "The main evidence for human evolution comes from:",
      mcq(
        [
          "Written records only",
          "Fossils, biochemical and archaeological evidence",
          "Oral traditions",
          "Modern human behaviour",
        ],
        1,
      ),
      "Fossils, biochemical and archaeological evidence",
      [
        "Fossils show body changes; DNA shows relationships; tools and art show culture.",
        "All three types of evidence support evolution.",
      ],
    ),
    q1(
      "kcbio3-a-evo-06",
      "standard",
      "Australopithecus differed from Homo sapiens mainly in that Australopithecus had:",
      mcq(
        [
          "A larger brain",
          "A smaller brain but walked upright",
          "No ability to walk",
          "A modern human body",
        ],
        1,
      ),
      "A smaller brain but walked upright",
      [
        "Australopithecus was bipedal but had a small brain.",
        "Brain size increased over evolutionary time.",
      ],
    ),
    q1(
      "kcbio3-a-evo-07",
      "standard",
      "The percentage of DNA that humans share with chimpanzees is approximately:",
      num(98, "%"),
      "about 98%",
      [
        "Human and chimpanzee DNA is about 98% identical.",
        "This supports the theory of common ancestry.",
      ],
    ),
    q1(
      "kcbio3-a-evo-08",
      "standard",
      "Which of the following is archaeological evidence for human evolution?",
      mcq(
        [
          "Stone tools and cave paintings",
          "DNA sequences",
          "Bone fossils",
          "Protein structures",
        ],
        0,
      ),
      "Stone tools and cave paintings",
      [
        "Artifacts are archaeological evidence.",
        "DNA and proteins are biochemical; bones are fossils.",
      ],
    ),
    q1(
      "kcbio3-a-evo-09",
      "standard",
      "The correct order of human evolution from oldest to most recent is:",
      mcq(
        [
          "Homo sapiens, Homo erectus, Homo habilis, Australopithecus",
          "Australopithecus, Homo habilis, Homo erectus, Homo sapiens",
          "Homo habilis, Australopithecus, Homo sapiens, Homo erectus",
          "Homo erectus, Australopithecus, Homo sapiens, Homo habilis",
        ],
        1,
      ),
      "Australopithecus, Homo habilis, Homo erectus, Homo sapiens",
      [
        "Australopithecus is oldest; Homo sapiens is most recent.",
        "The sequence follows increasing brain size and tool complexity.",
      ],
    ),
    q1(
      "kcbio3-a-evo-10",
      "standard",
      "The theory that all living humans originated in Africa is called:",
      mcq(
        [
          "The multiregional theory",
          "The Out of Africa theory",
          "The creation theory",
          "The neutral theory",
        ],
        1,
      ),
      "The Out of Africa theory",
      [
        "Fossil and genetic evidence supports African origins.",
        "Humans spread from Africa to the rest of the world.",
      ],
    ),
    q1(
      "kcbio3-a-evo-11",
      "standard",
      "The source of new alleles that drives evolution is:",
      mcq(["Natural selection", "Mutation", "Migration", "Extinction"], 1),
      "Mutation",
      [
        "Mutations create new alleles.",
        "Natural selection acts on existing variation.",
      ],
    ),
    bq({
      key: "kcbio3-a-evo-12",
      difficulty: "standard",
      prompt:
        "State two pieces of evidence that support the theory of evolution.",
      answer: text([
        "fossil evidence",
        "similar DNA/protein sequences",
        "similar body structures (homologous structures)",
        "archaeological evidence",
      ]),
      finalAnswer:
        "Fossils show a sequence of changing forms over time, and biochemical evidence (shared DNA and proteins) shows relationships between species — both support common ancestry.",
      steps: [
        [
          "Identify a fossil-based evidence.",
          "Fossils document intermediate forms such as Australopithecus to Homo sapiens.",
          "M1",
        ],
        [
          "Identify a biochemical or anatomical evidence.",
          "Similar DNA sequences or homologous structures indicate shared ancestry.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-a-evo-13",
      "standard",
      "Which feature shows the greatest increase during human evolution from Australopithecus to Homo sapiens?",
      mcq(
        ["Body size only", "Brain size", "Number of teeth", "Hair density"],
        1,
      ),
      "Brain size",
      [
        "Brain size tripled from Australopithecus to Homo sapiens.",
        "This allowed complex tool use and language.",
      ],
    ),
    q1(
      "kcbio3-a-evo-14",
      "advanced",
      "Explain how natural selection may have favoured the ability to control fire in human ancestors.",
      text([
        "fire allowed cooking making food easier to digest",
        "fire provided warmth and protection at night",
        "cooked food provided more energy supporting larger brains",
      ]),
      "Control of fire allowed ancestors to cook food, making it easier to digest and providing more energy; this supported the development of a larger brain and improved survival, so natural selection favoured individuals with the ability to use fire.",
      [
        "List survival advantages of fire.",
        "Explain how these advantages are passed on by natural selection.",
      ],
    ),
    q1(
      "kcbio3-a-evo-15",
      "advanced",
      "Distinguish between fossil evidence and biochemical evidence for evolution.",
      text([
        "fossils are preserved remains showing body structure",
        "biochemical evidence compares DNA and proteins",
        "fossils show changes over time, biochemistry shows relationships",
      ]),
      "Fossil evidence consists of preserved remains or impressions of ancient organisms that document changes in body structure over time. Biochemical evidence compares DNA sequences and protein structures between species to show how closely related they are.",
      ["Define each type.", "Give an example of each."],
    ),
    q1(
      "kcbio3-a-evo-16",
      "advanced",
      "Why is Africa considered the cradle of human evolution?",
      text([
        "the oldest hominid fossils are found in Africa",
        "humans evolved in Africa before spreading elsewhere",
        "genetic evidence shows all living humans descend from African populations",
      ]),
      "The oldest hominid fossils (Australopithecus) are found in Africa, and both fossil and genetic evidence show that modern humans evolved in Africa before migrating to other continents.",
      ["Cite fossil evidence.", "Cite genetic evidence."],
    ),
    q1(
      "kcbio3-a-evo-17",
      "advanced",
      "Explain the role of mutation in human evolution.",
      text([
        "mutations create new alleles",
        "natural selection acts on the variation produced by mutations",
        "beneficial mutations spread through populations",
      ]),
      "Mutations introduce new alleles into a population, creating genetic variation; natural selection then favours individuals carrying alleles that improve survival or reproduction, so beneficial mutations become more common over generations — this is the raw material of evolution.",
      ["Define mutation's role.", "Explain how natural selection acts on it."],
    ),
    q1(
      "kcbio3-a-evo-18",
      "advanced",
      "A fossil is found with a skull showing a brain case intermediate between Australopithecus and Homo sapiens, along with simple stone tools. Which species is it most likely to represent?",
      mcq(
        ["Australopithecus", "Homo habilis", "Homo erectus", "Pan troglodytes"],
        1,
      ),
      "Homo habilis",
      [
        "Simple stone tools were first made by Homo habilis.",
        "Intermediate brain size fits between Australopithecus and Homo sapiens.",
      ],
    ),
    q1(
      "kcbio3-a-evo-19",
      "advanced",
      "Describe two ways in which Homo sapiens differed from Homo erectus.",
      text([
        "Homo sapiens had a larger brain",
        "Homo sapiens made more complex tools and art",
        "Homo sapiens had a more rounded skull and smaller face",
      ]),
      "Homo sapiens had a larger brain capacity, a more rounded skull with a smaller face, and produced more sophisticated tools, art and culture than Homo erectus.",
      [
        "Give one anatomical difference.",
        "Give one cultural/behavioural difference.",
      ],
    ),
    q1(
      "kcbio3-a-evo-20",
      "advanced",
      "Explain why the theory of evolution does not contradict religious beliefs for many people.",
      text([
        "many see evolution as the mechanism of divine creation",
        "science describes how, not why",
        "evolution is compatible with belief in a creator for some",
      ]),
      "The theory of evolution explains the mechanism by which species change over time but does not address ultimate questions of purpose or creation; many people reconcile the two by viewing evolution as the process through which life developed, whether guided or not.",
      [
        "Clarify what science explains.",
        "Acknowledge the compatibility viewpoint.",
      ],
    ),
  ],
});

const aerobicAndAnaerobicRespiration = makeConcept({
  slug: "aerobic-and-anaerobic-respiration",
  title: "Aerobic and anaerobic respiration",
  summary:
    "Describe the stages of aerobic respiration, compare it with anaerobic respiration, and calculate ATP yield.",
  lesson: {
    objectives: [
      "Describe the stages of aerobic respiration",
      "Distinguish aerobic from anaerobic respiration",
      "Explain lactic acid and alcoholic fermentation",
      "Calculate the ATP yield of respiration",
    ],
    explanation: [
      "Aerobic respiration releases energy from glucose in the presence of oxygen. It occurs in three stages: glycolysis in the cytoplasm (glucose is broken into two pyruvate molecules, producing 2 ATP), the Krebs cycle in the mitochondria (pyruvate is broken down further, releasing carbon dioxide and hydrogen atoms), and the electron transport chain on the inner mitochondrial membrane (hydrogen atoms combine with oxygen to form water, releasing most of the ATP — about 34 ATP). The total yield is about 36-38 ATP per glucose molecule.",
      "Anaerobic respiration releases energy without oxygen. In muscles, when oxygen is short during vigorous exercise, glucose is broken down to pyruvate (glycolysis) and then pyruvate is converted to lactic acid, producing only 2 ATP. In yeast and some bacteria, pyruvate is converted to ethanol and carbon dioxide — alcoholic fermentation — also producing 2 ATP.",
      "Aerobic respiration is far more efficient because it fully oxidises glucose, releasing about 36-38 ATP. Anaerobic respiration is used as a temporary measure when oxygen is lacking, and lactic acid must later be broken down in the presence of oxygen (oxygen debt).",
    ],
    keyFacts: [
      {
        title: "Aerobic respiration",
        statement:
          "Glucose + oxygen → carbon dioxide + water + about 38 ATP. Occurs in cytoplasm and mitochondria.",
      },
      {
        title: "Anaerobic respiration",
        statement:
          "Glucose → lactic acid (animals) or ethanol + CO2 (yeast/bacteria) + 2 ATP. No oxygen needed.",
      },
      {
        title: "Glycolysis",
        statement:
          "First stage of respiration in the cytoplasm; glucose → 2 pyruvate + 2 ATP.",
      },
      {
        title: "Krebs cycle",
        statement:
          "Second stage in the mitochondria; pyruvate is oxidised producing CO2 and hydrogen atoms.",
      },
      {
        title: "Electron transport chain",
        statement:
          "Final stage on the inner mitochondrial membrane; hydrogen + oxygen → water + most of the ATP.",
      },
      {
        title: "Oxygen debt",
        statement:
          "Extra oxygen needed after exercise to break down accumulated lactic acid.",
      },
    ],
    workedExample: {
      problem:
        "How many ATP molecules are produced from one glucose molecule in aerobic respiration compared with anaerobic respiration in muscles?",
      steps: [
        "Aerobic respiration produces about 36-38 ATP per glucose.",
        "Anaerobic respiration produces only 2 ATP per glucose.",
        "Aerobic respiration is about 18-19 times more efficient.",
      ],
      answer: "About 38 ATP aerobically vs 2 ATP anaerobically.",
    },
    commonMistakes: [
      "Thinking anaerobic respiration produces no ATP — it produces 2 ATP",
      "Saying lactic acid is a waste product that is harmless — it causes muscle fatigue and must be removed",
      "Forgetting that yeast produces ethanol and CO2, not lactic acid",
      "Saying the Krebs cycle occurs in the cytoplasm — it occurs in the mitochondria",
    ],
    realLifeLink:
      "Bread rises and beer ferments because yeast respires anaerobically, producing CO2 gas and ethanol; after a sprint you breathe heavily to pay off the oxygen debt.",
  },
  principles: [
    {
      kind: "definition",
      title: "Aerobic respiration",
      statement:
        "The complete oxidation of glucose using oxygen to release about 38 ATP, occurring in the cytoplasm and mitochondria.",
    },
    {
      kind: "definition",
      title: "Anaerobic respiration",
      statement:
        "The partial breakdown of glucose without oxygen, producing lactic acid in animals or ethanol and CO2 in yeast, releasing 2 ATP.",
    },
    {
      kind: "formula",
      title: "Aerobic respiration equation",
      statement: "C6H12O6 + 6O2 -> 6CO2 + 6H2O + energy (about 38 ATP).",
    },
    {
      kind: "formula",
      title: "Anaerobic respiration equations",
      statement:
        "Animals: C6H12O6 -> 2C3H6O3 + 2ATP. Yeast: C6H12O6 -> 2C2H5OH + 2CO2 + 2ATP.",
    },
    {
      kind: "law",
      title: "Efficiency of respiration",
      statement:
        "Aerobic respiration releases about 19 times more ATP per glucose than anaerobic respiration.",
    },
  ],
  questions: [
    q1(
      "kcbio3-a-resp-01",
      "foundation",
      "The word equation for aerobic respiration is:",
      text([
        "glucose + oxygen -> carbon dioxide + water + energy",
        "glucose + oxygen -> lactic acid + energy",
        "glucose -> ethanol + carbon dioxide + energy",
        "oxygen + water -> glucose + energy",
      ]),
      "Glucose + oxygen → carbon dioxide + water + energy",
      [
        "Aerobic means with oxygen.",
        "Complete oxidation produces CO2 and water.",
      ],
    ),
    q1(
      "kcbio3-a-resp-02",
      "foundation",
      "The site of aerobic respiration in the cell is the:",
      mcq(["Cytoplasm only", "Mitochondria", "Nucleus", "Ribosome"], 1),
      "Mitochondria",
      [
        "Glycolysis occurs in the cytoplasm.",
        "The Krebs cycle and electron transport chain occur in the mitochondria.",
      ],
    ),
    q1(
      "kcbio3-a-resp-03",
      "foundation",
      "The first stage of respiration, which occurs in the cytoplasm, is called:",
      mcq(
        ["Krebs cycle", "Glycolysis", "Electron transport", "Fermentation"],
        1,
      ),
      "Glycolysis",
      [
        "Glycolysis breaks glucose into pyruvate.",
        "It produces 2 ATP and occurs in the cytoplasm.",
      ],
    ),
    q1(
      "kcbio3-a-resp-04",
      "foundation",
      "Anaerobic respiration in animal muscles produces:",
      mcq(
        [
          "Ethanol and carbon dioxide",
          "Lactic acid",
          "Only water",
          "Citric acid",
        ],
        1,
      ),
      "Lactic acid",
      [
        "Muscles convert pyruvate to lactic acid without oxygen.",
        "This causes muscle fatigue.",
      ],
    ),
    q1(
      "kcbio3-a-resp-05",
      "foundation",
      "Anaerobic respiration in yeast produces:",
      mcq(
        [
          "Lactic acid",
          "Ethanol and carbon dioxide",
          "Only water",
          "Lactic acid and ethanol",
        ],
        1,
      ),
      "Ethanol and carbon dioxide",
      [
        "Yeast carries out alcoholic fermentation.",
        "The CO2 makes bread rise and the ethanol makes beer.",
      ],
    ),
    q1(
      "kcbio3-a-resp-06",
      "standard",
      "The approximate ATP yield from one glucose molecule in aerobic respiration is:",
      num(38, "ATP"),
      "about 38 ATP",
      [
        "Glycolysis gives 2 ATP, Krebs cycle gives 2 ATP, and the electron transport chain gives about 34 ATP.",
        "Total is about 36-38 ATP.",
      ],
    ),
    q1(
      "kcbio3-a-resp-07",
      "standard",
      "The approximate ATP yield from one glucose molecule in anaerobic respiration is:",
      num(2, "ATP"),
      "2 ATP",
      [
        "Only glycolysis occurs without oxygen.",
        "Glycolysis produces 2 ATP per glucose.",
      ],
    ),
    q1(
      "kcbio3-a-resp-08",
      "standard",
      "The Krebs cycle occurs in which part of the cell?",
      mcq(["Cytoplasm", "Mitochondria", "Nucleus", "Cell membrane"], 1),
      "Mitochondria",
      [
        "The Krebs cycle takes place in the mitochondrial matrix.",
        "Glycolysis is the only stage in the cytoplasm.",
      ],
    ),
    q1(
      "kcbio3-a-resp-09",
      "standard",
      "The electron transport chain is located on:",
      mcq(
        [
          "The outer mitochondrial membrane",
          "The inner mitochondrial membrane",
          "The nuclear membrane",
          "The cell surface membrane",
        ],
        1,
      ),
      "The inner mitochondrial membrane",
      [
        "The inner membrane has the electron carriers and ATP synthase.",
        "Most ATP is made here by oxidative phosphorylation.",
      ],
    ),
    q1(
      "kcbio3-a-resp-10",
      "standard",
      "When muscles are exercised vigorously and oxygen supply is insufficient, they respire:",
      mcq(
        [
          "Aerobically only",
          "Anaerobically producing lactic acid",
          "By photosynthesis",
          "By fermentation",
        ],
        1,
      ),
      "Anaerobically producing lactic acid",
      [
        "Oxygen shortage forces anaerobic respiration.",
        "Lactic acid accumulates causing fatigue.",
      ],
    ),
    q1(
      "kcbio3-a-resp-11",
      "standard",
      "The oxygen debt is:",
      mcq(
        [
          "The amount of oxygen stored in muscles",
          "Extra oxygen needed to break down lactic acid after exercise",
          "The oxygen used in photosynthesis",
          "A lack of oxygen in the blood",
        ],
        1,
      ),
      "Extra oxygen needed to break down lactic acid after exercise",
      [
        "After anaerobic respiration, lactic acid must be oxidised.",
        "Heavy breathing after exercise pays off this debt.",
      ],
    ),
    bq({
      key: "kcbio3-a-resp-12",
      difficulty: "standard",
      prompt:
        "Compare aerobic and anaerobic respiration in terms of oxygen requirement, ATP yield and products.",
      answer: text([
        "aerobic needs oxygen produces about 38 ATP",
        "anaerobic no oxygen produces 2 ATP",
        "aerobic produces CO2 and water anaerobic produces lactic acid or ethanol",
      ]),
      finalAnswer:
        "Aerobic respiration requires oxygen, produces about 38 ATP and releases CO2 and water; anaerobic respiration does not require oxygen, produces only 2 ATP and releases lactic acid (animals) or ethanol and CO2 (yeast).",
      steps: [
        [
          "Compare oxygen requirement.",
          "Aerobic needs oxygen; anaerobic does not.",
          "M1",
        ],
        ["Compare ATP yield.", "Aerobic ~38 ATP; anaerobic 2 ATP.", "M1"],
        [
          "Compare products.",
          "Aerobic: CO2 + water; anaerobic: lactic acid or ethanol + CO2.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-a-resp-13",
      "standard",
      "Lactic acid produced during anaerobic respiration in muscles is eventually:",
      mcq(
        [
          "Excreted unchanged in urine",
          "Broken down in the presence of oxygen",
          "Converted to glucose only",
          "Stored permanently in muscles",
        ],
        1,
      ),
      "Broken down in the presence of oxygen",
      [
        "Lactic acid is oxidised to CO2 and water when oxygen is available.",
        "This is why oxygen debt must be repaid.",
      ],
    ),
    q1(
      "kcbio3-a-resp-14",
      "advanced",
      "Explain why aerobic respiration is more efficient than anaerobic respiration.",
      text([
        "glucose is completely oxidised releasing more energy",
        "all three stages including electron transport chain occur",
        "about 38 ATP produced versus only 2 ATP",
      ]),
      "Aerobic respiration completely oxidises glucose through glycolysis, the Krebs cycle and the electron transport chain, releasing about 38 ATP per glucose. Anaerobic respiration only performs glycolysis and produces just 2 ATP because the energy-rich pyruvate is not fully oxidised.",
      ["Explain the completeness of oxidation.", "Compare ATP yields."],
    ),
    q1(
      "kcbio3-a-resp-15",
      "advanced",
      "Describe the fate of pyruvate in (a) aerobic respiration and (b) anaerobic respiration in muscles.",
      text([
        "aerobic pyruvate enters mitochondria for Krebs cycle",
        "anaerobic pyruvate is converted to lactic acid",
        "aerobic pyruvate is oxidised anaerobic is reduced",
      ]),
      "(a) In aerobic respiration pyruvate enters the mitochondria and is oxidised in the Krebs cycle to release CO2 and hydrogen atoms. (b) In anaerobic respiration pyruvate is reduced to lactic acid in the cytoplasm when oxygen is absent.",
      ["Describe aerobic fate.", "Describe anaerobic fate."],
    ),
    q1(
      "kcbio3-a-resp-16",
      "advanced",
      "If 10 glucose molecules are respired anaerobically in yeast, how many ATP molecules and how many ethanol molecules are produced?",
      num(20, "ATP"),
      "20 ATP and 20 ethanol molecules",
      [
        "Each glucose gives 2 ATP anaerobically.",
        "Each glucose gives 2 ethanol molecules → 10 × 2 = 20.",
      ],
    ),
    q1(
      "kcbio3-a-resp-17",
      "advanced",
      "Why do bread dough and beer rely on anaerobic respiration?",
      text([
        "yeast produces carbon dioxide making dough rise",
        "yeast produces ethanol used in brewing",
        "anaerobic respiration does not require oxygen",
      ]),
      "Yeast carries out alcoholic fermentation anaerobically, producing carbon dioxide that makes bread dough rise and ethanol that gives beer its alcohol content; no oxygen is needed for this process.",
      [
        "Identify the products and their uses.",
        "Explain why anaerobic conditions are needed.",
      ],
    ),
    q1(
      "kcbio3-a-resp-18",
      "advanced",
      "Explain the role of oxygen in aerobic respiration.",
      text([
        "oxygen is the final electron acceptor in the electron transport chain",
        "oxygen combines with hydrogen to form water",
        "without oxygen the electron transport chain stops and little ATP is made",
      ]),
      "In aerobic respiration oxygen acts as the final electron acceptor in the electron transport chain; it combines with hydrogen ions to form water. Without oxygen this final stage cannot proceed, so most ATP is not produced.",
      ["State oxygen's role.", "Explain the consequence of oxygen lack."],
    ),
    q1(
      "kcbio3-a-resp-19",
      "advanced",
      "During a 400 m sprint, a runner's muscles respire anaerobically. Explain why the runner continues to breathe heavily for several minutes after finishing the race.",
      text([
        "lactic acid accumulated during anaerobic respiration",
        "extra oxygen is needed to oxidise the lactic acid",
        "the runner is repaying the oxygen debt",
      ]),
      "During the sprint the muscles respired anaerobically and accumulated lactic acid. After the race the runner breathes heavily to take in extra oxygen needed to oxidise the lactic acid to CO2 and water — this is repaying the oxygen debt.",
      ["Identify the cause.", "Explain the recovery process."],
    ),
    q1(
      "kcbio3-a-resp-20",
      "advanced",
      "Calculate the energy efficiency if glucose contains 2870 kJ of energy and aerobic respiration releases about 38 ATP molecules (each ATP stores about 30.5 kJ).",
      num(41, "%"),
      "about 41%",
      [
        "38 ATP × 30.5 kJ = 1159 kJ released.",
        "1159 / 2870 × 100 = 40.4% ≈ 41%.",
      ],
    ),
  ],
});

const gasExchangeAndBreathingRegulation = makeConcept({
  slug: "gas-exchange-and-breathing-regulation",
  title: "Gaseous exchange and breathing regulation",
  summary:
    "Describe the structure of the alveoli, the mechanism of breathing and how the rate of breathing is regulated by carbon dioxide levels.",
  lesson: {
    objectives: [
      "Describe the structure and function of the alveoli",
      "Explain the mechanism of inspiration and expiration",
      "Explain how breathing rate is regulated",
      "Relate breathing rate to physical activity and health",
    ],
    explanation: [
      "The alveoli are tiny air sacs at the end of the bronchioles where gaseous exchange occurs. Their walls are one cell thick and are surrounded by a dense network of capillaries. Oxygen diffuses from the air in the alveoli into the blood, while carbon dioxide diffuses from the blood into the alveoli to be breathed out. The large surface area and thin walls maximise the rate of diffusion.",
      "Breathing is driven by the diaphragm and intercostal muscles. During inspiration the diaphragm contracts and flattens while the external intercostal muscles contract, increasing the volume of the thoracic cavity and decreasing pressure — air is drawn in. During expiration the muscles relax, the diaphragm domes up, volume decreases and pressure increases — air is forced out.",
      "The rate of breathing is controlled by the medulla oblongata in the brainstem. Chemoreceptors detect changes in blood carbon dioxide and oxygen levels. When CO2 rises (as during exercise), the breathing rate and depth increase to remove it. The body is most sensitive to CO2 levels, not oxygen — this is why people can hold their breath for a while but must eventually breathe when CO2 builds up.",
    ],
    keyFacts: [
      {
        title: "Alveolus",
        statement:
          "Tiny air sac where gaseous exchange occurs; one-cell-thick walls surrounded by capillaries.",
      },
      {
        title: "Inspiration",
        statement:
          "Active process: diaphragm contracts and flattens, external intercostals contract, thoracic volume increases, air enters.",
      },
      {
        title: "Expiration",
        statement:
          "Usually passive: muscles relax, diaphragm domes, thoracic volume decreases, air is forced out.",
      },
      {
        title: "Respiratory centre",
        statement:
          "In the medulla oblongata; responds mainly to blood CO2 levels detected by chemoreceptors.",
      },
      {
        title: "Tidal volume",
        statement:
          "The volume of air moved in and out of the lungs in one normal breath.",
      },
    ],
    workedExample: {
      problem: "Why does breathing rate increase during exercise?",
      steps: [
        "Exercise produces more CO2 through respiration.",
        "CO2 is detected by chemoreceptors.",
        "The respiratory centre increases breathing rate and depth to remove excess CO2.",
      ],
      answer: "To remove the extra carbon dioxide produced during exercise.",
    },
    commonMistakes: [
      "Saying oxygen controls breathing rate — it is mainly carbon dioxide that is sensed",
      "Thinking expiration is always active — it is usually passive",
      "Confusing inspiration and expiration — inspiration is active, expiration is passive",
      "Saying alveoli are in the bronchi — they are at the end of the bronchioles",
    ],
    realLifeLink:
      "Divers must train to manage CO2 buildup; holding breath too long causes CO2 to rise, triggering an urgent urge to breathe even if oxygen is still available.",
  },
  principles: [
    {
      kind: "definition",
      title: "Gaseous exchange",
      statement:
        "The diffusion of oxygen into the blood and carbon dioxide out of the blood across the alveolar walls.",
    },
    {
      kind: "definition",
      title: "Alveolus",
      statement:
        "A microscopic air sac in the lung where gaseous exchange between air and blood occurs.",
    },
    {
      kind: "law",
      title: "Breathing regulation",
      statement:
        "The respiratory centre in the medulla oblongata increases breathing rate and depth when blood CO2 rises.",
    },
  ],
  questions: [
    q1(
      "kcbio3-a-gas-01",
      "foundation",
      "Gaseous exchange in humans occurs in the:",
      mcq(["Bronchi", "Alveoli", "Trachea", "Larynx"], 1),
      "Alveoli",
      [
        "Alveoli are the site of gaseous exchange.",
        "They have thin walls and dense capillary networks.",
      ],
    ),
    q1(
      "kcbio3-a-gas-02",
      "foundation",
      "The wall of an alveolus is:",
      mcq(
        [
          "Several cells thick",
          "One cell thick",
          "Two cells thick",
          "Muscular",
        ],
        1,
      ),
      "One cell thick",
      [
        "Thin walls allow rapid diffusion.",
        "Each alveolus is surrounded by capillaries.",
      ],
    ),
    q1(
      "kcbio3-a-gas-03",
      "foundation",
      "During inspiration, the diaphragm:",
      mcq(
        [
          "Relaxes and domes up",
          "Contracts and flattens",
          "Stays still",
          "Moves up",
        ],
        1,
      ),
      "Contracts and flattens",
      [
        "Contraction of the diaphragm increases thoracic volume.",
        "This lowers pressure and draws air in.",
      ],
    ),
    q1(
      "kcbio3-a-gas-04",
      "foundation",
      "During normal (quiet) breathing, expiration is:",
      mcq(
        [
          "An active process",
          "A passive process",
          "Controlled by the brain",
          "Very slow",
        ],
        1,
      ),
      "A passive process",
      [
        "The muscles relax and elastic recoil pushes air out.",
        "Inspiration is the active phase.",
      ],
    ),
    q1(
      "kcbio3-a-gas-05",
      "foundation",
      "The main gas that stimulates an increase in breathing rate is:",
      mcq(["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 1),
      "Carbon dioxide",
      [
        "Chemoreceptors detect rising CO2 levels.",
        "CO2 is the main trigger for breathing.",
      ],
    ),
    q1(
      "kcbio3-a-gas-06",
      "standard",
      "Oxygen moves from the alveoli into the blood by:",
      mcq(["Active transport", "Diffusion", "Osmosis", "Bulk transport"], 1),
      "Diffusion",
      [
        "Oxygen diffuses down its concentration gradient.",
        "Alveolar O2 is higher than blood O2.",
      ],
    ),
    q1(
      "kcbio3-a-gas-07",
      "standard",
      "The breathing rate is controlled by the:",
      mcq(["Cerebrum", "Medulla oblongata", "Cerebellum", "Hypothalamus"], 1),
      "Medulla oblongata",
      [
        "The respiratory centre is in the medulla.",
        "It responds to blood gas levels.",
      ],
    ),
    q1(
      "kcbio3-a-gas-08",
      "standard",
      "During inspiration, the pressure inside the thoracic cavity:",
      mcq(["Increases", "Decreases", "Stays the same", "Becomes zero"], 1),
      "Decreases",
      [
        "Volume increases, so pressure decreases.",
        "Air flows in down the pressure gradient.",
      ],
    ),
    q1(
      "kcbio3-a-gas-09",
      "standard",
      "The volume of air breathed in and out in one normal breath is called the:",
      mcq(
        ["Vital capacity", "Tidal volume", "Residual volume", "Dead space"],
        1,
      ),
      "Tidal volume",
      [
        "Tidal volume is the normal breath volume.",
        "Vital capacity is the maximum amount.",
      ],
    ),
    q1(
      "kcbio3-a-gas-10",
      "standard",
      "Which muscles are mainly responsible for inspiration?",
      mcq(
        [
          "Abdominal muscles",
          "Diaphragm and external intercostal muscles",
          "Internal intercostal muscles",
          "Heart muscles",
        ],
        1,
      ),
      "Diaphragm and external intercostal muscles",
      [
        "The diaphragm contracts and flattens.",
        "External intercostals lift the ribs.",
      ],
    ),
    q1(
      "kcbio3-a-gas-11",
      "standard",
      "Chemoreceptors that detect blood gas levels are found in the:",
      mcq(
        [
          "Alveoli",
          "Medulla oblongata and carotid bodies",
          "Bronchi",
          "Diaphragm",
        ],
        1,
      ),
      "Medulla oblongata and carotid bodies",
      [
        "Central chemoreceptors are in the medulla.",
        "Peripheral chemoreceptors are in the carotid bodies.",
      ],
    ),
    bq({
      key: "kcbio3-a-gas-12",
      difficulty: "standard",
      prompt: "Describe the mechanism of inspiration.",
      answer: text([
        "diaphragm contracts and flattens",
        "external intercostal muscles contract",
        "thoracic volume increases pressure decreases air enters",
      ]),
      finalAnswer:
        "During inspiration the diaphragm contracts and flattens while the external intercostal muscles contract, increasing the volume of the thoracic cavity; the decreased pressure draws air into the lungs.",
      steps: [
        [
          "Identify muscle actions.",
          "Diaphragm contracts/flattens; external intercostals contract.",
          "M1",
        ],
        [
          "Explain volume and pressure change.",
          "Thoracic volume increases, pressure decreases.",
          "M1",
        ],
        ["State the result.", "Air is drawn into the lungs.", "A1"],
      ],
    }),
    q1(
      "kcbio3-a-gas-13",
      "standard",
      "The alveoli are surrounded by a dense network of:",
      mcq(["Neurons", "Capillaries", "Lymph vessels", "Bronchioles"], 1),
      "Capillaries",
      [
        "Capillaries carry blood for gas exchange.",
        "The thin walls of alveoli and capillaries allow rapid diffusion.",
      ],
    ),
    q1(
      "kcbio3-a-gas-14",
      "advanced",
      "Explain why the body responds more strongly to rising CO2 than to falling O2 levels.",
      text([
        "CO2 is the main stimulus detected by chemoreceptors",
        "oxygen levels remain fairly constant even when breathing is reduced",
        "CO2 affects blood pH which is critical for enzyme function",
      ]),
      "Chemoreceptors are most sensitive to CO2 because it lowers blood pH; even a small rise in CO2 strongly stimulates breathing, whereas oxygen levels can fall significantly before triggering a response. This ensures adequate ventilation before oxygen becomes critically low.",
      [
        "Identify the main stimulus.",
        "Explain the pH connection and safety advantage.",
      ],
    ),
    q1(
      "kcbio3-a-gas-15",
      "advanced",
      "Describe the changes in pressure and volume in the thoracic cavity during inspiration and expiration.",
      text([
        "inspiration volume increases pressure decreases",
        "expiration volume decreases pressure increases",
        "air moves from high to low pressure",
      ]),
      "During inspiration thoracic volume increases and pressure decreases, drawing air in. During expiration volume decreases and pressure increases, forcing air out. Air always moves from high pressure to low pressure.",
      ["Describe inspiration changes.", "Describe expiration changes."],
    ),
    q1(
      "kcbio3-a-gas-16",
      "advanced",
      "Explain why a person who holds their breath eventually feels an overwhelming urge to breathe even though oxygen is still available in the blood.",
      text([
        "carbon dioxide accumulates in the blood",
        "rising CO2 stimulates the respiratory centre",
        "the urge is triggered by CO2 not oxygen lack",
      ]),
      "While holding breath, CO2 produced by respiration accumulates in the blood. Chemoreceptors detect the rising CO2 and signal the respiratory centre to stimulate breathing; the urge comes from CO2 buildup, not oxygen shortage.",
      ["Identify the accumulating gas.", "Explain the trigger mechanism."],
    ),
    bq({
      key: "kcbio3-a-gas-17",
      difficulty: "advanced",
      prompt:
        "How does the structure of the alveoli maximise the rate of gaseous exchange?",
      answer: text([
        "large surface area from millions of tiny sacs",
        "thin one-cell walls allow short diffusion distance",
        "dense capillary network maintains concentration gradient",
      ]),
      finalAnswer:
        "The lungs contain hundreds of millions of alveoli giving a huge surface area; each alveolus has one-cell-thick walls so gases diffuse over a very short distance; and the surrounding capillary network constantly carries away oxygen and brings carbon dioxide, maintaining steep concentration gradients.",
      steps: [
        ["Give the surface area advantage."],
        ["Give the thin-wall advantage."],
        ["Give the blood-flow advantage."],
      ],
    }),
    q1(
      "kcbio3-a-gas-18",
      "advanced",
      "Explain the role of the intercostal muscles in breathing.",
      text([
        "external intercostals contract during inspiration lifting ribs",
        "internal intercostals contract during forced expiration",
        "they change the volume of the thoracic cavity",
      ]),
      "The external intercostal muscles contract during inspiration, lifting the ribs and increasing thoracic volume. The internal intercostal muscles contract during forced expiration, lowering the ribs and decreasing thoracic volume. Together with the diaphragm they control the mechanics of breathing.",
      [
        "Describe external intercostal role.",
        "Describe internal intercostal role.",
      ],
    ),
    q1(
      "kcbio3-a-gas-19",
      "advanced",
      "A patient has damaged medulla oblongata. Predict the effect on breathing and explain why.",
      text([
        "breathing becomes irregular or stops",
        "the respiratory centre is damaged",
        "the body cannot respond appropriately to CO2 levels",
      ]),
      "Damage to the medulla oblongata destroys the respiratory centre, so breathing becomes irregular, inadequate or may stop entirely, because the body can no longer regulate breathing rate in response to blood CO2 and O2 levels.",
      ["Identify the damaged structure.", "Explain the consequence."],
    ),
    q1(
      "kcbio3-a-gas-20",
      "advanced",
      "Compare the composition of inspired air, alveolar air and expired air.",
      text([
        "inspired air ~21% oxygen 0.04% CO2",
        "alveolar air ~14% oxygen 4% CO2",
        "expired air ~16% oxygen 4% CO2",
      ]),
      "Inspired air is about 21% oxygen and 0.04% CO2 (atmospheric air). Alveolar air has about 14% oxygen and 4% CO2 due to gas exchange. Expired air has about 16% oxygen and 4% CO2 — it is a mixture of alveolar air and dead-space air.",
      [
        "Give approximate percentages for inspired air.",
        "Give approximate percentages for alveolar/expired air.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand exports                                                       */
/* ------------------------------------------------------------------ */

export const kcseBioF3ExpandA: StrandSeed[] = [
  {
    slug: "cell-division-and-genetics",
    title: "Cell Division and Genetics",
    subStrands: [
      {
        slug: "chromosomes-and-cell-division",
        title: "Chromosomes and cell division",
        description:
          "The structure of chromosomes and the stages and significance of mitosis and meiosis.",
        concepts: [chromosomesAndCellDivision],
      },
      {
        slug: "patterns-of-inheritance",
        title: "Patterns of inheritance",
        description:
          "Monohybrid and dihybrid crosses, codominance, incomplete dominance and non-Mendelian inheritance.",
        concepts: [
          monohybridAndDihybridCrosses,
          codominanceAndIncompleteDominance,
        ],
      },
      {
        slug: "genetic-engineering",
        title: "Genetic engineering",
        description:
          "Recombinant DNA technology, cloning, GMOs and applications of biotechnology.",
        concepts: [geneticEngineeringAndBiotechnology],
      },
    ],
  },
  {
    slug: "evolution",
    title: "Evolution",
    subStrands: [
      {
        slug: "human-evolution",
        title: "Human evolution",
        description:
          "Fossil, biochemical and archaeological evidence for human evolution and the main stages from Australopithecus to Homo sapiens.",
        concepts: [humanEvolutionEvidence],
      },
    ],
  },
  {
    slug: "respiration",
    title: "Respiration",
    subStrands: [
      {
        slug: "cellular-respiration",
        title: "Cellular respiration",
        description:
          "Aerobic and anaerobic respiration, their stages, products and ATP yields.",
        concepts: [aerobicAndAnaerobicRespiration],
      },
      {
        slug: "gaseous-exchange",
        title: "Gaseous exchange",
        description:
          "Alveolar structure, the mechanism of breathing and the regulation of breathing rate.",
        concepts: [gasExchangeAndBreathingRegulation],
      },
    ],
  },
];
