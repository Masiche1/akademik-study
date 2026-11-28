import type { StrandSeed } from "../../types.ts";
import { makeConcept, makeQuestion } from "./_shared.ts";

export const numbers: StrandSeed = {
  slug: "numbers",
  title: "Numbers",
  subStrands: [
    {
      slug: "integers",
      title: "Integers",
      description:
        "Apply operations with positive and negative integers to solve number and everyday-context problems.",
      concepts: [
        makeConcept({
          slug: "integer-operations-and-contexts",
          title: "Operations with integers",
          summary:
            "Use number-line reasoning and operation rules to calculate with signed integers and interpret changes in Kenyan contexts.",
          lesson: {
            objectives: [
              "Order positive and negative integers",
              "Add, subtract, multiply and divide integers accurately",
              "Interpret integer operations in contexts such as temperature, debt and elevation",
            ],
            explanation: [
              "Integers are whole numbers, their negatives and zero. On a number line, values increase to the right; therefore $-2$ is greater than $-5$ because it is farther to the right.",
              "Adding a positive integer moves right and adding a negative integer moves left. Subtracting an integer is equivalent to adding its opposite, so $a-b=a+(-b)$.",
              "For multiplication and division, equal signs give a positive result and different signs give a negative result. Interpret the sign as well as the magnitude: a negative balance may represent money owed, not a negative amount of cash held.",
            ],
            keyFacts: [
              { title: "Subtraction", statement: "$a-b=a+(-b)$" },
              {
                title: "Signs in products",
                statement:
                  "Like signs give a positive product or quotient; unlike signs give a negative one.",
              },
            ],
            workedExample: {
              problem:
                "A store account is KSh 350 overdrawn. A deposit of KSh 500 is made, then a purchase of KSh 120 is charged. Find the new balance.",
              steps: [
                "Represent the overdraft as $-350$.",
                "Add the deposit: $-350+500=150$.",
                "Subtract the purchase: $150-120=30$.",
              ],
              answer: "KSh 30 credit",
            },
            commonMistakes: [
              "Treating subtraction as adding the same signed number instead of its opposite",
              "Assuming a negative number is always smaller in magnitude rather than locating it on the number line",
              "Applying the wrong sign rule when multiplying or dividing",
            ],
            realLifeLink:
              "Integer operations describe bank balances, temperatures in highland and cold-storage settings, and changes in elevation or scores.",
          },
          principles: [
            {
              kind: "convention",
              title: "Integer order",
              statement:
                "Numbers increase from left to right on the number line.",
            },
            {
              kind: "law",
              title: "Subtraction rule",
              statement:
                "Subtracting an integer is adding its additive inverse: $a-b=a+(-b)$.",
            },
            {
              kind: "law",
              title: "Sign rule",
              statement:
                "A product or quotient of like signs is positive; unlike signs is negative.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-int-1",
              difficulty: "foundation",
              prompt: "Evaluate $-8+13$.",
              answer: {
                type: "mcq",
                options: ["$-21$", "$5$", "$-5$", "$21$"],
                correctIndex: 1,
              },
              finalAnswer: "$5$",
              workings: [
                {
                  working: "$-8+13=13-8=5$",
                  reasoning:
                    "Opposite signs require subtracting magnitudes and keeping the sign of the greater magnitude, 13.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-int-2",
              difficulty: "standard",
              prompt:
                "At dawn the temperature was $-3^\\circ\\mathrm{C}$. By midday it had risen by $11^\\circ\\mathrm{C}$. What was the midday temperature?",
              answer: { type: "numeric", value: 8, unit: "°C" },
              finalAnswer: "$8^\\circ\\mathrm{C}$",
              workings: [
                {
                  working: "$-3+11=8$",
                  reasoning:
                    "A rise is represented by adding a positive change.",
                  marks: "M1",
                },
                {
                  working: "Temperature $=8^\\circ\\mathrm{C}$",
                  reasoning:
                    "The result is above zero, so retain the positive sign.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-int-3",
              difficulty: "standard",
              prompt: "Evaluate $(-7)(-6)-18$.",
              answer: { type: "numeric", value: 24 },
              finalAnswer: "$24$",
              workings: [
                {
                  working: "$(-7)(-6)=42$",
                  reasoning:
                    "The product of two negative integers is positive.",
                  marks: "M1",
                },
                {
                  working: "$42-18=24$",
                  reasoning: "Subtract 18 from the positive product.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-int-4",
              difficulty: "advanced",
              prompt:
                "A matatu operator's account decreases by KSh 1,250 for fuel and KSh 680 for repairs, then receives KSh 2,400 in fares. Calculate the net change in the account.",
              answer: { type: "numeric", value: 470, unit: "KSh" },
              finalAnswer: "KSh 470 net increase",
              workings: [
                {
                  working: "$-1\\,250-680+2\\,400$",
                  reasoning:
                    "Both expenses are decreases, while fares are an increase.",
                  marks: "M1",
                },
                {
                  working: "$-1\\,930+2\\,400=470$",
                  reasoning:
                    "Combine the decreases first, then add the income.",
                  marks: "M1",
                },
                {
                  working: "Net change $=+470$",
                  reasoning:
                    "A positive result indicates an increase in the account.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "cubes-and-cube-roots",
      title: "Cubes and Cube Roots",
      description:
        "Recognise perfect cubes, evaluate cubes and cube roots, and use them when solving measurement problems.",
      concepts: [
        makeConcept({
          slug: "perfect-cubes-and-roots",
          title: "Cubes and cube roots",
          summary:
            "Relate cubing a number to finding the volume of a cube and use inverse operations to find cube roots.",
          lesson: {
            objectives: [
              "Evaluate cubes of integers and fractions",
              "Recognise perfect cubes",
              "Find cube roots and apply them to cube dimensions",
            ],
            explanation: [
              "The cube of a number is the number multiplied by itself three times: $a^3=a\\times a\\times a$. A negative number cubed remains negative because there are three negative factors.",
              "A cube root reverses cubing. Since $5^3=125$, the cube root of 125 is 5. Perfect cubes include $1,8,27,64,125,216,343$ and $512$.",
              "The volume of a cube is $s^3$, where $s$ is its side length. If the volume is known, the side length is its cube root; units must also be reversed from cubic units to linear units.",
            ],
            keyFacts: [
              { title: "Cube", statement: "$a^3=a\\times a\\times a$" },
              {
                title: "Cube root",
                statement: "If $a^3=b$, then $\\sqrt[3]{b}=a$.",
              },
              {
                title: "Cube volume",
                statement: "$V=s^3$ for a cube of side $s$.",
              },
            ],
            workedExample: {
              problem:
                "Find the side of a cube with volume $729\\text{ cm}^3$.",
              steps: [
                "Use $V=s^3$.",
                "$s=\\sqrt[3]{729}$.",
                "Since $9\\times9\\times9=729$, $s=9$.",
              ],
              answer: "$9\\text{ cm}$",
            },
            commonMistakes: [
              "Multiplying a number by itself twice rather than three times",
              "Giving a positive cube for a negative number",
              "Leaving a side length in cubic units",
            ],
            realLifeLink:
              "Cube roots help determine the side length of a cubical water tank or storage container when its volume is known.",
          },
          principles: [
            {
              kind: "definition",
              title: "Cube",
              statement: "The cube of $a$ is $a\\times a\\times a$.",
            },
            {
              kind: "property",
              title: "Inverse operations",
              statement:
                "Cubing and taking the cube root are inverse operations.",
            },
            { kind: "formula", title: "Cube volume", statement: "$V=s^3$." },
          ],
          questions: [
            makeQuestion({
              key: "g9-cube-1",
              difficulty: "foundation",
              prompt: "Evaluate $(-4)^3$.",
              answer: {
                type: "mcq",
                options: ["$64$", "$-12$", "$-64$", "$16$"],
                correctIndex: 2,
              },
              finalAnswer: "$-64$",
              workings: [
                {
                  working: "$(-4)(-4)(-4)=16(-4)=-64$",
                  reasoning: "Three negative factors give a negative product.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-cube-2",
              difficulty: "standard",
              prompt: "Find $\\sqrt[3]{216}$.",
              answer: { type: "numeric", value: 6 },
              finalAnswer: "$6$",
              workings: [
                {
                  working: "$6^3=6\\times6\\times6=216$",
                  reasoning:
                    "The cube root is the number whose cube equals 216.",
                  marks: "M1",
                },
                {
                  working: "$\\sqrt[3]{216}=6$",
                  reasoning: "Therefore 6 is the required cube root.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-cube-3",
              difficulty: "standard",
              prompt:
                "A cubical water tank has side length $1.5\\text{ m}$. Find its volume.",
              answer: { type: "numeric", value: 3.375, unit: "m³" },
              finalAnswer: "$3.375\\text{ m}^3$",
              workings: [
                {
                  working: "$V=s^3=(1.5)^3$",
                  reasoning:
                    "The volume of a cube is the cube of its side length.",
                  marks: "M1",
                },
                {
                  working: "$1.5\\times1.5\\times1.5=3.375$",
                  reasoning:
                    "Multiplying all three dimensions gives cubic metres.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-cube-4",
              difficulty: "advanced",
              prompt:
                "A cubical store has volume $1\\,728\\text{ m}^3$. Find the length of one edge.",
              answer: { type: "numeric", value: 12, unit: "m" },
              finalAnswer: "$12\\text{ m}$",
              workings: [
                {
                  working: "$s=\\sqrt[3]{1\\,728}$",
                  reasoning: "Cube root reverses the volume formula $V=s^3$.",
                  marks: "M1",
                },
                {
                  working: "$12^3=1\\,728$",
                  reasoning: "The equality verifies that 12 is the cube root.",
                  marks: "M1",
                },
                {
                  working: "Edge $=12\\text{ m}$",
                  reasoning:
                    "Volume in cubic metres gives a linear edge in metres.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "indices-and-logarithms",
      title: "Indices and Logarithms",
      description:
        "Use laws of indices and interpret logarithms as powers, including simple common logarithm calculations.",
      concepts: [
        makeConcept({
          slug: "index-laws-and-logarithm-intro",
          title: "Index laws and introductory logarithms",
          summary:
            "Simplify powers using index laws and connect logarithmic notation with equivalent exponential statements.",
          lesson: {
            objectives: [
              "Apply product, quotient and power laws of indices",
              "Evaluate powers with zero and negative integer indices",
              "Write simple exponential statements in logarithmic form",
            ],
            explanation: [
              "An index tells how many times a base is used as a factor. When multiplying powers with the same base, add indices; when dividing, subtract indices, provided the base is non-zero.",
              "A power raised to another power has its indices multiplied. A non-zero base to power zero is 1, and a negative index means take the reciprocal of the corresponding positive power.",
              "A logarithm answers the question 'to what power?'. The statement $a^x=N$ is equivalent to $\\log_a N=x$. At this introductory level, recognise the correspondence and evaluate simple exact powers.",
            ],
            keyFacts: [
              { title: "Product law", statement: "$a^m\\times a^n=a^{m+n}$" },
              {
                title: "Quotient and power laws",
                statement: "$a^m\\div a^n=a^{m-n}$ and $(a^m)^n=a^{mn}$",
              },
              {
                title: "Logarithmic form",
                statement: "$a^x=N\\iff\\log_a N=x$",
              },
            ],
            workedExample: {
              problem: "Simplify $2^3\\times2^4\\div2^5$.",
              steps: ["Combine powers with base 2: $2^{3+4-5}$.", "$2^2=4$."],
              answer: "$4$",
            },
            commonMistakes: [
              "Multiplying the bases when the bases are the same",
              "Adding indices in a quotient",
              "Reading $\\log_a N$ as $a$ multiplied by $N$",
            ],
            realLifeLink:
              "Indices give a concise way to describe repeated growth, very large quantities and square or cubic measurements.",
          },
          principles: [
            {
              kind: "law",
              title: "Product of powers",
              statement: "$a^m a^n=a^{m+n}$ for a common base.",
            },
            {
              kind: "law",
              title: "Quotient of powers",
              statement: "$a^m/a^n=a^{m-n}$ for $a\\ne0$.",
            },
            {
              kind: "definition",
              title: "Logarithm",
              statement: "$\\log_a N=x$ means $a^x=N$.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-index-1",
              difficulty: "foundation",
              prompt: "Simplify $3^2\\times3^4$.",
              answer: {
                type: "mcq",
                options: ["$3^8$", "$9^6$", "$3^6$", "$3^2$"],
                correctIndex: 2,
              },
              finalAnswer: "$3^6$",
              workings: [
                {
                  working: "$3^{2+4}=3^6$",
                  reasoning:
                    "For multiplication of powers with the same base, add the indices.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-index-2",
              difficulty: "standard",
              prompt: "Evaluate $5^0+2^{-2}$.",
              answer: { type: "numeric", value: 1.25 },
              finalAnswer: "$\\frac{5}{4}$",
              workings: [
                {
                  working: "$5^0=1$ and $2^{-2}=\\frac{1}{2^2}=\\frac14$",
                  reasoning:
                    "A non-zero number to power zero is 1; a negative index gives a reciprocal.",
                  marks: "M1",
                },
                {
                  working: "$1+\\frac14=\\frac54=1.25$",
                  reasoning: "Add the two exact values.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-index-3",
              difficulty: "standard",
              prompt: "Evaluate $\\log_2 32$.",
              answer: { type: "numeric", value: 5 },
              finalAnswer: "$5$",
              workings: [
                {
                  working: "$2^x=32$",
                  reasoning:
                    "A logarithm gives the power to which its base is raised.",
                  marks: "M1",
                },
                {
                  working: "$2^5=32$, so $\\log_2 32=5$",
                  reasoning: "The fifth power of 2 is 32.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-index-4",
              difficulty: "advanced",
              prompt:
                "Simplify $\\frac{(x^3)^2\\times x^{-1}}{x^2}$ for $x\\ne0$.",
              answer: { type: "text", accepted: ["x^3", "$x^3$"] },
              finalAnswer: "$x^3$",
              workings: [
                {
                  working: "$(x^3)^2=x^6$",
                  reasoning:
                    "A power raised to a power requires multiplying the indices.",
                  marks: "M1",
                },
                {
                  working: "$x^6x^{-1}=x^5$",
                  reasoning:
                    "Add indices when multiplying powers with the same base.",
                  marks: "M1",
                },
                {
                  working: "$x^5/x^2=x^{5-2}=x^3$",
                  reasoning: "Subtract indices when dividing like bases.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "compound-proportions-and-rates-of-work",
      title: "Compound Proportions and Rates of Work",
      description:
        "Solve compound proportion and work-rate problems by identifying how quantities vary together or inversely.",
      concepts: [
        makeConcept({
          slug: "compound-proportion-work-rates",
          title: "Compound proportion and rates of work",
          summary:
            "Use linked ratios to scale quantities and combine work rates to determine completion times.",
          lesson: {
            objectives: [
              "Identify direct and inverse relationships in compound proportion",
              "Scale multiple quantities systematically",
              "Solve basic rates-of-work problems",
            ],
            explanation: [
              "Compound proportion relates one quantity to two or more changing quantities. Decide whether each change is direct (more gives more) or inverse (more gives less) before forming the scale factor.",
              "For a fixed task, the number of workers and time are inversely proportional when workers work at the same rate. Doubling the workers halves the time; the total worker-time remains constant.",
              "When workers have different rates, add their rates of work per unit time. Convert each worker's completion time to a fraction of the task done per hour, then use the combined rate to find the time.",
            ],
            keyFacts: [
              {
                title: "Direct proportion",
                statement: "$y\\propto x$ means $y/x$ is constant.",
              },
              {
                title: "Inverse proportion",
                statement: "$y\\propto1/x$ means $xy$ is constant.",
              },
              {
                title: "Work rate",
                statement:
                  "$\\text{work rate}=\\frac{\\text{fraction of task}}{\\text{time}}$",
              },
            ],
            workedExample: {
              problem:
                "Six workers complete a job in 10 days. How long would 15 workers take at the same rate?",
              steps: [
                "Workers and time are inversely proportional.",
                "$6\\times10=15t$.",
                "$t=60/15=4$.",
              ],
              answer: "4 days",
            },
            commonMistakes: [
              "Assuming every relationship is direct",
              "Changing the number of workers without reversing the time factor",
              "Adding completion times instead of adding work rates",
            ],
            realLifeLink:
              "Compound proportion is used when planning labour, materials, cooking quantities, farm work and transport schedules.",
          },
          principles: [
            {
              kind: "principle",
              title: "Direct variation",
              statement:
                "In direct proportion, the ratio of corresponding quantities is constant.",
            },
            {
              kind: "principle",
              title: "Inverse variation",
              statement:
                "In inverse proportion, the product of corresponding quantities is constant.",
            },
            {
              kind: "formula",
              title: "Combined rate",
              statement:
                "Independent work rates add when workers work together.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-work-1",
              difficulty: "foundation",
              prompt:
                "Five workers complete a task in 12 days. At the same rate, how many days will 10 workers take?",
              answer: {
                type: "mcq",
                options: ["6 days", "12 days", "17 days", "24 days"],
                correctIndex: 0,
              },
              finalAnswer: "6 days",
              workings: [
                {
                  working: "$5\\times12=10t$, so $t=6$",
                  reasoning:
                    "For the same task, worker-days are constant, so doubling the workers halves the time.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-work-2",
              difficulty: "standard",
              prompt:
                "Ten workers complete a task in 18 days. At the same rate, how many days will 15 workers take?",
              answer: { type: "numeric", value: 12, unit: "days" },
              finalAnswer: "12 days",
              workings: [
                {
                  working: "$10\\times18=15t$",
                  reasoning:
                    "Workers and time are inversely proportional for a fixed task.",
                  marks: "M1",
                },
                {
                  working: "$t=180/15=12$ days",
                  reasoning: "Divide the fixed worker-days by 15 workers.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-work-3",
              difficulty: "standard",
              prompt:
                "One pump empties a tank in 6 hours and another pump empties it in 9 hours. How long do they take working together?",
              answer: {
                type: "numeric",
                value: 3.6,
                tolerance: 0.01,
                unit: "hours",
              },
              finalAnswer: "$3.6$ hours (3 h 36 min)",
              workings: [
                {
                  working:
                    "$\\frac16+\\frac19=\\frac{3+2}{18}=\\frac5{18}$ tank per hour",
                  reasoning:
                    "Add the fractions of the tank emptied by each pump in one hour.",
                  marks: "M1",
                },
                {
                  working: "$t=1\\div\\frac5{18}=\\frac{18}{5}=3.6$ hours",
                  reasoning:
                    "Time equals one whole tank divided by the combined hourly rate.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-work-4",
              difficulty: "advanced",
              prompt:
                "Four builders, each working at the same rate, build 36 metres of wall in 9 days. How many metres can 6 builders build in 5 days at the same rate?",
              answer: { type: "numeric", value: 30, unit: "m" },
              finalAnswer: "$30\\text{ m}$",
              workings: [
                {
                  working: "Rate per builder per day $=36/(4\\times9)=1$ m",
                  reasoning:
                    "Divide the completed length by the total builder-days to find the unit rate.",
                  marks: "M1",
                },
                {
                  working: "$6\\times5\\times1=30$ m",
                  reasoning:
                    "Length is directly proportional to both builders and days at a fixed rate.",
                  marks: "M1",
                },
                {
                  working: "Length $=30\\text{ m}$",
                  reasoning: "The units are metres of wall constructed.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
