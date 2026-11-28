import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Business Studies — expansion B.
 * Covers: business law detail (contracts, torts, agency), transport
 * and insurance operations, and international business basics. */

const contractLaw = makeConcept({
  slug: "contract-law-detail",
  title: "Contract law in detail",
  summary:
    "Describe the elements of a valid contract, types of contracts, and remedies for breach.",
  lesson: {
    objectives: [
      "State the elements of a valid contract",
      "Describe types of contracts",
      "Explain remedies for breach of contract",
    ],
    explanation: [
      "A contract is a legally binding agreement between two or more parties. Elements of a valid contract: offer (clear proposal), acceptance (unconditional agreement to offer), consideration (something of value exchanged — money, goods, services), capacity (parties must be of sound mind and of age — 18+), and legality (purpose must be lawful). Without all elements, no valid contract — e.g. agreement to commit a crime is void.",
      "Types of contracts: express (stated verbally or in writing) vs implied (from conduct — buying milk implies payment); unilateral (one promise — reward for finding lost item) vs bilateral (mutual promises — sale agreement); valid vs void (illegal) vs voidable (one party can avoid — contracts with minors); executed (fully performed) vs executory (partially performed). Special contracts: hire purchase (goods with instalments — ownership transfers after final payment), leasing, franchise (licensed business model — e.g. fast food chains), partnership agreement, employment contract.",
      "Breach of contract: failure to perform obligations. Remedies: damages (money compensation for loss — e.g. difference between contract price and market price), specific performance (court orders party to fulfil contract — rare, for unique goods like land), injunction (court orders party to stop doing something — e.g. stop using trademark), recession (cancel contract, restore parties), and quantum meruit (reasonable payment for work done). Parties should include dispute resolution clauses (arbitration, mediation) to avoid costly litigation.",
    ],
    keyFacts: [
      {
        title: "Elements",
        statement: "Offer, acceptance, consideration, capacity, legality.",
      },
      {
        title: "Hire purchase",
        statement: "Goods paid in instalments — ownership after final payment.",
      },
      {
        title: "Remedies",
        statement: "Damages, specific performance, injunction, recession.",
      },
    ],
    workedExample: {
      problem: "What makes a contract valid?",
      steps: [
        "Offer + acceptance + consideration + capacity + legality.",
        "All five elements required.",
      ],
      answer:
        "Valid contract requires offer, acceptance, consideration, capacity and legality.",
    },
    commonMistakes: [
      "Thinking verbal agreements aren't binding — they are if elements met",
      "Confusing damages and specific performance — money vs court order",
    ],
    realLifeLink:
      "Kenyan businesses rely on contracts — hire purchase for vehicles, franchise agreements for fast food.",
  },
  principles: [
    {
      kind: "definition",
      title: "Contract",
      statement: "Legally binding agreement between parties.",
    },
    {
      kind: "definition",
      title: "Consideration",
      statement: "Something of value exchanged between parties.",
    },
  ],
  questions: [
    q1(
      "kcbus-f3-x1-01",
      "foundation",
      "Which is NOT an element of a valid contract?",
      mcq(["Offer", "Acceptance", "Consideration", "Friendship"], 3),
      "Friendship",
      [
        "Elements: offer, acceptance, consideration, capacity, legality.",
        "Match element.",
      ],
    ),
    q1(
      "kcbus-f3-x1-02",
      "foundation",
      "Consideration means:",
      mcq(
        [
          "Politeness",
          "Something of value exchanged",
          "A penalty",
          "A contract type",
        ],
        1,
      ),
      "Something of value exchanged",
      ["Consideration = payment/goods/services exchanged.", "Match term."],
    ),
    q1(
      "kcbus-f3-x1-03",
      "standard",
      "State two remedies for breach of contract.",
      text([
        "Damages — money compensation",
        "Specific performance — court orders fulfilment",
        "Injunction — court orders stopping action",
        "Recession — cancel contract",
        "Quantum meruit — fair payment",
      ]),
      "Any two remedies.",
      ["Courts can award damages or order performance.", "List remedies."],
    ),
    q1(
      "kcbus-f3-x1-04",
      "standard",
      "Hire purchase differs from outright purchase because:",
      mcq(
        [
          "It's always free",
          "Ownership transfers only after final payment",
          "No instalments",
          "Goods are rented forever",
        ],
        1,
      ),
      "Ownership transfers only after final payment",
      ["Hire purchase = instalments, ownership at end.", "Match type."],
    ),
    q1(
      "kcbus-f3-x1-05",
      "standard",
      "A void contract is:",
      mcq(
        [
          "Signed by two parties",
          "Illegal or impossible — no legal effect",
          "Oral agreement",
          "Expired contract",
        ],
        1,
      ),
      "Illegal or impossible — no legal effect",
      ["Void = never valid; voidable = avoidable.", "Match type."],
    ),
  ],
});

const tortLaw = makeConcept({
  slug: "tort-and-agency-law",
  title: "Tort and agency law",
  summary:
    "Describe tort law — negligence, nuisance, defamation — and agency relationships in business.",
  lesson: {
    objectives: [
      "Define tort and describe common torts",
      "Explain negligence and its elements",
      "Describe agency relationships",
    ],
    explanation: [
      "Tort is a civil wrong — wrongful act causing harm, leading to compensation. Unlike crime (prosecuted by state), tort is between individuals (victim sues wrongdoer). Common torts: negligence (failure to take reasonable care — slip on wet floor, careless driving), nuisance (unreasonable interference — noisy factory, pollution), defamation (false statements damaging reputation — libel written, slander spoken), trespass (unauthorised entry), and occupier's liability (duty to keep premises safe for visitors).",
      "Negligence elements: duty of care (duty to avoid harming others — e.g. drivers owe duty to road users), breach of duty (failed to meet standard of reasonable care), causation (breach caused the harm — but-for test), and damage (actual loss suffered). If all elements proven, defendant pays damages. Example: shop owner fails to mop spill → customer slips → owner negligent (duty to keep safe, breached, caused injury).",
      "Agency: principal-agent relationship — agent acts on behalf of principal. Types: express agency (appointed by agreement), implied agency (from conduct), agency by ratification (principal approves agent's unauthorised act), agency coupled with interest. Agent's duties: obey instructions, act honestly, not delegate, account for money. Principal's duties: compensate agent, indemnify against losses, not prevent agent's work. Principal is liable for agent's acts within authority — 'respondeat superior' (employer answers for employee). Agency is crucial in business — sales reps, brokers, distributors, employees.",
    ],
    keyFacts: [
      {
        title: "Tort",
        statement: "Civil wrong — victim sues for compensation.",
      },
      {
        title: "Negligence",
        statement: "Failure of reasonable care causing harm.",
      },
      {
        title: "Agency",
        statement: "Agent acts for principal — principal liable.",
      },
    ],
    workedExample: {
      problem: "Is a driver who hits a pedestrian negligent?",
      steps: [
        "Duty: drivers owe care to road users.",
        "Breach: careless driving; causation; damage.",
      ],
      answer:
        "Yes — driver breached duty of care causing harm — liable in negligence.",
    },
    commonMistakes: [
      "Confusing tort and crime — tort is civil, crime is state prosecution",
      "Thinking employers aren't liable for employees — respondeat superior",
    ],
    realLifeLink:
      "Kenyan businesses face tort claims — slip-and-fall cases in shops are common.",
  },
  principles: [
    {
      kind: "definition",
      title: "Tort",
      statement: "Civil wrong causing harm — leads to compensation.",
    },
    {
      kind: "definition",
      title: "Agency",
      statement: "Relationship where agent acts for principal.",
    },
  ],
  questions: [
    q1(
      "kcbus-f3-x1-06",
      "foundation",
      "A tort is:",
      mcq(
        ["A crime", "A civil wrong causing harm", "A contract type", "A tax"],
        1,
      ),
      "A civil wrong causing harm",
      ["Tort = civil liability, not criminal.", "Match definition."],
    ),
    q1(
      "kcbus-f3-x1-07",
      "foundation",
      "Negligence requires proving:",
      mcq(
        [
          "Only damage",
          "Duty of care, breach, causation and damage",
          "Only breach",
          "Only intent",
        ],
        1,
      ),
      "Duty of care, breach, causation and damage",
      ["All four elements needed.", "Match elements."],
    ),
    q1(
      "kcbus-f3-x1-08",
      "standard",
      "State two common torts.",
      text([
        "Negligence",
        "Nuisance",
        "Defamation",
        "Trespass",
        "Occupier's liability",
        "Assault",
      ]),
      "Any two.",
      ["Negligence, nuisance, defamation are common torts.", "List torts."],
    ),
    q1(
      "kcbus-f3-x1-09",
      "standard",
      "In agency, the principal is liable for agent's acts because:",
      mcq(
        [
          "Agent is always wrong",
          "Agent acts within authority for principal — respondeat superior",
          "Principal is rich",
          "It's optional",
        ],
        1,
      ),
      "Agent acts within authority for principal — respondeat superior",
      ["Employer answers for employee's acts.", "Match principle."],
    ),
    q1(
      "kcbus-f3-x1-10",
      "standard",
      "Libel is defamation in:",
      mcq(["Spoken form", "Written form", "Gesture form", "Visual form"], 1),
      "Written form",
      ["Libel = written; slander = spoken.", "Match type."],
    ),
  ],
});

const transportOps = makeConcept({
  slug: "transport-operations",
  title: "Transport operations in business",
  summary:
    "Describe transport operations — freight handling, warehousing, inventory control and distribution logistics.",
  lesson: {
    objectives: [
      "Describe freight transport operations",
      "Explain warehousing functions",
      "Describe distribution logistics",
    ],
    explanation: [
      "Freight transport moves goods between businesses — modes chosen by cost, speed, distance, cargo type. Road transport (lorries, pickups) most flexible — door-to-door; rail for bulk long-distance; air for urgent/high-value; water for heavy bulk; pipeline for fluids. Transport costs include fuel, driver wages, vehicle maintenance, insurance, loading/unloading, and documentation (lorry waybills, certificates of origin). Businesses compare 'make or buy' — own fleet vs hire transporters.",
      "Warehousing stores goods between production and sale — functions: storage (protect from damage/weather), consolidation (combine small shipments into bulk), break-bulk (split bulk into smaller lots for distribution), processing (packaging, grading, value addition), inventory control (stock records, reorder levels). Types: public warehouses (charged storage — e.g. Kenya Ports Authority, private warehouses), bonded warehouses (for imports awaiting duty), cold storage (perishables — flowers, dairy, meat), and farm stores. Effective warehousing reduces losses, evens supply/demand, and enables bulk buying/selling.",
      "Distribution logistics coordinates movement from producer to consumer — channels (direct, through wholesalers/retailers/agents), inventory management (EOQ — economic order quantity, JIT — just-in-time), fleet management (route planning, vehicle tracking — GPS), and last-mile delivery (final leg to customer — costly in Kenya's informal settlements). Modern logistics uses technology — warehouse management systems, GPS tracking, mobile apps for delivery confirmation. Good logistics reduces costs and improves customer service — critical for competitiveness. Transport and warehousing are major cost centres — typically 15-25% of product price in Kenya.",
    ],
    keyFacts: [
      {
        title: "Warehousing",
        statement: "Storage, consolidation, break-bulk, processing.",
      },
      {
        title: "EOQ",
        statement: "Economic order quantity — optimal stock level.",
      },
      {
        title: "Logistics",
        statement: "Coordination of movement from producer to consumer.",
      },
    ],
    workedExample: {
      problem: "Why do businesses use warehouses?",
      steps: [
        "Storage protects goods.",
        "Consolidation reduces transport costs.",
      ],
      answer:
        "Warehouses store goods safely, consolidate shipments for cheaper transport, and enable bulk operations.",
    },
    commonMistakes: [
      "Thinking transport is just moving goods — includes documentation and insurance",
      "Overstocking — ties up capital and risks obsolescence",
    ],
    realLifeLink:
      "Kenya's flower industry depends on cold-chain logistics — flowers reach European markets fresh.",
  },
  principles: [
    {
      kind: "definition",
      title: "Warehouse",
      statement: "Facility storing goods between production and sale.",
    },
    {
      kind: "definition",
      title: "Logistics",
      statement: "Coordination of goods movement and storage.",
    },
  ],
  questions: [
    q1(
      "kcbus-f3-x1-11",
      "foundation",
      "A bonded warehouse is used for:",
      mcq(
        [
          "Domestic goods",
          "Imported goods awaiting duty payment",
          "Only perishables",
          "Government property",
        ],
        1,
      ),
      "Imported goods awaiting duty payment",
      ["Bonded = customs-controlled storage.", "Match type."],
    ),
    q1(
      "kcbus-f3-x1-12",
      "foundation",
      "EOQ stands for:",
      mcq(
        [
          "Every Order Quantity",
          "Economic Order Quantity",
          "Expected Order Value",
          "Export Order Quantity",
        ],
        1,
      ),
      "Economic Order Quantity",
      ["EOQ = optimal order size balancing costs.", "Match acronym."],
    ),
    q1(
      "kcbus-f3-x1-13",
      "standard",
      "State two functions of warehousing.",
      text([
        "Storage",
        "Consolidation of shipments",
        "Break-bulk distribution",
        "Processing/packaging",
        "Inventory control",
        "Value addition",
      ]),
      "Any two.",
      [
        "Warehouses store, consolidate, process and control stock.",
        "List functions.",
      ],
    ),
    q1(
      "kcbus-f3-x1-14",
      "standard",
      "Last-mile delivery refers to:",
      mcq(
        [
          "Shipping to port",
          "Final leg from distribution point to customer",
          "Long-distance transport",
          "Customs clearance",
        ],
        1,
      ),
      "Final leg from distribution point to customer",
      ["Last mile = most expensive delivery leg.", "Match term."],
    ),
    q1(
      "kcbus-f3-x1-15",
      "standard",
      "Cold storage is essential for:",
      mcq(
        ["Grain", "Perishables — flowers, dairy, meat", "Books", "Machinery"],
        1,
      ),
      "Perishables — flowers, dairy, meat",
      ["Refrigeration preserves perishable goods.", "Match use."],
    ),
  ],
});

const insuranceOps = makeConcept({
  slug: "insurance-operations",
  title: "Insurance operations",
  summary:
    "Describe insurance operations — underwriting, claims, actuarial science and reinsurance.",
  lesson: {
    objectives: [
      "Explain underwriting and risk assessment",
      "Describe the claims process",
      "Explain actuarial science and reinsurance",
    ],
    explanation: [
      "Underwriting is the insurer's evaluation of risk before issuing policy — assessing probability and cost of claims. Factors: age, health, occupation, property value/location, driving record (motor), claims history. Underwriter decides: accept (issue policy), decline (too risky), or accept with conditions (higher premium, exclusions, deductible). Premium = expected claims cost + expenses + profit margin + contingency reserve.",
      "Claims process: policyholder reports loss → insurer verifies (investigation, police report for accidents, medical reports for life/health) → assessment (is claim covered? within policy terms? not excluded?) → settlement (payment to insured or third party — motor third-party pays victim directly) or rejection (with reasons). Fraudulent claims are a major problem — staged accidents, inflated losses. Insurers use investigators and databases to detect fraud. Claims ratio = claims paid ÷ premiums received — must stay below ~70-80% for profitability.",
      "Actuarial science uses mathematics/statistics to assess risk — calculating premiums, reserves, pension funds. Actuaries analyse mortality tables, accident statistics, investment returns. Reinsurance: insurers transfer part of risk to other insurers (reinsurers) — protects against catastrophic losses (e.g. major fire, flood affecting many policyholders) and large claims. Kenya Reinsurance Corporation is the national reinsurer. IRA (Insurance Regulatory Authority) regulates insurers — solvency requirements, policyholder protection fund, market conduct rules.",
    ],
    keyFacts: [
      {
        title: "Underwriting",
        statement: "Risk assessment before issuing policy.",
      },
      {
        title: "Claims ratio",
        statement: "Claims ÷ premiums — profitability measure.",
      },
      {
        title: "Reinsurance",
        statement: "Insurers transferring risk to other insurers.",
      },
    ],
    workedExample: {
      problem: "Why do insurers investigate claims?",
      steps: [
        "Verify loss is genuine and covered.",
        "Detect fraud — staged accidents etc.",
      ],
      answer:
        "Investigation verifies claims and detects fraud — protects insurer and honest policyholders.",
    },
    commonMistakes: [
      "Thinking all claims are paid — exclusions and fraud checks apply",
      "Confusing premium and claim — premium is upfront, claim is payout",
    ],
    realLifeLink:
      "Kenya Re insures local insurers — protects against catastrophic events.",
  },
  principles: [
    {
      kind: "definition",
      title: "Underwriting",
      statement: "Evaluation of risk determining policy terms.",
    },
    {
      kind: "definition",
      title: "Reinsurance",
      statement: "Risk transfer between insurance companies.",
    },
  ],
  questions: [
    q1(
      "kcbus-f3-x1-16",
      "foundation",
      "Underwriting is:",
      mcq(
        [
          "Paying claims",
          "Assessing risk before issuing policy",
          "Selling insurance",
          "Writing policies only",
        ],
        1,
      ),
      "Assessing risk before issuing policy",
      ["Underwriter evaluates and prices risk.", "Match term."],
    ),
    q1(
      "kcbus-f3-x1-17",
      "foundation",
      "Claims ratio measures:",
      mcq(
        [
          "Profit",
          "Claims paid ÷ premiums received",
          "Number of policies",
          "Customer satisfaction",
        ],
        1,
      ),
      "Claims paid ÷ premiums received",
      ["Ratio shows claims cost vs income.", "Match formula."],
    ),
    q1(
      "kcbus-f3-x1-18",
      "standard",
      "State two steps in the claims process.",
      text([
        "Report loss",
        "Verification/investigation",
        "Assessment of coverage",
        "Settlement or rejection",
        "Fraud detection",
        "Documentation review",
      ]),
      "Any two.",
      ["Claims go through verification to settlement.", "List steps."],
    ),
    q1(
      "kcbus-f3-x1-19",
      "standard",
      "Reinsurance protects insurers against:",
      mcq(
        [
          "Normal claims",
          "Catastrophic losses and large claims",
          "Premium increases",
          "Competition",
        ],
        1,
      ),
      "Catastrophic losses and large claims",
      ["Reinsurance spreads risk of huge losses.", "Match purpose."],
    ),
    q1(
      "kcbus-f3-x1-20",
      "standard",
      "Actuaries use mathematics to:",
      mcq(
        [
          "Sell policies",
          "Assess risk — premiums, reserves, pensions",
          "Investigate fraud",
          "Process claims",
        ],
        1,
      ),
      "Assess risk — premiums, reserves, pensions",
      ["Actuarial science = risk mathematics.", "Match role."],
    ),
  ],
});

const internationalBusiness = makeConcept({
  slug: "international-business",
  title: "International business",
  summary:
    "Describe international business — exports, imports, trade agreements, exchange rates and multinational companies.",
  lesson: {
    objectives: [
      "Differentiate exports and imports",
      "Describe trade agreements and tariffs",
      "Explain exchange rates and MNCs",
    ],
    explanation: [
      "International business involves cross-border trade and investment. Exports — goods/services sold abroad (Kenya exports tea, coffee, flowers, vegetables); imports — goods/services bought from abroad (Kenya imports oil, machinery, vehicles, electronics). Balance of trade = exports - imports; deficit when imports exceed exports. Kenya runs trade deficit — imports more than exports.",
      "Trade agreements: free trade areas (EAC — East African Community, COMESA — Common Market for Eastern and Southern Africa, AfCFTA — African Continental Free Trade Area 2021), customs unions (EAC common external tariff), bilateral agreements. Tariffs — taxes on imports (protect local industry, raise revenue); quotas — limits on quantities; non-tariff barriers — standards, regulations. Kenya benefits from EAC market access but faces competition from imports.",
      "Exchange rates: value of one currency in another — KES per USD. Appreciation — currency gains value (imports cheaper, exports harder); depreciation — loses value (exports cheaper, imports expensive). Kenya shilling has depreciated — imports costly, inflation pressure. Multinational companies (MNCs) — firms operating in multiple countries (Unilever, Toyota, Coca-Cola) — benefit from economies of scale, market access, but raise concerns about profit repatriation and market dominance. Foreign direct investment (FDI) — foreign companies investing locally — creates jobs but may repatriate profits.",
    ],
    keyFacts: [
      {
        title: "Balance of trade",
        statement: "Exports minus imports — deficit if negative.",
      },
      {
        title: "EAC/COMESA",
        statement: "Regional trade agreements Kenya belongs to.",
      },
      {
        title: "Exchange rate",
        statement: "Currency value — affects import/export prices.",
      },
    ],
    workedExample: {
      problem: "How does shilling depreciation affect Kenyan businesses?",
      steps: [
        "Imports become more expensive (oil, machinery).",
        "Exports become cheaper abroad — more competitive.",
      ],
      answer:
        "Depreciation makes imports costly but exports cheaper — mixed effect depending on import content.",
    },
    commonMistakes: [
      "Confusing trade deficit and debt — different concepts",
      "Thinking tariffs always help — may invite retaliation",
    ],
    realLifeLink:
      "Kenya's flower exports depend on exchange rates — weak shilling helps competitiveness.",
  },
  principles: [
    {
      kind: "definition",
      title: "Balance of trade",
      statement: "Difference between exports and imports.",
    },
    {
      kind: "definition",
      title: "Foreign direct investment",
      statement: "Foreign company investing in local economy.",
    },
  ],
  questions: [
    q1(
      "kcbus-f3-x1-21",
      "foundation",
      "A trade deficit occurs when:",
      mcq(
        [
          "Exports exceed imports",
          "Imports exceed exports",
          "No trade",
          "Only services traded",
        ],
        1,
      ),
      "Imports exceed exports",
      ["Deficit = imports > exports.", "Match term."],
    ),
    q1(
      "kcbus-f3-x1-22",
      "foundation",
      "EAC stands for:",
      mcq(
        [
          "East African Community",
          "European African Council",
          "Eastern Agricultural Commission",
          "Economic Alliance of Countries",
        ],
        0,
      ),
      "East African Community",
      ["Kenya's regional trade bloc.", "Match acronym."],
    ),
    q1(
      "kcbus-f3-x1-23",
      "standard",
      "State two benefits of regional trade agreements.",
      text([
        "Larger market access",
        "Reduced tariffs",
        "Economies of scale",
        "Increased competition",
        "Investment attraction",
        "Political cooperation",
      ]),
      "Any two.",
      ["Agreements expand markets and reduce barriers.", "List benefits."],
    ),
    q1(
      "kcbus-f3-x1-24",
      "standard",
      "If the shilling depreciates, Kenyan imports become:",
      mcq(["Cheaper", "More expensive", "Unchanged", "Free"], 1),
      "More expensive",
      ["Weaker currency = costlier imports.", "Match effect."],
    ),
    q1(
      "kcbus-f3-x1-25",
      "standard",
      "Foreign Direct Investment (FDI) is:",
      mcq(
        [
          "Only portfolio investment",
          "Foreign company investing in local operations",
          "Export of goods",
          "Foreign aid",
        ],
        1,
      ),
      "Foreign company investing in local operations",
      ["FDI = foreign firms establishing local operations.", "Match term."],
    ),
  ],
});

export const kcseBusF3Extra: StrandSeed[] = [
  {
    slug: "extra-business-f3",
    title: "Extra Business F3",
    subStrands: [
      {
        slug: "contract-law",
        title: "Contract law",
        description: "Elements, types, remedies for breach.",
        concepts: [contractLaw],
      },
      {
        slug: "tort-agency",
        title: "Tort and agency",
        description: "Negligence, nuisance, defamation, agency relationships.",
        concepts: [tortLaw],
      },
      {
        slug: "transport-insurance",
        title: "Transport and insurance",
        description: "Freight, warehousing, logistics, underwriting, claims.",
        concepts: [transportOps, insuranceOps],
      },
      {
        slug: "international-business",
        title: "International business",
        description: "Trade, agreements, exchange rates, MNCs.",
        concepts: [internationalBusiness],
      },
    ],
  },
];
