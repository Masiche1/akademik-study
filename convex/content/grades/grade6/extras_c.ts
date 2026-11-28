import type { GradeExtras, QuestionSeed } from "../../types.ts";

type Principle = QuestionSeed["markscheme"]["principles"][number];
type Step = QuestionSeed["markscheme"]["steps"][number];

const pr = (
  kind: Principle["kind"],
  title: string,
  statement: string,
): Principle => ({ kind, title, statement });
const st = (working: string, reasoning: string, marks: string): Step => ({
  working,
  reasoning,
  marks,
});

const q = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes?: string[],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: {
    principles,
    steps,
    finalAnswer,
    ...(examinerNotes ? { examinerNotes } : {}),
  },
});

const perimeterP = pr(
  "definition",
  "Perimeter",
  "Perimeter is the total distance around the outside edge of a shape.",
);
const compoundP = pr(
  "principle",
  "Compound shape boundary",
  "Only the outside edges count; edges where parts are joined are inside the shape and are left out. For a shape with right-angle steps, the perimeter equals that of its enclosing rectangle.",
);

const capacityP = pr(
  "convention",
  "Capacity units",
  "1 L = 1,000 mL, so multiply by 1,000 to change litres to millilitres and divide by 1,000 to go back.",
);
const massP = pr(
  "convention",
  "Mass units",
  "1 tonne = 1,000 kg, so multiply by 1,000 to change tonnes to kilograms and divide by 1,000 to go back.",
);
const clockP = pr(
  "convention",
  "24-hour clock",
  "The 24-hour clock counts hours from 00 to 23. Add 12 to afternoon and evening hours; times past 24:00 start a new day.",
);
const profitP = pr(
  "definition",
  "Profit and loss",
  "Profit = selling price − cost price when selling price is bigger. Loss = cost price − selling price when selling price is smaller.",
);
const volCapP = pr(
  "convention",
  "Volume and capacity",
  "1,000 cm³ = 1 L, and volume of a cuboid = length × width × height.",
);
const linesP = pr(
  "definition",
  "Parallel and perpendicular",
  "Parallel lines stay the same distance apart and never meet. Perpendicular lines meet at a right angle ($90^\\circ$).",
);
const straightP = pr(
  "law",
  "Angles on a straight line",
  "Angles on a straight line add up to $180^\\circ$.",
);
const pointP = pr(
  "law",
  "Angles at a point",
  "Angles around a point add up to $360^\\circ$.",
);
const circleP = pr(
  "property",
  "Circle parts",
  "The diameter passes through the centre and joins two points on the circle. Diameter = 2 × radius.",
);
const pictoP = pr(
  "convention",
  "Pictograph key",
  "Number of symbols = number of items ÷ number each symbol stands for. A half symbol shows half of that number.",
);

export const extras: GradeExtras = {
  measurement: {
    concepts: {
      length: [
        {
          slug: "perimeter-of-compound-shapes",
          title: "Perimeter of compound shapes",
          summary:
            "Find the distance around shapes made by joining or cutting rectangles, such as L-shaped plots.",
          lesson: {
            objectives: [
              "Explain that perimeter is the distance around the outside of a shape",
              "Find missing side lengths of a compound shape",
              "Solve fencing problems using perimeter",
            ],
            explanation: [
              "A compound shape is made by joining simple shapes, like two rectangles forming an L. Its perimeter is the total length of the outside boundary only.",
              "When two parts are joined, the edge where they meet is inside the shape, so it is not counted. Missing sides are found by adding or subtracting known sides that lie in the same direction, because opposite horizontal sides must together cover the same distance.",
              "For a shape with only right-angle corners, the steps in the boundary add up to the same length as the sides of the enclosing rectangle. So the perimeter equals the perimeter of that rectangle, which gives a quick check.",
            ],
            keyFacts: [
              {
                title: "Outside edges only",
                statement: "Do not count edges where parts are joined.",
              },
              {
                title: "Rectangle perimeter",
                statement: "Perimeter = 2 × (length + width).",
              },
              {
                title: "Step shortcut",
                statement:
                  "A right-angle L shape has the same perimeter as its enclosing rectangle.",
              },
            ],
            workedExample: {
              problem:
                "An L-shaped shamba fits inside a 20 m by 12 m rectangle, with a 8 m by 5 m corner removed. Find its perimeter.",
              steps: [
                "The steps in the boundary make up the same lengths as the removed corner's sides.",
                "So the perimeter equals the enclosing rectangle's perimeter.",
                "2 × (20 + 12) = 2 × 32 = 64 m.",
              ],
              answer: "64 m",
            },
            commonMistakes: [
              "Adding only the sides given and forgetting missing sides",
              "Counting the joined edge inside the shape",
              "Calculating area instead of perimeter",
            ],
            realLifeLink:
              "A farmer fencing an L-shaped shamba needs the perimeter to know how much wire to buy.",
          },
          questions: [
            q(
              "g6xc-perimeter-1",
              "foundation",
              1,
              "A shamba is a rectangle 20 m long and 15 m wide. What is its perimeter?",
              { type: "numeric", value: 70, unit: "m" },
              [perimeterP],
              [
                st(
                  "2 × (20 + 15) = 70 m",
                  "Perimeter of a rectangle adds all four sides, which is twice length plus width.",
                  "B1",
                ),
              ],
              "70 m",
            ),
            q(
              "g6xc-perimeter-2",
              "standard",
              2,
              "An L-shaped plot fits inside a rectangle 12 m long and 8 m wide. A corner 4 m by 3 m is cut out. What is the perimeter of the plot?",
              {
                type: "mcq",
                options: ["27 m", "33 m", "40 m", "96 m"],
                correctIndex: 2,
              },
              [perimeterP, compoundP],
              [
                st(
                  "The cut-out steps equal 4 m + 3 m, the same as the sides they replace",
                  "Right-angle steps cover the same distance as the enclosing rectangle's sides.",
                  "M1",
                ),
                st(
                  "2 × (12 + 8) = 40 m",
                  "The perimeter is that of the enclosing rectangle.",
                  "A1",
                ),
              ],
              "40 m",
              [
                "27 m comes from adding only the given numbers; 96 m is the area of the big rectangle.",
              ],
            ),
            q(
              "g6xc-perimeter-3",
              "standard",
              2,
              "A square of side 6 cm and a square of side 4 cm are joined side by side with their bottom edges on the same line. What is the perimeter of the whole shape?",
              { type: "numeric", value: 32, unit: "cm" },
              [perimeterP, compoundP],
              [
                st(
                  "Bottom 6 + 4 = 10 cm; left 6 cm; right 4 cm",
                  "These are outside edges along the base and the two ends.",
                  "M1",
                ),
                st(
                  "Top = 6 + 4 + 2 = 12 cm; total 10 + 6 + 4 + 12 = 32 cm",
                  "The top has a 2 cm step down (6 − 4); the joined edge is not counted.",
                  "A1",
                ),
              ],
              "32 cm",
            ),
            q(
              "g6xc-perimeter-4",
              "advanced",
              3,
              "An L-shaped plot fits inside a rectangle 25 m long and 18 m wide, with a 10 m by 8 m corner removed. Fencing costs KSh 150 per metre. Find the cost of fencing the whole boundary.",
              { type: "numeric", value: 12900, unit: "KSh" },
              [perimeterP, compoundP],
              [
                st(
                  "Perimeter = 2 × (25 + 18) = 86 m",
                  "A right-angle L shape has the same perimeter as its enclosing rectangle.",
                  "M1",
                ),
                st(
                  "Cost = 86 × 150",
                  "Each metre of boundary costs KSh 150.",
                  "M1",
                ),
                st("= KSh 12,900", "Multiply to get the total cost.", "A1"),
              ],
              "KSh 12,900",
            ),
          ],
        },
      ],
      capacity: [
        {
          slug: "capacity-conversion-word-problems",
          title: "Capacity conversion word problems",
          summary:
            "Convert between litres and millilitres to add, subtract and share liquids in real situations.",
          lesson: {
            objectives: [
              "Convert between litres and millilitres",
              "Add and subtract capacities in the same unit",
              "Solve word problems about sharing and using liquids",
            ],
            explanation: [
              "Capacity is how much liquid a container holds. Litres (L) measure large amounts and millilitres (mL) small ones. Because 1 L = 1,000 mL, converting is multiplying or dividing by 1,000.",
              "Before adding, subtracting or dividing, put every amount in the same unit. Adding 2 L to 500 mL directly gives a meaningless number because the units differ.",
              "To find how many small containers a large one can fill, change both to millilitres and divide. Always check that the answer is sensible and write the unit.",
            ],
            keyFacts: [
              { title: "Litre", statement: "1 L = 1,000 mL." },
              {
                title: "Same unit first",
                statement: "Convert before you add, subtract or divide.",
              },
              {
                title: "Filling containers",
                statement:
                  "Number of containers = total capacity ÷ capacity of one.",
              },
            ],
            workedExample: {
              problem:
                "A 3 L jerrican of milk is poured into cups of 200 mL. How many cups are filled?",
              steps: ["3 L = 3 × 1,000 = 3,000 mL.", "3,000 ÷ 200 = 15."],
              answer: "15 cups",
            },
            commonMistakes: [
              "Dividing 3 by 200 without converting units",
              "Multiplying by 100 instead of 1,000",
              "Forgetting to give the unit in the answer",
            ],
            realLifeLink:
              "Shopkeepers pour bulk cooking oil or milk into small bottles and must know how many they can fill.",
          },
          questions: [
            q(
              "g6xc-capacity-1",
              "foundation",
              1,
              "Change 3 L 250 mL to millilitres.",
              { type: "numeric", value: 3250, unit: "mL" },
              [capacityP],
              [
                st(
                  "3 × 1,000 + 250 = 3,250 mL",
                  "Convert the litres to mL, then add the extra mL.",
                  "B1",
                ),
              ],
              "3,250 mL",
            ),
            q(
              "g6xc-capacity-2",
              "standard",
              2,
              "Wanjiru pours a 5 L container of milk into cups that each hold 250 mL. How many cups does she fill?",
              {
                type: "mcq",
                options: ["2", "20", "200", "25"],
                correctIndex: 1,
              },
              [capacityP],
              [
                st(
                  "5 L = 5,000 mL",
                  "Both capacities must be in the same unit.",
                  "M1",
                ),
                st(
                  "5,000 ÷ 250 = 20",
                  "Dividing total by one cup gives the number of cups.",
                  "A1",
                ),
              ],
              "20 cups",
            ),
            q(
              "g6xc-capacity-3",
              "standard",
              2,
              "Mama Achieng buys 2 L of cooking oil and uses 750 mL. How many millilitres of oil are left?",
              { type: "numeric", value: 1250, unit: "mL" },
              [capacityP],
              [
                st(
                  "2 L = 2,000 mL",
                  "Use the same unit before subtracting.",
                  "M1",
                ),
                st("2,000 − 750 = 1,250 mL", "Subtract the amount used.", "A1"),
              ],
              "1,250 mL",
            ),
            q(
              "g6xc-capacity-4",
              "advanced",
              3,
              "A tank holds 120 L of water. In the morning 35 L 500 mL is used and in the afternoon 48,250 mL is used. How many litres remain?",
              { type: "numeric", value: 36.25, unit: "L" },
              [capacityP],
              [
                st(
                  "48,250 mL = 48.25 L",
                  "Convert to litres so all amounts share a unit.",
                  "M1",
                ),
                st(
                  "35.5 + 48.25 = 83.75 L used",
                  "Add the two amounts used.",
                  "M1",
                ),
                st(
                  "120 − 83.75 = 36.25 L",
                  "Subtract the total used from the full tank.",
                  "A1",
                ),
              ],
              "36.25 L",
            ),
          ],
        },
      ],
      mass: [
        {
          slug: "tonnes-and-kilograms",
          title: "Tonnes and kilograms",
          summary:
            "Use the tonne for heavy loads and convert between tonnes and kilograms.",
          lesson: {
            objectives: [
              "State that 1 tonne = 1,000 kg",
              "Convert between tonnes and kilograms",
              "Solve problems about lorry loads",
            ],
            explanation: [
              "Very heavy things such as lorries, sacks of maize in bulk or cement are measured in tonnes (t). One tonne is 1,000 kilograms, so conversions use 1,000.",
              "To change tonnes to kilograms, multiply by 1,000 because each tonne contains 1,000 kg. To change kilograms to tonnes, divide by 1,000.",
              "In load problems, work in kilograms, add or multiply to find the total mass, then compare with the limit. Convert back to tonnes only if the question asks.",
            ],
            keyFacts: [
              { title: "Tonne", statement: "1 t = 1,000 kg." },
              { title: "Kg to tonnes", statement: "Divide by 1,000." },
              {
                title: "Total load",
                statement: "Total mass = number of items × mass of each.",
              },
            ],
            workedExample: {
              problem:
                "A lorry carries 30 bags of sugar of 50 kg each. What is the load in tonnes?",
              steps: ["30 × 50 = 1,500 kg.", "1,500 ÷ 1,000 = 1.5 t."],
              answer: "1.5 tonnes",
            },
            commonMistakes: [
              "Multiplying by 100 instead of 1,000",
              "Dividing when the question needs multiplying",
              "Mixing tonnes and kilograms in one calculation",
            ],
            realLifeLink:
              "Lorry drivers carrying maize or cement must keep the load under the legal limit in tonnes.",
          },
          questions: [
            q(
              "g6xc-mass-1",
              "foundation",
              1,
              "Change 3 tonnes to kilograms.",
              { type: "numeric", value: 3000, unit: "kg" },
              [massP],
              [st("3 × 1,000 = 3,000 kg", "Each tonne is 1,000 kg.", "B1")],
              "3,000 kg",
            ),
            q(
              "g6xc-mass-2",
              "standard",
              2,
              "A pile of cement weighs 4,500 kg. What is this in tonnes?",
              {
                type: "mcq",
                options: ["45 t", "0.45 t", "4.5 t", "450 t"],
                correctIndex: 2,
              },
              [massP],
              [
                st(
                  "4,500 ÷ 1,000",
                  "Kilograms change to tonnes by dividing by 1,000.",
                  "M1",
                ),
                st("= 4.5 t", "Complete the division.", "A1"),
              ],
              "4.5 t",
            ),
            q(
              "g6xc-mass-3",
              "standard",
              2,
              "A lorry carries 25 sacks of maize, each of mass 90 kg. Find the total mass in tonnes.",
              { type: "numeric", value: 2.25, unit: "t" },
              [massP],
              [
                st(
                  "25 × 90 = 2,250 kg",
                  "Total mass is number of sacks times mass of each.",
                  "M1",
                ),
                st(
                  "2,250 ÷ 1,000 = 2.25 t",
                  "Convert kilograms to tonnes.",
                  "A1",
                ),
              ],
              "2.25 t",
            ),
            q(
              "g6xc-mass-4",
              "advanced",
              3,
              "A lorry may carry at most 7 tonnes. It carries 48 bags of cement of 50 kg each and 3 tonnes 200 kg of bricks. How many more kilograms can it safely carry?",
              { type: "numeric", value: 1400, unit: "kg" },
              [massP],
              [
                st(
                  "48 × 50 = 2,400 kg; bricks 3,200 kg; total 5,600 kg",
                  "Put all loads in kilograms and add.",
                  "M1",
                ),
                st(
                  "7 t = 7,000 kg",
                  "The limit must be in the same unit.",
                  "M1",
                ),
                st(
                  "7,000 − 5,600 = 1,400 kg",
                  "Subtract the load from the limit.",
                  "A1",
                ),
              ],
              "1,400 kg",
            ),
          ],
        },
      ],
      time: [
        {
          slug: "twenty-four-hour-clock-and-travel-timetables",
          title: "24-hour clock and travel timetables",
          summary:
            "Write times in 24-hour form and find journey durations and arrival times from timetables.",
          lesson: {
            objectives: [
              "Convert between 12-hour and 24-hour time",
              "Find the duration of a journey from a timetable",
              "Calculate arrival times that pass midnight",
            ],
            explanation: [
              "The 24-hour clock writes time with four digits, from 00:00 to 23:59, with no a.m. or p.m. For afternoon and evening times, add 12 to the hour, so 3:45 p.m. is 15:45.",
              "To find how long a journey takes, count up from the departure time to the next full hour, then add whole hours, then the remaining minutes. This avoids mistakes because there are 60 minutes, not 100, in an hour.",
              "To find an arrival time, add the hours and minutes to the departure time. If the minutes pass 60, carry one hour; if the hours pass 24, subtract 24 and the arrival is the next day.",
            ],
            keyFacts: [
              {
                title: "p.m. times",
                statement: "Add 12 to the hour, except 12 noon.",
              },
              { title: "Minutes", statement: "60 minutes make 1 hour." },
              {
                title: "Past midnight",
                statement: "If the total is above 24:00, subtract 24 hours.",
              },
            ],
            workedExample: {
              problem:
                "A matatu leaves Nairobi at 14:35 and arrives in Nyeri at 17:10. How long is the journey?",
              steps: [
                "14:35 to 15:00 is 25 minutes.",
                "15:00 to 17:00 is 2 hours.",
                "17:00 to 17:10 is 10 minutes.",
                "25 + 10 = 35 minutes, plus 2 hours.",
              ],
              answer: "2 hours 35 minutes",
            },
            commonMistakes: [
              "Subtracting minutes as if there were 100 in an hour",
              "Forgetting to add 12 for p.m. times",
              "Not moving to the next day after 24:00",
            ],
            realLifeLink:
              "Bus and train timetables in Kenya use the 24-hour clock to show departures and arrivals clearly.",
          },
          questions: [
            q(
              "g6xc-clock-1",
              "foundation",
              1,
              "Write 3:45 p.m. in the 24-hour clock.",
              { type: "text", accepted: ["15:45", "1545", "15 45", "15.45"] },
              [clockP],
              [
                st(
                  "3 + 12 = 15, so 15:45",
                  "Afternoon hours get 12 added in 24-hour time.",
                  "B1",
                ),
              ],
              "15:45",
            ),
            q(
              "g6xc-clock-2",
              "standard",
              2,
              "A matatu leaves Nairobi at 18:40 and arrives in Nakuru at 21:05. How long is the journey?",
              {
                type: "mcq",
                options: [
                  "2 h 35 min",
                  "2 h 25 min",
                  "3 h 25 min",
                  "2 h 65 min",
                ],
                correctIndex: 1,
              },
              [clockP],
              [
                st(
                  "18:40 to 19:00 = 20 min; 19:00 to 21:00 = 2 h",
                  "Counting up to the next hour avoids base-100 errors.",
                  "M1",
                ),
                st(
                  "20 min + 5 min = 25 min, so 2 h 25 min",
                  "Add the remaining minutes after 21:00.",
                  "A1",
                ),
              ],
              "2 hours 25 minutes",
            ),
            q(
              "g6xc-clock-3",
              "standard",
              2,
              "A bus leaves Mombasa at 22:30. The journey takes 7 hours 45 minutes. At what time does it arrive? Write your answer in the 24-hour clock.",
              {
                type: "text",
                accepted: [
                  "06:15",
                  "0615",
                  "6:15",
                  "06 15",
                  "06.15",
                  "6:15 am",
                  "6:15 a.m.",
                ],
              },
              [clockP],
              [
                st(
                  "22:30 + 7 h 45 min = 29:75 = 30:15",
                  "Add hours and minutes; 75 minutes carries 1 hour.",
                  "M1",
                ),
                st(
                  "30:15 − 24:00 = 06:15 the next day",
                  "Times past 24:00 start a new day.",
                  "A1",
                ),
              ],
              "06:15 (next day)",
            ),
            q(
              "g6xc-clock-4",
              "advanced",
              3,
              "A train leaves Nairobi at 08:50 and reaches Kisumu at 17:20 the same day. It stops at stations for a total of 35 minutes. For how many minutes is the train actually moving?",
              { type: "numeric", value: 475, unit: "minutes" },
              [clockP],
              [
                st(
                  "08:50 to 17:20 = 8 h 30 min = 510 min",
                  "Find the whole journey time first.",
                  "M1",
                ),
                st("510 − 35", "Remove the time spent stopped.", "M1"),
                st("= 475 minutes", "This is the moving time.", "A1"),
              ],
              "475 minutes (7 h 55 min)",
            ),
          ],
        },
      ],
      money: [
        {
          slug: "profit-loss-and-bills",
          title: "Profit, loss and bills",
          summary:
            "Compare cost and selling price to find profit or loss, and calculate simple bills.",
          lesson: {
            objectives: [
              "Calculate profit and loss from cost and selling price",
              "Work out total income from selling goods in parts",
              "Calculate bills with unit charges and fixed charges",
            ],
            explanation: [
              "The cost price is what a trader pays for goods and the selling price is what the customer pays. If selling is higher there is a profit; if lower there is a loss. The difference between the two is the amount of profit or loss.",
              "When goods are sold at different prices, find the total cost first, then the total money received, and compare. Money received is the sum of each group multiplied by its price.",
              "A bill adds charges: units used times the price of one unit, plus any fixed charge. Calculate each part separately, then add, so no charge is missed.",
            ],
            keyFacts: [
              { title: "Profit", statement: "Selling price − cost price." },
              { title: "Loss", statement: "Cost price − selling price." },
              {
                title: "Bill",
                statement: "Units × price per unit + fixed charge.",
              },
            ],
            workedExample: {
              problem:
                "Otieno buys a box of 10 books for KSh 800 and sells each at KSh 95. Find his profit.",
              steps: [
                "Money received = 10 × 95 = KSh 950.",
                "Profit = 950 − 800 = KSh 150.",
              ],
              answer: "KSh 150 profit",
            },
            commonMistakes: [
              "Subtracting the smaller from the larger without saying profit or loss",
              "Forgetting the fixed charge on a bill",
              "Comparing the price of one item with the total cost",
            ],
            realLifeLink:
              "Market traders and shopkeepers use profit and loss to decide what to sell, and families check electricity and water bills.",
          },
          questions: [
            q(
              "g6xc-money-1",
              "foundation",
              1,
              "A trader buys a shirt for KSh 400 and sells it for KSh 550. How much profit does she make?",
              { type: "numeric", value: 150, unit: "KSh" },
              [profitP],
              [
                st(
                  "550 − 400 = 150",
                  "Selling price is higher, so the difference is profit.",
                  "B1",
                ),
              ],
              "KSh 150 profit",
            ),
            q(
              "g6xc-money-2",
              "standard",
              2,
              "Hassan buys a bag of maize for KSh 3,200 and sells it for KSh 2,900. What is the result?",
              {
                type: "mcq",
                options: [
                  "Profit of KSh 300",
                  "Loss of KSh 300",
                  "Loss of KSh 6,100",
                  "Profit of KSh 6,100",
                ],
                correctIndex: 1,
              },
              [profitP],
              [
                st(
                  "Selling price 2,900 is less than cost price 3,200",
                  "Selling for less than cost is a loss.",
                  "M1",
                ),
                st(
                  "3,200 − 2,900 = 300",
                  "Loss is cost price minus selling price.",
                  "A1",
                ),
              ],
              "Loss of KSh 300",
            ),
            q(
              "g6xc-money-3",
              "standard",
              2,
              "An electricity bill charges KSh 25 for each unit and a fixed charge of KSh 150. Find the bill for 80 units.",
              { type: "numeric", value: 2150, unit: "KSh" },
              [
                pr(
                  "formula",
                  "Bill",
                  "Bill = units × price per unit + fixed charge.",
                ),
              ],
              [
                st("80 × 25 = 2,000", "Cost of the units used.", "M1"),
                st("2,000 + 150 = 2,150", "Add the fixed charge.", "A1"),
              ],
              "KSh 2,150",
            ),
            q(
              "g6xc-money-4",
              "advanced",
              3,
              "Mwangi buys 24 pens at KSh 15 each. He sells 20 pens at KSh 25 each and the other 4 pens at KSh 10 each. Find his profit.",
              { type: "numeric", value: 180, unit: "KSh" },
              [profitP],
              [
                st(
                  "Cost = 24 × 15 = 360",
                  "Total cost price of all pens.",
                  "M1",
                ),
                st(
                  "Received = 20 × 25 + 4 × 10 = 500 + 40 = 540",
                  "Add the money from each group sold.",
                  "M1",
                ),
                st(
                  "540 − 360 = 180",
                  "Received is more than cost, so profit.",
                  "A1",
                ),
              ],
              "KSh 180 profit",
            ),
          ],
        },
      ],
      volume: [
        {
          slug: "volume-from-capacity",
          title: "Volume from capacity",
          summary:
            "Link litres to cubic centimetres to find volumes, missing heights and the number of containers needed.",
          lesson: {
            objectives: [
              "Convert litres to cubic centimetres",
              "Find a missing dimension of a cuboid from its capacity",
              "Solve tank-filling problems",
            ],
            explanation: [
              "A container of 1 litre has a volume of 1,000 cm³. So to change litres to cm³ multiply by 1,000, and to change cm³ to litres divide by 1,000.",
              "The volume of a cuboid is length × width × height. If the volume and two dimensions are known, divide the volume by the area of the base (length × width) to find the missing height, because volume = base area × height.",
              "For filling problems, find the tank's volume, change it to litres, and divide by the capacity of the container used. Keep every length in centimetres first.",
            ],
            keyFacts: [
              { title: "Litre and cm³", statement: "1 L = 1,000 cm³." },
              {
                title: "Missing height",
                statement: "Height = volume ÷ (length × width).",
              },
              {
                title: "Same units",
                statement:
                  "Use centimetres for all lengths before multiplying.",
              },
            ],
            workedExample: {
              problem:
                "A tank with a base 40 cm by 25 cm holds 30 L. Find its height.",
              steps: [
                "30 L = 30,000 cm³.",
                "Base area = 40 × 25 = 1,000 cm².",
                "Height = 30,000 ÷ 1,000 = 30 cm.",
              ],
              answer: "30 cm",
            },
            commonMistakes: [
              "Using 100 instead of 1,000 to convert litres",
              "Dividing by only one side instead of the base area",
              "Mixing metres and centimetres",
            ],
            realLifeLink:
              "Builders and plumbers size water tanks from the litres a family needs.",
          },
          questions: [
            q(
              "g6xc-volcap-1",
              "foundation",
              1,
              "Change 5 L to cm³.",
              { type: "numeric", value: 5000, unit: "cm³" },
              [volCapP],
              [
                st(
                  "5 × 1,000 = 5,000 cm³",
                  "Each litre has a volume of 1,000 cm³.",
                  "B1",
                ),
              ],
              "5,000 cm³",
            ),
            q(
              "g6xc-volcap-2",
              "standard",
              2,
              "A container holds 2.5 L of water. What is the volume of the water in cm³?",
              {
                type: "mcq",
                options: ["25 cm³", "250 cm³", "2,500 cm³", "25,000 cm³"],
                correctIndex: 2,
              },
              [volCapP],
              [
                st(
                  "2.5 × 1,000",
                  "Litres change to cm³ by multiplying by 1,000.",
                  "M1",
                ),
                st("= 2,500 cm³", "Complete the multiplication.", "A1"),
              ],
              "2,500 cm³",
            ),
            q(
              "g6xc-volcap-3",
              "standard",
              2,
              "A cuboid tank has a base 50 cm by 40 cm and holds 60 L when full. Find its height.",
              { type: "numeric", value: 30, unit: "cm" },
              [volCapP],
              [
                st(
                  "60 L = 60,000 cm³; base area 50 × 40 = 2,000 cm²",
                  "Express the volume in cm³ and find the base area.",
                  "M1",
                ),
                st(
                  "60,000 ÷ 2,000 = 30 cm",
                  "Height equals volume divided by base area.",
                  "A1",
                ),
              ],
              "30 cm",
            ),
            q(
              "g6xc-volcap-4",
              "advanced",
              3,
              "A tank is 100 cm long, 60 cm wide and 50 cm high. Water is poured from empty using 20 L jerricans. How many full jerricans are needed to fill the tank?",
              { type: "numeric", value: 15, unit: "jerricans" },
              [volCapP],
              [
                st(
                  "100 × 60 × 50 = 300,000 cm³ = 300 L",
                  "Find the volume, then convert to litres.",
                  "M1",
                ),
                st("300 ÷ 20", "Divide total capacity by one jerrican.", "M1"),
                st("= 15", "This is the number of jerricans.", "A1"),
              ],
              "15 jerricans",
            ),
          ],
        },
      ],
    },
  },
  geometry: {
    concepts: {
      lines: [
        {
          slug: "parallel-and-perpendicular-lines",
          title: "Parallel and perpendicular lines",
          summary:
            "Identify parallel and perpendicular lines in shapes and in the environment.",
          lesson: {
            objectives: [
              "Define parallel and perpendicular lines",
              "Find them in common shapes",
              "Recognise them in the environment",
            ],
            explanation: [
              "Parallel lines always stay the same distance apart, so they never meet even if extended. Perpendicular lines cross or meet at a right angle of $90^\\circ$.",
              "In a rectangle, opposite sides are parallel and each pair of neighbouring sides is perpendicular. A rhombus that is not a square has two pairs of parallel sides but no right angles. A trapezium has at least one pair of parallel sides.",
              "In the environment, the two rails of a railway are parallel and the sleepers across them are perpendicular. Spotting these helps you describe shapes and design neat layouts.",
            ],
            keyFacts: [
              {
                title: "Parallel",
                statement: "Same distance apart; never meet.",
              },
              { title: "Perpendicular", statement: "Meet at $90^\\circ$." },
              {
                title: "Rectangle",
                statement: "Two pairs of parallel sides and four right angles.",
              },
            ],
            workedExample: {
              problem:
                "How many pairs of parallel sides does a parallelogram have?",
              steps: [
                "A parallelogram has two pairs of opposite sides.",
                "Each opposite pair is parallel.",
              ],
              answer: "2 pairs",
            },
            commonMistakes: [
              "Thinking parallel lines must be horizontal",
              "Calling any crossing lines perpendicular",
              "Thinking all parallelograms have right angles",
            ],
            realLifeLink:
              "Railway tracks, window frames and road markings use parallel and perpendicular lines.",
          },
          questions: [
            q(
              "g6xc-lines-1",
              "foundation",
              1,
              "Which pair of lines never meet however far they are extended?",
              {
                type: "mcq",
                options: [
                  "Perpendicular lines",
                  "Intersecting lines",
                  "Parallel lines",
                  "Curved lines",
                ],
                correctIndex: 2,
              },
              [linesP],
              [
                st(
                  "Lines that stay the same distance apart",
                  "This is the definition of parallel lines.",
                  "B1",
                ),
              ],
              "Parallel lines",
            ),
            q(
              "g6xc-lines-2",
              "standard",
              2,
              "How many pairs of neighbouring sides of a rectangle are perpendicular to each other?",
              { type: "numeric", value: 4 },
              [linesP],
              [
                st(
                  "A rectangle has 4 corners, each a right angle",
                  "Perpendicular sides meet at $90^\\circ$.",
                  "M1",
                ),
                st(
                  "So 4 pairs",
                  "Each corner gives one pair of perpendicular sides.",
                  "A1",
                ),
              ],
              "4",
            ),
            q(
              "g6xc-lines-3",
              "standard",
              2,
              "The two rails of a railway are parallel. The wooden sleepers cross the rails at right angles. What word describes the sleepers in relation to the rails?",
              {
                type: "text",
                accepted: [
                  "perpendicular",
                  "perpendicular to the rails",
                  "they are perpendicular",
                ],
              },
              [linesP],
              [
                st(
                  "Sleepers meet rails at $90^\\circ$",
                  "A right angle between lines means they are perpendicular.",
                  "M1",
                ),
                st("Perpendicular", "State the correct term.", "A1"),
              ],
              "Perpendicular",
            ),
            q(
              "g6xc-lines-4",
              "advanced",
              3,
              "Which statement is true of a rhombus that is not a square?",
              {
                type: "mcq",
                options: [
                  "Only one pair of sides is parallel",
                  "All neighbouring sides are perpendicular",
                  "No sides are parallel",
                  "Opposite sides are parallel but neighbouring sides are not perpendicular",
                ],
                correctIndex: 3,
              },
              [linesP],
              [
                st(
                  "A rhombus has two pairs of parallel opposite sides",
                  "A rhombus is a parallelogram.",
                  "M1",
                ),
                st(
                  "If it is not a square, its angles are not $90^\\circ$",
                  "So neighbouring sides are not perpendicular.",
                  "M1",
                ),
                st(
                  "Choose the matching statement",
                  "Combine both facts.",
                  "A1",
                ),
              ],
              "Opposite sides are parallel but neighbouring sides are not perpendicular",
            ),
          ],
        },
      ],
      angles: [
        {
          slug: "angles-on-a-straight-line-and-at-a-point",
          title: "Angles on a straight line and at a point",
          summary:
            "Use the facts that angles on a straight line total $180^\\circ$ and angles at a point total $360^\\circ$ to find unknown angles.",
          lesson: {
            objectives: [
              "State the total of angles on a straight line and at a point",
              "Find missing angles using these totals",
              "Form and solve simple angle equations",
            ],
            explanation: [
              "A straight line is half a full turn, which is $180^\\circ$. So angles that sit next to each other along a straight line add up to $180^\\circ$.",
              "Angles meeting around one point make a full turn of $360^\\circ$. To find a missing angle, add the known angles and subtract from the total.",
              "When angles are given as multiples, such as x, 2x and 3x, add them to make one expression equal to the total, then divide to find x.",
            ],
            keyFacts: [
              {
                title: "Straight line",
                statement: "Angles add up to $180^\\circ$.",
              },
              {
                title: "At a point",
                statement: "Angles add up to $360^\\circ$.",
              },
              {
                title: "Missing angle",
                statement: "Total minus the sum of known angles.",
              },
            ],
            workedExample: {
              problem:
                "Two angles on a straight line are $65^\\circ$ and x. Find x.",
              steps: [
                "Angles on a straight line total $180^\\circ$.",
                "x = 180 − 65 = 115.",
              ],
              answer: "$115^\\circ$",
            },
            commonMistakes: [
              "Using 360 for a straight line",
              "Using 180 for angles at a point",
              "Forgetting to add all known angles first",
            ],
            realLifeLink:
              "Carpenters and tailors use these totals to cut matching angles for frames and fabric.",
          },
          questions: [
            q(
              "g6xc-angles-1",
              "foundation",
              1,
              "Two angles lie next to each other on a straight line. One is $70^\\circ$. Find the other.",
              { type: "numeric", value: 110, unit: "°" },
              [straightP],
              [
                st(
                  "180 − 70 = 110",
                  "Angles on a straight line total $180^\\circ$.",
                  "B1",
                ),
              ],
              "$110^\\circ$",
            ),
            q(
              "g6xc-angles-2",
              "standard",
              2,
              "Three angles meet at a point. Two are $90^\\circ$ and $130^\\circ$. What is the third angle?",
              {
                type: "mcq",
                options: [
                  "$50^\\circ$",
                  "$140^\\circ$",
                  "$40^\\circ$",
                  "$220^\\circ$",
                ],
                correctIndex: 1,
              },
              [pointP],
              [
                st("90 + 130 = 220", "Add the known angles.", "M1"),
                st(
                  "360 − 220 = 140",
                  "Angles at a point total $360^\\circ$.",
                  "A1",
                ),
              ],
              "$140^\\circ$",
              ["$50^\\circ$ comes from wrongly using $180^\\circ$."],
            ),
            q(
              "g6xc-angles-3",
              "standard",
              2,
              "Three angles on a straight line are $35^\\circ$, $80^\\circ$ and a. Find a.",
              { type: "numeric", value: 65, unit: "°" },
              [straightP],
              [
                st("35 + 80 = 115", "Add the known angles.", "M1"),
                st(
                  "a = 180 − 115 = 65",
                  "The total on a straight line is $180^\\circ$.",
                  "A1",
                ),
              ],
              "$65^\\circ$",
            ),
            q(
              "g6xc-angles-4",
              "advanced",
              3,
              "Four angles at a point measure x, 2x, 3x and 4x degrees. Find the size of the largest angle.",
              { type: "numeric", value: 144, unit: "°" },
              [pointP],
              [
                st(
                  "x + 2x + 3x + 4x = 10x = 360",
                  "Angles at a point total $360^\\circ$.",
                  "M1",
                ),
                st("x = 36", "Divide 360 by 10.", "M1"),
                st("4x = 144", "The largest angle is 4 times x.", "A1"),
              ],
              "$144^\\circ$",
            ),
          ],
        },
      ],
      "two-dimensional-shapes": [
        {
          slug: "properties-of-circles",
          title: "Properties of circles",
          summary:
            "Name the parts of a circle and use the link between radius and diameter.",
          lesson: {
            objectives: [
              "Identify centre, radius, diameter and circumference",
              "State that diameter = 2 × radius",
              "Use these facts to solve simple problems",
            ],
            explanation: [
              "A circle is a curved line where every point is the same distance from the centre. That distance is the radius. The distance around the circle is the circumference.",
              "A diameter is a straight line through the centre joining two points on the circle. It is made of two radii placed end to end, so the diameter is twice the radius, and the radius is half the diameter.",
              "Because all diameters of one circle are equal, a row of identical touching circles has length equal to the number of circles times one diameter.",
            ],
            keyFacts: [
              {
                title: "Radius",
                statement: "Centre to any point on the circle.",
              },
              { title: "Diameter", statement: "Diameter = 2 × radius." },
              {
                title: "Circumference",
                statement: "The distance around the circle.",
              },
            ],
            workedExample: {
              problem:
                "A round table has a diameter of 120 cm. What is its radius?",
              steps: ["Radius = diameter ÷ 2.", "120 ÷ 2 = 60."],
              answer: "60 cm",
            },
            commonMistakes: [
              "Confusing radius and diameter",
              "Doubling instead of halving to get the radius",
              "Drawing a diameter that misses the centre",
            ],
            realLifeLink:
              "Wheels, plates and sufurias are circles; makers use the diameter to fit lids and tyres.",
          },
          questions: [
            q(
              "g6xc-circle-1",
              "foundation",
              1,
              "A circle has a radius of 7 cm. What is its diameter?",
              { type: "numeric", value: 14, unit: "cm" },
              [circleP],
              [st("2 × 7 = 14", "Diameter is twice the radius.", "B1")],
              "14 cm",
            ),
            q(
              "g6xc-circle-2",
              "standard",
              2,
              "A circular plate has a diameter of 18 cm. What is its radius?",
              {
                type: "mcq",
                options: ["36 cm", "6 cm", "9 cm", "18 cm"],
                correctIndex: 2,
              },
              [circleP],
              [
                st("18 ÷ 2", "Radius is half the diameter.", "M1"),
                st("= 9 cm", "Complete the division.", "A1"),
              ],
              "9 cm",
              ["36 cm comes from doubling instead of halving."],
            ),
            q(
              "g6xc-circle-3",
              "standard",
              2,
              "What is the name of the straight line that passes through the centre of a circle and joins two points on the circle?",
              {
                type: "text",
                accepted: ["diameter", "the diameter", "a diameter"],
              },
              [circleP],
              [
                st(
                  "A line through the centre joining two points on the circle",
                  "This matches the definition of a diameter.",
                  "M1",
                ),
                st("Diameter", "State the name.", "A1"),
              ],
              "Diameter",
            ),
            q(
              "g6xc-circle-4",
              "advanced",
              3,
              "Four identical circles, each of radius 5 cm, are placed in a straight row so that each touches the next. What is the total length of the row?",
              { type: "numeric", value: 40, unit: "cm" },
              [circleP],
              [
                st(
                  "Diameter = 2 × 5 = 10 cm",
                  "Each circle takes up one diameter along the row.",
                  "M1",
                ),
                st("4 × 10", "Four circles in a row.", "M1"),
                st("= 40 cm", "Total length.", "A1"),
              ],
              "40 cm",
            ),
          ],
        },
      ],
    },
  },
  "data-handling": {
    concepts: {
      pictographs: [
        {
          slug: "draw-pictographs-with-a-key",
          title: "Drawing pictographs with a key",
          summary:
            "Choose a key where one symbol stands for several items and draw the right number of symbols.",
          lesson: {
            objectives: [
              "Choose a sensible key for a pictograph",
              "Work out the number of symbols for each item",
              "Show part of a symbol with a half symbol",
            ],
            explanation: [
              "A pictograph uses symbols to show data. The key tells how many items one symbol stands for. When numbers are large, one symbol should stand for several items so the graph stays short and clear.",
              "To find the number of symbols for a group, divide its number by the number one symbol stands for. For example, with a key of 5, a value of 25 needs 5 symbols.",
              "If a value does not divide exactly, use a half symbol for half the key amount. Pick a key that suits all the data so most values need whole or half symbols. Always write a title and the key.",
            ],
            keyFacts: [
              {
                title: "Key",
                statement: "States how many items one symbol stands for.",
              },
              {
                title: "Symbols needed",
                statement: "Value ÷ number each symbol stands for.",
              },
              {
                title: "Half symbol",
                statement: "Stands for half of the key amount.",
              },
            ],
            workedExample: {
              problem:
                "Key: one symbol = 10 oranges. Draw how many symbols for 35 oranges.",
              steps: [
                "35 ÷ 10 = 3.5.",
                "Draw 3 whole symbols and 1 half symbol.",
              ],
              answer: "3 whole symbols and 1 half symbol",
            },
            commonMistakes: [
              "Drawing one symbol for each item whatever the key",
              "Multiplying instead of dividing by the key",
              "Leaving out the key or title",
            ],
            realLifeLink:
              "Shop owners and school clubs draw pictographs to show sales or attendance at a glance.",
          },
          questions: [
            q(
              "g6xc-picto-1",
              "foundation",
              1,
              "In a pictograph, one symbol stands for 10 books. How many symbols show 40 books?",
              { type: "numeric", value: 4, unit: "symbols" },
              [pictoP],
              [
                st(
                  "40 ÷ 10 = 4",
                  "Divide by the number each symbol stands for.",
                  "B1",
                ),
              ],
              "4 symbols",
            ),
            q(
              "g6xc-picto-2",
              "standard",
              2,
              "In a pictograph, one symbol stands for 5 mangoes. How many symbols are needed for 25 mangoes?",
              {
                type: "mcq",
                options: ["25 symbols", "4 symbols", "6 symbols", "5 symbols"],
                correctIndex: 3,
              },
              [pictoP],
              [
                st("25 ÷ 5", "Divide the value by the key.", "M1"),
                st("= 5 symbols", "Complete the division.", "A1"),
              ],
              "5 symbols",
            ),
            q(
              "g6xc-picto-3",
              "standard",
              2,
              "In a pictograph, one symbol stands for 4 eggs. How many symbols are needed to show 18 eggs, counting a half symbol as 0.5?",
              { type: "numeric", value: 4.5, unit: "symbols" },
              [pictoP],
              [
                st("18 ÷ 4 = 4.5", "Divide by the key.", "M1"),
                st(
                  "4 whole and 1 half symbol",
                  "The remainder of 2 is half of 4.",
                  "A1",
                ),
              ],
              "4.5 symbols",
            ),
            q(
              "g6xc-picto-4",
              "advanced",
              3,
              "Milk sold in litres: Monday 15, Tuesday 30, Wednesday 45, Thursday 20. In a pictograph one symbol stands for 5 litres. How many symbols are needed in total to show all four days?",
              { type: "numeric", value: 22, unit: "symbols" },
              [pictoP],
              [
                st("15 + 30 + 45 + 20 = 110", "Add all the amounts.", "M1"),
                st("110 ÷ 5", "Divide by the key.", "M1"),
                st("= 22 symbols", "Total symbols.", "A1"),
              ],
              "22 symbols",
              ["Each day separately gives 3 + 6 + 9 + 4 = 22, a good check."],
            ),
          ],
        },
      ],
    },
  },
};
