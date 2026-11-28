import type { StrandSeed } from "../../types.ts";
import { makeConcept, makeQuestion } from "./_shared.ts";

export const geometry: StrandSeed = {
  slug: "geometry",
  title: "Geometry",
  subStrands: [
    {
      slug: "coordinates-and-graphs",
      title: "Coordinates and Graphs",
      description:
        "Plot and interpret coordinates, graphs and straight-line relationships on the Cartesian plane.",
      concepts: [
        makeConcept({
          slug: "plotting-and-interpreting-linear-graphs",
          title: "Plotting and interpreting linear graphs",
          summary:
            "Generate coordinate pairs from a linear rule, plot them accurately and interpret graph features.",
          lesson: {
            objectives: [
              "Generate ordered pairs from a rule",
              "Plot points accurately on Cartesian axes",
              "Interpret intercepts and the relationship shown by a straight-line graph",
            ],
            explanation: [
              "A coordinate pair $(x,y)$ identifies a point: move horizontally by $x$ and vertically by $y$. The horizontal axis is the x-axis and the vertical axis is the y-axis.",
              "To draw a graph of a linear rule, choose several x-values, calculate their corresponding y-values, plot the ordered pairs and join them with a straight line. Use a consistent scale and label the axes.",
              "The point where a graph crosses the y-axis has $x=0$ and is its y-intercept. A rising line has positive gradient; a falling line has negative gradient. The graph helps show how one quantity changes with another.",
            ],
            keyFacts: [
              {
                title: "Ordered pair",
                statement: "$(x,y)$ is located by moving x first, then y.",
              },
              {
                title: "Y-intercept",
                statement: "The graph crosses the y-axis where $x=0$.",
              },
            ],
            workedExample: {
              problem: "Complete two points for $y=2x+1$ when $x=0$ and $x=2$.",
              steps: [
                "For $x=0$, $y=2(0)+1=1$, giving $(0,1)$.",
                "For $x=2$, $y=2(2)+1=5$, giving $(2,5)$.",
              ],
              answer: "$(0,1)$ and $(2,5)$",
            },
            commonMistakes: [
              "Plotting $(x,y)$ as $(y,x)$",
              "Using inconsistent intervals on graph axes",
              "Forgetting to label axes or units in a context",
            ],
            realLifeLink:
              "Graphs help compare journeys, costs, rainfall or production over time and reveal how one quantity changes as another changes.",
          },
          principles: [
            {
              kind: "convention",
              title: "Coordinate order",
              statement:
                "In $(x,y)$, give the horizontal coordinate first and the vertical coordinate second.",
            },
            {
              kind: "principle",
              title: "Linear graph",
              statement:
                "A linear relationship has a constant rate of change and is represented by a straight line.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-coord-1",
              difficulty: "foundation",
              prompt:
                "Which ordered pair lies 3 units to the right of the origin and 2 units below it?",
              answer: {
                type: "mcq",
                options: ["$(-3,2)$", "$(3,-2)$", "$(-2,3)$", "$(2,-3)$"],
                correctIndex: 1,
              },
              finalAnswer: "$(3,-2)$",
              workings: [
                {
                  working: "Right gives $x=3$; below gives $y=-2$.",
                  reasoning:
                    "Horizontal displacement is recorded first and downward vertical displacement is negative.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-coord-2",
              difficulty: "standard",
              prompt: "For $y=3x-2$, find $y$ when $x=4$.",
              answer: { type: "numeric", value: 10 },
              finalAnswer: "$10$",
              workings: [
                {
                  working: "$y=3(4)-2$",
                  reasoning: "Substitute 4 for x in the given rule.",
                  marks: "M1",
                },
                {
                  working: "$y=10$",
                  reasoning:
                    "Evaluate the expression to obtain the coordinate value.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-coord-3",
              difficulty: "standard",
              prompt:
                "A straight-line graph crosses the y-axis at $(0,-3)$. State its y-intercept.",
              answer: { type: "numeric", value: -3 },
              finalAnswer: "$-3$",
              workings: [
                {
                  working: "The y-intercept is the y-coordinate where $x=0$.",
                  reasoning: "The given crossing point has y-coordinate $-3$.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-coord-4",
              difficulty: "advanced",
              prompt:
                "A water tank contains 500 litres at the start of filling and gains 40 litres each minute. Write a rule for volume $V$ after $t$ minutes, then find the volume after 8 minutes.",
              answer: { type: "numeric", value: 820, unit: "L" },
              finalAnswer: "$V=40t+500$; $820\\text{ L}$",
              workings: [
                {
                  working: "$V=40t+500$",
                  reasoning:
                    "The constant increase per minute is 40 and the starting amount is 500 litres.",
                  marks: "M1",
                },
                {
                  working: "$V=40(8)+500=320+500=820$",
                  reasoning: "Substitute 8 minutes into the linear rule.",
                  marks: "M1",
                },
                {
                  working: "Volume $=820\\text{ L}$",
                  reasoning:
                    "The computed value is the tank's volume after eight minutes.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "scale-drawing",
      title: "Scale Drawing",
      description:
        "Use representative fractions and scale drawings to calculate real and drawing lengths.",
      concepts: [
        makeConcept({
          slug: "scale-factor-and-real-distance",
          title: "Scale factors and real distances",
          summary:
            "Interpret a scale, convert units consistently and find corresponding map and actual distances.",
          lesson: {
            objectives: [
              "Interpret a scale as a ratio of drawing length to actual length",
              "Calculate actual or drawing distance using a stated scale",
              "Convert between centimetres and kilometres accurately",
            ],
            explanation: [
              "A scale drawing keeps lengths in the same ratio as the real object or place. A scale of $1:50\\,000$ means one unit on the drawing represents 50,000 of the same units in reality.",
              "For maps, convert the actual distance to the same unit as the map distance before applying the scale. Since $100\\,000$ cm equals 1 km, a scale of $1:100\\,000$ means 1 cm represents 1 km.",
              "A scale drawing is useful only when the same scale is used consistently. Distances along curved routes may differ from straight-line map distances, so follow the wording of the question.",
            ],
            keyFacts: [
              {
                title: "Representative fraction",
                statement:
                  "$\\text{scale}=\\frac{\\text{drawing length}}{\\text{actual length}}$ in matching units.",
              },
              {
                title: "Map conversion",
                statement: "$100\\,000\\text{ cm}=1\\text{ km}$.",
              },
            ],
            workedExample: {
              problem:
                "On a map with scale $1:50\\,000$, two places are 6 cm apart. Find the actual distance in kilometres.",
              steps: [
                "Actual distance $=6\\times50\\,000=300\\,000$ cm.",
                "$300\\,000$ cm $=3$ km.",
              ],
              answer: "3 km",
            },
            commonMistakes: [
              "Comparing centimetres with kilometres directly without unit conversion",
              "Using the scale upside down",
              "Forgetting that actual distance is larger than drawing distance at a scale less than 1",
            ],
            realLifeLink:
              "Scale drawings are used in road maps, building plans, land surveys and route planning.",
          },
          principles: [
            {
              kind: "definition",
              title: "Scale",
              statement:
                "A scale is the ratio of drawing length to actual length in the same units.",
            },
            {
              kind: "convention",
              title: "Unit conversion",
              statement:
                "Convert both quantities to the same units before applying a scale ratio.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-scale-1",
              difficulty: "foundation",
              prompt:
                "A plan uses a scale of $1:100$. A wall is 4 cm long on the plan. What is its actual length?",
              answer: {
                type: "mcq",
                options: ["4 cm", "40 cm", "4 m", "400 m"],
                correctIndex: 2,
              },
              finalAnswer: "$4\\text{ m}$",
              workings: [
                {
                  working: "$4\\times100=400$ cm $=4$ m",
                  reasoning:
                    "Multiply the plan length by 100 and convert centimetres to metres.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-scale-2",
              difficulty: "standard",
              prompt:
                "A map has scale $1:25\\,000$. Find the actual distance represented by 8 cm, in kilometres.",
              answer: { type: "numeric", value: 2, unit: "km" },
              finalAnswer: "$2\\text{ km}$",
              workings: [
                {
                  working: "$8\\times25\\,000=200\\,000$ cm",
                  reasoning:
                    "Multiply the map length by the representative scale to find actual centimetres.",
                  marks: "M1",
                },
                {
                  working: "$200\\,000\\text{ cm}=2\\text{ km}$",
                  reasoning:
                    "Convert centimetres to kilometres using 100,000 cm per kilometre.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-scale-3",
              difficulty: "standard",
              prompt:
                "The actual length of a classroom is 12 m. Find its length on a plan drawn to scale $1:200$.",
              answer: { type: "numeric", value: 6, unit: "cm" },
              finalAnswer: "$6\\text{ cm}$",
              workings: [
                {
                  working: "$12\\text{ m}=1\\,200\\text{ cm}$",
                  reasoning:
                    "Convert the actual length to centimetres to match the plan unit.",
                  marks: "M1",
                },
                {
                  working: "$1\\,200/200=6$ cm",
                  reasoning:
                    "Divide actual length by the scale denominator to find drawing length.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-scale-4",
              difficulty: "advanced",
              prompt:
                "A route on a map measures 13.6 cm. The scale is $1:250\\,000$. Find the actual route length in kilometres.",
              answer: { type: "numeric", value: 34, unit: "km" },
              finalAnswer: "$34\\text{ km}$",
              workings: [
                {
                  working: "$13.6\\times250\\,000=3\\,400\\,000$ cm",
                  reasoning: "Apply the scale to the measured map length.",
                  marks: "M1",
                },
                {
                  working: "$3\\,400\\,000/100\\,000=34$ km",
                  reasoning: "Convert actual centimetres into kilometres.",
                  marks: "M1",
                },
                {
                  working: "Actual distance $=34$ km",
                  reasoning: "The result is stated in the requested unit.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "similarity-and-enlargement",
      title: "Similarity and Enlargement",
      description:
        "Identify similar shapes and use scale factors to calculate corresponding lengths and areas.",
      concepts: [
        makeConcept({
          slug: "similarity-scale-factor",
          title: "Similarity and scale factors",
          summary:
            "Use equal corresponding angles and proportional sides to identify similar figures and solve enlargement problems.",
          lesson: {
            objectives: [
              "Recognise similar shapes from corresponding angles and sides",
              "Find a linear scale factor between similar figures",
              "Use the square of the scale factor to compare areas",
            ],
            explanation: [
              "Similar shapes have equal corresponding angles and proportional corresponding side lengths. They may differ in size, but their shape is the same.",
              "The linear scale factor is the ratio of a length in the image to its corresponding original length. Multiply or divide corresponding lengths by this factor consistently.",
              "Areas scale by the square of the linear scale factor. If lengths are doubled, areas become four times as large; this follows because area involves two dimensions.",
            ],
            keyFacts: [
              {
                title: "Similarity",
                statement:
                  "Corresponding angles are equal and corresponding sides are in the same ratio.",
              },
              {
                title: "Area scale",
                statement:
                  "$\\text{area scale factor}=(\\text{linear scale factor})^2$.",
              },
            ],
            workedExample: {
              problem:
                "A triangle is enlarged by scale factor 3. Its original area is $8\\text{ cm}^2$. Find the new area.",
              steps: [
                "Area factor $=3^2=9$.",
                "New area $=8\\times9=72\\text{ cm}^2$.",
              ],
              answer: "$72\\text{ cm}^2$",
            },
            commonMistakes: [
              "Applying a linear scale factor directly to area",
              "Comparing non-corresponding sides",
              "Assuming equal shape means equal size",
            ],
            realLifeLink:
              "Similarity is used in scale models, maps, photography, design and estimating inaccessible heights.",
          },
          principles: [
            {
              kind: "definition",
              title: "Similar figures",
              statement:
                "Similar figures have equal corresponding angles and proportional corresponding sides.",
            },
            {
              kind: "property",
              title: "Area factor",
              statement:
                "Areas of similar figures are in the ratio of the squares of their linear scale factor.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-sim-1",
              difficulty: "foundation",
              prompt:
                "Two similar rectangles have corresponding lengths 4 cm and 12 cm. What is the enlargement scale factor from the smaller to the larger rectangle?",
              answer: {
                type: "mcq",
                options: ["$\\frac13$", "3", "8", "16"],
                correctIndex: 1,
              },
              finalAnswer: "3",
              workings: [
                {
                  working: "$12/4=3$",
                  reasoning:
                    "Divide the larger corresponding length by the smaller one.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-sim-2",
              difficulty: "standard",
              prompt:
                "A 5 cm side in a shape corresponds to a 15 cm side in a similar enlargement. Find the length corresponding to an original 8 cm side.",
              answer: { type: "numeric", value: 24, unit: "cm" },
              finalAnswer: "$24\\text{ cm}$",
              workings: [
                {
                  working: "Scale factor $=15/5=3$",
                  reasoning:
                    "Find the common ratio between corresponding lengths.",
                  marks: "M1",
                },
                {
                  working: "$8\\times3=24$ cm",
                  reasoning:
                    "Apply the same linear scale factor to the corresponding 8 cm side.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-sim-3",
              difficulty: "standard",
              prompt:
                "A figure is enlarged by scale factor 4. Its original area is $6\\text{ cm}^2$. Find the enlarged area.",
              answer: { type: "numeric", value: 96, unit: "cm²" },
              finalAnswer: "$96\\text{ cm}^2$",
              workings: [
                {
                  working: "Area factor $=4^2=16$",
                  reasoning:
                    "Area changes by the square of the linear scale factor.",
                  marks: "M1",
                },
                {
                  working: "$6\\times16=96\\text{ cm}^2$",
                  reasoning:
                    "Multiply the original area by the area scale factor.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-sim-4",
              difficulty: "advanced",
              prompt:
                "Two similar triangles have areas $25\\text{ cm}^2$ and $100\\text{ cm}^2$. A corresponding side of the smaller triangle is 7 cm. Find the corresponding side of the larger triangle.",
              answer: { type: "numeric", value: 14, unit: "cm" },
              finalAnswer: "$14\\text{ cm}$",
              workings: [
                {
                  working: "Area ratio $=100/25=4$",
                  reasoning: "Compare larger area to smaller area.",
                  marks: "M1",
                },
                {
                  working: "Linear scale factor $=\\sqrt4=2$",
                  reasoning:
                    "The linear factor is the square root of the area factor for similar figures.",
                  marks: "M1",
                },
                {
                  working: "$7\\times2=14$ cm",
                  reasoning:
                    "Apply the linear scale factor to the smaller corresponding side.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "trigonometry",
      title: "Trigonometry",
      description:
        "Use sine, cosine and tangent ratios to find unknown sides or angles in right-angled triangles.",
      concepts: [
        makeConcept({
          slug: "right-angled-trigonometric-ratios",
          title: "Sine, cosine and tangent",
          summary:
            "Identify opposite, adjacent and hypotenuse relative to an angle and select the appropriate trigonometric ratio.",
          lesson: {
            objectives: [
              "Label the sides of a right-angled triangle relative to an acute angle",
              "Select sine, cosine or tangent to relate sides and angles",
              "Find an unknown side or angle using a calculator",
            ],
            explanation: [
              "In a right-angled triangle, the hypotenuse is opposite the right angle. Relative to the chosen acute angle, the opposite side is across from it and the adjacent side touches it but is not the hypotenuse.",
              "The ratios are $\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}$, and $\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$. Remember them using SOH-CAH-TOA.",
              "Choose the ratio containing the known side and required side or angle. Check the calculator is in degree mode when angles are given in degrees, and round only as directed.",
            ],
            keyFacts: [
              { title: "Sine", statement: "$\\sin\\theta=\\frac{O}{H}$" },
              { title: "Cosine", statement: "$\\cos\\theta=\\frac{A}{H}$" },
              { title: "Tangent", statement: "$\\tan\\theta=\\frac{O}{A}$" },
            ],
            workedExample: {
              problem:
                "In a right triangle, the side opposite angle $30^\\circ$ is 5 cm. Find the hypotenuse.",
              steps: [
                "Use $\\sin30^\\circ=\\frac{5}{h}$.",
                "$h=\\frac{5}{\\sin30^\\circ}$.",
                "Since $\\sin30^\\circ=0.5$, $h=10$ cm.",
              ],
              answer: "$10\\text{ cm}$",
            },
            commonMistakes: [
              "Identifying opposite and adjacent relative to the wrong angle",
              "Using cosine where tangent is needed",
              "Entering a calculator angle in radians instead of degrees",
            ],
            realLifeLink:
              "Trigonometry helps estimate heights and distances in surveying, construction, navigation and safe ramp design.",
          },
          principles: [
            {
              kind: "definition",
              title: "Sine ratio",
              statement:
                "$\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$.",
            },
            {
              kind: "definition",
              title: "Cosine ratio",
              statement:
                "$\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}$.",
            },
            {
              kind: "definition",
              title: "Tangent ratio",
              statement:
                "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-trig-1",
              difficulty: "foundation",
              prompt:
                "In a right-angled triangle, which ratio is opposite divided by adjacent?",
              answer: {
                type: "mcq",
                options: [
                  "$\\sin\\theta$",
                  "$\\cos\\theta$",
                  "$\\tan\\theta$",
                  "$\\frac{1}{\\tan\\theta}$",
                ],
                correctIndex: 2,
              },
              finalAnswer: "$\\tan\\theta$",
              workings: [
                {
                  working: "$\\tan\\theta=\\frac{O}{A}$",
                  reasoning: "The tangent ratio is opposite over adjacent.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-trig-2",
              difficulty: "standard",
              prompt:
                "A right-angled triangle has an angle of $40^\\circ$ and an adjacent side of 12 cm. Find the opposite side to 1 decimal place.",
              answer: {
                type: "numeric",
                value: 10.1,
                tolerance: 0.05,
                unit: "cm",
              },
              finalAnswer: "$10.1\\text{ cm}$",
              workings: [
                {
                  working: "$\\tan40^\\circ=O/12$",
                  reasoning:
                    "Tangent relates the opposite and adjacent sides for the given angle.",
                  marks: "M1",
                },
                {
                  working: "$O=12\\tan40^\\circ\\approx10.069$ cm",
                  reasoning: "Rearrange and evaluate in degree mode.",
                  marks: "M1",
                },
                {
                  working: "$O\\approx10.1$ cm",
                  reasoning: "Round the calculated side to 1 decimal place.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-trig-3",
              difficulty: "standard",
              prompt:
                "A right-angled triangle has adjacent side 8 cm and hypotenuse 10 cm relative to angle $\\theta$. Find $\\theta$ to the nearest degree.",
              answer: {
                type: "numeric",
                value: 37,
                tolerance: 0.5,
                unit: "degrees",
              },
              finalAnswer: "$37^\\circ$",
              workings: [
                {
                  working: "$\\cos\\theta=8/10=0.8$",
                  reasoning: "Cosine uses adjacent over hypotenuse.",
                  marks: "M1",
                },
                {
                  working: "$\\theta=\\cos^{-1}(0.8)\\approx36.87^\\circ$",
                  reasoning: "Use the inverse cosine function in degree mode.",
                  marks: "M1",
                },
                {
                  working: "$\\theta\\approx37^\\circ$",
                  reasoning: "Round to the nearest degree as requested.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-trig-4",
              difficulty: "advanced",
              prompt:
                "A 12 m ladder rests against a vertical wall. It makes an angle of $68^\\circ$ with the horizontal ground. How high up the wall does it reach? Give the answer to 1 decimal place.",
              answer: {
                type: "numeric",
                value: 11.1,
                tolerance: 0.05,
                unit: "m",
              },
              finalAnswer: "$11.1\\text{ m}$",
              workings: [
                {
                  working: "$\\sin68^\\circ=h/12$",
                  reasoning:
                    "The wall height is opposite the ground angle and the ladder is the hypotenuse.",
                  marks: "M1",
                },
                {
                  working: "$h=12\\sin68^\\circ\\approx11.128$ m",
                  reasoning: "Rearrange and evaluate using degree mode.",
                  marks: "M1",
                },
                {
                  working: "$h\\approx11.1$ m",
                  reasoning: "Round the height to 1 decimal place.",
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
