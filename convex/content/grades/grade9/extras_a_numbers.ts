import type { ConceptSeed } from "../../types.ts";
import { makeConcept, makeQuestion } from "./_shared.ts";

const s = (working: string, reasoning: string, marks: string) => ({
  working,
  reasoning,
  marks,
});

const integers: ConceptSeed[] = [
  makeConcept({
    slug: "order-of-operations-integers",
    title: "Order of operations with integers",
    summary:
      "Evaluate expressions with brackets, powers, multiplication, division, addition and subtraction of signed integers in the correct order.",
    lesson: {
      objectives: [
        "State and apply the order of operations (BODMAS) to integer expressions",
        "Handle negative signs correctly in products, quotients and powers",
        "Evaluate fractions whose numerator and denominator contain operations",
      ],
      explanation: [
        "When an expression has several operations, mathematicians agree on one order so everyone gets the same answer: Brackets, Orders (powers), Division and Multiplication (left to right), then Addition and Subtraction (left to right). Without this agreement, $5+3\\times(-2)$ could mean $-4$ or $-1$.",
        "Signs need care. A negative number being multiplied or divided follows the sign rule: like signs give positive, unlike signs give negative. A power such as $(-2)^3$ means $(-2)\\times(-2)\\times(-2)=-8$, because an odd number of negative factors gives a negative result.",
        "For a fraction bar, work out the whole numerator and the whole denominator separately first, then divide. The bar acts like a pair of brackets around each part.",
      ],
      keyFacts: [
        {
          title: "BODMAS",
          statement:
            "Brackets, Orders, Division/Multiplication, Addition/Subtraction.",
        },
        {
          title: "Odd and even powers",
          statement:
            "A negative base raised to an odd power is negative; to an even power it is positive.",
        },
      ],
      workedExample: {
        problem: "Evaluate $12-(-3)\\times4+(-8)\\div2$.",
        steps: [
          "Multiply and divide first: $(-3)\\times4=-12$ and $(-8)\\div2=-4$.",
          "Rewrite: $12-(-12)+(-4)$.",
          "$12+12-4=20$.",
        ],
        answer: "$20$",
      },
      commonMistakes: [
        "Adding and subtracting before multiplying",
        "Writing $(-2)^3=6$ or $-6$ instead of $-8$",
        "Dividing only the first term of a numerator by the denominator",
      ],
      realLifeLink:
        "Shop assistants combine gains, losses and bulk prices in one calculation, and calculators follow the same order of operations.",
    },
    principles: [
      {
        kind: "convention",
        title: "BODMAS",
        statement:
          "Evaluate brackets, then powers, then multiplication and division, then addition and subtraction, left to right.",
      },
      {
        kind: "law",
        title: "Sign rule",
        statement:
          "Like signs give a positive product or quotient; unlike signs give a negative one.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-int-oo-1",
        difficulty: "foundation",
        prompt: "Evaluate $5+3\\times(-2)$.",
        answer: {
          type: "mcq",
          options: ["$-16$", "$1$", "$-1$", "$11$"],
          correctIndex: 2,
        },
        finalAnswer: "$-1$",
        workings: [
          s(
            "$3\\times(-2)=-6$",
            "Multiplication is done before addition (BODMAS).",
            "M1",
          ),
          s(
            "$5+(-6)=-1$",
            "Adding a negative number moves left on the number line.",
            "A1",
          ),
        ],
        examinerNotes: [
          "Choosing $-16$ comes from adding first: $(5+3)\\times(-2)$.",
        ],
      }),
      makeQuestion({
        key: "g9xa-int-oo-2",
        difficulty: "standard",
        prompt: "Evaluate $20-(-4)\\times3+(-6)\\div2$.",
        answer: { type: "numeric", value: 29 },
        finalAnswer: "$29$",
        workings: [
          s(
            "$(-4)\\times3=-12$ and $(-6)\\div2=-3$",
            "Multiplication and division come first; unlike signs give negatives.",
            "M1",
          ),
          s(
            "$20-(-12)+(-3)=20+12-3$",
            "Subtracting a negative is the same as adding its opposite.",
            "M1",
          ),
          s("$=29$", "Work left to right.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-int-oo-3",
        difficulty: "standard",
        prompt: "Evaluate $(-2)^3+4\\times(-5)$.",
        answer: { type: "text", accepted: ["-28", "−28", "$-28$"] },
        finalAnswer: "$-28$",
        workings: [
          s(
            "$(-2)^3=-8$",
            "Three negative factors give a negative product.",
            "B1",
          ),
          s(
            "$4\\times(-5)=-20$",
            "Unlike signs give a negative product.",
            "M1",
          ),
          s("$-8+(-20)=-28$", "Add two negatives.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-int-oo-4",
        difficulty: "advanced",
        prompt: "Evaluate $\\frac{-6\\times4-(-12)}{(-3)\\times2}$.",
        answer: { type: "numeric", value: 2 },
        finalAnswer: "$2$",
        workings: [
          s(
            "Numerator: $-6\\times4=-24$",
            "Multiply before subtracting.",
            "M1",
          ),
          s(
            "$-24-(-12)=-24+12=-12$",
            "Subtracting a negative adds its opposite.",
            "A1",
          ),
          s(
            "Denominator: $(-3)\\times2=-6$",
            "Unlike signs give a negative.",
            "B1",
          ),
          s(
            "$\\frac{-12}{-6}=2$",
            "Like signs in a quotient give a positive.",
            "A1",
          ),
        ],
      }),
    ],
  }),
  makeConcept({
    slug: "integer-word-problems",
    title: "Integer word problems",
    summary:
      "Translate temperature, money, lift and elevation situations into integer calculations and interpret the signed answer.",
    lesson: {
      objectives: [
        "Represent real situations using positive and negative integers",
        "Find differences between two signed values",
        "Interpret the sign of an answer in context",
      ],
      explanation: [
        "To solve a word problem, first decide what zero means (sea level, a balance of nothing, the freezing point) and which direction is positive. Gains, rises and deposits are positive; losses, falls and debts are negative.",
        "The difference between two values is found by subtracting the smaller from the larger, or equivalently higher minus lower. For example the gap between $12$ and $-7$ is $12-(-7)=19$, because the number line distance includes both sides of zero.",
        "Always read the final number back in words. A result of $-340$ in a shop account means KSh 340 owed, not a positive amount held.",
      ],
      keyFacts: [
        {
          title: "Difference",
          statement: "Distance between two values is higher $-$ lower.",
        },
        {
          title: "Net change",
          statement:
            "Add all gains and losses with their signs to find the net change.",
        },
      ],
      workedExample: {
        problem:
          "Njeri's savings balance is $-800$ (overdrawn). She deposits KSh 1,500 and pays a KSh 60 charge. Find her balance.",
        steps: [
          "Start: $-800$.",
          "Deposit: $-800+1\\,500=700$.",
          "Charge: $700-60=640$.",
        ],
        answer: "KSh 640 in credit",
      },
      commonMistakes: [
        "Subtracting the lower value from the higher in the wrong order and getting a negative distance",
        "Ignoring the starting negative balance",
        "Giving a signed answer without saying what it means",
      ],
      realLifeLink:
        "Mountain temperatures, overdrafts, M-Pesa balances and lifts in Nairobi buildings with basements all use signed numbers.",
    },
    principles: [
      {
        kind: "definition",
        title: "Net change",
        statement: "Net change is the sum of all signed changes.",
      },
      {
        kind: "principle",
        title: "Difference",
        statement:
          "The distance between two numbers on a number line is the higher minus the lower.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-int-wp-1",
        difficulty: "foundation",
        prompt:
          "On Mount Kenya the night temperature is $-7^\\circ\\mathrm{C}$ and at the base it is $12^\\circ\\mathrm{C}$. What is the difference in temperature?",
        answer: {
          type: "mcq",
          options: [
            "$-5^\\circ\\mathrm{C}$",
            "$-19^\\circ\\mathrm{C}$",
            "$5^\\circ\\mathrm{C}$",
            "$19^\\circ\\mathrm{C}$",
          ],
          correctIndex: 3,
        },
        finalAnswer: "$19^\\circ\\mathrm{C}$",
        workings: [
          s("$12-(-7)$", "Difference is higher minus lower.", "M1"),
          s("$=12+7=19$", "Subtracting a negative adds.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-int-wp-2",
        difficulty: "standard",
        prompt:
          "A shopkeeper made a loss of KSh 450 on Monday, a profit of KSh 1,200 on Tuesday and a loss of KSh 300 on Wednesday. Find the net profit over the three days.",
        answer: { type: "numeric", value: 450, unit: "KSh" },
        finalAnswer: "KSh 450 net profit",
        workings: [
          s(
            "$-450+1\\,200-300$",
            "Losses are negative and profits positive.",
            "M1",
          ),
          s("$=450$", "A positive net change is a profit.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-int-wp-3",
        difficulty: "standard",
        prompt:
          "A lift in a Nairobi building starts at basement level $-2$, goes up 9 floors, then down 5 floors. Which floor is it on now?",
        answer: {
          type: "text",
          accepted: ["2", "floor 2", "2nd floor", "second floor", "level 2"],
        },
        finalAnswer: "Floor 2",
        workings: [
          s("$-2+9=7$", "Going up adds a positive number of floors.", "M1"),
          s("$7-5=2$", "Going down subtracts.", "M1"),
          s("Floor $2$", "Positive means above ground level.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-int-wp-4",
        difficulty: "advanced",
        prompt:
          "Kamau's account balance is $-1\\,500$ (in KSh). A bank fee of KSh 85 is charged each month for 4 months, then he deposits KSh 3,000. Find his final balance in KSh.",
        answer: { type: "numeric", value: 1160, unit: "KSh" },
        finalAnswer: "KSh 1,160 in credit",
        workings: [
          s(
            "Fees: $4\\times85=340$",
            "Repeated equal charges are multiplied.",
            "M1",
          ),
          s(
            "$-1\\,500-340=-1\\,840$",
            "Charges make the balance more negative.",
            "M1",
          ),
          s(
            "$-1\\,840+3\\,000=1\\,160$",
            "Deposit is a positive change.",
            "M1",
          ),
          s(
            "Balance is KSh 1,160 in credit",
            "Positive result means money held.",
            "A1",
          ),
        ],
      }),
    ],
  }),
];

const cubes: ConceptSeed[] = [
  makeConcept({
    slug: "cube-roots-by-prime-factorisation",
    title: "Cube roots by prime factorisation",
    summary:
      "Find cube roots of large numbers by grouping prime factors in threes, and adjust numbers to make perfect cubes.",
    lesson: {
      objectives: [
        "Express a number as a product of prime factors in index form",
        "Find a cube root by dividing each index by 3",
        "Find the smallest multiplier or divisor that makes a number a perfect cube",
      ],
      explanation: [
        "A perfect cube has every prime factor appearing a multiple of three times. For instance $216=2^3\\times3^3$, so $\\sqrt[3]{216}=2\\times3=6$. Splitting into primes turns a hard guess into a simple grouping job.",
        "To take a cube root, write the number as primes with indices, divide each index by 3 and multiply the results. For $1\\,728=2^6\\times3^3$ we get $2^2\\times3=12$.",
        "If a number is not a perfect cube, look at the indices that are not multiples of 3. Multiply by the missing factors to fill each group to three, or divide out the extra factors to leave complete groups.",
      ],
      keyFacts: [
        {
          title: "Cube root of a power",
          statement: "$\\sqrt[3]{a^{3n}}=a^n$.",
        },
        {
          title: "Perfect cube test",
          statement: "All prime indices are multiples of 3.",
        },
      ],
      workedExample: {
        problem: "Find $\\sqrt[3]{3\\,375}$.",
        steps: [
          "$3\\,375=3^3\\times5^3$.",
          "$\\sqrt[3]{3^3\\times5^3}=3\\times5$.",
          "$=15$.",
        ],
        answer: "$15$",
      },
      commonMistakes: [
        "Dividing the number by 3 instead of the indices",
        "Adding rather than multiplying the leftover roots",
        "Multiplying by the whole repeated prime instead of only the missing factors",
      ],
      realLifeLink:
        "Builders and packers use cube roots to find the side of a cubic container from its volume.",
    },
    principles: [
      {
        kind: "property",
        title: "Perfect cube",
        statement:
          "A number is a perfect cube when every prime factor's index is a multiple of 3.",
      },
      {
        kind: "law",
        title: "Cube root of powers",
        statement: "$\\sqrt[3]{a^{3n}}=a^n$.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-cr-pf-1",
        difficulty: "foundation",
        prompt: "Given $216=2^3\\times3^3$, find $\\sqrt[3]{216}$.",
        answer: {
          type: "mcq",
          options: ["$8$", "$6$", "$36$", "$72$"],
          correctIndex: 1,
        },
        finalAnswer: "$6$",
        workings: [
          s(
            "$\\sqrt[3]{2^3\\times3^3}=2\\times3$",
            "Each cubed prime becomes the prime itself.",
            "M1",
          ),
          s("$=6$", "Multiply the results.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-cr-pf-2",
        difficulty: "standard",
        prompt: "Use prime factorisation to find $\\sqrt[3]{1\\,728}$.",
        answer: { type: "numeric", value: 12 },
        finalAnswer: "$12$",
        workings: [
          s("$1\\,728=2^6\\times3^3$", "Repeated division by primes.", "M1"),
          s(
            "$\\sqrt[3]{2^6\\times3^3}=2^2\\times3$",
            "Divide each index by 3.",
            "M1",
          ),
          s("$=12$", "$4\\times3=12$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-cr-pf-3",
        difficulty: "standard",
        prompt:
          "Find the smallest number by which $108$ must be multiplied to give a perfect cube.",
        answer: { type: "text", accepted: ["2", "$2$", "multiply by 2"] },
        finalAnswer: "$2$",
        workings: [
          s("$108=2^2\\times3^3$", "Prime factorisation of 108.", "M1"),
          s(
            "The index of 2 is 2; it needs 3, so one more factor of 2",
            "Perfect cube needs indices that are multiples of 3.",
            "M1",
          ),
          s(
            "Multiplier $=2$ giving $216=6^3$",
            "Check: $108\\times2=216$.",
            "A1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-cr-pf-4",
        difficulty: "advanced",
        prompt:
          "Find the smallest number by which $756$ must be divided to give a perfect cube.",
        answer: { type: "numeric", value: 28 },
        finalAnswer: "$28$",
        workings: [
          s("$756=2^2\\times3^3\\times7$", "Prime factorisation.", "M1"),
          s(
            "$2^2$ and $7^1$ are incomplete groups of three",
            "Their indices are not multiples of 3.",
            "M1",
          ),
          s(
            "Divide by $2^2\\times7=28$",
            "Removing them leaves only $3^3$.",
            "M1",
          ),
          s(
            "$756\\div28=27=3^3$",
            "Verification that the result is a cube.",
            "A1",
          ),
        ],
      }),
    ],
  }),
  makeConcept({
    slug: "cube-roots-fractions-decimals-volume",
    title: "Cube roots of fractions, decimals and volume problems",
    summary:
      "Find cube roots of fractions and decimals and use them to find edges and surface areas of cubes from their volumes.",
    lesson: {
      objectives: [
        "Find the cube root of a fraction by taking roots of numerator and denominator",
        "Find the cube root of a decimal by converting to a fraction",
        "Use cube roots to find the side of a cube from its volume",
      ],
      explanation: [
        "The cube root of a fraction is the cube root of the numerator divided by the cube root of the denominator, because $\\left(\\frac{a}{b}\\right)^3=\\frac{a^3}{b^3}$. So $\\sqrt[3]{\\frac{8}{27}}=\\frac{2}{3}$.",
        "For decimals, write the decimal as a fraction first. $0.027=\\frac{27}{1\\,000}$, so its cube root is $\\frac{3}{10}=0.3$. A decimal with $3n$ decimal places gives a root with $n$ places.",
        "The volume of a cube of edge $a$ is $V=a^3$, so $a=\\sqrt[3]{V}$. Once the edge is known, the surface area of the six faces is $6a^2$. Remember $1\\ \\mathrm{m}^3=1\\,000$ litres.",
      ],
      keyFacts: [
        { title: "Cube volume", statement: "$V=a^3$ so $a=\\sqrt[3]{V}$." },
        { title: "Surface area of a cube", statement: "$A=6a^2$." },
        { title: "Litres", statement: "$1\\ \\mathrm{m}^3=1\\,000$ litres." },
      ],
      workedExample: {
        problem: "A cube has volume $0.125\\ \\mathrm{m}^3$. Find its edge.",
        steps: [
          "$0.125=\\frac{125}{1\\,000}$.",
          "$\\sqrt[3]{125}=5$ and $\\sqrt[3]{1\\,000}=10$.",
          "Edge $=\\frac{5}{10}=0.5$ m.",
        ],
        answer: "$0.5$ m",
      },
      commonMistakes: [
        "Taking the cube root of only the numerator",
        "Giving $0.27$ as the cube root of $0.027$",
        "Forgetting to convert cubic metres to litres",
      ],
      realLifeLink:
        "Water tanks, grain bins and concrete blocks are often cubes whose sizes are found from capacity.",
    },
    principles: [
      {
        kind: "law",
        title: "Root of a quotient",
        statement:
          "$\\sqrt[3]{\\frac{a}{b}}=\\frac{\\sqrt[3]{a}}{\\sqrt[3]{b}}$.",
      },
      { kind: "formula", title: "Cube volume", statement: "$V=a^3$." },
      { kind: "formula", title: "Cube surface area", statement: "$A=6a^2$." },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-cr-fd-1",
        difficulty: "foundation",
        prompt: "Evaluate $\\sqrt[3]{\\frac{8}{27}}$.",
        answer: {
          type: "mcq",
          options: [
            "$\\frac{2}{9}$",
            "$\\frac{4}{9}$",
            "$\\frac{2}{3}$",
            "$\\frac{8}{9}$",
          ],
          correctIndex: 2,
        },
        finalAnswer: "$\\frac{2}{3}$",
        workings: [
          s(
            "$\\frac{\\sqrt[3]{8}}{\\sqrt[3]{27}}$",
            "Cube root of a quotient is the quotient of cube roots.",
            "M1",
          ),
          s("$=\\frac{2}{3}$", "$2^3=8$ and $3^3=27$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-cr-fd-2",
        difficulty: "standard",
        prompt: "Evaluate $\\sqrt[3]{0.027}$.",
        answer: { type: "numeric", value: 0.3 },
        finalAnswer: "$0.3$",
        workings: [
          s(
            "$0.027=\\frac{27}{1\\,000}$",
            "Convert the decimal to a fraction.",
            "M1",
          ),
          s("$\\frac{3}{10}=0.3$", "$3^3=27$ and $10^3=1\\,000$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-cr-fd-3",
        difficulty: "standard",
        prompt:
          "A cubic water tank holds 64,000 litres. Find the length of one edge in metres.",
        answer: { type: "numeric", value: 4, unit: "m" },
        finalAnswer: "$4$ m",
        workings: [
          s(
            "$64\\,000\\ \\text{litres}=64\\ \\mathrm{m}^3$",
            "$1\\ \\mathrm{m}^3=1\\,000$ litres.",
            "B1",
          ),
          s("$a=\\sqrt[3]{64}$", "Edge is the cube root of volume.", "M1"),
          s("$a=4$ m", "$4^3=64$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-cr-fd-4",
        difficulty: "advanced",
        prompt:
          "A cube has volume $2.744\\ \\mathrm{m}^3$. Find its total surface area in $\\mathrm{m}^2$.",
        answer: { type: "numeric", value: 11.76, unit: "m²" },
        finalAnswer: "$11.76\\ \\mathrm{m}^2$",
        workings: [
          s(
            "$a=\\sqrt[3]{2.744}=\\sqrt[3]{\\frac{2\\,744}{1\\,000}}$",
            "Convert to a fraction to take the root.",
            "M1",
          ),
          s("$a=\\frac{14}{10}=1.4$ m", "$14^3=2\\,744$.", "A1"),
          s(
            "$A=6a^2=6\\times1.96$",
            "A cube has six equal square faces.",
            "M1",
          ),
          s("$A=11.76\\ \\mathrm{m}^2$", "Compute the product.", "A1"),
        ],
      }),
    ],
  }),
];

const indices: ConceptSeed[] = [
  makeConcept({
    slug: "zero-negative-fractional-indices",
    title: "Zero, negative and fractional indices",
    summary:
      "Extend the laws of indices to zero, negative and fractional powers and evaluate them.",
    lesson: {
      objectives: [
        "Evaluate expressions with zero and negative indices",
        "Interpret fractional indices as roots and powers",
        "Combine the index laws to simplify numerical expressions",
      ],
      explanation: [
        "The law $a^m\\div a^n=a^{m-n}$ forces the meaning of other indices. Putting $m=n$ gives $a^0=1$ for any $a\\neq0$. Putting $m=0$ gives $a^{-n}=\\frac{1}{a^n}$, so a negative index means reciprocal, not a negative number.",
        "A fractional index means a root: $a^{\\frac{1}{n}}=\\sqrt[n]{a}$, and $a^{\\frac{m}{n}}=\\left(\\sqrt[n]{a}\\right)^m$. Take the root first because it keeps numbers small: $27^{\\frac{2}{3}}=3^2=9$.",
        "For a fraction raised to a negative power, flip the fraction and make the power positive: $\\left(\\frac{a}{b}\\right)^{-n}=\\left(\\frac{b}{a}\\right)^n$.",
      ],
      keyFacts: [
        { title: "Zero index", statement: "$a^0=1$, $a\\neq0$." },
        { title: "Negative index", statement: "$a^{-n}=\\frac{1}{a^n}$." },
        {
          title: "Fractional index",
          statement: "$a^{\\frac{m}{n}}=\\left(\\sqrt[n]{a}\\right)^m$.",
        },
      ],
      workedExample: {
        problem: "Evaluate $8^{-\\frac{2}{3}}$.",
        steps: [
          "$8^{-\\frac{2}{3}}=\\frac{1}{8^{\\frac{2}{3}}}$.",
          "$8^{\\frac{2}{3}}=(\\sqrt[3]{8})^2=2^2=4$.",
          "So the value is $\\frac{1}{4}$.",
        ],
        answer: "$\\frac{1}{4}$",
      },
      commonMistakes: [
        "Saying $a^0=0$",
        "Treating $2^{-3}$ as $-8$",
        "Using the power before the root and handling huge numbers",
      ],
      realLifeLink:
        "Growth and decay models, computer storage units and scientific measurements all use these indices.",
    },
    principles: [
      { kind: "law", title: "Zero index", statement: "$a^0=1$ for $a\\neq0$." },
      {
        kind: "law",
        title: "Negative index",
        statement: "$a^{-n}=\\frac{1}{a^n}$.",
      },
      {
        kind: "law",
        title: "Fractional index",
        statement: "$a^{\\frac{m}{n}}=\\left(\\sqrt[n]{a}\\right)^m$.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-idx-zn-1",
        difficulty: "foundation",
        prompt: "What is the value of $5^0$?",
        answer: {
          type: "mcq",
          options: ["$0$", "$5$", "$1$", "$-1$"],
          correctIndex: 2,
        },
        finalAnswer: "$1$",
        workings: [
          s(
            "$5^0=5^{n}\\div5^{n}=1$",
            "Any non-zero number divided by itself is 1.",
            "B1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-idx-zn-2",
        difficulty: "standard",
        prompt: "Evaluate $2^{-3}$ as a decimal.",
        answer: { type: "numeric", value: 0.125 },
        finalAnswer: "$0.125$",
        workings: [
          s(
            "$2^{-3}=\\frac{1}{2^3}$",
            "Negative index means reciprocal.",
            "M1",
          ),
          s("$=\\frac{1}{8}=0.125$", "$2^3=8$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-idx-zn-3",
        difficulty: "standard",
        prompt: "Evaluate $27^{\\frac{2}{3}}$.",
        answer: { type: "text", accepted: ["9", "$9$"] },
        finalAnswer: "$9$",
        workings: [
          s(
            "$27^{\\frac{2}{3}}=\\left(\\sqrt[3]{27}\\right)^2$",
            "Denominator of the index is the root.",
            "M1",
          ),
          s("$=3^2=9$", "Then apply the numerator as a power.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-idx-zn-4",
        difficulty: "advanced",
        prompt:
          "Evaluate $\\left(\\frac{16}{81}\\right)^{-\\frac{3}{4}}$ as a decimal.",
        answer: { type: "numeric", value: 3.375 },
        finalAnswer: "$\\frac{27}{8}=3.375$",
        workings: [
          s(
            "$\\left(\\frac{16}{81}\\right)^{-\\frac{3}{4}}=\\left(\\frac{81}{16}\\right)^{\\frac{3}{4}}$",
            "A negative index flips the fraction.",
            "M1",
          ),
          s(
            "$\\sqrt[4]{\\frac{81}{16}}=\\frac{3}{2}$",
            "$3^4=81$ and $2^4=16$.",
            "M1",
          ),
          s(
            "$\\left(\\frac{3}{2}\\right)^3=\\frac{27}{8}$",
            "Apply the power 3.",
            "A1",
          ),
          s("$=3.375$", "Convert to a decimal.", "A1"),
        ],
      }),
    ],
  }),
  makeConcept({
    slug: "standard-form-and-base-10-logs",
    title: "Standard form and base-10 logarithms",
    summary:
      "Write and multiply numbers in standard form and evaluate and solve simple base-10 logarithm equations.",
    lesson: {
      objectives: [
        "Write large and small numbers in standard form",
        "Multiply and divide numbers in standard form using index laws",
        "Evaluate and solve simple equations with base-10 logarithms",
      ],
      explanation: [
        "Standard form writes a number as $A\\times10^n$ with $1\\le A<10$ and $n$ an integer. Large numbers have positive $n$ and numbers below 1 have negative $n$. For example $45\\,000=4.5\\times10^4$ and $0.0032=3.2\\times10^{-3}$.",
        "To multiply, multiply the $A$ parts and add the indices of 10: $(3\\times10^4)(2.5\\times10^3)=7.5\\times10^7$. If the new $A$ is 10 or more, adjust so that it again lies between 1 and 10.",
        "A logarithm is the index: $\\log_{10}x=n$ means $10^n=x$. So $\\log_{10}1\\,000=3$ and $\\log_{10}0.001=-3$. To solve $\\log_{10}(x+4)=2$ rewrite as $x+4=10^2$.",
      ],
      keyFacts: [
        {
          title: "Standard form",
          statement: "$A\\times10^n$ where $1\\le A<10$.",
        },
        { title: "Log definition", statement: "$\\log_{10}x=n\\iff10^n=x$." },
      ],
      workedExample: {
        problem: "Write $0.00072$ in standard form.",
        steps: [
          "Move the decimal point 4 places right to get $7.2$.",
          "Moving right means the index is negative.",
          "$0.00072=7.2\\times10^{-4}$.",
        ],
        answer: "$7.2\\times10^{-4}$",
      },
      commonMistakes: [
        "Leaving $A$ outside the range 1 to 10, such as $45\\times10^3$",
        "Multiplying the indices instead of adding them",
        "Giving $\\log_{10}0.001=3$ and missing the negative sign",
      ],
      realLifeLink:
        "Population figures, distances between towns in metres and the size of microbes use standard form; logarithms are used in earthquake and sound scales.",
    },
    principles: [
      {
        kind: "definition",
        title: "Standard form",
        statement: "A number $A\\times10^n$ with $1\\le A<10$ and integer $n$.",
      },
      {
        kind: "definition",
        title: "Base-10 logarithm",
        statement: "$\\log_{10}x=n$ means $10^n=x$.",
      },
      {
        kind: "law",
        title: "Product of powers",
        statement: "$10^m\\times10^n=10^{m+n}$.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-std-log-1",
        difficulty: "foundation",
        prompt: "Write $45\\,000$ in standard form.",
        answer: {
          type: "mcq",
          options: [
            "$45\\times10^3$",
            "$4.5\\times10^3$",
            "$4.5\\times10^4$",
            "$0.45\\times10^4$",
          ],
          correctIndex: 2,
        },
        finalAnswer: "$4.5\\times10^4$",
        workings: [
          s(
            "$45\\,000=4.5\\times10\\,000$",
            "Make $A$ lie between 1 and 10.",
            "M1",
          ),
          s("$=4.5\\times10^4$", "$10\\,000=10^4$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-std-log-2",
        difficulty: "standard",
        prompt:
          "Calculate $(3\\times10^4)\\times(2.5\\times10^3)$ and give the answer as an ordinary number.",
        answer: { type: "numeric", value: 75000000 },
        finalAnswer: "$75\\,000\\,000$",
        workings: [
          s("$3\\times2.5=7.5$", "Multiply the $A$ parts.", "M1"),
          s("$10^4\\times10^3=10^7$", "Add the indices.", "M1"),
          s(
            "$7.5\\times10^7=75\\,000\\,000$",
            "Expand to an ordinary number.",
            "A1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-std-log-3",
        difficulty: "standard",
        prompt: "Evaluate $\\log_{10}0.001$.",
        answer: { type: "text", accepted: ["-3", "−3", "$-3$"] },
        finalAnswer: "$-3$",
        workings: [
          s("$0.001=10^{-3}$", "$\\frac{1}{1\\,000}=10^{-3}$.", "M1"),
          s("$\\log_{10}0.001=-3$", "A logarithm is the index.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-std-log-4",
        difficulty: "advanced",
        prompt: "Solve $\\log_{10}(x+4)=2$.",
        answer: { type: "numeric", value: 96 },
        finalAnswer: "$x=96$",
        workings: [
          s("$x+4=10^2$", "Convert from logarithmic to index form.", "M1"),
          s("$x+4=100$", "$10^2=100$.", "A1"),
          s("$x=96$", "Subtract 4 from both sides.", "A1"),
        ],
      }),
    ],
  }),
];

const proportion: ConceptSeed[] = [
  makeConcept({
    slug: "inverse-proportion-and-sharing",
    title: "Inverse proportion and proportional sharing",
    summary:
      "Solve problems where more of one quantity means less of another, and share amounts in given ratios or proportionally.",
    lesson: {
      objectives: [
        "Recognise inverse proportion and solve related problems",
        "Share a quantity in a given ratio",
        "Share profit in proportion to investments",
      ],
      explanation: [
        "Two quantities are inversely proportional when their product stays constant: if one doubles, the other halves. If 4 men dig a trench in 12 days, the work is $4\\times12=48$ man-days. With 6 men it takes $48\\div6=8$ days.",
        "To share an amount in a ratio such as $2:3:4$, add the parts ($9$), find the value of one part by dividing the total by $9$, then multiply by each ratio number. The shares must add back to the total.",
        "Sharing in proportion to investments uses the same idea: the amounts invested form the ratio. Simplify first, for example $40\\,000:60\\,000:100\\,000=2:3:5$.",
      ],
      keyFacts: [
        { title: "Inverse proportion", statement: "$x\\times y=k$, constant." },
        {
          title: "Ratio sharing",
          statement:
            "Share $=\\frac{\\text{part}}{\\text{total parts}}\\times\\text{amount}$.",
        },
      ],
      workedExample: {
        problem: "Share KSh 12,000 in the ratio $1:2:3$.",
        steps: [
          "Total parts $=6$.",
          "One part $=12\\,000\\div6=2\\,000$.",
          "Shares: KSh 2,000, KSh 4,000, KSh 6,000.",
        ],
        answer: "KSh 2,000, KSh 4,000 and KSh 6,000",
      },
      commonMistakes: [
        "Using direct proportion when more workers means fewer days",
        "Dividing by the number of ratio terms rather than the total parts",
        "Not checking that shares sum to the total",
      ],
      realLifeLink:
        "Farmers plan fodder for livestock and chamas share profits according to contributions.",
    },
    principles: [
      {
        kind: "definition",
        title: "Inverse proportion",
        statement:
          "$x$ and $y$ are inversely proportional if $xy$ is constant.",
      },
      {
        kind: "principle",
        title: "Ratio sharing",
        statement:
          "Divide the total by the sum of the parts, then multiply by each part.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-inv-1",
        difficulty: "foundation",
        prompt:
          "4 men dig a trench in 12 days. How many days will 6 men take working at the same rate?",
        answer: {
          type: "mcq",
          options: ["$18$", "$6$", "$16$", "$8$"],
          correctIndex: 3,
        },
        finalAnswer: "$8$ days",
        workings: [
          s(
            "Work $=4\\times12=48$ man-days",
            "More men means fewer days, so the product is constant.",
            "M1",
          ),
          s(
            "$48\\div6=8$ days",
            "Divide the total work by the number of men.",
            "A1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-inv-2",
        difficulty: "standard",
        prompt:
          "KSh 18,000 is shared in the ratio $2:3:4$. Find the largest share in KSh.",
        answer: { type: "numeric", value: 8000, unit: "KSh" },
        finalAnswer: "KSh 8,000",
        workings: [
          s("Total parts $=2+3+4=9$", "Add the ratio parts.", "B1"),
          s(
            "One part $=18\\,000\\div9=2\\,000$",
            "Divide total by parts.",
            "M1",
          ),
          s(
            "Largest $=4\\times2\\,000=8\\,000$",
            "Multiply by the largest ratio number.",
            "A1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-inv-3",
        difficulty: "standard",
        prompt:
          "Feed for 30 goats lasts 14 days. How many days will the same feed last for 21 goats?",
        answer: { type: "text", accepted: ["20", "20 days", "$20$"] },
        finalAnswer: "20 days",
        workings: [
          s(
            "Feed $=30\\times14=420$ goat-days",
            "Fewer goats means more days: inverse proportion.",
            "M1",
          ),
          s("$420\\div21=20$", "Divide by the new number of goats.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-inv-4",
        difficulty: "advanced",
        prompt:
          "Three partners invest KSh 40,000, KSh 60,000 and KSh 100,000. A profit of KSh 50,000 is shared in proportion to their investments. How much does the partner who invested KSh 100,000 receive?",
        answer: { type: "numeric", value: 25000, unit: "KSh" },
        finalAnswer: "KSh 25,000",
        workings: [
          s("Ratio $40:60:100=2:3:5$", "Simplify by dividing by 20 000.", "M1"),
          s("Total parts $=10$", "Add the parts.", "B1"),
          s(
            "$\\frac{5}{10}\\times50\\,000$",
            "Share is the fraction of the profit.",
            "M1",
          ),
          s("$=25\\,000$", "Evaluate.", "A1"),
        ],
      }),
    ],
  }),
  makeConcept({
    slug: "rates-of-work-workers-and-pipes",
    title: "Rates of work: workers and pipes",
    summary:
      "Use fractions of a job done per hour or day to combine workers or pipes that fill or empty a tank.",
    lesson: {
      objectives: [
        "Express a work rate as a fraction of the job per unit time",
        "Add rates for workers or pipes working together",
        "Subtract the rate of a drain or outlet",
      ],
      explanation: [
        "If a pipe fills a tank in 6 hours, in one hour it fills $\\frac{1}{6}$ of the tank. This fraction per hour is its rate. Rates can be added because the work done in one hour by two pipes is the sum of the parts each does.",
        "To find the time together, add the rates and take the reciprocal. A fills in 6 h and B in 3 h: $\\frac{1}{6}+\\frac{1}{3}=\\frac{1}{2}$ of the tank per hour, so the tank fills in $2$ hours.",
        "A drain or leak works against the filling, so its rate is subtracted. For workers of equal ability, total work is workers $\\times$ days, which is constant.",
      ],
      keyFacts: [
        {
          title: "Rate",
          statement: "Rate $=\\frac{1}{\\text{time to complete the job}}$.",
        },
        {
          title: "Combined time",
          statement: "Time $=\\frac{1}{\\text{sum of rates}}$.",
        },
      ],
      workedExample: {
        problem:
          "Pipe A fills a tank in 10 h and pipe B in 15 h. How long together?",
        steps: [
          "Rates: $\\frac{1}{10}+\\frac{1}{15}=\\frac{3}{30}+\\frac{2}{30}=\\frac{1}{6}$.",
          "Time $=6$ hours.",
        ],
        answer: "6 hours",
      },
      commonMistakes: [
        "Adding the times instead of the rates",
        "Forgetting to take the reciprocal at the end",
        "Adding the rate of a drain instead of subtracting",
      ],
      realLifeLink:
        "Farm water tanks, borehole pumps and construction crews are scheduled using rates of work.",
    },
    principles: [
      {
        kind: "definition",
        title: "Work rate",
        statement:
          "A job done in $t$ hours has rate $\\frac{1}{t}$ of the job per hour.",
      },
      {
        kind: "principle",
        title: "Combining rates",
        statement: "Rates add for helpers and subtract for drains.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-row-1",
        difficulty: "foundation",
        prompt:
          "A pipe fills a tank in 6 hours. What fraction of the tank does it fill in 1 hour?",
        answer: {
          type: "mcq",
          options: [
            "$\\frac{1}{6}$",
            "$6$",
            "$\\frac{1}{3}$",
            "$\\frac{5}{6}$",
          ],
          correctIndex: 0,
        },
        finalAnswer: "$\\frac{1}{6}$ of the tank",
        workings: [
          s(
            "Rate $=\\frac{1}{6}$ per hour",
            "The whole job in 6 hours means one sixth each hour.",
            "B1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-row-2",
        difficulty: "standard",
        prompt:
          "Pipe A fills a tank in 6 hours and pipe B fills it in 3 hours. How many hours do they take together?",
        answer: { type: "numeric", value: 2, unit: "hours" },
        finalAnswer: "2 hours",
        workings: [
          s("$\\frac{1}{6}+\\frac{1}{3}=\\frac{1}{2}$", "Add the rates.", "M1"),
          s("Time $=2$ hours", "Reciprocal of the combined rate.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-row-3",
        difficulty: "standard",
        prompt:
          "8 workers finish a job in 15 days. How many days will 10 workers take at the same rate?",
        answer: { type: "numeric", value: 12, unit: "days" },
        finalAnswer: "12 days",
        workings: [
          s(
            "Work $=8\\times15=120$ worker-days",
            "Total work is constant.",
            "M1",
          ),
          s("$120\\div10=12$", "Divide by the new number of workers.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-row-4",
        difficulty: "advanced",
        prompt:
          "Pipe A fills a tank in 4 hours and pipe B in 12 hours. A drain C empties a full tank in 6 hours. With all three open on an empty tank, how many hours to fill it?",
        answer: { type: "numeric", value: 6, unit: "hours" },
        finalAnswer: "6 hours",
        workings: [
          s(
            "Rates: A $\\frac{1}{4}$, B $\\frac{1}{12}$, C $-\\frac{1}{6}$",
            "The drain works against filling.",
            "M1",
          ),
          s(
            "$\\frac{3}{12}+\\frac{1}{12}-\\frac{2}{12}$",
            "Use a common denominator.",
            "M1",
          ),
          s("$=\\frac{2}{12}=\\frac{1}{6}$ per hour", "Net rate.", "A1"),
          s("Time $=6$ hours", "Reciprocal of the net rate.", "A1"),
        ],
      }),
    ],
  }),
];

export const numbersExtras = {
  integers,
  "cubes-and-cube-roots": cubes,
  "indices-and-logarithms": indices,
  "compound-proportions-and-rates-of-work": proportion,
} satisfies Record<string, ConceptSeed[]>;
