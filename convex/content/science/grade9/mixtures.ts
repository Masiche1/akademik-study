import type { StrandSeed } from "../../types.ts";
import { IMG, flow, img, makeConcept, s, sim, table, vq } from "../_helpers.ts";

/* Grade 9 Integrated Science, Strand 1: Mixtures, Elements and Compounds.
 * Sub-strands: structure of the atom; metals and alloys; water hardness. */

/* ------------------------------------------------------------------ */
/* Structure of the atom                                              */
/* ------------------------------------------------------------------ */

const particlesTable = table(
  ["Particle", "Position in atom", "Relative charge", "Relative mass"],
  [
    ["Proton", "Nucleus", "+1", "1"],
    ["Neutron", "Nucleus", "0", "1"],
    ["Electron", "Shells around nucleus", "-1", "?"],
  ],
  "Sub-atomic particles",
);

const isotopeTable = table(
  ["Atom", "Protons", "Neutrons"],
  [
    ["P", "6", "6"],
    ["Q", "6", "8"],
    ["R", "7", "7"],
    ["S", "8", "8"],
  ],
  "Four atoms",
);

const subAtomic = makeConcept({
  slug: "sub-atomic-particles-and-isotopes",
  title: "Sub-atomic particles, atomic number and mass number",
  summary:
    "Name the particles in an atom, their charges and masses, use atomic number and mass number, and recognise isotopes.",
  lesson: {
    objectives: [
      "State the position, charge and relative mass of protons, neutrons and electrons",
      "Work out atomic number, mass number and the number of neutrons",
      "Explain what isotopes are, using chlorine, carbon and hydrogen",
    ],
    explanation: [
      "An atom has a tiny central nucleus made of protons and neutrons. Electrons move around the nucleus in shells. A proton has charge $+1$, a neutron has no charge and an electron has charge $-1$. Protons and neutrons each have relative mass $1$; an electron's mass is about $\\frac{1}{1840}$, so it is almost nothing.",
      "The atomic number $Z$ is the number of protons. It decides which element the atom is: every atom with $6$ protons is carbon. In a neutral atom the number of electrons equals the number of protons, so the charges cancel.",
      "The mass number $A$ is the number of protons plus the number of neutrons. We write an atom as ${}^{A}_{Z}\\text{X}$. For sodium, ${}^{23}_{11}\\text{Na}$ has $11$ protons, $23-11=12$ neutrons and $11$ electrons.",
      "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. Chlorine has ${}^{35}_{17}\\text{Cl}$ ($18$ neutrons) and ${}^{37}_{17}\\text{Cl}$ ($20$ neutrons). Carbon has ${}^{12}_{6}\\text{C}$ and ${}^{14}_{6}\\text{C}$. Hydrogen has ${}^{1}_{1}\\text{H}$, ${}^{2}_{1}\\text{H}$ and ${}^{3}_{1}\\text{H}$. Isotopes behave the same chemically because they have the same electrons.",
    ],
    keyFacts: [
      {
        title: "Atomic number",
        statement:
          "$Z=$ number of protons $=$ number of electrons in a neutral atom.",
      },
      {
        title: "Mass number",
        statement: "$A=$ protons $+$ neutrons, so neutrons $=A-Z$.",
      },
      {
        title: "Isotopes",
        statement: "Same $Z$, different $A$ (different number of neutrons).",
      },
    ],
    workedExample: {
      problem:
        "An atom of sodium is written ${}^{23}_{11}\\text{Na}$. Find its number of protons, neutrons and electrons.",
      steps: [
        "Protons $=Z=11$.",
        "Neutrons $=A-Z=23-11=12$.",
        "The atom is neutral, so electrons $=11$.",
      ],
      answer: "11 protons, 12 neutrons, 11 electrons",
      diagram: sim(
        { kind: "atom", protons: 11, neutrons: 12 },
        { caption: "Sodium atom: 11 protons, 12 neutrons." },
      ),
    },
    commonMistakes: [
      "Saying the mass number is the number of neutrons only",
      "Thinking isotopes have different numbers of protons",
      "Believing electrons have the same mass as protons",
    ],
    realLifeLink:
      "Carbon-14, an isotope of carbon, is used to find the age of ancient bones and wood found at Kenyan archaeological sites such as Koobi Fora. Iodine isotopes are used in hospitals such as Kenyatta National Hospital to treat thyroid disease.",
    diagrams: [
      particlesTable,
      sim(
        { kind: "atom", protons: 6, neutrons: 6 },
        { caption: "Drag the sliders to build atoms 1 to 20." },
      ),
      flow(
        "Finding the particles in an atom",
        [
          [
            "Read atomic number Z",
            "The atomic number is the number of protons. It tells you which element the atom is, for example Z = 11 is sodium.",
          ],
          [
            "Electrons = protons",
            "In a neutral atom the positive and negative charges cancel, so the number of electrons equals the number of protons.",
          ],
          [
            "Read mass number A",
            "The mass number is the total number of protons and neutrons in the nucleus, because electrons are too light to count.",
          ],
          [
            "Neutrons = A - Z",
            "Subtract the protons from the mass number to find the neutrons. For sodium-23 this is 23 - 11 = 12.",
          ],
        ],
        {
          caption:
            "Steps for working out protons, electrons and neutrons from the symbol of an atom.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mass number",
      statement: "Mass number $A=$ number of protons $+$ number of neutrons.",
    },
    {
      kind: "definition",
      title: "Isotopes",
      statement:
        "Isotopes are atoms of the same element with the same atomic number but different mass numbers.",
    },
    {
      kind: "property",
      title: "Neutral atom",
      statement:
        "In a neutral atom, number of electrons $=$ number of protons.",
    },
  ],
  questions: [
    vq({
      key: "sci9-atom-1",
      difficulty: "foundation",
      prompt:
        "The diagram shows a lithium atom. Which particle in the nucleus has no charge?",
      diagram: sim({ kind: "atom", protons: 3, neutrons: 4 }),
      answer: {
        type: "mcq",
        options: ["Neutron", "Proton", "Electron", "Nucleus"],
        correctIndex: 0,
      },
      finalAnswer: "Neutron",
      steps: [
        s(
          "Neutron",
          "Neutrons are neutral; protons are positive and electrons are outside the nucleus.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-atom-2",
      difficulty: "foundation",
      prompt:
        "An atom has 11 protons and 12 neutrons, as in the diagram. Find its mass number.",
      diagram: sim(
        { kind: "atom", protons: 11, neutrons: 12, hideResult: true },
        { interactive: false },
      ),
      answer: { type: "numeric", value: 23 },
      finalAnswer: "23",
      steps: [
        s(
          "Mass number $=$ protons $+$ neutrons",
          "Definition of mass number.",
          "B1",
        ),
        s("$11+12=23$", "Add.", "B1"),
      ],
    }),
    vq({
      key: "sci9-atom-3",
      difficulty: "standard",
      prompt: "Complete the table. What is the relative mass of an electron?",
      diagram: particlesTable,
      answer: {
        type: "mcq",
        options: ["About 1/1840", "1", "0", "1840"],
        correctIndex: 0,
      },
      finalAnswer: "About $\\frac{1}{1840}$ (almost zero)",
      steps: [
        s(
          "Electron mass is much smaller than a proton's",
          "A proton is about 1840 times heavier than an electron.",
          "B1",
        ),
        s("About $\\frac{1}{1840}$", "Relative mass.", "B1"),
      ],
      notes: ["Accept 'negligible' or 'almost zero'."],
    }),
    vq({
      key: "sci9-atom-4",
      difficulty: "standard",
      prompt:
        "A chlorine atom is written ${}^{35}_{17}\\text{Cl}$. How many neutrons does it have?",
      diagram: sim(
        { kind: "atom", protons: 17, neutrons: 18, hideResult: true },
        { interactive: false },
      ),
      answer: { type: "numeric", value: 18 },
      finalAnswer: "18",
      steps: [
        s("Neutrons $=A-Z$", "Mass number minus atomic number.", "B1"),
        s("$35-17=18$", "Subtract.", "B1"),
      ],
    }),
    vq({
      key: "sci9-atom-5",
      difficulty: "standard",
      prompt:
        "The table shows four atoms. Which two atoms are isotopes of the same element?",
      diagram: isotopeTable,
      answer: {
        type: "mcq",
        options: ["P and Q", "P and R", "Q and S", "R and S"],
        correctIndex: 0,
      },
      finalAnswer: "P and Q",
      steps: [
        s(
          "Isotopes have the same number of protons",
          "P and Q both have 6 protons.",
          "B1",
        ),
        s(
          "They have different numbers of neutrons (6 and 8)",
          "So their mass numbers differ.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-atom-6",
      difficulty: "advanced",
      prompt:
        "An atom has mass number 40 and 22 neutrons. It is shown in the diagram. Name the element.",
      diagram: sim(
        { kind: "atom", protons: 18, neutrons: 22, hideResult: true },
        { interactive: false },
      ),
      answer: {
        type: "mcq",
        options: ["Argon", "Calcium", "Potassium", "Chlorine"],
        correctIndex: 0,
      },
      finalAnswer: "Argon",
      steps: [
        s(
          "Protons $=40-22=18$",
          "Protons equal mass number minus neutrons.",
          "B1",
        ),
        s("Atomic number $=18$", "Z is the number of protons.", "B1"),
        s(
          "Element with $Z=18$ is argon",
          "Atomic number identifies the element.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-atom-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to find the number of neutrons in an atom. Which step is missing at step 4?",
      diagram: flow("Finding the neutrons in an atom", [
        ["Read atomic number Z"],
        ["Electrons = protons"],
        ["Read mass number A"],
        ["?"],
      ]),
      answer: {
        type: "mcq",
        options: [
          "Add Z and A",
          "Multiply Z by A",
          "Subtract Z from A",
          "Divide A by Z",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Subtract Z from A (neutrons = A - Z)",
      steps: [
        s(
          "Mass number counts protons and neutrons",
          "So neutrons are part of A.",
          "B1",
        ),
        s(
          "Neutrons $=A-Z$",
          "Remove the protons (Z) from the total to leave the neutrons.",
          "B1",
        ),
      ],
    }),
  ],
});

const arrangementTable = table(
  ["Atom", "Electron arrangement"],
  [
    ["X", "2,8,2"],
    ["Y", "2,8,7"],
  ],
  "Two atoms",
);

const ionTable = table(
  ["Particle", "Protons", "Electrons", "Charge"],
  [
    ["Na atom", "11", "11", "0"],
    ["Na+ ion", "11", "?", "1+"],
  ],
  "Sodium atom and ion",
);

const electronsAndIons = makeConcept({
  slug: "electron-arrangement-and-ions",
  title: "Electron arrangement and ions",
  summary:
    "Write electron arrangements for atoms 1 to 20, find group and period, and work out the ions formed by Na, Mg, Cl and O.",
  lesson: {
    objectives: [
      "Write the electron arrangement of atoms with atomic number 1 to 20",
      "Use the arrangement to state valence electrons, group and period",
      "Explain how atoms form positive and negative ions",
    ],
    explanation: [
      "Electrons fill shells starting from the one nearest the nucleus. The first shell holds up to $2$ electrons, the second up to $8$ and the third up to $8$ for the first twenty elements. Sodium ($Z=11$) is $2,8,1$; magnesium ($Z=12$) is $2,8,2$; chlorine ($Z=17$) is $2,8,7$; calcium ($Z=20$) is $2,8,8,2$.",
      "The electrons in the outer shell are the valence electrons. The number of valence electrons gives the group number, and the number of shells in use gives the period. Aluminium is $2,8,3$: group $3$, period $3$.",
      "Atoms become stable by having a full outer shell. Metals lose their outer electrons and form positive ions: $\\text{Na}\\rightarrow\\text{Na}^+ + e^-$ gives $2,8$, and $\\text{Mg}$ loses $2$ to form $\\text{Mg}^{2+}$. Non-metals gain electrons and form negative ions: $\\text{Cl}$ gains $1$ to form $\\text{Cl}^-$ ($2,8,8$) and $\\text{O}$ gains $2$ to form $\\text{O}^{2-}$ ($2,8$).",
      "The number of protons does not change when an ion forms; only electrons move. So $\\text{Na}^+$ has $11$ protons but $10$ electrons, giving a charge of $+1$. Common salt, $\\text{NaCl}$, is made of sodium and chloride ions, such as the salt harvested at Lake Magadi.",
    ],
    keyFacts: [
      {
        title: "Shell capacity",
        statement: "$2$, then $8$, then $8$ (for $Z=1$ to $20$).",
      },
      {
        title: "Group and period",
        statement:
          "Group $=$ valence electrons; period $=$ number of shells with electrons.",
      },
      { title: "Ion charge", statement: "Charge $=$ protons $-$ electrons." },
    ],
    workedExample: {
      problem:
        "Write the electron arrangement of magnesium ($Z=12$) and the ion it forms.",
      steps: [
        "Fill shells: $2$, $8$, then the remaining $2$, giving $2,8,2$.",
        "It has $2$ valence electrons, so it loses them to get a full outer shell.",
        "The ion is $\\text{Mg}^{2+}$ with arrangement $2,8$.",
      ],
      answer: "2,8,2; the ion is Mg 2+ with arrangement 2,8",
      diagram: sim(
        { kind: "atom", protons: 12, neutrons: 12 },
        { caption: "Magnesium atom: 2,8,2." },
      ),
    },
    commonMistakes: [
      "Putting more than 8 electrons in the second shell",
      "Changing the number of protons when forming an ion",
      "Writing a metal ion as negative or a non-metal ion as positive",
    ],
    realLifeLink:
      "Lake Magadi is rich in sodium compounds. Sodium ions and chloride ions in common salt are what make table salt dissolve in water and conduct electricity when dissolved.",
    diagrams: [
      sim(
        { kind: "atom", protons: 11, neutrons: 12 },
        {
          caption:
            "Sodium: use the sliders to change electrons and make an ion.",
        },
      ),
      flow(
        "Writing an electron arrangement",
        [
          [
            "Find the electron number",
            "For a neutral atom, the number of electrons equals the atomic number. Sulfur has Z = 16, so it has 16 electrons.",
          ],
          [
            "Fill the first shell",
            "The shell nearest the nucleus has the lowest energy and holds at most 2 electrons, so it fills first.",
          ],
          [
            "Fill the second shell",
            "Put up to 8 electrons in the second shell, because it holds a maximum of 8.",
          ],
          [
            "Fill the third shell",
            "Put any remaining electrons (up to 8) in the third shell. Sulfur: 16 - 2 - 8 = 6, so the arrangement is 2,8,6.",
          ],
          [
            "Read group and period",
            "The outer shell electrons give the group (6) and the number of shells used gives the period (3).",
          ],
        ],
        { caption: "Writing the electron arrangement of atoms 1 to 20." },
      ),
      flow(
        "How an atom becomes an ion",
        [
          [
            "Atom has unstable outer shell",
            "An atom with an incomplete outer shell is less stable. Sodium (2,8,1) has one lonely outer electron.",
          ],
          [
            "Lose or gain electrons",
            "Metals lose their outer electrons and non-metals gain electrons to reach a full outer shell. Sodium loses 1 electron; chlorine (2,8,7) gains 1.",
          ],
          [
            "Full stable outer shell",
            "After the change the atom has a full outer shell like a noble gas: Na becomes 2,8 and Cl becomes 2,8,8.",
          ],
          [
            "Charged ion forms",
            "Protons stay the same but electrons change, so the charge is no longer balanced. Na+ has 11 protons and 10 electrons (1+); Cl- has 17 protons and 18 electrons (1-).",
          ],
        ],
        {
          caption:
            "Metals form positive ions and non-metals form negative ions.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Filling shells",
      statement:
        "Electrons fill shells in order: $2$, $8$, $8$ for the first 20 elements.",
    },
    {
      kind: "principle",
      title: "Stable outer shell",
      statement:
        "Atoms form ions to gain a full outer shell: metals lose electrons, non-metals gain electrons.",
    },
    {
      kind: "formula",
      title: "Ion charge",
      statement: "Charge $=$ number of protons $-$ number of electrons.",
    },
  ],
  questions: [
    vq({
      key: "sci9-ion-1",
      difficulty: "foundation",
      prompt:
        "The diagram shows a magnesium atom with 12 protons and 12 neutrons. Write its electron arrangement.",
      diagram: sim(
        { kind: "atom", protons: 12, neutrons: 12, hideResult: true },
        { interactive: false },
      ),
      answer: {
        type: "text",
        accepted: ["2,8,2", "2.8.2", "2, 8, 2", "2 8 2"],
      },
      finalAnswer: "2,8,2",
      steps: [
        s("12 electrons in a neutral atom", "Electrons equal protons.", "B1"),
        s("2,8,2", "Fill 2, then 8, then the rest.", "B1"),
      ],
    }),
    vq({
      key: "sci9-ion-2",
      difficulty: "foundation",
      prompt:
        "A sulfur atom has 16 protons. How many valence electrons does it have?",
      diagram: sim(
        { kind: "atom", protons: 16, neutrons: 16, hideResult: true },
        { interactive: false },
      ),
      answer: { type: "numeric", value: 6 },
      finalAnswer: "6",
      steps: [
        s("Arrangement is 2,8,6", "16 electrons fill 2, 8 and then 6.", "B1"),
        s(
          "Outer shell has 6 electrons",
          "These are the valence electrons.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-ion-3",
      difficulty: "standard",
      prompt:
        "An atom has atomic number 13, as in the diagram. In which group and period is it found?",
      diagram: sim(
        { kind: "atom", protons: 13, neutrons: 14, hideResult: true },
        { interactive: false },
      ),
      answer: {
        type: "mcq",
        options: [
          "Group 3, period 3",
          "Group 2, period 3",
          "Group 3, period 2",
          "Group 8, period 3",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Group 3, period 3",
      steps: [
        s("Arrangement $2,8,3$", "13 electrons.", "B1"),
        s(
          "3 valence electrons so group 3",
          "Group equals valence electrons.",
          "B1",
        ),
        s("3 shells so period 3", "Period equals number of shells.", "B1"),
      ],
    }),
    vq({
      key: "sci9-ion-4",
      difficulty: "standard",
      prompt:
        "A sodium atom loses one electron to form the $\\text{Na}^+$ ion. How many electrons does the $\\text{Na}^+$ ion have?",
      diagram: ionTable,
      answer: { type: "numeric", value: 10 },
      finalAnswer: "10",
      steps: [
        s("Sodium atom has 11 electrons", "Same as protons.", "B1"),
        s("$11-1=10$", "One electron is lost.", "B1"),
      ],
    }),
    vq({
      key: "sci9-ion-5",
      difficulty: "standard",
      prompt:
        "The diagram shows an oxide ion with 8 protons and 10 electrons. Write its electron arrangement.",
      diagram: sim(
        {
          kind: "atom",
          protons: 8,
          neutrons: 8,
          electrons: 10,
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: { type: "text", accepted: ["2,8", "2.8", "2, 8", "2 8"] },
      finalAnswer: "2,8",
      steps: [
        s("10 electrons in total", "Given in the question.", "B1"),
        s("2,8", "Fill the first shell with 2, then 8 in the second.", "B1"),
      ],
    }),
    vq({
      key: "sci9-ion-6",
      difficulty: "advanced",
      prompt:
        "The table shows atoms X (a metal) and Y (a non-metal). Which is the formula of the compound they form?",
      diagram: arrangementTable,
      answer: {
        type: "mcq",
        options: [
          "$\\text{XY}_2$",
          "$\\text{XY}$",
          "$\\text{X}_2\\text{Y}$",
          "$\\text{X}_2\\text{Y}_2$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$\\text{XY}_2$ (for example $\\text{MgCl}_2$)",
      steps: [
        s(
          "X loses 2 electrons to form $\\text{X}^{2+}$",
          "2,8,2 has two valence electrons.",
          "B1",
        ),
        s(
          "Y gains 1 electron to form $\\text{Y}^-$",
          "2,8,7 needs one more electron.",
          "B1",
        ),
        s(
          "One $\\text{X}^{2+}$ needs two $\\text{Y}^-$, so $\\text{XY}_2$",
          "Charges must balance.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-ion-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a sodium atom becomes an ion. Which step is missing at step 2?",
      diagram: flow("How a sodium atom becomes an ion", [
        [
          "Atom has unstable outer shell",
          "Sodium is 2,8,1 with one electron in its outer shell.",
        ],
        ["?"],
        ["Full stable outer shell", "The atom now has the arrangement 2,8."],
        [
          "Charged ion forms",
          "11 protons and 10 electrons give a charge of 1+.",
        ],
      ]),
      answer: {
        type: "mcq",
        options: [
          "Gains 7 electrons",
          "Loses 1 electron",
          "Loses 1 proton",
          "Gains 1 neutron",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Loses 1 electron",
      steps: [
        s(
          "The final ion has 10 electrons but 11 protons",
          "Fewer electrons than protons gives a positive charge.",
          "B1",
        ),
        s(
          "So the atom lost 1 electron",
          "Only electrons move when ions form, never protons.",
          "B1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Metals and alloys                                                  */
/* ------------------------------------------------------------------ */

const metalUseTable = table(
  ["Metal", "Use", "Property that makes it suitable"],
  [
    ["Copper", "Electrical wires", "?"],
    ["Aluminium", "Cooking pots", "Good conductor of heat"],
    ["Iron", "Building frames", "Strong"],
  ],
  "Uses of metals",
);

const rustTable = table(
  ["Test tube", "Conditions", "Result after 1 week"],
  [
    ["A", "Nail in dry air", "No rust"],
    ["B", "Nail in boiled water with a layer of oil", "No rust"],
    ["C", "Nail in water open to air", "Rusts"],
  ],
  "Rusting experiment",
);

const metalProperties = table(
  ["Metal", "Conducts electricity", "Can be drawn into wires"],
  [
    ["P", "Yes", "Yes"],
    ["Q", "Yes", "No"],
    ["R", "No", "Yes"],
    ["S", "No", "No"],
  ],
  "Properties of four metals",
);

const nailMassTable = table(
  ["Iron nail", "Mass"],
  [
    ["Before rusting", "5.0 g"],
    ["After rusting", "5.4 g"],
  ],
  "Mass of a nail",
);

const metalsProperties = makeConcept({
  slug: "properties-and-uses-of-metals",
  title: "Properties and uses of metals",
  summary:
    "Describe the physical properties of metals, link them to uses, and explain how rusting happens and is prevented.",
  lesson: {
    objectives: [
      "State the physical properties of metals",
      "Link the properties of aluminium, copper, iron and zinc to their uses",
      "Explain the conditions for rusting and how to prevent it",
    ],
    explanation: [
      "Metals are shiny (lustrous), malleable (can be hammered into sheets), ductile (can be drawn into wires), and good conductors of heat and electricity. Many are strong and hard, and many make a ringing sound when struck, which is called being sonorous. Most have high melting points.",
      "Uses follow from properties. Copper is ductile and a good electrical conductor, so it is used in wiring. Aluminium is light and conducts heat, so it is used for sufurias and cooking pots. Iron is strong and cheap, so it is used for building frames and gates made by jua kali artisans. Zinc resists corrosion, so it coats iron roofing sheets.",
      "Iron rusts when it is in contact with both water and oxygen (air). If either is missing it does not rust. Salty air at the coast, for example in Mombasa, makes rusting faster.",
      "Rusting is prevented by keeping water and air away from the iron: painting, oiling or greasing, plating with another metal, or galvanising, which means coating iron with zinc. Galvanised roofing sheets last many years.",
    ],
    keyFacts: [
      {
        title: "Properties of metals",
        statement:
          "Lustrous, malleable, ductile, sonorous, and good conductors of heat and electricity.",
      },
      {
        title: "Rusting needs",
        statement: "Both water and oxygen. Salt speeds it up.",
      },
      {
        title: "Galvanising",
        statement: "Coating iron with zinc to stop rusting.",
      },
    ],
    workedExample: {
      problem: "Explain why copper is used to make electrical wires.",
      steps: [
        "Wires must carry electric current easily: copper is a good conductor of electricity.",
        "Wires must be drawn out thinly: copper is ductile.",
      ],
      answer: "Copper is a good conductor of electricity and is ductile.",
      diagram: img(
        IMG.metals,
        "Photo of several metals",
        "Metals are used for wires, pots and structures.",
      ),
    },
    commonMistakes: [
      "Saying iron rusts in water alone, or in air alone",
      "Mixing up malleable (hammered into sheets) with ductile (drawn into wires)",
      "Saying galvanising means coating with paint",
    ],
    realLifeLink:
      "Jua kali artisans in Nairobi and Kisumu make gates, sufurias and roofing from metals chosen for their properties, and paint or galvanise iron to stop rusting.",
    diagrams: [
      img(
        IMG.metals,
        "Photo of several metals",
        "Look at how different metals are used.",
      ),
      rustTable,
      flow(
        "How iron rusts",
        [
          [
            "Iron meets water and air",
            "Rusting needs both water and oxygen together. Iron left outside in rain or damp air has both.",
          ],
          [
            "Iron reacts with oxygen",
            "Iron atoms lose electrons to oxygen in the presence of water, forming iron ions.",
          ],
          [
            "Hydrated iron(III) oxide forms",
            "The iron ions combine with oxygen and water to make a flaky orange-brown solid called rust (hydrated iron(III) oxide).",
          ],
          [
            "Rust flakes off",
            "Rust is porous and crumbly, so it falls off and exposes fresh iron underneath. The rusting continues until the iron is eaten away.",
          ],
        ],
        {
          caption:
            "Iron + oxygen + water gives hydrated iron(III) oxide (rust).",
        },
      ),
      flow(
        "Preventing rust",
        [
          [
            "Choose a barrier method",
            "Rust needs water and air, so the aim is to keep both away from the iron.",
          ],
          [
            "Clean the iron surface",
            "Remove old rust and dirt so the coating sticks well.",
          ],
          [
            "Apply paint, oil or grease",
            "These form a layer that blocks water and oxygen. Use paint on gates and grease on moving parts.",
          ],
          [
            "Or plate or galvanise",
            "Coat the iron with a metal such as zinc (galvanising) or tin. Zinc even protects iron if the coating is scratched.",
          ],
          [
            "Iron stays protected",
            "With water and air kept out, the iron cannot rust. Check and renew the coating regularly.",
          ],
        ],
        { caption: "Methods of rust prevention." },
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Physical properties of metals",
      statement:
        "Metals are lustrous, malleable, ductile, sonorous and good conductors of heat and electricity.",
    },
    {
      kind: "principle",
      title: "Rusting",
      statement: "Iron rusts only when both water and oxygen are present.",
    },
  ],
  questions: [
    vq({
      key: "sci9-metal-1",
      difficulty: "foundation",
      prompt:
        "Copper can be drawn out into thin wires. What is this property called?",
      diagram: img(
        IMG.metals,
        "Photo of several metals",
        "Metals have many uses.",
      ),
      answer: {
        type: "mcq",
        options: ["Ductility", "Malleability", "Sonority", "Lustre"],
        correctIndex: 0,
      },
      finalAnswer: "Ductility",
      steps: [s("Ductility", "Ability to be drawn into wires.", "B1")],
    }),
    vq({
      key: "sci9-metal-2",
      difficulty: "foundation",
      prompt:
        "Copper is used for electrical wires. Which property of copper makes it suitable?",
      diagram: metalUseTable,
      answer: {
        type: "mcq",
        options: [
          "Good conductor of electricity",
          "Low melting point",
          "Brittle",
          "Poor conductor of heat",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Good conductor of electricity",
      steps: [
        s(
          "Wires carry current",
          "The metal must let electricity pass easily.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-metal-3",
      difficulty: "standard",
      prompt:
        "Look at the rusting experiment. Which two things are needed for iron to rust?",
      diagram: rustTable,
      answer: {
        type: "mcq",
        options: [
          "Water and oxygen",
          "Water only",
          "Oxygen only",
          "Oil and water",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Water and oxygen",
      steps: [
        s(
          "A has air but no water, and does not rust",
          "Water is needed.",
          "B1",
        ),
        s(
          "B has water but no air, and does not rust",
          "Oxygen is needed.",
          "B1",
        ),
        s("C has both and rusts", "Both are needed together.", "B1"),
      ],
    }),
    vq({
      key: "sci9-metal-4",
      difficulty: "standard",
      prompt:
        "Iron roofing sheets are galvanised to stop them rusting. With which metal are they coated?",
      answer: {
        type: "mcq",
        options: ["Zinc", "Copper", "Lead", "Sodium"],
        correctIndex: 0,
      },
      finalAnswer: "Zinc",
      steps: [
        s(
          "Galvanising means coating with zinc",
          "Zinc keeps water and air away from the iron.",
          "B1",
        ),
        s("Zinc", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci9-metal-5",
      difficulty: "standard",
      prompt:
        "A jua kali artisan needs a metal for making electric cables. Use the table to choose the most suitable metal.",
      diagram: metalProperties,
      answer: { type: "mcq", options: ["P", "Q", "R", "S"], correctIndex: 0 },
      finalAnswer: "P",
      steps: [
        s("It must conduct electricity", "P and Q conduct.", "B1"),
        s("It must be drawn into wires", "Only P is also ductile.", "B1"),
      ],
    }),
    vq({
      key: "sci9-metal-6",
      difficulty: "advanced",
      prompt:
        "An iron nail rusts. Use the table to find the mass of oxygen and water that combined with the iron, in grams.",
      diagram: nailMassTable,
      answer: { type: "numeric", value: 0.4, unit: "g", tolerance: 0.01 },
      finalAnswer: "0.4 g",
      steps: [
        s(
          "Rust forms when iron combines with oxygen and water",
          "So the mass increases.",
          "B1",
        ),
        s("$5.4-5.0$", "Final mass minus original mass.", "B1"),
        s("$0.4\\ \\text{g}$", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci9-metal-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a gate is protected from rusting. Which step is missing at step 3?",
      diagram: flow("Preventing rust on an iron gate", [
        [
          "Choose a barrier method",
          "Rust needs water and air, so keep both away from the iron.",
        ],
        [
          "Clean the iron surface",
          "Remove old rust and dirt so the coating sticks.",
        ],
        ["?"],
        ["Iron stays protected", "Water and air cannot reach the iron."],
      ]),
      answer: {
        type: "mcq",
        options: [
          "Soak the gate in salt water",
          "Leave the iron bare in the rain",
          "Cover the iron with paint",
          "Heat the gate in moist air",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Cover the iron with paint",
      steps: [
        s(
          "A barrier must keep out water and oxygen",
          "Both are needed for rusting.",
          "B1",
        ),
        s(
          "Paint (or oil, grease, zinc) forms that barrier",
          "The other options help rusting.",
          "B1",
        ),
      ],
    }),
  ],
});

const alloyTable = table(
  ["Alloy", "Metals and elements mixed"],
  [
    ["Brass", "?"],
    ["Bronze", "Copper and tin"],
    ["Steel", "Iron and carbon"],
  ],
  "Common alloys",
);

const alloyUseTable = table(
  ["Use", "Alloy"],
  [
    ["Joining wires when repairing a radio", "?"],
    ["Door handles and taps", "Brass"],
    ["Aircraft bodies", "Duralumin"],
  ],
  "Uses of alloys",
);

const hardnessTable = table(
  ["Material", "Description"],
  [
    ["Pure copper", "Soft, bends easily"],
    ["Pure tin", "Soft, bends easily"],
    ["Bronze (copper and tin)", "?"],
  ],
  "Alloys and pure metals",
);

const brassTable = table(
  ["Material", "Percentage by mass"],
  [
    ["Copper", "70%"],
    ["Zinc", "30%"],
  ],
  "Composition of a brass sample",
);

const alloyCompTable = table(
  ["Alloy", "Contains"],
  [
    ["Steel", "Iron and carbon"],
    ["Stainless steel", "Iron, carbon, chromium and nickel"],
  ],
  "Steel and stainless steel",
);

const alloys = makeConcept({
  slug: "alloys-and-their-uses",
  title: "Alloys and their uses",
  summary:
    "Name common alloys and what they are made of, explain why alloys are harder than pure metals, and link them to uses.",
  lesson: {
    objectives: [
      "Define an alloy and name the metals in brass, bronze, steel, stainless steel, duralumin and solder",
      "Explain why alloys are harder than pure metals",
      "State uses of alloys in Kenya",
    ],
    explanation: [
      "An alloy is a mixture of a metal with one or more other elements, usually other metals. Alloys are made by melting the metals together and letting the mixture cool.",
      "Common alloys: brass is copper and zinc; bronze is copper and tin; steel is iron and a little carbon; stainless steel is iron with chromium and nickel; duralumin is aluminium with copper and magnesium; solder is tin and lead (modern solder often uses tin with other metals instead of lead).",
      "Pure metals are soft because layers of identical atoms slide over each other easily. In an alloy the atoms are of different sizes, so the layers cannot slide easily. This makes alloys harder and stronger. Alloys may also resist corrosion better and can have lower melting points.",
      "Brass is used for door handles, taps and musical instruments. Bronze is used for statues, bells and medals. Steel is used for bridges, railway lines and the Standard Gauge Railway. Stainless steel is used for sinks and cutlery because it does not rust. Duralumin is light and strong, so it is used for aircraft. Solder melts easily and is used to join wires and metal sufurias.",
    ],
    keyFacts: [
      {
        title: "Alloy",
        statement: "A mixture of a metal with other elements, usually metals.",
      },
      {
        title: "Common alloys",
        statement: "Brass $=$ Cu + Zn; bronze $=$ Cu + Sn; steel $=$ Fe + C.",
      },
      {
        title: "Why harder",
        statement: "Atoms of different sizes stop layers of atoms sliding.",
      },
    ],
    workedExample: {
      problem:
        "A brass sample is 70% copper and 30% zinc by mass. Find the mass of zinc in 500 g of brass.",
      steps: ["Zinc is 30% of the mass.", "$\\frac{30}{100}\\times500=150$ g."],
      answer: "150 g",
      diagram: brassTable,
    },
    commonMistakes: [
      "Thinking an alloy is a compound",
      "Mixing up brass (copper and zinc) with bronze (copper and tin)",
      "Saying alloys are softer than pure metals",
    ],
    realLifeLink:
      "Jua kali workers melt scrap aluminium and brass to cast sufurias and door fittings, and solder is used to repair radios and cooking pots in markets.",
    diagrams: [
      alloyTable,
      img(IMG.metals, "Photo of several metals", "Pure metals and alloys."),
      flow(
        "Making an alloy",
        [
          [
            "Weigh the metals",
            "Measure the correct amounts of each metal. For brass, about 70 percent copper and 30 percent zinc by mass.",
          ],
          [
            "Melt the metals together",
            "Heat the metals in a furnace or crucible until both are liquid so that the atoms can move and mix.",
          ],
          [
            "Stir the molten mixture",
            "Mixing spreads the atoms of the different metals evenly, so the alloy has the same properties throughout.",
          ],
          [
            "Pour into moulds and cool",
            "The liquid is poured into moulds and allowed to cool and solidify into the shape needed.",
          ],
          [
            "Solid alloy forms",
            "Atoms of different sizes are now locked in the layers, which cannot slide easily, so the alloy is harder and stronger than the pure metals.",
          ],
        ],
        {
          caption:
            "An alloy is a mixture, not a compound: the metals are not chemically joined.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Alloy",
      statement:
        "An alloy is a mixture of a metal with other elements, usually other metals.",
    },
    {
      kind: "principle",
      title: "Hardness of alloys",
      statement:
        "Atoms of different sizes disturb the layers, so layers slide less easily and alloys are harder.",
    },
  ],
  questions: [
    vq({
      key: "sci9-alloy-1",
      difficulty: "foundation",
      prompt: "Which metals are mixed to make brass? Use the table.",
      diagram: alloyTable,
      answer: {
        type: "mcq",
        options: [
          "Copper and zinc",
          "Copper and tin",
          "Iron and carbon",
          "Aluminium and copper",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Copper and zinc",
      steps: [s("Brass is copper and zinc", "Bronze is copper and tin.", "B1")],
    }),
    vq({
      key: "sci9-alloy-2",
      difficulty: "foundation",
      prompt: "What is an alloy?",
      diagram: img(
        IMG.metals,
        "Photo of several metals",
        "Metals and alloys are used every day.",
      ),
      answer: {
        type: "mcq",
        options: [
          "A mixture of a metal with other elements",
          "A compound of two non-metals",
          "A pure element",
          "A gas in the air",
        ],
        correctIndex: 0,
      },
      finalAnswer: "A mixture of a metal with other elements (usually metals)",
      steps: [
        s("A mixture", "Alloys are mixtures, not compounds.", "B1"),
        s("Of a metal with other elements", "Usually other metals.", "B1"),
      ],
    }),
    vq({
      key: "sci9-alloy-3",
      difficulty: "standard",
      prompt:
        "A jua kali technician repairs a radio by joining wires with a metal that melts easily. Name the alloy.",
      diagram: alloyUseTable,
      answer: {
        type: "mcq",
        options: ["Solder", "Duralumin", "Brass", "Steel"],
        correctIndex: 0,
      },
      finalAnswer: "Solder",
      steps: [
        s("Solder melts easily", "It has a low melting point.", "B1"),
        s("Solder is tin and lead", "It joins metals and wires.", "B1"),
      ],
    }),
    vq({
      key: "sci9-alloy-4",
      difficulty: "standard",
      prompt:
        "Pure copper and pure tin are soft, but bronze is hard. Why is bronze harder?",
      diagram: hardnessTable,
      answer: {
        type: "mcq",
        options: [
          "Atoms of different sizes stop the layers sliding",
          "Bronze has no atoms",
          "Bronze contains only copper atoms",
          "Bronze has more electrons",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Atoms of different sizes stop the layers sliding easily",
      steps: [
        s(
          "Bronze has atoms of different sizes",
          "Copper and tin atoms are different.",
          "B1",
        ),
        s("Layers cannot slide easily", "So the alloy is hard.", "B1"),
      ],
    }),
    vq({
      key: "sci9-alloy-5",
      difficulty: "standard",
      prompt:
        "A brass sample of mass 500 g is 70% copper and 30% zinc. Find the mass of copper in grams.",
      diagram: brassTable,
      answer: { type: "numeric", value: 350, unit: "g" },
      finalAnswer: "350 g",
      steps: [
        s("$\\frac{70}{100}\\times500$", "70% is copper.", "B1"),
        s("$350\\ \\text{g}$", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci9-alloy-6",
      difficulty: "advanced",
      prompt:
        "Steel rusts but stainless steel does not. Use the table to name a metal added to make steel stainless.",
      diagram: alloyCompTable,
      answer: {
        type: "mcq",
        options: ["Chromium", "Carbon", "Iron", "Zinc"],
        correctIndex: 0,
      },
      finalAnswer: "Chromium (nickel is also acceptable)",
      steps: [
        s("Compare the two alloys", "Stainless steel has extra metals.", "B1"),
        s("Chromium is added", "It stops iron rusting.", "B1"),
      ],
      notes: [
        "Accept nickel as an extra metal, but only chromium is among the options.",
      ],
    }),
    vq({
      key: "sci9-alloy-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a jua kali worker makes an alloy. Which step is missing at step 2?",
      diagram: flow("Making an alloy", [
        ["Weigh the metals", "Measure the correct amounts of each metal."],
        ["?"],
        ["Stir the molten mixture", "Atoms of the metals spread evenly."],
        [
          "Pour into moulds and cool",
          "The liquid solidifies in the shape needed.",
        ],
        ["Solid alloy forms", "The alloy is harder than the pure metals."],
      ]),
      answer: {
        type: "mcq",
        options: [
          "Dissolve the metals in water",
          "Melt the metals together",
          "Burn the metals in air",
          "Filter the metals",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Melt the metals together",
      steps: [
        s(
          "The next step is stirring a molten mixture",
          "So the metals must already be liquid.",
          "B1",
        ),
        s(
          "Melt the metals together",
          "Alloys are made by melting metals and mixing them.",
          "B1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Water hardness                                                     */
/* ------------------------------------------------------------------ */

const soapDropsTable = table(
  ["Sample", "Drops of soap before boiling", "Drops of soap after boiling"],
  [
    ["A", "2", "2"],
    ["B", "12", "2"],
    ["C", "12", "12"],
    ["D", "20", "12"],
  ],
  "Drops of soap solution needed to form lather",
  "Same volume of water in each sample.",
);

const boreholeTable = table(
  ["Sample X", "Result with soap"],
  [
    ["Before boiling", "Scum, little lather"],
    ["After boiling", "Scum, little lather"],
  ],
  "Borehole water test",
);

const hardWater = makeConcept({
  slug: "hard-and-soft-water",
  title: "Hard and soft water",
  summary:
    "Explain what makes water hard, tell temporary from permanent hardness, and use the soap test.",
  lesson: {
    objectives: [
      "Define hard and soft water and state what causes hardness",
      "Distinguish temporary hardness from permanent hardness",
      "Use the soap test to compare water samples",
    ],
    explanation: [
      "Soft water forms lather easily with soap. Hard water does not: it forms a scummy solid with soap and needs more soap before lather appears. Hardness is caused by dissolved calcium and magnesium salts, such as $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ ions.",
      "Temporary hardness is caused by dissolved calcium or magnesium hydrogencarbonates, for example $\\text{Ca(HCO}_3)_2$. It is removed by boiling. Permanent hardness is caused by calcium or magnesium sulfates or chlorides, such as $\\text{CaSO}_4$. It is not removed by boiling.",
      "Soap test: shake equal volumes of water with soap solution. Soft water gives lather immediately. Hard water forms scum and needs more soap. If boiling the sample makes it lather easily, the hardness was temporary. If it still forms scum after boiling, the hardness is permanent.",
      "Rain water is soft because it picks up almost no dissolved salts. Water from boreholes in many dry parts of Kenya, which passes through limestone and other rocks, is often hard. Sea water also contains many dissolved salts.",
    ],
    keyFacts: [
      {
        title: "Cause of hardness",
        statement: "Dissolved calcium and magnesium salts.",
      },
      {
        title: "Temporary hardness",
        statement: "Hydrogencarbonates; removed by boiling.",
      },
      {
        title: "Permanent hardness",
        statement: "Sulfates and chlorides; not removed by boiling.",
      },
    ],
    workedExample: {
      problem:
        "A sample needs 12 drops of soap before boiling and 2 drops after boiling. State the type of hardness.",
      steps: [
        "Many drops were needed before boiling, so the water is hard.",
        "After boiling, few drops are needed, so boiling removed the hardness.",
        "Hardness removed by boiling is temporary.",
      ],
      answer: "Temporary hardness",
      diagram: soapDropsTable,
    },
    commonMistakes: [
      "Saying hard water is hard because it contains dirt",
      "Saying boiling removes permanent hardness",
      "Thinking rain water is hard",
    ],
    realLifeLink:
      "In towns such as Machakos and Kitui, borehole water is often hard, so people use more soap when washing and find scale in kettles.",
    diagrams: [
      sim(
        {
          kind: "latherTest",
          samples: [
            { name: "A", hardness: "soft" },
            { name: "B", hardness: "temporary" },
            { name: "C", hardness: "permanent" },
          ],
        },
        {
          caption:
            "Shake each tube with soap, then tick Boil first and shake again.",
        },
      ),
      flow(
        "How water becomes hard",
        [
          [
            "Rain absorbs carbon dioxide",
            "Rain falling through air dissolves some carbon dioxide, CO2, and the soil adds more.",
          ],
          [
            "Weak carbonic acid forms",
            "Dissolved CO2 reacts with water to make a weak acid called carbonic acid, H2CO3.",
          ],
          [
            "Water flows over limestone",
            "Underground water passes through limestone or chalk rocks, which are made of calcium carbonate, CaCO3.",
          ],
          [
            "Calcium dissolves",
            "The weak acid reacts with CaCO3 to form soluble calcium hydrogencarbonate. Magnesium rocks give magnesium salts in the same way.",
          ],
          [
            "Hard water results",
            "The water now carries Ca2+ and Mg2+ ions, which react with soap to form scum.",
          ],
        ],
        { caption: "Limestone areas often have hard borehole water." },
      ),
      flow(
        "Soap test to classify hardness",
        [
          [
            "Shake water with soap",
            "Add soap solution to a fixed volume of water and shake. Soft water lathers quickly.",
          ],
          [
            "Scum and little lather?",
            "If scum forms and more soap is needed, the water is hard because Ca2+ or Mg2+ ions are reacting with the soap.",
          ],
          [
            "Boil a fresh sample",
            "Boiling removes temporary hardness only. Cool it and test again with soap.",
          ],
          [
            "Lather now forms easily?",
            "If yes, the hardness was temporary. If scum still forms, it is permanent hardness.",
          ],
        ],
        { caption: "Comparing the soap needed before and after boiling." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Hard water",
      statement:
        "Water that does not form lather easily with soap because of dissolved calcium or magnesium salts.",
    },
    {
      kind: "property",
      title: "Temporary and permanent hardness",
      statement:
        "Temporary hardness is removed by boiling; permanent hardness is not.",
    },
  ],
  questions: [
    vq({
      key: "sci9-hard-1",
      difficulty: "foundation",
      prompt:
        "Shake the tubes with soap. Which sample forms scum and little lather?",
      diagram: sim({
        kind: "latherTest",
        samples: [
          { name: "A", hardness: "soft" },
          { name: "B", hardness: "permanent" },
        ],
      }),
      answer: {
        type: "mcq",
        options: ["B", "A", "Both", "Neither"],
        correctIndex: 0,
      },
      finalAnswer: "B",
      steps: [
        s("Hard water forms scum", "Sample B is hard.", "B1"),
        s("A is soft and gives lather", "So the answer is B.", "B1"),
      ],
    }),
    vq({
      key: "sci9-hard-2",
      difficulty: "foundation",
      prompt: "Which ions make water hard?",
      answer: {
        type: "mcq",
        options: [
          "Calcium and magnesium ions",
          "Sodium and potassium ions",
          "Chloride and oxide ions",
          "Hydrogen ions only",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Calcium and magnesium ions",
      steps: [
        s("Dissolved calcium salts", "Hardness cause.", "B1"),
        s("Dissolved magnesium salts", "Hardness cause.", "B1"),
      ],
    }),
    vq({
      key: "sci9-hard-3",
      difficulty: "standard",
      prompt: "Use the table. Which sample has temporary hardness only?",
      diagram: soapDropsTable,
      answer: { type: "mcq", options: ["B", "A", "C", "D"], correctIndex: 0 },
      finalAnswer: "B",
      steps: [
        s(
          "Hardness is removed completely by boiling",
          "Drops fall to 2, the same as soft water A.",
          "B1",
        ),
        s("B", "Temporary hardness only.", "B1"),
      ],
    }),
    vq({
      key: "sci9-hard-4",
      difficulty: "standard",
      prompt:
        "Use the table. How many fewer drops does sample D need after boiling?",
      diagram: soapDropsTable,
      answer: { type: "numeric", value: 8 },
      finalAnswer: "8",
      steps: [
        s("Before: 20, after: 12", "Read the table.", "B1"),
        s("$20-12=8$", "Subtract.", "B1"),
      ],
    }),
    vq({
      key: "sci9-hard-5",
      difficulty: "standard",
      prompt:
        "Shake the tubes with soap, then tick 'Boil first' and shake again. Which sample's hardness is removed by boiling?",
      diagram: sim({
        kind: "latherTest",
        samples: [
          { name: "P", hardness: "temporary" },
          { name: "Q", hardness: "soft" },
          { name: "R", hardness: "permanent" },
        ],
      }),
      answer: {
        type: "mcq",
        options: ["P", "Q", "R", "P and R"],
        correctIndex: 0,
      },
      finalAnswer: "P",
      steps: [
        s(
          "P forms scum before boiling and lather after",
          "Boiling removed its hardness.",
          "B1",
        ),
        s("P has temporary hardness", "Q is soft and R stays hard.", "B1"),
      ],
    }),
    vq({
      key: "sci9-hard-6",
      difficulty: "advanced",
      prompt:
        "Borehole water X is tested with soap, as shown. Which compound is most likely dissolved in X?",
      diagram: boreholeTable,
      answer: {
        type: "mcq",
        options: [
          "$\\text{CaSO}_4$",
          "$\\text{Ca(HCO}_3)_2$",
          "$\\text{NaCl}$",
          "$\\text{KNO}_3$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$\\text{CaSO}_4$ (calcium sulfate)",
      steps: [
        s("Still scum after boiling", "Hardness is permanent.", "B1"),
        s(
          "Permanent hardness comes from calcium sulfate or chloride",
          "Calcium hydrogencarbonate would be removed by boiling.",
          "B1",
        ),
        s(
          "$\\text{CaSO}_4$",
          "Sodium and potassium salts do not cause hardness.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-hard-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how water becomes hard. Which step is missing at step 3?",
      diagram: flow("How water becomes hard", [
        [
          "Rain absorbs carbon dioxide",
          "Rain dissolves CO2 from the air and soil.",
        ],
        ["Weak carbonic acid forms", "CO2 and water make carbonic acid."],
        ["?"],
        [
          "Calcium dissolves",
          "Calcium hydrogencarbonate dissolves in the water.",
        ],
        ["Hard water results", "Ca2+ ions now react with soap to form scum."],
      ]),
      answer: {
        type: "mcq",
        options: [
          "Water flows over sandstone only",
          "Water is distilled",
          "Water is boiled",
          "Water flows over limestone",
        ],
        correctIndex: 3,
      },
      finalAnswer: "Water flows over limestone",
      steps: [
        s(
          "Calcium must come from a rock",
          "The next step is calcium dissolving.",
          "B1",
        ),
        s(
          "Limestone (calcium carbonate) reacts with carbonic acid",
          "This puts calcium ions into the water.",
          "B1",
        ),
      ],
    }),
  ],
});

const methodsTable = table(
  ["Method", "Removes temporary hardness", "Removes permanent hardness"],
  [
    ["Boiling", "Yes", "No"],
    ["Adding washing soda", "Yes", "?"],
    ["Distillation", "Yes", "Yes"],
  ],
  "Softening water",
);

const soapCostTable = table(
  ["Water used", "Bars of soap per month"],
  [
    ["Soft water", "4"],
    ["Hard water", "7"],
  ],
  "Soap used by one family",
  "One bar of soap costs KSh 50.",
);

const ionExchangeTable = table(
  ["", "Ions in the water"],
  [
    ["Water entering softener", "Ca2+, Mg2+"],
    ["Water leaving softener", "?"],
  ],
  "Ion exchange softener",
);

const softening = makeConcept({
  slug: "softening-hard-water",
  title: "Removing hardness, advantages and disadvantages",
  summary:
    "Explain how hardness is removed by boiling, washing soda, distillation and ion exchange, and weigh the advantages and disadvantages of hard water.",
  lesson: {
    objectives: [
      "Describe methods of removing temporary and permanent hardness",
      "Explain how scale forms in kettles and boilers",
      "State advantages and disadvantages of hard water",
    ],
    explanation: [
      "Boiling removes temporary hardness only. Calcium hydrogencarbonate breaks down to form insoluble calcium carbonate, water and carbon dioxide. The calcium carbonate settles as a hard, white deposit called scale or kettle fur.",
      "Both kinds of hardness are removed by adding washing soda (sodium carbonate), which makes calcium and magnesium ions form insoluble carbonates, by distillation, and by ion exchange. In an ion exchange softener, calcium and magnesium ions are swapped for sodium ions, which do not cause hardness.",
      "Disadvantages of hard water: it wastes soap because soap forms scum, it leaves scale in kettles, boilers and pipes which wastes fuel and can block pipes, and it spoils the taste of washed clothes.",
      "Advantages of hard water: it tastes pleasant, and the calcium in it helps make strong bones and teeth. It also does not dissolve lead from pipes as easily as soft water does.",
    ],
    keyFacts: [
      { title: "Boiling", statement: "Removes temporary hardness only." },
      {
        title: "Washing soda, distillation, ion exchange",
        statement: "Remove both temporary and permanent hardness.",
      },
      {
        title: "Scale",
        statement: "Calcium carbonate deposited when hard water is heated.",
      },
    ],
    workedExample: {
      problem: "State two ways of softening water with permanent hardness.",
      steps: [
        "Boiling does not work for permanent hardness.",
        "Add washing soda to precipitate the calcium and magnesium ions.",
        "Or use ion exchange or distillation.",
      ],
      answer: "Any two of: washing soda, ion exchange, distillation",
      diagram: methodsTable,
    },
    commonMistakes: [
      "Saying boiling removes all hardness",
      "Saying hard water is harmful to drink",
      "Forgetting that scale wastes fuel by insulating heating elements",
    ],
    realLifeLink:
      "In Kitui and Garissa, families with hard borehole water use extra soap, and hotels and hospitals use water softeners to protect boilers from scale.",
    diagrams: [
      img(
        IMG.kettleScale,
        "A kettle with white scale inside",
        "Scale (kettle fur) from boiling hard water.",
      ),
      methodsTable,
      flow(
        "Removing temporary hardness by boiling",
        [
          [
            "Heat temporary hard water",
            "Water containing calcium hydrogencarbonate, Ca(HCO3)2, is heated to boiling.",
          ],
          [
            "Hydrogencarbonate decomposes",
            "Ca(HCO3)2 breaks down on heating into calcium carbonate, water and carbon dioxide.",
          ],
          [
            "Calcium carbonate precipitates",
            "CaCO3 is insoluble, so it comes out of the solution as a white solid.",
          ],
          [
            "Scale forms",
            "The solid settles as scale on kettles, boilers and pipes. The water now has fewer Ca2+ ions and is softer.",
          ],
        ],
        { caption: "Ca(HCO3)2 gives CaCO3 + H2O + CO2 on heating." },
      ),
      flow(
        "Softening with washing soda",
        [
          [
            "Add washing soda",
            "Washing soda is sodium carbonate, Na2CO3. It is dissolved in the hard water.",
          ],
          [
            "Carbonate ions meet Ca2+ and Mg2+",
            "The carbonate ions combine with the calcium and magnesium ions that cause hardness.",
          ],
          [
            "Insoluble carbonates precipitate",
            "CaCO3 and MgCO3 do not dissolve, so they form a solid precipitate.",
          ],
          [
            "Filter or let it settle",
            "The solid is removed, leaving soft water. This works for both temporary and permanent hardness.",
          ],
        ],
        { caption: "Sodium ions left behind do not cause hardness." },
      ),
      flow(
        "Ion exchange softener",
        [
          [
            "Hard water enters the resin",
            "Hard water flows through a column of resin beads that hold sodium ions, Na+.",
          ],
          [
            "Ca2+ and Mg2+ are swapped",
            "The resin holds on to Ca2+ and Mg2+ ions and releases Na+ ions in exchange. Each Ca2+ replaces two Na+ ions.",
          ],
          [
            "Soft water leaves",
            "The water that leaves contains Na+ ions, which do not make water hard. Both types of hardness are removed.",
          ],
          [
            "Resin is regenerated",
            "When the resin is full of Ca2+ and Mg2+, strong salt solution (brine) is poured through. The Na+ ions in brine push out Ca2+ and Mg2+, and the resin can be used again.",
          ],
        ],
        { caption: "Used in hotels, hospitals and factories." },
      ),
      flow(
        "Distillation of hard water",
        [
          ["Heat the water", "Hard water in a flask is heated until it boils."],
          [
            "Water turns to steam",
            "Only the water evaporates. The dissolved calcium and magnesium salts are not volatile and stay behind.",
          ],
          [
            "Steam cools in a condenser",
            "Cold water around the condenser tube cools the steam so it turns back to liquid.",
          ],
          [
            "Pure water collects",
            "The distillate is pure, soft water with no dissolved salts. It is too costly for large amounts.",
          ],
        ],
        {
          caption:
            "Distillation removes both temporary and permanent hardness.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Softening methods",
      statement:
        "Boiling removes temporary hardness only; washing soda, distillation and ion exchange remove both types.",
    },
    {
      kind: "property",
      title: "Scale",
      statement:
        "Heating temporary hard water deposits insoluble calcium carbonate called scale.",
    },
  ],
  questions: [
    vq({
      key: "sci9-soft-1",
      difficulty: "foundation",
      prompt: "The photo shows scale in a kettle. Which solid forms scale?",
      diagram: img(
        IMG.kettleScale,
        "A kettle with white scale inside",
        "Scale in a kettle.",
      ),
      answer: {
        type: "mcq",
        options: [
          "Calcium carbonate",
          "Sodium chloride",
          "Calcium sulfate",
          "Magnesium chloride",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Calcium carbonate",
      steps: [
        s(
          "Boiling breaks down calcium hydrogencarbonate",
          "Temporary hardness.",
          "B1",
        ),
        s(
          "Calcium carbonate is left",
          "It is insoluble and forms scale.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-soft-2",
      difficulty: "foundation",
      prompt:
        "Use the table. Does adding washing soda remove permanent hardness? Answer Yes or No.",
      diagram: methodsTable,
      answer: { type: "text", accepted: ["Yes", "yes", "YES"] },
      finalAnswer: "Yes",
      steps: [
        s(
          "Washing soda removes calcium and magnesium ions",
          "Both types of hardness.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-soft-3",
      difficulty: "standard",
      prompt:
        "Shake both tubes with soap, then tick 'Boil first'. Which statement is correct?",
      diagram: sim({
        kind: "latherTest",
        samples: [
          { name: "A", hardness: "temporary" },
          { name: "B", hardness: "permanent" },
        ],
      }),
      answer: {
        type: "mcq",
        options: [
          "A becomes soft; boiling does not remove the hardness of B",
          "B becomes soft; boiling does not remove the hardness of A",
          "Both become soft",
          "Neither is affected",
        ],
        correctIndex: 0,
      },
      finalAnswer: "A becomes soft; boiling does not remove the hardness of B",
      steps: [
        s("A has temporary hardness", "Boiling removes it.", "B1"),
        s("B has permanent hardness", "Boiling does not remove it.", "B1"),
      ],
    }),
    vq({
      key: "sci9-soft-4",
      difficulty: "standard",
      prompt: "Which is an advantage of hard water?",
      answer: {
        type: "mcq",
        options: [
          "It supplies calcium for strong bones and teeth",
          "It saves soap",
          "It forms scale in boilers",
          "It forms lather easily",
        ],
        correctIndex: 0,
      },
      finalAnswer: "It supplies calcium for strong bones and teeth",
      steps: [
        s(
          "Hard water contains dissolved calcium",
          "Calcium builds bones and teeth.",
          "B1",
        ),
        s(
          "Other options are disadvantages or untrue",
          "Scale and wasted soap are disadvantages.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-soft-5",
      difficulty: "standard",
      prompt:
        "Use the table. How much extra does the family spend on soap each month because of hard water, in KSh?",
      diagram: soapCostTable,
      answer: { type: "numeric", value: 150, unit: "KSh" },
      finalAnswer: "KSh 150",
      steps: [
        s("$7-4=3$ extra bars", "Difference in bars.", "B1"),
        s("$3\\times50=150$", "Cost of extra bars.", "B1"),
      ],
    }),
    vq({
      key: "sci9-soft-6",
      difficulty: "advanced",
      prompt:
        "In an ion exchange softener, calcium and magnesium ions are replaced. Which ions leave in the softened water?",
      diagram: ionExchangeTable,
      answer: {
        type: "mcq",
        options: [
          "$\\text{Na}^+$",
          "$\\text{Ca}^{2+}$",
          "$\\text{Mg}^{2+}$",
          "$\\text{SO}_4^{2-}$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$\\text{Na}^+$ (sodium ions)",
      steps: [
        s(
          "Ca and Mg ions are taken up by the resin",
          "These cause hardness.",
          "B1",
        ),
        s(
          "Sodium ions are released in exchange",
          "Sodium ions do not cause hardness.",
          "B1",
        ),
        s("$\\text{Na}^+$", "Answer.", "B1"),
      ],
    }),
    vq({
      key: "sci9-soft-7",
      difficulty: "advanced",
      prompt:
        "The flow chart shows how an ion exchange softener works. Which step comes next after step 3?",
      diagram: flow("Ion exchange softener", [
        [
          "Hard water enters the resin",
          "Water flows through resin beads holding Na+ ions.",
        ],
        [
          "Ca2+ and Mg2+ are swapped",
          "The resin takes up Ca2+ and Mg2+ and releases Na+.",
        ],
        ["Soft water leaves", "The water now contains Na+ ions only."],
        ["?"],
      ]),
      answer: {
        type: "mcq",
        options: [
          "The resin is boiled to make scale",
          "The resin is washed with brine to regenerate it",
          "The resin is replaced with limestone",
          "Washing soda is added to the resin",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The resin is washed with brine to regenerate it",
      steps: [
        s(
          "The resin becomes full of Ca2+ and Mg2+ ions",
          "It can no longer soften water.",
          "B1",
        ),
        s(
          "Strong salt solution (brine) supplies Na+ ions",
          "They push out Ca2+ and Mg2+ so the resin is ready to use again.",
          "B1",
        ),
      ],
    }),
  ],
});

export const mixtures: StrandSeed = {
  slug: "mixtures-elements-and-compounds",
  title: "Mixtures, Elements and Compounds",
  subStrands: [
    {
      slug: "structure-of-the-atom",
      title: "Structure of the atom",
      description:
        "Sub-atomic particles, atomic and mass numbers, isotopes, electron arrangement and ions.",
      concepts: [subAtomic, electronsAndIons],
    },
    {
      slug: "metals-and-alloys",
      title: "Metals and alloys",
      description:
        "Properties and uses of metals, rusting, and alloys such as brass, bronze and steel.",
      concepts: [metalsProperties, alloys],
    },
    {
      slug: "water-hardness",
      title: "Water hardness",
      description:
        "Hard and soft water, temporary and permanent hardness, and how hardness is removed.",
      concepts: [hardWater, softening],
    },
  ],
};
