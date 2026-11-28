import type { StrandSeed } from "../../types.ts";
import { makeConcept, makeQuestion } from "./_shared.ts";

export const measurements: StrandSeed = {
  slug: "measurements",
  title: "Measurements",
  subStrands: [
    {
      slug: "area",
      title: "Area",
      description:
        "Calculate areas of plane shapes and apply area formulae in practical measurement problems.",
      concepts: [
        makeConcept({
          slug: "area-of-plane-shapes",
          title: "Area of plane shapes",
          summary:
            "Select and apply area formulae for triangles, parallelograms, trapezia and composite shapes.",
          lesson: {
            objectives: [
              "Choose appropriate area formulae for common plane shapes",
              "Calculate areas using consistent units",
              "Find composite areas by splitting or subtracting simple shapes",
            ],
            explanation: [
              "Area measures the surface enclosed by a plane shape and is expressed in square units such as $\\text{cm}^2$ or $\\text{m}^2$. The dimensions used in a formula must be in the same unit.",
              "A triangle has half the area of a parallelogram with the same base and perpendicular height. For a trapezium, add the parallel sides, multiply by the perpendicular height, then halve.",
              "For composite figures, split the outline into familiar shapes and add their areas, or subtract an unneeded part from a larger shape. Check that the dimensions used are perpendicular where the formula requires height.",
            ],
            keyFacts: [
              { title: "Triangle", statement: "$A=\\frac12 bh$" },
              { title: "Circle", statement: "$A=\\pi r^2$" },
              {
                title: "Parallelogram and trapezium",
                statement:
                  "$A=bh$ and $A=\\frac12(a+b)h$, where $a,b$ are parallel sides.",
              },
            ],
            workedExample: {
              problem:
                "Find the area of a trapezium with parallel sides 8 cm and 14 cm and perpendicular height 5 cm.",
              steps: [
                "Use $A=\\frac12(a+b)h$.",
                "$A=\\frac12(8+14)\\times5$.",
                "$A=55\\text{ cm}^2$.",
              ],
              answer: "$55\\text{ cm}^2$",
            },
            commonMistakes: [
              "Using a slant side instead of the perpendicular height",
              "Forgetting to halve a triangle or trapezium area",
              "Reporting area in linear rather than square units",
            ],
            realLifeLink:
              "Area calculations help estimate tiles, paint coverage, roofing sheets and land plot dimensions.",
          },
          principles: [
            {
              kind: "formula",
              title: "Triangle area",
              statement:
                "$A=\\frac12 bh$, where $h$ is perpendicular to base $b$.",
            },
            {
              kind: "formula",
              title: "Trapezium area",
              statement: "$A=\\frac12(a+b)h$ for parallel sides $a$ and $b$.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-area-1",
              difficulty: "foundation",
              prompt:
                "Find the area of a triangle with base 12 cm and perpendicular height 7 cm.",
              answer: {
                type: "mcq",
                options: [
                  "$84\\text{ cm}^2$",
                  "$42\\text{ cm}^2$",
                  "$38\\text{ cm}^2$",
                  "$19\\text{ cm}^2$",
                ],
                correctIndex: 1,
              },
              finalAnswer: "$42\\text{ cm}^2$",
              workings: [
                {
                  working: "$A=\\frac12\\times12\\times7=42$",
                  reasoning:
                    "The triangle formula is half the product of base and perpendicular height.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-area-2",
              difficulty: "standard",
              prompt:
                "A parallelogram has base 9.5 cm and perpendicular height 6 cm. Find its area.",
              answer: { type: "numeric", value: 57, unit: "cm²" },
              finalAnswer: "$57\\text{ cm}^2$",
              workings: [
                {
                  working: "$A=bh=9.5\\times6$",
                  reasoning:
                    "Area of a parallelogram is base multiplied by perpendicular height.",
                  marks: "M1",
                },
                {
                  working: "$A=57\\text{ cm}^2$",
                  reasoning:
                    "The product of two lengths is expressed in square centimetres.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-area-3",
              difficulty: "standard",
              prompt:
                "A circular garden has radius 7 m. Find its area using $\\pi=\\frac{22}{7}$.",
              answer: { type: "numeric", value: 154, unit: "m²" },
              finalAnswer: "$154\\text{ m}^2$",
              workings: [
                {
                  working: "$A=\\pi r^2$",
                  reasoning:
                    "The area of a circle depends on the square of its radius.",
                  marks: "M1",
                },
                {
                  working: "$A=\\frac{22}{7}\\times7^2=154\\text{ m}^2$",
                  reasoning:
                    "Substitute the radius and stated value of pi, then state square metres.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-area-4",
              difficulty: "advanced",
              prompt:
                "A rectangular plot is 24 m by 16 m. A triangular section with base 8 m and perpendicular height 5 m is reserved for a walkway. Find the remaining plot area.",
              answer: { type: "numeric", value: 364, unit: "m²" },
              finalAnswer: "$364\\text{ m}^2$",
              workings: [
                {
                  working: "Rectangle area $=24\\times16=384\\text{ m}^2$",
                  reasoning:
                    "Find the entire plot area before removing the reserved section.",
                  marks: "M1",
                },
                {
                  working:
                    "Walkway area $=\\frac12\\times8\\times5=20\\text{ m}^2$",
                  reasoning:
                    "The walkway is triangular, so use half base times perpendicular height.",
                  marks: "M1",
                },
                {
                  working: "Remaining area $=384-20=364\\text{ m}^2$",
                  reasoning:
                    "Subtract the reserved walkway from the full plot area.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "volume-of-solids",
      title: "Volume of Solids",
      description:
        "Determine the volumes of prisms, cylinders and other solids using appropriate cross-sectional area and height.",
      concepts: [
        makeConcept({
          slug: "volume-of-common-solids",
          title: "Volume of common solids",
          summary:
            "Calculate volumes of prisms, pyramids, cones, spheres and frusta, and interpret capacity in cubic units.",
          lesson: {
            objectives: [
              "Use cross-sectional area times length for prisms",
              "Calculate volumes of pyramids, cones, spheres and frusta using appropriate formulae",
              "Convert between cubic units and litres where appropriate",
            ],
            explanation: [
              "Volume measures the space occupied by a solid. A prism has a constant cross-section along its length, so its volume is cross-sectional area multiplied by length. This works for rectangular- and triangular-based prisms.",
              "A pyramid has volume one-third of the area of its base multiplied by its perpendicular height; a cone follows the same one-third relationship with circular base area. A sphere's volume is $\\frac43\\pi r^3$.",
              "A frustum of a pyramid can be found by subtracting the volume of the small removed pyramid from the original large pyramid. Keep units consistent throughout, then convert cubic metres to litres using $1\\text{ m}^3=1\\,000\\text{ L}$.",
            ],
            keyFacts: [
              {
                title: "Prism",
                statement: "$V=Ah$, where $A$ is cross-sectional area.",
              },
              {
                title: "Pyramid and cone",
                statement: "$V=\\frac13 Ah$; for a cone, $A=\\pi r^2$.",
              },
              { title: "Sphere", statement: "$V=\\frac43\\pi r^3$." },
            ],
            workedExample: {
              problem:
                "Find the volume of a square-based pyramid with base side 6 cm and perpendicular height 10 cm.",
              steps: [
                "Base area $=6\\times6=36\\text{ cm}^2$.",
                "$V=\\frac13\\times36\\times10$.",
                "$V=120\\text{ cm}^3$.",
              ],
              answer: "$120\\text{ cm}^3$",
            },
            commonMistakes: [
              "Forgetting the factor of one-third for pyramids and cones",
              "Using slant height instead of perpendicular height",
              "Using diameter instead of radius in circular-solid formulae",
            ],
            realLifeLink:
              "Volume formulae support comparing containers, grain stores, water tanks, cones and rounded objects used in everyday design.",
          },
          principles: [
            { kind: "formula", title: "Prism volume", statement: "$V=Ah$." },
            {
              kind: "formula",
              title: "Pyramid and cone volume",
              statement: "$V=\\frac13 Ah$; for a cone $V=\\frac13\\pi r^2h$.",
            },
            {
              kind: "formula",
              title: "Sphere volume",
              statement: "$V=\\frac43\\pi r^3$.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-vol-1",
              difficulty: "foundation",
              prompt:
                "A triangular prism has cross-sectional area $18\\text{ cm}^2$ and length 7 cm. Find its volume.",
              answer: {
                type: "mcq",
                options: [
                  "$25\\text{ cm}^3$",
                  "$126\\text{ cm}^3$",
                  "$63\\text{ cm}^3$",
                  "$126\\text{ cm}^2$",
                ],
                correctIndex: 1,
              },
              finalAnswer: "$126\\text{ cm}^3$",
              workings: [
                {
                  working: "$V=18\\times7=126\\text{ cm}^3$",
                  reasoning:
                    "Prism volume is cross-sectional area multiplied by length.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-vol-2",
              difficulty: "standard",
              prompt:
                "A cone has radius 7 cm and perpendicular height 9 cm. Find its volume using $\\pi=\\frac{22}{7}$.",
              answer: { type: "numeric", value: 462, unit: "cm³" },
              finalAnswer: "$462\\text{ cm}^3$",
              workings: [
                {
                  working: "$V=\\frac13\\pi r^2h$",
                  reasoning:
                    "A cone has one-third the volume of a cylinder with the same base and height.",
                  marks: "M1",
                },
                {
                  working:
                    "$V=\\frac13\\times\\frac{22}{7}\\times7^2\\times9=462\\text{ cm}^3$",
                  reasoning:
                    "Substitute the radius and perpendicular height, then evaluate.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-vol-3",
              difficulty: "standard",
              prompt:
                "A square-based pyramid has base side 6 m and perpendicular height 10 m. Find its volume. Also find the volume of a sphere with radius 3 cm in terms of $\\pi$.",
              answer: {
                type: "text",
                accepted: [
                  "120 m³; 36π cm³",
                  "120 m^3; 36 pi cm^3",
                  "120; 36pi",
                ],
              },
              finalAnswer: "$120\\text{ m}^3$; $36\\pi\\text{ cm}^3$",
              workings: [
                {
                  working:
                    "Pyramid base area $=6\\times6=36\\text{ m}^2$; volume $=\\frac13\\times36\\times10=120\\text{ m}^3$.",
                  reasoning:
                    "Find the square base area and apply one-third base area times perpendicular height.",
                  marks: "M1",
                },
                {
                  working:
                    "Sphere volume $=\\frac43\\pi(3)^3=36\\pi\\text{ cm}^3$.",
                  reasoning:
                    "Substitute radius 3 cm in the sphere formula and simplify exactly.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-vol-4",
              difficulty: "advanced",
              prompt:
                "A frustum is formed by removing a small square-based pyramid from a larger similar pyramid. The larger pyramid has base side 10 cm and height 12 cm; the removed pyramid has base side 5 cm. Find the volume of the frustum.",
              answer: { type: "numeric", value: 350, unit: "cm³" },
              finalAnswer: "$350\\text{ cm}^3$",
              workings: [
                {
                  working:
                    "The linear scale factor small:large is $5:10=1:2$, so the small pyramid height is $12/2=6$ cm.",
                  reasoning:
                    "Similar pyramids have proportional corresponding lengths.",
                  marks: "M1",
                },
                {
                  working:
                    "Large volume $=\\frac13(10^2)(12)=400\\text{ cm}^3$; small volume $=\\frac13(5^2)(6)=50\\text{ cm}^3$.",
                  reasoning:
                    "Calculate each pyramid volume using one-third base area times perpendicular height.",
                  marks: "M1",
                },
                {
                  working: "Frustum volume $=400-50=350\\text{ cm}^3$.",
                  reasoning:
                    "The frustum is what remains after removing the small pyramid.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "mass-volume-weight-and-density",
      title: "Mass, Volume, Weight and Density",
      description:
        "Distinguish mass and weight and use the relationships among mass, volume, density and gravitational force.",
      concepts: [
        makeConcept({
          slug: "density-mass-weight",
          title: "Density, mass and weight",
          summary:
            "Calculate density, mass or volume from the density relationship and distinguish weight as a force from mass.",
          lesson: {
            objectives: [
              "Use density equals mass divided by volume",
              "Rearrange the density formula to find mass or volume",
              "Distinguish mass in kilograms from weight in newtons",
            ],
            explanation: [
              "Density describes how much mass is contained in a unit volume. It is calculated as mass divided by volume; common units include $\\text{kg/m}^3$ and $\\text{g/cm}^3$.",
              "Rearrange $\\rho=m/V$ to find mass ($m=\\rho V$) or volume ($V=m/\\rho$). Ensure mass and volume use compatible units before substitution.",
              "Mass is the amount of matter and is measured in kilograms. Weight is the gravitational force on that mass, measured in newtons; near Earth, $W=mg$ with $g$ often taken as $10\\text{ N/kg}$ in school calculations when stated.",
            ],
            keyFacts: [
              { title: "Density", statement: "$\\rho=\\frac{m}{V}$" },
              {
                title: "Weight",
                statement: "$W=mg$; weight is a force measured in newtons.",
              },
            ],
            workedExample: {
              problem:
                "A metal block has mass 2.4 kg and volume $0.0003\\text{ m}^3$. Find its density.",
              steps: [
                "$\\rho=m/V$.",
                "$\\rho=2.4/0.0003$.",
                "$\\rho=8\\,000\\text{ kg/m}^3$.",
              ],
              answer: "$8\\,000\\text{ kg/m}^3$",
            },
            commonMistakes: [
              "Using volume divided by mass instead of mass divided by volume",
              "Mixing grams with cubic metres without conversion",
              "Giving mass in newtons or weight in kilograms",
            ],
            realLifeLink:
              "Density helps compare building materials, identify substances, and assess whether an object is likely to float in water.",
          },
          principles: [
            {
              kind: "definition",
              title: "Density",
              statement: "Density is mass per unit volume: $\\rho=m/V$.",
            },
            {
              kind: "formula",
              title: "Weight",
              statement: "$W=mg$, where $g$ is gravitational field strength.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-density-1",
              difficulty: "foundation",
              prompt:
                "A substance has mass 600 g and volume $200\\text{ cm}^3$. Find its density.",
              answer: {
                type: "mcq",
                options: [
                  "$0.33\\text{ g/cm}^3$",
                  "$3\\text{ g/cm}^3$",
                  "$120\\,000\\text{ g/cm}^3$",
                  "$800\\text{ g/cm}^3$",
                ],
                correctIndex: 1,
              },
              finalAnswer: "$3\\text{ g/cm}^3$",
              workings: [
                {
                  working: "$\\rho=600/200=3\\text{ g/cm}^3$",
                  reasoning:
                    "Density is mass divided by volume, and the given units are compatible.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-density-2",
              difficulty: "standard",
              prompt:
                "A stone has density $2\\,500\\text{ kg/m}^3$ and volume $0.004\\text{ m}^3$. Find its mass.",
              answer: { type: "numeric", value: 10, unit: "kg" },
              finalAnswer: "$10\\text{ kg}$",
              workings: [
                {
                  working: "$m=\\rho V$",
                  reasoning: "Rearrange $\\rho=m/V$ to make mass the subject.",
                  marks: "M1",
                },
                {
                  working: "$m=2\\,500\\times0.004=10\\text{ kg}$",
                  reasoning: "Multiply density by volume using matching units.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-density-3",
              difficulty: "standard",
              prompt:
                "Find the weight of a 6 kg load on Earth, taking $g=10\\text{ N/kg}$.",
              answer: { type: "numeric", value: 60, unit: "N" },
              finalAnswer: "$60\\text{ N}$",
              workings: [
                {
                  working: "$W=mg=6\\times10$",
                  reasoning:
                    "Weight is mass multiplied by gravitational field strength.",
                  marks: "M1",
                },
                {
                  working: "$W=60\\text{ N}$",
                  reasoning:
                    "Weight is stated in newtons because it is a force.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-density-4",
              difficulty: "advanced",
              prompt:
                "A rectangular metal block measures 10 cm by 5 cm by 4 cm and has mass 1.6 kg. Calculate its density in $\\text{kg/m}^3$.",
              answer: { type: "numeric", value: 8000, unit: "kg/m³" },
              finalAnswer: "$8\\,000\\text{ kg/m}^3$",
              workings: [
                {
                  working:
                    "$V=10\\times5\\times4=200\\text{ cm}^3=0.0002\\text{ m}^3$",
                  reasoning:
                    "Find the cuboid volume and convert cubic centimetres to cubic metres.",
                  marks: "M1",
                },
                {
                  working: "$\\rho=1.6/0.0002$",
                  reasoning:
                    "Use density equals mass divided by volume with SI units.",
                  marks: "M1",
                },
                {
                  working: "$\\rho=8\\,000\\text{ kg/m}^3$",
                  reasoning:
                    "The quotient gives density in kilograms per cubic metre.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "time-distance-and-speed",
      title: "Time, Distance and Speed",
      description:
        "Calculate speed, distance and time, and convert units in travel and motion problems.",
      concepts: [
        makeConcept({
          slug: "speed-distance-time",
          title: "Speed, distance and time",
          summary:
            "Use the speed relationship to solve travel problems and convert between metres per second and kilometres per hour.",
          lesson: {
            objectives: [
              "Use speed equals distance divided by time",
              "Rearrange the relationship to calculate distance or time",
              "Convert common speed units accurately",
            ],
            explanation: [
              "Average speed is total distance divided by total time. Rearranging gives distance $=\\text{speed}\\times\\text{time}$ and time $=\\text{distance}/\\text{speed}$.",
              "Units must be consistent. For example, kilometres divided by hours gives kilometres per hour; metres divided by seconds gives metres per second.",
              "To convert from m/s to km/h, multiply by 3.6. To convert from km/h to m/s, divide by 3.6. For journeys with stops or different speeds, use the total distance over total elapsed travel time when asked for average speed.",
            ],
            keyFacts: [
              { title: "Speed", statement: "$v=\\frac{d}{t}$" },
              {
                title: "Unit conversion",
                statement: "$1\\text{ m/s}=3.6\\text{ km/h}$",
              },
            ],
            workedExample: {
              problem:
                "A bus travels 150 km in 3 hours. Find its average speed.",
              steps: ["$v=d/t$.", "$v=150/3$.", "$v=50\\text{ km/h}$."],
              answer: "$50\\text{ km/h}$",
            },
            commonMistakes: [
              "Multiplying distance by time when finding speed",
              "Using minutes with a speed in kilometres per hour without converting",
              "Confusing the conversion factors 3.6 and $1/3.6$",
            ],
            realLifeLink:
              "Speed, distance and time calculations support journey planning on Kenyan roads and interpreting travel schedules.",
          },
          principles: [
            {
              kind: "formula",
              title: "Speed",
              statement: "$v=d/t$, where $d$ is distance and $t$ is time.",
            },
            {
              kind: "convention",
              title: "Speed conversion",
              statement: "Multiply m/s by 3.6 to convert to km/h.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-speed-1",
              difficulty: "foundation",
              prompt:
                "A cyclist covers 36 km in 2 hours. Find the average speed.",
              answer: {
                type: "mcq",
                options: [
                  "$18\\text{ km/h}$",
                  "$72\\text{ km/h}$",
                  "$34\\text{ km/h}$",
                  "$18\\text{ h/km}$",
                ],
                correctIndex: 0,
              },
              finalAnswer: "$18\\text{ km/h}$",
              workings: [
                {
                  working: "$v=36/2=18\\text{ km/h}$",
                  reasoning: "Average speed is distance divided by time.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-speed-2",
              difficulty: "standard",
              prompt:
                "A vehicle travels at $72\\text{ km/h}$ for 2.5 hours. How far does it travel?",
              answer: { type: "numeric", value: 180, unit: "km" },
              finalAnswer: "$180\\text{ km}$",
              workings: [
                {
                  working: "$d=vt$",
                  reasoning:
                    "Rearrange speed equals distance divided by time to find distance.",
                  marks: "M1",
                },
                {
                  working: "$d=72\\times2.5=180\\text{ km}$",
                  reasoning:
                    "Multiply the speed by the travel time in compatible units.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-speed-3",
              difficulty: "standard",
              prompt: "Convert $15\\text{ m/s}$ to kilometres per hour.",
              answer: { type: "numeric", value: 54, unit: "km/h" },
              finalAnswer: "$54\\text{ km/h}$",
              workings: [
                {
                  working: "$15\\times3.6$",
                  reasoning:
                    "Multiply metres per second by 3.6 to convert to kilometres per hour.",
                  marks: "M1",
                },
                {
                  working: "$54\\text{ km/h}$",
                  reasoning: "Evaluate the conversion.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-speed-4",
              difficulty: "advanced",
              prompt:
                "A matatu travels 120 km in 2 hours, stops for 30 minutes, then travels another 60 km in 1 hour. Find its average speed for the entire elapsed time including the stop.",
              answer: {
                type: "numeric",
                value: 51.4285714286,
                tolerance: 0.02,
                unit: "km/h",
              },
              finalAnswer: "$51.4\\text{ km/h}$ (to 3 significant figures)",
              workings: [
                {
                  working: "Total distance $=120+60=180$ km",
                  reasoning:
                    "Average speed uses the complete journey distance.",
                  marks: "M1",
                },
                {
                  working: "Total time $=2+0.5+1=3.5$ h",
                  reasoning:
                    "Include the stop because the question asks for elapsed time including the stop.",
                  marks: "M1",
                },
                {
                  working: "$v=180/3.5\\approx51.4\\text{ km/h}$",
                  reasoning:
                    "Divide total distance by total elapsed time and round to 3 significant figures.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "money",
      title: "Money",
      description:
        "Convert currencies and calculate import duty, excise duty and value added tax in everyday financial situations.",
      concepts: [
        makeConcept({
          slug: "currency-conversion-and-taxes",
          title: "Currency conversion and taxes",
          summary:
            "Use stated exchange rates and tax percentages to calculate converted amounts, duties and value added tax.",
          lesson: {
            objectives: [
              "Convert between Kenyan shillings and a foreign currency using an exchange rate",
              "Calculate import duty, excise duty and value added tax on stated taxable values",
              "Interpret total cost after applicable charges",
            ],
            explanation: [
              "An exchange rate states the value of one currency in another. If KSh 1 equals a stated number of units of foreign currency, multiply to convert shillings to that currency and divide for the reverse conversion.",
              "A percentage tax is calculated as the percentage of the taxable amount. For example, a stated 16% VAT rate on KSh 2,000 gives $0.16\\times2\\,000=320$ KSh VAT.",
              "Read the question carefully to identify the taxable base. Add a tax to the original price only when asked for the total payable; import duty, excise duty and VAT may have different stated bases and rates.",
            ],
            keyFacts: [
              {
                title: "Currency conversion",
                statement:
                  "Use the given exchange rate and its reciprocal for the reverse conversion.",
              },
              {
                title: "Percentage tax",
                statement:
                  "$\\text{tax}=\\frac{r}{100}\\times\\text{taxable amount}$",
              },
              {
                title: "Amount payable",
                statement:
                  "$\\text{total} = \\text{price} + \\text{applicable taxes}$",
              },
            ],
            workedExample: {
              problem:
                "If KSh 1 exchanges for 0.0065 US dollars, convert KSh 20,000 to US dollars.",
              steps: [
                "Multiply the shillings by 0.0065.",
                "$20\\,000\\times0.0065=130$.",
              ],
              answer: "USD 130",
            },
            commonMistakes: [
              "Multiplying by the exchange rate when the reverse conversion requires division",
              "Using a percentage as a whole number rather than dividing by 100",
              "Adding a tax twice or applying it to the wrong base",
            ],
            realLifeLink:
              "Currency and tax calculations help consumers interpret receipts, compare prices and understand cross-border purchases.",
          },
          principles: [
            {
              kind: "convention",
              title: "Exchange rate",
              statement:
                "A conversion uses the stated value of one currency in the other; reverse conversion uses the reciprocal operation.",
            },
            {
              kind: "formula",
              title: "Tax",
              statement:
                "$\\text{tax}=(\\text{rate}/100)\\times\\text{taxable amount}$.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-money-1",
              difficulty: "foundation",
              prompt:
                "If KSh 1 exchanges for USD 0.007, how many USD are equivalent to KSh 10,000?",
              answer: {
                type: "mcq",
                options: ["USD 70", "USD 700", "USD 1,428.57", "USD 7"],
                correctIndex: 0,
              },
              finalAnswer: "USD 70",
              workings: [
                {
                  working: "$10\\,000\\times0.007=70$",
                  reasoning:
                    "Multiply the Kenyan shilling amount by the stated US dollar value per shilling.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-money-2",
              difficulty: "standard",
              prompt:
                "At an exchange rate of USD 1 = KSh 130, how many USD can be exchanged for KSh 26,000?",
              answer: { type: "numeric", value: 200, unit: "USD" },
              finalAnswer: "USD 200",
              workings: [
                {
                  working: "$26\\,000\\div130$",
                  reasoning:
                    "Divide the shilling amount by shillings per US dollar.",
                  marks: "M1",
                },
                {
                  working: "$200$",
                  reasoning: "KSh 26,000 buys 200 US dollars at this rate.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-money-3",
              difficulty: "standard",
              prompt:
                "A locally produced drink has a taxable value of KSh 250 per bottle. If the stated excise duty rate is 10%, calculate the excise duty on one bottle.",
              answer: { type: "numeric", value: 25, unit: "KSh" },
              finalAnswer: "KSh 25",
              workings: [
                {
                  working: "$\\text{Excise duty}=\\frac{10}{100}\\times250$",
                  reasoning:
                    "Excise duty is calculated from the stated taxable value at the given rate.",
                  marks: "M1",
                },
                {
                  working: "$\\text{Excise duty}=25$",
                  reasoning:
                    "Evaluate the percentage amount in Kenyan shillings.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-money-4",
              difficulty: "advanced",
              prompt:
                "An imported bicycle has a customs value of KSh 40,000. Import duty is 10% of the customs value, and VAT is 16% of the sum of the customs value and import duty. Find the total cost including both taxes.",
              answer: { type: "numeric", value: 51040, unit: "KSh" },
              finalAnswer: "KSh 51,040",
              workings: [
                {
                  working: "Import duty $=0.10\\times40\\,000=4\\,000$",
                  reasoning: "Apply the import duty rate to the customs value.",
                  marks: "M1",
                },
                {
                  working:
                    "VAT base $=40\\,000+4\\,000=44\\,000$; VAT $=0.16\\times44\\,000=7\\,040$",
                  reasoning:
                    "The question defines VAT on the value after import duty.",
                  marks: "M1",
                },
                {
                  working: "Total $=40\\,000+4\\,000+7\\,040=51\\,040$",
                  reasoning: "Add the customs value and each tax exactly once.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "approximations-and-errors",
      title: "Approximations and Errors",
      description:
        "Estimate and round measurements, compare estimates with actual values, and calculate absolute and percentage error.",
      concepts: [
        makeConcept({
          slug: "rounding-and-percentage-error",
          title: "Rounding, estimation and percentage error",
          summary:
            "Round quantities to a required place value and quantify measurement error relative to the actual value.",
          lesson: {
            objectives: [
              "Round measurements to a stated number of significant figures or decimal places",
              "Find the absolute error by comparing an estimate with an actual value",
              "Calculate percentage error using the actual value",
            ],
            explanation: [
              "An approximation is a value close to the exact or measured value. When rounding, inspect the digit immediately after the last digit to be kept: 5 or more rounds up; 4 or less leaves the retained digit unchanged.",
              "Absolute error is the magnitude of the difference between an estimate and the actual measurement. The actual value is the reference, so the error is not signed.",
              "Percentage error compares absolute error with the actual value: divide the absolute error by the actual value and multiply by 100%. State the result as a percentage and round as requested.",
            ],
            keyFacts: [
              {
                title: "Absolute error",
                statement:
                  "$\\text{absolute error}=|\\text{estimate}-\\text{actual value}|$",
              },
              {
                title: "Percentage error",
                statement:
                  "$\\text{percentage error}=\\frac{\\text{absolute error}}{\\text{actual value}}\\times100\\%$",
              },
            ],
            workedExample: {
              problem:
                "A length is estimated as 49 cm, but its actual measured length is 50 cm. Find the percentage error.",
              steps: [
                "Absolute error $=|49-50|=1$ cm.",
                "Percentage error $=\\frac{1}{50}\\times100\\%$.",
                "Percentage error $=2\\%$.",
              ],
              answer: "$2\\%$",
            },
            commonMistakes: [
              "Dividing the error by the estimate rather than the actual value",
              "Giving a negative error when only its magnitude is required",
              "Rounding before completing the calculation and changing the result unnecessarily",
            ],
            realLifeLink:
              "Understanding estimation error helps check weighing scales, construction measurements, fuel quantities and consumer purchases.",
          },
          principles: [
            {
              kind: "convention",
              title: "Rounding",
              statement:
                "The next digit determines whether the last retained digit stays the same or increases by one.",
            },
            {
              kind: "definition",
              title: "Absolute error",
              statement:
                "Absolute error is the non-negative magnitude of estimate minus actual value.",
            },
            {
              kind: "formula",
              title: "Percentage error",
              statement:
                "$\\frac{\\text{absolute error}}{\\text{actual value}}\\times100\\%$.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-error-1",
              difficulty: "foundation",
              prompt: "Round 7,486 to the nearest hundred.",
              answer: {
                type: "mcq",
                options: ["7,400", "7,500", "7,480", "8,000"],
                correctIndex: 1,
              },
              finalAnswer: "7,500",
              workings: [
                {
                  working: "The hundreds digit is 4 and the tens digit is 8.",
                  reasoning:
                    "The next digit, 8, is at least 5, so increase the hundreds digit by one.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-error-2",
              difficulty: "standard",
              prompt:
                "An estimated mass is 2.35 kg and the actual mass is 2.40 kg. Find the absolute error.",
              answer: { type: "numeric", value: 0.05, unit: "kg" },
              finalAnswer: "$0.05\\text{ kg}$",
              workings: [
                {
                  working: "$|2.35-2.40|=0.05$ kg",
                  reasoning:
                    "Absolute error is the non-negative difference between estimate and actual value.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-error-3",
              difficulty: "standard",
              prompt:
                "The actual length of a board is 80 cm and its estimated length is 76 cm. Find the percentage error.",
              answer: { type: "numeric", value: 5, unit: "%" },
              finalAnswer: "$5\\%$",
              workings: [
                {
                  working: "Absolute error $=|76-80|=4$ cm",
                  reasoning: "Find the magnitude of the difference first.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{4}{80}\\times100\\%=5\\%$",
                  reasoning:
                    "Divide by the actual value and convert the fraction to a percentage.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-error-4",
              difficulty: "advanced",
              prompt:
                "A learner estimates the volume of a container as $1.8\\text{ L}$. Its measured actual capacity is $2.0\\text{ L}$. Calculate the percentage error and give your answer to 1 decimal place.",
              answer: {
                type: "numeric",
                value: 10,
                tolerance: 0.05,
                unit: "%",
              },
              finalAnswer: "$10.0\\%$",
              workings: [
                {
                  working: "Absolute error $=|1.8-2.0|=0.2$ L",
                  reasoning:
                    "Compare estimate with actual capacity using the magnitude of the difference.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{0.2}{2.0}\\times100\\%=10.0\\%$",
                  reasoning:
                    "Percentage error is measured relative to the actual capacity, then rounded to 1 decimal place.",
                  marks: "M1",
                },
                {
                  working: "Percentage error $=10.0\\%$",
                  reasoning: "State the rounded percentage with its unit.",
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
