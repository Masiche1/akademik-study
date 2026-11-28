import {
  bq,
  mcq,
  makeConcept,
  num,
  q1,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 7 Mathematics expansion strand B.
 * Covers data-handling and probability topics not already seeded:
 *   - Pictographs and keys
 *   - Travel graphs and distance-time interpretation
 *   - Mean and median of ungrouped data
 *   - Probability language, outcomes and simple chance calculations
 * Question keys are prefixed "m7b-" to stay globally unique. */

export const maths7ExpandB: StrandSeed = {
  slug: "data-handling-and-probability",
  title: "Data Handling and Probability",
  subStrands: [
    {
      slug: "data-representation",
      title: "Data Representation",
      description:
        "Read pictographs and travel graphs to interpret represented data.",
      concepts: [
        makeConcept({
          slug: "pictographs-and-keys",
          title: "Pictographs and keys",
          summary:
            "Use the key and symbols in a pictograph to read, compare and complete data displays.",
          lesson: {
            objectives: [
              "State what a pictograph key represents",
              "Find frequencies from symbols, including half symbols",
              "Compare categories and find missing symbol counts",
            ],
            explanation: [
              "A pictograph displays data using repeated symbols. The key states what one symbol represents, such as one learner or five learners. A category with three symbols therefore represents three times the value in the key.",
              "Symbols may be whole or fractional. Half a symbol usually means half the value of one complete symbol. Always check the key before reading a category, because the same symbol can have different values in different pictographs.",
              "To compare categories, convert their symbol counts into the same units first. To find a missing category, subtract the known learners from the total surveyed, then divide by the value of one symbol.",
            ],
            keyFacts: [
              {
                title: "Key",
                statement:
                  "The key gives the quantity represented by one complete symbol.",
              },
              {
                title: "Fractional symbol",
                statement:
                  "Half a symbol represents half the value stated in the key.",
              },
              {
                title: "Frequency",
                statement:
                  "Frequency equals the number of symbols multiplied by the key value.",
              },
            ],
            workedExample: {
              problem:
                "In a pictograph, one symbol represents 4 learners. Football has 5 symbols and netball has 3 symbols. Find each frequency and the difference between them.",
              steps: [
                "Football: $5 \\times 4 = 20$ learners.",
                "Netball: $3 \\times 4 = 12$ learners.",
                "Difference: $20-12=8$ learners.",
              ],
              answer: "Football 20 learners; netball 12 learners; difference 8 learners",
            },
            commonMistakes: [
              "Reading the number of symbols as the frequency without using the key",
              "Ignoring half symbols when counting",
              "Comparing symbol counts when the keys are different",
            ],
            realLifeLink:
              "Pictographs are used in school reports and community notices to show survey results quickly.",
          },
          principles: [
            {
              kind: "definition",
              title: "Pictograph key",
              statement:
                "The key states the quantity represented by one symbol.",
            },
            {
              kind: "formula",
              title: "Frequency from symbols",
              statement: "Frequency = number of symbols $\\times$ key value.",
            },
            {
              kind: "principle",
              title: "Missing category",
              statement:
                "Subtract known frequencies from the total, then convert the remainder to symbols if required.",
            },
          ],
          questions: [
            q1(
              "m7b-pic-01",
              "foundation",
              "What does the key of a pictograph tell you?",
              mcq(
                [
                  "The title of the graph",
                  "The value represented by one symbol",
                  "The total number of categories",
                  "The colour of the symbols",
                ],
                1,
              ),
              "The value represented by one symbol",
              ["The key sets the scale for every symbol."],
            ),
            q1(
              "m7b-pic-02",
              "foundation",
              "In a pictograph, one symbol represents 4 learners. A category shows 3 symbols. How many learners does it represent?",
              num(12, "learners"),
              "12 learners",
              ["$3 \\times 4 = 12$ learners."],
            ),
            q1(
              "m7b-pic-03",
              "foundation",
              "One complete symbol represents 8 learners. A category shows 2.5 symbols. How many learners does it represent?",
              num(20, "learners"),
              "20 learners",
              ["$2.5 \\times 8 = 20$ learners."],
            ),
            q1(
              "m7b-pic-04",
              "foundation",
              "Which feature makes a pictograph easy to read?",
              mcq(
                [
                  "It uses a key and repeated symbols",
                  "It has no labels at all",
                  "It always uses many colours",
                  "It hides the category names",
                ],
                0,
              ),
              "It uses a key and repeated symbols",
              ["The key explains the symbol scale."],
            ),
            q1(
              "m7b-pic-05",
              "standard",
              "A pictograph key says 1 symbol = 2 learners. Football has 8 symbols, netball 5 symbols and athletics 3 symbols. How many learners were surveyed?",
              num(32, "learners"),
              "32 learners",
              ["Total symbols $=8+5+3=16$; $16 \\times 2=32$."],
            ),
            q1(
              "m7b-pic-06",
              "standard",
              "Using the same pictograph, which category is the mode?",
              mcq(["Netball", "Athletics", "Football", "There is no mode"], 2),
              "Football",
              ["Football has the greatest frequency, 8 symbols."],
            ),
            q1(
              "m7b-pic-07",
              "standard",
              "A survey has 18 learners. One symbol represents 2 learners. Football has 4 symbols and netball has 3 symbols. How many symbols represent athletics?",
              num(2, "symbols"),
              "2 symbols",
              [
                "Football and netball use $8+6=14$ learners, leaving 4 learners; $4\\div2=2$ symbols.",
              ],
            ),
            bq({
              key: "m7b-pic-08",
              difficulty: "standard",
              prompt:
                "A pictograph uses 1 symbol = 3 learners. Football has 5 symbols, netball 3 symbols and athletics 2 symbols. Find the total number of learners and how many more chose football than athletics.",
              answer: text([
                "30 learners; 9 more chose football",
                "30 learners, football exceeds athletics by 9",
                "30 learners and 9 more chose football",
                "30 learners; football has 9 more than athletics",
                "30 learners, 9 more chose football",
              ]),
              finalAnswer: "30 learners; football has 9 more than athletics",
              steps: [
                [
                  "Total symbols $=5+3+2=10$, so learners $=10 \\times 3=30$.",
                  "Add symbol counts, then multiply by the key value.",
                  "M1",
                ],
                [
                  "Football $=15$ learners and athletics $=6$ learners, so difference $=9$.",
                  "Compare the two category frequencies after conversion.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-pic-09",
              difficulty: "advanced",
              prompt:
                "A class has 42 learners. In a pictograph, 1 symbol represents 3 learners. Football uses 6 symbols, netball 5 symbols and athletics uses the rest. How many symbols represent athletics, and how many symbols are used altogether?",
              answer: text([
                "3 symbols for athletics; 14 symbols altogether",
                "athletics 3; total 14",
                "athletics uses 3 symbols; total 14 symbols",
                "3 for athletics and 14 altogether",
                "3 symbols for athletics, 14 symbols altogether",
                "athletics uses 3 symbols; the display uses 14 symbols",
              ]),
              finalAnswer: "Athletics uses 3 symbols; the display uses 14 symbols",
              steps: [
                [
                  "Known learners $=(6+5)\\times3=33$, so athletics learners $=42-33=9$.",
                  "Convert known symbols to learners, then subtract from the class total.",
                  "M1",
                ],
                [
                  "Athletics symbols $=9\\div3=3$; total symbols $=6+5+3=14$.",
                  "Convert the remaining learners back to symbols and add all categories.",
                  "M1",
                ],
                [
                  "Athletics: 3 symbols; all categories: 14 symbols.",
                  "State both requested symbol counts clearly.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-pic-10",
              difficulty: "advanced",
              prompt:
                "A category contains 18 learners. It is shown in two pictographs: in the first, 1 symbol represents 3 learners; in the second, 1 symbol represents 6 learners. Find the number of symbols in each display and state which display uses fewer symbols.",
              answer: text([
                "6 symbols and 3 symbols; the second uses fewer",
                "6; 3; second",
                "first 6, second 3; second uses fewer",
                "6 then 3; the second pictograph is shorter",
                "6 symbols, 3 symbols, the second uses fewer",
                "6 symbols, then 3 symbols; the second pictograph uses fewer symbols",
              ]),
              finalAnswer: "6 symbols, then 3 symbols; the second pictograph uses fewer symbols",
              steps: [
                [
                  "First display: $18\\div3=6$ symbols; second display: $18\\div6=3$ symbols.",
                  "Divide the frequency by each key value.",
                  "M1",
                ],
                [
                  "$3<6$, so the second pictograph uses fewer symbols.",
                  "Compare the two symbol counts for the same frequency.",
                  "M1",
                ],
                [
                  "The second display is shorter because each symbol represents more learners.",
                  "A larger key value means fewer symbols are needed.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "travel-graphs-and-distance-time",
          title: "Travel graphs and distance-time",
          summary:
            "Interpret distance-time graphs to describe movement, stops and journey stages.",
          lesson: {
            objectives: [
              "Read distance and time values from a distance-time graph",
              "Describe movement, stopping and direction changes",
              "Use graph information to answer journey questions",
            ],
            explanation: [
              "A travel graph usually has time on the horizontal axis and distance from the start on the vertical axis. Each point shows how far the traveller is from the start at a particular time.",
              "An upward sloping segment shows movement away from the start. A horizontal segment shows that the distance is not changing, so the traveller is stationary. A downward segment would show movement back towards the start.",
              "To answer a question, read the relevant time on the horizontal axis and follow it to the graph, then across to the distance axis. For a stop, find the time interval where the distance stays the same.",
            ],
            keyFacts: [
              {
                title: "Horizontal segment",
                statement:
                  "A horizontal part of a distance-time graph means the traveller is stopped.",
              },
              {
                title: "Distance axis",
                statement:
                  "The vertical axis shows distance from the starting point.",
              },
              {
                title: "Time axis",
                statement:
                  "The horizontal axis usually shows elapsed time or clock time.",
              },
            ],
            workedExample: {
              problem:
                "A cyclist's graph shows 0 km at 8:00, 12 km at 9:00, 12 km at 9:30 and 24 km at 10:00. Describe the stop and find the distance at 10:00.",
              steps: [
                "The distance stays 12 km from 9:00 to 9:30, so the cyclist stops for 30 minutes.",
                "At 10:00 the distance is 24 km from the start.",
              ],
              answer: "Stopped for 30 minutes; 24 km from the start",
            },
            commonMistakes: [
              "Reading time on the vertical axis",
              "Treating a horizontal segment as constant speed",
              "Confusing distance from start with distance travelled in one stage",
            ],
            realLifeLink:
              "Distance-time graphs help describe school trips, matatu journeys and delivery routes.",
          },
          principles: [
            {
              kind: "definition",
              title: "Distance-time graph",
              statement:
                "Time is plotted horizontally and distance from the start vertically.",
            },
            {
              kind: "property",
              title: "Stationary interval",
              statement:
                "A horizontal segment means the distance from the start is unchanged.",
            },
            {
              kind: "principle",
              title: "Reading values",
              statement:
                "Read across from the time axis to the graph, then across to the distance axis.",
            },
          ],
          questions: [
            q1(
              "m7b-trv-01",
              "foundation",
              "On a distance-time graph, what does a horizontal segment show?",
              mcq(
                [
                  "The traveller is moving quickly",
                  "The traveller is stationary",
                  "The traveller is returning home",
                  "The distance is decreasing",
                ],
                1,
              ),
              "The traveller is stationary",
              ["The distance from the start is not changing."],
            ),
            q1(
              "m7b-trv-02",
              "foundation",
              "A cyclist's graph shows 0 km at 8:00 and 12 km at 9:00. How far did the cyclist travel in that hour?",
              num(12, "km"),
              "12 km",
              ["The distance from the start increased by 12 km."],
            ),
            q1(
              "m7b-trv-03",
              "foundation",
              "At 9:30 a distance-time graph still shows 12 km, the same value as at 9:00. What happened between 9:00 and 9:30?",
              mcq(
                ["The cyclist stopped", "The cyclist doubled speed", "The cyclist returned", "The distance reset"],
                0,
              ),
              "The cyclist stopped",
              ["A constant distance means no movement."],
            ),
            q1(
              "m7b-trv-04",
              "foundation",
              "On a standard travel graph, which quantity is usually on the horizontal axis?",
              mcq(["Distance", "Time", "Speed", "Temperature"], 1),
              "Time",
              ["Distance-time graphs place time horizontally."],
            ),
            q1(
              "m7b-trv-05",
              "standard",
              "A journey graph shows 0 km at 8:00, 15 km at 9:00, 15 km at 9:30 and 35 km at 10:00. What is the distance from the start at 10:00?",
              num(35, "km"),
              "35 km",
              ["Read the distance value at 10:00."],
            ),
            q1(
              "m7b-trv-06",
              "standard",
              "For the same graph, how long was the traveller stationary?",
              num(30, "minutes"),
              "30 minutes",
              ["The distance stayed 15 km from 9:00 to 9:30."],
            ),
            q1(
              "m7b-trv-07",
              "standard",
              "For the same graph, how far did the traveller move between 9:30 and 10:00?",
              num(20, "km"),
              "20 km",
              ["$35-15=20$ km."],
            ),
            bq({
              key: "m7b-trv-08",
              difficulty: "standard",
              prompt:
                "A matatu graph shows 0 km at 8:00, 20 km at 9:00, 20 km at 9:30 and 50 km at 10:30. Find the total distance at the end, the total journey time and the stopped time.",
              answer: text([
                "50 km; 2.5 hours; 30 minutes stopped",
                "50 km, 2 h 30 min, stopped 30 min",
                "50 km; 2 hours 30 minutes; stopped 30 minutes",
                "50 km, 2 hours 30 minutes, 30 minutes stopped",
                "50 km; 2 hours 30 minutes; stopped for 30 minutes",
              ]),
              finalAnswer: "50 km; 2 hours 30 minutes; stopped for 30 minutes",
              steps: [
                [
                  "Distance at end $=50$ km; journey time from 8:00 to 10:30 is $2.5$ h.",
                  "Use the final distance and first-to-last times.",
                  "M1",
                ],
                [
                  "The distance stayed 20 km from 9:00 to 9:30, so stop $=30$ minutes.",
                  "A horizontal segment gives the stopped interval.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-trv-09",
              difficulty: "advanced",
              prompt:
                "A walker graph shows 0 km at 8:00, 8 km at 9:00, 8 km at 9:30 and 20 km at 10:30. Find the walker's average speed while moving, excluding the stop.",
              answer: num(10, "km/h"),
              finalAnswer: "10 km/h",
              steps: [
                [
                  "Moving time $=1$ hour from 8:00 to 9:00 plus 1 hour from 9:30 to 10:30 $=2$ hours.",
                  "Exclude the stationary interval from total time.",
                  "M1",
                ],
                [
                  "Distance covered $=20-0=20$ km; speed $=20\\div2=10$ km/h.",
                  "Average moving speed is total moving distance divided by moving time.",
                  "M1",
                ],
                [
                  "The walker's average moving speed is 10 km/h.",
                  "State the speed with its unit.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-trv-10",
              difficulty: "advanced",
              prompt:
                "Cyclist A travels 30 km in 2 hours. Cyclist B travels 45 km in 3 hours but is stationary for 30 minutes, so B moves for 2.5 hours. Find each moving speed and state who moves faster.",
              answer: text([
                "A 15 km/h; B 18 km/h; B faster",
                "A: 15 km/h, B: 18 km/h; B is faster",
                "A = 15 km/h, B = 18 km/h; B is faster",
                "15 km/h and 18 km/h; cyclist B is faster",
                "A = 15 km/h, B = 18 km/h, B is faster",
                "A: 15 km/h; B: 18 km/h; B moves faster",
              ]),
              finalAnswer: "A: 15 km/h; B: 18 km/h; B moves faster",
              steps: [
                [
                  "A: $30\\div2=15$ km/h; B: $45\\div2.5=18$ km/h.",
                  "Divide distance by moving time for each cyclist.",
                  "M1",
                ],
                [
                  "$18>15$, so cyclist B moves faster.",
                  "Compare the two calculated speeds.",
                  "M1",
                ],
                [
                  "Cyclist B has the greater moving speed.",
                  "State the comparison clearly.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "summary-measures",
      title: "Summary Measures",
      description:
        "Calculate and interpret the mean and median of small data sets.",
      concepts: [
        makeConcept({
          slug: "mean-of-ungrouped-data",
          title: "Mean of ungrouped data",
          summary:
            "Find the mean by summing all values and dividing by the number of values.",
          lesson: {
            objectives: [
              "Define the mean of a data set",
              "Calculate a mean for whole and decimal data",
              "Use the mean to find a missing value",
            ],
            explanation: [
              "The mean, also called the average, is the total of all values divided by the number of values. It uses every value in the data set, so a very large or very small value can pull the mean towards it.",
              "Before dividing, check that all values are included once. For decimals, keep the decimal places aligned in the sum, then divide as usual.",
              "If the mean and the number of values are known, the total can be found by multiplying them. A missing value can then be found by subtracting the known values from that total.",
            ],
            keyFacts: [
              {
                title: "Mean",
                statement: "Mean = sum of all values $\\div$ number of values.",
              },
              {
                title: "Total from mean",
                statement: "Total = mean $\\times$ number of values.",
              },
              {
                title: "Every value counts",
                statement:
                  "The mean uses every data value, including extreme values.",
              },
            ],
            workedExample: {
              problem: "Find the mean of 48, 52, 60, 44 and 56.",
              steps: [
                "Sum $=48+52+60+44+56=260$.",
                "Mean $=260\\div5=52$.",
              ],
              answer: "52",
            },
            commonMistakes: [
              "Dividing by the largest value instead of the number of values",
              "Leaving out one value from the sum",
              "Forgetting to multiply the mean by the count when finding a missing value",
            ],
            realLifeLink:
              "Teachers use the mean to summarise test scores, while farmers may use it to average weekly rainfall.",
          },
          principles: [
            {
              kind: "formula",
              title: "Mean",
              statement: "$\\bar{x}=\\frac{\\sum x}{n}$.",
            },
            {
              kind: "principle",
              title: "Total",
              statement: "Sum = mean $\\times$ number of values.",
            },
            {
              kind: "property",
              title: "Use all values",
              statement:
                "Every observation contributes to the mean; extreme values affect it.",
            },
          ],
          questions: [
            q1(
              "m7b-mean-01",
              "foundation",
              "What is the mean of a data set?",
              mcq(
                [
                  "The middle value after ordering",
                  "The total divided by the number of values",
                  "The most frequent value",
                  "The difference between largest and smallest",
                ],
                1,
              ),
              "The total divided by the number of values",
              ["Mean is another name for average."],
            ),
            q1(
              "m7b-mean-02",
              "foundation",
              "Find the mean of 4, 6, 8 and 10.",
              num(7),
              "7",
              ["Sum $=28$; $28\\div4=7$."],
            ),
            q1(
              "m7b-mean-03",
              "foundation",
              "Five numbers have a total of 75. What is their mean?",
              num(15),
              "15",
              ["Mean $=75\\div5=15$."],
            ),
            q1(
              "m7b-mean-04",
              "foundation",
              "Which data set has a mean of 10?",
              mcq(
                [
                  "8, 10, 12",
                  "5, 10, 20",
                  "10, 10, 10, 20",
                  "1, 2, 30",
                ],
                0,
              ),
              "8, 10, 12",
              ["$(8+10+12)\\div3=10$."],
            ),
            q1(
              "m7b-mean-05",
              "standard",
              "Find the mean of 48, 52, 60, 44 and 56.",
              num(52),
              "52",
              ["Sum $=260$; $260\\div5=52$."],
            ),
            q1(
              "m7b-mean-06",
              "standard",
              "Find the mean of 1.5, 2.5, 3.0 and 4.0.",
              num(2.75),
              "2.75",
              ["Sum $=11.0$; $11.0\\div4=2.75$."],
            ),
            q1(
              "m7b-mean-07",
              "standard",
              "Four test scores are 55, 65, 70 and 80. A fifth score is added so that the mean of all five scores is 68. Find the fifth score.",
              num(70),
              "70",
              [
                "Required total $=68\\times5=340$; known total $=270$; fifth score $=70$.",
              ],
            ),
            bq({
              key: "m7b-mean-08",
              difficulty: "standard",
              prompt:
                "For the data set 2, 3, 4, 5, 30, find the mean and median, and state which is greater.",
              answer: text([
                "mean 8.8; median 4; mean is greater",
                "8.8 and 4; mean greater",
                "mean 8.8, median 4; mean is greater",
                "8.8 and 4; the mean is greater",
                "mean 8.8, median 4, mean is greater",
                "Mean 8.8, median 4; the mean is greater",
              ]),
              finalAnswer: "Mean 8.8, median 4; the mean is greater",
              steps: [
                [
                  "Sum $=2+3+4+5+30=44$, so mean $=44\\div5=8.8$.",
                  "Add all values and divide by the number of values.",
                  "M1",
                ],
                [
                  "Ordered data are already 2, 3, 4, 5, 30; the middle value is 4.",
                  "For five values, the third ordered value is the median.",
                  "M1",
                ],
                [
                  "$8.8>4$, so the mean is greater.",
                  "Compare the two summary measures.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-mean-09",
              difficulty: "advanced",
              prompt:
                "The mean mass of 6 learners is 45 kg. Five learners have masses 40 kg, 42 kg, 44 kg, 46 kg and 48 kg. Find the mass of the sixth learner.",
              answer: num(50, "kg"),
              finalAnswer: "50 kg",
              steps: [
                [
                  "Required total $=45\\times6=270$ kg.",
                  "Multiply the mean by the number of learners to get the total mass.",
                  "M1",
                ],
                [
                  "Known total $=40+42+44+46+48=220$ kg; sixth mass $=270-220=50$ kg.",
                  "Subtract the known masses from the required total.",
                  "M1",
                ],
                [
                  "The sixth learner has a mass of 50 kg.",
                  "State the missing mass with its unit.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-mean-10",
              difficulty: "advanced",
              prompt:
                "The data set 10, 12, 14, 16 has mean 13. A new value 100 is added. Find the new mean and state how the outlier changed the mean.",
              answer: text([
                "new mean 30.4; increased from 13 to 30.4",
                "30.4; mean increased",
                "30.4; it increased from 13",
                "new mean is 30.4, which is greater",
                "new mean 30.4, increased from 13 to 30.4",
                "New mean 30.4; the outlier increased the mean greatly",
              ]),
              finalAnswer: "New mean 30.4; the outlier increased the mean greatly",
              steps: [
                [
                  "Original sum $=52$; new sum $=52+100=152$.",
                  "Add the new value to the existing total.",
                  "M1",
                ],
                [
                  "New mean $=152\\div5=30.4$.",
                  "Divide the new total by the new number of values.",
                  "M1",
                ],
                [
                  "The mean rose from 13 to 30.4 because 100 is much larger than the other values.",
                  "An extreme value pulls the mean towards itself.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "median-and-comparing-averages",
          title: "Median and comparing averages",
          summary:
            "Find the median of ordered data and compare mean, median and typical values.",
          lesson: {
            objectives: [
              "Order data before finding the median",
              "Find the median for odd and even data sets",
              "Compare mean and median when data contain extremes",
            ],
            explanation: [
              "The median is the middle value of an ordered data set. Arrange the values from smallest to largest first; for an odd number of values, the median is the middle one. For an even number, average the two middle values.",
              "Unlike the mean, the median depends mainly on position rather than the size of every value. It is less affected by an unusually large or small value, so it can describe a typical value better when the data have outliers.",
              "Compare measures carefully: the mean uses all values, the median uses the middle position, and the mode is the most frequent value. Choose the measure that answers the question asked.",
            ],
            keyFacts: [
              {
                title: "Median",
                statement:
                  "Median is the middle value after arranging data in order.",
              },
              {
                title: "Even count",
                statement:
                  "For an even number of values, median = average of the two middle values.",
              },
              {
                title: "Outliers",
                statement:
                  "The median is usually less affected by extreme values than the mean.",
              },
            ],
            workedExample: {
              problem: "Find the median of 55, 60, 65, 70, 80 and 90.",
              steps: [
                "Ordered data: 55, 60, 65, 70, 80, 90.",
                "Middle two values are 65 and 70; median $=(65+70)\\div2=67.5$.",
              ],
              answer: "67.5",
            },
            commonMistakes: [
              "Finding the middle value without ordering the data",
              "Using only one middle value for an even data set",
              "Assuming median and mean are always equal",
            ],
            realLifeLink:
              "Median income or house prices can describe a typical household better than a mean affected by very high values.",
          },
          principles: [
            {
              kind: "definition",
              title: "Median",
              statement:
                "The median is the middle value of ordered data; for even counts it is the average of the two middle values.",
            },
            {
              kind: "convention",
              title: "Ordering",
              statement: "Arrange data from smallest to largest before finding the median.",
            },
            {
              kind: "property",
              title: "Robust measure",
              statement:
                "The median is less sensitive to extreme values than the mean.",
            },
          ],
          questions: [
            q1(
              "m7b-med-01",
              "foundation",
              "What is the median of a data set?",
              mcq(
                [
                  "The most frequent value",
                  "The middle value after ordering",
                  "The total divided by the count",
                  "The largest value minus the smallest",
                ],
                1,
              ),
              "The middle value after ordering",
              ["Median depends on position in ordered data."],
            ),
            q1(
              "m7b-med-02",
              "foundation",
              "Find the median of 3, 1, 4 and 2.",
              num(2.5),
              "2.5",
              ["Ordered: 1, 2, 3, 4; median $=(2+3)\\div2=2.5$."],
            ),
            q1(
              "m7b-med-03",
              "foundation",
              "Find the median of 5, 2, 9, 1 and 7.",
              num(5),
              "5",
              ["Ordered: 1, 2, 5, 7, 9; middle value is 5."],
            ),
            q1(
              "m7b-med-04",
              "foundation",
              "For an even number of data values, how is the median found?",
              mcq(
                [
                  "Choose the smallest value",
                  "Average the two middle values",
                  "Add all values and divide by two",
                  "Choose the most frequent value",
                ],
                1,
              ),
              "Average the two middle values",
              ["There is no single middle value for an even count."],
            ),
            q1(
              "m7b-med-05",
              "standard",
              "Find the median of 70, 55, 80, 60, 90 and 65.",
              num(67.5),
              "67.5",
              ["Ordered middle values 65 and 70; median $=67.5$."],
            ),
            bq({
              key: "m7b-med-06",
              difficulty: "standard",
              prompt:
                "The data values are 12, 15, 18, x, 25 and 30. When arranged in order, their median is 20. Find x.",
              answer: num(22),
              finalAnswer: "x = 22",
              steps: [
                [
                  "For six values, the median is the average of the 3rd and 4th values.",
                  "Even-count medians use the two middle positions.",
                  "M1",
                ],
                [
                  "If $18\\leq x\\leq25$, median $=(18+x)\\div2=20$, so $x=22$.",
                  "Set the middle-pair average equal to 20 and solve.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m7b-med-07",
              "standard",
              "Which measure is least affected by an extremely large value in a data set?",
              mcq(["Mean", "Median", "Range", "Total"], 1),
              "Median",
              ["The median depends on middle position, not the size of every value."],
            ),
            bq({
              key: "m7b-med-08",
              difficulty: "standard",
              prompt:
                "Find the median and mean of 6, 10, 12, 14, 16 and 40, and state which is smaller.",
              answer: text([
                "median 13; mean 16.33; median is smaller",
                "13 and 16.33; median smaller",
                "median 13; mean 16.3; median is smaller",
                "median 13; mean 16.333; median is smaller",
                "median 13, mean 16.33, median is smaller",
                "Median 13; mean about 16.33; the median is smaller",
              ]),
              finalAnswer: "Median 13; mean about 16.33; the median is smaller",
              steps: [
                [
                  "Ordered data are 6, 10, 12, 14, 16, 40; middle values 12 and 14 give median $=13$.",
                  "Order the data and average the two middle values.",
                  "M1",
                ],
                [
                  "Sum $=98$, so mean $=98\\div6\\approx16.33$.",
                  "Add all values and divide by six.",
                  "M1",
                ],
                [
                  "$13<16.33$, so the median is smaller.",
                  "Compare the two summary measures.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-med-09",
              difficulty: "advanced",
              prompt:
                "Four values 12, 18, 24 and 30 have median 21. A fifth value x is added and becomes the third value when all five are ordered. Find x so that the new median is 20.",
              answer: num(20),
              finalAnswer: "x = 20",
              steps: [
                [
                  "With five values, the median is the third ordered value.",
                  "For an odd count, the middle position determines the median.",
                  "M1",
                ],
                [
                  "For x to be third, it must lie between 18 and 24; setting the median to 20 gives x $=20$.",
                  "The median itself is the required third value.",
                  "M1",
                ],
                [
                  "The added value is 20, giving ordered values 12, 18, 20, 24, 30.",
                  "Check that 20 is indeed the middle value.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-med-10",
              difficulty: "advanced",
              prompt:
                "The ages of six players are 11, 12, 12, 13, 14 and 40 years. Find the median and mean, and state which better represents a typical age.",
              answer: text([
                "median 12.5 years; mean 17 years; median is more typical",
                "12.5 and 17; median",
                "median 12.5; mean 17; median is more typical",
                "median 12.5 years and mean 17 years; median",
                "median 12.5 years, mean 17 years, median is more typical",
                "Median 12.5 years; mean 17 years; the median is more typical",
              ]),
              finalAnswer: "Median 12.5 years; mean 17 years; the median is more typical",
              steps: [
                [
                  "Middle values are 12 and 13, so median $=(12+13)\\div2=12.5$ years.",
                  "Order is already correct; average the two middle ages.",
                  "M1",
                ],
                [
                  "Sum $=102$, so mean $=102\\div6=17$ years.",
                  "The large age 40 pulls the mean upwards.",
                  "M1",
                ],
                [
                  "The median, 12.5 years, better represents a typical player because it is less affected by the outlier.",
                  "Choose the measure less distorted by the extreme value.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "probability",
      title: "Probability",
      description:
        "Describe chance experiments and calculate simple probabilities.",
      concepts: [
        makeConcept({
          slug: "chance-language-events-and-outcomes",
          title: "Chance language, events and outcomes",
          summary:
            "Identify experiments, trials, outcomes, events and sample spaces in simple chance situations.",
          lesson: {
            objectives: [
              "Define experiment, trial, outcome, event and sample space",
              "List possible outcomes for simple experiments",
              "Describe chance using certain, impossible, likely and unlikely",
            ],
            explanation: [
              "Probability studies chance. An experiment is an activity with a random result, such as tossing a coin or rolling a die. Each single performance of the experiment is a trial, and each possible result is an outcome.",
              "An event is a set of outcomes of interest, such as rolling an even number. The sample space is the complete list of all possible outcomes. For a coin, the sample space is heads and tails; for a six-sided die, it is the numbers 1 to 6.",
              "Chance can be described in words before it is calculated. A certain event always happens, an impossible event never happens, and events can be likely or unlikely depending on how many outcomes favour them.",
            ],
            keyFacts: [
              {
                title: "Outcome",
                statement:
                  "An outcome is one possible result of a trial.",
              },
              {
                title: "Event",
                statement:
                  "An event is a collection of outcomes that satisfy a stated condition.",
              },
              {
                title: "Sample space",
                statement:
                  "The sample space lists every possible outcome.",
              },
            ],
            workedExample: {
              problem:
                "A bag contains 3 red, 2 blue and 1 green counters. One counter is drawn. List the sample space and state the event 'drawing a non-red counter'.",
              steps: [
                "Sample space: red, blue, green.",
                "Non-red event: blue or green.",
              ],
              answer: "Sample space {red, blue, green}; non-red event {blue, green}",
            },
            commonMistakes: [
              "Listing counters instead of colour categories",
              "Forgetting that an event may contain more than one outcome",
              "Calling a likely event certain",
            ],
            realLifeLink:
              "Chance language is used in games, weather forecasts, market choices and school raffles.",
          },
          principles: [
            {
              kind: "definition",
              title: "Experiment and trial",
              statement:
                "An experiment has random results; one performance is a trial.",
            },
            {
              kind: "definition",
              title: "Outcome and event",
              statement:
                "An outcome is one result; an event is a set of outcomes satisfying a condition.",
            },
            {
              kind: "definition",
              title: "Sample space",
              statement: "The sample space contains all possible outcomes.",
            },
          ],
          questions: [
            q1(
              "m7b-chance-01",
              "foundation",
              "What is an experiment in probability?",
              mcq(
                [
                  "A guaranteed result",
                  "An activity with a random result",
                  "A calculation with no uncertainty",
                  "A list of all past events",
                ],
                1,
              ),
              "An activity with a random result",
              ["The result is not known before the trial."],
            ),
            q1(
              "m7b-chance-02",
              "foundation",
              "What is an outcome?",
              mcq(
                [
                  "The whole set of possible results",
                  "One possible result of a trial",
                  "The most likely result",
                  "The number of trials",
                ],
                1,
              ),
              "One possible result of a trial",
              ["Each outcome is a single possible result."],
            ),
            q1(
              "m7b-chance-03",
              "foundation",
              "What is an event?",
              mcq(
                [
                  "Every possible outcome",
                  "A set of outcomes satisfying a condition",
                  "A single guaranteed result",
                  "The number of trials performed",
                ],
                1,
              ),
              "A set of outcomes satisfying a condition",
              ["An event can contain one or more outcomes."],
            ),
            q1(
              "m7b-chance-04",
              "foundation",
              "A fair coin is tossed once. What is the sample space?",
              mcq(
                [
                  "{heads, heads, tails, tails}",
                  "{heads, tails}",
                  "{1, 2}",
                  "{heads only}",
                ],
                1,
              ),
              "{heads, tails}",
              ["A single coin toss has two possible outcomes."],
            ),
            q1(
              "m7b-chance-05",
              "standard",
              "A bag contains red, blue and green counters only. One counter is drawn. How many possible colour outcomes are there?",
              num(3),
              "3 outcomes",
              ["The possible outcomes are red, blue and green."],
            ),
            q1(
              "m7b-chance-06",
              "standard",
              "A spinner has 4 red sections and 1 blue section. Which description best fits landing on red?",
              mcq(
                ["Certain", "Impossible", "Likely", "Unlikely"],
                2,
              ),
              "Likely",
              ["Red has 4 of the 5 sections, so it is expected more often than not."],
            ),
            q1(
              "m7b-chance-07",
              "standard",
              "A fair six-sided die is rolled. List the outcomes for the event 'rolling an even number'.",
              text(["2, 4, 6", "2,4,6"]),
              "2, 4, 6",
              ["Even numbers from 1 to 6 are 2, 4 and 6."],
            ),
            bq({
              key: "m7b-chance-08",
              difficulty: "standard",
              prompt:
                "A bag contains 4 red, 3 yellow and 2 green counters. One counter is drawn at random. List the sample space, state the event 'drawing a non-red counter', and give the total number of counters.",
              answer: text([
                "sample space red, yellow, green; non-red event yellow or green; 9 counters",
                "red/yellow/green; yellow or green; 9",
                "red yellow green; yellow green; 9 counters",
                "sample space {red, yellow, green}; non-red {yellow, green}; 9",
                "red, yellow, green; yellow, green; 9",
                "Sample space {red, yellow, green}; non-red {yellow, green}; 9 counters",
              ]),
              finalAnswer: "Sample space {red, yellow, green}; non-red {yellow, green}; 9 counters",
              steps: [
                [
                  "Possible outcomes are red, yellow and green; non-red outcomes are yellow and green.",
                  "Identify categories and select outcomes satisfying the condition.",
                  "M1",
                ],
                [
                  "Total counters $=4+3+2=9$.",
                  "Add the counters in all categories.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-chance-09",
              difficulty: "advanced",
              prompt:
                "Two fair coins are tossed together. List all possible ordered outcomes and identify every outcome containing at least one head.",
              answer: text([
                "HH, HT, TH, TT; at least one head: HH, HT, TH",
                "HH HT TH TT; HH HT TH",
                "HH, HT, TH, TT; HH, HT and TH have a head",
                "HH HT TH TT; outcomes with a head are HH HT TH",
                "HH, HT, TH, TT; HH, HT, TH",
                "HH, HT, TH, TT; outcomes with at least one head are HH, HT and TH",
              ]),
              finalAnswer: "HH, HT, TH, TT; outcomes with at least one head are HH, HT and TH",
              steps: [
                [
                  "First coin has H/T and second coin has H/T, giving HH, HT, TH, TT.",
                  "List ordered pairs for the two coins.",
                  "M1",
                ],
                [
                  "Outcomes with at least one H are HH, HT and TH; only TT has no head.",
                  "Select outcomes satisfying the event condition.",
                  "M1",
                ],
                [
                  "There are 4 outcomes in total and 3 favourable outcomes.",
                  "Count the sample space and favourable outcomes.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-chance-10",
              difficulty: "advanced",
              prompt:
                "Two fair six-sided dice are rolled. Explain how to find the number of ordered outcomes and state that number.",
              answer: text([
                "6 choices for first die and 6 for second, so 6 times 6 equals 36 ordered outcomes",
                "36 ordered outcomes",
                "36 outcomes",
                "6 multiplied by 6 gives 36 ordered outcomes",
              ]),
              finalAnswer: "36 ordered outcomes",
              steps: [
                [
                  "The first die has 6 possible values and the second die independently has 6 possible values.",
                  "Each value on one die can pair with every value on the other.",
                  "M1",
                ],
                [
                  "Number of ordered outcomes $=6 \\times 6=36$.",
                  "Multiply the choices for the two dice.",
                  "M1",
                ],
                [
                  "There are 36 ordered outcomes.",
                  "State the total sample-space size.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "theoretical-and-experimental-probability",
          title: "Theoretical and experimental probability",
          summary:
            "Calculate probability from equally likely outcomes and compare it with experimental relative frequency.",
          lesson: {
            objectives: [
              "Calculate theoretical probability as favourable outcomes over total outcomes",
              "Express probability as a fraction, decimal or percentage",
              "Find experimental probability from repeated trials",
            ],
            explanation: [
              "For equally likely outcomes, theoretical probability is the number of favourable outcomes divided by the total number of outcomes. It describes what is expected before trials are performed.",
              "Probability can be written as a fraction, decimal or percentage. A probability of $\\frac{1}{4}$ is 0.25 or 25%. Impossible events have probability 0 and certain events have probability 1.",
              "Experimental probability is found from actual trials: favourable trials divided by total trials. With few trials it may differ from theoretical probability, but over many trials it usually gets closer to it.",
            ],
            keyFacts: [
              {
                title: "Theoretical probability",
                statement:
                  "$P(E)=\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$ for equally likely outcomes.",
              },
              {
                title: "Experimental probability",
                statement:
                  "Relative frequency $=\\frac{\\text{favourable trials}}{\\text{total trials}}$.",
              },
              {
                title: "Range",
                statement:
                  "Probability lies between 0 and 1 inclusive.",
              },
            ],
            workedExample: {
              problem:
                "A bag has 2 red and 6 blue counters. Find the probability of drawing red.",
              steps: [
                "Total counters $=2+6=8$.",
                "$P(\\text{red})=\\frac{2}{8}=\\frac{1}{4}$.",
              ],
              answer: "$\\frac{1}{4}$, 0.25 or 25%",
            },
            commonMistakes: [
              "Using the number of colours instead of counters when outcomes are not equally likely",
              "Writing a probability greater than 1",
              "Confusing experimental frequency with theoretical probability",
            ],
            realLifeLink:
              "Probability helps predict weather, game results, disease spread and chances in experiments.",
          },
          principles: [
            {
              kind: "formula",
              title: "Theoretical probability",
              statement:
                "$P(E)=\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$.",
            },
            {
              kind: "formula",
              title: "Experimental probability",
              statement:
                "$P_{exp}=\\frac{\\text{favourable trials}}{\\text{total trials}}$.",
            },
            {
              kind: "property",
              title: "Equally likely outcomes",
              statement:
                "The simple fraction formula requires outcomes to be equally likely.",
            },
          ],
          questions: [
            q1(
              "m7b-prob-01",
              "foundation",
              "For equally likely outcomes, how is probability calculated?",
              mcq(
                [
                  "Total outcomes divided by favourable outcomes",
                  "Favourable outcomes divided by total outcomes",
                  "Favourable outcomes plus total outcomes",
                  "Total trials multiplied by favourable trials",
                ],
                1,
              ),
              "Favourable outcomes divided by total outcomes",
              ["Probability is a part-to-whole ratio."],
            ),
            q1(
              "m7b-prob-02",
              "foundation",
              "A bag has 2 red and 3 blue counters. What is the probability of drawing red?",
              mcq(
                [
                  "$\\frac{2}{5}$",
                  "$\\frac{3}{5}$",
                  "$\\frac{2}{3}$",
                  "$\\frac{1}{5}$",
                ],
                0,
              ),
              "$\\frac{2}{5}$",
              ["2 favourable out of 5 total counters."],
            ),
            q1(
              "m7b-prob-03",
              "foundation",
              "What is the probability of an impossible event?",
              mcq(["0", "0.5", "1", "It depends on trials"], 0),
              "0",
              ["An impossible event has no favourable outcomes."],
            ),
            q1(
              "m7b-prob-04",
              "foundation",
              "What is the probability of a certain event?",
              mcq(["0", "0.5", "1", "It depends on trials"], 2),
              "1",
              ["A certain event always occurs."],
            ),
            q1(
              "m7b-prob-05",
              "standard",
              "A fair spinner has 4 equal sections and one is red. Find the probability of landing on red as a decimal.",
              num(0.25),
              "0.25",
              ["$P=\\frac{1}{4}=0.25$."],
            ),
            q1(
              "m7b-prob-06",
              "standard",
              "A fair six-sided die is rolled. Find the probability of rolling an even number.",
              mcq(
                [
                  "$\\frac{1}{6}$",
                  "$\\frac{1}{3}$",
                  "$\\frac{1}{2}$",
                  "$\\frac{2}{3}$",
                ],
                2,
              ),
              "$\\frac{1}{2}$",
              ["Even outcomes are 2, 4 and 6, so $P=\\frac{3}{6}=\\frac{1}{2}$."],
            ),
            q1(
              "m7b-prob-07",
              "standard",
              "A bag has 4 green and 6 blue counters. Find the probability of not drawing green.",
              mcq(
                [
                  "$\\frac{4}{10}$",
                  "$\\frac{6}{10}$",
                  "$\\frac{4}{6}$",
                  "$\\frac{6}{4}$",
                ],
                1,
              ),
              "$\\frac{6}{10}$",
              ["Not green means blue: 6 favourable out of 10 total."],
            ),
            bq({
              key: "m7b-prob-08",
              difficulty: "standard",
              prompt:
                "A box contains 6 pens: 2 blue and 4 black. Find the probabilities of drawing blue, black and not blue.",
              answer: text([
                "blue 1/3; black 2/3; not blue 2/3",
                "1/3, 2/3, 2/3",
                "P(blue) = 1/3; P(black) = 2/3; P(not blue) = 2/3",
                "blue is 1/3, black is 2/3, not blue is 2/3",
                "blue 1/3, black 2/3, not blue 2/3",
              ]),
              finalAnswer: "P(blue) $=\\frac{1}{3}$; P(black) $=\\frac{2}{3}$; P(not blue) $=\\frac{2}{3}$",
              steps: [
                [
                  "Total pens $=6$; $P(\\text{blue})=\\frac{2}{6}=\\frac{1}{3}$ and $P(\\text{black})=\\frac{4}{6}=\\frac{2}{3}$.",
                  "Use favourable outcomes over total outcomes and simplify.",
                  "M1",
                ],
                [
                  "Not blue is the same as black, so $P(\\text{not blue})=\\frac{2}{3}$.",
                  "Identify the complementary event.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-prob-09",
              difficulty: "advanced",
              prompt:
                "A coin is tossed 50 times and lands heads 32 times and tails 18 times. Find the experimental probability of heads and compare it with the theoretical probability.",
              answer: text([
                "experimental 16/25 or 0.64; theoretical 1/2; experimental is higher",
                "0.64; 0.5; higher",
                "experimental 0.64, theoretical 0.5; experimental is higher",
                "0.64 versus 0.5; the experimental probability is higher",
                "experimental 0.64, theoretical 0.5, experimental is higher",
                "experimental 0.64; theoretical 0.5; experimental is higher",
                "experimental probability 0.64; theoretical probability 0.5; experimental result is higher",
                "experimental probability = 0.64; theoretical probability = 0.5; the experimental result is higher",
              ]),
              finalAnswer: "Experimental probability $=0.64$; theoretical probability $=0.5$; the experimental result is higher",
              steps: [
                [
                  "Experimental probability $=32\\div50=\\frac{16}{25}=0.64$.",
                  "Divide favourable trials by total trials.",
                  "M1",
                ],
                [
                  "Theoretical probability of heads $=\\frac{1}{2}=0.5$.",
                  "A fair coin has two equally likely outcomes.",
                  "M1",
                ],
                [
                  "$0.64>0.5$, so this experiment produced more heads than expected.",
                  "Compare the experimental and theoretical values.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m7b-prob-10",
              difficulty: "advanced",
              prompt:
                "A spinner has 3 red and 5 blue equal sections. In 40 spins, blue occurs 22 times. Find the experimental probability of blue and the theoretical probability, then state what is expected over many spins.",
              answer: text([
                "experimental 11/20 or 0.55; theoretical 5/8; blue is expected to occur about 62.5% of the time in the long run",
                "0.55; 0.625; blue should occur more often in the long run",
                "experimental 0.55, theoretical 0.625; blue is expected more often",
                "0.55 and 0.625; blue should happen more often over many spins",
                "experimental 0.55, theoretical 0.625, blue is expected more often",
                "experimental 0.55; theoretical 0.625; blue is expected more often",
                "experimental 0.55; theoretical 0.625; blue should occur more often over many spins",
                "experimental = 0.55; theoretical = 0.625; blue should occur more often over many spins",
              ]),
              finalAnswer: "Experimental $=0.55$; theoretical $=0.625$; blue should occur more often over many spins",
              steps: [
                [
                  "Experimental probability $=22\\div40=\\frac{11}{20}=0.55$.",
                  "Use the observed blue spins over total spins.",
                  "M1",
                ],
                [
                  "Theoretical probability $=5\\div8=\\frac{5}{8}=0.625$.",
                  "Blue has 5 of the 8 equally likely sections.",
                  "M1",
                ],
                [
                  "Over many trials, the relative frequency should approach $0.625$, so blue is expected more often than the 0.55 observed.",
                  "Experimental probability tends towards theoretical probability with more trials.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
