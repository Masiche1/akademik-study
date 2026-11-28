import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Biology.
 * Strands: Genetics; Human Physiology. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const mendelTable = table(
  ["Generation", "Genotype", "Phenotype"],
  [
    ["P1", "TT × tt", "Tall × dwarf"],
    ["F1", "Tt", "All tall"],
    ["F2", "TT, Tt, tt", "3 tall : 1 dwarf"],
  ],
  "Mendel's monohybrid cross for height",
);

const dnaTable = table(
  ["Component", "Structure", "Function"],
  [
    ["DNA", "Double helix of nucleotides", "Stores genetic information"],
    ["Gene", "Segment of DNA", "Codes for a protein/trait"],
    ["Chromosome", "Coiled DNA with proteins", "Carries genes; 46 in humans"],
    ["Nucleotide", "Sugar + phosphate + base", "Building block of DNA"],
  ],
  "DNA and genetic material",
);

const neuronTable = table(
  ["Part", "Function"],
  [
    ["Dendrites", "Receive signals from other neurons"],
    ["Cell body", "Contains nucleus and integrates signals"],
    ["Axon", "Transmits electrical impulse away from cell body"],
    ["Myelin sheath", "Insulates axon; speeds up impulse"],
    ["Synapse", "Gap where neurotransmitters pass signals"],
  ],
  "Structure of a neuron",
);

const meiosisFlow = flow(
  "Meiosis and genetic variation",
  [
    ["Diploid cell", "46 chromosomes (23 pairs) in humans."],
    [
      "Meiosis I",
      "Homologous chromosomes separate; crossing over creates variation.",
    ],
    ["Meiosis II", "Sister chromatids separate like mitosis."],
    ["Gametes", "Four haploid cells with 23 chromosomes each."],
  ],
  {
    caption:
      "Meiosis produces genetically different gametes for sexual reproduction.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Genetics                                                     */
/* ------------------------------------------------------------------ */

export const genetics: StrandSeed = {
  slug: "genetics",
  title: "Genetics",
  subStrands: [
    {
      slug: "inheritance-and-dna",
      title: "Inheritance and DNA",
      description:
        "Explain Mendelian inheritance, DNA structure and meiosis in producing gametes.",
      concepts: [
        makeConcept({
          slug: "mendelian-inheritance-dna-and-meiosis",
          title: "Mendelian inheritance, DNA and meiosis",
          summary:
            "Describe dominant and recessive alleles, DNA structure and how meiosis creates genetic variation.",
          lesson: {
            objectives: [
              "Define genotype, phenotype, dominant and recessive alleles",
              "Explain a monohybrid cross and its phenotypic ratio",
              "Describe DNA structure and the role of genes and chromosomes",
              "Explain how meiosis produces genetically different gametes",
            ],
            explanation: [
              "Genetics is the study of heredity — how traits are passed from parents to offspring. Genes are segments of DNA that code for proteins and traits. Alleles are alternative forms of a gene; a dominant allele masks a recessive allele in the heterozygous state.",
              "Genotype is the genetic makeup (e.g. TT, Tt, tt); phenotype is the observable trait (tall or dwarf). In a monohybrid cross between a homozygous dominant (TT) and homozygous recessive (tt), all F1 offspring are heterozygous (Tt) and show the dominant phenotype. The F2 generation shows a 3:1 phenotypic ratio.",
              "DNA is a double helix made of nucleotides containing adenine, thymine, guanine and cytosine. A gene is a segment of DNA; chromosomes are coiled DNA molecules carrying many genes. Humans have 46 chromosomes (23 pairs) in body cells.",
              "Meiosis is a special cell division that produces gametes (sperm and eggs). It involves two divisions and crossing over, producing four genetically different haploid cells. This variation is the basis of evolution and ensures offspring are not identical clones.",
            ],
            keyFacts: [
              { title: "Allele", statement: "Alternative form of a gene." },
              {
                title: "Dominant",
                statement: "Allele expressed in heterozygous state.",
              },
              {
                title: "Recessive",
                statement: "Allele expressed only when homozygous.",
              },
              {
                title: "Monohybrid ratio",
                statement: "F2 phenotypic ratio 3 dominant : 1 recessive.",
              },
              {
                title: "Meiosis",
                statement:
                  "Produces four genetically different haploid gametes.",
              },
            ],
            workedExample: {
              problem:
                "In pea plants, tall (T) is dominant to dwarf (t). A TT plant is crossed with a tt plant. What is the F1 phenotype?",
              steps: [
                "TT × tt → all offspring Tt.",
                "Tt has one dominant allele, so all show tall phenotype.",
              ],
              answer: "All tall",
            },
            commonMistakes: [
              "Confusing genotype (genetic makeup) with phenotype (observable trait)",
              "Thinking recessive traits disappear in F1 — they are carried silently",
              "Believing meiosis produces identical cells — crossing over creates variation",
            ],
            realLifeLink:
              "Kenyan plant breeders use Mendelian crosses to develop disease-resistant maize and drought-tolerant beans for smallholder farmers.",
            diagrams: [mendelTable, dnaTable, meiosisFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Genotype",
              statement: "The genetic makeup of an organism (e.g. TT, Tt, tt).",
            },
            {
              kind: "definition",
              title: "Phenotype",
              statement: "The observable trait expressed by the genotype.",
            },
            {
              kind: "property",
              title: "Dominance",
              statement:
                "Dominant allele masks recessive allele in heterozygotes.",
            },
            {
              kind: "principle",
              title: "Meiosis",
              statement: "Produces four genetically different haploid gametes.",
            },
          ],
          questions: [
            vq({
              key: "bio11-gen-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Term", "Meaning"],
                [
                  ["Genotype", "Genetic makeup"],
                  ["Phenotype", "Observable trait"],
                  ["Allele", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Observable trait",
                  "Alternative form of a gene",
                  "Type of chromosome",
                  "Cell division",
                ],
                1,
              ),
              finalAnswer: "Alternative form of a gene",
              steps: [
                s(
                  "Allele is an alternative form of a gene",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-gen-2",
              difficulty: "foundation",
              prompt: "In a monohybrid cross TT × tt, the F1 phenotype is:",
              answer: mcq(
                ["All dwarf", "All tall", "3 tall : 1 dwarf", "All mixed"],
                1,
              ),
              finalAnswer: "All tall",
              steps: [
                s(
                  "All F1 are Tt and show dominant tall",
                  "Apply dominance.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-gen-3",
              difficulty: "standard",
              prompt:
                "Explain why the F2 generation of TT × tt shows a 3:1 phenotypic ratio.",
              answer: text(
                "F1 are all Tt; selfing Tt × Tt gives TT, Tt, Tt, tt — three tall (TT, Tt, Tt) and one dwarf (tt)",
                "Tt × Tt produces 3 tall and 1 dwarf",
              ),
              finalAnswer:
                "F1 Tt self-cross gives 3 tall (TT, Tt, Tt) and 1 dwarf (tt)",
              steps: [
                s("State F1 genotype", "All Tt.", "M1"),
                s(
                  "Show F2 genotypes and phenotypes",
                  "3 tall : 1 dwarf.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bio11-gen-4",
              difficulty: "standard",
              prompt:
                "Describe the structure of DNA and the role of genes and chromosomes.",
              answer: text(
                "DNA is a double helix of nucleotides; a gene is a segment of DNA coding for a protein; chromosomes are coiled DNA carrying many genes",
                "double helix; gene is DNA segment; chromosome carries genes",
              ),
              finalAnswer:
                "DNA is a double helix; genes are DNA segments coding for proteins; chromosomes carry many genes",
              steps: [
                s(
                  "Describe DNA structure",
                  "Double helix of nucleotides.",
                  "B1",
                ),
                s(
                  "Explain gene and chromosome roles",
                  "Gene codes protein; chromosome carries genes.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-gen-5",
              difficulty: "advanced",
              prompt:
                "Explain how meiosis contributes to genetic variation in a species.",
              answer: text(
                "crossing over during meiosis I exchanges segments between homologous chromosomes, and independent assortment shuffles chromosomes, producing four genetically different gametes",
                "crossing over and independent assortment create variation",
              ),
              finalAnswer:
                "Crossing over and independent assortment during meiosis produce genetically different gametes",
              steps: [
                s(
                  "Name the mechanisms",
                  "Crossing over, independent assortment.",
                  "M1",
                ),
                s("Explain the result", "Genetically different gametes.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Human Physiology                                             */
/* ------------------------------------------------------------------ */

export const humanPhysiology: StrandSeed = {
  slug: "human-physiology",
  title: "Human Physiology",
  subStrands: [
    {
      slug: "nervous-and-endocrine-systems",
      title: "Nervous and Endocrine Systems",
      description:
        "Describe the structure of neurons and the coordination of nervous and endocrine systems.",
      concepts: [
        makeConcept({
          slug: "neurons-nervous-system-and-hormonal-coordination",
          title: "Neurons, nervous system and hormonal coordination",
          summary:
            "Identify neuron parts, explain nerve impulse transmission and describe hormonal coordination.",
          lesson: {
            objectives: [
              "Label the parts of a neuron",
              "Explain how nerve impulses are transmitted",
              "Describe the role of hormones in coordination",
            ],
            explanation: [
              "The nervous system coordinates body activities through neurons (nerve cells). A neuron has dendrites that receive signals, a cell body that integrates them, and an axon that transmits the impulse to the next neuron or effector. The myelin sheath insulates the axon and speeds transmission.",
              "Nerve impulses are electrical signals that travel along the axon. At the synapse, neurotransmitters carry the signal across the gap to the next neuron. This allows rapid, precise communication — for example, pulling your hand away from a hot object is a reflex arc involving sensory neuron, spinal cord and motor neuron.",
              "The endocrine system uses hormones — chemical messengers secreted by glands — to coordinate slower, longer-lasting responses. The pituitary gland controls other glands; the thyroid regulates metabolism; the pancreas controls blood sugar; the adrenal glands produce adrenaline for 'fight or flight'.",
              "Nervous and endocrine systems work together. The nervous system gives fast, short-term responses; hormones give slower, widespread, longer-lasting effects. For example, seeing danger triggers adrenaline (hormone) and rapid nerve impulses prepare the body for action.",
            ],
            keyFacts: [
              {
                title: "Neuron",
                statement: "Nerve cell with dendrites, cell body and axon.",
              },
              {
                title: "Synapse",
                statement: "Gap where neurotransmitters pass signals.",
              },
              {
                title: "Hormone",
                statement: "Chemical messenger secreted by a gland.",
              },
              {
                title: "Pituitary",
                statement: "Master gland controlling other endocrine glands.",
              },
            ],
            workedExample: {
              problem:
                "Describe the path of a nerve impulse in a reflex action when touching a hot plate.",
              steps: [
                "Sensory neuron in finger detects heat and sends impulse to spinal cord.",
                "Spinal cord processes and sends impulse via motor neuron to arm muscles.",
                "Muscles contract, pulling hand away — all before the brain is aware.",
              ],
              answer:
                "Sensory neuron → spinal cord → motor neuron → muscles contract",
            },
            commonMistakes: [
              "Confusing neurons with hormones — neurons use electrical/chemical signals at synapses, hormones travel in blood",
              "Thinking all responses are conscious — reflexes bypass the brain",
              "Forgetting that hormones are slower but longer-lasting than nerve impulses",
            ],
            realLifeLink:
              "Kenyan athletes train their nervous systems through repeated drills; hormonal responses like adrenaline affect performance in competitions.",
            diagrams: [neuronTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Neuron",
              statement: "Nerve cell that transmits electrical impulses.",
            },
            {
              kind: "definition",
              title: "Hormone",
              statement: "Chemical messenger secreted by an endocrine gland.",
            },
            {
              kind: "principle",
              title: "Coordination",
              statement:
                "Nervous system gives fast responses; endocrine system gives slow, widespread responses.",
            },
          ],
          questions: [
            vq({
              key: "bio11-phy-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Part of neuron", "Function"],
                [
                  ["Dendrites", "Receive signals"],
                  ["Axon", "Transmits impulse"],
                  ["Synapse", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Contains nucleus",
                  "Gap where neurotransmitters pass signals",
                  "Insulates axon",
                  "Receives blood",
                ],
                1,
              ),
              finalAnswer: "Gap where neurotransmitters pass signals",
              steps: [
                s(
                  "Synapse is the gap between neurons",
                  "Recall neuron structure.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-phy-2",
              difficulty: "foundation",
              prompt:
                "Which gland is called the 'master gland' of the endocrine system?",
              answer: mcq(["Thyroid", "Pituitary", "Adrenal", "Pancreas"], 1),
              finalAnswer: "Pituitary",
              steps: [
                s(
                  "Pituitary controls other endocrine glands",
                  "Recall gland functions.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-phy-3",
              difficulty: "standard",
              prompt:
                "Explain the difference between nervous and hormonal coordination.",
              answer: text(
                "nervous system uses electrical impulses and neurotransmitters for fast, short-lived responses; endocrine system uses hormones in blood for slower, longer-lasting, widespread responses",
                "nerves are fast and local; hormones are slow and widespread",
              ),
              finalAnswer:
                "Nervous responses are fast and local; hormonal responses are slow, widespread and long-lasting",
              steps: [
                s(
                  "Describe nervous coordination",
                  "Fast electrical/chemical signals.",
                  "M1",
                ),
                s(
                  "Describe hormonal coordination",
                  "Slow blood-borne chemicals.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bio11-phy-4",
              difficulty: "standard",
              prompt:
                "Trace the path of a nerve impulse in a simple reflex action.",
              answer: text(
                "receptor → sensory neuron → spinal cord → motor neuron → effector (muscle or gland)",
                "receptor, sensory neuron, spinal cord, motor neuron, effector",
              ),
              finalAnswer:
                "Receptor → sensory neuron → spinal cord → motor neuron → effector",
              steps: [
                s(
                  "Order the reflex arc correctly",
                  "Receptor to effector.",
                  "M1",
                ),
                s(
                  "Include all five components",
                  "Sensory, cord, motor, effector.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bio11-phy-5",
              difficulty: "advanced",
              prompt:
                "Adrenaline is released during 'fight or flight'. Explain how it prepares the body for action and why it is a hormonal rather than nervous response.",
              answer: text(
                "adrenaline increases heart rate, dilates airways and releases glucose for energy; it is hormonal because it travels in blood and affects many organs over a longer period",
                "adrenaline prepares body for action; hormonal because blood-borne and widespread",
              ),
              finalAnswer:
                "Adrenaline increases heart rate, dilates airways and releases energy; it is hormonal because it travels in blood affecting many organs",
              steps: [
                s(
                  "List physiological effects",
                  "Heart rate, airways, glucose.",
                  "M1",
                ),
                s(
                  "Explain hormonal nature",
                  "Blood-borne, widespread, longer-lasting.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
