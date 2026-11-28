import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Chemistry, additional strand: Inorganic Chemistry. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const groupTable = table(
  ["Group", "Elements", "Valency", "Example compound"],
  [
    ["Group 1 (Alkali metals)", "Li, Na, K", "+1", "NaCl (sodium chloride)"],
    ["Group 2 (Alkaline earth)", "Be, Mg, Ca", "+2", "CaO (calcium oxide)"],
    ["Group 17 (Halogens)", "F, Cl, Br, I", "-1", "NaCl (same compound)"],
    ["Group 18 (Noble gases)", "He, Ne, Ar", "0 (inert)", "None — unreactive"],
  ],
  "Selected groups of the periodic table",
);

const saltTable = table(
  ["Salt", "Formula", "From acid + base", "Use"],
  [
    ["Sodium chloride", "NaCl", "HCl + NaOH", "Table salt, preserving food"],
    [
      "Calcium carbonate",
      "CaCO₃",
      "H₂CO₃ + Ca(OH)₂",
      "Chalk, limestone, antacid",
    ],
    ["Copper sulfate", "CuSO₄", "H₂SO₄ + CuO", "Fungicide, electrolyte"],
    ["Ammonium nitrate", "NH₄NO₃", "HNO₃ + NH₃", "Fertiliser, explosives"],
  ],
  "Common salts and their uses",
);

export const inorganicChemistry: StrandSeed = {
  slug: "inorganic-chemistry",
  title: "Inorganic Chemistry",
  subStrands: [
    {
      slug: "periodic-table-and-groups",
      title: "The Periodic Table and Groups",
      description:
        "Describe the periodic table, its groups and the properties of elements.",
      concepts: [
        makeConcept({
          slug: "periodic-table-structure-and-groups",
          title: "Periodic table structure and groups",
          summary:
            "Describe the periodic table, its periods, groups and key element families.",
          lesson: {
            objectives: [
              "Describe the structure of the periodic table",
              "Identify periods and groups",
              "Describe properties of key element families",
            ],
            explanation: [
              "The periodic table arranges elements by atomic number in periods (rows) and groups (columns). Elements in the same group have similar chemical properties because they have the same number of outer electrons.",
              "Periods run horizontally; there are 7 periods. Groups run vertically; there are 18 groups. Group 1 contains alkali metals (Li, Na, K) which are very reactive. Group 2 contains alkaline earth metals (Be, Mg, Ca). Group 17 contains halogens (F, Cl, Br, I). Group 18 contains noble gases which are unreactive.",
              "Alkali metals react vigorously with water to form alkalis. Halogens are reactive non-metals that form salts with metals. Noble gases have full outer shells so they rarely react — they are used in lights and balloons.",
              "The periodic table helps predict properties: elements on the left are metals, on the right are non-metals, and the middle contains metalloids. Atomic number increases across periods and down groups.",
            ],
            keyFacts: [
              {
                title: "Period",
                statement: "Horizontal row of elements in the periodic table.",
              },
              {
                title: "Group",
                statement: "Vertical column; elements have similar properties.",
              },
              {
                title: "Alkali metals",
                statement: "Group 1; very reactive, form alkalis with water.",
              },
              {
                title: "Halogens",
                statement: "Group 17; reactive non-metals forming salts.",
              },
              {
                title: "Noble gases",
                statement: "Group 18; unreactive, full outer shells.",
              },
            ],
            workedExample: {
              problem:
                "Why do sodium and potassium have similar chemical properties?",
              steps: [
                "They are both in Group 1.",
                "Elements in the same group have the same number of outer electrons.",
              ],
              answer:
                "They are in the same group, so have similar outer electron arrangements",
            },
            commonMistakes: [
              "Confusing periods and groups — periods are rows, groups are columns",
              "Thinking all metals are reactive — noble gases are unreactive",
              "Forgetting that group number relates to outer electrons",
            ],
            realLifeLink:
              "Kenyan chemistry students use the periodic table to predict reactions and identify elements in compounds.",
            diagrams: [groupTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Periodic table",
              statement:
                "Arrangement of elements by atomic number in periods and groups.",
            },
            {
              kind: "principle",
              title: "Group similarity",
              statement: "Elements in the same group have similar properties.",
            },
            {
              kind: "property",
              title: "Reactivity",
              statement:
                "Reactivity increases down Group 1 and across Group 17.",
            },
          ],
          questions: [
            vq({
              key: "chem11-per-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: groupTable,
              answer: mcq(["NaCl", "H₂O", "CO₂", "O₂"], 0),
              finalAnswer: "NaCl",
              steps: [
                s(
                  "NaCl is the common compound of Group 1 and Group 17",
                  "Recall salt formation.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "chem11-per-2",
              difficulty: "foundation",
              prompt:
                "Elements in the same group of the periodic table have similar properties because they have:",
              answer: mcq(
                [
                  "The same atomic number",
                  "The same number of outer electrons",
                  "The same mass",
                  "The same number of neutrons",
                ],
                1,
              ),
              finalAnswer: "The same number of outer electrons",
              steps: [
                s(
                  "Group similarity comes from outer electron configuration",
                  "Recall periodic trends.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "chem11-per-3",
              difficulty: "standard",
              prompt: "State two properties of Group 1 alkali metals.",
              answer: text(
                "they are very reactive and form alkaline solutions with water",
                "very reactive, form alkalis with water",
              ),
              finalAnswer:
                "Very reactive and form alkaline solutions with water",
              steps: [
                s("Name one property", "Very reactive.", "B1"),
                s("Name another", "Form alkalis with water.", "B1"),
              ],
            }),
            vq({
              key: "chem11-per-4",
              difficulty: "standard",
              prompt: "Why are noble gases unreactive?",
              answer: text(
                "they have full outer electron shells, so they do not need to gain or lose electrons",
                "full outer shells make them stable",
              ),
              finalAnswer:
                "They have full outer shells, making them stable and unreactive",
              steps: [
                s("Identify electron configuration", "Full outer shell.", "M1"),
                s("Explain stability", "No need to react.", "A1"),
              ],
            }),
            vq({
              key: "chem11-per-5",
              difficulty: "advanced",
              prompt:
                "Predict the product when sodium reacts with chlorine. Explain using group properties.",
              answer: text(
                "sodium chloride (NaCl) — sodium donates one electron and chlorine accepts it, forming an ionic compound",
                "NaCl — ionic compound from electron transfer",
              ),
              finalAnswer:
                "Sodium chloride (NaCl) — ionic compound from electron transfer",
              steps: [
                s("Identify the reaction", "Metal + non-metal.", "M1"),
                s("Predict product", "NaCl ionic compound.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "salts-and-their-uses",
          title: "Salts and their uses",
          summary: "Describe the formation and uses of common salts.",
          lesson: {
            objectives: [
              "Define salts and how they form",
              "Identify common salts and their uses",
              "Relate salts to acids and bases",
            ],
            explanation: [
              "Salts are ionic compounds formed when an acid reacts with a base (neutralisation). They consist of a metal cation and a non-metal or polyatomic anion. Common salts include sodium chloride, calcium carbonate, copper sulfate and ammonium nitrate.",
              "Sodium chloride (NaCl) is table salt — used for seasoning, preserving food and making chemicals. Calcium carbonate (CaCO₃) is chalk and limestone — used in construction and as an antacid. Copper sulfate (CuSO₄) is a fungicide and electrolyte. Ammonium nitrate (NH₄NO₃) is a fertiliser.",
              "Salt formation follows the pattern: acid + base → salt + water. For example, hydrochloric acid + sodium hydroxide → sodium chloride + water. The metal from the base combines with the non-metal from the acid.",
              "Salts have diverse uses: in food (salt, baking soda), agriculture (fertilisers), industry (glass, cement), medicine (antacids) and daily life (water softening). Understanding salt chemistry explains many everyday products.",
            ],
            keyFacts: [
              {
                title: "Salt",
                statement: "Ionic compound formed from acid + base.",
              },
              {
                title: "NaCl",
                statement: "Sodium chloride — table salt, preserving food.",
              },
              {
                title: "CaCO₃",
                statement: "Calcium carbonate — chalk, limestone, antacid.",
              },
              {
                title: "Neutralisation",
                statement: "Acid + base → salt + water.",
              },
            ],
            workedExample: {
              problem:
                "Write the equation for the reaction of hydrochloric acid with sodium hydroxide.",
              steps: [
                "HCl + NaOH → NaCl + H₂O",
                "This is neutralisation forming salt and water.",
              ],
              answer: "HCl + NaOH → NaCl + H₂O",
            },
            commonMistakes: [
              "Thinking all salts are edible — many are toxic or industrial",
              "Forgetting that salt formation requires acid + base",
              "Confusing salt names with formulas",
            ],
            realLifeLink:
              "Kenyan farmers use ammonium nitrate fertiliser; hospitals use calcium carbonate antacids; industries use copper sulfate.",
            diagrams: [saltTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Salt",
              statement: "Ionic compound formed by acid-base neutralisation.",
            },
            {
              kind: "principle",
              title: "Neutralisation",
              statement: "Acid + base → salt + water.",
            },
            {
              kind: "property",
              title: "Uses",
              statement:
                "Salts are used in food, agriculture, industry and medicine.",
            },
          ],
          questions: [
            vq({
              key: "chem11-salt-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: saltTable,
              answer: mcq(["CaCO₃", "NaCl", "CuSO₄", "NH₄NO₃"], 3),
              finalAnswer: "NH₄NO₃",
              steps: [
                s("Ammonium nitrate is NH₄NO₃", "Recall salt formulas.", "B1"),
              ],
            }),
            vq({
              key: "chem11-salt-2",
              difficulty: "foundation",
              prompt: "Salts are formed when:",
              answer: mcq(
                [
                  "Two metals react",
                  "An acid reacts with a base",
                  "Two non-metals react",
                  "Water evaporates",
                ],
                1,
              ),
              finalAnswer: "An acid reacts with a base",
              steps: [
                s("Neutralisation forms salts", "Recall formation.", "B1"),
              ],
            }),
            vq({
              key: "chem11-salt-3",
              difficulty: "standard",
              prompt: "Write the formula for sodium chloride.",
              answer: text("NaCl", "nacl"),
              finalAnswer: "NaCl",
              steps: [s("Sodium + chlorine → NaCl", "Recall formula.", "B1")],
            }),
            vq({
              key: "chem11-salt-4",
              difficulty: "standard",
              prompt: "State two uses of calcium carbonate.",
              answer: text(
                "used as chalk/limestone in construction and as an antacid in medicine",
                "construction and antacid",
              ),
              finalAnswer: "Construction material and antacid",
              steps: [
                s("Name one use", "Construction.", "B1"),
                s("Name another", "Antacid.", "B1"),
              ],
            }),
            vq({
              key: "chem11-salt-5",
              difficulty: "advanced",
              prompt: "Explain why ammonium nitrate is used as a fertiliser.",
              answer: text(
                "it contains nitrogen and other nutrients that plants need for growth; it dissolves in water for easy absorption",
                "provides nitrogen and nutrients for plant growth",
              ),
              finalAnswer:
                "It provides nitrogen and nutrients essential for plant growth",
              steps: [
                s("Identify nutrients", "Nitrogen and nutrients.", "M1"),
                s(
                  "Explain availability",
                  "Dissolves for plant absorption.",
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
