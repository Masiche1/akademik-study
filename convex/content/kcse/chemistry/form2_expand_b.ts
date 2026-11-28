import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, ring, text } from "../../_bulk.ts";

/* KCSE Form 2 Chemistry — expansion B.
 * Covers: organic chemistry (hydrocarbons, homologous series, isomerism,
 * reactions of alkanes/alkenes/alcohols), the nitrogen cycle and
 * fertilisers, air and combustion, water treatment and hardness, and
 * qualitative analysis schemes. */

const hydrocarbonsSeries = makeConcept({
  slug: "hydrocarbons-and-homologous-series",
  title: "Hydrocarbons, homologous series and isomerism",
  summary:
    "Describe alkanes and alkenes, homologous series, general formulae, naming and isomerism.",
  lesson: {
    objectives: [
      "Define hydrocarbons and give examples",
      "Describe homologous series and general formulae of alkanes and alkenes",
      "Name simple organic compounds and draw/display isomers",
    ],
    explanation: [
      "Hydrocarbons are compounds containing only carbon and hydrogen. The two main families are alkanes (single C-C bonds, saturated, general formula CnH2n+2) and alkenes (at least one C=C double bond, unsaturated, general formula CnH2n). Methane CH4, ethane C2H6 and propane C3H8 are alkanes; ethene C2H4 and propene C3H6 are alkenes. Alkanes undergo substitution reactions; alkenes undergo addition reactions.",
      "A homologous series is a family of compounds with the same general formula, similar chemical properties and a gradation in physical properties. Each member differs by CH2. The alkane series: methane, ethane, propane, butane, pentane... The alkene series: ethene, propene, butene... Physical properties change gradually — boiling point increases with carbon number.",
      "Organic compounds are named by counting the longest carbon chain and using prefixes (meth-, eth-, prop-, but-) plus suffixes (-ane for alkanes, -ene for alkenes). Structural isomers have the same molecular formula but different structural formulae — e.g. butane C4H10 and methylpropane (isobutane) C4H10. Isomerism explains why C4H10 has two forms.",
    ],
    keyFacts: [
      {
        title: "Alkanes",
        statement: "Saturated; CnH2n+2; single bonds; substitution.",
      },
      {
        title: "Alkenes",
        statement: "Unsaturated; CnH2n; C=C double bond; addition.",
      },
      {
        title: "Homologous series",
        statement: "Same general formula; differ by CH2; similar chemistry.",
      },
      {
        title: "Isomerism",
        statement: "Same molecular formula, different structural formula.",
      },
    ],
    workedExample: {
      problem:
        "Write the molecular formula of the alkane with 5 carbon atoms and name the alkene with formula C4H8.",
      steps: [
        "Alkane CnH2n+2 with n=5 -> C5H12 (pentane).",
        "CnH2n = C4H8 -> butene (but-1-ene or but-2-ene).",
      ],
      answer: "C5H12 (pentane); butene.",
    },
    commonMistakes: [
      "Confusing CnH2n+2 (alkanes) with CnH2n (alkenes)",
      "Thinking isomers have different molecular formulae — they do not",
      "Forgetting that alkenes decolourise bromine water but alkanes do not",
    ],
    realLifeLink:
      "LPG (propane/butane) fuels cooking; ethene is used to ripen fruits and make polythene; petrol is a mixture of hydrocarbons.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hydrocarbon",
      statement: "A compound containing only carbon and hydrogen atoms.",
    },
    {
      kind: "formula",
      title: "Alkane general formula",
      statement: "CnH2n+2 — saturated hydrocarbons with single bonds.",
    },
    {
      kind: "formula",
      title: "Alkene general formula",
      statement: "CnH2n — unsaturated hydrocarbons containing C=C.",
    },
    {
      kind: "definition",
      title: "Homologous series",
      statement:
        "A family of compounds with the same general formula differing by CH2.",
    },
    {
      kind: "definition",
      title: "Isomerism",
      statement:
        "Compounds with the same molecular formula but different structural formulae.",
    },
  ],
  questions: [
    q1(
      "kcchem2-b-hydro-01",
      "foundation",
      "A hydrocarbon contains only...",
      mcq(
        [
          "carbon and oxygen",
          "carbon and hydrogen",
          "hydrogen and nitrogen",
          "carbon only",
        ],
        1,
      ),
      "Hydrocarbons contain only carbon and hydrogen.",
      ["Definition of hydrocarbon."],
    ),
    q1(
      "kcchem2-b-hydro-02",
      "foundation",
      "The general formula of alkanes is...",
      mcq(["CnH2n", "CnH2n+2", "CnHn", "CnH2n-2"], 1),
      "Alkanes are CnH2n+2 — saturated.",
      ["Alkanes: +2 hydrogens beyond CnH2n."],
    ),
    q1(
      "kcchem2-b-hydro-03",
      "foundation",
      "The general formula of alkenes is...",
      mcq(["CnH2n+2", "CnH2n", "CnH2n-2", "CnHn+2"], 1),
      "Alkenes are CnH2n — they contain a C=C double bond.",
      ["Alkenes have one degree of unsaturation."],
    ),
    q1(
      "kcchem2-b-hydro-04",
      "foundation",
      "Which of the following is an alkene?",
      mcq(["Propane C3H8", "Ethene C2H4", "Butane C4H10", "Methane CH4"], 1),
      "Ethene C2H4 is an alkene; the others are alkanes.",
      ["Alkenes fit CnH2n."],
    ),
    q1(
      "kcchem2-b-hydro-05",
      "standard",
      "What is a homologous series?",
      text([
        "a family of compounds with the same general formula, similar properties and members differing by CH2",
        "compounds in a series differ by one CH2 group and show gradation",
        "same general formula, differ by CH2",
      ]),
      "A homologous series is a family of compounds sharing the same general formula and similar chemical properties, where each member differs by CH2.",
      ["Homologous = CH2 increments."],
    ),
    q1(
      "kcchem2-b-hydro-06",
      "foundation",
      "Name the compound CH3CH2CH3.",
      mcq(["Ethane", "Propane", "Butane", "Methane"], 1),
      "Propane — three carbon chain.",
      ["Prop- = 3 carbons."],
    ),
    q1(
      "kcchem2-b-hydro-07",
      "standard",
      "Write the molecular formula of butane.",
      text(["C4H10", "C4H10 (butane)"]),
      "Butane is C4H10 — an alkane with 4 carbons.",
      ["CnH2n+2 with n=4."],
    ),
    q1(
      "kcchem2-b-hydro-08",
      "standard",
      "What is meant by isomerism?",
      text([
        "compounds with the same molecular formula but different structural formulae",
        "same molecular formula, different arrangement of atoms",
        "structural isomers share molecular formula but differ in structure",
      ]),
      "Isomerism is when compounds have the same molecular formula but different structural formulae — different arrangements of atoms.",
      ["Isomers: same MF, different structure."],
    ),
    q1(
      "kcchem2-b-hydro-09",
      "advanced",
      "Draw/display the two isomers of butane C4H10.",
      text([
        "butane: CH3CH2CH2CH3 and 2-methylpropane: CH3CH(CH3)CH3",
        "n-butane and isobutane (methylpropane)",
        "CH3CH2CH2CH3 and (CH3)3CH",
      ]),
      "Butane: CH3CH2CH2CH3 (straight chain) and 2-methylpropane (isobutane): CH3CH(CH3)CH3 (branched). Both are C4H10.",
      ["Same formula C4H10, different branching."],
    ),
    q1(
      "kcchem2-b-hydro-10",
      "foundation",
      "Alkenes are described as 'unsaturated' because they...",
      mcq(
        [
          "contain only single bonds",
          "contain at least one carbon-carbon double bond",
          "contain oxygen",
          "are gases only",
        ],
        1,
      ),
      "Alkenes contain a C=C double bond — they can add more atoms, hence unsaturated.",
      ["Unsaturated = C=C present."],
    ),
    q1(
      "kcchem2-b-hydro-11",
      "standard",
      "What is the name of the first member of the alkene series?",
      mcq(["Propene", "Ethene", "Butene", "Pentene"], 1),
      "Ethene (ethylene) C2H4 is the simplest alkene.",
      ["Eth- = 2 carbons; -ene = alkene."],
    ),
    q1(
      "kcchem2-b-hydro-12",
      "standard",
      "How do physical properties change along a homologous series?",
      text([
        "boiling point and density increase gradually with carbon number",
        "they change gradually — b.p. rises as molecules get larger",
        "boiling point increases down the series",
      ]),
      "Physical properties change gradually along a homologous series — boiling point, melting point and density generally increase with increasing carbon number.",
      ["Gradation in physical properties."],
    ),
    q1(
      "kcchem2-b-hydro-13",
      "foundation",
      "Which is the odd one out: methane, ethane, ethene, propane?",
      mcq(["Methane", "Ethane", "Ethene", "Propane"], 2),
      "Ethene is an alkene; the others are alkanes.",
      ["Ethene has C=C; rest are saturated."],
    ),
    q1(
      "kcchem2-b-hydro-14",
      "advanced",
      "Write the general formula of the alkane containing 6 carbon atoms and name it.",
      text(["C6H14 — hexane", "hexane C6H14"]),
      "CnH2n+2 with n=6 gives C6H14 — hexane.",
      ["n=6 -> C6H14, hex- prefix."],
    ),
    q1(
      "kcchem2-b-hydro-15",
      "standard",
      "Name the compound with formula C3H6 that contains a double bond.",
      text(["propene", "prop-1-ene", "propylene"]),
      "Propene (propylene) — C3H6 fits CnH2n for n=3.",
      ["CnH2n = C3H6 -> propene."],
    ),
    q1(
      "kcchem2-b-hydro-16",
      "foundation",
      "The members of a homologous series differ by...",
      mcq(["CH", "CH2", "CH3", "C2H4"], 1),
      "Each member differs by one CH2 group.",
      ["Homologous difference = CH2."],
    ),
    q1(
      "kcchem2-b-hydro-17",
      "standard",
      "State two features that members of a homologous series share.",
      text([
        "same general formula and similar chemical properties",
        "same functional group; gradual physical change",
        "same general formula, similar chemistry",
      ]),
      "Same general formula, similar chemical properties, and a regular gradation in physical properties (e.g. boiling point).",
      ["General formula + similar chemistry."],
    ),
    q1(
      "kcchem2-b-hydro-18",
      "advanced",
      "How many structural isomers does pentane C5H12 have? Name them.",
      text([
        "three: pentane, 2-methylbutane, 2,2-dimethylpropane",
        "3 isomers of C5H12",
        "pentane, isopentane (2-methylbutane), neopentane (2,2-dimethylpropane)",
      ]),
      "Three: pentane CH3CH2CH2CH2CH3, 2-methylbutane (CH3)2CHCH2CH3, and 2,2-dimethylpropane C(CH3)4.",
      ["Branching possibilities for 5 carbons."],
    ),
    q1(
      "kcchem2-b-hydro-19",
      "foundation",
      "Butane belongs to the...",
      mcq(
        ["alkene series", "alkane series", "alcohol series", "acid series"],
        1,
      ),
      "Butane C4H10 is an alkane (saturated, single bonds).",
      ["-ane suffix = alkane."],
    ),
    q1(
      "kcchem2-b-hydro-20",
      "standard",
      "What is the difference between a molecular formula and a structural formula?",
      text([
        "molecular shows atom counts only; structural shows how atoms are arranged",
        "MF gives numbers of atoms; SF shows bonding arrangement",
        "molecular = total atoms; structural = arrangement",
      ]),
      "The molecular formula shows only the numbers of each atom (e.g. C4H10); the structural formula shows how the atoms are bonded and arranged (e.g. CH3CH2CH2CH3).",
      ["MF = count; SF = arrangement."],
    ),
    q1(
      "kcchem2-b-hydro-21",
      "standard",
      "Write the structural formula of propane.",
      text(["CH3CH2CH3", "CH3-CH2-CH3", "C3H8 structural: CH3CH2CH3"]),
      "Propane: CH3CH2CH3 — a three-carbon chain with single bonds.",
      ["Three CH groups linked."],
    ),
    q1(
      "kcchem2-b-hydro-22",
      "advanced",
      "Explain why alkenes are more reactive than alkanes.",
      text([
        "the C=C double bond is weaker/easier to break — addition reactions occur across it",
        "double bond provides reactive site for addition",
        "unsaturation makes alkenes undergo addition reactions",
      ]),
      "The carbon-carbon double bond in alkenes is a site of unsaturation that can undergo addition reactions, making alkenes more reactive than the saturated alkanes which only undergo substitution.",
      ["C=C enables addition."],
    ),
    q1(
      "kcchem2-b-hydro-23",
      "foundation",
      "The compound C2H6 is...",
      mcq(["ethene", "ethane", "ethyne", "methane"], 1),
      "C2H6 is ethane — an alkane (CnH2n+2, n=2).",
      ["C2H6 fits alkane formula."],
    ),
    q1(
      "kcchem2-b-hydro-24",
      "standard",
      "Name the alkene with molecular formula C5H10.",
      text(["pentene", "pent-1-ene", "amylene"]),
      "Pentene — C5H10 fits CnH2n for n=5.",
      ["CnH2n n=5 -> pentene."],
    ),
  ],
});

const organicReactions = makeConcept({
  slug: "reactions-of-organic-compounds",
  title: "Reactions of organic compounds",
  summary:
    "Describe combustion, substitution and addition reactions of hydrocarbons and the properties and uses of alcohols.",
  lesson: {
    objectives: [
      "Describe complete and incomplete combustion of hydrocarbons",
      "Distinguish substitution (alkanes) from addition (alkenes) reactions",
      "Describe properties and uses of ethanol/alcohols",
    ],
    explanation: [
      "All hydrocarbons burn in oxygen. Complete combustion produces carbon dioxide and water: CH4 + 2O2 -> CO2 + 2H2O. Incomplete combustion (limited oxygen) produces carbon monoxide (a poisonous gas) and/or soot (carbon): 2CH4 + 3O2 -> 2CO + 4H2O. Combustion of hydrocarbons releases energy — they are fuels.",
      "Alkanes undergo substitution reactions where hydrogen atoms are replaced by halogens in the presence of ultraviolet light: CH4 + Cl2 -> CH3Cl + HCl. Alkenes undergo addition reactions where atoms add across the C=C double bond: ethene + bromine -> 1,2-dibromoethane, which decolourises bromine water — a test for unsaturation. Alkenes also undergo addition of hydrogen (with Ni catalyst) to form alkanes.",
      "Alcohols (e.g. ethanol C2H5OH) contain an -OH group. Ethanol is produced by fermentation of sugars by yeast: C6H12O6 -> 2C2H5OH + 2CO2. It is used as a solvent, fuel (blended in petrol as ethanol-blended fuel) and in alcoholic drinks. Alcohols react with sodium to give hydrogen gas and alkoxides, and undergo combustion.",
    ],
    keyFacts: [
      {
        title: "Complete combustion",
        statement: "Hydrocarbon + O2 -> CO2 + H2O (+ energy).",
      },
      {
        title: "Incomplete combustion",
        statement: "Limited O2 -> CO and/or soot (C).",
      },
      {
        title: "Substitution",
        statement: "Alkanes + halogen (UV) -> haloalkane + HX.",
      },
      {
        title: "Addition",
        statement: "Alkenes add across C=C — e.g. bromine decolourised.",
      },
      {
        title: "Fermentation",
        statement: "C6H12O6 -> 2C2H5OH + 2CO2 by yeast.",
      },
    ],
    workedExample: {
      problem:
        "Explain why ethene decolourises bromine water but ethane does not.",
      steps: [
        "Ethene has a C=C double bond that undergoes addition of Br2.",
        "Ethane is saturated — no double bond, no addition, so bromine colour remains.",
      ],
      answer:
        "Ethene adds bromine across its double bond (forming 1,2-dibromoethane), removing the orange bromine colour; ethane cannot add bromine so the colour stays.",
    },
    commonMistakes: [
      "Thinking alkanes decolourise bromine water — they do not",
      "Forgetting incomplete combustion produces CO (toxic)",
      "Writing fermentation products incorrectly — ethanol + CO2, not CO",
    ],
    realLifeLink:
      "Ethanol-blended petrol reduces carbon emissions; fermentation produces alcoholic drinks and industrial alcohol; LPG is liquefied propane/butane fuel.",
  },
  principles: [
    {
      kind: "formula",
      title: "Complete combustion",
      statement: "CnHm + O2 -> CO2 + H2O (complete); CO and C with limited O2.",
    },
    {
      kind: "principle",
      title: "Substitution vs addition",
      statement:
        "Alkanes substitute H with halogens; alkenes add atoms across C=C.",
    },
    {
      kind: "formula",
      title: "Fermentation",
      statement: "C6H12O6 -> 2C2H5OH + 2CO2 (yeast, anaerobic).",
    },
    {
      kind: "property",
      title: "Bromine water test",
      statement: "Alkenes decolourise bromine water; alkanes do not.",
    },
  ],
  questions: [
    q1(
      "kcchem2-b-org-01",
      "foundation",
      "Complete combustion of a hydrocarbon produces...",
      mcq(["CO and H2O", "CO2 and H2O", "C and H2O", "CO2 and H2"], 1),
      "Complete combustion gives carbon dioxide and water.",
      ["Plenty of O2 -> CO2 + H2O."],
    ),
    q1(
      "kcchem2-b-org-02",
      "foundation",
      "Incomplete combustion of hydrocarbons may produce...",
      mcq(
        [
          "only CO2",
          "carbon monoxide and soot",
          "only water",
          "nitrogen oxides only",
        ],
        1,
      ),
      "Limited oxygen gives CO and/or soot (carbon).",
      ["Incomplete = CO + C."],
    ),
    q1(
      "kcchem2-b-org-03",
      "standard",
      "Write the equation for complete combustion of methane.",
      text([
        "CH4 + 2O2 -> CO2 + 2H2O",
        "CH4 + 2O2 -> CO2 + 2H2O (balanced)",
        "CH4 + 2O2 -> CO2 + 2H2O + energy",
      ]),
      "CH4 + 2O2 -> CO2 + 2H2O.",
      ["Balance C, H and O."],
    ),
    q1(
      "kcchem2-b-org-04",
      "foundation",
      "Which compound decolourises bromine water?",
      mcq(["Methane", "Ethene", "Ethane", "Propane"], 1),
      "Ethene decolourises bromine water via addition across C=C.",
      ["Alkenes react with bromine."],
    ),
    q1(
      "kcchem2-b-org-05",
      "standard",
      "Distinguish between substitution and addition reactions in organic chemistry.",
      text([
        "substitution replaces H with another atom (alkanes); addition adds atoms across a double bond (alkenes)",
        "alkanes substitute; alkenes add",
        "substitution = replace H; addition = add across C=C",
      ]),
      "Substitution (typical of alkanes) replaces a hydrogen atom with another atom/group; addition (typical of alkenes) adds atoms across the C=C double bond without removing anything.",
      ["Alkanes substitute, alkenes add."],
    ),
    q1(
      "kcchem2-b-org-06",
      "foundation",
      "Fermentation of glucose produces...",
      mcq(
        [
          "methanol and CO",
          "ethanol and CO2",
          "ethanoic acid",
          "lactic acid only",
        ],
        1,
      ),
      "Fermentation gives ethanol and carbon dioxide.",
      ["C6H12O6 -> 2C2H5OH + 2CO2."],
    ),
    q1(
      "kcchem2-b-org-07",
      "standard",
      "Write the equation for the fermentation of glucose.",
      text([
        "C6H12O6 -> 2C2H5OH + 2CO2",
        "glucose -> ethanol + carbon dioxide",
        "C6H12O6 -> 2C2H5OH + 2CO2 (yeast)",
      ]),
      "C6H12O6 -> 2C2H5OH + 2CO2, catalysed by yeast enzymes.",
      ["Anaerobic yeast fermentation."],
    ),
    q1(
      "kcchem2-b-org-08",
      "advanced",
      "Explain why a gas stove in a poorly ventilated room is dangerous.",
      text([
        "incomplete combustion produces carbon monoxide, a poisonous gas that binds haemoglobin",
        "CO produced when O2 limited — toxic gas",
        "poor ventilation -> incomplete combustion -> CO poisoning",
      ]),
      "Poor ventilation limits oxygen, causing incomplete combustion that produces carbon monoxide — a colourless, odourless, poisonous gas that prevents blood carrying oxygen.",
      ["Incomplete combustion -> CO poisoning."],
    ),
    q1(
      "kcchem2-b-org-09",
      "standard",
      "What is the product when ethene reacts with bromine water?",
      text([
        "1,2-dibromoethane",
        "C2H4Br2 / dibromoethane",
        "dibromoethane (colourless liquid)",
      ]),
      "Ethene + Br2 -> 1,2-dibromoethane (C2H4Br2); the orange bromine colour disappears.",
      ["Addition across C=C."],
    ),
    q1(
      "kcchem2-b-org-10",
      "foundation",
      "Alkanes react with halogens by...",
      mcq(["addition", "substitution", "neutralisation", "fermentation"], 1),
      "Alkanes undergo substitution — a hydrogen is replaced by a halogen.",
      ["Alkane + halogen -> haloalkane + HX."],
    ),
    q1(
      "kcchem2-b-org-11",
      "standard",
      "Write the equation for the reaction of methane with chlorine in UV light.",
      text([
        "CH4 + Cl2 -> CH3Cl + HCl",
        "CH4 + Cl2 -> CH3Cl + HCl (UV light)",
        "methane + chlorine -> chloromethane + hydrogen chloride",
      ]),
      "CH4 + Cl2 -> CH3Cl + HCl (in presence of ultraviolet light) — substitution.",
      ["Substitution needs UV."],
    ),
    q1(
      "kcchem2-b-org-12",
      "foundation",
      "Ethanol is produced industrially by...",
      mcq(
        [
          "fermentation of sugars",
          "combustion of methane",
          "electrolysis of water",
          "distillation of oil only",
        ],
        0,
      ),
      "Ethanol is made by fermenting sugars with yeast.",
      ["Fermentation -> ethanol."],
    ),
    q1(
      "kcchem2-b-org-13",
      "standard",
      "Name two uses of ethanol.",
      text([
        "solvent and fuel (blended petrol); also alcoholic drinks",
        "fuel, solvent, antiseptic",
        "any two: solvent, fuel, antiseptic, drinks",
      ]),
      "Any two: solvent, fuel (ethanol-blended petrol), antiseptic/ disinfectant, manufacture of chemicals, alcoholic beverages.",
      ["Ethanol has many uses."],
    ),
    q1(
      "kcchem2-b-org-14",
      "advanced",
      "Why does incomplete combustion occur in a car engine, and what are the products?",
      text([
        "limited oxygen supply -> CO and soot instead of CO2",
        "restricted air -> incomplete combustion -> CO + C",
        "insufficient O2 produces carbon monoxide and carbon",
      ]),
      "Car engines sometimes have too little oxygen for complete combustion, so CO and soot (carbon) form instead of only CO2 — CO is toxic and soot pollutes.",
      ["O2 limited -> CO + C."],
    ),
    q1(
      "kcchem2-b-org-15",
      "standard",
      "What happens when sodium reacts with ethanol?",
      text([
        "hydrogen gas is produced and sodium ethoxide forms",
        "Na + C2H5OH -> C2H5ONa + H2",
        "sodium reacts like with water — H2 evolved",
      ]),
      "Sodium reacts with ethanol to produce hydrogen gas and sodium ethoxide: 2Na + 2C2H5OH -> 2C2H5ONa + H2.",
      ["Alcohols react with Na -> H2."],
    ),
    q1(
      "kcchem2-b-org-16",
      "foundation",
      "Hydrocarbons are used mainly as...",
      mcq(["fertilisers", "fuels", "vitamins", "dyes only"], 1),
      "Hydrocarbons are the main components of fuels — petrol, diesel, gas, kerosene.",
      ["Fuels = hydrocarbons."],
    ),
    q1(
      "kcchem2-b-org-17",
      "standard",
      "Write the equation for the addition of hydrogen to ethene (hydrogenation).",
      text([
        "C2H4 + H2 -> C2H6",
        "ethene + hydrogen -> ethane",
        "C2H4 + H2 -> C2H6 (Ni catalyst)",
      ]),
      "C2H4 + H2 -> C2H6 — hydrogen adds across the double bond with a nickel catalyst.",
      ["Hydrogenation: alkene -> alkane."],
    ),
    q1(
      "kcchem2-b-org-18",
      "advanced",
      "A student burns propane in a limited supply of air. Write a possible equation for incomplete combustion and name the dangerous product.",
      text([
        "2C3H8 + 7O2 -> 6CO + 8H2O; carbon monoxide is the dangerous product",
        "incomplete combustion gives CO; CO is poisonous",
        "2C3H8 + 7O2 -> 6CO + 8H2O — CO toxic",
      ]),
      "e.g. 2C3H8 + 7O2 -> 6CO + 8H2O (or 2C3H8 + 5O2 -> 4C + 6H2O + 2CO); carbon monoxide is the dangerous product — it is poisonous.",
      ["Limited O2 -> CO; CO is toxic."],
    ),
    q1(
      "kcchem2-b-org-19",
      "foundation",
      "Bromine water is used to test for...",
      mcq(
        ["saturated compounds", "unsaturation (C=C bonds)", "acids", "metals"],
        1,
      ),
      "Bromine water decolourises in presence of a C=C double bond — tests for unsaturation.",
      ["Bromine test = alkene test."],
    ),
    q1(
      "kcchem2-b-org-20",
      "standard",
      "Why are alkenes said to be more reactive than alkanes?",
      text([
        "the C=C double bond undergoes addition reactions easily",
        "double bond provides a reactive site for addition",
        "unsaturation makes them more reactive",
      ]),
      "The C=C double bond in alkenes can undergo addition reactions, providing a reactive site — alkanes lack this and are less reactive.",
      ["C=C = reactive site."],
    ),
    q1(
      "kcchem2-b-org-21",
      "standard",
      "Name the yeast-catalysed process that converts sugar to ethanol.",
      text([
        "fermentation",
        "fermentation of glucose",
        "anaerobic respiration",
      ]),
      "Fermentation — yeast converts glucose to ethanol and CO2.",
      ["Yeast fermentation."],
    ),
    q1(
      "kcchem2-b-org-22",
      "advanced",
      "Explain the difference between complete and incomplete combustion and why CO is dangerous.",
      text([
        "complete gives CO2 + H2O with enough O2; incomplete gives CO/C with limited O2; CO binds haemoglobin and blocks oxygen transport",
        "CO2 + H2O vs CO + C; CO is toxic",
        "complete combustion with excess O2; CO poisons blood",
      ]),
      "Complete combustion (plenty of O2) gives CO2 and water; incomplete combustion (limited O2) gives CO and/or soot. Carbon monoxide is dangerous because it binds haemoglobin, preventing oxygen transport in blood.",
      ["O2 supply decides products; CO is toxic."],
    ),
    q1(
      "kcchem2-b-org-23",
      "standard",
      "State two uses of alkanes.",
      text([
        "fuels (LPG, petrol components) and raw materials for other chemicals",
        "fuel and chemical feedstock",
        "any two: fuels, lubricants, feedstock for plastics",
      ]),
      "Any two: fuels (LPG, petrol, diesel), lubricants, feedstock for plastics/chemicals, waxes.",
      ["Alkanes = fuels + feedstock."],
    ),
    q1(
      "kcchem2-b-org-24",
      "standard",
      "When chlorine reacts with methane in UV light, the reaction is...",
      mcq(["addition", "substitution", "combustion", "neutralisation"], 1),
      "Substitution — a hydrogen atom of methane is replaced by chlorine.",
      ["Alkane + halogen -> substitution."],
    ),
  ],
});

const nitrogenCycle = makeConcept({
  slug: "nitrogen-cycle-and-fertilisers",
  title: "The nitrogen cycle and fertilisers",
  summary:
    "Describe the nitrogen cycle processes, the role of fertilisers and soil nutrients.",
  lesson: {
    objectives: [
      "Describe the nitrogen cycle: fixation, nitrification, uptake, denitrification",
      "Explain why fertilisers are needed and their main types",
      "Relate nitrogen to plant growth",
    ],
    explanation: [
      "Nitrogen makes up about 78% of air but plants cannot use gaseous N2 directly — it must be 'fixed' into compounds like nitrates and ammonium ions. Nitrogen fixation occurs naturally by lightning and by nitrogen-fixing bacteria (in root nodules of legumes like beans and peas, and free-living soil bacteria), and industrially by the Haber process.",
      "In soil, ammonium ions are converted to nitrites then nitrates by nitrifying bacteria (Nitrosomonas then Nitrobacter) — nitrification. Plants absorb nitrates and ammonium to make proteins. When plants and animals die, decomposers return nitrogen to the soil as ammonium compounds. Denitrifying bacteria convert nitrates back to N2 gas, completing the cycle. Some nitrogen is lost to the atmosphere as N2O or leaches away.",
      "Fertilisers supply the nitrogen, phosphorus and potassium plants need for growth. Nitrogen fertilisers (ammonium nitrate, urea) promote leafy growth; phosphate fertilisers (superphosphate) aid root and fruit development; potassium fertilisers improve disease resistance and yield. Overuse of fertilisers can cause eutrophication of water bodies — excess nitrates wash into lakes and rivers causing algal blooms that deplete oxygen.",
    ],
    keyFacts: [
      {
        title: "Nitrogen fixation",
        statement:
          "N2 -> nitrates/ammonium via bacteria, lightning or Haber process.",
      },
      {
        title: "Nitrification",
        statement: "NH4+ -> NO2- -> NO3- by Nitrosomonas then Nitrobacter.",
      },
      {
        title: "Denitrification",
        statement: "NO3- -> N2 gas by denitrifying bacteria.",
      },
      {
        title: "Fertiliser nutrients",
        statement: "N (leaf growth), P (roots/fruit), K (resistance/yield).",
      },
      {
        title: "Eutrophication",
        statement: "Excess fertiliser -> algal blooms -> oxygen depletion.",
      },
    ],
    workedExample: {
      problem:
        "Why do farmers add nitrogen fertiliser to soil even though air is 78% nitrogen?",
      steps: [
        "Plants cannot use gaseous N2 directly.",
        "They absorb nitrates/ammonium; fertiliser supplies these forms.",
      ],
      answer:
        "Plants cannot use gaseous nitrogen; fertilisers supply nitrogen in usable forms (nitrates, ammonium) for protein synthesis and growth.",
    },
    commonMistakes: [
      "Thinking plants can use N2 gas directly — they cannot",
      "Confusing nitrification (NH4+ -> NO3-) with nitrogen fixation (N2 -> compounds)",
      "Thinking all fertilisers are nitrogen — NPK means nitrogen, phosphorus, potassium",
    ],
    realLifeLink:
      "Kenyan farmers apply NPK fertilisers to tea, coffee and maize; legumes like beans fix nitrogen naturally, reducing fertiliser need.",
  },
  principles: [
    {
      kind: "definition",
      title: "Nitrogen fixation",
      statement:
        "Conversion of gaseous N2 into nitrogen compounds usable by plants.",
    },
    {
      kind: "definition",
      title: "Nitrification",
      statement:
        "Bacterial conversion of ammonium ions to nitrites then nitrates.",
    },
    {
      kind: "definition",
      title: "Denitrification",
      statement: "Bacterial conversion of nitrates back to nitrogen gas.",
    },
    {
      kind: "principle",
      title: "Fertiliser function",
      statement:
        "N promotes leaf growth, P aids roots and fruiting, K improves resistance and yield.",
    },
  ],
  questions: [
    q1(
      "kcchem2-b-nitro-01",
      "foundation",
      "About what percentage of air is nitrogen?",
      mcq(["21%", "78%", "50%", "1%"], 1),
      "Air is about 78% nitrogen gas.",
      ["N2 dominates air."],
    ),
    q1(
      "kcchem2-b-nitro-02",
      "foundation",
      "Nitrogen fixation is...",
      mcq(
        [
          "plants absorbing N2 gas directly",
          "conversion of N2 gas into nitrogen compounds plants can use",
          "release of nitrogen from soil",
          "burning of nitrogen",
        ],
        1,
      ),
      "Nitrogen fixation converts N2 into nitrates/ammonium compounds usable by plants.",
      ["N2 must be 'fixed' first."],
    ),
    q1(
      "kcchem2-b-nitro-03",
      "standard",
      "Name two natural ways nitrogen is fixed in the environment.",
      text([
        "by nitrogen-fixing bacteria and by lightning",
        "bacteria in legume root nodules; lightning",
        "any two: bacteria, lightning, Haber process",
      ]),
      "By nitrogen-fixing bacteria (e.g. in legume root nodules) and by lightning; industrially by the Haber process.",
      ["Bacteria + lightning fix N2."],
    ),
    q1(
      "kcchem2-b-nitro-04",
      "foundation",
      "Why can't plants use nitrogen gas directly?",
      text([
        "N2 is very unreactive — it must first be converted to nitrates or ammonium",
        "gaseous N2 is inert; plants absorb nitrate/ammonium ions",
        "plants need nitrogen in compound form",
      ]),
      "Nitrogen gas is very unreactive; plants absorb nitrogen as nitrate (NO3-) or ammonium (NH4+) ions which must be produced by fixation.",
      ["N2 unreactive -> fixation needed."],
    ),
    q1(
      "kcchem2-b-nitro-05",
      "standard",
      "What is nitrification?",
      text([
        "bacterial conversion of ammonium ions to nitrites then nitrates",
        "NH4+ -> NO2- -> NO3- by nitrifying bacteria",
        "oxidation of ammonium to nitrate by bacteria",
      ]),
      "Nitrification is the bacterial oxidation of ammonium ions to nitrites and then to nitrates (by Nitrosomonas then Nitrobacter).",
      ["NH4+ -> NO2- -> NO3-."],
    ),
    q1(
      "kcchem2-b-nitro-06",
      "standard",
      "What is denitrification?",
      text([
        "bacteria convert nitrates back to nitrogen gas",
        "NO3- -> N2 by denitrifying bacteria",
        "reduction of nitrates to N2 gas",
      ]),
      "Denitrification is the bacterial reduction of nitrates back to nitrogen gas, returning nitrogen to the atmosphere.",
      ["NO3- -> N2."],
    ),
    q1(
      "kcchem2-b-nitro-07",
      "foundation",
      "The three main plant nutrients in fertilisers are...",
      mcq(["N, P, K", "C, H, O", "Ca, Mg, Fe", "Na, K, Cl"], 0),
      "NPK — nitrogen, phosphorus and potassium.",
      ["NPK = main fertiliser nutrients."],
    ),
    q1(
      "kcchem2-b-nitro-08",
      "standard",
      "What does nitrogen in fertilisers promote in plants?",
      text([
        "leafy growth and protein synthesis",
        "green leafy growth",
        "leaf development and general growth",
      ]),
      "Nitrogen fertilisers promote leafy growth and protein synthesis — deficiency causes yellowing of leaves.",
      ["N -> leaf growth."],
    ),
    q1(
      "kcchem2-b-nitro-09",
      "standard",
      "Leguminous plants like beans and peas help soil fertility because...",
      text([
        "they have root nodules containing nitrogen-fixing bacteria",
        "rhizobium bacteria in nodules fix atmospheric nitrogen",
        "they fix N2 for themselves and neighbouring plants",
      ]),
      "Legumes harbour nitrogen-fixing bacteria (Rhizobium) in root nodules that convert atmospheric N2 into usable nitrogen compounds, enriching the soil.",
      ["Nodule bacteria fix N2."],
    ),
    q1(
      "kcchem2-b-nitro-10",
      "advanced",
      "Describe the nitrogen cycle, naming each process that moves nitrogen between the air, soil and living things.",
      text([
        "N2 fixed by bacteria/lightning/Haber -> plants absorb nitrates; decay returns ammonium; nitrification makes nitrates; denitrification returns N2",
        "fixation -> uptake -> decay -> nitrification -> denitrification",
        "trace N2 through fixation, plant uptake, decomposition, nitrification and denitrification",
      ]),
      "N2 is fixed by bacteria/lightning/Haber into nitrates and ammonium; plants absorb them; animals eat plants; decomposers return ammonium; nitrifying bacteria make nitrates; denitrifying bacteria return N2 to air.",
      [
        "Trace N2 through fixation -> uptake -> decay -> nitrification -> denitrification.",
      ],
      ring(
        "The nitrogen cycle",
        [
          ["N2 in air", "Atmospheric nitrogen gas (78%)."],
          [
            "Nitrogen fixation",
            "Bacteria, lightning or Haber -> nitrates/ammonium.",
          ],
          ["Plant uptake", "Plants absorb NO3- and NH4+ to make proteins."],
          [
            "Animals/decomposers",
            "Death and decay return nitrogen as ammonium.",
          ],
          ["Nitrification", "NH4+ -> NO2- -> NO3- by bacteria."],
          ["Denitrification", "NO3- -> N2 gas by bacteria; cycle repeats."],
        ],
        { caption: "Nitrogen moves between air, soil and living things." },
      ),
    ),
    q1(
      "kcchem2-b-nitro-11",
      "foundation",
      "Which process returns nitrogen gas to the atmosphere?",
      mcq(
        [
          "Nitrification",
          "Denitrification",
          "Nitrogen fixation",
          "Photosynthesis",
        ],
        1,
      ),
      "Denitrification converts nitrates back to N2 gas.",
      ["Denitrification = NO3- -> N2."],
    ),
    q1(
      "kcchem2-b-nitro-12",
      "standard",
      "What is eutrophication?",
      text([
        "excess nutrients (nitrates) in water causing algal blooms that deplete oxygen",
        "algal overgrowth from fertiliser runoff using up dissolved oxygen",
        "water pollution by excess fertiliser nutrients",
      ]),
      "Eutrophication is the enrichment of water with nitrates/phosphates from fertiliser runoff, causing algal blooms that block light and deplete oxygen, killing aquatic life.",
      ["Fertiliser runoff -> algal bloom -> O2 depletion."],
    ),
    q1(
      "kcchem2-b-nitro-13",
      "foundation",
      "Superphosphate fertiliser is made by reacting phosphate rock with...",
      mcq(
        ["nitric acid", "sulphuric acid", "hydrochloric acid", "ethanoic acid"],
        1,
      ),
      "Phosphate rock is treated with sulphuric acid to make superphosphate.",
      ["H2SO4 + phosphate rock -> superphosphate."],
    ),
    q1(
      "kcchem2-b-nitro-14",
      "standard",
      "State two effects of nitrogen deficiency in plants.",
      text([
        "stunted growth and yellowing of leaves",
        "yellow leaves and poor growth",
        "chlorosis and stunted growth",
      ]),
      "Nitrogen deficiency causes stunted growth, yellowing of older leaves (chlorosis) and poor protein formation.",
      ["N deficiency -> yellowing + stunting."],
    ),
    q1(
      "kcchem2-b-nitro-15",
      "standard",
      "What is the role of decomposers in the nitrogen cycle?",
      text([
        "they break down dead organisms and waste, returning nitrogen to soil as ammonium compounds",
        "decomposers convert organic nitrogen back to ammonium in soil",
        "they release nitrogen from dead matter for reuse",
      ]),
      "Decomposers (bacteria and fungi) break down dead plants and animals, converting organic nitrogen back into ammonium compounds in the soil.",
      ["Decomposers return N to soil."],
    ),
    q1(
      "kcchem2-b-nitro-16",
      "advanced",
      "Why is the Haber process important for agriculture?",
      text([
        "it fixes atmospheric nitrogen into ammonia for fertilisers, greatly increasing crop yields",
        "Haber makes NH3 -> fertilisers -> feeds growing population",
        "industrial nitrogen fixation supplies fertiliser nitrogen",
      ]),
      "The Haber process fixes atmospheric N2 into ammonia which is converted to nitrogen fertilisers, massively increasing food production to feed the world's population.",
      ["Haber = industrial N fixation for fertilisers."],
    ),
    q1(
      "kcchem2-b-nitro-17",
      "foundation",
      "Potassium in fertilisers mainly helps plants by...",
      mcq(
        [
          "promoting leaf colour",
          "improving disease resistance and overall yield",
          "making roots absorb water",
          "fixing nitrogen",
        ],
        1,
      ),
      "Potassium improves disease resistance, water regulation and overall yield.",
      ["K -> resistance + yield."],
    ),
    q1(
      "kcchem2-b-nitro-18",
      "standard",
      "Name the bacteria involved in nitrification.",
      text([
        "Nitrosomonas and Nitrobacter",
        "nitrosomonas (NH4+ -> NO2-) and nitrobacter (NO2- -> NO3-)",
        "any nitrifying bacteria",
      ]),
      "Nitrosomonas oxidises ammonium to nitrite; Nitrobacter oxidises nitrite to nitrate.",
      ["Two-step bacterial oxidation."],
    ),
    q1(
      "kcchem2-b-nitro-19",
      "advanced",
      "A farmer notices his maize crop has yellowing leaves and stunted growth. Suggest the likely nutrient deficiency and a remedy.",
      text([
        "nitrogen deficiency — apply nitrogen fertiliser such as ammonium nitrate or urea",
        "N deficiency; add N fertiliser",
        "nitrogen lacking; apply nitrate fertiliser",
      ]),
      "Yellowing leaves and stunting indicate nitrogen deficiency; the remedy is applying nitrogen fertiliser (e.g. ammonium nitrate, urea) or planting legumes to fix nitrogen.",
      ["Symptoms point to N deficiency."],
    ),
    q1(
      "kcchem2-b-nitro-20",
      "foundation",
      "Phosphorus in fertilisers mainly promotes...",
      mcq(
        [
          "leafy growth",
          "root development and fruiting",
          "flower colour only",
          "seed dispersal",
        ],
        1,
      ),
      "Phosphorus aids root development, flowering and fruit/seed production.",
      ["P -> roots + fruit."],
    ),
    q1(
      "kcchem2-b-nitro-21",
      "standard",
      "Explain how nitrogen returns to the soil from dead organisms.",
      text([
        "decomposers break down proteins and other compounds releasing ammonium ions",
        "decay by bacteria/fungi converts organic N to NH4+",
        "decomposition releases ammonium compounds into soil",
      ]),
      "Decomposers break down dead organic matter, converting the nitrogen in proteins into ammonium ions that enrich the soil.",
      ["Decay -> NH4+ in soil."],
    ),
    q1(
      "kcchem2-b-nitro-22",
      "advanced",
      "Compare natural nitrogen fixation with industrial fixation by the Haber process.",
      text([
        "natural: bacteria/lightning fix N2 slowly; industrial: Haber process fixes N2 into NH3 on a massive scale for fertilisers",
        "bacteria/lightning vs Haber — both convert N2 to usable forms",
        "natural is slow/local; Haber is fast/industrial for fertiliser",
      ]),
      "Natural fixation by bacteria and lightning is slow and local; the Haber process fixes nitrogen industrially on a huge scale, producing ammonia for fertilisers that feed the world.",
      ["Both fix N2; Haber is industrial scale."],
    ),
    q1(
      "kcchem2-b-nitro-23",
      "standard",
      "Why do farmers rotate legume crops with other crops?",
      text([
        "legumes fix nitrogen, enriching the soil for the following crop",
        "root nodules add nitrogen to soil benefiting next crop",
        "crop rotation with legumes restores soil nitrogen",
      ]),
      "Legumes fix atmospheric nitrogen through root-nodule bacteria, leaving the soil richer in nitrogen for the next crop — improving yield without extra fertiliser.",
      ["Legume rotation adds soil N."],
    ),
    q1(
      "kcchem2-b-nitro-24",
      "standard",
      "What is the role of Nitrobacter in the nitrogen cycle?",
      text([
        "it oxidises nitrite ions to nitrate ions",
        "Nitrobacter converts NO2- to NO3-",
        "bacterium that oxidises nitrites to nitrates",
      ]),
      "Nitrobacter oxidises nitrite ions (NO2-) to nitrate ions (NO3-) — the second step of nitrification.",
      ["NO2- -> NO3-."],
    ),
  ],
});

const airAndCombustion = makeConcept({
  slug: "air-and-combustion",
  title: "Air and combustion",
  summary:
    "Describe the composition of air, the process of burning and the nature of fuels.",
  lesson: {
    objectives: [
      "State the composition of air",
      "Describe burning/combustion and its requirements",
      "Classify fuels and describe fuel gases",
    ],
    explanation: [
      "Air is a mixture of gases: about 78% nitrogen, 21% oxygen, ~0.9% argon and ~0.04% carbon dioxide, plus variable water vapour and pollutants. Nitrogen is relatively unreactive and does not support combustion or respiration; oxygen supports both. Air is separated industrially by fractional distillation of liquid air — nitrogen boils off at -196 C, oxygen at -183 C.",
      "Combustion (burning) is a chemical reaction between a fuel and oxygen that releases heat and light. Three things are needed: fuel, oxygen and heat to reach ignition temperature. Burning can be rapid (fire/explosion) or slow (rusting, respiration — which are also oxidation reactions). Soot (carbon) and carbon monoxide form when oxygen is limited.",
      "Fuels are substances that burn releasing energy: solid fuels (charcoal, coal, wood), liquid fuels (petrol, diesel, kerosene) and gaseous fuels (natural gas/methane, LPG — propane/butane, hydrogen). Fuels are hydrocarbons or contain them. Clean fuels like natural gas burn with less pollution than solid fuels; hydrogen burns to give only water.",
    ],
    keyFacts: [
      {
        title: "Air composition",
        statement: "~78% N2, ~21% O2, ~0.9% Ar, ~0.04% CO2 + water vapour.",
      },
      {
        title: "Combustion needs",
        statement: "Fuel + oxygen + heat (ignition temperature).",
      },
      {
        title: "Incomplete combustion",
        statement: "Limited O2 -> CO (toxic) and soot.",
      },
      {
        title: "Fuel types",
        statement:
          "Solid (coal), liquid (petrol), gas (methane/LPG, hydrogen).",
      },
    ],
    workedExample: {
      problem: "Why does a fire go out when a blanket is placed over it?",
      steps: [
        "Combustion needs oxygen.",
        "The blanket cuts off air supply, removing oxygen — fire stops.",
      ],
      answer:
        "The blanket smothers the fire by excluding oxygen, one of the three requirements for combustion.",
    },
    commonMistakes: [
      "Thinking air is mostly oxygen — it is mostly nitrogen",
      "Forgetting that rusting and respiration are also slow combustion",
      "Thinking all fuels are hydrocarbons — hydrogen is a fuel but not a hydrocarbon",
    ],
    realLifeLink:
      "Kerosene and LPG cook food in Kenyan homes; charcoal and firewood are traditional fuels; natural gas is piped to industries.",
  },
  principles: [
    {
      kind: "definition",
      title: "Combustion",
      statement:
        "A chemical reaction between a substance and oxygen releasing heat and light.",
    },
    {
      kind: "property",
      title: "Air composition",
      statement:
        "Air is ~78% nitrogen, ~21% oxygen, ~1% other gases plus water vapour.",
    },
    {
      kind: "principle",
      title: "Fire triangle",
      statement:
        "Combustion requires fuel, oxygen and heat above ignition temperature.",
    },
    {
      kind: "definition",
      title: "Fuel",
      statement: "A substance that burns in oxygen releasing energy.",
    },
  ],
  questions: [
    q1(
      "kcchem2-b-air-01",
      "foundation",
      "Air is approximately...% oxygen.",
      mcq(["78%", "21%", "50%", "95%"], 1),
      "Air is about 21% oxygen.",
      ["O2 ~21%, N2 ~78%."],
    ),
    q1(
      "kcchem2-b-air-02",
      "foundation",
      "The major component of air is...",
      mcq(["oxygen", "nitrogen", "carbon dioxide", "argon"], 1),
      "Nitrogen makes up about 78% of air.",
      ["N2 is the largest component."],
    ),
    q1(
      "kcchem2-b-air-03",
      "foundation",
      "Combustion requires three things: fuel, oxygen and...",
      mcq(["water", "heat/ignition temperature", "catalyst", "light only"], 1),
      "Fuel + oxygen + heat (to ignition temperature) are needed.",
      ["Fire triangle: fuel, O2, heat."],
    ),
    q1(
      "kcchem2-b-air-04",
      "standard",
      "State the composition of air.",
      text([
        "~78% nitrogen, ~21% oxygen, ~0.9% argon, ~0.04% CO2 plus water vapour",
        "78% N2, 21% O2, ~1% other gases",
        "nitrogen 78%, oxygen 21%, argon ~1%, CO2 ~0.04%",
      ]),
      "Air is about 78% nitrogen, 21% oxygen, 0.9% argon and 0.04% carbon dioxide, plus variable water vapour.",
      ["N2 ~78%, O2 ~21%."],
    ),
    q1(
      "kcchem2-b-air-05",
      "foundation",
      "Which gas in air supports combustion and respiration?",
      mcq(["nitrogen", "oxygen", "argon", "carbon dioxide"], 1),
      "Oxygen supports combustion and is needed for respiration.",
      ["O2 supports burning."],
    ),
    q1(
      "kcchem2-b-air-06",
      "standard",
      "How is oxygen separated from air industrially?",
      text([
        "by fractional distillation of liquid air",
        "liquid air is fractionally distilled — N2 boils off first, then O2",
        "fractional distillation of liquefied air",
      ]),
      "Air is liquefied and fractionally distilled: nitrogen (b.p. -196 C) comes off before oxygen (b.p. -183 C).",
      ["Fractional distillation of liquid air."],
    ),
    q1(
      "kcchem2-b-air-07",
      "standard",
      "Why is carbon monoxide produced in car exhaust dangerous?",
      text([
        "it is poisonous — binds haemoglobin preventing oxygen transport",
        "CO is toxic and odourless",
        "CO combines with haemoglobin causing suffocation",
      ]),
      "Carbon monoxide is colourless, odourless and poisonous — it binds haemoglobin more strongly than oxygen, preventing oxygen transport in blood.",
      ["CO poisoning via haemoglobin."],
    ),
    q1(
      "kcchem2-b-air-08",
      "foundation",
      "Which is a solid fuel?",
      mcq(["Petrol", "Charcoal", "Natural gas", "LPG"], 1),
      "Charcoal (and coal, wood) are solid fuels.",
      ["Solid fuels: coal, charcoal, wood."],
    ),
    q1(
      "kcchem2-b-air-09",
      "standard",
      "Explain why rusting of iron is described as slow combustion.",
      text([
        "iron reacts slowly with oxygen (and water) releasing energy — an oxidation reaction",
        "rusting is oxidation of iron by oxygen — slow burning",
        "iron + oxygen -> iron oxide releases energy slowly",
      ]),
      "Rusting is the slow oxidation of iron by oxygen (aided by water), releasing energy over a long time — similar to slow combustion.",
      ["Rusting = slow oxidation."],
    ),
    q1(
      "kcchem2-b-air-10",
      "foundation",
      "Natural gas is mainly...",
      mcq(["ethane", "methane", "propane", "butane"], 1),
      "Natural gas is mainly methane (CH4).",
      ["CH4 dominates natural gas."],
    ),
    q1(
      "kcchem2-b-air-11",
      "standard",
      "What is LPG?",
      text([
        "liquefied petroleum gas — propane and butane stored as liquid under pressure",
        "liquefied petroleum gas (propane/butane)",
        "a gaseous fuel liquefied under pressure",
      ]),
      "LPG is liquefied petroleum gas — mainly propane and butane, stored as liquid under pressure and used for cooking and heating.",
      ["LPG = propane/butane."],
    ),
    q1(
      "kcchem2-b-air-12",
      "advanced",
      "Why does a fire need all three elements (fuel, oxygen, heat) and what happens if one is removed?",
      text([
        "removing fuel, oxygen or heat below ignition stops combustion — fire triangle",
        "any one removed breaks the fire triangle and stops burning",
        "cutting off O2, fuel or heat extinguishes fire",
      ]),
      "Combustion is sustained only while fuel, oxygen and heat above the ignition temperature are all present; removing any one (starving of fuel, smothering, cooling) stops the fire.",
      ["Fire triangle — remove one, fire stops."],
    ),
    q1(
      "kcchem2-b-air-13",
      "foundation",
      "Respiration is described as...",
      mcq(
        [
          "rapid combustion",
          "slow combustion of glucose releasing energy",
          "photosynthesis",
          "fermentation only",
        ],
        1,
      ),
      "Respiration is slow combustion — glucose oxidised to release energy.",
      ["Respiration = slow oxidation of glucose."],
    ),
    q1(
      "kcchem2-b-air-14",
      "standard",
      "Why is hydrogen considered a clean fuel?",
      text([
        "it burns to produce only water — no CO2 or pollutants",
        "H2 + O2 -> H2O only; clean combustion",
        "only water formed on burning",
      ]),
      "Hydrogen burns to produce only water vapour — 2H2 + O2 -> 2H2O — with no carbon dioxide or soot, making it a clean fuel.",
      ["H2 combustion -> water only."],
    ),
    q1(
      "kcchem2-b-air-15",
      "standard",
      "Compare burning of natural gas and charcoal as fuels.",
      text([
        "natural gas burns cleanly with little pollution; charcoal produces smoke/soot and CO if oxygen limited",
        "gas cleaner; charcoal dirtier",
        "methane cleaner than solid charcoal",
      ]),
      "Natural gas (methane) burns cleanly with minimal soot or CO when oxygen is adequate; charcoal often produces smoke, soot and CO in limited air, causing indoor pollution.",
      ["Gas cleaner than solid fuel."],
    ),
    q1(
      "kcchem2-b-air-16",
      "foundation",
      "Carbon dioxide makes up about what percentage of air?",
      mcq(["21%", "78%", "0.04%", "1%"], 2),
      "CO2 is about 0.04% of air (rising with emissions).",
      ["CO2 is a trace gas."],
    ),
    q1(
      "kcchem2-b-air-17",
      "standard",
      "Explain how a fire extinguisher puts out a fire.",
      text([
        "it removes oxygen or cools below ignition temperature — breaks the fire triangle",
        "cuts off O2 or absorbs heat",
        "removes one element of the fire triangle",
      ]),
      "Fire extinguishers either exclude oxygen (CO2, foam) or cool below ignition temperature (water) — removing one element of the fire triangle.",
      ["Extinguisher breaks fire triangle."],
    ),
    q1(
      "kcchem2-b-air-18",
      "advanced",
      "Write the equation for complete combustion of butane and balance it.",
      text([
        "2C4H10 + 13O2 -> 8CO2 + 10H2O",
        "C4H10 + 6.5O2 -> 4CO2 + 5H2O or 2C4H10 + 13O2 -> 8CO2 + 10H2O",
        "2C4H10 + 13O2 -> 8CO2 + 10H2O (balanced)",
      ]),
      "2C4H10 + 13O2 -> 8CO2 + 10H2O — check: 8 C, 20 H, 26 O on each side.",
      ["Balance C -> CO2, H -> H2O, then O."],
    ),
    q1(
      "kcchem2-b-air-19",
      "foundation",
      "Which gas does NOT support combustion?",
      mcq(["Oxygen", "Nitrogen", "Hydrogen", "Methane"], 1),
      "Nitrogen does not support combustion — it is relatively unreactive.",
      ["N2 inert for burning."],
    ),
    q1(
      "kcchem2-b-air-20",
      "standard",
      "Name two pollutants produced by burning fuels in engines.",
      text([
        "carbon monoxide and soot (carbon); also nitrogen oxides",
        "CO and soot",
        "carbon monoxide, soot, unburnt hydrocarbons, nitrogen oxides",
      ]),
      "Carbon monoxide, soot (unburnt carbon), nitrogen oxides and unburnt hydrocarbons are pollutants from engine combustion.",
      ["CO + soot + NOx + hydrocarbons."],
    ),
    q1(
      "kcchem2-b-air-21",
      "advanced",
      "Explain why incomplete combustion is more likely in a closed room with a charcoal stove.",
      text([
        "limited oxygen supply in enclosed space -> incomplete combustion -> CO and soot",
        "poor ventilation restricts O2 -> CO produced",
        "enclosed room = less O2 = incomplete combustion",
      ]),
      "An enclosed room has limited oxygen; as combustion consumes it, oxygen falls below what is needed, causing incomplete combustion that releases toxic CO and soot.",
      ["Low O2 -> incomplete combustion."],
    ),
    q1(
      "kcchem2-b-air-22",
      "standard",
      "What is the main difference between complete and incomplete combustion products?",
      text([
        "complete gives CO2 + H2O; incomplete gives CO and/or soot",
        "CO2 vs CO/C depending on oxygen supply",
        "complete: CO2; incomplete: CO + carbon",
      ]),
      "Complete combustion (sufficient O2) gives CO2 and water; incomplete combustion (limited O2) gives carbon monoxide and/or soot instead.",
      ["Oxygen supply decides products."],
    ),
    q1(
      "kcchem2-b-air-23",
      "foundation",
      "Kerosene is a...",
      mcq(["solid fuel", "liquid fuel", "gas fuel", "not a fuel"], 1),
      "Kerosene is a liquid hydrocarbon fuel.",
      ["Kerosene = liquid fuel."],
    ),
    q1(
      "kcchem2-b-air-24",
      "standard",
      "Why is argon used to fill light bulbs?",
      text([
        "it is unreactive — prevents the filament reacting with oxygen",
        "inert gas protects hot filament from oxidation",
        "argon is unreactive so it doesn't react with the glowing filament",
      ]),
      "Argon is chemically unreactive, so it prevents the hot tungsten filament from reacting with oxygen and oxidising/burning out.",
      ["Inert gas protects filament."],
    ),
  ],
});

const waterTreatment = makeConcept({
  slug: "water-treatment-and-hardness",
  title: "Water treatment and hardness",
  summary:
    "Describe water purification, hard and soft water, temporary and permanent hardness and methods of softening.",
  lesson: {
    objectives: [
      "Describe the treatment of water for drinking",
      "Distinguish hard from soft water and temporary from permanent hardness",
      "Describe methods of softening hard water",
    ],
    explanation: [
      "Water for drinking is treated by: screening (removing large debris), sedimentation (letting suspended solids settle), filtration (through sand/gravel beds), chlorination (adding chlorine to kill bacteria), and sometimes fluoridation. In Kenya, borehole and river water often needs treatment; boiling is a simple domestic method to kill pathogens.",
      "Hard water contains dissolved calcium and magnesium salts (Ca2+, Mg2+), usually as hydrogencarbonates, sulphates or chlorides. Hard water does not lather easily with soap — it forms scum with soap instead — and causes scale (fur) in kettles and pipes. Temporary hardness is caused by calcium/magnesium hydrogencarbonates and is removed by boiling: Ca(HCO3)2 -> CaCO3 + H2O + CO2. Permanent hardness (sulphates/chlorides) is not removed by boiling.",
      "Hard water is softened by: boiling (temporary hardness only), adding washing soda (Na2CO3) which precipitates CaCO3/MgCO3, adding lime (Ca(OH)2) for temporary hardness, using ion-exchange resins (which swap Ca2+/Mg2+ for Na+), and using commercial water softeners. Soft water lathers easily with soap and does not form scale.",
    ],
    keyFacts: [
      {
        title: "Hard water",
        statement:
          "Contains dissolved Ca2+ and Mg2+ salts; poor lathering; scale.",
      },
      {
        title: "Temporary hardness",
        statement: "Ca/Mg hydrogencarbonates; removed by boiling.",
      },
      {
        title: "Permanent hardness",
        statement: "Ca/Mg sulphates/chlorides; NOT removed by boiling.",
      },
      {
        title: "Softening",
        statement: "Boiling (temp. only), washing soda, lime, ion-exchange.",
      },
    ],
    workedExample: {
      problem:
        "A sample of water forms scum with soap and leaves scale in a kettle even after boiling. What type of hardness is it?",
      steps: [
        "Hardness persists after boiling -> not temporary hydrogencarbonate hardness.",
        "It must be permanent hardness (sulphates or chlorides).",
      ],
      answer:
        "Permanent hardness — caused by calcium/magnesium sulphates or chlorides, which are not removed by boiling.",
    },
    commonMistakes: [
      "Thinking all hardness is removed by boiling — only temporary is",
      "Thinking hard water is dirty — it is clear but contains dissolved salts",
      "Confusing softening with purification — softening removes Ca/Mg, not germs",
    ],
    realLifeLink:
      "Kenyan borehole water is often hard; people soften it with washing soda or water softeners; scale reduces kettle and pipe efficiency.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hard water",
      statement: "Water containing dissolved calcium and magnesium salts.",
    },
    {
      kind: "definition",
      title: "Temporary hardness",
      statement: "Hardness due to hydrogencarbonates; removed by boiling.",
    },
    {
      kind: "definition",
      title: "Permanent hardness",
      statement: "Hardness due to sulphates/chlorides; not removed by boiling.",
    },
    {
      kind: "principle",
      title: "Water treatment",
      statement:
        "Screening, sedimentation, filtration, chlorination make water safe to drink.",
    },
  ],
  questions: [
    q1(
      "kcchem2-b-water-01",
      "foundation",
      "Hard water contains dissolved...",
      mcq(
        [
          "sodium chloride",
          "calcium and magnesium salts",
          "iron only",
          "sugar",
        ],
        1,
      ),
      "Hard water contains dissolved calcium and magnesium salts.",
      ["Ca2+ and Mg2+ cause hardness."],
    ),
    q1(
      "kcchem2-b-water-02",
      "foundation",
      "Hard water does NOT lather easily with soap because...",
      mcq(
        [
          "it is too cold",
          "it forms scum with soap instead of lather",
          "it has no minerals",
          "it is too pure",
        ],
        1,
      ),
      "Ca2+/Mg2+ react with soap to form scum, so lather is poor.",
      ["Scum instead of lather."],
    ),
    q1(
      "kcchem2-b-water-03",
      "standard",
      "What is temporary hardness?",
      text([
        "hardness caused by calcium/magnesium hydrogencarbonates, removed by boiling",
        "Ca(HCO3)2/Mg(HCO3)2 hardness — boiling precipitates CaCO3",
        "hydrogencarbonate hardness removed on boiling",
      ]),
      "Temporary hardness is caused by dissolved calcium and magnesium hydrogencarbonates; boiling decomposes them to insoluble carbonates, removing the hardness.",
      ["Hydrogencarbonate hardness — boil to remove."],
    ),
    q1(
      "kcchem2-b-water-04",
      "standard",
      "What is permanent hardness?",
      text([
        "hardness due to sulphates or chlorides of Ca/Mg — not removed by boiling",
        "CaSO4/MgCl2 hardness that boiling cannot remove",
        "sulphate/chloride hardness — permanent",
      ]),
      "Permanent hardness is caused by calcium/magnesium sulphates or chlorides, which are not decomposed by boiling and so cannot be removed that way.",
      ["Sulphates/chlorides — boiling doesn't help."],
    ),
    q1(
      "kcchem2-b-water-05",
      "foundation",
      "Which method removes BOTH temporary and permanent hardness?",
      mcq(["Boiling", "Adding washing soda", "Filtering", "Settling"], 1),
      "Washing soda (Na2CO3) precipitates both types of hardness.",
      ["Na2CO3 softens all hardness."],
    ),
    q1(
      "kcchem2-b-water-06",
      "standard",
      "Write the equation for the decomposition of calcium hydrogencarbonate on boiling.",
      text([
        "Ca(HCO3)2 -> CaCO3 + H2O + CO2",
        "Ca(HCO3)2 -> CaCO3 + CO2 + H2O",
        "calcium hydrogencarbonate -> calcium carbonate + water + CO2",
      ]),
      "Ca(HCO3)2 -> CaCO3 + H2O + CO2 — boiling decomposes the hydrogencarbonate to insoluble carbonate.",
      ["Heat decomposes HCO3-."],
    ),
    q1(
      "kcchem2-b-water-07",
      "foundation",
      "The scale formed in kettles is mainly...",
      mcq(["sodium chloride", "calcium carbonate", "sand", "rust"], 1),
      "Scale is mainly calcium carbonate (and magnesium compounds) deposited from hard water.",
      ["Scale = CaCO3 deposits."],
    ),
    q1(
      "kcchem2-b-water-08",
      "standard",
      "Name two methods of softening hard water.",
      text([
        "boiling and adding washing soda",
        "washing soda, lime, ion-exchange resin, boiling (temporary only)",
        "any two: boiling, washing soda, lime, ion exchange",
      ]),
      "Boiling (temporary only), adding washing soda (Na2CO3), adding lime (Ca(OH)2), or ion-exchange resins.",
      ["Several softening methods."],
    ),
    q1(
      "kcchem2-b-water-09",
      "advanced",
      "Explain why hard water is unsuitable for washing clothes with soap.",
      text([
        "Ca2+/Mg2+ react with soap to form scum, wasting soap and leaving residue",
        "scum forms instead of lather — soap wasted",
        "hard water ions precipitate soap as scum",
      ]),
      "Calcium and magnesium ions react with soap to form an insoluble scum, which wastes soap, reduces lathering and leaves clothes stiff and poorly cleaned.",
      ["Scum wastes soap."],
    ),
    q1(
      "kcchem2-b-water-10",
      "foundation",
      "Which stage of water treatment kills disease-causing bacteria?",
      mcq(["Screening", "Chlorination", "Sedimentation", "Filtration"], 1),
      "Chlorination disinfects water by killing bacteria and other pathogens.",
      ["Cl2 kills germs."],
    ),
    q1(
      "kcchem2-b-water-11",
      "standard",
      "Describe the treatment of river water to make it safe for drinking.",
      text([
        "screening, sedimentation, filtration through sand, then chlorination",
        "remove debris -> settle -> filter -> chlorinate",
        "coagulation, sedimentation, filtration, disinfection",
      ]),
      "Water is screened to remove debris, allowed to sediment, filtered through sand/gravel beds to remove suspended solids, then chlorinated to kill bacteria.",
      ["Screen -> settle -> filter -> chlorinate."],
    ),
    q1(
      "kcchem2-b-water-12",
      "standard",
      "How can a student test whether a water sample is hard?",
      text([
        "add soap — hard water forms scum and little lather",
        "soap test — poor lather/scum indicates hardness",
        "shake with soap solution; scum = hard water",
      ]),
      "Shake the water with a known amount of soap solution: hard water forms scum and produces little lather; soft water lathers easily.",
      ["Soap lather test."],
    ),
    q1(
      "kcchem2-b-water-13",
      "advanced",
      "Distinguish between temporary and permanent hardness with respect to boiling.",
      text([
        "temporary hardness is removed by boiling (hydrogencarbonates decompose); permanent hardness is NOT removed by boiling",
        "boiling removes temporary only; permanent remains",
        "temp = HCO3- removed by heat; perm = SO4/Cl unaffected",
      ]),
      "Temporary hardness (hydrogencarbonates) is removed by boiling because the salts decompose to insoluble carbonates; permanent hardness (sulphates/chlorides) is unaffected by boiling.",
      ["Boiling removes temp only."],
    ),
    q1(
      "kcchem2-b-water-14",
      "foundation",
      "Soft water is water that...",
      mcq(
        [
          "contains lots of minerals",
          "lathers easily with soap and has little Ca/Mg",
          "is distilled only",
          "is salty",
        ],
        1,
      ),
      "Soft water has little dissolved calcium/magnesium and lathers easily with soap.",
      ["Soft = low Ca/Mg."],
    ),
    q1(
      "kcchem2-b-water-15",
      "standard",
      "Why does scale form in kettles and water pipes?",
      text([
        "dissolved calcium/magnesium salts deposit as carbonates when water is heated or evaporates",
        "Ca/Mg salts precipitate on heating — scale",
        "heat decomposes hydrogencarbonates to insoluble carbonate scale",
      ]),
      "Heating hard water decomposes hydrogencarbonates to insoluble carbonates (and concentrates dissolved salts), which deposit as scale on heating elements and pipe walls.",
      ["Heat -> insoluble carbonate deposits."],
    ),
    q1(
      "kcchem2-b-water-16",
      "standard",
      "What is ion-exchange softening?",
      text([
        "resin swaps Ca2+/Mg2+ ions in water for Na+ ions",
        "ion-exchange resin exchanges hardness ions for sodium ions",
        "resin replaces Ca/Mg with Na",
      ]),
      "Ion-exchange resins contain sodium ions that swap with the calcium and magnesium ions in hard water, removing the hardness (the resin is later regenerated with brine).",
      ["Resin exchanges Ca/Mg for Na."],
    ),
    q1(
      "kcchem2-b-water-17",
      "advanced",
      "A water sample still forms scum with soap after boiling. Explain what this tells you about the hardness.",
      text([
        "it is permanent hardness — sulphates/chlorides are not removed by boiling",
        "permanent hardness remains after boiling",
        "hardness persists -> permanent (not hydrogencarbonate) hardness",
      ]),
      "Since boiling removes only temporary (hydrogencarbonate) hardness, persistent scum after boiling indicates permanent hardness due to sulphates or chlorides.",
      ["Boiling removes temp only; remaining = permanent."],
    ),
    q1(
      "kcchem2-b-water-18",
      "foundation",
      "Chlorine is added to drinking water to...",
      mcq(
        [
          "soften it",
          "kill bacteria and germs",
          "remove colour only",
          "add minerals",
        ],
        1,
      ),
      "Chlorine disinfects water by killing bacteria and other pathogens.",
      ["Chlorination = disinfection."],
    ),
    q1(
      "kcchem2-b-water-19",
      "standard",
      "Why is boiled water safer to drink than untreated river water?",
      text([
        "boiling kills disease-causing microorganisms",
        "heat kills pathogens — sterilises water",
        "boiling removes germs/bacteria",
      ]),
      "Boiling kills most disease-causing bacteria, viruses and other pathogens, making the water safer to drink even if it does not remove dissolved salts.",
      ["Boiling kills germs."],
    ),
    q1(
      "kcchem2-b-water-20",
      "standard",
      "State one disadvantage of hard water for domestic use.",
      text([
        "it wastes soap and leaves scum; also forms scale in kettles/pipes",
        "poor lathering and scale formation",
        "scum with soap and fur in kettles",
      ]),
      "Hard water wastes soap (forms scum), leaves clothes stiff, and deposits scale in kettles, pipes and boilers, reducing efficiency.",
      ["Scum + scale are drawbacks."],
    ),
    q1(
      "kcchem2-b-water-21",
      "advanced",
      "Explain how adding washing soda softens hard water.",
      text([
        "carbonate ions react with Ca2+/Mg2+ to form insoluble carbonates which precipitate",
        "Na2CO3 provides CO3 2- that precipitates CaCO3/MgCO3",
        "washing soda precipitates the hardness ions as carbonates",
      ]),
      "Washing soda supplies carbonate ions which react with Ca2+ and Mg2+ to form insoluble carbonates (CaCO3, MgCO3) that precipitate out, removing hardness.",
      ["CO3 2- precipitates Ca/Mg."],
    ),
    q1(
      "kcchem2-b-water-22",
      "foundation",
      "Filtration in water treatment removes...",
      mcq(
        [
          "dissolved salts",
          "suspended solids and debris",
          "bacteria only",
          "gases",
        ],
        1,
      ),
      "Filtration through sand/gravel removes suspended solids and debris.",
      ["Filter removes particulates."],
    ),
    q1(
      "kcchem2-b-water-23",
      "standard",
      "Why might hard water be preferred in some situations?",
      text([
        "dissolved calcium is beneficial for bones/teeth; hardness taste",
        "calcium in hard water contributes to dietary calcium",
        "Ca and Mg are nutrients",
      ]),
      "The calcium and magnesium in hard water contribute to dietary intake (good for bones and teeth), and some people prefer its taste — though excessive hardness has drawbacks.",
      ["Ca/Mg have nutritional value."],
    ),
    q1(
      "kcchem2-b-water-24",
      "advanced",
      "Distinguish between purification and softening of water.",
      text([
        "purification removes germs/impurities to make water safe; softening removes Ca/Mg salts to reduce hardness",
        "purification = safe to drink; softening = remove Ca/Mg",
        "different purposes: safety vs lathering/scale",
      ]),
      "Purification removes pathogens and suspended impurities to make water safe to drink; softening specifically removes calcium and magnesium salts to prevent scum and scale — soft water is not necessarily pure.",
      ["Different goals: safety vs hardness."],
    ),
  ],
});

const qualitativeAnalysis = makeConcept({
  slug: "qualitative-analysis",
  title: "Qualitative analysis",
  summary:
    "Describe tests for common cations and anions, flame tests and how to identify unknown salts.",
  lesson: {
    objectives: [
      "Describe tests for common anions: CO3 2-, Cl-, SO4 2-",
      "Describe tests for common cations and flame tests",
      "Explain how to identify an unknown salt",
    ],
    explanation: [
      "Qualitative analysis identifies which ions are present in a salt or solution. For anions: carbonate (CO3 2-) is detected by adding dilute acid — effervescence of CO2 which turns limewater milky. Chloride (Cl-) is detected by adding acidified silver nitrate — a white precipitate of AgCl forms. Sulphate (SO4 2-) is detected by adding acidified barium chloride — a white precipitate of BaSO4 forms. Nitrate is confirmed by the brown ring test with iron(II) sulphate and concentrated sulphuric acid.",
      "For cations: flame tests give characteristic colours — lithium crimson, sodium yellow, potassium lilac, calcium brick-red, copper(II) blue-green. Precipitation tests use sodium hydroxide: Fe2+ gives a green precipitate turning brown, Fe3+ gives a reddish-brown precipitate, Cu2+ gives a blue precipitate, Zn2+/Al3+ give white precipitates that dissolve in excess NaOH (amphoteric). Ammonium ion (NH4+) releases ammonia gas with NaOH, turning damp red litmus blue.",
      "To identify an unknown salt: first test the anion (acid for carbonate, AgNO3 for chloride, BaCl2 for sulphate), then test the cation (flame test or NaOH precipitation). The salt name follows from the two ions — e.g. Na+ and Cl- = sodium chloride. This scheme is used in laboratories to analyse unknown compounds.",
    ],
    keyFacts: [
      {
        title: "CO3 2- test",
        statement: "Dilute acid -> effervescence; CO2 turns limewater milky.",
      },
      {
        title: "Cl- test",
        statement: "Acidified AgNO3 -> white precipitate AgCl.",
      },
      {
        title: "SO4 2- test",
        statement: "Acidified BaCl2 -> white precipitate BaSO4.",
      },
      {
        title: "Flame colours",
        statement:
          "Li crimson, Na yellow, K lilac, Ca brick-red, Cu blue-green.",
      },
      {
        title: "NaOH tests",
        statement:
          "Fe2+ green->brown, Fe3+ brown, Cu2+ blue, Zn/Al white soluble in excess.",
      },
    ],
    workedExample: {
      problem:
        "A salt solution gives a white precipitate with acidified barium chloride and a yellow flame. Identify the salt.",
      steps: [
        "BaSO4 white ppt -> sulphate ion present.",
        "Yellow flame -> sodium ion.",
      ],
      answer: "Sodium sulphate (Na2SO4).",
    },
    commonMistakes: [
      "Forgetting to acidify AgNO3/BaCl2 — other anions could precipitate",
      "Confusing AgCl and BaSO4 — both white, so the reagent matters",
      "Thinking a white precipitate with NaOH is always the same — some dissolve in excess",
    ],
    realLifeLink:
      "Qualitative analysis is used in forensic science, water quality testing and pharmaceutical quality control.",
  },
  principles: [
    {
      kind: "definition",
      title: "Qualitative analysis",
      statement:
        "Identification of ions present in a substance by chemical tests.",
    },
    {
      kind: "convention",
      title: "Flame colours",
      statement:
        "Li crimson, Na yellow, K lilac, Ca brick-red, Cu(II) blue-green.",
    },
    {
      kind: "principle",
      title: "Precipitation tests",
      statement:
        "Specific reagents give characteristic precipitates for each ion.",
    },
    {
      kind: "formula",
      title: "Confirmatory tests",
      statement:
        "CO3 2-: acid effervescence; Cl-: AgNO3 white ppt; SO4 2-: BaCl2 white ppt.",
    },
  ],
  questions: [
    q1(
      "kcchem2-b-qual-01",
      "foundation",
      "Qualitative analysis is used to...",
      mcq(
        [
          "measure the amount of a substance",
          "identify which ions are present in a substance",
          "find the pH",
          "weigh a sample",
        ],
        1,
      ),
      "Qualitative analysis identifies which ions are present.",
      ["Qualitative = which ions, not how much."],
    ),
    q1(
      "kcchem2-b-qual-02",
      "foundation",
      "A carbonate ion is detected by adding dilute acid because...",
      mcq(
        [
          "a precipitate forms",
          "carbon dioxide gas is evolved which turns limewater milky",
          "the solution turns blue",
          "heat is released",
        ],
        1,
      ),
      "Acid releases CO2 gas (effervescence) which turns limewater milky.",
      ["CO3 2- + acid -> CO2."],
    ),
    q1(
      "kcchem2-b-qual-03",
      "foundation",
      "The test for chloride ions uses...",
      mcq(
        [
          "barium chloride",
          "acidified silver nitrate",
          "limewater",
          "sodium hydroxide only",
        ],
        1,
      ),
      "Acidified silver nitrate gives a white precipitate (AgCl) with chlorides.",
      ["Cl- + Ag+ -> AgCl(s)."],
    ),
    q1(
      "kcchem2-b-qual-04",
      "foundation",
      "The test for sulphate ions uses...",
      mcq(
        ["silver nitrate", "acidified barium chloride", "limewater", "litmus"],
        1,
      ),
      "Acidified barium chloride gives a white precipitate (BaSO4) with sulphates.",
      ["SO4 2- + Ba2+ -> BaSO4(s)."],
    ),
    q1(
      "kcchem2-b-qual-05",
      "standard",
      "Why must the silver nitrate and barium chloride solutions be acidified?",
      text([
        "to prevent interference from carbonate and other anions that would also precipitate",
        "acid removes CO3 2- so only the target anion precipitates",
        "acidification ensures the specific precipitate forms",
      ]),
      "Acidification converts carbonate and other interfering anions to gases/solutions so that only the target anion (Cl- or SO4 2-) gives the characteristic precipitate.",
      ["Acid removes interfering anions."],
    ),
    q1(
      "kcchem2-b-qual-06",
      "standard",
      "What colour does a sodium compound give in a flame test?",
      mcq(["Crimson", "Yellow", "Lilac", "Brick-red"], 1),
      "Sodium gives an intense yellow flame.",
      ["Na = yellow flame."],
    ),
    q1(
      "kcchem2-b-qual-07",
      "standard",
      "What colour does potassium give in a flame test?",
      mcq(["Yellow", "Lilac", "Crimson", "Blue-green"], 1),
      "Potassium gives a lilac/violet flame.",
      ["K = lilac flame."],
    ),
    q1(
      "kcchem2-b-qual-08",
      "standard",
      "What colour does calcium give in a flame test?",
      mcq(["Yellow", "Brick-red", "Crimson", "Lilac"], 1),
      "Calcium gives a brick-red flame.",
      ["Ca = brick-red."],
    ),
    q1(
      "kcchem2-b-qual-09",
      "standard",
      "What colour does copper(II) give in a flame test?",
      mcq(["Yellow", "Blue-green", "Brick-red", "White"], 1),
      "Copper(II) gives a blue-green flame.",
      ["Cu2+ = blue-green."],
    ),
    q1(
      "kcchem2-b-qual-10",
      "advanced",
      "A white precipitate forms when NaOH is added to a solution, and it dissolves in excess NaOH. Which ion is likely present?",
      text([
        "Zn2+ or Al3+ — amphoteric hydroxides dissolve in excess alkali",
        "zinc or aluminium ion",
        "Zn2+/Al3+ — white ppt soluble in excess NaOH",
      ]),
      "Zn2+ or Al3+ — their hydroxides are white precipitates that are amphoteric and dissolve in excess NaOH forming zincate/aluminate.",
      ["Amphoteric = dissolves in excess."],
    ),
    q1(
      "kcchem2-b-qual-11",
      "standard",
      "What is observed when NaOH is added to Fe2+ solution?",
      text([
        "a green precipitate that turns brown on exposure to air",
        "green ppt -> brown (oxidation to Fe3+)",
        "greenish precipitate turning rusty brown",
      ]),
      "Fe2+ gives a green precipitate of Fe(OH)2 which rapidly oxidises in air to a reddish-brown Fe(OH)3 precipitate.",
      ["Fe2+ -> green -> brown."],
    ),
    q1(
      "kcchem2-b-qual-12",
      "standard",
      "What colour precipitate does Cu2+ give with NaOH?",
      text(["blue", "blue precipitate of Cu(OH)2", "pale blue"]),
      "Cu2+ gives a pale blue precipitate of Cu(OH)2.",
      ["Cu(OH)2 is blue."],
    ),
    q1(
      "kcchem2-b-qual-13",
      "advanced",
      "How is the ammonium ion (NH4+) detected?",
      text([
        "warm with NaOH — ammonia gas released which turns damp red litmus blue",
        "NH4+ + NaOH -> NH3 gas; turns red litmus blue",
        "add NaOH and heat — NH3 turns litmus blue",
      ]),
      "Warm the solution with sodium hydroxide: NH4+ releases ammonia gas (NH3) which turns damp red litmus paper blue.",
      ["NH3 turns red litmus blue."],
    ),
    q1(
      "kcchem2-b-qual-14",
      "foundation",
      "Both AgCl and BaSO4 are white precipitates. How are they distinguished?",
      text([
        "different reagents — AgNO3 for Cl-, BaCl2 for SO4 2-; also AgCl dissolves in ammonia",
        "Cl- uses AgNO3, SO4 2- uses BaCl2 — different tests",
        "reagent differs: AgNO3 vs BaCl2",
      ]),
      "They are formed with different reagents: AgCl with acidified AgNO3, BaSO4 with acidified BaCl2. Additionally, AgCl dissolves in ammonia solution while BaSO4 does not.",
      ["Different reagents distinguish them."],
    ),
    q1(
      "kcchem2-b-qual-15",
      "standard",
      "What is the brown ring test used for?",
      text([
        "confirming nitrate ions — brown ring of Fe(NO)SO4 forms at the junction",
        "test for NO3- using FeSO4 and conc H2SO4",
        "detects nitrate as a brown ring",
      ]),
      "The brown ring test confirms nitrate ions: iron(II) sulphate is added, then concentrated sulphuric acid down the side forms a brown ring of the nitroso complex.",
      ["Brown ring = NO3-."],
    ),
    q1(
      "kcchem2-b-qual-16",
      "advanced",
      "A salt gives effervescence with dilute HCl and a brick-red flame. Identify the salt.",
      text(["calcium carbonate", "CaCO3 — carbonate + calcium"]),
      "Effervescence with acid indicates carbonate; brick-red flame indicates calcium — so the salt is calcium carbonate, CaCO3.",
      ["CO3 2- + Ca2+ -> CaCO3."],
    ),
    q1(
      "kcchem2-b-qual-17",
      "standard",
      "What precipitate does Fe3+ give with NaOH?",
      text([
        "reddish-brown precipitate of Fe(OH)3",
        "brown ppt",
        "rusty brown precipitate",
      ]),
      "Fe3+ gives a reddish-brown precipitate of Fe(OH)3.",
      ["Fe3+ -> brown ppt."],
    ),
    q1(
      "kcchem2-b-qual-18",
      "foundation",
      "A lilac flame indicates the presence of...",
      mcq(["sodium", "potassium", "calcium", "copper"], 1),
      "Lilac flame = potassium ion.",
      ["K -> lilac."],
    ),
    q1(
      "kcchem2-b-qual-19",
      "standard",
      "How would you test a solution for carbonate ions step by step?",
      text([
        "add dilute acid -> effervescence; bubble gas through limewater -> milky",
        "acid -> CO2 effervescence -> limewater milky",
        "dilute HCl gives CO2 which turns limewater milky",
      ]),
      "Add dilute hydrochloric acid — effervescence shows gas evolved; pass the gas through limewater which turns milky, confirming CO2 from carbonate.",
      ["Acid effervescence + milky limewater."],
    ),
    q1(
      "kcchem2-b-qual-20",
      "advanced",
      "A white precipitate forms with acidified BaCl2 but the solution does NOT give effervescence with dilute acid. Which anion is present?",
      text([
        "sulphate — BaSO4 precipitate, and no CO2 means not carbonate",
        "SO4 2- — white BaSO4 ppt",
        "sulphate ion",
      ]),
      "The white BaSO4 precipitate indicates sulphate; absence of effervescence with acid rules out carbonate, so the anion is SO4 2-.",
      ["BaSO4 ppt + no CO2 -> SO4 2-."],
    ),
    q1(
      "kcchem2-b-qual-21",
      "standard",
      "What colour precipitate forms when NaOH is added to Al3+ solution?",
      text([
        "white precipitate that dissolves in excess NaOH",
        "white Al(OH)3 soluble in excess",
        "white ppt soluble in excess alkali",
      ]),
      "Al3+ gives a white precipitate of Al(OH)3 which dissolves in excess NaOH forming aluminate — amphoteric behaviour.",
      ["Al(OH)3 white, dissolves in excess."],
    ),
    q1(
      "kcchem2-b-qual-22",
      "foundation",
      "The yellow flame test is characteristic of...",
      mcq(["potassium", "sodium", "lithium", "calcium"], 1),
      "Sodium gives a yellow flame.",
      ["Na = yellow."],
    ),
    q1(
      "kcchem2-b-qual-23",
      "advanced",
      "Outline how you would identify an unknown salt containing one cation and one anion.",
      text([
        "test anion first (acid for CO3, AgNO3 for Cl, BaCl2 for SO4) then cation (flame or NaOH) — combine to name salt",
        "anion tests then cation tests then name the salt",
        "identify anion then cation; salt = cation + anion",
      ]),
      "First identify the anion: add dilute acid (effervescence = carbonate), acidified AgNO3 (white ppt = chloride), acidified BaCl2 (white ppt = sulphate). Then identify the cation by flame test or NaOH precipitation. The salt is named from the two ions, e.g. Na+ + Cl- = sodium chloride.",
      ["Anion then cation then name."],
    ),
    q1(
      "kcchem2-b-qual-24",
      "standard",
      "A crimson flame indicates...",
      mcq(["sodium", "potassium", "lithium", "calcium"], 2),
      "Lithium gives a crimson/red flame.",
      ["Li = crimson."],
    ),
  ],
});

const organicStrand: StrandSeed = {
  slug: "organic-chemistry",
  title: "Organic Chemistry",
  subStrands: [
    {
      slug: "hydrocarbons-and-homologous-series",
      title: "Hydrocarbons and homologous series",
      description: "Alkanes, alkenes, homologous series, naming and isomerism.",
      concepts: [hydrocarbonsSeries],
    },
    {
      slug: "reactions-of-organic-compounds",
      title: "Reactions of organic compounds",
      description: "Combustion, substitution, addition and fermentation.",
      concepts: [organicReactions],
    },
  ],
};

const nitrogenStrand: StrandSeed = {
  slug: "nitrogen-cycle-and-fertilisers",
  title: "Nitrogen Cycle and Fertilisers",
  subStrands: [
    {
      slug: "nitrogen-cycle",
      title: "The nitrogen cycle",
      description:
        "Nitrogen fixation, nitrification, denitrification and fertilisers.",
      concepts: [nitrogenCycle],
    },
  ],
};

const airWaterStrand: StrandSeed = {
  slug: "air-and-water",
  title: "Air and Water",
  subStrands: [
    {
      slug: "air-and-combustion",
      title: "Air and combustion",
      description: "Composition of air, burning and fuels.",
      concepts: [airAndCombustion],
    },
    {
      slug: "water-treatment-and-hardness",
      title: "Water treatment and hardness",
      description: "Water purification, hard/soft water and hardness types.",
      concepts: [waterTreatment],
    },
  ],
};

const analysisStrand: StrandSeed = {
  slug: "qualitative-analysis",
  title: "Qualitative Analysis",
  subStrands: [
    {
      slug: "identifying-ions",
      title: "Identifying ions",
      description:
        "Tests for cations and anions, flame tests and unknown salts.",
      concepts: [qualitativeAnalysis],
    },
  ],
};

export const kcseChemF2ExpandB: StrandSeed[] = [
  organicStrand,
  nitrogenStrand,
  airWaterStrand,
  analysisStrand,
];
