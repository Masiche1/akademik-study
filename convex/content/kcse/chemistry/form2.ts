import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseChemF2ExpandA } from "./form2_expand_a.ts";
import { kcseChemF2ExpandB } from "./form2_expand_b.ts";

/* KCSE Form 2 Chemistry — old 8-4-4 syllabus.
 * Covers: electronic configuration and the periodic table trends,
 * ionic/covalent/metallic bonding, and an introduction to acids,
 * bases and salts. */

/* ------------------------------------------------------------------ */
/* Atomic structure & periodic table                                    */
/* ------------------------------------------------------------------ */

const electronicConfiguration = makeConcept({
  slug: "electronic-configuration",
  title: "Electronic configuration",
  summary:
    "Write electronic configurations using shell notation and noble-gas shorthand, and relate configuration to group and period.",
  lesson: {
    objectives: [
      "Write electronic configurations in shell notation",
      "Use noble-gas shorthand notation",
      "Relate configuration to group number, period and valency electrons",
    ],
    explanation: [
      "Electrons occupy energy levels (shells) around the nucleus. Each shell holds a maximum number of electrons: shell 1 holds 2, shell 2 holds 8, shell 3 holds 8 (at this level). The configuration is written as numbers separated by commas or dots: sodium (11 electrons) is 2,8,1.",
      "Noble-gas (or core) notation writes the configuration using the nearest noble gas: sodium is [Ne]3s1 meaning neon's configuration plus one electron in the third shell. For Form 2, shell notation is sufficient; noble-gas notation is introduced for elements beyond the first 20.",
      "The group number (for main-group elements) equals the number of electrons in the outer shell — sodium 2,8,1 is in Group 1. The period number equals the number of occupied shells — sodium is in Period 3. The outer-shell electrons are the valency electrons and determine chemical behaviour.",
    ],
    keyFacts: [
      {
        title: "Shell capacities",
        statement: "Shell 1: 2 electrons; shell 2: 8; shell 3: 8 (s-level).",
      },
      {
        title: "Notation",
        statement: "2,8,1 style; [Ne]3s1 noble-gas shorthand.",
      },
      {
        title: "Group & period",
        statement:
          "Group = outer-shell electrons (main group); period = number of shells.",
      },
      {
        title: "Valency electrons",
        statement: "Outer-shell electrons determine chemical properties.",
      },
    ],
    workedExample: {
      problem:
        "Write the electronic configuration of chlorine (17 electrons) and state its group and period.",
      steps: [
        "Fill shells: 2, then 8, then 7 remaining → 2,8,7.",
        "7 outer-shell electrons → Group 7; 3 shells → Period 3.",
      ],
      answer: "2,8,7 — Group 7, Period 3.",
    },
    commonMistakes: [
      "Putting more than 8 electrons in shell 2 or 3",
      "Confusing group number with period number",
      "Forgetting that group number = outer-shell electrons",
    ],
    realLifeLink:
      "Elements in the same group have similar chemical properties because they have the same number of valency electrons — that's why Group 1 metals react similarly.",
  },
  principles: [
    {
      kind: "convention",
      title: "Shell notation",
      statement:
        "Write electrons per shell as 2,8,x — shell 1 max 2, shells 2–3 max 8 at this level.",
    },
    {
      kind: "principle",
      title: "Periodic position",
      statement:
        "Main-group number = valency electrons; period = number of occupied shells.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-chem-conf-01",
      difficulty: "foundation",
      prompt: "Write the electronic configuration of sodium (11 electrons).",
      answer: { type: "text", accepted: ["2,8,1", "2.8.1", "2, 8, 1"] },
      finalAnswer: "2,8,1.",
      steps: [
        s(
          "Fill shell 1 with 2, shell 2 with 8, remaining 1 in shell 3.",
          "Fill shells in order.",
          "M1",
        ),
        s("Configuration = 2,8,1.", "State the configuration.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-chem-conf-02",
      difficulty: "foundation",
      prompt:
        "How many electrons are in the outer shell of an element with configuration 2,8,7?",
      answer: { type: "numeric", value: 7 },
      finalAnswer: "7 electrons.",
      steps: [
        s("Outer shell = last number = 7.", "Read the last shell.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f2-chem-conf-03",
      difficulty: "standard",
      prompt:
        "An element has configuration 2,8,8,2. State its group number, period and the number of valency electrons.",
      answer: {
        type: "text",
        accepted: [
          "Group 2, Period 4, 2 valency electrons",
          "group 2 period 4, 2 valence electrons",
          "G2 P4, 2 valency e-",
        ],
      },
      finalAnswer: "Group 2, Period 4, 2 valency electrons.",
      steps: [
        s(
          "Outer shell = 2 → Group 2; 4 shells → Period 4.",
          "Apply group/period rules.",
          "M1",
        ),
        s(
          "Valency electrons = outer-shell electrons = 2.",
          "Identify valency electrons.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-chem-conf-04",
      difficulty: "advanced",
      prompt:
        "Explain why elements in the same group of the periodic table have similar chemical properties.",
      answer: {
        type: "text",
        accepted: [
          "they have the same number of valency (outer-shell) electrons, which determine chemical behaviour",
          "same outer-shell electron count means similar bonding behaviour",
          "chemical properties depend on valency electrons; group members share the same number",
        ],
      },
      finalAnswer:
        "Elements in the same group have the same number of valency (outer-shell) electrons, and chemical properties are determined by how these electrons are gained, lost or shared — so group members behave similarly.",
      steps: [
        s(
          "Group = outer-shell electron count.",
          "Recall the relationship.",
          "B1",
        ),
        s(
          "Valency electrons control reactivity.",
          "Explain similar properties.",
          "A1",
        ),
      ],
    }),
  ],
});

const periodicTrends = makeConcept({
  slug: "periodic-table-trends",
  title: "Trends in the periodic table",
  summary:
    "Describe trends in atomic size, metallic character and reactivity down groups and across periods.",
  lesson: {
    objectives: [
      "Describe how atomic size changes down a group and across a period",
      "Describe trends in metallic character and non-metallic character",
      "Explain the reactivity trends of Group 1 and Group 7 elements",
    ],
    explanation: [
      "Atomic size increases down a group because each element adds a new electron shell further from the nucleus. Across a period, atomic size decreases because the nuclear charge increases while electrons are added to the same shell, pulling them closer.",
      "Metallic character increases down a group and decreases across a period — elements on the left and bottom are the most metallic. Non-metallic character increases across a period towards Group 7 and up groups. This is why Group 1 contains the most reactive metals and Group 7 the most reactive non-metals.",
      "Group 1 metals become more reactive down the group: they lose their single valency electron more easily as atomic size increases (the outer electron is further from the nucleus and more shielded). Group 7 halogens become less reactive down the group: they gain one electron less readily as the larger atom holds its electrons less tightly and the incoming electron is further away.",
    ],
    keyFacts: [
      {
        title: "Atomic size",
        statement: "Increases down a group, decreases across a period.",
      },
      {
        title: "Metallic character",
        statement: "Increases down a group, decreases across a period.",
      },
      {
        title: "Group 1 reactivity",
        statement:
          "Increases down the group — outer electron lost more easily.",
      },
      {
        title: "Group 7 reactivity",
        statement: "Decreases down the group — electron gained less easily.",
      },
    ],
    workedExample: {
      problem: "Why is potassium more reactive than sodium?",
      steps: [
        "Potassium is below sodium in Group 1.",
        "Its outer electron is in a higher shell, further from the nucleus and more shielded, so it is lost more easily — greater reactivity.",
      ],
      answer:
        "Potassium loses its outer electron more easily, so it is more reactive.",
    },
    commonMistakes: [
      "Thinking all metals react the same way — reactivity varies down the group",
      "Confusing the trends for metals and non-metals",
      "Forgetting that halogens become LESS reactive down the group",
    ],
    realLifeLink:
      "Alkali metals like sodium and potassium react violently with water; halogens like chlorine and iodine are used as disinfectants — reactivity trends explain safe handling.",
  },
  principles: [
    {
      kind: "principle",
      title: "Atomic size trend",
      statement: "Increases down a group; decreases across a period.",
    },
    {
      kind: "principle",
      title: "Reactivity trends",
      statement:
        "Group 1 reactivity increases down; Group 7 reactivity decreases down.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-chem-trend-01",
      difficulty: "foundation",
      prompt:
        "Does atomic size increase or decrease down a group of the periodic table?",
      answer: {
        type: "text",
        accepted: ["increases", "it increases down a group", "increase"],
      },
      finalAnswer: "Atomic size increases down a group.",
      steps: [
        s("Each element adds a new shell.", "Reason for the trend.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f2-chem-trend-02",
      difficulty: "foundation",
      prompt: "Which is more reactive: lithium or potassium? Explain briefly.",
      answer: {
        type: "text",
        accepted: [
          "potassium — it is lower in Group 1 and loses its outer electron more easily",
          "potassium is more reactive because its outer electron is further from the nucleus",
          "potassium — greater atomic size means easier electron loss",
        ],
      },
      finalAnswer:
        "Potassium is more reactive: it is lower in Group 1, so its outer electron is further from the nucleus and shielded, making it easier to lose.",
      steps: [
        s(
          "Potassium is below lithium in Group 1.",
          "Position in the group.",
          "B1",
        ),
        s(
          "Larger size → easier electron loss → more reactive.",
          "Apply the trend.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-chem-trend-03",
      difficulty: "standard",
      prompt:
        "Describe the trend in metallic character across Period 3 from sodium to chlorine.",
      answer: {
        type: "text",
        accepted: [
          "metallic character decreases from sodium to chlorine",
          "it decreases across the period — sodium is most metallic, chlorine least",
          "decreases left to right across the period",
        ],
      },
      finalAnswer:
        "Metallic character decreases across Period 3 from sodium (most metallic) to chlorine (least metallic).",
      steps: [
        s("Metals on left, non-metals on right.", "Position trend.", "B1"),
        s(
          "Metallic character decreases across a period.",
          "State the trend.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-chem-trend-04",
      difficulty: "advanced",
      prompt: "Explain why fluorine is more reactive than iodine.",
      answer: {
        type: "text",
        accepted: [
          "fluorine is smaller and holds its electrons more tightly, so it gains an electron more readily than iodine",
          "smaller atom → stronger attraction for the incoming electron → more reactive",
          "fluorine's smaller size makes electron gain easier, so it is more reactive",
        ],
      },
      finalAnswer:
        "Fluorine is smaller than iodine, so its nucleus attracts an incoming electron more strongly — it gains an electron more easily and is therefore more reactive.",
      steps: [
        s("Fluorine is above iodine in Group 7.", "Position.", "B1"),
        s(
          "Smaller size → stronger electron attraction → easier electron gain.",
          "Explain reactivity.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Chemical bonding                                                     */
/* ------------------------------------------------------------------ */

const chemicalBonding = makeConcept({
  slug: "chemical-bonding",
  title: "Chemical bonding",
  summary:
    "Describe ionic, covalent and metallic bonding, the structures they form and the properties that result.",
  lesson: {
    objectives: [
      "Describe ionic bonding and the structure of ionic compounds",
      "Describe covalent bonding and simple molecular structures",
      "Describe metallic bonding and the properties of metals",
    ],
    explanation: [
      "Ionic bonding occurs between metals and non-metals: the metal atom loses electrons to form a positive ion, the non-metal gains them to form a negative ion, and the opposite charges attract in a giant ionic lattice. Ionic compounds (like NaCl) have high melting points, conduct electricity when molten or dissolved, and are usually soluble in water.",
      "Covalent bonding occurs between non-metals: atoms share pairs of electrons to achieve stable electron configurations. Simple molecular substances (H2O, CO2, O2) have weak forces between molecules, giving low melting points and poor conductivity. Giant covalent structures like diamond and graphite have very high melting points; graphite conducts electricity along its layers.",
      "Metallic bonding occurs between metal atoms: positive metal ions sit in a 'sea' of delocalised electrons. This explains why metals conduct electricity and heat, are malleable and ductile, and have high melting points (except mercury, which is liquid).",
    ],
    keyFacts: [
      {
        title: "Ionic",
        statement:
          "Metal + non-metal; electron transfer; giant ionic lattice; conducts when molten/dissolved.",
      },
      {
        title: "Covalent",
        statement:
          "Non-metal + non-metal; shared electron pairs; simple molecules or giant structures.",
      },
      {
        title: "Metallic",
        statement:
          "Metal atoms in a sea of delocalised electrons; conducts, malleable.",
      },
    ],
    workedExample: {
      problem:
        "Explain why sodium chloride conducts electricity when dissolved in water but not as a solid.",
      steps: [
        "In solid NaCl, ions are held in fixed positions in the lattice — no free charged particles.",
        "When dissolved, the ions are free to move and carry charge — hence conductivity.",
      ],
      answer:
        "Free-moving ions in solution conduct; fixed ions in the solid do not.",
    },
    commonMistakes: [
      "Saying ionic compounds conduct as solids — they do not",
      "Confusing covalent bonding with hydrogen bonding",
      "Thinking all covalent substances are gases — diamond is a giant covalent solid",
    ],
    realLifeLink:
      "Salt dissolves and conducts in solution; copper wires conduct via metallic bonding; diamond's hardness and graphite's lubricating properties come from giant covalent structures.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ionic bond",
      statement:
        "Electrostatic attraction between oppositely charged ions formed by electron transfer.",
    },
    {
      kind: "definition",
      title: "Covalent bond",
      statement: "Sharing of electron pairs between non-metal atoms.",
    },
    {
      kind: "definition",
      title: "Metallic bond",
      statement:
        "Attraction between positive metal ions and a sea of delocalised electrons.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-chem-bond-01",
      difficulty: "foundation",
      prompt: "What type of bond forms between sodium and chlorine?",
      answer: {
        type: "text",
        accepted: ["ionic bond", "ionic", "ionic bonding"],
      },
      finalAnswer:
        "Ionic bonding — sodium loses an electron, chlorine gains it.",
      steps: [
        s("Metal + non-metal.", "Identify the elements.", "B1"),
        s("Electron transfer → ionic bond.", "Name the bond.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-chem-bond-02",
      difficulty: "foundation",
      prompt: "Describe how a covalent bond forms.",
      answer: {
        type: "text",
        accepted: [
          "two non-metal atoms share a pair of electrons",
          "atoms share electron pairs to achieve stable configurations",
          "sharing of electrons between non-metal atoms",
        ],
      },
      finalAnswer:
        "A covalent bond forms when two non-metal atoms share a pair of electrons so each achieves a stable electron configuration.",
      steps: [s("Sharing, not transfer.", "Covalent vs ionic.", "B1")],
    }),
    vq({
      key: "kcse-f2-chem-bond-03",
      difficulty: "standard",
      prompt: "Explain why metals are good conductors of electricity.",
      answer: {
        type: "text",
        accepted: [
          "metals have a sea of delocalised electrons that are free to move and carry charge",
          "delocalised electrons in the metallic lattice carry electric current",
          "free-moving delocalised electrons conduct electricity",
        ],
      },
      finalAnswer:
        "Metals contain a 'sea' of delocalised electrons that are free to move through the lattice and carry electric charge — hence they conduct electricity well.",
      steps: [
        s(
          "Metallic bonding = ions + delocalised electrons.",
          "Structure.",
          "B1",
        ),
        s("Free electrons carry charge.", "Explain conductivity.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-chem-bond-04",
      difficulty: "advanced",
      prompt:
        "Diamond and graphite are both forms of carbon. Explain why diamond is hard but graphite is soft and slippery.",
      answer: {
        type: "text",
        accepted: [
          "diamond has a giant 3D covalent lattice where each carbon is bonded to four others; graphite has layered hexagonal sheets with weak forces between layers that slide",
          "diamond's tetrahedral lattice is rigid; graphite's layers are held by weak van der Waals forces",
          "diamond = rigid 3D network; graphite = weakly bonded layers",
        ],
      },
      finalAnswer:
        "Diamond has a giant three-dimensional covalent lattice in which every carbon is strongly bonded to four neighbours, making it extremely hard. Graphite consists of flat hexagonal layers held together only by weak forces, so the layers slide over each other — making it soft and slippery (and able to conduct along the layers).",
      steps: [
        s(
          "Compare the two structures.",
          "Giant covalent lattice vs layered.",
          "B1",
        ),
        s(
          "Strong 3D bonds = hard; weak interlayer forces = slippery.",
          "Link structure to property.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Acids, bases and salts                                               */
/* ------------------------------------------------------------------ */

const acidsBasesSalts = makeConcept({
  slug: "acids-bases-and-salts",
  title: "Acids, bases and salts",
  summary:
    "Define acids and bases, describe indicators and the pH scale, and write equations for neutralization reactions.",
  lesson: {
    objectives: [
      "Define acids and bases and give examples",
      "Describe the action of indicators and the pH scale",
      "Write equations for neutralization reactions",
    ],
    explanation: [
      "Acids are substances that produce hydrogen ions (H+) in water — they are corrosive, have a sour taste and turn blue litmus red. Common acids: hydrochloric acid (HCl) in the stomach, sulfuric acid (H2SO4) in car batteries, nitric acid (HNO3), ethanoic acid (CH3COOH) in vinegar. Bases are substances that produce hydroxide ions (OH-) in water — they feel slippery, turn red litmus blue. Alkalis are soluble bases like sodium hydroxide (NaOH) and potassium hydroxide (KOH).",
      "Indicators show whether a substance is acidic or basic: litmus paper (blue→red for acid, red→blue for base), universal indicator and pH paper give approximate pH, and phenolphthalein is colourless in acid but pink in alkali. The pH scale runs 0–14: below 7 acidic, 7 neutral, above 7 basic/alkaline.",
      "Neutralization is the reaction of an acid with a base to form a salt and water: acid + base → salt + water. For example HCl + NaOH → NaCl + H2O, and H2SO4 + 2KOH → K2SO4 + 2H2O. The salt formed depends on the acid and base used — hydrochloric acid gives chlorides, sulfuric acid gives sulfates, nitric acid gives nitrates.",
    ],
    keyFacts: [
      {
        title: "Acids",
        statement: "Produce H+ ions; corrosive; turn blue litmus red; pH < 7.",
      },
      {
        title: "Bases/alkalis",
        statement: "Produce OH- ions; alkalis are soluble bases; pH > 7.",
      },
      {
        title: "Indicators",
        statement: "Litmus, universal indicator, phenolphthalein.",
      },
      {
        title: "Neutralization",
        statement: "Acid + base → salt + water.",
      },
    ],
    workedExample: {
      problem:
        "Write the equation for the reaction of sulfuric acid with sodium hydroxide.",
      steps: [
        "H2SO4 + NaOH → Na2SO4 + H2O — balance: 2 NaOH needed.",
        "H2SO4 + 2NaOH → Na2SO4 + 2H2O.",
      ],
      answer: "H2SO4 + 2NaOH → Na2SO4 + 2H2O.",
    },
    commonMistakes: [
      "Calling all bases alkalis — only soluble bases are alkalis",
      "Forgetting to balance the equation",
      "Thinking pH 7 is acidic — it is neutral",
    ],
    realLifeLink:
      "Antacids neutralize excess stomach acid; farmers add lime (calcium hydroxide) to acidic soil; soap is basic and neutralizes acids on skin.",
  },
  principles: [
    {
      kind: "definition",
      title: "Acid",
      statement:
        "A substance that produces hydrogen ions (H+) in water; pH < 7.",
    },
    {
      kind: "definition",
      title: "Base/alkali",
      statement:
        "A substance that produces hydroxide ions (OH-) in water; alkalis are soluble bases, pH > 7.",
    },
    {
      kind: "formula",
      title: "Neutralization",
      statement: "Acid + base → salt + water.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-chem-ab-01",
      difficulty: "foundation",
      prompt: "What happens to blue litmus paper in an acid?",
      answer: { type: "text", accepted: ["it turns red", "turns red", "red"] },
      finalAnswer: "Blue litmus turns red in an acid.",
      steps: [s("Acids turn blue litmus red.", "Indicator action.", "B1")],
    }),
    vq({
      key: "kcse-f2-chem-ab-02",
      difficulty: "foundation",
      prompt: "Name two common acids found in the laboratory or home.",
      answer: {
        type: "text",
        accepted: [
          "hydrochloric acid and sulfuric acid",
          "HCl and H2SO4",
          "hydrochloric acid, sulfuric acid, nitric acid, ethanoic acid",
          "ethanoic acid (vinegar) and hydrochloric acid",
        ],
      },
      finalAnswer:
        "Any two of: hydrochloric acid (HCl), sulfuric acid (H2SO4), nitric acid (HNO3), ethanoic acid (CH3COOH).",
      steps: [s("Name two acids.", "Examples of acids.", "B1")],
    }),
    vq({
      key: "kcse-f2-chem-ab-03",
      difficulty: "standard",
      prompt:
        "Write the equation for the reaction between hydrochloric acid and potassium hydroxide.",
      answer: {
        type: "text",
        accepted: [
          "HCl + KOH → KCl + H2O",
          "HCl + KOH -> KCl + H2O",
          "HCl+KOH=KCl+H2O",
        ],
      },
      finalAnswer: "HCl + KOH → KCl + H2O.",
      steps: [
        s("Acid + base → salt + water.", "Neutralization pattern.", "M1"),
        s("Salt = KCl (potassium chloride).", "Identify the salt.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-chem-ab-04",
      difficulty: "advanced",
      prompt:
        "A farmer finds his soil is too acidic for crops. Suggest a substance he could add and explain why it works.",
      answer: {
        type: "text",
        accepted: [
          "add lime (calcium hydroxide) or calcium carbonate — it is a base that neutralizes the acid in the soil",
          "calcium hydroxide neutralizes the excess acid, raising the pH",
          "add slaked lime or crushed limestone to neutralize soil acidity",
        ],
      },
      finalAnswer:
        "Add lime (calcium hydroxide, Ca(OH)2) or calcium carbonate — these are bases that neutralize the excess acid in the soil, raising its pH to a level suitable for crops.",
      steps: [
        s("Soil too acidic needs a base.", "Identify the problem.", "B1"),
        s(
          "Base neutralizes acid → salt + water, raising pH.",
          "Explain the remedy.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 2 Chemistry seed, kept separate from CBE grades. */
export const kcseChemistryForm2: GradeSeed = {
  subject: "kcse-chemistry",
  grade: 2,
  strands: [
    {
      slug: "atomic-structure-and-periodic-table",
      title: "Atomic Structure and the Periodic Table",
      subStrands: [
        {
          slug: "electronic-configuration",
          title: "Electronic configuration",
          description:
            "Shell notation, noble-gas shorthand and group/period relationships.",
          concepts: [electronicConfiguration],
        },
        {
          slug: "periodic-table-trends",
          title: "Periodic table trends",
          description: "Atomic size, metallic character and reactivity trends.",
          concepts: [periodicTrends],
        },
      ],
    },
    {
      slug: "chemical-bonding",
      title: "Chemical Bonding",
      subStrands: [
        {
          slug: "types-of-bonds",
          title: "Types of bonds",
          description:
            "Ionic, covalent and metallic bonding and their properties.",
          concepts: [chemicalBonding],
        },
      ],
    },
    {
      slug: "acids-bases-and-salts",
      title: "Acids, Bases and Salts",
      subStrands: [
        {
          slug: "acids-bases-and-neutralization",
          title: "Acids, bases and neutralization",
          description:
            "Definitions, indicators, pH scale and neutralization reactions.",
          concepts: [acidsBasesSalts],
        },
      ],
    },
    ...kcseChemF2ExpandA,
    ...kcseChemF2ExpandB,
  ],
};
