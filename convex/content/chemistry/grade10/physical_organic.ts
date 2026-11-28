import type { StrandSeed, SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* Grade 10 Chemistry (KICD CBE).
 * Strand: Physical Chemistry (acids and bases, introduction to salts).
 * Strand: Organic Chemistry (introduction to organic chemistry).
 * Relative atomic masses used: H 1, C 12, O 16, S 32, Ca 40, Cu 64, Ba 137. Molar gas volume 24 dm3 at r.t.p. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

type IndicatorName =
  "litmus" | "phenolphthalein" | "methylOrange" | "universal";

/** Frozen indicator diagram; the pH readout is hidden so the learner reads the colour. */
const indicatorQ = (
  indicator: IndicatorName,
  substances: { name: string; pH: number }[],
) =>
  sim(
    { kind: "indicator", substances, indicator, hideResult: true },
    { interactive: false },
  );

/* ================================================================== */
/* PHYSICAL CHEMISTRY: Acids and bases                                 */
/* ================================================================== */

const indicatorsPhoto = img(
  IMG.indicators,
  "Test tubes of different solutions with indicator colours",
  "Indicators change colour in acidic and alkaline solutions.",
);

const phColours = table(
  ["pH", "Universal indicator colour", "Nature of solution"],
  [
    ["0 - 2", "Red", "Strongly acidic"],
    ["3 - 6", "Orange to yellow", "Weakly acidic"],
    ["7", "Green", "Neutral"],
    ["8 - 10", "Blue", "Weakly alkaline"],
    ["11 - 14", "Purple", "Strongly alkaline"],
  ],
  "The pH scale and universal indicator",
);

const indicatorRanges = table(
  ["Indicator", "In acid", "In neutral", "In alkali"],
  [
    ["Litmus", "Red", "Purple", "Blue"],
    ["Phenolphthalein", "Colourless", "Colourless", "Pink"],
    ["Methyl orange", "Red", "Orange-yellow", "Yellow"],
    ["Universal indicator", "Red / orange", "Green", "Blue / purple"],
  ],
  "Colours of common indicators",
);

const acidsBasesPh = makeConcept({
  slug: "acids-bases-and-ph",
  title: "Acids, bases and the pH scale",
  summary:
    "Define acids, bases and alkalis, tell strong from weak, and use indicators and the pH scale.",
  lesson: {
    objectives: [
      "Define acids, bases and alkalis in terms of hydrogen and hydroxide ions",
      "Distinguish strong from weak acids and alkalis",
      "Use the pH scale (0 to 14) and universal indicator to classify solutions",
      "Predict the colour of litmus, phenolphthalein and methyl orange in acids and alkalis",
    ],
    explanation: [
      "An acid is a substance that produces hydrogen ions, H⁺, when it dissolves in water. Examples are hydrochloric acid (HCl), sulfuric acid (H₂SO₄), nitric acid (HNO₃) and ethanoic acid in vinegar. Acids taste sour, turn blue litmus red and have a pH below 7. Citric acid in lemons and oranges is a natural acid.",
      "A base is a substance that reacts with an acid to form a salt and water. Most bases are metal oxides or hydroxides. A base that dissolves in water is called an alkali, and it produces hydroxide ions, OH⁻, in solution. Sodium hydroxide, potassium hydroxide and calcium hydroxide (lime water) are alkalis. Alkalis feel soapy, turn red litmus blue and have a pH above 7.",
      "Strength depends on how far a substance ionises (splits into ions) in water. A strong acid such as HCl ionises completely, so it has a high concentration of H⁺ and a very low pH. A weak acid such as ethanoic acid ionises only slightly, so its pH is higher (about 3) for the same concentration. In the same way sodium hydroxide is a strong alkali and ammonia solution is a weak alkali. Do not confuse strength with concentration: concentration tells how much solute is dissolved.",
      "The pH scale runs from 0 to 14. A pH of 7 is neutral (pure water), values below 7 are acidic and values above 7 are alkaline. Universal indicator is a mixture of dyes that gives a range of colours, from red (strong acid) through green (neutral) to purple (strong alkali). Single indicators such as litmus, phenolphthalein and methyl orange only show whether a solution is acidic or alkaline.",
    ],
    keyFacts: [
      {
        title: "Acid and alkali",
        statement:
          "An acid gives H⁺ ions in water; an alkali gives OH⁻ ions in water.",
      },
      {
        title: "pH scale",
        statement:
          "pH below 7 is acidic, pH 7 is neutral and pH above 7 is alkaline.",
      },
      {
        title: "Strong or weak",
        statement:
          "Strong acids and alkalis ionise completely; weak ones ionise only partly.",
      },
    ],
    workedExample: {
      problem:
        "A solution turns universal indicator blue and phenolphthalein pink. State whether it is acidic or alkaline and suggest a possible pH.",
      diagram: indicatorQ("universal", [{ name: "Solution P", pH: 9 }]),
      steps: [
        "Phenolphthalein is pink only in alkaline solutions.",
        "Blue universal indicator shows a pH of about 8 to 10.",
        "So the solution is weakly alkaline, for example pH 9.",
      ],
      answer: "Alkaline, pH about 9",
    },
    commonMistakes: [
      "Saying all bases are alkalis: only bases that dissolve in water are alkalis",
      "Confusing strong with concentrated: a weak acid can be concentrated, a strong acid can be dilute",
      "Thinking phenolphthalein is pink in acid: it is colourless in acid and neutral solutions",
    ],
    realLifeLink:
      "Sour milk (mursik fermenting) and lemon juice are acidic, while wood ash water used in traditional cooking and soap solutions are alkaline. Universal indicator lets a farmer in Nakuru check soil pH quickly.",
    diagrams: [
      sim(
        {
          kind: "indicator",
          substances: [
            { name: "Lemon juice", pH: 2 },
            { name: "Water", pH: 7 },
            { name: "Soap solution", pH: 10 },
            { name: "Sodium hydroxide", pH: 13 },
          ],
          indicator: "universal",
        },
        { caption: "Change the indicator and compare the colours." },
      ),
      phColours,
      indicatorRanges,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Acid",
      statement: "A substance that produces H⁺ ions when dissolved in water.",
    },
    {
      kind: "definition",
      title: "Alkali",
      statement: "A base that dissolves in water to produce OH⁻ ions.",
    },
    {
      kind: "property",
      title: "pH scale",
      statement: "pH < 7 acidic, pH = 7 neutral, pH > 7 alkaline.",
    },
  ],
  questions: [
    vq({
      key: "chem10-acid-1",
      difficulty: "foundation",
      prompt:
        "Universal indicator is added to sample X. From the colour shown, sample X is:",
      diagram: indicatorQ("universal", [{ name: "Sample X", pH: 2 }]),
      answer: mcq(
        ["Strongly acidic", "Neutral", "Weakly alkaline", "Strongly alkaline"],
        0,
      ),
      finalAnswer: "Strongly acidic",
      steps: [
        s(
          "Red colour of universal indicator",
          "Red shows a pH of 0 to 2.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-2",
      difficulty: "foundation",
      prompt:
        "Use the table to state the pH of a neutral solution such as pure water.",
      diagram: phColours,
      answer: num(7),
      finalAnswer: "7",
      steps: [
        s(
          "Green universal indicator means neutral",
          "Neutral solutions have a pH of 7.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-3",
      difficulty: "standard",
      prompt:
        "Equal concentrations of two acids were tested. Acid A has pH 1 and acid B has pH 4. Which statement is correct?",
      diagram: table(
        ["Acid (0.1 mol/dm³)", "pH"],
        [
          ["A", "1"],
          ["B", "4"],
        ],
        "Two acids of the same concentration",
      ),
      answer: mcq(
        [
          "A is a weak acid and B is a strong acid",
          "A is a strong acid and B is a weak acid",
          "Both are strong acids",
          "Both are alkalis",
        ],
        1,
      ),
      finalAnswer: "A is a strong acid and B is a weak acid",
      steps: [
        s(
          "Lower pH means more H⁺ ions",
          "A has a much higher H⁺ concentration than B.",
          "B1",
        ),
        s(
          "A ionises completely, B only partly",
          "So A is strong and B is weak.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-4",
      difficulty: "standard",
      prompt:
        "Hydrochloric acid is a strong acid that ionises completely. Find the pH of 0.001 mol/dm³ hydrochloric acid.",
      diagram: indicatorsPhoto,
      answer: num(3),
      finalAnswer: "3",
      steps: [
        s(
          "$[\\text{H}^+]=0.001=10^{-3}$ mol/dm³",
          "A strong monobasic acid gives one H⁺ per molecule.",
          "M1",
        ),
        s(
          "$\\text{pH}=-\\log(10^{-3})=3$",
          "pH is the negative logarithm of the H⁺ concentration.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-5",
      difficulty: "standard",
      prompt:
        "Name the ion that is present in all acidic solutions and makes them acidic.",
      diagram: table(
        ["Acid", "Formula", "Ion released"],
        [
          ["Hydrochloric acid", "HCl", "?"],
          ["Nitric acid", "HNO₃", "?"],
          ["Sulfuric acid", "H₂SO₄", "?"],
        ],
      ),
      answer: text("hydrogen ion", "hydrogen ions", "h+", "h⁺", "hydrogen"),
      finalAnswer: "Hydrogen ions, H⁺",
      steps: [s("Hydrogen ions", "All acids release H⁺ in water.", "B1")],
    }),
    vq({
      key: "chem10-acid-6",
      difficulty: "advanced",
      prompt:
        "A solution turns methyl orange yellow but phenolphthalein stays colourless (see the indicator table). Which pH is possible for the solution?",
      diagram: indicatorQ("phenolphthalein", [
        { name: "Unknown solution", pH: 6 },
      ]),
      answer: mcq(["pH 2", "pH 6", "pH 10", "pH 13"], 1),
      finalAnswer: "pH 6",
      steps: [
        s(
          "Methyl orange yellow means pH above about 4.4",
          "Rules out pH 2.",
          "B1",
        ),
        s(
          "Phenolphthalein colourless means pH below about 8.3",
          "Rules out pH 10 and 13.",
          "B1",
        ),
        s("Only pH 6 fits both", "Slightly acidic solution.", "A1"),
      ],
      notes: [
        "Accept reasoning that the solution is weakly acidic or near neutral.",
      ],
    }),
  ],
});

const metalsPhoto = img(
  IMG.metals,
  "Different metals",
  "Reactive metals such as magnesium and zinc react with dilute acids.",
);

const acidReactions = table(
  ["Acid reacts with", "Products", "Observation"],
  [
    [
      "Metal (Mg, Zn, Fe)",
      "Salt + hydrogen",
      "Effervescence; gas burns with a squeaky pop",
    ],
    [
      "Carbonate",
      "Salt + water + carbon dioxide",
      "Effervescence; gas turns lime water milky",
    ],
    ["Metal oxide or hydroxide", "Salt + water", "Solid dissolves; no gas"],
  ],
  "Reactions of dilute acids",
);

const acidReactionsConcept = makeConcept({
  slug: "reactions-of-acids",
  title: "Reactions of acids",
  summary:
    "Write word and balanced equations for acids reacting with metals, carbonates and bases, and test the gases formed.",
  lesson: {
    objectives: [
      "Describe the reaction of dilute acids with reactive metals, carbonates and bases",
      "Write word and balanced symbol equations for these reactions",
      "Test for hydrogen and carbon dioxide gases",
    ],
    explanation: [
      "Acid + reactive metal → salt + hydrogen. For example magnesium reacts with dilute hydrochloric acid: Mg + 2HCl → MgCl₂ + H₂. Bubbles of hydrogen are seen and the metal slowly disappears. Metals low in the reactivity series, such as copper, do not react with dilute acids, while very reactive metals such as sodium react dangerously.",
      "Acid + carbonate → salt + water + carbon dioxide. For example CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Limestone and marble chips fizz in acid, and the gas turns lime water milky. Hydrogen carbonates react in the same way.",
      "Acid + base → salt + water. Metal oxides such as copper(II) oxide and hydroxides such as sodium hydroxide are bases. For example CuO + H₂SO₄ → CuSO₄ + H₂O. No gas is produced. A black powder of copper(II) oxide dissolves on warming to give a blue solution.",
      "Gas tests: hydrogen burns with a squeaky pop when a lighted splint is placed at the mouth of the test tube. Carbon dioxide turns clear lime water (calcium hydroxide solution) cloudy or milky because insoluble calcium carbonate forms. The salt formed takes its first name from the metal or base and its second name from the acid: hydrochloric acid gives chlorides, sulfuric acid gives sulfates and nitric acid gives nitrates.",
    ],
    keyFacts: [
      { title: "Acid + metal", statement: "Acid + metal → salt + hydrogen." },
      {
        title: "Acid + carbonate",
        statement: "Acid + carbonate → salt + water + carbon dioxide.",
      },
      { title: "Acid + base", statement: "Acid + base → salt + water." },
    ],
    workedExample: {
      problem:
        "Write the balanced equation for zinc reacting with dilute sulfuric acid and name the salt formed.",
      diagram: metalsPhoto,
      steps: [
        "Word equation: zinc + sulfuric acid → zinc sulfate + hydrogen.",
        "Symbols: Zn + H₂SO₄ → ZnSO₄ + H₂.",
        "The equation is already balanced; the salt is zinc sulfate.",
      ],
      answer: "Zn + H₂SO₄ → ZnSO₄ + H₂; zinc sulfate",
    },
    commonMistakes: [
      "Forgetting that carbonates give carbon dioxide and water, not hydrogen",
      "Saying copper reacts with dilute hydrochloric acid to give hydrogen",
      "Not balancing the equation, for example writing Mg + HCl → MgCl₂ + H₂",
    ],
    realLifeLink:
      "A jiko liner or a mabati roof made of iron or zinc slowly corrodes in acid rain, and the same fizzing reaction is why vinegar removes limescale from a kettle in Mombasa.",
    diagrams: [acidReactions, metalsPhoto],
  },
  principles: [
    {
      kind: "law",
      title: "Acid + metal",
      statement: "Acid + reactive metal → salt + hydrogen.",
    },
    {
      kind: "law",
      title: "Acid + carbonate",
      statement: "Acid + carbonate → salt + water + carbon dioxide.",
    },
    {
      kind: "law",
      title: "Neutralisation",
      statement: "Acid + base → salt + water.",
    },
  ],
  questions: [
    vq({
      key: "chem10-acid-7",
      difficulty: "foundation",
      prompt:
        "Magnesium ribbon is added to dilute hydrochloric acid. Which gas is given off?",
      diagram: acidReactions,
      answer: mcq(["Oxygen", "Carbon dioxide", "Hydrogen", "Chlorine"], 2),
      finalAnswer: "Hydrogen",
      steps: [
        s(
          "Acid + metal → salt + hydrogen",
          "Reactive metals displace hydrogen from acids.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-8",
      difficulty: "foundation",
      prompt:
        "Name the salt formed when zinc reacts with dilute sulfuric acid.",
      diagram: metalsPhoto,
      answer: text("zinc sulfate", "zinc sulphate", "znso4"),
      finalAnswer: "Zinc sulfate",
      steps: [
        s(
          "Zinc from the metal and sulfate from sulfuric acid",
          "Salt name = metal + acid stem.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-9",
      difficulty: "standard",
      prompt:
        "5.0 g of calcium carbonate (CaCO₃, Mr = 100) reacts with excess dilute hydrochloric acid. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Calculate the volume of carbon dioxide produced at room temperature and pressure (1 mole of gas occupies 24 dm³).",
      answer: num(1.2, "dm³", 0.01),
      finalAnswer: "1.2 dm³",
      steps: [
        s(
          "Moles of CaCO₃ = 5.0 ÷ 100 = 0.05 mol",
          "Moles = mass ÷ molar mass.",
          "M1",
        ),
        s("Moles of CO₂ = 0.05 mol", "Mole ratio CaCO₃ : CO₂ is 1 : 1.", "M1"),
        s("Volume = 0.05 × 24 = 1.2 dm³", "Volume = moles × 24.", "A1"),
      ],
    }),
    vq({
      key: "chem10-acid-10",
      difficulty: "standard",
      prompt:
        "Complete the table: what is observed when the gas from acid and marble chips is bubbled into lime water (the ? cell)?",
      diagram: table(
        ["Gas", "Test", "Result"],
        [
          ["Hydrogen", "Lighted splint", "Squeaky pop"],
          ["Carbon dioxide", "Bubble into lime water", "?"],
        ],
      ),
      answer: mcq(
        [
          "Lime water stays clear",
          "Lime water turns milky",
          "Lime water turns pink",
          "The splint relights",
        ],
        1,
      ),
      finalAnswer: "Lime water turns milky",
      steps: [
        s(
          "Calcium carbonate forms",
          "Insoluble white precipitate makes the lime water milky.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-11",
      difficulty: "standard",
      prompt: "Which of the following mixtures does NOT produce a gas?",
      diagram: table(
        ["Option", "Reactants"],
        [
          ["A", "Zinc + dilute hydrochloric acid"],
          ["B", "Calcium carbonate + dilute nitric acid"],
          ["C", "Magnesium oxide + dilute sulfuric acid"],
          ["D", "Sodium carbonate + dilute hydrochloric acid"],
        ],
      ),
      answer: mcq(["A", "B", "C", "D"], 2),
      finalAnswer: "C",
      steps: [
        s(
          "Metals and carbonates give gases with acids",
          "A gives H₂; B and D give CO₂.",
          "B1",
        ),
        s(
          "Magnesium oxide is a base",
          "Base + acid → salt + water only.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-12",
      difficulty: "advanced",
      prompt:
        "Aluminium reacts with dilute hydrochloric acid: Al + HCl → AlCl₃ + H₂. When the equation is balanced with the smallest whole numbers, what is the coefficient of HCl?",
      diagram: acidReactions,
      answer: num(6),
      finalAnswer: "6",
      steps: [
        s(
          "Balance Cl: 3 Cl in AlCl₃ needs 3 HCl for each Al",
          "Start from the chloride.",
          "M1",
        ),
        s(
          "2Al + 6HCl → 2AlCl₃ + 3H₂",
          "Whole numbers needed to balance H₂ (3 H₂ uses 6 H).",
          "M1",
        ),
        s("Coefficient of HCl = 6", "State the answer.", "A1"),
      ],
    }),
  ],
});

const usesTable = table(
  ["Substance", "Nature", "Use"],
  [
    ["Slaked lime or quicklime", "Alkali / base", "Neutralises acidic soil"],
    ["Magnesium hydroxide", "Weak base", "Antacid for indigestion"],
    ["Toothpaste", "Weak alkali", "Neutralises acids that cause tooth decay"],
    ["Baking soda", "Weak alkali", "Treats a bee sting"],
    ["Vinegar", "Weak acid", "Treats a wasp sting; preserves food"],
  ],
  "Neutralisation in daily life",
);

const neutralisation = makeConcept({
  slug: "neutralisation-and-its-uses",
  title: "Neutralisation and its uses",
  summary:
    "Explain neutralisation, find an unknown concentration by titration and apply it in soil treatment and antacids.",
  lesson: {
    objectives: [
      "Define neutralisation and write its ionic equation",
      "Carry out and calculate from a simple acid-alkali titration",
      "Explain how lime treats acidic soil and how antacids relieve indigestion",
    ],
    explanation: [
      "Neutralisation is the reaction between an acid and a base to form a salt and water only. In terms of ions, hydrogen ions from the acid combine with hydroxide ions from the alkali to form water: H⁺ + OH⁻ → H₂O. For example HCl + NaOH → NaCl + H₂O.",
      "A titration finds out exactly how much acid is needed to neutralise a measured volume of alkali. A pipette measures 25.0 cm³ of the alkali into a conical flask, an indicator is added, and acid is run in from a burette until the indicator just changes colour. This is the end point. The volume of acid used is the final burette reading minus the initial reading.",
      "To calculate concentration use moles = concentration × volume (cm³) ÷ 1000, and the mole ratio from the equation. For HCl + NaOH → NaCl + H₂O the ratio is 1 : 1, so moles of acid equal moles of alkali at the end point.",
      "Neutralisation is useful every day. Farmers add agricultural lime (calcium oxide or calcium carbonate) to acidic soils so crops such as maize and tea grow better. Antacids such as magnesium hydroxide neutralise excess hydrochloric acid in the stomach. Toothpaste neutralises acids made by bacteria on teeth, and baking soda soothes a bee sting, which is acidic. A weak base is chosen for such uses because a strong alkali such as sodium hydroxide would be harmful.",
    ],
    keyFacts: [
      {
        title: "Neutralisation",
        statement: "Acid + base → salt + water; ionic equation H⁺ + OH⁻ → H₂O.",
      },
      {
        title: "Moles from a solution",
        statement: "Moles = concentration (mol/dm³) × volume (cm³) ÷ 1000.",
      },
      {
        title: "Soil treatment",
        statement: "Lime neutralises soil acidity and raises the pH.",
      },
    ],
    workedExample: {
      problem:
        "25.0 cm³ of sodium hydroxide solution was neutralised by 20.0 cm³ of 0.10 mol/dm³ hydrochloric acid. Find the concentration of the sodium hydroxide.",
      diagram: table(
        ["Burette reading", "Volume (cm³)"],
        [
          ["Final", "20.0"],
          ["Initial", "0.0"],
          ["Volume of acid used", "20.0"],
        ],
        "Titration results",
      ),
      steps: [
        "Moles of HCl = 0.10 × 20.0 ÷ 1000 = 0.0020 mol.",
        "Mole ratio HCl : NaOH is 1 : 1, so moles of NaOH = 0.0020 mol.",
        "Concentration of NaOH = 0.0020 ÷ 0.0250 = 0.080 mol/dm³.",
      ],
      answer: "0.080 mol/dm³",
    },
    commonMistakes: [
      "Using the burette reading instead of the volume used (final minus initial)",
      "Forgetting to divide the volume in cm³ by 1000 to get dm³",
      "Using a strong alkali such as sodium hydroxide as an antacid",
    ],
    realLifeLink:
      "Many soils in Kericho and Limuru are acidic. Farmers spread lime to raise the pH, and people take antacid tablets for heartburn after a heavy meal.",
    diagrams: [
      usesTable,
      flow("Carrying out a titration", [
        [
          "Measure the alkali",
          "Use a pipette to place 25.0 cm³ of alkali in a clean conical flask.",
          "beaker",
        ],
        [
          "Add indicator",
          "Add 2 or 3 drops of an indicator such as methyl orange.",
          "droplet",
        ],
        [
          "Fill the burette",
          "Fill the burette with the acid and record the initial reading.",
          "testTube",
        ],
        [
          "Run in acid",
          "Add acid slowly, swirling the flask, until the colour just changes.",
          "bubbles",
        ],
        [
          "Record and repeat",
          "Record the final reading, find the volume used and repeat until two results agree.",
          "check",
        ],
      ]),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Neutralisation",
      statement:
        "Reaction of an acid with a base to form a salt and water only.",
    },
    {
      kind: "formula",
      title: "Moles of solution",
      statement: "$n=\\frac{C\\times V}{1000}$ with $V$ in cm³.",
    },
  ],
  questions: [
    vq({
      key: "chem10-acid-13",
      difficulty: "foundation",
      prompt:
        "Which two products are formed when an acid is neutralised by an alkali?",
      diagram: usesTable,
      answer: mcq(
        [
          "Salt and hydrogen",
          "Salt and water",
          "Salt and carbon dioxide",
          "Water and oxygen",
        ],
        1,
      ),
      finalAnswer: "Salt and water",
      steps: [s("Acid + base → salt + water", "This is neutralisation.", "B1")],
    }),
    vq({
      key: "chem10-acid-14",
      difficulty: "foundation",
      prompt:
        "Name one substance a farmer can add to acidic soil to reduce its acidity.",
      diagram: usesTable,
      answer: text(
        "lime",
        "calcium oxide",
        "calcium hydroxide",
        "calcium carbonate",
        "quicklime",
        "slaked lime",
        "agricultural lime",
        "wood ash",
      ),
      finalAnswer:
        "Lime (calcium oxide, calcium hydroxide or calcium carbonate)",
      steps: [
        s(
          "Lime or any suitable base",
          "It neutralises acids in the soil.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-15",
      difficulty: "standard",
      prompt:
        "In a titration, 25.0 cm³ of sodium hydroxide was neutralised by 20.0 cm³ of 0.10 mol/dm³ hydrochloric acid, as shown. Calculate the concentration of the sodium hydroxide in mol/dm³.",
      diagram: table(
        ["Burette reading", "Volume (cm³)"],
        [
          ["Final", "20.0"],
          ["Initial", "0.0"],
          ["Volume of acid used", "20.0"],
        ],
        "Titration results",
      ),
      answer: num(0.08, "mol/dm³", 0.001),
      finalAnswer: "0.080 mol/dm³",
      steps: [
        s(
          "Moles HCl = 0.10 × 20.0 ÷ 1000 = 0.0020",
          "Moles = C × V ÷ 1000.",
          "M1",
        ),
        s("Moles NaOH = 0.0020", "Ratio 1 : 1.", "B1"),
        s(
          "Concentration = 0.0020 ÷ 0.025 = 0.080 mol/dm³",
          "Divide by volume in dm³.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-16",
      difficulty: "standard",
      prompt:
        "Magnesium hydroxide, not sodium hydroxide, is used in antacid tablets. Why?",
      answer: mcq(
        [
          "It is a weak base that is safe to swallow",
          "It is a strong acid",
          "It is more soluble than sodium hydroxide",
          "It produces hydrogen gas",
        ],
        0,
      ),
      finalAnswer: "It is a weak base that is safe to swallow",
      steps: [
        s(
          "Sodium hydroxide is a strong, corrosive alkali",
          "It would burn the mouth and stomach lining.",
          "B1",
        ),
        s(
          "Magnesium hydroxide is a weak base",
          "It neutralises excess stomach acid gently.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-acid-17",
      difficulty: "standard",
      prompt:
        "A farmer's soil sample has a pH of 4.5. Which of the substances shown should be added to the soil to reduce its acidity?",
      diagram: indicatorQ("universal", [
        { name: "Vinegar", pH: 3 },
        { name: "Lime water", pH: 12 },
        { name: "Lemon juice", pH: 2 },
      ]),
      answer: mcq(["Vinegar", "Lime water", "Lemon juice", "None of them"], 1),
      finalAnswer: "Lime water",
      steps: [
        s(
          "Acidic soil needs an alkaline substance",
          "A base neutralises acid.",
          "B1",
        ),
        s("Lime water is purple (alkaline)", "The others are acids.", "B1"),
      ],
    }),
    vq({
      key: "chem10-acid-18",
      difficulty: "advanced",
      prompt:
        "A farmer uses quicklime (CaO) to neutralise sulfuric acid in a field: CaO + H₂SO₄ → CaSO₄ + H₂O. Calculate the mass of CaO (Ca = 40, O = 16) needed to neutralise 0.5 mol of sulfuric acid.",
      answer: num(28, "g", 0.1),
      finalAnswer: "28 g",
      steps: [
        s(
          "Mole ratio CaO : H₂SO₄ = 1 : 1, so 0.5 mol CaO",
          "From the equation.",
          "M1",
        ),
        s("Mr of CaO = 40 + 16 = 56", "Add the atomic masses.", "B1"),
        s("Mass = 0.5 × 56 = 28 g", "Mass = moles × Mr.", "A1"),
      ],
    }),
  ],
});

const acidsAndBases: SubStrandSeed = {
  slug: "acids-and-bases",
  title: "Acids and Bases",
  description:
    "Definitions of acids, bases and alkalis, strength and pH, reactions of acids, neutralisation and its uses in daily life.",
  concepts: [acidsBasesPh, acidReactionsConcept, neutralisation],
};

/* ================================================================== */
/* PHYSICAL CHEMISTRY: Introduction to salts                           */
/* ================================================================== */

const solubilityTable = table(
  ["Type of salt", "Solubility in water", "Exceptions"],
  [
    ["Nitrates", "All soluble", "None"],
    ["Sodium, potassium and ammonium salts", "All soluble", "None"],
    [
      "Chlorides",
      "Soluble",
      "Silver chloride and lead(II) chloride are insoluble",
    ],
    [
      "Sulfates",
      "Soluble",
      "Barium, lead(II) and calcium sulfates are insoluble",
    ],
    [
      "Carbonates",
      "Insoluble",
      "Sodium, potassium and ammonium carbonates are soluble",
    ],
  ],
  "Solubility rules for common salts",
);

const saltsSolubility = makeConcept({
  slug: "salts-and-solubility",
  title: "Salts and solubility",
  summary:
    "Define a salt, name salts from their parent acid and base, and use solubility rules.",
  lesson: {
    objectives: [
      "Define a salt and name salts from the acid and base they come from",
      "State the solubility rules for common salts",
      "Classify salts as soluble or insoluble",
    ],
    explanation: [
      "A salt is a compound formed when the hydrogen ions of an acid are replaced by metal ions or ammonium ions. Common salt, sodium chloride, is made from hydrochloric acid and sodium. Salts are ionic compounds made of a positive ion (the metal) and a negative ion (from the acid).",
      "The name of a salt has two parts. The first comes from the metal, metal oxide, hydroxide or carbonate. The second comes from the acid: hydrochloric acid forms chlorides, sulfuric acid forms sulfates, nitric acid forms nitrates and ethanoic acid forms ethanoates. For example, magnesium oxide and nitric acid form magnesium nitrate.",
      "Some salts dissolve in water (soluble) and others do not (insoluble). The solubility rules to remember are: all nitrates are soluble; all sodium, potassium and ammonium salts are soluble; most chlorides are soluble except silver and lead(II) chloride; most sulfates are soluble except barium, lead(II) and calcium sulfates; most carbonates are insoluble except those of sodium, potassium and ammonium.",
      "Knowing whether a salt is soluble decides how it is made. Soluble salts are prepared from solutions and then crystallised, while insoluble salts are made by mixing two soluble salts so that the insoluble salt forms as a solid called a precipitate. Many salts contain water of crystallisation, such as blue copper(II) sulfate pentahydrate, CuSO₄·5H₂O.",
    ],
    keyFacts: [
      {
        title: "Salt",
        statement:
          "A compound formed when the H⁺ of an acid is replaced by a metal or ammonium ion.",
      },
      {
        title: "Always soluble",
        statement:
          "All nitrates and all sodium, potassium and ammonium salts dissolve in water.",
      },
      {
        title: "Mostly insoluble",
        statement:
          "Most carbonates are insoluble, as are silver and lead chlorides and barium sulfate.",
      },
    ],
    workedExample: {
      problem:
        "Name the salt formed when sodium hydroxide reacts with sulfuric acid, and say whether it is soluble.",
      steps: [
        "Metal part from sodium hydroxide: sodium.",
        "Acid part from sulfuric acid: sulfate.",
        "All sodium salts are soluble, so sodium sulfate is soluble.",
      ],
      answer: "Sodium sulfate; soluble",
    },
    commonMistakes: [
      "Naming sulfuric acid salts as sulfides instead of sulfates",
      "Thinking all chlorides and sulfates are soluble",
      "Saying a salt is the same thing as common salt only",
    ],
    realLifeLink:
      "The sodium chloride on your ugali table, the sodium carbonate from Lake Magadi and the blue copper sulfate sprayed on crops are all salts.",
    diagrams: [
      solubilityTable,
      img(
        IMG.labApparatus,
        "Laboratory apparatus",
        "Beakers, flasks and filter funnels used to make and separate salts.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Salt",
      statement:
        "A compound formed when the hydrogen ion of an acid is replaced by a metal or ammonium ion.",
    },
    {
      kind: "property",
      title: "Solubility rules",
      statement:
        "Nitrates, sodium, potassium and ammonium salts are soluble; most carbonates are insoluble.",
    },
  ],
  questions: [
    vq({
      key: "chem10-salt-1",
      difficulty: "foundation",
      prompt:
        "Which salt is formed when sulfuric acid reacts with sodium hydroxide?",
      answer: mcq(
        [
          "Sodium chloride",
          "Sodium sulfate",
          "Sodium nitrate",
          "Sodium carbonate",
        ],
        1,
      ),
      finalAnswer: "Sodium sulfate",
      steps: [
        s(
          "Sodium from the alkali, sulfate from sulfuric acid",
          "Name the salt from its parents.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-2",
      difficulty: "foundation",
      prompt:
        "Using the table, which of the following salts is insoluble in water?",
      diagram: solubilityTable,
      answer: mcq(
        [
          "Sodium nitrate",
          "Potassium chloride",
          "Barium sulfate",
          "Ammonium chloride",
        ],
        2,
      ),
      finalAnswer: "Barium sulfate",
      steps: [
        s(
          "Barium sulfate is an exception among sulfates",
          "The other three are always soluble.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-3",
      difficulty: "standard",
      prompt:
        "Name the salt formed when magnesium oxide reacts with dilute nitric acid.",
      diagram: solubilityTable,
      answer: text("magnesium nitrate", "mg(no3)2"),
      finalAnswer: "Magnesium nitrate",
      steps: [
        s("Magnesium from the oxide", "First part of the name.", "B1"),
        s("Nitrate from nitric acid", "Second part of the name.", "B1"),
      ],
    }),
    vq({
      key: "chem10-salt-4",
      difficulty: "standard",
      prompt:
        "Study the table. Is silver chloride soluble or insoluble in water (the ? cell)?",
      diagram: table(
        ["Salt", "Soluble in water?"],
        [
          ["Sodium chloride", "Yes"],
          ["Silver chloride", "?"],
          ["Potassium nitrate", "Yes"],
        ],
      ),
      answer: mcq(["Soluble", "Insoluble"], 1),
      finalAnswer: "Insoluble",
      steps: [
        s(
          "Silver chloride is an exception among chlorides",
          "It is insoluble and forms a white precipitate.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-5",
      difficulty: "standard",
      prompt:
        "Calculate the relative formula mass of hydrated copper(II) sulfate, CuSO₄·5H₂O (H = 1, O = 16, S = 32, Cu = 64).",
      answer: num(250),
      finalAnswer: "250",
      steps: [
        s(
          "CuSO₄ = 64 + 32 + (4 × 16) = 160",
          "Add the masses in the sulfate part.",
          "M1",
        ),
        s("5H₂O = 5 × 18 = 90", "Water of crystallisation.", "M1"),
        s("160 + 90 = 250", "Add the two parts.", "A1"),
      ],
    }),
    vq({
      key: "chem10-salt-6",
      difficulty: "advanced",
      prompt: "Which pair of solutions forms a white precipitate when mixed?",
      diagram: table(
        ["Option", "Solution 1", "Solution 2"],
        [
          ["A", "Sodium chloride", "Potassium nitrate"],
          ["B", "Silver nitrate", "Sodium chloride"],
          ["C", "Sodium sulfate", "Potassium chloride"],
          ["D", "Copper(II) sulfate", "Sodium nitrate"],
        ],
      ),
      answer: mcq(["A", "B", "C", "D"], 1),
      finalAnswer: "B",
      steps: [
        s(
          "Check each possible new salt",
          "Swap the partners in each pair.",
          "M1",
        ),
        s(
          "Silver chloride is insoluble in B",
          "The other new salts are all soluble.",
          "A1",
        ),
      ],
    }),
  ],
});

const copperFlow = flow(
  "Preparing copper(II) sulfate crystals",
  [
    [
      "Warm the acid",
      "Pour about 25 cm³ of dilute sulfuric acid into a beaker and warm it gently.",
      "beaker",
    ],
    [
      "Add copper(II) oxide",
      "Add black copper(II) oxide a little at a time, stirring, until some remains unreacted (excess).",
      "testTube",
    ],
    [
      "Filter",
      "Filter the mixture to remove the excess copper(II) oxide. The blue filtrate is copper(II) sulfate solution.",
      "search",
    ],
    [
      "Evaporate",
      "Heat the filtrate to evaporate some water until the solution is saturated (a glass rod gives crystals).",
      "flame",
    ],
    [
      "Cool and crystallise",
      "Leave the saturated solution to cool slowly so that blue crystals form.",
      "snow",
    ],
    [
      "Dry the crystals",
      "Filter off the crystals, wash with a little cold distilled water and dry between filter papers.",
      "check",
    ],
  ],
  {
    caption:
      "Acid + insoluble base → salt + water; excess base ensures all the acid reacts.",
  },
);

const methodTree = net(
  "Choosing a method to prepare a salt",
  [
    ["q1", "Is the salt soluble?", 0.5, 0.06, undefined, "decision"],
    ["ppt", "Precipitation", 0.12, 0.42, "droplets", "result"],
    ["q2", "Starting from an alkali?", 0.72, 0.28, undefined, "decision"],
    ["tit", "Titration", 0.88, 0.52, "beaker", "result"],
    ["q3", "Does a suitable metal react?", 0.5, 0.64, undefined, "decision"],
    ["met", "Acid + metal, filter", 0.2, 0.92, "shovel", "result"],
    ["base", "Acid + base or carbonate", 0.76, 0.92, "testTube", "result"],
  ],
  [
    ["q1", "ppt", "No"],
    ["q1", "q2", "Yes"],
    ["q2", "tit", "Yes"],
    ["q2", "q3", "No"],
    ["q3", "met", "Yes"],
    ["q3", "base", "No"],
  ],
  [
    [
      "Soluble or not?",
      "Insoluble salts are made by precipitation; soluble salts are crystallised from solution.",
    ],
    [
      "Alkali available?",
      "Salts of sodium, potassium and ammonium are made by titration because the reaction has no solid to filter.",
    ],
    [
      "Metal or base?",
      "Moderately reactive metals (Mg, Zn, Fe) react with acid; otherwise use an insoluble base or carbonate in excess and filter.",
    ],
  ],
  {
    aspect: 1.1,
    caption: "A decision tree for choosing how to prepare a salt.",
  },
);

const solublePrep = makeConcept({
  slug: "preparing-soluble-salts",
  title: "Preparing soluble salts",
  summary:
    "Prepare soluble salts from acid with a metal, an insoluble base or carbonate, or by titration, and choose the right method.",
  lesson: {
    objectives: [
      "Describe the preparation of a soluble salt from a metal, a base or a carbonate with excess solid and filtration",
      "Describe the titration method for salts of alkalis",
      "Explain evaporation and crystallisation",
      "Choose a suitable preparation method for a given salt",
    ],
    explanation: [
      "Acid + metal: a moderately reactive metal such as zinc or magnesium is added to the dilute acid until no more bubbles form and some metal remains (excess). The excess is filtered off, and the filtrate is the salt solution. Very reactive metals (potassium, sodium) are too dangerous and unreactive metals (copper) do not react with dilute acid.",
      "Acid + insoluble base or carbonate: copper(II) oxide, zinc oxide or a carbonate such as zinc carbonate is added in excess to warm dilute acid. Using excess ensures all the acid is used up and the salt is not contaminated by acid. The excess solid is removed by filtration. The filtrate is the salt solution.",
      "Titration: sodium, potassium and ammonium salts cannot be made by the excess method because their bases are soluble, so excess cannot be filtered. The exact volume of acid that neutralises a measured volume of alkali is found using an indicator. The reaction is then repeated without the indicator, so the salt is pure.",
      "To get crystals, the salt solution is heated to evaporate some water until it is saturated. The test is to dip a cold glass rod into the solution: crystals on the rod show saturation. The solution is then left to cool slowly, so large crystals form. They are filtered, washed with a little cold distilled water and dried. Heating to dryness would destroy the water of crystallisation.",
    ],
    keyFacts: [
      {
        title: "Excess solid",
        statement:
          "An excess of metal, insoluble base or carbonate is used so that all the acid reacts; the excess is filtered off.",
      },
      {
        title: "Titration",
        statement:
          "Used for soluble salts made from alkalis; no excess solid can be filtered.",
      },
      {
        title: "Crystallisation",
        statement:
          "Evaporate to saturation, cool slowly, filter and dry the crystals.",
      },
    ],
    workedExample: {
      problem:
        "8.0 g of copper(II) oxide (CuO, Mr = 80) reacts completely with excess dilute sulfuric acid to form copper(II) sulfate (CuSO₄, Mr = 160). Calculate the maximum mass of copper(II) sulfate formed.",
      steps: [
        "Moles of CuO = 8.0 ÷ 80 = 0.10 mol.",
        "CuO + H₂SO₄ → CuSO₄ + H₂O: ratio 1 : 1, so 0.10 mol CuSO₄.",
        "Mass = 0.10 × 160 = 16 g.",
      ],
      answer: "16 g",
    },
    commonMistakes: [
      "Adding too little solid so that acid remains in the final salt solution",
      "Heating the solution to dryness instead of only to the saturation point",
      "Forgetting to filter off the excess solid before crystallising",
    ],
    realLifeLink:
      "Copper(II) sulfate crystals, a blue salt, are used as a fungicide on coffee and tomato plants in Kenyan farms, and zinc sulfate is added to livestock feeds as a mineral supplement.",
    diagrams: [copperFlow, methodTree],
  },
  principles: [
    {
      kind: "principle",
      title: "Use excess solid",
      statement:
        "An excess of insoluble reactant ensures all the acid is used and can be removed by filtration.",
    },
    {
      kind: "formula",
      title: "Moles from mass",
      statement: "$n=\\frac{m}{M_r}$.",
    },
  ],
  questions: [
    vq({
      key: "chem10-salt-7",
      difficulty: "foundation",
      prompt:
        "In preparing copper(II) sulfate crystals, why is copper(II) oxide added until some remains unreacted?",
      diagram: copperFlow,
      answer: mcq(
        [
          "To make sure all the acid has reacted",
          "To make the solution acidic",
          "To turn the solution black",
          "To speed up crystallisation",
        ],
        0,
      ),
      finalAnswer: "To make sure all the acid has reacted",
      steps: [
        s(
          "Excess base uses up all the acid",
          "The unreacted solid is filtered off, leaving no acid in the filtrate.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-8",
      difficulty: "foundation",
      prompt:
        "Use the decision tree. Which method is used to prepare sodium chloride, a soluble salt of an alkali?",
      diagram: methodTree,
      answer: mcq(
        ["Precipitation", "Titration", "Acid + metal", "Acid + insoluble base"],
        1,
      ),
      finalAnswer: "Titration",
      steps: [
        s(
          "Soluble salt made from an alkali",
          "Follow Yes then Yes on the tree to reach titration.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-9",
      difficulty: "standard",
      prompt:
        "One step in the method for preparing copper(II) sulfate crystals is missing (marked ?). What should it be?",
      diagram: flow("Preparing copper(II) sulfate crystals", [
        [
          "Warm the dilute sulfuric acid",
          "The acid is warmed gently in a beaker.",
        ],
        [
          "Add copper(II) oxide in excess",
          "The black solid is added until some remains.",
        ],
        ["?"],
        [
          "Evaporate to saturation",
          "Heat the filtrate until crystals form on a cold glass rod.",
        ],
        ["Cool and filter the crystals", "Dry between filter papers."],
      ]),
      answer: mcq(
        [
          "Add water to the mixture",
          "Filter off the excess copper(II) oxide",
          "Boil the mixture to dryness",
          "Add more acid",
        ],
        1,
      ),
      finalAnswer: "Filter off the excess copper(II) oxide",
      steps: [
        s(
          "Unreacted solid must be removed",
          "Filtration separates it from the salt solution.",
          "B1",
        ),
        s(
          "Before evaporating",
          "Only the blue filtrate is crystallised.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-10",
      difficulty: "standard",
      prompt:
        "Calculate the maximum mass of copper(II) sulfate (Mr = 160) formed when 8.0 g of copper(II) oxide (Mr = 80) reacts completely with excess dilute sulfuric acid.",
      answer: num(16, "g", 0.1),
      finalAnswer: "16 g",
      steps: [
        s("Moles CuO = 8.0 ÷ 80 = 0.10", "Moles = mass ÷ Mr.", "M1"),
        s("Moles CuSO₄ = 0.10", "Ratio 1 : 1.", "B1"),
        s("Mass = 0.10 × 160 = 16 g", "Mass = moles × Mr.", "A1"),
      ],
    }),
    vq({
      key: "chem10-salt-11",
      difficulty: "standard",
      prompt:
        "Why is zinc, and not potassium or copper, suitable for preparing a sulfate from dilute sulfuric acid? Complete the table (the ? cell).",
      diagram: table(
        ["Metal", "Reaction with dilute sulfuric acid"],
        [
          ["Potassium", "Explosive"],
          ["Zinc", "?"],
          ["Copper", "No reaction"],
        ],
        undefined,
        "Reactivity with dilute acid",
      ),
      answer: mcq(
        [
          "Moderate, steady bubbling",
          "Violent explosion",
          "No reaction",
          "Colour change only",
        ],
        0,
      ),
      finalAnswer: "Moderate, steady bubbling",
      steps: [
        s(
          "Zinc is moderately reactive",
          "It reacts steadily and safely, giving zinc sulfate and hydrogen.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-12",
      difficulty: "advanced",
      prompt:
        "To prepare pure sodium chloride crystals by titration, the neutralisation is repeated without the indicator. Why?",
      diagram: indicatorQ("phenolphthalein", [
        { name: "Titration end point", pH: 7 },
      ]),
      answer: mcq(
        [
          "The indicator would contaminate the salt",
          "The indicator reacts with the crystals",
          "The indicator makes the acid stronger",
          "The indicator is not needed for the crystals to form",
        ],
        0,
      ),
      finalAnswer: "The indicator would contaminate the salt",
      steps: [
        s(
          "Use the exact volumes found in the first titration",
          "No indicator is needed the second time.",
          "B1",
        ),
        s(
          "Indicator would remain as an impurity",
          "Only pure salt solution is crystallised.",
          "B1",
        ),
      ],
    }),
  ],
});

const precipitationUses = makeConcept({
  slug: "precipitation-and-uses-of-salts",
  title: "Precipitation and uses of salts",
  summary:
    "Prepare insoluble salts by precipitation and describe the uses of salts, including trona from Lake Magadi.",
  lesson: {
    objectives: [
      "Prepare an insoluble salt by mixing two soluble salts (precipitation)",
      "Write the word and ionic equation for a precipitation reaction",
      "State uses of common salts in homes, farms and industry",
    ],
    explanation: [
      "An insoluble salt is made by precipitation. Two soluble salts are chosen so that when their solutions are mixed, the ions of the insoluble salt come together and form a solid called a precipitate. For example, barium chloride solution + sodium sulfate solution → barium sulfate (a white precipitate) + sodium chloride solution.",
      "The procedure has four steps: mix the two solutions, filter to collect the precipitate on filter paper, wash the residue with distilled water to remove soluble impurities, then dry it in a warm oven or between filter papers. Precipitation is quick and does not need excess solids or heating.",
      "Some precipitates have colours that identify the ions. Lead(II) nitrate + potassium iodide gives yellow lead(II) iodide. Silver nitrate + sodium chloride gives white silver chloride. Copper(II) sulfate + sodium hydroxide gives pale blue copper(II) hydroxide.",
      "Salts have many uses. Sodium chloride flavours and preserves food. Sodium carbonate (washing soda) is used in glass-making, soap-making and water softening, and it is obtained as trona from Lake Magadi in Kenya. Calcium sulfate is used as plaster of Paris for setting broken bones. Ammonium nitrate, ammonium sulfate and NPK are fertilizers. Copper(II) sulfate is a fungicide, and barium sulfate is used in X-ray 'barium meals'.",
    ],
    keyFacts: [
      {
        title: "Precipitate",
        statement: "An insoluble solid formed when two solutions are mixed.",
      },
      {
        title: "Precipitation steps",
        statement: "Mix, filter, wash with distilled water, then dry.",
      },
      {
        title: "Trona",
        statement:
          "Lake Magadi's trona is sodium carbonate, used in glass, soap and detergents.",
      },
    ],
    workedExample: {
      problem:
        "Suggest two solutions to prepare lead(II) iodide and state its colour.",
      steps: [
        "Lead(II) iodide is insoluble, so use precipitation.",
        "Choose soluble salts: lead(II) nitrate solution and potassium iodide solution.",
        "The precipitate of lead(II) iodide is yellow; potassium nitrate stays in solution.",
      ],
      answer: "Lead(II) nitrate + potassium iodide; yellow precipitate",
    },
    commonMistakes: [
      "Choosing an insoluble reactant: both starting salts must be soluble",
      "Forgetting to wash the precipitate with distilled water",
      "Heating the precipitate strongly when drying it",
    ],
    realLifeLink:
      "Lake Magadi in Kajiado produces trona, which is processed into soda ash. This is used by Kenyan industries in making glass, soap and detergents.",
    diagrams: [
      flow("Preparing an insoluble salt by precipitation", [
        [
          "Mix two solutions",
          "Mix solutions of two soluble salts so that a precipitate forms.",
          "beaker",
        ],
        [
          "Filter",
          "Pour the mixture through filter paper to collect the precipitate.",
          "search",
        ],
        [
          "Wash",
          "Wash the residue with distilled water to remove soluble impurities.",
          "droplets",
        ],
        [
          "Dry",
          "Dry the precipitate in a warm oven or between filter papers.",
          "check",
        ],
      ]),
      table(
        ["Salt", "Name or source", "Use"],
        [
          [
            "Sodium chloride",
            "Common salt; sea salt",
            "Flavouring and preserving food",
          ],
          [
            "Sodium carbonate",
            "Trona, Lake Magadi",
            "Glass, soap and detergents",
          ],
          ["Calcium sulfate", "Gypsum", "Plaster of Paris for casts"],
          ["Ammonium nitrate", "Fertilizer", "Supplies nitrogen to crops"],
          ["Copper(II) sulfate", "Blue crystals", "Fungicide on crops"],
        ],
        "Uses of some salts",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Precipitation",
      statement:
        "Mixing two soluble salts can give an insoluble salt as a precipitate.",
    },
    {
      kind: "property",
      title: "Ionic equation",
      statement: "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s).",
    },
  ],
  questions: [
    vq({
      key: "chem10-salt-13",
      difficulty: "foundation",
      prompt:
        "What name is given to an insoluble solid formed when two solutions are mixed?",
      answer: text("precipitate", "a precipitate", "ppt"),
      finalAnswer: "A precipitate",
      steps: [
        s(
          "Precipitate",
          "This is the term for an insoluble solid formed in a solution.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-14",
      difficulty: "foundation",
      prompt:
        "Trona from Lake Magadi is mostly sodium carbonate. Use the table to state one use of sodium carbonate.",
      diagram: table(
        ["Salt", "Use"],
        [
          ["Sodium chloride", "Flavouring and preserving food"],
          ["Sodium carbonate", "Glass, soap and detergents"],
          ["Calcium sulfate", "Plaster of Paris"],
        ],
      ),
      answer: text(
        "glass",
        "soap",
        "detergents",
        "glass making",
        "making glass",
        "making soap",
        "water softening",
      ),
      finalAnswer: "Making glass, soap or detergents",
      steps: [s("Any one correct use", "Glass, soap or detergents.", "B1")],
    }),
    vq({
      key: "chem10-salt-15",
      difficulty: "standard",
      prompt:
        "Which pair of solutions should be mixed to prepare barium sulfate, an insoluble salt?",
      answer: mcq(
        [
          "Barium carbonate + sulfuric acid",
          "Barium chloride + sodium sulfate",
          "Barium sulfate + water",
          "Barium metal + dilute sulfuric acid",
        ],
        1,
      ),
      finalAnswer: "Barium chloride + sodium sulfate",
      steps: [
        s(
          "Both reactants must be soluble",
          "Barium chloride and sodium sulfate are soluble.",
          "B1",
        ),
        s(
          "Barium sulfate forms as a precipitate",
          "Sodium chloride remains dissolved.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-salt-16",
      difficulty: "standard",
      prompt:
        "0.020 mol of barium sulfate (BaSO₄) is produced in a precipitation reaction. Calculate its mass (Ba = 137, S = 32, O = 16).",
      answer: num(4.66, "g", 0.02),
      finalAnswer: "4.66 g",
      steps: [
        s("Mr of BaSO₄ = 137 + 32 + 64 = 233", "Add the atomic masses.", "M1"),
        s("Mass = 0.020 × 233", "Mass = moles × Mr.", "M1"),
        s("= 4.66 g", "State the answer with the unit.", "A1"),
      ],
    }),
    vq({
      key: "chem10-salt-17",
      difficulty: "standard",
      prompt:
        "A step is missing (?) in the method for preparing an insoluble salt. What is it?",
      diagram: flow("Preparing an insoluble salt", [
        ["Mix two soluble salt solutions", "A precipitate forms."],
        ["Filter the mixture", "The precipitate stays on the filter paper."],
        ["?"],
        ["Dry the precipitate", "Use a warm oven or filter papers."],
      ]),
      answer: mcq(
        [
          "Boil the residue",
          "Wash the residue with distilled water",
          "Add more acid",
          "Evaporate the filtrate to dryness",
        ],
        1,
      ),
      finalAnswer: "Wash the residue with distilled water",
      steps: [
        s(
          "Washing removes soluble impurities",
          "Left-over salt solution is rinsed off.",
          "B1",
        ),
        s("Done before drying", "Gives a pure product.", "B1"),
      ],
    }),
    vq({
      key: "chem10-salt-18",
      difficulty: "advanced",
      prompt:
        "Lead(II) nitrate solution is added to potassium iodide solution. State the colour of the precipitate and name it.",
      diagram: table(
        ["Reactants", "Precipitate formed", "Colour"],
        [["Lead(II) nitrate + potassium iodide", "?", "?"]],
      ),
      answer: text(
        "yellow lead(ii) iodide",
        "lead(ii) iodide, yellow",
        "lead iodide yellow",
        "yellow lead iodide",
        "lead(ii) iodide yellow",
        "yellow, lead(ii) iodide",
      ),
      finalAnswer: "Yellow lead(II) iodide",
      steps: [
        s("Lead(II) iodide is insoluble", "Pb²⁺ + 2I⁻ → PbI₂.", "B1"),
        s("The precipitate is yellow", "Colour of lead(II) iodide.", "B1"),
      ],
    }),
  ],
});

const introSalts: SubStrandSeed = {
  slug: "introduction-to-salts",
  title: "Introduction to Salts",
  description:
    "What salts are, solubility rules, preparing soluble and insoluble salts, crystallisation and the uses of salts.",
  concepts: [saltsSolubility, solublePrep, precipitationUses],
};

export const physicalChemistry: StrandSeed = {
  slug: "physical-chemistry",
  title: "Physical Chemistry",
  subStrands: [acidsAndBases, introSalts],
};

/* ================================================================== */
/* ORGANIC CHEMISTRY: Introduction to organic chemistry                */
/* ================================================================== */

const alkaneTable = table(
  ["Alkane", "Molecular formula", "Number of C atoms", "Mr"],
  [
    ["Methane", "CH₄", "1", "16"],
    ["Ethane", "C₂H₆", "2", "30"],
    ["Propane", "C₃H₈", "3", "44"],
    ["Butane", "C₄H₁₀", "4", "58"],
  ],
  "The first four alkanes",
);

const biogasFlow = flow("How biogas is made", [
  [
    "Collect waste",
    "Cow dung, kitchen waste and crop residues are mixed with water.",
    "worm",
  ],
  [
    "Feed the digester",
    "The slurry is put in an airtight tank (digester) with no oxygen.",
    "box",
  ],
  [
    "Bacteria break it down",
    "Bacteria decompose the waste without oxygen (anaerobic decomposition).",
    "bacteria",
  ],
  [
    "Gas collects",
    "Methane-rich biogas collects at the top of the tank.",
    "cloud",
  ],
  [
    "Use the biogas",
    "Piped to a stove or lamp for cooking and lighting; the slurry is a fertilizer.",
    "flame",
  ],
]);

const carbonHydrocarbons = makeConcept({
  slug: "carbon-and-hydrocarbons",
  title: "Carbon and hydrocarbons",
  summary:
    "Describe why carbon forms so many compounds, define hydrocarbons and name their natural sources.",
  lesson: {
    objectives: [
      "Explain why carbon forms a very large number of compounds",
      "Define organic chemistry and a hydrocarbon",
      "State the sources of hydrocarbons, crude oil and biogas",
    ],
    explanation: [
      "Organic chemistry is the study of carbon compounds, apart from simple ones such as carbon dioxide, carbonates and oxides of carbon. Carbon has four electrons in its outer shell and forms four covalent bonds. It can join to other carbon atoms in long chains, branched chains and rings, so it forms millions of compounds.",
      "A hydrocarbon is a compound that contains only carbon and hydrogen atoms. Methane, CH₄, is the simplest hydrocarbon. Compounds that also contain other elements, such as ethanol (C₂H₅OH, which has oxygen), are not hydrocarbons. Hydrocarbons are mostly used as fuels and as raw materials for making plastics, detergents and medicines.",
      "The main source of hydrocarbons is crude oil (petroleum), a thick dark mixture of hydrocarbons found under rocks. It formed over millions of years from the remains of tiny sea organisms that were buried and heated under pressure. Natural gas, mostly methane, is found with crude oil. These are fossil fuels and they are non-renewable.",
      "Biogas is a renewable source of methane. Bacteria break down animal dung and plant waste in an airtight digester without oxygen, producing a gas that is about 60 percent methane and about 40 percent carbon dioxide. Biogas is used for cooking and lighting in homes and schools, and the left-over slurry is used as manure.",
    ],
    keyFacts: [
      {
        title: "Hydrocarbon",
        statement: "A compound containing only carbon and hydrogen.",
      },
      {
        title: "Carbon bonding",
        statement:
          "Carbon forms four covalent bonds and can make chains and rings.",
      },
      {
        title: "Sources",
        statement:
          "Crude oil and natural gas (fossil fuels); biogas (renewable).",
      },
    ],
    workedExample: {
      problem:
        "Calculate the percentage by mass of carbon in methane, CH₄ (C = 12, H = 1).",
      diagram: alkaneTable,
      steps: [
        "Mr of CH₄ = 12 + 4 = 16.",
        "Mass of carbon = 12.",
        "Percentage = 12 ÷ 16 × 100 = 75 percent.",
      ],
      answer: "75 percent",
    },
    commonMistakes: [
      "Calling any compound with carbon a hydrocarbon: ethanol has oxygen and is not a hydrocarbon",
      "Saying biogas is a fossil fuel",
      "Thinking carbon forms only two bonds",
    ],
    realLifeLink:
      "Many Kenyan homes in Nyeri and Kiambu use biogas from cow dung for cooking, while the petrol and diesel that power matatus come from crude oil.",
    diagrams: [biogasFlow, alkaneTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Hydrocarbon",
      statement: "A compound made of carbon and hydrogen only.",
    },
    {
      kind: "property",
      title: "Valency of carbon",
      statement: "Carbon forms four covalent bonds.",
    },
  ],
  questions: [
    vq({
      key: "chem10-org-1",
      difficulty: "foundation",
      prompt: "A hydrocarbon is a compound that contains:",
      answer: mcq(
        [
          "Carbon and oxygen only",
          "Hydrogen and oxygen only",
          "Carbon and hydrogen only",
          "Carbon, hydrogen and oxygen",
        ],
        2,
      ),
      finalAnswer: "Carbon and hydrogen only",
      steps: [
        s(
          "Definition of a hydrocarbon",
          "Only carbon and hydrogen atoms.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-2",
      difficulty: "foundation",
      prompt:
        "How many covalent bonds does each carbon atom form in organic compounds?",
      diagram: alkaneTable,
      answer: num(4),
      finalAnswer: "4",
      steps: [
        s(
          "Four electrons in the outer shell",
          "Carbon shares all four to form four bonds.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-3",
      difficulty: "standard",
      prompt: "Which compound in the table is NOT a hydrocarbon?",
      diagram: table(
        ["Option", "Formula", "Name"],
        [
          ["A", "CH₄", "Methane"],
          ["B", "C₂H₆", "Ethane"],
          ["C", "C₂H₅OH", "Ethanol"],
          ["D", "C₃H₈", "Propane"],
        ],
      ),
      answer: mcq(["A", "B", "C", "D"], 2),
      finalAnswer: "C",
      steps: [
        s("Ethanol contains oxygen", "Hydrocarbons have only C and H.", "B1"),
        s("The others contain C and H only", "So they are hydrocarbons.", "B1"),
      ],
    }),
    vq({
      key: "chem10-org-4",
      difficulty: "standard",
      prompt: "Name the fossil fuel that is the main source of hydrocarbons.",
      answer: text("crude oil", "petroleum", "oil", "natural gas"),
      finalAnswer: "Crude oil (petroleum)",
      steps: [s("Crude oil", "It is a mixture of hydrocarbons.", "B1")],
    }),
    vq({
      key: "chem10-org-5",
      difficulty: "standard",
      prompt:
        "Biogas is produced in an airtight digester. Which gas is the main component of biogas?",
      diagram: biogasFlow,
      answer: mcq(["Oxygen", "Methane", "Nitrogen", "Hydrogen"], 1),
      finalAnswer: "Methane",
      steps: [
        s(
          "Bacteria break down waste without oxygen",
          "The gas produced is mostly methane.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-6",
      difficulty: "advanced",
      prompt:
        "Calculate the percentage by mass of hydrogen in ethane, C₂H₆ (C = 12, H = 1).",
      diagram: alkaneTable,
      answer: num(20, "%", 0.1),
      finalAnswer: "20 percent",
      steps: [
        s("Mr of C₂H₆ = 24 + 6 = 30", "Add atomic masses.", "M1"),
        s("Hydrogen mass = 6", "Six hydrogen atoms.", "B1"),
        s("6 ÷ 30 × 100 = 20 percent", "Percentage by mass.", "A1"),
      ],
    }),
  ],
});

const alkanes = makeConcept({
  slug: "alkanes-and-homologous-series",
  title: "Alkanes and the homologous series",
  summary:
    "Name and write the formulae of alkanes from methane to butane, and use the general formula CnH2n+2.",
  lesson: {
    objectives: [
      "Name the first four alkanes and write their molecular formulae",
      "Use the general formula CₙH₂ₙ₊₂",
      "Define a homologous series and describe its features",
    ],
    explanation: [
      "Alkanes are hydrocarbons in which all the bonds between carbon atoms are single bonds. They are called saturated hydrocarbons because each carbon holds the maximum number of hydrogen atoms. The names end in -ane: methane (1 carbon), ethane (2), propane (3) and butane (4).",
      "The general formula of alkanes is CₙH₂ₙ₊₂, where n is the number of carbon atoms. For n = 1 this gives CH₄; for n = 2, C₂H₆; for n = 3, C₃H₈; and for n = 4, C₄H₁₀. The formula can be used to predict the formula of any alkane, for example hexane (n = 6) is C₆H₁₄.",
      "The alkanes form a homologous series, a family of compounds with the same general formula and similar chemical properties. Each member differs from the next by a CH₂ group, and the physical properties change gradually. As the molecules get bigger, the boiling points rise, so methane and ethane are gases, while larger alkanes are liquids and then solids.",
      "Alkanes burn in air and are fairly unreactive towards acids and alkalis. Methane is the main gas in biogas and natural gas. Propane and butane are the gases in liquefied petroleum gas (LPG) used in cooking cylinders, and butane is also used in lighters.",
    ],
    keyFacts: [
      {
        title: "General formula",
        statement: "Alkanes have the general formula CₙH₂ₙ₊₂.",
      },
      {
        title: "Homologous series",
        statement:
          "Same general formula, similar chemical properties, each member differs by CH₂.",
      },
      {
        title: "First four alkanes",
        statement: "Methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.",
      },
    ],
    workedExample: {
      problem:
        "An alkane has 5 carbon atoms. Use the general formula to write its molecular formula and calculate its Mr (C = 12, H = 1).",
      steps: [
        "Number of hydrogen atoms = 2n + 2 = 2(5) + 2 = 12.",
        "The formula is C₅H₁₂ (pentane).",
        "Mr = (5 × 12) + (12 × 1) = 72.",
      ],
      answer: "C₅H₁₂, Mr = 72",
    },
    commonMistakes: [
      "Writing CₙH₂ₙ instead of CₙH₂ₙ₊₂ for alkanes",
      "Calling alkanes unsaturated: they are saturated",
      "Forgetting that the difference between neighbouring alkanes is CH₂, not CH",
    ],
    realLifeLink:
      "The cooking gas cylinder you buy in Kisumu or Nairobi holds mainly propane and butane, both alkanes, kept liquid under pressure.",
    diagrams: [
      alkaneTable,
      img(
        IMG.labApparatus,
        "Laboratory apparatus",
        "Apparatus used to study the properties of hydrocarbons.",
      ),
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "General formula of alkanes",
      statement: "$\\text{C}_n\\text{H}_{2n+2}$.",
    },
    {
      kind: "definition",
      title: "Homologous series",
      statement:
        "A family of organic compounds with the same general formula and similar chemical properties.",
    },
  ],
  questions: [
    vq({
      key: "chem10-org-7",
      difficulty: "foundation",
      prompt: "What is the molecular formula of propane?",
      diagram: alkaneTable,
      answer: mcq(["CH₄", "C₂H₆", "C₃H₈", "C₄H₁₀"], 2),
      finalAnswer: "C₃H₈",
      steps: [
        s("Propane has 3 carbon atoms", "2n + 2 = 8 hydrogen atoms.", "B1"),
      ],
    }),
    vq({
      key: "chem10-org-8",
      difficulty: "foundation",
      prompt: "How many hydrogen atoms are in a molecule of butane?",
      diagram: alkaneTable,
      answer: num(10),
      finalAnswer: "10",
      steps: [s("Butane has n = 4, so H = 2(4) + 2", "Use CₙH₂ₙ₊₂.", "B1")],
    }),
    vq({
      key: "chem10-org-9",
      difficulty: "standard",
      prompt: "Name the alkane with the molecular formula C₂H₆.",
      diagram: alkaneTable,
      answer: text("ethane"),
      finalAnswer: "Ethane",
      steps: [s("Two carbon atoms", "The prefix eth- means 2.", "B1")],
    }),
    vq({
      key: "chem10-org-10",
      difficulty: "standard",
      prompt:
        "Calculate the relative molecular mass of butane, C₄H₁₀ (C = 12, H = 1).",
      diagram: alkaneTable,
      answer: num(58),
      finalAnswer: "58",
      steps: [
        s("C: 4 × 12 = 48", "Mass of carbon.", "M1"),
        s("H: 10 × 1 = 10; 48 + 10 = 58", "Add them.", "A1"),
      ],
    }),
    vq({
      key: "chem10-org-11",
      difficulty: "standard",
      prompt:
        "Study the table of Mr values. What is the difference between successive alkanes?",
      diagram: table(
        ["Alkane", "Formula", "Mr"],
        [
          ["Methane", "CH₄", "16"],
          ["Ethane", "C₂H₆", "30"],
          ["Propane", "C₃H₈", "44"],
          ["Difference", "?", "14"],
        ],
      ),
      answer: mcq(["CH", "CH₂", "CH₃", "C₂H₂"], 1),
      finalAnswer: "CH₂",
      steps: [
        s("Mr increases by 14", "12 + 2 = 14", "M1"),
        s(
          "This is the mass of CH₂",
          "So each member differs by a CH₂ group.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-12",
      difficulty: "advanced",
      prompt:
        "An alkane has a relative molecular mass of 86 (C = 12, H = 1). How many carbon atoms does one molecule contain?",
      diagram: alkaneTable,
      answer: num(6),
      finalAnswer: "6",
      steps: [
        s("$12n+(2n+2)=86$", "Mr from the general formula CₙH₂ₙ₊₂.", "M1"),
        s("$14n=84$", "Simplify.", "M1"),
        s("n = 6 (hexane, C₆H₁₄)", "Solve for n.", "A1"),
      ],
    }),
  ],
});

const refineryNet = net(
  "Fractional distillation of crude oil",
  [
    ["crude", "Heated crude oil", 0.1, 0.5, "fuel"],
    ["col", "Fractionating column", 0.45, 0.5, "factory", "process"],
    ["gas", "Refinery gases (LPG)", 0.88, 0.08, "flame", "result"],
    ["pet", "Petrol", 0.88, 0.28, "car", "result"],
    ["ker", "Kerosene", 0.88, 0.5, "plug", "result"],
    ["die", "Diesel", 0.88, 0.72, "tractor", "result"],
    ["bit", "Bitumen", 0.88, 0.92, "layers", "result"],
  ],
  [
    ["crude", "col", "Vapour enters"],
    ["col", "gas", "Top: lowest bp"],
    ["col", "pet"],
    ["col", "ker"],
    ["col", "die"],
    ["col", "bit", "Bottom: highest bp"],
  ],
  [
    [
      "Heat the crude oil",
      "Crude oil is heated in a furnace and most of it turns to vapour.",
    ],
    [
      "Vapour rises up the column",
      "The column is hot at the bottom and cooler at the top.",
    ],
    [
      "Fractions condense",
      "Each hydrocarbon condenses where the temperature equals its boiling point.",
    ],
    [
      "Collect fractions",
      "Small molecules with low boiling points leave at the top; large ones leave at the bottom.",
    ],
  ],
  {
    aspect: 1.15,
    caption:
      "Fractions with small molecules leave at the top, with large molecules at the bottom.",
  },
);

const fractionsTable = table(
  ["Fraction", "Size of molecules", "Boiling point", "Use"],
  [
    ["Refinery gases", "Smallest", "Lowest", "Cooking gas (LPG)"],
    ["Petrol", "Small", "Low", "Fuel for cars"],
    ["Kerosene", "Medium", "Medium", "Jet fuel and paraffin lamps"],
    ["Diesel", "Large", "High", "Fuel for lorries and matatus"],
    ["Bitumen", "Largest", "Highest", "Tarmac for roads"],
  ],
  "Fractions of crude oil",
);

const crudeOilCombustion = makeConcept({
  slug: "crude-oil-and-combustion",
  title: "Crude oil and combustion",
  summary:
    "Describe fractional distillation of crude oil and the complete and incomplete combustion of hydrocarbons.",
  lesson: {
    objectives: [
      "Describe how crude oil is separated into fractions by fractional distillation",
      "State the uses of the main fractions",
      "Write equations for complete and incomplete combustion of alkanes",
    ],
    explanation: [
      "Crude oil is a mixture of many hydrocarbons with different boiling points. It is separated into groups of hydrocarbons called fractions by fractional distillation. The crude oil is heated until it vaporises and enters a tall fractionating column that is hot at the bottom and cooler at the top.",
      "As the vapours rise up the column they cool and each fraction condenses at the level where the temperature is just below its boiling point. Fractions with small molecules and low boiling points (refinery gases, petrol) leave near the top. Fractions with large molecules and high boiling points (diesel, fuel oil, bitumen) leave near the bottom. Each fraction is still a mixture, but its molecules are similar in size.",
      "Complete combustion of a hydrocarbon in plenty of oxygen produces carbon dioxide and water, and releases a large amount of heat energy: CH₄ + 2O₂ → CO₂ + 2H₂O. A blue, clean flame is produced. This is why alkanes are good fuels.",
      "In a limited supply of oxygen, combustion is incomplete. Carbon monoxide, a poisonous gas, and soot (carbon) form with water, and the flame is yellow and smoky. For example 2CH₄ + 3O₂ → 2CO + 4H₂O. Burning fuels also releases carbon dioxide, a greenhouse gas that adds to global warming.",
    ],
    keyFacts: [
      {
        title: "Fractional distillation",
        statement:
          "Separates crude oil into fractions by differences in boiling point.",
      },
      {
        title: "Complete combustion",
        statement: "Hydrocarbon + oxygen → carbon dioxide + water + heat.",
      },
      {
        title: "Incomplete combustion",
        statement: "Limited oxygen gives carbon monoxide and soot.",
      },
    ],
    workedExample: {
      problem:
        "Methane burns completely: CH₄ + 2O₂ → CO₂ + 2H₂O. What volume of oxygen is needed to burn 10 dm³ of methane, measured at the same temperature and pressure?",
      steps: [
        "Equal volumes of gases contain equal moles, so the volume ratio equals the mole ratio.",
        "CH₄ : O₂ = 1 : 2.",
        "Volume of O₂ = 2 × 10 = 20 dm³.",
      ],
      answer: "20 dm³",
    },
    commonMistakes: [
      "Saying crude oil is separated by differences in melting point or solubility",
      "Placing the fractions with the biggest molecules at the top of the column",
      "Forgetting that carbon monoxide is poisonous and forms in a poorly ventilated room",
    ],
    realLifeLink:
      "A charcoal jiko used in a closed room in a Kisumu home can produce carbon monoxide through incomplete burning, which is why cooking areas need good ventilation.",
    diagrams: [refineryNet, fractionsTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Fractional distillation",
      statement:
        "Components of a mixture with different boiling points are separated as they condense at different levels.",
    },
    {
      kind: "law",
      title: "Complete combustion",
      statement: "Hydrocarbon + oxygen → carbon dioxide + water.",
    },
  ],
  questions: [
    vq({
      key: "chem10-org-13",
      difficulty: "foundation",
      prompt:
        "Crude oil is separated into fractions by fractional distillation. This works because the fractions have different:",
      diagram: refineryNet,
      answer: mcq(
        [
          "Colours",
          "Boiling points",
          "Densities of the vapours only",
          "Melting points",
        ],
        1,
      ),
      finalAnswer: "Boiling points",
      steps: [
        s(
          "Different hydrocarbons condense at different temperatures",
          "The separation is based on boiling points.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-14",
      difficulty: "foundation",
      prompt: "Which fraction leaves the fractionating column at the top?",
      diagram: refineryNet,
      answer: mcq(["Bitumen", "Diesel", "Refinery gases", "Kerosene"], 2),
      finalAnswer: "Refinery gases",
      steps: [
        s(
          "Smallest molecules have the lowest boiling points",
          "They stay as gases until the cool top.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-15",
      difficulty: "standard",
      prompt:
        "The flow chart of the column has one fraction missing (?). Which fraction is it?",
      diagram: net(
        "Fractions in the column",
        [
          ["col", "Fractionating column", 0.1, 0.5, "factory", "process"],
          ["gas", "Refinery gases", 0.85, 0.08, "flame", "result"],
          ["pet", "Petrol", 0.85, 0.3, "car", "result"],
          ["q", "?", 0.85, 0.52, undefined, "result"],
          ["die", "Diesel", 0.85, 0.74, "tractor", "result"],
          ["bit", "Bitumen", 0.85, 0.94, "layers", "result"],
        ],
        [
          ["col", "gas"],
          ["col", "pet"],
          ["col", "q"],
          ["col", "die"],
          ["col", "bit"],
        ],
        [
          [
            "Order of fractions",
            "Boiling points rise from the top to the bottom of the column.",
          ],
        ],
        { aspect: 1.1 },
      ),
      answer: mcq(["Kerosene", "Methane", "Ethanol", "Water"], 0),
      finalAnswer: "Kerosene",
      steps: [
        s(
          "Between petrol and diesel in boiling point",
          "Kerosene is the fraction used for jet fuel.",
          "B1",
        ),
        s(
          "Order by boiling point",
          "Kerosene condenses between petrol and diesel.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-16",
      difficulty: "standard",
      prompt:
        "Methane burns completely: CH₄ + 2O₂ → CO₂ + 2H₂O. What volume of oxygen is needed to burn 10 dm³ of methane at the same temperature and pressure?",
      answer: num(20, "dm³", 0.1),
      finalAnswer: "20 dm³",
      steps: [
        s(
          "Volume ratio = mole ratio = CH₄ : O₂ = 1 : 2",
          "Gas volumes are proportional to moles.",
          "M1",
        ),
        s("2 × 10 = 20 dm³", "Multiply.", "A1"),
      ],
    }),
    vq({
      key: "chem10-org-17",
      difficulty: "standard",
      prompt:
        "A charcoal jiko burns in a closed room with little air. Which poisonous gas can form?",
      diagram: img(
        IMG.fireSafety,
        "Fire safety",
        "Fuels need enough air and ventilation to burn safely.",
      ),
      answer: mcq(
        ["Carbon dioxide", "Carbon monoxide", "Oxygen", "Water vapour"],
        1,
      ),
      finalAnswer: "Carbon monoxide",
      steps: [
        s(
          "Incomplete combustion in limited oxygen",
          "Forms the poisonous gas carbon monoxide.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-org-18",
      difficulty: "advanced",
      prompt:
        "Propane burns completely: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Calculate the mass of carbon dioxide formed when 4.4 g of propane (Mr = 44) burns completely (CO₂ Mr = 44).",
      diagram: alkaneTable,
      answer: num(13.2, "g", 0.05),
      finalAnswer: "13.2 g",
      steps: [
        s("Moles of propane = 4.4 ÷ 44 = 0.10", "Moles = mass ÷ Mr.", "M1"),
        s("Moles CO₂ = 3 × 0.10 = 0.30", "Mole ratio 1 : 3.", "M1"),
        s("Mass = 0.30 × 44 = 13.2 g", "Mass = moles × Mr.", "A1"),
      ],
    }),
  ],
});

const introOrganic: SubStrandSeed = {
  slug: "introduction-to-organic-chemistry",
  title: "Introduction to Organic Chemistry",
  description:
    "Carbon and its compounds, hydrocarbons, alkanes and the homologous series, crude oil, biogas and combustion.",
  concepts: [carbonHydrocarbons, alkanes, crudeOilCombustion],
};

export const organicChemistry: StrandSeed = {
  slug: "organic-chemistry",
  title: "Organic Chemistry",
  subStrands: [introOrganic],
};
