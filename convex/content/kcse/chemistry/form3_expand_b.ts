import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Chemistry — expansion B.
 * Covers: carboxylic acids and esters, polymers/detergents/food chemistry,
 * industrial processes (Contact, Haber, cement/lime, Solvay), environmental
 * chemistry (greenhouse effect, ozone, acid rain, eutrophication),
 * analytical chemistry (titration calculations, chromatography, spectroscopy,
 * qualitative tests), the nitrogen and phosphorus cycles, and deeper
 * stoichiometry (gas volumes, yield, purity). */

/* ------------------------------------------------------------------ */
/* Carboxylic acids and esters                                          */
/* ------------------------------------------------------------------ */

const carboxylicAcidsEsters = makeConcept({
  slug: "carboxylic-acids-and-esters",
  title: "Carboxylic acids and esters",
  summary:
    "Describe the properties of carboxylic acids, their reactions with metals, carbonates and bases, and esterification.",
  lesson: {
    objectives: [
      "Identify carboxylic acids and their functional group",
      "Describe reactions of carboxylic acids with metals, carbonates and bases",
      "Write esterification equations and name esters",
      "Relate carboxylic acids and esters to everyday uses",
    ],
    explanation: [
      "Carboxylic acids contain the carboxyl group -COOH. The first members are methanoic acid (HCOOH, in ant stings), ethanoic acid (CH3COOH, in vinegar) and propanoic acid. They are weak acids — they partially ionise: CH3COOH <=> CH3COO- + H+ — but still turn litmus red and react with carbonates releasing CO2.",
      "Carboxylic acids react with: reactive metals (2CH3COOH + Mg -> (CH3COO)2Mg + H2), carbonates (2CH3COOH + Na2CO3 -> 2CH3COONa + H2O + CO2), bases (neutralisation to form salts, e.g. sodium ethanoate) and alcohols (esterification). Their salts are called ethanoates (acetates).",
      "Esterification is reversible: carboxylic acid + alcohol -> ester + water, catalysed by concentrated H2SO4. E.g. CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O (ethyl ethanoate). Esters have sweet fruity smells and are used as flavourings and perfumes. Hydrolysis of an ester (with acid or alkali) reverses the process — alkaline hydrolysis is called saponification and makes soap.",
    ],
    keyFacts: [
      {
        title: "Carboxyl group",
        statement: "-COOH; weak acid, partially ionised.",
      },
      {
        title: "Common acids",
        statement: "Methanoic (ant sting), ethanoic (vinegar), propanoic.",
      },
      {
        title: "Esterification",
        statement: "Acid + alcohol -> ester + water (conc H2SO4 catalyst).",
      },
      {
        title: "Saponification",
        statement: "Alkaline hydrolysis of esters/fats produces soap.",
      },
    ],
    workedExample: {
      problem:
        "Write the equation for the reaction of ethanoic acid with sodium carbonate.",
      steps: [
        "Carbonate + acid -> salt + water + CO2.",
        "2CH3COOH + Na2CO3 -> 2CH3COONa + H2O + CO2.",
      ],
      answer: "2CH3COOH + Na2CO3 -> 2CH3COONa + H2O + CO2.",
    },
    commonMistakes: [
      "Calling carboxylic acids strong acids — they are weak",
      "Forgetting CO2 when acid reacts with carbonate",
      "Writing esterification as irreversible — it is reversible",
      "Confusing esters with ethers",
    ],
    realLifeLink:
      "Vinegar is dilute ethanoic acid; aspirin is made from salicylic acid; fruit flavours and perfumes are esters.",
  },
  principles: [
    {
      kind: "definition",
      title: "Carboxylic acid",
      statement:
        "An organic acid containing the carboxyl group -COOH; weakly acidic.",
    },
    {
      kind: "formula",
      title: "Esterification",
      statement: "Carboxylic acid + alcohol -> ester + water.",
    },
  ],
  questions: [
    q1(
      "kcchem3-b-acid-01",
      "foundation",
      "What is the functional group of carboxylic acids?",
      text(["-COOH", "COOH group", "carboxyl group"]),
      "The carboxyl group -COOH.",
      ["Carboxylic acid functional group."],
    ),
    q1(
      "kcchem3-b-acid-02",
      "foundation",
      "Which acid gives vinegar its sour taste?",
      mcq(["Citric acid", "Ethanoic acid", "Sulphuric acid", "Nitric acid"], 1),
      "Ethanoic acid (dilute) is vinegar.",
      ["Vinegar = ethanoic acid."],
    ),
    q1(
      "kcchem3-b-acid-03",
      "foundation",
      "Are carboxylic acids strong or weak acids?",
      mcq(["Strong", "Weak", "Neutral", "Both"], 1),
      "Weak — they only partially ionise.",
      ["Carboxylic acids are weak acids."],
    ),
    q1(
      "kcchem3-b-acid-04",
      "foundation",
      "Name the first three carboxylic acids.",
      text(["methanoic, ethanoic, propanoic", "methanoic ethanoic propanoic"]),
      "Methanoic acid (HCOOH), ethanoic acid (CH3COOH), propanoic acid (CH3CH2COOH).",
      ["Carboxylic acid series."],
    ),
    q1(
      "kcchem3-b-acid-05",
      "foundation",
      "What gas is released when ethanoic acid reacts with sodium carbonate?",
      text(["carbon dioxide", "hydrogen", "oxygen", "chlorine"]),
      "Carbon dioxide — carbonate + acid -> salt + water + CO2.",
      ["Acid-carbonate reaction."],
    ),
    q1(
      "kcchem3-b-acid-06",
      "standard",
      "Write the equation for ethanoic acid reacting with magnesium.",
      text([
        "2CH3COOH + Mg -> (CH3COO)2Mg + H2",
        "acid + metal -> salt + hydrogen",
      ]),
      "2CH3COOH + Mg -> (CH3COO)2Mg + H2 — magnesium ethanoate and hydrogen.",
      ["Metal + carboxylic acid."],
    ),
    q1(
      "kcchem3-b-acid-07",
      "foundation",
      "What is the salt formed when ethanoic acid reacts with sodium hydroxide called?",
      text(["sodium ethanoate", "sodium acetate", "CH3COONa"]),
      "Sodium ethanoate (sodium acetate), CH3COONa.",
      ["Salt of ethanoic acid."],
    ),
    q1(
      "kcchem3-b-acid-08",
      "standard",
      "Write the general equation for esterification.",
      text([
        "carboxylic acid + alcohol -> ester + water",
        "acid + alcohol -> ester + water",
      ]),
      "Carboxylic acid + alcohol -> ester + water (catalysed by concentrated H2SO4).",
      ["Esterification general equation."],
    ),
    q1(
      "kcchem3-b-acid-09",
      "advanced",
      "Name the ester formed from ethanoic acid and methanol.",
      text(["methyl ethanoate", "methyl acetate"]),
      "Methyl ethanoate (methyl acetate), CH3COOCH3.",
      ["Ester naming: alcohol part first."],
    ),
    q1(
      "kcchem3-b-acid-10",
      "standard",
      "What is the catalyst and condition for esterification?",
      text(["concentrated sulphuric acid, warm", "conc H2SO4 catalyst"]),
      "Concentrated sulphuric acid as catalyst, usually with warming; it absorbs the water produced and drives the equilibrium.",
      ["Esterification conditions."],
    ),
    q1(
      "kcchem3-b-acid-11",
      "standard",
      "What is saponification?",
      text([
        "alkaline hydrolysis of an ester/fat to produce soap",
        "base hydrolysis of esters making soap",
      ]),
      "Saponification is the alkaline hydrolysis of an ester (or fat) to produce soap (a carboxylate salt) and alcohol (glycerol).",
      ["Definition of saponification."],
    ),
    q1(
      "kcchem3-b-acid-12",
      "foundation",
      "Methanoic acid is found in the sting of...",
      mcq(["Bees", "Ants", "Wasps only", "Snakes"], 1),
      "Ants — methanoic acid is in ant stings (and nettle stings).",
      ["Methanoic acid source."],
    ),
    q1(
      "kcchem3-b-acid-13",
      "standard",
      "Why are carboxylic acids weaker than mineral acids like HCl?",
      text([
        "they only partially ionise — the equilibrium lies to the left",
        "partial ionisation",
      ]),
      "Carboxylic acids only partially ionise in water (reversible dissociation), so [H+] is lower — they are weak acids compared to fully ionised mineral acids.",
      ["Partial ionisation = weak."],
    ),
    q1(
      "kcchem3-b-acid-14",
      "advanced",
      "Write the equation for the reaction of ethanoic acid with sodium carbonate and balance it.",
      text(["2CH3COOH + Na2CO3 -> 2CH3COONa + H2O + CO2", "balanced equation"]),
      "2CH3COOH + Na2CO3 -> 2CH3COONa + H2O + CO2 — balanced with 2 ethanoic acid.",
      ["Balance: 2 acid for 1 carbonate."],
    ),
    q1(
      "kcchem3-b-acid-15",
      "standard",
      "What is the functional group of an ester?",
      text(["-COO-", "COO group", "ester linkage"]),
      "The ester group -COO- (carboxyl bonded to OR).",
      ["Ester functional group."],
    ),
    q1(
      "kcchem3-b-acid-16",
      "foundation",
      "Esters are used in which everyday products?",
      mcq(
        [
          "Fertilisers only",
          "Flavourings, perfumes, solvents",
          "Fuels only",
          "Paints only",
        ],
        1,
      ),
      "Esters are used in flavourings, perfumes and solvents.",
      ["Ester uses."],
    ),
    q1(
      "kcchem3-b-acid-17",
      "advanced",
      "Explain why concentrated H2SO4 is used in esterification.",
      text([
        "it is a catalyst and absorbs water, shifting the reversible equilibrium towards the ester",
        "catalyst + water absorber",
      ]),
      "Concentrated H2SO4 catalyses the reaction and absorbs the water produced; removing water shifts the equilibrium towards the ester (Le Chatelier).",
      ["Catalyst + removes water."],
    ),
    q1(
      "kcchem3-b-acid-18",
      "standard",
      "What happens when an ester is boiled with dilute sodium hydroxide?",
      text([
        "saponification — ester hydrolyses to carboxylate salt and alcohol",
        "ester + NaOH -> soap + alcohol",
      ]),
      "The ester hydrolyses (saponification) to a carboxylate salt (soap) and an alcohol.",
      ["Alkaline ester hydrolysis."],
    ),
    q1(
      "kcchem3-b-acid-19",
      "standard",
      "Give the formula of ethanoic acid and its common name in the home.",
      text(["CH3COOH — vinegar", "ethanoic acid = vinegar acid"]),
      "CH3COOH — commonly called vinegar (or ethanoic acid).",
      ["Ethanoic acid formula."],
    ),
    q1(
      "kcchem3-b-acid-20",
      "foundation",
      "Aspirin is derived from which carboxylic acid?",
      text(["salicylic acid", "ethanoic acid", "benzoic acid"]),
      "Salicylic acid — acetylsalicylic acid (aspirin) is made from it.",
      ["Aspirin precursor."],
    ),
    q1(
      "kcchem3-b-acid-21",
      "foundation",
      "How do carboxylic acids affect litmus paper?",
      mcq(["Turn blue", "Turn red", "No change", "Turn colourless"], 1),
      "Turn litmus red — they are acidic.",
      ["Acids turn litmus red."],
    ),
    q1(
      "kcchem3-b-acid-22",
      "advanced",
      "Write the equation for esterification of methanoic acid with ethanol and name the product.",
      text([
        "HCOOH + C2H5OH <=> HCOOC2H5 + H2O — ethyl methanoate",
        "ethyl methanoate formed",
      ]),
      "HCOOH + C2H5OH <=> HCOOC2H5 + H2O — ethyl methanoate (ethyl formate).",
      ["Ester naming: ethyl + methanoate."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Polymers, detergents and food chemistry                               */
/* ------------------------------------------------------------------ */

const polymersDetergentsFood = makeConcept({
  slug: "polymers-detergents-and-food-chemistry",
  title: "Polymers, detergents and food chemistry",
  summary:
    "Describe addition and condensation polymerisation, compare soaps and detergents, and discuss food nutrients and additives.",
  lesson: {
    objectives: [
      "Distinguish addition and condensation polymerisation with examples",
      "Name common polymers and their uses",
      "Compare soaps and detergents and explain hard water problems",
      "Describe the main food nutrients and common food additives",
    ],
    explanation: [
      "Addition polymerisation joins unsaturated monomers without losing atoms — ethene -> polyethene (PE, bags, bottles), propene -> polypropene (PP, crates), vinyl chloride -> PVC (pipes), styrene -> polystyrene (cups). Condensation polymerisation joins monomers with loss of small molecules — nylon-6,6 from hexamethylenediamine and adipic acid; Terylene from ethylene glycol and terephthalic acid; bakelite from phenol and methanal.",
      "Soaps are sodium/potassium salts of fatty acids (e.g. sodium stearate). In hard water, Ca2+ and Mg2+ ions precipitate soap as scum (insoluble calcium/magnesium salts), wasting soap. Detergents are synthetic sulphonates/sulphates that do not form scum with hard water and also work in cold water; biological detergents contain enzymes.",
      "Food contains carbohydrates (energy), proteins (growth/repair), fats/oils (energy storage), vitamins and minerals. Food additives include preservatives (e.g. sodium benzoate, vinegar), antioxidants (e.g. BHA), colourings, flavour enhancers (e.g. MSG) and sweeteners. Some additives are controversial — excessive salt, sugar and some colourings may be harmful.",
    ],
    keyFacts: [
      {
        title: "Addition polymer",
        statement:
          "Monomers join without losing atoms — PE, PP, PVC, polystyrene.",
      },
      {
        title: "Condensation polymer",
        statement:
          "Monomers join losing small molecules — nylon, Terylene, bakelite.",
      },
      {
        title: "Soap vs detergent",
        statement:
          "Soap = fatty acid salt, forms scum in hard water; detergent = synthetic, does not.",
      },
      {
        title: "Food nutrients",
        statement: "Carbohydrates, proteins, fats/oils, vitamins, minerals.",
      },
    ],
    workedExample: {
      problem: "Why does soap not lather well in hard water?",
      steps: [
        "Hard water contains Ca2+ and Mg2+ ions.",
        "These precipitate soap as insoluble scum.",
        "Less soap remains to form lather.",
      ],
      answer: "Ca2+/Mg2+ ions form insoluble scum with soap, reducing lather.",
    },
    commonMistakes: [
      "Thinking all polymers form the same way — addition vs condensation differ",
      "Saying detergents are just better soaps — they are chemically different",
      "Forgetting enzymes in biological washing powders",
      "Thinking all food additives are harmful",
    ],
    realLifeLink:
      "Polythene bags, nylon ropes and polyester clothes are polymers; detergents wash clothes in hard water areas; food labels list additives.",
  },
  principles: [
    {
      kind: "definition",
      title: "Polymer",
      statement: "A large molecule made by joining many small monomer units.",
    },
    {
      kind: "definition",
      title: "Soap",
      statement:
        "A salt of a fatty acid (e.g. sodium stearate) used for cleaning.",
    },
    {
      kind: "principle",
      title: "Hard water and soap",
      statement:
        "Ca2+ and Mg2+ ions precipitate soap as scum, reducing its effectiveness.",
    },
  ],
  questions: [
    q1(
      "kcchem3-b-poly-01",
      "foundation",
      "What is a polymer?",
      text([
        "a large molecule made by joining many small monomer units",
        "long-chain molecule of repeated units",
      ]),
      "A polymer is a large molecule formed by joining many small repeating monomer units.",
      ["Definition of polymer."],
    ),
    q1(
      "kcchem3-b-poly-02",
      "foundation",
      "What monomer forms polyethene?",
      mcq(["Propene", "Ethene", "Styrene", "Vinyl chloride"], 1),
      "Ethene (C2H4) polymerises to polyethene.",
      ["PE monomer = ethene."],
    ),
    q1(
      "kcchem3-b-poly-03",
      "standard",
      "Distinguish addition polymerisation from condensation polymerisation.",
      text([
        "addition joins monomers without losing atoms; condensation loses small molecules like water",
        "addition no by-product; condensation loses water",
      ]),
      "Addition polymerisation joins unsaturated monomers directly with no atoms lost; condensation polymerisation joins monomers with elimination of small molecules such as water.",
      ["Compare the two types."],
    ),
    q1(
      "kcchem3-b-poly-04",
      "standard",
      "Name two condensation polymers and state their monomers.",
      text([
        "nylon-6,6 (hexamethylenediamine + adipic acid); Terylene (ethylene glycol + terephthalic acid)",
        "nylon and Terylene",
      ]),
      "Nylon-6,6 from hexamethylenediamine and adipic acid; Terylene (polyester) from ethylene glycol and terephthalic acid. (Bakelite from phenol + methanal also accepted.)",
      ["Condensation polymer examples."],
    ),
    q1(
      "kcchem3-b-poly-05",
      "foundation",
      "What is PVC and what is its monomer?",
      text([
        "polyvinyl chloride from vinyl chloride",
        "PVC = poly vinyl chloride",
      ]),
      "PVC (polyvinyl chloride) is formed by addition polymerisation of vinyl chloride (chloroethene); used for pipes and cable insulation.",
      ["PVC monomer and use."],
    ),
    q1(
      "kcchem3-b-poly-06",
      "foundation",
      "Soaps are chemically...",
      mcq(
        [
          "Synthetic sulphonates",
          "Salts of fatty acids",
          "Polymers",
          "Esters only",
        ],
        1,
      ),
      "Salts of fatty acids (e.g. sodium stearate).",
      ["Soap definition."],
    ),
    q1(
      "kcchem3-b-poly-07",
      "standard",
      "Why does soap form scum in hard water?",
      text([
        "Ca2+ and Mg2+ ions precipitate the soap as insoluble salts",
        "hard water ions form insoluble soap salts",
      ]),
      "Ca2+ and Mg2+ ions in hard water react with soap to form insoluble calcium/magnesium salts — scum.",
      ["Scum formation explanation."],
    ),
    q1(
      "kcchem3-b-poly-08",
      "standard",
      "Give two advantages of detergents over soaps.",
      text([
        "do not form scum in hard water; work in cold water; some contain enzymes",
        "no scum + cold water effective",
      ]),
      "Detergents do not form scum with hard water (they are sulphonate/sulphate salts), work effectively in cold water, and biological ones contain enzymes.",
      ["Detergent advantages."],
    ),
    q1(
      "kcchem3-b-poly-09",
      "foundation",
      "Name the three main energy-giving nutrients in food.",
      text(["carbohydrates, proteins, fats/oils", "carbs protein fat"]),
      "Carbohydrates, proteins and fats/oils (lipids).",
      ["Macronutrients."],
    ),
    q1(
      "kcchem3-b-poly-10",
      "foundation",
      "What is the role of proteins in the diet?",
      text([
        "growth and repair of body tissues; making enzymes and hormones",
        "body building and repair",
      ]),
      "Proteins are needed for growth and repair of body tissues and for making enzymes and hormones.",
      ["Protein function."],
    ),
    q1(
      "kcchem3-b-poly-11",
      "standard",
      "Name two food preservatives and their function.",
      text([
        "sodium benzoate and vinegar/salt — prevent microbial spoilage",
        "preservatives stop decay",
      ]),
      "Any two: sodium benzoate, vinegar (ethanoic acid), salt (NaCl), sulphur dioxide — they inhibit microbial growth and spoilage.",
      ["Preservative examples."],
    ),
    q1(
      "kcchem3-b-poly-12",
      "advanced",
      "What are enzymes in biological washing powders and why must they be used at low temperature?",
      text([
        "enzymes are biological catalysts that digest stains; they are denatured at high temperature",
        "enzymes digest stains but denature when hot",
      ]),
      "Enzymes are biological catalysts (proteases, lipases) that break down protein and fat stains; they are proteins that denature at high temperatures, so these detergents must be used in warm/cool water.",
      ["Enzyme action and denaturation."],
    ),
    q1(
      "kcchem3-b-poly-13",
      "foundation",
      "Vitamins and minerals in food are needed in...",
      mcq(
        [
          "Large amounts",
          "Small amounts (trace)",
          "No amounts",
          "Only protein amounts",
        ],
        1,
      ),
      "Small (trace) amounts — but essential for health.",
      ["Micronutrients."],
    ),
    q1(
      "kcchem3-b-poly-14",
      "standard",
      "Name two food additives and one possible concern about them.",
      text([
        "colourings/flavour enhancers/preservatives; some may be harmful in excess",
        "additives + concern",
      ]),
      "Additives: colourings, flavour enhancers (MSG), preservatives, antioxidants, sweeteners. Concern: some (e.g. certain colourings, excess salt/sugar) may be harmful or controversial in large amounts.",
      ["Additives and concerns."],
    ),
    q1(
      "kcchem3-b-poly-15",
      "advanced",
      "Why is Terylene called a polyester?",
      text([
        "it contains ester linkages (-COO-) formed by condensation polymerisation",
        "ester bonds in the chain",
      ]),
      "Terylene (polyethylene terephthalate) contains many ester (-COO-) linkages in its chain, so it is a polyester.",
      ["Ester linkages = polyester."],
    ),
    q1(
      "kcchem3-b-poly-16",
      "foundation",
      "What is the monomer of polystyrene?",
      text(["styrene", "ethylbenzene monomer"]),
      "Styrene (phenylethene) polymerises to polystyrene, used for cups and insulation.",
      ["Polystyrene monomer."],
    ),
    q1(
      "kcchem3-b-poly-17",
      "foundation",
      "Which nutrient is the body's main source of quick energy?",
      mcq(["Protein", "Carbohydrate", "Vitamin", "Mineral"], 1),
      "Carbohydrates — broken down to glucose for energy.",
      ["Energy nutrient."],
    ),
    q1(
      "kcchem3-b-poly-18",
      "standard",
      "How can hard water be softened to make soap work better?",
      text([
        "by removing Ca2+ and Mg2+ ions — e.g. boiling (temporary) or ion exchange (permanent)",
        "remove calcium and magnesium ions",
      ]),
      "Hardness is removed by boiling (removes temporary hardness as CaCO3) or by ion-exchange (replacing Ca2+/Mg2+ with Na+).",
      ["Water softening methods."],
    ),
    q1(
      "kcchem3-b-poly-19",
      "advanced",
      "Explain why polyethene is non-biodegradable and why this is an environmental problem.",
      text([
        "its C-C and C-H bonds are strong and it is not attacked by microbes, so it persists as litter",
        "strong bonds resist biodegradation",
      ]),
      "Polyethene has strong C-C and C-H bonds that microorganisms cannot easily break down, so it does not biodegrade and accumulates as environmental litter.",
      ["Biodegradability explanation."],
    ),
    q1(
      "kcchem3-b-poly-20",
      "foundation",
      "What is a condensation polymerisation by-product typically?",
      mcq(["Hydrogen", "Water", "Carbon dioxide only", "Oxygen"], 1),
      "Water — small molecules like H2O are eliminated.",
      ["Condensation by-product."],
    ),
    q1(
      "kcchem3-b-poly-21",
      "standard",
      "A student says 'all plastics are polymers but not all polymers are plastics'. Explain.",
      text([
        "natural polymers like proteins, starch and DNA exist but are not plastics",
        "natural polymers are not plastics",
      ]),
      "Plastics are synthetic polymers; polymers also include natural ones such as proteins, starch, cellulose and DNA, which are not plastics.",
      ["Natural vs synthetic polymers."],
    ),
    q1(
      "kcchem3-b-poly-22",
      "standard",
      "Name two uses of bakelite and why it is suitable for them.",
      text([
        "electrical switches and handles — it is a good insulator and heat resistant",
        "insulator applications",
      ]),
      "Bakelite (a thermosetting phenol-formaldehyde resin) is used for electrical fittings, handles and cookware because it is rigid, heat resistant and an electrical insulator.",
      ["Bakelite uses."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Industrial chemistry                                                 */
/* ------------------------------------------------------------------ */

const industrialChemistry = makeConcept({
  slug: "industrial-chemistry",
  title: "Industrial chemistry",
  summary:
    "Describe the Contact process for sulphuric acid, the Haber process, cement and lime manufacture, and the Solvay process.",
  lesson: {
    objectives: [
      "Describe the Contact process for sulphuric acid manufacture",
      "Describe the Haber process and Ostwald process",
      "Explain the manufacture of cement and lime",
      "Describe the Solvay process for sodium carbonate",
    ],
    explanation: [
      "Contact process: sulphur is burnt in air to SO2 (S + O2 -> SO2); SO2 is purified and oxidised over V2O5 catalyst at ~450 C and a few atmospheres: 2SO2 + O2 <=> 2SO3 (exothermic, equilibrium — moderate T chosen as compromise). SO3 is absorbed into concentrated H2SO4 to form oleum (H2S2O7), then diluted with water to give H2SO4. Direct absorption of SO3 in water is too vigorous.",
      "Haber process: N2 (from air) + 3H2 <=> 2NH3 at ~200 atm, 450-500 C, Fe catalyst. The ammonia is oxidised by the Ostwald process (Pt catalyst): 4NH3 + 5O2 -> 4NO + 6H2O; 2NO + O2 -> 2NO2; 3NO2 + H2O -> 2HNO3 + NO. Ammonia and nitric acid make fertilisers (NH4NO3, NH4H2PO4).",
      "Cement: limestone (CaCO3) is heated with clay and gypsum. CaCO3 -> CaO + CO2; the CaO reacts with SiO2, Al2O3, Fe2O3 from clay to form calcium silicates/aluminates. Gypsum (CaSO4.2H2O) is added to control setting time. Lime: CaCO3 is heated to CaO (quicklime); CaO + H2O -> Ca(OH)2 (slaked lime, exothermic); Ca(OH)2 + CO2 -> CaCO3 hardens mortar.",
      "Solvay process: saturated NaCl solution is treated with NH3 and CO2 to precipitate NaHCO3: NaCl + NH3 + CO2 + H2O -> NaHCO3 + NH4Cl. The NaHCO3 is filtered, heated to Na2CO3 + H2O + CO2, and NH4Cl is recycled. Na2CO3 (washing soda) is used in water softening and glass manufacture.",
    ],
    keyFacts: [
      {
        title: "Contact process",
        statement: "S -> SO2 -> SO3 (V2O5, 450 C) -> oleum -> H2SO4.",
      },
      {
        title: "Haber process",
        statement: "N2 + 3H2 <=> 2NH3; 200 atm, ~450 C, Fe catalyst.",
      },
      {
        title: "Ostwald process",
        statement: "NH3 -> NO -> NO2 -> HNO3.",
      },
      {
        title: "Cement/lime",
        statement: "CaCO3 heated to CaO; CaO + water -> Ca(OH)2.",
      },
      {
        title: "Solvay process",
        statement: "NaCl + NH3 + CO2 + H2O -> NaHCO3 -> Na2CO3.",
      },
    ],
    workedExample: {
      problem:
        "Write the three main steps of the Contact process with equations.",
      steps: [
        "S + O2 -> SO2 (burn sulphur).",
        "2SO2 + O2 <=> 2SO3 (V2O5, 450 C).",
        "SO3 + H2SO4 -> H2S2O7 (oleum), then diluted to H2SO4.",
      ],
      answer: "S -> SO2 -> SO3 -> oleum -> dilute H2SO4.",
    },
    commonMistakes: [
      "Absorbing SO3 directly in water — industrially it forms oleum first",
      "Forgetting the catalyst in each process",
      "Mixing up Haber (ammonia) and Ostwald (nitric acid)",
      "Thinking cement is just heated limestone — clay and gypsum are needed",
    ],
    realLifeLink:
      "Sulphuric acid is the most manufactured chemical — used in fertilisers, batteries and paints; cement builds houses; washing soda softens water.",
  },
  principles: [
    {
      kind: "formula",
      title: "Contact process",
      statement: "2SO2 + O2 <=> 2SO3 over V2O5 at ~450 C.",
    },
    {
      kind: "formula",
      title: "Haber process",
      statement: "N2 + 3H2 <=> 2NH3 at high pressure, ~450 C, Fe catalyst.",
    },
    {
      kind: "law",
      title: "Equilibrium in industry",
      statement: "Conditions chosen as compromise between yield and rate.",
    },
  ],
  questions: [
    q1(
      "kcchem3-b-ind-01",
      "foundation",
      "What is the Contact process used to manufacture?",
      mcq(["Nitric acid", "Sulphuric acid", "Ammonia", "Hydrochloric acid"], 1),
      "Sulphuric acid (H2SO4).",
      ["Contact process product."],
    ),
    q1(
      "kcchem3-b-ind-02",
      "foundation",
      "What is the catalyst in the Contact process?",
      text(["vanadium(V) oxide V2O5", "V2O5"]),
      "Vanadium(V) oxide (V2O5).",
      ["Contact catalyst."],
    ),
    q1(
      "kcchem3-b-ind-03",
      "standard",
      "Write the equation for the oxidation of SO2 to SO3 in the Contact process.",
      text(["2SO2 + O2 <=> 2SO3", "2SO2 + O2 -> 2SO3"]),
      "2SO2 + O2 <=> 2SO3 (reversible, over V2O5).",
      ["Contact process key equation."],
    ),
    q1(
      "kcchem3-b-ind-04",
      "advanced",
      "Why is SO3 absorbed into concentrated H2SO4 rather than water in the Contact process?",
      text([
        "direct absorption in water is too vigorous and forms a mist; oleum is formed then diluted",
        "avoids mist — forms oleum first",
      ]),
      "Absorbing SO3 directly in water is too exothermic and produces a sulphuric acid mist; instead SO3 is absorbed in concentrated H2SO4 to form oleum (H2S2O7), which is then diluted.",
      ["Oleum intermediate reason."],
    ),
    q1(
      "kcchem3-b-ind-05",
      "foundation",
      "The Haber process manufactures...",
      mcq(["Sulphuric acid", "Ammonia", "Nitric acid", "Sodium carbonate"], 1),
      "Ammonia (NH3).",
      ["Haber product."],
    ),
    q1(
      "kcchem3-b-ind-06",
      "standard",
      "State the conditions of the Haber process.",
      text([
        "about 200 atmospheres, 450-500 C, iron catalyst",
        "high pressure, moderate heat, Fe catalyst",
      ]),
      "About 200 atmospheres pressure, 450-500 C and an iron (Fe) catalyst for N2 + 3H2 <=> 2NH3.",
      ["Haber conditions."],
    ),
    q1(
      "kcchem3-b-ind-07",
      "standard",
      "What is the Ostwald process?",
      text([
        "oxidation of ammonia to nitric acid via NO and NO2",
        "NH3 -> NO -> NO2 -> HNO3",
      ]),
      "The Ostwald process oxidises ammonia to nitric acid: 4NH3 + 5O2 -> 4NO + 6H2O; 2NO + O2 -> 2NO2; 3NO2 + H2O -> 2HNO3 + NO (Pt catalyst).",
      ["Ostwald process summary."],
    ),
    q1(
      "kcchem3-b-ind-08",
      "standard",
      "Write the equation for the thermal decomposition of limestone.",
      text([
        "CaCO3 -> CaO + CO2",
        "calcium carbonate -> calcium oxide + carbon dioxide",
      ]),
      "CaCO3 -> CaO + CO2 on strong heating.",
      ["Limestone decomposition."],
    ),
    q1(
      "kcchem3-b-ind-09",
      "standard",
      "What is slaked lime and how is it made?",
      text([
        "calcium hydroxide Ca(OH)2 made by adding water to quicklime CaO",
        "CaO + H2O -> Ca(OH)2",
      ]),
      "Slaked lime is calcium hydroxide Ca(OH)2, made by reacting quicklime (CaO) with water: CaO + H2O -> Ca(OH)2 (exothermic).",
      ["Slaked lime preparation."],
    ),
    q1(
      "kcchem3-b-ind-10",
      "foundation",
      "Why is gypsum added to cement?",
      text([
        "to control the setting time — slow it so cement does not set instantly",
        "regulates setting time",
      ]),
      "Gypsum (CaSO4.2H2O) is added to control the setting time of cement — without it the cement would set too quickly.",
      ["Gypsum function in cement."],
    ),
    q1(
      "kcchem3-b-ind-11",
      "advanced",
      "Write the first step of the Solvay process.",
      text([
        "NaCl + NH3 + CO2 + H2O -> NaHCO3 + NH4Cl",
        "sodium chloride + ammonia + carbon dioxide + water -> sodium hydrogencarbonate + ammonium chloride",
      ]),
      "NaCl + NH3 + CO2 + H2O -> NaHCO3 + NH4Cl — sodium hydrogencarbonate precipitates.",
      ["Solvay process equation."],
    ),
    q1(
      "kcchem3-b-ind-12",
      "standard",
      "What is washing soda and how is it made from NaHCO3?",
      text([
        "sodium carbonate Na2CO3 made by heating NaHCO3",
        "2NaHCO3 -> Na2CO3 + H2O + CO2",
      ]),
      "Washing soda is sodium carbonate Na2CO3, made by heating sodium hydrogencarbonate: 2NaHCO3 -> Na2CO3 + H2O + CO2.",
      ["Na2CO3 from NaHCO3."],
    ),
    q1(
      "kcchem3-b-ind-13",
      "foundation",
      "The raw materials for the Contact process include sulphur and...",
      mcq(["Nitrogen", "Oxygen from air", "Hydrogen", "Chlorine"], 1),
      "Oxygen from air — S burns in air to SO2.",
      ["Contact raw materials."],
    ),
    q1(
      "kcchem3-b-ind-14",
      "standard",
      "Why is a moderate temperature (~450 C) used in the Contact process?",
      text([
        "compromise — lower T gives better yield but too slow rate; V2O5 allows lower T",
        "rate-yield compromise",
      ]),
      "The oxidation is exothermic so lower temperature would give higher yield but too slow a rate; ~450 C with V2O5 is a compromise between yield and rate.",
      ["Temperature compromise."],
    ),
    q1(
      "kcchem3-b-ind-15",
      "advanced",
      "State two uses of sulphuric acid.",
      text([
        "manufacture of fertilisers; lead-acid batteries; paints; refining petroleum",
        "fertilisers and batteries",
      ]),
      "Any two: manufacture of fertilisers, lead-acid car batteries, paints/dyes, petroleum refining, metal cleaning.",
      ["H2SO4 uses."],
    ),
    q1(
      "kcchem3-b-ind-16",
      "standard",
      "What is quicklime?",
      mcq(["Ca(OH)2", "CaO", "CaCO3", "CaSO4"], 1),
      "CaO — calcium oxide.",
      ["Quicklime = CaO."],
    ),
    q1(
      "kcchem3-b-ind-17",
      "advanced",
      "Explain why high pressure is used in the Haber process.",
      text([
        "forward reaction reduces gas moles 4 -> 2, so pressure shifts equilibrium towards NH3",
        "fewer gas moles on product side",
      ]),
      "The forward reaction reduces gas moles from 4 to 2; high pressure shifts equilibrium towards ammonia, increasing yield (Le Chatelier).",
      ["Pressure effect on equilibrium."],
    ),
    q1(
      "kcchem3-b-ind-18",
      "foundation",
      "Name the catalyst used in the Ostwald process.",
      text(["platinum", "Pt", "platinum gauze"]),
      "Platinum (Pt) — usually as gauze.",
      ["Ostwald catalyst."],
    ),
    q1(
      "kcchem3-b-ind-19",
      "foundation",
      "Cement is made mainly from...",
      mcq(
        ["Sulphur", "Limestone and clay", "Sand and salt", "Coal and iron"],
        1,
      ),
      "Limestone (CaCO3) and clay, with gypsum added.",
      ["Cement raw materials."],
    ),
    q1(
      "kcchem3-b-ind-20",
      "advanced",
      "In the Solvay process, what happens to the NH4Cl by-product?",
      text([
        "it is recycled — ammonia is recovered and reused",
        "recycled for NH3 recovery",
      ]),
      "The NH4Cl by-product is treated to recover ammonia, which is recycled back into the process — making it economical.",
      ["Solvay recycling."],
    ),
    q1(
      "kcchem3-b-ind-21",
      "foundation",
      "Write the equation for quicklime (CaO) reacting with water to form slaked lime.",
      text(["CaO + H2O -> Ca(OH)2", "quicklime + water -> slaked lime"]),
      "CaO + H2O -> Ca(OH)2 — exothermic slaking reaction.",
      ["Slaking equation."],
    ),
    bq({
      key: "kcchem3-b-ind-22",
      difficulty: "advanced",
      prompt:
        "In the Contact process, 6.4 g of SO2 (Mr = 64) is oxidised. Calculate the mass of SO3 formed (Mr = 80) assuming complete conversion.",
      answer: num(8, "g"),
      finalAnswer: "8 g of SO3.",
      steps: [
        ["n(SO2) = 6.4 / 64 = 0.1 mol.", "Convert mass to moles.", "M1"],
        [
          "2SO2 + O2 -> 2SO3, so n(SO3) = 0.1 mol.",
          "1:1 mole ratio from the equation.",
          "M1",
        ],
        ["mass SO3 = 0.1 x 80 = 8 g.", "Convert moles to mass.", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Environmental chemistry                                              */
/* ------------------------------------------------------------------ */

const environmentalChemistry = makeConcept({
  slug: "environmental-chemistry",
  title: "Environmental chemistry",
  summary:
    "Explain the greenhouse effect, ozone depletion, acid rain, eutrophication and water/air pollution.",
  lesson: {
    objectives: [
      "Describe the greenhouse effect and name greenhouse gases",
      "Explain ozone depletion by CFCs",
      "Describe acid rain formation and effects",
      "Explain eutrophication and water pollution",
    ],
    explanation: [
      "Greenhouse gases (CO2, methane CH4, nitrous oxide N2O, water vapour) trap heat in the atmosphere — the natural greenhouse effect keeps Earth warm. Burning fossil fuels and deforestation increase CO2, enhancing the greenhouse effect and causing global warming.",
      "The ozone layer (O3) in the stratosphere absorbs harmful ultraviolet (UV) radiation. CFCs (chlorofluorocarbons, used in old fridges/aerosols) release chlorine radicals that catalytically destroy ozone: Cl + O3 -> ClO + O2; ClO + O -> Cl + O2 — one Cl atom destroys thousands of O3 molecules. The ozone hole increases UV exposure causing skin cancer and eye damage.",
      "Acid rain forms when SO2 and NOx from burning fossil fuels react with water to form sulphuric and nitric acids (pH < 5.6). It damages buildings (especially limestone/marble), acidifies lakes and soils, and harms aquatic life. Catalytic converters in cars reduce NOx emissions.",
      "Eutrophication: fertiliser nitrates and phosphates wash into lakes/rivers, causing algal blooms. The algae die and are decomposed by bacteria, which use up dissolved oxygen — fish and other aquatic organisms die. Water pollution also comes from sewage, industrial effluent and plastics.",
    ],
    keyFacts: [
      {
        title: "Greenhouse gases",
        statement: "CO2, CH4, N2O, water vapour — trap heat.",
      },
      {
        title: "Ozone depletion",
        statement: "CFCs release Cl radicals that destroy O3.",
      },
      {
        title: "Acid rain",
        statement: "SO2/NOx -> H2SO4/HNO3; pH below 5.6.",
      },
      {
        title: "Eutrophication",
        statement: "Nutrient enrichment -> algal bloom -> deoxygenation.",
      },
    ],
    workedExample: {
      problem: "Explain how CFCs deplete the ozone layer.",
      steps: [
        "UV breaks CFCs releasing chlorine radicals.",
        "Cl + O3 -> ClO + O2; ClO + O -> Cl + O2.",
        "Cl is regenerated — one atom destroys many O3 molecules.",
      ],
      answer:
        "Chlorine radicals catalytically destroy ozone in a chain reaction.",
    },
    commonMistakes: [
      "Thinking greenhouse effect is always bad — natural effect is beneficial",
      "Confusing ground-level ozone (smog) with stratospheric ozone (protective)",
      "Thinking acid rain is caused by CO2 alone — mainly SO2 and NOx",
      "Forgetting oxygen depletion is the killing step in eutrophication",
    ],
    realLifeLink:
      "The Montreal Protocol phased out CFCs; catalytic converters cut NOx; responsible fertiliser use reduces eutrophication of Lake Victoria.",
  },
  principles: [
    {
      kind: "principle",
      title: "Greenhouse effect",
      statement:
        "Greenhouse gases absorb and re-radiate heat, warming the atmosphere.",
    },
    {
      kind: "principle",
      title: "Ozone depletion",
      statement:
        "Chlorine radicals from CFCs catalytically destroy O3 molecules.",
    },
  ],
  questions: [
    q1(
      "kcchem3-b-env-01",
      "foundation",
      "Name two greenhouse gases.",
      text(["carbon dioxide and methane", "CO2 and CH4", "CO2, CH4, N2O"]),
      "Carbon dioxide (CO2) and methane (CH4) — also nitrous oxide (N2O) and water vapour.",
      ["Greenhouse gas examples."],
    ),
    q1(
      "kcchem3-b-env-02",
      "foundation",
      "What is the enhanced greenhouse effect?",
      text([
        "extra heat trapped because greenhouse gas concentrations have risen",
        "increased greenhouse warming from human activity",
      ]),
      "The enhanced greenhouse effect is additional warming caused by increased concentrations of greenhouse gases from human activities like burning fossil fuels.",
      ["Definition of enhanced effect."],
    ),
    q1(
      "kcchem3-b-env-03",
      "standard",
      "What is the role of the ozone layer?",
      text([
        "absorbs harmful ultraviolet radiation from the sun",
        "blocks UV rays",
      ]),
      "The ozone layer in the stratosphere absorbs harmful ultraviolet (UV) radiation, protecting living things.",
      ["Ozone layer function."],
    ),
    q1(
      "kcchem3-b-env-04",
      "standard",
      "What are CFCs and why are they harmful?",
      text([
        "chlorofluorocarbons release chlorine radicals that destroy ozone",
        "CFCs deplete ozone layer",
      ]),
      "CFCs (chlorofluorocarbons, e.g. Freons in old fridges/aerosols) release chlorine radicals that catalytically destroy ozone molecules, causing ozone depletion.",
      ["CFC harm."],
    ),
    q1(
      "kcchem3-b-env-05",
      "advanced",
      "Write the chain reactions by which chlorine destroys ozone.",
      text(["Cl + O3 -> ClO + O2 and ClO + O -> Cl + O2", "Cl radical cycle"]),
      "Cl + O3 -> ClO + O2; ClO + O -> Cl + O2 — chlorine is regenerated so one atom destroys many ozone molecules.",
      ["Ozone destruction chain."],
    ),
    q1(
      "kcchem3-b-env-06",
      "foundation",
      "What causes acid rain?",
      text([
        "SO2 and NOx from burning fossil fuels forming sulphuric and nitric acids",
        "sulphur dioxide and nitrogen oxides",
      ]),
      "Acid rain forms when SO2 and NOx (from burning fossil fuels) react with atmospheric water to form sulphuric and nitric acids, giving rain with pH below 5.6.",
      ["Acid rain causes."],
    ),
    q1(
      "kcchem3-b-env-07",
      "standard",
      "Give two effects of acid rain.",
      text([
        "damages limestone buildings; acidifies lakes and soils harming aquatic life",
        "corrodes buildings and harms fish",
      ]),
      "Any two: corrodes limestone/marble buildings, acidifies lakes and soils, kills aquatic life, damages forests and crops.",
      ["Acid rain effects."],
    ),
    q1(
      "kcchem3-b-env-08",
      "foundation",
      "Define eutrophication.",
      text([
        "enrichment of water with nutrients causing algal blooms and oxygen depletion",
        "nutrient pollution leading to algal growth",
      ]),
      "Eutrophication is the enrichment of water bodies with nutrients (nitrates, phosphates) leading to algal blooms, decomposition and depletion of dissolved oxygen.",
      ["Definition of eutrophication."],
    ),
    q1(
      "kcchem3-b-env-09",
      "standard",
      "Explain the sequence of events in eutrophication.",
      text([
        "fertiliser runoff -> algal bloom -> algae die -> bacteria decompose -> O2 depleted -> fish die",
        "nutrients -> bloom -> decay -> deoxygenation",
      ]),
      "Fertiliser nitrates/phosphates enter water -> algae bloom -> algae die -> bacteria decompose them using dissolved oxygen -> oxygen depleted -> fish and aquatic life die.",
      ["Eutrophication sequence."],
    ),
    q1(
      "kcchem3-b-env-10",
      "standard",
      "How do catalytic converters reduce air pollution?",
      text([
        "they convert NOx and CO to less harmful N2 and CO2",
        "reduce NOx and CO emissions",
      ]),
      "Catalytic converters in car exhausts catalyse the conversion of harmful NOx and CO into less harmful nitrogen and carbon dioxide.",
      ["Catalytic converter function."],
    ),
    q1(
      "kcchem3-b-env-11",
      "standard",
      "Distinguish between the natural greenhouse effect and global warming.",
      text([
        "natural effect keeps Earth warm; global warming is the extra warming from enhanced effect",
        "natural vs enhanced greenhouse effect",
      ]),
      "The natural greenhouse effect traps enough heat to keep Earth habitable; global warming is the additional warming caused by the enhanced effect from rising greenhouse gas concentrations.",
      ["Natural vs enhanced effect."],
    ),
    q1(
      "kcchem3-b-env-12",
      "foundation",
      "Which gas mainly causes acid rain along with SO2?",
      mcq(["CO2", "NOx (nitrogen oxides)", "O2", "H2"], 1),
      "NOx — nitrogen oxides form nitric acid.",
      ["Acid rain gases."],
    ),
    q1(
      "kcchem3-b-env-13",
      "standard",
      "Why is the 'ozone hole' dangerous?",
      text([
        "more UV reaches Earth's surface causing skin cancer and eye damage",
        "increased UV exposure is harmful",
      ]),
      "Depletion of ozone lets more harmful UV radiation reach the surface, increasing skin cancer, eye damage and harm to crops and marine life.",
      ["Ozone hole danger."],
    ),
    q1(
      "kcchem3-b-env-14",
      "advanced",
      "Explain why plastics are a water pollution problem.",
      text([
        "they are non-biodegradable, persist in water, entangle wildlife and break into microplastics",
        "non-biodegradable litter harms aquatic life",
      ]),
      "Plastics do not biodegrade, persist in water bodies, entangle and are ingested by aquatic animals, and break into microplastics that enter the food chain.",
      ["Plastic pollution."],
    ),
    q1(
      "kcchem3-b-env-15",
      "standard",
      "Name two ways humans contribute to the greenhouse effect.",
      text([
        "burning fossil fuels releasing CO2; deforestation reducing CO2 absorption",
        "fossil fuels and deforestation",
      ]),
      "Any two: burning fossil fuels (CO2), deforestation (less CO2 absorbed), livestock methane, industrial emissions, rice paddies (CH4).",
      ["Human contributions."],
    ),
    q1(
      "kcchem3-b-env-16",
      "advanced",
      "What is photochemical smog and what causes it?",
      text([
        "ground-level ozone and pollutants formed when NOx and VOCs react in sunlight",
        "smog from NOx + sunlight",
      ]),
      "Photochemical smog is a brown haze of ground-level ozone and other pollutants formed when NOx and volatile organic compounds react in sunlight — harmful to breathe, unlike the protective stratospheric ozone.",
      ["Smog definition."],
    ),
    q1(
      "kcchem3-b-env-17",
      "foundation",
      "Why do fish die when dissolved oxygen falls in a lake?",
      text([
        "fish and aquatic organisms need dissolved oxygen for respiration",
        "O2 needed for respiration",
      ]),
      "Fish and other aquatic organisms respire using dissolved oxygen; when oxygen is depleted they suffocate and die.",
      ["Oxygen requirement."],
    ),
    q1(
      "kcchem3-b-env-18",
      "foundation",
      "Which international agreement phased out CFCs?",
      mcq(
        [
          "Kyoto only",
          "Montreal Protocol",
          "Paris Agreement only",
          "Rio Summit only",
        ],
        1,
      ),
      "The Montreal Protocol (1987) phased out CFC production.",
      ["Montreal Protocol."],
    ),
    q1(
      "kcchem3-b-env-19",
      "standard",
      "Give two ways to reduce eutrophication.",
      text([
        "use fertilisers responsibly; treat sewage before discharge",
        "limit fertiliser runoff and treat waste",
      ]),
      "Any two: use fertilisers sparingly/responsibly, treat sewage before discharge, buffer strips along rivers, phosphate-free detergents.",
      ["Eutrophication prevention."],
    ),
    q1(
      "kcchem3-b-env-20",
      "advanced",
      "Explain why ground-level ozone is harmful while stratospheric ozone is beneficial.",
      text([
        "ground ozone is a pollutant causing smog/respiratory problems; stratospheric ozone absorbs UV",
        "different locations — smog vs UV shield",
      ]),
      "Stratospheric ozone absorbs harmful UV radiation (beneficial); ground-level ozone is a component of photochemical smog that irritates lungs and damages crops — same molecule, different effects by location.",
      ["Ozone location comparison."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Analytical chemistry                                                 */
/* ------------------------------------------------------------------ */

const analyticalChemistry = makeConcept({
  slug: "analytical-chemistry",
  title: "Analytical chemistry",
  summary:
    "Carry out titration calculations, use chromatography, interpret simple spectra and perform qualitative ion tests.",
  lesson: {
    objectives: [
      "Solve titration calculations including non-1:1 reactions",
      "Describe paper, thin-layer and gas chromatography",
      "Use flame tests and precipitate tests to identify ions",
      "Interpret simple mass spectrometry and IR data",
    ],
    explanation: [
      "Titration calculations use n = c x V (V in dm3) and the mole ratio from the balanced equation. For H2SO4 + 2NaOH -> Na2SO4 + 2H2O the ratio is 1:2; for 2HCl + CaCO3 -> CaCl2 + H2O + CO2 it is 2:1. Always convert cm3 to dm3 and check the stoichiometric ratio.",
      "Chromatography separates mixture components by their different partition between a stationary and mobile phase. Paper and thin-layer chromatography separate by adsorption/partition; gas chromatography separates volatile compounds. The Rf value = distance moved by spot / distance moved by solvent front (0-1). Pure compounds give a single spot; Rf identifies them against standards.",
      "Qualitative analysis identifies ions: flame tests give characteristic colours — Li+ crimson, Na+ golden yellow, K+ lilac, Ca2+ brick-red/orange-red, Cu2+ blue-green. Precipitate tests: add NaOH for Fe3+ (reddish-brown), Fe2+ (green then rust), Cu2+ (blue); add BaCl2 for SO4^2- (white); add AgNO3 for Cl- (white, insoluble in dilute HNO3).",
      "Spectroscopy: mass spectrometry gives the molecular ion peak at m/z = relative molecular mass, plus fragment peaks. Infrared (IR) spectroscopy identifies functional groups by absorption frequencies — O-H (broad, alcohols/acid), C=O (sharp, carbonyl). These techniques identify unknown compounds.",
    ],
    keyFacts: [
      {
        title: "Titration",
        statement: "n = cV; use mole ratio; convert cm3 to dm3.",
      },
      {
        title: "Chromatography",
        statement:
          "Separation by partition; Rf = spot distance / solvent distance.",
      },
      {
        title: "Flame tests",
        statement:
          "Li crimson, Na golden yellow, K lilac, Ca brick-red, Cu blue-green.",
      },
      {
        title: "Mass spec",
        statement: "Molecular ion peak at m/z = Mr.",
      },
    ],
    workedExample: {
      problem:
        "A spot travels 4.2 cm and the solvent front 7.0 cm. Calculate the Rf value.",
      steps: [
        "Rf = distance of spot / distance of solvent front = 4.2 / 7.0 = 0.6.",
      ],
      answer: "Rf = 0.6.",
    },
    commonMistakes: [
      "Forgetting to convert cm3 to dm3 in titration",
      "Ignoring the mole ratio — not all reactions are 1:1",
      "Reversing Rf (should be spot/solvent, not solvent/spot)",
      "Confusing flame colours — Na+ golden yellow is the classic test",
    ],
    realLifeLink:
      "Wine acidity is measured by titration; chromatography detects drugs and pollutants; flame tests identify metals in fireworks.",
  },
  principles: [
    {
      kind: "formula",
      title: "Titration calculation",
      statement: "n = c x V; apply the balanced equation's mole ratio.",
    },
    {
      kind: "formula",
      title: "Rf value",
      statement:
        "Rf = distance moved by spot / distance moved by solvent front.",
    },
    {
      kind: "convention",
      title: "Flame test colours",
      statement:
        "Li+ crimson, Na+ golden yellow, K+ lilac, Ca2+ brick-red, Cu2+ blue-green.",
    },
  ],
  questions: [
    q1(
      "kcchem3-b-ana-01",
      "foundation",
      "What is chromatography used for?",
      text([
        "separating components of a mixture and identifying them",
        "separation and identification of mixture components",
      ]),
      "Chromatography separates the components of a mixture and helps identify them.",
      ["Purpose of chromatography."],
    ),
    q1(
      "kcchem3-b-ana-02",
      "foundation",
      "What is the Rf value in chromatography?",
      text([
        "distance moved by spot / distance moved by solvent front",
        "spot distance divided by solvent distance",
      ]),
      "Rf = distance moved by the spot / distance moved by the solvent front; it is always between 0 and 1.",
      ["Rf definition."],
    ),
    q1(
      "kcchem3-b-ana-03",
      "standard",
      "A spot travels 3.5 cm and the solvent front travels 7.0 cm. Calculate Rf.",
      num(0.5),
      "Rf = 3.5 / 7.0 = 0.5.",
      ["Divide spot distance by solvent distance."],
    ),
    q1(
      "kcchem3-b-ana-04",
      "foundation",
      "What colour does sodium give in a flame test?",
      mcq(["Crimson", "Golden yellow", "Lilac", "Brick-red"], 1),
      "Golden yellow — the classic sodium flame test.",
      ["Na+ flame colour."],
    ),
    q1(
      "kcchem3-b-ana-05",
      "standard",
      "Match these flame colours to ions: crimson, lilac, brick-red, blue-green.",
      text([
        "Li+, K+, Ca2+, Cu2+",
        "crimson Li, lilac K, brick-red Ca, blue-green Cu",
      ]),
      "Crimson = Li+, lilac = K+, brick-red/orange-red = Ca2+, blue-green = Cu2+.",
      ["Flame colour-ion pairs."],
    ),
    q1(
      "kcchem3-b-ana-06",
      "foundation",
      "What reagent tests for chloride ions and what is the result?",
      text([
        "silver nitrate AgNO3 gives a white precipitate of AgCl insoluble in dilute HNO3",
        "AgNO3 -> white AgCl precipitate",
      ]),
      "Silver nitrate gives a white precipitate of AgCl, insoluble in dilute nitric acid — the test for Cl-.",
      ["Chloride confirmatory test."],
    ),
    q1(
      "kcchem3-b-ana-07",
      "foundation",
      "What reagent tests for sulphate ions and what is observed?",
      text([
        "barium chloride BaCl2 gives a white precipitate of BaSO4",
        "BaCl2 -> white BaSO4",
      ]),
      "Barium chloride gives a white precipitate of BaSO4 — the test for SO4^2-.",
      ["Sulphate test."],
    ),
    q1(
      "kcchem3-b-ana-08",
      "advanced",
      "In mass spectrometry, what does the molecular ion peak tell you?",
      text([
        "its m/z value equals the relative molecular mass of the compound",
        "molecular ion peak = Mr",
      ]),
      "The molecular ion peak occurs at m/z equal to the relative molecular mass of the compound — it is the heaviest peak from the intact molecule.",
      ["Mass spec molecular ion."],
    ),
    q1(
      "kcchem3-b-ana-09",
      "advanced",
      "What does a broad O-H absorption band in an IR spectrum indicate?",
      text([
        "presence of an alcohol or carboxylic acid O-H group",
        "O-H group present",
      ]),
      "A broad O-H absorption band indicates the presence of an O-H group, as in alcohols or carboxylic acids.",
      ["IR O-H band."],
    ),
    q1(
      "kcchem3-b-ana-10",
      "standard",
      "Compare paper chromatography and gas chromatography.",
      text([
        "paper separates by partition/adsorption on paper; gas separates volatile compounds by a carrier gas",
        "paper vs gas chromatography",
      ]),
      "Paper/TLC chromatography separates components by partition between stationary (paper) and mobile (solvent) phases; gas chromatography separates volatile compounds carried by an inert gas through a column.",
      ["Chromatography comparison."],
    ),
    q1(
      "kcchem3-b-ana-11",
      "advanced",
      "25.0 cm3 of 0.1 mol/dm3 H2SO4 is titrated with NaOH. Calculate the moles of NaOH needed (H2SO4 + 2NaOH -> Na2SO4 + 2H2O).",
      num(0.005, "mol"),
      "n(H2SO4) = 0.025 x 0.1 = 0.0025 mol; ratio 1:2, so n(NaOH) = 0.005 mol.",
      ["Moles acid then apply 1:2 ratio."],
    ),
    q1(
      "kcchem3-b-ana-12",
      "foundation",
      "What is a chromatogram?",
      text([
        "the record/trace showing separated spots or peaks from chromatography",
        "output of chromatography separation",
      ]),
      "A chromatogram is the record produced by chromatography showing the separated components as spots (paper/TLC) or peaks (gas).",
      ["Chromatogram definition."],
    ),
    q1(
      "kcchem3-b-ana-13",
      "foundation",
      "Adding NaOH to a solution of Cu2+ gives a precipitate that is...",
      mcq(["White", "Blue", "Green", "Red-brown"], 1),
      "Blue — copper(II) hydroxide Cu(OH)2 is blue.",
      ["Cu2+ + NaOH test."],
    ),
    q1(
      "kcchem3-b-ana-14",
      "standard",
      "A mass spectrum shows a molecular ion peak at m/z = 46. What is the likely Mr of the compound?",
      num(46),
      "Mr = 46 — the molecular ion peak gives the relative molecular mass.",
      ["m/z of molecular ion = Mr."],
    ),
    q1(
      "kcchem3-b-ana-15",
      "foundation",
      "What is a confirmatory test for Fe3+ ions?",
      text([
        "NaOH gives a reddish-brown precipitate of Fe(OH)3",
        "reddish-brown precipitate with NaOH",
      ]),
      "Adding NaOH gives a reddish-brown precipitate of Fe(OH)3 — confirming Fe3+.",
      ["Fe3+ test."],
    ),
    q1(
      "kcchem3-b-ana-16",
      "standard",
      "Why is dilute HNO3 added before AgNO3 in the chloride test?",
      text([
        "to remove interfering carbonate ions that would also give a precipitate",
        "eliminates CO3^2- interference",
      ]),
      "Dilute HNO3 dissolves interfering carbonates (which would also precipitate with Ag+) and acidifies so only AgCl forms — ensuring a valid chloride test.",
      ["Reason for HNO3."],
    ),
    q1(
      "kcchem3-b-ana-17",
      "foundation",
      "Paper chromatography separates substances based on their...",
      mcq(
        [
          "Different densities only",
          "Different solubility/partition between phases",
          "Different colours only",
          "Different masses",
        ],
        1,
      ),
      "Different partition between the stationary (paper) and mobile (solvent) phases.",
      ["Chromatography principle."],
    ),
    q1(
      "kcchem3-b-ana-18",
      "advanced",
      "Two spots on a chromatogram have Rf values 0.3 and 0.7. What does this tell you?",
      text([
        "the 0.7 spot is less soluble in the stationary phase / moved further — they are different compounds",
        "different compounds — different partition",
      ]),
      "The different Rf values show the two spots are different compounds with different partition behaviour; the higher Rf moved further because it partitions more into the mobile phase.",
      ["Rf interpretation."],
    ),
    q1(
      "kcchem3-b-ana-19",
      "foundation",
      "What is the end point in a titration?",
      text([
        "the point where the indicator changes colour — moles acid = moles base",
        "indicator colour change point",
      ]),
      "The end point is where the indicator changes colour, indicating the reactants have reacted in the correct mole ratio (equivalence point approximately).",
      ["End point definition."],
    ),
    q1(
      "kcchem3-b-ana-20",
      "advanced",
      "A compound shows a sharp IR absorption at about 1700 cm-1. What functional group does this suggest?",
      text(["carbonyl C=O", "C=O group present"]),
      "A sharp absorption around 1700 cm-1 indicates a carbonyl (C=O) group, as in aldehydes, ketones, carboxylic acids or esters.",
      ["IR carbonyl band."],
    ),
    q1(
      "kcchem3-b-ana-21",
      "standard",
      "Why is the flame test for potassium viewed through blue cobalt glass?",
      text([
        "to filter out the yellow sodium flame colour that masks the lilac",
        "removes sodium yellow interference",
      ]),
      "Blue cobalt glass filters out the intense yellow colour of any sodium impurity, allowing the lilac potassium flame to be seen clearly.",
      ["Cobalt glass purpose."],
    ),
    bq({
      key: "kcchem3-b-ana-22",
      difficulty: "advanced",
      prompt:
        "20.0 cm3 of 0.15 mol/dm3 NaOH is titrated with 0.10 mol/dm3 H2SO4 (H2SO4 + 2NaOH -> Na2SO4 + 2H2O). Calculate the volume of H2SO4 needed for complete neutralisation.",
      answer: num(15, "cm3"),
      finalAnswer: "15 cm3 of H2SO4.",
      steps: [
        [
          "n(NaOH) = 0.020 x 0.15 = 0.0030 mol.",
          "Convert volume to dm3 and find moles.",
          "M1",
        ],
        [
          "Ratio 2 NaOH : 1 H2SO4, so n(H2SO4) = 0.0015 mol.",
          "Apply the mole ratio.",
          "M1",
        ],
        [
          "V(H2SO4) = 0.0015 / 0.10 = 0.015 dm3 = 15 cm3.",
          "Volume = moles / concentration.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Nitrogen and phosphorus cycles                                       */
/* ------------------------------------------------------------------ */

const nutrientCycles = makeConcept({
  slug: "nitrogen-and-phosphorus-cycles",
  title: "Nitrogen and phosphorus cycles",
  summary:
    "Describe nitrogen fixation, nitrification and denitrification, and the phosphorus cycle in ecosystems.",
  lesson: {
    objectives: [
      "Describe the main processes of the nitrogen cycle",
      "Explain the role of bacteria and lightning in nitrogen fixation",
      "Describe how plants and animals obtain nitrogen",
      "Describe the phosphorus cycle and its difference from nitrogen",
    ],
    explanation: [
      "Nitrogen fixation converts atmospheric N2 into usable compounds: by lightning (N2 + O2 -> NOx -> nitrates), by Rhizobium bacteria in legume root nodules (N2 -> ammonia/ammonium), and industrially by the Haber process. Ammonification: decay of proteins releases ammonia/ammonium ions.",
      "Nitrification: Nitrosomonas bacteria oxidise NH4+ to NO2-, then Nitrobacter oxidise NO2- to NO3-. Plants absorb NO3- and NH4+ to make proteins. Animals get nitrogen by eating plants/other animals. Denitrification: Pseudomonas bacteria convert NO3- back to N2 gas, completing the cycle.",
      "The phosphorus cycle has no gaseous phase — phosphorus cycles through rocks, soil, water and organisms. Rock phosphate weathers to soluble phosphates absorbed by plants; animals get it by eating plants; decay returns it to soil; some is lost to sediments. Phosphorus is essential for DNA, ATP and bones. Excess phosphate fertiliser causes eutrophication.",
    ],
    keyFacts: [
      {
        title: "Nitrogen fixation",
        statement: "N2 -> NH3/NH4+ by lightning, Rhizobium or Haber.",
      },
      {
        title: "Nitrification",
        statement: "NH4+ -> NO2- -> NO3- by Nitrosomonas and Nitrobacter.",
      },
      {
        title: "Denitrification",
        statement: "NO3- -> N2 by Pseudomonas bacteria.",
      },
      {
        title: "Phosphorus cycle",
        statement:
          "No gas phase; rocks -> soil -> plants -> animals -> sediments.",
      },
    ],
    workedExample: {
      problem: "How do leguminous plants such as beans obtain nitrogen?",
      steps: [
        "Rhizobium bacteria live in root nodules.",
        "They fix atmospheric N2 into ammonia/ammonium.",
        "The plant uses it to make proteins.",
      ],
      answer:
        "Rhizobium bacteria in root nodules fix N2 into usable nitrogen compounds.",
    },
    commonMistakes: [
      "Thinking plants can use N2 gas directly — they need fixed nitrogen",
      "Confusing nitrification (oxidation) with nitrogen fixation",
      "Thinking phosphorus has a gaseous phase like nitrogen",
      "Forgetting denitrification returns N2 to the atmosphere",
    ],
    realLifeLink:
      "Legume crops (beans, peas) naturally fertilise soil; farmers add NPK fertilisers; phosphate rock is mined for fertiliser.",
  },
  principles: [
    {
      kind: "principle",
      title: "Nitrogen cycle",
      statement:
        "N2 is fixed to ammonia/nitrates, absorbed by plants, passed to animals, and returned by decay and denitrification.",
    },
    {
      kind: "principle",
      title: "Phosphorus cycle",
      statement:
        "Phosphorus cycles through rocks, soil, water and organisms with no gaseous phase.",
    },
  ],
  questions: [
    q1(
      "kcchem3-b-nut-01",
      "foundation",
      "What is nitrogen fixation?",
      text([
        "conversion of atmospheric N2 into usable nitrogen compounds like ammonia",
        "N2 -> ammonia/nitrates",
      ]),
      "Nitrogen fixation is the conversion of atmospheric nitrogen gas (N2) into usable compounds such as ammonia or nitrates.",
      ["Definition of nitrogen fixation."],
    ),
    q1(
      "kcchem3-b-nut-02",
      "foundation",
      "Name two ways nitrogen is fixed naturally.",
      text([
        "lightning and Rhizobium bacteria",
        "lightning; bacteria in legume roots",
      ]),
      "Any two: lightning, Rhizobium bacteria in legume root nodules, some free-living soil bacteria.",
      ["Natural fixation agents."],
    ),
    q1(
      "kcchem3-b-nut-03",
      "standard",
      "What is nitrification?",
      text([
        "bacterial oxidation of ammonium to nitrite then nitrate",
        "NH4+ -> NO2- -> NO3-",
      ]),
      "Nitrification is the bacterial oxidation of ammonium ions (NH4+) to nitrite (NO2-) by Nitrosomonas, then to nitrate (NO3-) by Nitrobacter.",
      ["Nitrification definition."],
    ),
    q1(
      "kcchem3-b-nut-04",
      "standard",
      "What is denitrification?",
      text([
        "bacterial conversion of nitrate back to nitrogen gas",
        "NO3- -> N2 by bacteria",
      ]),
      "Denitrification is the bacterial conversion of nitrate/nitrite back to nitrogen gas (N2), returning nitrogen to the atmosphere.",
      ["Denitrification definition."],
    ),
    q1(
      "kcchem3-b-nut-05",
      "standard",
      "Why do leguminous plants such as beans improve soil fertility?",
      text([
        "Rhizobium bacteria in their root nodules fix N2 into usable nitrogen",
        "they host nitrogen-fixing bacteria",
      ]),
      "Rhizobium bacteria in their root nodules fix atmospheric N2 into ammonia/nitrates that enrich the soil for other plants.",
      ["Legume nitrogen fixation."],
    ),
    q1(
      "kcchem3-b-nut-06",
      "standard",
      "How do plants obtain nitrogen?",
      text([
        "as nitrate NO3- or ammonium NH4+ ions absorbed from soil",
        "absorb NO3-/NH4+ from soil",
      ]),
      "Plants absorb nitrate (NO3-) and ammonium (NH4+) ions from the soil to synthesise proteins — they cannot use N2 gas directly.",
      ["Plant nitrogen uptake."],
    ),
    q1(
      "kcchem3-b-nut-07",
      "foundation",
      "Which form of nitrogen do plants absorb?",
      mcq(["N2 gas", "NO3- nitrate", "N2O only", "NO only"], 1),
      "NO3- (nitrate) and NH4+ (ammonium) ions.",
      ["Plant-available nitrogen."],
    ),
    q1(
      "kcchem3-b-nut-08",
      "advanced",
      "Describe ammonification in the nitrogen cycle.",
      text([
        "decomposition of proteins/urea by bacteria releases ammonia/ammonium ions",
        "decay releases NH3/NH4+",
      ]),
      "Ammonification is the decomposition of organic nitrogen (proteins, urea) by bacteria, releasing ammonia and ammonium ions back into the soil.",
      ["Ammonification."],
    ),
    q1(
      "kcchem3-b-nut-09",
      "standard",
      "How does the Haber process relate to the nitrogen cycle?",
      text([
        "it fixes N2 industrially into ammonia — artificial nitrogen fixation for fertilisers",
        "industrial nitrogen fixation",
      ]),
      "The Haber process fixes atmospheric N2 into ammonia industrially — an artificial nitrogen fixation used to make fertilisers, supplementing the natural cycle.",
      ["Haber as artificial fixation."],
    ),
    q1(
      "kcchem3-b-nut-10",
      "standard",
      "How does phosphorus differ from nitrogen in its cycle?",
      text([
        "phosphorus has no gaseous phase — it cycles through rocks, soil, water and organisms",
        "P cycle has no gas phase",
      ]),
      "Phosphorus has no gaseous atmospheric phase; it cycles through rocks, soil, water and living organisms, with losses to sediments.",
      ["P vs N cycle difference."],
    ),
    q1(
      "kcchem3-b-nut-11",
      "advanced",
      "Describe the phosphorus cycle.",
      text([
        "rock phosphate weathers to soluble phosphates -> plants -> animals -> decay returns to soil; some lost to sediments",
        "rocks -> soil -> plants -> animals -> sediments",
      ]),
      "Rock phosphate weathers to soluble phosphates absorbed by plants; animals obtain it by eating plants; decay returns it to soil/water; some is lost to sediments — no gaseous phase.",
      ["Phosphorus cycle description."],
    ),
    q1(
      "kcchem3-b-nut-12",
      "foundation",
      "Which element is essential for DNA, ATP and bones?",
      mcq(["Nitrogen only", "Phosphorus", "Sulphur only", "Chlorine"], 1),
      "Phosphorus — needed for DNA, ATP and bones/teeth.",
      ["Phosphorus functions."],
    ),
    q1(
      "kcchem3-b-nut-13",
      "standard",
      "Why are nitrates and phosphates called plant nutrients?",
      text([
        "plants need them to synthesise proteins and grow — they are fertilisers",
        "essential for plant growth",
      ]),
      "Nitrates and phosphates supply nitrogen and phosphorus that plants need to synthesise proteins and grow — hence fertilisers like NPK.",
      ["Nutrient role."],
    ),
    q1(
      "kcchem3-b-nut-14",
      "advanced",
      "Explain how excessive use of fertilisers can disrupt an ecosystem.",
      text([
        "nitrates/phosphates wash into water causing eutrophication — algal blooms deplete oxygen",
        "fertiliser runoff -> eutrophication",
      ]),
      "Excess fertiliser nitrates and phosphates wash into rivers and lakes causing eutrophication: algal blooms, decomposition and oxygen depletion kill aquatic life.",
      ["Fertiliser pollution link."],
    ),
    q1(
      "kcchem3-b-nut-15",
      "foundation",
      "Which bacteria are involved in nitrification?",
      text([
        "Nitrosomonas (NH4+ -> NO2-) and Nitrobacter (NO2- -> NO3-)",
        "Nitrosomonas and Nitrobacter",
      ]),
      "Nitrosomonas oxidises ammonium to nitrite; Nitrobacter oxidises nitrite to nitrate.",
      ["Nitrifying bacteria."],
    ),
    q1(
      "kcchem3-b-nut-16",
      "foundation",
      "What do leguminous plants have in their root nodules?",
      mcq(
        ["Fungi only", "Rhizobium bacteria", "Nitrobacter", "Pseudomonas"],
        1,
      ),
      "Rhizobium bacteria — they fix nitrogen.",
      ["Root nodule bacteria."],
    ),
    q1(
      "kcchem3-b-nut-17",
      "standard",
      "Why is the phosphorus cycle described as a sedimentary cycle?",
      text([
        "phosphorus cycles through rocks and sediments rather than through the atmosphere as a gas",
        "cycles through rocks/sediments",
      ]),
      "Phosphorus cycles through rocks, soil and sediments — its main reservoir is the Earth's crust, so it is a sedimentary cycle unlike the gaseous nitrogen cycle.",
      ["Sedimentary cycle definition."],
    ),
    q1(
      "kcchem3-b-nut-18",
      "standard",
      "How do animals obtain nitrogen?",
      text([
        "by eating plants or other animals and digesting proteins",
        "from food/proteins",
      ]),
      "Animals obtain nitrogen by consuming plants or other animals and breaking down proteins during digestion.",
      ["Animal nitrogen source."],
    ),
    q1(
      "kcchem3-b-nut-19",
      "advanced",
      "Explain why denitrification is important in the nitrogen cycle.",
      text([
        "it returns N2 gas to the atmosphere, completing the cycle and preventing nitrate accumulation",
        "returns N2 to atmosphere",
      ]),
      "Denitrification returns nitrogen gas to the atmosphere, completing the cycle; without it, nitrogen would accumulate as nitrates in soil and water.",
      ["Denitrification importance."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Deeper stoichiometry                                                 */
/* ------------------------------------------------------------------ */

const stoichiometryDeep = makeConcept({
  slug: "stoichiometry-deeper",
  title: "Stoichiometry deeper",
  summary:
    "Solve advanced mole problems including gas volumes, percentage yield and purity, and limiting reagent calculations.",
  lesson: {
    objectives: [
      "Calculate gas volumes from moles at r.t.p. and s.t.p.",
      "Solve multi-step limiting reagent problems",
      "Calculate percentage yield and percentage purity",
      "Determine empirical formula from combustion analysis data",
    ],
    explanation: [
      "Gas stoichiometry uses the mole volume: at room temperature and pressure (r.t.p.) 1 mole of gas occupies 24 dm3; at standard temperature and pressure (s.t.p., 0 C, 1 atm) it occupies 22.4 dm3. Convert mass -> moles -> gas volume using the balanced equation's ratio.",
      "In limiting reagent problems, calculate moles of each reactant and compare with the equation's ratio. The reactant that runs out first limits the product. For percentage yield = (actual/theoretical) x 100; percentage purity = (pure mass/sample mass) x 100.",
      "Empirical formula from percentage composition: divide each percentage by the Ar of the element, then divide all by the smallest to get the simplest ratio. If the result is not whole numbers, multiply by 2, 3 etc. Molecular formula = empirical formula x n, where n = Mr / empirical mass.",
    ],
    keyFacts: [
      {
        title: "Mole volume",
        statement: "24 dm3 at r.t.p.; 22.4 dm3 at s.t.p.",
      },
      {
        title: "Percentage yield",
        statement: "(actual yield / theoretical yield) x 100.",
      },
      {
        title: "Percentage purity",
        statement: "(pure mass / sample mass) x 100.",
      },
      {
        title: "Empirical formula",
        statement: "% / Ar -> simplest whole-number ratio.",
      },
    ],
    workedExample: {
      problem:
        "Calculate the volume of CO2 at r.t.p. produced by heating 10 g CaCO3 (Mr = 100).",
      steps: [
        "n(CaCO3) = 10/100 = 0.1 mol; CaCO3 -> CaO + CO2, so n(CO2) = 0.1 mol.",
        "Volume at r.t.p. = 0.1 x 24 = 2.4 dm3.",
      ],
      answer: "2.4 dm3 of CO2.",
    },
    commonMistakes: [
      "Using r.t.p. volume when the question says s.t.p.",
      "Forgetting cm3 to dm3 conversion",
      "Assuming the first reactant listed is limiting",
      "Giving a decimal empirical formula instead of whole numbers",
    ],
    realLifeLink:
      "Gas volumes are used to size industrial reactors; percentage yield measures process efficiency in factories.",
  },
  principles: [
    {
      kind: "formula",
      title: "Gas mole volume",
      statement: "1 mole gas = 24 dm3 at r.t.p., 22.4 dm3 at s.t.p.",
    },
    {
      kind: "formula",
      title: "Percentage yield",
      statement: "% yield = (actual / theoretical) x 100.",
    },
    {
      kind: "formula",
      title: "Empirical formula",
      statement: "Divide % composition by Ar; simplest whole-number ratio.",
    },
  ],
  questions: [
    q1(
      "kcchem3-b-stoich-01",
      "foundation",
      "What volume does 1 mole of gas occupy at r.t.p.?",
      num(24, "dm3"),
      "24 dm3 at room temperature and pressure.",
      ["Mole volume at r.t.p."],
    ),
    q1(
      "kcchem3-b-stoich-02",
      "foundation",
      "What volume does 1 mole of gas occupy at s.t.p.?",
      num(22.4, "dm3"),
      "22.4 dm3 at standard temperature and pressure (0 C, 1 atm).",
      ["Mole volume at s.t.p."],
    ),
    q1(
      "kcchem3-b-stoich-03",
      "standard",
      "Calculate the volume of 0.5 mol of gas at r.t.p.",
      num(12, "dm3"),
      "0.5 x 24 = 12 dm3.",
      ["Moles x 24 dm3."],
    ),
    q1(
      "kcchem3-b-stoich-04",
      "standard",
      "CaCO3 -> CaO + CO2. Calculate the volume of CO2 at r.t.p. from 20 g CaCO3 (Mr = 100).",
      num(4.8, "dm3"),
      "n(CaCO3) = 20/100 = 0.2 mol; n(CO2) = 0.2 mol; V = 0.2 x 24 = 4.8 dm3.",
      ["Mass to moles to gas volume."],
    ),
    q1(
      "kcchem3-b-stoich-05",
      "advanced",
      "2H2 + O2 -> 2H2O. If 4 g H2 reacts completely with excess O2, what volume of water vapour forms at r.t.p.? (Mr H2O = 18)",
      num(48, "dm3"),
      "n(H2) = 4/2 = 2 mol; ratio 2H2:2H2O = 1:1, so n(H2O) = 2 mol; V = 2 x 24 = 48 dm3.",
      ["Moles H2 -> moles H2O -> volume."],
    ),
    q1(
      "kcchem3-b-stoich-06",
      "standard",
      "A reaction has theoretical yield 50 g but only 40 g is obtained. Calculate percentage yield.",
      num(80, "%"),
      "% yield = (40/50) x 100 = 80%.",
      ["Actual/theoretical x 100."],
    ),
    q1(
      "kcchem3-b-stoich-07",
      "standard",
      "A 10 g sample of copper ore contains 8 g pure copper. Calculate percentage purity.",
      num(80, "%"),
      "% purity = (8/10) x 100 = 80%.",
      ["Pure mass/sample mass x 100."],
    ),
    q1(
      "kcchem3-b-stoich-08",
      "standard",
      "N2 + 3H2 -> 2NH3. If 28 g N2 reacts with 9 g H2, which is the limiting reagent? (Ar N=14, H=1)",
      text(["H2", "hydrogen", "H2 is limiting"]),
      "n(N2) = 28/28 = 1 mol; n(H2) = 9/2 = 4.5 mol. Ratio needs 3 mol H2 per 1 mol N2; 4.5 available but only 3 needed — N2 is limiting.",
      ["Compare mole ratio to equation."],
    ),
    q1(
      "kcchem3-b-stoich-09",
      "advanced",
      "Using the previous reaction (28 g N2, 9 g H2), calculate the mass of NH3 formed. (Mr NH3 = 17)",
      num(34, "g"),
      "N2 limits: 1 mol N2 -> 2 mol NH3 = 34 g.",
      ["N2 limiting -> 2 mol NH3 -> 34 g."],
    ),
    q1(
      "kcchem3-b-stoich-10",
      "advanced",
      "A hydrocarbon is 75% carbon and 25% hydrogen by mass. Determine its empirical formula (C=12, H=1).",
      text(["CH4", "methane CH4"]),
      "C: 75/12 = 6.25; H: 25/1 = 25; divide by 6.25: C=1, H=4 -> CH4.",
      ["Percentage to moles to ratio."],
    ),
    q1(
      "kcchem3-b-stoich-11",
      "foundation",
      "The limiting reagent is...",
      mcq(
        [
          "The one in excess",
          "The one that runs out first",
          "The cheapest one",
          "The first listed",
        ],
        1,
      ),
      "The reactant that is completely used up first, limiting product formation.",
      ["Limiting reagent definition."],
    ),
    q1(
      "kcchem3-b-stoich-12",
      "standard",
      "Calculate the number of moles in 8 g of methane CH4 (Mr = 16).",
      num(0.5, "mol"),
      "n = 8/16 = 0.5 mol.",
      ["Mass / molar mass."],
    ),
    q1(
      "kcchem3-b-stoich-13",
      "advanced",
      "A compound has empirical formula CH2O and Mr = 180. Find its molecular formula.",
      text(["C6H12O6", "glucose C6H12O6"]),
      "Empirical mass = 30; multiplier = 180/30 = 6; molecular formula = C6H12O6.",
      ["Empirical x n = molecular."],
    ),
    q1(
      "kcchem3-b-stoich-14",
      "standard",
      "What volume of CO2 at s.t.p. is produced by 0.25 mol of CaCO3 decomposing?",
      num(5.6, "dm3"),
      "CaCO3 -> CaO + CO2, so n(CO2) = 0.25 mol; V at s.t.p. = 0.25 x 22.4 = 5.6 dm3.",
      ["Moles to s.t.p. volume."],
    ),
    q1(
      "kcchem3-b-stoich-15",
      "advanced",
      "Mg + 2HCl -> MgCl2 + H2. If 2.4 g Mg (Ar = 24) reacts with excess HCl, what volume of H2 forms at r.t.p.?",
      num(2.4, "dm3"),
      "n(Mg) = 2.4/24 = 0.1 mol; ratio 1:1 gives n(H2) = 0.1 mol; V = 0.1 x 24 = 2.4 dm3.",
      ["Mg to H2 to volume."],
    ),
    q1(
      "kcchem3-b-stoich-16",
      "standard",
      "What is the theoretical yield?",
      text([
        "the maximum mass of product possible from the reactants",
        "maximum product from limiting reagent",
      ]),
      "The theoretical yield is the maximum mass of product that could form, calculated from the limiting reagent.",
      ["Theoretical yield definition."],
    ),
    q1(
      "kcchem3-b-stoich-17",
      "standard",
      "A gas occupies 6 dm3 at r.t.p. How many moles is this?",
      num(0.25, "mol"),
      "n = V/24 = 6/24 = 0.25 mol.",
      ["Volume / 24 dm3."],
    ),
    q1(
      "kcchem3-b-stoich-18",
      "standard",
      "Why might actual yield be less than theoretical yield?",
      text([
        "reversible reaction; product loss; incomplete reaction; side reactions",
        "losses and side reactions",
      ]),
      "Actual yield is less because reactions may be reversible/incomplete, product may be lost during handling, or side reactions occur.",
      ["Yield loss reasons."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strands                                                              */
/* ------------------------------------------------------------------ */

const organicDeepStrand: StrandSeed = {
  slug: "organic-chemistry-deep",
  title: "Organic Chemistry Deep",
  subStrands: [
    {
      slug: "carboxylic-acids-and-esters",
      title: "Carboxylic acids and esters",
      description:
        "Carboxyl group, reactions of carboxylic acids, esterification and saponification.",
      concepts: [carboxylicAcidsEsters],
    },
    {
      slug: "polymers-detergents-and-food",
      title: "Polymers, detergents and food",
      description:
        "Polymerisation types, soap vs detergent, nutrients and food additives.",
      concepts: [polymersDetergentsFood],
    },
  ],
};

const industrialStrand: StrandSeed = {
  slug: "industrial-chemistry",
  title: "Industrial Chemistry",
  subStrands: [
    {
      slug: "industrial-processes",
      title: "Industrial processes",
      description:
        "Contact, Haber and Ostwald processes; cement, lime and Solvay process.",
      concepts: [industrialChemistry],
    },
  ],
};

const environmentalStrand: StrandSeed = {
  slug: "environmental-chemistry",
  title: "Environmental Chemistry",
  subStrands: [
    {
      slug: "pollution-and-atmosphere",
      title: "Pollution and atmosphere",
      description:
        "Greenhouse effect, ozone depletion, acid rain, smog and eutrophication.",
      concepts: [environmentalChemistry],
    },
  ],
};

const analyticalStrand: StrandSeed = {
  slug: "analytical-chemistry",
  title: "Analytical Chemistry",
  subStrands: [
    {
      slug: "analysis-techniques",
      title: "Analysis techniques",
      description:
        "Titration calculations, chromatography, flame tests and spectroscopy.",
      concepts: [analyticalChemistry],
    },
  ],
};

const nutrientStrand: StrandSeed = {
  slug: "nutrient-cycles",
  title: "Nutrient Cycles",
  subStrands: [
    {
      slug: "nitrogen-and-phosphorus",
      title: "Nitrogen and phosphorus",
      description:
        "Nitrogen fixation, nitrification, denitrification and the phosphorus cycle.",
      concepts: [nutrientCycles],
    },
  ],
};

const stoichDeepStrand: StrandSeed = {
  slug: "stoichiometry-extended",
  title: "Stoichiometry Extended",
  subStrands: [
    {
      slug: "advanced-mole-problems",
      title: "Advanced mole problems",
      description:
        "Gas volumes, limiting reagent, percentage yield/purity and empirical formulae.",
      concepts: [stoichiometryDeep],
    },
  ],
};

export const kcseChemF3ExpandB: StrandSeed[] = [
  organicDeepStrand,
  industrialStrand,
  environmentalStrand,
  analyticalStrand,
  nutrientStrand,
  stoichDeepStrand,
];
