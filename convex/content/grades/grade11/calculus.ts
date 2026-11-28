import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Core Mathematics, additional strand: Calculus. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const functionTable = table(
  ["Function", "f(x)", "f'(x)", "Rule"],
  [
    ["Constant", "c", "0", "Derivative of a constant is zero"],
    ["Linear", "ax + b", "a", "Derivative of x is 1"],
    [
      "Quadratic",
      "ax^2 + bx + c",
      "2ax + b",
      "Power rule: bring down the power",
    ],
    ["Reciprocal", "1/x", "-1/x^2", "Write as x^(-1) first"],
    ["Square root", "sqrt(x)", "1/(2 sqrt(x))", "Write as x^(1/2) first"],
  ],
  "Common functions and their derivatives",
);

export const calculus: StrandSeed = {
  slug: "calculus",
  title: "Calculus",
  subStrands: [
    {
      slug: "functions-and-differentiation",
      title: "Functions and Differentiation (I)",
      description:
        "Understand functions, limits and the first derivative, and apply basic differentiation rules.",
      concepts: [
        makeConcept({
          slug: "functions-and-notation",
          title: "Functions and notation",
          summary:
            "Define a function, identify domain and range, and use function notation.",
          lesson: {
            objectives: [
              "Define a function and function notation",
              "Identify domain and range of a function",
              "Evaluate functions at given values",
            ],
            explanation: [
              "A function is a rule that assigns exactly one output to each input. In function notation, $f(x)$ means 'the output of $f$ when the input is $x$'. For example, if $f(x) = 2x + 3$, then $f(4) = 11$.",
              "The domain is the set of all allowed input values; the range is the set of all possible output values. For $f(x) = \\sqrt{x}$, the domain is $x \\geq 0$ because square roots of negative numbers are not real.",
              "Functions can be linear, quadratic, cubic or other forms. The graph of a function shows how the output changes with the input — a straight line for linear functions, a parabola for quadratics.",
              "Composite functions combine functions: $(f \\circ g)(x) = f(g(x))$ — apply $g$ first, then $f$. The inverse function $f^{-1}$ reverses the process, so $f^{-1}(f(x)) = x$.",
            ],
            keyFacts: [
              {
                title: "Function",
                statement: "A rule assigning exactly one output to each input.",
              },
              {
                title: "Domain",
                statement: "The set of all allowed input values.",
              },
              {
                title: "Range",
                statement: "The set of all possible output values.",
              },
              {
                title: "Composite function",
                statement: "$(f \\circ g)(x) = f(g(x))$ — apply $g$ first.",
              },
            ],
            workedExample: {
              problem:
                "Given $f(x) = x^2 - 3$ and $g(x) = 2x + 1$, find (a) $f(4)$, (b) $(f \\circ g)(2)$.",
              steps: [
                "(a) $f(4) = 4^2 - 3 = 13$",
                "(b) $g(2) = 5$, then $f(5) = 25 - 3 = 22$",
              ],
              answer: "(a) 13  (b) 22",
            },
            commonMistakes: [
              "Evaluating $f(x)$ by forgetting to substitute every $x$",
              "Applying composite functions in the wrong order — $g$ first, then $f$",
              "Confusing domain (inputs) with range (outputs)",
            ],
            realLifeLink:
              "Functions model real relationships — e.g. cost $C(n) = 50 + 20n$ for $n$ items, distance as a function of time.",
            diagrams: [functionTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Function",
              statement:
                "A rule that assigns exactly one output to each input.",
            },
            {
              kind: "definition",
              title: "Domain and range",
              statement: "Domain = allowed inputs; range = possible outputs.",
            },
            {
              kind: "definition",
              title: "Composite function",
              statement: "$(f \\circ g)(x) = f(g(x))$.",
            },
          ],
          questions: [
            vq({
              key: "maths11-calc-1",
              difficulty: "foundation",
              prompt: "If $f(x) = 3x - 2$, what is $f(5)$?",
              answer: num(13),
              finalAnswer: "13",
              steps: [
                s("$f(5) = 3(5) - 2$", "Substitute.", "M1"),
                s("$= 15 - 2 = 13$", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-2",
              difficulty: "foundation",
              prompt: "The domain of $f(x) = \\sqrt{x - 2}$ is:",
              answer: mcq(
                ["$x \\geq 0$", "$x \\geq 2$", "$x > 2$", "All real $x$"],
                1,
              ),
              finalAnswer: "$x \\geq 2$",
              steps: [
                s(
                  "Need $x - 2 \\geq 0$ for a real square root",
                  "Domain restriction.",
                  "M1",
                ),
                s("So $x \\geq 2$", "Solve inequality.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-3",
              difficulty: "standard",
              prompt:
                "Given $f(x) = x^2$ and $g(x) = x + 3$, find $(f \\circ g)(1)$.",
              answer: num(16),
              finalAnswer: "16",
              steps: [
                s("$g(1) = 4$", "Apply $g$ first.", "M1"),
                s("$f(4) = 16$", "Apply $f$.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-4",
              difficulty: "standard",
              prompt: "What is the range of $f(x) = x^2 + 1$?",
              answer: mcq(
                ["$y \\geq 1$", "$y \\leq 1$", "All real $y$", "$y \\geq 0$"],
                0,
              ),
              finalAnswer: "$y \\geq 1$",
              steps: [
                s(
                  "$x^2 \\geq 0$, so $x^2 + 1 \\geq 1$",
                  "Minimum value.",
                  "M1",
                ),
                s("Range is $y \\geq 1$", "State range.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-5",
              difficulty: "advanced",
              prompt:
                "Given $f(x) = 2x + 1$ and $g(x) = x^2 - 4$, find $(g \\circ f)(3)$.",
              answer: num(45),
              finalAnswer: "45",
              steps: [
                s("$f(3) = 7$", "Apply $f$ first.", "M1"),
                s("$g(7) = 49 - 4 = 45$", "Apply $g$.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "limits-and-rate-of-change",
          title: "Limits and rate of change",
          summary:
            "Understand limits as the value a function approaches and connect them to instantaneous rate of change.",
          lesson: {
            objectives: [
              "Explain what a limit of a function means",
              "Estimate limits from tables and graphs",
              "Relate limits to the gradient of a curve",
            ],
            explanation: [
              "A limit describes the value a function approaches as $x$ gets closer and closer to a point, even if the function is not defined exactly at that point. We write $\\lim_{x \\to a} f(x) = L$.",
              "For example, $f(x) = (x^2 - 1)/(x - 1)$ is undefined at $x = 1$, but as $x$ approaches 1, $f(x)$ approaches 2 — because the expression simplifies to $x + 1$ for $x \\neq 1$.",
              "The limit connects to rate of change: the gradient of a curve at a point is the limit of the gradient of the chord as the two points get closer together. This limit is called the derivative.",
              "Limits can be evaluated by substitution when the function is continuous, by factorising when there is a removable discontinuity, or by the behaviour of the graph near the point.",
            ],
            keyFacts: [
              {
                title: "Limit",
                statement:
                  "The value $f(x)$ approaches as $x$ approaches a point.",
              },
              {
                title: "Notation",
                statement: "$\\lim_{x \\to a} f(x) = L$.",
              },
              {
                title: "Derivative",
                statement:
                  "The limit of the gradient of a chord — instantaneous rate of change.",
              },
              {
                title: "Removable discontinuity",
                statement: "A gap in the graph where the limit still exists.",
              },
            ],
            workedExample: {
              problem: "Evaluate $\\lim_{x \\to 2} (x^2 - 4)/(x - 2)$.",
              steps: [
                "Factorise: $(x^2 - 4)/(x - 2) = (x + 2)(x - 2)/(x - 2) = x + 2$ for $x \\neq 2$",
                "As $x \\to 2$, $x + 2 \\to 4$",
              ],
              answer: "4",
            },
            commonMistakes: [
              "Substituting directly when the function is undefined at the point",
              "Thinking a limit requires the function to be defined at that point",
              "Forgetting that the limit gives a value approached, not necessarily the function value",
            ],
            realLifeLink:
              "Instantaneous speed is a limit — average speed over smaller and smaller time intervals approaches the speed at an instant.",
            diagrams: [functionTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Limit",
              statement:
                "The value a function approaches as $x$ approaches a point.",
            },
            {
              kind: "principle",
              title: "Gradient of a curve",
              statement:
                "The limit of chord gradients gives the tangent gradient.",
            },
            {
              kind: "definition",
              title: "Derivative",
              statement:
                "Instantaneous rate of change — the limit of $\\frac{f(x+h)-f(x)}{h}$ as $h \\to 0$.",
            },
          ],
          questions: [
            vq({
              key: "maths11-calc-6",
              difficulty: "foundation",
              prompt: "What does $\\lim_{x \\to 3} f(x) = 5$ tell you?",
              answer: mcq(
                [
                  "$f(3) = 5$",
                  "As $x$ approaches 3, $f(x)$ approaches 5",
                  "The maximum of $f$ is 5",
                  "$f$ is undefined at 3",
                ],
                1,
              ),
              finalAnswer: "As $x$ approaches 3, $f(x)$ approaches 5",
              steps: [
                s(
                  "Limit describes approaching behaviour",
                  "Recall definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "maths11-calc-7",
              difficulty: "foundation",
              prompt: "Evaluate $\\lim_{x \\to 1} (x^2 - 1)/(x - 1)$.",
              answer: num(2),
              finalAnswer: "2",
              steps: [
                s("$(x^2-1)/(x-1) = x+1$ for $x \\neq 1$", "Factorise.", "M1"),
                s("As $x \\to 1$, value $\\to 2$", "Evaluate.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-8",
              difficulty: "standard",
              prompt:
                "The gradient of a curve at a point is best described as:",
              answer: mcq(
                [
                  "The gradient of one chord",
                  "The limit of chord gradients as points get closer",
                  "The average gradient of the whole curve",
                  "The intercept of the curve",
                ],
                1,
              ),
              finalAnswer:
                "The limit of chord gradients as the points get closer",
              steps: [
                s(
                  "Gradient at a point = limit of chord gradient",
                  "Recall definition.",
                  "M1",
                ),
              ],
            }),
            vq({
              key: "maths11-calc-9",
              difficulty: "standard",
              prompt:
                "Explain why $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ is important for calculus.",
              answer: text(
                "it is the limit that defines the derivative of sine; derivatives of trigonometric functions depend on it",
                "needed to differentiate sin x and cos x",
              ),
              finalAnswer:
                "It is the key limit used to derive the derivatives of sine and cosine",
              steps: [
                s("Identify the role", "Standard trigonometric limit.", "M1"),
                s("Connect to derivatives", "Used in differentiation.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-10",
              difficulty: "advanced",
              prompt:
                "A function $f$ has $\\lim_{x \\to 2^-} f(x) = 3$ and $\\lim_{x \\to 2^+} f(x) = 5$. Does $\\lim_{x \\to 2} f(x)$ exist? Explain.",
              answer: text(
                "no — the left and right limits differ, so the two-sided limit does not exist",
                "no, left limit 3 differs from right limit 5",
              ),
              finalAnswer:
                "No — the left and right limits are different, so the limit does not exist",
              steps: [
                s("Compare one-sided limits", "3 vs 5 — unequal.", "M1"),
                s("Conclude", "Two-sided limit DNE.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "differentiation-rules",
          title: "Differentiation rules",
          summary:
            "Differentiate polynomial, reciprocal and root functions using standard rules.",
          lesson: {
            objectives: [
              "Differentiate $x^n$ using the power rule",
              "Differentiate sums and constant multiples",
              "Apply the chain, product and quotient rules",
            ],
            explanation: [
              "The derivative $f'(x)$ measures the instantaneous rate of change of $f$. The power rule states that if $f(x) = x^n$, then $f'(x) = nx^{n-1}$. For example, the derivative of $x^3$ is $3x^2$.",
              "For sums, differentiate term by term: if $f(x) = 3x^2 + 5x - 7$, then $f'(x) = 6x + 5$. Constant terms disappear because their rate of change is zero.",
              "The product rule: if $y = uv$, then $dy/dx = u\\,dv/dx + v\\,du/dx$. The quotient rule: if $y = u/v$, then $dy/dx = (v\\,du/dx - u\\,dv/dx)/v^2$.",
              "The chain rule handles composite functions: if $y = f(g(x))$, then $dy/dx = f'(g(x)) \\cdot g'(x)$ — differentiate the outer function, then multiply by the derivative of the inner function.",
            ],
            keyFacts: [
              {
                title: "Power rule",
                statement: "If $f(x) = x^n$ then $f'(x) = nx^{n-1}$.",
              },
              {
                title: "Constant rule",
                statement: "Derivative of a constant is 0.",
              },
              {
                title: "Product rule",
                statement: "$y = uv \\Rightarrow y' = u v' + v u'$.",
              },
              {
                title: "Chain rule",
                statement:
                  "$y = f(g(x)) \\Rightarrow y' = f'(g(x)) \\cdot g'(x)$.",
              },
            ],
            workedExample: {
              problem: "Differentiate $f(x) = 4x^3 - 6x + 2$ and find $f'(2)$.",
              steps: ["$f'(x) = 12x^2 - 6$", "$f'(2) = 12(4) - 6 = 42$"],
              answer: "$f'(x) = 12x^2 - 6$; $f'(2) = 42$",
            },
            commonMistakes: [
              "Applying the power rule to the coefficient instead of the variable power",
              "Forgetting to multiply by the inner derivative in the chain rule",
              "Differentiating term by term incorrectly for products — $x \\cdot x^2$ is not $1 \\cdot 2x$",
            ],
            realLifeLink:
              "Marginal cost in economics is the derivative of the total cost function — how much extra one more unit costs.",
            diagrams: [functionTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Power rule",
              statement: "$(x^n)' = nx^{n-1}$.",
            },
            {
              kind: "formula",
              title: "Sum rule",
              statement: "Differentiate each term separately.",
            },
            {
              kind: "formula",
              title: "Chain rule",
              statement: "$(f(g(x)))' = f'(g(x)) \\cdot g'(x)$.",
            },
          ],
          questions: [
            vq({
              key: "maths11-calc-11",
              difficulty: "foundation",
              prompt: "Differentiate $f(x) = x^4$.",
              answer: text("$4x^3$", "4x^3"),
              finalAnswer: "$4x^3$",
              steps: [
                s("Power rule: $4x^{4-1}$", "Apply rule.", "M1"),
                s("$= 4x^3$", "Simplify.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-12",
              difficulty: "foundation",
              prompt: "Differentiate $f(x) = 7$.",
              answer: text("0", "zero"),
              finalAnswer: "0",
              steps: [
                s("Derivative of a constant is 0", "Constant rule.", "B1"),
              ],
            }),
            vq({
              key: "maths11-calc-13",
              difficulty: "standard",
              prompt: "Differentiate $f(x) = 3x^2 - 8x + 5$.",
              answer: text("$6x - 8$", "6x - 8"),
              finalAnswer: "$6x - 8$",
              steps: [
                s("Term by term: $6x - 8 + 0$", "Power rule each term.", "M1"),
                s("$f'(x) = 6x - 8$", "Write result.", "A1"),
              ],
            }),
            vq({
              key: "maths11-calc-14",
              difficulty: "standard",
              prompt: "Differentiate $f(x) = (2x + 1)^3$ using the chain rule.",
              answer: text("$6(2x+1)^2$", "6(2x + 1)^2"),
              finalAnswer: "$6(2x + 1)^2$",
              steps: [
                s(
                  "Outer: $3(2x+1)^2$, inner derivative $2$",
                  "Apply chain rule.",
                  "M1",
                ),
                s(
                  "$f'(x) = 3(2x+1)^2 \\cdot 2 = 6(2x+1)^2$",
                  "Multiply.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "maths11-calc-15",
              difficulty: "advanced",
              prompt:
                "Differentiate $f(x) = x^2 \\sin x$ using the product rule, stating $u$, $v$, $u'$ and $v'$.",
              answer: text(
                "$u=x^2, v=\\sin x, u'=2x, v'=\\cos x$; $f'(x)=2x\\sin x + x^2\\cos x$",
                "2x sin x + x^2 cos x",
              ),
              finalAnswer: "$f'(x) = 2x\\sin x + x^2\\cos x$",
              steps: [
                s("Choose $u = x^2$, $v = \\sin x$", "Identify parts.", "M1"),
                s(
                  "$f' = uv' + vu' = x^2\\cos x + \\sin x \\cdot 2x$",
                  "Apply product rule.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
