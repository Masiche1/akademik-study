import { bq, flow, makeConcept, mcq, num, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 11 Chemistry — expansion strand B.
 * Covers remaining Grade 11 topics not in the seeded strands
 * (content.ts, inorganic.ts) or expand_a.ts:
 *   - The Haber process and the Contact process (sulfuric acid manufacture)
 *   - Polymers: addition and condensation polymerisation
 *   - Rates of reaction and reaction mechanisms
 *   - Named reactions and reaction types (oxidation/reduction, esterification, fermentation)
 *   - pH, indicators, titration and acid–base calculations
 *   - Spectroscopy (emission/absorption, flame tests) and chromatography
 * Question keys are prefixed "chem11b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams (plain-text labels only)                           */
/* ------------------------------------------------------------------ */

const haberFlow = flow(
  "The Haber process",
  [
    ["Nitrogen and hydrogen", "N2 and H2 from air and natural gas are purified."],
    ["Compress", "The gases are compressed to about 200 atmospheres."],
    ["Heat and catalyse", "Passed over an iron catalyst at about 450 degrees Celsius."],
    ["Ammonia", "N2 + 3H2 gives 2NH3, which is liquefied and collected."],
  ],
  {
    caption:
      "High pressure and an iron catalyst give ammonia quickly; moderate temperature keeps the yield reasonable.",
  },
);

const contactFlow = flow(
  "The Contact process for sulfuric acid",
  [
    ["Sulfur burned", "Sulfur is burned in air to form sulfur dioxide, SO2."],
    ["Contact chamber", "SO2 and O2 react over a vanadium(V) oxide catalyst."],
    ["Sulfur trioxide", "2SO2 + O2 gives 2SO3, which is cooled."],
    ["Absorb and dilute", "SO3 is dissolved in concentrated H2SO4, then diluted with water to make H2SO4."],
  ],
  {
    caption:
      "SO3 is never absorbed directly in water — that would make a corrosive mist.",
  },
);

const polymerTable = table(
  ["Polymer", "Monomer", "Type", "Common use"],
  [
    ["Polyethene (PE)", "Ethene", "Addition", "Carrier bags, bottles"],
    ["Polypropene (PP)", "Propene", "Addition", "Ropes, crates, furniture"],
    ["PVC", "Chloroethene", "Addition", "Pipes, cables, flooring"],
    ["PTFE (Teflon)", "Tetrafluoroethene", "Addition", "Non-stick pans"],
    ["Nylon-6,6", "Hexanedioic acid + hexamethylenediamine", "Condensation", "Ropes, fabrics, gear"],
    ["Polyester (Terylene)", "Ethylene glycol + terephthalic acid", "Condensation", "Fabrics, bottles"],
  ],
  "Common polymers and their monomers",
);

const rateTable = table(
  ["Factor", "Effect on rate", "Reason"],
  [
    ["Higher concentration", "Faster", "More particles per volume, more collisions"],
    ["Higher temperature", "Much faster", "More energy and more successful collisions"],
    ["Larger surface area", "Faster", "More particles exposed to collide"],
    ["Presence of catalyst", "Faster", "Lowers activation energy"],
    ["Higher pressure (gases)", "Faster", "Particles are closer together"],
  ],
  "Factors that affect the rate of a reaction",
);

const indicatorTable = table(
  ["Indicator", "Acid colour", "Base colour", "Range (pH)"],
  [
    ["Litmus", "Red", "Blue", "4.5–8.3"],
    ["Methyl orange", "Red", "Yellow", "3.1–4.4"],
    ["Phenolphthalein", "Colourless", "Pink", "8.3–10.0"],
  ],
  "Common acid–base indicators",
);

const chromatographyTable = table(
  ["Method", "Stationary phase", "Mobile phase", "Typical use"],
  [
    ["Paper chromatography", "Filter paper", "Solvent (e.g. ethanol-water)", "Separating plant pigments, amino acids"],
    ["Thin-layer chromatography (TLC)", "Silica or alumina plate", "Solvent", "Checking purity, identifying drugs"],
    ["Column chromatography", "Powder in a column", "Solvent", "Separating large mixtures"],
  ],
  "Common chromatography methods",
);

const reactionTypesTable = table(
  ["Reaction type", "Pattern", "Example"],
  [
    ["Combination", "A + B gives AB", "2H2 + O2 gives 2H2O"],
    ["Decomposition", "AB gives A + B", "CaCO3 gives CaO + CO2"],
    ["Displacement", "A + BC gives AC + B", "Zn + CuSO4 gives ZnSO4 + Cu"],
    ["Double displacement", "AB + CD gives AD + CB", "AgNO3 + NaCl gives AgCl + NaNO3"],
    ["Esterification", "Acid + alcohol gives ester + water", "CH3COOH + C2H5OH gives ester"],
    ["Fermentation", "Glucose gives ethanol + CO2", "C6H12O6 gives 2C2H5OH + 2CO2"],
  ],
  "Common types of chemical reactions",
);

/* ================================================================== */
/* Strand: Industrial and Analytical Chemistry                         */
/* ================================================================== */

export const chemistry11ExpandB: StrandSeed = {
  slug: "industrial-and-analytical-chemistry",
  title: "Industrial and Analytical Chemistry",
  subStrands: [
    /* ---------------------------------------------------------------- */
    {
      slug: "industrial-processes",
      title: "Industrial Chemical Processes",
      description:
        "Describe the Haber process for ammonia and the Contact process for sulfuric acid, and explain how polymers are made and used.",
      concepts: [
        /* =========================================================== */
        makeConcept({
          slug: "haber-and-contact-processes",
          title: "The Haber process and the Contact process",
          summary:
            "Explain the conditions, catalysts and equations of ammonia manufacture and sulfuric acid production.",
          lesson: {
            objectives: [
              "Describe the raw materials, conditions and equation of the Haber process",
              "Explain why the chosen conditions are a compromise between rate and yield",
              "Describe the stages of the Contact process and the manufacture of sulfuric acid",
              "State uses of ammonia and sulfuric acid",
            ],
            explanation: [
              "The Haber process manufactures ammonia from nitrogen and hydrogen: $N_2 + 3H_2 \\rightleftharpoons 2NH_3$. Nitrogen is obtained from air and hydrogen from natural gas (methane). The reaction is exothermic and proceeds with a decrease in gas moles (4 to 2).",
              "The conditions are a compromise. High pressure (about 200 atmospheres) shifts the equilibrium towards ammonia and speeds the reaction. A moderate temperature (about 450 $^\\circ$C) is used: higher temperatures would give a faster rate but a lower yield because the reaction is exothermic, while lower temperatures give a higher yield but too slow a rate. An iron catalyst speeds the reaction without changing the equilibrium position or yield.",
              "The Contact process makes sulfuric acid. Sulfur is burned to sulfur dioxide, which is oxidised over a vanadium(V) oxide ($V_2O_5$) catalyst: $2SO_2 + O_2 \\rightleftharpoons 2SO_3$. The reaction is exothermic, so a moderate temperature of about 450 $^\\circ$C is used — high enough for a good rate, low enough for a good yield. Pressure of about 1–2 atmospheres is sufficient because the mole change is small (3 to 2).",
              "Sulfur trioxide is not absorbed directly in water — that would produce a corrosive mist. Instead $SO_3$ is dissolved in concentrated sulfuric acid to form oleum, which is then diluted with water to make $H_2SO4$. Sulfuric acid is used in car batteries, fertiliser manufacture (superphosphate), oil refining and the chemical industry. Ammonia is mainly used to make fertilisers such as ammonium nitrate and urea, and also nitric acid and refrigerants.",
            ],
            keyFacts: [
              {
                title: "Haber process",
                statement:
                  "$N_2 + 3H_2 \\rightleftharpoons 2NH_3$; iron catalyst, ~450 $^\\circ$C, ~200 atm.",
              },
              {
                title: "Contact process",
                statement:
                  "$2SO_2 + O_2 \\rightleftharpoons 2SO_3$; $V_2O_5$ catalyst, ~450 $^\\circ$C, ~1–2 atm.",
              },
              {
                title: "Catalysts",
                statement:
                  "Speed up reactions without changing the equilibrium position or yield.",
              },
              {
                title: "SO3 absorption",
                statement:
                  "SO3 is dissolved in concentrated H2SO4 (oleum), then diluted with water.",
              },
            ],
            workedExample: {
              problem:
                "Explain why the Haber process uses about 200 atmospheres of pressure and about 450 $^\\circ$C rather than very high or very low temperatures.",
              steps: [
                "High pressure shifts the equilibrium towards ammonia (4 gas moles to 2) and increases the rate.",
                "The reaction is exothermic, so very high temperature lowers the yield even though it speeds the reaction; very low temperature raises the yield but the rate becomes too slow.",
                "450 $^\\circ$C is a compromise giving an acceptable rate and yield.",
              ],
              answer:
                "Conditions are a compromise between a fast rate and a high equilibrium yield",
            },
            commonMistakes: [
              "Thinking a catalyst changes the equilibrium position — it only speeds both directions equally",
              "Assuming higher temperature always gives more product — for exothermic reactions it lowers the equilibrium yield",
              "Forgetting that SO3 cannot be absorbed directly in water",
            ],
            realLifeLink:
              "Kenya imports and produces fertilisers such as CAN (calcium ammonium nitrate) made from ammonia; sulfuric acid is needed to make phosphatic fertilisers used on Kenyan farms.",
            diagrams: [haberFlow, contactFlow],
          },
          principles: [
            {
              kind: "formula",
              title: "Haber equation",
              statement: "$N_2 + 3H_2 \\rightleftharpoons 2NH_3$",
            },
            {
              kind: "formula",
              title: "Contact equation",
              statement: "$2SO_2 + O_2 \\rightleftharpoons 2SO_3$",
            },
            {
              kind: "principle",
              title: "Compromise conditions",
              statement:
                "Industrial conditions balance reaction rate against equilibrium yield.",
            },
            {
              kind: "definition",
              title: "Catalyst",
              statement:
                "Substance that speeds a reaction without being consumed or changing the equilibrium position.",
            },
          ],
          questions: [
            q1(
              "chem11b-haber-01",
              "foundation",
              "The Haber process produces ammonia from:",
              mcq(
                ["N2 and O2", "N2 and H2", "NH3 and H2O", "N2 and CO2"],
                1,
              ),
              "N2 and H2",
              ["Haber uses nitrogen and hydrogen gases.", "Recall the raw materials."],
            ),
            q1(
              "chem11b-haber-02",
              "foundation",
              "The catalyst used in the Haber process is:",
              mcq(["Vanadium(V) oxide", "Platinum", "Iron", "Nickel"], 2),
              "Iron",
              ["An iron catalyst is used at about 450 degrees Celsius.", "Recall the catalyst."],
            ),
            q1(
              "chem11b-haber-03",
              "foundation",
              "The Contact process produces which industrial chemical?",
              mcq(["Ammonia", "Sulfuric acid", "Nitric acid", "Hydrochloric acid"], 1),
              "Sulfuric acid",
              ["SO3 from the Contact process is converted to H2SO4.", "Recall the product."],
            ),
            q1(
              "chem11b-haber-04",
              "foundation",
              "The catalyst used in the Contact process is:",
              mcq(
                ["Iron filings", "Vanadium(V) oxide, V2O5", "Manganese dioxide", "Enzymes"],
                1,
              ),
              "Vanadium(V) oxide, V2O5",
              ["V2O5 catalyses the oxidation of SO2 to SO3.", "Recall the catalyst."],
            ),
            q1(
              "chem11b-haber-05",
              "foundation",
              "The main use of ammonia manufactured by the Haber process is in:",
              mcq(
                ["Fertiliser manufacture", "Glass making", "Soap making", "Fuel refining"],
                0,
              ),
              "Fertiliser manufacture",
              ["Most ammonia is used to make nitrogen fertilisers.", "Recall ammonia uses."],
            ),
            q1(
              "chem11b-haber-06",
              "foundation",
              "Sulfur dioxide for the Contact process is made by burning:",
              mcq(["Carbon", "Sulfur", "Iron", "Silicon"], 1),
              "Sulfur",
              ["Sulfur burns in air to form SO2.", "Recall the feedstock."],
            ),
            q1(
              "chem11b-haber-07",
              "foundation",
              "In the Haber process, high pressure favours ammonia formation because:",
              mcq(
                [
                  "The reaction is exothermic",
                  "There are fewer gas moles on the product side (4 to 2)",
                  "Ammonia is a liquid",
                  "Iron cannot work at low pressure",
                ],
                1,
              ),
              "There are fewer gas moles on the product side (4 to 2)",
              ["Pressure shifts equilibrium towards fewer gas moles.", "Apply Le Chatelier."],
            ),
            q1(
              "chem11b-haber-08",
              "foundation",
              "The overall equation for ammonia manufacture is:",
              mcq(
                [
                  "N2 + O2 gives 2NO",
                  "N2 + 3H2 gives 2NH3",
                  "2NH3 gives N2 + 3H2",
                  "H2 + Cl2 gives 2HCl",
                ],
                1,
              ),
              "N2 + 3H2 gives 2NH3",
              ["Recall the balanced equation."],
            ),
            q1(
              "chem11b-haber-09",
              "foundation",
              "Sulfur trioxide is converted to sulfuric acid by dissolving it in:",
              mcq(
                ["Pure water directly", "Concentrated sulfuric acid, then diluting", "Sodium hydroxide", "Ethanol"],
                1,
              ),
              "Concentrated sulfuric acid, then diluting",
              ["SO3 is absorbed in conc. H2SO4 to form oleum, then diluted.", "Recall the absorption step."],
            ),
            bq({
              key: "chem11b-haber-10",
              difficulty: "standard",
              prompt:
                "Explain why the Haber process uses a moderate temperature of about 450 degrees Celsius rather than a very high temperature.",
              answer: text([
                "higher temperature speeds the reaction but lowers the yield because the reaction is exothermic; 450 degrees is a compromise between rate and yield",
                "exothermic reaction, so high temperature shifts equilibrium backwards and reduces ammonia yield",
              ]),
              finalAnswer:
                "High temperature would speed the reaction but lower the yield since the reaction is exothermic — 450°C balances rate and yield",
              steps: [
                [
                  "Identify temperature effect on rate and on exothermic equilibrium.",
                  "Higher temperature speeds the reaction but shifts an exothermic equilibrium backwards.",
                  "M1",
                ],
                [
                  "Explain the compromise.",
                  "450°C balances a fast rate against an acceptable yield.",
                  "A1",
                ],
              ],
            }),
            q1(
              "chem11b-haber-11",
              "standard",
              "State the effect on ammonia yield of raising the temperature in the Haber process.",
              text([
                "the yield decreases because the reaction is exothermic and equilibrium shifts to the left",
                "yield decreases, equilibrium shifts backward",
              ]),
              "Yield decreases — equilibrium shifts backward for the exothermic reaction",
              ["Apply Le Chatelier to temperature."],
            ),
            q1(
              "chem11b-haber-12",
              "standard",
              "Why does the iron catalyst in the Haber process not increase the final yield of ammonia?",
              text([
                "a catalyst speeds up both forward and reverse reactions equally, so it does not change the equilibrium position or yield",
                "catalysts do not change equilibrium position",
              ]),
              "A catalyst speeds both directions equally, so equilibrium position and yield are unchanged",
              ["Recall catalyst properties."],
            ),
            q1(
              "chem11b-haber-13",
              "standard",
              "State two uses of sulfuric acid produced by the Contact process.",
              text([
                "manufacture of fertilisers and car batteries",
                "oil refining and chemical manufacture",
                "making fertilisers, batteries, detergents",
              ]),
              "Any two: fertiliser manufacture, car batteries, oil refining, chemical industry",
              ["Name one use."],
            ),
            q1(
              "chem11b-haber-14",
              "standard",
              "State two conditions used in the Contact process and give their approximate values.",
              text([
                "temperature about 450 degrees Celsius and pressure about 1 to 2 atmospheres",
                "450°C and 1-2 atm over a V2O5 catalyst",
              ]),
              "About 450°C, 1–2 atm, with a V2O5 catalyst",
              ["State temperature and pressure."],
            ),
            bq({
              key: "chem11b-haber-15",
              difficulty: "standard",
              prompt:
                "Calculate the mass of ammonia produced when 28 g of nitrogen reacts completely in the Haber process. (N=14, H=1)",
              answer: num(34, "g"),
              finalAnswer: "34 g",
              steps: [
                [
                  "28 g N2 = 1 mol N2; equation gives 2 mol NH3 = 34 g.",
                  "Use the 1:2 mole ratio from N2 + 3H2 gives 2NH3.",
                  "M1",
                ],
                ["Mass of NH3 = 34 g.", "Molar mass NH3 = 17 g/mol, 2 mol = 34 g.", "A1"],
              ],
            }),
            q1(
              "chem11b-haber-16",
              "standard",
              "Explain why SO3 is not dissolved directly in water during sulfuric acid manufacture.",
              text([
                "it would form a fine corrosive mist of sulfuric acid that does not dissolve easily; it is first absorbed in concentrated H2SO4",
                "direct absorption produces a mist; use oleum instead",
              ]),
              "Direct absorption forms a corrosive mist, so SO3 is absorbed in concentrated H2SO4 first",
              ["Explain the practical problem and the solution."],
            ),
            q1(
              "chem11b-haber-17",
              "standard",
              "What is oleum and how is it used in making sulfuric acid?",
              text([
                "oleum is a solution of SO3 in concentrated H2SO4; it is diluted with water to produce H2SO4",
                "SO3 dissolved in conc. H2SO4, then diluted with water",
              ]),
              "Oleum is SO3 dissolved in concentrated H2SO4, later diluted with water to give sulfuric acid",
              ["Define oleum and its role."],
            ),
            q1(
              "chem11b-haber-18",
              "advanced",
              "The Contact process uses only about 1–2 atmospheres of pressure. Explain why such a low pressure is sufficient.",
              text([
                "the mole change is small (3 gas moles to 2), so pressure has little effect on yield, and higher pressure would be expensive",
                "small mole change means pressure barely affects equilibrium; low pressure saves cost",
              ]),
              "The mole change is small so pressure has little effect; low pressure keeps costs down",
              ["Compare mole changes and cost."],
            ),
            q1(
              "chem11b-haber-19",
              "standard",
              "State two advantages of using a catalyst in an industrial process like the Haber process.",
              text([
                "it speeds up the reaction so production is faster, and it lowers the temperature needed, saving fuel costs",
                "faster reaction and lower energy costs",
              ]),
              "Faster production rate and lower energy/temperature requirements",
              ["Name one advantage."],
            ),
            bq({
              key: "chem11b-haber-20",
              difficulty: "advanced",
              prompt:
                "In the Contact process, the oxidation of SO2 to SO3 is exothermic. Explain fully why the temperature is kept at about 450 degrees Celsius instead of being raised or lowered significantly.",
              answer: text([
                "raising temperature increases the rate but shifts equilibrium backwards, lowering SO3 yield; lowering temperature raises yield but slows the reaction too much; 450 degrees balances both",
                "compromise between rate and yield for an exothermic reaction",
              ]),
              finalAnswer:
                "It balances a fast rate against a high equilibrium yield — too hot lowers yield, too cold is too slow",
              steps: [
                [
                  "Apply rate vs yield reasoning to an exothermic equilibrium.",
                  "Higher temperature raises rate but lowers yield; lower temperature raises yield but slows rate.",
                  "M1",
                ],
                [
                  "Give both directions of the argument.",
                  "450°C is the compromise that gives acceptable rate and yield.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "chem11b-haber-21",
              difficulty: "advanced",
              prompt:
                "4.0 mol of hydrogen reacts completely with nitrogen in the Haber process. Calculate the moles of ammonia formed.",
              answer: num(2.67, "mol", 0.01),
              finalAnswer: "About 2.67 mol NH3",
              steps: [
                [
                  "N2 + 3H2 gives 2NH3; 4 mol H2 needs ratio 3:2.",
                  "Moles NH3 = 4 x (2/3).",
                  "M1",
                ],
                ["Moles NH3 = 2.67 mol.", "Correct application of the mole ratio.", "A1"],
              ],
            }),
            bq({
              key: "chem11b-haber-22",
              difficulty: "advanced",
              prompt:
                "Compare the conditions used in the Haber and Contact processes, giving reasons for the differences in pressure.",
              answer: text([
                "Haber uses ~200 atm because 4 gas moles become 2, so high pressure greatly increases yield; Contact uses ~1-2 atm because 3 moles become 2, a small change, so high pressure is not worth the cost",
                "Haber needs high pressure (big mole change); Contact needs only low pressure (small mole change)",
              ]),
              finalAnswer:
                "Haber: ~200 atm for a large mole decrease (4→2); Contact: ~1–2 atm since the mole decrease (3→2) is small",
              steps: [
                [
                  "State both pressure conditions.",
                  "Haber ~200 atm; Contact ~1-2 atm.",
                  "M1",
                ],
                [
                  "Link pressure to mole change.",
                  "Haber has a large mole decrease (4→2) so high pressure pays; Contact's is small (3→2).",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "chem11b-haber-23",
              difficulty: "advanced",
              prompt:
                "Ammonia is often called the basis of modern agriculture. Explain this statement and why the Haber process is strategically important for a country like Kenya.",
              answer: text([
                "ammonia is used to make nitrogen fertilisers that greatly increase crop yields; food security depends on fertiliser supply, so ammonia production matters for feeding the population",
                "fertilisers from ammonia boost food production and food security",
              ]),
              finalAnswer:
                "Ammonia makes fertilisers that raise crop yields, so it is vital for food security in Kenya",
              steps: [
                [
                  "Link ammonia to fertilisers to food production.",
                  "Ammonia → nitrogen fertilisers → higher crop yields.",
                  "M1",
                ],
                [
                  "Relate to food security.",
                  "Reliable fertiliser supply supports national food security.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* =========================================================== */
        makeConcept({
          slug: "polymers-and-plastics",
          title: "Polymers and plastics",
          summary:
            "Describe addition and condensation polymerisation and explain the properties and uses of common polymers.",
          lesson: {
            objectives: [
              "Define monomer and polymer",
              "Distinguish addition and condensation polymerisation",
              "Identify common polymers, their monomers and uses",
              "Explain environmental concerns about synthetic polymers",
            ],
            explanation: [
              "A monomer is a small molecule that joins with others to form a polymer — a very large molecule made of many repeated units. Polymers can be natural (cellulose in plants, starch, proteins, rubber) or synthetic (plastics and fibres).",
              "In addition polymerisation, many unsaturated monomers (usually alkenes) join together without producing any other product. For example, ethene molecules join to form polyethene: $nCH_2=CH_2 \\to -(CH_2-CH_2)_n-$. Other examples are polypropene from propene, PVC from chloroethene and PTFE (Teflon) from tetrafluoroethene.",
              "In condensation polymerisation, two different monomers join and a small molecule such as water is produced at each linkage. Nylon-6,6 is made from hexanedioic acid and hexamethylenediamine, and polyester (Terylene/Dacron) from ethylene glycol and terephthalic acid.",
              "Synthetic polymers are useful because they are light, strong, flexible, resistant to water and chemicals, and cheap to mould. However, most are non-biodegradable, so they persist as waste. Kenya has banned plastic carrier bags to reduce pollution; recycling and using biodegradable alternatives are encouraged.",
            ],
            keyFacts: [
              {
                title: "Monomer",
                statement: "Small molecule that repeats to form a polymer.",
              },
              {
                title: "Addition polymerisation",
                statement: "Alkene monomers join with no by-product.",
              },
              {
                title: "Condensation polymerisation",
                statement: "Two monomers join releasing a small molecule such as water.",
              },
              {
                title: "Thermoplastic vs thermoset",
                statement:
                  "Thermoplastics soften on heating and can be remoulded; thermosets are permanently rigid.",
              },
            ],
            workedExample: {
              problem:
                "Chloroethene molecules join to form PVC. State the type of polymerisation and write the repeat unit description.",
              steps: [
                "Chloroethene is an alkene (has a C=C double bond).",
                "Alkenes join by addition polymerisation with no by-product.",
              ],
              answer:
                "Addition polymerisation; repeat unit -CH2-CHCl- (PVC)",
            },
            commonMistakes: [
              "Confusing addition and condensation polymerisation",
              "Thinking all polymers are plastics — many are natural",
              "Ignoring the environmental problem of non-biodegradable plastics",
            ],
            realLifeLink:
              "Kenya's plastic bag ban pushes use of paper, cloth and biodegradable packaging; nylon ropes and polyester fabrics are widely used in Kenyan homes and farms.",
            diagrams: [polymerTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Monomer",
              statement: "Small molecule that joins repeatedly to form a polymer.",
            },
            {
              kind: "definition",
              title: "Polymer",
              statement: "Large molecule made of many repeated monomer units.",
            },
            {
              kind: "principle",
              title: "Addition polymerisation",
              statement: "Unsaturated monomers join without producing a by-product.",
            },
            {
              kind: "principle",
              title: "Condensation polymerisation",
              statement:
                "Two monomers join, releasing a small molecule such as water at each step.",
            },
          ],
          questions: [
            q1(
              "chem11b-poly-01",
              "foundation",
              "A monomer is:",
              mcq(
                [
                  "A very large molecule",
                  "A small molecule that joins to form a polymer",
                  "A type of catalyst",
                  "A solvent used in polymerisation",
                ],
                1,
              ),
              "A small molecule that joins to form a polymer",
              ["Recall the definition of monomer."],
            ),
            q1(
              "chem11b-poly-02",
              "foundation",
              "A polymer is best described as:",
              mcq(
                [
                  "A molecule made of many repeated monomer units",
                  "A simple ionic compound",
                  "A type of metal",
                  "A single atom",
                ],
                0,
              ),
              "A molecule made of many repeated monomer units",
              ["Recall the definition of polymer."],
            ),
            q1(
              "chem11b-poly-03",
              "foundation",
              "In addition polymerisation, the monomers join:",
              mcq(
                [
                  "While producing water",
                  "Without producing any other product",
                  "While producing carbon dioxide",
                  "Only if heated to 1000 degrees Celsius",
                ],
                1,
              ),
              "Without producing any other product",
              ["Addition polymerisation has no by-product.", "Recall the feature."],
            ),
            q1(
              "chem11b-poly-04",
              "foundation",
              "Condensation polymerisation differs from addition polymerisation because it:",
              mcq(
                [
                  "Uses only alkenes",
                  "Produces a small molecule such as water at each linkage",
                  "Never uses catalysts",
                  "Forms only gases",
                ],
                1,
              ),
              "Produces a small molecule such as water at each linkage",
              ["Condensation releases water or similar small molecules.", "Recall the difference."],
            ),
            q1(
              "chem11b-poly-05",
              "foundation",
              "The monomer of polyethene (polyethylene) is:",
              mcq(["Propene", "Ethene", "Chloroethene", "Ethene glycol"], 1),
              "Ethene",
              ["Polyethene is made from ethene monomers.", "Recall the monomer."],
            ),
            q1(
              "chem11b-poly-06",
              "foundation",
              "PVC is made by polymerising:",
              mcq(
                ["Ethene", "Chloroethene (vinyl chloride)", "Propene", "Tetrafluoroethene"],
                1,
              ),
              "Chloroethene (vinyl chloride)",
              ["PVC = poly(chloroethene).", "Recall the monomer."],
            ),
            q1(
              "chem11b-poly-07",
              "foundation",
              "Nylon is an example of a polymer made by:",
              mcq(
                ["Addition polymerisation", "Condensation polymerisation", "Fermentation", "Combustion"],
                1,
              ),
              "Condensation polymerisation",
              ["Nylon-6,6 forms from two monomers releasing water.", "Recall the type."],
            ),
            q1(
              "chem11b-poly-08",
              "foundation",
              "Teflon (PTFE) is known for its use in:",
              mcq(
                ["Non-stick cooking pans", "Window glass", "Fertilisers", "Petrol refining"],
                0,
              ),
              "Non-stick cooking pans",
              ["PTFE's slippery surface makes it non-stick.", "Recall the use."],
            ),
            q1(
              "chem11b-poly-09",
              "foundation",
              "Cellulose and starch are examples of:",
              mcq(
                ["Synthetic polymers", "Natural polymers", "Metals", "Acids"],
                1,
              ),
              "Natural polymers",
              ["They are carbohydrates produced by living organisms.", "Recall natural vs synthetic."],
            ),
            q1(
              "chem11b-poly-10",
              "standard",
              "Write the equation for the formation of polyethene from ethene monomers.",
              text([
                "nCH2=CH2 gives -(CH2-CH2)n-",
                "n ethene molecules join to form polyethene",
              ]),
              "$nCH_2=CH_2 \\to -(CH_2-CH_2)_n-$",
              ["Show monomer to repeat unit."],
            ),
            q1(
              "chem11b-poly-11",
              "standard",
              "State two useful properties of synthetic polymers that make them suitable for packaging.",
              text([
                "they are light, strong and resistant to water and chemicals",
                "light weight, durable, waterproof",
              ]),
              "Light, strong, waterproof and chemically resistant",
              ["Name one property."],
            ),
            q1(
              "chem11b-poly-12",
              "standard",
              "Explain why discarded plastic bags are an environmental problem in Kenya.",
              text([
                "most plastics are non-biodegradable so they persist for hundreds of years, blocking drains, harming animals and polluting soil and water",
                "non-biodegradable, they accumulate and pollute the environment",
              ]),
              "They are non-biodegradable and persist as pollution, harming wildlife and clogging drains",
              ["Explain persistence and harm."],
            ),
            q1(
              "chem11b-poly-13",
              "standard",
              "Distinguish between a natural polymer and a synthetic polymer, giving one example of each.",
              text([
                "natural polymers are made by living organisms, e.g. cellulose or starch; synthetic polymers are made chemically, e.g. polyethene or nylon",
                "cellulose natural, polyethene synthetic",
              ]),
              "Natural: cellulose/starch (from organisms); synthetic: polyethene/nylon (made chemically)",
              ["Define each type with an example."],
            ),
            q1(
              "chem11b-poly-14",
              "standard",
              "A shop sells cling film and carrier bags made of polyethene. Identify the monomer and the type of polymerisation used.",
              text([
                "monomer is ethene; addition polymerisation",
                "ethene, addition polymerisation",
              ]),
              "Ethene monomer via addition polymerisation",
              ["Link polymer name to monomer and type."],
            ),
            q1(
              "chem11b-poly-15",
              "standard",
              "Name the two monomers used to make nylon-6,6.",
              text([
                "hexanedioic acid and hexamethylenediamine",
                "hexanedioic acid + hexamethylenediamine",
              ]),
              "Hexanedioic acid and hexamethylenediamine",
              ["Recall the nylon monomers."],
            ),
            q1(
              "chem11b-poly-16",
              "standard",
              "Explain the difference between a thermoplastic and a thermosetting polymer, using bakelite as an example of the latter.",
              text([
                "thermoplastics soften when heated and can be remoulded repeatedly; thermosets like bakelite set permanently on heating and cannot be remelted",
                "thermoplastics remouldable, thermosets permanently rigid",
              ]),
              "Thermoplastics soften and remould on heating; thermosets (bakelite) set permanently",
              ["Compare behaviour on heating."],
            ),
            q1(
              "chem11b-poly-17",
              "standard",
              "Polyester (Terylene) is made from ethylene glycol and terephthalic acid. What type of polymerisation is this and why?",
              text([
                "condensation polymerisation because two different monomers join and water is released at each linkage",
                "condensation — produces water",
              ]),
              "Condensation polymerisation — two monomers join releasing water",
              ["Identify type and reason."],
            ),
            q1(
              "chem11b-poly-18",
              "standard",
              "PVC pipes and PTFE non-stick coatings are both addition polymers. Match each polymer to its monomer.",
              mcq(
                [
                  "PVC-chloroethene, PTFE-tetrafluoroethene",
                  "PVC-ethene, PTFE-propene",
                  "PVC-propene, PTFE-chloroethene",
                  "PVC-ethyne, PTFE-ethene",
                ],
                0,
              ),
              "PVC-chloroethene, PTFE-tetrafluoroethene",
              ["PVC from chloroethene; PTFE from tetrafluoroethene.", "Recall monomers."],
            ),
            q1(
              "chem11b-poly-19",
              "advanced",
              "Why are polymer fibres like nylon and polyester used to make ropes and fabrics instead of natural fibres in many applications?",
              text([
                "they are strong, durable, resistant to water and chemicals, and can be produced in large quantities cheaply",
                "strong, durable, waterproof and cheap",
              ]),
              "They are strong, durable, water- and chemical-resistant, and cheap to produce",
              ["List useful properties."],
            ),
            bq({
              key: "chem11b-poly-20",
              difficulty: "advanced",
              prompt:
                "Explain at the molecular level why most synthetic polymers do not biodegrade easily.",
              answer: text([
                "their carbon-carbon and carbon-hydrogen bonds are strong and chemically unreactive, and they lack the functional groups that enzymes in living organisms can break down",
                "strong inert bonds with no enzyme-recognisable groups",
              ]),
              finalAnswer:
                "Strong, inert C–C and C–H bonds and no functional groups that enzymes can attack",
              steps: [
                [
                  "Discuss bond strength and enzyme action.",
                  "C–C and C–H bonds are strong and unreactive; enzymes need recognisable functional groups.",
                  "M1",
                ],
                [
                  "Link structure to non-biodegradability.",
                  "Without breakable groups, microbes cannot digest the polymer.",
                  "A1",
                ],
              ],
            }),
            q1(
              "chem11b-poly-21",
              "advanced",
              "Compare addition and condensation polymerisation in terms of: number of monomer types, by-products, and examples.",
              text([
                "addition uses one unsaturated monomer with no by-product, e.g. polyethene; condensation uses two monomers releasing water, e.g. nylon",
                "addition: one monomer, no by-product; condensation: two monomers, water released",
              ]),
              "Addition: one alkene monomer, no by-product (polyethene); condensation: two monomers, water released (nylon)",
              ["Compare the three features."],
            ),
            bq({
              key: "chem11b-poly-22",
              difficulty: "advanced",
              prompt:
                "Kenya banned plastic carrier bags in 2017. Discuss the environmental benefits of this ban and suggest two ways the plastics problem can be reduced.",
              answer: text([
                "benefits: less litter, blocked drains and harm to livestock and marine life; solutions: recycling, use of biodegradable materials, reuse and public education",
                "less pollution; recycle, use biodegradable alternatives",
              ]),
              finalAnswer:
                "Less pollution of drains, soil and wildlife; reduce by recycling and using biodegradable/reusable alternatives",
              steps: [
                [
                  "State an environmental benefit.",
                  "Less litter, blocked drains, harm to animals.",
                  "M1",
                ],
                [
                  "Suggest a mitigation measure.",
                  "Recycling, biodegradable materials, reuse, public education.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "chem11b-poly-23",
              difficulty: "advanced",
              prompt:
                "Explain what happens when a thermoplastic such as polyethene is heated strongly, and why a thermosetting plastic behaves differently.",
              answer: text([
                "thermoplastics have linear chains that slide past each other when heated, so they soften and can be remoulded; thermosets have cross-linked chains that cannot slide, so they char or decompose instead of melting",
                "linear chains soften; cross-linked chains cannot melt",
              ]),
              finalAnswer:
                "Thermoplastic chains slide and it softens; cross-linked thermoset chains cannot slide so it decomposes",
              steps: [
                [
                  "Link chain structure to behaviour.",
                  "Linear thermoplastic chains slide when heated; cross-linked thermoset chains are locked.",
                  "M1",
                ],
                [
                  "Contrast thermoplastic and thermoset.",
                  "Thermoplastic softens/remoulds; thermoset chars or decomposes.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    /* ---------------------------------------------------------------- */
    {
      slug: "reaction-types-and-rates",
      title: "Reaction Types and Rates",
      description:
        "Explain factors affecting reaction rate, collision theory, reaction mechanisms and named reactions such as oxidation, reduction, esterification and fermentation.",
      concepts: [
        /* =========================================================== */
        makeConcept({
          slug: "rates-of-reaction-and-mechanisms",
          title: "Rates of reaction and reaction mechanisms",
          summary:
            "Describe how concentration, temperature, surface area and catalysts affect rate, using collision theory and reaction mechanisms.",
          lesson: {
            objectives: [
              "Define rate of reaction and state its units",
              "Explain collision theory and the factors affecting rate",
              "Describe how catalysts lower activation energy",
              "Describe reaction mechanisms including intermediates and the rate-determining step",
            ],
            explanation: [
              "The rate of reaction is the speed at which reactants are converted to products, measured as the change in concentration (or mass or volume) per unit time. Common units are $mol\\,dm^{-3}\\,s^{-1}$ or $cm^3\\,s^{-1}$ for gases. A fast reaction reaches completion quickly; a slow reaction takes a long time.",
              "Collision theory states that reactions occur when particles collide with sufficient energy (at least the activation energy) and correct orientation. Anything that increases the number of successful collisions per second increases the rate. Higher concentration gives more particles per unit volume, so more collisions. Higher temperature gives particles more kinetic energy, so more collisions exceed the activation energy. Larger surface area exposes more particles to collision. For gases, higher pressure forces particles closer together with the same effect as higher concentration.",
              "A catalyst provides an alternative reaction pathway with a lower activation energy, so more collisions are successful at a given temperature. The catalyst is not consumed and does not change the position of equilibrium — it speeds up both forward and reverse reactions equally.",
              "A reaction mechanism is the step-by-step sequence of elementary reactions by which an overall reaction occurs. Some steps may be fast and some slow; the slowest step determines the overall rate and is called the rate-determining step. Short-lived species formed in one step and consumed in another are called intermediates. Understanding the mechanism explains why rate laws have the forms they do.",
            ],
            keyFacts: [
              {
                title: "Rate",
                statement: "Change in concentration per unit time; units $mol\\,dm^{-3}\\,s^{-1}$.",
              },
              {
                title: "Collision theory",
                statement: "Reactions need collisions with energy >= activation energy and correct orientation.",
              },
              {
                title: "Factors",
                statement: "Concentration, temperature, surface area, pressure and catalysts affect rate.",
              },
              {
                title: "Mechanism",
                statement: "Stepwise path; slowest step sets the rate; intermediates are short-lived.",
              },
            ],
            workedExample: {
              problem:
                "A reaction has rate = 0.040 mol dm-3 s-1 for the first 20 seconds. Calculate the concentration of product formed in that time.",
              steps: [
                "Rate = change in concentration / time.",
                "Concentration = rate x time = 0.040 x 20 = 0.80 mol dm-3.",
              ],
              answer: "0.80 mol dm-3",
            },
            commonMistakes: [
              "Thinking catalysts change the amount of product — they only change the speed",
              "Confusing rate with total amount reacted",
              "Forgetting that temperature has a much larger effect on rate than concentration",
            ],
            realLifeLink:
              "Catalysts in Kenya's brewing and cooking industries (and enzymes in digestion) show catalysis in daily life; pressure cookers exploit the gas-pressure effect on cooking speed.",
            diagrams: [rateTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Rate of reaction",
              statement: "Change in concentration of reactant or product per unit time.",
            },
            {
              kind: "principle",
              title: "Collision theory",
              statement:
                "Only collisions with sufficient energy and correct orientation are successful.",
            },
            {
              kind: "property",
              title: "Catalyst",
              statement: "Lowers activation energy without being consumed.",
            },
            {
              kind: "definition",
              title: "Rate-determining step",
              statement: "The slowest step in a reaction mechanism.",
            },
          ],
          questions: [
            q1(
              "chem11b-rate-01",
              "foundation",
              "The rate of a reaction is defined as:",
              mcq(
                [
                  "The total amount of product formed",
                  "The change in concentration per unit time",
                  "The time taken for completion",
                  "The activation energy",
                ],
                1,
              ),
              "The change in concentration per unit time",
              ["Recall the definition of rate."],
            ),
            q1(
              "chem11b-rate-02",
              "foundation",
              "Collision theory states that a reaction occurs when particles:",
              mcq(
                [
                  "Always collide",
                  "Collide with sufficient energy and correct orientation",
                  "Are heated to 1000 degrees Celsius",
                  "Touch each other",
                ],
                1,
              ),
              "Collide with sufficient energy and correct orientation",
              ["Recall collision theory."],
            ),
            q1(
              "chem11b-rate-03",
              "foundation",
              "Which change would increase the rate of a reaction between solutions?",
              mcq(
                ["Using a more dilute solution", "Using a more concentrated solution", "Cooling the mixture", "Using larger lumps of solid"],
                1,
              ),
              "Using a more concentrated solution",
              ["Higher concentration gives more collisions.", "Recall concentration effect."],
            ),
            q1(
              "chem11b-rate-04",
              "foundation",
              "A catalyst speeds up a reaction by:",
              mcq(
                [
                  "Being consumed in the reaction",
                  "Providing an alternative pathway with lower activation energy",
                  "Raising the temperature",
                  "Increasing the concentration",
                ],
                1,
              ),
              "Providing an alternative pathway with lower activation energy",
              ["Recall catalyst action."],
            ),
            q1(
              "chem11b-rate-05",
              "foundation",
              "Powdered calcium carbonate reacts faster with acid than large lumps because:",
              mcq(
                [
                  "Powder is hotter",
                  "Powder has a larger surface area exposed to the acid",
                  "Powder is more concentrated",
                  "Large lumps are catalysts",
                ],
                1,
              ),
              "Powder has a larger surface area exposed to the acid",
              ["Surface area affects rate.", "Recall the factor."],
            ),
            q1(
              "chem11b-rate-06",
              "foundation",
              "Increasing the temperature of a reaction generally:",
              mcq(
                [
                  "Decreases the rate",
                  "Greatly increases the rate",
                  "Has no effect",
                  "Stops the reaction",
                ],
                1,
              ),
              "Greatly increases the rate",
              ["Higher temperature gives more energetic collisions.", "Recall temperature effect."],
            ),
            q1(
              "chem11b-rate-07",
              "foundation",
              "On a graph of gas volume produced against time for a reaction, the steepest part of the curve is at the:",
              mcq(["End", "Beginning", "Middle only", "Lowest point"], 1),
              "Beginning",
              ["Rate is highest at the start when reactant concentration is greatest.", "Interpret the graph."],
            ),
            q1(
              "chem11b-rate-08",
              "foundation",
              "The usual units of rate of reaction are:",
              mcq(
                ["mol s-1", "mol dm-3 s-1", "g dm-3", "cm3 only"],
                1,
              ),
              "mol dm-3 s-1",
              ["Rate = concentration change per time.", "Recall the units."],
            ),
            q1(
              "chem11b-rate-09",
              "foundation",
              "The activation energy is:",
              mcq(
                [
                  "The energy released by a reaction",
                  "The minimum energy needed for a reaction to start",
                  "The energy of the products",
                  "The energy of a catalyst",
                ],
                1,
              ),
              "The minimum energy needed for a reaction to start",
              ["Recall activation energy."],
            ),
            q1(
              "chem11b-rate-10",
              "standard",
              "Explain why magnesium ribbon reacts slowly with dilute hydrochloric acid but powdered magnesium reacts rapidly with the same acid.",
              text([
                "powder has a much larger surface area, so more magnesium particles are exposed to the acid and collisions occur more often",
                "larger surface area gives more collisions",
              ]),
              "Powder has a larger surface area, so more collisions per second occur",
              ["Apply surface area reasoning."],
            ),
            q1(
              "chem11b-rate-11",
              "standard",
              "Explain why increasing temperature increases the rate of a reaction more than increasing concentration does.",
              text([
                "higher temperature increases both the number of collisions and the proportion of collisions with energy above the activation energy; concentration only increases the number of collisions",
                "temperature increases collision energy and frequency; concentration only frequency",
              ]),
              "Temperature raises collision frequency AND the fraction exceeding activation energy; concentration only raises frequency",
              ["Compare the two effects on collision theory."],
            ),
            q1(
              "chem11b-rate-12",
              "standard",
              "A catalyst lowers the activation energy of a reaction. Explain how this makes the reaction faster.",
              text([
                "with a lower activation energy, a larger proportion of collisions have enough energy to be successful, so the rate increases",
                "more collisions exceed the lower Ea, so rate increases",
              ]),
              "A larger fraction of collisions exceed the lower activation energy, increasing the rate",
              ["Link Ea to successful collisions."],
            ),
            q1(
              "chem11b-rate-13",
              "standard",
              "A reaction has a rate of 0.050 mol dm-3 s-1. Calculate the concentration of product formed in 30 seconds.",
              num(1.5, "mol dm-3"),
              "1.5 mol dm-3",
              ["Concentration = rate x time = 0.050 x 30.", "Use rate = change/time."],
            ),
            q1(
              "chem11b-rate-14",
              "standard",
              "Describe the shape of a graph of product mass against time for a reaction that goes to completion, and explain its shape.",
              text([
                "the curve starts steep and gradually levels off to a horizontal line because the rate is highest at the start when reactant concentration is greatest and decreases as reactants are used up",
                "steep then flat; rate decreases as reactants run out",
              ]),
              "Steep initially then levels off — rate falls as reactant concentration decreases",
              ["Describe and explain the curve."],
            ),
            q1(
              "chem11b-rate-15",
              "standard",
              "State three factors, other than temperature, that affect the rate of a reaction and explain one of them.",
              text([
                "concentration (more particles, more collisions), surface area (more exposed particles), catalyst (lowers activation energy)",
                "concentration, surface area, catalyst — each explained",
              ]),
              "Any three of concentration, surface area, pressure, catalyst — each with correct explanation",
              ["State factor."],
            ),
            q1(
              "chem11b-rate-16",
              "standard",
              "Explain why increasing the pressure of a gas mixture increases the rate of a gaseous reaction.",
              text([
                "higher pressure pushes gas particles closer together, increasing the frequency of collisions and hence the rate",
                "particles closer together, more collisions",
              ]),
              "Higher pressure brings particles closer, increasing collision frequency",
              ["Relate pressure to collision frequency."],
            ),
            q1(
              "chem11b-rate-17",
              "standard",
              "Enzymes in the human body speed up reactions such as digestion. Name the type of substance enzymes are and state one advantage they provide.",
              text([
                "enzymes are biological catalysts; they speed up reactions at body temperature without being consumed",
                "biological catalysts, work at low temperature",
              ]),
              "Biological catalysts that speed reactions at body temperature without being consumed",
              ["Identify catalyst type and advantage."],
            ),
            q1(
              "chem11b-rate-18",
              "advanced",
              "A student wants to investigate how concentration affects the rate of reaction between sodium thiosulfate and hydrochloric acid. State two variables that must be kept constant for a fair test.",
              text([
                "temperature and volume/concentration of the other reactant must be kept constant",
                "temperature and acid concentration",
              ]),
              "Temperature and the volume/concentration of the other reactant",
              ["Identify controlled variables."],
            ),
            q1(
              "chem11b-rate-19",
              "standard",
              "Explain what is meant by a 'successful collision' in collision theory.",
              text([
                "a collision in which the particles have energy at least equal to the activation energy and collide with the correct orientation, so the reaction occurs",
                "collision with enough energy and correct orientation",
              ]),
              "A collision with energy >= activation energy and correct orientation",
              ["Define successful collision."],
            ),
            q1(
              "chem11b-rate-20",
              "advanced",
              "A reaction mechanism has two steps: a fast step forming an intermediate X, then a slow step consuming X. Explain which step determines the overall rate and why, and name the species X.",
              text([
                "the slow second step is the rate-determining step because it is the bottleneck; X is an intermediate",
                "slow step sets rate; X is an intermediate",
              ]),
              "The slow step is rate-determining; X is an intermediate",
              ["Identify rate-determining step and intermediate."],
            ),
            q1(
              "chem11b-rate-21",
              "advanced",
              "Doubling the concentration of a reactant doubles the rate in some reactions, but doubling the temperature can increase the rate tenfold. Explain this difference.",
              text([
                "doubling concentration only doubles collision frequency; doubling temperature increases both frequency and, much more importantly, the proportion of collisions exceeding the activation energy",
                "temperature affects collision energy distribution, not just frequency",
              ]),
              "Concentration affects frequency only; temperature also raises the fraction of energetic collisions",
              ["Contrast the two factors mechanistically."],
            ),
            q1(
              "chem11b-rate-22",
              "advanced",
              "Explain why a catalyst increases the rate of both the forward and reverse reactions of an equilibrium, and what this means for the equilibrium yield.",
              text([
                "the catalyst lowers activation energy for both directions equally, so both rates increase equally and the equilibrium position and yield are unchanged — only the time to reach equilibrium is shorter",
                "speeds both directions equally; yield unchanged, faster equilibration",
              ]),
              "Both rates increase equally, so equilibrium position is unchanged but equilibrium is reached faster",
              ["Apply catalyst reasoning to equilibrium."],
            ),
            bq({
              key: "chem11b-rate-23",
              difficulty: "advanced",
              prompt:
                "Design a fair test to investigate the effect of surface area on the rate of reaction between marble chips (CaCO3) and hydrochloric acid. Include the measured variable, two controlled variables and how you would compare results.",
              answer: text([
                "measure volume of CO2 produced per unit time; keep acid concentration and temperature constant; compare large chips vs powdered CaCO3 of equal mass",
                "measure gas volume vs time, control concentration and temperature, compare chip sizes",
              ]),
              finalAnswer:
                "Measure CO2 volume vs time; keep concentration and temperature constant; compare equal masses of large vs powdered chips",
              steps: [
                [
                  "State measured variable.",
                  "Volume of CO2 produced per unit time.",
                  "M1",
                ],
                [
                  "State controlled variables and comparison.",
                  "Keep acid concentration and temperature constant; compare equal masses of large chips vs powder.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* =========================================================== */
        makeConcept({
          slug: "named-reactions-and-reaction-types",
          title: "Named reactions and reaction types",
          summary:
            "Identify and describe oxidation, reduction, displacement, esterification, fermentation and addition reactions.",
          lesson: {
            objectives: [
              "Define oxidation and reduction in terms of oxygen, hydrogen and electrons",
              "Describe esterification and fermentation reactions",
              "Explain displacement reactions and the reactivity series",
              "Identify oxidising and reducing agents",
            ],
            explanation: [
              "Oxidation and reduction (redox) can be defined three ways: oxidation is gain of oxygen or loss of hydrogen or loss of electrons; reduction is the opposite — loss of oxygen, gain of hydrogen or gain of electrons. The two always occur together: what is oxidised is reduced and vice versa.",
              "The oxidising agent is the substance that causes oxidation of another (it is itself reduced); the reducing agent causes reduction (it is itself oxidised). For example, in the combustion of magnesium $2Mg + O_2 \\to 2MgO$, magnesium is oxidised and oxygen is the oxidising agent.",
              "Displacement (single displacement) reactions occur when a more reactive element displaces a less reactive one from its compound. The reactivity series orders metals from most to least reactive: K, Na, Ca, Mg, Al, Zn, Fe, Pb, Cu, Ag, Au (hydrogen sits between Pb and Cu). For example, zinc displaces copper from copper sulfate: $Zn + CuSO_4 \\to ZnSO_4 + Cu$.",
              "Esterification is the reaction of a carboxylic acid with an alcohol in the presence of an acid catalyst to form an ester and water: $CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O$. Esters have fruity smells used in flavourings. Fermentation is the breakdown of sugars by yeast enzymes to ethanol and carbon dioxide: $C_6H_{12}O_6 \\to 2C_2H_5OH + 2CO_2$. In organic chemistry, alkenes undergo addition reactions (e.g. with bromine or hydrogen) while alkanes undergo substitution reactions.",
            ],
            keyFacts: [
              {
                title: "Oxidation",
                statement: "Gain of O, loss of H, or loss of electrons.",
              },
              {
                title: "Reduction",
                statement: "Loss of O, gain of H, or gain of electrons.",
              },
              {
                title: "Esterification",
                statement: "Carboxylic acid + alcohol gives ester + water.",
              },
              {
                title: "Fermentation",
                statement: "Glucose gives ethanol + carbon dioxide, catalysed by yeast enzymes.",
              },
            ],
            workedExample: {
              problem:
                "Identify the oxidising agent in the reaction Zn + CuSO4 → ZnSO4 + Cu.",
              steps: [
                "Zn becomes Zn2+ (loses electrons — oxidised).",
                "Cu2+ becomes Cu (gains electrons — reduced).",
                "The substance reduced (CuSO4/Cu2+) is the oxidising agent.",
              ],
              answer: "CuSO4 (copper(II) ions) is the oxidising agent",
            },
            commonMistakes: [
              "Mixing up oxidation and reduction definitions",
              "Thinking the oxidising agent is the substance oxidised — it is the one reduced",
              "Forgetting that displacement only works from a more to a less reactive element",
            ],
            realLifeLink:
              "Fermentation produces the ethanol used in Kenyan brewing and biofuel; esterification makes the fruity flavourings in foods and perfumes.",
            diagrams: [reactionTypesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Oxidation",
              statement: "Gain of oxygen/hydrogen loss/electron loss.",
            },
            {
              kind: "definition",
              title: "Reduction",
              statement: "Loss of oxygen/hydrogen gain/electron gain.",
            },
            {
              kind: "principle",
              title: "Redox pairing",
              statement: "Oxidation and reduction always occur together.",
            },
            {
              kind: "formula",
              title: "Fermentation",
              statement: "$C_6H_{12}O_6 \\to 2C_2H_5OH + 2CO_2$",
            },
          ],
          questions: [
            q1(
              "chem11b-react-01",
              "foundation",
              "Oxidation is defined as the gain of oxygen, loss of hydrogen, or:",
              mcq(
                ["Gain of electrons", "Loss of electrons", "Gain of neutrons", "Loss of protons"],
                1,
              ),
              "Loss of electrons",
              ["Recall the electron definition of oxidation."],
            ),
            q1(
              "chem11b-react-02",
              "foundation",
              "Reduction is the process in which a substance:",
              mcq(
                [
                  "Gains oxygen",
                  "Loses electrons",
                  "Gains electrons",
                  "Loses hydrogen only",
                ],
                2,
              ),
              "Gains electrons",
              ["Recall the electron definition of reduction."],
            ),
            q1(
              "chem11b-react-03",
              "foundation",
              "Complete combustion of a hydrocarbon requires:",
              mcq(
                ["Nitrogen only", "Oxygen", "Hydrogen only", "A catalyst only"],
                1,
              ),
              "Oxygen",
              ["Combustion is rapid reaction with oxygen.", "Recall combustion."],
            ),
            q1(
              "chem11b-react-04",
              "foundation",
              "Esterification is the reaction between:",
              mcq(
                [
                  "Two alcohols",
                  "A carboxylic acid and an alcohol",
                  "An acid and a base only",
                  "Two alkenes",
                ],
                1,
              ),
              "A carboxylic acid and an alcohol",
              ["Acid + alcohol gives ester + water.", "Recall esterification."],
            ),
            q1(
              "chem11b-react-05",
              "foundation",
              "Fermentation of glucose by yeast produces:",
              mcq(
                ["Ethanol and carbon dioxide", "Methanol and oxygen", "Lactic acid only", "Carbon monoxide"],
                0,
              ),
              "Ethanol and carbon dioxide",
              ["Yeast converts glucose to ethanol + CO2.", "Recall fermentation products."],
            ),
            q1(
              "chem11b-react-06",
              "foundation",
              "In a displacement reaction, a more reactive element:",
              mcq(
                [
                  "Is displaced by a less reactive one",
                  "Displaces a less reactive element from its compound",
                  "Does not react at all",
                  "Becomes a catalyst",
                ],
                1,
              ),
              "Displaces a less reactive element from its compound",
              ["Recall displacement direction."],
            ),
            q1(
              "chem11b-react-07",
              "foundation",
              "The reaction of an alkene with bromine water is an example of:",
              mcq(
                ["Substitution", "Addition", "Fermentation", "Neutralisation"],
                1,
              ),
              "Addition",
              ["Alkenes add across the double bond.", "Recall reaction type."],
            ),
            q1(
              "chem11b-react-08",
              "foundation",
              "The oxidising agent in a redox reaction is the substance that:",
              mcq(
                [
                  "Is oxidised",
                  "Is reduced while oxidising another",
                  "Is a catalyst",
                  "Produces hydrogen",
                ],
                1,
              ),
              "Is reduced while oxidising another",
              ["The oxidising agent itself gets reduced.", "Recall agent roles."],
            ),
            q1(
              "chem11b-react-09",
              "foundation",
              "Which of the following is the correct order of reactivity for the metals shown (most to least reactive)?",
              mcq(
                ["Cu, Zn, Mg", "Mg, Zn, Cu", "Zn, Cu, Mg", "Cu, Mg, Zn"],
                1,
              ),
              "Mg, Zn, Cu",
              ["Reactivity series: Mg > Zn > Cu.", "Recall the series."],
            ),
            q1(
              "chem11b-react-10",
              "standard",
              "Define oxidation and reduction in terms of electron transfer.",
              text([
                "oxidation is loss of electrons; reduction is gain of electrons",
                "lose electrons = oxidation, gain electrons = reduction",
              ]),
              "Oxidation = loss of electrons; reduction = gain of electrons",
              ["State both definitions."],
            ),
            q1(
              "chem11b-react-11",
              "standard",
              "Write the equation for esterification of ethanoic acid with ethanol.",
              text([
                "CH3COOH + C2H5OH gives CH3COOC2H5 + H2O",
                "ethanoic acid + ethanol gives ethyl ethanoate + water",
              ]),
              "$CH_3COOH + C_2H_5OH \\to CH_3COOC_2H_5 + H_2O$",
              ["Show acid + alcohol -> ester + water."],
            ),
            q1(
              "chem11b-react-12",
              "standard",
              "Write the word equation for the fermentation of glucose.",
              text([
                "glucose gives ethanol + carbon dioxide",
                "C6H12O6 gives 2C2H5OH + 2CO2",
              ]),
              "Glucose → ethanol + carbon dioxide (yeast enzymes)",
              ["State reactants and products."],
            ),
            q1(
              "chem11b-react-13",
              "standard",
              "In the reaction Mg + O2 → MgO, identify what is oxidised, what is reduced, and the oxidising agent.",
              text([
                "magnesium is oxidised, oxygen is reduced, oxygen is the oxidising agent",
                "Mg oxidised, O2 reduced, O2 is oxidising agent",
              ]),
              "Mg oxidised, O2 reduced; O2 is the oxidising agent",
              ["Apply redox definitions."],
            ),
            q1(
              "chem11b-react-14",
              "standard",
              "Distinguish between complete and incomplete combustion, naming the products of each.",
              text([
                "complete combustion gives carbon dioxide and water; incomplete combustion gives carbon monoxide (and possibly carbon) and water",
                "complete: CO2 + water; incomplete: CO + water",
              ]),
              "Complete: CO2 + H2O; incomplete: CO (and/or C) + H2O",
              ["State products of each type."],
            ),
            q1(
              "chem11b-react-15",
              "advanced",
              "Explain why alkenes undergo addition reactions while alkanes undergo substitution reactions.",
              text([
                "the C=C double bond in alkenes is electron-rich and can accept atoms across it (addition); alkanes have only strong single bonds, so a hydrogen is replaced by another atom (substitution)",
                "double bond allows addition; single bonds require substitution",
              ]),
              "Alkenes' double bond accepts added atoms; alkanes' single bonds undergo substitution",
              ["Relate bonding to reaction type."],
            ),
            q1(
              "chem11b-react-16",
              "standard",
              "Predict and explain the result when zinc metal is placed in copper(II) sulfate solution.",
              text([
                "zinc displaces copper: Zn + CuSO4 gives ZnSO4 + Cu; zinc is more reactive than copper",
                "displacement occurs, copper metal deposited, zinc more reactive",
              ]),
              "$Zn + CuSO_4 \\to ZnSO_4 + Cu$ — zinc is more reactive and displaces copper",
              ["Apply reactivity series."],
            ),
            q1(
              "chem11b-react-17",
              "standard",
              "State two uses of esters in daily life.",
              text([
                "flavourings and fragrances in foods and perfumes; also used in medicines and plastics",
                "food flavourings and perfumes",
              ]),
              "Food flavourings/fragrances and perfumes",
              ["Name one use."],
            ),
            q1(
              "chem11b-react-18",
              "standard",
              "Write the balanced equation for the complete combustion of methane.",
              text([
                "CH4 + 2O2 gives CO2 + 2H2O",
                "CH4 + 2O2 -> CO2 + 2H2O",
              ]),
              "$CH_4 + 2O_2 \\to CO_2 + 2H_2O$",
              ["Balance atoms on both sides."],
            ),
            q1(
              "chem11b-react-19",
              "standard",
              "In the reaction 2Mg + O2 → 2MgO, explain why the reaction is classified as both oxidation and reduction.",
              text([
                "magnesium loses electrons (oxidised) while oxygen gains electrons (reduced); redox reactions always involve both processes",
                "Mg loses electrons, O gains electrons — both occur",
              ]),
              "Mg loses electrons (oxidation) and O gains electrons (reduction) — redox is paired",
              ["Show both processes."],
            ),
            q1(
              "chem11b-react-20",
              "advanced",
              "In the mechanism of a reaction, Step 1 is fast and Step 2 is slow. Explain how the rate law for the overall reaction relates to the mechanism, and what would happen to the rate if Step 1 were made slower.",
              text([
                "the rate law reflects the slow rate-determining step; if step 1 becomes slower than step 2 it becomes rate-determining and lowers the overall rate",
                "rate determined by slowest step; changing step 1 slows rate if it becomes slowest",
              ]),
              "Rate is set by the slowest step; slowing step 1 reduces the rate once it becomes the bottleneck",
              ["Link mechanism to rate law."],
            ),
            bq({
              key: "chem11b-react-21",
              difficulty: "advanced",
              prompt:
                "Chlorine water (Cl2) is added to potassium bromide solution (KBr). Predict the products, explain using reactivity, and identify the oxidising agent.",
              answer: text([
                "Cl2 + 2KBr gives 2KCl + Br2; chlorine is more reactive than bromine and displaces it; chlorine is reduced so Cl2 is the oxidising agent",
                "Cl2 displaces Br2; Cl2 is oxidising agent",
              ]),
              finalAnswer: "$Cl_2 + 2KBr \\to 2KCl + Br_2$; Cl2 is the oxidising agent",
              steps: [
                [
                  "Apply halogen reactivity.",
                  "Cl2 is above Br2 in reactivity, so it displaces bromine: Cl2 + 2KBr gives 2KCl + Br2.",
                  "M1",
                ],
                [
                  "Identify the agent.",
                  "Cl2 is reduced (gains electrons), so it is the oxidising agent.",
                  "A1",
                ],
              ],
            }),
            q1(
              "chem11b-react-22",
              "advanced",
              "Esterification is written as an equilibrium. Explain one way to increase the yield of ester, and why heating alone is not always the best method.",
              text([
                "remove water as it forms (Le Chatelier shifts forward) or use excess reactant; heating speeds the rate but since esterification is reversible it does not change the equilibrium yield much",
                "remove water shifts equilibrium forward; heat affects rate not yield",
              ]),
              "Remove water or use excess reactant to shift equilibrium; heating raises rate but not equilibrium yield",
              ["Apply Le Chatelier and distinguish rate vs yield."],
            ),
            bq({
              key: "chem11b-react-23",
              difficulty: "advanced",
              prompt:
                "A student claims that 'oxidation always means reaction with oxygen'. Evaluate this claim using electron-transfer definitions and give a counter-example.",
              answer: text([
                "the claim is incomplete: oxidation is loss of electrons, which includes gaining oxygen but also occurs without oxygen, e.g. oxidation of Fe2+ to Fe3+ or loss of hydrogen",
                "oxidation = electron loss, not only oxygen gain; e.g. Fe2+ to Fe3+",
              ]),
              finalAnswer:
                "Incorrect as stated — oxidation is electron loss and occurs without oxygen (e.g. Fe2+ → Fe3+)",
              steps: [
                [
                  "Evaluate the claim.",
                  "The claim confuses one definition of oxidation with the broader electron-transfer definition.",
                  "M1",
                ],
                [
                  "Give correct definition and counter-example.",
                  "Oxidation = loss of electrons; e.g. Fe2+ → Fe3+ involves no oxygen.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    /* ---------------------------------------------------------------- */
    {
      slug: "analysis-and-spectroscopy",
      title: "Analysis and Spectroscopy",
      description:
        "Use pH, indicators and titration to analyse acids and bases, and describe emission spectra, flame tests, chromatography and Rf values.",
      concepts: [
        /* =========================================================== */
        makeConcept({
          slug: "acids-bases-and-titration",
          title: "Acids, bases, pH and titration",
          summary:
            "Describe the pH scale and indicators, and explain how titration is used to find unknown concentrations.",
          lesson: {
            objectives: [
              "Describe the pH scale and the properties of acids and bases",
              "Use indicators such as litmus, methyl orange and phenolphthalein",
              "Describe the titration procedure and the difference between endpoint and equivalence point",
              "Calculate moles and concentrations in neutralisation reactions",
            ],
            explanation: [
              "The pH scale runs from 0 to 14. Solutions with pH below 7 are acidic, pH 7 is neutral and above 7 is alkaline (basic). Strong acids such as HCl and H2SO4 ionise completely; weak acids such as ethanoic acid ionise partially. pH can be defined as $-\\log[H^+]$.",
              "Indicators change colour depending on pH. Litmus turns red in acid and blue in alkali. Methyl orange is red in acid and yellow in alkali, changing over pH 3.1–4.4. Phenolphthalein is colourless in acid and pink in alkali, changing over pH 8.3–10.0. The right indicator is chosen to match the pH range of the equivalence point.",
              "Titration determines an unknown concentration accurately. A measured volume of one solution (usually the standard, known concentration) is placed in a conical flask; the other solution is run from a burette until the indicator changes colour — the endpoint. The equivalence point is where moles of acid equal moles of base (for 1:1 reactions); the endpoint should be very close to it.",
              "In calculations, moles = $\\frac{M \\times V}{1000}$ where M is concentration in mol dm-3 and V is volume in cm3. For a neutralisation $HA + BOH \\to salt + water$, moles of acid = moles of base. For diprotic acids like H2SO4, account for two replaceable hydrogens when balancing.",
            ],
            keyFacts: [
              {
                title: "pH scale",
                statement: "0–14; below 7 acid, 7 neutral, above 7 alkali.",
              },
              {
                title: "Indicators",
                statement: "Litmus, methyl orange and phenolphthalein change colour at different pH ranges.",
              },
              {
                title: "Endpoint vs equivalence",
                statement: "Endpoint = indicator colour change; equivalence = equal moles of acid and base.",
              },
              {
                title: "Moles formula",
                statement: "Moles = (concentration in mol dm-3 x volume in cm3) / 1000.",
              },
            ],
            workedExample: {
              problem:
                "25.0 cm3 of 0.100 mol dm-3 NaOH exactly neutralises 20.0 cm3 of HCl. Calculate the concentration of the HCl.",
              steps: [
                "Moles NaOH = (0.100 x 25.0)/1000 = 0.0025 mol.",
                "1:1 neutralisation, so moles HCl = 0.0025 mol.",
                "Concentration HCl = (0.0025 x 1000)/20.0 = 0.125 mol dm-3.",
              ],
              answer: "0.125 mol dm-3",
            },
            commonMistakes: [
              "Confusing endpoint with equivalence point",
              "Forgetting to convert cm3 to dm3 in calculations",
              "Choosing an indicator whose colour change does not match the equivalence point pH",
            ],
            realLifeLink:
              "Titration is used in Kenyan quality-control labs to test acidity of juices, milk and water, and in forensic and pharmaceutical analysis.",
            diagrams: [indicatorTable],
          },
          principles: [
            {
              kind: "definition",
              title: "pH",
              statement: "Scale 0–14 measuring acidity/alkalinity; pH = -log[H+].",
            },
            {
              kind: "definition",
              title: "Endpoint",
              statement: "Point where the indicator changes colour during titration.",
            },
            {
              kind: "definition",
              title: "Equivalence point",
              statement: "Point where moles of acid equal moles of base.",
            },
            {
              kind: "formula",
              title: "Moles",
              statement: "n = M x V / 1000 (V in cm3).",
            },
          ],
          questions: [
            q1(
              "chem11b-acid-01",
              "foundation",
              "A solution with pH 3 is:",
              mcq(["Neutral", "Acidic", "Alkaline", "A salt"], 1),
              "Acidic",
              ["pH below 7 is acidic.", "Recall the pH scale."],
            ),
            q1(
              "chem11b-acid-02",
              "foundation",
              "A solution with pH 11 is:",
              mcq(["Acidic", "Neutral", "Alkaline", "Concentrated acid"], 2),
              "Alkaline",
              ["pH above 7 is alkaline.", "Recall the pH scale."],
            ),
            q1(
              "chem11b-acid-03",
              "foundation",
              "Pure water at 25 degrees Celsius has a pH of:",
              mcq(["0", "7", "14", "1"], 1),
              "7",
              ["Pure water is neutral at pH 7.", "Recall neutrality."],
            ),
            q1(
              "chem11b-acid-04",
              "foundation",
              "Litmus paper turns which colour in an acidic solution?",
              mcq(["Blue", "Red", "Green", "Colourless"], 1),
              "Red",
              ["Acid turns litmus red.", "Recall litmus."],
            ),
            q1(
              "chem11b-acid-05",
              "foundation",
              "Phenolphthalein in an alkaline solution appears:",
              mcq(["Colourless", "Red", "Pink", "Blue"], 2),
              "Pink",
              ["Phenolphthalein is pink in alkali.", "Recall indicator colours."],
            ),
            q1(
              "chem11b-acid-06",
              "foundation",
              "Methyl orange is red in acid and which colour in alkali?",
              mcq(["Blue", "Green", "Yellow", "Pink"], 2),
              "Yellow",
              ["Methyl orange turns yellow in alkali.", "Recall indicator colours."],
            ),
            q1(
              "chem11b-acid-07",
              "foundation",
              "Which of the following is a strong acid?",
              mcq(["Ethanoic acid", "Hydrochloric acid", "Citric acid", "Carbonic acid"], 1),
              "Hydrochloric acid",
              ["HCl ionises completely — a strong acid.", "Recall strong vs weak."],
            ),
            q1(
              "chem11b-acid-08",
              "foundation",
              "During a titration, the solution of unknown concentration is placed in the:",
              mcq(
                ["Burette", "Conical flask", "Beaker only", "Test tube"],
                1,
              ),
              "Conical flask",
              ["The flask holds the pipetted solution; the burette delivers the titrant.", "Recall apparatus."],
            ),
            q1(
              "chem11b-acid-09",
              "foundation",
              "The solution whose concentration is known in a titration is called the:",
              mcq(["Unknown", "Standard solution", "Indicator", "Solute only"], 1),
              "Standard solution",
              ["The standard has a known concentration.", "Recall titration terms."],
            ),
            q1(
              "chem11b-acid-10",
              "standard",
              "Define pH and state the approximate pH of a neutral solution.",
              text([
                "pH is a measure of hydrogen ion concentration, -log[H+]; neutral solutions have pH 7",
                "measure of acidity; pH 7 neutral",
              ]),
              "pH = -log[H+], a measure of acidity; neutral = pH 7",
              ["Give definition and neutral value."],
            ),
            q1(
              "chem11b-acid-11",
              "standard",
              "Distinguish between a strong acid and a weak acid.",
              text([
                "strong acids ionise completely in water, weak acids ionise only partially",
                "strong = complete ionisation, weak = partial",
              ]),
              "Strong acids ionise completely; weak acids ionise partially",
              ["State the difference in ionisation."],
            ),
            q1(
              "chem11b-acid-12",
              "standard",
              "Outline the steps of a titration to find an unknown acid concentration.",
              text([
                "pipette a known volume of alkali into a conical flask with indicator, fill the burette with standard acid, titrate until colour change, record volume, repeat, calculate",
                "pipette alkali, titrate with acid from burette until endpoint, record and calculate",
              ]),
              "Pipette known volume into flask with indicator, titrate from burette to endpoint, record and calculate",
              ["Sequence the procedure."],
            ),
            q1(
              "chem11b-acid-13",
              "standard",
              "Distinguish between the endpoint and the equivalence point of a titration.",
              text([
                "endpoint is when the indicator changes colour; equivalence point is when moles of acid equal moles of base",
                "endpoint = colour change; equivalence = equal moles",
              ]),
              "Endpoint = indicator colour change; equivalence point = equal moles of acid and base",
              ["Define both terms."],
            ),
            q1(
              "chem11b-acid-14",
              "standard",
              "Calculate the moles of NaOH in 25.0 cm3 of 0.200 mol dm-3 solution.",
              num(0.005, "mol"),
              "0.005 mol",
              ["Moles = (0.200 x 25.0)/1000 = 0.005.", "Use n = MV/1000."],
            ),
            bq({
              key: "chem11b-acid-15",
              difficulty: "standard",
              prompt:
                "25.0 cm3 of 0.100 mol dm-3 NaOH neutralises 20.0 cm3 of HCl. Calculate the concentration of the HCl.",
              answer: num(0.125, "mol dm-3"),
              finalAnswer: "0.125 mol dm-3",
              steps: [
                [
                  "Moles NaOH = 0.0025 = moles HCl; concentration = 0.0025 x 1000/20.0 = 0.125.",
                  "Use n = MV/1000 and 1:1 stoichiometry.",
                  "M1",
                ],
                ["Concentration of HCl = 0.125 mol dm-3.", "Correct substitution and units.", "A1"],
              ],
            }),
            q1(
              "chem11b-acid-16",
              "advanced",
              "Why is phenolphthalein a suitable indicator for titrating a strong acid with a strong base?",
              text([
                "its colour change occurs over pH 8.3-10, close to the equivalence point near pH 7 for strong acid-strong base titrations",
                "its range matches the steep pH change near equivalence",
              ]),
              "Its colour-change range is near the equivalence point of strong acid-strong base titrations",
              ["Match indicator range to equivalence pH."],
            ),
            q1(
              "chem11b-acid-17",
              "standard",
              "Write the balanced equation for the neutralisation of hydrochloric acid by sodium hydroxide.",
              text([
                "HCl + NaOH gives NaCl + H2O",
                "HCl + NaOH -> NaCl + H2O",
              ]),
              "$HCl + NaOH \\to NaCl + H_2O$",
              ["Balance the equation."],
            ),
            q1(
              "chem11b-acid-18",
              "standard",
              "A solution has pH 2 and another has pH 5. Which is more acidic and why?",
              text([
                "pH 2 is more acidic because lower pH means higher hydrogen ion concentration",
                "pH 2, lower pH = more H+ ions",
              ]),
              "pH 2 — lower pH means higher H+ concentration",
              ["Relate pH to acidity."],
            ),
            q1(
              "chem11b-acid-19",
              "standard",
              "Explain why the burette reading is taken at eye level with the bottom of the meniscus.",
              text([
                "to avoid parallax error — reading from above or below gives an incorrect volume",
                "prevents parallax error",
              ]),
              "To avoid parallax error in reading the volume",
              ["Identify the measurement error prevented."],
            ),
            bq({
              key: "chem11b-acid-20",
              difficulty: "advanced",
              prompt:
                "25.0 cm3 of 0.200 mol dm-3 NaOH is exactly neutralised by sulfuric acid of concentration 0.100 mol dm-3. Calculate the volume of acid required, given that H2SO4 provides two replaceable hydrogens.",
              answer: num(25, "cm3"),
              finalAnswer: "25 cm3",
              steps: [
                [
                  "Moles NaOH = (0.200 x 25.0)/1000 = 0.005 mol = moles of H+ needed.",
                  "H2SO4 is diprotic: moles H2SO4 = 0.005/2 = 0.0025 mol.",
                  "M1",
                ],
                [
                  "Volume = (0.0025 x 1000)/0.100 = 25 cm3.",
                  "Convert moles to volume using concentration.",
                  "A1",
                ],
              ],
            }),
            q1(
              "chem11b-acid-21",
              "advanced",
              "Sketch/describe the pH curve for titrating a strong acid with a strong base: state the pH at start, near equivalence and at end.",
              text([
                "starts low (pH ~1-2), rises steeply near pH 7 at equivalence, then levels high (pH ~12-13)",
                "low pH rising steeply through 7 at equivalence to high pH",
              ]),
              "Low pH (~1), steep rise through pH 7 at equivalence, high pH (~13) at end",
              ["Describe the three regions."],
            ),
            bq({
              key: "chem11b-acid-22",
              difficulty: "advanced",
              prompt:
                "Calculate the pH of a 0.0100 mol dm-3 solution of hydrochloric acid, assuming complete ionisation.",
              answer: num(2, ""),
              finalAnswer: "pH = 2",
              steps: [
                [
                  "[H+] = 0.0100 mol dm-3; pH = -log(0.0100) = 2.",
                  "HCl ionises completely so [H+] equals the acid concentration.",
                  "M1",
                ],
                ["pH = 2.", "Correct application of pH = -log[H+].", "A1"],
              ],
            }),
            q1(
              "chem11b-acid-23",
              "advanced",
              "Explain why titrating a weak acid with a strong base gives a less sharp pH change near the equivalence point than titrating a strong acid, and what this means for indicator choice.",
              text([
                "weak acids buffer the solution so pH changes gradually near equivalence; a wider-range indicator or careful choice is needed since the endpoint is less sharp",
                "buffering gives gradual pH change; indicator choice is critical",
              ]),
              "Weak acid buffers give a gradual pH change near equivalence, making the endpoint less sharp",
              ["Explain buffering effect on titration curve."],
            ),
          ],
        }),
        /* =========================================================== */
        makeConcept({
          slug: "spectroscopy-and-chromatography",
          title: "Spectroscopy and chromatography",
          summary:
            "Describe atomic emission and absorption spectra, flame tests, and how chromatography and Rf values are used to identify substances.",
          lesson: {
            objectives: [
              "Describe emission and absorption spectra of elements",
              "Relate flame test colours to specific elements",
              "Describe how chromatography separates mixtures",
              "Calculate and interpret Rf values",
            ],
            explanation: [
              "When atoms absorb energy (e.g. in a flame or electric discharge), their electrons move to higher energy levels. When the electrons fall back, they emit light of specific wavelengths, producing an emission spectrum — a series of coloured lines unique to each element. Conversely, when white light passes through a cool gas, the same wavelengths are absorbed, producing an absorption spectrum of dark lines.",
              "Each element has a unique line spectrum, so spectroscopy can identify elements in unknown substances. Flame tests use this: sodium gives a persistent yellow flame, potassium a lilac (purple) flame, calcium a brick-red (orange-red) flame, copper(II) a blue-green flame and barium a green flame. These colours come from the elements' characteristic emission lines.",
              "Chromatography separates the components of a mixture by their different rates of movement between a stationary phase and a mobile phase. In paper chromatography the stationary phase is filter paper and the mobile phase is a solvent that rises by capillary action. In thin-layer chromatography (TLC), the stationary phase is a silica or alumina-coated plate. Different substances travel different distances because of differences in solubility and adsorption.",
              "The distance a spot travels relative to the solvent front is the retardation factor: $R_f = \\frac{\\text{distance moved by spot}}{\\text{distance moved by solvent front}}$. Rf values are constant for a given substance under fixed conditions (same solvent, temperature, stationary phase), so an unknown can be identified by comparing its Rf with known standards. Two spots at different heights indicate a mixture.",
            ],
            keyFacts: [
              {
                title: "Emission spectrum",
                statement: "Coloured lines emitted when excited electrons fall back — unique to each element.",
              },
              {
                title: "Absorption spectrum",
                statement: "Dark lines where an element absorbs specific wavelengths from white light.",
              },
              {
                title: "Flame tests",
                statement: "Na = yellow, K = lilac, Ca = brick-red, Cu = blue-green.",
              },
              {
                title: "Rf value",
                statement: "Rf = distance of spot / distance of solvent front; constant under fixed conditions.",
              },
            ],
            workedExample: {
              problem:
                "In a chromatography experiment, a spot moved 4.5 cm and the solvent front moved 9.0 cm. Calculate the Rf value.",
              steps: [
                "Rf = distance moved by spot / distance moved by solvent front.",
                "Rf = 4.5 / 9.0 = 0.5.",
              ],
              answer: "Rf = 0.5",
            },
            commonMistakes: [
              "Measuring Rf from the origin rather than using the solvent front distance correctly",
              "Thinking all elements give the same flame colour",
              "Forgetting that Rf values only compare under identical conditions",
            ],
            realLifeLink:
              "Forensic labs in Kenya use chromatography to analyse drugs and blood samples; flame tests identify metal ions in water quality testing.",
            diagrams: [chromatographyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Emission spectrum",
              statement: "Line spectrum emitted by excited atoms; unique to each element.",
            },
            {
              kind: "definition",
              title: "Absorption spectrum",
              statement: "Dark lines where an element absorbs specific wavelengths.",
            },
            {
              kind: "principle",
              title: "Chromatography",
              statement: "Separates mixtures by differential movement between phases.",
            },
            {
              kind: "formula",
              title: "Rf value",
              statement: "$R_f = \\frac{\\text{distance of spot}}{\\text{distance of solvent front}}$",
            },
          ],
          questions: [
            q1(
              "chem11b-spec-01",
              "foundation",
              "An emission spectrum is produced when:",
              mcq(
                [
                  "White light passes through a prism only",
                  "Excited electrons fall back to lower energy levels, emitting light",
                  "A gas absorbs all light",
                  "Atoms are cooled to absolute zero",
                ],
                1,
              ),
              "Excited electrons fall back to lower energy levels, emitting light",
              ["Recall emission spectrum formation."],
            ),
            q1(
              "chem11b-spec-02",
              "foundation",
              "An absorption spectrum consists of:",
              mcq(
                [
                  "Bright coloured lines",
                  "Dark lines where specific wavelengths are absorbed",
                  "A continuous rainbow",
                  "No lines at all",
                ],
                1,
              ),
              "Dark lines where specific wavelengths are absorbed",
              ["Recall absorption spectrum."],
            ),
            q1(
              "chem11b-spec-03",
              "foundation",
              "The flame test colour for sodium is:",
              mcq(["Lilac", "Yellow", "Brick-red", "Blue-green"], 1),
              "Yellow",
              ["Sodium gives a persistent yellow flame.", "Recall flame colours."],
            ),
            q1(
              "chem11b-spec-04",
              "foundation",
              "The flame test colour for potassium is:",
              mcq(["Yellow", "Lilac (purple)", "Green", "Orange"], 1),
              "Lilac (purple)",
              ["Potassium gives a lilac flame.", "Recall flame colours."],
            ),
            q1(
              "chem11b-spec-05",
              "foundation",
              "Calcium compounds give which flame colour?",
              mcq(
                ["Brick-red / orange-red", "Yellow", "Lilac", "Blue-green"],
                0,
              ),
              "Brick-red / orange-red",
              ["Calcium gives a brick-red flame.", "Recall flame colours."],
            ),
            q1(
              "chem11b-spec-06",
              "foundation",
              "Copper(II) salts give which flame colour?",
              mcq(["Yellow", "Red", "Blue-green", "Lilac"], 2),
              "Blue-green",
              ["Copper(II) gives a blue-green flame.", "Recall flame colours."],
            ),
            q1(
              "chem11b-spec-07",
              "foundation",
              "Chromatography separates components of a mixture because they:",
              mcq(
                [
                  "Have different colours only",
                  "Move at different rates between a stationary and a mobile phase",
                  "Have different masses only",
                  "React with the solvent",
                ],
                1,
              ),
              "Move at different rates between a stationary and a mobile phase",
              ["Recall chromatography principle."],
            ),
            q1(
              "chem11b-spec-08",
              "foundation",
              "The Rf value is calculated as:",
              mcq(
                [
                  "Distance of solvent front / distance of spot",
                  "Distance of spot / distance of solvent front",
                  "Mass of spot / mass of solvent",
                  "Time / distance",
                ],
                1,
              ),
              "Distance of spot / distance of solvent front",
              ["Recall the Rf formula."],
            ),
            q1(
              "chem11b-spec-09",
              "foundation",
              "In paper chromatography, the mobile phase is:",
              mcq(
                ["The filter paper", "The solvent that rises up the paper", "The ink only", "The air"],
                1,
              ),
              "The solvent that rises up the paper",
              ["Solvent is the mobile phase; paper is stationary.", "Recall phases."],
            ),
            q1(
              "chem11b-spec-10",
              "standard",
              "Explain why each element produces a unique emission spectrum.",
              text([
                "each element has different energy levels, so its electrons emit photons of specific wavelengths that are unique to that element's electron arrangement",
                "unique energy levels give unique wavelengths",
              ]),
              "Different energy-level spacings emit unique wavelengths for each element",
              ["Link energy levels to unique spectra."],
            ),
            q1(
              "chem11b-spec-11",
              "standard",
              "Explain how a flame test identifies a metal ion.",
              text([
                "the metal ions are excited in the flame and emit light at characteristic wavelengths, giving a coloured flame unique to that element",
                "excited ions emit characteristic coloured light",
              ]),
              "Excited metal ions emit characteristic colours unique to each element",
              ["Describe the mechanism."],
            ),
            q1(
              "chem11b-spec-12",
              "standard",
              "A spot moved 3.0 cm and the solvent front moved 6.0 cm in a chromatography experiment. Calculate the Rf value.",
              num(0.5, ""),
              "Rf = 0.5",
              ["Rf = 3.0/6.0 = 0.5.", "Apply the formula."],
            ),
            q1(
              "chem11b-spec-13",
              "standard",
              "Outline how chromatography can be used to test whether a coloured dye is pure.",
              text([
                "run the dye on chromatography paper; if it produces only one spot, it is pure; multiple spots indicate a mixture",
                "one spot = pure, multiple spots = mixture",
              ]),
              "A single spot indicates purity; multiple spots show a mixture",
              ["Describe the test and interpretation."],
            ),
            q1(
              "chem11b-spec-14",
              "standard",
              "Explain why two different substances can be separated by chromatography even if they have the same colour.",
              text([
                "they have different solubilities and adsorption properties, so they move at different rates up the stationary phase even if they look identical",
                "different solubility/adsorption gives different movement",
              ]),
              "Different solubility and adsorption make them travel at different rates",
              ["Relate separation to physical properties."],
            ),
            q1(
              "chem11b-spec-15",
              "standard",
              "State two factors that affect the Rf value of a substance in chromatography.",
              text([
                "the type of solvent (mobile phase) and temperature; also the stationary phase material",
                "solvent type and temperature",
              ]),
              "Solvent type and temperature (also stationary phase)",
              ["Name the conditions affecting Rf."],
            ),
            q1(
              "chem11b-spec-16",
              "standard",
              "A flame burns yellow. Which ion is most likely present and which ions can be ruled out?",
              mcq(
                [
                  "Sodium present; potassium and calcium ruled out",
                  "Potassium present; sodium ruled out",
                  "Calcium present; sodium ruled out",
                  "Copper present; all others ruled out",
                ],
                0,
              ),
              "Sodium present; potassium and calcium ruled out",
              ["Yellow flame indicates sodium.", "Apply flame colours."],
            ),
            q1(
              "chem11b-spec-17",
              "advanced",
              "Compare the information given by an emission spectrum and an absorption spectrum of the same element.",
              text([
                "both show the same set of wavelengths — emission as bright lines, absorption as dark lines in the continuous spectrum — revealing the same energy-level transitions",
                "same wavelengths: bright lines vs dark lines",
              ]),
              "Same characteristic wavelengths appear as bright lines (emission) or dark lines (absorption)",
              ["Compare the two spectra."],
            ),
            q1(
              "chem11b-spec-18",
              "standard",
              "Name the stationary phase in thin-layer chromatography (TLC).",
              mcq(
                ["Filter paper", "Silica or alumina-coated plate", "The solvent", "Glass beads"],
                1,
              ),
              "Silica or alumina-coated plate",
              ["TLC uses a coated plate as stationary phase.", "Recall TLC."],
            ),
            q1(
              "chem11b-spec-19",
              "standard",
              "In chromatography, the solvent front is:",
              mcq(
                [
                  "The highest point the solvent reaches",
                  "The first spot applied",
                  "The bottom of the paper",
                  "The origin line",
                ],
                0,
              ),
              "The highest point the solvent reaches",
              ["Solvent front = furthest solvent travel.", "Recall terms."],
            ),
            q1(
              "chem11b-spec-20",
              "advanced",
              "Explain how spectroscopy can identify an unknown element in a compound even when the compound is not pure.",
              text([
                "each element emits/absorbs at unique wavelengths, so the spectrum shows lines characteristic of the elements present regardless of other components",
                "unique spectral lines identify elements even in mixtures",
              ]),
              "Each element's unique spectral lines appear even in a mixture, identifying it",
              ["Explain spectral fingerprinting."],
            ),
            q1(
              "chem11b-spec-21",
              "advanced",
              "Two unknown dyes X and Y give Rf values of 0.30 and 0.75 respectively under the same conditions. A mixture gives spots at 0.30 and 0.75. Explain what this tells you and why comparing Rf is valid.",
              text([
                "the mixture contains both X and Y; Rf is constant for a substance under fixed conditions (same solvent, phase, temperature), so matching Rf values identify the components",
                "mixture contains both; Rf is constant under fixed conditions",
              ]),
              "The mixture contains both X and Y — Rf values are reproducible under identical conditions",
              ["Interpret the data and justify Rf use."],
            ),
            q1(
              "chem11b-spec-22",
              "advanced",
              "A student obtains different Rf values for the same substance on two different days using 'the same' solvent. Suggest two reasons for the discrepancy.",
              text([
                "the solvent may have evaporated or changed composition, or the temperature differed; also the paper/stationary phase or spotting technique may have varied",
                "solvent composition or temperature changed between runs",
              ]),
              "Solvent composition/evaporation or temperature differences alter Rf",
              ["Suggest experimental variables."],
            ),
            q1(
              "chem11b-spec-23",
              "advanced",
              "Explain the forensic and environmental applications of spectroscopy and chromatography in Kenya.",
              text([
                "forensics uses chromatography to identify drugs and toxins in samples; environmental labs use spectroscopy to detect metal pollutants in water and emissions",
                "drug/toxin analysis in forensics; pollutant detection in water and air",
              ]),
              "Forensic drug analysis and environmental pollutant monitoring",
              ["Give one forensic and one environmental application."],
            ),
          ],
        }),
      ],
    },
  ],
};
