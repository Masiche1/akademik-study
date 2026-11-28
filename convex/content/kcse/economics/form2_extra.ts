import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Economics — expansion B.
 * Covers: market failure and externalities, government intervention,
 * and the circular flow of income. */

const marketFailure = makeConcept({
  slug: "market-failure-externalities",
  title: "Market failure and externalities",
  summary:
    "Describe market failure — externalities, public goods, monopoly power — and why markets sometimes fail.",
  lesson: {
    objectives: [
      "Define market failure",
      "Explain externalities and their types",
      "Describe public goods and merit goods",
    ],
    explanation: [
      "Market failure occurs when free markets fail to allocate resources efficiently — producing too much or too little of goods. Causes: externalities, public goods, asymmetric information, monopoly power, and income inequality. Markets assume perfect competition and complete information — reality deviates.",
      "Externalities are costs or benefits affecting third parties not involved in the transaction. Negative externalities — pollution from factories (society bears health costs), smoking (passive smokers harmed), noise pollution. Positive externalities — vaccination (protects community), education (benefits society beyond individual), beekeeping (pollinates neighbours' crops). Externalities cause overproduction (negative — cost not priced in) or underproduction (positive — benefit not priced in).",
      "Public goods are non-rival (one person's use doesn't reduce another's) and non-excludable (can't prevent free-riders) — national defence, street lighting, clean air; markets underprovide them — government must supply. Merit goods — beneficial but under-consumed due to information gaps or cost — education, healthcare; government may subsidise. Private goods are rival and excludable — most goods. Merit vs public goods distinction matters for policy.",
    ],
    keyFacts: [
      {
        title: "Market failure",
        statement: "Markets failing to allocate resources efficiently.",
      },
      {
        title: "Negative externality",
        statement: "Third-party cost — e.g. pollution.",
      },
      {
        title: "Public good",
        statement: "Non-rival, non-excludable — e.g. defence.",
      },
    ],
    workedExample: {
      problem: "Why is vaccination a positive externality?",
      steps: [
        "Vaccinated person is protected.",
        "Community also protected — herd immunity.",
      ],
      answer:
        "Vaccination benefits third parties (herd immunity) — society gains beyond the individual, so markets underprovide it.",
    },
    commonMistakes: [
      "Confusing public and merit goods — public = non-excludable; merit = under-consumed",
      "Thinking all externalities are bad — positive ones exist",
    ],
    realLifeLink:
      "Kenya's sugar factory pollution and vaccination programmes are real externality examples.",
  },
  principles: [
    {
      kind: "definition",
      title: "Externality",
      statement:
        "Cost or benefit affecting third parties outside the transaction.",
    },
    {
      kind: "definition",
      title: "Public good",
      statement:
        "Non-rival and non-excludable good — underprovided by markets.",
    },
  ],
  questions: [
    q1(
      "kceco-f2-x1-01",
      "foundation",
      "Market failure is:",
      mcq(
        [
          "Markets always working perfectly",
          "Markets failing to allocate resources efficiently",
          "Government always intervening",
          "Prices always rising",
        ],
        1,
      ),
      "Markets failing to allocate resources efficiently",
      ["Failure = inefficient allocation.", "Match definition."],
    ),
    q1(
      "kceco-f2-x1-02",
      "foundation",
      "A negative externality is:",
      mcq(
        [
          "Benefit to third parties",
          "Cost imposed on third parties",
          "A public good",
          "A subsidy",
        ],
        1,
      ),
      "Cost imposed on third parties",
      ["Negative = harm to uninvolved parties.", "Match term."],
    ),
    q1(
      "kceco-f2-x1-03",
      "standard",
      "State two examples of negative externalities.",
      text([
        "Factory pollution",
        "Passive smoking",
        "Noise pollution",
        "Traffic congestion",
        "Water contamination",
        "Health costs from pollution",
      ]),
      "Any two.",
      ["Pollution and congestion harm third parties.", "List examples."],
    ),
    q1(
      "kceco-f2-x1-04",
      "standard",
      "Vaccination is a positive externality because:",
      mcq(
        [
          "It costs money",
          "It protects the whole community via herd immunity",
          "It only helps the individual",
          "It causes pollution",
        ],
        1,
      ),
      "It protects the whole community via herd immunity",
      ["Third parties benefit — underprovided by markets.", "Match example."],
    ),
    q1(
      "kceco-f2-x1-05",
      "standard",
      "Public goods are:",
      mcq(
        [
          "Rival and excludable",
          "Non-rival and non-excludable",
          "Only private",
          "Always profitable",
        ],
        1,
      ),
      "Non-rival and non-excludable",
      [
        "Public goods can't be excluded and don't diminish.",
        "Match definition.",
      ],
    ),
  ],
});

const governmentRole = makeConcept({
  slug: "government-intervention",
  title: "Government intervention",
  summary:
    "Describe how and why government intervenes in the economy — taxes, subsidies, regulation, provision of public goods.",
  lesson: {
    objectives: [
      "Explain reasons for government intervention",
      "Describe taxes and subsidies as tools",
      "Evaluate intervention arguments",
    ],
    explanation: [
      "Government intervenes to correct market failures and achieve social goals. Reasons: provide public goods (defence, roads — markets won't), correct externalities (tax pollution, subsidise vaccination), redistribute income (progressive taxation, cash transfers), promote equity (minimum wage, anti-discrimination), stabilise economy (fiscal/monetary policy), protect infant industries (tariffs on imports), and provide merit goods (subsidised education, healthcare).",
      "Tools: indirect taxes (excise duty on harmful goods — alcohol, tobacco; VAT), direct taxes (progressive income tax — higher earners pay higher rates), subsidies (reduce prices — fertiliser, fuel, school fees), price controls (maximum price for essentials, minimum wage), regulation (competition law, safety standards, environmental rules), provision (state corporations, free primary education), and transfers (cash transfers to poor — Inua Jamii).",
      "Arguments for intervention: corrects market failures, protects vulnerable, provides public goods, ensures stability. Arguments against: government failure — intervention may create inefficiency, corruption, bureaucracy, and disincentives (high taxes reduce work incentive; subsidies distort prices). Most economists accept some intervention is necessary — pure free markets and pure planning both fail. Kenya mixes both — free markets with government regulation and provision.",
    ],
    keyFacts: [
      {
        title: "Intervention tools",
        statement: "Taxes, subsidies, regulation, provision.",
      },
      {
        title: "Progressive tax",
        statement: "Higher earners pay higher rates.",
      },
      {
        title: "Government failure",
        statement: "Intervention may create inefficiency too.",
      },
    ],
    workedExample: {
      problem: "Why might government tax cigarettes?",
      steps: [
        "Smoking has negative externalities — health costs.",
        "Tax raises price, reduces consumption.",
      ],
      answer:
        "Cigarette tax corrects negative externality — higher price reduces smoking and funds health costs.",
    },
    commonMistakes: [
      "Thinking intervention is always good or bad — trade-offs exist",
      "Confusing subsidy and tax — subsidy lowers price, tax raises",
    ],
    realLifeLink:
      "Kenya subsidises fertiliser and school fees — government intervention in action.",
  },
  principles: [
    {
      kind: "principle",
      title: "Pigouvian tax",
      statement: "Tax on harmful activity to internalise external costs.",
    },
    {
      kind: "definition",
      title: "Subsidy",
      statement: "Government payment reducing price of a good/service.",
    },
  ],
  questions: [
    q1(
      "kceco-f2-x1-06",
      "foundation",
      "A subsidy is:",
      mcq(
        [
          "A tax on goods",
          "Government payment reducing price",
          "A fine",
          "A loan",
        ],
        1,
      ),
      "Government payment reducing price",
      ["Subsidy lowers consumer prices.", "Match term."],
    ),
    q1(
      "kceco-f2-x1-07",
      "foundation",
      "Progressive taxation means:",
      mcq(
        [
          "Everyone pays same rate",
          "Higher earners pay higher tax rates",
          "Only rich pay tax",
          "Flat rate tax",
        ],
        1,
      ),
      "Higher earners pay higher tax rates",
      ["Progressive = income rises, rate rises.", "Match term."],
    ),
    q1(
      "kceco-f2-x1-08",
      "standard",
      "State two reasons for government intervention.",
      text([
        "Provide public goods",
        "Correct externalities",
        "Redistribute income",
        "Promote equity",
        "Stabilise economy",
        "Protect infant industries",
      ]),
      "Any two.",
      [
        "Intervention corrects failures and achieves social goals.",
        "List reasons.",
      ],
    ),
    q1(
      "kceco-f2-x1-09",
      "standard",
      "Excise duty on cigarettes aims to:",
      mcq(
        [
          "Raise revenue only",
          "Reduce consumption by correcting negative externality",
          "Help farmers",
          "Increase exports",
        ],
        1,
      ),
      "Reduce consumption by correcting negative externality",
      ["Tax internalises health costs of smoking.", "Match purpose."],
    ),
    q1(
      "kceco-f2-x1-10",
      "standard",
      "Government failure refers to:",
      mcq(
        [
          "Markets failing",
          "Intervention creating inefficiency, corruption or bureaucracy",
          "Natural disasters",
          "Currency collapse",
        ],
        1,
      ),
      "Intervention creating inefficiency, corruption or bureaucracy",
      ["Intervention has its own failures.", "Match term."],
    ),
  ],
});

const circularFlow = makeConcept({
  slug: "circular-flow-income",
  title: "The circular flow of income",
  summary:
    "Describe the circular flow of income — households, firms, government, foreign sector — and injections/withdrawals.",
  lesson: {
    objectives: [
      "Explain the circular flow model",
      "Identify injections and withdrawals",
      "Describe the multiplier effect",
    ],
    explanation: [
      "The circular flow shows how income circulates in the economy. Households own factors of production (labour, land, capital, enterprise) and sell them to firms for wages, rent, interest, profit (factor payments). Firms produce goods/services and sell to households for consumption (consumption spending). Government collects taxes and spends on services; households pay taxes and receive transfers. Foreign sector: exports earn income, imports leak income abroad.",
      "Injections (add to spending): investment (firms buying capital), government spending (G), exports (X). Withdrawals (leak from flow): savings (S), taxes (T), imports (M). Equilibrium when injections = withdrawals (I + G + X = S + T + M). The multiplier effect: an initial injection raises income by more than the injection — e.g. KSh 1m government spending → workers spend → firms invest → more income. Multiplier = 1/(1-MPC) or 1/(MPS+MPT+MPM).",
      "The model explains economic growth and fluctuations. During recession, withdrawals exceed injections — income falls. Government stimulates via increased G or reduced T (expansionary fiscal policy); central bank adjusts interest rates (monetary policy). Understanding flows helps explain why one sector's spending affects all — interdependence is the economy's strength and vulnerability.",
    ],
    keyFacts: [
      {
        title: "Flow",
        statement: "Households sell factors; firms sell goods.",
      },
      {
        title: "Injections",
        statement: "Investment, government spending, exports.",
      },
      { title: "Withdrawals", statement: "Savings, taxes, imports." },
    ],
    workedExample: {
      problem: "If MPC = 0.8, what's the multiplier?",
      steps: ["Multiplier = 1/(1-MPC) = 1/(1-0.8).", "Multiplier = 1/0.2 = 5."],
      answer: "Multiplier = 5 — KSh 1 injection creates KSh 5 income.",
    },
    commonMistakes: [
      "Confusing injections and withdrawals — opposite directions",
      "Thinking multiplier is infinite — it's finite based on MPC",
    ],
    realLifeLink:
      "Kenya's budget stimulus shows injections — government spending ripples through the economy.",
  },
  principles: [
    {
      kind: "definition",
      title: "Circular flow",
      statement: "Model of income circulating between households and firms.",
    },
    {
      kind: "formula",
      title: "Multiplier",
      statement: "Multiplier = 1/(1-MPC) — injection's total income effect.",
    },
  ],
  questions: [
    q1(
      "kceco-f2-x1-11",
      "foundation",
      "In the circular flow, households sell to firms:",
      mcq(
        [
          "Goods",
          "Factors of production (labour, land)",
          "Services only",
          "Money",
        ],
        1,
      ),
      "Factors of production (labour, land)",
      [
        "Households provide labour/capital; firms pay wages/profit.",
        "Match flow.",
      ],
    ),
    q1(
      "kceco-f2-x1-12",
      "foundation",
      "Which is an injection into the circular flow?",
      mcq(["Savings", "Investment", "Taxes", "Imports"], 1),
      "Investment",
      ["I, G, X inject; S, T, M withdraw.", "Match term."],
    ),
    q1(
      "kceco-f2-x1-13",
      "standard",
      "State two withdrawals from the circular flow.",
      text([
        "Savings",
        "Taxes",
        "Imports",
        "Investment",
        "Government spending",
        "Exports",
      ]),
      "Any two: savings, taxes, imports.",
      ["S, T, M leak income from the flow.", "List withdrawals."],
    ),
    q1(
      "kceco-f2-x1-14",
      "standard",
      "If MPC = 0.75, the multiplier is:",
      text(["4", "4x", "0.25"]),
      "4",
      ["1/(1-0.75) = 1/0.25 = 4.", "Calculate."],
    ),
    q1(
      "kceco-f2-x1-15",
      "standard",
      "The multiplier effect means:",
      mcq(
        [
          "Money disappears",
          "An injection raises income by more than its amount",
          "Prices always fall",
          "Trade always balances",
        ],
        1,
      ),
      "An injection raises income by more than its amount",
      ["Spending ripples — KSh 1m can create KSh 5m income.", "Match concept."],
    ),
  ],
});

const elasticityDeep = makeConcept({
  slug: "elasticity-in-depth",
  title: "Elasticity in depth",
  summary:
    "Calculate and interpret price, income and cross elasticity of demand — and their applications.",
  lesson: {
    objectives: [
      "Calculate PED, YED and XED",
      "Interpret elasticity values",
      "Apply elasticity to pricing and taxation",
    ],
    explanation: [
      "Price elasticity of demand (PED) = (% change in quantity demanded) ÷ (% change in price). PED > 1 = elastic (luxuries, substitutes available — price rise loses many customers); PED < 1 = inelastic (necessities, addictions — price rise loses few customers); PED = 1 = unit elastic. Total revenue test: elastic demand — price rise reduces revenue; inelastic — price rise increases revenue.",
      "Income elasticity of demand (YED) = (% change in quantity demanded) ÷ (% change in income). YED > 0 = normal good (demand rises with income); YED < 0 = inferior good (demand falls as income rises — e.g. switching from maize meal to rice); YED > 1 = luxury (demand rises faster than income); 0 < YED < 1 = necessity. Cross elasticity of demand (XED) = (% change in Qd of good A) ÷ (% change in price of good B). XED > 0 = substitutes (tea vs coffee); XED < 0 = complements (cars and petrol).",
      "Applications: firms use PED for pricing (inelastic goods can bear higher prices), governments for taxation (tax inelastic goods — less revenue loss), and predicting consumer response. YED helps forecast demand during recessions (inferior goods demand rises). XED reveals market relationships for competitive strategy. Elasticity estimates use midpoint formula: PED = ((Q2-Q1)/((Q2+Q1)/2)) ÷ ((P2-P1)/((P2+P1)/2)) — avoids direction bias.",
    ],
    keyFacts: [
      {
        title: "PED",
        statement: "Price responsiveness — >1 elastic, <1 inelastic.",
      },
      {
        title: "YED",
        statement: "Income responsiveness — <0 inferior, >0 normal.",
      },
      {
        title: "XED",
        statement: "Cross responsiveness — >0 substitutes, <0 complements.",
      },
    ],
    workedExample: {
      problem: "Price rises 10%, quantity falls 20%. PED?",
      steps: ["PED = 20% ÷ 10% = 2.", "PED > 1 — elastic demand."],
      answer: "PED = 2 — elastic; quantity responds more than proportionally.",
    },
    commonMistakes: [
      "Confusing PED sign — always positive (opposite directions cancel)",
      "Using wrong elasticity for decisions — each measures different thing",
    ],
    realLifeLink:
      "Kenyan firms price necessities inelastically but compete on elastic luxuries — elasticity guides strategy.",
  },
  principles: [
    { kind: "formula", title: "PED", statement: "PED = %ΔQd ÷ %ΔP." },
    { kind: "formula", title: "YED", statement: "YED = %ΔQd ÷ %ΔIncome." },
    { kind: "formula", title: "XED", statement: "XED = %ΔQd(A) ÷ %ΔP(B)." },
  ],
  questions: [
    q1(
      "kceco-f2-x1-16",
      "foundation",
      "PED = 2 means demand is:",
      mcq(
        [
          "Inelastic",
          "Elastic — quantity responds more than price",
          "Unit elastic",
          "Perfectly inelastic",
        ],
        1,
      ),
      "Elastic — quantity responds more than price",
      ["PED > 1 = elastic.", "Interpret."],
    ),
    q1(
      "kceco-f2-x1-17",
      "foundation",
      "A good with YED < 0 is:",
      mcq(["Normal good", "Inferior good", "Luxury good", "Giffen good"], 1),
      "Inferior good",
      ["Demand falls as income rises.", "Match type."],
    ),
    q1(
      "kceco-f2-x1-18",
      "standard",
      "Price rises 10%, quantity falls 5%. PED?",
      text(["0.5", "0.5:1", "inelastic"]),
      "0.5",
      ["5 ÷ 10 = 0.5 — inelastic.", "Calculate."],
    ),
    q1(
      "kceco-f2-x1-19",
      "standard",
      "Tea and coffee have XED > 0 because they are:",
      mcq(["Complements", "Substitutes", "Inferior goods", "Public goods"], 1),
      "Substitutes",
      ["Positive XED = substitutes.", "Match relationship."],
    ),
    q1(
      "kceco-f2-x1-20",
      "standard",
      "Governments tax inelastic goods because:",
      mcq(
        [
          "They are expensive",
          "Quantity demanded falls less — revenue loss is smaller",
          "They are luxuries",
          "They are imported",
        ],
        1,
      ),
      "Quantity demanded falls less — revenue loss is smaller",
      ["Inelastic demand = stable tax base.", "Match reason."],
    ),
  ],
});

export const kcseEcoF2Extra: StrandSeed[] = [
  {
    slug: "extra-economics-f2",
    title: "Extra Economics F2",
    subStrands: [
      {
        slug: "market-failure",
        title: "Market failure",
        description: "Externalities, public goods, why markets fail.",
        concepts: [marketFailure],
      },
      {
        slug: "government-intervention",
        title: "Government intervention",
        description: "Taxes, subsidies, regulation, provision and arguments.",
        concepts: [governmentRole],
      },
      {
        slug: "circular-flow",
        title: "Circular flow",
        description: "Income flow, injections, withdrawals, multiplier.",
        concepts: [circularFlow],
      },
      {
        slug: "elasticity",
        title: "Elasticity",
        description: "PED, YED, XED — calculation and application.",
        concepts: [elasticityDeep],
      },
    ],
  },
];
