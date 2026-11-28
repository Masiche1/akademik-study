import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 Chemistry — expansion B.
 * Covers: metals (properties, reactivity, extraction, corrosion),
 * non-metals and their uses, carbon compounds, mole concept basics,
 * and laboratory apparatus and safety. */

const metalsProperties = makeConcept({
  slug: "metals-properties-and-extraction",
  title: "Metals: properties and extraction",
  summary:
    "Describe metal properties, the reactivity series, extraction of metals from ores and prevention of corrosion.",
  lesson: {
    objectives: [
      "State physical and chemical properties of metals",
      "Arrange metals in the reactivity series",
      "Explain extraction of metals by reduction with carbon",
      "Describe corrosion and how to prevent it",
    ],
    explanation: [
      "Metals are typically lustrous (shiny), good conductors of heat and electricity, malleable (beatable into sheets), ductile (drawn into wires) and have high melting points. Chemically, metals react with oxygen to form basic oxides, with acids to produce hydrogen, and displace less reactive metals from their salt solutions. Exceptions: mercury is liquid at room temperature; sodium and potassium are soft and stored under oil.",
      "The reactivity series orders metals from most to least reactive: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, copper, silver, gold. A more reactive metal displaces a less reactive one from its compound — zinc displaces copper from copper sulphate but copper cannot displace zinc. Metals above carbon in the series are extracted by electrolysis; metals below carbon are extracted by reduction with carbon (e.g. iron from haematite Fe2O3 in a blast furnace). Gold and silver occur native (uncombined).",
      "Corrosion is the slow destruction of metals by reaction with oxygen and moisture — rusting of iron is the commonest example (hydrated iron(III) oxide). Prevention methods include painting, oiling, galvanising (zinc coating), tinning and sacrificial protection with a more reactive metal like magnesium or zinc.",
    ],
    keyFacts: [
      {
        title: "Metal properties",
        statement:
          "Lustrous, conduct heat/electricity, malleable, ductile, high m.p.",
      },
      {
        title: "Reactivity series",
        statement: "K Na Ca Mg Al Zn Fe Pb Cu Ag Au — most to least reactive.",
      },
      {
        title: "Extraction",
        statement:
          "Below carbon: reduce ore with carbon; above carbon: electrolysis; Au/Ag occur native.",
      },
      {
        title: "Corrosion",
        statement:
          "Reaction with oxygen/moisture; iron rusts — prevent by painting, oiling, galvanising.",
      },
    ],
    workedExample: {
      problem:
        "Why is iron extracted using carbon in a blast furnace while aluminium requires electrolysis?",
      steps: [
        "Iron is below carbon in the reactivity series, so carbon can reduce its oxide.",
        "Aluminium is above carbon, so carbon cannot reduce it — electrolysis is needed.",
      ],
      answer:
        "Iron is less reactive than carbon so it can be reduced by carbon; aluminium is more reactive than carbon, requiring electrolysis.",
    },
    commonMistakes: [
      "Thinking all metals are hard — sodium and potassium are soft",
      "Reversing the displacement rule — the MORE reactive metal displaces",
      "Saying rusting needs only water — it needs both oxygen and water",
    ],
    realLifeLink:
      "Galvanised iron sheets roof Kenyan buildings; copper wires conduct electricity; gold occurs native because it is unreactive.",
  },
  principles: [
    {
      kind: "definition",
      title: "Reactivity series",
      statement:
        "An order of metals from most to least reactive, used to predict displacement and extraction.",
    },
    {
      kind: "principle",
      title: "Displacement",
      statement:
        "A more reactive metal displaces a less reactive metal from its compound.",
    },
    {
      kind: "principle",
      title: "Extraction",
      statement:
        "Metals below carbon are extracted by reduction with carbon; metals above carbon by electrolysis.",
    },
  ],
  questions: [
    q1(
      "kcchem-b-met-01",
      "foundation",
      "Which is NOT a typical property of metals?",
      mcq(
        [
          "Good conductor of electricity",
          "Malleable",
          "Brittle and dull",
          "Lustrous",
        ],
        2,
      ),
      "Brittle and dull — that describes non-metals.",
      ["Metals are lustrous, malleable, ductile conductors."],
    ),
    q1(
      "kcchem-b-met-02",
      "foundation",
      "Which metal is liquid at room temperature?",
      mcq(["Iron", "Mercury", "Copper", "Zinc"], 1),
      "Mercury (Hg).",
      ["Hg is the only liquid metal at room temperature."],
    ),
    q1(
      "kcchem-b-met-03",
      "standard",
      "Arrange these metals in order of decreasing reactivity: copper, potassium, iron, magnesium.",
      text(["potassium, magnesium, iron, copper"]),
      "Potassium > magnesium > iron > copper.",
      ["Reactivity series order."],
    ),
    q1(
      "kcchem-b-met-04",
      "standard",
      "Will zinc displace copper from copper(II) sulphate solution? Explain.",
      text(["yes — zinc is more reactive than copper", "yes, Zn displaces Cu"]),
      "Yes — zinc is above copper in the reactivity series, so it displaces copper, forming zinc sulphate and copper metal.",
      ["More reactive metal displaces less reactive."],
    ),
    q1(
      "kcchem-b-met-05",
      "standard",
      "What gas is produced when a metal reacts with dilute acid?",
      text(["hydrogen", "oxygen", "carbon dioxide", "chlorine"]),
      "Hydrogen gas — metal + acid → salt + H2.",
      ["Metals above hydrogen displace it from acids."],
    ),
    q1(
      "kcchem-b-met-06",
      "foundation",
      "Rusting of iron requires...",
      mcq(
        ["oxygen only", "water only", "both oxygen and water", "heat only"],
        2,
      ),
      "Both oxygen and water (moisture).",
      ["Rusting is electrochemical — needs O2 and H2O."],
    ),
    q1(
      "kcchem-b-met-07",
      "standard",
      "Name two methods of preventing iron from rusting.",
      text([
        "painting and galvanising",
        "painting, oiling, galvanising, tinning",
      ]),
      "Any two: painting, oiling, greasing, galvanising (zinc coating), tinning, sacrificial protection.",
      ["Barrier or sacrificial protection."],
    ),
    q1(
      "kcchem-b-met-08",
      "advanced",
      "Explain why aluminium, though reactive, does not corrode easily in air.",
      text([
        "a protective layer of aluminium oxide forms on its surface",
        "Al2O3 layer protects it",
      ]),
      "Aluminium forms a thin, adherent layer of aluminium oxide (Al2O3) that protects the metal beneath from further corrosion.",
      ["Protective oxide layer."],
    ),
    q1(
      "kcchem-b-met-09",
      "foundation",
      "Which metal is extracted by electrolysis rather than carbon reduction?",
      mcq(["Iron", "Copper", "Aluminium", "Zinc"], 2),
      "Aluminium — it is above carbon in the reactivity series.",
      ["Al is more reactive than carbon."],
    ),
    q1(
      "kcchem-b-met-10",
      "standard",
      "What is galvanising?",
      text([
        "coating iron with zinc to prevent rusting",
        "zinc coating on iron for protection",
      ]),
      "Galvanising is coating iron or steel with a layer of zinc, which protects against rusting — the zinc corrodes preferentially.",
      ["Definition of galvanising."],
    ),
    q1(
      "kcchem-b-met-11",
      "standard",
      "Why are sodium and potassium stored under oil?",
      text([
        "they react violently with air and water; oil excludes them",
        "very reactive metals — stored under oil",
      ]),
      "Sodium and potassium are very reactive and would react with oxygen and moisture in air; storing under oil excludes air and water.",
      ["Reactivity → storage under oil."],
    ),
    q1(
      "kcchem-b-met-12",
      "advanced",
      "A metal M displaces silver from silver nitrate but not copper from copper sulphate. Where does M lie in the reactivity series?",
      text([
        "between copper and silver — more reactive than silver, less than copper",
        "below copper but above silver",
      ]),
      "M is less reactive than copper (cannot displace it) but more reactive than silver (can displace it) — so it lies between Cu and Ag in the series.",
      ["Displacement tests position in series."],
    ),
    q1(
      "kcchem-b-met-13",
      "foundation",
      "Which property makes copper useful for electrical wires?",
      mcq(
        [
          "High density",
          "Good electrical conductivity",
          "Brittleness",
          "Low melting point",
        ],
        1,
      ),
      "Good electrical conductivity.",
      ["Copper conducts electricity well and is ductile."],
    ),
    q1(
      "kcchem-b-met-14",
      "standard",
      "Write the word equation for the reaction of zinc with dilute sulphuric acid.",
      text([
        "zinc + sulphuric acid → zinc sulphate + hydrogen",
        "Zn + H2SO4 → ZnSO4 + H2",
      ]),
      "Zinc + sulphuric acid → zinc sulphate + hydrogen (Zn + H2SO4 → ZnSO4 + H2).",
      ["Metal + acid → salt + H2."],
    ),
    q1(
      "kcchem-b-met-15",
      "standard",
      "What is an ore? Give an example of an iron ore.",
      text([
        "a naturally occurring mineral from which a metal is extracted; haematite",
        "natural source of metal; Fe2O3/haematite",
      ]),
      "An ore is a naturally occurring mineral from which a metal can be extracted economically; haematite (Fe2O3) is the main iron ore.",
      ["Definition + example."],
    ),
    q1(
      "kcchem-b-met-16",
      "foundation",
      "Which of these metals does NOT react with dilute hydrochloric acid?",
      mcq(["Zinc", "Iron", "Copper", "Magnesium"], 2),
      "Copper — it is below hydrogen in the reactivity series.",
      ["Metals below H do not displace it from acids."],
    ),
    q1(
      "kcchem-b-met-17",
      "advanced",
      "Explain the role of carbon in the blast furnace for extracting iron.",
      text([
        "carbon reduces iron oxide to iron and provides heat; CO reduces Fe2O3",
        "carbon is the reducing agent",
      ]),
      "In the blast furnace, carbon (as coke) burns to provide heat and forms carbon monoxide, which reduces iron oxide (Fe2O3) to molten iron; carbon also removes impurities as slag.",
      ["Reduction + heat + slag."],
    ),
    q1(
      "kcchem-b-met-18",
      "standard",
      "Name two uses of aluminium.",
      text([
        "making aircraft bodies and cooking utensils",
        "foil, aircraft, cables, cans",
      ]),
      "Any two: aircraft bodies, cooking utensils, foil, overhead cables, drinks cans.",
      ["Al is light, strong, corrosion-resistant."],
    ),
    q1(
      "kcchem-b-met-19",
      "foundation",
      "The most reactive group of metals in the periodic table is...",
      mcq(["Group 2", "Group 1", "Group 7", "Group 0"], 1),
      "Group 1 — the alkali metals.",
      ["Group 1 metals are the most reactive metals."],
    ),
    q1(
      "kcchem-b-met-20",
      "standard",
      "What is meant by a metal being 'malleable' and 'ductile'?",
      text([
        "malleable = can be beaten into sheets; ductile = drawn into wires",
        "beatable into sheets; drawable into wires",
      ]),
      "Malleable means it can be beaten into thin sheets; ductile means it can be drawn into wires — both result from metallic bonding.",
      ["Definitions of malleable and ductile."],
    ),
    q1(
      "kcchem-b-met-21",
      "advanced",
      "Why is copper used for water pipes rather than iron?",
      text([
        "copper does not rust/react with water; iron corrodes",
        "Cu resists corrosion",
      ]),
      "Copper resists corrosion by water and air, whereas iron rusts; copper is also ductile, making it suitable for pipes.",
      ["Corrosion resistance matters."],
    ),
    q1(
      "kcchem-b-met-22",
      "standard",
      "What is a sacrificial metal? Give an example of its use.",
      text([
        "a more reactive metal attached to protect a less reactive one; magnesium blocks on ships/boilers",
        "sacrificial protection e.g. Mg on ship hulls",
      ]),
      "A sacrificial metal is a more reactive metal attached to a structure so it corrodes instead — e.g. magnesium or zinc blocks bolted to ship hulls and water heaters.",
      ["Definition + example."],
    ),
    q1(
      "kcchem-b-met-23",
      "foundation",
      "Gold and silver occur in nature as...",
      mcq(["oxides", "sulphides", "native metals", "carbonates"], 2),
      "Native metals — uncombined, because they are unreactive.",
      ["Unreactive metals occur free."],
    ),
    q1(
      "kcchem-b-met-24",
      "advanced",
      "Compare the reactions of sodium and copper with cold water.",
      text([
        "sodium reacts violently with cold water; copper does not react",
        "Na reacts vigorously; Cu no reaction",
      ]),
      "Sodium (very reactive, Group 1) reacts vigorously with cold water releasing hydrogen; copper (below hydrogen) does not react with water at all.",
      ["Reactivity difference in water."],
    ),
    q1(
      "kcchem-b-met-25",
      "standard",
      "Write the word equation for iron reacting with dilute sulphuric acid.",
      text([
        "iron + sulphuric acid → iron(II) sulphate + hydrogen",
        "Fe + H2SO4 → FeSO4 + H2",
      ]),
      "Iron + sulphuric acid → iron(II) sulphate + hydrogen (Fe + H2SO4 → FeSO4 + H2).",
      ["Metal + acid → salt + H2."],
    ),
    q1(
      "kcchem-b-met-26",
      "standard",
      "Why is the reactivity series useful to a chemist?",
      text([
        "predicts displacement reactions and the method of extraction",
        "it predicts reactions and extraction methods",
      ]),
      "It predicts whether a displacement reaction will occur and determines the extraction method — carbon reduction below carbon, electrolysis above.",
      ["Uses of the series."],
    ),
    q1(
      "kcchem-b-met-27",
      "advanced",
      "Explain why zinc is used to galvanise iron even though zinc is itself reactive.",
      text([
        "zinc forms a protective oxide layer and corrodes preferentially, protecting the iron",
        "sacrificial protection — zinc corrodes first",
      ]),
      "Zinc is more reactive than iron, so it oxidises preferentially forming a protective ZnO layer; even where scratched, zinc corrodes instead of the iron (sacrificial protection).",
      ["Zinc sacrifices itself for iron."],
    ),
  ],
});

const nonMetals = makeConcept({
  slug: "non-metals-and-their-uses",
  title: "Non-metals and their uses",
  summary:
    "Describe the properties of non-metals and the uses of oxygen, hydrogen, nitrogen and halogens.",
  lesson: {
    objectives: [
      "State properties of non-metals",
      "Give uses of oxygen, hydrogen and nitrogen",
      "Describe the properties and uses of halogens",
      "Relate non-metal properties to their position in the periodic table",
    ],
    explanation: [
      "Non-metals are typically dull (non-lustrous), poor conductors of heat and electricity, brittle when solid and have low melting points. They form acidic oxides (e.g. CO2, SO2) unlike the basic oxides of metals. Non-metals occupy the right side of the periodic table. Exceptions: graphite conducts electricity and diamond is very hard.",
      "Oxygen supports combustion and respiration — used in hospitals, welding and steel making. Hydrogen is used in hydrogenation of oils, as a fuel and in manufacture of ammonia and methanol; it burns with a pale blue flame. Nitrogen is inert and used in food packaging to prevent oxidation, in cryogenics and to make ammonia fertiliser.",
      "The halogens (Group 7) are reactive non-metals: chlorine is a greenish-yellow gas used to disinfect water and make PVC; bromine is a red-brown liquid used in flame retardants and dyes; iodine is a dark solid used as an antiseptic and in thyroid medication. Halogens become less reactive down the group: F > Cl > Br > I.",
    ],
    keyFacts: [
      {
        title: "Non-metal properties",
        statement: "Dull, poor conductors, brittle, low m.p., acidic oxides.",
      },
      {
        title: "Oxygen",
        statement:
          "Supports combustion/respiration; used in hospitals and welding.",
      },
      {
        title: "Hydrogen",
        statement: "Fuel, hydrogenation of oils, ammonia manufacture.",
      },
      {
        title: "Nitrogen",
        statement: "Inert; food packaging, cryogenics, ammonia fertiliser.",
      },
      {
        title: "Halogens",
        statement: "Group 7; Cl disinfects water; reactivity F>Cl>Br>I.",
      },
    ],
    workedExample: {
      problem: "Why is nitrogen used to pack crisps and flour?",
      steps: [
        "Nitrogen is unreactive/inert.",
        "It excludes oxygen, preventing oxidation and spoilage.",
      ],
      answer:
        "Nitrogen is inert so it displaces air, preventing oxidation and microbial spoilage of the food.",
    },
    commonMistakes: [
      "Thinking all non-metals are gases — carbon, sulphur, phosphorus, iodine are solids",
      "Thinking non-metals never conduct — graphite conducts electricity",
      "Reversing halogen reactivity — reactivity decreases down Group 7",
    ],
    realLifeLink:
      "Chlorine disinfects drinking water; nitrogen packing keeps foods fresh; oxygen cylinders save lives in hospitals and divers.",
  },
  principles: [
    {
      kind: "property",
      title: "Non-metal properties",
      statement:
        "Dull, brittle, poor conductors, low melting points, acidic oxides.",
    },
    {
      kind: "convention",
      title: "Halogen reactivity",
      statement: "Reactivity decreases down Group 7: F > Cl > Br > I.",
    },
  ],
  questions: [
    q1(
      "kcchem-b-nm-01",
      "foundation",
      "Which is a typical property of non-metals?",
      mcq(
        [
          "Lustrous surface",
          "Good conductor of electricity",
          "Brittle when solid",
          "Malleable",
        ],
        2,
      ),
      "Brittle when solid — non-metals are brittle and dull.",
      ["Non-metals: dull, brittle, poor conductors."],
    ),
    q1(
      "kcchem-b-nm-02",
      "foundation",
      "Which gas is essential for respiration?",
      mcq(["Nitrogen", "Oxygen", "Hydrogen", "Chlorine"], 1),
      "Oxygen.",
      ["O2 is needed for aerobic respiration."],
    ),
    q1(
      "kcchem-b-nm-03",
      "standard",
      "Give two uses of hydrogen.",
      text([
        "fuel and hydrogenation of oils",
        "making ammonia, fuel, hydrogenation",
      ]),
      "Any two: fuel, hydrogenation of vegetable oils, manufacture of ammonia and methanol.",
      ["Uses of H2."],
    ),
    q1(
      "kcchem-b-nm-04",
      "standard",
      "Why is nitrogen used in the packaging of foods like crisps?",
      text([
        "it is inert and prevents oxidation/spoilage",
        "nitrogen excludes oxygen",
      ]),
      "Nitrogen is inert, so it displaces oxygen and prevents oxidation and microbial growth that would spoil the food.",
      ["Inert gas packaging."],
    ),
    q1(
      "kcchem-b-nm-05",
      "foundation",
      "Which halogen is used to disinfect water?",
      mcq(["Fluorine", "Chlorine", "Bromine", "Iodine"], 1),
      "Chlorine.",
      ["Cl2 is used in water treatment."],
    ),
    q1(
      "kcchem-b-nm-06",
      "standard",
      "State the reactivity order of the halogens.",
      text(["F > Cl > Br > I", "fluorine most reactive, iodine least"]),
      "Fluorine > chlorine > bromine > iodine — reactivity decreases down Group 7.",
      ["Halogen reactivity order."],
    ),
    q1(
      "kcchem-b-nm-07",
      "standard",
      "Give two uses of chlorine.",
      text([
        "disinfecting water and making PVC",
        "water treatment, bleach, PVC",
      ]),
      "Any two: disinfecting water, making PVC plastics, producing bleach, sterilising.",
      ["Uses of Cl2."],
    ),
    q1(
      "kcchem-b-nm-08",
      "advanced",
      "Explain why oxides of non-metals are acidic while oxides of metals are basic, using CO2 and CaO as examples.",
      text([
        "non-metal oxides dissolve in water to give acids; metal oxides give bases/alkalis",
        "CO2 + water → carbonic acid; CaO + water → calcium hydroxide",
      ]),
      "CO2 dissolves in water to form carbonic acid (acidic oxide); CaO reacts with water to form calcium hydroxide (basic oxide) — this reflects the non-metallic vs metallic nature.",
      ["Oxide acidity follows element type."],
    ),
    q1(
      "kcchem-b-nm-09",
      "foundation",
      "Which of these is a non-metal?",
      mcq(["Copper", "Sulphur", "Iron", "Sodium"], 1),
      "Sulphur — a yellow non-metal solid.",
      ["S is a non-metal; others are metals."],
    ),
    q1(
      "kcchem-b-nm-10",
      "standard",
      "What is the main use of nitrogen in agriculture?",
      text([
        "manufacture of ammonia fertiliser",
        "making ammonia for fertilisers",
      ]),
      "Nitrogen is used to manufacture ammonia (Haber process), which is converted into nitrogen fertilisers for crops.",
      ["N2 → NH3 → fertiliser."],
    ),
    q1(
      "kcchem-b-nm-11",
      "standard",
      "Why must hydrogen be handled carefully?",
      text([
        "it is highly flammable and forms explosive mixtures with air",
        "flammable gas",
      ]),
      "Hydrogen is extremely flammable and forms explosive mixtures with air, so it must be handled carefully.",
      ["H2 flammability hazard."],
    ),
    q1(
      "kcchem-b-nm-12",
      "foundation",
      "Which gas supports combustion?",
      mcq(["Nitrogen", "Oxygen", "Carbon dioxide", "Helium"], 1),
      "Oxygen — it supports burning.",
      ["O2 supports combustion."],
    ),
    q1(
      "kcchem-b-nm-13",
      "standard",
      "Give the colours and states of the halogens at room temperature.",
      text([
        "chlorine greenish-yellow gas; bromine red-brown liquid; iodine dark solid",
        "Cl2 gas, Br2 liquid, I2 solid",
      ]),
      "Chlorine is a greenish-yellow gas, bromine a red-brown liquid and iodine a dark grey solid — states change down the group.",
      ["Recall halogen states/colours."],
    ),
    q1(
      "kcchem-b-nm-14",
      "advanced",
      "Explain why fluorine is the most reactive halogen.",
      text([
        "smallest atom, outer electron closest to nucleus, gains electron most easily",
        "highest electron affinity — small atom",
      ]),
      "Fluorine has the smallest atom; its outer electron shell is closest to the nucleus and it gains an electron most readily, making it the most reactive halogen.",
      ["Atomic size → reactivity down group."],
    ),
    q1(
      "kcchem-b-nm-15",
      "standard",
      "Name two uses of oxygen.",
      text([
        "respiration in hospitals and welding/cutting metals",
        "medical oxygen, welding, steel making",
      ]),
      "Any two: medical oxygen for patients, welding and metal cutting, steel making, diving.",
      ["Uses of O2."],
    ),
    q1(
      "kcchem-b-nm-16",
      "foundation",
      "Which non-metal is a good conductor of electricity in one form?",
      mcq(["Sulphur", "Graphite (carbon)", "Phosphorus", "Iodine"], 1),
      "Graphite — an allotrope of carbon conducts electricity.",
      ["Graphite is an exception to non-metal conductivity."],
    ),
    q1(
      "kcchem-b-nm-17",
      "standard",
      "Why is iodine used as an antiseptic?",
      text(["it kills germs/microorganisms on skin", "iodine is antiseptic"]),
      "Iodine is antiseptic — it kills bacteria and other microorganisms, so dilute iodine solution is applied to wounds.",
      ["Antiseptic property."],
    ),
    q1(
      "kcchem-b-nm-18",
      "advanced",
      "Compare the reactions of chlorine and iodine with potassium iodide solution.",
      text([
        "chlorine displaces iodine (more reactive); iodine cannot displace chlorine",
        "Cl2 + KI → I2 + KCl; I2 + KCl no reaction",
      ]),
      "Chlorine is more reactive, so it displaces iodine from potassium iodide: Cl2 + 2KI → 2KCl + I2. Iodine cannot displace chlorine because it is less reactive.",
      ["Halogen displacement test."],
    ),
    q1(
      "kcchem-b-nm-19",
      "foundation",
      "Nitrogen makes up about what percentage of air?",
      num(78, "%", 1),
      "About 78% of air is nitrogen.",
      ["Air is ~78% N2, ~21% O2."],
    ),
    q1(
      "kcchem-b-nm-20",
      "standard",
      "Give two uses of carbon (non-metal) in daily life.",
      text([
        "pencil lead (graphite), fuel (charcoal/diamonds)",
        "graphite pencils, charcoal fuel, diamond jewellery",
      ]),
      "Any two: graphite in pencils, charcoal/coal as fuel, diamond in jewellery and cutting tools.",
      ["Uses of carbon allotropes."],
    ),
    q1(
      "kcchem-b-nm-21",
      "standard",
      "Why is chlorine gas dangerous?",
      text(["it is toxic and an irritant to eyes and lungs", "toxic gas"]),
      "Chlorine is a toxic gas that irritates the eyes, skin and lungs, so it must be handled in a fume cupboard.",
      ["Toxicity of Cl2."],
    ),
    q1(
      "kcchem-b-nm-22",
      "foundation",
      "Which group do the halogens belong to?",
      mcq(["Group 1", "Group 2", "Group 7", "Group 0"], 2),
      "Group 7.",
      ["Halogens = Group 7."],
    ),
    q1(
      "kcchem-b-nm-23",
      "advanced",
      "Explain why non-metals tend to gain electrons while metals tend to lose them.",
      text([
        "non-metals have nearly full outer shells so gain electrons; metals have few outer electrons so lose them",
        "non-metals need few electrons; metals have few to lose",
      ]),
      "Non-metals have nearly full outer shells and only need to gain a few electrons; metals have few outer electrons that are easily lost — this gives ions of opposite charge that attract in ionic bonding.",
      ["Electron gain vs loss explains ionic bonding."],
    ),
    q1(
      "kcchem-b-nm-24",
      "standard",
      "What is the chemical test for hydrogen gas?",
      text([
        "a burning splint gives a 'pop' sound",
        "pop test with burning splint",
      ]),
      "A burning splint held near hydrogen produces a 'pop' sound as the gas ignites.",
      ["Pop test for H2."],
    ),
    q1(
      "kcchem-b-nm-25",
      "standard",
      "Name two uses of bromine.",
      text([
        "flame retardants and dyes",
        "fire retardants, photographic chemicals, medicines",
      ]),
      "Any two: flame retardants, dyes, photographic chemicals, medicines/sedatives.",
      ["Uses of Br2."],
    ),
    q1(
      "kcchem-b-nm-26",
      "foundation",
      "Which non-metal oxide turns limewater milky?",
      mcq(["SO2", "CO2", "H2O", "NO2 all no"], 1),
      "CO2 — carbon dioxide turns limewater milky.",
      ["CO2 + Ca(OH)2 → CaCO3 (milky)."],
    ),
    q1(
      "kcchem-b-nm-27",
      "advanced",
      "Explain why hydrogen is used to hydrogenate vegetable oils and what this does.",
      text([
        "hydrogen adds across double bonds converting oils to fats — solidifying them",
        "hydrogenation converts liquid oils to solid fats",
      ]),
      "Hydrogen is added across the carbon-carbon double bonds in unsaturated vegetable oils (hydrogenation), converting them into saturated fats that are solid at room temperature — used to make margarine.",
      ["Hydrogenation → saturated fats."],
    ),
  ],
});

const carbonCompounds = makeConcept({
  slug: "carbon-compounds",
  title: "Carbon compounds",
  summary:
    "Describe allotropes of carbon, hydrocarbons, fuels and the unique bonding of carbon.",
  lesson: {
    objectives: [
      "Explain why carbon forms so many compounds",
      "Describe the allotropes of carbon: diamond, graphite, fullerene",
      "Define hydrocarbons and distinguish saturated from unsaturated",
      "Describe common fuels and their combustion",
    ],
    explanation: [
      "Carbon is unique because it forms four covalent bonds and can chain with itself (catenation) into millions of compounds. Carbon compounds are studied in organic chemistry. The simplest carbon compounds are hydrocarbons — compounds of carbon and hydrogen only, e.g. methane CH4, ethane C2H6, propane C3H8.",
      "Carbon exists as allotropes — different forms of the same element. Diamond has each carbon bonded to four others in a giant tetrahedral lattice — the hardest natural substance, used in cutting tools and jewellery. Graphite has carbon layers with delocalised electrons — soft, slippery and conducts electricity (pencil 'lead', lubricant). Fullerenes (e.g. C60 buckminsterfullerene) are spherical cage-like molecules.",
      "Hydrocarbons are saturated if they contain only single C-C bonds (alkanes: methane, ethane, propane) or unsaturated if they contain double/triple bonds (alkenes like ethene C2H4, alkynes like ethyne C2H2). Saturated hydrocarbons burn completely to CO2 and water; unsaturated ones may burn with a smoky flame. Fuels such as petrol, diesel, kerosene, natural gas (methane) and charcoal are carbon-based; their combustion releases energy.",
    ],
    keyFacts: [
      {
        title: "Catenation",
        statement:
          "Carbon's ability to bond with itself forming chains and rings.",
      },
      {
        title: "Diamond",
        statement:
          "Giant tetrahedral lattice; hardest substance; cutting tools.",
      },
      {
        title: "Graphite",
        statement:
          "Layered sheets; conducts electricity; pencil lead, lubricant.",
      },
      {
        title: "Hydrocarbons",
        statement:
          "C and H only; saturated = single bonds, unsaturated = double/triple bonds.",
      },
    ],
    workedExample: {
      problem: "Why does graphite conduct electricity but diamond does not?",
      steps: [
        "In graphite each carbon is bonded to only three others, leaving one delocalised electron per atom.",
        "These free electrons carry current; diamond has all four electrons tied in bonds — no free electrons.",
      ],
      answer:
        "Graphite has delocalised electrons that carry charge; diamond has none.",
    },
    commonMistakes: [
      "Thinking diamond and graphite are different elements — they are allotropes of carbon",
      "Confusing saturated (single bonds) with unsaturated (double bonds)",
      "Thinking all carbon compounds are fuels — many are not",
    ],
    realLifeLink:
      "Diamonds in jewellery, graphite in pencils and lubricants, petrol and natural gas fuels, and plastics are all carbon compounds.",
  },
  principles: [
    {
      kind: "definition",
      title: "Allotrope",
      statement:
        "Different structural forms of the same element in the same physical state.",
    },
    {
      kind: "definition",
      title: "Hydrocarbon",
      statement: "A compound containing only carbon and hydrogen.",
    },
    {
      kind: "principle",
      title: "Catenation",
      statement:
        "Carbon atoms bond with each other to form chains, branches and rings.",
    },
  ],
  questions: [
    q1(
      "kcchem-b-carb-01",
      "foundation",
      "Allotropes are...",
      mcq(
        [
          "different elements",
          "different forms of the same element",
          "different compounds",
          "mixtures of elements",
        ],
        1,
      ),
      "Different structural forms of the same element.",
      ["Diamond and graphite are carbon allotropes."],
    ),
    q1(
      "kcchem-b-carb-02",
      "foundation",
      "Diamond is hard because...",
      mcq(
        [
          "it is metallic",
          "each carbon is bonded to four others in a rigid 3-D lattice",
          "it contains water",
          "it is an alloy",
        ],
        1,
      ),
      "Its giant tetrahedral covalent lattice makes it extremely hard.",
      ["Structure determines hardness."],
    ),
    q1(
      "kcchem-b-carb-03",
      "standard",
      "Why is graphite used as pencil 'lead' and a lubricant?",
      text([
        "its layers slide over each other easily — soft and slippery",
        "weak forces between layers let them slide",
      ]),
      "Graphite has layers of carbon atoms held by weak forces; the layers slide over each other, making it soft and slippery — ideal for pencils and lubricants.",
      ["Layered structure → slippery."],
    ),
    q1(
      "kcchem-b-carb-04",
      "foundation",
      "A hydrocarbon contains only...",
      mcq(
        [
          "carbon and oxygen",
          "carbon and hydrogen",
          "hydrogen and oxygen",
          "carbon only",
        ],
        1,
      ),
      "Carbon and hydrogen only.",
      ["Definition of hydrocarbon."],
    ),
    q1(
      "kcchem-b-carb-05",
      "standard",
      "What is the difference between a saturated and an unsaturated hydrocarbon?",
      text([
        "saturated has only single C-C bonds; unsaturated has double or triple bonds",
        "single bonds vs double/triple bonds",
      ]),
      "Saturated hydrocarbons contain only single carbon-carbon bonds; unsaturated contain at least one double or triple bond.",
      ["Bond type distinguishes them."],
    ),
    q1(
      "kcchem-b-carb-06",
      "foundation",
      "Which is the simplest hydrocarbon?",
      mcq(["Ethane", "Methane", "Propane", "Ethene"], 1),
      "Methane — CH4.",
      ["Methane is the simplest alkane."],
    ),
    q1(
      "kcchem-b-carb-07",
      "standard",
      "Name two allotropes of carbon.",
      text(["diamond and graphite", "diamond, graphite, fullerene"]),
      "Diamond and graphite (also fullerene/C60).",
      ["Common allotropes."],
    ),
    q1(
      "kcchem-b-carb-08",
      "advanced",
      "Explain why carbon forms so many more compounds than most other elements.",
      text([
        "it forms four covalent bonds and can chain with itself (catenation)",
        "catenation and tetravalency",
      ]),
      "Carbon is tetravalent (forms four bonds) and can bond with itself in chains, branches and rings (catenation), allowing millions of different structures.",
      ["Catenation + 4 bonds."],
    ),
    q1(
      "kcchem-b-carb-09",
      "standard",
      "What products form when a hydrocarbon burns completely in oxygen?",
      text(["carbon dioxide and water", "CO2 and H2O"]),
      "Carbon dioxide and water (plus energy) — complete combustion.",
      ["Complete combustion products."],
    ),
    q1(
      "kcchem-b-carb-10",
      "foundation",
      "Natural gas is mainly composed of...",
      mcq(["ethane", "methane", "propane", "butane"], 1),
      "Methane (CH4).",
      ["Natural gas ~ methane."],
    ),
    q1(
      "kcchem-b-carb-11",
      "standard",
      "Give two uses of diamond.",
      text([
        "cutting tools and jewellery",
        "drill bits, jewellery, glass cutting",
      ]),
      "Any two: jewellery, cutting/drilling tools, glass cutting, abrasives.",
      ["Uses of diamond."],
    ),
    q1(
      "kcchem-b-carb-12",
      "standard",
      "Which allotrope of carbon conducts electricity? Explain briefly.",
      text([
        "graphite — delocalised electrons between layers",
        "graphite due to free electrons",
      ]),
      "Graphite conducts because each carbon is bonded to only three neighbours, leaving one delocalised electron per atom that carries charge.",
      ["Delocalised electrons in graphite."],
    ),
    q1(
      "kcchem-b-carb-13",
      "foundation",
      "Ethene (C2H4) is...",
      mcq(["saturated", "unsaturated", "an alcohol", "an acid"], 1),
      "Unsaturated — it has a double bond.",
      ["C=C double bond = unsaturated."],
    ),
    q1(
      "kcchem-b-carb-14",
      "advanced",
      "Explain why unsaturated hydrocarbons decolourise bromine water while saturated ones do not.",
      text([
        "the double bond adds bromine across it — decolourising the solution",
        "addition reaction with Br2 across C=C",
      ]),
      "Unsaturated hydrocarbons have double bonds that undergo addition reactions with bromine, decolourising bromine water; saturated hydrocarbons lack double bonds and do not react.",
      ["Bromine water test for unsaturation."],
    ),
    q1(
      "kcchem-b-carb-15",
      "standard",
      "Name three common fuels and state the element they are mainly made of.",
      text([
        "petrol/diesel/kerosene — carbon (hydrocarbons)",
        "fuels are hydrocarbons of carbon and hydrogen",
      ]),
      "Petrol, diesel, kerosene, natural gas, coal, wood — all are mainly carbon-based fuels (hydrocarbons or carbon).",
      ["Fuels are carbon compounds."],
    ),
    q1(
      "kcchem-b-carb-16",
      "foundation",
      "The formula of methane is...",
      mcq(["C2H6", "CH4", "C3H8", "CH2"], 1),
      "CH4.",
      ["Methane = CH4."],
    ),
    q1(
      "kcchem-b-carb-17",
      "standard",
      "What is meant by 'incomplete combustion' of a hydrocarbon?",
      text([
        "burning with limited oxygen producing carbon monoxide and/or soot",
        "limited O2 gives CO and carbon",
      ]),
      "When oxygen is limited, hydrocarbons burn incompletely to give carbon monoxide (CO) and/or soot (carbon) instead of CO2.",
      ["Incomplete combustion products."],
    ),
    q1(
      "kcchem-b-carb-18",
      "advanced",
      "Diamond and graphite are both carbon. Explain how they can have such different properties.",
      text([
        "different arrangement of atoms — structure determines properties",
        "different bonding/structure gives different properties",
      ]),
      "They have different structures: diamond's rigid 3-D tetrahedral lattice vs graphite's sliding layers with delocalised electrons — the arrangement of atoms determines the physical properties.",
      ["Structure → properties."],
    ),
    q1(
      "kcchem-b-carb-19",
      "standard",
      "Why is fullerene (C60) called a 'buckyball'?",
      text([
        "its spherical cage shape resembles a football",
        "spherical molecule like a football",
      ]),
      "C60 fullerene is a spherical cage of 60 carbon atoms resembling a football (buckyball), named after architect Buckminster Fuller.",
      ["Shape gives the name."],
    ),
    q1(
      "kcchem-b-carb-20",
      "foundation",
      "Which fuel is a gas at room temperature?",
      mcq(["Petrol", "Diesel", "Natural gas", "Lubricating oil"], 2),
      "Natural gas — methane is a gas.",
      ["Natural gas is gaseous methane."],
    ),
    q1(
      "kcchem-b-carb-21",
      "standard",
      "Write the formula and name of the hydrocarbon with two carbon atoms and a double bond.",
      text(["C2H4 ethene", "ethene C2H4"]),
      "Ethene (ethylene), C2H4 — two carbons joined by a double bond.",
      ["C2H4 = ethene."],
    ),
    q1(
      "kcchem-b-carb-22",
      "advanced",
      "Explain why charcoal (amorphous carbon) is used as a fuel and in water filters.",
      text([
        "it burns releasing energy and its porous structure adsorbs impurities",
        "fuel + adsorbent properties",
      ]),
      "Charcoal burns to release energy (fuel) and its highly porous structure adsorbs dissolved impurities and odours, making it useful in water filters and gas masks.",
      ["Combustion + adsorption."],
    ),
    q1(
      "kcchem-b-carb-23",
      "standard",
      "What is the test for unsaturation using bromine water?",
      text([
        "bromine water decolourises — double bond adds bromine",
        "decolourisation of bromine water",
      ]),
      "Unsaturated hydrocarbons decolourise orange bromine water because bromine adds across the double bond; saturated ones leave it unchanged.",
      ["Bromine water test."],
    ),
    q1(
      "kcchem-b-carb-24",
      "foundation",
      "Carbon's ability to form bonds with itself is called...",
      mcq(["distillation", "catenation", "oxidation", "isomerism"], 1),
      "Catenation.",
      ["Catenation = self-bonding chains."],
    ),
    q1(
      "kcchem-b-carb-25",
      "advanced",
      "Explain why diamond is used in cutting tools despite graphite being the same element.",
      text([
        "diamond's rigid 3-D lattice makes it the hardest natural substance",
        "diamond hardness from structure",
      ]),
      "Diamond's giant tetrahedral covalent lattice makes it the hardest natural substance, so it can cut glass, drill rock and grind materials — a property graphite lacks because its layers slide.",
      ["Hardness from bonding structure."],
    ),
    q1(
      "kcchem-b-carb-26",
      "standard",
      "What is the main component of coal and why is it a fossil fuel?",
      text([
        "carbon — formed from ancient buried plant matter over millions of years",
        "coal is mostly carbon from fossilised plants",
      ]),
      "Coal is mainly carbon formed from the remains of ancient plants buried and compressed over millions of years — a fossil fuel.",
      ["Coal = fossilised carbon."],
    ),
    q1(
      "kcchem-b-carb-27",
      "advanced",
      "Explain why the same element (carbon) can form diamond, graphite and C60 — what does this show about the relationship between structure and properties?",
      text([
        "different atomic arrangements give different properties — structure determines properties",
        "allotropy shows structure controls properties",
      ]),
      "Diamond, graphite and fullerene have the same atoms (carbon) but different arrangements — this shows that the structure of a substance determines its physical and chemical properties.",
      ["Allotropy proves structure→properties."],
    ),
  ],
});

const moleConcept = makeConcept({
  slug: "mole-concept-basics",
  title: "The mole concept and basic calculations",
  summary:
    "Introduce the mole, molar mass, percentage composition and simple quantitative calculations.",
  lesson: {
    objectives: [
      "Define the mole and Avogadro's number",
      "Calculate molar mass from relative atomic masses",
      "Calculate percentage composition by mass",
      "Solve simple quantitative problems using formulae",
    ],
    explanation: [
      "The mole is the SI unit for amount of substance. One mole of any substance contains Avogadro's number of particles — 6.02 × 10^23 atoms, molecules or ions. A mole of atoms has a mass equal to the relative atomic mass in grams (the molar mass). For example, one mole of carbon atoms (Ar = 12) has mass 12 g; one mole of water molecules has mass 18 g.",
      "Molar mass is the mass of one mole of a substance, found by summing the relative atomic masses in the formula. For H2O: 2(1) + 16 = 18 g/mol. For CO2: 12 + 2(16) = 44 g/mol. The number of moles in a sample = mass ÷ molar mass. For example, 36 g of water = 36 ÷ 18 = 2 moles.",
      "Percentage composition by mass = (mass of element in formula ÷ molar mass) × 100. For water: H% = 2/18 × 100 = 11.1%, O% = 16/18 × 100 = 88.9%. Empirical formula is the simplest whole-number ratio of atoms — for glucose C6H12O6 the empirical formula is CH2O. These calculations underpin quantitative chemistry.",
    ],
    keyFacts: [
      {
        title: "Mole",
        statement: "Amount of substance; 1 mole = 6.02 × 10^23 particles.",
      },
      {
        title: "Molar mass",
        statement: "Mass of one mole in grams = sum of relative atomic masses.",
      },
      {
        title: "Moles formula",
        statement: "Moles = mass ÷ molar mass.",
      },
      {
        title: "Percentage composition",
        statement: "(element mass ÷ molar mass) × 100.",
      },
    ],
    workedExample: {
      problem: "How many moles are in 44 g of CO2 (molar mass 44 g/mol)?",
      steps: ["Moles = mass ÷ molar mass.", "44 ÷ 44 = 1 mole."],
      answer: "1 mole of CO2.",
    },
    commonMistakes: [
      "Forgetting subscripts — using CO instead of CO2 for molar mass",
      "Confusing atoms and molecules — a mole counts particles",
      "Mixing grams and moles without converting",
    ],
    realLifeLink:
      "Mole calculations let pharmacists measure drug doses and farmers calculate fertiliser rates precisely.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mole",
      statement:
        "The amount of substance containing 6.02 × 10^23 particles (Avogadro's number).",
    },
    {
      kind: "formula",
      title: "Moles",
      statement: "Moles = mass ÷ molar mass.",
    },
    {
      kind: "formula",
      title: "Percentage composition",
      statement: "(mass of element in formula ÷ molar mass) × 100.",
    },
  ],
  questions: [
    q1(
      "kcchem-b-mol-01",
      "foundation",
      "One mole of any substance contains...",
      mcq(
        ["6.02 × 10^23 particles", "100 particles", "1 gram", "6.02 particles"],
        0,
      ),
      "6.02 × 10^23 particles (Avogadro's number).",
      ["Avogadro's number defines the mole."],
    ),
    q1(
      "kcchem-b-mol-02",
      "foundation",
      "The molar mass of water H2O is...",
      mcq(["16 g/mol", "18 g/mol", "20 g/mol", "10 g/mol"], 1),
      "18 g/mol — 2(1) + 16.",
      ["2 H + 1 O = 18."],
    ),
    q1(
      "kcchem-b-mol-03",
      "standard",
      "Calculate the molar mass of carbon dioxide CO2 (C=12, O=16).",
      num(44, "g/mol"),
      "44 g/mol — 12 + 2(16) = 44.",
      ["Add relative atomic masses."],
    ),
    q1(
      "kcchem-b-mol-04",
      "standard",
      "How many moles are in 18 g of water (molar mass 18 g/mol)?",
      num(1),
      "1 mole — 18 ÷ 18 = 1.",
      ["Moles = mass ÷ molar mass."],
    ),
    q1(
      "kcchem-b-mol-05",
      "standard",
      "What is the molar mass of sodium chloride NaCl (Na=23, Cl=35.5)?",
      num(58.5, "g/mol"),
      "58.5 g/mol — 23 + 35.5.",
      ["Sum the atomic masses."],
    ),
    q1(
      "kcchem-b-mol-06",
      "standard",
      "How many moles are in 88 g of CO2 (molar mass 44 g/mol)?",
      num(2),
      "2 moles — 88 ÷ 44 = 2.",
      ["Moles = mass ÷ molar mass."],
    ),
    q1(
      "kcchem-b-mol-07",
      "foundation",
      "The mole measures...",
      mcq(
        ["mass only", "amount of substance", "volume only", "temperature"],
        1,
      ),
      "Amount of substance — number of particles.",
      ["Mole = amount of substance."],
    ),
    q1(
      "kcchem-b-mol-08",
      "advanced",
      "Calculate the percentage of hydrogen in water H2O by mass.",
      num(11.1, "%", 0.5),
      "11.1% — (2 ÷ 18) × 100.",
      ["H mass = 2, total = 18."],
    ),
    q1(
      "kcchem-b-mol-09",
      "standard",
      "What is the molar mass of methane CH4 (C=12, H=1)?",
      num(16, "g/mol"),
      "16 g/mol — 12 + 4(1).",
      ["12 + 4 = 16."],
    ),
    q1(
      "kcchem-b-mol-10",
      "advanced",
      "A sample contains 54 g of aluminium (Ar=27). How many moles is this?",
      num(2),
      "2 moles — 54 ÷ 27 = 2.",
      ["Moles = mass ÷ Ar."],
    ),
    q1(
      "kcchem-b-mol-11",
      "foundation",
      "Avogadro's number is...",
      mcq(["6.02 × 10^23", "3.14", "1.6 × 10^-19", "100"], 0),
      "6.02 × 10^23 particles per mole.",
      ["Recall Avogadro's number."],
    ),
    q1(
      "kcchem-b-mol-12",
      "standard",
      "Calculate the percentage of oxygen in CO2 by mass (C=12, O=16).",
      num(72.7, "%", 0.5),
      "72.7% — (32 ÷ 44) × 100.",
      ["O mass = 32, total = 44."],
    ),
    q1(
      "kcchem-b-mol-13",
      "standard",
      "How many grams are in 0.5 moles of NaCl (molar mass 58.5 g/mol)?",
      num(29.25, "g"),
      "29.25 g — 0.5 × 58.5.",
      ["Mass = moles × molar mass."],
    ),
    q1(
      "kcchem-b-mol-14",
      "advanced",
      "Find the empirical formula of a compound with 40% C, 6.7% H and 53.3% O by mass (Ar: C=12, H=1, O=16).",
      text(["CH2O", "CH2O (empirical formula)"]),
      "CH2O — moles C=3.33, H=6.67, O=3.33 → ratio 1:2:1.",
      ["Divide each % by Ar, then simplest ratio."],
    ),
    q1(
      "kcchem-b-mol-15",
      "foundation",
      "The mass of one mole of an element equals its...",
      mcq(
        [
          "atomic number",
          "relative atomic mass in grams",
          "density",
          "valency",
        ],
        1,
      ),
      "Relative atomic mass expressed in grams.",
      ["1 mole of C (Ar 12) = 12 g."],
    ),
    q1(
      "kcchem-b-mol-16",
      "standard",
      "Calculate the molar mass of calcium carbonate CaCO3 (Ca=40, C=12, O=16).",
      num(100, "g/mol"),
      "100 g/mol — 40 + 12 + 3(16).",
      ["40 + 12 + 48 = 100."],
    ),
    q1(
      "kcchem-b-mol-17",
      "advanced",
      "How many moles of oxygen atoms are in 1 mole of CO2?",
      num(2),
      "2 moles of O atoms per mole of CO2.",
      ["Each CO2 has 2 O atoms."],
    ),
    q1(
      "kcchem-b-mol-18",
      "standard",
      "What mass of water contains 1 mole of H2O molecules?",
      num(18, "g"),
      "18 g — molar mass of H2O.",
      ["Molar mass = 18 g/mol."],
    ),
    q1(
      "kcchem-b-mol-19",
      "foundation",
      "A mole of atoms contains the same number of particles as a mole of...",
      mcq(
        [
          "only atoms",
          "molecules",
          "any substance — molecules, ions or atoms",
          "compounds only",
        ],
        2,
      ),
      "Any substance — a mole always counts 6.02 × 10^23 particles.",
      ["Mole counts particles regardless of type."],
    ),
    q1(
      "kcchem-b-mol-20",
      "advanced",
      "Calculate the percentage of nitrogen in ammonia NH3 (N=14, H=1) by mass.",
      num(82.4, "%", 0.5),
      "82.4% — (14 ÷ 17) × 100.",
      ["Molar mass 17; N = 14."],
    ),
    q1(
      "kcchem-b-mol-21",
      "standard",
      "What is the molar mass of sulphuric acid H2SO4 (H=1, S=32, O=16)?",
      num(98, "g/mol"),
      "98 g/mol — 2(1) + 32 + 4(16).",
      ["2 + 32 + 64 = 98."],
    ),
    q1(
      "kcchem-b-mol-22",
      "standard",
      "How many moles of NaCl are in 117 g (molar mass 58.5 g/mol)?",
      num(2),
      "2 moles — 117 ÷ 58.5 = 2.",
      ["Moles = mass ÷ molar mass."],
    ),
    q1(
      "kcchem-b-mol-23",
      "advanced",
      "A compound has empirical formula CH2O and molar mass 180 g/mol. What is its molecular formula?",
      text(["C6H12O6", "C6H12O6 (glucose)"]),
      "C6H12O6 — empirical mass 30, 180 ÷ 30 = 6, so ×6 each atom.",
      ["Molecular formula = empirical × n."],
    ),
    q1(
      "kcchem-b-mol-24",
      "foundation",
      "The unit for amount of substance in the SI system is the...",
      mcq(["gram", "mole", "litre", "joule"], 1),
      "Mole.",
      ["Mole is the SI unit for amount."],
    ),
    q1(
      "kcchem-b-mol-25",
      "standard",
      "Calculate the percentage of carbon in methane CH4 by mass.",
      num(75, "%"),
      "75% — (12 ÷ 16) × 100.",
      ["C = 12, total = 16."],
    ),
    q1(
      "kcchem-b-mol-26",
      "advanced",
      "How many molecules are in 2 moles of CO2?",
      text(["1.204 × 10^24", "2 × 6.02 × 10^23 = 1.204 × 10^24 molecules"]),
      "2 × 6.02 × 10^23 = 1.204 × 10^24 molecules.",
      ["Moles × Avogadro's number."],
    ),
    q1(
      "kcchem-b-mol-27",
      "standard",
      "What is the difference between empirical and molecular formula?",
      text([
        "empirical is simplest ratio; molecular shows actual atom numbers",
        "simplest ratio vs actual formula",
      ]),
      "The empirical formula is the simplest whole-number ratio of atoms; the molecular formula shows the actual number of atoms in one molecule — it may be a multiple of the empirical.",
      ["Empirical vs molecular."],
    ),
  ],
});

const labApparatus = makeConcept({
  slug: "laboratory-apparatus-and-safety",
  title: "Laboratory apparatus and safety",
  summary:
    "Identify common laboratory apparatus, choose the correct one for measurements and follow gas preparation safety.",
  lesson: {
    objectives: [
      "Identify and state uses of common laboratory apparatus",
      "Choose the correct instrument for measuring volume, mass and temperature",
      "Describe safe collection of gases",
      "State additional laboratory safety rules",
    ],
    explanation: [
      "Common apparatus and uses: beaker — mixing and rough volume; conical flask — mixing/titration; test tube — small-scale reactions; measuring cylinder and pipette — accurate volumes; burette — delivering precise volumes in titration; balance — mass; thermometer — temperature; Bunsen burner — heating; filter funnel and filter paper — filtration; evaporating dish — evaporation to dryness.",
      "For accurate measurement: a pipette measures a single fixed volume precisely; a burette delivers variable precise volumes; a measuring cylinder gives moderate accuracy; a balance measures mass to appropriate precision. When heating, use a water bath or electric heater for flammable substances, and never heat a closed vessel — pressure can build up.",
      "Gas preparation safety: prepare gases in a fume cupboard if toxic; collect hydrogen by downward delivery (it is lighter than air) — never ignite collected hydrogen until tested; oxygen supports combustion so keep away from flames; chlorine is toxic — always use a fume cupboard. Report all spills and breakages immediately and never return spilled chemicals to bottles.",
    ],
    keyFacts: [
      {
        title: "Beaker",
        statement: "Mixing solutions and approximate volumes.",
      },
      {
        title: "Conical flask",
        statement: "Mixing and titrations — narrow neck prevents splashing.",
      },
      {
        title: "Pipette/burette",
        statement:
          "Pipette = fixed accurate volume; burette = variable precise volume.",
      },
      {
        title: "Gas collection",
        statement: "Hydrogen downward delivery; toxic gases in fume cupboard.",
      },
    ],
    workedExample: {
      problem:
        "Which apparatus should be used to measure exactly 25.0 cm3 of a solution for a titration?",
      steps: [
        "A pipette delivers a fixed volume very accurately.",
        "25.0 cm3 pipette is the correct choice.",
      ],
      answer: "A 25.0 cm3 pipette — it delivers an accurate fixed volume.",
    },
    commonMistakes: [
      "Using a beaker for accurate volumes — it is only approximate",
      "Heating a closed vessel — pressure may explode it",
      "Collecting hydrogen upward — it is lighter than air",
    ],
    realLifeLink:
      "Pharmacists use precise measuring equipment like pipettes and balances; labs worldwide follow the same safety protocols.",
  },
  principles: [
    {
      kind: "convention",
      title: "Measurement precision",
      statement:
        "Pipettes/burettes for accurate volumes; balances for mass; thermometers for temperature.",
    },
    {
      kind: "principle",
      title: "Gas collection",
      statement:
        "Collect gases according to density — upward for heavier-than-air, downward for lighter gases like hydrogen.",
    },
  ],
  questions: [
    q1(
      "kcchem-b-lab-01",
      "foundation",
      "Which apparatus is used for mixing solutions and rough volume measurements?",
      mcq(["Test tube", "Beaker", "Burette", "Filter paper"], 1),
      "Beaker.",
      ["Beakers are for mixing/approximate volumes."],
    ),
    q1(
      "kcchem-b-lab-02",
      "foundation",
      "Which apparatus measures mass accurately?",
      mcq(["Measuring cylinder", "Balance", "Thermometer", "Pipette"], 1),
      "Balance.",
      ["Balances measure mass."],
    ),
    q1(
      "kcchem-b-lab-03",
      "standard",
      "What is the difference between a pipette and a burette?",
      text([
        "pipette measures one fixed volume; burette delivers variable volumes",
        "fixed vs variable precise volumes",
      ]),
      "A pipette delivers one fixed accurate volume; a burette delivers variable precise volumes, drop by drop — used in titrations.",
      ["Fixed vs variable volume delivery."],
    ),
    q1(
      "kcchem-b-lab-04",
      "standard",
      "Why is a conical flask preferred over a beaker for titration?",
      text([
        "its narrow neck prevents splashing during swirling",
        "narrow neck reduces splashes",
      ]),
      "The conical flask's narrow neck allows swirling without splashing and keeps contents contained during titration.",
      ["Shape suited to titration."],
    ),
    q1(
      "kcchem-b-lab-05",
      "foundation",
      "Which apparatus is used to heat substances?",
      mcq(["Beaker", "Bunsen burner", "Filter funnel", "Pipette"], 1),
      "Bunsen burner.",
      ["Bunsen burner provides heat."],
    ),
    q1(
      "kcchem-b-lab-06",
      "standard",
      "Why should a water bath be used to heat flammable liquids?",
      text([
        "it prevents direct flame contact and limits temperature below boiling",
        "water bath avoids open flame — safer",
      ]),
      "A water bath heats indirectly with hot water, avoiding open flames near flammable liquids and limiting the temperature — safer than direct Bunsen heating.",
      ["Indirect heating for flammables."],
    ),
    q1(
      "kcchem-b-lab-07",
      "foundation",
      "Hydrogen gas should be collected by...",
      mcq(
        [
          "upward delivery",
          "downward delivery",
          "over water only",
          "any method",
        ],
        1,
      ),
      "Downward delivery — it is lighter than air.",
      ["H2 rises — collect from below."],
    ),
    q1(
      "kcchem-b-lab-08",
      "standard",
      "Why is chlorine gas prepared in a fume cupboard?",
      text([
        "it is toxic and irritates the respiratory system",
        "toxic gas — fume cupboard needed",
      ]),
      "Chlorine is toxic and an irritant to the eyes, skin and lungs, so it must be handled in a fume cupboard to protect the user.",
      ["Toxic gas safety."],
    ),
    q1(
      "kcchem-b-lab-09",
      "standard",
      "What should you do if you spill a chemical on the bench?",
      text([
        "report it immediately and follow the teacher's instructions for cleaning",
        "tell the teacher and clean up safely",
      ]),
      "Report the spill immediately to the teacher and follow instructions — never return spilled chemicals to their bottles.",
      ["Report all spills immediately."],
    ),
    q1(
      "kcchem-b-lab-10",
      "foundation",
      "Which apparatus is used to measure temperature?",
      mcq(["Barometer", "Thermometer", "Balance", "Pipette"], 1),
      "Thermometer.",
      ["Thermometers measure temperature."],
    ),
    q1(
      "kcchem-b-lab-11",
      "advanced",
      "Why must you never heat a sealed or stoppered vessel containing gas?",
      text([
        "pressure builds up and can explode the vessel",
        "gas pressure may cause explosion",
      ]),
      "Heating a sealed vessel traps expanding gas; pressure rises until the vessel can burst — always leave an escape for gases.",
      ["Pressure buildup → explosion risk."],
    ),
    q1(
      "kcchem-b-lab-12",
      "standard",
      "Name the apparatus used for filtration.",
      text(["filter funnel and filter paper", "filter funnel"]),
      "A filter funnel fitted with filter paper.",
      ["Filtration apparatus."],
    ),
    q1(
      "kcchem-b-lab-13",
      "foundation",
      "Which apparatus is used to deliver a precise volume in a titration?",
      mcq(["Beaker", "Burette", "Conical flask", "Test tube"], 1),
      "Burette — it delivers measured volumes drop by drop.",
      ["Burette for titration."],
    ),
    q1(
      "kcchem-b-lab-14",
      "standard",
      "Why is a test tube used rather than a beaker for small-scale reactions?",
      text([
        "it needs only a small amount of reagent and is easy to heat",
        "small quantities and easy heating",
      ]),
      "Test tubes hold small reagent quantities, are easy to heat in a water bath or directly, and are cheap — ideal for small-scale tests.",
      ["Small scale, easy heating."],
    ),
    q1(
      "kcchem-b-lab-15",
      "foundation",
      "Which piece of apparatus measures volume most accurately for a fixed volume?",
      mcq(["Beaker", "Pipette", "Conical flask", "Watch glass"], 1),
      "Pipette — it delivers an accurate fixed volume.",
      ["Pipette accuracy."],
    ),
    q1(
      "kcchem-b-lab-16",
      "standard",
      "What is the function of a filter paper in filtration?",
      text([
        "it traps insoluble solid particles while liquid passes through",
        "retains residue, lets filtrate through",
      ]),
      "Filter paper acts as a porous barrier that retains insoluble solid particles (residue) while allowing the liquid (filtrate) to pass through.",
      ["Filter paper separates solid from liquid."],
    ),
    q1(
      "kcchem-b-lab-17",
      "advanced",
      "Explain why a burette reading should be taken at eye level with the bottom of the meniscus.",
      text([
        "to avoid parallax error and read the volume accurately",
        "eye level prevents parallax error",
      ]),
      "Reading at eye level aligns the eye with the bottom of the meniscus, preventing parallax error that would give an inaccurate volume.",
      ["Parallax error avoidance."],
    ),
    q1(
      "kcchem-b-lab-18",
      "foundation",
      "Which apparatus is used to evaporate a solution to dryness?",
      mcq(["Beaker", "Evaporating dish", "Pipette", "Filter funnel"], 1),
      "Evaporating dish.",
      ["Evaporating dish for evaporation."],
    ),
    q1(
      "kcchem-b-lab-19",
      "standard",
      "State two safety rules specific to handling acids in the laboratory.",
      text([
        "wear goggles; add acid to water slowly; never taste; handle carefully",
        "goggles and careful dilution",
      ]),
      "Wear goggles and protective clothing; add concentrated acid slowly to water (never the reverse); never taste; wash spills immediately.",
      ["Acid handling rules."],
    ),
    q1(
      "kcchem-b-lab-20",
      "foundation",
      "A measuring cylinder is used to measure...",
      mcq(["mass", "volume", "temperature", "time"], 1),
      "Volume.",
      ["Measuring cylinders measure volume."],
    ),
    q1(
      "kcchem-b-lab-21",
      "standard",
      "Why should broken glass be disposed of carefully rather than with normal waste?",
      text([
        "it can cut and injure; dispose in a sharps container",
        "sharp glass injures — use sharps bin",
      ]),
      "Broken glass has sharp edges that can cut and cause injury or infection, so it must be disposed of in a designated sharps container.",
      ["Sharps disposal."],
    ),
    q1(
      "kcchem-b-lab-22",
      "advanced",
      "Explain why gas collected over water may contain water vapour and how this affects its purity.",
      text([
        "gases collected over water are moist — contain water vapour, affecting measurements",
        "gas is wet — contains H2O vapour",
      ]),
      "Gases collected over water become saturated with water vapour; the collected gas is moist, which can affect volume and purity measurements — it must be dried before accurate use.",
      ["Gas collected over water is moist."],
    ),
    q1(
      "kcchem-b-lab-23",
      "standard",
      "Name the apparatus used to hold a thermometer during heating.",
      text(["retort stand with clamp", "retort stand"]),
      "A retort stand with a clamp holds the thermometer (or other apparatus) securely during heating.",
      ["Retort stand + clamp."],
    ),
    q1(
      "kcchem-b-lab-24",
      "foundation",
      "Which is the correct way to smell a chemical?",
      mcq(
        [
          "Sniff directly",
          "Waft the vapour towards you",
          "Taste a little",
          "Hold it to your nose",
        ],
        1,
      ),
      "Waft — use your hand to fan vapour towards your nose.",
      ["Wafting is the safe method."],
    ),
    q1(
      "kcchem-b-lab-25",
      "standard",
      "What is the function of a watch glass in the laboratory?",
      text([
        "used as a cover for evaporating dishes or to hold small amounts of solid",
        "covers vessels or holds small solids",
      ]),
      "A watch glass is a shallow glass dish used to cover evaporating dishes or beakers, or to hold small amounts of solid for weighing or observation.",
      ["Watch glass uses."],
    ),
    q1(
      "kcchem-b-lab-26",
      "advanced",
      "Why is it important to read the meniscus at eye level when using a burette or measuring cylinder?",
      text([
        "to avoid parallax error — reading from above/below gives inaccurate volume",
        "eye level = accurate reading, no parallax",
      ]),
      "The meniscus curves; reading from an angle causes parallax error giving an incorrect volume — eye-level reading at the bottom of the meniscus is essential for accuracy.",
      ["Parallax error in volume reading."],
    ),
    q1(
      "kcchem-b-lab-27",
      "foundation",
      "Which apparatus is used to measure out a fixed volume of liquid accurately?",
      mcq(["Beaker", "Pipette", "Conical flask", "Watch glass"], 1),
      "Pipette.",
      ["Pipette delivers fixed accurate volumes."],
    ),
    q1(
      "kcchem-b-lab-28",
      "foundation",
      "What is the first thing you should do before starting any practical chemistry activity?",
      text([
        "read the instructions and wear safety goggles",
        "follow instructions and wear goggles",
      ]),
      "Always read the instructions and wear safety goggles before handling chemicals.",
      ["Safety first: instructions + goggles."],
    ),
    q1(
      "kcchem-b-lab-29",
      "standard",
      "Why should chemicals never be returned to their original bottles after use?",
      text([
        "they may be contaminated and ruin the stock",
        "contamination of the stock bottle",
      ]),
      "Returned chemicals may be contaminated, spoiling the whole bottle for future use — always use only what is needed and dispose of leftovers properly.",
      ["Contamination risk to stock."],
    ),
    q1(
      "kcchem-b-lab-30",
      "standard",
      "Which gas is collected over water in the laboratory?",
      mcq(["Hydrogen", "Oxygen", "Carbon dioxide", "Ammonia"], 1),
      "Oxygen is often collected over water because it is only slightly soluble.",
      ["Oxygen's low solubility suits water collection."],
    ),
    q1(
      "kcchem-b-lab-31",
      "foundation",
      "Name the instrument used to measure mass in the laboratory.",
      text(["balance", "electronic balance", "beam balance"]),
      "A balance (electronic or beam balance) measures mass.",
      ["Balance measures mass."],
    ),
    q1(
      "kcchem-b-lab-32",
      "advanced",
      "Why is a fume cupboard used when handling volatile or toxic chemicals?",
      text([
        "it removes harmful vapours so the user does not breathe them",
        "extracts toxic fumes away from the user",
      ]),
      "A fume cupboard extracts vapours and fumes, preventing the user from inhaling toxic or irritant gases released during reactions.",
      ["Fume extraction protects the user."],
    ),
    q1(
      "kcchem-b-lab-33",
      "standard",
      "Which material is commonly used for stirring liquids in the laboratory?",
      mcq(["Glass rod", "Metal spoon", "Paper strip", "Plastic ruler"], 0),
      "A glass rod — it is inert and will not react with chemicals.",
      ["Glass is inert for stirring."],
    ),
    q1(
      "kcchem-b-lab-34",
      "foundation",
      "What should you do if you spill acid on your skin?",
      text([
        "flood with plenty of water immediately",
        "wash with lots of water",
      ]),
      "Flood the affected area with plenty of water immediately and report to the teacher.",
      ["Water flooding dilutes and removes acid."],
    ),
    q1(
      "kcchem-b-lab-35",
      "standard",
      "Why are test tubes heated with the mouth pointing away from people?",
      text([
        "to prevent hot contents splashing onto people if the tube boils over",
        "so splashes do not hit anyone",
      ]),
      "Heating can cause sudden boiling and splashing — pointing the mouth away prevents hot chemicals from spraying onto people.",
      ["Direct splashes away from people."],
    ),
  ],
});

const metalsStrand: StrandSeed = {
  slug: "metals-and-non-metals",
  title: "Metals and Non-metals",
  subStrands: [
    {
      slug: "metals-properties-extraction",
      title: "Metals: properties and extraction",
      description:
        "Metal properties, reactivity series, extraction and corrosion prevention.",
      concepts: [metalsProperties],
    },
    {
      slug: "non-metals-uses",
      title: "Non-metals and their uses",
      description:
        "Non-metal properties and uses of oxygen, hydrogen, nitrogen and halogens.",
      concepts: [nonMetals],
    },
  ],
};

const carbonStrand: StrandSeed = {
  slug: "carbon-compounds",
  title: "Carbon Compounds",
  subStrands: [
    {
      slug: "allotropes-and-hydrocarbons",
      title: "Allotropes and hydrocarbons",
      description:
        "Allotropes of carbon, hydrocarbons, fuels and carbon's unique bonding.",
      concepts: [carbonCompounds],
    },
  ],
};

const quantitativeStrand: StrandSeed = {
  slug: "quantitative-chemistry",
  title: "Quantitative Chemistry",
  subStrands: [
    {
      slug: "mole-concept",
      title: "The mole concept",
      description:
        "Mole, molar mass, percentage composition and simple calculations.",
      concepts: [moleConcept],
    },
  ],
};

const labStrand: StrandSeed = {
  slug: "laboratory-practice",
  title: "Laboratory Practice",
  subStrands: [
    {
      slug: "apparatus-and-safety",
      title: "Apparatus and safety",
      description:
        "Common laboratory apparatus, measurements, gas collection and safety.",
      concepts: [labApparatus],
    },
  ],
};

export const kcseChemF1ExpandB: StrandSeed[] = [
  metalsStrand,
  carbonStrand,
  quantitativeStrand,
  labStrand,
];
