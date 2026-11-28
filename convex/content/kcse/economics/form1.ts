import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseEcoF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 Economics — old 8-4-4 syllabus.
 * Covers: basic economic problems, factors of production,
 * production possibility curve, demand and supply. */

/* ------------------------------------------------------------------ */
/* Basic economic problems                                             */
/* ------------------------------------------------------------------ */

const basicProblems = makeConcept({
  slug: "basic-economic-problems",
  title: "Basic economic problems",
  summary:
    "Define economics, describe the economic agents and explain the fundamental economic problem of scarcity.",
  lesson: {
    objectives: [
      "Define economics and economic agents",
      "Explain scarcity, choice and opportunity cost",
      "Describe the central economic questions",
    ],
    explanation: [
      "Economics is the study of how individuals, firms and governments allocate scarce resources among competing needs. Economic agents are households (consumers), firms (producers) and the government. Each makes decisions about what to produce, how to produce and for whom to produce.",
      "Scarcity means resources are limited while wants are unlimited — the fundamental economic problem. Because of scarcity, choices must be made. Every choice involves opportunity cost — the next best alternative forgone. A student choosing university over work forgoes wages; a farmer choosing maize over beans forgoes bean income.",
      "The three central economic questions are: What to produce? (which goods/services), How to produce? (which methods/resources), and For whom to produce? (which consumers benefit). Different economic systems answer these differently — market economies rely on demand and supply; command economies rely on government planning.",
    ],
    keyFacts: [
      {
        title: "Economics",
        statement:
          "Study of how scarce resources are allocated among competing needs.",
      },
      {
        title: "Opportunity cost",
        statement: "The next best alternative forgone when making a choice.",
      },
      {
        title: "Central questions",
        statement: "What to produce? How to produce? For whom to produce?",
      },
    ],
    workedExample: {
      problem:
        "A farmer has one acre and can grow either maize (earning KSh 50,000) or beans (earning KSh 30,000). What is the opportunity cost of choosing maize?",
      steps: [
        "Choosing maize means giving up beans.",
        "Opportunity cost = next best alternative forgone.",
        "The next best alternative is beans earning KSh 30,000.",
      ],
      answer: "KSh 30,000 — the income forgone from not growing beans.",
    },
    commonMistakes: [
      "Confusing scarcity with shortage — scarcity is permanent, shortage is temporary",
      "Thinking opportunity cost is money spent — it's the forgone alternative",
      "Believing all wants can be satisfied — scarcity forces choices",
    ],
    realLifeLink:
      "Every Kenyan household faces scarcity — limited income must cover food, school fees, rent and healthcare.",
  },
  principles: [
    {
      kind: "definition",
      title: "Economics",
      statement:
        "The study of how scarce resources are allocated among competing needs.",
    },
    {
      kind: "definition",
      title: "Opportunity cost",
      statement: "The next best alternative forgone when a choice is made.",
    },
    {
      kind: "principle",
      title: "Scarcity",
      statement:
        "Resources are limited while wants are unlimited — choices are necessary.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-econ-prob-1",
      difficulty: "foundation",
      prompt: "Economics is best described as:",
      answer: {
        type: "mcq",
        options: [
          "The study of money only",
          "The study of how scarce resources are allocated",
          "The study of business only",
          "The study of government only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The study of how scarce resources are allocated",
      steps: [
        s(
          "Economics studies choices under scarcity — resources are limited, wants unlimited.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-prob-2",
      difficulty: "foundation",
      prompt: "Opportunity cost is:",
      answer: {
        type: "mcq",
        options: [
          "The money spent on a choice",
          "The next best alternative forgone",
          "The total cost of production",
          "The price of a good",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The next best alternative forgone",
      steps: [
        s(
          "Opportunity cost is what you give up — the next best alternative.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-prob-3",
      difficulty: "standard",
      prompt: "State the three central economic questions.",
      answer: {
        type: "text",
        accepted: ["What to produce", "How to produce", "For whom to produce"],
      },
      finalAnswer: "What to produce? How to produce? For whom to produce?",
      steps: [
        s(
          "Society must decide what goods to produce, how to produce them, and who gets them.",
          "Recall the three questions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-prob-4",
      difficulty: "standard",
      prompt:
        "A student chooses to work for a year instead of attending university. If university would have led to a KSh 100,000 job and work pays KSh 60,000, what is the opportunity cost?",
      answer: {
        type: "numeric",
        value: 40000,
      },
      finalAnswer: "KSh 40,000",
      steps: [
        s(
          "Opportunity cost = difference between chosen and forgone alternatives.",
          "Apply opportunity cost concept.",
          "M1",
        ),
        s(
          "KSh 100,000 - KSh 60,000 = KSh 40,000 forgone income.",
          "Calculate the difference.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Factors of production                                                */
/* ------------------------------------------------------------------ */

const factorsProduction = makeConcept({
  slug: "factors-of-production",
  title: "Factors of production",
  summary:
    "Identify the factors of production — land, labour, capital and enterprise — and their rewards.",
  lesson: {
    objectives: [
      "Identify the four factors of production",
      "Describe the reward for each factor",
      "Explain how factors combine in production",
    ],
    explanation: [
      "Factors of production are the resources used to produce goods and services. Land includes all natural resources — soil, water, minerals, forests. Its reward is rent. Labour is human effort — physical and mental work; its reward is wages or salaries. Capital is man-made resources used in production — tools, machines, buildings; its reward is interest. Enterprise is the organisation and risk-taking by entrepreneurs; its reward is profit.",
      "Land is fixed in supply — it cannot be created. Labour can be improved through education and training — human capital. Capital accumulates through saving and investment. Enterprise combines the other factors — the entrepreneur identifies opportunities, organises resources and bears risk.",
      "In Kenya, agriculture uses land (farms), labour (farm workers), capital (tractors, tools) and enterprise (the farmer). Manufacturing combines factory buildings (capital), workers (labour), raw materials (land-derived) and management (enterprise). All production requires combining these factors.",
    ],
    keyFacts: [
      {
        title: "Land",
        statement: "Natural resources — soil, water, minerals; reward = rent.",
      },
      {
        title: "Labour",
        statement:
          "Human effort — physical and mental; reward = wages/salaries.",
      },
      {
        title: "Capital & enterprise",
        statement:
          "Capital = man-made tools/machines (interest); enterprise = organisation/risk (profit).",
      },
    ],
    workedExample: {
      problem:
        "A farmer uses a tractor, hires workers and owns land to grow maize. Identify the factors of production and their rewards.",
      steps: [
        "Land = the farm — earns rent.",
        "Labour = workers — earn wages.",
        "Capital = tractor — earns interest; enterprise = farmer — earns profit.",
      ],
      answer:
        "Land (rent), labour (wages), capital (interest), enterprise (profit).",
    },
    commonMistakes: [
      "Confusing capital with money — capital is man-made productive resources",
      "Thinking land means only soil — it includes all natural resources",
      "Believing enterprise is a physical resource — it's organisation and risk-taking",
    ],
    realLifeLink:
      "Kenya's tea industry combines land (tea estates), labour (pickers), capital (factories) and enterprise (tea companies).",
  },
  principles: [
    {
      kind: "definition",
      title: "Factors of production",
      statement:
        "Land, labour, capital and enterprise — resources used to produce goods and services.",
    },
    {
      kind: "convention",
      title: "Factor rewards",
      statement:
        "Land → rent; labour → wages/salaries; capital → interest; enterprise → profit.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-econ-factors-1",
      difficulty: "foundation",
      prompt: "Which is NOT a factor of production?",
      answer: {
        type: "mcq",
        options: ["Land", "Labour", "Money", "Capital"],
        correctIndex: 2,
      },
      finalAnswer: "Money",
      steps: [
        s(
          "Money is a medium of exchange, not a factor — land, labour, capital and enterprise are the factors.",
          "Identify the non-factor.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-factors-2",
      difficulty: "foundation",
      prompt: "The reward for land is:",
      answer: {
        type: "mcq",
        options: ["Wages", "Interest", "Rent", "Profit"],
        correctIndex: 2,
      },
      finalAnswer: "Rent",
      steps: [
        s(
          "Land earns rent; labour earns wages; capital earns interest; enterprise earns profit.",
          "Match factor to reward.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-factors-3",
      difficulty: "standard",
      prompt: "State the four factors of production and their rewards.",
      answer: {
        type: "text",
        accepted: [
          "Land — rent",
          "Labour — wages/salaries",
          "Capital — interest",
          "Enterprise — profit",
        ],
      },
      finalAnswer:
        "Land (rent), labour (wages), capital (interest), enterprise (profit).",
      steps: [
        s(
          "Land earns rent; labour earns wages or salaries.",
          "First two factors.",
          "A1",
        ),
        s(
          "Capital earns interest; enterprise (entrepreneurship) earns profit.",
          "Last two factors.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-factors-4",
      difficulty: "standard",
      prompt: "Explain why capital is different from money.",
      answer: {
        type: "text",
        accepted: [
          "Capital is man-made productive resources (tools, machines)",
          "Money is a medium of exchange, not directly productive",
          "Capital is used in production; money facilitates exchange",
          "Capital earns interest; money does not produce",
        ],
      },
      finalAnswer:
        "Capital is man-made productive resources (machines, tools) used in production; money is a medium of exchange, not directly productive.",
      steps: [
        s(
          "Capital = tools, machines, buildings — directly used in production.",
          "Capital definition.",
          "A1",
        ),
        s(
          "Money = medium of exchange — it facilitates transactions but doesn't produce.",
          "Money vs capital distinction.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Production possibility curve                                        */
/* ------------------------------------------------------------------ */

const ppc = makeConcept({
  slug: "production-possibility-curve",
  title: "Production possibility curve",
  summary:
    "Explain the production possibility curve — scarcity, choice, opportunity cost and economic growth.",
  lesson: {
    objectives: [
      "Explain the production possibility curve (PPC)",
      "Describe points on, inside and outside the PPC",
      "Explain how PPC illustrates scarcity, choice and growth",
    ],
    explanation: [
      "The PPC shows the maximum combinations of two goods an economy can produce with given resources and technology. Points on the curve = full efficiency (all resources fully used); points inside = inefficiency (unused resources); points outside = unattainable with current resources.",
      "The PPC slopes downward because producing more of one good requires producing less of another — resources are scarce. The slope represents opportunity cost — moving along the curve shows the trade-off. The curve is typically bowed outward (concave to origin) because resources are not perfectly adaptable — increasing opportunity costs.",
      "Economic growth shifts the PPC outward — more resources or better technology increases productive capacity. Points inside the curve can move to the curve through better resource utilisation. The PPC illustrates the three central questions — what to produce (position on curve), how to produce (efficiency), and for whom (distribution not shown).",
    ],
    keyFacts: [
      {
        title: "PPC",
        statement:
          "Shows maximum combinations of two goods with given resources and technology.",
      },
      {
        title: "Points on curve",
        statement:
          "On curve = efficient; inside = inefficient; outside = unattainable.",
      },
      {
        title: "Growth",
        statement:
          "Economic growth shifts PPC outward — more resources or better technology.",
      },
    ],
    workedExample: {
      problem:
        "An economy produces only maize and beans. Point A is on the PPC, Point B is inside, Point C is outside. What does each point mean?",
      steps: [
        "Point A (on curve) = maximum efficient production.",
        "Point B (inside) = producing below capacity — resources underused.",
        "Point C (outside) = unattainable with current resources.",
      ],
      answer:
        "A = efficient; B = inefficient (unused resources); C = unattainable.",
    },
    commonMistakes: [
      "Thinking PPC is straight line — it's usually bowed outward (increasing opportunity cost)",
      "Confusing points inside and on curve — inside means inefficient",
      "Believing PPC shows all goods — it shows only two",
    ],
    realLifeLink:
      "Kenya's PPC shifts outward with investment in infrastructure, education and technology — expanding production possibilities.",
  },
  principles: [
    {
      kind: "definition",
      title: "PPC",
      statement:
        "Production Possibility Curve — maximum combinations of two goods with given resources.",
    },
    {
      kind: "principle",
      title: "Opportunity cost on PPC",
      statement:
        "Moving along the PPC shows the trade-off — more of one good means less of another.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-econ-ppc-1",
      difficulty: "foundation",
      prompt: "A point inside the PPC represents:",
      answer: {
        type: "mcq",
        options: [
          "Maximum efficiency",
          "Inefficiency — unused resources",
          "Economic growth",
          "Unattainable production",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Inefficiency — unused resources",
      steps: [
        s(
          "Inside the curve = resources underused; on curve = efficient; outside = unattainable.",
          "Match point to position.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-ppc-2",
      difficulty: "foundation",
      prompt: "The PPC slopes downward because:",
      answer: {
        type: "mcq",
        options: [
          "Resources are unlimited",
          "Producing more of one good requires less of another",
          "Technology is fixed",
          "Demand is constant",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Producing more of one good requires less of another",
      steps: [
        s(
          "Scarcity forces trade-offs — more of one good means less of another.",
          "Match slope to scarcity.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-ppc-3",
      difficulty: "standard",
      prompt:
        "State two ways an economy can move from inside the PPC to the curve.",
      answer: {
        type: "text",
        accepted: [
          "Use idle resources (labour, capital)",
          "Improve efficiency and reduce waste",
          "Better resource allocation",
          "Increased production",
        ],
      },
      finalAnswer:
        "Use idle resources and improve efficiency — move from inefficiency to full capacity.",
      steps: [
        s(
          "Unemployed labour and idle capital can be put to work.",
          "Resource utilisation.",
          "A1",
        ),
        s(
          "Reducing waste and improving efficiency increases output.",
          "Efficiency improvement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-ppc-4",
      difficulty: "standard",
      prompt: "Explain how economic growth is shown on a PPC.",
      answer: {
        type: "text",
        accepted: [
          "PPC shifts outward",
          "More resources or better technology",
          "Increased production capacity",
          "Previously unattainable points become attainable",
        ],
      },
      finalAnswer:
        "Economic growth shifts the PPC outward — more resources or technology increases productive capacity.",
      steps: [
        s(
          "Growth = more resources (labour, capital) or better technology.",
          "Growth causes.",
          "A1",
        ),
        s(
          "Outward shift means previously unattainable production is now possible.",
          "PPC shift meaning.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Demand                                                              */
/* ------------------------------------------------------------------ */

const demand = makeConcept({
  slug: "demand",
  title: "Demand",
  summary:
    "Explain demand, the law of demand and factors affecting demand for goods and services.",
  lesson: {
    objectives: [
      "Define demand and distinguish it from quantity demanded",
      "Explain the law of demand",
      "Identify factors affecting demand",
    ],
    explanation: [
      "Demand is the quantity of a good or service that consumers are willing and able to buy at various prices over a period. Quantity demanded is the amount bought at a specific price. Demand is a relationship between price and quantity — shown by a demand curve sloping downward.",
      "The law of demand states: as price increases, quantity demanded decreases, and vice versa — ceteris paribus (other things equal). This happens because: substitution effect (consumers switch to cheaper alternatives) and income effect (higher prices reduce real purchasing power).",
      "Factors affecting demand (shift the demand curve): consumer income (normal goods — demand rises with income; inferior goods — demand falls), prices of related goods (substitutes — if price of tea rises, coffee demand rises; complements — if price of sugar rises, tea demand falls), tastes and preferences, population size, expectations and government policies (taxes, subsidies).",
    ],
    keyFacts: [
      {
        title: "Law of demand",
        statement:
          "As price increases, quantity demanded decreases (ceteris paribus).",
      },
      {
        title: "Demand vs quantity demanded",
        statement:
          "Demand = relationship; quantity demanded = amount at one price.",
      },
      {
        title: "Demand shifters",
        statement:
          "Income, related goods' prices, tastes, population, expectations.",
      },
    ],
    workedExample: {
      problem:
        "If the price of sugar rises, what happens to demand for tea? Explain.",
      steps: [
        "Tea and sugar are complements — used together.",
        "Higher sugar price makes tea drinking more expensive overall.",
        "Demand for tea decreases — demand curve shifts left.",
      ],
      answer:
        "Demand for tea decreases — sugar and tea are complements; higher sugar price reduces tea consumption.",
    },
    commonMistakes: [
      "Confusing demand and quantity demanded — demand shifts, quantity demanded moves along",
      "Thinking demand always increases with income — inferior goods behave differently",
      "Ignoring complements — related goods' prices affect demand",
    ],
    realLifeLink:
      "When fuel prices rise in Kenya, demand for public transport increases as people substitute away from private vehicles.",
  },
  principles: [
    {
      kind: "law",
      title: "Law of demand",
      statement:
        "As price increases, quantity demanded decreases — ceteris paribus.",
    },
    {
      kind: "definition",
      title: "Demand",
      statement:
        "Quantity of a good consumers are willing and able to buy at various prices over time.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-econ-demand-1",
      difficulty: "foundation",
      prompt: "The law of demand states:",
      answer: {
        type: "mcq",
        options: [
          "Price and demand move together",
          "As price increases, quantity demanded decreases",
          "Demand is constant regardless of price",
          "Quantity demanded always increases with price",
        ],
        correctIndex: 1,
      },
      finalAnswer: "As price increases, quantity demanded decreases",
      steps: [
        s(
          "Law of demand: price up → quantity demanded down (ceteris paribus).",
          "State the law.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-demand-2",
      difficulty: "foundation",
      prompt: "Which is a factor that can shift the demand curve?",
      answer: {
        type: "mcq",
        options: [
          "Price of the good",
          "Consumer income",
          "Quantity demanded",
          "The good's own price",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Consumer income",
      steps: [
        s(
          "Income shifts demand curve; price changes move along it.",
          "Distinguish shifter from movement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-demand-3",
      difficulty: "standard",
      prompt: "State two factors that increase demand for a normal good.",
      answer: {
        type: "text",
        accepted: [
          "Increase in consumer income",
          "Increase in population",
          "Favourable change in tastes",
          "Decrease in price of a complement",
        ],
      },
      finalAnswer:
        "Any two: higher income; larger population; favourable tastes; lower complement price.",
      steps: [
        s(
          "Higher income increases demand for normal goods.",
          "Income effect.",
          "A1",
        ),
        s(
          "Larger population, favourable tastes and cheaper complements also increase demand.",
          "Other shifters.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-demand-4",
      difficulty: "standard",
      prompt:
        "Explain the difference between a movement along and a shift of the demand curve.",
      answer: {
        type: "text",
        accepted: [
          "Movement along = change in quantity demanded due to price change",
          "Shift = change in demand due to other factors",
          "Movement is caused by price; shift by income, tastes, etc.",
          "Movement stays on same curve; shift moves to new curve",
        ],
      },
      finalAnswer:
        "Movement along the curve is caused by the good's own price change; a shift is caused by other factors (income, tastes, related goods).",
      steps: [
        s(
          "Price change → movement along the same demand curve.",
          "Price effect.",
          "A1",
        ),
        s(
          "Other factors (income, tastes, related goods) → shift to a new curve.",
          "Shifter effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Supply                                                              */
/* ------------------------------------------------------------------ */

const supply = makeConcept({
  slug: "supply",
  title: "Supply",
  summary:
    "Explain supply, the law of supply and factors affecting supply of goods and services.",
  lesson: {
    objectives: [
      "Define supply and distinguish it from quantity supplied",
      "Explain the law of supply",
      "Identify factors affecting supply",
    ],
    explanation: [
      "Supply is the quantity of a good or service that producers are willing and able to offer for sale at various prices over a period. Quantity supplied is the amount offered at a specific price. Supply is shown by a supply curve sloping upward.",
      "The law of supply states: as price increases, quantity supplied increases, and vice versa — ceteris paribus. Producers supply more at higher prices because higher prices mean higher potential profit and justify increased production costs.",
      "Factors affecting supply (shift the supply curve): prices of factors of production (wages, raw materials, rent — higher costs reduce supply), technology (improves efficiency, increases supply), number of producers (more producers = more supply), taxes and subsidies (taxes reduce supply, subsidies increase), weather/natural factors (drought reduces agricultural supply), and expectations (producers may withhold supply expecting higher prices).",
    ],
    keyFacts: [
      {
        title: "Law of supply",
        statement:
          "As price increases, quantity supplied increases (ceteris paribus).",
      },
      {
        title: "Supply curve",
        statement: "Slopes upward — higher price, higher quantity supplied.",
      },
      {
        title: "Supply shifters",
        statement:
          "Factor costs, technology, number of producers, taxes, weather.",
      },
    ],
    workedExample: {
      problem:
        "If wages for farm workers increase, what happens to the supply of maize? Explain.",
      steps: [
        "Wages are a factor of production — labour cost.",
        "Higher wages increase production costs.",
        "At each price, producers supply less — supply curve shifts left.",
      ],
      answer:
        "Supply of maize decreases — higher labour costs reduce profitability, shifting supply left.",
    },
    commonMistakes: [
      "Confusing supply and quantity supplied — supply shifts, quantity supplied moves along",
      "Thinking supply always increases with price — only quantity supplied does",
      "Ignoring factor costs — they strongly affect supply",
    ],
    realLifeLink:
      "Drought in Kenya reduces maize supply — shifting supply left and raising prices for consumers.",
  },
  principles: [
    {
      kind: "law",
      title: "Law of supply",
      statement:
        "As price increases, quantity supplied increases — ceteris paribus.",
    },
    {
      kind: "definition",
      title: "Supply",
      statement:
        "Quantity of a good producers are willing and able to offer at various prices over time.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-econ-supply-1",
      difficulty: "foundation",
      prompt: "The law of supply states:",
      answer: {
        type: "mcq",
        options: [
          "As price increases, quantity supplied decreases",
          "As price increases, quantity supplied increases",
          "Supply is constant regardless of price",
          "Quantity supplied always decreases with price",
        ],
        correctIndex: 1,
      },
      finalAnswer: "As price increases, quantity supplied increases",
      steps: [
        s(
          "Law of supply: price up → quantity supplied up (ceteris paribus).",
          "State the law.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-supply-2",
      difficulty: "foundation",
      prompt: "Which is a factor that can shift the supply curve?",
      answer: {
        type: "mcq",
        options: [
          "Price of the good",
          "Technology",
          "Quantity supplied",
          "Consumer demand",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Technology",
      steps: [
        s(
          "Technology shifts supply curve; price changes move along it.",
          "Distinguish shifter from movement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-supply-3",
      difficulty: "standard",
      prompt: "State two factors that increase supply of a good.",
      answer: {
        type: "text",
        accepted: [
          "Lower costs of factors of production",
          "Improved technology",
          "Increase in number of producers",
          "Government subsidies",
        ],
      },
      finalAnswer:
        "Any two: lower factor costs; better technology; more producers; subsidies.",
      steps: [
        s(
          "Lower wages, raw material costs or rent increase supply.",
          "Cost effect.",
          "A1",
        ),
        s(
          "Technology, more producers and subsidies also increase supply.",
          "Other shifters.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-supply-4",
      difficulty: "standard",
      prompt: "Explain why the supply curve slopes upward.",
      answer: {
        type: "text",
        accepted: [
          "Higher prices mean higher potential profit",
          "Producers are willing to supply more at higher prices",
          "Higher prices justify increased production costs",
          "Law of supply — price and quantity supplied move together",
        ],
      },
      finalAnswer:
        "Higher prices increase potential profit — producers supply more at higher prices (law of supply).",
      steps: [
        s(
          "Higher prices mean more revenue per unit — more attractive to produce.",
          "Profit incentive.",
          "A1",
        ),
        s(
          "Higher prices justify using more expensive methods and resources.",
          "Cost justification.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Price determination                                                 */
/* ------------------------------------------------------------------ */

const priceDetermination = makeConcept({
  slug: "price-determination",
  title: "Price determination",
  summary:
    "Explain how demand and supply interact to determine equilibrium price and quantity.",
  lesson: {
    objectives: [
      "Explain equilibrium price and quantity",
      "Describe how price adjusts to eliminate shortages and surpluses",
      "Analyse shifts in demand and supply on equilibrium",
    ],
    explanation: [
      "Equilibrium occurs where demand equals supply — the quantity demanded equals quantity supplied at a single price. This is the market-clearing price — no shortage or surplus. The equilibrium price and quantity are determined by the interaction of demand and supply curves.",
      "If price is above equilibrium, quantity supplied exceeds quantity demanded — surplus. Producers lower prices to clear surplus. If price is below equilibrium, quantity demanded exceeds quantity supplied — shortage. Consumers bid up prices to get goods. Price adjusts until equilibrium is restored.",
      "Shifts in demand or supply change equilibrium. Increase in demand (demand curve shifts right) → higher price and quantity. Decrease in supply (supply curve shifts left) → higher price and lower quantity. When both shift, the net effect depends on relative magnitudes — e.g., demand up + supply up → quantity up, price ambiguous.",
    ],
    keyFacts: [
      {
        title: "Equilibrium",
        statement:
          "Where demand equals supply — market-clearing price and quantity.",
      },
      {
        title: "Surplus",
        statement:
          "Price above equilibrium — supply exceeds demand; price falls.",
      },
      {
        title: "Shortage",
        statement:
          "Price below equilibrium — demand exceeds supply; price rises.",
      },
    ],
    workedExample: {
      problem:
        "Demand for maize increases (good harvest fails) but supply stays constant. What happens to equilibrium price and quantity?",
      steps: [
        "Demand increases → demand curve shifts right.",
        "At original price, quantity demanded exceeds quantity supplied — shortage.",
        "Price rises and quantity increases until new equilibrium.",
      ],
      answer:
        "Both price and quantity increase — higher demand with constant supply raises equilibrium.",
    },
    commonMistakes: [
      "Thinking price is set by sellers only — it's determined by demand and supply",
      "Confusing equilibrium with maximum price — it's market-clearing",
      "Ignoring simultaneous shifts — both demand and supply can change",
    ],
    realLifeLink:
      "When Kenya's maize harvest fails, prices rise — demand exceeds supply until imports or next harvest restores equilibrium.",
  },
  principles: [
    {
      kind: "definition",
      title: "Equilibrium",
      statement:
        "Where quantity demanded equals quantity supplied — market-clearing price.",
    },
    {
      kind: "principle",
      title: "Price adjustment",
      statement:
        "Price adjusts to eliminate shortages and surpluses — restoring equilibrium.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-econ-price-1",
      difficulty: "foundation",
      prompt: "Equilibrium price is:",
      answer: {
        type: "mcq",
        options: [
          "The highest price sellers charge",
          "Where demand equals supply",
          "The lowest price buyers pay",
          "A fixed government price",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Where demand equals supply",
      steps: [
        s(
          "Equilibrium = market-clearing price where Qd = Qs.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-price-2",
      difficulty: "foundation",
      prompt: "If price is above equilibrium, there is a:",
      answer: {
        type: "mcq",
        options: ["Shortage", "Surplus", "Equilibrium", "Short supply"],
        correctIndex: 1,
      },
      finalAnswer: "Surplus",
      steps: [
        s(
          "High price → more supply than demand → surplus; price falls.",
          "Match price level to outcome.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-price-3",
      difficulty: "standard",
      prompt:
        "State what happens to equilibrium when demand increases and supply stays constant.",
      answer: {
        type: "text",
        accepted: [
          "Price increases",
          "Quantity increases",
          "New equilibrium at higher price and quantity",
          "Shortage occurs temporarily",
        ],
      },
      finalAnswer:
        "Both price and quantity increase — higher demand raises equilibrium.",
      steps: [
        s(
          "Demand increase → shortage at original price → price rises.",
          "Adjustment process.",
          "A1",
        ),
        s(
          "New equilibrium has higher price and higher quantity.",
          "Equilibrium outcome.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-econ-price-4",
      difficulty: "standard",
      prompt: "Explain why price falls when there is a surplus.",
      answer: {
        type: "text",
        accepted: [
          "Surplus means supply exceeds demand",
          "Producers lower prices to sell excess stock",
          "Competition forces prices down",
          "Price falls until equilibrium is restored",
        ],
      },
      finalAnswer:
        "Surplus → producers compete and lower prices → price falls until equilibrium is restored.",
      steps: [
        s(
          "Surplus = unsold goods — producers want to clear stock.",
          "Surplus problem.",
          "A1",
        ),
        s(
          "Lower prices attract buyers and reduce supply — restoring equilibrium.",
          "Adjustment mechanism.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseEconF1: GradeSeed = {
  subject: "kcse-economics",
  grade: 1,
  strands: [
    {
      slug: "basic-economic-problems",
      title: "Basic Economic Problems",
      subStrands: [
        {
          slug: "basic-economic-problems",
          title: "Basic economic problems",
          description:
            "Scarcity, choice, opportunity cost and central economic questions.",
          concepts: [basicProblems],
        },
        {
          slug: "factors-of-production",
          title: "Factors of production",
          description:
            "Land, labour, capital and enterprise with their rewards.",
          concepts: [factorsProduction],
        },
        {
          slug: "production-possibility-curve",
          title: "Production possibility curve",
          description: "PPC, efficiency, opportunity cost and economic growth.",
          concepts: [ppc],
        },
      ],
    },
    {
      slug: "markets",
      title: "Markets",
      subStrands: [
        {
          slug: "demand",
          title: "Demand",
          description: "Law of demand, demand curve and demand shifters.",
          concepts: [demand],
        },
        {
          slug: "supply",
          title: "Supply",
          description: "Law of supply, supply curve and supply shifters.",
          concepts: [supply],
        },
        {
          slug: "price-determination",
          title: "Price determination",
          description:
            "Equilibrium price, surplus, shortage and market adjustment.",
          concepts: [priceDetermination],
        },
      ],
    },
    ...kcseEcoF1Extra,
  ],
};
