import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 11 Biology, expansion strand B.
 * Covers topics not in genetics, cell_biology or ecology strands:
 * molecular genetics (DNA replication, transcription, translation, mutation),
 * biotechnology, immunology, homeostasis, nutrient cycles, population ecology.
 * All question keys are prefixed bio11b-. */

const nitrogenTable = table(
  ["Process", "What happens", "Where it occurs"],
  [
    ["Nitrogen fixation", "N2 gas converted to ammonia/nitrates", "Rhizobium in root nodules, lightning"],
    ["Ammonification", "Decomposers convert proteins to ammonia", "Soil by bacteria and fungi"],
    ["Nitrification", "Ammonia oxidised to nitrites then nitrates", "Nitrosomonas and Nitrobacter in soil"],
    ["Denitrification", "Nitrates reduced back to N2 gas", "Pseudomonas in waterlogged soil"],
  ],
  "The main processes of the nitrogen cycle",
);

const carbonTable = table(
  ["Process", "Direction of carbon", "Where it occurs"],
  [
    ["Photosynthesis", "CO2 taken in, fixed into glucose", "Chloroplasts of green plants"],
    ["Respiration", "Glucose broken down, CO2 released", "Mitochondria of all organisms"],
    ["Decomposition", "Dead matter broken down, CO2 released", "Decomposers in soil"],
    ["Combustion", "Fossil fuels and wood burned, CO2 released", "Fires and engines"],
  ],
  "Carbon movement between atmosphere and living things",
);

const immuneTable = table(
  ["Cell type", "Main role", "How it acts"],
  [
    ["Phagocyte", "Engulfs pathogens", "Envelops and digests microbes"],
    ["B lymphocyte", "Produces antibodies", "Makes specific proteins that mark pathogens"],
    ["T lymphocyte", "Destroys infected cells", "Kills body cells harbouring viruses"],
    ["Memory cell", "Remembers past infection", "Mounts faster response on re-exposure"],
  ],
  "Cells of the immune system",
);

const cycleDiagram = ring(
  "The nitrogen cycle",
  [
    ["N2 in atmosphere", "Most nitrogen exists as unreactive gas.", "cloud"],
    ["Nitrogen fixation", "Bacteria and lightning convert N2 to ammonia.", "bacteria"],
    ["Ammonification", "Decomposers release ammonia from dead matter.", "worm"],
    ["Nitrification", "Bacteria oxidise ammonia to nitrates.", "bacteria"],
    ["Plant uptake", "Roots absorb nitrates to make proteins.", "sprout"],
    ["Denitrification", "Bacteria return nitrates to N2 gas.", "droplets"],
  ],
  { caption: "Nitrogen cycles between air, soil, plants and animals." },
);

export const biology11ExpandB: StrandSeed = {
  slug: "molecular-genetics-and-biotechnology",
  title: "Molecular Genetics and Biotechnology",
  subStrands: [
    {
      slug: "genetics-and-biotechnology",
      title: "Molecular Genetics and Biotechnology",
      description:
        "Explain DNA replication, transcription, translation and mutation, and describe applications of genetic engineering.",
      concepts: [
        makeConcept({
          slug: "dna-replication-transcription-translation-and-mutation",
          title: "DNA replication, protein synthesis and mutation",
          summary:
            "Describe how DNA replicates and how genes are expressed as proteins, and explain how mutations arise.",
          lesson: {
            objectives: [
              "Explain semi-conservative DNA replication",
              "Describe transcription and translation",
              "Explain codons, anticodons and the role of tRNA",
              "Describe types of mutation and their effects",
            ],
            explanation: [
              "DNA replication is semi-conservative: the double helix unwinds and each strand acts as a template, producing two identical DNA molecules, each with one old and one new strand. Enzymes such as DNA polymerase join the new nucleotides.",
              "Gene expression has two stages. Transcription copies a gene's DNA into messenger RNA (mRNA) inside the nucleus. Translation occurs at ribosomes in the cytoplasm: transfer RNA (tRNA) molecules carry amino acids and read the mRNA codons, joining amino acids into a protein.",
              "The genetic code uses triplet codons. AUG is the start codon coding for methionine; UAA, UAG and UGA are stop codons. Each tRNA has an anticodon complementary to the mRNA codon. Because several codons can code for the same amino acid, the code is described as degenerate.",
              "A mutation is a change in the DNA sequence. Point mutations substitute one base; insertions and deletions shift the reading frame and usually have bigger effects. Mutations may be harmful (e.g. sickle-cell anaemia), neutral or occasionally beneficial — they are the raw material for evolution.",
            ],
            keyFacts: [
              { title: "Replication", statement: "Semi-conservative; produces two identical DNA molecules." },
              { title: "Transcription", statement: "DNA → mRNA in the nucleus." },
              { title: "Translation", statement: "mRNA read at ribosomes to build a protein." },
              { title: "Codon", statement: "Three mRNA bases coding for one amino acid." },
              { title: "Mutation", statement: "A change in the DNA base sequence." },
            ],
            workedExample: {
              problem:
"A DNA strand has the sequence TAC GGA. Write the mRNA codons transcribed from it.",
              steps: [
                "mRNA bases are complementary: A pairs with U, T pairs with A, G pairs with C, C pairs with G.",
                "TAC → AUG; GGA → CCU.",
              ],
              answer: "AUG CCU",
            },
            commonMistakes: [
              "Thinking replication is conservative — it is semi-conservative, one old strand per new DNA",
              "Confusing transcription (DNA to mRNA) with translation (mRNA to protein)",
              "Forgetting that mRNA uses uracil (U) instead of thymine (T)",
            ],
            realLifeLink:
              "Understanding transcription and translation helps Kenyan researchers study how genes cause diseases such as sickle-cell anaemia and develop genetic tests.",
            diagrams: [carbonTable],
          },
          principles: [
            {
              kind: "definition",
              title: "DNA replication",
              statement: "Semi-conservative copying of DNA producing two identical molecules.",
            },
            {
              kind: "principle",
              title: "Central dogma",
              statement: "DNA → mRNA → protein.",
            },
            {
              kind: "definition",
              title: "Mutation",
              statement: "A change in the DNA base sequence.",
            },
          ],
          questions: [
            q1(
              "bio11b-dna-01",
              "foundation",
              "DNA replication is described as semi-conservative because:",
              mcq(
                [
                  "Only half the DNA is copied",
                  "Each new DNA molecule keeps one old strand and gains one new strand",
                  "The DNA is copied twice",
                  "Only one strand of DNA is produced",
                ],
                1,
              ),
              "Each new DNA molecule keeps one old strand and gains one new strand",
              ["Semi-conservative means each daughter DNA has one parental strand."],
            ),
            q1(
              "bio11b-dna-02",
              "foundation",
              "Transcription is the process of:",
              mcq(
                [
                  "Copying mRNA into protein",
                  "Copying DNA into mRNA",
                  "Copying DNA into DNA",
                  "Joining amino acids",
                ],
                1,
              ),
              "Copying DNA into mRNA",
              ["Transcription produces mRNA from a DNA template."],
            ),
            q1(
              "bio11b-dna-03",
              "foundation",
              "Translation occurs at the:",
              mcq(["Nucleus", "Ribosome", "Cell membrane", "Mitochondrion"], 1),
              "Ribosome",
              ["Ribosomes read mRNA and assemble proteins."],
            ),
            q1(
              "bio11b-dna-04",
              "foundation",
              "In mRNA, adenine pairs with:",
              mcq(["Guanine", "Cytosine", "Uracil", "Thymine"], 2),
              "Uracil",
              ["mRNA contains uracil instead of thymine; A pairs with U."],
            ),
            q1(
              "bio11b-dna-05",
              "foundation",
              "A codon is made up of:",
              mcq(["Two bases", "Three bases", "Four bases", "One base"], 1),
              "Three bases",
              ["Each codon is a triplet of mRNA bases coding for one amino acid."],
            ),
            q1(
              "bio11b-dna-06",
              "foundation",
              "Which codon signals the START of protein synthesis?",
              mcq(["UAA", "UAG", "AUG", "UGA"], 2),
              "AUG",
              ["AUG codes for methionine and starts translation; UAA, UAG, UGA are stops."],
            ),
            q1(
              "bio11b-dna-07",
              "foundation",
              "Name the enzyme that joins new nucleotides during DNA replication.",
              text(["DNA polymerase", "dna polymerase", "polymerase"]),
              "DNA polymerase",
              ["DNA polymerase builds the new strand by adding complementary nucleotides."],
            ),
            q1(
              "bio11b-dna-08",
              "foundation",
              "Where does transcription take place in a eukaryotic cell?",
              mcq(["Cytoplasm", "Ribosome", "Nucleus", "Cell membrane"], 2),
              "Nucleus",
              ["DNA stays in the nucleus; mRNA is produced there and moves to the cytoplasm."],
            ),
            q1(
              "bio11b-dna-09",
              "standard",
              "What is the role of tRNA during translation?",
              text([
                "carries amino acids and has an anticodon that matches the mRNA codon",
                "carries amino acids to the ribosome",
                "reads the codon and delivers the amino acid",
              ]),
              "tRNA carries amino acids and matches codons with anticodons",
              ["Each tRNA carries one amino acid and an anticodon complementary to the mRNA codon."],
            ),
            q1(
              "bio11b-dna-10",
              "standard",
              "A mutation changes one base in a DNA sequence. This is called a:",
              mcq(
                ["Chromosomal mutation", "Point mutation", "Gene deletion", "Frame-shift only"],
                1,
              ),
              "Point mutation",
              ["Substituting a single base is a point mutation."],
            ),
            bq({
              key: "bio11b-dna-11",
              difficulty: "standard",
              prompt:
                "Describe the two stages of protein synthesis, naming where each occurs.",
              answer: text([
                "transcription copies DNA into mRNA in the nucleus; translation reads mRNA at ribosomes in the cytoplasm to build the protein",
                "transcription in nucleus makes mRNA; translation at ribosome makes protein",
              ]),
              finalAnswer:
                 "Transcription (DNA→mRNA) in the nucleus, then translation (mRNA→protein) at ribosomes",
              steps: [
                ["State stage 1", "Transcription: DNA to mRNA in nucleus.", "M1"],
                ["State stage 2 with location", "Translation at ribosomes builds protein.", "A1"],
              ],
            }),
            bq({
              key: "bio11b-dna-12",
              difficulty: "standard",
              prompt:
                "A DNA strand reads TAC GGA. Write the mRNA codons transcribed from it.",
              answer: text(["AUG CCU", "aug ccu"]),
              finalAnswer: "AUG CCU",
              steps: [
                ["Apply base pairing", "A-U, T-A, G-C, C-G gives AUG and CCU.", "M1"],
                ["Write answer", "AUG CCU.", "A1"],
              ],
            }),
            q1(
              "bio11b-dna-13",
              "standard",
              "Which of these is a stop codon?",
              mcq(["AUG", "GAA", "UAA", "CUU"], 2),
              "UAA",
              ["Stop codons are UAA, UAG and UGA."],
            ),
            q1(
              "bio11b-dna-14",
              "foundation",
              "mRNA differs from DNA because it:",
              mcq(
                [
                  "Is double stranded and contains thymine",
                  "Is single stranded and contains uracil",
                  "Contains no bases",
                  "Is found only in the nucleus",
                ],
                1,
              ),
              "Is single stranded and contains uracil",
              ["mRNA is single stranded RNA with uracil replacing thymine."],
            ),
            q1(
              "bio11b-dna-15",
              "advanced",
              "An insertion mutation is likely to be more harmful than a point mutation because it:",
              text([
                "shifts the reading frame so every codon after it changes",
                "only changes one amino acid",
                "does not affect the protein",
                "increases the number of chromosomes",
              ]),
              "shifts the reading frame so every codon after it changes",
              ["Insertions and deletions cause frameshift, altering all downstream codons."],
            ),
            q1(
              "bio11b-dna-16",
              "standard",
              "Sickle-cell anaemia is caused by:",
              mcq(
                [
                  "A viral infection",
                  "A point mutation in the haemoglobin gene",
                  "Lack of iron in the diet",
                  "Too much adrenaline",
                ],
                1,
              ),
              "A point mutation in the haemoglobin gene",
              ["A single base change alters haemoglobin, distorting red blood cells."],
            ),
            q1(
              "bio11b-dna-17",
              "advanced",
              "Explain why the genetic code is described as degenerate.",
              text([
                "more than one codon can code for the same amino acid",
                "it has many stop codons",
                "it only uses four bases",
                "it produces identical proteins",
              ]),
              "more than one codon can code for the same amino acid",
              ["Degenerate means multiple codons specify the same amino acid, e.g. several codons for leucine."],
            ),
            q1(
              "bio11b-dna-18",
              "advanced",
              "A gene mutation occurs in a skin cell but not in a gamete. Can it be inherited by the person's children? Explain.",
              text([
                "no — only mutations in gametes (egg or sperm) are passed to offspring",
                "yes — all mutations are inherited",
                "yes — if it is beneficial",
                "no — mutations are never inherited",
              ]),
              "no — only mutations in gametes are inherited",
              ["Somatic mutations stay in that cell line; gamete mutations enter the next generation."],
            ),
            bq({
              key: "bio11b-dna-19",
              difficulty: "advanced",
              prompt:
                "Explain how a point mutation can be harmful, neutral or beneficial, giving an example of each.",
              answer: text([
                "a substitution may change an amino acid and alter protein function (harmful, e.g. sickle-cell anaemia), may code for the same amino acid (neutral, since the code is degenerate), or may improve a protein's function (beneficial, e.g. antibiotic resistance in bacteria)",
                "depends on effect on protein: harmful sickle-cell, neutral same amino acid, beneficial resistance",
              ]),
              finalAnswer:
                 "Effect depends on the resulting protein change — e.g. harmful in sickle-cell anaemia, neutral if same amino acid, beneficial in antibiotic resistance",
              steps: [
                ["Explain dependence on amino acid change", "Changed codon may give different amino acid.", "M1"],
                ["Give examples of each outcome", "Harmful/neutral/beneficial with examples.", "A1"],
              ],
            }),
            q1(
              "bio11b-dna-20",
              "foundation",
              "The enzyme that 'unzips' the DNA double helix during replication is:",
              mcq(["DNA polymerase", "Helicase", "Amylase", "Lipase"], 1),
              "Helicase",
              ["Helicase breaks hydrogen bonds to separate the strands."],
            ),
            q1(
              "bio11b-dna-21",
              "standard",
              "If a DNA template strand reads GCT, the mRNA codon will be:",
              mcq(["GCT", "CGA", "CGU", "AGU"], 2),
              "CGU",
              ["Complementary pairing: G-C, C-G, T-A but mRNA uses U, so T→A gives CGU."],
            ),
            q1(
              "bio11b-dna-22",
              "standard",
              "Why does each new DNA molecule contain one old and one new strand?",
              text([
                "because replication is semi-conservative — each old strand templates a new complementary strand",
                "because DNA is copied conservatively",
                "because only one strand unwinds",
                "because enzymes only copy half the DNA",
              ]),
              "because replication is semi-conservative",
              ["Each parental strand serves as a template for one new strand."],
            ),
            bq({
              key: "bio11b-dna-23",
              difficulty: "advanced",
              prompt:
                "Describe how a gene mutation in a bacterium can lead to antibiotic resistance.",
              answer: text([
                "a mutation changes a gene so the bacterium produces an enzyme or altered target that the antibiotic cannot block, allowing it to survive and reproduce while susceptible bacteria die",
                "mutation changes target so antibiotic fails; resistant bacteria survive and multiply",
              ]),
              finalAnswer:
                 "Mutation alters the antibiotic's target or adds a protective enzyme, so resistant bacteria survive and multiply",
              steps: [
                ["Describe the mutation", "Random change in DNA sequence.", "M1"],
                ["Explain survival and spread", "Resistant bacteria survive antibiotic and reproduce.", "A1"],
              ],
            }),
            q1(
              "bio11b-dna-24",
              "standard",
              "During translation, the anticodon on tRNA pairs with:",
              mcq(
                ["A DNA base", "An mRNA codon", "A ribosome", "An amino acid"],
                1,
              ),
              "An mRNA codon",
              ["The tRNA anticodon is complementary to the mRNA codon."],
            ),
          ],
        }),
        makeConcept({
          slug: "genetic-engineering-and-biotechnology",
          title: "Genetic engineering and biotechnology",
          summary:
            "Explain how genes are transferred between organisms and describe applications such as GMOs and tissue culture.",
          lesson: {
            objectives: [
              "Explain the steps of genetic engineering",
              "Describe genetically modified organisms and their uses",
              "Explain tissue culture and selective breeding",
              "Discuss benefits and concerns of biotechnology",
            ],
            explanation: [
              "Genetic engineering transfers a gene from one organism into another. The steps are: isolate the gene of interest, insert it into a vector (often a bacterial plasmid) using restriction enzymes and ligase, introduce the vector into a host cell, and grow the host so it expresses the new protein.",
              "Genetically modified organisms (GMOs) carry transferred genes. Bt maize produces a bacterial protein toxic to stem-borer caterpillars; bacteria can be engineered to produce human insulin. Benefits include pest resistance, higher yields and cheap medicines. Concerns include gene flow to wild relatives, effects on biodiversity and consumer acceptance.",
              "Tissue culture grows whole plants from small pieces (explants) in sterile conditions on a nutrient medium. It produces many identical, disease-free plants quickly — used for bananas, potatoes and sugarcane in Kenya.",
              "Selective breeding chooses parents with desired traits over many generations; genetic engineering inserts a specific gene directly. Both aim to improve crops and livestock, but genetic engineering is faster and more precise while raising ethical questions.",
            ],
            keyFacts: [
              { title: "Vector", statement: "Carrier (e.g. plasmid) used to insert a gene into a host." },
              { title: "GMO", statement: "Organism with genes transferred from another species." },
              { title: "Bt maize", statement: "Maize engineered to resist stem-borer caterpillars." },
              { title: "Tissue culture", statement: "Growing whole plants from small tissue pieces in sterile conditions." },
            ],
            workedExample: {
              problem:
"Outline how bacteria can be engineered to produce human insulin.",
              steps: [
                "Isolate the human insulin gene using restriction enzymes.",
                "Insert the gene into a bacterial plasmid vector.",
                "Introduce the plasmid into bacteria and culture them.",
                "Bacteria produce human insulin protein that is harvested.",
              ],
              answer: "Isolate insulin gene → insert into plasmid → transform bacteria → harvest insulin",
            },
            commonMistakes: [
              "Confusing selective breeding (slow, whole genome) with genetic engineering (fast, specific gene)",
              "Thinking GMOs always harm the environment — they can reduce pesticide use",
              "Forgetting that tissue culture produces clones (identical plants)",
            ],
            realLifeLink:
              "Kenyan farmers grow Bt maize and tissue-cultured banana seedlings to fight pests and diseases that threaten food security.",
            diagrams: [table(["Technique", "How it works", "Example"], [["Selective breeding", "Choose parents with desired traits over generations", "Drought-tolerant maize"], ["Genetic engineering", "Insert a specific gene into an organism", "Bt maize, insulin bacteria"], ["Tissue culture", "Grow plants from tissue in sterile medium", "Disease-free banana plants"]], "Comparing crop improvement methods")],
          },
          principles: [
            {
              kind: "definition",
              title: "Genetic engineering",
              statement: "Transferring a gene from one organism into another using vectors.",
            },
            {
              kind: "definition",
              title: "GMO",
              statement: "Organism containing genes from another species.",
            },
            {
              kind: "definition",
              title: "Tissue culture",
              statement: "Aseptic growth of whole plants from small explants.",
            },
          ],
          questions: [
            q1(
              "bio11b-biotech-01",
              "foundation",
              "A vector in genetic engineering is used to:",
              mcq(
                [
                  "Kill harmful bacteria",
                  "Carry the gene of interest into a host cell",
                  "Cut DNA randomly",
                  "Produce antibodies",
                ],
                1,
              ),
              "Carry the gene of interest into a host cell",
              ["Plasmids are common vectors that deliver the new gene."],
            ),
            q1(
              "bio11b-biotech-02",
              "foundation",
              "Bt maize is a GMO that:",
              text([
                "produces a protein toxic to stem-borer caterpillars",
                "is resistant to caterpillars",
                "grows without water",
                "has larger grains",
              ]),
              "Bt maize produces a protein toxic to stem-borer caterpillars",
              ["The Bt gene comes from the bacterium Bacillus thuringiensis."],
            ),
            q1(
              "bio11b-biotech-03",
              "foundation",
              "Tissue culture involves growing plants from:",
              mcq(
                [
                  "Seeds only",
                  "Small pieces of plant tissue in sterile conditions",
                  "Grafted branches only",
                  "Spores",
                ],
                1,
              ),
              "Small pieces of plant tissue in sterile conditions",
              ["Explants are cultured on nutrient medium to regenerate whole plants."],
            ),
            q1(
              "bio11b-biotech-04",
              "foundation",
              "Which organisms are most commonly used as hosts for producing human proteins like insulin?",
              mcq(["Plants", "Bacteria", "Fungi", "Viruses"], 1),
              "Bacteria",
              ["Bacteria such as E. coli are engineered to secrete human insulin."],
            ),
            q1(
              "bio11b-biotech-05",
              "standard",
              "List the main steps of genetic engineering in order.",
              text([
                "isolate the gene, insert it into a vector, introduce into host, grow host to express the protein",
                "isolate gene, insert into plasmid, transform host, harvest product",
              ]),
              "isolate gene → vector → host → expression",
              ["Gene isolation, vector insertion, host transformation, then expression."],
            ),
            q1(
              "bio11b-biotech-06",
              "standard",
              "What is a major advantage of tissue culture over growing plants from seed?",
              text([
                "produces many identical disease-free plants quickly",
                "produces genetically varied plants",
                "is cheaper than seeds",
                "does not need nutrients",
              ]),
              "produces many identical disease-free plants quickly",
              ["Clones are uniform and virus-free, allowing rapid multiplication."],
            ),
            q1(
              "bio11b-biotech-07",
              "standard",
              "Give one benefit and one concern about growing GMOs.",
              text([
                "benefit: pest resistance or higher yield; concern: gene flow to wild plants or biodiversity loss",
                "benefit higher yield; concern effects on biodiversity",
              ]),
              "benefit: pest resistance/higher yield; concern: gene flow/biodiversity",
              ["Any correct pair of benefit and concern earns the mark."],
            ),
            q1(
              "bio11b-biotech-08",
              "advanced",
              "How does selective breeding differ from genetic engineering?",
              text([
                "selective breeding selects parents over many generations; genetic engineering inserts a specific gene directly",
                "selective breeding uses genes; engineering uses breeding",
                "they are the same process",
                "engineering is slower",
              ]),
              "selective breeding works over generations; genetic engineering inserts a specific gene directly",
              ["Breeding shuffles whole genomes slowly; engineering is precise and fast."],
            ),
            q1(
              "bio11b-biotech-09",
              "foundation",
              "Insulin for diabetic patients can now be produced by:",
              mcq(
                [
                  "Extracting it from pigs only",
                  "Bacteria genetically engineered with the human insulin gene",
                  "Plant leaves",
                  "Yeast fermentation",
                ],
                1,
              ),
              "Bacteria genetically engineered with the human insulin gene",
              ["Recombinant bacteria produce human insulin cheaply and safely."],
            ),
            bq({
              key: "bio11b-biotech-10",
              difficulty: "standard",
              prompt:
                "Describe how a plasmid is used to transfer a gene into bacteria.",
              answer: text([
                "the gene of interest is cut out and ligated into a plasmid using restriction enzymes and ligase; the plasmid is introduced into the bacterium which then replicates and expresses the gene",
                "cut gene, insert into plasmid, introduce plasmid into bacterium",
              ]),
              finalAnswer:
                 "Gene inserted into plasmid vector → plasmid transferred into bacterium → gene expressed",
              steps: [
                ["Explain gene insertion", "Restriction enzymes cut; ligase joins gene to plasmid.", "M1"],
                ["Explain host expression", "Bacterium replicates plasmid and makes the protein.", "A1"],
              ],
            }),
            q1(
              "bio11b-biotech-11",
              "foundation",
              "Why are plants grown by tissue culture called clones?",
              text([
                "they all grow from genetically identical tissue of one parent plant",
                "they are grown in a laboratory",
                "they have no seeds",
                "they are all sterile",
              ]),
              "they are genetically identical to the parent plant",
              ["Each plant comes from one explant, so all share the same genotype."],
            ),
            q1(
              "bio11b-biotech-12",
              "foundation",
              "A GMO is an organism that:",
              mcq(
                [
                  "is grown in a greenhouse",
                  "contains genes transferred from another species",
                  "is sterile",
                  "cannot reproduce",
                ],
                1,
              ),
              "contains genes transferred from another species",
              ["GMOs carry foreign genes, e.g. Bt gene in maize."],
            ),
            q1(
              "bio11b-biotech-13",
              "standard",
              "Which is NOT a use of tissue culture in Kenya?",
              mcq(
                [
                  "Producing disease-free banana plants",
                  "Rapid multiplication of sugarcane",
                  "Producing insulin",
                  "Producing virus-free planting material",
                ],
                2,
              ),
              "Producing insulin",
              ["Insulin is produced by engineered bacteria, not tissue culture."],
            ),
            q1(
              "bio11b-biotech-14",
              "advanced",
              "Explain why gene flow from GM crops to wild relatives is a concern for biodiversity.",
              text([
                "transferred genes could spread into wild populations, reducing genetic diversity and potentially harming ecosystems",
                "GMOs are always sterile",
                "genes cannot spread",
                "it increases crop yield",
              ]),
              "transferred genes could spread into wild populations reducing biodiversity",
              ["Outcrossing can transfer engineered traits into wild gene pools."],
            ),
            q1(
              "bio11b-biotech-15",
              "advanced",
              "A farmer wants maize resistant to stem borers. Compare selective breeding and genetic engineering as solutions.",
              text([
                "selective breeding takes many generations and shuffles the whole genome; genetic engineering inserts the Bt gene directly and quickly but raises ethical and environmental concerns",
                "both are equally fast",
                "only breeding works",
                "engineering cannot target pests",
              ]),
              "breeding is slow and imprecise; engineering is fast and precise but has concerns",
              ["Compare speed, precision and the ethical/environmental trade-offs."],
            ),
            q1(
              "bio11b-biotech-16",
              "foundation",
              "Enzymes used to cut DNA at specific sites are called:",
              mcq(["Ligases", "Restriction enzymes", "Polymerases", "Amylases"], 1),
              "Restriction enzymes",
              ["Restriction enzymes recognise and cut specific DNA sequences."],
            ),
            bq({
              key: "bio11b-biotech-17",
              difficulty: "standard",
              prompt:
                "State two advantages of using bacteria to produce human insulin.",
              answer: text([
                "cheap and fast production; insulin is identical to human insulin and safe for patients",
                "produced quickly and in large quantities",
              ]),
              finalAnswer: "Fast, cheap production of identical human insulin",
              steps: [
                ["Give advantage 1", "Large-scale, low-cost production.", "M1"],
                ["Give advantage 2", "Human-identical protein, fewer side effects.", "A1"],
              ],
            }),
            q1(
              "bio11b-biotech-18",
              "foundation",
              "In tissue culture, what is an explant?",
              text([
                "a small piece of plant tissue used to start a new plant",
                "a type of fertiliser",
                "a seedling",
                "a flower",
              ]),
              "a small piece of plant tissue used to start a new plant",
              ["The explant is the tissue piece cultured on nutrient medium."],
            ),
            q1(
              "bio11b-biotech-19",
              "advanced",
              "Evaluate the statement: 'GMOs will solve all food security problems in Kenya.'",
              text([
                "partly true — GMOs can raise yields and resist pests, but they do not solve drought, poor soils, market access or poverty; other approaches are also needed",
                "completely true",
                "completely false",
                "GMOs cannot raise yields",
              ]),
              "partly true — GMOs help but do not solve all food security problems",
              ["Weigh benefits against limits: costs, environment, other constraints."],
            ),
            q1(
              "bio11b-biotech-20",
              "standard",
              "Which pair correctly matches a biotechnology technique with its product?",
              mcq(
                [
                  "Tissue culture — human insulin",
                  "Genetic engineering — disease-free banana plants",
                  "Genetic engineering — human insulin from bacteria",
                  "Selective breeding — Bt gene",
                ],
                2,
              ),
              "Genetic engineering — human insulin from bacteria",
              ["Engineered bacteria produce insulin; tissue culture produces plants."],
            ),
            q1(
              "bio11b-biotech-21",
              "foundation",
              "The first step in making a GMO is to:",
              mcq(
                [
                  "Sell the crop",
                  "Identify and isolate the desired gene",
                  "Cross two plants",
                  "Add fertiliser",
                ],
                1,
              ),
              "Identify and isolate the desired gene",
              ["You must first obtain the gene of interest."],
            ),
            q1(
              "bio11b-biotech-22",
              "standard",
              "Why must tissue culture be done under sterile conditions?",
              text([
                "to prevent contamination by microbes that would kill or infect the explant",
                "to keep the room cool",
                "to make the plants grow faster",
                "to save electricity",
              ]),
              "to prevent contamination by microbes",
              ["Sterility stops fungi and bacteria from spoiling the culture."],
            ),
            bq({
              key: "bio11b-biotech-23",
              difficulty: "advanced",
              prompt:
                "A Kenyan company wants to produce a vaccine protein using bacteria. Describe the genetic engineering process involved.",
              answer: text([
                "isolate the gene coding for the vaccine protein; insert it into a bacterial plasmid using restriction enzymes and ligase; transform bacteria; culture them to produce the protein; harvest and purify it",
                "isolate gene, insert into plasmid, transform bacteria, harvest protein",
              ]),
              finalAnswer:
                 "Isolate gene → plasmid vector → transformed bacteria → culture → harvest protein",
              steps: [
                ["Describe gene isolation and vector", "Restriction enzymes and ligase insert gene into plasmid.", "M1"],
                ["Describe expression and harvest", "Bacteria culture and produce the protein for purification.", "A1"],
              ],
            }),
            q1(
              "bio11b-biotech-24",
              "standard",
              "One ethical concern about genetic engineering is:",
              mcq(
                [
                  "It is too slow",
                  "It may have unforeseen effects on health or the environment",
                  "It cannot produce medicines",
                  "It requires too much water",
                ],
                1,
              ),
              "It may have unforeseen effects on health or the environment",
              ["Long-term effects of GMOs are still being studied."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "immunity-and-homeostasis",
      title: "Immunity and Homeostasis",
      description:
        "Describe how the body defends itself against disease and maintains a stable internal environment.",
      concepts: [
        makeConcept({
          slug: "immune-system-and-vaccination",
          title: "The immune system and vaccination",
          summary:
            "Explain antigens, antibodies and immune cells, and describe how vaccination provides immunity.",
          lesson: {
            objectives: [
              "Define antigen, antibody and immunity",
              "Describe the roles of phagocytes, B cells and T cells",
              "Explain active and passive immunity",
              "Explain how vaccination works and herd immunity",
            ],
            explanation: [
              "The immune system defends the body against pathogens (disease-causing microorganisms). An antigen is any substance that triggers an immune response — usually a protein on a pathogen's surface. Antibodies are proteins produced by lymphocytes that bind specifically to antigens and mark pathogens for destruction.",
              "Phagocytes engulf and digest pathogens directly. B lymphocytes produce antibodies against specific antigens. T lymphocytes destroy body cells infected by viruses. After infection, memory cells remain so a second exposure triggers a faster, stronger response.",
              "Active immunity is produced by the body itself after infection or vaccination and is long-lasting. Passive immunity comes from antibodies received from another source (e.g. mother's milk or an antiserum injection) and is short-lived.",
              "Vaccination introduces a weakened or killed pathogen or its antigen, stimulating memory cells without causing disease. When enough people are immune, herd immunity protects even those who cannot be vaccinated. Kenya's immunisation programme covers diseases like measles, polio and tetanus.",
            ],
            keyFacts: [
              { title: "Antigen", statement: "Substance that triggers an immune response." },
              { title: "Antibody", statement: "Protein produced by B cells that binds to antigens." },
              { title: "Active immunity", statement: "Body makes its own antibodies after infection or vaccination." },
              { title: "Passive immunity", statement: "Antibodies received from another source; short-lived." },
              { title: "Herd immunity", statement: "Protection of unvaccinated people when most are immune." },
            ],
            workedExample: {
              problem:
"Explain why a person who has had measles rarely gets it again.",
              steps: [
                "First infection produces memory B and T cells specific to measles antigens.",
                "On re-exposure, memory cells rapidly produce antibodies, destroying the virus before symptoms appear.",
              ],
              answer: "Memory cells from the first infection give a faster, stronger immune response",
            },
            commonMistakes: [
              "Confusing antigens (the trigger) with antibodies (the response)",
              "Thinking passive immunity is long-lasting — it fades because no memory cells form",
              "Believing vaccines cause the disease — they use weakened/killed pathogens or antigens only",
            ],
            realLifeLink:
              "Kenya's free immunisation programme protects children against measles and polio, and COVID-19 vaccination drives relied on herd immunity.",
            diagrams: [immuneTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Antigen",
              statement: "Any substance that triggers an immune response.",
            },
            {
              kind: "definition",
              title: "Antibody",
              statement: "Specific protein that binds to and marks antigens.",
            },
            {
              kind: "principle",
              title: "Vaccination",
              statement: "Introduces antigen safely to create memory cells and immunity.",
            },
          ],
          questions: [
            q1(
              "bio11b-imm-01",
              "foundation",
              "An antigen is:",
              mcq(
                [
                  "A white blood cell",
                  "A substance that triggers an immune response",
                  "A type of antibody",
                  "A vaccine",
                ],
                1,
              ),
              "A substance that triggers an immune response",
              ["Antigens are usually proteins on pathogens that the immune system recognises."],
            ),
            q1(
              "bio11b-imm-02",
              "foundation",
              "Antibodies are produced by:",
              mcq(["Red blood cells", "B lymphocytes", "Platelets", "Phagocytes only"], 1),
              "B lymphocytes",
              ["B cells differentiate into plasma cells that secrete antibodies."],
            ),
            q1(
              "bio11b-imm-03",
              "foundation",
              "Phagocytes defend the body by:",
              text([
                "engulfing and digesting pathogens",
                "producing antibodies",
                "remembering infections",
                "carrying oxygen",
              ]),
              "engulfing and digesting pathogens",
              ["Phagocytes surround and destroy microbes directly."],
            ),
            q1(
              "bio11b-imm-04",
              "foundation",
              "A vaccine works by:",
              mcq(
                [
                  "Killing all bacteria in the body",
                  "Introducing weakened or killed pathogens to stimulate immunity",
                  "Replacing white blood cells",
                  "Boosting red blood cells",
                ],
                1,
              ),
              "Introducing weakened or killed pathogens to stimulate immunity",
              ["Vaccines present antigens safely so memory cells form."],
            ),
            q1(
              "bio11b-imm-05",
              "standard",
              "Distinguish between active and passive immunity.",
              text([
                "active immunity: body produces its own antibodies after infection or vaccination and is long-lasting; passive immunity: antibodies received from another source and is short-lived",
                "active is made by the body; passive is received and temporary",
              ]),
              "active = self-made, long-lasting; passive = received, short-lived",
              ["Active involves memory cells; passive does not."],
            ),
            q1(
              "bio11b-imm-06",
              "standard",
              "What are memory cells and why are they important?",
              text([
                "lymphocytes that remember a previous antigen and mount a faster, stronger response on re-exposure",
                "cells that store blood",
                "cells that produce antibodies permanently",
                "cells in the skin",
              ]),
              "memory cells remember past antigens for a faster secondary response",
              ["Memory cells are the basis of long-term immunity."],
            ),
            q1(
              "bio11b-imm-07",
              "standard",
              "Breast milk gives babies passive immunity because it contains:",
              mcq(
                ["Live viruses",
                  "Maternal antibodies",
                  "Memory cells",
                  "Antigens only",
                ],
                1,
              ),
              "Maternal antibodies",
              ["Antibodies passed through milk protect the baby temporarily."],
            ),
            q1(
              "bio11b-imm-08",
              "standard",
              "Explain herd immunity.",
              text([
                "when most of a population is immune, pathogens cannot spread easily, protecting even unvaccinated or vulnerable individuals",
                "immunity of the whole herd of animals",
                "everyone gets vaccinated at once",
                "immunity that lasts a lifetime",
              ]),
              "protection of unvaccinated people when most of the population is immune",
              ["High immune coverage interrupts disease transmission."],
            ),
            q1(
              "bio11b-imm-09",
              "foundation",
              "T lymphocytes mainly:",
              mcq(
                [
                  "Produce antibodies",
                  "Destroy body cells infected by viruses",
                  "Carry oxygen",
                  "Clot blood",
                ],
                1,
              ),
              "Destroy body cells infected by viruses",
              ["Cytotoxic T cells kill infected host cells."],
            ),
            bq({
              key: "bio11b-imm-10",
              difficulty: "standard",
              prompt:
                "Describe the sequence of events when a pathogen first enters the body.",
              answer: text([
                "phagocytes engulf some pathogens; B cells recognise antigens and produce antibodies; T cells destroy infected cells; memory cells form for future protection",
                "phagocytes, antibodies from B cells, T cells, memory cells",
              ]),
              finalAnswer:
                 "Phagocytosis → antibody production by B cells → T cell killing → memory cells",
              steps: [
                ["Describe first-line response", "Phagocytes engulf pathogens.", "M1"],
                ["Describe specific response", "B cells make antibodies, T cells kill infected cells, memory forms.", "A1"],
              ],
            }),
            q1(
              "bio11b-imm-11",
              "standard",
              "Why does a second infection with the same pathogen usually cause milder symptoms?",
              text([
                "memory cells trigger a faster, stronger antibody response before the pathogen spreads",
                "the pathogen becomes weaker",
                "antibodies never disappear",
                "the body grows a new organ",
              ]),
              "memory cells give a faster, stronger secondary response",
              ["This is the basis of acquired immunity."],
            ),
            q1(
              "bio11b-imm-12",
              "foundation",
              "Which disease is prevented by vaccination in Kenya's immunisation programme?",
              mcq(
                ["Malaria", "Common cold", "Measles", "Headache"],
                2,
              ),
              "Measles",
              ["Measles vaccine is part of Kenya's routine childhood immunisation."],
            ),
            q1(
              "bio11b-imm-13",
              "advanced",
              "A patient receives an injection of antibodies against tetanus. Classify this immunity and explain its limitation.",
              text([
                "passive immunity — antibodies are received ready-made, so protection is immediate but short-lived and no memory cells are produced",
                "active immunity, long-lasting",
                "natural immunity",
                "herd immunity",
              ]),
              "passive immunity — immediate but short-lived, no memory",
              ["Ready-made antibodies = passive; they do not create memory cells."],
            ),
            q1(
              "bio11b-imm-14",
              "foundation",
              "Antibodies work by:",
              text([
                "binding specifically to antigens and marking pathogens for destruction",
                "killing all cells",
                "producing red blood cells",
                "digesting food",
              ]),
              "binding specifically to antigens and marking pathogens for destruction",
              ["Each antibody recognises a particular antigen shape."],
            ),
            q1(
              "bio11b-imm-15",
              "advanced",
              "Why can some people still get sick during a disease outbreak even when herd immunity exists?",
              text([
                "herd immunity only protects when coverage is high enough; unvaccinated or immunocompromised individuals remain at risk if coverage is low",
                "vaccines always fail",
                "herd immunity does not exist",
                "only children can get sick",
              ]),
              "herd immunity requires high coverage; vulnerable people remain at risk if coverage is low",
              ["Protection depends on the proportion immune and individual susceptibility."],
            ),
            bq({
              key: "bio11b-imm-16",
              difficulty: "advanced",
              prompt:
                "Compare the immune response to a first infection with the response to a second infection by the same pathogen.",
              answer: text([
                "first infection is slow — phagocytes and naive lymphocytes take days to respond and symptoms may appear; second infection is fast — memory cells quickly produce antibodies so the pathogen is destroyed before symptoms develop",
                "first is slow, second is fast due to memory cells",
              ]),
              finalAnswer:
                 "First response is slow and may cause symptoms; second is rapid and stronger due to memory cells",
              steps: [
                ["Describe first response", "Naive lymphocytes take days; symptoms may occur.", "M1"],
                ["Describe second response", "Memory cells mount immediate, stronger response.", "A1"],
              ],
            }),
            q1(
              "bio11b-imm-17",
              "foundation",
              "The body cells that produce antibodies are called:",
              mcq(
                ["Red blood cells",
                  "Plasma cells (from B lymphocytes)",
                  "Platelets",
                  "Neurons",
                ],
                1,
              ),
              "Plasma cells (from B lymphocytes)",
              ["B lymphocytes differentiate into antibody-secreting plasma cells."],
            ),
            q1(
              "bio11b-imm-18",
              "standard",
              "State two differences between antibodies and antigens.",
              text([
                "antigens trigger the response and are usually pathogen proteins; antibodies are produced by B cells and bind to antigens",
                "antigen triggers, antibody responds",
              ]),
              "antigens trigger immunity; antibodies are the proteins that bind them",
              ["Role and origin differ: antigen = trigger, antibody = response."],
            ),
            q1(
              "bio11b-imm-19",
              "standard",
              "Why are vaccines given before exposure to a disease rather than after?",
              text([
                "so the body builds memory cells and antibodies in advance, giving rapid protection if the real pathogen arrives",
                "vaccines only work before birth",
                "after exposure it is too late to make antibodies",
                "to make the disease worse",
              ]),
              "to build immunity before exposure so response is rapid",
              ["Prophylactic vaccination primes the immune system."],
            ),
            q1(
              "bio11b-imm-20",
              "advanced",
              "A vaccine contains a killed measles virus. Explain why it cannot cause measles but still gives immunity.",
              text([
                "the killed virus cannot replicate or cause disease, but its antigens still trigger antibody and memory cell production",
                "killed viruses still infect cells",
                "the vaccine contains live virus",
                "antigens alone cannot trigger immunity",
              ]),
              "killed virus cannot cause disease but its antigens still stimulate immunity",
              ["Safety comes from inability to replicate; efficacy from antigen presence."],
            ),
            q1(
              "bio11b-imm-21",
              "standard",
              "Which cell type is most important for destroying virus-infected body cells?",
              mcq(
                ["B lymphocyte",
                  "T lymphocyte (cytotoxic T cell)",
                  "Red blood cell",
                  "Phagocyte only",
                ],
                1,
              ),
              "T lymphocyte (cytotoxic T cell)",
              ["Cytotoxic T cells recognise and kill infected host cells."],
            ),
            bq({
              key: "bio11b-imm-22",
              difficulty: "standard",
              prompt:
                "A baby is born with antibodies received from its mother. State whether this is active or passive immunity and why it is temporary.",
              answer: text([
                "passive immunity — antibodies are received ready-made rather than produced by the baby's own immune system, and without memory cells the protection fades as antibodies break down",
                "passive, temporary because no memory cells",
              ]),
              finalAnswer:
                 "Passive immunity — received antibodies give short-term protection without memory cells",
              steps: [
                ["Classify immunity type", "Antibodies received = passive.", "M1"],
                ["Explain temporariness", "No memory cells; antibodies degrade.", "A1"],
              ],
            }),
            q1(
              "bio11b-imm-23",
              "advanced",
              "Explain why HIV is especially dangerous to the immune system.",
              text([
                "HIV infects and destroys helper T lymphocytes, weakening the immune system so the body cannot fight other infections",
                "HIV produces too many antibodies",
                "HIV only affects red blood cells",
                "HIV strengthens immunity",
              ]),
              "HIV destroys helper T cells, crippling the immune system",
              ["Loss of T cells removes coordination of immune defences."],
            ),
            q1(
              "bio11b-imm-24",
              "foundation",
              "Immunity is best defined as:",
              mcq(
                [
                  "Resistance to disease",
                  "The body's ability to fight pathogens",
                  "Production of red blood cells",
                  "Blood clotting",
                ],
                1,
              ),
              "The body's ability to fight pathogens",
              ["Immunity is the capacity to resist infection."],
            ),
          ],
        }),
        makeConcept({
          slug: "homeostasis-and-internal-balance",
          title: "Homeostasis and internal balance",
          summary:
            "Explain how the body maintains stable conditions using negative feedback, including blood glucose and temperature control.",
          lesson: {
            objectives: [
              "Define homeostasis and negative feedback",
              "Explain control of blood glucose by insulin and glucagon",
              "Describe temperature regulation",
              "Relate homeostasis to hormones",
            ],
            explanation: [
              "Homeostasis is the maintenance of a relatively constant internal environment — body temperature, blood glucose, pH and water balance. It is essential because enzymes and cells work best within narrow ranges.",
              "Homeostasis uses negative feedback: a change is detected, a response is triggered, and the response reverses the change. For example, when blood glucose rises after a meal, the pancreas releases insulin, which causes cells to absorb glucose and the liver to store it as glycogen, returning glucose to normal.",
              "When blood glucose falls (e.g. between meals or during exercise), the pancreas releases glucagon, which stimulates the liver to convert glycogen back to glucose and release it into the blood.",
              "Temperature is regulated by the hypothalamus. If the body overheats, blood vessels near the skin dilate (vasodilation) and sweat glands release sweat that evaporates to cool the body. If it gets too cold, vessels constrict (vasoconstriction), hairs stand on end and muscles shiver to generate heat. Failure of glucose control leads to diabetes mellitus.",
            ],
            keyFacts: [
              { title: "Homeostasis", statement: "Maintenance of constant internal conditions." },
              { title: "Negative feedback", statement: "Response reverses the change that triggered it." },
              { title: "Insulin", statement: "Lowers blood glucose by promoting absorption and glycogen storage." },
              { title: "Glucagon", statement: "Raises blood glucose by stimulating glycogen breakdown." },
              { title: "Diabetes", statement: "Disease of failed blood glucose control." },
            ],
            workedExample: {
              problem:
"Blood glucose rises after eating ugali and vegetables. Describe the homeostatic response.",
              steps: [
                "Pancreas detects high glucose and secretes insulin.",
                "Insulin makes cells absorb glucose and liver store glycogen; glucose falls back to normal.",
              ],
              answer: "Insulin lowers blood glucose back to normal",
            },
            commonMistakes: [
              "Confusing insulin (lowers glucose) with glucagon (raises glucose)",
              "Thinking homeostasis means no change — it means controlled, stable conditions",
              "Believing sweating warms the body — evaporation of sweat cools it",
            ],
            realLifeLink:
              "Kenyan diabetics monitor blood glucose and may need insulin injections because their pancreas cannot regulate it — a failure of homeostasis.",
            diagrams: [table(["Condition", "Hormone released", "Effect"], [["High blood glucose", "Insulin", "Cells absorb glucose; liver stores glycogen"], ["Low blood glucose", "Glucagon", "Liver converts glycogen to glucose"], ["Overheating", "Sweating + vasodilation", "Heat loss cools body"], ["Too cold", "Vasoconstriction + shivering", "Heat conservation and generation"]], "Homeostatic responses")],
          },
          principles: [
            {
              kind: "definition",
              title: "Homeostasis",
              statement: "Maintenance of constant internal conditions within narrow limits.",
            },
            {
              kind: "principle",
              title: "Negative feedback",
              statement: "A response that reverses the change that triggered it.",
            },
            {
              kind: "definition",
              title: "Insulin",
              statement: "Hormone that lowers blood glucose.",
            },
          ],
          questions: [
            q1(
              "bio11b-homeo-01",
              "foundation",
              "Homeostasis is:",
              mcq(
                [
                  "Growth of the body",
                  "Maintenance of constant internal conditions",
                  "Production of gametes",
                  "Digestion of food",
                ],
                1,
              ),
              "Maintenance of constant internal conditions",
              ["Homeostasis keeps temperature, glucose and pH stable."],
            ),
            q1(
              "bio11b-homeo-02",
              "foundation",
              "Insulin lowers blood glucose by:",
              text([
                "promoting glucose absorption by cells and glycogen storage in the liver",
                "releasing glucose from the liver",
                "increasing heart rate",
                "producing urine",
              ]),
              "insulin promotes glucose absorption and glycogen storage",
              ["Insulin moves glucose out of blood into cells and liver."],
            ),
            q1(
              "bio11b-homeo-03",
              "foundation",
              "Glucagon raises blood glucose by:",
              text([
                "stimulating the liver to convert glycogen into glucose",
                "increasing insulin",
                "absorbing glucose into cells",
                "causing sweating",
              ]),
              "stimulating the liver to convert glycogen into glucose",
              ["Glucagon acts on the liver when glucose is low."],
            ),
            q1(
              "bio11b-homeo-04",
              "foundation",
              "Sweating helps cool the body because:",
              mcq(
                [
                  "sweat is cold",
                  "evaporation of sweat removes heat from the skin",
                  "sweat blocks sunlight",
                  "sweating lowers blood pressure",
                ],
                1,
              ),
              "evaporation of sweat removes heat from the skin",
              ["Evaporative cooling lowers skin temperature."],
            ),
            q1(
              "bio11b-homeo-05",
              "standard",
              "Explain what is meant by negative feedback.",
              text([
                "a change in the internal environment triggers a response that reverses the change, restoring the set point",
                "feedback that is always negative",
                "a response that makes the change bigger",
                "feedback from the brain only",
              ]),
              "response reverses the change that triggered it",
              ["The result opposes the original stimulus — hence 'negative'."],
            ),
            q1(
              "bio11b-homeo-06",
              "standard",
              "When blood glucose falls during exercise, which hormone is released and what does it do?",
              text([
                "glucagon is released; it stimulates the liver to release stored glucose into the blood",
                "insulin is released; it absorbs glucose",
                "adrenaline only; it raises temperature",
                "thyroxine; it speeds metabolism",
              ]),
              "glucagon is released, raising blood glucose",
              ["Low glucose → glucagon → liver releases glucose."],
            ),
            q1(
              "bio11b-homeo-07",
              "standard",
              "What happens to blood vessels in the skin when the body is too hot?",
              mcq(
                [
                  "They constrict to conserve heat",
                  "They dilate (vasodilation) to increase heat loss",
                  "They close completely",
                  "They burst",
                ],
                1,
              ),
              "They dilate (vasodilation) to increase heat loss",
              ["Dilated vessels bring warm blood to the skin surface."],
            ),
            q1(
              "bio11b-homeo-08",
              "standard",
              "Shivering is a homeostatic response to cold because it:",
              text([
                "generates heat through rapid muscle contractions",
                "reduces blood flow",
                "traps sweat",
                "dilates blood vessels",
              ]),
              "generates heat through rapid muscle contractions",
              ["Muscle activity produces heat to warm the body."],
            ),
            q1(
              "bio11b-homeo-09",
              "standard",
              "Diabetes mellitus results from:",
              mcq(
                [
                  "Too much insulin",
                  "Failure to regulate blood glucose properly",
                  "Too little glucagon only",
                  "Overactive hypothalamus",
                ],
                1,
              ),
              "Failure to regulate blood glucose properly",
              ["Either insulin deficiency or resistance causes high blood sugar."],
            ),
            bq({
              key: "bio11b-homeo-10",
              difficulty: "standard",
              prompt:
                "Trace the homeostatic response when blood glucose rises after a meal.",
              answer: text([
                "pancreas detects high glucose → secretes insulin → cells absorb glucose and liver stores glycogen → blood glucose returns to normal",
                "high glucose → insulin → glucose absorbed/stored → normal",
              ]),
              finalAnswer:
                 "High glucose → insulin → glucose absorbed by cells and stored as glycogen → normal level",
              steps: [
                ["Identify trigger and hormone", "High glucose triggers insulin release.", "M1"],
                ["Describe the correction", "Glucose moves into cells/liver glycogen; level falls.", "A1"],
              ],
            }),
            q1(
              "bio11b-homeo-11",
              "foundation",
              "Which organ detects changes in blood glucose and releases insulin or glucagon?",
              mcq(["Liver", "Pancreas", "Thyroid", "Kidney"], 1),
              "Pancreas",
              ["The pancreas contains islets that secrete insulin and glucagon."],
            ),
            q1(
              "bio11b-homeo-12",
              "standard",
              "Why is homeostasis important for enzymes?",
              text([
                "enzymes work best at specific temperatures and pH; stable internal conditions keep them functioning efficiently",
                "enzymes need constant change",
                "homeostasis stops enzymes",
                "enzymes only work in cold",
              ]),
              "enzymes need stable temperature and pH to work efficiently",
              ["Denaturation occurs outside the optimal range."],
            ),
            bq({
              key: "bio11b-homeo-13",
              difficulty: "advanced",
              prompt:
                "A person has type 1 diabetes. Explain the failure in homeostasis and how insulin treatment helps.",
              answer: text([
                "the pancreas fails to produce insulin so blood glucose stays high; injected insulin restores the normal response of moving glucose into cells and storing glycogen",
                "no insulin produced; injections replace it to lower glucose",
              ]),
              finalAnswer:
                 "Pancreas cannot make insulin; injections replace it to control blood glucose",
              steps: [
                ["Identify the defect", "Insulin production fails.", "M1"],
                ["Explain treatment", "Injected insulin performs the missing action.", "A1"],
              ],
            }),
            q1(
              "bio11b-homeo-14",
              "standard",
              "Vasoconstriction in cold weather helps homeostasis by:",
              text([
                "reducing blood flow to the skin surface so less heat is lost",
                "increasing sweating",
                "dilating vessels",
                "generating heat directly",
              ]),
              "reducing blood flow to skin surface to conserve heat",
              ["Constriction shunts blood away from the cold surface."],
            ),
            q1(
              "bio11b-homeo-15",
              "foundation",
              "Which is NOT an example of homeostasis?",
              mcq(
                [
                  "Sweating when hot",
                  "Insulin release after a meal",
                  "Growth of bones in childhood",
                  "Shivering when cold",
                ],
                2,
              ),
              "Growth of bones in childhood",
              ["Growth is development, not maintenance of steady state."],
            ),
            bq({
              key: "bio11b-homeo-16",
              difficulty: "advanced",
              prompt:
                "Compare the body's responses to overheating and to becoming too cold.",
              answer: text([
                "overheating: vasodilation increases blood flow to skin and sweating evaporates heat; cold: vasoconstriction reduces heat loss and shivering generates heat",
                "heat: dilate vessels and sweat; cold: constrict vessels and shiver",
              ]),
              finalAnswer:
                 "Hot → vasodilation + sweating (heat loss); cold → vasoconstriction + shivering (heat conservation/generation)",
              steps: [
                ["Describe overheating response", "Vasodilation and sweating increase heat loss.", "M1"],
                ["Describe cold response", "Vasoconstriction and shivering conserve/generate heat.", "A1"],
              ],
            }),
            q1(
              "bio11b-homeo-17",
              "foundation",
              "The set point of a homeostatic system is:",
              text([
                "the normal value the body tries to maintain, e.g. about 37 °C",
                "the highest possible value",
                "the temperature outside",
                "the point of no return",
              ]),
              "the normal value the body maintains, e.g. ~37 °C",
              ["Set point is the target around which feedback operates."],
            ),
            q1(
              "bio11b-homeo-18",
              "foundation",
              "After exercise, blood glucose may fall. Name the hormone released and its target organ.",
              text(["glucagon; liver", "insulin; pancreas"]),
              "glucagon; liver",
              ["Glucagon acts on the liver to release stored glucose."],
            ),
            q1(
              "bio11b-homeo-19",
              "advanced",
              "Explain how the hypothalamus coordinates temperature regulation.",
              text([
                "it acts as the body's thermostat, detecting blood temperature and signalling responses such as sweating, vasodilation, shivering and vasoconstriction",
                "it produces insulin",
                "it digests food",
                "it is part of the lung",
              ]),
              "hypothalamus acts as thermostat triggering heat-loss or heat-gain responses",
              ["It compares actual temperature to set point and activates effectors."],
            ),
            q1(
              "bio11b-homeo-20",
              "foundation",
              "When blood glucose is high, the liver:",
              mcq(
                [
                  "Releases glucose",
                  "Stores glucose as glycogen",
                  "Produces glucagon",
                  "Breaks down glycogen",
                ],
                1,
              ),
              "Stores glucose as glycogen",
              ["Under insulin's influence the liver converts glucose to glycogen."],
            ),
            q1(
              "bio11b-homeo-21",
              "foundation",
              "The normal human body temperature is about:",
              mcq(["25 °C", "37 °C", "42 °C", "20 °C"], 1),
              "37 °C",
              ["37 °C (98.6 °F) is the homeostatic set point."],
            ),
            bq({
              key: "bio11b-homeo-22",
              difficulty: "standard",
              prompt:
                "State two conditions the body must keep constant for cells to function properly.",
              answer: text([
                "blood glucose and body temperature; also water balance/pH",
                "temperature and glucose; water and pH",
              ]),
              finalAnswer: "e.g. blood glucose and body temperature (accept water balance, pH)",
              steps: [
                ["Give first condition", "Any valid homeostatic variable.", "B1"],
                ["Give second condition", "Any valid different variable.", "B1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "ecology-deep-dive",
      title: "Ecology Deep Dive",
      description:
        "Explore nutrient cycles, population dynamics and ecological succession in Kenyan ecosystems.",
      concepts: [
        makeConcept({
          slug: "nutrient-cycles-carbon-nitrogen-and-water",
          title: "Nutrient cycles: carbon, nitrogen and water",
          summary:
            "Describe how carbon, nitrogen and water move between living things and the environment.",
          lesson: {
            objectives: [
              "Describe the carbon cycle",
              "Explain the nitrogen cycle processes",
              "Describe the water cycle",
              "Relate nutrient cycles to agriculture and pollution",
            ],
            explanation: [
              "Nutrient cycles recycle elements between living organisms and the non-living environment. Unlike energy, which flows through ecosystems and is lost as heat, nutrients are reused.",
              "In the carbon cycle, plants take in CO2 during photosynthesis and fix it into glucose. All organisms release CO2 during respiration; decomposers release CO2 when breaking down dead matter; combustion of fossil fuels and wood releases stored carbon as CO2. Carbon is stored long-term in fossil fuels, forests and oceans.",
              "In the nitrogen cycle, atmospheric N2 is unusable by most organisms. Nitrogen-fixing bacteria (e.g. Rhizobium in legume root nodules) and lightning convert N2 to ammonia. Decomposers convert proteins to ammonia (ammonification); Nitrosomonas oxidises ammonia to nitrites and Nitrobacter to nitrates (nitrification). Plants absorb nitrates to make proteins. Denitrifying bacteria return nitrates to N2 gas, completing the cycle.",
              "The water cycle involves evaporation from oceans and lakes, transpiration from plants, condensation into clouds, and precipitation as rain or dew. Water is essential for photosynthesis, transport and temperature regulation.",
              "Human activities disturb these cycles: fertilisers add excess nitrates causing eutrophication; burning fossil fuels raises atmospheric CO2 driving climate change; deforestation reduces carbon uptake.",
            ],
            keyFacts: [
              { title: "Carbon cycle", statement: "Photosynthesis fixes CO2; respiration and decomposition release it." },
              { title: "Nitrogen fixation", statement: "Bacteria/lightning convert N2 to usable ammonia." },
              { title: "Nitrification", statement: "Ammonia → nitrites → nitrates by soil bacteria." },
              { title: "Denitrification", statement: "Bacteria return nitrates to N2 gas." },
              { title: "Eutrophication", statement: "Excess nutrients cause algal blooms and oxygen depletion." },
            ],
            workedExample: {
              problem:
"A farmer plants beans (a legume) in a field. Explain how this helps soil fertility.",
              steps: [
                "Legumes host Rhizobium bacteria in root nodules.",
                "Rhizobium fixes atmospheric N2 into ammonia/nitrates usable by plants, enriching the soil.",
              ],
              answer: "Rhizobium in legume roots fixes nitrogen, adding nutrients to the soil",
            },
            commonMistakes: [
              "Thinking plants can use atmospheric nitrogen directly — they need fixed nitrogen",
              "Confusing nitrification (ammonia to nitrate) with nitrogen fixation (N2 to ammonia)",
              "Believing nutrients are used once — they are recycled in cycles",
            ],
            realLifeLink:
              "Kenyan farmers rotate beans and maize because legumes fix nitrogen, reducing the need for expensive fertiliser.",
            diagrams: [nitrogenTable, carbonTable, cycleDiagram],
          },
          principles: [
            {
              kind: "definition",
              title: "Nutrient cycle",
              statement: "Pathway by which elements move between living things and the environment.",
            },
            {
              kind: "principle",
              title: "Nitrogen fixation",
              statement: "Conversion of N2 gas into usable ammonia by bacteria or lightning.",
            },
            {
              kind: "principle",
              title: "Carbon fixation",
              statement: "Photosynthesis converts CO2 into organic compounds.",
            },
          ],
          questions: [
            q1(
              "bio11b-cycle-01",
              "foundation",
              "Which process removes carbon dioxide from the atmosphere?",
              mcq(
                [
                  "Respiration",
                  "Photosynthesis",
                  "Decomposition",
                  "Combustion",
                ],
                1,
              ),
              "Photosynthesis",
              ["Plants fix CO2 into glucose during photosynthesis."],
            ),
            q1(
              "bio11b-cycle-02",
              "foundation",
              "Most nitrogen in the atmosphere exists as:",
              mcq(["Ammonia", "Nitrates", "Nitrogen gas (N2)", "Nitrites"], 2),
              "Nitrogen gas (N2)",
              ["About 78% of air is N2, which most organisms cannot use directly."],
            ),
            q1(
              "bio11b-cycle-03",
              "foundation",
              "Rhizobium bacteria live in root nodules of legumes and:",
              text([
                "fix atmospheric nitrogen into ammonia",
                "cause plant disease",
                "decompose dead roots",
                "produce flowers",
              ]),
              "fix atmospheric nitrogen into ammonia",
              ["Rhizobium converts N2 to usable nitrogen compounds."],
            ),
            q1(
              "bio11b-cycle-04",
              "foundation",
              "Nitrification is the conversion of:",
              mcq(
                [
                  "N2 to ammonia",
                  "Ammonia to nitrites and then nitrates",
                  "Nitrates to N2",
                  "Proteins to glucose",
                ],
                1,
              ),
              "Ammonia to nitrites and then nitrates",
              ["Nitrosomonas and Nitrobacter carry out nitrification."],
            ),
            q1(
              "bio11b-cycle-05",
              "foundation",
              "Name the process that returns nitrates to atmospheric nitrogen gas.",
              text(["denitrification", "Denitrification"]),
              "denitrification",
              ["Denitrifying bacteria reduce nitrates back to N2."],
            ),
            q1(
              "bio11b-cycle-06",
              "standard",
              "Explain ammonification.",
              text([
                "decomposers break down proteins in dead organic matter and release ammonia into the soil",
                "plants absorb ammonia",
                "bacteria fix nitrogen gas",
                "nitrogen is burned",
              ]),
              "decomposers release ammonia from dead organic matter",
              ["Fungi and bacteria convert proteins to ammonia."],
            ),
            q1(
              "bio11b-cycle-07",
              "standard",
              "Why can't most plants use atmospheric nitrogen gas directly?",
              text([
                "the N≡N triple bond is very strong and plants lack the enzymes to break it",
                "there is no nitrogen in air",
                "plants only use oxygen",
                "nitrogen gas is toxic",
              ]),
              "the N≡N triple bond is too strong for plants to break",
              ["Only nitrogen-fixing bacteria and lightning can break N2."],
            ),
            q1(
              "bio11b-cycle-08",
              "standard",
              "Which human activity adds excess nitrates to water bodies causing eutrophication?",
              mcq(
                [
                  "Planting trees",
                  "Runoff of fertilisers from farms",
                  "Rainfall",
                  "Photosynthesis",
                ],
                1,
              ),
              "Runoff of fertilisers from farms",
              ["Nitrate-rich runoff triggers algal blooms and oxygen depletion."],
            ),
            q1(
              "bio11b-cycle-09",
              "foundation",
              "In the carbon cycle, where is carbon stored for millions of years?",
              text([
                "in fossil fuels, forests and oceans",
                "only in animals",
                "in the atmosphere only",
                "in rocks only",
              ]),
              "in fossil fuels, forests and oceans",
              ["Fossil fuels are ancient stored carbon released by combustion."],
            ),
            bq({
              key: "bio11b-cycle-10",
              difficulty: "standard",
              prompt:
                "Trace the path of a nitrogen atom from the atmosphere to a plant protein and back to the atmosphere.",
              answer: text([
                "N2 fixed by Rhizobium/lightning to ammonia → nitrified to nitrates → absorbed by plant roots → incorporated into proteins → eaten by animals/decomposed → denitrified back to N2",
                "fixation → nitrification → plant uptake → decomposition → denitrification",
              ]),
              finalAnswer:
                 "N2 → fixation → nitrates → plant protein → decomposition → denitrification → N2",
              steps: [
                ["Describe entry into soil", "Fixation and nitrification make nitrates.", "M1"],
                ["Describe return to air", "Denitrification converts nitrates back to N2.", "A1"],
              ],
            }),
            q1(
              "bio11b-cycle-11",
              "foundation",
              "Transpiration contributes to the water cycle by releasing:",
              mcq(
                [
                  "Carbon dioxide",
                  "Water vapour from leaves",
                  "Oxygen only",
                  "Nitrogen gas",
                ],
                1,
              ),
              "Water vapour from leaves",
              ["Water evaporates through stomata and joins the atmosphere."],
            ),
            q1(
              "bio11b-cycle-12",
              "advanced",
              "Why are nutrient cycles described as cycles while energy flow is not?",
              text([
                "nutrients are recycled between organisms and environment, but energy flows through and is lost as heat",
                "energy also cycles",
                "nutrients are destroyed",
                "cycles have no losses",
              ]),
              "nutrients are recycled; energy flows through and is lost as heat",
              ["Elements persist; energy is dissipated."],
            ),
            q1(
              "bio11b-cycle-13",
              "advanced",
              "Explain how burning fossil fuels disrupts the carbon cycle and affects climate.",
              text([
                "combustion releases carbon stored for millions of years as CO2 faster than natural cycles can absorb it, increasing atmospheric CO2 and enhancing the greenhouse effect",
                "it removes CO2",
                "it has no effect",
                "it only affects oceans",
              ]),
              "releases stored carbon as CO2, raising greenhouse gases and warming climate",
              ["Rate of release exceeds natural absorption."],
            ),
            q1(
              "bio11b-cycle-14",
              "foundation",
              "What is the role of decomposers in nutrient cycles?",
              text([
                "they break down dead organic matter, releasing nutrients like ammonia and CO2 back into soil and air",
                "they produce food",
                "they fix nitrogen",
                "they evaporate water",
              ]),
              "they recycle nutrients from dead matter back to soil and air",
              ["Decomposition closes nutrient loops."],
            ),
            q1(
              "bio11b-cycle-15",
              "standard",
              "Lightening contributes to the nitrogen cycle by:",
              mcq(
                [
                  "Fixing nitrogen gas into usable compounds",
                  "Producing nitrates directly in plants",
                  "Killing decomposers",
                  "Evaporating water",
                ],
                0,
              ),
              "Fixing nitrogen gas into usable compounds",
              ["Lightning's energy converts N2 to ammonia/nitrates that reach soil with rain."],
            ),
            bq({
              key: "bio11b-cycle-16",
              difficulty: "advanced",
              prompt:
                "A lake near a Kenyan flower farm turns green and fish die. Explain the process involved using nutrient cycle knowledge.",
              answer: text([
                "fertiliser runoff adds nitrates/phosphates to the lake; algae and water plants grow explosively (algal bloom); when they die, decomposers consume oxygen decomposing them, depleting dissolved oxygen and suffocating fish — eutrophication",
                "fertiliser runoff → algal bloom → decomposition uses oxygen → fish die (eutrophication)",
              ]),
              finalAnswer:
                 "Nutrient runoff → algal bloom → oxygen depletion by decomposers → fish deaths (eutrophication)",
              steps: [
                ["Identify nutrient input", "Fertiliser runoff adds nitrates/phosphates.", "M1"],
                ["Explain oxygen depletion", "Bloom dies; decomposers use up dissolved oxygen.", "A1"],
              ],
            }),
            q1(
              "bio11b-cycle-17",
              "foundation",
              "Plants absorb nitrogen from soil mainly as:",
              mcq(
                ["Nitrogen gas",
                  "Nitrates and ammonium ions",
                  "Proteins",
                  "Oxygen",
                ],
                1,
              ),
              "Nitrates and ammonium ions",
              ["Roots take up dissolved nitrate/ammonium ions."],
            ),
            q1(
              "bio11b-cycle-18",
              "standard",
              "Why do leguminous crops like beans improve soil for the next season?",
              text([
                "they host nitrogen-fixing bacteria that add usable nitrogen compounds to the soil",
                "they remove all nutrients",
                "they prevent rain",
                "they kill decomposers",
              ]),
              "they fix nitrogen via Rhizobium, enriching the soil",
              ["Legume–Rhizobium symbiosis adds nitrogen for following crops."],
            ),
            q1(
              "bio11b-cycle-19",
              "standard",
              "Evaporation and condensation are key stages of the:",
              mcq(
                ["Carbon cycle",
                  "Nitrogen cycle",
                  "Water cycle",
                  "Food chain",
                ],
                2,
              ),
              "Water cycle",
              ["Water evaporates, condenses into clouds and falls as precipitation."],
            ),
            q1(
              "bio11b-cycle-20",
              "advanced",
              "Explain why deforestation can contribute to climate change through the carbon cycle.",
              text([
                "trees absorb CO2 in photosynthesis; cutting forests removes this carbon sink and burning releases stored carbon, raising atmospheric CO2",
                "deforestation adds oxygen",
                "trees do not absorb CO2",
                "it only affects rainfall",
              ]),
              "deforestation removes a CO2 sink and burning releases stored carbon",
              ["Less photosynthesis and more combustion both raise CO2."],
            ),
            bq({
              key: "bio11b-cycle-21",
              difficulty: "standard",
              prompt:
                "State the three main processes of the nitrogen cycle and what each does.",
              answer: text([
                "nitrogen fixation converts N2 to ammonia; nitrification converts ammonia to nitrates; denitrification converts nitrates back to N2",
                "fixation makes ammonia, nitrification makes nitrates, denitrification returns N2",
              ]),
              finalAnswer:
                 "Fixation (N2→ammonia), nitrification (ammonia→nitrates), denitrification (nitrates→N2)",
              steps: [
                ["Name process 1", "Nitrogen fixation.", "B1"],
                ["Name processes 2 and 3", "Nitrification and denitrification.", "B1"],
              ],
            }),
            q1(
              "bio11b-cycle-22",
              "standard",
              "In the carbon cycle, animals release CO2 mainly through:",
              mcq(
                [
                  "Photosynthesis",
                  "Respiration",
                  "Transpiration",
                  "Nitrification",
                ],
                1,
              ),
              "Respiration",
              ["Cellular respiration releases CO2 from broken-down glucose."],
            ),
            q1(
              "bio11b-cycle-23",
              "advanced",
              "A Kenyan district bans bush burning. Explain the benefit to the carbon cycle.",
              text([
                "preventing combustion stops the release of stored carbon as CO2 and protects vegetation that continues to absorb CO2, reducing greenhouse gas accumulation",
                "it makes the air cooler only",
                "it prevents rain",
                "it has no effect on carbon",
              ]),
              "prevents CO2 release and preserves carbon-absorbing vegetation",
              ["Less combustion = less CO2; more plants = more uptake."],
            ),
          ],
        }),
        makeConcept({
          slug: "population-ecology-and-succession",
          title: "Population ecology and succession",
          summary:
            "Describe population growth, limiting factors and ecological succession in ecosystems.",
          lesson: {
            objectives: [
              "Define population density and growth rate",
              "Distinguish density-dependent and density-independent factors",
              "Describe exponential and logistic growth",
              "Explain primary and secondary succession",
            ],
            explanation: [
              "A population is a group of organisms of the same species in an area. Population density is the number per unit area. Population growth depends on the balance between birth rate, death rate, immigration and emigration.",
              "When resources are unlimited, populations grow exponentially (J-shaped curve). In reality, resources are finite, so growth slows and levels off at the carrying capacity (K) — the maximum population the environment can sustain, producing an S-shaped (logistic) curve.",
              "Limiting factors control population size. Density-dependent factors increase in effect as population grows: food shortage, disease, predation and competition. Density-independent factors affect populations regardless of density: drought, floods, fires and extreme temperatures.",
              "Succession is the predictable change in species composition of a community over time. Primary succession starts on bare rock or newly formed land (e.g. after a volcanic eruption like parts of Hell's Gate) with pioneer species such as lichens and mosses. Secondary succession occurs where soil already exists, such as after a fire or abandoned farmland — grasses appear first, then shrubs, then trees.",
              "In Kenya, succession explains forest regrowth after fires in Kakamega, recovery of grazing land in the Rift Valley, and ecosystem changes around Lake Victoria.",
            ],
            keyFacts: [
              { title: "Population density", statement: "Number of individuals per unit area." },
              { title: "Carrying capacity", statement: "Maximum population an environment can sustain." },
              { title: "Density-dependent", statement: "Factors whose effect rises with population size (food, disease)." },
              { title: "Density-independent", statement: "Factors affecting all densities equally (drought, fire)." },
              { title: "Succession", statement: "Predictable change in community species over time." },
            ],
            workedExample: {
              problem:
"A population of 200 antelopes in 50 km². Calculate population density.",
              steps: [
                "Density = population / area = 200 / 50 = 4 antelopes per km².",
              ],
              answer: "4 antelopes per km²",
            },
            commonMistakes: [
              "Confusing exponential (unlimited) with logistic (limited) growth",
              "Thinking density-independent factors depend on crowding — they do not",
              "Believing succession is random — the sequence is predictable",
            ],
            realLifeLink:
              "Kenya's wildlife managers track elephant populations in Amboseli to keep numbers near carrying capacity and reduce human-wildlife conflict.",
            diagrams: [flow("Ecological succession after a fire", [["Bare ground after fire", "Soil remains; only ashes and roots survive."], ["Grasses and herbs", "Pioneer plants colonise quickly from seed bank."], ["Shrubs", "Shrubs outcompete grasses for light."], ["Trees and climax community", "Slow-growing trees dominate, forming stable ecosystem."]], { caption: "Secondary succession restores a burned ecosystem over time." })],
          },
          principles: [
            {
              kind: "definition",
              title: "Population density",
              statement: "Number of individuals of a species per unit area.",
            },
            {
              kind: "definition",
              title: "Carrying capacity",
              statement: "Maximum population size an environment can sustain.",
            },
            {
              kind: "definition",
              title: "Succession",
              statement: "Directional change in community composition over time.",
            },
          ],
          questions: [
            q1(
              "bio11b-pop-01",
              "foundation",
              "Population density is calculated as:",
              mcq(
                [
                  "Population × area",
                  "Population ÷ area",
                  "Area ÷ population",
                  "Births − deaths",
                ],
                1,
              ),
              "Population ÷ area",
              ["Density = number of individuals per unit area."],
            ),
            q1(
              "bio11b-pop-02",
              "foundation",
              "The carrying capacity (K) of an environment is:",
              mcq(
                [
                  "The largest animal",
                  "The maximum population the environment can sustain",
                  "The number of predators",
                  "The birth rate",
                ],
                1,
              ),
              "The maximum population the environment can sustain",
              ["Beyond K, resources cannot support more individuals."],
            ),
            q1(
              "bio11b-pop-03",
              "foundation",
              "Exponential population growth occurs when:",
              mcq(
                [
                  "Resources are unlimited",
                  "Resources are scarce",
                  "Disease is rampant",
                  "Predators are many",
                ],
                0,
              ),
              "Resources are unlimited",
              ["Unrestricted growth produces a J-shaped curve."],
            ),
            q1(
              "bio11b-pop-04",
              "foundation",
              "Pioneer species in primary succession are typically:",
              mcq(
                [
                  "Large trees",
                  "Lichens and mosses",
                  "Elephants",
                  "Grasses only",
                ],
                1,
              ),
              "Lichens and mosses",
              ["They tolerate bare rock and begin soil formation."],
            ),
            q1(
              "bio11b-pop-05",
              "standard",
              "Distinguish density-dependent from density-independent limiting factors, giving one example of each.",
              text([
                "density-dependent factors increase in effect as population grows, e.g. food shortage or disease; density-independent factors affect populations regardless of size, e.g. drought or fire",
                "dependent: food/disease; independent: drought/fire",
              ]),
              "dependent = food/disease rise with density; independent = drought/fire affect all",
              ["Key is whether the factor's impact depends on population density."],
            ),
            q1(
              "bio11b-pop-06",
              "standard",
              "Why does population growth slow as it approaches carrying capacity?",
              text([
                "resources like food, water and space become limiting, increasing competition and reducing birth rate or increasing death rate",
                "animals stop reproducing",
                "predators disappear",
                "the environment grows",
              ]),
              "resources become limiting, increasing competition and deaths",
              ["Finite resources cause the S-shaped logistic curve."],
            ),
            q1(
              "bio11b-pop-07",
              "standard",
              "A disease outbreak kills many gazelles regardless of how dense they are. Classify this factor.",
              mcq(
                [
                  "Density-dependent",
                  "Density-independent",
                  "Succession",
                  "Carrying capacity",
                ],
                1,
              ),
              "Density-independent",
              ["The outbreak kills regardless of population density — treat as independent."],
            ),
            q1(
              "bio11b-pop-08",
              "standard",
              "Secondary succession differs from primary succession because it:",
              mcq(
                [
                  "Starts on bare rock with no soil",
                  "Starts where soil already exists, e.g. after fire or farming",
                  "Never reaches trees",
                  "Only happens in water",
                ],
                1,
              ),
              "Starts where soil already exists, e.g. after fire or farming",
              ["Soil presence lets grasses and shrubs establish quickly."],
            ),
            q1(
              "bio11b-pop-09",
              "standard",
              "Which sequence shows correct secondary succession?",
              mcq(
                [
                  "Trees → shrubs → grasses → bare ground",
                  "Grasses → shrubs → trees → stable community",
                  "Bare rock → trees → mosses",
                  "Animals → plants → soil",
                ],
                1,
              ),
              "Grasses → shrubs → trees → stable community",
              ["Fast colonisers first, slow trees last."],
            ),
            bq({
              key: "bio11b-pop-10",
              difficulty: "standard",
              prompt:
                "A herd of 300 impalas lives in a 60 km² reserve. Calculate the population density.",
              answer: num(5, "impalas per km²"),
              finalAnswer: "5 impalas per km²",
              steps: [
                ["Formula", "Density = population ÷ area.", "M1"],
                ["Calculate", "300 ÷ 60 = 5.", "A1"],
              ],
            }),
            q1(
              "bio11b-pop-11",
              "foundation",
              "Immigration in population ecology refers to:",
              mcq(
                [
                  "Individuals leaving the population",
                  "Individuals entering the population from elsewhere",
                  "Births within the population",
                  "Deaths in the population",
                ],
                1,
              ),
              "Individuals entering the population from elsewhere",
              ["Immigration adds individuals; emigration removes them."],
            ),
            q1(
              "bio11b-pop-12",
              "standard",
              "Why is an S-shaped (logistic) growth curve more realistic than a J-shaped (exponential) curve?",
              text([
                "because resources are finite, growth slows and levels off at carrying capacity",
                "because populations never grow",
                "because J-shaped curves are always wrong",
                "because births stop completely",
              ]),
              "resources are finite so growth slows at carrying capacity",
              ["Real environments impose limits, unlike the exponential model."],
            ),
            q1(
              "bio11b-pop-13",
              "advanced",
              "A drought kills 40% of a zebra population in Amboseli. Explain whether this is density-dependent or independent and predict the effect on the survivors.",
              text([
                "density-independent — drought affects all zebras regardless of density; survivors face less competition for remaining resources so the population may recover faster initially",
                "density-dependent because zebras are crowded",
                "it has no effect",
                "the population will go extinct",
              ]),
              "density-independent; survivors face less competition and may recover",
              ["Drought is abiotic and affects all densities equally."],
            ),
            q1(
              "bio11b-pop-14",
              "standard",
              "In primary succession on new volcanic rock, the first organisms are called:",
              mcq(
                [
                  "Climax species",
                  "Pioneer species",
                  "Decomposers",
                  "Predators",
                ],
                1,
              ),
              "Pioneer species",
              ["Pioneers like lichens colonise lifeless substrates first."],
            ),
            q1(
              "bio11b-pop-15",
              "advanced",
              "Why do fewer individuals of top predators (like lions) exist compared to prey (like zebras)?",
              text([
                "only about 10% of energy passes up each trophic level, so a large prey base is needed to support few predators",
                "predators reproduce faster",
                "prey are weaker",
                "predators eat only plants",
              ]),
              "only ~10% of energy transfers up, requiring many prey per predator",
              ["Energy pyramid limits top-level numbers."],
            ),
            bq({
              key: "bio11b-pop-16",
              difficulty: "advanced",
              prompt:
                "Explain why a disease spreads faster in a densely crowded refugee camp than in a sparsely populated village.",
              answer: text([
                "high density increases contact between individuals and disease is a density-dependent factor, so transmission rises steeply with crowding; the village's low density slows spread",
                "density-dependent disease spreads faster in crowds",
              ]),
              finalAnswer:
                 "Crowding raises contact rates; disease is density-dependent so spread accelerates with density",
              steps: [
                ["Identify factor type", "Disease transmission is density-dependent.", "M1"],
                ["Explain the difference", "High density → more contact → faster spread.", "A1"],
              ],
            }),
            q1(
              "bio11b-pop-17",
              "foundation",
              "A climax community is:",
              mcq(
                [
                  "The first plants to grow",
                  "The stable, final community at the end of succession",
                  "A community of only animals",
                  "An unstable early stage",
                ],
                1,
              ),
              "The stable, final community at the end of succession",
              ["Climax is the endpoint where species composition stabilises."],
            ),
            q1(
              "bio11b-pop-18",
              "foundation",
              "How does competition act as a limiting factor?",
              text([
                "when resources are scarce, individuals compete for food, water or space, reducing survival and reproduction",
                "competition increases births",
                "it has no effect on populations",
                "it only affects plants",
              ]),
              "competition for scarce resources reduces survival and reproduction",
              ["Intraspecific competition intensifies with density."],
            ),
            q1(
              "bio11b-pop-19",
              "advanced",
              "A Kenyan conservancy wants to increase the carrying capacity for elephants. Suggest two management actions and explain how each works.",
              text([
                "create wildlife corridors to expand available habitat/food range; provide supplementary water points during drought — both increase the resources that set carrying capacity",
                "cull all predators and add water",
                "build more fences only",
                "introduce more elephants",
              ]),
              "expand habitat/resources (corridors, water) to raise carrying capacity",
              ["Carrying capacity depends on resource availability."],
            ),
            q1(
              "bio11b-pop-20",
              "standard",
              "Which factor would most likely be density-dependent?",
              mcq(
                [
                  "A volcanic eruption",
                  "Spread of disease in a crowded herd",
                  "A flood",
                  "An earthquake",
                ],
                1,
              ),
              "Spread of disease in a crowded herd",
              ["Disease transmission depends on contact, which rises with density."],
            ),
            bq({
              key: "bio11b-pop-21",
              difficulty: "standard",
              prompt:
                "Define succession and give one example of primary and one of secondary succession in Kenya.",
              answer: text([
                "succession is the predictable change in community species over time; primary example: lichens on new volcanic rock (e.g. Hell's Gate), secondary example: grass→shrub→forest regrowth after fire in Kakamega",
                "predictable community change; primary on bare rock, secondary after fire/farming",
              ]),
              finalAnswer:
                 "Succession = predictable community change; primary e.g. volcanic rock, secondary e.g. post-fire regrowth",
              steps: [
                ["Define succession", "Directional change in species composition.", "M1"],
                ["Give examples", "Primary: bare rock; secondary: post-disturbance soil.", "A1"],
              ],
            }),
            q1(
              "bio11b-pop-22",
              "foundation",
              "Emigration differs from immigration in that emigration is:",
              mcq(
                [
                  "Individuals entering the area",
                  "Individuals leaving the population",
                  "Birth of offspring",
                  "Arrival of predators",
                ],
                1,
              ),
              "Individuals leaving the population",
              ["Emigration removes individuals; immigration adds them."],
            ),
            q1(
              "bio11b-pop-23",
              "advanced",
              "Evaluate: 'Protected areas can hold unlimited numbers of animals.'",
              text([
                "false — protected areas have finite resources, so populations level off at carrying capacity; excess animals face starvation, disease or must disperse",
                "true — protection means no limits",
                "true — parks are infinite",
                "only true for elephants",
              ]),
              "false — carrying capacity still limits populations",
              ["Protection does not remove resource limits."],
            ),
          ],
        }),
      ],
    },
  ],
};
