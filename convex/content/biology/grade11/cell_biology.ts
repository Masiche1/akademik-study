import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Biology, additional strand: Cell Biology and Biodiversity. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const classificationTable = table(
  ["Rank", "Example (human)", "Example (maize)"],
  [
    ["Kingdom", "Animalia", "Plantae"],
    ["Phylum/Division", "Chordata", "Magnoliophyta"],
    ["Class", "Mammalia", "Liliopsida"],
    ["Order", "Primates", "Poales"],
    ["Family", "Hominidae", "Poaceae"],
    ["Genus", "Homo", "Zea"],
    ["Species", "Homo sapiens", "Zea mays"],
  ],
  "Taxonomic ranks from kingdom to species",
);

const mitosisMeiosisTable = table(
  ["Feature", "Mitosis", "Meiosis"],
  [
    ["Number of divisions", "One", "Two"],
    ["Daughter cells", "2 diploid (2n)", "4 haploid (n)"],
    ["Genetic identity", "Identical to parent", "Genetically different"],
    ["Function", "Growth and repair", "Gamete formation"],
  ],
  "Comparing mitosis and meiosis",
);

export const cellBiologyAndBiodiversity: StrandSeed = {
  slug: "cell-biology-and-biodiversity",
  title: "Cell Biology and Biodiversity",
  subStrands: [
    {
      slug: "taxonomy-ecology-and-cell-division",
      title: "Taxonomy, Ecology and Cell Division",
      description:
        "Classify organisms, estimate populations using sampling and compare mitosis and meiosis.",
      concepts: [
        makeConcept({
          slug: "taxonomy-and-classification",
          title: "Taxonomy and classification",
          summary:
            "Explain the taxonomic ranks, binomial nomenclature and why classification matters.",
          lesson: {
            objectives: [
              "List the taxonomic ranks in order",
              "Write binomial names correctly",
              "Explain the importance of classification",
            ],
            explanation: [
              "Taxonomy is the science of naming and classifying organisms. The main ranks, from broadest to most specific, are kingdom, phylum (or division for plants), class, order, family, genus and species.",
              "Binomial nomenclature gives every species a two-part Latin name: the genus name (capitalised) and species name (lowercase), e.g. Homo sapiens for humans and Zea mays for maize. This system, introduced by Carl Linnaeus, is used worldwide.",
              "Classification helps scientists organise the huge diversity of life, study evolutionary relationships and communicate unambiguously. Organisms in the same species can interbreed and produce fertile offspring.",
              "Kenya's rich biodiversity — from the Great Rift Valley lakes' cichlid fish to Amboseli elephants — requires careful classification for conservation and research.",
            ],
            keyFacts: [
              {
                title: "Taxonomic ranks",
                statement:
                  "Kingdom → phylum → class → order → family → genus → species.",
              },
              {
                title: "Binomial name",
                statement: "Genus + species, italicised, e.g. Homo sapiens.",
              },
              {
                title: "Species",
                statement:
                  "Organisms that can interbreed to produce fertile offspring.",
              },
              {
                title: "Linnaeus",
                statement: "Introduced binomial nomenclature.",
              },
            ],
            workedExample: {
              problem:
                "Write the binomial name for maize and identify its genus.",
              steps: [
                "Binomial name: Zea mays (genus capitalised, species lowercase).",
                "Genus: Zea.",
              ],
              answer: "Zea mays; genus = Zea",
            },
            commonMistakes: [
              "Capitalising the species name — only the genus is capitalised",
              "Writing the genus and species as separate words — it is one binomial",
              "Thinking species is the broadest rank — it is the most specific",
            ],
            realLifeLink:
              "Kenyan conservationists classify species to protect endangered animals like the black rhino and coastal forests' birds.",
            diagrams: [classificationTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Binomial nomenclature",
              statement:
                "Genus capitalised + species lowercase, e.g. Homo sapiens.",
            },
            {
              kind: "definition",
              title: "Taxonomy",
              statement: "The science of naming and classifying organisms.",
            },
            {
              kind: "definition",
              title: "Species",
              statement:
                "Organisms capable of interbreeding to produce fertile offspring.",
            },
          ],
          questions: [
            vq({
              key: "bio11-cell-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which rank comes immediately below 'Class' in the taxonomic hierarchy?",
              diagram: classificationTable,
              answer: mcq(["Phylum", "Order", "Family", "Genus"], 1),
              finalAnswer: "Order",
              steps: [s("Recall hierarchy", "Class → Order.", "B1")],
            }),
            vq({
              key: "bio11-cell-2",
              difficulty: "foundation",
              prompt: "The binomial name for humans is:",
              answer: mcq(
                [
                  "homo SAPIENS",
                  "Homo sapiens",
                  "Homo Sapiens",
                  "sapiens Homo",
                ],
                1,
              ),
              finalAnswer: "Homo sapiens",
              steps: [
                s("Genus capitalised, species lowercase", "Convention.", "B1"),
              ],
            }),
            vq({
              key: "bio11-cell-3",
              difficulty: "standard",
              prompt:
                "Explain why classification of organisms is important for conservation.",
              answer: text(
                "classification identifies species and their relationships, helping scientists prioritise which endangered organisms to protect and how",
                "identifies species for targeted conservation",
              ),
              finalAnswer:
                "It identifies species and relationships so conservation efforts can be targeted effectively",
              steps: [
                s("Identify purpose", "Organise diversity.", "M1"),
                s("Link to conservation", "Targeted protection.", "A1"),
              ],
            }),
            vq({
              key: "bio11-cell-4",
              difficulty: "standard",
              prompt:
                "Two organisms belong to the same genus but different species. Can they interbreed to produce fertile offspring? Explain.",
              answer: text(
                "usually not — different species are reproductively isolated; members of the same species can interbreed but different species generally cannot produce fertile offspring",
                "no, different species are reproductively isolated",
              ),
              finalAnswer:
                "Generally no — different species are reproductively isolated",
              steps: [
                s("Recall species definition", "Fertile offspring.", "M1"),
                s("Apply to scenario", "Different species → isolation.", "A1"),
              ],
            }),
            vq({
              key: "bio11-cell-5",
              difficulty: "advanced",
              prompt:
                "A student writes 'panthera leo' and 'Panthera tigris'. Which name is correctly formatted and why?",
              answer: text(
                "both are correctly formatted — genus capitalised, species lowercase, italicised; they are different species in the same genus",
                "both correct; same genus Panthera, different species",
              ),
              finalAnswer:
                "Both are correct — genus 'Panthera' capitalised, species names lowercase",
              steps: [
                s("Check format", "Capitalisation correct.", "M1"),
                s("Interpret", "Same genus, different species.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "ecology-and-population-estimation",
          title: "Ecology and population estimation",
          summary:
            "Estimate populations using quadrats and transects, and describe ecological relationships.",
          lesson: {
            objectives: [
              "Define quadrat and transect sampling",
              "Calculate population size from sample data",
              "Describe producers, consumers and decomposers",
            ],
            explanation: [
              "Ecology studies interactions between organisms and their environment. Ecosystems consist of producers (plants that make food), consumers (animals that eat), decomposers (organisms that break down dead matter) and abiotic factors (non-living components).",
              "A quadrat is a square frame used to sample organisms in a defined area. By counting organisms inside several quadrats and averaging, you can estimate the total population. A transect is a line along which quadrats are placed systematically to sample across an environment.",
              "Population estimation: count organisms in each quadrat, find the mean per quadrat, then multiply by the total number of quadrat-sized areas in the habitat. For example, 5 quadrats each covering 1 m² in a 100 m² field: mean count × 100.",
              "Kenyan ecologists use these methods in national parks to monitor wildlife populations — elephant counts in Amboseli, vegetation surveys in Kakamega Forest — informing conservation decisions.",
            ],
            keyFacts: [
              {
                title: "Quadrat",
                statement: "Square frame for sampling organisms in an area.",
              },
              {
                title: "Transect",
                statement: "Line along which samples are taken systematically.",
              },
              {
                title: "Producers",
                statement: "Plants that make food by photosynthesis.",
              },
              {
                title: "Decomposers",
                statement: "Fungi and bacteria breaking down dead matter.",
              },
            ],
            workedExample: {
              problem:
                "Five 1 m² quadrats in a 200 m² grassland contain 12, 8, 15, 10 and 5 grass plants. Estimate the total grass population.",
              steps: [
                "Mean per quadrat = (12+8+15+10+5)/5 = 50/5 = 10",
                "Total quadrats in field = 200/1 = 200",
                "Estimated population = 10 × 200 = 2000",
              ],
              answer: "Approximately 2000 grass plants",
            },
            commonMistakes: [
              "Forgetting to multiply mean count by total number of quadrats",
              "Using quadrats of different sizes without scaling",
              "Counting the same organism twice across overlapping quadrats",
            ],
            realLifeLink:
              "Kenya Wildlife Service uses quadrat and transect methods to monitor vegetation and wildlife in national parks.",
            diagrams: [mitosisMeiosisTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Quadrat",
              statement:
                "Square frame used to sample organisms in a defined area.",
            },
            {
              kind: "definition",
              title: "Transect",
              statement: "Systematic line of sampling points across an area.",
            },
            {
              kind: "principle",
              title: "Population estimate",
              statement: "Mean count per quadrat × total quadrat areas.",
            },
          ],
          questions: [
            vq({
              key: "bio11-cell-6",
              difficulty: "foundation",
              prompt: "A quadrat is used to:",
              answer: mcq(
                [
                  "Measure temperature",
                  "Sample organisms in a defined area",
                  "Count birds in flight",
                  "Weigh soil samples",
                ],
                1,
              ),
              finalAnswer: "Sample organisms in a defined area",
              steps: [s("Recall definition", "Square sampling frame.", "B1")],
            }),
            vq({
              key: "bio11-cell-7",
              difficulty: "foundation",
              prompt: "Which organisms are producers in an ecosystem?",
              answer: mcq(
                [
                  "Fungi and bacteria",
                  "Plants and algae",
                  "Zebras and lions",
                  "Earthworms",
                ],
                1,
              ),
              finalAnswer: "Plants and algae",
              steps: [s("Producers make food", "Photosynthesis.", "B1")],
            }),
            vq({
              key: "bio11-cell-8",
              difficulty: "standard",
              prompt:
                "Four quadrats in a 100 m² area contain 6, 4, 8 and 2 daisies. Estimate the total daisy population.",
              answer: num(500),
              finalAnswer: "500 daisies",
              steps: [
                s("Mean = (6+4+8+2)/4 = 5", "Average count.", "M1"),
                s("Total quadrats = 100/1 = 100", "Scale up.", "M1"),
                s("5 × 100 = 500", "Multiply.", "A1"),
              ],
            }),
            vq({
              key: "bio11-cell-9",
              difficulty: "standard",
              prompt:
                "Explain the difference between a quadrat and a transect.",
              answer: text(
                "a quadrat is a square frame placed randomly; a transect is a line along which quadrats are placed systematically",
                "quadrat is a frame; transect is a line of samples",
              ),
              finalAnswer:
                "Quadrat = square frame for random sampling; transect = systematic line of samples",
              steps: [
                s("Define quadrat", "Square frame.", "M1"),
                s("Define transect", "Line of samples.", "A1"),
              ],
            }),
            vq({
              key: "bio11-cell-10",
              difficulty: "advanced",
              prompt:
                "Why might a population estimate from quadrats differ from the actual count? Give two reasons.",
              answer: text(
                "organisms may be missed or counted twice; the sample may not represent the whole area due to clustering or uneven distribution",
                "sampling error and uneven distribution",
              ),
              finalAnswer:
                "Sampling error — organisms missed/counted twice and uneven distribution",
              steps: [
                s("Reason 1", "Counting errors.", "M1"),
                s("Reason 2", "Uneven distribution.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "mitosis-and-meiosis",
          title: "Mitosis and meiosis",
          summary:
            "Compare mitosis and meiosis, and explain their roles in growth and gamete formation.",
          lesson: {
            objectives: [
              "Describe the stages of mitosis and meiosis",
              "Compare the outcomes of each process",
              "Explain why meiosis produces genetic variation",
            ],
            explanation: [
              "Cell division is how organisms grow, repair and reproduce. Mitosis produces two identical diploid daughter cells — used for growth and repair. Meiosis produces four genetically different haploid gametes — used for sexual reproduction.",
              "Mitosis has one division: chromosomes replicate, align and separate, producing two cells with the same chromosome number as the parent. It occurs in body cells throughout life.",
              "Meiosis has two divisions (meiosis I and II): homologous chromosomes pair and separate first, then sister chromatids separate. Crossing over during prophase I and independent assortment shuffle genes, creating variation.",
              "This variation is essential for evolution — it gives populations raw material to adapt to changing environments, which matters for Kenyan crops facing climate change and for conserving genetic diversity in livestock.",
            ],
            keyFacts: [
              {
                title: "Mitosis",
                statement:
                  "One division → 2 identical diploid cells; growth and repair.",
              },
              {
                title: "Meiosis",
                statement: "Two divisions → 4 different haploid gametes.",
              },
              {
                title: "Crossing over",
                statement: "Exchange of gene segments creating variation.",
              },
              {
                title: "Independent assortment",
                statement: "Random chromosome alignment in meiosis I.",
              },
            ],
            workedExample: {
              problem:
                "A human skin cell has 46 chromosomes. How many chromosomes will each daughter cell have after mitosis? After meiosis?",
              steps: [
                "Mitosis: 2 identical diploid cells → 46 chromosomes each.",
                "Meiosis: 4 haploid gametes → 23 chromosomes each.",
              ],
              answer: "Mitosis: 46; Meiosis: 23",
            },
            commonMistakes: [
              "Thinking meiosis produces identical cells — it produces varied gametes",
              "Confusing the number of divisions — mitosis 1, meiosis 2",
              "Believing mitosis creates gametes — gametes come from meiosis",
            ],
            realLifeLink:
              "Meiosis explains why siblings differ genetically; Kenyan plant breeders use this variation to develop drought-resistant maize.",
            diagrams: [mitosisMeiosisTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Mitosis",
              statement: "Cell division producing two identical diploid cells.",
            },
            {
              kind: "definition",
              title: "Meiosis",
              statement:
                "Cell division producing four genetically different haploid gametes.",
            },
            {
              kind: "principle",
              title: "Genetic variation",
              statement:
                "Crossing over and independent assortment create diversity.",
            },
          ],
          questions: [
            vq({
              key: "bio11-cell-11",
              difficulty: "foundation",
              prompt: "How many daughter cells does meiosis produce?",
              answer: mcq(["2", "4", "1", "8"], 1),
              finalAnswer: "4",
              steps: [s("Recall outcome", "4 haploid cells.", "B1")],
            }),
            vq({
              key: "bio11-cell-12",
              difficulty: "foundation",
              prompt: "Mitosis is used for:",
              answer: mcq(
                [
                  "Gamete formation",
                  "Growth and repair",
                  "Genetic variation",
                  "Sexual reproduction",
                ],
                1,
              ),
              finalAnswer: "Growth and repair",
              steps: [s("Recall function", "Growth/repair.", "B1")],
            }),
            vq({
              key: "bio11-cell-13",
              difficulty: "standard",
              prompt:
                "Study the table. Which feature distinguishes meiosis from mitosis?",
              diagram: mitosisMeiosisTable,
              answer: mcq(
                [
                  "Number of divisions",
                  "Cell membrane",
                  "Nucleus size",
                  "Cytoplasm amount",
                ],
                0,
              ),
              finalAnswer: "Number of divisions (meiosis has two)",
              steps: [
                s("Compare features", "Divisions differ.", "M1"),
                s("State answer", "Two vs one.", "A1"),
              ],
            }),
            vq({
              key: "bio11-cell-14",
              difficulty: "standard",
              prompt: "Explain why meiosis is important for evolution.",
              answer: text(
                "it creates genetic variation through crossing over and independent assortment, giving populations raw material to adapt to changing environments",
                "creates variation for adaptation",
              ),
              finalAnswer:
                "It produces genetic variation, the raw material for natural selection and evolution",
              steps: [
                s("Identify mechanism", "Variation sources.", "M1"),
                s("Link to evolution", "Adaptation material.", "A1"),
              ],
            }),
            vq({
              key: "bio11-cell-15",
              difficulty: "advanced",
              prompt:
                "A cell with 20 chromosomes undergoes meiosis. How many chromosomes will each of the four daughter cells have? Explain.",
              answer: text(
                "10 chromosomes each — meiosis halves the chromosome number, producing haploid gametes",
                "10 each — meiosis halves chromosome number",
              ),
              finalAnswer:
                "10 chromosomes each — meiosis halves the chromosome number",
              steps: [
                s("Apply rule", "Meiosis → haploid.", "M1"),
                s("Calculate", "20/2 = 10.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
