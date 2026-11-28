import type { QuestionSeed, StrandSeed } from "../../types.ts";

type Principle = QuestionSeed["markscheme"]["principles"][number];
type Step = QuestionSeed["markscheme"]["steps"][number];
const principle = (
  kind: Principle["kind"],
  title: string,
  statement: string,
): Principle => ({ kind, title, statement });
const q = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes: string[] = [],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: { principles, steps, finalAnswer, examinerNotes },
});
const measure = principle(
  "convention",
  "Measurement units",
  "Choose a suitable unit and convert using the relationship between the named units.",
);

export const measurement: StrandSeed = {
  slug: "measurement",
  title: "Measurement",
  subStrands: [
    {
      slug: "length",
      title: "Length",
      description:
        "Estimate, measure and convert lengths using millimetres, centimetres, metres and kilometres.",
      concepts: [
        {
          slug: "length-units-and-conversion",
          title: "Length units and conversion",
          summary:
            "Choose appropriate length units and convert between millimetres, centimetres, metres and kilometres.",
          lesson: {
            objectives: [
              "Choose a suitable unit to measure an object or distance",
              "Convert between mm, cm and m using known relationships",
              "Solve simple length problems involving kilometres and metres",
            ],
            explanation: [
              "Length describes how long, high or far something is. Small objects may be measured in millimetres or centimetres, classroom lengths in metres, and distances between places in kilometres.",
              "There are 10 millimetres in 1 centimetre and 100 centimetres in 1 metre. Moving from a larger unit to a smaller unit makes the number larger because more small units fit the same length.",
              "One kilometre is 1,000 metres. When adding lengths, convert to the same unit first; then calculate and give the answer in a suitable unit.",
            ],
            keyFacts: [
              {
                title: "Metric relationships",
                statement:
                  "$10\\text{ mm}=1\\text{ cm}$ and $100\\text{ cm}=1\\text{ m}$",
              },
              {
                title: "Kilometres",
                statement: "$1\\text{ km}=1,000\\text{ m}$",
              },
            ],
            workedExample: {
              problem: "Convert 3 m 45 cm to centimetres.",
              steps: [
                "Convert 3 m: $3 \\times 100=300$ cm.",
                "Add the remaining 45 cm: $300+45=345$ cm.",
              ],
              answer: "345 cm",
            },
            commonMistakes: [
              "Multiplying when converting to a larger unit rather than dividing",
              "Adding metres and centimetres without converting",
              "Using a distance unit that is too small for a long journey",
            ],
            realLifeLink:
              "A matatu journey between towns is usually recorded in kilometres, while a piece of fabric can be measured in metres or centimetres.",
          },
          questions: [
            q(
              "g4-meas-length-1",
              "foundation",
              1,
              "Which unit is most suitable for measuring the length of a classroom?",
              {
                type: "mcq",
                options: ["millimetres", "centimetres", "metres", "kilometres"],
                correctIndex: 2,
              },
              [
                principle(
                  "convention",
                  "Choosing a unit",
                  "Choose a unit whose size is suitable for the object or distance being measured.",
                ),
              ],
              [
                {
                  working: "A classroom length is several units long.",
                  reasoning:
                    "Metres are large enough to measure a room conveniently without an extremely large count.",
                  marks: "B1",
                },
              ],
              "metres",
            ),
            q(
              "g4-meas-length-2",
              "standard",
              2,
              "Convert 4 m 25 cm to centimetres.",
              { type: "numeric", value: 425, unit: "cm" },
              [
                principle(
                  "formula",
                  "Metre conversion",
                  "$1\\text{ m}=100\\text{ cm}$; multiply metres by 100, then add any extra centimetres.",
                ),
              ],
              [
                {
                  working: "$4\\text{ m}=400\\text{ cm}$.",
                  reasoning: "Each metre contains 100 centimetres.",
                  marks: "M1",
                },
                {
                  working: "$400+25=425\\text{ cm}$.",
                  reasoning:
                    "The additional centimetres are added after conversion.",
                  marks: "A1",
                },
              ],
              "425 cm",
            ),
            q(
              "g4-meas-length-3",
              "standard",
              2,
              "A rope is 6 m long. Wanjiku cuts off 175 cm. How many centimetres of rope remain?",
              { type: "numeric", value: 425, unit: "cm" },
              [measure],
              [
                {
                  working: "$6\\text{ m}=600\\text{ cm}$.",
                  reasoning:
                    "Convert the original length to centimetres to match the cut length.",
                  marks: "M1",
                },
                {
                  working: "$600-175=425\\text{ cm}$.",
                  reasoning:
                    "Subtracting the removed length gives the remaining rope.",
                  marks: "A1",
                },
              ],
              "425 cm",
            ),
            q(
              "g4-meas-length-4",
              "advanced",
              3,
              "A walking route is 2 km 350 m long. Chebet has walked 1,675 m. How many metres does she still have to walk?",
              { type: "numeric", value: 675, unit: "m" },
              [
                principle(
                  "formula",
                  "Kilometre conversion",
                  "$1\\text{ km}=1,000\\text{ m}$; convert to a common unit before subtracting.",
                ),
              ],
              [
                {
                  working: "$2\\text{ km }350\\text{ m}=2,350\\text{ m}$.",
                  reasoning:
                    "The route and distance walked must use the same unit.",
                  marks: "M1",
                },
                {
                  working: "$2,350-1,675=675\\text{ m}$.",
                  reasoning:
                    "The remaining distance is the full route minus the distance already walked.",
                  marks: "M1",
                },
                {
                  working: "675 m",
                  reasoning: "The difference is stated in metres as requested.",
                  marks: "A1",
                },
              ],
              "675 m",
            ),
          ],
        },
      ],
    },
    {
      slug: "area",
      title: "Area",
      description:
        "Compare and find the area of plane shapes by counting square units and using rectangles.",
      concepts: [
        {
          slug: "area-square-units-and-rectangles",
          title: "Area in square units",
          summary:
            "Measure surface coverage by counting square units and calculate the area of a rectangle.",
          lesson: {
            objectives: [
              "Explain area as the amount of surface covered",
              "Find area by counting equal square units",
              "Find the area of a rectangle using length multiplied by width",
            ],
            explanation: [
              "Area tells how much flat surface a shape covers. It is measured in square units because each unit covers a square region.",
              "To measure area by counting, use equal-sized squares with no gaps or overlaps. The count of squares gives the area in those square units.",
              "A rectangle can be arranged in equal rows and columns. Multiplying the number of squares along its length by the number along its width gives its area.",
            ],
            keyFacts: [
              {
                title: "Rectangle area",
                statement:
                  "$\\text{Area}=\\text{length} \\times \\text{width}$",
              },
              {
                title: "Square units",
                statement:
                  "Area is written in square units, for example $\\text{cm}^2$ or square metres.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of a rectangular garden 8 m long and 5 m wide.",
              steps: [
                "Use $\\text{area}=\\text{length} \\times \\text{width}$.",
                "$8 \\times 5=40$.",
                "The dimensions are in metres, so the area is in square metres.",
              ],
              answer: "$40\\text{ m}^2$",
            },
            commonMistakes: [
              "Adding length and width instead of multiplying",
              "Giving an area answer in metres rather than square metres",
              "Counting boundary lines as separate square units",
            ],
            realLifeLink:
              "A school can estimate how much grass seed is needed by finding the area of a rectangular sports ground.",
          },
          questions: [
            q(
              "g4-meas-area-1",
              "foundation",
              1,
              "What does area measure?",
              {
                type: "mcq",
                options: [
                  "How far around a shape",
                  "The surface covered by a shape",
                  "How heavy a shape is",
                  "How long a shape is",
                ],
                correctIndex: 1,
              },
              [
                principle(
                  "definition",
                  "Area",
                  "Area is the amount of flat surface covered by a shape.",
                ),
              ],
              [
                {
                  working: "Area describes the surface inside a shape.",
                  reasoning:
                    "It is not the boundary length, mass or one-dimensional length.",
                  marks: "B1",
                },
              ],
              "The surface covered by a shape",
            ),
            q(
              "g4-meas-area-2",
              "standard",
              2,
              "A rectangle is 9 cm long and 4 cm wide. Find its area.",
              { type: "numeric", value: 36, unit: "cm²" },
              [
                principle(
                  "formula",
                  "Rectangle area",
                  "$\\text{Area}=\\text{length} \\times \\text{width}$.",
                ),
              ],
              [
                {
                  working: "$9 \\times 4=36$.",
                  reasoning:
                    "Nine rows of four square centimetres (or four rows of nine) cover the rectangle.",
                  marks: "M1",
                },
                {
                  working: "$36\\text{ cm}^2$.",
                  reasoning:
                    "Multiplying centimetres by centimetres gives square centimetres.",
                  marks: "A1",
                },
              ],
              "36 cm²",
            ),
            q(
              "g4-meas-area-3",
              "standard",
              2,
              "A rectangular shamba bed is 7 m long and 3 m wide. What is its area?",
              { type: "numeric", value: 21, unit: "m²" },
              [
                principle(
                  "formula",
                  "Rectangle area",
                  "$\\text{Area}=\\text{length} \\times \\text{width}$.",
                ),
              ],
              [
                {
                  working: "$7 \\times 3=21$.",
                  reasoning:
                    "Multiplication counts the equal square-metre units in the rectangular bed.",
                  marks: "M1",
                },
                {
                  working: "$21\\text{ m}^2$.",
                  reasoning:
                    "Area is expressed in square metres because both side lengths are in metres.",
                  marks: "A1",
                },
              ],
              "21 m²",
            ),
            q(
              "g4-meas-area-4",
              "advanced",
              3,
              "A rectangular classroom floor measures 8 m by 6 m. It is covered with square mats, each covering 1 m². How many mats are needed?",
              { type: "numeric", value: 48, unit: "mats" },
              [
                principle(
                  "principle",
                  "Covering area",
                  "The number of equal one-square-unit coverings needed is the shape's area in square units.",
                ),
              ],
              [
                {
                  working: "$8 \\times 6=48\\text{ m}^2$.",
                  reasoning:
                    "The rectangle's area gives the total number of one-square-metre spaces.",
                  marks: "M1",
                },
                {
                  working: "Each mat covers $1\\text{ m}^2$.",
                  reasoning:
                    "One mat fits each square metre of floor without gaps or overlap.",
                  marks: "B1",
                },
                {
                  working: "48 mats",
                  reasoning: "The floor area therefore requires 48 mats.",
                  marks: "A1",
                },
              ],
              "48 mats",
            ),
          ],
        },
      ],
    },
    {
      slug: "capacity",
      title: "Capacity",
      description:
        "Estimate, measure and convert capacity using millilitres and litres.",
      concepts: [
        {
          slug: "capacity-litres-and-millilitres",
          title: "Litres and millilitres",
          summary:
            "Measure liquid capacity and convert between litres and millilitres.",
          lesson: {
            objectives: [
              "Choose litres or millilitres for a liquid quantity",
              "Convert between litres and millilitres",
              "Solve simple capacity problems",
            ],
            explanation: [
              "Capacity is the amount a container can hold. Large containers are usually measured in litres; small quantities such as medicine may be measured in millilitres.",
              "One litre contains 1,000 millilitres. To convert litres to millilitres, multiply by 1,000; to convert millilitres to litres, divide by 1,000.",
              "When adding or subtracting capacity, use the same unit for each amount and include the unit in the answer.",
            ],
            keyFacts: [
              {
                title: "Litre relationship",
                statement: "$1\\text{ L}=1,000\\text{ mL}$",
              },
              {
                title: "Equivalent capacity",
                statement: "$2\\text{ L }250\\text{ mL}=2,250\\text{ mL}$",
              },
            ],
            workedExample: {
              problem: "Convert 3 L 80 mL to millilitres.",
              steps: [
                "Convert litres: $3 \\times 1,000=3,000$ mL.",
                "Add the additional 80 mL: $3,000+80=3,080$ mL.",
              ],
              answer: "3,080 mL",
            },
            commonMistakes: [
              "Using 100 instead of 1,000 in a litre conversion",
              "Mixing litres and millilitres in one calculation",
              "Confusing capacity with the mass of a container",
            ],
            realLifeLink:
              "A family may measure drinking water in litres and medicine in millilitres.",
          },
          questions: [
            q(
              "g4-meas-cap-1",
              "foundation",
              1,
              "Which unit is most suitable for the capacity of a small medicine spoon?",
              {
                type: "mcq",
                options: ["millilitres", "litres", "metres", "kilograms"],
                correctIndex: 0,
              },
              [
                principle(
                  "convention",
                  "Capacity units",
                  "Millilitres suit small liquid amounts; litres suit larger amounts.",
                ),
              ],
              [
                {
                  working: "A medicine spoon holds a small amount of liquid.",
                  reasoning:
                    "Millilitres are appropriate for measuring small capacities.",
                  marks: "B1",
                },
              ],
              "millilitres",
            ),
            q(
              "g4-meas-cap-2",
              "standard",
              2,
              "Convert 2 L 350 mL to millilitres.",
              { type: "numeric", value: 2350, unit: "mL" },
              [
                principle(
                  "formula",
                  "Litre conversion",
                  "$1\\text{ L}=1,000\\text{ mL}$.",
                ),
              ],
              [
                {
                  working: "$2\\text{ L}=2,000\\text{ mL}$.",
                  reasoning: "Each litre is equal to 1,000 millilitres.",
                  marks: "M1",
                },
                {
                  working: "$2,000+350=2,350\\text{ mL}$.",
                  reasoning:
                    "Add the remaining millilitres to the converted litres.",
                  marks: "A1",
                },
              ],
              "2,350 mL",
            ),
            q(
              "g4-meas-cap-3",
              "standard",
              2,
              "A 5 L container is filled with 1,750 mL of water. How many millilitres more are needed to fill it?",
              { type: "numeric", value: 3250, unit: "mL" },
              [
                principle(
                  "formula",
                  "Litre conversion",
                  "$1\\text{ L}=1,000\\text{ mL}$; convert before subtracting.",
                ),
              ],
              [
                {
                  working: "$5\\text{ L}=5,000\\text{ mL}$.",
                  reasoning:
                    "The container capacity and current amount must use the same unit.",
                  marks: "M1",
                },
                {
                  working: "$5,000-1,750=3,250\\text{ mL}$.",
                  reasoning:
                    "Subtract the water already present from the full capacity.",
                  marks: "A1",
                },
              ],
              "3,250 mL",
            ),
            q(
              "g4-meas-cap-4",
              "advanced",
              3,
              "A school prepares 8 L of porridge. Learners drink 2 L 650 mL. How much porridge remains in millilitres?",
              { type: "numeric", value: 5350, unit: "mL" },
              [
                principle(
                  "formula",
                  "Litre conversion",
                  "$1\\text{ L}=1,000\\text{ mL}$; convert quantities to one unit before calculation.",
                ),
              ],
              [
                {
                  working:
                    "$8\\text{ L}=8,000\\text{ mL}$ and $2\\text{ L }650\\text{ mL}=2,650\\text{ mL}$.",
                  reasoning:
                    "Both capacities are converted to millilitres to make subtraction valid.",
                  marks: "M1",
                },
                {
                  working: "$8,000-2,650=5,350\\text{ mL}$.",
                  reasoning:
                    "Subtract the amount consumed from the amount prepared.",
                  marks: "M1",
                },
                {
                  working: "5,350 mL",
                  reasoning:
                    "The remaining capacity is stated in the requested unit.",
                  marks: "A1",
                },
              ],
              "5,350 mL",
            ),
          ],
        },
      ],
    },
    {
      slug: "mass",
      title: "Mass",
      description:
        "Estimate, measure and convert mass using grams and kilograms.",
      concepts: [
        {
          slug: "mass-kilograms-and-grams",
          title: "Kilograms and grams",
          summary:
            "Choose suitable mass units and convert between kilograms and grams.",
          lesson: {
            objectives: [
              "Choose grams or kilograms for familiar objects",
              "Convert between kilograms and grams",
              "Solve mass problems by adding or subtracting like units",
            ],
            explanation: [
              "Mass describes how heavy an object is. Small foods or classroom objects can be measured in grams; larger loads such as a sack of maize are measured in kilograms.",
              "One kilogram is 1,000 grams. Convert kilograms to grams by multiplying by 1,000, and grams to kilograms by dividing by 1,000.",
              "Before adding or subtracting masses, express them in the same unit. Check the answer against the original quantities to see whether it is a sensible size.",
            ],
            keyFacts: [
              {
                title: "Kilogram relationship",
                statement: "$1\\text{ kg}=1,000\\text{ g}$",
              },
              {
                title: "Mixed mass",
                statement: "$2\\text{ kg }300\\text{ g}=2,300\\text{ g}$",
              },
            ],
            workedExample: {
              problem: "Convert 4 kg 125 g to grams.",
              steps: [
                "Convert 4 kg: $4 \\times 1,000=4,000$ g.",
                "Add 125 g: $4,000+125=4,125$ g.",
              ],
              answer: "4,125 g",
            },
            commonMistakes: [
              "Using the length relationship instead of the mass relationship",
              "Converting kilograms to grams by dividing",
              "Adding mixed units before converting",
            ],
            realLifeLink:
              "A market seller weighs a small bag of beans in grams and a sack of maize in kilograms.",
          },
          questions: [
            q(
              "g4-meas-mass-1",
              "foundation",
              1,
              "Which unit is most suitable for the mass of a bag of maize?",
              {
                type: "mcq",
                options: ["milligrams", "grams", "kilograms", "centimetres"],
                correctIndex: 2,
              },
              [
                principle(
                  "convention",
                  "Mass units",
                  "Kilograms are suitable for heavier objects; grams suit lighter objects.",
                ),
              ],
              [
                {
                  working: "A bag of maize is a heavy load.",
                  reasoning: "Kilograms provide a practical unit for its mass.",
                  marks: "B1",
                },
              ],
              "kilograms",
            ),
            q(
              "g4-meas-mass-2",
              "standard",
              2,
              "Convert 3 kg 40 g to grams.",
              { type: "numeric", value: 3040, unit: "g" },
              [
                principle(
                  "formula",
                  "Kilogram conversion",
                  "$1\\text{ kg}=1,000\\text{ g}$.",
                ),
              ],
              [
                {
                  working: "$3\\text{ kg}=3,000\\text{ g}$.",
                  reasoning: "Each kilogram contains 1,000 grams.",
                  marks: "M1",
                },
                {
                  working: "$3,000+40=3,040\\text{ g}$.",
                  reasoning:
                    "Add the additional grams to the converted kilograms.",
                  marks: "A1",
                },
              ],
              "3,040 g",
            ),
            q(
              "g4-meas-mass-3",
              "standard",
              2,
              "A basket of tomatoes has a mass of 2 kg 600 g. A second basket has a mass of 1 kg 250 g. What is their total mass in grams?",
              { type: "numeric", value: 3850, unit: "g" },
              [measure],
              [
                {
                  working:
                    "$2\\text{ kg }600\\text{ g}=2,600\\text{ g}$ and $1\\text{ kg }250\\text{ g}=1,250\\text{ g}$.",
                  reasoning: "Convert both masses to grams before adding.",
                  marks: "M1",
                },
                {
                  working: "$2,600+1,250=3,850\\text{ g}$.",
                  reasoning:
                    "Adding the basket masses gives the combined mass.",
                  marks: "A1",
                },
              ],
              "3,850 g",
            ),
            q(
              "g4-meas-mass-4",
              "advanced",
              3,
              "A shop has 5 kg of rice. It sells 2,350 g. How many grams of rice remain?",
              { type: "numeric", value: 2650, unit: "g" },
              [
                principle(
                  "formula",
                  "Kilogram conversion",
                  "$1\\text{ kg}=1,000\\text{ g}$; convert to a common unit before subtracting.",
                ),
              ],
              [
                {
                  working: "$5\\text{ kg}=5,000\\text{ g}$.",
                  reasoning:
                    "The stock and amount sold must be expressed in the same unit.",
                  marks: "M1",
                },
                {
                  working: "$5,000-2,350=2,650\\text{ g}$.",
                  reasoning: "Subtract the sold mass from the original stock.",
                  marks: "M1",
                },
                {
                  working: "2,650 g",
                  reasoning: "The remaining rice mass is given in grams.",
                  marks: "A1",
                },
              ],
              "2,650 g",
            ),
          ],
        },
      ],
    },
    {
      slug: "time",
      title: "Time",
      description:
        "Read clocks, use the 12-hour and 24-hour clock, and calculate elapsed time.",
      concepts: [
        {
          slug: "clock-time-and-duration",
          title: "Clock time and duration",
          summary:
            "Read time to the nearest minute, interpret a.m. and p.m., and find elapsed time.",
          lesson: {
            objectives: [
              "Read and write time on analogue and digital clocks",
              "Use a.m., p.m. and 24-hour time appropriately",
              "Calculate a simple duration across an hour or between events",
            ],
            explanation: [
              "An analogue clock has 60 minutes in one hour. The minute hand shows minutes, and the hour hand shows which hour is in progress.",
              "The 12-hour clock uses a.m. for times before midday and p.m. for times after midday. In the 24-hour clock, afternoon times after 12 noon continue as 13:00, 14:00 and so on.",
              "Elapsed time is the time from a start event to an end event. Count forward to a convenient hour, then continue to the end time, or subtract when both times use a clear common format.",
            ],
            keyFacts: [
              {
                title: "Time units",
                statement: "$1\\text{ hour}=60\\text{ minutes}$",
              },
              {
                title: "Clock convention",
                statement:
                  "12:00 noon is 12:00 in the 24-hour clock; 3:00 p.m. is 15:00.",
              },
            ],
            workedExample: {
              problem:
                "A lesson begins at 9:35 a.m. and ends at 10:20 a.m. How long is it?",
              steps: [
                "Count from 9:35 to 10:00: 25 minutes.",
                "Count from 10:00 to 10:20: 20 minutes.",
                "$25+20=45$ minutes.",
              ],
              answer: "45 minutes",
            },
            commonMistakes: [
              "Treating 60 minutes as 100 minutes",
              "Confusing a.m. and p.m.",
              "Subtracting minute digits without regrouping across an hour",
            ],
            realLifeLink:
              "Learners use elapsed time to work out how long a lesson, matatu journey or break lasts.",
          },
          questions: [
            q(
              "g4-meas-time-1",
              "foundation",
              1,
              "How many minutes are there in one hour?",
              {
                type: "mcq",
                options: ["24", "30", "60", "100"],
                correctIndex: 2,
              },
              [
                principle(
                  "convention",
                  "Time unit",
                  "$1\\text{ hour}=60\\text{ minutes}$.",
                ),
              ],
              [
                {
                  working: "One hour contains 60 minutes.",
                  reasoning:
                    "This standard time relationship is used to read and calculate clock time.",
                  marks: "B1",
                },
              ],
              "60 minutes",
            ),
            q(
              "g4-meas-time-2",
              "standard",
              2,
              "Write 4:15 p.m. using the 24-hour clock.",
              { type: "text", accepted: ["16:15", "16.15"] },
              [
                principle(
                  "convention",
                  "24-hour clock",
                  "For p.m. times from 1:00 p.m. to 11:59 p.m., add 12 to the hour to write 24-hour time.",
                ),
              ],
              [
                {
                  working: "$4+12=16$.",
                  reasoning:
                    "The time is in the afternoon, so convert the hour to the 24-hour clock.",
                  marks: "M1",
                },
                {
                  working: "16:15",
                  reasoning: "The minutes remain 15 while the hour becomes 16.",
                  marks: "A1",
                },
              ],
              "16:15",
            ),
            q(
              "g4-meas-time-3",
              "standard",
              2,
              "A matatu leaves Nakuru at 8:25 a.m. and arrives in Naivasha at 10:05 a.m. How long is the journey?",
              {
                type: "text",
                accepted: ["1 hour 40 minutes", "100 minutes", "1 h 40 min"],
              },
              [
                principle(
                  "convention",
                  "Elapsed time",
                  "Elapsed time is the interval from a start time to an end time; 60 minutes make an hour.",
                ),
              ],
              [
                {
                  working:
                    "8:25 to 9:25 is 1 hour; 9:25 to 10:05 is 40 minutes.",
                  reasoning:
                    "Counting forward in convenient intervals avoids subtracting across the hour incorrectly.",
                  marks: "M1",
                },
                {
                  working: "1 hour 40 minutes.",
                  reasoning:
                    "Combine the one-hour interval and the remaining 40 minutes.",
                  marks: "A1",
                },
              ],
              "1 hour 40 minutes",
            ),
            q(
              "g4-meas-time-4",
              "advanced",
              3,
              "A football match starts at 14:35 and lasts 1 hour 50 minutes. At what time does it end, using the 24-hour clock?",
              { type: "text", accepted: ["16:25", "16.25"] },
              [
                principle(
                  "convention",
                  "Elapsed time",
                  "Add elapsed hours and minutes to the start time, regrouping 60 minutes as one hour when necessary.",
                ),
              ],
              [
                {
                  working: "$14{:}35+1\\text{ h}=15{:}35$.",
                  reasoning: "First add the one-hour part of the duration.",
                  marks: "M1",
                },
                {
                  working: "$15{:}35+50\\text{ min}=16{:}25$.",
                  reasoning:
                    "35 minutes plus 50 minutes is 85 minutes, which is 1 hour 25 minutes.",
                  marks: "M1",
                },
                {
                  working: "16:25",
                  reasoning:
                    "The end time is given in 24-hour notation as requested.",
                  marks: "A1",
                },
              ],
              "16:25",
            ),
          ],
        },
      ],
    },
    {
      slug: "money",
      title: "Money",
      description:
        "Recognise Kenyan currency, make totals, calculate change and solve simple shopping problems.",
      concepts: [
        {
          slug: "kenyan-money-and-change",
          title: "Kenyan money and change",
          summary:
            "Add prices in Kenyan shillings and find change from an amount paid.",
          lesson: {
            objectives: [
              "Add amounts expressed in shillings and cents",
              "Find change by subtracting the cost from the amount paid",
              "Solve simple shopping problems using Kenyan money",
            ],
            explanation: [
              "Kenya's currency is the Kenyan shilling (KSh), divided into 100 cents. A price may be written as shillings and cents, so line up the decimal points when adding.",
              "To find a total cost, add the prices. To find change, subtract the total cost from the amount paid.",
              "Estimate a total before calculating, then check that change is less than the amount paid. Always label the answer in KSh.",
            ],
            keyFacts: [
              {
                title: "Currency relationship",
                statement: "$100$ cents $=1$ shilling",
              },
              {
                title: "Change",
                statement:
                  "$\\text{change}=\\text{amount paid}-\\text{total cost}$",
              },
            ],
            workedExample: {
              problem:
                "A pencil costs KSh 15.50 and an exercise book costs KSh 48.25. Find the total cost.",
              steps: [
                "Align decimal points and add $15.50+48.25$.",
                "Add cents: $50+25=75$ cents; add shillings: $15+48=63$.",
                "Total cost is KSh 63.75.",
              ],
              answer: "KSh 63.75",
            },
            commonMistakes: [
              "Forgetting cents when adding money",
              "Subtracting the amount paid from the cost when finding change",
              "Giving change that is greater than the amount paid",
            ],
            realLifeLink:
              "Learners use addition and subtraction when buying fruit at a market or paying a matatu fare.",
          },
          questions: [
            q(
              "g4-meas-money-1",
              "foundation",
              1,
              "A banana costs KSh 10 and an orange costs KSh 15. What is the total cost?",
              {
                type: "mcq",
                options: ["KSh 5", "KSh 15", "KSh 25", "KSh 150"],
                correctIndex: 2,
              },
              [
                principle(
                  "principle",
                  "Total cost",
                  "Add prices to find the total amount to pay.",
                ),
              ],
              [
                {
                  working: "KSh $10+15=25$.",
                  reasoning:
                    "The shopper pays for both items, so their prices are added.",
                  marks: "B1",
                },
              ],
              "KSh 25",
            ),
            q(
              "g4-meas-money-2",
              "standard",
              2,
              "A loaf costs KSh 68.50. How much change is received from KSh 100?",
              { type: "numeric", value: 31.5, unit: "KSh" },
              [
                principle(
                  "formula",
                  "Finding change",
                  "$\\text{change}=\\text{amount paid}-\\text{cost}$.",
                ),
              ],
              [
                {
                  working: "$100.00-68.50=31.50$.",
                  reasoning:
                    "Subtract the price from the money given to find the remainder.",
                  marks: "M1",
                },
                {
                  working: "KSh 31.50",
                  reasoning:
                    "The change is labelled in Kenyan shillings and is less than KSh 100.",
                  marks: "A1",
                },
              ],
              "KSh 31.50",
            ),
            q(
              "g4-meas-money-3",
              "standard",
              2,
              "Njeri buys a pen for KSh 32.50 and a ruler for KSh 18.75. What is the total cost?",
              { type: "numeric", value: 51.25, unit: "KSh" },
              [
                principle(
                  "convention",
                  "Money addition",
                  "Align decimal points so shillings and cents are added in matching places.",
                ),
              ],
              [
                {
                  working: "$32.50+18.75=51.25$.",
                  reasoning:
                    "Adding both item prices gives the total amount owed.",
                  marks: "M1",
                },
                {
                  working: "KSh 51.25",
                  reasoning: "The total is stated using Kenyan currency.",
                  marks: "A1",
                },
              ],
              "KSh 51.25",
            ),
            q(
              "g4-meas-money-4",
              "advanced",
              3,
              "A family buys 3 kg of rice at KSh 145 per kilogram and pays with KSh 500. How much change do they receive?",
              { type: "numeric", value: 65, unit: "KSh" },
              [
                principle(
                  "principle",
                  "Cost and change",
                  "Total cost equals quantity multiplied by unit price; change equals amount paid minus total cost.",
                ),
              ],
              [
                {
                  working: "$3 \\times 145=435$.",
                  reasoning:
                    "Three kilograms cost three times the price for one kilogram.",
                  marks: "M1",
                },
                {
                  working: "$500-435=65$.",
                  reasoning:
                    "Subtract the total cost from the amount paid to find change.",
                  marks: "M1",
                },
                {
                  working: "KSh 65",
                  reasoning:
                    "The change is correctly labelled and is less than KSh 500.",
                  marks: "A1",
                },
              ],
              "KSh 65",
            ),
          ],
        },
      ],
    },
  ],
};
