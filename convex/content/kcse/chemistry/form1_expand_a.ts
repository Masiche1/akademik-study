import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 Chemistry — expansion A.
 * Covers: classification of matter (elements, compounds, mixtures,
 * physical vs chemical change), ions and valency, balancing chemical
 * equations, acids/bases/indicators, neutralisation and salts. */

const pureSubstancesAndMixtures = makeConcept({
  slug: "elements-compounds-and-mixtures",
  title: "Elements, compounds and mixtures",
  summary:
    "Distinguish elements, compounds and mixtures; classify changes as physical or chemical; and use melting point to test purity.",
  lesson: {
    objectives: [
      "Define element, compound and mixture and give examples",
      "Distinguish homogeneous from heterogeneous mixtures",
      "Classify changes and properties as physical or chemical",
      "Explain how melting point is used to test purity",
    ],
    explanation: [
      "An element is a pure substance made of only one type of atom, e.g. oxygen, iron or carbon. A compound is a pure substance formed when two or more elements combine chemically in a fixed ratio, e.g. water H2O, carbon dioxide CO2, sodium chloride NaCl. A mixture is a physical combination of two or more substances that can be separated by physical means.",
      "Mixtures are classified as homogeneous (uniform throughout, e.g. salt solution, air, alloys) or heterogeneous (different parts visible, e.g. soil, granite, oil and water). A pure substance has sharp melting and boiling points; a mixture melts over a range of temperatures. This is why melting point is used to test purity: a pure compound melts at one fixed temperature.",
      "Physical changes alter appearance or state without forming new substances — melting, boiling, dissolving, crushing. Chemical changes form new substances with different properties — rusting, burning, souring of milk. Physical properties include colour, state, density, melting point and conductivity; chemical properties describe how a substance reacts, e.g. flammability and acidity.",
    ],
    keyFacts: [
      {
        title: "Element",
        statement: "A pure substance of one type of atom only.",
      },
      {
        title: "Compound",
        statement:
          "A pure substance of two or more elements chemically combined in a fixed ratio.",
      },
      {
        title: "Homogeneous mixture",
        statement: "Uniform throughout, e.g. salt solution, air.",
      },
      {
        title: "Physical vs chemical change",
        statement:
          "Physical changes make no new substance; chemical changes do.",
      },
      {
        title: "Purity test",
        statement:
          "A pure substance melts at a sharp fixed temperature; a mixture melts over a range.",
      },
    ],
    workedExample: {
      problem:
        "A student melts a white solid and finds it melts over the range 60-75 C. Is it pure?",
      steps: [
        "A pure substance has a sharp melting point.",
        "A range of 60-75 C indicates a mixture melting progressively.",
      ],
      answer:
        "No — it is a mixture because it melts over a range of temperatures.",
    },
    commonMistakes: [
      "Calling a solution a compound — dissolved salt is a mixture",
      "Thinking dissolving is a chemical change — it is physical",
      "Believing all mixtures look uneven — solutions are homogeneous mixtures",
    ],
    realLifeLink:
      "Checking the purity of a drug or food additive by measuring its melting point protects consumers from adulterated products.",
  },
  principles: [
    {
      kind: "definition",
      title: "Element",
      statement: "A pure substance consisting of only one type of atom.",
    },
    {
      kind: "definition",
      title: "Compound",
      statement:
        "A pure substance of two or more elements chemically combined in a fixed ratio.",
    },
    {
      kind: "definition",
      title: "Mixture",
      statement:
        "A physical combination of two or more substances, separable by physical means.",
    },
    {
      kind: "property",
      title: "Physical change",
      statement:
        "A change in appearance or state with no formation of new substances.",
    },
    {
      kind: "property",
      title: "Chemical change",
      statement: "A change that forms new substances with new properties.",
    },
  ],
  questions: [
    q1(
      "kcchem-a-mat-01",
      "foundation",
      "Which of the following is an element?",
      mcq(["Water", "Oxygen", "Salt", "Air"], 1),
      "Oxygen — it is made of only one type of atom.",
      [
        "An element contains only one type of atom; water is a compound, salt a compound and air a mixture.",
      ],
    ),
    q1(
      "kcchem-a-mat-02",
      "foundation",
      "Define a compound.",
      text([
        "two or more elements chemically combined in a fixed ratio",
        "a pure substance formed when elements combine chemically",
        "elements joined chemically in fixed proportions",
      ]),
      "A compound is a pure substance of two or more elements chemically combined in a fixed ratio.",
      ["Compounds have fixed composition unlike mixtures."],
    ),
    q1(
      "kcchem-a-mat-03",
      "foundation",
      "Which of these is a homogeneous mixture?",
      mcq(["Soil", "Oil and water", "Salt solution", "Granite"], 2),
      "Salt solution — it is uniform throughout.",
      [
        "Homogeneous mixtures look the same throughout; soil and granite are heterogeneous.",
      ],
    ),
    q1(
      "kcchem-a-mat-04",
      "foundation",
      "Which change is physical?",
      mcq(
        [
          "Rusting of iron",
          "Burning of paper",
          "Melting of ice",
          "Souring of milk",
        ],
        2,
      ),
      "Melting of ice — only the state changes, no new substance forms.",
      ["Physical changes do not form new substances; the others do."],
    ),
    q1(
      "kcchem-a-mat-05",
      "standard",
      "Give one example each of an element, a compound and a mixture found in the home.",
      text([
        "oxygen or iron; water or salt; air or salt water",
        "gold, water, air",
        "any correct element, compound and mixture",
      ]),
      "e.g. element: oxygen/iron; compound: water/salt; mixture: air/salt solution.",
      ["Recall one correct example for each category."],
    ),
    q1(
      "kcchem-a-mat-06",
      "standard",
      "Classify each as element, compound or mixture: (a) copper, (b) carbon dioxide, (c) milk.",
      text(["element; compound; mixture", "a element, b compound, c mixture"]),
      "Copper is an element, carbon dioxide a compound, milk a mixture.",
      [
        "Copper = one element; CO2 = two elements combined; milk = several substances mixed.",
      ],
    ),
    q1(
      "kcchem-a-mat-07",
      "standard",
      "Why is a pure substance easier to identify than a mixture using melting point?",
      text([
        "it melts at a sharp fixed temperature",
        "pure substances have a single melting point; mixtures melt over a range",
      ]),
      "A pure substance has a sharp, fixed melting point, while a mixture melts over a range of temperatures.",
      ["Fixed composition gives a fixed melting point."],
    ),
    q1(
      "kcchem-a-mat-08",
      "foundation",
      "Which is a chemical property of a substance?",
      mcq(["Melting point", "Density", "Flammability", "Colour"], 2),
      "Flammability — it describes how the substance reacts.",
      ["Chemical properties involve reactions; the others are physical."],
    ),
    q1(
      "kcchem-a-mat-09",
      "standard",
      "A student dissolves sugar in water. Is this a chemical change? Explain.",
      text([
        "no, it is physical — no new substance forms",
        "physical change; sugar can be recovered by evaporation",
      ]),
      "No — dissolving is a physical change; the sugar is still sugar and can be recovered by evaporating the water.",
      ["No new substance forms, so it is physical."],
    ),
    q1(
      "kcchem-a-mat-10",
      "advanced",
      "A white powder melts at 801 C. A second powder melts gradually between 700 and 830 C. Explain what this shows about each.",
      text([
        "first is pure with sharp melting point; second is a mixture",
        "pure compound vs mixture",
      ]),
      "The first powder is a pure substance (sharp melting point 801 C); the second is a mixture because it melts over a temperature range.",
      ["Sharp m.p. = pure; range = mixture."],
    ),
    q1(
      "kcchem-a-mat-11",
      "foundation",
      "Which of these is a heterogeneous mixture?",
      mcq(["Air", "Seawater", "A trail mix of nuts and raisins", "Vinegar"], 2),
      "A trail mix — its parts are visibly different.",
      ["Heterogeneous mixtures have visibly distinct parts."],
    ),
    q1(
      "kcchem-a-mat-12",
      "standard",
      "Why can elements not be broken down into simpler substances by chemical means?",
      text([
        "they contain only one type of atom",
        "an element has only one kind of atom; it cannot be simplified chemically",
      ]),
      "Because an element consists of only one type of atom, there is nothing simpler it can be broken into chemically.",
      ["Definition of an element."],
    ),
    q1(
      "kcchem-a-mat-13",
      "standard",
      "Distinguish between a physical property and a chemical property, giving one example of each.",
      text([
        "physical describes appearance/state without reaction; chemical describes reaction",
        "physical e.g. density; chemical e.g. flammability",
      ]),
      "A physical property is observed without changing the substance (e.g. density, melting point); a chemical property describes how it reacts (e.g. flammability).",
      ["Physical = no reaction; chemical = involves reaction."],
    ),
    q1(
      "kcchem-a-mat-14",
      "foundation",
      "Which of these is a compound?",
      mcq(["Helium", "Carbon dioxide", "Bronze", "River water"], 1),
      "Carbon dioxide — two elements chemically combined.",
      [
        "Compounds have fixed composition; bronze and river water are mixtures.",
      ],
    ),
    q1(
      "kcchem-a-mat-15",
      "advanced",
      "Explain why the composition of a compound is fixed but that of a mixture is not.",
      text([
        "elements in a compound combine in a fixed ratio by chemical bonds",
        "chemical combination fixes the ratio; mixtures mix in any proportion",
      ]),
      "In a compound, elements are joined by chemical bonds in a definite ratio; in a mixture the substances are only physically mixed and can combine in any proportion.",
      ["Chemical bonding fixes ratios; physical mixing does not."],
    ),
    q1(
      "kcchem-a-mat-16",
      "standard",
      "Classify each change as physical or chemical: (a) cooking an egg, (b) stretching a rubber band, (c) burning charcoal.",
      text(["chemical; physical; chemical"]),
      "Cooking an egg and burning charcoal are chemical; stretching a rubber band is physical.",
      ["New substances form in (a) and (c); only shape changes in (b)."],
    ),
    q1(
      "kcchem-a-mat-17",
      "foundation",
      "Which property is used to test the purity of a solid?",
      mcq(["Colour", "Melting point", "Odour", "Taste"], 1),
      "Melting point — a pure solid melts sharply at one temperature.",
      ["Purity is confirmed by a sharp melting point."],
    ),
    q1(
      "kcchem-a-mat-18",
      "standard",
      "Name two physical properties of a substance that can be measured in the laboratory.",
      text([
        "melting point and density",
        "boiling point, density, solubility, conductivity",
      ]),
      "Any two: melting point, boiling point, density, solubility, electrical conductivity.",
      ["Physical properties are measurable without reaction."],
    ),
    q1(
      "kcchem-a-mat-19",
      "advanced",
      "A mixture of iron filings and sulphur is heated strongly. The resulting product is a black solid that is not magnetic. Explain what happened.",
      text([
        "iron and sulphur reacted chemically to form iron sulphide",
        "a new compound formed — chemical change",
      ]),
      "Iron and sulphur underwent a chemical reaction to form iron sulphide, a new black non-magnetic compound — a chemical change, not a mixture.",
      ["New substance with new properties = chemical change."],
    ),
    q1(
      "kcchem-a-mat-20",
      "foundation",
      "Air is best described as...",
      mcq(
        [
          "a compound",
          "an element",
          "a homogeneous mixture",
          "a pure substance",
        ],
        2,
      ),
      "A homogeneous mixture — gases uniformly mixed.",
      ["Air contains nitrogen, oxygen and other gases mixed uniformly."],
    ),
    q1(
      "kcchem-a-mat-21",
      "standard",
      "State two differences between a compound and a mixture.",
      text([
        "compound has fixed ratio and needs chemical means to separate; mixture can be separated physically",
        "fixed composition vs variable; chemical vs physical separation",
      ]),
      "A compound has a fixed composition and is separated only by chemical means; a mixture has variable composition and is separated by physical means.",
      ["Composition and separation method are the key differences."],
    ),
    q1(
      "kcchem-a-mat-22",
      "standard",
      "Why is tap water classified as a mixture rather than a pure substance?",
      text([
        "it contains dissolved salts and other substances",
        "tap water has dissolved minerals and gases — it is not pure",
      ]),
      "Tap water contains dissolved salts, gases and other impurities, so it is a mixture, not a pure substance.",
      ["Impurities make it a mixture."],
    ),
    q1(
      "kcchem-a-mat-23",
      "foundation",
      "Which of the following is NOT a chemical change?",
      mcq(
        [
          "Burning of fuel",
          "Fermentation of milk",
          "Boiling of water",
          "Digestion of food",
        ],
        2,
      ),
      "Boiling of water — only a state change occurs.",
      ["Boiling produces steam, not a new substance."],
    ),
    q1(
      "kcchem-a-mat-24",
      "advanced",
      "A substance X has a sharp melting point of 80 C and cannot be separated by physical methods. Classify X and justify your answer.",
      text([
        "pure substance / compound — sharp m.p. and not physically separable",
        "a pure compound",
      ]),
      "X is a pure substance, most likely a compound — it melts at a sharp fixed temperature and cannot be separated by physical means.",
      ["Sharp m.p. + physical inseparability = pure compound."],
    ),
    q1(
      "kcchem-a-mat-25",
      "standard",
      "Explain why alloys such as bronze are mixtures even though they look uniform.",
      text([
        "their components can be separated and ratio varies; they are homogeneous mixtures",
        "metals physically mixed — homogeneous mixture",
      ]),
      "Alloys are homogeneous mixtures: the metals are physically mixed in variable proportions and can be separated by physical means, though they look uniform.",
      ["Uniform appearance does not make it a compound."],
    ),
    q1(
      "kcchem-a-mat-26",
      "foundation",
      "Which of these is a physical property?",
      mcq(
        [
          "Acidity",
          "Reactivity with acid",
          "Boiling point",
          "Tendency to rust",
        ],
        2,
      ),
      "Boiling point — it is measured without a reaction.",
      ["Physical properties do not involve chemical reaction."],
    ),
    q1(
      "kcchem-a-mat-27",
      "advanced",
      "Describe an experiment to show that air is a mixture, not a pure substance.",
      text([
        "liquefy air and show different fractions boil off at different temperatures; or show oxygen supports combustion while nitrogen does not",
        "fractional distillation of liquid air separates its components",
      ]),
      "Liquefy air and separate it by fractional distillation — nitrogen, oxygen and argon come off at different temperatures, proving it is a mixture.",
      ["Separation into components proves mixture."],
    ),
  ],
});

const ionsAndValency = makeConcept({
  slug: "ions-and-valency",
  title: "Ions and valency",
  summary:
    "Explain how atoms form ions, state the charges of common ions and use valency to write ionic formulae.",
  lesson: {
    objectives: [
      "Explain how atoms form positive and negative ions",
      "State the charges of common cations and anions",
      "Define valency and use it to write formulae of ionic compounds",
      "Distinguish ions from atoms",
    ],
    explanation: [
      "Atoms are electrically neutral because protons balance electrons. An ion forms when an atom gains or loses electrons. Losing electrons gives a positive ion (cation) with more protons than electrons; gaining electrons gives a negative ion (anion). For example, sodium loses one electron to form Na+ and chlorine gains one to form Cl-.",
      "Common cations: Na+ and K+ (valency 1), Mg2+ and Ca2+ (valency 2), Al3+ (valency 3), Fe2+ and Fe3+. Common anions: Cl- and Br- (valency 1), O2- and S2- (valency 2). Noble gases have stable full outer shells, so their ions are not easily formed. Group 1 metals form +1 ions, Group 2 form +2 ions, and Group 7 halogens form -1 ions.",
      "Valency is the combining power of an atom or ion — the charge it carries. To write the formula of an ionic compound, balance the charges so the total positive charge equals the total negative charge. Sodium chloride: Na+ and Cl- balance 1:1 giving NaCl. Magnesium chloride: Mg2+ needs two Cl- ions giving MgCl2. Aluminium oxide: 2 Al3+ balance 3 O2- giving Al2O3.",
    ],
    keyFacts: [
      {
        title: "Cation",
        statement: "A positively charged ion formed by losing electrons.",
      },
      {
        title: "Anion",
        statement: "A negatively charged ion formed by gaining electrons.",
      },
      {
        title: "Valency",
        statement:
          "The combining power or charge of an ion, e.g. Na+ = 1, Mg2+ = 2, Al3+ = 3.",
      },
      {
        title: "Group patterns",
        statement: "Group 1 → +1 ions, Group 2 → +2 ions, Group 7 → -1 ions.",
      },
    ],
    workedExample: {
      problem:
        "Write the formula of aluminium chloride using the charges Al3+ and Cl-.",
      steps: [
        "Aluminium ion is Al3+, chloride is Cl-.",
        "Three Cl- ions balance one Al3+: total charge 3+ and 3-.",
      ],
      answer: "AlCl3.",
    },
    commonMistakes: [
      "Writing the charge as a subscript inside the symbol — Na+ is correct, Na1+ is not standard",
      "Forgetting to balance charges — MgCl instead of MgCl2",
      "Thinking atoms are charged — neutral atoms have equal protons and electrons",
    ],
    realLifeLink:
      "Ionic compounds such as NaCl (table salt) and CaCO3 (limestone) are essential in food, construction and medicine.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ion",
      statement:
        "A charged atom or group of atoms formed by gaining or losing electrons.",
    },
    {
      kind: "definition",
      title: "Valency",
      statement:
        "The combining power of an atom or ion; equal to its charge for simple ions.",
    },
    {
      kind: "principle",
      title: "Charge balance",
      statement:
        "In an ionic compound the total positive charge equals the total negative charge.",
    },
  ],
  questions: [
    q1(
      "kcchem-a-ion-01",
      "foundation",
      "An ion is formed when an atom...",
      mcq(
        [
          "loses or gains protons",
          "loses or gains electrons",
          "loses or gains neutrons",
          "splits into two atoms",
        ],
        1,
      ),
      "An atom gains or loses electrons to form an ion.",
      ["Only electrons change number; protons and neutrons stay fixed."],
    ),
    q1(
      "kcchem-a-ion-02",
      "foundation",
      "What charge does a sodium ion Na+ carry, and how was it formed?",
      text(["positive; sodium lost one electron", "+1; by losing an electron"]),
      "Na+ is positive (+1), formed when a sodium atom loses one electron.",
      ["Loss of electron = positive ion."],
    ),
    q1(
      "kcchem-a-ion-03",
      "foundation",
      "Which of these is a negative ion?",
      mcq(["Na+", "Mg2+", "Cl-", "Ca2+"], 2),
      "Cl- — it gained an electron.",
      ["Chloride gained an electron and is negative."],
    ),
    q1(
      "kcchem-a-ion-04",
      "standard",
      "State the charge on each of these ions: K, Ca, Al, O.",
      text(["K+; Ca2+; Al3+; O2-", "K+ Ca2+ Al3+ O2-"]),
      "K+ , Ca2+ , Al3+ , O2- (charges +1, +2, +3, -2).",
      ["Group 1 → +1, Group 2 → +2, Group 3 → +3, Group 6 → -2."],
    ),
    q1(
      "kcchem-a-ion-05",
      "standard",
      "What is valency? Give the valency of magnesium.",
      text([
        "combining power or charge of an ion; magnesium = 2",
        "the charge an ion carries; Mg is 2",
      ]),
      "Valency is the combining power (charge) of an atom or ion; magnesium has valency 2.",
      ["Valency = charge for simple ions."],
    ),
    q1(
      "kcchem-a-ion-06",
      "standard",
      "Write the formula of potassium chloride.",
      text(["KCl", "KCl (potassium chloride)"]),
      "KCl — K+ and Cl- balance 1:1.",
      ["Both ions have charge magnitude 1, so 1:1 ratio."],
    ),
    q1(
      "kcchem-a-ion-07",
      "standard",
      "Write the formula of calcium oxide.",
      text(["CaO"]),
      "CaO — Ca2+ and O2- balance 1:1.",
      ["Equal charges of magnitude 2 give a 1:1 ratio."],
    ),
    q1(
      "kcchem-a-ion-08",
      "standard",
      "How many chloride ions are needed to balance one magnesium ion Mg2+?",
      num(2),
      "Two Cl- ions balance one Mg2+ (total -2).",
      ["Mg2+ needs two -1 charges: 2 × Cl-."],
    ),
    q1(
      "kcchem-a-ion-09",
      "foundation",
      "Atoms of Group 1 metals such as sodium tend to form ions with charge...",
      mcq(["-1", "+1", "+2", "0"], 1),
      "+1 — they lose one electron.",
      ["Group 1 metals lose one electron to fill their outer shell."],
    ),
    q1(
      "kcchem-a-ion-10",
      "standard",
      "Explain why a chloride ion Cl- is larger than a chlorine atom.",
      text([
        "it gained an electron, increasing electron-electron repulsion and shell size",
        "extra electron repels others, expanding the shell",
      ]),
      "Gaining an electron increases electron-electron repulsion, so the electron cloud expands and the ion becomes larger.",
      ["More electrons in same shell = larger ion."],
    ),
    q1(
      "kcchem-a-ion-11",
      "standard",
      "Write the formula of sodium oxide.",
      text(["Na2O"]),
      "Na2O — two Na+ ions balance one O2-.",
      ["2 × +1 balances -2."],
    ),
    q1(
      "kcchem-a-ion-12",
      "advanced",
      "Write the formula of aluminium sulphide and explain the ratio of ions.",
      text([
        "Al2S3 — two Al3+ balance three S2-",
        "Al2S3 because 2×3+ = 6+ and 3×2- = 6-",
      ]),
      "Al2S3 — two Al3+ ions (total +6) balance three S2- ions (total -6).",
      ["Balance total charges: 2 Al3+ = +6, 3 S2- = -6."],
    ),
    q1(
      "kcchem-a-ion-13",
      "foundation",
      "A cation is...",
      mcq(
        ["a negative ion", "a positive ion", "a neutral atom", "a molecule"],
        1,
      ),
      "A cation is a positively charged ion.",
      ["Cations are positive (formed by losing electrons)."],
    ),
    q1(
      "kcchem-a-ion-14",
      "standard",
      "How does the number of protons compare with electrons in (a) Na atom, (b) Na+ ion?",
      text([
        "Na: protons = electrons; Na+: more protons than electrons",
        "atom equal; ion has extra proton charge",
      ]),
      "In a neutral Na atom protons = electrons; in Na+ there is one more proton than electron, giving +1 charge.",
      ["Ionisation removes electrons only."],
    ),
    q1(
      "kcchem-a-ion-15",
      "advanced",
      "Predict the formula of the compound formed between magnesium and nitrogen, given Mg forms Mg2+ and nitrogen forms N3-.",
      text(["Mg3N2", "Mg3N2 — three Mg2+ balance two N3-"]),
      "Mg3N2 — three Mg2+ ions (total +6) balance two N3- ions (total -6).",
      ["Balance charges: 3 × +2 = 2 × -3 in magnitude."],
    ),
    q1(
      "kcchem-a-ion-16",
      "foundation",
      "Which ion has charge -1?",
      mcq(["O2-", "Cl-", "Mg2+", "Al3+"], 1),
      "Cl- — halogens gain one electron.",
      ["Chloride is a Group 7 ion with charge -1."],
    ),
    q1(
      "kcchem-a-ion-17",
      "standard",
      "Write the formula of potassium sulphate, given K+ and SO4 2-.",
      text(["K2SO4"]),
      "K2SO4 — two K+ ions balance the SO4 2- group.",
      ["2 × +1 balances -2."],
    ),
    q1(
      "kcchem-a-ion-18",
      "standard",
      "State two differences between an atom and an ion of the same element.",
      text([
        "ion has different number of electrons and is charged; atom is neutral",
        "charge and electron number differ",
      ]),
      "An atom is electrically neutral with equal protons and electrons; an ion has unequal numbers and carries a charge.",
      ["Charge and electron count are the differences."],
    ),
    q1(
      "kcchem-a-ion-19",
      "standard",
      "Why do ionic compounds conduct electricity when molten or in solution but not as solids?",
      text([
        "ions are free to move in melt/solution but fixed in solid lattice",
        "mobile ions carry current; fixed ions cannot",
      ]),
      "In the molten state or solution the ions are free to move and carry charge; in the solid they are held in fixed positions.",
      ["Conduction needs mobile charged particles."],
    ),
    q1(
      "kcchem-a-ion-20",
      "foundation",
      "The valency of oxygen in its compounds is usually...",
      mcq(["1", "2", "3", "4"], 1),
      "2 — oxygen forms O2- by gaining two electrons.",
      ["Oxygen needs two electrons to fill its outer shell."],
    ),
    q1(
      "kcchem-a-ion-21",
      "advanced",
      "An element X forms an ion X3+. Write the formula of its oxide and explain your answer.",
      text(["X2O3", "X2O3 — two X3+ balance three O2-"]),
      "X2O3 — two X3+ ions (total +6) balance three O2- ions (total -6).",
      ["Balance total charges of +3 and -2."],
    ),
    q1(
      "kcchem-a-ion-22",
      "standard",
      "Write the charges of these ions: Na, Mg, Al, Cl, O, S.",
      text(["Na+; Mg2+; Al3+; Cl-; O2-; S2-"]),
      "Na+, Mg2+, Al3+, Cl-, O2-, S2-.",
      ["Recall common ion charges."],
    ),
    q1(
      "kcchem-a-ion-23",
      "standard",
      "Explain why sodium metal is stored under oil.",
      text([
        "it reacts violently with air/moisture; oil prevents contact",
        "sodium is very reactive with oxygen and water",
      ]),
      "Sodium is a very reactive Group 1 metal that reacts vigorously with oxygen and moisture in air, so it is stored under oil to exclude air and water.",
      ["Reactivity requires exclusion of air/water."],
    ),
    q1(
      "kcchem-a-ion-24",
      "advanced",
      "Two ions P+ and Q2- combine. If 4 formula units contain 8 P ions, how many Q ions are there and what is the formula?",
      text(["4 Q ions; formula P2Q", "P2Q with 4 Q ions"]),
      "Charges balance as 2 P+ per Q2-, so the formula is P2Q. Four formula units contain 8 P+ ions and 4 Q2- ions.",
      ["2 P+ balance 1 Q2-, giving P2Q; 4 units have 8 P and 4 Q."],
    ),
    q1(
      "kcchem-a-ion-25",
      "foundation",
      "Gaining electrons forms a...",
      mcq(["cation", "anion", "molecule", "compound"], 1),
      "An anion — a negative ion.",
      ["Electron gain = negative charge = anion."],
    ),
    q1(
      "kcchem-a-ion-26",
      "standard",
      "Write the formula of iron(III) oxide given Fe3+ and O2-.",
      text(["Fe2O3"]),
      "Fe2O3 — two Fe3+ balance three O2-.",
      ["Balance +3 and -2 charges."],
    ),
    q1(
      "kcchem-a-ion-27",
      "advanced",
      "Explain why ionic compounds are usually solids with high melting points.",
      text([
        "strong electrostatic forces between ions in a lattice require much energy to break",
        "ionic bonds are strong — high melting point",
      ]),
      "Ions in the crystal lattice are held by strong electrostatic attractions; a large amount of energy is needed to overcome these forces, giving high melting points.",
      ["Strong ionic bonding → high m.p."],
    ),
  ],
});

const balancingEquations = makeConcept({
  slug: "balancing-chemical-equations",
  title: "Balancing chemical equations",
  summary:
    "Write and balance chemical equations using formulae, symbols and state symbols.",
  lesson: {
    objectives: [
      "Write chemical equations from word equations",
      "Balance equations so atoms of each element are equal on both sides",
      "Use state symbols (s), (l), (g), (aq) correctly",
      "Identify conservation of mass in reactions",
    ],
    explanation: [
      "A chemical equation represents a reaction with formulae instead of names: reactants on the left, products on the right, separated by an arrow. For example, the word equation 'magnesium + oxygen → magnesium oxide' becomes Mg + O2 → MgO.",
      "An equation must be balanced: the number of atoms of each element must be the same on both sides, because matter is conserved. Balance by adjusting numbers (coefficients) in front of formulae — never change the formulae themselves. For Mg + O2 → MgO: 2Mg + O2 → 2MgO balances magnesium (2 each side) and oxygen (2 each side).",
      "State symbols show the physical state: (s) solid, (l) liquid, (g) gas, (aq) aqueous (dissolved in water). Example: Zn(s) + CuSO4(aq) → ZnSO4(aq) + Cu(s). Conditions such as heat or a catalyst are written above the arrow.",
    ],
    keyFacts: [
      {
        title: "Balancing rule",
        statement:
          "Atoms of each element must be equal on both sides; adjust coefficients only.",
      },
      {
        title: "Conservation of mass",
        statement: "Matter is neither created nor destroyed in a reaction.",
      },
      {
        title: "State symbols",
        statement: "(s) solid, (l) liquid, (g) gas, (aq) dissolved in water.",
      },
      {
        title: "Coefficients",
        statement:
          "Numbers in front of formulae; changing subscripts changes the substance.",
      },
    ],
    workedExample: {
      problem: "Balance: H2 + O2 → H2O.",
      steps: [
        "Hydrogen: 2 on left, so make 2H2O on right for 4 H atoms... start with H2 + O2 → 2H2O? Check.",
        "Left: 2 H, 2 O. Right of 2H2O: 4 H, 2 O. Hydrogen unbalanced — use 2H2.",
        "2H2 + O2 → 2H2O: left 4 H, 2 O; right 4 H, 2 O. Balanced.",
      ],
      answer: "2H2 + O2 → 2H2O.",
    },
    commonMistakes: [
      "Changing subscripts to balance — H2O to H2O2 changes the substance",
      "Forgetting diatomic molecules — O2, H2, N2, Cl2 must stay as molecules",
      "Balancing one element but breaking another — check all elements",
    ],
    realLifeLink:
      "Balanced equations let engineers calculate exactly how much fuel and oxygen are needed in engines and furnaces.",
  },
  principles: [
    {
      kind: "law",
      title: "Conservation of mass",
      statement:
        "In a chemical reaction the total mass of reactants equals the total mass of products.",
    },
    {
      kind: "convention",
      title: "State symbols",
      statement:
        "(s), (l), (g), (aq) denote solid, liquid, gas and aqueous states.",
    },
  ],
  questions: [
    q1(
      "kcchem-a-eq-01",
      "foundation",
      "In a balanced equation, the number of atoms of each element on the left must...",
      mcq(
        [
          "be less than on the right",
          "equal the number on the right",
          "be double the number on the right",
          "be zero",
        ],
        1,
      ),
      "Be equal on both sides — atoms are conserved.",
      ["Conservation of mass requires equal atom counts."],
    ),
    q1(
      "kcchem-a-eq-02",
      "foundation",
      "Which state symbol means 'dissolved in water'?",
      mcq(["(s)", "(l)", "(g)", "(aq)"], 3),
      "(aq) — aqueous.",
      ["aq = aqueous solution."],
    ),
    q1(
      "kcchem-a-eq-03",
      "standard",
      "Balance: Na + Cl2 → NaCl.",
      text(["2Na + Cl2 → 2NaCl"]),
      "2Na + Cl2 → 2NaCl — two sodium atoms for two chlorine atoms.",
      ["Balance Na and Cl atoms."],
    ),
    q1(
      "kcchem-a-eq-04",
      "standard",
      "Balance: H2 + O2 → H2O.",
      text(["2H2 + O2 → 2H2O"]),
      "2H2 + O2 → 2H2O.",
      ["Need 4 H and 2 O on each side."],
    ),
    q1(
      "kcchem-a-eq-05",
      "standard",
      "Balance: CH4 + O2 → CO2 + H2O (methane combustion).",
      text(["CH4 + 2O2 → CO2 + 2H2O"]),
      "CH4 + 2O2 → CO2 + 2H2O.",
      ["Balance C, then H (4 H → 2H2O), then O (4 O → 2O2)."],
    ),
    q1(
      "kcchem-a-eq-06",
      "foundation",
      "Which is NOT allowed when balancing an equation?",
      mcq(
        [
          "Changing coefficients",
          "Changing subscripts",
          "Adding state symbols",
          "Writing the arrow",
        ],
        1,
      ),
      "Changing subscripts — that changes the substance itself.",
      ["Only coefficients may be adjusted."],
    ),
    q1(
      "kcchem-a-eq-07",
      "standard",
      "Write a balanced equation for zinc reacting with oxygen to form zinc oxide.",
      text(["2Zn + O2 → 2ZnO"]),
      "2Zn + O2 → 2ZnO.",
      ["Zn combines with O2; balance to 2:1:2."],
    ),
    q1(
      "kcchem-a-eq-08",
      "advanced",
      "Balance: C3H8 + O2 → CO2 + H2O (propane combustion).",
      text(["C3H8 + 5O2 → 3CO2 + 4H2O"]),
      "C3H8 + 5O2 → 3CO2 + 4H2O.",
      ["3 C → 3CO2; 8 H → 4H2O; O needs 10 → 5O2."],
    ),
    q1(
      "kcchem-a-eq-09",
      "standard",
      "What do state symbols (s), (l), (g), (aq) stand for?",
      text([
        "solid, liquid, gas, aqueous",
        "solid liquid gas aqueous solution",
      ]),
      "(s) solid, (l) liquid, (g) gas, (aq) dissolved in water (aqueous).",
      ["Recall the four state symbols."],
    ),
    q1(
      "kcchem-a-eq-10",
      "foundation",
      "In the equation 2H2 + O2 → 2H2O, the number 2 in front of H2 is called a...",
      mcq(["subscript", "coefficient", "state symbol", "index"], 1),
      "A coefficient — it multiplies the whole formula.",
      ["Coefficients go in front; subscripts are inside."],
    ),
    q1(
      "kcchem-a-eq-11",
      "standard",
      "Balance: Fe + O2 → Fe2O3.",
      text(["4Fe + 3O2 → 2Fe2O3"]),
      "4Fe + 3O2 → 2Fe2O3.",
      ["Fe: 4 each side; O: 6 each side."],
    ),
    q1(
      "kcchem-a-eq-12",
      "advanced",
      "Balance: Al + HCl → AlCl3 + H2.",
      text(["2Al + 6HCl → 2AlCl3 + 3H2"]),
      "2Al + 6HCl → 2AlCl3 + 3H2.",
      ["Cl needs 6 → 6HCl; H then gives 3H2."],
    ),
    q1(
      "kcchem-a-eq-13",
      "standard",
      "Why must chemical equations be balanced?",
      text([
        "atoms are conserved — mass is neither created nor destroyed",
        "conservation of mass",
      ]),
      "Because matter is conserved: the number of atoms of each element is the same before and after the reaction.",
      ["Law of conservation of mass."],
    ),
    q1(
      "kcchem-a-eq-14",
      "foundation",
      "Write the formula equation for: calcium + chlorine → calcium chloride.",
      text(["Ca + Cl2 → CaCl2"]),
      "Ca + Cl2 → CaCl2 — already balanced (1 Ca, 2 Cl each side).",
      ["Chlorine is diatomic Cl2."],
    ),
    q1(
      "kcchem-a-eq-15",
      "standard",
      "Balance: KClO3 → KCl + O2 (on heating).",
      text(["2KClO3 → 2KCl + 3O2"]),
      "2KClO3 → 2KCl + 3O2.",
      ["O: 6 each side; K and Cl: 2 each side."],
    ),
    q1(
      "kcchem-a-eq-16",
      "advanced",
      "Balance: C2H4 + O2 → CO2 + H2O and state the mole ratio of C2H4 to O2.",
      text(["C2H4 + 3O2 → 2CO2 + 2H2O; ratio 1:3"]),
      "C2H4 + 3O2 → 2CO2 + 2H2O; the mole ratio of ethene to oxygen is 1:3.",
      ["Balance C, H then O."],
    ),
    q1(
      "kcchem-a-eq-17",
      "foundation",
      "The arrow in a chemical equation means...",
      mcq(
        [
          "is equal to",
          "reacts to form / produces",
          "plus",
          "decomposes into only",
        ],
        1,
      ),
      "The arrow means 'reacts to form' — reactants produce products.",
      ["Arrow direction: left to right."],
    ),
    q1(
      "kcchem-a-eq-18",
      "standard",
      "Balance: N2 + H2 → NH3 (Haber process).",
      text(["N2 + 3H2 → 2NH3"]),
      "N2 + 3H2 → 2NH3.",
      ["N: 2 each side; H: 6 each side."],
    ),
    q1(
      "kcchem-a-eq-19",
      "standard",
      "Write a balanced equation for the reaction of hydrogen with chlorine to form hydrogen chloride.",
      text(["H2 + Cl2 → 2HCl"]),
      "H2 + Cl2 → 2HCl.",
      ["Both diatomic; balance to 2 HCl."],
    ),
    q1(
      "kcchem-a-eq-20",
      "advanced",
      "A student writes: H2 + O2 → H2O2 for water formation. What is wrong and what is the correct equation?",
      text([
        "H2O2 is hydrogen peroxide not water; correct is 2H2 + O2 → 2H2O",
        "wrong product formula; 2H2 + O2 → 2H2O",
      ]),
      "H2O2 is hydrogen peroxide, not water. The correct balanced equation is 2H2 + O2 → 2H2O.",
      ["Check the formula of the product first."],
    ),
    q1(
      "kcchem-a-eq-21",
      "foundation",
      "In an equation, reactants are written on the...",
      mcq(["right of the arrow", "left of the arrow", "top", "bottom"], 1),
      "Left of the arrow — products on the right.",
      ["Convention: reactants → products."],
    ),
    q1(
      "kcchem-a-eq-22",
      "standard",
      "Balance: Mg + HCl → MgCl2 + H2.",
      text(["Mg + 2HCl → MgCl2 + H2"]),
      "Mg + 2HCl → MgCl2 + H2 — already balanced with coefficient 2 on HCl.",
      ["Cl: 2 each side; H: 2 each side."],
    ),
    q1(
      "kcchem-a-eq-23",
      "advanced",
      "Explain why '2H2O' and 'H4O2' are equivalent as coefficients but 'H4O2' as a formula would be wrong.",
      text([
        "coefficients multiply molecules; a formula must show the actual atoms in one molecule",
        "water is H2O; H4O2 is not the formula of water",
      ]),
      "2H2O means two molecules of water — acceptable as a coefficient. H4O2 as a formula would describe a different (non-existent) molecule; water's formula is H2O.",
      ["Coefficients ≠ subscripts in meaning."],
    ),
    q1(
      "kcchem-a-eq-24",
      "standard",
      "Balance: SO2 + O2 → SO3.",
      text(["2SO2 + O2 → 2SO3"]),
      "2SO2 + O2 → 2SO3.",
      ["S: 2 each side; O: 6 each side."],
    ),
    q1(
      "kcchem-a-eq-25",
      "foundation",
      "State symbols are written...",
      mcq(
        [
          "in front of formulae",
          "in brackets after formulae",
          "above the arrow",
          "at the end of the equation",
        ],
        1,
      ),
      "In brackets after the formulae, e.g. H2O(l).",
      ["(s), (l), (g), (aq) follow the formula in brackets."],
    ),
    q1(
      "kcchem-a-eq-26",
      "advanced",
      "Balance: C6H12O6 + O2 → CO2 + H2O (glucose respiration) and find the ratio of glucose to oxygen.",
      text(["C6H12O6 + 6O2 → 6CO2 + 6H2O; ratio 1:6"]),
      "C6H12O6 + 6O2 → 6CO2 + 6H2O; the ratio of glucose to oxygen is 1:6.",
      ["6 C → 6CO2; 12 H → 6H2O; O total 18 → 6O2."],
    ),
    q1(
      "kcchem-a-eq-27",
      "standard",
      "Balance: CuO + H2 → Cu + H2O (reduction of copper oxide).",
      text(["CuO + H2 → Cu + H2O"]),
      "CuO + H2 → Cu + H2O — already balanced.",
      ["Check each element: 1 Cu, 1 O, 2 H each side."],
    ),
  ],
});

const acidsBasesIndicators = makeConcept({
  slug: "acids-bases-and-indicators",
  title: "Acids, bases and indicators",
  summary:
    "Describe the properties of acids and bases, use indicators and explain the pH scale.",
  lesson: {
    objectives: [
      "Define acids and bases and give examples",
      "Describe how indicators such as litmus and phenolphthalein work",
      "State the pH scale and what each range means",
      "Relate acid strength to hydrogen ion concentration",
    ],
    explanation: [
      "Acids are substances that produce hydrogen ions (H+) in water and have a sour taste — examples: hydrochloric acid HCl, sulphuric acid H2SO4, nitric acid HNO3, ethanoic acid (vinegar). Bases are substances that produce hydroxide ions (OH-) in water; alkalis are soluble bases such as sodium hydroxide NaOH and potassium hydroxide KOH. Neutral substances like water and sodium chloride have neither property.",
      "Indicators are dyes that change colour in acid or base. Litmus: red in acid, blue in alkali, purple in neutral. Phenolphthalein: colourless in acid/neutral, pink in alkali. Methyl orange: red in acid, orange neutral, yellow in alkali. Indicators are used because you must never taste chemicals to test acidity.",
      "The pH scale runs from 0 to 14. pH below 7 = acidic, pH 7 = neutral, pH above 7 = alkaline. Strong acids like HCl have pH near 0-1; weak acids like ethanoic acid are around pH 3-5; strong alkalis like NaOH have pH 13-14. The lower the pH, the higher the concentration of H+ ions.",
    ],
    keyFacts: [
      {
        title: "Acid",
        statement: "Produces H+ ions in water; sour; turns litmus red.",
      },
      {
        title: "Base/alkali",
        statement:
          "Produces OH- ions; alkalis are soluble bases; turn litmus blue.",
      },
      {
        title: "Indicators",
        statement:
          "Litmus: red=acid, blue=alkali. Phenolphthalein: colourless=acid, pink=alkali.",
      },
      {
        title: "pH scale",
        statement: "0-14; below 7 acidic, 7 neutral, above 7 alkaline.",
      },
    ],
    workedExample: {
      problem:
        "A solution turns phenolphthalein pink and litmus blue. What is its nature and approximate pH?",
      steps: [
        "Pink phenolphthalein and blue litmus both indicate alkaline.",
        "Alkaline solutions have pH above 7.",
      ],
      answer: "The solution is alkaline with pH above 7.",
    },
    commonMistakes: [
      "Thinking all bases are soluble — alkalis are the soluble bases",
      "Reversing litmus colours — red is acid, blue is alkali",
      "Thinking pH 7 is acidic — pH 7 is neutral",
    ],
    realLifeLink:
      "Gardeners test soil pH with indicators; antacid tablets neutralise excess stomach acid; farmers lime acidic soils.",
  },
  principles: [
    {
      kind: "definition",
      title: "Acid",
      statement:
        "A substance that produces hydrogen ions (H+) in aqueous solution.",
    },
    {
      kind: "definition",
      title: "Base",
      statement:
        "A substance that produces hydroxide ions (OH-) in aqueous solution; soluble bases are alkalis.",
    },
    {
      kind: "convention",
      title: "pH scale",
      statement: "0-14 scale: <7 acidic, 7 neutral, >7 alkaline.",
    },
  ],
  questions: [
    q1(
      "kcchem-a-ab-01",
      "foundation",
      "Which of these is an acid?",
      mcq(
        [
          "Sodium hydroxide",
          "Hydrochloric acid",
          "Sodium chloride",
          "Distilled water",
        ],
        1,
      ),
      "Hydrochloric acid.",
      ["HCl is a common acid; the others are alkali, salt and neutral."],
    ),
    q1(
      "kcchem-a-ab-02",
      "foundation",
      "Litmus paper turns... in an acidic solution.",
      mcq(["blue", "red", "colourless", "pink"], 1),
      "Red — litmus is red in acid.",
      ["Litmus: red = acid, blue = alkali."],
    ),
    q1(
      "kcchem-a-ab-03",
      "foundation",
      "A solution with pH 3 is...",
      mcq(["alkaline", "neutral", "acidic", "a salt"], 2),
      "Acidic — pH below 7.",
      ["pH < 7 = acidic."],
    ),
    q1(
      "kcchem-a-ab-04",
      "standard",
      "State the colours of litmus paper in acid, alkali and neutral solutions.",
      text([
        "red in acid, blue in alkali, purple in neutral",
        "acid red; alkali blue; neutral purple",
      ]),
      "Litmus is red in acid, blue in alkali and purple (or unchanged) in neutral solution.",
      ["Recall litmus colours."],
    ),
    q1(
      "kcchem-a-ab-05",
      "standard",
      "What colour does phenolphthalein give in an alkaline solution?",
      text(["pink", "colourless", "red", "blue"]),
      "Pink — phenolphthalein is pink in alkali and colourless in acid.",
      ["Phenolphthalein: pink = alkaline."],
    ),
    q1(
      "kcchem-a-ab-06",
      "standard",
      "Why are indicators used instead of tasting chemicals to test acidity?",
      text([
        "chemicals may be corrosive/toxic — tasting is dangerous and forbidden",
        "tasting is unsafe",
      ]),
      "Many acids and alkalis are corrosive or toxic, so tasting is dangerous and forbidden; indicators give a safe colour test.",
      ["Safety is the reason."],
    ),
    q1(
      "kcchem-a-ab-07",
      "foundation",
      "The pH scale ranges from...",
      mcq(["0 to 7", "1 to 14", "0 to 14", "7 to 14"], 2),
      "0 to 14.",
      ["pH scale is 0-14."],
    ),
    q1(
      "kcchem-a-ab-08",
      "standard",
      "What is the pH of a neutral solution such as pure water?",
      num(7),
      "pH 7 — neutral.",
      ["Neutral = pH 7."],
    ),
    q1(
      "kcchem-a-ab-09",
      "standard",
      "Name two common acids found in the home or laboratory.",
      text([
        "hydrochloric acid and sulphuric acid",
        "ethanoic acid (vinegar) and citric acid",
      ]),
      "Any two: hydrochloric acid, sulphuric acid, nitric acid, ethanoic acid (vinegar), citric acid.",
      ["Common acids in daily life and lab."],
    ),
    q1(
      "kcchem-a-ab-10",
      "foundation",
      "An alkali is...",
      mcq(
        ["any base", "a soluble base", "an insoluble base", "a weak acid"],
        1,
      ),
      "A soluble base — e.g. NaOH, KOH.",
      ["Alkali = soluble base."],
    ),
    q1(
      "kcchem-a-ab-11",
      "advanced",
      "A solution has pH 2 and another has pH 5. Which is the stronger acid and why?",
      text([
        "pH 2 is stronger — lower pH means higher H+ concentration",
        "pH 2 solution is more acidic",
      ]),
      "The pH 2 solution is more acidic — lower pH means a higher concentration of hydrogen ions.",
      ["pH is a measure of H+ concentration."],
    ),
    q1(
      "kcchem-a-ab-12",
      "standard",
      "What happens to litmus paper in a neutral solution?",
      text(["stays purple / does not change", "remains purple", "no change"]),
      "Litmus stays purple (or shows no colour change) in a neutral solution.",
      ["Neutral = no colour change for litmus."],
    ),
    q1(
      "kcchem-a-ab-13",
      "standard",
      "Give the formulae of hydrochloric acid, sulphuric acid and sodium hydroxide.",
      text(["HCl, H2SO4, NaOH"]),
      "HCl (hydrochloric acid), H2SO4 (sulphuric acid), NaOH (sodium hydroxide).",
      ["Recall common formulae."],
    ),
    q1(
      "kcchem-a-ab-14",
      "foundation",
      "Which solution is alkaline?",
      mcq(["pH 4", "pH 7", "pH 9", "pH 1"], 2),
      "pH 9 — above 7 is alkaline.",
      ["pH > 7 = alkaline."],
    ),
    q1(
      "kcchem-a-ab-15",
      "advanced",
      "Explain why concentrated sulphuric acid must be added to water slowly with stirring, not the other way round.",
      text([
        "mixing releases heat; adding water to acid can cause violent boiling and splashing of acid",
        "exothermic dilution — add acid to water",
      ]),
      "Diluting concentrated acid releases a large amount of heat. Adding water to concentrated acid can cause rapid boiling and splashing of corrosive acid; always add acid slowly to water with stirring.",
      ["Heat of dilution + safety."],
    ),
    q1(
      "kcchem-a-ab-16",
      "standard",
      "What colour does methyl orange show in acid and in alkali?",
      text(["red in acid, yellow in alkali", "red acid; yellow alkali"]),
      "Methyl orange is red in acid and yellow in alkali (orange near neutral).",
      ["Recall methyl orange colours."],
    ),
    q1(
      "kcchem-a-ab-17",
      "foundation",
      "Vinegar is acidic because it contains...",
      mcq(
        ["sulphuric acid", "ethanoic acid", "hydrochloric acid", "nitric acid"],
        1,
      ),
      "Ethanoic acid.",
      ["Vinegar is dilute ethanoic acid."],
    ),
    q1(
      "kcchem-a-ab-18",
      "standard",
      "What ions do acids produce in water?",
      text(["hydrogen ions H+", "H+ ions", "hydrogen ions"]),
      "Acids produce hydrogen ions (H+) in water.",
      ["Definition of an acid."],
    ),
    q1(
      "kcchem-a-ab-19",
      "standard",
      "Why does a base turn red litmus paper blue?",
      text([
        "bases are alkaline and litmus turns blue in alkali",
        "alkaline solution changes litmus to blue",
      ]),
      "Bases produce OH- ions making the solution alkaline; litmus turns blue in alkaline solution.",
      ["Link OH- ions to litmus colour."],
    ),
    q1(
      "kcchem-a-ab-20",
      "advanced",
      "Two solutions A and B have pH 4 and pH 11. Identify each as acid/alkali and suggest an indicator result for each.",
      text([
        "A acidic (pH 4) — litmus red; B alkaline (pH 11) — litmus blue/phenolphthalein pink",
        "A acid, B alkali",
      ]),
      "A (pH 4) is acidic — litmus red; B (pH 11) is alkaline — litmus blue and phenolphthalein pink.",
      ["pH < 7 acid; > 7 alkali; link to indicators."],
    ),
    q1(
      "kcchem-a-ab-21",
      "foundation",
      "Which is a base?",
      mcq(["H2SO4", "NaOH", "HCl", "CH3COOH alone as acid"], 1),
      "NaOH — sodium hydroxide is a base (alkali).",
      ["NaOH is a soluble base."],
    ),
    q1(
      "kcchem-a-ab-22",
      "standard",
      "Stomach acid is hydrochloric acid. What household substance could relieve indigestion caused by excess acid?",
      text([
        "an antacid containing a base such as magnesium hydroxide",
        "milk of magnesia / baking soda",
      ]),
      "An antacid containing a base (e.g. magnesium hydroxide or sodium hydrogencarbonate) neutralises the excess stomach acid.",
      ["Base neutralises acid."],
    ),
    q1(
      "kcchem-a-ab-23",
      "advanced",
      "Explain the relationship between pH and hydrogen ion concentration.",
      text([
        "lower pH = higher H+ concentration; each pH unit is ten times more concentrated",
        "pH measures H+ concentration; lower pH means more acidic",
      ]),
      "pH is a measure of hydrogen ion concentration: the lower the pH, the higher the H+ concentration — each unit decrease on the scale represents a tenfold increase in acidity.",
      ["pH is logarithmic measure of H+."],
    ),
    q1(
      "kcchem-a-ab-24",
      "foundation",
      "Which indicator is colourless in acid and pink in alkali?",
      mcq(
        [
          "Litmus",
          "Phenolphthalein",
          "Methyl orange",
          "Universal indicator only",
        ],
        1,
      ),
      "Phenolphthalein.",
      ["Phenolphthalein: colourless → pink."],
    ),
    q1(
      "kcchem-a-ab-25",
      "standard",
      "A soil sample turns litmus paper red. What does this suggest about the soil and what could a farmer add?",
      text([
        "soil is acidic; add lime (calcium oxide/hydroxide) to neutralise",
        "acidic soil needs liming",
      ]),
      "The soil is acidic; the farmer could add lime (calcium oxide or calcium hydroxide) to neutralise the acidity.",
      ["Red litmus = acid; lime = base."],
    ),
    q1(
      "kcchem-a-ab-26",
      "standard",
      "Name the ions responsible for the properties of (a) acids, (b) alkalis.",
      text(["H+ ions; OH- ions"]),
      "(a) Acids: hydrogen ions H+; (b) alkalis: hydroxide ions OH-.",
      ["Recall ion definitions."],
    ),
    q1(
      "kcchem-a-ab-27",
      "advanced",
      "Explain why universal indicator is more useful than litmus for measuring acidity.",
      text([
        "it shows a range of colours for different pH values, giving approximate pH",
        "universal indicator gives a colour spectrum across pH",
      ]),
      "Universal indicator shows many different colours across the pH range, allowing an approximate pH to be estimated, whereas litmus only distinguishes acid from alkali.",
      ["Range of colours = quantitative-ish pH."],
    ),
  ],
});

const saltsAndNeutralisation = makeConcept({
  slug: "neutralisation-and-salts",
  title: "Neutralisation and salts",
  summary:
    "Explain neutralisation reactions, describe salt formation and state the solubility rules for common salts.",
  lesson: {
    objectives: [
      "Write the general equation for neutralisation",
      "Describe how salts are formed from acid reactions",
      "State solubility rules for common salts",
      "Explain uses of common salts",
    ],
    explanation: [
      "Neutralisation is the reaction between an acid and a base to form a salt and water: acid + base → salt + water. For example, HCl + NaOH → NaCl + H2O. The H+ ions of the acid combine with OH- ions of the base to form water; the remaining ions form the salt. Neutralisation is exothermic and can be detected by indicators changing colour.",
      "Salts can also form when acids react with metals (metal + acid → salt + hydrogen), with carbonates (carbonate + acid → salt + water + carbon dioxide) and with insoluble bases. Common salts include sodium chloride NaCl, copper(II) sulphate CuSO4, calcium carbonate CaCO3, ammonium nitrate NH4NO3 and potassium nitrate KNO3.",
      "Solubility rules: all sodium, potassium and ammonium salts are soluble; all nitrates are soluble; chlorides are soluble except silver and lead chlorides; sulphates are soluble except barium and lead sulphates; carbonates are insoluble except sodium and potassium carbonates. Solubility determines whether a precipitate forms in double decomposition reactions.",
    ],
    keyFacts: [
      {
        title: "Neutralisation",
        statement: "Acid + base → salt + water; H+ + OH- → H2O.",
      },
      {
        title: "Salt formation",
        statement:
          "Acids react with metals, bases, carbonates and insoluble bases to form salts.",
      },
      {
        title: "Solubility",
        statement:
          "Na/K/NH4 salts and all nitrates soluble; AgCl, PbCl2, BaSO4 insoluble.",
      },
    ],
    workedExample: {
      problem:
        "What happens when hydrochloric acid is added to sodium hydroxide solution with phenolphthalein present?",
      steps: [
        "NaOH is alkaline so phenolphthalein is pink.",
        "HCl neutralises NaOH: HCl + NaOH → NaCl + H2O.",
        "The solution becomes neutral and the pink colour disappears.",
      ],
      answer:
        "The pink colour disappears as acid neutralises the alkali, forming NaCl and water.",
    },
    commonMistakes: [
      "Writing 'acid + water → salt' — water is a product not reactant",
      "Forgetting carbon dioxide in acid + carbonate reactions",
      "Assuming all chlorides are soluble — AgCl and PbCl2 are insoluble",
    ],
    realLifeLink:
      "Neutralisation is used in antacids, soil treatment, water purification and the manufacture of fertilisers and detergents.",
  },
  principles: [
    {
      kind: "definition",
      title: "Neutralisation",
      statement:
        "The reaction of an acid with a base to form a salt and water.",
    },
    {
      kind: "principle",
      title: "Salt formation",
      statement:
        "The cation of the base combines with the anion of the acid to form a salt.",
    },
  ],
  questions: [
    q1(
      "kcchem-a-salt-01",
      "foundation",
      "Neutralisation is the reaction between...",
      mcq(
        [
          "two acids",
          "an acid and a base",
          "two bases",
          "an acid and a metal only",
        ],
        1,
      ),
      "An acid and a base forming salt and water.",
      ["Neutralisation = acid + base → salt + water."],
    ),
    q1(
      "kcchem-a-salt-02",
      "foundation",
      "The products of neutralisation are...",
      mcq(
        [
          "salt and hydrogen",
          "salt and water",
          "salt and carbon dioxide",
          "salt only",
        ],
        1,
      ),
      "Salt and water.",
      ["Acid + base → salt + water."],
    ),
    q1(
      "kcchem-a-salt-03",
      "standard",
      "Write the word equation for neutralisation of hydrochloric acid by sodium hydroxide.",
      text([
        "hydrochloric acid + sodium hydroxide → sodium chloride + water",
        "HCl + NaOH → NaCl + H2O",
      ]),
      "Hydrochloric acid + sodium hydroxide → sodium chloride + water (HCl + NaOH → NaCl + H2O).",
      ["Acid + base → salt + water."],
    ),
    q1(
      "kcchem-a-salt-04",
      "standard",
      "Name the salt formed when sulphuric acid reacts with potassium hydroxide.",
      text(["potassium sulphate", "K2SO4"]),
      "Potassium sulphate (K2SO4).",
      ["K+ and SO4 2- combine."],
    ),
    q1(
      "kcchem-a-salt-05",
      "standard",
      "What gas is produced when an acid reacts with a carbonate?",
      text(["carbon dioxide", "hydrogen", "oxygen", "chlorine"]),
      "Carbon dioxide — carbonate + acid → salt + water + CO2.",
      ["Carbonates release CO2 with acids."],
    ),
    q1(
      "kcchem-a-salt-06",
      "foundation",
      "Which of these salts is soluble in water?",
      mcq(["AgCl", "BaSO4", "NaCl", "PbCl2"], 2),
      "NaCl — all sodium salts are soluble.",
      ["Na/K/NH4 salts are soluble; AgCl, BaSO4, PbCl2 are insoluble."],
    ),
    q1(
      "kcchem-a-salt-07",
      "standard",
      "State two methods by which salts can be prepared.",
      text([
        "neutralisation of acid and base; reaction of acid with metal or carbonate",
        "acid + base; acid + metal; acid + carbonate",
      ]),
      "Salts form by neutralising an acid with a base, or by reacting an acid with a metal or a carbonate.",
      ["Any two valid methods."],
    ),
    q1(
      "kcchem-a-salt-08",
      "advanced",
      "Explain what happens to phenolphthalein when hydrochloric acid is added drop by drop to sodium hydroxide solution.",
      text([
        "pink colour fades and disappears at the end point when neutralised",
        "colour disappears as acid neutralises alkali",
      ]),
      "The solution is alkaline so phenolphthalein is pink; as HCl neutralises NaOH the colour fades and disappears at the end point when the mixture becomes neutral.",
      ["Indicator colour tracks pH during titration."],
    ),
    q1(
      "kcchem-a-salt-09",
      "foundation",
      "Common salt used in cooking is...",
      mcq(["Na2CO3", "NaCl", "KNO3", "CaCO3"], 1),
      "NaCl — sodium chloride.",
      ["Table salt is NaCl."],
    ),
    q1(
      "kcchem-a-salt-10",
      "standard",
      "Write the equation for zinc reacting with dilute hydrochloric acid.",
      text(["Zn + 2HCl → ZnCl2 + H2"]),
      "Zn + 2HCl → ZnCl2 + H2 — metal + acid → salt + hydrogen.",
      ["Metal + acid gives salt + H2."],
    ),
    q1(
      "kcchem-a-salt-11",
      "standard",
      "What is the salt formed when copper(II) oxide reacts with hydrochloric acid?",
      text(["copper(II) chloride", "CuCl2"]),
      "Copper(II) chloride (CuCl2) — insoluble base + acid → salt + water.",
      ["CuO + 2HCl → CuCl2 + H2O."],
    ),
    q1(
      "kcchem-a-salt-12",
      "advanced",
      "A solution of barium chloride is mixed with sodium sulphate, producing a white precipitate. Write the equation and name the precipitate.",
      text([
        "BaCl2 + Na2SO4 → BaSO4 + 2NaCl; precipitate is barium sulphate",
        "BaSO4 precipitate",
      ]),
      "BaCl2 + Na2SO4 → BaSO4 + 2NaCl; the white precipitate is barium sulphate, which is insoluble.",
      ["BaSO4 is insoluble — double decomposition."],
    ),
    q1(
      "kcchem-a-salt-13",
      "foundation",
      "A salt is...",
      mcq(
        [
          "always soluble",
          "formed when H+ of acid meets OH- of base",
          "always acidic",
          "a type of metal",
        ],
        1,
      ),
      "A salt forms when the H+ of an acid combines with the OH- of a base (or similar reactions).",
      ["Salt = cation of base + anion of acid."],
    ),
    q1(
      "kcchem-a-salt-14",
      "standard",
      "State the solubility rule for chlorides.",
      text([
        "all chlorides soluble except silver and lead chlorides",
        "chlorides soluble except AgCl and PbCl2",
      ]),
      "All chlorides are soluble except silver chloride (AgCl) and lead(II) chloride (PbCl2), which are insoluble.",
      ["Recall chloride rule."],
    ),
    q1(
      "kcchem-a-salt-15",
      "standard",
      "Why is the reaction between an acid and a carbonate useful for testing for carbonate?",
      text([
        "it produces effervescence of CO2 which turns limewater milky",
        "CO2 gas is evolved",
      ]),
      "The reaction releases carbon dioxide gas (effervescence), which turns limewater milky — a test for carbonate.",
      ["CO2 is the test product."],
    ),
    q1(
      "kcchem-a-salt-16",
      "foundation",
      "Which salt is used as a fertiliser?",
      mcq(["NaCl", "NH4NO3", "CuSO4 only", "BaSO4"], 1),
      "NH4NO3 — ammonium nitrate is a fertiliser.",
      ["Nitrates supply nitrogen to plants."],
    ),
    q1(
      "kcchem-a-salt-17",
      "advanced",
      "Explain why the reaction H+ + OH- → H2O is the essential step in neutralisation.",
      text([
        "hydrogen ions and hydroxide ions combine to form water, leaving salt ions",
        "H+ and OH- form water",
      ]),
      "The H+ ions from the acid and OH- ions from the base combine to form water molecules; the remaining cation and anion form the salt.",
      ["Ionic view of neutralisation."],
    ),
    q1(
      "kcchem-a-salt-18",
      "standard",
      "Name the products when nitric acid reacts with magnesium.",
      text(["magnesium nitrate and hydrogen", "Mg(NO3)2 and H2"]),
      "Magnesium nitrate (Mg(NO3)2) and hydrogen gas.",
      ["Metal + acid → salt + H2."],
    ),
    q1(
      "kcchem-a-salt-19",
      "foundation",
      "Which of these is insoluble in water?",
      mcq(["KNO3", "Na2SO4", "CaCO3", "NH4Cl"], 2),
      "CaCO3 — calcium carbonate is insoluble.",
      ["Carbonates are insoluble except Na/K salts."],
    ),
    q1(
      "kcchem-a-salt-20",
      "advanced",
      "Describe how you would prepare pure dry crystals of sodium chloride from hydrochloric acid and sodium hydroxide.",
      text([
        "titrate to neutralisation, evaporate the solution and crystallise",
        "neutralise, evaporate to crystallise, filter and dry",
      ]),
      "Titrate HCl with NaOH to the end point, evaporate the solution to crystallise NaCl, then filter and dry the crystals.",
      ["Neutralise → evaporate → crystallise → dry."],
    ),
    q1(
      "kcchem-a-salt-21",
      "standard",
      "What happens to the temperature during neutralisation?",
      text([
        "it rises — the reaction is exothermic",
        "temperature increases",
        "heat is released",
      ]),
      "The temperature rises because neutralisation is an exothermic reaction — heat is released.",
      ["Neutralisation releases heat."],
    ),
    q1(
      "kcchem-a-salt-22",
      "foundation",
      "Copper(II) sulphate is used to kill...",
      mcq(
        [
          "insects only",
          "algae/fungus in water",
          "weeds only",
          "bacteria in wounds",
        ],
        1,
      ),
      "It is used as a fungicide/algaecide, e.g. in Bordeaux mixture for crops.",
      ["CuSO4 is a fungicide."],
    ),
    q1(
      "kcchem-a-salt-23",
      "standard",
      "Write the word equation for calcium carbonate reacting with hydrochloric acid.",
      text([
        "calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide",
        "CaCO3 + 2HCl → CaCl2 + H2O + CO2",
      ]),
      "Calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide.",
      ["Carbonate + acid gives salt + water + CO2."],
    ),
    q1(
      "kcchem-a-salt-24",
      "advanced",
      "Explain the difference between a salt prepared by neutralisation and one prepared by precipitation (double decomposition).",
      text([
        "neutralisation gives salt + water directly; precipitation gives insoluble salt as solid from two solutions",
        "one forms in solution by H+ + OH-; other forms insoluble solid",
      ]),
      "Neutralisation produces a soluble salt in solution with water; precipitation (double decomposition) mixes two solutions to form an insoluble salt that settles out.",
      ["Compare the two preparation routes."],
    ),
    q1(
      "kcchem-a-salt-25",
      "standard",
      "State two uses of common salt (NaCl).",
      text([
        "food seasoning and preserving food",
        "seasoning, preserving, de-icing roads",
      ]),
      "Any two: seasoning food, preserving food (salting), de-icing roads, making chlorine and sodium hydroxide.",
      ["Common uses of NaCl."],
    ),
    q1(
      "kcchem-a-salt-26",
      "foundation",
      "The salt formed from potassium and sulphuric acid is...",
      mcq(["KCl", "K2SO4", "K2SO3", "KHSO4 only"], 1),
      "K2SO4 — potassium sulphate.",
      ["K+ and SO4 2- balance 2:1."],
    ),
    q1(
      "kcchem-a-salt-27",
      "advanced",
      "When a few drops of HCl are added to Na2CO3 solution, effervescence is seen; on further addition it stops. Explain.",
      text([
        "CO2 is released until carbonate is consumed; further acid then just acidifies",
        "carbonate consumed — effervescence stops when all CO3 2- reacted",
      ]),
      "Initially H+ reacts with CO3 2- releasing CO2 gas. Once all carbonate is consumed, extra acid simply dissolves/acidifies the solution and effervescence stops.",
      ["Effervescence = CO2 from carbonate + acid."],
    ),
  ],
});

const matterStrand: StrandSeed = {
  slug: "classification-of-matter",
  title: "Classification of Matter",
  subStrands: [
    {
      slug: "elements-compounds-mixtures",
      title: "Elements, compounds and mixtures",
      description:
        "Pure substances vs mixtures, homogeneous/heterogeneous mixtures and physical vs chemical changes.",
      concepts: [pureSubstancesAndMixtures],
    },
  ],
};

const ionsStrand: StrandSeed = {
  slug: "ions-and-chemical-equations",
  title: "Ions and Chemical Equations",
  subStrands: [
    {
      slug: "ions-and-valency",
      title: "Ions and valency",
      description:
        "Ion formation, charges of common ions and writing ionic formulae.",
      concepts: [ionsAndValency],
    },
    {
      slug: "balancing-equations",
      title: "Balancing chemical equations",
      description:
        "Writing formula equations and balancing them using coefficients and state symbols.",
      concepts: [balancingEquations],
    },
  ],
};

const acidsStrand: StrandSeed = {
  slug: "acids-bases-and-salts",
  title: "Acids, Bases and Salts",
  subStrands: [
    {
      slug: "acids-and-indicators",
      title: "Acids and indicators",
      description:
        "Properties of acids and bases, indicators and the pH scale.",
      concepts: [acidsBasesIndicators],
    },
    {
      slug: "salts-and-neutralisation",
      title: "Salts and neutralisation",
      description:
        "Neutralisation reactions, salt formation and solubility rules.",
      concepts: [saltsAndNeutralisation],
    },
  ],
};

export const kcseChemF1ExpandA: StrandSeed[] = [
  matterStrand,
  ionsStrand,
  acidsStrand,
];
