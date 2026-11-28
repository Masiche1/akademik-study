import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseEcoF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 Economics — old 8-4-4 syllabus.
 * Covers: elasticity of demand and supply, costs of
 * production, and revenue. */

/* ------------------------------------------------------------------ */
/* Elasticity of demand                                                */
/* ------------------------------------------------------------------ */

const elasticityDemand = makeConcept({
  slug: "elasticity-of-demand",
  title: "Elasticity of demand",
  summary:
    "Explain price elasticity of demand — calculation, types and factors determining elasticity.",
  lesson: {
    objectives: [
      "Define price elasticity of demand",
      "Calculate PED using the formula",
      "Describe types and factors determining elasticity",
    ],
    explanation: [
      "Price elasticity of demand (PED) measures how responsive quantity demanded is to a change in price. PED = percentage change in quantity demanded / percentage change in price. It shows whether demand is elastic (responsive) or inelastic (unresponsive).",
      "Types: elastic (PED > 1 — quantity demanded changes proportionally more than price); inelastic (PED < 1 — quantity demanded changes less than price); unit elastic (PED = 1 — equal changes); perfectly elastic (PED = ∞ — any price change causes infinite response); perfectly inelastic (PED = 0 — quantity demanded doesn't change with price).",
      "Factors determining elasticity: availability of substitutes (more substitutes = more elastic), necessity vs luxury (necessities inelastic, luxuries elastic), proportion of income spent (larger proportion = more elastic), time period (longer time = more elastic as consumers adjust), and habit (strong habits = inelastic).",
    ],
    keyFacts: [
      {
        title: "PED formula",
        statement: "PED = % change in quantity demanded / % change in price.",
      },
      {
        title: "Elastic vs inelastic",
        statement:
          "PED > 1 = elastic; PED < 1 = inelastic; PED = 1 = unit elastic.",
      },
      {
        title: "Elasticity factors",
        statement:
          "Substitutes, necessity/luxury, income proportion, time, habit.",
      },
    ],
    workedExample: {
      problem:
        "Price of maize rises from KSh 50 to KSh 60 per kg. Quantity demanded falls from 100kg to 80kg. Calculate PED.",
      steps: [
        "% change in quantity = (100-80)/100 × 100 = 20% decrease.",
        "% change in price = (60-50)/50 × 100 = 20% increase.",
        "PED = 20/20 = 1.0 — unit elastic.",
      ],
      answer: "PED = 1.0 — unit elastic demand.",
    },
    commonMistakes: [
      "Confusing PED with price — PED measures responsiveness, not the price level",
      "Using wrong formula — always percentage changes, not absolute",
      "Ignoring sign — PED is usually expressed as absolute value",
    ],
    realLifeLink:
      "Kenyan consumers are price-sensitive for luxury goods (elastic) but not for salt or fuel (inelastic).",
  },
  principles: [
    {
      kind: "formula",
      title: "PED",
      statement: "PED = % change in quantity demanded / % change in price.",
    },
    {
      kind: "definition",
      title: "Elasticity",
      statement:
        "Measure of how responsive quantity demanded is to price changes.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-econ-ped-1",
      difficulty: "foundation",
      prompt: "Price elasticity of demand measures:",
      answer: {
        type: "mcq",
        options: [
          "The price level",
          "Responsiveness of quantity demanded to price",
          "Total revenue",
          "Producer surplus",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Responsiveness of quantity demanded to price",
      steps: [
        s(
          "PED measures how much quantity demanded changes when price changes.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-ped-2",
      difficulty: "foundation",
      prompt: "If PED = 2.5, demand is:",
      answer: {
        type: "mcq",
        options: [
          "Inelastic",
          "Elastic",
          "Unit elastic",
          "Perfectly inelastic",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Elastic",
      steps: [
        s(
          "PED > 1 means elastic — quantity demanded changes more than price.",
          "Match value to type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-ped-3",
      difficulty: "standard",
      prompt:
        "Calculate PED if price rises from KSh 40 to KSh 50 and quantity demanded falls from 200 to 150.",
      answer: {
        type: "numeric",
        value: 1,
      },
      finalAnswer: "PED = 1.0",
      steps: [
        s(
          "% change in quantity = (200-150)/200 × 100 = 25% decrease.",
          "Calculate quantity change.",
          "M1",
        ),
        s(
          "% change in price = (50-40)/40 × 100 = 25% increase.",
          "Calculate price change.",
          "M1",
        ),
        s(
          "PED = 25/25 = 1.0 — unit elastic.",
          "Divide percentage changes.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-ped-4",
      difficulty: "standard",
      prompt: "State two factors that make demand elastic.",
      answer: {
        type: "text",
        accepted: [
          "Availability of many substitutes",
          "Luxury goods",
          "Large proportion of income spent",
          "Longer time period",
        ],
      },
      finalAnswer:
        "Any two: many substitutes; luxury goods; large income proportion; longer time.",
      steps: [
        s(
          "More substitutes and luxury status make demand more responsive.",
          "Substitute and necessity factors.",
          "A1",
        ),
        s(
          "Large income proportion and longer time periods increase elasticity.",
          "Income and time factors.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Elasticity of supply                                                */
/* ------------------------------------------------------------------ */

const elasticitySupply = makeConcept({
  slug: "elasticity-of-supply",
  title: "Elasticity of supply",
  summary:
    "Explain price elasticity of supply — calculation, types and factors determining elasticity.",
  lesson: {
    objectives: [
      "Define price elasticity of supply",
      "Calculate PES using the formula",
      "Describe types and factors determining elasticity",
    ],
    explanation: [
      "Price elasticity of supply (PES) measures how responsive quantity supplied is to a change in price. PES = percentage change in quantity supplied / percentage change in price. It shows whether supply is elastic (responsive) or inelastic (unresponsive).",
      "Types: elastic (PES > 1 — quantity supplied changes proportionally more than price); inelastic (PES < 1 — quantity supplied changes less than price); unit elastic (PES = 1 — equal changes); perfectly elastic (PES = ∞ — producers supply any quantity at one price); perfectly inelastic (PES = 0 — quantity supplied fixed regardless of price).",
      "Factors determining elasticity: time period (longer time = more elastic as producers adjust), mobility of factors (mobile factors = more elastic), spare capacity (more spare capacity = more elastic), storage ability (storable goods = more elastic), and perishability (perishable goods = more inelastic as they can't be stored).",
    ],
    keyFacts: [
      {
        title: "PES formula",
        statement: "PES = % change in quantity supplied / % change in price.",
      },
      {
        title: "Elastic vs inelastic",
        statement:
          "PES > 1 = elastic; PES < 1 = inelastic; PES = 1 = unit elastic.",
      },
      {
        title: "Elasticity factors",
        statement:
          "Time, factor mobility, spare capacity, storage, perishability.",
      },
    ],
    workedExample: {
      problem:
        "Price of milk rises 10%. Quantity supplied rises 5%. Calculate PES.",
      steps: [
        "PES = % change in quantity supplied / % change in price.",
        "PES = 5% / 10% = 0.5.",
        "PES = 0.5 < 1 — inelastic supply.",
      ],
      answer: "PES = 0.5 — inelastic supply.",
    },
    commonMistakes: [
      "Confusing PES with PED — supply vs demand elasticity",
      "Using wrong formula — always quantity supplied, not demanded",
      "Ignoring time period — supply is usually more elastic in long run",
    ],
    realLifeLink:
      "Kenyan farmers can increase maize supply quickly in good seasons (elastic) but dairy supply is limited by cattle numbers (inelastic short-term).",
  },
  principles: [
    {
      kind: "formula",
      title: "PES",
      statement: "PES = % change in quantity supplied / % change in price.",
    },
    {
      kind: "definition",
      title: "Elasticity of supply",
      statement:
        "Measure of how responsive quantity supplied is to price changes.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-econ-pes-1",
      difficulty: "foundation",
      prompt: "Price elasticity of supply measures:",
      answer: {
        type: "mcq",
        options: [
          "Responsiveness of quantity supplied to price",
          "The price level",
          "Total cost",
          "Producer profit",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Responsiveness of quantity supplied to price",
      steps: [
        s(
          "PES measures how much quantity supplied changes when price changes.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-pes-2",
      difficulty: "foundation",
      prompt: "If PES = 0.5, supply is:",
      answer: {
        type: "mcq",
        options: ["Elastic", "Inelastic", "Unit elastic", "Perfectly elastic"],
        correctIndex: 1,
      },
      finalAnswer: "Inelastic",
      steps: [
        s(
          "PES < 1 means inelastic — quantity supplied changes less than price.",
          "Match value to type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-pes-3",
      difficulty: "standard",
      prompt:
        "Calculate PES if price rises 20% and quantity supplied rises 40%.",
      answer: {
        type: "numeric",
        value: 2,
      },
      finalAnswer: "PES = 2",
      steps: [
        s(
          "PES = % change in quantity supplied / % change in price.",
          "Apply formula.",
          "M1",
        ),
        s("PES = 40% / 20% = 2.0 — elastic supply.", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-econ-pes-4",
      difficulty: "standard",
      prompt: "State two factors that make supply elastic.",
      answer: {
        type: "text",
        accepted: [
          "Longer time period",
          "Mobile factors of production",
          "Spare capacity available",
          "Goods can be stored",
        ],
      },
      finalAnswer:
        "Any two: longer time; mobile factors; spare capacity; storable goods.",
      steps: [
        s(
          "Longer time and mobile factors let producers adjust supply.",
          "Time and mobility factors.",
          "A1",
        ),
        s(
          "Spare capacity and storage ability make supply more responsive.",
          "Capacity and storage factors.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Costs of production                                                 */
/* ------------------------------------------------------------------ */

const costsProduction = makeConcept({
  slug: "costs-of-production",
  title: "Costs of production",
  summary:
    "Explain total, average and marginal costs and the relationship between cost curves.",
  lesson: {
    objectives: [
      "Define total, average and marginal cost",
      "Describe the shapes of cost curves",
      "Explain the relationship between costs",
    ],
    explanation: [
      "Total cost (TC) is the total expenditure on producing a given output — fixed costs (FC) plus variable costs (VC). Fixed costs don't change with output (rent, insurance); variable costs change with output (raw materials, wages). TC = FC + VC.",
      "Average cost (AC) = TC / output — the cost per unit. Average fixed cost (AFC) = FC / output — decreases as output increases (spreading fixed costs). Average variable cost (AVC) = VC / output — typically U-shaped (initially falls, then rises). Marginal cost (MC) = change in TC / change in output — the cost of producing one more unit.",
      "Cost curves: AFC continuously falls as output increases. AVC is U-shaped — falls then rises (diminishing returns). MC cuts AVC and AC at their minimum points — when MC < AC, AC falls; when MC > AC, AC rises. The relationship between MC and AC is crucial for profit maximisation.",
    ],
    keyFacts: [
      {
        title: "TC = FC + VC",
        statement: "Total cost = fixed costs + variable costs.",
      },
      {
        title: "AC = TC/output",
        statement: "Average cost is cost per unit of output.",
      },
      {
        title: "MC",
        statement: "Marginal cost = cost of producing one additional unit.",
      },
    ],
    workedExample: {
      problem:
        "A firm has fixed costs of KSh 10,000 and variable costs of KSh 5 per unit. What is total cost at 100 units?",
      steps: [
        "TC = FC + VC.",
        "VC = KSh 5 × 100 = KSh 500.",
        "TC = KSh 10,000 + KSh 500 = KSh 10,500.",
      ],
      answer: "Total cost = KSh 10,500.",
    },
    commonMistakes: [
      "Confusing fixed and variable costs — fixed don't change with output",
      "Thinking AFC can rise — it always falls as output increases",
      "Believing MC always rises — it can fall initially",
    ],
    realLifeLink:
      "Kenyan farmers face rising marginal costs — adding more workers to a small farm has diminishing returns.",
  },
  principles: [
    {
      kind: "formula",
      title: "TC = FC + VC",
      statement: "Total cost equals fixed cost plus variable cost.",
    },
    {
      kind: "formula",
      title: "AC = TC/output",
      statement: "Average cost is total cost divided by output.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-econ-cost-1",
      difficulty: "foundation",
      prompt: "Fixed costs are:",
      answer: {
        type: "mcq",
        options: [
          "Costs that change with output",
          "Costs that don't change with output",
          "Costs per unit",
          "Costs of raw materials",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Costs that don't change with output",
      steps: [
        s(
          "Fixed costs (rent, insurance) are constant regardless of output.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-cost-2",
      difficulty: "foundation",
      prompt: "Marginal cost is:",
      answer: {
        type: "mcq",
        options: [
          "Total cost divided by output",
          "Cost of producing one additional unit",
          "Fixed cost per unit",
          "Total cost minus variable cost",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Cost of producing one additional unit",
      steps: [
        s(
          "MC = change in TC / change in output — cost of one more unit.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-cost-3",
      difficulty: "standard",
      prompt: "A firm has FC = KSh 20,000 and VC = KSh 30,000. What is TC?",
      answer: {
        type: "numeric",
        value: 50000,
      },
      finalAnswer: "KSh 50,000",
      steps: [
        s("TC = FC + VC = 20,000 + 30,000.", "Apply formula.", "M1"),
        s("TC = KSh 50,000.", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-econ-cost-4",
      difficulty: "standard",
      prompt: "Explain why AFC continuously falls as output increases.",
      answer: {
        type: "text",
        accepted: [
          "Fixed costs are spread over more units",
          "Each unit bears a smaller share of fixed cost",
          "AFC = FC/output — numerator constant, denominator rises",
          "Economies of scale in fixed costs",
        ],
      },
      finalAnswer:
        "AFC = FC/output — as output increases, the same fixed cost is spread over more units, lowering AFC.",
      steps: [
        s(
          "Fixed costs remain constant regardless of output.",
          "Fixed cost nature.",
          "A1",
        ),
        s(
          "More units share the same fixed cost — AFC falls continuously.",
          "Spreading effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Revenue                                                             */
/* ------------------------------------------------------------------ */

const revenue = makeConcept({
  slug: "revenue",
  title: "Revenue",
  summary:
    "Explain total, average and marginal revenue and the relationship between revenue and elasticity.",
  lesson: {
    objectives: [
      "Define total, average and marginal revenue",
      "Explain the relationship between TR, MR and elasticity",
      "Describe revenue maximisation",
    ],
    explanation: [
      "Total revenue (TR) = price × quantity sold. Average revenue (AR) = TR / quantity = price (for a firm facing a given price). Marginal revenue (MR) = change in TR / change in quantity — the revenue from selling one additional unit.",
      "For a perfectly competitive firm, AR = MR = price (horizontal demand curve). For a monopoly, AR falls as quantity increases — to sell more, price must be lowered, so MR < AR. Total revenue is maximised when MR = 0 — beyond this point, additional units reduce total revenue.",
      "Relationship between revenue and elasticity: when demand is elastic (PED > 1), a price cut increases TR (quantity effect dominates). When demand is inelastic (PED < 1), a price cut decreases TR (price effect dominates). At unit elastic (PED = 1), TR is maximised. This relationship is crucial for pricing decisions.",
    ],
    keyFacts: [
      {
        title: "TR = P × Q",
        statement: "Total revenue = price × quantity sold.",
      },
      {
        title: "MR",
        statement:
          "Marginal revenue = change in total revenue / change in quantity.",
      },
      {
        title: "TR maximised",
        statement: "When MR = 0 — or when PED = 1 (unit elastic).",
      },
    ],
    workedExample: {
      problem:
        "A firm sells 100 units at KSh 50 each. What is TR? If it sells 1 more unit at KSh 49, what is MR?",
      steps: [
        "TR = P × Q = 50 × 100 = KSh 5,000.",
        "New TR = 49 × 101 = KSh 4,949.",
        "MR = change in TR / change in Q = (4,949 - 5,000) / 1 = -KSh 51.",
      ],
      answer: "TR = KSh 5,000; MR = -KSh 51 (selling more reduces revenue).",
    },
    commonMistakes: [
      "Confusing TR and profit — TR is revenue before costs",
      "Thinking more sales always mean more revenue — depends on elasticity",
      "Ignoring MR — it's crucial for profit maximisation",
    ],
    realLifeLink:
      "Kenyan sellers on Jumia adjust prices based on elasticity — lowering prices when demand is elastic to boost revenue.",
  },
  principles: [
    {
      kind: "formula",
      title: "TR = P × Q",
      statement: "Total revenue equals price times quantity sold.",
    },
    {
      kind: "formula",
      title: "MR = ΔTR/ΔQ",
      statement:
        "Marginal revenue is the change in total revenue per unit change in quantity.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-econ-rev-1",
      difficulty: "foundation",
      prompt: "Total revenue is calculated as:",
      answer: {
        type: "mcq",
        options: [
          "Price + quantity",
          "Price × quantity",
          "Price - quantity",
          "Quantity / price",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Price × quantity",
      steps: [
        s("TR = P × Q — price times quantity sold.", "Match formula.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-econ-rev-2",
      difficulty: "foundation",
      prompt: "Marginal revenue is:",
      answer: {
        type: "mcq",
        options: [
          "Total revenue / quantity",
          "Change in total revenue / change in quantity",
          "Price × quantity",
          "Total revenue - costs",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Change in total revenue / change in quantity",
      steps: [
        s(
          "MR = ΔTR / ΔQ — revenue from one additional unit.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-econ-rev-3",
      difficulty: "standard",
      prompt: "A firm sells 200 units at KSh 30 each. Calculate TR.",
      answer: {
        type: "numeric",
        value: 6000,
      },
      finalAnswer: "KSh 6,000",
      steps: [
        s("TR = P × Q = 30 × 200.", "Apply formula.", "M1"),
        s("TR = KSh 6,000.", "Calculate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-econ-rev-4",
      difficulty: "standard",
      prompt: "When is total revenue maximised?",
      answer: {
        type: "text",
        accepted: [
          "When MR = 0",
          "When PED = 1 (unit elastic)",
          "When price is highest",
          "When quantity is highest",
        ],
      },
      finalAnswer:
        "TR is maximised when MR = 0 — or when demand is unit elastic (PED = 1).",
      steps: [
        s(
          "TR maximised when MR = 0 — additional units add no revenue.",
          "MR condition.",
          "A1",
        ),
        s(
          "Also occurs at unit elastic demand — price and quantity changes offset.",
          "Elasticity condition.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseEconF2: GradeSeed = {
  subject: "kcse-economics",
  grade: 2,
  strands: [
    {
      slug: "elasticity",
      title: "Elasticity",
      subStrands: [
        {
          slug: "elasticity-of-demand",
          title: "Elasticity of demand",
          description: "PED calculation, types and determinants.",
          concepts: [elasticityDemand],
        },
        {
          slug: "elasticity-of-supply",
          title: "Elasticity of supply",
          description: "PES calculation, types and determinants.",
          concepts: [elasticitySupply],
        },
      ],
    },
    {
      slug: "production-and-revenue",
      title: "Production and Revenue",
      subStrands: [
        {
          slug: "costs-of-production",
          title: "Costs of production",
          description: "Total, average and marginal costs and cost curves.",
          concepts: [costsProduction],
        },
        {
          slug: "revenue",
          title: "Revenue",
          description:
            "Total, average and marginal revenue and TR maximisation.",
          concepts: [revenue],
        },
      ],
    },
    ...kcseEcoF2Extra,
  ],
};
