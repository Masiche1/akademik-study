import type { SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  ring,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* Grade 10 Physics, Strand 1: Mechanics and Thermal Physics (part B).
 * Sub-strands: temperature and thermal expansion, moments and equilibrium,
 * energy, work, power and machines. g = 10 N/kg. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/** Frozen metre rule for questions; the readout is hidden so it cannot give the answer away. */
const momentsQ = (
  leftForce: number,
  leftDistance: number,
  rightForce: number,
  rightDistance: number,
) =>
  sim(
    {
      kind: "moments",
      leftForce,
      leftDistance,
      rightForce,
      rightDistance,
      hideResult: true,
    },
    { interactive: false },
  );

/* ================================================================== */
/* 1. Temperature and thermal expansion                                */
/* ================================================================== */

const fixedPointsTable = table(
  ["Fixed point", "Celsius scale", "Kelvin scale"],
  [
    ["Pure melting ice (lower fixed point)", "0 °C", "273 K"],
    ["Steam above boiling water (upper fixed point)", "100 °C", "373 K"],
  ],
  "Fixed points of the two scales",
  "K = °C + 273 on every point of the scale.",
);

const scalesAndThermometers = makeConcept({
  slug: "temperature-scales-and-thermometers",
  title: "Temperature scales and thermometers",
  summary:
    "Convert between Celsius and Kelvin, and describe the liquid-in-glass, clinical and Six's thermometers.",
  lesson: {
    objectives: [
      "Define temperature and state the lower and upper fixed points of the Celsius scale",
      "Convert between degrees Celsius and kelvin using $K=^\\circ C+273$",
      "Describe the laboratory, clinical and Six's thermometers and state what each is used for",
      "Compare mercury and alcohol as thermometric liquids",
    ],
    explanation: [
      "Temperature tells us how hot or cold an object is. It is a measure of the average kinetic energy of the particles in the object, not of the amount of heat it holds. A small cup of tea can be at a higher temperature than a large lake, even though the lake holds far more heat.",
      "A thermometer uses a property that changes steadily with temperature, such as the length of a liquid thread. The scale is made using two fixed points. The lower fixed point is the temperature of pure melting ice, 0 °C. The upper fixed point is the temperature of steam above water boiling at normal pressure, 100 °C. The distance between them is divided into 100 equal degrees.",
      "The SI unit of temperature is the kelvin (K). The Kelvin scale starts at absolute zero, the lowest possible temperature, which is about -273 °C. A change of 1 K is the same size as a change of 1 °C, so $K=^\\circ C+273$ and $^\\circ C=K-273$. Water freezes at 273 K and boils at 373 K.",
      "In a liquid-in-glass (laboratory) thermometer, the liquid in the bulb expands and rises up a narrow tube when heated. Mercury is silvery and easy to see, conducts heat well so it responds quickly, and does not wet the glass, but it freezes at -39 °C. Alcohol (dyed red) is cheaper and suits very cold places because it freezes at -115 °C, but it boils at only 78 °C and wets the glass.",
      "A clinical thermometer measures body temperature over a short range of about 35 °C to 42 °C. It has a narrow constriction (kink) just above the bulb, which stops the mercury thread from falling back when the thermometer is removed, so the reading can be taken calmly. It is reset by shaking. A Six's thermometer records the maximum and minimum temperatures over a period, for example in a greenhouse. Its steel indices are pushed by mercury in a U-tube and are reset with a magnet.",
    ],
    keyFacts: [
      {
        title: "Kelvin and Celsius",
        statement:
          "$K=^\\circ C+273$. Ice melts at 273 K and water boils at 373 K.",
      },
      {
        title: "Clinical thermometer",
        statement:
          "Has a constriction above the bulb so the mercury stays at the highest value reached.",
      },
      {
        title: "Six's thermometer",
        statement:
          "Records the maximum and minimum temperatures using steel indices in a U-tube.",
      },
    ],
    workedExample: {
      problem:
        "The temperature in a greenhouse in Naivasha is 25 °C. Express it in kelvin.",
      diagram: fixedPointsTable,
      steps: ["Use $K=^\\circ C+273$.", "$K=25+273$", "$K=298$"],
      answer: "298 K",
    },
    commonMistakes: [
      "Adding or subtracting 273 in the wrong direction, for example writing 27 °C as -246 K",
      "Writing the unit as °K instead of K (kelvin has no degree sign)",
      "Thinking a clinical thermometer can be used to measure boiling water, since its range is only about 35 °C to 42 °C",
    ],
    realLifeLink:
      "A nurse at a Kisumu health centre shakes down a clinical thermometer before taking a child's temperature. Farmers on the slopes of Mount Kenya use Six's thermometers to check how cold a greenhouse gets at night.",
    diagrams: [
      fixedPointsTable,
      table(
        ["Thermometer", "Special feature", "Use"],
        [
          [
            "Laboratory",
            "Long scale, about -10 °C to 110 °C",
            "General experiments",
          ],
          ["Clinical", "Constriction above the bulb", "Body temperature"],
          [
            "Six's",
            "Steel indices in a U-tube",
            "Maximum and minimum temperature",
          ],
        ],
        "Three liquid-in-glass thermometers",
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Kelvin scale", statement: "$K=^\\circ C+273$." },
    {
      kind: "definition",
      title: "Fixed points",
      statement:
        "Lower fixed point 0 °C (pure melting ice), upper fixed point 100 °C (steam at normal pressure).",
    },
  ],
  questions: [
    vq({
      key: "phy10-temp-1",
      difficulty: "foundation",
      prompt:
        "The table shows the fixed points of water. What is the boiling point of water on the Kelvin scale (the cell marked ?)?",
      diagram: table(
        ["Fixed point", "Celsius scale", "Kelvin scale"],
        [
          ["Melting ice", "0 °C", "273 K"],
          ["Boiling water", "100 °C", "?"],
        ],
      ),
      answer: num(373, "K"),
      finalAnswer: "373 K",
      steps: [
        s("$K=100+273$", "Add 273 to the Celsius value.", "M1"),
        s("$K=373$", "State the answer with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-temp-2",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the special feature of a clinical thermometer (the cell marked ?)?",
      diagram: table(
        ["Thermometer", "Special feature", "Use"],
        [
          ["Laboratory", "Long scale", "General experiments"],
          ["Clinical", "?", "Body temperature"],
          [
            "Six's",
            "Steel indices in a U-tube",
            "Maximum and minimum temperature",
          ],
        ],
      ),
      answer: mcq(
        [
          "A constriction in the tube above the bulb",
          "Two bulbs filled with alcohol",
          "A very wide bore",
          "Steel indices pushed by mercury",
        ],
        0,
      ),
      finalAnswer: "A constriction in the tube above the bulb",
      steps: [
        s(
          "Constriction stops the mercury returning to the bulb",
          "The thread stays at the highest temperature reached.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-3",
      difficulty: "standard",
      prompt:
        "The table shows the afternoon temperature in Mombasa in kelvin. Express it in degrees Celsius.",
      diagram: table(
        ["Place", "Temperature"],
        [
          ["Mombasa, afternoon", "308 K"],
          ["Nairobi, afternoon", "295 K"],
        ],
      ),
      answer: num(35, "°C"),
      finalAnswer: "35 °C",
      steps: [
        s("$^\\circ C=K-273$", "Subtract 273 from the kelvin value.", "M1"),
        s("$^\\circ C=308-273=35$", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-temp-4",
      difficulty: "standard",
      prompt:
        "At night the temperature near the summit of Mount Kenya falls to -13 °C. Express this temperature in kelvin.",
      answer: num(260, "K"),
      finalAnswer: "260 K",
      steps: [
        s("$K=^\\circ C+273$", "Use the conversion formula.", "M1"),
        s("$K=-13+273=260$", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-temp-5",
      difficulty: "standard",
      prompt:
        "A nurse takes a child's temperature with a clinical thermometer. One step in the method is missing (marked ?). Which step completes it?",
      diagram: flow("Taking a temperature with a clinical thermometer", [
        [
          "Shake the thermometer",
          "Shake it so the mercury thread falls below 35 °C.",
          "thermometer",
        ],
        [
          "Place the bulb under the tongue",
          "Hold the bulb firmly in the mouth or under the armpit.",
        ],
        ["?"],
        [
          "Read the thermometer",
          "Read the end of the mercury thread while holding the thermometer level with the eye.",
        ],
      ]),
      answer: mcq(
        [
          "Wait about one minute for the thread to stop rising",
          "Dip the bulb in boiling water",
          "Cool the bulb under a tap at once",
          "Hold a magnet beside the tube",
        ],
        0,
      ),
      finalAnswer: "Wait about one minute for the thread to stop rising",
      steps: [
        s(
          "Bulb must reach the body temperature",
          "The mercury needs time to expand fully.",
          "B1",
        ),
        s("Then the reading is taken", "Wait before reading.", "B1"),
      ],
    }),
    vq({
      key: "phy10-temp-6",
      difficulty: "advanced",
      prompt:
        "The table gives readings of the mercury thread of an uncalibrated thermometer. Find the temperature when the thread is 7.0 cm long.",
      diagram: table(
        ["Condition", "Length of thread"],
        [
          ["Pure melting ice (0 °C)", "2.0 cm"],
          ["Steam (100 °C)", "22.0 cm"],
          ["Unknown temperature", "7.0 cm"],
        ],
      ),
      answer: num(25, "°C"),
      finalAnswer: "25 °C",
      steps: [
        s(
          "Length between fixed points = 22.0 - 2.0 = 20.0 cm",
          "This length represents 100 °C.",
          "B1",
        ),
        s(
          "Length above 0 °C = 7.0 - 2.0 = 5.0 cm",
          "Subtract the ice-point length.",
          "M1",
        ),
        s(
          "$\\theta=\\frac{5.0}{20.0}\\times100=25$ °C",
          "Proportion of the full range.",
          "A1",
        ),
      ],
    }),
  ],
});

const bimetallicRing = ring(
  "How the thermostat in an electric iron works",
  [
    [
      "Heater warms the iron",
      "Current flows through the heating element and the iron gets hot.",
      "plug",
    ],
    [
      "Bimetallic strip bends",
      "The brass side expands more than the iron side, so the strip curves away from the brass.",
      "thermometer",
    ],
    [
      "Contacts separate",
      "The bending strip pulls the contacts apart, so the circuit is broken.",
      "warning",
    ],
    ["Iron cools", "With no current, the iron loses heat to the air.", "snow"],
    [
      "Strip straightens",
      "The strip cools and straightens, so the contacts touch again and the cycle repeats.",
      "check",
    ],
  ],
  {
    centre: "Thermostat",
    caption:
      "The thermostat keeps the temperature almost constant by switching the heater on and off.",
  },
);

const expansionOfMatter = makeConcept({
  slug: "expansion-of-solids-liquids-and-gases",
  title: "Expansion of solids, liquids and gases",
  summary:
    "Explain thermal expansion using particles, compare solids, liquids and gases, and describe the bimetallic strip and its uses.",
  lesson: {
    objectives: [
      "Explain thermal expansion in terms of the movement of particles",
      "Compare the expansion of solids, liquids and gases for the same temperature rise",
      "Describe how a bimetallic strip bends and how it is used in a thermostat",
      "Explain why gaps are left in railway lines and bridges",
    ],
    explanation: [
      "When a substance is heated its particles gain kinetic energy and vibrate or move more vigorously. They push slightly further apart, so the substance takes up more space. This increase in size is thermal expansion. On cooling the particles slow down, move closer together and the substance contracts. The particles themselves do not get bigger.",
      "Gases expand the most, liquids expand less and solids expand the least for the same temperature rise. In a gas the particles are far apart and have almost no forces holding them together. In a solid the particles are packed closely and held by strong forces, so they can only move a little further apart. The expansion of a solid increases with its original length and the size of the temperature rise, and it also depends on the material.",
      "Different solids expand by different amounts. When 1 m of iron is heated through 100 °C it grows by about 1.2 mm, while brass grows by about 1.9 mm and aluminium by about 2.3 mm. A bimetallic strip is made of two different metals, such as brass and iron, joined firmly together. When heated, the metal that expands more (brass) becomes longer, so the strip bends with that metal on the outside of the curve. On cooling below room temperature the strip bends the opposite way.",
      "A thermostat uses a bimetallic strip as a switch. In an electric iron or kettle the strip carries current to the heater through a pair of contacts. When the iron is hot enough the strip bends and opens the contacts, cutting off the current. As it cools the strip straightens and the contacts close again. A control screw adjusts how far the strip must bend, which sets the temperature. Fire alarms and car indicator flashers also use bimetallic strips.",
      "Expansion must be allowed for in engineering. Gaps are left between lengths of railway line, such as on the Mombasa to Nairobi railway, and expansion joints are built into bridges so that metal and concrete do not buckle on hot days. Overhead power lines are hung slightly slack so they do not snap when they contract in the cold. A glass thermometer works because liquids expand, and a thick glass jar may crack if hot water is poured in, because the inner surface expands before the outer surface.",
    ],
    keyFacts: [
      {
        title: "Order of expansion",
        statement:
          "For the same temperature rise, gases expand most, then liquids, then solids.",
      },
      {
        title: "Bimetallic strip",
        statement:
          "Two metals joined together bend on heating because one expands more; the metal that expands more is on the outside of the curve.",
      },
      {
        title: "Thermostat",
        statement:
          "A bimetallic strip switches the heater off when a set temperature is reached and on again when it cools.",
      },
    ],
    workedExample: {
      problem:
        "A bimetallic strip has brass on its left face and iron on its right face. It is heated. Which way does it bend? Brass expands more than iron.",
      diagram: table(
        ["Metal", "Expansion of 1 m for 100 °C rise"],
        [
          ["Iron", "1.2 mm"],
          ["Copper", "1.7 mm"],
          ["Brass", "1.9 mm"],
          ["Aluminium", "2.3 mm"],
        ],
      ),
      steps: [
        "Brass expands more than iron, so the brass side becomes longer than the iron side.",
        "The longer side must be on the outside of the curve.",
        "The strip bends towards the iron side (to the right).",
      ],
      answer: "It bends towards the iron side",
    },
    commonMistakes: [
      "Saying the particles themselves expand when heated; they only move further apart",
      "Saying the strip bends towards the metal that expands more (it bends away from it)",
      "Thinking solids expand more than gases because they are bigger",
    ],
    realLifeLink:
      "The thermostat in an electric kettle or flat iron clicks off when the water boils or the iron is hot. Railway workers on the Standard Gauge Railway leave small gaps so that the steel rails do not bend under the Kenyan midday sun.",
    diagrams: [
      bimetallicRing,
      table(
        ["State", "Particle spacing", "Relative expansion"],
        [
          ["Solid", "Very close", "Smallest"],
          ["Liquid", "Close", "Larger"],
          ["Gas", "Far apart", "Largest"],
        ],
        "Expansion of the three states of matter",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Thermal expansion",
      statement:
        "Heating makes particles move further apart; gases expand most and solids least.",
    },
    {
      kind: "property",
      title: "Bimetallic strip",
      statement:
        "The metal with the larger expansion is on the outside of the curve when heated.",
    },
  ],
  questions: [
    vq({
      key: "phy10-temp-7",
      difficulty: "foundation",
      prompt:
        "The table compares the three states of matter. For the same rise in temperature, which state expands most (the cell marked ?)?",
      diagram: table(
        ["State", "Particle spacing", "Expansion"],
        [
          ["Solid", "Very close", "Smallest"],
          ["Liquid", "Close", "Larger"],
          ["Gas", "Far apart", "?"],
        ],
      ),
      answer: mcq(["Smallest", "Larger", "Largest", "None"], 2),
      finalAnswer: "Largest",
      steps: [
        s(
          "Particles in a gas are far apart with weak forces",
          "They are free to spread out most.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-8",
      difficulty: "foundation",
      prompt: "Why are small gaps left between lengths of railway line?",
      answer: mcq(
        [
          "To make the train run faster",
          "To allow the rails to expand in hot weather without buckling",
          "To save steel",
          "To allow the rails to contract in hot weather",
        ],
        1,
      ),
      finalAnswer:
        "To allow the rails to expand in hot weather without buckling",
      steps: [
        s(
          "Metals expand when heated",
          "In hot weather the rails get longer.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-9",
      difficulty: "standard",
      prompt:
        "A bimetallic strip is made of iron and brass joined together. Use the table to decide which way it bends when heated.",
      diagram: table(
        ["Metal", "Expansion of 1 m for 100 °C rise"],
        [
          ["Iron", "1.2 mm"],
          ["Brass", "1.9 mm"],
        ],
      ),
      answer: mcq(
        [
          "Towards the brass",
          "Towards the iron",
          "It does not bend",
          "It twists",
        ],
        1,
      ),
      finalAnswer: "Towards the iron",
      steps: [
        s(
          "Brass expands more than iron",
          "From the table 1.9 mm is greater than 1.2 mm.",
          "B1",
        ),
        s(
          "Brass is on the outside of the curve, so the strip bends towards the iron",
          "The longer side forms the outside.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-10",
      difficulty: "standard",
      prompt:
        "The cycle shows how a thermostat in an electric iron works. Which stage completes the cycle (the stage marked ?)?",
      diagram: ring(
        "Thermostat in an electric iron",
        [
          [
            "Heater warms the iron",
            "Current flows through the heating element.",
          ],
          ["Bimetallic strip bends", "The strip curves as it is heated."],
          ["?"],
          ["Iron cools", "With no current the iron loses heat."],
          [
            "Strip straightens and contacts close",
            "The heater switches on again.",
          ],
        ],
        { centre: "Thermostat" },
      ),
      answer: mcq(
        [
          "Contacts separate and the current is cut off",
          "Contacts join and more current flows",
          "The strip melts",
          "The iron explodes",
        ],
        0,
      ),
      finalAnswer: "Contacts separate and the current is cut off",
      steps: [
        s(
          "Bent strip pulls the contacts apart",
          "The circuit is broken.",
          "B1",
        ),
        s(
          "So the iron stops heating and cools",
          "This matches the next stage.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-11",
      difficulty: "standard",
      prompt:
        "Name the device, containing a bimetallic strip, that automatically switches off the heater of an electric kettle when the water is hot enough.",
      answer: text("thermostat", "a thermostat", "the thermostat"),
      finalAnswer: "Thermostat",
      steps: [
        s(
          "Thermostat",
          "A bimetallic strip is used as a temperature-controlled switch.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-12",
      difficulty: "advanced",
      prompt:
        "The table shows how much 1 m of iron expands when heated through 100 °C. A steel-like iron rail 15 m long is heated through 100 °C. By how many millimetres does it expand? (Expansion is proportional to length.)",
      diagram: table(
        ["Metal", "Expansion of 1 m for 100 °C rise"],
        [
          ["Iron", "1.2 mm"],
          ["Brass", "1.9 mm"],
        ],
      ),
      answer: num(18, "mm"),
      finalAnswer: "18 mm",
      steps: [
        s(
          "Expansion is proportional to length",
          "15 m expands 15 times as much as 1 m.",
          "B1",
        ),
        s("$15\\times1.2$", "Multiply the expansion of 1 m by 15.", "M1"),
        s("$=18$ mm", "State the answer with the unit.", "A1"),
      ],
    }),
  ],
});

const densityTable = table(
  ["Temperature", "Density of water (kg/m³)"],
  [
    ["0 °C", "999.8"],
    ["2 °C", "999.9"],
    ["4 °C", "1000.0"],
    ["6 °C", "999.9"],
    ["8 °C", "999.9"],
    ["10 °C", "999.7"],
  ],
  "Density of water near 4 °C",
);

const anomalousWater = makeConcept({
  slug: "anomalous-expansion-of-water",
  title: "Anomalous expansion of water",
  summary:
    "Explain why water is densest at 4 °C, why ice floats and why lakes freeze from the top.",
  lesson: {
    objectives: [
      "Describe the unusual behaviour of water between 0 °C and 4 °C",
      "State the temperature at which water has maximum density",
      "Explain why ice floats and why the bottom of a frozen pond stays at 4 °C",
      "Give effects of the expansion of water on freezing",
    ],
    explanation: [
      "Most liquids contract steadily as they cool. Water behaves differently. As water is cooled from room temperature it contracts until it reaches 4 °C. Between 4 °C and 0 °C it expands slightly instead of contracting, and when it freezes at 0 °C it expands again by about 9 percent. This unusual behaviour is called the anomalous expansion of water.",
      "Because its volume is smallest at 4 °C, water at 4 °C has the greatest density, about 1000 kg/m³. Water at 0 °C is slightly less dense, and ice, with a density of about 900 kg/m³, is much less dense than water. This is why ice floats with about nine tenths of its volume below the surface.",
      "In a cold country, when a lake cools, the surface water loses heat first, becomes denser and sinks, while warmer water rises. This mixing continues until the whole lake is at 4 °C. As the surface water cools below 4 °C it becomes less dense and stays on top, until it freezes into a layer of ice. Ice is a poor conductor of heat, so it insulates the water below. The bottom of the lake stays at about 4 °C and fish and plants survive the winter.",
      "Freezing water can do a lot of damage. Water in cracks of rocks, in pipes and in a car radiator expands on freezing and can split them. A bottle of water left in a freezer may burst. For this reason, car radiators in cold countries use antifreeze. In Kenya this effect is seen only in tiny amounts, for example frost on high ground near Mount Kenya, but the physics is important in cold parts of the world and also in the study of glaciers on the mountain.",
    ],
    keyFacts: [
      {
        title: "Maximum density",
        statement: "Water has its greatest density, 1000 kg/m³, at 4 °C.",
      },
      {
        title: "Ice",
        statement:
          "Water expands when it freezes, so ice is less dense than water and floats.",
      },
      {
        title: "Frozen lake",
        statement:
          "The water at the bottom of a frozen lake stays at about 4 °C.",
      },
    ],
    workedExample: {
      problem:
        "A block of ice of mass 90 kg, density 900 kg/m³, melts completely into water of density 1000 kg/m³. Find the volume of the ice and the volume of the water.",
      diagram: densityTable,
      steps: [
        "Volume of ice $=\\frac{m}{\\rho}=\\frac{90}{900}=0.10$ m³.",
        "Mass does not change on melting, so the water has mass 90 kg.",
        "Volume of water $=\\frac{90}{1000}=0.09$ m³, so the volume decreases on melting.",
      ],
      answer: "Ice 0.10 m³; water 0.09 m³",
    },
    commonMistakes: [
      "Saying water has its maximum volume at 4 °C (it has its minimum volume and maximum density)",
      "Saying the whole lake freezes solid because the bottom is warmer than the surface",
      "Forgetting that mass stays the same when ice melts; only the volume changes",
    ],
    realLifeLink:
      "A bottle of water left in the freezer of a Nairobi kitchen can crack because the ice takes up more space than the water did. Cold-country lakes freeze from the top, which keeps fish alive below the ice.",
    diagrams: [
      densityTable,
      flow("Why a pond freezes from the top", [
        [
          "Surface water cools",
          "Cold air takes heat from the surface, so the top layer cools.",
          "snow",
        ],
        [
          "Cold water sinks",
          "Water above 4 °C becomes denser as it cools, so it sinks and warmer water rises.",
          "droplet",
        ],
        [
          "Whole pond reaches 4 °C",
          "Mixing continues until all of the water is at 4 °C, its densest state.",
          "thermometer",
        ],
        [
          "Surface cools below 4 °C",
          "Water cooler than 4 °C is less dense, so it stays on top.",
          "layers",
        ],
        [
          "Ice forms on top",
          "A layer of ice forms and insulates the water below, which stays at about 4 °C.",
          "fish",
        ],
      ]),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Anomalous expansion",
      statement:
        "Water contracts on cooling to 4 °C, then expands between 4 °C and 0 °C.",
    },
    {
      kind: "property",
      title: "Maximum density",
      statement: "The density of water is highest (1000 kg/m³) at 4 °C.",
    },
  ],
  questions: [
    vq({
      key: "phy10-temp-13",
      difficulty: "foundation",
      prompt:
        "Study the table. Water has its greatest density at 4 °C. What is the value of the density missing at 4 °C (marked ?)?",
      diagram: table(
        ["Temperature", "Density of water (kg/m³)"],
        [
          ["2 °C", "999.9"],
          ["4 °C", "?"],
          ["6 °C", "999.9"],
        ],
      ),
      answer: mcq(["999.0", "999.9", "1000.0", "998.0"], 2),
      finalAnswer: "1000.0",
      steps: [
        s("Density is greatest at 4 °C", "It must be larger than 999.9.", "B1"),
      ],
    }),
    vq({
      key: "phy10-temp-14",
      difficulty: "foundation",
      prompt: "Why does ice float on water?",
      answer: mcq(
        [
          "Ice is denser than water",
          "Ice is less dense than water",
          "Ice is heavier than water",
          "Ice is colder than water",
        ],
        1,
      ),
      finalAnswer: "Ice is less dense than water",
      steps: [
        s(
          "Water expands on freezing, so ice has a lower density",
          "Same mass, larger volume.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-15",
      difficulty: "standard",
      prompt:
        "Use the table to describe how the volume of a fixed mass of water changes as it is cooled from 8 °C to 4 °C.",
      diagram: densityTable,
      answer: mcq(
        [
          "It decreases",
          "It increases",
          "It stays constant",
          "It first increases then decreases",
        ],
        0,
      ),
      finalAnswer: "It decreases",
      steps: [
        s(
          "Density increases from 999.9 to 1000.0 kg/m³",
          "Read the values in the table.",
          "B1",
        ),
        s(
          "Since $V=\\frac{m}{\\rho}$, the volume decreases",
          "Same mass, higher density.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-16",
      difficulty: "standard",
      prompt:
        "Name the unusual behaviour of water in which it expands as it is cooled from 4 °C to 0 °C.",
      answer: text(
        "anomalous expansion",
        "anomalous expansion of water",
        "the anomalous expansion of water",
        "anomalous expansion of water",
      ),
      finalAnswer: "Anomalous expansion of water",
      steps: [
        s(
          "Anomalous expansion",
          "Water behaves differently from most liquids.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-temp-17",
      difficulty: "standard",
      prompt:
        "A block of ice of mass 90 kg and density 900 kg/m³ melts completely. Find the volume of water formed, if the density of water is 1000 kg/m³.",
      diagram: table(
        ["Substance", "Density (kg/m³)"],
        [
          ["Ice", "900"],
          ["Water", "1000"],
        ],
      ),
      answer: num(0.09, "m³", 0.001),
      finalAnswer: "0.09 m³",
      steps: [
        s("Mass of water = 90 kg", "Mass is unchanged on melting.", "B1"),
        s(
          "$V=\\frac{m}{\\rho}=\\frac{90}{1000}$",
          "Use the density of water.",
          "M1",
        ),
        s("$V=0.09$ m³", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-temp-18",
      difficulty: "advanced",
      prompt:
        "A pond in a very cold country has a layer of ice on top. The flow chart shows how it freezes. What is the temperature of the water at the bottom of the pond, in °C?",
      diagram: flow("A pond freezes", [
        ["Surface water cools", "Cold air cools the top layer."],
        [
          "Cold water sinks",
          "Denser water sinks until the whole pond is at its densest.",
        ],
        [
          "Surface cools below 4 °C",
          "This water is less dense and stays on top.",
        ],
        ["Ice forms on top", "The ice insulates the water below."],
      ]),
      answer: num(4, "°C"),
      finalAnswer: "4 °C",
      steps: [
        s(
          "Water is densest at 4 °C so it sinks to the bottom",
          "Denser water collects at the bottom.",
          "B1",
        ),
        s(
          "The ice layer insulates the pond so the bottom stays at 4 °C",
          "Ice is a poor conductor.",
          "B1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 2. Moments and equilibrium                                          */
/* ================================================================== */

const momentsPrinciple = makeConcept({
  slug: "moment-of-a-force-and-the-principle-of-moments",
  title: "Moment of a force and the principle of moments",
  summary:
    "Calculate the moment of a force and use the principle of moments to find an unknown force or distance.",
  lesson: {
    objectives: [
      "Define the moment of a force and state its SI unit",
      "Calculate moments using $M=F\\times d$ with the perpendicular distance",
      "State the principle of moments",
      "Solve problems on balanced systems such as a see-saw or a metre rule",
    ],
    explanation: [
      "A force can make an object turn about a fixed point called the pivot or fulcrum. The turning effect of a force is called its moment. The moment of a force about a point is the product of the force and the perpendicular distance from the point to the line of action of the force: $M=F\\times d$. Its SI unit is the newton metre (N m). When the distance is in centimetres you may use N cm.",
      "The turning effect is larger when the force is larger or when it acts further from the pivot. This is why a long spanner loosens a stubborn wheel nut on a matatu more easily than a short one, and why the door handle is placed far from the hinges. The distance must be measured at right angles to the line along which the force acts.",
      "Moments turn clockwise or anticlockwise. The principle of moments states that when a body is in equilibrium (balanced), the sum of the clockwise moments about any point is equal to the sum of the anticlockwise moments about the same point. A body in equilibrium also has no resultant force on it.",
      "In the metre rule simulation, a rule is pivoted at its 50 cm mark with a force on each side. It balances when $F_1\\times d_1=F_2\\times d_2$. If the clockwise moment is greater, the right-hand side goes down; if the anticlockwise moment is greater, the left-hand side goes down. If the rule is uniform, its own weight acts at the 50 cm mark, so it creates no moment about the pivot.",
      "If the pivot is not at the centre of a uniform rule, the weight of the rule acts at the centre of the rule, 50 cm mark, and creates a moment about the pivot. This weight must be included in the calculation. The same ideas explain levers such as scissors, a wheelbarrow, a crowbar and a see-saw in a Kisumu playground.",
    ],
    keyFacts: [
      {
        title: "Moment",
        statement:
          "$M=F\\times d$, with d the perpendicular distance from the pivot, unit N m.",
      },
      {
        title: "Principle of moments",
        statement:
          "At equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments.",
      },
      {
        title: "Uniform rule",
        statement:
          "The weight of a uniform rule acts at its centre (the 50 cm mark of a metre rule).",
      },
    ],
    workedExample: {
      problem:
        "A 6 N weight hangs 30 cm to the left of the pivot of a metre rule. A 4 N weight hangs on the right. At what distance must the 4 N weight be placed for the rule to balance?",
      diagram: sim({
        kind: "moments",
        leftForce: 6,
        leftDistance: 30,
        rightForce: 4,
        rightDistance: 45,
      }),
      steps: [
        "Anticlockwise moment $=6\\times30=180$ N cm.",
        "At balance: $4\\times d=180$.",
        "$d=\\frac{180}{4}=45$ cm from the pivot.",
      ],
      answer: "45 cm from the pivot",
    },
    commonMistakes: [
      "Using the distance along the rule from the end instead of the distance from the pivot",
      "Forgetting to convert units so that both moments are in the same unit",
      "Adding clockwise and anticlockwise moments instead of equating them at balance",
    ],
    realLifeLink:
      "A mechanic at a Gikomba garage slips a pipe over a spanner to get a longer handle so that he can loosen a rusty wheel nut with less force. On a see-saw in a Nakuru school, a lighter child sits further from the pivot to balance a heavier one.",
    diagrams: [
      sim(
        {
          kind: "moments",
          leftForce: 10,
          leftDistance: 20,
          rightForce: 8,
          rightDistance: 25,
        },
        { caption: "Change the forces and distances until the rule balances." },
      ),
      img(
        IMG.machines,
        "Examples of levers and other simple machines",
        "Many tools, such as spanners and wheelbarrows, work using moments.",
      ),
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Moment of a force",
      statement: "$M=F\\times d$.",
    },
    {
      kind: "law",
      title: "Principle of moments",
      statement:
        "Sum of clockwise moments = sum of anticlockwise moments at equilibrium.",
    },
  ],
  questions: [
    vq({
      key: "phy10-mom-1",
      difficulty: "foundation",
      prompt:
        "A force of 20 N acts at a perpendicular distance of 0.3 m from a pivot, as in the table. Calculate its moment.",
      diagram: table(
        ["Force", "Perpendicular distance", "Moment"],
        [["20 N", "0.3 m", "?"]],
      ),
      answer: num(6, "N m"),
      finalAnswer: "6 N m",
      steps: [
        s(
          "$M=F\\times d=20\\times0.3$",
          "Multiply force by perpendicular distance.",
          "M1",
        ),
        s("$M=6$ N m", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mom-2",
      difficulty: "foundation",
      prompt: "What is the SI unit of the moment of a force?",
      answer: mcq(
        [
          "Newton (N)",
          "Newton per metre (N/m)",
          "Newton metre (N m)",
          "Joule per second (J/s)",
        ],
        2,
      ),
      finalAnswer: "Newton metre (N m)",
      steps: [
        s(
          "Force (N) multiplied by distance (m) gives N m",
          "From $M=F\\times d$.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-3",
      difficulty: "standard",
      prompt:
        "A metre rule is pivoted at the 50 cm mark. A 10 N force acts 20 cm to the left and a 5 N force acts 40 cm to the right, as shown. Is the rule balanced?",
      diagram: momentsQ(10, 20, 5, 40),
      answer: mcq(
        [
          "Yes, the moments are equal",
          "No, the left side goes down",
          "No, the right side goes down",
          "It cannot be told",
        ],
        0,
      ),
      finalAnswer: "Yes, the moments are equal (200 N cm each)",
      steps: [
        s(
          "Anticlockwise moment $=10\\times20=200$ N cm",
          "Left-hand side.",
          "M1",
        ),
        s(
          "Clockwise moment $=5\\times40=200$ N cm",
          "Right-hand side; the moments are equal so the rule balances.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-4",
      difficulty: "standard",
      prompt:
        "A metre rule is pivoted at the 50 cm mark with an 8 N force 25 cm to the left and a 5 N force 30 cm to the right. Which side of the rule goes down?",
      diagram: momentsQ(8, 25, 5, 30),
      answer: mcq(
        [
          "The left side",
          "The right side",
          "Neither, it balances",
          "Both sides rise",
        ],
        0,
      ),
      finalAnswer: "The left side",
      steps: [
        s(
          "Anticlockwise moment $=8\\times25=200$ N cm; clockwise moment $=5\\times30=150$ N cm",
          "Calculate both moments.",
          "M1",
        ),
        s(
          "Anticlockwise is larger, so the left side goes down",
          "The larger moment wins.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-5",
      difficulty: "standard",
      prompt:
        "A 12 N force acts 15 cm to the left of the pivot of a metre rule. A force F acts 30 cm to the right of the pivot so that the rule balances. Calculate F.",
      diagram: table(
        ["Side of pivot", "Force", "Distance from pivot"],
        [
          ["Left", "12 N", "15 cm"],
          ["Right", "F", "30 cm"],
        ],
      ),
      answer: num(6, "N"),
      finalAnswer: "6 N",
      steps: [
        s(
          "Anticlockwise moment $=12\\times15=180$ N cm",
          "Left-hand side.",
          "M1",
        ),
        s("$F\\times30=180$", "Principle of moments.", "M1"),
        s("$F=6$ N", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mom-6",
      difficulty: "advanced",
      prompt:
        "A uniform metre rule of weight 3 N is pivoted at the 40 cm mark. A weight W is hung at the 10 cm mark so that the rule balances horizontally. Find W.",
      diagram: table(
        ["Item", "Position on rule", "Distance from pivot"],
        [
          ["Pivot", "40 cm mark", "0"],
          ["Weight of rule (3 N)", "50 cm mark", "10 cm"],
          ["Weight W", "10 cm mark", "30 cm"],
        ],
      ),
      answer: num(1, "N"),
      finalAnswer: "1 N",
      steps: [
        s(
          "The weight of the rule acts at the 50 cm mark, 10 cm from the pivot",
          "Uniform rule: weight at the centre.",
          "B1",
        ),
        s(
          "Clockwise moment $=3\\times10=30$ N cm; anticlockwise moment $=W\\times30$",
          "Calculate each side.",
          "M1",
        ),
        s("$W=\\frac{30}{30}=1$ N", "Principle of moments.", "A1"),
      ],
    }),
  ],
});

const equilibriumTree = net(
  "Which state of equilibrium?",
  [
    ["start", "Tilt the object slightly", 0.5, 0.05, "hand"],
    ["q1", "Does it return to its position?", 0.5, 0.35, undefined, "decision"],
    ["stable", "Stable equilibrium", 0.12, 0.75, "check", "result"],
    [
      "q2",
      "Does it stay in the new position?",
      0.78,
      0.65,
      undefined,
      "decision",
    ],
    ["neutral", "Neutral equilibrium", 0.62, 0.95, "scale", "result"],
    ["unstable", "Unstable equilibrium", 0.95, 0.95, "warning", "result"],
  ],
  [
    ["start", "q1"],
    ["q1", "stable", "Yes"],
    ["q1", "q2", "No"],
    ["q2", "neutral", "Yes"],
    ["q2", "unstable", "No"],
  ],
  [
    ["Tilt the object", "Give the object a small push or tilt."],
    [
      "Does it return?",
      "If it returns to its original position it is in stable equilibrium.",
    ],
    [
      "Does it stay in the new position?",
      "If it stays put it is in neutral equilibrium; if it moves further away it is in unstable equilibrium.",
    ],
  ],
  { caption: "A decision chart for the three states of equilibrium." },
);

const centreOfGravity = makeConcept({
  slug: "centre-of-gravity-and-states-of-equilibrium",
  title: "Centre of gravity and states of equilibrium",
  summary:
    "Find the centre of gravity of a lamina, name the three states of equilibrium and explain what makes an object stable.",
  lesson: {
    objectives: [
      "Define the centre of gravity of a body",
      "Describe an experiment to find the centre of gravity of an irregular lamina",
      "Distinguish stable, unstable and neutral equilibrium",
      "State the factors that affect the stability of an object",
    ],
    explanation: [
      "Every part of an object is pulled down by gravity. The centre of gravity is the point where the whole weight of the object appears to act. For a uniform regular object it is at the geometric centre, for example the middle of a metre rule or the centre of a rectangular block. For an irregular shape it can be found by experiment.",
      "To find the centre of gravity of an irregular piece of card (a lamina), make three small holes near its edge. Hang the card freely from a pin through one hole, with a plumb line (a string with a weight) hanging from the same pin. Mark the vertical line of the string on the card. Repeat with the other holes. The lines cross at the centre of gravity, because a freely hanging object always comes to rest with its centre of gravity vertically below the pivot.",
      "An object is in equilibrium when the resultant force and resultant moment on it are zero. There are three states. In stable equilibrium the object returns to its original position after a small tilt; its centre of gravity rises when tilted, like a cone resting on its base. In unstable equilibrium it moves further away after a small tilt; its centre of gravity falls, like a cone balanced on its tip. In neutral equilibrium it stays in the new position after a small displacement; its centre of gravity stays at the same height, like a ball on a table or a cone lying on its side.",
      "Two factors increase stability. First, a low centre of gravity: heavy parts are placed near the bottom, which is why a loaded lorry carrying heavy goods at the bottom is safer than one loaded high. Second, a wide base: an object topples only when the vertical line through its centre of gravity falls outside its base, and a wide base makes this much harder. Racing cars are low and wide, and a Kenyan double-decker bus is tested by tilting it to check how far it can lean before toppling.",
    ],
    keyFacts: [
      {
        title: "Centre of gravity",
        statement:
          "The point through which the whole weight of an object appears to act.",
      },
      {
        title: "Three states",
        statement:
          "Stable (returns), unstable (moves further away) and neutral (stays in the new position).",
      },
      {
        title: "Stability",
        statement: "Increased by a low centre of gravity and a wide base.",
      },
    ],
    workedExample: {
      problem:
        "A ball rests on a flat table. A tiny push moves it a short distance and it stays there. Name the state of equilibrium.",
      steps: [
        "After the small push the ball stays in its new position.",
        "Its centre of gravity stays at the same height.",
        "This is neutral equilibrium.",
      ],
      answer: "Neutral equilibrium",
    },
    commonMistakes: [
      "Saying the centre of gravity is always at the centre of an object, even if it is irregular or unevenly loaded",
      "Mixing up stable and neutral equilibrium",
      "Thinking a wide base alone makes an object stable when the centre of gravity is very high",
    ],
    realLifeLink:
      "A matatu packed with luggage on its roof rack has a high centre of gravity and can overturn on a bend. A wide, low jiko with a heavy base is much harder to knock over than a tall, narrow one.",
    diagrams: [
      equilibriumTree,
      flow("Finding the centre of gravity of an irregular lamina", [
        [
          "Make three holes",
          "Pierce three small holes near the edge of the card.",
          "search",
        ],
        [
          "Hang from a pin",
          "Suspend the card from a pin through one hole so it swings freely.",
          "hand",
        ],
        [
          "Hang a plumb line",
          "Hang a plumb line from the same pin and mark where the string lies on the card.",
          "ruler",
        ],
        [
          "Repeat with the other holes",
          "Do the same with the other two holes to draw three more lines.",
          "cog",
        ],
        [
          "Find the intersection",
          "The lines cross at the centre of gravity of the lamina.",
          "check",
        ],
      ]),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Centre of gravity",
      statement: "The point where the whole weight of a body appears to act.",
    },
    {
      kind: "principle",
      title: "Stability",
      statement:
        "A body topples when the vertical line through its centre of gravity falls outside its base.",
    },
  ],
  questions: [
    vq({
      key: "phy10-mom-7",
      difficulty: "foundation",
      prompt: "What is the centre of gravity of an object?",
      answer: mcq(
        [
          "The point where the whole weight of the object appears to act",
          "The heaviest part of the object",
          "The lowest point of the object",
          "The point where the object is pivoted",
        ],
        0,
      ),
      finalAnswer:
        "The point where the whole weight of the object appears to act",
      steps: [
        s(
          "Definition of centre of gravity",
          "The weight can be thought of as acting at this single point.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-8",
      difficulty: "foundation",
      prompt:
        "The table lists three states of equilibrium of a cone. Complete the missing state (the cell marked ?) for a cone balanced on its tip.",
      diagram: table(
        ["Position of cone", "State of equilibrium"],
        [
          ["Resting on its base", "Stable"],
          ["Lying on its side", "Neutral"],
          ["Balanced on its tip", "?"],
        ],
      ),
      answer: mcq(["Stable", "Neutral", "Unstable", "Static"], 2),
      finalAnswer: "Unstable",
      steps: [
        s(
          "A small tilt makes it fall further from its position",
          "Its centre of gravity falls when it is displaced.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-9",
      difficulty: "standard",
      prompt:
        "Which pair of features makes a lorry loaded with sacks of maize more stable?",
      diagram: table(
        ["Feature", "Effect on the centre of gravity or base"],
        [
          ["Heavy sacks at the bottom", "Lowers the centre of gravity"],
          ["Wide wheelbase", "Widens the base"],
          ["Load piled high", "Raises the centre of gravity"],
        ],
      ),
      answer: mcq(
        [
          "A high centre of gravity and a narrow base",
          "A low centre of gravity and a wide base",
          "A low centre of gravity and a narrow base",
          "A high centre of gravity and a wide base",
        ],
        1,
      ),
      finalAnswer: "A low centre of gravity and a wide base",
      steps: [
        s("Low centre of gravity", "The weight is close to the ground.", "B1"),
        s(
          "Wide base",
          "It takes a bigger tilt to put the centre of gravity outside the base.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-10",
      difficulty: "standard",
      prompt:
        "A student uses a plumb line to find the centre of gravity of a piece of card. One step is missing (marked ?). Which step completes the method?",
      diagram: flow("Finding the centre of gravity of an irregular lamina", [
        ["Make three holes", "Pierce three small holes near the edge."],
        ["Hang from a pin", "Suspend the card from a pin through one hole."],
        [
          "Hang a plumb line and mark it",
          "Mark the vertical line of the string on the card.",
        ],
        ["?"],
        ["Find the intersection", "The lines cross at the centre of gravity."],
      ]),
      answer: mcq(
        [
          "Repeat with the other two holes",
          "Cut the card in half",
          "Weigh the card",
          "Heat the card",
        ],
        0,
      ),
      finalAnswer: "Repeat with the other two holes",
      steps: [
        s(
          "Other holes give other vertical lines",
          "At least two lines are needed to find where they cross.",
          "B1",
        ),
        s(
          "Third line acts as a check",
          "All three lines should cross at one point.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-11",
      difficulty: "standard",
      prompt:
        "A ball resting on a flat table is pushed slightly and stays at its new position. State the type of equilibrium of the ball.",
      diagram: equilibriumTree,
      answer: text("neutral", "neutral equilibrium"),
      finalAnswer: "Neutral equilibrium",
      steps: [
        s(
          "Stays at the new position",
          "On the decision chart the answer to the first question is No and to the second is Yes.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mom-12",
      difficulty: "advanced",
      prompt:
        "A lorry is 2.4 m wide and its centre of gravity is at the middle of its width, 2.0 m above the ground. It begins to topple when the vertical line through the centre of gravity passes the edge of the wheels. Find, to the nearest degree, the angle of tilt at which it topples.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Width of base", "2.4 m"],
          ["Height of centre of gravity", "2.0 m"],
          ["Half the base width", "1.2 m"],
        ],
      ),
      answer: num(31, "degrees", 1),
      finalAnswer: "31 degrees",
      steps: [
        s(
          "$\\tan\\theta=\\frac{1.2}{2.0}=0.6$",
          "The line through the centre of gravity falls on the edge of the base.",
          "M1",
        ),
        s("$\\theta=\\tan^{-1}(0.6)$", "Take the inverse tangent.", "M1"),
        s("$\\theta\\approx31^\\circ$", "Round to the nearest degree.", "A1"),
      ],
    }),
  ],
});

/* ================================================================== */
/* 3. Energy, work, power and machines                                 */
/* ================================================================== */

const masingaNet = (missing: boolean) =>
  net(
    "Energy conversions at a hydroelectric power station",
    [
      ["dam", "Water stored in the dam", 0.12, 0.15, "dam", "store"],
      [
        "pipe",
        missing ? "?" : "Water rushing down the pipe",
        0.45,
        0.15,
        "droplets",
        "process",
      ],
      ["turbine", "Turbine spins", 0.85, 0.15, "cog", "process"],
      ["gen", "Generator", 0.85, 0.65, "zap", "process"],
      ["grid", "KPLC transmission lines", 0.5, 0.85, "plug", "store"],
      ["home", "Homes and factories", 0.12, 0.7, "bulb", "result"],
    ],
    [
      [
        "dam",
        "pipe",
        missing ? "Potential energy changes" : "Potential to kinetic",
      ],
      ["pipe", "turbine", "Kinetic energy"],
      ["turbine", "gen", "Rotational energy"],
      ["gen", "grid", "Electrical energy"],
      ["grid", "home", "Electrical energy"],
    ],
    [
      [
        "Stored water",
        "Water high in the dam has gravitational potential energy.",
        "dam",
      ],
      [
        "Penstock",
        "As the water falls down the pipe its potential energy changes into kinetic energy.",
        "droplets",
      ],
      [
        "Turbine",
        "The moving water strikes the turbine blades and makes the turbine spin.",
        "cog",
      ],
      [
        "Generator",
        "The spinning turbine drives a generator that produces electrical energy.",
        "zap",
      ],
      [
        "Transmission",
        "Power lines carry the electrical energy to homes and factories.",
        "plug",
      ],
    ],
    {
      aspect: 1.7,
      caption:
        "Energy conversions at a hydroelectric power station such as Masinga Dam on the Tana River.",
    },
  );

const energyConversions = makeConcept({
  slug: "forms-of-energy-and-energy-conversions",
  title: "Forms of energy and energy conversions",
  summary:
    "Name forms of energy, describe conversions in everyday devices and a power station, and state the law of conservation of energy.",
  lesson: {
    objectives: [
      "List the main forms of energy and their sources",
      "Describe energy conversions in common devices",
      "Describe the energy conversions in a hydroelectric power station",
      "State the law of conservation of energy and explain wasted energy",
    ],
    explanation: [
      "Energy is the ability to do work. Its SI unit is the joule (J). Energy exists in many forms: mechanical energy (kinetic and potential), heat (thermal), light, sound, electrical, chemical, nuclear and elastic (strain) energy. Kinetic energy is the energy of a moving object. Gravitational potential energy is the energy an object has because of its height. Elastic potential energy is stored in a stretched or compressed spring or a catapult.",
      "Energy can be changed from one form to another. A charcoal jiko converts chemical energy in the charcoal into heat and light. A solar panel converts light into electrical energy. An electric iron converts electrical energy into heat. A loudspeaker converts electrical energy into sound, and a car engine converts chemical energy in fuel into kinetic energy and heat. A dry cell converts chemical energy into electrical energy.",
      "In a hydroelectric power station such as Masinga Dam, water stored behind the dam has gravitational potential energy. As it flows down the pipes this changes into kinetic energy. The moving water turns a turbine, which turns a generator, which produces electrical energy. Wires from KPLC carry the electrical energy to homes and industries, where it is converted again into light, heat and motion.",
      "The law of conservation of energy states that energy can neither be created nor destroyed, but can only be changed from one form to another. The total energy before a conversion is equal to the total energy after it. In every conversion some energy becomes less useful forms, usually heat from friction or resistance. This wasted energy spreads into the surroundings and cannot easily be used again. A filament bulb, for example, gives out only a small fraction of its energy as light and wastes the rest as heat.",
    ],
    keyFacts: [
      { title: "Unit of energy", statement: "The joule (J)." },
      {
        title: "Conservation of energy",
        statement:
          "Energy cannot be created or destroyed; it only changes from one form to another.",
      },
      {
        title: "Wasted energy",
        statement:
          "Some energy is always changed into heat that is not useful, but the total energy stays the same.",
      },
    ],
    workedExample: {
      problem:
        "A filament bulb takes in 100 J of electrical energy each second and gives out 8 J as light. How much energy is wasted as heat each second?",
      steps: [
        "Total energy in = useful energy out + wasted energy.",
        "Wasted energy $=100-8$",
        "Wasted energy $=92$ J each second.",
      ],
      answer: "92 J",
    },
    commonMistakes: [
      "Saying energy is 'used up'; it is changed to other forms and the total stays the same",
      "Confusing the unit of energy (joule) with the unit of power (watt)",
      "Forgetting the heat and sound energy produced in a conversion",
    ],
    realLifeLink:
      "Masinga Dam on the Tana River and the KenGen Gitaru station use falling water to produce a large share of Kenya's electricity. Each KPLC unit you pay for began as stored energy in water.",
    diagrams: [
      masingaNet(false),
      img(
        IMG.energySources,
        "Different sources of energy",
        "Energy sources such as water, wind, sun and fuel.",
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Conservation of energy",
      statement:
        "Energy cannot be created or destroyed, only converted from one form to another.",
    },
    {
      kind: "definition",
      title: "Energy",
      statement: "The ability to do work, measured in joules.",
    },
  ],
  questions: [
    vq({
      key: "phy10-work-1",
      difficulty: "foundation",
      prompt:
        "What energy change takes place in an electric iron when it is switched on?",
      answer: mcq(
        [
          "Electrical to heat",
          "Heat to electrical",
          "Chemical to electrical",
          "Light to heat",
        ],
        0,
      ),
      finalAnswer: "Electrical to heat",
      steps: [
        s(
          "Current flows through a heating element",
          "Electrical energy becomes heat energy.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-work-2",
      difficulty: "foundation",
      prompt:
        "A stretched catapult stores energy. Which form of energy is stored?",
      answer: mcq(
        [
          "Kinetic energy",
          "Elastic potential energy",
          "Sound energy",
          "Nuclear energy",
        ],
        1,
      ),
      finalAnswer: "Elastic potential energy",
      steps: [
        s(
          "Stretched elastic material stores elastic (strain) energy",
          "Energy stored due to a change of shape.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-work-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows the energy conversions at the Masinga hydroelectric power station. The label of one stage is missing (marked ?). What form of energy does the moving water in the pipe have?",
      diagram: masingaNet(true),
      answer: mcq(
        [
          "Kinetic energy",
          "Chemical energy",
          "Elastic potential energy",
          "Nuclear energy",
        ],
        0,
      ),
      finalAnswer: "Kinetic energy",
      steps: [
        s(
          "Water falling down the pipe is moving",
          "A moving object has kinetic energy.",
          "B1",
        ),
        s(
          "Potential energy of the stored water changes to kinetic energy",
          "Matches the arrow leading to the turbine.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-work-4",
      difficulty: "standard",
      prompt: "Which statement is the law of conservation of energy?",
      answer: mcq(
        [
          "Energy can be created but not destroyed",
          "Energy can be destroyed but not created",
          "Energy can neither be created nor destroyed but can change from one form to another",
          "Energy is always used up completely",
        ],
        2,
      ),
      finalAnswer:
        "Energy can neither be created nor destroyed but can change from one form to another",
      steps: [
        s(
          "Statement of the law",
          "The total energy before equals the total energy after.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-work-5",
      difficulty: "standard",
      prompt:
        "The table lists energy conversions in some devices. What conversion takes place in a solar panel (the cell marked ?)?",
      diagram: table(
        ["Device", "Energy conversion"],
        [
          ["Charcoal jiko", "Chemical to heat and light"],
          ["Loudspeaker", "Electrical to sound"],
          ["Solar panel", "?"],
          ["Dry cell", "Chemical to electrical"],
        ],
      ),
      answer: mcq(
        [
          "Light to electrical",
          "Electrical to light",
          "Heat to sound",
          "Chemical to heat",
        ],
        0,
      ),
      finalAnswer: "Light to electrical",
      steps: [
        s(
          "A solar panel absorbs sunlight",
          "Light energy is changed into electrical energy.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-work-6",
      difficulty: "advanced",
      prompt:
        "A filament bulb takes in 100 J of electrical energy each second, as shown. It gives out 8 J as light. Calculate the energy wasted as heat each second.",
      diagram: table(
        ["Energy", "Amount each second"],
        [
          ["Electrical energy in", "100 J"],
          ["Light energy out", "8 J"],
          ["Heat energy wasted", "?"],
        ],
      ),
      answer: num(92, "J"),
      finalAnswer: "92 J",
      steps: [
        s(
          "Energy in = useful energy out + wasted energy",
          "Conservation of energy.",
          "B1",
        ),
        s("Wasted $=100-8$", "Substitute the values.", "M1"),
        s("$=92$ J", "State with the unit.", "A1"),
      ],
    }),
  ],
});

const workPowerTable = table(
  ["Quantity", "Formula", "SI unit"],
  [
    ["Work", "W = F × d", "joule (J)"],
    ["Power", "P = W ÷ t", "watt (W)"],
    ["Kinetic energy", "KE = ½mv²", "joule (J)"],
    ["Potential energy", "PE = mgh", "joule (J)"],
  ],
  "Work, power and energy",
  "Use g = 10 N/kg.",
);

const workPowerEnergy = makeConcept({
  slug: "work-power-kinetic-and-potential-energy",
  title: "Work, power, kinetic and potential energy",
  summary:
    "Calculate work done, power, kinetic energy and gravitational potential energy, and apply conservation of energy.",
  lesson: {
    objectives: [
      "Define work and calculate it using $W=Fd$",
      "Define power and calculate it using $P=\\frac{W}{t}$",
      "Calculate kinetic energy $\\frac{1}{2}mv^2$ and gravitational potential energy $mgh$",
      "Use conservation of energy to solve problems on falling objects",
    ],
    explanation: [
      "Work is done when a force moves an object in the direction of the force. Work done equals the force multiplied by the distance moved in the direction of the force: $W=F\\times d$. The SI unit is the joule (J): 1 J is the work done when a force of 1 N moves an object through 1 m. If the object does not move, for example when you push on a wall, no work is done in the physics sense.",
      "Power is the rate of doing work, or the rate at which energy is converted. $P=\\frac{W}{t}$, where t is the time taken in seconds. Its SI unit is the watt (W), which is 1 joule per second. A kilowatt (kW) is 1000 W. KPLC bills electricity in kilowatt-hours, where 1 kWh is the energy used by a 1 kW appliance in one hour.",
      "Kinetic energy is the energy a body has because of its motion: $KE=\\frac{1}{2}mv^2$, with m in kg and v in m/s. Doubling the speed makes the kinetic energy four times as large. Gravitational potential energy is the energy a body has because of its height above the ground: $PE=mgh$, where $g=10$ N/kg and h is the height in metres.",
      "When an object falls freely, potential energy changes to kinetic energy and, ignoring air resistance, the total mechanical energy stays constant. So the loss in potential energy equals the gain in kinetic energy: $mgh=\\frac{1}{2}mv^2$. The mass cancels, so the speed on landing depends only on the height: $v=\\sqrt{2gh}$.",
      "Work done is also equal to the energy transferred. When a farmer lifts a 20 kg sack of maize 1.5 m onto a cart, the work done equals the gain in potential energy: $20\\times10\\times1.5=300$ J. If this takes 10 s, the power is 30 W.",
    ],
    keyFacts: [
      {
        title: "Work and power",
        statement: "$W=Fd$ (joules); $P=\\frac{W}{t}$ (watts).",
      },
      { title: "Kinetic energy", statement: "$KE=\\frac{1}{2}mv^2$." },
      { title: "Potential energy", statement: "$PE=mgh$, with g = 10 N/kg." },
    ],
    workedExample: {
      problem:
        "A farmer lifts a 20 kg sack of maize through 1.5 m in 10 s. Calculate the work done and the power developed. (g = 10 N/kg)",
      diagram: workPowerTable,
      steps: [
        "Weight of sack $=mg=20\\times10=200$ N.",
        "Work done $=Fd=200\\times1.5=300$ J.",
        "Power $=\\frac{W}{t}=\\frac{300}{10}=30$ W.",
      ],
      answer: "Work 300 J; power 30 W",
    },
    commonMistakes: [
      "Forgetting to use the weight (mg) as the force when lifting an object",
      "Using the whole speed rather than the square of the speed in the kinetic energy formula",
      "Using grams or centimetres without converting to kilograms and metres",
    ],
    realLifeLink:
      "A matatu moving at 20 m/s has much more kinetic energy than one at 10 m/s: four times as much. That is why stopping distances on the Thika road grow so quickly with speed.",
    diagrams: [workPowerTable],
  },
  principles: [
    {
      kind: "formula",
      title: "Work and power",
      statement: "$W=Fd$ and $P=\\frac{W}{t}$.",
    },
    {
      kind: "formula",
      title: "Mechanical energy",
      statement: "$KE=\\frac{1}{2}mv^2$ and $PE=mgh$.",
    },
    {
      kind: "law",
      title: "Conservation of mechanical energy",
      statement:
        "Loss in potential energy equals gain in kinetic energy when there is no friction.",
    },
  ],
  questions: [
    vq({
      key: "phy10-work-7",
      difficulty: "foundation",
      prompt:
        "A force of 50 N moves a box through 4 m in the direction of the force, as in the table. Calculate the work done.",
      diagram: table(
        ["Force", "Distance moved", "Work done"],
        [["50 N", "4 m", "?"]],
      ),
      answer: num(200, "J"),
      finalAnswer: "200 J",
      steps: [
        s("$W=Fd=50\\times4$", "Multiply force by distance.", "M1"),
        s("$W=200$ J", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-8",
      difficulty: "foundation",
      prompt: "What is the SI unit of power?",
      answer: mcq(["Joule", "Watt", "Newton", "Pascal"], 1),
      finalAnswer: "Watt",
      steps: [
        s(
          "Power is work divided by time, so the unit is joule per second = watt",
          "1 W = 1 J/s.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-work-9",
      difficulty: "standard",
      prompt:
        "A water pump does 12 000 J of work in 60 s. Calculate its power.",
      diagram: table(
        ["Work done", "Time taken", "Power"],
        [["12 000 J", "60 s", "?"]],
      ),
      answer: num(200, "W"),
      finalAnswer: "200 W",
      steps: [
        s("$P=\\frac{W}{t}=\\frac{12000}{60}$", "Divide work by time.", "M1"),
        s("$P=200$ W", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-10",
      difficulty: "standard",
      prompt:
        "A matatu of mass 2000 kg travels at 10 m/s. Calculate its kinetic energy.",
      diagram: table(
        ["Mass", "Speed", "Kinetic energy"],
        [["2000 kg", "10 m/s", "?"]],
      ),
      answer: num(100000, "J"),
      finalAnswer: "100 000 J",
      steps: [
        s(
          "$KE=\\frac{1}{2}mv^2=\\frac{1}{2}\\times2000\\times10^2$",
          "Substitute with the square of the speed.",
          "M1",
        ),
        s("$KE=100000$ J", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-11",
      difficulty: "standard",
      prompt:
        "A student of mass 60 kg climbs a flight of stairs 3 m high. Calculate the gain in her gravitational potential energy. (g = 10 N/kg)",
      diagram: table(
        ["Mass", "Height gained", "g"],
        [["60 kg", "3 m", "10 N/kg"]],
      ),
      answer: num(1800, "J"),
      finalAnswer: "1800 J",
      steps: [
        s("$PE=mgh=60\\times10\\times3$", "Substitute the values.", "M1"),
        s("$PE=1800$ J", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-12",
      difficulty: "advanced",
      prompt:
        "A stone of mass 0.5 kg is dropped from a height of 20 m. Ignoring air resistance, find its speed just before it hits the ground. (g = 10 N/kg)",
      diagram: table(
        ["Height", "Potential energy", "Kinetic energy"],
        [
          ["20 m", "100 J", "0 J"],
          ["10 m", "50 J", "50 J"],
          ["0 m", "0 J", "?"],
        ],
      ),
      answer: num(20, "m/s"),
      finalAnswer: "20 m/s",
      steps: [
        s(
          "KE at ground = PE lost $=0.5\\times10\\times20=100$ J",
          "Conservation of energy.",
          "B1",
        ),
        s(
          "$\\frac{1}{2}\\times0.5\\times v^2=100$",
          "Use the kinetic energy formula.",
          "M1",
        ),
        s("$v^2=400$ so $v=20$ m/s", "Take the square root.", "A1"),
      ],
    }),
  ],
});

const machinesTable = table(
  ["Term", "Meaning", "Formula"],
  [
    [
      "Mechanical advantage (MA)",
      "How many times the machine multiplies the effort",
      "MA = load ÷ effort",
    ],
    [
      "Velocity ratio (VR)",
      "Ratio of distances moved",
      "VR = distance moved by effort ÷ distance moved by load",
    ],
    [
      "Efficiency",
      "Useful work out as a percentage of work in",
      "Efficiency = (MA ÷ VR) × 100%",
    ],
  ],
  "Machine terms",
);

const simpleMachines = makeConcept({
  slug: "simple-machines-ma-vr-and-efficiency",
  title: "Simple machines: MA, VR and efficiency",
  summary:
    "Describe levers, pulleys and inclined planes, and calculate mechanical advantage, velocity ratio and efficiency.",
  lesson: {
    objectives: [
      "Describe levers, pulleys and the inclined plane as simple machines",
      "Define mechanical advantage, velocity ratio and efficiency",
      "Calculate MA, VR and efficiency for simple machines",
      "Explain why no machine is 100 percent efficient",
    ],
    explanation: [
      "A machine is a device that makes work easier by changing the size or direction of a force. The force we apply is the effort and the force we overcome is the load. Simple machines include levers, pulleys, the inclined plane (ramp), the wheel and axle, gears and screws. A machine does not give extra energy: it only makes it easier to move a heavy load.",
      "A lever turns about a pivot. In a first-class lever the pivot is between the effort and the load (a crowbar, scissors, a see-saw). In a second-class lever the load is between the pivot and the effort (a wheelbarrow, a bottle opener). In a third-class lever the effort is between the pivot and the load (a pair of tweezers, a fishing rod). Levers work by the principle of moments.",
      "Mechanical advantage is the ratio of the load to the effort: $MA=\\frac{load}{effort}$. It has no units. Velocity ratio is the ratio of the distance moved by the effort to the distance moved by the load: $VR=\\frac{d_e}{d_l}$. For a pulley system, VR equals the number of rope sections supporting the load. For an inclined plane, VR equals the length of the slope divided by its vertical height.",
      "Efficiency is the ratio of useful work output to work input, written as a percentage: $\\text{efficiency}=\\frac{\\text{work output}}{\\text{work input}}\\times100\\%$. It can also be found from $\\frac{MA}{VR}\\times100\\%$. No real machine is 100 percent efficient because some work is wasted overcoming friction and lifting moving parts, which become warm. A well-oiled machine is more efficient. Efficiency can never be above 100 percent, otherwise energy would be created.",
      "A machine with a large VR needs a small effort but the effort must move a long way. A long gentle ramp for loading sacks onto a lorry has a high VR and requires only a small push, but the sacks must be pushed a long way. Wheel and axle machines such as a bicycle, and gears, change both the speed and the force.",
    ],
    keyFacts: [
      {
        title: "Mechanical advantage",
        statement: "$MA=\\frac{load}{effort}$ (no units).",
      },
      {
        title: "Velocity ratio",
        statement:
          "$VR=\\frac{\\text{distance moved by effort}}{\\text{distance moved by load}}$; equals the number of supporting ropes in a pulley system.",
      },
      {
        title: "Efficiency",
        statement:
          "$\\frac{\\text{work output}}{\\text{work input}}\\times100\\%=\\frac{MA}{VR}\\times100\\%$, always below 100 percent.",
      },
    ],
    workedExample: {
      problem:
        "A pulley system with 4 supporting ropes lifts a load of 200 N using an effort of 80 N. Calculate the MA, VR and efficiency.",
      diagram: img(
        IMG.machines,
        "A pulley system lifting a load",
        "Pulley systems share the load between several rope sections.",
      ),
      steps: [
        "$MA=\\frac{200}{80}=2.5$",
        "$VR=4$ (the number of supporting ropes).",
        "Efficiency $=\\frac{2.5}{4}\\times100=62.5\\%$",
      ],
      answer: "MA 2.5; VR 4; efficiency 62.5%",
    },
    commonMistakes: [
      "Inverting the MA formula (effort ÷ load)",
      "Writing efficiency as more than 100 percent or forgetting to multiply by 100",
      "Counting the rope that the effort is pulled on as a supporting rope in the wrong way when finding the VR",
    ],
    realLifeLink:
      "A wheelbarrow on a Limuru tea farm is a second-class lever, so a farmer can move a heavy load of compost with a small effort. A ramp used to load sacks into a lorry in Eldoret is an inclined plane.",
    diagrams: [
      img(
        IMG.machines,
        "Examples of simple machines",
        "Levers, pulleys and ramps are simple machines.",
      ),
      machinesTable,
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Mechanical advantage",
      statement: "$MA=\\frac{load}{effort}$.",
    },
    {
      kind: "formula",
      title: "Velocity ratio",
      statement: "$VR=\\frac{d_e}{d_l}$.",
    },
    {
      kind: "formula",
      title: "Efficiency",
      statement: "$\\text{efficiency}=\\frac{MA}{VR}\\times100\\%$.",
    },
  ],
  questions: [
    vq({
      key: "phy10-work-13",
      difficulty: "foundation",
      prompt:
        "A wheelbarrow carries its load between the wheel (the pivot) and the handles (where the effort is applied). Which class of lever is a wheelbarrow?",
      diagram: img(
        IMG.machines,
        "Examples of simple machines including levers",
        "A wheelbarrow is a common lever.",
      ),
      answer: mcq(
        [
          "First-class lever",
          "Second-class lever",
          "Third-class lever",
          "Not a lever",
        ],
        1,
      ),
      finalAnswer: "Second-class lever",
      steps: [
        s(
          "Load is between the pivot and the effort",
          "This is the definition of a second-class lever.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-work-14",
      difficulty: "foundation",
      prompt:
        "A machine lifts a load of 300 N using an effort of 100 N, as shown. Calculate its mechanical advantage.",
      diagram: table(["Load", "Effort", "MA"], [["300 N", "100 N", "?"]]),
      answer: num(3),
      finalAnswer: "3",
      steps: [
        s("$MA=\\frac{300}{100}$", "Load divided by effort.", "M1"),
        s("$MA=3$", "No unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-15",
      difficulty: "standard",
      prompt:
        "A ramp 4 m long rises to a height of 1 m onto a lorry, as shown. Calculate the velocity ratio of the ramp.",
      diagram: table(
        ["Length of slope", "Vertical height", "VR"],
        [["4 m", "1 m", "?"]],
      ),
      answer: num(4),
      finalAnswer: "4",
      steps: [
        s(
          "$VR=\\frac{\\text{length of slope}}{\\text{height}}=\\frac{4}{1}$",
          "Use the inclined plane formula.",
          "M1",
        ),
        s("$VR=4$", "No unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-16",
      difficulty: "standard",
      prompt:
        "A machine has a mechanical advantage of 3 and a velocity ratio of 4. Calculate its efficiency.",
      diagram: table(["MA", "VR", "Efficiency"], [["3", "4", "?"]]),
      answer: num(75, "%"),
      finalAnswer: "75%",
      steps: [
        s(
          "$\\text{efficiency}=\\frac{MA}{VR}\\times100=\\frac{3}{4}\\times100$",
          "Use the efficiency formula.",
          "M1",
        ),
        s("$=75\\%$", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-17",
      difficulty: "standard",
      prompt:
        "A machine takes in 500 J of work and does 400 J of useful work. Calculate its efficiency.",
      diagram: table(
        ["Work input", "Useful work output", "Efficiency"],
        [["500 J", "400 J", "?"]],
      ),
      answer: num(80, "%"),
      finalAnswer: "80%",
      steps: [
        s(
          "$\\text{efficiency}=\\frac{400}{500}\\times100$",
          "Work output divided by work input.",
          "M1",
        ),
        s("$=80\\%$", "State with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-work-18",
      difficulty: "advanced",
      prompt:
        "A pulley system with 4 supporting ropes is 80% efficient. Calculate the effort needed to lift a load of 640 N.",
      diagram: table(
        ["Supporting ropes", "Efficiency", "Load"],
        [["4", "80%", "640 N"]],
      ),
      answer: num(200, "N"),
      finalAnswer: "200 N",
      steps: [
        s(
          "$VR=4$ and $MA=\\frac{80}{100}\\times4=3.2$",
          "Find the MA from the efficiency.",
          "M1",
        ),
        s(
          "$MA=\\frac{load}{effort}$ so effort $=\\frac{640}{3.2}$",
          "Rearrange the formula.",
          "M1",
        ),
        s("Effort $=200$ N", "State with the unit.", "A1"),
      ],
    }),
  ],
});

export const mechanicsB: SubStrandSeed[] = [
  {
    slug: "temperature-and-thermal-expansion",
    title: "Temperature and Thermal Expansion",
    description:
      "Temperature scales, thermometers, the expansion of solids, liquids and gases, the bimetallic strip and the unusual expansion of water.",
    concepts: [scalesAndThermometers, expansionOfMatter, anomalousWater],
  },
  {
    slug: "moments-and-equilibrium",
    title: "Moments and Equilibrium",
    description:
      "Moments of forces, the principle of moments, centre of gravity, states of equilibrium and stability.",
    concepts: [momentsPrinciple, centreOfGravity],
  },
  {
    slug: "energy-work-power-and-machines",
    title: "Energy, Work, Power and Machines",
    description:
      "Forms and conversions of energy, conservation of energy, work, power, kinetic and potential energy, and simple machines.",
    concepts: [energyConversions, workPowerEnergy, simpleMachines],
  },
];
