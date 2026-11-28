import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table } from "../../_bulk.ts";

export const maths4ExpandB: StrandSeed = {
  slug: "numbers-measurement-and-geometry",
  title: "Numbers, Measurement and Geometry",
  subStrands: [
    {
      slug: "number-properties-and-operations",
      title: "Number Properties and Operations",
      description:
        "Explore factors, multiples, prime and composite numbers, and multiply or divide by powers of ten.",
      concepts: [
        makeConcept({
          slug: "factors-multiples-prime-composite",
          title: "Factors, Multiples, Prime and Composite Numbers",
          summary:
            "Identify factors and multiples of whole numbers and distinguish prime numbers from composite numbers.",
          principles: [
            {
              kind: "definition",
              title: "Factor",
              statement:
                "A factor of a number is a whole number that divides it exactly with no remainder.",
            },
            {
              kind: "definition",
              title: "Multiple",
              statement:
                "A multiple of a number is found by multiplying it by 1, 2, 3, 4 ... There are infinitely many multiples.",
            },
            {
              kind: "definition",
              title: "Prime and composite",
              statement:
                "A prime number has exactly two factors: 1 and itself. A composite number has more than two factors.",
            },
          ],
          lesson: {
            objectives: [
              "List all factors of a whole number",
              "Write the first few multiples of a number",
              "Distinguish prime numbers from composite numbers",
            ],
            explanation: [
              "Factors come in pairs. For example, the factors of 12 are 1 and 12, 2 and 6, 3 and 4. Every number has at least two factors: 1 and itself.",
              "Multiples grow by repeated multiplication. The multiples of 6 are 6, 12, 18, 24, 30 ... and there is no largest multiple.",
              "Prime numbers have exactly two factors. The primes up to 20 are 2, 3, 5, 7, 11, 13, 17 and 19. Numbers like 4, 6, 8, 9 and 15 are composite because they have more than two factors. The number 1 is neither prime nor composite.",
            ],
            keyFacts: [
              {
                title: "Factor pairs",
                statement: "Factors can be listed in pairs that multiply to the number.",
              },
              {
                title: "Prime check",
                statement: "Test divisibility by 2, 3 and 5 first to spot most composite numbers.",
              },
              {
                title: "Square numbers",
                statement:
                  "A square of a prime, such as $4=2^2$, $9=3^2$ or $25=5^2$, has exactly three factors.",
              },
            ],
            workedExample: {
              problem: "Is 29 a prime number?",
              steps: [
                "Check small primes: 29 is not even, digit sum is 11 so not divisible by 3, and it does not end in 0 or 5.",
                "The only possible factor pairs would need factors up to $\\sqrt{29} \\approx 5.4$; none of 2, 3, 5 divide 29.",
                "29 has only the factors 1 and 29, so it is prime.",
              ],
              answer: "Yes, 29 is prime.",
            },
            commonMistakes: [
              "Listing a factor and its pair twice when counting factors of a square number",
              "Thinking 1 is prime — it has only one factor",
              "Confusing factors (numbers that divide) with multiples (numbers produced by multiplying)",
            ],
            realLifeLink:
              "Factors and multiples appear when sharing sweets equally, arranging chairs in rows, or finding common timetables.",
            diagrams: [
              table(
                ["Number", "Factors", "Prime or composite?"],
                [
                  ["7", "1, 7", "Prime"],
                  ["12", "1, 2, 3, 4, 6, 12", "Composite"],
                  ["1", "1", "Neither"],
                ],
                "Prime and composite numbers",
              ),
            ],
          },
          questions: [
            q1(
              "m4b-factors-01",
              "foundation",
              "What is a factor of a number?",
              mcq(
                [
                  "A number that divides it exactly with no remainder",
                  "A number that is always bigger than it",
                  "A number you get by multiplying it",
                  "A number that is added to it",
                ],
                0,
              ),
              "A number that divides it exactly with no remainder",
              ["A factor divides the number exactly.", "Recall the definition of a factor."],
            ),
            q1(
              "m4b-factors-02",
              "foundation",
              "Which of these numbers is a factor of 12?",
              mcq(["5", "7", "6", "9"], 2),
              "6",
              ["$12 \\div 6 = 2$ exactly, so 6 is a factor.", "Test each option by dividing 12 by it."],
            ),
            q1(
              "m4b-factors-03",
              "foundation",
              "List all the factors of 6.",
              text(["1, 2, 3, 6", "1,2,3,6", "1 and 2 and 3 and 6"]),
              "1, 2, 3, 6",
              ["Factor pairs of 6 are 1 and 6, 2 and 3.", "List every factor once."],
            ),
            q1(
              "m4b-factors-04",
              "foundation",
              "What is the smallest factor of any whole number greater than 1?",
              mcq(["0", "1", "2", "10"], 1),
              "1",
              ["Every whole number greater than 1 is divisible by 1.", "1 is always a factor."],
            ),
            q1(
              "m4b-factors-05",
              "foundation",
              "Which of these numbers is prime?",
              mcq(["9", "15", "17", "21"], 2),
              "17",
              ["9, 15 and 21 each have more than two factors.", "17 has only the factors 1 and 17."],
            ),
            q1(
              "m4b-factors-06",
              "foundation",
              "Is 1 a prime number?",
              text(["No", "no", "No, it is not", "It is neither prime nor composite"]),
              "No",
              ["1 has only one factor, itself.", "A prime needs exactly two factors."],
            ),
            q1(
              "m4b-factors-07",
              "foundation",
              "Write down the first three multiples of 4.",
              text(["4, 8, 12", "4,8,12", "4 8 12"]),
              "4, 8, 12",
              ["Multiply 4 by 1, 2 and 3.", "$4 \\times 1=4$, $4 \\times 2=8$, $4 \\times 3=12$."],
            ),
            q1(
              "m4b-factors-08",
              "foundation",
              "A multiple of a number is best described as...",
              mcq(
                [
                  "A number you get by multiplying it by a whole number",
                  "A number that divides it exactly",
                  "A number smaller than it",
                  "A number with the same digits",
                ],
                0,
              ),
              "A number you get by multiplying it by a whole number",
              ["Multiples come from repeated multiplication.", "Recall the definition of a multiple."],
            ),
            q1(
              "m4b-factors-09",
              "standard",
              "Which number is NOT a factor of 24?",
              mcq(["3", "4", "5", "8"], 2),
              "5",
              ["$24 \\div 5 = 4$ remainder 4, so 5 is not a factor.", "The other options all divide 24 exactly."],
            ),
            q1(
              "m4b-factors-10",
              "standard",
              "How many factors does 9 have?",
              num(3),
              "3",
              ["The factors of 9 are 1, 3 and 9.", "Count them: three factors."],
            ),
            q1(
              "m4b-factors-11",
              "standard",
              "Write down all the factors of 18.",
              text(["1, 2, 3, 6, 9, 18", "1,2,3,6,9,18"]),
              "1, 2, 3, 6, 9, 18",
              ["Factor pairs: 1 and 18, 2 and 9, 3 and 6.", "List each factor once."],
            ),
            q1(
              "m4b-factors-12",
              "standard",
              "What is the largest prime number less than 20?",
              mcq(["17", "19", "13", "11"], 1),
              "19",
              ["Check primes below 20: 2, 3, 5, 7, 11, 13, 17, 19.", "The largest is 19."],
            ),
            q1(
              "m4b-factors-13",
              "standard",
              "How many multiples of 5 are there between 1 and 30 inclusive?",
              num(6),
              "6",
              ["The multiples are 5, 10, 15, 20, 25, 30.", "Count them: six."],
            ),
            q1(
              "m4b-factors-14",
              "standard",
              "Is 51 a prime or a composite number?",
              text(["composite", "Composite", "It is composite"]),
              "Composite",
              ["$51 = 3 \\times 17$.", "More than two factors means composite."],
            ),
            q1(
              "m4b-factors-15",
              "standard",
              "Give one prime number between 20 and 30.",
              text(["23", "29"]),
              "e.g. 23",
              ["Check 21 (3 x 7), 22 (even), 24, 25 (5 x 5), 26, 27 (3 x 9), 28 are composite.", "23 and 29 are prime."],
            ),
            bq({
              key: "m4b-factors-16",
              difficulty: "advanced",
              prompt: "List all the factors of 36 and state how many there are.",
              answer: text(["1, 2, 3, 4, 6, 9, 12, 18, 36"]),
              finalAnswer: "1, 2, 3, 4, 6, 9, 12, 18, 36 — 9 factors",
              steps: [
                [
                  "Factor pairs of 36: 1 and 36, 2 and 18, 3 and 12, 4 and 9, 6 and 6.",
                  "List each factor once, noting 6 pairs with itself.",
                  "M1",
                ],
                [
                  "The factors are 1, 2, 3, 4, 6, 9, 12, 18, 36.",
                  "Count them: nine factors.",
                  "A1",
                ],
              ],
              notes: ["Accept the factors listed in any order."],
            }),
            bq({
              key: "m4b-factors-17",
              difficulty: "advanced",
              prompt: "Find all the common factors of 12 and 18.",
              answer: text(["1, 2, 3, 6", "1,2,3,6"]),
              finalAnswer: "1, 2, 3, 6",
              steps: [
                [
                  "Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18.",
                  "List the factors of each number.",
                  "M1",
                ],
                [
                  "The numbers appearing in both lists are 1, 2, 3 and 6.",
                  "Common factors divide both numbers.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-factors-18",
              difficulty: "advanced",
              prompt:
                "How many prime numbers are there between 30 and 40? List them.",
              answer: text(["2: 31, 37", "31 and 37", "31, 37"]),
              finalAnswer: "2 primes: 31 and 37",
              steps: [
                [
                  "Test each number 31 to 39 for divisibility by 2, 3, 5 and 7.",
                  "32, 34, 36, 38 are even; 33, 39 divisible by 3; 35 divisible by 5 and 7.",
                  "M1",
                ],
                [
                  "Only 31 and 37 have exactly two factors.",
                  "Count the primes found.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-factors-19",
              difficulty: "advanced",
              prompt:
                "The product of two different prime numbers is 35. Find the two prime numbers.",
              answer: text(["5 and 7", "5, 7", "7 and 5"]),
              finalAnswer: "5 and 7",
              steps: [
                [
                  "List factor pairs of 35: 1 and 35, 5 and 7.",
                  "Both factors must be prime and different from 1.",
                  "M1",
                ],
                [
                  "5 and 7 are both prime and $5 \\times 7 = 35$.",
                  "Check the product matches.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "multiplying-and-dividing-by-powers-of-ten",
          title: "Multiplying and Dividing by 10, 100 and 1000",
          summary:
            "Multiply and divide whole numbers and simple decimals by powers of ten by shifting digits in the place-value chart.",
          principles: [
            {
              kind: "law",
              title: "Place-value shift",
              statement:
                "Multiplying by 10, 100 or 1000 shifts every digit to a higher place value; dividing shifts digits to a lower place value.",
            },
            {
              kind: "convention",
              title: "Zero count",
              statement:
                "Multiplying a whole number by 10 adds one zero, by 100 adds two zeros, and by 1000 adds three zeros.",
            },
          ],
          lesson: {
            objectives: [
              "Multiply whole numbers by 10, 100 and 1000",
              "Divide whole numbers by 10, 100 and 1000",
              "Find missing numbers in multiplication and division sentences",
            ],
            explanation: [
              "Multiplying by 10 moves each digit one place to the left: $7 \\times 10 = 70$. Multiplying by 100 moves digits two places: $23 \\times 100 = 2300$, and by 1000 three places: $5 \\times 1000 = 5000$.",
              "Dividing undoes this. $480 \\div 10 = 48$ and $4800 \\div 100 = 48$ because the digits shift back to the right.",
              "The same rule works with decimals: $3.6 \\times 10 = 36$ and $45 \\div 10 = 4.5$. The digits move, but the decimal point stays in the same place on the page.",
            ],
            keyFacts: [
              {
                title: "Times ten",
                statement: "$\\times 10$: shift one place left (add one zero for whole numbers).",
              },
              {
                title: "Times one hundred",
                statement: "$\\times 100$: shift two places left (add two zeros).",
              },
              {
                title: "Times one thousand",
                statement: "$\\times 1000$: shift three places left (add three zeros).",
              },
            ],
            workedExample: {
              problem: "Work out $46 \\times 1000$.",
              steps: [
                "Multiplying by 1000 shifts each digit three places to the left.",
                "This is the same as adding three zeros: 46 becomes 46,000.",
              ],
              answer: "46,000",
            },
            commonMistakes: [
              "Adding the wrong number of zeros for each power of ten",
              "Moving the decimal point instead of the digits (the digits move; the point stays)",
              "Forgetting that dividing by 10 removes one zero only when the number ends in zero",
            ],
            realLifeLink:
              "Prices in shops, populations of towns and conversions like metres to kilometres all use powers of ten.",
            diagrams: [
              table(
                ["Calculation", "Digits shift", "Answer"],
                [
                  ["7 x 10", "One place left", "70"],
                  ["23 x 100", "Two places left", "2300"],
                  ["5 x 1000", "Three places left", "5000"],
                  ["4800 / 10", "One place right", "480"],
                ],
                "Multiplying and dividing by powers of ten",
              ),
            ],
          },
          questions: [
            q1(
              "m4b-pow10-01",
              "foundation",
              "What happens to the digits of a number when you multiply it by 10?",
              mcq(
                [
                  "They shift one place to the left",
                  "They shift one place to the right",
                  "They stay the same",
                  "They are doubled",
                ],
                0,
              ),
              "They shift one place to the left",
              ["Multiplying by 10 moves digits to a higher place value.", "Recall the place-value shift rule."],
            ),
            q1(
              "m4b-pow10-02",
              "foundation",
              "Work out $7 \\times 10$.",
              num(70),
              "70",
              ["Shift 7 one place left.", "$7 \\times 10 = 70$."],
            ),
            q1(
              "m4b-pow10-03",
              "foundation",
              "Work out $45 \\times 100$.",
              num(4500),
              "4500",
              ["Shift 45 two places left, adding two zeros.", "$45 \\times 100 = 4500$."],
            ),
            q1(
              "m4b-pow10-04",
              "foundation",
              "Work out $800 \\div 100$.",
              num(8),
              "8",
              ["Shift the digits two places right.", "$800 \\div 100 = 8$."],
            ),
            q1(
              "m4b-pow10-05",
              "foundation",
              "How many zeros are added when a whole number is multiplied by 1000?",
              num(3),
              "3",
              ["1000 has three zeros.", "Three zeros are added."],
            ),
            q1(
              "m4b-pow10-06",
              "foundation",
              "Work out $6 \\times 1000$.",
              num(6000),
              "6000",
              ["Shift 6 three places left.", "$6 \\times 1000 = 6000$."],
            ),
            q1(
              "m4b-pow10-07",
              "foundation",
              "To divide a number by 10, the digits...",
              mcq(
                [
                  "Shift one place to the right",
                  "Shift one place to the left",
                  "Stay in the same place",
                  "Double in value",
                ],
                0,
              ),
              "Shift one place to the right",
              ["Dividing undoes multiplication.", "Digits move to a lower place value."],
            ),
            q1(
              "m4b-pow10-08",
              "foundation",
              "Work out $350 \\div 10$.",
              num(35),
              "35",
              ["Shift the digits one place right.", "$350 \\div 10 = 35$."],
            ),
            q1(
              "m4b-pow10-09",
              "standard",
              "Work out $23 \\times 100$.",
              num(2300),
              "2300",
              ["Shift 23 two places left.", "$23 \\times 100 = 2300$."],
            ),
            q1(
              "m4b-pow10-10",
              "standard",
              "Work out $5600 \\div 100$.",
              num(56),
              "56",
              ["Shift the digits two places right.", "$5600 \\div 100 = 56$."],
            ),
            q1(
              "m4b-pow10-11",
              "standard",
              "Find the missing number: $\\_ \\times 10 = 480$.",
              num(48),
              "48",
              ["Undo the shift: divide 480 by 10.", "$480 \\div 10 = 48$."],
            ),
            q1(
              "m4b-pow10-12",
              "standard",
              "Work out $125 \\times 10$.",
              num(1250),
              "1250",
              ["Shift 125 one place left.", "$125 \\times 10 = 1250$."],
            ),
            q1(
              "m4b-pow10-13",
              "standard",
              "Work out $4500 \\div 100$.",
              num(45),
              "45",
              ["Shift the digits two places right.", "$4500 \\div 100 = 45$."],
            ),
            q1(
              "m4b-pow10-14",
              "standard",
              "A shop sells pens in packets of 100. How many pens are in 6 packets?",
              num(600, "pens"),
              "600 pens",
              ["$6 \\times 100 = 600$.", "Six hundreds."],
            ),
            q1(
              "m4b-pow10-15",
              "standard",
              "Which of these is equal to $3 \\times 1000$?",
              mcq(["300", "3000", "30", "30000"], 1),
              "3000",
              ["Multiply by 1000 adds three zeros.", "$3 \\times 1000 = 3000$."],
            ),
            bq({
              key: "m4b-pow10-16",
              difficulty: "advanced",
              prompt: "Work out $7 \\times 100 + 25 \\times 10$.",
              answer: num(950),
              finalAnswer: "950",
              steps: [
                [
                  "$7 \\times 100 = 700$ and $25 \\times 10 = 250$.",
                  "Multiply each term by the power of ten.",
                  "M1",
                ],
                [
                  "$700 + 250 = 950$.",
                  "Add the two products.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-pow10-17",
              difficulty: "advanced",
              prompt:
                "A number is multiplied by 10 and then divided by 100. The answer is 8. Find the number.",
              answer: num(80),
              finalAnswer: "80",
              steps: [
                [
                  "Let the number be $n$. Then $n \\times 10 \\div 100 = 8$, so $n \\div 10 = 8$.",
                  "Multiply by 10 then divide by 100 is the same as dividing by 10.",
                  "M1",
                ],
                [
                  "$n = 8 \\times 10 = 80$.",
                  "Undo the division by 10.",
                  "A1",
                ],
              ],
              notes: ["Check: $80 \\times 10 = 800$ and $800 \\div 100 = 8$."],
            }),
            bq({
              key: "m4b-pow10-18",
              difficulty: "advanced",
              prompt: "Work out $0.36 \\times 100$ and explain how the digits move.",
              answer: num(36),
              finalAnswer: "36",
              steps: [
                [
                  "Multiplying by 100 shifts each digit two places to the left.",
                  "The digits 3 and 6 move into the tens and ones places.",
                  "M1",
                ],
                [
                  "$0.36 \\times 100 = 36$.",
                  "Two place-value shifts turn hundredths into ones.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-pow10-19",
              difficulty: "advanced",
              prompt:
                "If $n \\times 10 = 6300$, what is the value of $n \\times 100$?",
              answer: num(63000),
              finalAnswer: "63000",
              steps: [
                [
                  "Find $n$ first: $n = 6300 \\div 10 = 630$.",
                  "Divide by 10 to undo the multiplication.",
                  "M1",
                ],
                [
                  "$n \\times 100 = 630 \\times 100 = 63{,}000$.",
                  "Alternatively, $n \\times 100$ is ten times $n \\times 10$.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "measurement-in-context",
      title: "Measurement in Context",
      description:
        "Read and interpret temperatures, and find the perimeter of irregular shapes.",
      concepts: [
        makeConcept({
          slug: "reading-and-interpreting-temperature",
          title: "Reading and Interpreting Temperature",
          summary:
            "Read thermometers in degrees Celsius, compare temperatures above and below zero, and interpret temperature changes.",
          principles: [
            {
              kind: "definition",
              title: "Temperature",
              statement:
                "Temperature measures how hot or cold something is, measured in degrees Celsius (°C) with a thermometer.",
            },
            {
              kind: "convention",
              title: "Reference points",
              statement:
                "Water freezes at 0°C and boils at 100°C. Temperatures below 0°C are written with a minus sign and called 'degrees below zero'.",
            },
          ],
          lesson: {
            objectives: [
              "Read temperatures from a thermometer scale",
              "Compare temperatures including values below zero",
              "Calculate temperature changes and ranges",
            ],
            explanation: [
              "A thermometer shows temperature on a scale marked in degrees Celsius. The liquid column rises as things warm up and falls as they cool down.",
              "Temperatures above zero are written like 25°C. Below zero they are written like −5°C and read as 'minus five degrees' or 'five degrees below zero'. The further a temperature is from zero in either direction, the more extreme it is — but −8°C is colder than 2°C.",
              "To find how much the temperature changed, subtract the starting temperature from the ending temperature. A morning temperature of −3°C rising to 9°C is a rise of $9 - (-3) = 12$ degrees.",
            ],
            keyFacts: [
              {
                title: "Freezing and boiling",
                statement: "Water freezes at 0°C and boils at 100°C.",
              },
              {
                title: "Below zero",
                statement: "−10°C is ten degrees below zero and is colder than 0°C.",
              },
              {
                title: "Temperature change",
                statement: "Change = final temperature − starting temperature.",
              },
            ],
            workedExample: {
              problem:
                "The temperature at dawn was −4°C and by midday it was 11°C. By how many degrees did it rise?",
              steps: [
                "Rise = final − start = $11 - (-4)$.",
                "Subtracting a negative adds: $11 + 4 = 15$.",
              ],
              answer: "15°C",
            },
            commonMistakes: [
              "Thinking −5°C is warmer than 0°C because 5 is bigger than nothing",
              "Subtracting temperatures incorrectly when one is negative",
              "Reading the wrong scale marks on a thermometer",
            ],
            realLifeLink:
              "Weather forecasts, fridge and freezer settings, and measuring fever all use temperatures in degrees Celsius.",
          },
          questions: [
            q1(
              "m4b-temp-01",
              "foundation",
              "Which instrument is used to measure temperature?",
              mcq(
                ["Thermometer", "Barometer", "Ruler", "Measuring cylinder"],
                0,
              ),
              "Thermometer",
              ["A thermometer measures temperature.", "Recall the instrument."],
            ),
            q1(
              "m4b-temp-02",
              "foundation",
              "Temperature in Kenya is measured in...",
              mcq(["°C", "°F", "cm", "kg"], 0),
              "°C",
              ["Kenya uses degrees Celsius.", "°C stands for degrees Celsius."],
            ),
            q1(
              "m4b-temp-03",
              "foundation",
              "At what temperature does water freeze?",
              num(0, "°C"),
              "0°C",
              ["Water freezes at 0 degrees Celsius.", "Recall the freezing point."],
            ),
            q1(
              "m4b-temp-04",
              "foundation",
              "At what temperature does water boil?",
              num(100, "°C"),
              "100°C",
              ["Water boils at 100 degrees Celsius.", "Recall the boiling point."],
            ),
            q1(
              "m4b-temp-05",
              "foundation",
              "A temperature below 0°C is best described as...",
              mcq(
                [
                  "A negative temperature, below freezing",
                  "A very hot temperature",
                  "The boiling point",
                  "Room temperature",
                ],
                0,
              ),
              "A negative temperature, below freezing",
              ["Below 0°C is below freezing.", "It is written with a minus sign."],
            ),
            q1(
              "m4b-temp-06",
              "foundation",
              "Which is the warmer temperature: 5°C or −2°C?",
              mcq(["5°C", "−2°C", "They are the same", "Cannot tell"], 0),
              "5°C",
              ["5°C is above zero and −2°C is below zero.", "Above zero is warmer."],
            ),
            q1(
              "m4b-temp-07",
              "foundation",
              "A thermometer shows the liquid at the 20 mark on the °C scale. What is the temperature?",
              num(20, "°C"),
              "20°C",
              ["Read the scale at the top of the liquid.", "The temperature is 20°C."],
            ),
            q1(
              "m4b-temp-08",
              "standard",
              "Nairobi is 22°C and Mombasa is 28°C. How much hotter is Mombasa than Nairobi?",
              num(6, "°C"),
              "6°C",
              ["$28 - 22 = 6$.", "Subtract the temperatures."],
            ),
            q1(
              "m4b-temp-09",
              "standard",
              "The temperature was −5°C in the morning and rose to 3°C by noon. By how much did it rise?",
              num(8, "°C"),
              "8°C",
              ["Rise = $3 - (-5) = 3 + 5 = 8$.", "Subtracting a negative adds."],
            ),
            q1(
              "m4b-temp-10",
              "standard",
              "Which of these temperatures is the coldest?",
              mcq(["4°C", "−1°C", "0°C", "−8°C"], 3),
              "−8°C",
              ["−8°C is furthest below zero.", "Lower on the scale means colder."],
            ),
            q1(
              "m4b-temp-11",
              "standard",
              "Hot soup is usually about what temperature?",
              mcq(["5°C", "20°C", "45°C", "100°C"], 3),
              "100°C",
              ["Soup served hot is close to boiling.", "Boiling water is 100°C."],
            ),
            q1(
              "m4b-temp-12",
              "standard",
              "Write the temperature −7°C in words.",
              text([
                "seven degrees below zero",
                "negative seven degrees",
                "minus seven degrees",
                "seven degrees Celsius below zero",
              ]),
              "seven degrees below zero",
              ["The minus sign means below zero.", "Read the number then 'below zero'."],
            ),
            q1(
              "m4b-temp-13",
              "standard",
              "A refrigerator is usually kept at about 4°C. Is this temperature above or below freezing?",
              mcq(["Above freezing", "Below freezing", "Exactly at freezing", "It varies"], 0),
              "Above freezing",
              ["4°C is greater than 0°C.", "Above zero is above freezing."],
            ),
            q1(
              "m4b-temp-14",
              "standard",
              "A day's temperature ranges from 18°C to 26°C. What is the temperature range?",
              num(8, "°C"),
              "8°C",
              ["Range = highest − lowest = $26 - 18 = 8$.", "Subtract the lowest from the highest."],
            ),
            bq({
              key: "m4b-temp-15",
              difficulty: "advanced",
              prompt:
                "The temperature at dawn was −3°C and by noon it was 9°C. Find the temperature change.",
              answer: num(12, "°C"),
              finalAnswer: "A rise of 12°C",
              steps: [
                [
                  "Change = final − start = $9 - (-3)$.",
                  "Subtract the starting temperature from the final one.",
                  "M1",
                ],
                [
                  "$9 - (-3) = 9 + 3 = 12$.",
                  "Subtracting a negative is the same as adding.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-temp-16",
              difficulty: "advanced",
              prompt:
                "Kisumu is 25°C and Nyeri is 18°C. How much warmer is Kisumu, and which town is cooler?",
              answer: text(["7°C; Nyeri", "7 degrees; Nyeri is cooler"]),
              finalAnswer: "Kisumu is 7°C warmer; Nyeri is cooler",
              steps: [
                [
                  "$25 - 18 = 7$.",
                  "Subtract to find the difference.",
                  "M1",
                ],
                [
                  "Nyeri at 18°C is the cooler town.",
                  "The lower temperature is cooler.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-temp-17",
              difficulty: "advanced",
              prompt:
                "Arrange these temperatures from coldest to warmest: 12°C, −4°C, 0°C, 7°C.",
              answer: text(["-4°C, 0°C, 7°C, 12°C", "−4, 0, 7, 12"]),
              finalAnswer: "−4°C, 0°C, 7°C, 12°C",
              steps: [
                [
                  "Start from the most negative: −4°C is coldest.",
                  "Negative temperatures are below zero.",
                  "M1",
                ],
                [
                  "Then 0°C, then 7°C, then 12°C.",
                  "Order increases as values rise above zero.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-temp-18",
              difficulty: "advanced",
              prompt:
                "A thermometer shows 15°C. The temperature falls by 8 degrees and then rises by 5 degrees. What is the final temperature?",
              answer: num(12, "°C"),
              finalAnswer: "12°C",
              steps: [
                [
                  "$15 - 8 = 7$°C after the fall.",
                  "Subtract the fall from the starting temperature.",
                  "M1",
                ],
                [
                  "$7 + 5 = 12$°C after the rise.",
                  "Add the rise to the new temperature.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "perimeter-of-irregular-shapes",
          title: "Perimeter of Irregular Shapes",
          summary:
            "Find the perimeter of irregular and L-shaped figures by adding all side lengths, and work backwards to find missing sides.",
          principles: [
            {
              kind: "definition",
              title: "Perimeter",
              statement:
                "Perimeter is the total distance around the boundary of a closed shape, found by adding every side length once.",
            },
            {
              kind: "law",
              title: "Same units",
              statement:
                "All side lengths must be in the same unit before they are added; the perimeter is a length, not an area.",
            },
          ],
          lesson: {
            objectives: [
              "Find the perimeter of irregular polygons by adding side lengths",
              "Find a missing side when the perimeter is known",
              "Apply perimeter to fencing and edging problems",
            ],
            explanation: [
              "For any closed shape, perimeter is the sum of all its side lengths. An irregular shape may have many different side lengths, so add them one by one.",
              "L-shaped and other compound figures still follow the same rule: trace the whole boundary and add every segment. It can help to split the shape into rectangles, but the perimeter of the whole figure is what is needed.",
              "If the perimeter is known and all but one side are given, subtract the known sides from the perimeter to find the missing side. Always check the answer adds back to the perimeter.",
            ],
            keyFacts: [
              {
                title: "Add once",
                statement: "Each side length is counted exactly once in the perimeter.",
              },
              {
                title: "Units",
                statement: "Perimeter is measured in length units such as cm or m — never square units.",
              },
              {
                title: "Missing side",
                statement: "Missing side = perimeter − sum of known sides.",
              },
            ],
            workedExample: {
              problem:
                "An L-shaped flower bed has sides 8 m, 4 m, 3 m, 5 m, 8 m and 4 m. Find its perimeter.",
              steps: [
                "Add the side lengths: $8 + 4 + 3 + 5 + 8 + 4$.",
                "$8 + 4 = 12$, $12 + 3 = 15$, $15 + 5 = 20$, $20 + 8 = 28$, $28 + 4 = 32$.",
              ],
              answer: "32 m",
            },
            commonMistakes: [
              "Forgetting a side or counting a shared side twice in compound shapes",
              "Using square units (cm²) for perimeter",
              "Adding side lengths that are in different units without converting",
            ],
            realLifeLink:
              "Perimeter tells how much fencing, ribbon, edging or paint is needed to go around a boundary.",
            diagrams: [
              table(
                ["Shape", "Side lengths", "Perimeter"],
                [
                  ["Triangle", "5 cm, 7 cm, 9 cm", "21 cm"],
                  ["Pentagon", "5 sides of 6 cm", "30 cm"],
                  ["L-shape", "8, 4, 3, 5, 8, 4 m", "32 m"],
                ],
                "Finding perimeters",
              ),
            ],
          },
          questions: [
            q1(
              "m4b-perim-01",
              "foundation",
              "The perimeter of a shape is...",
              mcq(
                [
                  "The total distance around its boundary",
                  "The space inside it",
                  "The number of sides it has",
                  "The length of its longest side",
                ],
                0,
              ),
              "The total distance around its boundary",
              ["Perimeter is the boundary length.", "Recall the definition."],
            ),
            q1(
              "m4b-perim-02",
              "foundation",
              "A shape has sides 4 cm, 3 cm, 2 cm, 3 cm, 2 cm and 4 cm. Find its perimeter.",
              num(18, "cm"),
              "18 cm",
              ["$4+3+2+3+2+4 = 18$.", "Add all six sides."],
            ),
            q1(
              "m4b-perim-03",
              "foundation",
              "A triangle has sides 5 cm, 7 cm and 9 cm. Find its perimeter.",
              num(21, "cm"),
              "21 cm",
              ["$5 + 7 + 9 = 21$.", "Add the three sides."],
            ),
            q1(
              "m4b-perim-04",
              "foundation",
              "Perimeter is measured in which unit?",
              mcq(["cm", "cm²", "litres", "grams"], 0),
              "cm",
              ["Perimeter is a length.", "Length units like cm or m are used."],
            ),
            q1(
              "m4b-perim-05",
              "foundation",
              "A square has sides of 8 cm. Find its perimeter.",
              num(32, "cm"),
              "32 cm",
              ["$4 \\times 8 = 32$.", "Four equal sides."],
            ),
            q1(
              "m4b-perim-06",
              "foundation",
              "A regular pentagon has 5 equal sides of 6 cm each. Find its perimeter.",
              num(30, "cm"),
              "30 cm",
              ["$5 \\times 6 = 30$.", "Add the five equal sides."],
            ),
            q1(
              "m4b-perim-07",
              "foundation",
              "To find the perimeter of any shape you must...",
              mcq(
                [
                  "Add the lengths of all its sides",
                  "Multiply its length by its width",
                  "Count its vertices",
                  "Measure its area",
                ],
                0,
              ),
              "Add the lengths of all its sides",
              ["Perimeter is the sum of all side lengths.", "This works for any closed shape."],
            ),
            q1(
              "m4b-perim-08",
              "standard",
              "An irregular plot has sides 5 m, 3 m, 4 m, 3 m, 5 m and 4 m. Find its perimeter.",
              num(24, "m"),
              "24 m",
              ["$5+3+4+3+5+4 = 24$.", "Add all six sides."],
            ),
            q1(
              "m4b-perim-09",
              "standard",
              "A rectangle is 15 cm long and 9 cm wide. Find its perimeter.",
              num(48, "cm"),
              "48 cm",
              ["$2 \\times (15 + 9) = 48$.", "Two lengths plus two widths."],
            ),
            q1(
              "m4b-perim-10",
              "standard",
              "The perimeter of a triangle is 30 cm. Two of its sides are 9 cm and 12 cm. Find the third side.",
              num(9, "cm"),
              "9 cm",
              ["Third side = $30 - 9 - 12 = 9$.", "Subtract known sides from the perimeter."],
            ),
            q1(
              "m4b-perim-11",
              "standard",
              "A playground has the shape of a rectangle with a square notch cut from one corner. Its sides are 20 m, 10 m, 5 m, 5 m, 10 m and 20 m. Find the perimeter.",
              num(70, "m"),
              "70 m",
              ["$20+10+5+5+10+20 = 70$.", "Add all six boundary sides."],
            ),
            q1(
              "m4b-perim-12",
              "standard",
              "Fencing costs KSh 100 per metre. A field measures 12 m by 7 m. Find the total cost of fencing it.",
              num(3800, "KSh"),
              "KSh 3800",
              ["Perimeter $= 2 \\times (12 + 7) = 38$ m; $38 \\times 100 = 3800$.", "Find perimeter then multiply by the cost per metre."],
            ),
            q1(
              "m4b-perim-13",
              "standard",
              "Two square mats have perimeters 24 cm and 36 cm. What is the side length of the larger mat?",
              num(9, "cm"),
              "9 cm",
              ["Side = $36 \\div 4 = 9$.", "Divide the perimeter of the larger square by 4."],
            ),
            q1(
              "m4b-perim-14",
              "standard",
              "A ribbon borders a rectangular photo frame 18 cm by 12 cm. How much ribbon is needed?",
              num(60, "cm"),
              "60 cm",
              ["Perimeter $= 2 \\times (18 + 12) = 60$ cm.", "Ribbon goes around the whole frame."],
            ),
            bq({
              key: "m4b-perim-15",
              difficulty: "advanced",
              prompt:
                "An L-shaped hallway has boundary sides of 10 m, 5 m, 3 m, 3 m, 7 m and 8 m. Find its perimeter.",
              answer: num(36, "m"),
              finalAnswer: "36 m",
              steps: [
                [
                  "Add the six side lengths: $10 + 5 + 3 + 3 + 7 + 8$.",
                  "Trace the whole boundary and count each side once.",
                  "M1",
                ],
                [
                  "$10+5=15$, $15+3=18$, $18+3=21$, $21+7=28$, $28+8=36$ m.",
                  "The perimeter is 36 m.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-perim-16",
              difficulty: "advanced",
              prompt:
                "A farmer wants to fence a rectangular shamba 45 m long and 30 m wide. Fencing costs KSh 250 per metre. Find the perimeter and the total cost.",
              answer: text(["150 m; KSh 37500", "150 metres, KSh 37500"]),
              finalAnswer: "Perimeter 150 m; cost KSh 37,500",
              steps: [
                [
                  "Perimeter $= 2 \\times (45 + 30) = 150$ m.",
                  "Add two lengths and two widths.",
                  "M1",
                ],
                [
                  "Cost $= 150 \\times 250 =$ KSh 37,500.",
                  "Multiply the perimeter by the price per metre.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-perim-17",
              difficulty: "advanced",
              prompt:
                "A rectangle has a perimeter of 36 cm and its length is twice its width. Find the length and the width.",
              answer: text(["length 12 cm, width 6 cm", "12 cm and 6 cm"]),
              finalAnswer: "Length 12 cm, width 6 cm",
              steps: [
                [
                  "Length $+$ width $= 36 \\div 2 = 18$ cm.",
                  "Half the perimeter is one length plus one width.",
                  "M1",
                ],
                [
                  "Let width $= w$, length $= 2w$; $2w + w = 18$, so $w = 6$ and length $= 12$.",
                  "Solve for the two unknown sides.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-perim-18",
              difficulty: "advanced",
              prompt:
                "An equilateral triangle has a perimeter of 45 cm. Find the length of each side, and then the perimeter of a square whose side equals that length.",
              answer: text(["15 cm; 60 cm", "each side 15 cm, square perimeter 60 cm"]),
              finalAnswer: "Each side 15 cm; square perimeter 60 cm",
              steps: [
                [
                  "Each side $= 45 \\div 3 = 15$ cm.",
                  "An equilateral triangle has three equal sides.",
                  "M1",
                ],
                [
                  "Square perimeter $= 4 \\times 15 = 60$ cm.",
                  "A square has four equal sides.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "geometry-and-shapes",
      title: "Geometry and Shapes",
      description:
        "Explore reflection symmetry in 2D shapes and identify the properties of 3D shapes.",
      concepts: [
        makeConcept({
          slug: "reflection-symmetry",
          title: "Reflection Symmetry",
          summary:
            "Identify lines of symmetry in 2D shapes and complete figures that are symmetric about a mirror line.",
          principles: [
            {
              kind: "definition",
              title: "Line of symmetry",
              statement:
                "A line of symmetry divides a shape into two halves that are mirror images of each other; folding along it makes the halves match exactly.",
            },
            {
              kind: "property",
              title: "Regular polygons",
              statement:
                "A regular polygon has as many lines of symmetry as it has sides: a square has 4, a regular pentagon 5, a regular hexagon 6.",
            },
          ],
          lesson: {
            objectives: [
              "Identify and count lines of symmetry in shapes",
              "Predict the number of lines of symmetry for regular polygons",
              "Complete a figure symmetric about a given line",
            ],
            explanation: [
              "If you fold a shape along a line of symmetry, the two halves match exactly. A square can be folded along 4 different lines — two through the middle of opposite sides and two through opposite corners.",
              "A rectangle has only 2 lines of symmetry because its length and width differ. A circle has infinitely many because any diameter works. A scalene triangle has none, while an isosceles triangle has exactly 1.",
              "Regular polygons — shapes with all sides and angles equal — have one line of symmetry for each side. To complete a symmetric figure, reflect every point of the given half across the mirror line.",
            ],
            keyFacts: [
              {
                title: "Square",
                statement: "A square has 4 lines of symmetry.",
              },
              {
                title: "Rectangle",
                statement: "A rectangle has 2 lines of symmetry.",
              },
              {
                title: "Circle",
                statement: "A circle has infinitely many lines of symmetry (every diameter).",
              },
            ],
            workedExample: {
              problem: "How many lines of symmetry does a regular hexagon have?",
              steps: [
                "A regular hexagon has 6 equal sides.",
                "A regular polygon has one line of symmetry per side.",
              ],
              answer: "6",
            },
            commonMistakes: [
              "Counting a diagonal of a rectangle as a line of symmetry",
              "Thinking every shape has at least one line of symmetry",
              "Forgetting that a circle has infinitely many lines of symmetry",
            ],
            realLifeLink:
              "Symmetry appears in letters, national flags, butterfly wings, tiles and many traditional Kenyan designs.",
            diagrams: [
              table(
                ["Shape", "Lines of symmetry"],
                [
                  ["Equilateral triangle", "3"],
                  ["Square", "4"],
                  ["Regular pentagon", "5"],
                  ["Regular hexagon", "6"],
                ],
                "Lines of symmetry in regular polygons",
              ),
            ],
          },
          questions: [
            q1(
              "m4b-sym-01",
              "foundation",
              "A line of symmetry is a line that...",
              mcq(
                [
                  "Divides a shape into two matching mirror-image halves",
                  "Joins two opposite corners",
                  "Measures the length of a side",
                  "Goes through the centre only",
                ],
                0,
              ),
              "Divides a shape into two matching mirror-image halves",
              ["Folding along it makes the halves match.", "Recall the definition."],
            ),
            q1(
              "m4b-sym-02",
              "foundation",
              "How many lines of symmetry does a square have?",
              num(4),
              "4",
              ["Two through midpoints of opposite sides, two through opposite corners.", "A square has 4 lines of symmetry."],
            ),
            q1(
              "m4b-sym-03",
              "foundation",
              "How many lines of symmetry does a circle have?",
              mcq(["1", "2", "4", "Infinitely many"], 3),
              "Infinitely many",
              ["Every diameter is a line of symmetry.", "A circle has no end to its diameters."],
            ),
            q1(
              "m4b-sym-04",
              "foundation",
              "How many lines of symmetry does a rectangle have?",
              num(2),
              "2",
              ["One vertical and one horizontal through the middle.", "The diagonals do not work."],
            ),
            q1(
              "m4b-sym-05",
              "foundation",
              "An equilateral triangle has how many lines of symmetry?",
              num(3),
              "3",
              ["One from each vertex to the opposite side.", "Three equal sides, three lines."],
            ),
            q1(
              "m4b-sym-06",
              "foundation",
              "How many lines of symmetry does a scalene triangle have?",
              num(0),
              "0",
              ["All three sides are different, so no fold makes matching halves.", "A scalene triangle has no line of symmetry."],
            ),
            q1(
              "m4b-sym-07",
              "foundation",
              "Which of these shapes has exactly one line of symmetry?",
              mcq(
                ["Isosceles triangle", "Scalene triangle", "Square", "Rectangle"],
                0,
              ),
              "Isosceles triangle",
              ["An isosceles triangle has two equal sides and one mirror line.", "The others have 0, 4 or 2."],
            ),
            q1(
              "m4b-sym-08",
              "standard",
              "How many lines of symmetry does a regular pentagon have?",
              num(5),
              "5",
              ["A regular pentagon has 5 equal sides.", "One line of symmetry per side."],
            ),
            q1(
              "m4b-sym-09",
              "standard",
              "The capital letter A has how many lines of symmetry?",
              num(1),
              "1",
              ["A vertical line down the middle makes both halves match.", "Only the vertical line works."],
            ),
            q1(
              "m4b-sym-10",
              "standard",
              "Which of these capital letters has NO line of symmetry?",
              mcq(["A", "H", "O", "F"], 3),
              "F",
              ["A, H and O all fold into matching halves.", "F cannot be folded to match."],
            ),
            q1(
              "m4b-sym-11",
              "standard",
              "The capital letter B has how many lines of symmetry?",
              num(1),
              "1",
              ["A horizontal line through the middle matches the two loops.", "The vertical line does not work."],
            ),
            q1(
              "m4b-sym-12",
              "standard",
              "A kite shape has how many lines of symmetry?",
              num(1),
              "1",
              ["The line from the top vertex to the bottom vertex matches both halves.", "A kite has exactly one line of symmetry."],
            ),
            q1(
              "m4b-sym-13",
              "standard",
              "A regular hexagon has how many lines of symmetry?",
              num(6),
              "6",
              ["Six equal sides means six lines of symmetry.", "Three through opposite vertices and three through midpoints of opposite sides."],
            ),
            bq({
              key: "m4b-sym-14",
              difficulty: "advanced",
              prompt:
                "Half of a shape is drawn to the left of a vertical mirror line: a triangle with a small circle on its left side. Describe where the circle must appear on the right half.",
              answer: text([
                "as a mirror image at the same height on the right",
                "reflected across the line, same height",
                "on the right half, mirrored",
              ]),
              finalAnswer: "The circle appears mirrored on the right half at the same height",
              steps: [
                [
                  "Reflection across the line keeps the height but swaps left and right.",
                  "Every point has a matching point on the other side.",
                  "M1",
                ],
                [
                  "The circle sits on the right half at the same height as the original.",
                  "It is a mirror image, not a copy in the same position.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-sym-15",
              difficulty: "advanced",
              prompt:
                "A quadrilateral has 4 lines of symmetry and 4 equal sides. Name the shape.",
              answer: text(["square", "a square"]),
              finalAnswer: "A square",
              steps: [
                [
                  "Four equal sides narrows it to a square or a rhombus.",
                  "A rhombus has only 2 lines of symmetry.",
                  "M1",
                ],
                [
                  "Only the square has 4 lines of symmetry.",
                  "Match the properties to the shape.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-sym-16",
              difficulty: "advanced",
              prompt:
                "A regular octagon has how many lines of symmetry? Explain the pattern for regular polygons.",
              answer: text(["8; one line per side", "8 lines, equal to the number of sides"]),
              finalAnswer: "8 lines — a regular polygon has one line of symmetry per side",
              steps: [
                [
                  "An octagon has 8 equal sides.",
                  "Count the sides first.",
                  "M1",
                ],
                [
                  "Regular polygons have one line of symmetry for each side, so 8.",
                  "Apply the pattern.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-sym-17",
              difficulty: "advanced",
              prompt:
                "Only the left half of a butterfly has been drawn, with a vertical line down its middle. Describe how to complete the drawing.",
              answer: text([
                "draw the mirror image of every part on the right side",
                "reflect each point across the line of symmetry",
              ]),
              finalAnswer: "Reflect every drawn part across the mirror line to complete the right half",
              steps: [
                [
                  "The vertical line is the line of symmetry.",
                  "The right half must be the mirror image of the left.",
                  "M1",
                ],
                [
                  "Reflect each point and line across the mirror line, keeping the same distance from it.",
                  "This produces the matching right half.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-sym-18",
              difficulty: "advanced",
              prompt:
                "Which has more lines of symmetry: a regular pentagon or a regular hexagon? State how many each has.",
              answer: text(["hexagon: 6 vs pentagon: 5", "the hexagon has 6, the pentagon 5"]),
              finalAnswer: "The hexagon has more: 6 lines versus 5",
              steps: [
                [
                  "Regular pentagon: 5 lines; regular hexagon: 6 lines.",
                  "Lines of symmetry equal the number of sides.",
                  "M1",
                ],
                [
                  "$6 > 5$, so the hexagon has more.",
                  "Compare the two counts.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "three-dimensional-shapes",
          title: "Three-Dimensional Shapes",
          summary:
            "Identify common 3D shapes — cube, cuboid, cylinder, cone, sphere and pyramid — and count their faces, edges and vertices.",
          principles: [
            {
              kind: "definition",
              title: "3D shape",
              statement:
                "A three-dimensional shape has length, width and height. It has flat or curved faces, edges and sometimes vertices (corners).",
            },
            {
              kind: "property",
              title: "Euler's pattern",
              statement:
                "For many 3D shapes, faces + vertices = edges + 2 (e.g. a cube: 6 + 8 = 12 + 2).",
            },
          ],
          lesson: {
            objectives: [
              "Name common 3D shapes and match them to real objects",
              "Count the faces, edges and vertices of cubes, cuboids, cylinders, cones and pyramids",
              "Describe how shapes roll, slide or stack",
            ],
            explanation: [
              "Three-dimensional shapes are not flat like 2D shapes. A cube has 6 square faces, 12 edges and 8 vertices. A cuboid (box shape) also has 6 faces, 12 edges and 8 vertices but its faces are rectangles.",
              "A cylinder has 2 flat circular faces, 1 curved face, 2 edges and 0 vertices. A cone has 1 flat circular face, 1 curved face, 1 edge and 1 vertex (the apex). A sphere has 1 curved face and no edges or vertices.",
              "A square pyramid has 5 faces (1 square, 4 triangles), 8 edges and 5 vertices. Objects around us — tins, boxes, balls, tents — are models of these shapes.",
            ],
            keyFacts: [
              {
                title: "Cube",
                statement: "6 faces, 12 edges, 8 vertices — all faces square.",
              },
              {
                title: "Cuboid",
                statement: "6 faces, 12 edges, 8 vertices — faces are rectangles.",
              },
              {
                title: "Cylinder",
                statement: "2 flat faces, 1 curved face, 2 edges, 0 vertices.",
              },
            ],
            workedExample: {
              problem: "How many faces, edges and vertices does a cuboid have?",
              steps: [
                "A cuboid is like a box: top, bottom and four sides.",
                "Faces = 6, edges = 12, vertices = 8.",
              ],
              answer: "6 faces, 12 edges, 8 vertices",
            },
            commonMistakes: [
              "Counting the curved surface of a cylinder as two faces instead of one curved face plus two flat faces",
              "Thinking a sphere has edges or vertices",
              "Confusing edges (where faces meet) with vertices (corners)",
            ],
            realLifeLink:
              "3D shapes model real objects: a matchbox is a cuboid, a tin is a cylinder, a football is a sphere and a pyramid roof is a square pyramid.",
            diagrams: [
              table(
                ["Shape", "Faces", "Edges", "Vertices"],
                [
                  ["Cube", "6", "12", "8"],
                  ["Cuboid", "6", "12", "8"],
                  ["Cylinder", "3 (2 flat, 1 curved)", "2", "0"],
                  ["Cone", "2 (1 flat, 1 curved)", "1", "1"],
                  ["Sphere", "1 (curved)", "0", "0"],
                ],
                "Faces, edges and vertices of 3D shapes",
              ),
            ],
          },
          questions: [
            q1(
              "m4b-3d-01",
              "foundation",
              "How many faces does a cube have?",
              num(6),
              "6",
              ["A cube has 6 square faces.", "Top, bottom and four sides."],
            ),
            q1(
              "m4b-3d-02",
              "foundation",
              "A cuboid is shaped like...",
              mcq(
                ["A box", "A ball", "A cone", "A cylinder standing on end"],
                0,
              ),
              "A box",
              ["A cuboid is a rectangular box shape.", "Think of a matchbox."],
            ),
            q1(
              "m4b-3d-03",
              "foundation",
              "Which 3D shape has a circular base and a curved surface?",
              mcq(["Cylinder", "Cube", "Pyramid", "Cuboid"], 0),
              "Cylinder",
              ["A cylinder has two circular ends and a curved side.", "Picture a tin."],
            ),
            q1(
              "m4b-3d-04",
              "foundation",
              "A sphere is shaped like...",
              mcq(["A ball", "A box", "A cone", "A drum"], 0),
              "A ball",
              ["A sphere is perfectly round like a ball.", "It has no flat faces."],
            ),
            q1(
              "m4b-3d-05",
              "foundation",
              "How many faces does a cuboid have?",
              num(6),
              "6",
              ["Top, bottom, front, back, left and right.", "A cuboid has 6 rectangular faces."],
            ),
            q1(
              "m4b-3d-06",
              "foundation",
              "How many flat (plane) faces does a cone have?",
              num(1),
              "1",
              ["Only the circular base is flat; the rest is curved.", "A cone has 1 flat face."],
            ),
            q1(
              "m4b-3d-07",
              "foundation",
              "A dice is shaped like which 3D shape?",
              mcq(["Cube", "Sphere", "Cylinder", "Cone"], 0),
              "Cube",
              ["A dice has 6 square faces.", "It is a cube."],
            ),
            q1(
              "m4b-3d-08",
              "standard",
              "How many edges does a cube have?",
              num(12),
              "12",
              ["4 edges on top, 4 on bottom and 4 vertical.", "A cube has 12 edges."],
            ),
            q1(
              "m4b-3d-09",
              "standard",
              "How many vertices does a cuboid have?",
              num(8),
              "8",
              ["Four corners on top and four on bottom.", "A cuboid has 8 vertices."],
            ),
            q1(
              "m4b-3d-10",
              "standard",
              "Which shape has a pointed top (apex) and a circular base?",
              mcq(["Cone", "Cylinder", "Sphere", "Cuboid"], 0),
              "Cone",
              ["A cone tapers to a point above a circle.", "Picture an ice-cream cone."],
            ),
            q1(
              "m4b-3d-11",
              "standard",
              "Which 3D shape has exactly 5 faces?",
              mcq(
                ["Square pyramid", "Cube", "Sphere", "Cylinder"],
                0,
              ),
              "Square pyramid",
              ["A square pyramid has 1 square base and 4 triangular faces.", "Total 5 faces."],
            ),
            q1(
              "m4b-3d-12",
              "standard",
              "Which everyday object is shaped like a cylinder?",
              mcq(["A tin can", "A football", "A dice", "A pyramid tent"], 0),
              "A tin can",
              ["A tin can has circular ends and a curved side.", "It is a cylinder."],
            ),
            q1(
              "m4b-3d-13",
              "standard",
              "How many faces does a triangular prism have?",
              num(5),
              "5",
              ["2 triangular ends and 3 rectangular sides.", "A triangular prism has 5 faces."],
            ),
            bq({
              key: "m4b-3d-14",
              difficulty: "advanced",
              prompt:
                "State the number of faces, edges and vertices of a cube.",
              answer: text(["6 faces, 12 edges, 8 vertices", "6, 12, 8"]),
              finalAnswer: "6 faces, 12 edges, 8 vertices",
              steps: [
                [
                  "A cube has 6 square faces.",
                  "Count the flat surfaces.",
                  "B1",
                ],
                [
                  "It has 12 edges where faces meet.",
                  "Edges are the lines where two faces meet.",
                  "M1",
                ],
                [
                  "It has 8 vertices (corners).",
                  "Vertices are the corners.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-3d-15",
              difficulty: "advanced",
              prompt:
                "A square pyramid has 5 faces and 5 vertices. How many edges does it have? Show your check.",
              answer: num(8),
              finalAnswer: "8 edges",
              steps: [
                [
                  "Faces + vertices = edges + 2.",
                  "Use the relationship for polyhedra.",
                  "M1",
                ],
                [
                  "$5 + 5 = 10$, so edges $= 10 - 2 = 8$.",
                  "Solve for the edges.",
                  "A1",
                ],
              ],
              notes: [
                "Alternatively count: 4 base edges and 4 slant edges meeting at the apex.",
              ],
            }),
            bq({
              key: "m4b-3d-16",
              difficulty: "advanced",
              prompt:
                "From a cube, a sphere, a cylinder and a cone, which shapes can roll and which can stack steadily?",
              answer: text(["sphere and cylinder roll; cube stacks", "roll: sphere, cylinder; stack: cube"]),
              finalAnswer: "The sphere and cylinder roll; the cube stacks steadily",
              steps: [
                [
                  "Shapes with curved surfaces — the sphere and the cylinder — can roll.",
                  "Rolling needs a curved surface.",
                  "M1",
                ],
                [
                  "The cube has only flat faces and stacks steadily; a cone can sit on its base but tips easily.",
                  "Flat faces support stacking.",
                  "A1",
                ],
              ],
              notes: [
                "Accept 'sphere and cylinder roll; cube stacks'. A cone resting on its circular base can be classed as stackable but tips easily.",
              ],
            }),
            bq({
              key: "m4b-3d-17",
              difficulty: "advanced",
              prompt:
                "Explain why a cone has exactly one vertex.",
              answer: text([
                "all slant edges meet at one point, the apex",
                "the curved surface narrows to a single point",
              ]),
              finalAnswer: "All its edges meet at a single point — the apex",
              steps: [
                [
                  "The cone's sloping surface narrows to one point called the apex.",
                  "Identify where edges meet.",
                  "M1",
                ],
                [
                  "A vertex is a corner where edges meet; only the apex qualifies.",
                  "The circular base has no corners.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m4b-3d-18",
              difficulty: "advanced",
              prompt:
                "Match these objects to 3D shapes: a soccer ball, a dice, a pencil (square cross-section), a party hat.",
              answer: text([
                "sphere, cube, cuboid, cone",
                "ball=sphere, dice=cube, pencil=cuboid, hat=cone",
              ]),
              finalAnswer: "Soccer ball — sphere; dice — cube; pencil — cuboid; party hat — cone",
              steps: [
                [
                  "Soccer ball is round: sphere. Dice has 6 square faces: cube.",
                  "Match each object to its shape.",
                  "M1",
                ],
                [
                  "A pencil is a long box shape: cuboid. A party hat tapers to a point: cone.",
                  "Complete the matching.",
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
