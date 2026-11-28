import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Chemistry.
 * Strands: Physical Chemistry; Organic Chemistry. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const enthalpyTable = table(
  ["Term", "Definition", "Sign"],
  [
    ["Exothermic", "Releases heat to surroundings", "ΔH < 0"],
    ["Endothermic", "Absorbs heat from surroundings", "ΔH > 0"],
    [
      "Activation energy",
      "Minimum energy needed to start reaction",
      "Always positive",
    ],
  ],
  "Enthalpy changes",
);

const equilibriumTable = table(
  ["Change", "Effect on equilibrium"],
  [
    ["Increase concentration of reactant", "Shifts forward (right)"],
    ["Increase concentration of product", "Shifts backward (left)"],
    ["Increase temperature (exothermic)", "Shifts backward (left)"],
    ["Increase pressure (fewer gas moles)", "Shifts forward (right)"],
  ],
  "Le Chatelier's principle",
);

const hydrocarbonsTable = table(
  ["Family", "General formula", "Example", "Bonding"],
  [
    ["Alkanes", "CnH2n+2", "Methane CH4", "Single bonds only"],
    ["Alkenes", "CnH2n", "Ethene C2H4", "At least one double bond"],
    ["Alkynes", "CnH2n-2", "Ethyne C2H2", "At least one triple bond"],
  ],
  "Hydrocarbon families",
);

const leChatelierFlow = flow(
  "Le Chatelier's principle",
  [
    ["Equilibrium", "Forward and reverse reactions occur at equal rates."],
    ["Disturb", "Change concentration, temperature or pressure."],
    [
      "Shift",
      "The system shifts to oppose the change and restore equilibrium.",
    ],
    ["New equilibrium", "A new balance is reached with different amounts."],
  ],
  { caption: "Systems at equilibrium shift to counteract any imposed change." },
);

/* ------------------------------------------------------------------ */
/* Strand: Physical Chemistry                                           */
/* ------------------------------------------------------------------ */

export const physicalChemistry: StrandSeed = {
  slug: "physical-chemistry",
  title: "Physical Chemistry",
  subStrands: [
    {
      slug: "chemical-equilibrium-and-enthalpy",
      title: "Chemical Equilibrium and Enthalpy",
      description:
        "Explain enthalpy changes and apply Le Chatelier's principle to equilibrium systems.",
      concepts: [
        makeConcept({
          slug: "enthalpy-changes-and-chemical-equilibrium",
          title: "Enthalpy changes and chemical equilibrium",
          summary:
            "Distinguish exothermic and endothermic reactions and predict equilibrium shifts using Le Chatelier's principle.",
          lesson: {
            objectives: [
              "Define enthalpy change and its sign convention",
              "Distinguish exothermic and endothermic reactions",
              "State and apply Le Chatelier's principle",
            ],
            explanation: [
              "Enthalpy ($H$) is the heat content of a system at constant pressure. The enthalpy change $\\Delta H$ is the difference between products and reactants: $\\Delta H = H_{products} - H_{reactants}$. If $\\Delta H < 0$, the reaction releases heat (exothermic); if $\\Delta H > 0$, it absorbs heat (endothermic).",
              "Exothermic reactions feel warm — combustion, respiration and neutralisation are examples. Endothermic reactions feel cold — photosynthesis and thermal decomposition of calcium carbonate are examples. The activation energy is the minimum energy needed to start a reaction, regardless of whether it is exothermic or endothermic.",
              "Chemical equilibrium is a dynamic state where forward and reverse reactions occur at equal rates, so concentrations of reactants and products remain constant. Le Chatelier's principle states that if a system at equilibrium is disturbed, it shifts to oppose the change.",
              "Applying Le Chatelier: increasing reactant concentration shifts equilibrium forward (more products); increasing product concentration shifts it backward. For temperature, an exothermic reaction shifts backward when heated and forward when cooled. For pressure, if there are fewer gas moles on one side, increasing pressure shifts equilibrium toward that side.",
            ],
            keyFacts: [
              {
                title: "Exothermic",
                statement: "$\\Delta H < 0$; releases heat.",
              },
              {
                title: "Endothermic",
                statement: "$\\Delta H > 0$; absorbs heat.",
              },
              {
                title: "Equilibrium",
                statement: "Forward and reverse rates are equal.",
              },
              {
                title: "Le Chatelier",
                statement: "System shifts to oppose the imposed change.",
              },
            ],
            workedExample: {
              problem:
                "For the reaction $N_2 + 3H_2 \\rightleftharpoons 2NH_3$ (exothermic), predict the effect of increasing pressure and temperature.",
              steps: [
                "Increasing pressure: 4 gas moles → 2 gas moles; shift forward to reduce pressure.",
                "Increasing temperature: exothermic reaction; shift backward to absorb heat.",
              ],
              answer:
                "Pressure increase shifts forward; temperature increase shifts backward",
            },
            commonMistakes: [
              "Thinking equilibrium means reactions stop — they continue at equal rates",
              "Ignoring temperature's effect on exothermic vs endothermic reactions",
              "Forgetting pressure only affects gaseous equilibria",
            ],
            realLifeLink:
              "The Haber process for ammonia production uses Le Chatelier's principle: high pressure and moderate temperature maximise yield while keeping reaction rate practical.",
            diagrams: [enthalpyTable, equilibriumTable, leChatelierFlow],
          },
          principles: [
            {
              kind: "formula",
              title: "Enthalpy change",
              statement: "$\\Delta H = H_{products} - H_{reactants}$",
            },
            {
              kind: "definition",
              title: "Exothermic",
              statement: "Releases heat; $\\Delta H < 0$.",
            },
            {
              kind: "definition",
              title: "Endothermic",
              statement: "Absorbs heat; $\\Delta H > 0$.",
            },
            {
              kind: "principle",
              title: "Le Chatelier",
              statement:
                "Equilibrium shifts to oppose changes in concentration, temperature or pressure.",
            },
          ],
          questions: [
            vq({
              key: "chem11-phy-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Reaction type", "Sign of ΔH"],
                [
                  ["Exothermic", "ΔH < 0"],
                  ["Endothermic", "?"],
                ],
              ),
              answer: mcq(
                [
                  "$\\Delta H < 0$",
                  "$\\Delta H > 0$",
                  "$\\Delta H = 0$",
                  "No sign",
                ],
                1,
              ),
              finalAnswer: "$\\Delta H > 0$",
              steps: [
                s(
                  "Endothermic absorbs heat, so $\\Delta H$ is positive",
                  "Recall the sign convention.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "chem11-phy-2",
              difficulty: "foundation",
              prompt: "Combustion of methane is an example of:",
              answer: mcq(
                [
                  "Endothermic reaction",
                  "Exothermic reaction",
                  "Equilibrium",
                  "Neutralisation",
                ],
                1,
              ),
              finalAnswer: "Exothermic reaction",
              steps: [
                s(
                  "Combustion releases heat",
                  "Identify the reaction type.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "chem11-phy-3",
              difficulty: "standard",
              prompt:
                "For $H_2 + I_2 \\rightleftharpoons 2HI$, explain the effect of increasing the concentration of $H_2$.",
              answer: text(
                "equilibrium shifts forward (right) to consume the added reactant and produce more HI",
                "shifts forward to make more product",
              ),
              finalAnswer: "Equilibrium shifts forward to produce more HI",
              steps: [
                s(
                  "Apply Le Chatelier to concentration change",
                  "Shift to oppose change.",
                  "M1",
                ),
                s("State direction correctly", "Forward/right.", "A1"),
              ],
            }),
            vq({
              key: "chem11-phy-4",
              difficulty: "standard",
              prompt:
                "In an exothermic reaction at equilibrium, what happens when temperature is increased?",
              answer: text(
                "equilibrium shifts backward (left) to absorb the added heat",
                "shifts left/backward",
              ),
              finalAnswer: "Equilibrium shifts backward to absorb heat",
              steps: [
                s(
                  "Temperature increase favours endothermic direction",
                  "Apply Le Chatelier to temperature.",
                  "M1",
                ),
                s(
                  "For exothermic, backward shift absorbs heat",
                  "State direction.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "chem11-phy-5",
              difficulty: "advanced",
              prompt:
                "The reaction $2SO_2 + O_2 \\rightleftharpoons 2SO_3$ is exothermic and has 3 gas moles on the left and 2 on the right. Predict the effects of increasing pressure and decreasing temperature.",
              answer: text(
                "increasing pressure shifts forward (fewer gas moles); decreasing temperature shifts forward (favours exothermic)",
                "both changes shift forward",
              ),
              finalAnswer:
                "Both increased pressure and decreased temperature shift equilibrium forward",
              steps: [
                s(
                  "Pressure: 3 → 2 gas moles, shift forward",
                  "Apply pressure rule.",
                  "M1",
                ),
                s(
                  "Temperature decrease favours exothermic forward",
                  "Apply temperature rule.",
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

/* ------------------------------------------------------------------ */
/* Strand: Organic Chemistry                                            */
/* ------------------------------------------------------------------ */

export const organicChemistry: StrandSeed = {
  slug: "organic-chemistry",
  title: "Organic Chemistry",
  subStrands: [
    {
      slug: "hydrocarbons-and-functional-groups",
      title: "Hydrocarbons and Functional Groups",
      description:
        "Classify hydrocarbons and identify common functional groups in organic compounds.",
      concepts: [
        makeConcept({
          slug: "hydrocarbons-and-functional-groups",
          title: "Hydrocarbons and functional groups",
          summary:
            "Distinguish alkanes, alkenes and alkynes and identify functional groups such as alcohols, acids and esters.",
          lesson: {
            objectives: [
              "Define hydrocarbons and their families",
              "Write general formulas for alkanes, alkenes and alkynes",
              "Identify common functional groups in organic compounds",
            ],
            explanation: [
              "Hydrocarbons are organic compounds containing only carbon and hydrogen. They are classified by the type of carbon-carbon bonds: alkanes have only single bonds, alkenes have at least one double bond, and alkynes have at least one triple bond.",
              "The general formulas are: alkanes $C_nH_{2n+2}$, alkenes $C_nH_{2n}$ and alkynes $C_nH_{2n-2}$. For example, methane $CH_4$ is an alkane, ethene $C_2H_4$ is an alkene and ethyne $C_2H_2$ is an alkyne. The number of hydrogen atoms decreases as unsaturation increases.",
              "Functional groups are atoms or groups of atoms that give organic compounds their characteristic chemical properties. Common groups include hydroxyl ($-OH$) in alcohols, carboxyl ($-COOH$) in carboxylic acids, carbonyl ($C=O$) in aldehydes and ketones, and ester ($-COO-$) in esters.",
              "Recognising functional groups helps predict reactivity. Alcohols undergo oxidation to form aldehydes or acids; carboxylic acids react with alcohols to form esters in esterification. Esters have fruity smells and are used in flavourings and perfumes.",
            ],
            keyFacts: [
              {
                title: "Alkane",
                statement: "$C_nH_{2n+2}$; single bonds only.",
              },
              {
                title: "Alkene",
                statement: "$C_nH_{2n}$; at least one double bond.",
              },
              {
                title: "Alkyne",
                statement: "$C_nH_{2n-2}$; at least one triple bond.",
              },
              {
                title: "Functional group",
                statement: "Atoms/groups that determine chemical properties.",
              },
            ],
            workedExample: {
              problem:
                "A compound has formula $C_3H_8$. Classify it as alkane, alkene or alkyne.",
              steps: [
                "Check general formulas: alkane $C_nH_{2n+2}$; for $n=3$, $H=8$.",
                "$C_3H_8$ matches $C_3H_{2(3)+2}=C_3H_8$.",
                "Therefore it is an alkane (propane).",
              ],
              answer: "Alkane (propane)",
            },
            commonMistakes: [
              "Confusing general formulas — alkenes have fewer hydrogens than alkanes",
              "Thinking all hydrocarbons are gases — larger ones are liquids or solids",
              "Forgetting that functional groups change chemical properties",
            ],
            realLifeLink:
              "Kenya's petrochemical industry produces plastics from alkenes like ethene and propene, while ethanol (an alcohol) is blended into petrol as biofuel.",
            diagrams: [hydrocarbonsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Hydrocarbon",
              statement:
                "Organic compound containing only carbon and hydrogen.",
            },
            { kind: "formula", title: "Alkane", statement: "$C_nH_{2n+2}$" },
            { kind: "formula", title: "Alkene", statement: "$C_nH_{2n}$" },
            { kind: "formula", title: "Alkyne", statement: "$C_nH_{2n-2}$" },
          ],
          questions: [
            vq({
              key: "chem11-org-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Family", "General formula"],
                [
                  ["Alkanes", "CnH2n+2"],
                  ["Alkenes", "CnH2n"],
                  ["Alkynes", "?"],
                ],
              ),
              answer: mcq(
                ["$C_nH_{2n+2}$", "$C_nH_{2n}$", "$C_nH_{2n-2}$", "$C_nH_n$"],
                2,
              ),
              finalAnswer: "$C_nH_{2n-2}$",
              steps: [
                s(
                  "Alkynes have two fewer hydrogens than alkenes",
                  "Recall the general formula.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "chem11-org-2",
              difficulty: "foundation",
              prompt: "Which of the following is an alkene?",
              answer: mcq(
                [
                  "Methane $CH_4$",
                  "Ethene $C_2H_4$",
                  "Ethyne $C_2H_2$",
                  "Propane $C_3H_8$",
                ],
                1,
              ),
              finalAnswer: "Ethene $C_2H_4$",
              steps: [
                s(
                  "Alkenes have formula $C_nH_{2n}$",
                  "Check the formula.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "chem11-org-3",
              difficulty: "standard",
              prompt:
                "A compound has formula $C_4H_8$. Classify it and name the family.",
              answer: text("alkene, butene", "alkene"),
              finalAnswer: "Alkene (butene)",
              steps: [
                s(
                  "Check formula: $C_4H_8$ matches $C_nH_{2n}$ with $n=4$",
                  "Apply general formula.",
                  "M1",
                ),
                s(
                  "Alkenes have at least one double bond",
                  "Name the family.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "chem11-org-4",
              difficulty: "standard",
              prompt:
                "Identify the functional group in ethanol $CH_3CH_2OH$ and name the class of compound.",
              answer: text("hydroxyl group -OH, alcohol", "alcohol"),
              finalAnswer: "Hydroxyl group ($-OH$); alcohol",
              steps: [
                s(
                  "The $-OH$ group is the hydroxyl functional group",
                  "Identify the group.",
                  "M1",
                ),
                s("Compounds with $-OH$ are alcohols", "Name the class.", "A1"),
              ],
            }),
            vq({
              key: "chem11-org-5",
              difficulty: "advanced",
              prompt: "Explain why alkenes are more reactive than alkanes.",
              answer: text(
                "the double bond in alkenes is weaker and more accessible to attack than the single bonds in alkanes, making alkenes undergo addition reactions",
                "double bonds are weaker and more reactive",
              ),
              finalAnswer:
                "The double bond is weaker and more accessible, so alkenes undergo addition reactions more readily",
              steps: [
                s(
                  "Compare bond types: single vs double",
                  "Identify the structural difference.",
                  "M1",
                ),
                s(
                  "Explain reactivity difference",
                  "Double bonds are weaker/more accessible.",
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
