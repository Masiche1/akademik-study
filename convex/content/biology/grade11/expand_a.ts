import type { StrandSeed } from "../../types.ts";
import { bq, flow, makeConcept, mcq, q1, ring, table, text } from "../../_bulk.ts";

/* KICD Grade 11 Biology — expansion strand A.
 * Covers topics not in the seeded strands: biological molecules, enzymes,
 * molecular genetics, biotechnology, evolution and human physiology.
 * All question keys are prefixed "bio11a-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                     */
/* ------------------------------------------------------------------ */

const moleculeTable = table(
  ["Class", "Monomer/Unit", "Examples", "Main function"],
  [
    ["Carbohydrates", "Monosaccharides (glucose)", "Starch, cellulose, glycogen", "Energy source"],
    ["Lipids", "Fatty acids + glycerol", "Oils, fats, waxes", "Energy storage, insulation"],
    ["Proteins", "Amino acids", "Enzymes, haemoglobin, antibodies", "Growth, repair, defence"],
    ["Vitamins", "—", "Vitamin C, D, A", "Prevent deficiency diseases"],
    ["Minerals", "—", "Iron, calcium, iodine", "Body structures and processes"],
  ],
  "Biological molecules in living things",
);

const enzymeCycle = ring(
  "Enzyme action",
  [
    ["Enzyme + substrate", "Enzyme and substrate molecules move towards each other.", "testTube"],
    ["Enzyme-substrate complex", "Substrate binds to the active site.", "beaker"],
    ["Products formed", "Reaction occurs and products are released.", "bubbles"],
    ["Enzyme released unchanged", "The enzyme is free to catalyse another reaction.", "recycle"],
  ],
  { centre: "catalysis", caption: "The enzyme is unchanged after the reaction and can be reused." },
);

const proteinSynthesisFlow = flow(
  "From DNA to protein",
  [
    ["DNA in nucleus", "Gene holds the code for one protein.", "atom"],
    ["Transcription", "RNA polymerase copies the gene into messenger RNA (mRNA).", "testTube"],
    ["mRNA to ribosome", "mRNA leaves the nucleus and attaches to a ribosome.", "leaf"],
    ["Translation", "tRNA carries amino acids; codons on mRNA are read in threes.", "human"],
    ["Protein", "Amino acids are joined into a polypeptide chain.", "heart"],
  ],
  { caption: "Transcription copies DNA into mRNA; translation builds the protein on ribosomes." },
);

const geSteps = flow(
  "Steps of genetic engineering",
  [
    ["Isolate gene", "A gene of interest is cut out using restriction enzymes.", "testTube"],
    ["Insert into vector", "The gene is joined into a plasmid using DNA ligase.", "recycle"],
    ["Transfer to host", "The recombinant plasmid is put into a bacterium or other host.", "bacteria"],
    ["Express product", "The host cell produces the desired protein or trait.", "factory"],
  ],
  { caption: "Recombinant DNA technology inserts a foreign gene into a host cell." },
);

const selectionFlow = flow(
  "Natural selection",
  [
    ["Variation", "Individuals in a population differ in their traits.", "rabbit"],
    ["Overproduction", "More offspring are produced than the environment can support.", "trees"],
    ["Struggle", "Individuals compete for food, space and mates.", "warning"],
    ["Selection", "Better-adapted individuals survive and reproduce more.", "check"],
    ["Adaptation", "Useful traits become more common over generations.", "leaf"],
  ],
  { caption: "Darwin and Wallace explained how species change over time." },
);

const digestionPath = flow(
  "The human digestive tract",
  [
    ["Mouth", "Teeth break food down; salivary amylase starts starch digestion.", "human"],
    ["Oesophagus", "Muscular waves (peristalsis) push food to the stomach.", "leaf"],
    ["Stomach", "HCl and pepsin digest proteins; food becomes chyme.", "testTube"],
    ["Small intestine", "Bile and pancreatic enzymes finish digestion; villi absorb nutrients.", "heart"],
    ["Large intestine", "Water is absorbed; waste is formed and egested.", "droplets"],
  ],
  { caption: "Digestion is a journey from mouth to anus, with most absorption in the small intestine." },
);

const transportTable = table(
  ["Feature", "Artery", "Vein", "Capillary"],
  [
    ["Wall thickness", "Thick, muscular", "Thin", "One cell thick"],
    ["Blood direction", "Away from heart", "Towards heart", "Connects arteries and veins"],
    ["Valves", "None", "Have valves", "None"],
    ["Pressure", "High", "Low", "Very low"],
    ["Function", "Carry oxygenated blood out", "Return deoxygenated blood", "Exchange of gases and nutrients"],
  ],
  "Comparing blood vessels",
);

/* ================================================================== */
/* Strand: Biological Molecules and Enzymes                            */
/* ================================================================== */

export const biology11ExpandA: StrandSeed = {
  slug: "biological-molecules-and-enzymes",
  title: "Biological Molecules and Enzymes",
  subStrands: [
    {
      slug: "biological-molecules",
      title: "Biological Molecules",
      description:
        "Identify carbohydrates, lipids, proteins, vitamins and minerals in living things and their functions.",
      concepts: [
        makeConcept({
          slug: "organic-compounds-in-living-things",
          title: "Organic compounds in living things",
          summary:
            "Describe the structure and functions of carbohydrates, lipids, proteins, vitamins and minerals, and the tests used to identify them.",
          lesson: {
            objectives: [
              "Define the main classes of biological molecules",
              "Describe the functions of carbohydrates, lipids and proteins",
              "State the roles of vitamins and minerals and deficiency diseases",
              "Describe the tests for starch, reducing sugars, lipids and proteins",
            ],
            explanation: [
              "Living things are built from organic compounds — molecules containing carbon. The four major classes are carbohydrates, lipids, proteins and nucleic acids. Carbohydrates (made of monosaccharides like glucose) are the main energy source; starch stores energy in plants, glycogen in animals, and cellulose forms plant cell walls. Lipids (fats and oils) store energy, insulate the body and form cell membranes. Proteins, built from amino acids joined by peptide bonds, are used for growth, repair, enzymes and defence.",
              "Vitamins and minerals are needed in small amounts but are essential. Vitamin C prevents scurvy, vitamin D prevents rickets, iron prevents anaemia, iodine is needed for the thyroid hormone, and calcium builds bones and teeth. A balanced diet supplies all of these.",
              "Food tests identify these molecules: iodine solution turns blue-black with starch; Benedict's solution turns brick-red with reducing sugars on heating; Sudan III or ethanol emulsion tests detect lipids; the Biuret test (sodium hydroxide and copper sulfate) turns mauve/purple with proteins.",
            ],
            keyFacts: [
              { title: "Carbohydrates", statement: "Energy source; starch, glycogen and cellulose are polysaccharides." },
              { title: "Lipids", statement: "Energy storage, insulation and membrane structure; fats are solid, oils liquid." },
              { title: "Proteins", statement: "Built from amino acids; used for enzymes, structure and defence." },
              { title: "Deficiency diseases", statement: "Scurvy = vitamin C; rickets = vitamin D; anaemia = iron." },
              { title: "Iodine test", statement: "Blue-black colour indicates starch." },
              { title: "Benedict's test", statement: "Brick-red precipitate indicates reducing sugar." },
            ],
            workedExample: {
              problem: "A food sample turns Benedict's solution brick-red on heating and gives a negative iodine test. What does it contain?",
              steps: [
                "Benedict's brick-red = reducing sugar present.",
                "Iodine negative = no starch.",
                "So the sample contains a reducing sugar but not starch.",
              ],
              answer: "A reducing sugar such as glucose, maltose or lactose",
            },
            commonMistakes: [
              "Thinking plants store carbohydrate as glycogen — plants store starch; animals store glycogen",
              "Believing lipids are always liquid — fats are solid at room temperature, oils are liquid",
              "Forgetting that cellulose, though a carbohydrate, cannot be digested by humans",
            ],
            realLifeLink:
              "Kenyan nutritionists recommend a balanced diet of ugali (starch), beans and greens (protein), and fats/oils to prevent deficiency diseases common in many counties.",
            diagrams: [moleculeTable],
          },
          principles: [
            { kind: "definition", title: "Monosaccharide", statement: "Simplest carbohydrate unit, e.g. glucose." },
            { kind: "definition", title: "Polysaccharide", statement: "Carbohydrate made of many sugar units, e.g. starch, cellulose, glycogen." },
            { kind: "definition", title: "Amino acid", statement: "Monomer of proteins joined by peptide bonds." },
            { kind: "property", title: "Food tests", statement: "Iodine for starch; Benedict's for reducing sugars; Biuret for protein; Sudan III for lipids." },
          ],
          questions: [
            q1(
              "bio11a-org-01",
              "foundation",
              "Which element is the backbone of all organic molecules in living things?",
              mcq(["Oxygen", "Carbon", "Nitrogen", "Hydrogen"], 1),
              "Carbon",
              ["Organic molecules are defined by carbon atoms forming chains and rings."],
            ),
            q1(
              "bio11a-org-02",
              "foundation",
              "What is the simplest form (monomer) of carbohydrates?",
              mcq(["Fatty acid", "Amino acid", "Monosaccharide", "Nucleotide"], 2),
              "Monosaccharide",
              ["Carbohydrates are built from monosaccharides such as glucose."],
            ),
            q1(
              "bio11a-org-03",
              "foundation",
              "Which carbohydrate is stored in the liver and muscles of animals for energy?",
              mcq(["Starch", "Cellulose", "Glycogen", "Sucrose"], 2),
              "Glycogen",
              ["Animals store glucose as glycogen; plants store it as starch."],
            ),
            q1(
              "bio11a-org-04",
              "foundation",
              "What colour does iodine solution turn in the presence of starch?",
              mcq(["Brick red", "Blue-black", "Mauve", "Orange-yellow"], 1),
              "Blue-black",
              ["Iodine forms a blue-black complex with starch."],
            ),
            q1(
              "bio11a-org-05",
              "foundation",
              "Proteins are built up from which monomers?",
              mcq(["Glucose units", "Fatty acids", "Amino acids", "Nucleotides"], 2),
              "Amino acids",
              ["Amino acids are joined by peptide bonds to form proteins."],
            ),
            q1(
              "bio11a-org-06",
              "foundation",
              "What is the main function of carbohydrates in the body?",
              mcq(["Structural support", "Energy source", "Hormone production", "Oxygen transport"], 1),
              "Energy source",
              ["Carbohydrates are broken down to release energy for cells."],
            ),
            q1(
              "bio11a-org-07",
              "foundation",
              "Lipids are described as hydrophobic because they:",
              mcq(
                ["Dissolve easily in water", "Do not mix with water", "Conduct electricity", "Are made of amino acids"],
                1,
              ),
              "Do not mix with water",
              ["Lipids repel water, which is why they are used for insulation and storage."],
            ),
            q1(
              "bio11a-org-08",
              "foundation",
              "Scurvy is caused by a deficiency of which vitamin?",
              mcq(["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin B12"], 1),
              "Vitamin C",
              ["Vitamin C prevents scurvy; deficiency causes bleeding gums and poor wound healing."],
            ),
            q1(
              "bio11a-org-09",
              "foundation",
              "Benedict's solution is used to test for:",
              mcq(["Starch", "Proteins", "Reducing sugars", "Vitamins"], 2),
              "Reducing sugars",
              ["Benedict's turns brick-red with reducing sugars on heating."],
            ),
            bq({
              key: "bio11a-org-10",
              difficulty: "standard",
              prompt: "State three food tests and the result each gives for a positive sample.",
              answer: text([
                "Iodine turns blue-black with starch; Benedict's turns brick-red with reducing sugar; Biuret turns mauve/purple with protein",
                "iodine-starch blue-black; Benedict's-sugar brick-red; Biuret-protein mauve",
              ]),
              finalAnswer: "Iodine → blue-black (starch); Benedict's → brick-red (sugar); Biuret → mauve (protein)",
              steps: [
                ["Name one test and result", "e.g. iodine turns blue-black with starch.", "B1"],
                ["Name two more tests and results", "e.g. Benedict's brick-red; Biuret mauve.", "A1"],
              ],
            }),
            q1(
              "bio11a-org-11",
              "standard",
              "Which of the following is a disaccharide?",
              mcq(["Glucose", "Starch", "Sucrose", "Cellulose"], 2),
              "Sucrose",
              ["Sucrose is made of glucose + fructose; glucose is a monosaccharide."],
            ),
            q1(
              "bio11a-org-12",
              "standard",
              "On heating with Benedict's solution, a positive test for reducing sugar gives:",
              mcq(["Blue-black colour", "Brick-red precipitate", "Mauve colour", "No colour change"], 1),
              "Brick-red precipitate",
              ["Benedict's forms a brick-red copper oxide precipitate with reducing sugars."],
            ),
            q1(
              "bio11a-org-13",
              "standard",
              "Cellulose and starch are both polysaccharides of glucose. Why can humans digest starch but not cellulose?",
              mcq(
                [
                  "Cellulose has no glucose units",
                  "Human enzymes cannot break the bonds in cellulose",
                  "Starch is a protein",
                  "Cellulose dissolves in the stomach",
                ],
                1,
              ),
              "Human enzymes cannot break the bonds in cellulose",
              ["The bonds linking glucose in cellulose differ from those in starch and resist human enzymes."],
            ),
            q1(
              "bio11a-org-14",
              "standard",
              "What happens to a protein when it is denatured by heat?",
              mcq(
                [
                  "It becomes a carbohydrate",
                  "It loses its shape and function",
                  "It gains amino acids",
                  "It turns into DNA",
                ],
                1,
              ),
              "It loses its shape and function",
              ["Heat breaks the bonds holding the protein's 3D shape, so it can no longer function."],
            ),
            q1(
              "bio11a-org-15",
              "standard",
              "Which mineral is essential for making haemoglobin in red blood cells?",
              mcq(["Calcium", "Iodine", "Iron", "Sodium"], 2),
              "Iron",
              ["Iron is the core of the haemoglobin molecule; deficiency causes anaemia."],
            ),
            bq({
              key: "bio11a-org-16",
              difficulty: "standard",
              prompt: "State three functions of proteins in the body.",
              answer: text([
                "growth and repair of tissues; making enzymes; defence (antibodies); transport (haemoglobin); energy",
                "any three: growth/repair, enzymes, defence/antibodies, transport, hormones",
              ]),
              finalAnswer: "e.g. growth and repair of tissues, making enzymes, defence against disease",
              steps: [
                ["Name one function", "e.g. growth and repair of tissues.", "B1"],
                ["Name two more functions", "e.g. enzymes and antibodies/defence.", "A1"],
              ],
            }),
            q1(
              "bio11a-org-17",
              "standard",
              "Why are fats solid at room temperature while oils are liquid?",
              mcq(
                [
                  "Oils contain more water",
                  "Fats have more saturated fatty acids that pack closely",
                  "Fats are made of amino acids",
                  "Oils contain no carbon",
                ],
                1,
              ),
              "Fats have more saturated fatty acids that pack closely",
              ["Saturated fatty acids have no double bonds, so molecules pack tightly and stay solid."],
            ),
            bq({
              key: "bio11a-org-18",
              difficulty: "advanced",
              prompt: "A patient is diagnosed with anaemia. Explain the likely dietary cause and suggest a food to correct it.",
              answer: text([
                "anaemia is caused by iron deficiency; eat foods rich in iron such as red meat, beans, green leafy vegetables or liver",
                "lack of iron; eat iron-rich foods like beans or leafy greens",
              ]),
              finalAnswer: "Iron deficiency; eat iron-rich foods such as beans, liver or green leafy vegetables",
              steps: [
                ["Identify the deficient nutrient", "Iron forms haemoglobin.", "M1"],
                ["Suggest a correcting food", "Any iron-rich food.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-org-19",
              difficulty: "advanced",
              prompt: "Explain why athletes eat carbohydrate-rich foods such as ugali or porridge before a long race.",
              answer: text([
                "carbohydrates are broken down into glucose which is used for respiration to release energy; stored glycogen provides a ready energy supply",
                "carbohydrates provide glucose for respiration/energy during exercise",
              ]),
              finalAnswer: "Carbohydrates supply glucose for respiration, providing the energy needed during the race",
              steps: [
                ["State what carbohydrates provide", "Glucose for respiration.", "M1"],
                ["Link to the race", "Sustained energy release during exercise.", "A1"],
              ],
            }),
            q1(
              "bio11a-org-20",
              "advanced",
              "Why is cellulose important in the human diet even though it cannot be digested?",
              mcq(
                [
                  "It is converted into protein",
                  "It adds bulk/fibre, aiding peristalsis and preventing constipation",
                  "It provides vitamin C",
                  "It is absorbed as glucose",
                ],
                1,
              ),
              "It adds bulk/fibre, aiding peristalsis and preventing constipation",
              ["Cellulose fibre stimulates intestinal movement even though it is not digested."],
            ),
            bq({
              key: "bio11a-org-21",
              difficulty: "advanced",
              prompt: "Compare saturated and unsaturated fats, giving one health effect of each.",
              answer: text([
                "saturated fats have no double bonds, are solid and may raise cholesterol/heart disease risk; unsaturated fats have double bonds, are liquid and are healthier",
                "saturated-solid, less healthy; unsaturated-liquid, healthier",
              ]),
              finalAnswer: "Saturated fats are solid and may raise heart disease risk; unsaturated fats are liquid and healthier",
              steps: [
                ["Describe saturated fats", "No double bonds, solid, less healthy.", "M1"],
                ["Describe unsaturated fats", "Double bonds, liquid, healthier.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-org-22",
              difficulty: "advanced",
              prompt: "Explain why proteins must be digested into amino acids before the body can use them.",
              answer: text([
                "proteins are too large to be absorbed; digestion breaks them into amino acids which are absorbed and rebuilt into body proteins",
                "proteins are digested to amino acids for absorption and reuse",
              ]),
              finalAnswer: "Proteins are too large to absorb; they are digested to amino acids which are absorbed and rebuilt",
              steps: [
                ["State the problem", "Proteins are too large to be absorbed.", "M1"],
                ["State the solution", "Digestion to amino acids, then absorption and rebuilding.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-org-23",
              difficulty: "advanced",
              prompt: "Describe an experiment to test an unknown food sample for protein.",
              answer: text([
                "add sodium hydroxide then copper(II) sulfate solution (Biuret test); a mauve/purple colour shows protein is present",
                "Biuret test: NaOH + CuSO4, mauve colour = protein",
              ]),
              finalAnswer: "Add sodium hydroxide and copper(II) sulfate; a mauve colour indicates protein",
              steps: [
                ["Name the reagents", "Sodium hydroxide and copper(II) sulfate.", "M1"],
                ["State the positive result", "Mauve/purple colour.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "enzymes-and-their-activity",
          title: "Enzymes and their activity",
          summary:
            "Describe enzyme structure and action, and explain how temperature, pH and substrate concentration affect enzyme activity.",
          lesson: {
            objectives: [
              "Define enzymes as biological catalysts",
              "Describe the lock-and-key and induced-fit models",
              "Explain how temperature, pH and substrate concentration affect enzyme activity",
              "Explain why enzymes become denatured",
            ],
            explanation: [
              "Enzymes are proteins that act as biological catalysts — they speed up chemical reactions in living things without being used up. Each enzyme has a specific shape with an active site that fits its substrate, like a lock and key. The induced-fit model refines this: the active site changes shape slightly to grip the substrate.",
              "Enzyme action: enzyme + substrate → enzyme-substrate complex → products + enzyme. The enzyme is released unchanged and can catalyse more reactions.",
              "Factors affecting activity: temperature — activity rises to an optimum (about 37°C for human enzymes) then falls as the enzyme denatures; pH — each enzyme has an optimum pH (pepsin in the acidic stomach, trypsin in the alkaline intestine); substrate concentration — rate rises until all active sites are occupied (saturation); enzyme concentration — more enzyme means more active sites, so a faster rate up to a point.",
              "Denaturation occurs when heat or extreme pH breaks the bonds holding the enzyme's 3D shape; the active site loses its shape and the enzyme stops working. This is why fever and very hot conditions harm cells.",
            ],
            keyFacts: [
              { title: "Enzyme", statement: "Protein catalyst that speeds up reactions without being used up." },
              { title: "Active site", statement: "Region of the enzyme that binds the substrate." },
              { title: "Optimum temperature", statement: "About 37°C for human enzymes; activity falls sharply above it." },
              { title: "Optimum pH", statement: "Each enzyme works best at a specific pH, e.g. pepsin ~2, trypsin ~8." },
              { title: "Denaturation", statement: "Permanent loss of enzyme shape and function due to heat or extreme pH." },
            ],
            workedExample: {
              problem: "Amylase works best at 37°C. Predict what happens to its activity at 20°C and at 60°C.",
              steps: [
                "At 20°C (below optimum): activity is slower because molecules move less.",
                "At 60°C (above optimum): the enzyme denatures and activity stops almost completely.",
              ],
              answer: "Slower at 20°C; denatured/very low activity at 60°C",
            },
            commonMistakes: [
              "Thinking enzymes are used up in reactions — they are regenerated unchanged",
              "Believing higher temperature always increases rate — above optimum the enzyme denatures",
              "Confusing pH optimum — pepsin needs acid, trypsin needs alkaline conditions",
            ],
            realLifeLink:
              "Kenyan detergent manufacturers add enzymes such as proteases to washing powders so they work at low temperatures and save energy.",
            diagrams: [enzymeCycle],
          },
          principles: [
            { kind: "definition", title: "Enzyme", statement: "A protein that catalyses a specific biochemical reaction." },
            { kind: "definition", title: "Active site", statement: "The part of the enzyme that binds the substrate." },
            { kind: "principle", title: "Lock and key", statement: "The active site has a shape complementary to its substrate." },
            { kind: "property", title: "Denaturation", statement: "Permanent loss of enzyme shape due to heat or extreme pH." },
          ],
          questions: [
            q1(
              "bio11a-enz-01",
              "foundation",
              "Enzymes are best described as:",
              mcq(
                [
                  "Structural proteins",
                  "Biological catalysts",
                  "Energy-storage molecules",
                  "Genetic material",
                ],
                1,
              ),
              "Biological catalysts",
              ["Enzymes speed up reactions without being consumed."],
            ),
            q1(
              "bio11a-enz-02",
              "foundation",
              "The part of an enzyme that binds the substrate is called the:",
              mcq(["Nucleus", "Active site", "Cell membrane", "Ribosome"], 1),
              "Active site",
              ["The active site has the shape complementary to the substrate."],
            ),
            q1(
              "bio11a-enz-03",
              "foundation",
              "During an enzyme-catalysed reaction, the enzyme is:",
              mcq(
                ["Used up completely", "Changed into a product", "Regenerated unchanged", "Destroyed by heat"],
                2,
              ),
              "Regenerated unchanged",
              ["The enzyme is released unchanged after forming products."],
            ),
            q1(
              "bio11a-enz-04",
              "foundation",
              "Salivary amylase digests which food substance?",
              mcq(["Proteins", "Lipids", "Starch", "Vitamins"], 2),
              "Starch",
              ["Amylase breaks starch into maltose."],
            ),
            q1(
              "bio11a-enz-05",
              "foundation",
              "The optimum temperature for most human enzymes is about:",
              mcq(["10°C", "25°C", "37°C", "100°C"], 2),
              "37°C",
              ["Human enzymes work best at body temperature, 37°C."],
            ),
            q1(
              "bio11a-enz-06",
              "foundation",
              "Pepsin, which digests protein in the stomach, works best at a pH of about:",
              mcq(["2 (acidic)", "7 (neutral)", "9 (alkaline)", "14 (strongly alkaline)"], 0),
              "2 (acidic)",
              ["The stomach is acidic; pepsin has an acidic optimum."],
            ),
            q1(
              "bio11a-enz-07",
              "foundation",
              "Denaturation of an enzyme means it has:",
              mcq(
                [
                  "Gained more substrate",
                  "Lost its shape and function",
                  "Produced more products",
                  "Become a vitamin",
                ],
                1,
              ),
              "Lost its shape and function",
              ["Denaturation destroys the active site shape permanently."],
            ),
            q1(
              "bio11a-enz-08",
              "foundation",
              "Catalase is an enzyme found in liver cells that breaks down:",
              mcq(["Starch", "Hydrogen peroxide", "Fats", "DNA"], 1),
              "Hydrogen peroxide",
              ["Catalase converts hydrogen peroxide into water and oxygen."],
            ),
            q1(
              "bio11a-enz-09",
              "foundation",
              "If substrate concentration is increased while enzyme amount stays constant, the reaction rate:",
              mcq(
                ["Rises forever", "Rises then levels off at saturation", "Falls to zero", "Does not change"],
                1,
              ),
              "Rises then levels off at saturation",
              ["Once all active sites are occupied, extra substrate cannot speed the reaction."],
            ),
            bq({
              key: "bio11a-enz-10",
              difficulty: "standard",
              prompt: "Name three factors that affect the rate of enzyme-controlled reactions.",
              answer: text([
                "temperature, pH and substrate concentration; also enzyme concentration",
                "temperature, pH, substrate concentration, enzyme concentration",
              ]),
              finalAnswer: "Temperature, pH and substrate concentration (also enzyme concentration)",
              steps: [
                ["Name one factor", "e.g. temperature.", "B1"],
                ["Name two more factors", "e.g. pH and substrate concentration.", "A1"],
              ],
            }),
            q1(
              "bio11a-enz-11",
              "standard",
              "The induced-fit model of enzyme action states that:",
              mcq(
                [
                  "The active site changes shape slightly to fit the substrate",
                  "Enzymes fit substrates like a rigid lock and key only",
                  "Substrates change into enzymes",
                  "Active sites are destroyed after each reaction",
                ],
                0,
              ),
              "The active site changes shape slightly to fit the substrate",
              ["Induced fit means the active site moulds around the substrate."],
            ),
            q1(
              "bio11a-enz-12",
              "standard",
              "A student boils an enzyme solution and then adds substrate. What is the likely result?",
              mcq(
                ["The reaction becomes faster", "The enzyme denatures and the reaction stops", "More products form", "The substrate becomes an enzyme"],
                1,
              ),
              "The enzyme denatures and the reaction stops",
              ["Boiling destroys the enzyme's 3D shape, so the active site no longer works."],
            ),
            q1(
              "bio11a-enz-13",
              "standard",
              "On a graph of reaction rate against temperature, the rate falls sharply above the optimum because:",
              mcq(
                [
                  "There is no substrate left",
                  "The enzyme becomes denatured",
                  "The pH changes automatically",
                  "Products inhibit the reaction",
                ],
                1,
              ),
              "The enzyme becomes denatured",
              ["High temperatures break the bonds holding the enzyme shape."],
            ),
            bq({
              key: "bio11a-enz-14",
              difficulty: "standard",
              prompt: "An experiment adds increasing amounts of substrate to a fixed amount of amylase. Describe the expected graph and explain its shape.",
              answer: text([
                "rate rises steeply then levels off (plateau); once all active sites are occupied the rate cannot increase further — saturation",
                "rises then plateaus at saturation",
              ]),
              finalAnswer: "Rate rises then levels off at saturation when all active sites are full",
              steps: [
                ["Describe the curve", "Rises steeply, then levels off.", "M1"],
                ["Explain the plateau", "All active sites occupied; saturation.", "A1"],
              ],
            }),
            q1(
              "bio11a-enz-15",
              "standard",
              "Why does adding more enzyme (with the same substrate amount) increase the reaction rate?",
              mcq(
                [
                  "More enzymes create more products directly",
                  "More active sites are available to bind substrate",
                  "Enzymes multiply during the reaction",
                  "Substrate concentration falls",
                ],
                1,
              ),
              "More active sites are available to bind substrate",
              ["Each enzyme molecule has active sites; more enzyme means more simultaneous reactions."],
            ),
            q1(
              "bio11a-enz-16",
              "standard",
              "Trypsin, which digests protein in the small intestine, works best at a pH of about:",
              mcq(["1 (acidic)", "7 (neutral)", "8 (alkaline)", "2 (strongly acidic)"], 2),
              "8 (alkaline)",
              ["The small intestine is alkaline; trypsin has an alkaline optimum."],
            ),
            bq({
              key: "bio11a-enz-17",
              difficulty: "standard",
              prompt: "Describe the lock-and-key model of enzyme action.",
              answer: text([
                "the active site of the enzyme has a shape complementary to the substrate, like a lock and key; only the matching substrate fits",
                "active site shape fits substrate like lock and key",
              ]),
              finalAnswer: "The active site has a shape complementary to its substrate, so only that substrate binds",
              steps: [
                ["State the idea", "Complementary shapes fit.", "M1"],
                ["Use the analogy", "Lock and key.", "A1"],
              ],
            }),
            q1(
              "bio11a-enz-18",
              "standard",
              "Which condition would MOST increase the rate of an enzyme reaction (below saturation)?",
              mcq(
                [
                  "Cooling to 0°C",
                  "Raising temperature towards the optimum",
                  "Adding excess product",
                  "Making the solution strongly acidic for trypsin",
                ],
                1,
              ),
              "Raising temperature towards the optimum",
              ["Up to the optimum, higher temperature increases molecular movement and collisions."],
            ),
            bq({
              key: "bio11a-enz-19",
              difficulty: "advanced",
              prompt: "Explain why the rate of an enzyme reaction levels off even when substrate concentration keeps rising.",
              answer: text([
                "once every active site is occupied (saturation), extra substrate molecules cannot bind; the rate is limited by the number of enzyme molecules",
                "saturation — all active sites full, rate limited by enzyme amount",
              ]),
              finalAnswer: "Saturation — all active sites are occupied so extra substrate cannot increase the rate",
              steps: [
                ["Identify the limit", "Active sites all occupied.", "M1"],
                ["Explain consequence", "Rate limited by enzyme amount — plateau.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-enz-20",
              difficulty: "advanced",
              prompt: "A patient has a high fever of 41°C. Explain two ways this could harm body cells.",
              answer: text([
                "high temperature denatures enzymes, stopping metabolic reactions; proteins in cells may also denature, damaging cell function",
                "enzymes denature; cell proteins damaged",
              ]),
              finalAnswer: "Enzymes and cell proteins denature at high temperature, disrupting metabolism and cell function",
              steps: [
                ["Effect on enzymes", "Denaturation stops reactions.", "M1"],
                ["Effect on cells", "Protein damage disrupts cell function.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-enz-21",
              difficulty: "advanced",
              prompt: "Describe how you would investigate the effect of temperature on amylase activity.",
              answer: text([
                "prepare starch + amylase mixtures at different temperatures (e.g. 20, 30, 40, 60°C), add iodine at intervals to detect remaining starch, and compare how quickly the blue-black colour disappears",
                "test starch disappearance with iodine at several temperatures",
              ]),
              finalAnswer: "Mix amylase and starch at different temperatures; use iodine to time starch disappearance",
              steps: [
                ["Describe the setup", "Starch + amylase at several temperatures.", "M1"],
                ["Describe measurement", "Iodine tests starch disappearance over time.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-enz-22",
              difficulty: "advanced",
              prompt: "Give two industrial uses of enzymes and explain why enzymes are preferred.",
              answer: text([
                "detergents (proteases remove stains) and brewing/baking (amylases break down starch); enzymes are preferred because they are specific, work at low temperatures and are biodegradable",
                "detergents and brewing; specific, efficient, eco-friendly",
              ]),
              finalAnswer: "e.g. proteases in detergents and amylases in brewing; enzymes are specific, efficient and work at low temperatures",
              steps: [
                ["Name two uses", "Detergents, brewing, baking, etc.", "M1"],
                ["Give two advantages", "Specificity, low-temperature action, biodegradability.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-enz-23",
              difficulty: "advanced",
              prompt: "Explain why enzymes are described as specific, using the active site in your answer.",
              answer: text([
                "each enzyme's active site has a unique shape complementary to one substrate (or group of similar substrates); only matching substrates bind and react",
                "active site shape matches only specific substrate",
              ]),
              finalAnswer: "The active site shape is complementary to specific substrates only, so each enzyme catalyses only its own reaction",
              steps: [
                ["Relate shape to function", "Active site fits complementary substrate.", "M1"],
                ["Conclude specificity", "Only matching substrate binds.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      slug: "molecular-genetics-and-biotechnology",
      title: "Molecular Genetics and Biotechnology",
      description:
        "Explain DNA replication, transcription and translation, and describe applications of biotechnology.",
      concepts: [
        makeConcept({
          slug: "dna-replication-and-protein-synthesis",
          title: "DNA replication and protein synthesis",
          summary:
            "Describe semi-conservative DNA replication, transcription of mRNA and translation into proteins, and the effects of mutations.",
          lesson: {
            objectives: [
              "Describe semi-conservative replication of DNA",
              "Distinguish DNA from RNA",
              "Explain transcription and translation",
              "Explain how mutations change proteins",
            ],
            explanation: [
              "DNA replication is semi-conservative: the double helix unwinds, each strand acts as a template, and DNA polymerase adds complementary nucleotides to produce two identical DNA molecules, each with one old and one new strand.",
              "DNA differs from RNA: DNA has deoxyribose sugar and thymine; RNA has ribose sugar and uracil, and is usually single-stranded. Three bases on mRNA form a codon coding for one amino acid.",
              "Protein synthesis has two stages. Transcription: in the nucleus, RNA polymerase copies a gene's DNA sequence into messenger RNA (mRNA). Translation: mRNA moves to a ribosome; transfer RNA (tRNA) carries amino acids and matches anticodons to mRNA codons, joining amino acids into a polypeptide (protein).",
              "Mutations are changes in the DNA sequence. A substitution mutation may change one amino acid (e.g. sickle cell anaemia, caused by a single base change in the haemoglobin gene); insertions and deletions (frameshifts) can change many amino acids and are often more harmful. Some mutations are neutral or even beneficial — they are the raw material for evolution.",
            ],
            keyFacts: [
              { title: "Semi-conservative", statement: "Each new DNA molecule keeps one original strand." },
              { title: "Base pairing", statement: "A pairs with T (DNA) or U (RNA); G pairs with C." },
              { title: "Codon", statement: "Three mRNA bases coding for one amino acid." },
              { title: "Transcription", statement: "DNA → mRNA in the nucleus, using RNA polymerase." },
              { title: "Translation", statement: "mRNA + tRNA → protein on ribosomes." },
              { title: "Mutation", statement: "A change in the DNA base sequence." },
            ],
            workedExample: {
              problem: "A DNA strand reads ATG GCC. Write the complementary mRNA codons formed during transcription.",
              steps: [
                "Transcription copies DNA using A→U, T→A, G→C, C→G.",
                "ATG → UAC; GCC → CGG.",
              ],
              answer: "UAC CGG",
            },
            commonMistakes: [
              "Writing T instead of U in RNA — RNA uses uracil",
              "Thinking translation happens in the nucleus — it happens on ribosomes",
              "Believing all mutations are harmful — many are neutral or beneficial",
            ],
            realLifeLink:
              "Kenyan researchers study mutations in crops and livestock to breed drought-resistant maize and disease-resistant cattle.",
            diagrams: [proteinSynthesisFlow],
          },
          principles: [
            { kind: "definition", title: "Gene", statement: "A segment of DNA coding for a protein or RNA." },
            { kind: "principle", title: "Base pairing", statement: "A-T and G-C in DNA; A-U and G-C in RNA." },
            { kind: "definition", title: "Codon", statement: "Three mRNA bases specifying one amino acid." },
            { kind: "definition", title: "Mutation", statement: "A permanent change in the DNA base sequence." },
          ],
          questions: [
            q1(
              "bio11a-mol-01",
              "foundation",
              "DNA stands for:",
              mcq(
                ["Deoxyribonucleic acid",
                  "Ribonucleic acid",
                  "Deoxyribose nucleic atom",
                  "Dual nucleic acid"],
                0,
              ),
              "Deoxyribonucleic acid",
              ["DNA = deoxyribonucleic acid."],
            ),
            q1(
              "bio11a-mol-02",
              "foundation",
              "In DNA, adenine always pairs with:",
              mcq(["Guanine", "Cytosine", "Thymine", "Uracil"], 2),
              "Thymine",
              ["A pairs with T in DNA; G pairs with C."],
            ),
            q1(
              "bio11a-mol-03",
              "foundation",
              "DNA replication is called semi-conservative because:",
              mcq(
                ["Only half the DNA is copied",
                  "Each new DNA molecule keeps one original strand",
                  "Half the genes are lost",
                  "Only half the cells divide"],
                1,
              ),
              "Each new DNA molecule keeps one original strand",
              ["One old strand is conserved in each daughter molecule."],
            ),
            q1(
              "bio11a-mol-04",
              "foundation",
              "Transcription produces which molecule from DNA?",
              mcq(["tRNA", "mRNA", "Protein", "ATP"], 1),
              "mRNA",
              ["RNA polymerase copies the gene into messenger RNA."],
            ),
            q1(
              "bio11a-mol-05",
              "foundation",
              "Translation is the process of:",
              mcq(
                ["Copying DNA to DNA",
                  "Building a protein from mRNA",
                  "Making mRNA from DNA",
                  "Releasing energy from glucose"],
                1,
              ),
              "Building a protein from mRNA",
              ["Ribosomes read mRNA codons and assemble amino acids."],
            ),
            q1(
              "bio11a-mol-06",
              "foundation",
              "A codon consists of how many mRNA bases?",
              mcq(["Two", "Three", "Four", "Five"], 1),
              "Three",
              ["Each codon is three bases coding for one amino acid."],
            ),
            q1(
              "bio11a-mol-07",
              "foundation",
              "A mutation is:",
              mcq(
                ["A type of cell division",
                  "A change in the DNA base sequence",
                  "A protein digesting enzyme",
                  "A stage of mitosis"],
                1,
              ),
              "A change in the DNA base sequence",
              ["Mutations alter the order of bases in DNA."],
            ),
            q1(
              "bio11a-mol-08",
              "foundation",
              "A gene is best described as:",
              mcq(
                ["A whole chromosome",
                  "A segment of DNA coding for a protein or RNA",
                  "A type of cell",
                  "A protein molecule"],
                1,
              ),
              "A segment of DNA coding for a protein or RNA",
              ["Genes are functional segments of DNA."],
            ),
            q1(
              "bio11a-mol-09",
              "foundation",
              "Unlike DNA, RNA contains which base instead of thymine?",
              mcq(["Adenine", "Guanine", "Uracil", "Cytosine"], 2),
              "Uracil",
              ["RNA uses uracil where DNA uses thymine."],
            ),
            bq({
              key: "bio11a-mol-10",
              difficulty: "standard",
              prompt: "Describe semi-conservative replication of DNA.",
              answer: text([
                "the double helix unwinds, each strand serves as a template, and DNA polymerase adds complementary nucleotides to form two identical DNA molecules, each with one old and one new strand",
                "unwind, template strands, add complementary bases, two identical molecules",
              ]),
              finalAnswer: "Each strand templates a new complementary strand, producing two identical DNA molecules",
              steps: [
                ["Describe unwinding and templating", "Helix opens; each strand is a template.", "M1"],
                ["Describe the products", "Two identical DNA molecules, each with one old strand.", "A1"],
              ],
            }),
            q1(
              "bio11a-mol-11",
              "standard",
              "The enzyme responsible for building new DNA strands during replication is:",
              mcq(["RNA polymerase", "DNA polymerase", "Amylase", "Catalase"], 1),
              "DNA polymerase",
              ["DNA polymerase adds nucleotides complementary to the template strand."],
            ),
            bq({
              key: "bio11a-mol-12",
              difficulty: "standard",
              prompt: "State three differences between DNA and RNA.",
              answer: text([
                "DNA is double-stranded with deoxyribose sugar and thymine; RNA is single-stranded with ribose sugar and uracil",
                "double vs single strand; deoxyribose vs ribose; thymine vs uracil",
              ]),
              finalAnswer: "DNA: double-stranded, deoxyribose, thymine. RNA: single-stranded, ribose, uracil",
              steps: [
                ["Difference 1", "e.g. double-stranded vs single-stranded.", "B1"],
                ["Differences 2 and 3", "e.g. deoxyribose vs ribose; thymine vs uracil.", "A1"],
              ],
            }),
            q1(
              "bio11a-mol-13",
              "standard",
              "Transcription takes place in the:",
              mcq(["Ribosome", "Nucleus", "Cell membrane", "Mitochondrion only"], 1),
              "Nucleus",
              ["DNA is in the nucleus; mRNA is made there then moves to ribosomes."],
            ),
            bq({
              key: "bio11a-mol-14",
              difficulty: "standard",
              prompt: "List the steps of protein synthesis in the correct order.",
              answer: text([
                "transcription (DNA to mRNA in nucleus), then translation (mRNA read on ribosomes to build protein)",
                "transcription then translation",
              ]),
              finalAnswer: "Transcription (DNA → mRNA) followed by translation (mRNA → protein)",
              steps: [
                ["Name the first stage", "Transcription in the nucleus.", "M1"],
                ["Name the second stage", "Translation on ribosomes.", "A1"],
              ],
            }),
            q1(
              "bio11a-mol-15",
              "standard",
              "The role of transfer RNA (tRNA) in translation is to:",
              mcq(
                ["Copy DNA into mRNA",
                  "Carry amino acids to the ribosome",
                  "Store genetic information",
                  "Cut DNA at specific sites"],
                1,
              ),
              "Carry amino acids to the ribosome",
              ["Each tRNA carries one amino acid and matches its anticodon to an mRNA codon."],
            ),
            bq({
              key: "bio11a-mol-16",
              difficulty: "standard",
              prompt: "Explain how a codon on mRNA is matched to an amino acid.",
              answer: text([
                "each codon (three mRNA bases) pairs with a complementary anticodon on a tRNA molecule that carries the corresponding amino acid",
                "codon pairs with tRNA anticodon carrying the amino acid",
              ]),
              finalAnswer: "The codon pairs with a complementary tRNA anticodon which delivers the matching amino acid",
              steps: [
                ["Describe codon-anticodon pairing", "Three-base codon matches tRNA anticodon.", "M1"],
                ["State the outcome", "Correct amino acid is added to the chain.", "A1"],
              ],
            }),
            q1(
              "bio11a-mol-17",
              "standard",
              "Sickle cell anaemia is caused by:",
              mcq(
                ["A lack of iron in the diet",
                  "A mutation in the haemoglobin gene",
                  "Too much vitamin C",
                  "A bacterial infection"],
                1,
              ),
              "A mutation in the haemoglobin gene",
              ["A single base change in the haemoglobin gene produces abnormal red blood cells."],
            ),
            bq({
              key: "bio11a-mol-18",
              difficulty: "advanced",
              prompt: "Explain how a mutation can be harmful, neutral or beneficial, with one example.",
              answer: text([
                "a substitution may change one amino acid and alter protein function (harmful, e.g. sickle cell); many changes have no effect (neutral); a change may improve function and aid survival (beneficial)",
                "harmful changes function; neutral no effect; beneficial improves survival",
              ]),
              finalAnswer: "Mutations can harm function (sickle cell), be neutral, or be beneficial by improving survival",
              steps: [
                ["Describe harmful and neutral", "e.g. sickle cell vs silent changes.", "M1"],
                ["Describe beneficial", "Improved function aiding survival.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-mol-19",
              difficulty: "advanced",
              prompt: "A DNA strand has the sequence TAC GGA. Write the complementary DNA strand and the mRNA codons transcribed from the original strand.",
              answer: text([
                "complementary DNA: ATG CCT; mRNA: AUG CCU",
                "ATG CCT and AUG CCU",
              ]),
              finalAnswer: "Complementary DNA = ATG CCT; mRNA = AUG CCU",
              steps: [
                ["Write complementary DNA", "TAC→ATG, GGA→CCT.", "M1"],
                ["Write mRNA", "T→A becomes U: AUG CCU.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-mol-20",
              difficulty: "advanced",
              prompt: "Explain what is meant by the genetic code being 'degenerate' and 'universal'.",
              answer: text([
                "degenerate: most amino acids are coded by more than one codon; universal: the same codons code for the same amino acids in almost all organisms",
                "degenerate = multiple codons per amino acid; universal = same code across species",
              ]),
              finalAnswer: "Degenerate: several codons can specify one amino acid. Universal: the code is the same in nearly all organisms",
              steps: [
                ["Define degenerate", "Multiple codons per amino acid.", "M1"],
                ["Define universal", "Same code across organisms.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-mol-21",
              difficulty: "advanced",
              prompt: "Distinguish between a substitution mutation and a frameshift mutation.",
              answer: text([
                "substitution replaces one base, usually changing one amino acid; frameshift (insertion or deletion) shifts the reading frame, changing many amino acids and often being more harmful",
                "substitution = one base swapped, one amino acid; frameshift = bases added/removed, many changes",
              ]),
              finalAnswer: "Substitution swaps one base (one amino acid changes); frameshift adds/removes bases (many amino acids change)",
              steps: [
                ["Describe substitution", "One base changed; one codon altered.", "M1"],
                ["Describe frameshift", "Insertion/deletion shifts all downstream codons.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-mol-22",
              difficulty: "advanced",
              prompt: "Explain how identical twins can have the same DNA yet look and behave differently as adults.",
              answer: text([
                "identical twins share the same genotype, but different environments, experiences and lifestyle affect gene expression and development, producing differences",
                "same genes but different environment changes expression and traits",
              ]),
              finalAnswer: "Same DNA, but different environments affect gene expression and development, so traits can differ",
              steps: [
                ["State shared DNA", "Identical genotype.", "M1"],
                ["Explain difference", "Environment affects gene expression/development.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-mol-23",
              difficulty: "advanced",
              prompt: "Explain why a mutation in a gamete (sex cell) can be passed to offspring, while one in a body cell usually cannot.",
              answer: text([
                "gametes fuse at fertilisation so their DNA enters the offspring; body-cell mutations stay in that individual and are not inherited",
                "gamete DNA is inherited at fertilisation; body cell mutations are not",
              ]),
              finalAnswer: "Gamete mutations are inherited through fertilisation; body-cell mutations remain in the individual only",
              steps: [
                ["Explain gamete inheritance", "Gametes contribute DNA to offspring.", "M1"],
                ["Explain body-cell limitation", "Somatic mutations not passed on.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "biotechnology-and-genetic-engineering",
          title: "Biotechnology and genetic engineering",
          summary:
            "Describe applications of biotechnology including genetic engineering, GMOs, fermentation and tissue culture.",
          lesson: {
            objectives: [
              "Define biotechnology",
              "Describe the steps of genetic engineering",
              "Give applications of GMOs in Kenya",
              "Explain fermentation and tissue culture",
            ],
            explanation: [
              "Biotechnology is the use of living organisms or their components to make useful products and processes. It includes traditional practices (fermentation for bread, yoghurt and brewing) and modern genetic engineering.",
              "Genetic engineering inserts a gene of interest into an organism's DNA. Steps: isolate the gene with restriction enzymes; insert it into a vector such as a bacterial plasmid using DNA ligase; transfer the recombinant plasmid into a host cell (often bacteria); the host then produces the desired protein. Bacteria engineered this way produce human insulin, growth hormone and vaccines.",
              "Genetically modified organisms (GMOs) include Bt maize and cotton, engineered to resist pests such as stem borer, reducing pesticide use. In Kenya, GMOs are debated: they can raise yields and nutrition, but there are concerns about biodiversity, seed costs and unknown long-term effects.",
              "Other applications: tissue culture grows many disease-free plants from a few cells (used for bananas and ornamentals); fermentation uses microbes to produce bread, yoghurt, beer and biofuels; PCR-like techniques amplify DNA for disease diagnosis.",
            ],
            keyFacts: [
              { title: "Biotechnology", statement: "Using living organisms to make useful products." },
              { title: "Restriction enzymes", statement: "Cut DNA at specific sites." },
              { title: "Plasmid", statement: "Circular bacterial DNA used as a vector." },
              { title: "Bt crops", statement: "GM plants producing a bacterial toxin that kills insect pests." },
              { title: "Tissue culture", statement: "Growing plants from cells in sterile conditions." },
            ],
            workedExample: {
              problem: "Outline how bacteria are engineered to produce human insulin.",
              steps: [
                "The human insulin gene is cut out with restriction enzymes.",
                "It is inserted into a bacterial plasmid using DNA ligase.",
                "The plasmid is put into bacteria, which then produce insulin.",
              ],
              answer: "Isolate insulin gene → insert into plasmid → transform bacteria → insulin produced",
            },
            commonMistakes: [
              "Thinking GMOs are a separate kingdom — they are ordinary organisms with added genes",
              "Believing all biotechnology is genetic engineering — fermentation and tissue culture are also biotechnology",
              "Ignoring that GMOs have both benefits and risks",
            ],
            realLifeLink:
              "Kenyan scientists at KALRO use tissue culture to supply disease-free banana seedlings to farmers in western Kenya.",
            diagrams: [geSteps],
          },
          principles: [
            { kind: "definition", title: "Biotechnology", statement: "The use of living organisms to produce useful products or processes." },
            { kind: "definition", title: "Genetic engineering", statement: "Inserting a gene from one organism into another's DNA." },
            { kind: "definition", title: "GMO", statement: "An organism whose DNA has been modified using biotechnology." },
            { kind: "principle", title: "Recombinant DNA", statement: "DNA formed by joining genes from different sources." },
          ],
          questions: [
            q1(
              "bio11a-bio-01",
              "foundation",
              "Biotechnology is best defined as:",
              mcq(
                [
                  "The study of fossils",
                  "The use of living organisms to make useful products",
                  "The classification of animals",
                  "The production of electricity",
                ],
                1,
              ),
              "The use of living organisms to make useful products",
              ["Biotechnology harnesses cells and organisms for useful ends."],
            ),
            q1(
              "bio11a-bio-02",
              "foundation",
              "Human insulin is now produced commercially by:",
              mcq(
                ["Extracting it from pigs",
                  "Genetically engineered bacteria",
                  "Boiling human blood",
                  "Plant leaves"],
                1,
              ),
              "Genetically engineered bacteria",
              ["Bacteria carrying the human insulin gene ferment insulin."],
            ),
            q1(
              "bio11a-bio-03",
              "foundation",
              "A GMO (genetically modified organism) is an organism that:",
              mcq(
                ["Is extinct",
                  "Has had its DNA deliberately altered",
                  "Lives only in labs",
                  "Cannot reproduce"],
                1,
              ),
              "Has had its DNA deliberately altered",
              ["GMOs carry inserted or modified genes."],
            ),
            q1(
              "bio11a-bio-04",
              "foundation",
              "Bt maize is engineered mainly to resist:",
              mcq(["Drought", "Insect pests such as stem borer", "Frost", "Weeds"], 1),
              "Insect pests such as stem borer",
              ["Bt maize produces a toxin that kills insect larvae."],
            ),
            q1(
              "bio11a-bio-05",
              "foundation",
              "Fermentation is used to produce:",
              mcq(
                ["Petrol only",
                  "Bread, yoghurt and beer",
                  "Plastic bags",
                  "Glass"],
                1,
              ),
              "Bread, yoghurt and beer",
              ["Yeast and bacteria ferment sugars to produce these foods."],
            ),
            q1(
              "bio11a-bio-06",
              "foundation",
              "Restriction enzymes are used in genetic engineering to:",
              mcq(
                ["Join DNA fragments",
                  "Cut DNA at specific sites",
                  "Copy DNA",
                  "Kill bacteria"],
                1,
              ),
              "Cut DNA at specific sites",
              ["Restriction enzymes act as molecular scissors."],
            ),
            q1(
              "bio11a-bio-07",
              "foundation",
              "A plasmid is:",
              mcq(
                ["A type of virus",
                  "Circular DNA found in bacteria, used as a vector",
                  "A plant hormone",
                  "A blood cell"],
                1,
              ),
              "Circular DNA found in bacteria, used as a vector",
              ["Plasmids carry inserted genes into host cells."],
            ),
            q1(
              "bio11a-bio-08",
              "foundation",
              "Tissue culture is the technique of:",
              mcq(
                ["Growing plants from cells in sterile conditions",
                  "Cloning animals",
                  "Making vaccines",
                  "Testing soil"],
                0,
              ),
              "Growing plants from cells in sterile conditions",
              ["Small tissue samples grow into whole plants in the lab."],
            ),
            q1(
              "bio11a-bio-09",
              "foundation",
              "In genetic engineering, the 'vector' is the:",
              mcq(
                ["Gene being inserted",
                  "Carrier (e.g. plasmid) that delivers the gene to the host",
                  "Host organism",
                  "Restriction enzyme"],
                1,
              ),
              "Carrier (e.g. plasmid) that delivers the gene to the host",
              ["The vector transports the foreign gene into the host cell."],
            ),
            bq({
              key: "bio11a-bio-10",
              difficulty: "standard",
              prompt: "State three applications of biotechnology in Kenya.",
              answer: text([
                "production of insulin and vaccines; GM crops like Bt maize; tissue culture of disease-free plants; improved animal breeding",
                "any three: insulin/vaccines, GM crops, tissue culture, fermentation",
              ]),
              finalAnswer: "e.g. insulin production, GM crops, tissue culture, fermentation",
              steps: [
                ["Name one application", "e.g. insulin or vaccine production.", "B1"],
                ["Name two more", "e.g. GM crops and tissue culture.", "A1"],
              ],
            }),
            q1(
              "bio11a-bio-11",
              "standard",
              "Which is the correct order of steps in making a recombinant plasmid?",
              mcq(
                [
                  "Join DNA → cut gene → insert plasmid",
                  "Cut gene with restriction enzyme → insert into plasmid → seal with ligase",
                  "Kill bacteria → add gene → grow",
                  "Copy plasmid → destroy gene → insert",
                ],
                1,
              ),
              "Cut gene with restriction enzyme → insert into plasmid → seal with ligase",
              ["Restriction enzymes cut, the gene is inserted, and ligase seals the plasmid."],
            ),
            bq({
              key: "bio11a-bio-12",
              difficulty: "standard",
              prompt: "Explain how genetically modified Bt maize can reduce pesticide use by farmers.",
              answer: text([
                "Bt maize produces a bacterial toxin harmful to insect pests such as stem borer, so the plant kills the pests itself and farmers spray less pesticide",
                "Bt toxin kills pests so less spraying is needed",
              ]),
              finalAnswer: "The Bt toxin kills insect pests inside the plant, reducing the need for chemical pesticides",
              steps: [
                ["State the mechanism", "Bt toxin kills stem borer larvae.", "M1"],
                ["State the benefit", "Less pesticide spraying needed.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-bio-13",
              difficulty: "standard",
              prompt: "Give two advantages of genetically modified crops.",
              answer: text([
                "higher yields and pest/disease resistance; reduced pesticide use; improved nutrition; drought tolerance",
                "any two: higher yield, pest resistance, less pesticide, better nutrition",
              ]),
              finalAnswer: "e.g. higher yields, pest resistance and reduced pesticide use",
              steps: [
                ["Advantage 1", "e.g. higher yields or pest resistance.", "B1"],
                ["Advantage 2", "e.g. less pesticide or better nutrition.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-bio-14",
              difficulty: "standard",
              prompt: "Give two concerns or disadvantages of growing GMO crops.",
              answer: text([
                "possible harm to non-target organisms and loss of biodiversity; dependence on expensive seeds; unknown long-term health/environmental effects",
                "any two: biodiversity loss, seed cost dependence, unknown long-term effects",
              ]),
              finalAnswer: "e.g. possible harm to biodiversity and dependence on expensive seeds",
              steps: [
                ["Concern 1", "e.g. harm to non-target species/biodiversity.", "B1"],
                ["Concern 2", "e.g. expensive seeds or unknown long-term effects.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-bio-15",
              difficulty: "standard",
              prompt: "Describe how fermentation is used to make bread.",
              answer: text([
                "yeast ferments sugars in the dough, producing carbon dioxide gas that makes the bread rise, and alcohol that evaporates during baking",
                "yeast ferments sugars producing CO2 which makes dough rise",
              ]),
              finalAnswer: "Yeast ferments sugars releasing carbon dioxide, which makes the dough rise",
              steps: [
                ["Name the organism", "Yeast.", "M1"],
                ["Name the product and effect", "Carbon dioxide makes the dough rise.", "A1"],
              ],
            }),
            q1(
              "bio11a-bio-16",
              "standard",
              "The first mammal cloned from an adult cell was:",
              mcq(["A dog", "Dolly the sheep", "A cow", "A goat"], 1),
              "Dolly the sheep",
              ["Dolly was cloned in 1996 from an adult sheep cell."],
            ),
            bq({
              key: "bio11a-bio-17",
              difficulty: "advanced",
              prompt: "Describe the steps used to produce a GMO that carries a foreign gene.",
              answer: text([
                "isolate the gene with restriction enzymes, insert it into a plasmid vector with DNA ligase, transfer the recombinant plasmid into a host cell, and select/grow cells expressing the new trait",
                "cut gene → insert into plasmid → transfer to host → express trait",
              ]),
              finalAnswer: "Isolate gene → insert into vector → transfer to host → express the new trait",
              steps: [
                ["Step 1", "Isolate gene with restriction enzymes.", "M1"],
                ["Steps 2-4", "Insert into plasmid, transfer to host, express trait.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-bio-18",
              difficulty: "advanced",
              prompt: "Explain two advantages of tissue culture for Kenyan farmers.",
              answer: text([
                "it produces many disease-free, identical plants quickly from a few cells; it preserves desirable varieties and allows rapid multiplication of improved varieties",
                "rapid multiplication of disease-free identical plants",
              ]),
              finalAnswer: "Rapid production of many disease-free, genetically identical plants from small tissue samples",
              steps: [
                ["Advantage 1", "Rapid multiplication of many plants.", "M1"],
                ["Advantage 2", "Disease-free, identical (true-to-type) plants.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-bio-19",
              difficulty: "advanced",
              prompt: "Evaluate the use of GMOs for food production in Kenya.",
              answer: text([
                "GMOs can raise yields, resist pests and reduce pesticide use, helping food security; however risks include biodiversity loss, seed dependence and unknown long-term effects, so careful regulation and farmer education are needed",
                "benefits: yield/pest resistance; risks: biodiversity, seed cost, unknown effects; needs regulation",
              ]),
              finalAnswer: "GMOs offer higher yields and less pesticide use but raise biodiversity and dependency concerns; regulation is needed",
              steps: [
                ["Give benefits", "Yield, pest resistance, less pesticide.", "M1"],
                ["Give risks and judgement", "Biodiversity, seed cost, unknowns; regulate carefully.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-bio-20",
              difficulty: "advanced",
              prompt: "Explain how genetically engineered bacteria produce human insulin.",
              answer: text([
                "the human insulin gene is inserted into a bacterial plasmid; when the bacteria reproduce and grow in fermenters, they read the gene and produce human insulin protein which is then harvested and purified",
                "insulin gene in plasmid → bacteria produce insulin in fermenters",
              ]),
              finalAnswer: "Bacteria carrying the human insulin gene produce insulin during fermentation, which is harvested and purified",
              steps: [
                ["Describe gene insertion", "Human insulin gene in a plasmid inside bacteria.", "M1"],
                ["Describe production", "Bacteria express the gene and insulin is harvested.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-bio-21",
              difficulty: "advanced",
              prompt: "Why might a farmer prefer disease-free banana seedlings produced by tissue culture?",
              answer: text([
                "tissue-cultured plants are free of viruses and diseases that reduce yield, and they are genetically identical to a high-yielding parent, so harvests are reliable and large numbers are available quickly",
                "disease-free, identical, high-yielding plants in large numbers",
              ]),
              finalAnswer: "They are disease-free, genetically identical to a good variety and available in large numbers quickly",
              steps: [
                ["State disease-freedom", "No viruses carried from parent plants.", "M1"],
                ["State other benefits", "Identical to high-yielding parent; rapid supply.", "A1"],
              ],
            }),
            q1(
              "bio11a-bio-22",
              "advanced",
              "Which of the following is NOT an example of biotechnology?",
              mcq(
                ["Producing insulin using engineered bacteria",
                  "Fermenting milk to make yoghurt",
                  "Classifying organisms into kingdoms",
                  "Growing banana plants by tissue culture"],
                2,
              ),
              "Classifying organisms into kingdoms",
              ["Classification is taxonomy, not biotechnology."],
            ),
            bq({
              key: "bio11a-bio-23",
              difficulty: "advanced",
              prompt: "Discuss whether genetic engineering should be used to improve Kenyan crops. Give a balanced argument.",
              answer: text([
                "for: can improve yields, nutrition and pest resistance, helping food security; against: potential environmental and health risks are not fully known, costs are high and farmers may become dependent; a balanced view supports regulated use with safety testing and farmer choice",
                "balanced: benefits vs risks; use with regulation and choice",
              ]),
              finalAnswer: "A balanced view: GMOs can help food security but carry risks; use should be regulated with safety testing and farmer choice",
              steps: [
                ["Give supporting reasons", "Yield, nutrition, pest resistance.", "M1"],
                ["Give opposing reasons and conclusion", "Risks, cost, dependence; regulate.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      slug: "evolution-and-human-physiology",
      title: "Evolution and Human Physiology",
      description:
        "Explain natural selection and evidence for evolution, and describe the human digestive, transport, respiratory and excretory systems.",
      concepts: [
        makeConcept({
          slug: "evolution-by-natural-selection",
          title: "Evolution by natural selection",
          summary:
            "Explain Darwin's theory of natural selection, the evidence for evolution and how species change over time.",
          lesson: {
            objectives: [
              "Define evolution and natural selection",
              "Describe the steps of natural selection",
              "Give evidence for evolution",
              "Explain speciation and antibiotic resistance",
            ],
            explanation: [
              "Evolution is the change in the inherited characteristics of a population over generations. Charles Darwin and Alfred Russel Wallace proposed natural selection: individuals vary, more offspring are produced than can survive, there is a struggle for existence, and individuals with advantageous traits survive and reproduce more, so those traits become more common.",
              "Evidence for evolution includes fossils showing transitional forms, comparative anatomy (homologous structures like vertebrate limbs and vestigial structures like the appendix), similarities in embryos, and DNA comparisons showing relatedness between species.",
              "Classic examples: the peppered moth changed from light to dark during Britain's industrial revolution as soot darkened trees; antibiotic resistance in bacteria evolves because resistant individuals survive treatment and pass on resistance genes; Kenyan cichlid fish in the Rift Valley lakes diversified into many species — an example of speciation.",
              "Speciation is the formation of new species, often when populations are isolated (by geography or behaviour) and can no longer interbreed. Artificial selection, used by plant and animal breeders, works the same way but with humans choosing which traits to breed.",
            ],
            keyFacts: [
              { title: "Evolution", statement: "Change in inherited characteristics of a population over generations." },
              { title: "Natural selection", statement: "Better-adapted individuals survive and reproduce more." },
              { title: "Variation", statement: "Differences between individuals; the raw material for selection." },
              { title: "Evidence", statement: "Fossils, homologous structures, embryos and DNA similarities." },
              { title: "Speciation", statement: "Formation of new species, often after isolation." },
              { title: "Antibiotic resistance", statement: "Natural selection acting on bacteria exposed to antibiotics." },
            ],
            workedExample: {
              problem: "Explain how antibiotic resistance develops in a bacterial population.",
              steps: [
                "Some bacteria already carry resistance genes (variation).",
                "Antibiotics kill the susceptible bacteria.",
                "Resistant bacteria survive and reproduce, passing resistance genes to offspring.",
              ],
              answer: "Resistant bacteria survive antibiotics and pass resistance genes to their offspring",
            },
            commonMistakes: [
              "Thinking individuals evolve — populations evolve, not single organisms",
              "Believing organisms 'choose' to adapt — selection acts on existing variation",
              "Confusing natural selection with artificial selection — the latter is human-directed breeding",
            ],
            realLifeLink:
              "Kenyan doctors warn that overuse of antibiotics in humans and livestock drives resistance, making infections harder to treat.",
            diagrams: [selectionFlow],
          },
          principles: [
            { kind: "definition", title: "Evolution", statement: "Change in inherited characteristics of a population over time." },
            { kind: "principle", title: "Natural selection", statement: "Individuals with advantageous traits survive and reproduce more." },
            { kind: "definition", title: "Adaptation", statement: "An inherited trait that improves survival or reproduction." },
            { kind: "definition", title: "Speciation", statement: "Formation of new species from an existing population." },
          ],
          questions: [
            q1(
              "bio11a-evo-01",
              "foundation",
              "Evolution is the change in:",
              mcq(
                ["The environment",
                  "Inherited characteristics of a population over generations",
                  "An individual organism's lifetime",
                  "The number of species instantly"],
                1,
              ),
              "Inherited characteristics of a population over generations",
              ["Evolution acts on populations across generations."],
            ),
            q1(
              "bio11a-evo-02",
              "foundation",
              "The theory of natural selection was proposed by:",
              mcq(["Lamarck only", "Darwin and Wallace", "Mendel", "Watson and Crick"], 1),
              "Darwin and Wallace",
              ["Charles Darwin and Alfred Russel Wallace independently proposed natural selection."],
            ),
            q1(
              "bio11a-evo-03",
              "foundation",
              "Variation among individuals in a population is:",
              mcq(
                ["Always harmful",
                  "The raw material for natural selection",
                  "Caused only by the environment",
                  "Impossible in asexual organisms"],
                1,
              ),
              "The raw material for natural selection",
              ["Differences in traits provide the variation selection acts upon."],
            ),
            q1(
              "bio11a-evo-04",
              "foundation",
              "An adaptation is:",
              mcq(
                ["A learned behaviour",
                  "An inherited trait that improves survival or reproduction",
                  "Any random change",
                  "A disease"],
                1,
              ),
              "An inherited trait that improves survival or reproduction",
              ["Adaptations are inherited features shaped by selection."],
            ),
            q1(
              "bio11a-evo-05",
              "foundation",
              "Which of the following is direct evidence for evolution?",
              mcq(
                ["Fossils showing transitional forms",
                  "Animal legends",
                  "Religious texts",
                  "Random guessing"],
                0,
              ),
              "Fossils showing transitional forms",
              ["Fossils record organisms that lived in the past and how they changed."],
            ),
            q1(
              "bio11a-evo-06",
              "foundation",
              "During Britain's industrial revolution, the peppered moth population changed because:",
              mcq(
                ["Moths learned to change colour",
                  "Dark moths were better camouflaged on soot-darkened trees and survived",
                  "Birds preferred dark moths for food",
                  "Light moths migrated away"],
                1,
              ),
              "Dark moths were better camouflaged on soot-darkened trees and survived",
              ["Natural selection favoured the dark variant once trees were darkened by soot."],
            ),
            q1(
              "bio11a-evo-07",
              "foundation",
              "Antibiotic resistance in bacteria is an example of:",
              mcq(
                ["Artificial selection",
                  "Natural selection",
                  "Genetic engineering",
                  "Extinction"],
                1,
              ),
              "Natural selection",
              ["Resistant bacteria survive antibiotics and reproduce, spreading resistance."],
            ),
            q1(
              "bio11a-evo-08",
              "foundation",
              "Speciation is:",
              mcq(
                ["The extinction of a species",
                  "The formation of new species",
                  "The migration of animals",
                  "The cloning of animals"],
                1,
              ),
              "The formation of new species",
              ["Isolated populations can diverge until they can no longer interbreed."],
            ),
            q1(
              "bio11a-evo-09",
              "foundation",
              "The human appendix is best described as:",
              mcq(
                ["A homologous structure",
                  "A vestigial structure",
                  "An adaptation for digestion",
                  "A fossil"],
                1,
              ),
              "A vestigial structure",
              ["The appendix is a reduced remnant of a once-larger organ in ancestors."],
            ),
            bq({
              key: "bio11a-evo-10",
              difficulty: "standard",
              prompt: "Outline the steps of natural selection.",
              answer: text([
                "variation exists; more offspring are produced than can survive; there is a struggle for existence; better-adapted individuals survive and reproduce; advantageous traits become more common",
                "variation → overproduction → struggle → survival of the fittest → trait frequency rises",
              ]),
              finalAnswer: "Variation → overproduction → struggle for existence → differential survival/reproduction → adaptation spreads",
              steps: [
                ["Steps 1-3", "Variation, overproduction, struggle.", "M1"],
                ["Steps 4-5", "Survival of the fittest; traits become common.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-evo-11",
              difficulty: "standard",
              prompt: "State three pieces of evidence that support the theory of evolution.",
              answer: text([
                "fossils showing transitional forms; homologous/vestigial structures; similarities in embryos; DNA sequence similarities",
                "any three: fossils, homologous structures, embryos, DNA",
              ]),
              finalAnswer: "e.g. fossils, homologous structures, embryonic similarities, DNA similarities",
              steps: [
                ["Evidence 1", "e.g. fossils.", "B1"],
                ["Evidence 2 and 3", "e.g. homologous structures and DNA similarities.", "A1"],
              ],
            }),
            q1(
              "bio11a-evo-12",
              "standard",
              "Homologous structures, such as the forelimbs of humans, bats and whales, suggest:",
              mcq(
                ["These animals are identical",
                  "They share a common ancestor",
                  "Evolution is false",
                  "Limbs are not useful"],
                1,
              ),
              "They share a common ancestor",
              ["Similar structures with different functions indicate common descent."],
            ),
            bq({
              key: "bio11a-evo-13",
              difficulty: "standard",
              prompt: "Contrast the theories of Lamarck and Darwin on how species change.",
              answer: text([
                "Lamarck proposed that organisms acquire characteristics through use and pass them on; Darwin proposed that natural selection acts on existing random variation",
                "Lamarck: acquired traits inherited; Darwin: selection on existing variation",
              ]),
              finalAnswer: "Lamarck: acquired characteristics are inherited. Darwin: natural selection acts on existing variation",
              steps: [
                ["Describe Lamarck", "Use/disuse creates inheritable changes.", "M1"],
                ["Describe Darwin", "Selection acts on random existing variation.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-evo-14",
              difficulty: "standard",
              prompt: "Explain how antibiotic resistance develops in bacteria.",
              answer: text([
                "some bacteria have resistance genes; antibiotics kill susceptible bacteria; resistant survivors reproduce and pass resistance genes to offspring, so resistance becomes common",
                "resistant bacteria survive and pass on resistance genes",
              ]),
              finalAnswer: "Antibiotics select resistant bacteria, which survive and pass resistance genes to their offspring",
              steps: [
                ["Identify variation", "Some bacteria carry resistance.", "M1"],
                ["Explain selection", "Resistant survive and reproduce, spreading resistance.", "A1"],
              ],
            }),
            q1(
              "bio11a-evo-15",
              "standard",
              "The cichlid fish of Kenya's Rift Valley lakes are famous among biologists because they:",
              mcq(
                ["Are all identical",
                  "Diversified into many species rapidly — an example of speciation",
                  "Cannot swim",
                  "Are extinct"],
                1,
              ),
              "Diversified into many species rapidly — an example of speciation",
              ["Isolation in different lakes drove adaptive radiation into many species."],
            ),
            bq({
              key: "bio11a-evo-16",
              difficulty: "standard",
              prompt: "Explain why a species may become extinct.",
              answer: text([
                "if environmental change is faster than the population can adapt, or if competition, disease or habitat loss removes resources, the species cannot survive and dies out",
                "environmental change too fast, competition, disease or habitat loss",
              ]),
              finalAnswer: "Extinction occurs when a species cannot adapt to change, or loses resources through competition, disease or habitat loss",
              steps: [
                ["Give one cause", "e.g. rapid environmental change.", "M1"],
                ["Give another cause", "e.g. habitat loss or competition.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-evo-17",
              difficulty: "standard",
              prompt: "Distinguish between natural selection and artificial selection.",
              answer: text([
                "natural selection is driven by the environment; artificial selection is driven by humans who choose which organisms breed for desired traits, e.g. maize breeding",
                "natural = environment selects; artificial = humans select",
              ]),
              finalAnswer: "Natural selection is environmental; artificial selection is human-directed breeding for desired traits",
              steps: [
                ["Define natural selection", "Environment drives survival.", "M1"],
                ["Define artificial selection", "Humans choose breeders for desired traits.", "A1"],
              ],
            }),
            q1(
              "bio11a-evo-18",
              "standard",
              "DNA sequence comparisons are used as evidence for evolution because:",
              mcq(
                ["DNA is identical in all species",
                  "More similar DNA sequences indicate closer evolutionary relationships",
                  "DNA cannot change",
                  "Only humans have DNA"],
                1,
              ),
              "More similar DNA sequences indicate closer evolutionary relationships",
              ["Closely related species share more DNA sequence similarity."],
            ),
            bq({
              key: "bio11a-evo-19",
              difficulty: "advanced",
              prompt: "Explain, using the peppered moth as an example, how natural selection changes a population.",
              answer: text([
                "before industrialisation most moths were light and camouflaged on pale trees; soot darkened trees; dark moths were better hidden and survived bird predation; over generations the dark form became dominant; when pollution fell, light forms increased again",
                "dark moths survived better on soot-darkened trees and became dominant",
              ]),
              finalAnswer: "Dark moths were better camouflaged on soot-darkened trees, survived predation and became the dominant form",
              steps: [
                ["Describe the change in environment", "Soot darkened tree bark.", "M1"],
                ["Explain selection and result", "Dark moths camouflaged, survived, dominated.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-evo-20",
              difficulty: "advanced",
              prompt: "Evaluate the evidence for evolution. Is it convincing? Justify your answer.",
              answer: text([
                "evidence from fossils, comparative anatomy, embryology and DNA all independently supports evolution and common descent; different lines of evidence agreeing make the theory convincing, though some details are still debated",
                "convincing — multiple independent lines of evidence agree",
              ]),
              finalAnswer: "Convincing — fossils, anatomy, embryology and DNA independently support common descent",
              steps: [
                ["List the evidence lines", "Fossils, anatomy, embryos, DNA.", "M1"],
                ["Judge and justify", "Independent agreement makes it convincing.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-evo-21",
              difficulty: "advanced",
              prompt: "Explain how geographic isolation can lead to speciation.",
              answer: text([
                "when a population is split by a barrier such as a river or lake, the groups stop interbreeding; different selection pressures cause them to diverge genetically over many generations until they can no longer produce fertile offspring together — new species",
                "isolation stops gene flow; divergence leads to new species",
              ]),
              finalAnswer: "Isolation prevents gene flow; populations diverge genetically until they become separate species",
              steps: [
                ["Explain isolation", "Barrier stops interbreeding/gene flow.", "M1"],
                ["Explain divergence", "Different selection causes genetic divergence to new species.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-evo-22",
              difficulty: "advanced",
              prompt: "Discuss the implications of antibiotic resistance for medicine and public health in Kenya.",
              answer: text([
                "resistance makes common infections harder and more expensive to treat, increases hospital stays and deaths; it is driven by overuse of antibiotics in humans and livestock; solutions include completing antibiotic courses, reducing unnecessary use and developing new drugs",
                "harder/expensive treatment; caused by overuse; solved by stewardship",
              ]),
              finalAnswer: "Resistance complicates treatment and is worsened by antibiotic overuse; stewardship and new drugs are needed",
              steps: [
                ["State the problem", "Infections harder to treat.", "M1"],
                ["State cause and solution", "Overuse drives it; stewardship and new drugs help.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-evo-23",
              difficulty: "advanced",
              prompt: "A population of beetles is mostly green but a few are brown. The habitat becomes brown soil with few green plants. Predict the population after many generations and explain why.",
              answer: text([
                "the population will become mostly brown; brown beetles are better camouflaged, suffer less predation, survive longer and leave more offspring, so the brown allele increases in frequency",
                "mostly brown — camouflage gives brown beetles a survival advantage",
              ]),
              finalAnswer: "Mostly brown — better camouflage means more brown beetles survive and reproduce",
              steps: [
                ["Identify the selective advantage", "Brown beetles camouflaged on brown soil.", "M1"],
                ["Predict outcome", "Brown form increases over generations.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "human-body-systems-and-homeostasis",
          title: "Human body systems and homeostasis",
          summary:
            "Describe the digestive, circulatory, respiratory and excretory systems and the concept of homeostasis.",
          lesson: {
            objectives: [
              "Trace food through the digestive system",
              "Describe the role of enzymes, bile and villi in digestion and absorption",
              "Compare arteries, veins and capillaries and describe circulation",
              "Explain gas exchange, excretion and homeostasis",
            ],
            explanation: [
              "Digestion breaks food into small absorbable molecules. It begins in the mouth where salivary amylase digests starch; peristalsis moves food through the oesophagus to the stomach, where HCl and pepsin digest proteins. In the small intestine, bile (from the liver, stored in the gall bladder) emulsifies fats and pancreatic enzymes complete digestion. The villi lining the small intestine absorb nutrients into the blood; the large intestine absorbs water and forms faeces.",
              "The circulatory system transports materials. The heart pumps blood through arteries (away from the heart, thick-walled, high pressure), capillaries (one cell thick, where exchange occurs) and veins (back to the heart, with valves). Red blood cells carry oxygen bound to haemoglobin; double circulation sends blood to the lungs and to the body.",
              "The respiratory system exchanges gases: air enters the lungs, reaches the alveoli where oxygen diffuses into blood and carbon dioxide diffuses out. Excretion removes metabolic wastes — mainly urea produced in the liver — through the kidneys, which also regulate water and salt balance.",
              "Homeostasis is the maintenance of a stable internal environment (temperature, blood sugar, water balance). Negative feedback mechanisms, such as insulin lowering blood glucose or sweating cooling the body, keep conditions within narrow limits.",
            ],
            keyFacts: [
              { title: "Amylase", statement: "Salivary enzyme digesting starch into maltose." },
              { title: "Bile", statement: "Emulsifies fats; produced by liver, stored in gall bladder." },
              { title: "Villi", statement: "Finger-like folds in the small intestine that absorb nutrients." },
              { title: "Capillaries", statement: "One-cell-thick vessels where exchange occurs." },
              { title: "Alveoli", statement: "Air sacs where oxygen and carbon dioxide are exchanged." },
              { title: "Homeostasis", statement: "Maintenance of stable internal conditions by negative feedback." },
            ],
            workedExample: {
              problem: "Trace the path of a mouthful of food through the digestive system to egestion.",
              steps: [
                "Mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus.",
              ],
              answer: "Mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus",
            },
            commonMistakes: [
              "Thinking bile digests fats — it only emulsifies them for lipase",
              "Confusing digestion (chemical breakdown) with absorption (uptake into blood)",
              "Believing veins carry oxygenated blood everywhere — pulmonary veins carry oxygenated blood from lungs",
            ],
            realLifeLink:
              "Kenyan health workers promote balanced diets and hygiene to prevent digestive diseases like diarrhoea, a leading cause of child illness.",
            diagrams: [digestionPath, transportTable],
          },
          principles: [
            { kind: "definition", title: "Digestion", statement: "Breakdown of food into small absorbable molecules." },
            { kind: "definition", title: "Absorption", statement: "Uptake of digested nutrients into the blood, mainly in villi." },
            { kind: "definition", title: "Homeostasis", statement: "Maintenance of stable internal body conditions." },
            { kind: "property", title: "Double circulation", statement: "Blood passes through lungs then body in two circuits." },
          ],
          questions: [
            q1(
              "bio11a-phy-01",
              "foundation",
              "Digestion of food begins in the:",
              mcq(["Stomach", "Mouth", "Small intestine", "Oesophagus"], 1),
              "Mouth",
              ["Salivary amylase and teeth start digestion in the mouth."],
            ),
            q1(
              "bio11a-phy-02",
              "foundation",
              "The enzyme in saliva that begins starch digestion is:",
              mcq(["Pepsin", "Amylase", "Lipase", "Trypsin"], 1),
              "Amylase",
              ["Salivary amylase breaks starch into maltose."],
            ),
            q1(
              "bio11a-phy-03",
              "foundation",
              "The stomach produces hydrochloric acid and the enzyme:",
              mcq(["Amylase", "Pepsin", "Bile", "Insulin"], 1),
              "Pepsin",
              ["Pepsin digests proteins; HCl creates the acidic environment it needs."],
            ),
            q1(
              "bio11a-phy-04",
              "foundation",
              "Bile, which helps digest fats, is produced by the:",
              mcq(["Pancreas", "Liver", "Stomach", "Kidney"], 1),
              "Liver",
              ["Bile is made in the liver and stored in the gall bladder."],
            ),
            q1(
              "bio11a-phy-05",
              "foundation",
              "Most absorption of digested food occurs in the:",
              mcq(["Stomach", "Small intestine", "Large intestine", "Oesophagus"], 1),
              "Small intestine",
              ["Villi in the small intestine absorb nutrients into the blood."],
            ),
            q1(
              "bio11a-phy-06",
              "foundation",
              "The organ that pumps blood around the body is the:",
              mcq(["Lung", "Heart", "Liver", "Kidney"], 1),
              "Heart",
              ["The heart is a muscular pump driving circulation."],
            ),
            q1(
              "bio11a-phy-07",
              "foundation",
              "Oxygen is transported in the blood mainly by:",
              mcq(["Plasma alone", "Haemoglobin in red blood cells", "White blood cells", "Platelets"], 1),
              "Haemoglobin in red blood cells",
              ["Haemoglobin in red blood cells binds and carries oxygen."],
            ),
            q1(
              "bio11a-phy-08",
              "foundation",
              "The site of gas exchange between air and blood is the:",
              mcq(["Bronchi", "Trachea", "Alveoli", "Diaphragm"], 2),
              "Alveoli",
              ["Alveoli are thin-walled air sacs where gases diffuse."],
            ),
            q1(
              "bio11a-phy-09",
              "foundation",
              "The organs that filter blood and remove urea are the:",
              mcq(["Lungs", "Kidneys", "Liver only", "Spleen"], 1),
              "Kidneys",
              ["Kidneys filter blood, removing urea and regulating water/salt."],
            ),
            bq({
              key: "bio11a-phy-10",
              difficulty: "standard",
              prompt: "Trace the path of food through the human digestive system from mouth to anus.",
              answer: text([
                "mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus",
                "mouth, oesophagus, stomach, small intestine, large intestine, anus",
              ]),
              finalAnswer: "Mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus",
              steps: [
                ["List organs in order", "Mouth to small intestine.", "M1"],
                ["Complete the path", "Large intestine, rectum, anus.", "A1"],
              ],
            }),
            q1(
              "bio11a-phy-11",
              "standard",
              "The function of bile in digestion is to:",
              mcq(
                ["Digest proteins",
                  "Emulsify fats into smaller droplets",
                  "Absorb water",
                  "Kill bacteria only"],
                1,
              ),
              "Emulsify fats into smaller droplets",
              ["Bile breaks fat globules into droplets so lipase can digest them."],
            ),
            bq({
              key: "bio11a-phy-12",
              difficulty: "standard",
              prompt: "Explain the role of villi in the small intestine.",
              answer: text([
                "villi are finger-like folds that greatly increase surface area for absorption; they contain blood and lacteal vessels that take up digested nutrients",
                "increase surface area for absorption of nutrients",
              ]),
              finalAnswer: "Villi increase surface area so digested nutrients are absorbed efficiently into blood and lymph vessels",
              steps: [
                ["Describe structure", "Finger-like folds increasing surface area.", "M1"],
                ["State function", "Absorb nutrients into vessels.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-13",
              difficulty: "standard",
              prompt: "Compare arteries and veins in terms of wall thickness, direction of blood flow and valves.",
              answer: text([
                "arteries have thick muscular walls, carry blood away from the heart and have no valves; veins have thin walls, carry blood to the heart and have valves",
                "arteries thick/no valves/away from heart; veins thin/valves/to heart",
              ]),
              finalAnswer: "Arteries: thick walls, away from heart, no valves. Veins: thin walls, to heart, have valves",
              steps: [
                ["Describe arteries", "Thick walls, away from heart, no valves.", "M1"],
                ["Describe veins", "Thin walls, to heart, valves present.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-14",
              difficulty: "standard",
              prompt: "Explain what is meant by double circulation.",
              answer: text([
                "blood passes through two circuits: pulmonary circulation (heart → lungs → heart) for gas exchange and systemic circulation (heart → body → heart) for supplying tissues",
                "pulmonary circuit to lungs then systemic circuit to body",
              ]),
              finalAnswer: "Blood travels through the pulmonary circuit (heart–lungs–heart) and the systemic circuit (heart–body–heart)",
              steps: [
                ["Name the circuits", "Pulmonary and systemic.", "M1"],
                ["Describe the path", "Heart→lungs→heart→body→heart.", "A1"],
              ],
            }),
            q1(
              "bio11a-phy-15",
              "standard",
              "During breathing, the diaphragm:",
              mcq(
                ["Always stays still",
                  "Flattens to increase chest volume on inhalation and relaxes on exhalation",
                  "Only moves during sleep",
                  "Blocks the trachea"],
                1,
              ),
              "Flattens to increase chest volume on inhalation and relaxes on exhalation",
              ["Diaphragm contraction expands the chest, lowering pressure so air is drawn in."],
            ),
            bq({
              key: "bio11a-phy-16",
              difficulty: "standard",
              prompt: "Explain gas exchange at the alveoli.",
              answer: text([
                "alveoli have thin walls and are surrounded by capillaries; oxygen diffuses from air into blood and carbon dioxide diffuses from blood into air down their concentration gradients",
                "O2 diffuses into blood, CO2 diffuses out at alveoli",
              ]),
              finalAnswer: "Oxygen diffuses into blood and carbon dioxide diffuses out across the thin alveolar walls",
              steps: [
                ["Describe structure", "Thin walls next to capillaries.", "M1"],
                ["Describe exchange", "O2 in, CO2 out by diffusion.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-17",
              difficulty: "standard",
              prompt: "Distinguish between egestion and excretion, giving an example of each.",
              answer: text([
                "egestion is removal of undigested food waste (faeces) through the anus; excretion is removal of metabolic wastes such as urea, carbon dioxide and water by kidneys, lungs and skin",
                "egestion = undigested food out; excretion = metabolic wastes removed",
              ]),
              finalAnswer: "Egestion removes undigested food; excretion removes metabolic wastes like urea and CO2",
              steps: [
                ["Define egestion", "Undigested food/faeces removed.", "M1"],
                ["Define excretion", "Metabolic wastes removed by organs.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-18",
              difficulty: "standard",
              prompt: "Define homeostasis and give one example in the human body.",
              answer: text([
                "homeostasis is maintaining stable internal conditions despite external changes; e.g. insulin lowers blood glucose after a meal, or sweating cools the body when hot",
                "stable internal conditions; e.g. insulin controls blood sugar or sweating cools",
              ]),
              finalAnswer: "Homeostasis keeps internal conditions stable; e.g. insulin regulates blood glucose or sweating cools the body",
              steps: [
                ["Define homeostasis", "Stable internal environment.", "M1"],
                ["Give an example", "Blood glucose control or temperature control.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-19",
              difficulty: "advanced",
              prompt: "Describe the chemical digestion of starch from mouth to small intestine.",
              answer: text([
                "salivary amylase in the mouth breaks starch into maltose; pancreatic amylase continues in the small intestine; maltase then breaks maltose into glucose for absorption",
                "amylase → maltose → maltase → glucose",
              ]),
              finalAnswer: "Amylase breaks starch into maltose; maltase then produces glucose for absorption",
              steps: [
                ["Name first enzyme and product", "Salivary amylase → maltose.", "M1"],
                ["Complete digestion", "Pancreatic amylase then maltase → glucose.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-20",
              difficulty: "advanced",
              prompt: "Explain why the human heart is divided into two sides and has four chambers.",
              answer: text([
                "the right side pumps deoxygenated blood to the lungs and the left side pumps oxygenated blood to the body; four chambers (two atria, two ventricles) keep oxygenated and deoxygenated blood separate and prevent mixing",
                "separates oxygenated/deoxygenated blood; atria receive, ventricles pump",
              ]),
              finalAnswer: "Two sides keep oxygenated and deoxygenated blood separate; four chambers receive and pump blood efficiently",
              steps: [
                ["Explain separation", "Right→lungs, left→body; no mixing.", "M1"],
                ["Explain chambers", "Atria receive blood; ventricles pump it out.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-21",
              difficulty: "advanced",
              prompt: "Explain how negative feedback regulates blood glucose after a meal.",
              answer: text([
                "eating raises blood glucose; the pancreas releases insulin; insulin makes cells take up glucose and the liver store it as glycogen; blood glucose falls back to normal — a negative feedback loop",
                "insulin lowers high blood glucose back to normal",
              ]),
              finalAnswer: "Insulin is released to lower raised blood glucose, returning it to the normal set point",
              steps: [
                ["Describe the stimulus", "Blood glucose rises after eating.", "M1"],
                ["Describe the response", "Insulin lowers glucose back to normal.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-22",
              difficulty: "advanced",
              prompt: "Explain the role of the kidneys in osmoregulation.",
              answer: text([
                "kidneys filter blood and adjust the amount of water and salts reabsorbed or excreted in urine, keeping blood water content and salt concentration within narrow limits",
                "kidneys control water and salt balance in blood via urine",
              ]),
              finalAnswer: "Kidneys regulate water and salt balance by controlling what is reabsorbed or excreted in urine",
              steps: [
                ["State the process", "Filtration and selective reabsorption.", "M1"],
                ["State the outcome", "Stable blood water and salt levels.", "A1"],
              ],
            }),
            bq({
              key: "bio11a-phy-23",
              difficulty: "advanced",
              prompt: "Explain how type 1 diabetes affects the body's glucose regulation.",
              answer: text([
                "in type 1 diabetes the pancreas produces little or no insulin, so blood glucose stays high after meals; glucose cannot enter cells properly and is excreted in urine, causing thirst, weight loss and damage to organs over time",
                "no insulin → high blood glucose → cells starved, glucose lost in urine",
              ]),
              finalAnswer: "Without insulin, blood glucose stays high and cannot enter cells, leading to high blood sugar and its complications",
              steps: [
                ["State the defect", "Pancreas produces little/no insulin.", "M1"],
                ["Explain consequences", "Glucose stays in blood; cells lack energy; complications follow.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
