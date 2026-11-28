import type { GradeExtras, QuestionSeed } from "../../types.ts";
import type { Markscheme } from "../../../schema/content.ts";

const q = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principle: Markscheme["principles"][number],
  steps: Markscheme["steps"],
  finalAnswer: string,
  examinerNotes: string[] = [],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: { principles: [principle], steps, finalAnswer, examinerNotes },
});

export const dataExtras: GradeExtras = {
  "data-handling-and-probability": {
    concepts: {
      "data-presentation": [
        {
          slug: "drawing-pie-charts-from-frequencies",
          title: "Drawing pie charts from frequencies",
          summary:
            "Convert category frequencies into sector angles and check that a complete pie chart makes 360 degrees.",
          lesson: {
            objectives: [
              "Find the total frequency in a data set",
              "Convert each frequency into a pie-chart angle",
              "Check that all sector angles total a full turn",
            ],
            explanation: [
              "A pie chart represents the whole data set as a complete turn of $360^\\circ$. A category's frequency is its fraction of the total, so its sector angle is $\\frac{\\text{frequency}}{\\text{total}}\\times360^\\circ$. A larger frequency therefore receives a proportionally larger sector.",
              "First add the frequencies to find the total, then calculate each angle. The angles should sum to $360^\\circ$; this is a useful check for arithmetic errors. Draw each angle accurately from the centre and label the sector or provide a key.",
            ],
            keyFacts: [
              {
                title: "Sector angle",
                statement:
                  "$\\text{angle}=\\frac{f}{N}\\times360^\\circ$, where $f$ is category frequency and $N$ is total frequency.",
              },
              {
                title: "Full circle",
                statement:
                  "All sectors in a complete pie chart sum to $360^\\circ$.",
              },
            ],
            workedExample: {
              problem:
                "A class of 40 learners chooses football (20), netball (12) or athletics (8). Find each pie-chart angle.",
              steps: [
                "Football: $\\frac{20}{40}\\times360^\\circ=180^\\circ$",
                "Netball: $\\frac{12}{40}\\times360^\\circ=108^\\circ$",
                "Athletics: $\\frac{8}{40}\\times360^\\circ=72^\\circ$; check $180+108+72=360$",
              ],
              answer:
                "Football $180^\\circ$, netball $108^\\circ$, athletics $72^\\circ$",
            },
            commonMistakes: [
              "Using 100 degrees rather than 360 degrees for the full circle",
              "Dividing by one category's frequency instead of the total",
              "Failing to check the sector angles add to 360 degrees",
            ],
            realLifeLink:
              "A school can use a pie chart to compare how learners travel to school or choose activities.",
          },
          questions: [
            q(
              "g8xb-pie-1",
              "foundation",
              2,
              "In a group of 30 learners, 10 choose football. What angle represents football in a pie chart?",
              {
                type: "mcq",
                options: [
                  "$60^\\circ$",
                  "$90^\\circ$",
                  "$120^\\circ$",
                  "$180^\\circ$",
                ],
                correctIndex: 2,
              },
              {
                kind: "formula",
                title: "Pie-chart angle",
                statement: "$\\text{angle}=\\frac{f}{N}\\times360^\\circ$.",
              },
              [
                {
                  working: "$\\frac{10}{30}\\times360^\\circ$",
                  reasoning: "The category is one third of the total group.",
                  marks: "M1",
                },
                {
                  working: "$120^\\circ$",
                  reasoning:
                    "One third of a full $360^\\circ$ turn is $120^\\circ$.",
                  marks: "A1",
                },
              ],
              "$120^\\circ$",
            ),
            q(
              "g8xb-pie-2",
              "standard",
              2,
              "A school survey finds 12 learners walk, 18 use a matatu and 10 cycle. Find the sector angle for learners who use a matatu.",
              { type: "numeric", value: 162, unit: "degrees" },
              {
                kind: "formula",
                title: "Pie-chart angle",
                statement: "$\\text{angle}=\\frac{f}{N}\\times360^\\circ$.",
              },
              [
                {
                  working:
                    "Total $=12+18+10=40$; matatu fraction $=\\frac{18}{40}$",
                  reasoning:
                    "Add all responses to find the full data set, then form the category fraction.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{18}{40}\\times360^\\circ=162^\\circ$",
                  reasoning: "Multiply the matatu proportion by a full turn.",
                  marks: "A1",
                },
              ],
              "$162^\\circ$",
            ),
            q(
              "g8xb-pie-3",
              "standard",
              2,
              "In a pie chart for 24 learners, 6 choose chess. Find the angle for chess.",
              { type: "numeric", value: 90, unit: "degrees" },
              {
                kind: "formula",
                title: "Pie-chart angle",
                statement: "$\\text{angle}=\\frac{f}{N}\\times360^\\circ$.",
              },
              [
                {
                  working: "$\\frac{6}{24}\\times360^\\circ$",
                  reasoning:
                    "Six of 24 learners make one quarter of the whole.",
                  marks: "M1",
                },
                {
                  working: "$90^\\circ$",
                  reasoning: "One quarter of $360^\\circ$ is $90^\\circ$.",
                  marks: "A1",
                },
              ],
              "$90^\\circ$",
            ),
            q(
              "g8xb-pie-4",
              "advanced",
              3,
              "A total of 60 learners were surveyed. Their preferred sports were football 25, netball 15, volleyball 12 and athletics 8. Find the sector angle for each sport and verify the total.",
              {
                type: "text",
                accepted: [
                  "football 150 degrees, netball 90 degrees, volleyball 72 degrees, athletics 48 degrees; total 360 degrees",
                  "150, 90, 72, 48 degrees; sum 360",
                ],
              },
              {
                kind: "formula",
                title: "Pie-chart sector",
                statement:
                  "$\\text{angle}=\\frac{f}{N}\\times360^\\circ$ and a full chart totals $360^\\circ$.",
              },
              [
                {
                  working:
                    "Football $=\\frac{25}{60}\\times360=150^\\circ$; netball $=\\frac{15}{60}\\times360=90^\\circ$",
                  reasoning:
                    "Convert each frequency to its fraction of all 60 learners.",
                  marks: "M1",
                },
                {
                  working: "Volleyball $=72^\\circ$; athletics $=48^\\circ$",
                  reasoning:
                    "Apply the same total-frequency formula to the remaining categories.",
                  marks: "M1",
                },
                {
                  working: "$150+90+72+48=360^\\circ$",
                  reasoning:
                    "The sum equals one full turn, confirming the angles represent the complete group.",
                  marks: "A1",
                },
              ],
              "Football $150^\\circ$, netball $90^\\circ$, volleyball $72^\\circ$, athletics $48^\\circ$; total $360^\\circ$.",
            ),
          ],
        },
        {
          slug: "interpreting-line-graphs",
          title: "Interpreting line graphs",
          summary:
            "Read and compare changing quantities on a line graph, including rises, falls and intervals of no change.",
          lesson: {
            objectives: [
              "Read values from a line graph's labelled axes",
              "Describe increases, decreases and steady intervals",
              "Compare values or changes over stated intervals",
            ],
            explanation: [
              "A line graph displays how a quantity changes, often over time. The horizontal axis usually shows time or an ordered variable, and the vertical axis shows the quantity being measured. Read both axes and their scales before interpreting a plotted point.",
              "A line rising from left to right shows an increase; a falling line shows a decrease; a horizontal segment shows no change. Compare endpoints to find the net change over an interval. Do not assume a plotted point is a category count unless the axes and context support that reading.",
            ],
            keyFacts: [
              {
                title: "Reading a point",
                statement:
                  "Read the horizontal value first, then the corresponding vertical value using the axis scales.",
              },
              {
                title: "Trend",
                statement:
                  "Rising means increasing, falling means decreasing, and horizontal means unchanged.",
              },
            ],
            workedExample: {
              problem:
                "A line graph gives the amount of water in a tank: Monday 80 L, Tuesday 65 L and Wednesday 65 L. Describe the change from Monday to Wednesday.",
              steps: [
                "Monday to Tuesday: $80-65=15$ L decrease",
                "Tuesday to Wednesday: $65-65=0$ L change",
                "Overall Monday to Wednesday: $80-65=15$ L decrease",
              ],
              answer:
                "The water decreases by 15 L, then stays unchanged; overall it falls by 15 L.",
            },
            commonMistakes: [
              "Ignoring the axis scale and reading grid squares as single units",
              "Describing a horizontal segment as an increase",
              "Reporting a final value instead of the change when asked for change",
            ],
            realLifeLink:
              "Line graphs can show daily rainfall, school attendance over a term or water levels in a tank.",
          },
          questions: [
            q(
              "g8xb-linegraph-1",
              "foundation",
              2,
              "On a line graph of water in a tank, the plotted values are 50 L at 8 a.m. and 70 L at 9 a.m. What happened to the water amount?",
              {
                type: "mcq",
                options: [
                  "It increased by 20 L",
                  "It decreased by 20 L",
                  "It stayed the same",
                  "It increased by 70 L",
                ],
                correctIndex: 0,
              },
              {
                kind: "principle",
                title: "Change",
                statement: "Change equals later value minus earlier value.",
              },
              [
                {
                  working: "$70-50=20$ L",
                  reasoning:
                    "Compare the later reading with the earlier reading.",
                  marks: "M1",
                },
                {
                  working: "Increased by 20 L",
                  reasoning:
                    "The later amount is greater, so the change is an increase.",
                  marks: "A1",
                },
              ],
              "The amount increased by 20 L.",
            ),
            q(
              "g8xb-linegraph-2",
              "standard",
              2,
              "A line graph shows rainfall of 18 mm on Monday, 12 mm on Tuesday and 12 mm on Wednesday. How much did rainfall decrease from Monday to Tuesday?",
              { type: "numeric", value: 6, unit: "mm" },
              {
                kind: "principle",
                title: "Decrease",
                statement:
                  "Decrease equals the earlier value minus the later value when the later value is smaller.",
              },
              [
                {
                  working: "$18-12$",
                  reasoning:
                    "Subtract Tuesday's rainfall from Monday's rainfall.",
                  marks: "M1",
                },
                {
                  working: "$6$ mm",
                  reasoning: "Rainfall fell by 6 mm over that interval.",
                  marks: "A1",
                },
              ],
              "$6$ mm",
            ),
            q(
              "g8xb-linegraph-3",
              "standard",
              2,
              "A line graph shows a matatu's distance from town as 0 km at 7:00, 20 km at 7:30 and 20 km at 8:00. During which interval was the distance unchanged?",
              {
                type: "text",
                accepted: [
                  "7:30 to 8:00",
                  "between 7:30 and 8:00",
                  "7.30 am to 8.00 am",
                ],
              },
              {
                kind: "property",
                title: "Horizontal segment",
                statement:
                  "A horizontal segment means the measured quantity has not changed over that interval.",
              },
              [
                {
                  working: "Distance at 7:30 $=20$ km and at 8:00 $=20$ km",
                  reasoning:
                    "Compare the two values at the interval's endpoints.",
                  marks: "M1",
                },
                {
                  working: "7:30 to 8:00",
                  reasoning:
                    "Equal readings mean the distance is unchanged during this interval.",
                  marks: "A1",
                },
              ],
              "From 7:30 to 8:00 the distance was unchanged.",
            ),
            q(
              "g8xb-linegraph-4",
              "advanced",
              3,
              "A line graph records a water tank's volume: 8:00, 120 L; 9:00, 90 L; 10:00, 90 L; 11:00, 150 L. Describe the changes in each interval and the overall change from 8:00 to 11:00.",
              {
                type: "text",
                accepted: [
                  "decreased 30 L, unchanged, increased 60 L; overall increased 30 L",
                  "8-9 fell 30 L; 9-10 no change; 10-11 rose 60 L; net rise 30 L",
                ],
              },
              {
                kind: "principle",
                title: "Interval and net change",
                statement:
                  "Subtract endpoint values for each interval; overall change compares only the first and last values.",
              },
              [
                {
                  working:
                    "$120-90=30$ L decrease; $90-90=0$ L; $150-90=60$ L increase",
                  reasoning:
                    "Compare adjacent readings to describe each time interval.",
                  marks: "M1",
                },
                {
                  working: "$150-120=30$ L increase",
                  reasoning:
                    "Compare the final value with the initial value for net change.",
                  marks: "M1",
                },
                {
                  working:
                    "Decreased 30 L, unchanged, increased 60 L; net increase 30 L",
                  reasoning:
                    "State direction as well as amount for each interval and overall.",
                  marks: "A1",
                },
              ],
              "8:00–9:00 decreased 30 L; 9:00–10:00 was unchanged; 10:00–11:00 increased 60 L; overall increase 30 L.",
            ),
          ],
        },
        {
          slug: "mean-median-and-mode-ungrouped-data",
          title: "Mean, median and mode of ungrouped data",
          summary:
            "Find and interpret the mean, median and mode for a small set of ungrouped values.",
          lesson: {
            objectives: [
              "Calculate the mean from a total and number of values",
              "Order values to find the median",
              "Identify the most frequent value as the mode",
            ],
            explanation: [
              "The mean shares the total equally across all observations: add the values and divide by how many there are. The median is the middle value after sorting the data into order. If there is an even number of values, the median is the mean of the two middle values.",
              "The mode is the value occurring most often; a data set may have one mode, more than one mode, or no mode if no value repeats. Always order data before finding the median, but use the original total for the mean. These measures describe a typical value in different ways.",
            ],
            keyFacts: [
              {
                title: "Mean",
                statement:
                  "Mean $=\\frac{\\text{sum of values}}{\\text{number of values}}$.",
              },
              {
                title: "Median and mode",
                statement:
                  "Median is the middle ordered value (or mean of the two middle values); mode is the most frequent value.",
              },
            ],
            workedExample: {
              problem: "Find the mean, median and mode of 2, 3, 3, 5, 7.",
              steps: [
                "Sum $=2+3+3+5+7=20$; mean $=20\\div5=4$",
                "The ordered middle value is the third value, 3",
                "The value 3 occurs most often, so mode $=3$",
              ],
              answer: "Mean 4, median 3, mode 3",
            },
            commonMistakes: [
              "Finding the median before arranging values in order",
              "Dividing the total by the wrong number of observations",
              "Assuming the mode is always the largest value",
            ],
            realLifeLink:
              "A teacher can use these measures to summarise learners' scores or daily school attendance.",
          },
          questions: [
            q(
              "g8xb-stats-1",
              "foundation",
              2,
              "Find the mean of the values 4, 6 and 8.",
              {
                type: "mcq",
                options: ["$5$", "$6$", "$8$", "$18$"],
                correctIndex: 1,
              },
              {
                kind: "formula",
                title: "Mean",
                statement:
                  "Mean $=\\frac{\\text{sum of values}}{\\text{number of values}}$.",
              },
              [
                {
                  working: "$4+6+8=18$; $18\\div3$",
                  reasoning:
                    "Add the three values and divide by the count of values.",
                  marks: "M1",
                },
                {
                  working: "$6$",
                  reasoning: "The arithmetic mean is 6.",
                  marks: "A1",
                },
              ],
              "Mean $=6$",
            ),
            q(
              "g8xb-stats-2",
              "standard",
              2,
              "Find the median of 7, 2, 9, 4, 5.",
              { type: "numeric", value: 5 },
              {
                kind: "definition",
                title: "Median",
                statement:
                  "The median is the middle value after ordering the data.",
              },
              [
                {
                  working: "Ordered values: $2,4,5,7,9$",
                  reasoning:
                    "Arrange the numbers in ascending order before identifying the middle.",
                  marks: "M1",
                },
                {
                  working: "Median $=5$",
                  reasoning:
                    "The third of five ordered values is the middle value.",
                  marks: "A1",
                },
              ],
              "Median $=5$",
            ),
            q(
              "g8xb-stats-3",
              "standard",
              2,
              "Find the mode of the numbers 3, 5, 5, 7, 8, 5, 7.",
              { type: "numeric", value: 5 },
              {
                kind: "definition",
                title: "Mode",
                statement: "The mode is the value that occurs most often.",
              },
              [
                {
                  working:
                    "5 occurs three times; 7 occurs twice; the others occur once",
                  reasoning: "Count the frequency of each value.",
                  marks: "M1",
                },
                {
                  working: "Mode $=5$",
                  reasoning: "Five has the greatest frequency.",
                  marks: "A1",
                },
              ],
              "Mode $=5$",
            ),
            q(
              "g8xb-stats-4",
              "advanced",
              3,
              "Five learners record the number of books they read: 2, 4, 4, 6, 9. Find the mean, median and mode.",
              {
                type: "text",
                accepted: [
                  "mean 5, median 4, mode 4",
                  "mean=5; median=4; mode=4",
                ],
              },
              {
                kind: "principle",
                title: "Measures of central tendency",
                statement:
                  "Mean uses the sum and count; median is the middle ordered value; mode occurs most frequently.",
              },
              [
                {
                  working: "Sum $=2+4+4+6+9=25$; mean $=25\\div5=5$",
                  reasoning:
                    "Divide the total books read by the five learners.",
                  marks: "M1",
                },
                {
                  working: "Median is the third ordered value, 4",
                  reasoning:
                    "The values are already ordered and 4 is in the middle position.",
                  marks: "M1",
                },
                {
                  working: "Mode $=4$",
                  reasoning:
                    "Four occurs twice, more often than any other value.",
                  marks: "A1",
                },
              ],
              "Mean 5 books, median 4 books, mode 4 books.",
            ),
          ],
        },
      ],
      probability: [
        {
          slug: "experimental-and-theoretical-probability",
          title: "Experimental and theoretical probability",
          summary:
            "Compare the expected probability from a model with the relative frequency observed in repeated trials.",
          lesson: {
            objectives: [
              "Calculate theoretical probability for equally likely outcomes",
              "Calculate experimental probability from trial results",
              "Explain why experimental results can differ from theoretical predictions",
            ],
            explanation: [
              "Theoretical probability is calculated from a model of equally likely outcomes before an experiment. Experimental probability, also called relative frequency, is based on what actually occurred: divide the number of times the event happened by the number of trials.",
              "In a small number of trials, experimental probability may differ from the theoretical value because outcomes vary by chance. With many repeated trials under similar conditions, the relative frequency often gets closer to the theoretical probability, but it is not guaranteed to equal it in every sample.",
            ],
            keyFacts: [
              {
                title: "Theoretical",
                statement:
                  "$P(E)=\\frac{\\text{favourable equally likely outcomes}}{\\text{total equally likely outcomes}}$.",
              },
              {
                title: "Experimental",
                statement:
                  "$P(E)\\approx\\frac{\\text{number of observed successes}}{\\text{number of trials}}$.",
              },
            ],
            workedExample: {
              problem:
                "A coin lands heads 28 times in 50 tosses. Find the experimental probability of heads and compare it with the theoretical value.",
              steps: [
                "Experimental probability $=\\frac{28}{50}=0.56$",
                "Theoretical probability for a fair coin $=\\frac12=0.5$",
                "The observed value 0.56 is close to, but not exactly, 0.5",
              ],
              answer:
                "Experimental probability $0.56$; theoretical probability $0.5$",
            },
            commonMistakes: [
              "Using the number of trials as the numerator",
              "Assuming a small sample must match the theoretical value exactly",
              "Confusing observed frequency with the full probability",
            ],
            realLifeLink:
              "Repeated trials help learners understand fairness in games and how forecasts compare with observed outcomes.",
          },
          questions: [
            q(
              "g8xb-exp-1",
              "foundation",
              2,
              "A fair die is rolled. What is the theoretical probability of rolling a 3?",
              {
                type: "mcq",
                options: ["$0$", "$\\frac{1}{6}$", "$\\frac{1}{3}$", "$1$"],
                correctIndex: 1,
              },
              {
                kind: "formula",
                title: "Theoretical probability",
                statement:
                  "For equally likely outcomes, probability is favourable outcomes divided by total outcomes.",
              },
              [
                {
                  working: "One favourable face out of six",
                  reasoning:
                    "Only one of the die's six equally likely faces shows 3.",
                  marks: "B1",
                },
                {
                  working: "$P(3)=\\frac16$",
                  reasoning: "Write the favourable-to-total ratio.",
                  marks: "B1",
                },
              ],
              "$\\frac16$",
            ),
            q(
              "g8xb-exp-2",
              "standard",
              2,
              "A learner tosses a coin 40 times and observes 23 heads. Find the experimental probability of heads.",
              { type: "numeric", value: 0.575 },
              {
                kind: "formula",
                title: "Experimental probability",
                statement:
                  "$P(E)=\\frac{\\text{observed successes}}{\\text{number of trials}}$.",
              },
              [
                {
                  working: "$\\frac{23}{40}$",
                  reasoning:
                    "Use observed heads as successes and 40 as the trial count.",
                  marks: "M1",
                },
                {
                  working: "$0.575$",
                  reasoning:
                    "Divide 23 by 40 to express the relative frequency as a decimal.",
                  marks: "A1",
                },
              ],
              "$0.575$",
            ),
            q(
              "g8xb-exp-3",
              "standard",
              2,
              "A bag contains 4 red and 6 blue counters. One counter is selected at random. Find the theoretical probability of red.",
              { type: "numeric", value: 0.4 },
              {
                kind: "formula",
                title: "Theoretical probability",
                statement:
                  "$P(E)=\\frac{\\text{favourable equally likely outcomes}}{\\text{all equally likely outcomes}}$.",
              },
              [
                {
                  working: "Total counters $=4+6=10$",
                  reasoning: "Count all possible equally likely selections.",
                  marks: "M1",
                },
                {
                  working: "$P(\\text{red})=\\frac4{10}=0.4$",
                  reasoning: "Four of the ten counters are red.",
                  marks: "A1",
                },
              ],
              "$0.4$",
            ),
            q(
              "g8xb-exp-4",
              "advanced",
              3,
              "A learner spins a fair two-colour spinner 100 times and gets blue 46 times. Find the experimental probability of blue, state its theoretical probability, and say whether the results are consistent with a fair spinner.",
              {
                type: "text",
                accepted: [
                  "experimental 0.46; theoretical 0.5; yes, reasonably close",
                  "46/100=0.46; theoretical 1/2; consistent with fair results",
                  "0.46 compared with 0.5; reasonably consistent",
                ],
              },
              {
                kind: "principle",
                title: "Compare probability models and trials",
                statement:
                  "Experimental probability is observed frequency over trials; a fair two-outcome spinner has theoretical probability one half for either colour.",
              },
              [
                {
                  working: "$46\\div100=0.46$",
                  reasoning:
                    "Divide observed blue outcomes by the total spins.",
                  marks: "M1",
                },
                {
                  working: "Theoretical $P(\\text{blue})=\\frac12=0.5$",
                  reasoning:
                    "A fair spinner with two equal colour regions gives equal chances.",
                  marks: "M1",
                },
                {
                  working:
                    "$0.46$ is close to $0.5$, so results are reasonably consistent",
                  reasoning:
                    "Random variation allows a small difference between experimental and theoretical values.",
                  marks: "A1",
                },
              ],
              "Experimental probability $0.46$; theoretical probability $0.5$; reasonably consistent with a fair spinner.",
            ),
          ],
        },
        {
          slug: "probability-as-fraction-decimal-and-percentage",
          title: "Probability as fractions, decimals and percentages",
          summary:
            "Express a probability in equivalent fraction, decimal and percentage forms.",
          lesson: {
            objectives: [
              "Simplify a probability fraction",
              "Convert fractions to decimals and percentages",
              "Check that each equivalent probability lies from zero to one",
            ],
            explanation: [
              "A probability can be written as a fraction, a decimal or a percentage. These are different notations for the same value. To convert a fraction to a decimal, divide the numerator by the denominator; to convert a decimal to a percentage, multiply by 100 and attach the percent sign.",
              "Simplify the fraction when possible before or after converting. A probability of zero means impossible and a probability of one means certain, so decimal probabilities lie between 0 and 1 and percentages between 0% and 100%. Use the form requested in the question.",
            ],
            keyFacts: [
              {
                title: "Fraction to decimal",
                statement: "Divide the numerator by the denominator.",
              },
              {
                title: "Decimal to percentage",
                statement:
                  "Multiply by 100 and add the percent sign; $1=100\\%$.",
              },
            ],
            workedExample: {
              problem: "Write $\\frac{3}{8}$ as a decimal and as a percentage.",
              steps: ["$3\\div8=0.375$", "$0.375\\times100\\%=37.5\\%$"],
              answer: "$0.375=37.5\\%$",
            },
            commonMistakes: [
              "Multiplying by 100 when converting a percentage to a decimal",
              "Forgetting the percent sign",
              "Giving a probability above 1 or above 100%",
            ],
            realLifeLink:
              "Different probability formats help interpret odds in class experiments, games and weather reports.",
          },
          questions: [
            q(
              "g8xb-probform-1",
              "foundation",
              2,
              "Write the probability $\\frac{1}{4}$ as a decimal.",
              {
                type: "mcq",
                options: ["$0.04$", "$0.25$", "$2.5$", "$25$"],
                correctIndex: 1,
              },
              {
                kind: "convention",
                title: "Fraction to decimal",
                statement:
                  "Divide the numerator by the denominator to convert a fraction to a decimal.",
              },
              [
                {
                  working: "$1\\div4$",
                  reasoning:
                    "A fraction represents division of its numerator by its denominator.",
                  marks: "M1",
                },
                {
                  working: "$0.25$",
                  reasoning: "One divided by four is one quarter, or 0.25.",
                  marks: "A1",
                },
              ],
              "$0.25$",
            ),
            q(
              "g8xb-probform-2",
              "standard",
              2,
              "Express $0.6$ as a percentage.",
              { type: "numeric", value: 60, unit: "%" },
              {
                kind: "convention",
                title: "Decimal to percent",
                statement:
                  "Multiply a decimal probability by 100 to express it as a percentage.",
              },
              [
                {
                  working: "$0.6\\times100$",
                  reasoning:
                    "Convert the decimal to an equivalent number out of 100.",
                  marks: "M1",
                },
                {
                  working: "$60\\%$",
                  reasoning: "Write the result with a percent sign.",
                  marks: "A1",
                },
              ],
              "$60\\%$",
            ),
            q(
              "g8xb-probform-3",
              "standard",
              2,
              "A probability is $\\frac{3}{5}$. Write it as a percentage.",
              { type: "numeric", value: 60, unit: "%" },
              {
                kind: "convention",
                title: "Fraction and percentage",
                statement:
                  "A fraction can be converted to a percentage by multiplying its decimal equivalent by 100.",
              },
              [
                {
                  working: "$\\frac35=0.6$",
                  reasoning: "Divide 3 by 5 to find the decimal equivalent.",
                  marks: "M1",
                },
                {
                  working: "$0.6\\times100\\%=60\\%$",
                  reasoning: "Convert the decimal to a percentage.",
                  marks: "A1",
                },
              ],
              "$60\\%$",
            ),
            q(
              "g8xb-probform-4",
              "advanced",
              3,
              "A learner has a probability of $0.35$ of winning a game. Express this probability as a simplified fraction and a percentage.",
              {
                type: "text",
                accepted: [
                  "7/20 and 35%",
                  "$\\frac{7}{20}$ and 35%",
                  "35/100=7/20; 35%",
                ],
              },
              {
                kind: "convention",
                title: "Equivalent forms",
                statement:
                  "A decimal probability may be written as a fraction and as a percentage without changing its value.",
              },
              [
                {
                  working: "$0.35=\\frac{35}{100}$",
                  reasoning:
                    "Thirty-five hundredths expresses the decimal as a fraction with denominator 100.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{35}{100}=\\frac7{20}$",
                  reasoning:
                    "Divide numerator and denominator by 5 to simplify the fraction.",
                  marks: "M1",
                },
                {
                  working: "$0.35\\times100\\%=35\\%$",
                  reasoning:
                    "Multiply by 100 to find the equivalent percentage.",
                  marks: "A1",
                },
              ],
              "$\\frac7{20}$ and $35\\%$",
            ),
          ],
        },
      ],
    },
  },
};
