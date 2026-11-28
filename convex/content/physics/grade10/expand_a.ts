import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 10 Physics, expansion strand:
 * Heat and change of state; gases and buoyancy; lenses and electric fields.
 * These topics were not covered by electricity.ts, environment_space.ts,
 * mechanics_a.ts, mechanics_b.ts or waves.ts. */

/* ------------------------------------------------------------------ */
/* 1. Specific heat capacity                                           */
/* ------------------------------------------------------------------ */

const specificHeat = makeConcept({
  slug: "specific-heat-capacity",
  title: "Specific heat capacity",
  summary:
    "Define specific heat capacity, use $Q=mc\\Delta T$ in calculations and explain its everyday effects.",
  lesson: {
    objectives: [
      "Define specific heat capacity and state its unit",
      "Use $Q=mc\\Delta T$ to find heat supplied, mass, temperature change or specific heat capacity",
      "Compare the specific heat capacities of common substances",
      "Explain why water is used as a coolant and store of heat",
    ],
    explanation: [
      "The specific heat capacity $c$ of a substance is the quantity of heat energy needed to raise the temperature of a unit mass of the substance by one degree Celsius (or one kelvin). Its unit is $\\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$. The total heat supplied is $Q=mc\\Delta T$, where $m$ is the mass in kilograms, $\\Delta T$ is the temperature rise in degrees Celsius or kelvin, and $Q$ is in joules.",
      "Substances have very different specific heat capacities. Water has a very high value, about 4200 J/kg °C. Aluminium is about 900, iron about 450 and copper about 390 J/kg °C. This means that for the same mass and the same temperature rise, water needs far more heat energy than metals. Equivalently, when equal masses of different substances receive the same heat, the one with the smaller specific heat capacity shows the larger temperature rise.",
      "Heat capacity $C$ is the heat needed to raise the temperature of the whole object by 1 °C, and equals $mc$. It depends on both the mass and the substance. Specific heat capacity is a property of the substance alone.",
      "Because water has such a high specific heat capacity, it warms up and cools down slowly. This is why water is used to cool car engines, why the sea keeps coastal areas cooler in the day, and why land and sea breezes occur. It is also why cooking oil, with a lower specific heat capacity than water, heats up faster on a stove.",
    ],
    keyFacts: [
      {
        title: "Formula",
        statement:
          "$Q=mc\\Delta T$, with $Q$ in joules, $m$ in kg, $c$ in J/kg °C.",
      },
      {
        title: "Water",
        statement:
          "Specific heat capacity of water is about 4200 J/kg °C, much higher than most substances.",
      },
      {
        title: "Heat capacity",
        statement:
          "Heat capacity $C=mc$ applies to a whole object; specific heat capacity applies per kilogram.",
      },
    ],
    workedExample: {
      problem:
        "A 1.5 kg mass of water is heated from 20 °C to 80 °C. Calculate the heat energy supplied. Take $c=4200\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$.",
      steps: [
        "$\\Delta T=80-20=60\\,^{\\circ}\\text{C}$.",
        "$Q=mc\\Delta T=1.5\\times4200\\times60$.",
        "$Q=378\\,000\\ \\text{J}=378\\ \\text{kJ}$.",
      ],
      answer: "378 kJ",
    },
    commonMistakes: [
      "Using mass in grams instead of kilograms",
      "Confusing specific heat capacity with heat capacity",
      "Forgetting that a temperature fall uses the same formula with the magnitude of $\\Delta T$",
      "Thinking metals heat up faster because they are denser; it is the lower specific heat capacity that matters",
    ],
    realLifeLink:
      "In Mombasa and other coastal towns, the sea stores heat during the day and releases it at night, so nights near the coast are warmer than inland. The high specific heat capacity of water makes this possible.",
    diagrams: [
      table(
        ["Substance", "Specific heat capacity (J/kg °C)"],
        [
          ["Water", "4200"],
          ["Cooking oil", "2000"],
          ["Aluminium", "900"],
          ["Iron", "450"],
          ["Copper", "390"],
        ],
        "Specific heat capacities of common substances",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Specific heat capacity",
      statement:
        "The heat needed to raise the temperature of 1 kg of a substance by 1 °C.",
    },
    {
      kind: "formula",
      title: "Heat supplied",
      statement: "$Q=mc\\Delta T$.",
    },
  ],
  questions: [
    q1(
      "phys10a-heat-01",
      "foundation",
      "What is meant by the specific heat capacity of a substance?",
      mcq(
        [
          "The heat needed to raise 1 kg of it by 1 °C",
          "The heat needed to melt 1 kg of it",
          "The heat it can store at any temperature",
          "The rate at which it conducts heat",
        ],
        0,
      ),
      "The heat needed to raise 1 kg of it by 1 °C",
      [
        "Specific heat capacity is defined per kilogram per degree Celsius",
        "Recall the definition.",
      ],
    ),
    q1(
      "phys10a-heat-02",
      "foundation",
      "What is the SI unit of specific heat capacity?",
      mcq(
        [
          "$\\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$",
          "$\\text{J kg}^{-1}\\text{s}^{-1}$",
          "$\\text{kg J}^{-1}\\,^{\\circ}\\text{C}^{-1}$",
          "$\\text{J m}^{-3}\\,^{\\circ}\\text{C}^{-1}$",
        ],
        0,
      ),
      "$\\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$",
      [
        "It is energy per unit mass per unit temperature rise.",
        "Recall the unit.",
      ],
    ),
    q1(
      "phys10a-heat-03",
      "foundation",
      "Which of the following substances has the highest specific heat capacity?",
      mcq(["Water", "Aluminium", "Iron", "Copper"], 0),
      "Water",
      [
        "Water has $c \\approx 4200\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$, higher than all the metals listed.",
        "Compare the values.",
      ],
    ),
    bq({
      key: "phys10a-heat-04",
      difficulty: "standard",
      prompt:
        "A 2 kg block of aluminium ($c=900\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$) is heated from 20 °C to 60 °C. Calculate the heat energy supplied.",
      answer: num(72000, "J"),
      finalAnswer: "72 000 J (72 kJ)",
      steps: [
        [
          "$\\Delta T=60-20=40\\,^{\\circ}\\text{C}$",
          "Find the temperature rise.",
          "B1",
        ],
        [
          "$Q=mc\\Delta T=2\\times900\\times40=72\\,000\\ \\text{J}$",
          "Apply $Q=mc\\Delta T$ and state the unit.",
          "M1 A1",
        ],
      ],
    }),
    q1(
      "phys10a-heat-05",
      "standard",
      "The same amount of heat is supplied to equal masses of copper and aluminium, initially at the same temperature. Which substance shows the larger temperature rise?",
      mcq(["Copper", "Aluminium", "Both the same", "Neither changes"], 0),
      "Copper",
      [
        "Copper has a lower specific heat capacity than aluminium, so for the same $Q$ and $m$ it gives a larger $\\Delta T$.",
        "Use $\\Delta T=\\frac{Q}{mc}$: smaller $c$ gives larger $\\Delta T$.",
      ],
    ),
    bq({
      key: "phys10a-heat-06",
      difficulty: "standard",
      prompt:
        "84 000 J of heat energy raises the temperature of 2 kg of a liquid by 20 °C. Find the specific heat capacity of the liquid.",
      answer: num(2100, "J kg^-1 °C^-1"),
      finalAnswer: "2100 J kg⁻¹ °C⁻¹",
      steps: [
        ["$c=\\frac{Q}{m\\Delta T}$", "Rearrange $Q=mc\\Delta T$.", "M1"],
        [
          "$c=\\frac{84000}{2\\times20}=2100\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$",
          "Substitute and evaluate with the unit.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-heat-07",
      "foundation",
      "Why is water used as a coolant in car engines and in hot water bottles?",
      mcq(
        [
          "It has a high specific heat capacity, so it absorbs a lot of heat for a small temperature rise",
          "It is cheap and easy to find",
          "It has a low boiling point",
          "It conducts electricity well",
        ],
        0,
      ),
      "It has a high specific heat capacity, so it absorbs a lot of heat for a small temperature rise",
      [
        "High $c$ means a large temperature change needs a large heat input.",
        "Link the property to the use.",
      ],
    ),
    q1(
      "phys10a-heat-08",
      "standard",
      "Explain why a sea breeze blows from the sea towards the land during the day.",
      text([
        "land heats faster than sea",
        "air over land rises and cooler air from sea moves in",
        "water has a higher specific heat capacity",
        "sea breeze",
      ]),
      "Land heats faster than the sea (water has a higher specific heat capacity), so warm air over land rises and cooler sea air flows in to replace it.",
      [
        "Land has a lower effective specific heat capacity and warms faster.",
        "Rising warm air creates low pressure that draws in cool sea air.",
      ],
    ),
    q1(
      "phys10a-heat-09",
      "foundation",
      "How does the heat capacity $C$ of an object differ from its specific heat capacity $c$?",
      mcq(
        [
          "$C=mc$ depends on the mass of the object; $c$ depends only on the substance",
          "They are the same thing",
          "$C$ is always smaller than $c$",
          "$c$ depends on the mass but $C$ does not",
        ],
        0,
      ),
      "$C=mc$ depends on the mass of the object; $c$ depends only on the substance",
      [
        "Heat capacity is for the whole object; specific heat capacity is per kilogram.",
        "Recall the definitions.",
      ],
    ),
    bq({
      key: "phys10a-heat-10",
      difficulty: "standard",
      prompt:
        "An electric kettle rated 2000 W heats 1.5 kg of water from 20 °C to 100 °C. Taking $c=4200\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$ for water, find (a) the energy required and (b) the time taken, assuming no heat losses.",
      answer: num(252, "s"),
      finalAnswer: "Energy 504 kJ; time 252 s",
      steps: [
        [
          "$\\Delta T=100-20=80\\,^{\\circ}\\text{C}$; $Q=1.5\\times4200\\times80=504\\,000\\ \\text{J}$",
          "Use $Q=mc\\Delta T$ for part (a).",
          "M1 A1",
        ],
        [
          "$t=\\frac{Q}{P}=\\frac{504\\,000}{2000}=252\\ \\text{s}$",
          "Use $P=\\frac{E}{t}$, so $t=\\frac{E}{P}$.",
          "M1 A1",
        ],
      ],
    }),
    q1(
      "phys10a-heat-11",
      "standard",
      "Equal masses of water and cooking oil are heated by the same heater for the same time. Which shows the larger temperature rise?",
      mcq(["Cooking oil", "Water", "Both equally", "Neither"], 0),
      "Cooking oil",
      [
        "Cooking oil has a lower specific heat capacity than water, so it warms faster for the same heat input.",
        "Compare the specific heat capacities.",
      ],
    ),
    q1(
      "phys10a-heat-12",
      "standard",
      "On a graph of heat supplied $Q$ against temperature rise $\\Delta T$ for a fixed mass, what does the gradient represent?",
      mcq(
        [
          "The product $mc$ (mass times specific heat capacity)",
          "The specific heat capacity alone",
          "The mass alone",
          "The power of the heater",
        ],
        0,
      ),
      "The product $mc$ (mass times specific heat capacity)",
      [
        "$Q=mc\\Delta T$ is linear, and $\\frac{Q}{\\Delta T}=mc$.",
        "Identify the gradient from the equation.",
      ],
    ),
    bq({
      key: "phys10a-heat-13",
      difficulty: "standard",
      prompt:
        "0.5 kg of water at 80 °C is mixed with 0.5 kg of water at 20 °C in an insulated container. Find the final temperature of the mixture.",
      answer: num(50, "°C"),
      finalAnswer: "50 °C",
      steps: [
        [
          "Heat lost by hot water = heat gained by cold water; with equal masses the final temperature is the mean",
          "Energy is conserved.",
          "M1",
        ],
        [
          "$T=\\frac{80+20}{2}=50\\,^{\\circ}\\text{C}$",
          "Average the two temperatures for equal masses.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "phys10a-heat-14",
      difficulty: "advanced",
      prompt:
        "A heater rated 1000 W supplies heat to 2 kg of water for 5 minutes. The temperature of the water rises by 30 °C. Taking $c=4200\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$, calculate the efficiency of the heater.",
      answer: num(84, "%"),
      finalAnswer: "84%",
      steps: [
        [
          "Energy supplied $=1000\\times300=300\\,000\\ \\text{J}$",
          "Use $E=Pt$ with $t=5\\times60=300\\ \\text{s}$.",
          "M1",
        ],
        [
          "Useful energy $=2\\times4200\\times30=252\\,000\\ \\text{J}$",
          "Use $Q=mc\\Delta T$.",
          "M1",
        ],
        [
          "Efficiency $=\\frac{252\\,000}{300\\,000}\\times100=84\\%$",
          "Efficiency is useful energy divided by supplied energy.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-heat-15",
      "standard",
      "Arrange the following substances in order of increasing specific heat capacity: iron, aluminium, copper, water.",
      text(["copper, iron, aluminium, water", "copper iron aluminium water"]),
      "Copper < iron < aluminium < water",
      [
        "Approximate values: copper 390, iron 450, aluminium 900, water 4200 J/kg °C.",
        "Order from smallest to largest $c$.",
      ],
    ),
    q1(
      "phys10a-heat-16",
      "standard",
      "Study the table. Which substance has the specific heat capacity marked ?, given as 900 J/kg °C?",
      text(["aluminium", "aluminum"]),
      "Aluminium",
      [
        "Recall that aluminium has $c \\approx 900\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$.",
        "Match the value to the substance.",
      ],
      table(
        ["Substance", "Specific heat capacity (J/kg °C)"],
        [
          ["Water", "4200"],
          ["?", "900"],
          ["Iron", "450"],
          ["Copper", "390"],
        ],
      ),
    ),
    q1(
      "phys10a-heat-17",
      "advanced",
      "Two identical kettles contain equal masses of water and cooking oil. The same amount of heat is supplied to each. State and explain which liquid reaches the higher temperature.",
      text([
        "oil",
        "cooking oil",
        "oil reaches higher temperature because its specific heat capacity is lower",
      ]),
      "Cooking oil, because its specific heat capacity (about 2000 J/kg °C) is lower than that of water (4200 J/kg °C), so $\\Delta T=\\frac{Q}{mc}$ is larger.",
      [
        "Same $Q$ and same $m$ for both liquids.",
        "Lower $c$ gives larger $\\Delta T$.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Latent heat and change of state                                  */
/* ------------------------------------------------------------------ */

const latentHeat = makeConcept({
  slug: "latent-heat-and-change-of-state",
  title: "Latent heat and change of state",
  summary:
    "Explain melting, freezing, boiling and condensation using specific latent heat and the equation $Q=mL$.",
  lesson: {
    objectives: [
      "Define specific latent heat of fusion and of vaporisation",
      "Use $Q=mL$ in calculations",
      "Explain why temperature stays constant during a change of state",
      "Interpret heating and cooling curves",
    ],
    explanation: [
      "When a solid melts or a liquid boils, its temperature stays constant even though heat is still being supplied. The energy is used to change the arrangement of the particles: to break the bonds holding them together, not to increase their kinetic energy. When the substance freezes or condenses, the same energy is released.",
      "The specific latent heat of fusion $L_f$ is the heat needed to change 1 kg of a solid into a liquid at its melting point. For ice, $L_f \\approx 3.36\\times10^{5}\\ \\text{J kg}^{-1}$. The specific latent heat of vaporisation $L_v$ is the heat needed to change 1 kg of a liquid into a vapour at its boiling point. For water, $L_v \\approx 2.26\\times10^{6}\\ \\text{J kg}^{-1}$, much larger than $L_f$ because boiling must separate particles completely, not just loosen the bonds of a solid.",
      "The heat involved in a change of state is $Q=mL$. For melting or freezing use $L_f$; for boiling or condensing use $L_v$. $L$ has units $\\text{J kg}^{-1}$. In a total calculation, add the latent heat stages to the sensible heat stages $mc\\Delta T$.",
      "A heating curve shows temperature against heat supplied: a rising straight line while the solid warms, a flat section while it melts, another rising line while the liquid warms, a flat section while it boils, and a final rising line for the steam. Cooling curves are the same in reverse. Flat sections always mean a change of state at constant temperature.",
    ],
    keyFacts: [
      {
        title: "Formula",
        statement: "$Q=mL$, with $L$ in J/kg.",
      },
      {
        title: "Water values",
        statement:
          "$L_f \\approx 3.36\\times10^{5}\\ \\text{J kg}^{-1}$ and $L_v \\approx 2.26\\times10^{6}\\ \\text{J kg}^{-1}$.",
      },
      {
        title: "Constant temperature",
        statement:
          "During a change of state the heat changes particle bonds, not kinetic energy, so temperature stays constant.",
      },
    ],
    workedExample: {
      problem:
        "How much heat is needed to melt 0.5 kg of ice at 0 °C? Take $L_f=3.36\\times10^{5}\\ \\text{J kg}^{-1}$.",
      steps: [
        "$Q=mL_f$.",
        "$Q=0.5\\times3.36\\times10^{5}=1.68\\times10^{5}\\ \\text{J}=168\\ \\text{kJ}$.",
      ],
      answer: "168 kJ",
    },
    commonMistakes: [
      "Using $L_v$ for melting or $L_f$ for boiling",
      "Forgetting that temperature does not change during a change of state",
      "Leaving out the $mc\\Delta T$ stages in a total energy calculation",
      "Thinking steam at 100 °C and boiling water at 100 °C carry the same energy",
    ],
    realLifeLink:
      "In Kenya, ice factories such as those supplying fish traders use large amounts of energy because vaporising and melting water both need large latent heats. Steam burns are dangerous because condensing steam releases its large latent heat onto the skin.",
    diagrams: [
      flow(
        "Heating curve of water",
        [
          ["Ice warms up", "Temperature rises from below 0 °C to 0 °C."],
          [
            "Melting",
            "Flat section at 0 °C; heat breaks the bonds of the ice lattice.",
          ],
          ["Water warms up", "Temperature rises from 0 °C to 100 °C."],
          [
            "Boiling",
            "Flat section at 100 °C; heat separates the water particles completely.",
          ],
          ["Steam warms up", "Temperature rises above 100 °C."],
        ],
        {
          caption:
            "Flat sections on a heating curve are changes of state at constant temperature.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Specific latent heat",
      statement:
        "Heat needed to change the state of 1 kg of a substance without a temperature change.",
    },
    {
      kind: "formula",
      title: "Change of state",
      statement: "$Q=mL$.",
    },
  ],
  questions: [
    q1(
      "phys10a-latent-01",
      "foundation",
      "What is meant by the specific latent heat of fusion of a substance?",
      mcq(
        [
          "The heat needed to change 1 kg of the solid into a liquid at its melting point",
          "The heat needed to raise 1 kg of the solid by 1 °C",
          "The heat released when 1 kg of liquid freezes",
          "The boiling point of 1 kg of the substance",
        ],
        0,
      ),
      "The heat needed to change 1 kg of the solid into a liquid at its melting point",
      ["Fusion means melting.", "Recall the definition."],
    ),
    q1(
      "phys10a-latent-02",
      "foundation",
      "What is the SI unit of specific latent heat?",
      mcq(["J/kg", "J kg⁻¹ °C⁻¹", "W", "J/(kg °C)"], 0),
      "J/kg",
      [
        "Latent heat involves no temperature change, so no per-degree term.",
        "Recall the unit.",
      ],
    ),
    q1(
      "phys10a-latent-03",
      "foundation",
      "During the melting of ice, the temperature remains at 0 °C even though heat is being supplied. Why?",
      mcq(
        [
          "The heat is used to break the bonds between the particles, not to raise their kinetic energy",
          "The heater has stopped working",
          "Ice cannot become warmer than 0 °C",
          "The thermometer is broken",
        ],
        0,
      ),
      "The heat is used to break the bonds between the particles, not to raise their kinetic energy",
      [
        "Latent heat changes particle arrangement, not temperature.",
        "Explain the flat section.",
      ],
    ),
    bq({
      key: "phys10a-latent-04",
      difficulty: "standard",
      prompt:
        "Calculate the heat energy needed to melt 2 kg of ice at 0 °C. Take the specific latent heat of fusion of ice as $3.36\\times10^{5}\\ \\text{J kg}^{-1}$.",
      answer: num(672000, "J"),
      finalAnswer: "672 000 J (672 kJ)",
      steps: [
        ["$Q=mL_f$", "Use the latent heat equation for melting.", "M1"],
        [
          "$Q=2\\times3.36\\times10^{5}=6.72\\times10^{5}\\ \\text{J}=672\\ \\text{kJ}$",
          "Substitute and state the unit.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "phys10a-latent-05",
      difficulty: "standard",
      prompt:
        "Find the heat required to completely boil away 0.5 kg of water already at 100 °C. Take $L_v=2.26\\times10^{6}\\ \\text{J kg}^{-1}$.",
      answer: num(1130000, "J"),
      finalAnswer: "1 130 000 J (1.13 MJ)",
      steps: [
        ["$Q=mL_v$", "Boiling uses the latent heat of vaporisation.", "M1"],
        [
          "$Q=0.5\\times2.26\\times10^{6}=1.13\\times10^{6}\\ \\text{J}$",
          "Substitute and evaluate.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-latent-06",
      "standard",
      "Why is the specific latent heat of vaporisation of water so much larger than its specific latent heat of fusion?",
      text([
        "boiling separates particles completely",
        "more energy needed to turn liquid into gas",
        "overcome stronger forces / vaporisation needs more energy",
      ]),
      "Vaporisation must separate the water particles completely into a gas, requiring much more energy than merely loosening the bonds of the solid during melting.",
      [
        "Compare what happens to particle spacing in each change.",
        "Explain the size difference.",
      ],
    ),
    q1(
      "phys10a-latent-07",
      "foundation",
      "On a heating curve of ice, which section shows the ice melting?",
      mcq(
        [
          "The flat section at 0 °C",
          "The rising section below 0 °C",
          "The rising section above 100 °C",
          "The flat section at 100 °C",
        ],
        0,
      ),
      "The flat section at 0 °C",
      [
        "Flat sections are changes of state.",
        "Identify the melting point section.",
      ],
    ),
    bq({
      key: "phys10a-latent-08",
      difficulty: "advanced",
      prompt:
        "How much energy is needed to melt 1 kg of ice at 0 °C and then raise the resulting water to 50 °C? Take $L_f=3.36\\times10^{5}\\ \\text{J kg}^{-1}$ and $c=4200\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$.",
      answer: num(546000, "J"),
      finalAnswer: "546 000 J",
      steps: [
        [
          "Melting: $Q_1=1\\times3.36\\times10^{5}=336\\,000\\ \\text{J}$; warming: $Q_2=1\\times4200\\times50=210\\,000\\ \\text{J}$",
          "Use $Q=mL_f$ for melting and $Q=mc\\Delta T$ for warming.",
          "M1",
        ],
        [
          "Total $=336\\,000+210\\,000=546\\,000\\ \\text{J}$",
          "Add the two stages.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-latent-09",
      "foundation",
      "Why is a burn from steam at 100 °C more severe than a burn from boiling water at 100 °C?",
      mcq(
        [
          "Steam releases its large latent heat of vaporisation when it condenses on the skin",
          "Steam is much hotter than boiling water",
          "Steam contains acids",
          "Boiling water does not burn",
        ],
        0,
      ),
      "Steam releases its large latent heat of vaporisation when it condenses on the skin",
      [
        "Condensation gives out $L_v$, a large amount of energy.",
        "Compare the two at the same temperature.",
      ],
    ),
    q1(
      "phys10a-latent-10",
      "standard",
      "Explain why sweating cools the body on a hot day.",
      text([
        "evaporation uses latent heat",
        "sweat evaporates and takes heat from the skin",
        "cooling by evaporation",
      ]),
      "Sweat evaporates from the skin; evaporation needs latent heat, which is taken from the body, so the skin cools.",
      [
        "Evaporation is a change of state requiring latent heat.",
        "State where the heat comes from.",
      ],
    ),
    bq({
      key: "phys10a-latent-11",
      difficulty: "advanced",
      prompt:
        "Calculate the total energy needed to change 0.2 kg of ice at 0 °C completely into steam at 100 °C. Use $L_f=3.36\\times10^{5}\\ \\text{J kg}^{-1}$, $c=4200\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$ and $L_v=2.26\\times10^{6}\\ \\text{J kg}^{-1}$.",
      answer: num(603200, "J"),
      finalAnswer: "603 200 J",
      steps: [
        [
          "Melt: $0.2\\times3.36\\times10^{5}=67\\,200\\ \\text{J}$; heat water: $0.2\\times4200\\times100=84\\,000\\ \\text{J}$; boil: $0.2\\times2.26\\times10^{6}=452\\,000\\ \\text{J}$",
          "Three stages: melting, warming, boiling.",
          "M1",
        ],
        [
          "Total $=67\\,200+84\\,000+452\\,000=603\\,200\\ \\text{J}$",
          "Add all stages.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-latent-12",
      "standard",
      "Why does food cook faster in a pressure cooker than in an open pan?",
      mcq(
        [
          "The higher pressure raises the boiling point of water, so the food cooks at a higher temperature",
          "The cooker adds extra heat energy",
          "Water boils at a lower temperature",
          "Steam is denser than air",
        ],
        0,
      ),
      "The higher pressure raises the boiling point of water, so the food cooks at a higher temperature",
      [
        "Pressure raises the boiling point of water.",
        "Link to cooking temperature.",
      ],
    ),
    q1(
      "phys10a-latent-13",
      "foundation",
      "When steam condenses on a cold surface, what happens to the energy involved?",
      mcq(
        [
          "The latent heat of vaporisation is released to the surroundings",
          "The latent heat is absorbed",
          "No energy is involved",
          "The steam turns into ice",
        ],
        0,
      ),
      "The latent heat of vaporisation is released to the surroundings",
      [
        "Condensation is the reverse of boiling.",
        "State the energy direction.",
      ],
    ),
    q1(
      "phys10a-latent-14",
      "standard",
      "How does a cooling curve differ from a heating curve for the same substance?",
      mcq(
        [
          "It shows temperature falling; the flat sections still mark changes of state",
          "It has no flat sections",
          "It runs in the opposite direction of time",
          "It shows increasing temperature",
        ],
        0,
      ),
      "It shows temperature falling; the flat sections still mark changes of state",
      [
        "Cooling releases heat instead of absorbing it.",
        "Compare the two curves.",
      ],
    ),
    bq({
      key: "phys10a-latent-15",
      difficulty: "standard",
      prompt:
        "Calculate the energy released when 0.5 kg of steam at 100 °C condenses to water at 100 °C. Take $L_v=2.26\\times10^{6}\\ \\text{J kg}^{-1}$.",
      answer: num(1130000, "J"),
      finalAnswer: "1 130 000 J released",
      steps: [
        [
          "Condensation is the reverse of boiling, so $Q=mL_v$ is released",
          "Identify the correct latent heat.",
          "M1",
        ],
        [
          "$Q=0.5\\times2.26\\times10^{6}=1.13\\times10^{6}\\ \\text{J}$",
          "Substitute and evaluate.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "phys10a-latent-16",
      difficulty: "advanced",
      prompt:
        "A 1000 W immersion heater is used first to melt 0.5 kg of ice at 0 °C, and then to heat the resulting water from 0 °C to 50 °C. Taking $L_f=3.36\\times10^{5}\\ \\text{J kg}^{-1}$ and $c=4200\\ \\text{J kg}^{-1}\\,^{\\circ}\\text{C}^{-1}$, find the total time taken, assuming no heat losses.",
      answer: num(273, "s"),
      finalAnswer: "273 s",
      steps: [
        [
          "Melting: $E_1=0.5\\times3.36\\times10^{5}=168\\,000\\ \\text{J}$; warming: $E_2=0.5\\times4200\\times50=105\\,000\\ \\text{J}$; total $E=273\\,000\\ \\text{J}$",
          "Find energy for each stage, then $E=Pt$ gives $t=\\frac{E}{P}$.",
          "M1",
        ],
        [
          "$t=\\frac{273\\,000}{1000}=273\\ \\text{s}$",
          "Divide total energy by power.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-latent-17",
      "standard",
      "Study the table of values for water. Which statement about them is correct?",
      mcq(
        [
          "The latent heat of vaporisation is about seven times the latent heat of fusion",
          "The latent heat of fusion is larger",
          "Both values are equal",
          "Both values are in J kg^-1 °C^-1",
        ],
        0,
      ),
      "The latent heat of vaporisation is about seven times the latent heat of fusion",
      [
        "Compare $2.26\\times10^{6}$ with $3.36\\times10^{5}$.",
        "Ratio is about 6.7, close to seven.",
      ],
      table(
        ["Quantity", "Value"],
        [
          ["Specific latent heat of fusion", "3.36 x 10^5 J/kg"],
          ["Specific latent heat of vaporisation", "2.26 x 10^6 J/kg"],
        ],
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Gas laws                                                        */
/* ------------------------------------------------------------------ */

const gasLaws = makeConcept({
  slug: "gas-laws-boyle-charles-and-pressure",
  title: "Boyle's, Charles' and the pressure law",
  summary:
    "State and apply Boyle's law, Charles' law and the pressure law for a fixed mass of gas, using kelvin temperatures.",
  lesson: {
    objectives: [
      "State Boyle's law, Charles' law and the pressure law",
      "Use kelvin temperatures in gas law calculations",
      "Apply the combined gas law $\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$",
      "Explain gas behaviour using the kinetic theory",
    ],
    explanation: [
      "For a fixed mass of gas, three experiments give three laws. Boyle's law: at constant temperature, pressure is inversely proportional to volume, $P\\propto\\frac{1}{V}$, or $P_1V_1=P_2V_2$. Compressing a gas makes its pressure rise. Charles' law: at constant pressure, volume is directly proportional to absolute temperature, $V\\propto T$, or $\\frac{V_1}{T_1}=\\frac{V_2}{T_2}$. The pressure law: at constant volume, pressure is directly proportional to absolute temperature, $\\frac{P_1}{T_1}=\\frac{P_2}{T_2}$.",
      "All gas law calculations must use absolute temperature in kelvin, where $T(\\text{K})=t(\\,^{\\circ}\\text{C})+273$. Using Celsius gives wrong answers because the laws depend on the actual energy (temperature) of the gas particles.",
      "When pressure, volume and temperature all change, combine the laws: $\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$ for a fixed mass of gas. First convert all temperatures to kelvin, then substitute.",
      "The kinetic theory explains these laws: gas molecules move randomly and collide with the walls of the container, producing pressure. Higher temperature means faster molecules, so more frequent and harder collisions and higher pressure or volume. Compressing the gas at constant temperature forces the molecules into a smaller space, so collisions with the walls become more frequent and the pressure rises.",
    ],
    keyFacts: [
      {
        title: "Boyle's law",
        statement:
          "At constant temperature, $P_1V_1=P_2V_2$ for a fixed mass of gas.",
      },
      {
        title: "Charles' law",
        statement:
          "At constant pressure, $\\frac{V_1}{T_1}=\\frac{V_2}{T_2}$ with $T$ in kelvin.",
      },
      {
        title: "Kelvin",
        statement: "$T(\\text{K})=t(\\,^{\\circ}\\text{C})+273$.",
      },
      {
        title: "Combined law",
        statement: "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$.",
      },
    ],
    workedExample: {
      problem:
        "A gas occupies 2.0 dm³ at a pressure of 100 kPa and 27 °C. It is heated to 127 °C at constant pressure. Find its new volume.",
      steps: [
        "Convert to kelvin: $T_1=27+273=300\\ \\text{K}$, $T_2=127+273=400\\ \\text{K}$.",
        "Charles' law: $\\frac{V_1}{T_1}=\\frac{V_2}{T_2}$, so $V_2=V_1\\frac{T_2}{T_1}=2.0\\times\\frac{400}{300}$.",
        "$V_2=2.67\\ \\text{dm}^3$.",
      ],
      answer: "2.67 dm³",
    },
    commonMistakes: [
      "Using Celsius temperatures instead of kelvin",
      "Applying Boyle's law when temperature changes",
      "Forgetting to convert units consistently (kPa with dm³ is fine, but keep them consistent)",
      "Thinking gases have a fixed volume like solids",
    ],
    realLifeLink:
      "The air in a car tyre expands on a hot day and its pressure rises, which is why tyre pressures are checked when the tyres are cold. A sealed syringe shows Boyle's law when the plunger is pushed in.",
    diagrams: [
      table(
        ["Law", "Constant quantity", "Formula", "Graph"],
        [
          ["Boyle's law", "Temperature", "P1V1 = P2V2", "P vs V is a curve"],
          [
            "Charles' law",
            "Pressure",
            "V1/T1 = V2/T2",
            "V vs T is a straight line through origin",
          ],
          [
            "Pressure law",
            "Volume",
            "P1/T1 = P2/T2",
            "P vs T is a straight line through origin",
          ],
        ],
        "The three gas laws",
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Boyle's law",
      statement:
        "For a fixed mass of gas at constant temperature, $PV$ is constant.",
    },
    {
      kind: "law",
      title: "Charles' law",
      statement:
        "For a fixed mass of gas at constant pressure, $V/T$ is constant ($T$ in kelvin).",
    },
    {
      kind: "formula",
      title: "Combined gas law",
      statement: "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$.",
    },
  ],
  questions: [
    q1(
      "phys10a-gas-01",
      "foundation",
      "State Boyle's law for a fixed mass of gas.",
      mcq(
        [
          "At constant temperature, pressure is inversely proportional to volume",
          "At constant pressure, volume is proportional to temperature",
          "Pressure is proportional to temperature at constant volume",
          "Volume is inversely proportional to temperature",
        ],
        0,
      ),
      "At constant temperature, pressure is inversely proportional to volume",
      [
        "Boyle's law relates $P$ and $V$ with $T$ fixed.",
        "Recall the statement.",
      ],
    ),
    q1(
      "phys10a-gas-02",
      "foundation",
      "In Boyle's law experiment, which quantity is kept constant?",
      mcq(["Temperature", "Pressure", "Volume", "Mass of the gas only"], 0),
      "Temperature",
      [
        "Boyle's law is $P_1V_1=P_2V_2$ at constant $T$.",
        "Identify the fixed variable.",
      ],
    ),
    bq({
      key: "phys10a-gas-03",
      difficulty: "standard",
      prompt:
        "A fixed mass of gas at a temperature of 300 K has a pressure of 100 kPa and a volume of 2.0 dm³. It is compressed to 0.5 dm³ at the same temperature. Find the new pressure.",
      answer: num(400, "kPa"),
      finalAnswer: "400 kPa",
      steps: [
        ["$P_1V_1=P_2V_2$ with $T$ constant", "Apply Boyle's law.", "M1"],
        [
          "$P_2=\\frac{100\\times2.0}{0.5}=400\\ \\text{kPa}$",
          "Substitute and evaluate.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-gas-04",
      "foundation",
      "A sealed syringe filled with air has its plunger pushed in slowly. What happens to the pressure of the air?",
      mcq(
        [
          "It increases because the volume decreases at constant temperature",
          "It decreases",
          "It stays the same",
          "It first increases then decreases",
        ],
        0,
      ),
      "It increases because the volume decreases at constant temperature",
      ["Boyle's law: smaller $V$ means larger $P$.", "Apply the law."],
    ),
    q1(
      "phys10a-gas-05",
      "foundation",
      "State Charles' law for a fixed mass of gas.",
      mcq(
        [
          "At constant pressure, volume is directly proportional to absolute temperature",
          "At constant temperature, pressure is inversely proportional to volume",
          "Pressure is proportional to volume at constant temperature",
          "Volume is inversely proportional to pressure",
        ],
        0,
      ),
      "At constant pressure, volume is directly proportional to absolute temperature",
      [
        "Charles' law relates $V$ and $T$ with $P$ fixed.",
        "Recall the statement.",
      ],
    ),
    bq({
      key: "phys10a-gas-06",
      difficulty: "standard",
      prompt:
        "A balloon holds 2.0 dm³ of air at 27 °C. It is warmed to 127 °C at constant pressure. Find its new volume. (Use $T(\\text{K})=t(\\,^{\\circ}\\text{C})+273$.)",
      answer: num(2.67, "dm³", 0.01),
      finalAnswer: "2.67 dm³",
      steps: [
        [
          "$T_1=300\\ \\text{K}$, $T_2=400\\ \\text{K}$",
          "Convert temperatures to kelvin.",
          "M1",
        ],
        [
          "$V_2=2.0\\times\\frac{400}{300}=2.67\\ \\text{dm}^3$",
          "Charles' law: $V\\propto T$ at constant $P$.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-gas-07",
      "foundation",
      "State the pressure law for a fixed mass of gas.",
      mcq(
        [
          "At constant volume, pressure is directly proportional to absolute temperature",
          "At constant temperature, pressure is inversely proportional to volume",
          "Pressure is proportional to volume at constant temperature",
          "At constant pressure, volume is inversely proportional to temperature",
        ],
        0,
      ),
      "At constant volume, pressure is directly proportional to absolute temperature",
      [
        "The pressure law relates $P$ and $T$ with $V$ fixed.",
        "Recall the statement.",
      ],
    ),
    bq({
      key: "phys10a-gas-08",
      difficulty: "standard",
      prompt:
        "The air in a tyre is at a pressure of 200 kPa at 27 °C. On a hot day the temperature rises to 127 °C and the volume stays the same. Find the new pressure.",
      answer: num(267, "kPa", 1),
      finalAnswer: "About 267 kPa",
      steps: [
        [
          "$T_1=300\\ \\text{K}$, $T_2=400\\ \\text{K}$; $\\frac{P_1}{T_1}=\\frac{P_2}{T_2}$",
          "Use the pressure law with kelvin temperatures.",
          "M1",
        ],
        [
          "$P_2=200\\times\\frac{400}{300}=267\\ \\text{kPa}$",
          "Substitute and evaluate.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-gas-09",
      "standard",
      "Which formula correctly combines the three gas laws for a fixed mass of gas?",
      mcq(
        [
          "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$",
          "$P_1V_1T_1=P_2V_2T_2$",
          "$P_1V_1T_2=P_2V_2T_1$",
          "$P_1V_2T_1=P_2V_1T_2$",
        ],
        0,
      ),
      "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$",
      [
        "Combine Boyle, Charles and the pressure law.",
        "Recall the combined gas law.",
      ],
    ),
    q1(
      "phys10a-gas-10",
      "foundation",
      "Convert 27 °C to kelvin.",
      num(300, "K"),
      "300 K",
      [
        "$T=t+273=27+273=300\\ \\text{K}$.",
        "Add 273 to the Celsius temperature.",
      ],
    ),
    bq({
      key: "phys10a-gas-11",
      difficulty: "advanced",
      prompt:
        "A fixed mass of gas is at a pressure of 100 kPa, a volume of 4.0 dm³ and a temperature of 300 K. It is changed to a pressure of 200 kPa and a volume of 3.0 dm³. Find the new temperature.",
      answer: num(450, "K"),
      finalAnswer: "450 K (177 °C)",
      steps: [
        [
          "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$ so $T_2=T_1\\frac{P_2V_2}{P_1V_1}=300\\times\\frac{200\\times3}{100\\times4}$",
          "Rearrange the combined gas law.",
          "M1",
        ],
        [
          "$T_2=300\\times\\frac{600}{400}=450\\ \\text{K}$",
          "Evaluate; convert to °C only if asked.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-gas-12",
      "standard",
      "Why can a gas be compressed much more easily than a solid or liquid?",
      mcq(
        [
          "The molecules of a gas are far apart with large empty spaces between them",
          "Gas molecules are larger than liquid molecules",
          "Gas molecules do not move",
          "Gases have no mass",
        ],
        0,
      ),
      "The molecules of a gas are far apart with large empty spaces between them",
      [
        "Kinetic theory: gases have the largest particle spacing.",
        "Relate structure to compressibility.",
      ],
    ),
    q1(
      "phys10a-gas-13",
      "standard",
      "Why must kelvin (not Celsius) be used in the gas laws?",
      mcq(
        [
          "The laws depend on absolute temperature; Celsius does not start from absolute zero",
          "Kelvin is easier to measure",
          "Celsius cannot measure high temperatures",
          "The laws were written for kelvin only",
        ],
        0,
      ),
      "The laws depend on absolute temperature; Celsius does not start from absolute zero",
      [
        "Gas laws are proportionalities in absolute temperature.",
        "Explain the requirement.",
      ],
    ),
    q1(
      "phys10a-gas-14",
      "advanced",
      "For Boyle's law at constant temperature, the graph of pressure $P$ against volume $V$ is:",
      mcq(
        [
          "A curve falling steeply at small $V$ and flattening at large $V$",
          "A straight line through the origin",
          "A horizontal straight line",
          "A straight line rising from the origin",
        ],
        0,
      ),
      "A curve falling steeply at small $V$ and flattening at large $V$",
      [
        "$P\\propto\\frac{1}{V}$ gives a rectangular hyperbola.",
        "Identify the shape from the equation.",
      ],
    ),
    q1(
      "phys10a-gas-15",
      "standard",
      "Two identical balloons at the same pressure contain air, one at 27 °C and the other at 127 °C. Which balloon has the larger volume?",
      mcq(
        [
          "The balloon at 127 °C",
          "The balloon at 27 °C",
          "Both the same",
          "Cannot be told",
        ],
        0,
      ),
      "The balloon at 127 °C",
      [
        "Charles' law: at constant $P$, $V\\propto T$; 400 K > 300 K.",
        "Apply Charles' law.",
      ],
    ),
    q1(
      "phys10a-gas-16",
      "standard",
      "On a hot afternoon the pressure of the air in a car tyre rises even though the tyre is not visibly expanding. Which gas law explains this?",
      mcq(
        [
          "The pressure law: at constant volume, pressure is proportional to absolute temperature",
          "Boyle's law",
          "Charles' law",
          "No gas law applies",
        ],
        0,
      ),
      "The pressure law: at constant volume, pressure is proportional to absolute temperature",
      [
        "Volume is fixed by the rigid tyre, so $P\\propto T$.",
        "Identify the constant quantity.",
      ],
    ),
    bq({
      key: "phys10a-gas-17",
      difficulty: "advanced",
      prompt:
        "A fixed mass of gas occupies 500 cm³ at a pressure of 100 kPa and a temperature of 27 °C. It is heated to 127 °C and the pressure falls to 50 kPa. Find the new volume.",
      answer: num(1333, "cm³", 2),
      finalAnswer: "About 1333 cm³ (1.33 dm³)",
      steps: [
        [
          "$T_1=300\\ \\text{K}$, $T_2=400\\ \\text{K}$; $V_2=V_1\\frac{P_1}{P_2}\\frac{T_2}{T_1}$",
          "Rearrange the combined gas law for $V_2$.",
          "M1",
        ],
        [
          "$V_2=500\\times\\frac{100}{50}\\times\\frac{400}{300}=1333\\ \\text{cm}^3$",
          "Substitute and evaluate.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Upthrust and buoyancy                                            */
/* ------------------------------------------------------------------ */

const upthrust = makeConcept({
  slug: "upthrust-buoyancy-and-floating",
  title: "Upthrust and buoyancy",
  summary:
    "State Archimedes' principle, explain floating and sinking using upthrust, and solve simple buoyancy problems.",
  lesson: {
    objectives: [
      "Define upthrust and state Archimedes' principle",
      "Explain why objects float or sink in terms of density and upthrust",
      "Calculate upthrust from the weight of displaced fluid",
      "Describe the action of the hydrometer and ships",
    ],
    explanation: [
      "Upthrust (or buoyant force) is the upward force exerted on an object immersed in a fluid (liquid or gas). Pressure increases with depth, so the pressure on the lower surface of an object is greater than on the upper surface, producing a net upward force.",
      "Archimedes' principle states that the upthrust on an object equals the weight of the fluid displaced by the object. For a floating object, the upthrust equals the weight of the object. For a fully submerged object, the upthrust equals the weight of the fluid that would fill its volume, $W=\\rho V g$.",
      "An object floats if its average density is less than the density of the fluid; it sinks if its density is greater. A steel ship floats because its hollow shape gives it a large volume and hence a low average density, so it displaces enough water to support its weight. A solid steel block sinks because its density is greater than that of water.",
      "The fraction of a floating object submerged equals the ratio of its density to the density of the fluid: $\\frac{\\rho_{object}}{\\rho_{fluid}}$. Ice (about 900 kg/m³) floats in water (1000 kg/m³) with about nine tenths of its volume submerged. A hydrometer uses this principle to measure the density of liquids such as milk and battery acid.",
    ],
    keyFacts: [
      {
        title: "Archimedes' principle",
        statement: "Upthrust = weight of the fluid displaced by the object.",
      },
      {
        title: "Floating condition",
        statement:
          "A floating object: upthrust = its weight, and $\\frac{\\rho_{object}}{\\rho_{fluid}}$ of its volume is submerged.",
      },
      {
        title: "Density rule",
        statement:
          "Object floats if $\\rho_{object}<\\rho_{fluid}$; sinks if $\\rho_{object}>\\rho_{fluid}$.",
      },
    ],
    workedExample: {
      problem:
        "A block of wood of volume 0.003 m³ floats in water of density 1000 kg/m³. Taking $g=10\\ \\text{N/kg}$, find the upthrust when the block is floating.",
      steps: [
        "When floating, upthrust equals the weight of the block.",
        "Weight of displaced water when fully submerged would be $1000\\times0.003\\times10=30\\ \\text{N}$, but the block floats, so only part is submerged.",
        "Upthrust = weight of the wood; for this calculation use the displaced-water approach only when fully immersed. A floating block displaces water whose weight equals its own weight.",
      ],
      answer:
        "Upthrust equals the weight of the wood (equal to the weight of the water displaced)",
    },
    commonMistakes: [
      "Thinking upthrust depends on the depth of immersion rather than the volume of fluid displaced",
      "Forgetting that a floating object's upthrust equals its weight, not the weight of water filling its whole volume",
      "Believing steel cannot float at all; a hollow steel ship has low average density",
      "Confusing mass and weight when calculating upthrust",
    ],
    realLifeLink:
      "Fishermen on Lake Victoria load canoes until they sit low in the water; each added load increases the weight that must be balanced by upthrust from the displaced water. Sailors on dhows rely on the same principle.",
    diagrams: [
      table(
        ["Object", "Density (kg/m³)", "In water (1000 kg/m³)"],
        [
          ["Ice", "900", "Floats, about 9/10 submerged"],
          ["Wood", "600", "Floats, about 6/10 submerged"],
          ["Cork", "240", "Floats, about 1/4 submerged"],
          ["Stone", "2500", "Sinks"],
          ["Iron nail", "7800", "Sinks"],
        ],
        "Density decides floating or sinking",
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Archimedes' principle",
      statement:
        "The upthrust on an object in a fluid equals the weight of the fluid it displaces.",
    },
    {
      kind: "principle",
      title: "Floating",
      statement:
        "A floating object has upthrust equal to its weight; its submerged fraction equals $\\rho_{object}/\\rho_{fluid}$.",
    },
  ],
  questions: [
    q1(
      "phys10a-up-01",
      "foundation",
      "What is meant by upthrust (buoyant force)?",
      mcq(
        [
          "The upward force exerted on an object immersed in a fluid",
          "The downward force of gravity on an object",
          "The sideways force of moving water",
          "The force that pushes objects apart",
        ],
        0,
      ),
      "The upward force exerted on an object immersed in a fluid",
      ["Upthrust acts upwards on immersed objects.", "Recall the definition."],
    ),
    q1(
      "phys10a-up-02",
      "foundation",
      "State Archimedes' principle.",
      mcq(
        [
          "The upthrust on an object equals the weight of the fluid displaced by the object",
          "Every object in water weighs less by its own weight",
          "Pressure is the same at all depths in a liquid",
          "A floating object has no weight",
        ],
        0,
      ),
      "The upthrust on an object equals the weight of the fluid displaced by the object",
      [
        "Archimedes' principle links upthrust to displaced fluid weight.",
        "Recall the principle.",
      ],
    ),
    q1(
      "phys10a-up-03",
      "foundation",
      "A steel ship floats on water even though a steel nail sinks. Why?",
      mcq(
        [
          "The hollow ship has a low average density because of the air inside, so it displaces enough water",
          "Steel becomes lighter in water",
          "The sea is salty",
          "Ships have engines that push them up",
        ],
        0,
      ),
      "The hollow ship has a low average density because of the air inside, so it displaces enough water",
      [
        "Average density decides floating, not the material alone.",
        "Compare ship and nail.",
      ],
    ),
    q1(
      "phys10a-up-04",
      "standard",
      "A stone sinks in water but a piece of wood of the same size floats. What does this show?",
      mcq(
        [
          "The stone has a greater density than water while the wood has a smaller density",
          "The stone is heavier because of its shape",
          "Wood repels water",
          "Water pushes harder on wood",
        ],
        0,
      ),
      "The stone has a greater density than water while the wood has a smaller density",
      [
        "Density relative to the fluid decides sinking or floating.",
        "Compare densities.",
      ],
    ),
    q1(
      "phys10a-up-05",
      "standard",
      "A wooden block of weight 50 N floats in water. What is the upthrust on the block?",
      mcq(["50 N", "Less than 50 N", "More than 50 N", "Zero"], 0),
      "50 N",
      [
        "For a floating object, upthrust equals its weight.",
        "Apply the floating condition.",
      ],
    ),
    bq({
      key: "phys10a-up-06",
      difficulty: "standard",
      prompt:
        "A solid block is lowered until it is fully immersed in water and displaces 0.004 m³ of water. Taking the density of water as 1000 kg/m³ and $g=10\\ \\text{N/kg}$, find the upthrust on the block.",
      answer: num(40, "N"),
      finalAnswer: "40 N",
      steps: [
        [
          "Upthrust = weight of displaced water $=\\rho V g$",
          "Apply Archimedes' principle.",
          "M1",
        ],
        [
          "$U=1000\\times0.004\\times10=40\\ \\text{N}$",
          "Substitute and evaluate.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-up-07",
      "foundation",
      "What is a hydrometer used for?",
      mcq(
        [
          "Measuring the density of liquids such as milk",
          "Measuring the temperature of liquids",
          "Measuring the depth of a lake",
          "Measuring wind speed",
        ],
        0,
      ),
      "Measuring the density of liquids such as milk",
      [
        "A hydrometer floats higher or lower depending on liquid density.",
        "Recall the instrument's use.",
      ],
    ),
    bq({
      key: "phys10a-up-08",
      difficulty: "standard",
      prompt:
        "Ice has a density of about 900 kg/m³ and water has a density of 1000 kg/m³. What fraction of a floating iceberg is submerged in the water?",
      answer: num(0.9),
      finalAnswer: "0.9 (nine tenths)",
      steps: [
        [
          "Fraction submerged $=\\frac{\\rho_{ice}}{\\rho_{water}}=\\frac{900}{1000}$",
          "For a floating object the submerged fraction equals the density ratio.",
          "M1",
        ],
        ["Fraction $=0.9$", "Evaluate.", "A1"],
      ],
    }),
    q1(
      "phys10a-up-09",
      "standard",
      "Why does a hot air balloon rise?",
      mcq(
        [
          "The heated air inside is less dense than the cooler air outside, so the upthrust exceeds the weight",
          "The burner pushes the balloon upwards",
          "Hot air is heavier than cold air",
          "The balloon is made of steel",
        ],
        0,
      ),
      "The heated air inside is less dense than the cooler air outside, so the upthrust exceeds the weight",
      [
        "Heating reduces air density inside the envelope.",
        "Apply buoyancy in a gas.",
      ],
    ),
    q1(
      "phys10a-up-10",
      "foundation",
      "A boat floats higher in the water when some of its cargo is unloaded. Why?",
      mcq(
        [
          "The smaller weight needs a smaller upthrust, so less of the hull is submerged",
          "The water becomes less dense",
          "The boat becomes lighter than air",
          "Unloading changes the shape of the water",
        ],
        0,
      ),
      "The smaller weight needs a smaller upthrust, so less of the hull is submerged",
      [
        "Upthrust must equal weight when floating.",
        "Relate weight to submerged depth.",
      ],
    ),
    bq({
      key: "phys10a-up-11",
      difficulty: "standard",
      prompt:
        "A wooden boat and its passengers have a total mass of 2000 kg. Find the volume of water displaced when the boat floats. Take $g=10\\ \\text{N/kg}$ and the density of water as 1000 kg/m³.",
      answer: num(2, "m³"),
      finalAnswer: "2 m³",
      steps: [
        [
          "Weight $=2000\\times10=20\\,000\\ \\text{N}$; upthrust equals this when floating",
          "Floating condition: $U=W$.",
          "M1",
        ],
        [
          "$V=\\frac{W}{\\rho g}=\\frac{20\\,000}{1000\\times10}=2\\ \\text{m}^3$",
          "Upthrust $=\\rho V g$, so $V=\\frac{U}{\\rho g}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-up-12",
      "standard",
      "A man feels lighter when he stands in a swimming pool than when he stands on the grass. Explain.",
      text([
        "upthrust",
        "water pushes up on him",
        "apparent weight reduced by upthrust",
      ]),
      "The water exerts an upward upthrust on him, which reduces his apparent weight.",
      [
        "Upthrust acts upward on the immersed body.",
        "Explain the feeling of lightness.",
      ],
    ),
    q1(
      "phys10a-up-13",
      "standard",
      "An object floats in water but sinks in cooking oil. What can be deduced about the object's density?",
      mcq(
        [
          "Its density is between that of oil and that of water",
          "Its density is greater than water",
          "Its density is less than oil",
          "Its density equals that of oil",
        ],
        0,
      ),
      "Its density is between that of oil and that of water",
      [
        "It floats in the denser fluid (water) but sinks in the less dense one (oil).",
        "Compare the two fluids' densities.",
      ],
    ),
    bq({
      key: "phys10a-up-14",
      difficulty: "advanced",
      prompt:
        "A block of wood has a density of 800 kg/m³ and floats in water of density 1000 kg/m³. What fraction of the block's volume is submerged?",
      answer: num(0.8),
      finalAnswer: "0.8 (four fifths)",
      steps: [
        [
          "Fraction submerged $=\\frac{\\rho_{object}}{\\rho_{water}}=\\frac{800}{1000}$",
          "Use the floating fraction formula.",
          "M1",
        ],
        ["Fraction $=0.8$", "Evaluate.", "A1"],
      ],
    }),
    q1(
      "phys10a-up-15",
      "advanced",
      "An iron nail sinks in water but an iron ship floats. What is the best explanation?",
      mcq(
        [
          "The ship's average density is less than water because it encloses a large volume of air",
          "The ship's iron is a different type of iron",
          "The nail is magnetic",
          "Water cannot support iron in any form",
        ],
        0,
      ),
      "The ship's average density is less than water because it encloses a large volume of air",
      [
        "Average density, not material, decides floating.",
        "Compare nail and ship.",
      ],
    ),
    q1(
      "phys10a-up-16",
      "standard",
      "Study the table. Which substance will float in water (density 1000 kg/m³) but sink in a liquid of density 800 kg/m³?",
      mcq(["Cork", "Pine wood", "Aluminium", "Ice"], 3),
      "Ice",
      [
        "It must be denser than 800 but less dense than 1000 kg/m³.",
        "Only ice (900 kg/m³) satisfies both conditions.",
      ],
      table(
        ["Substance", "Density (kg/m³)"],
        [
          ["Cork", "240"],
          ["Pine wood", "500"],
          ["Aluminium", "2700"],
          ["Ice", "900"],
        ],
      ),
    ),
    bq({
      key: "phys10a-up-17",
      difficulty: "advanced",
      prompt:
        "A metal block of volume 0.005 m³ and weight 400 N is lowered until it is fully immersed in water of density 1000 kg/m³. Taking $g=10\\ \\text{N/kg}$, find (a) the upthrust on the block and (b) its apparent weight in water.",
      answer: num(350, "N"),
      finalAnswer: "Upthrust 50 N; apparent weight 350 N",
      steps: [
        [
          "Upthrust $=\\rho V g=1000\\times0.005\\times10=50\\ \\text{N}$",
          "Apply Archimedes' principle.",
          "M1 A1",
        ],
        [
          "Apparent weight $=400-50=350\\ \\text{N}$",
          "The upthrust reduces the apparent weight.",
          "M1 A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Lenses and optical power                                        */
/* ------------------------------------------------------------------ */

const lenses = makeConcept({
  slug: "lenses-and-power-of-a-lens",
  title: "Lenses and the power of a lens",
  summary:
    "Distinguish convex and concave lenses, describe the images they form, and use the power of a lens $P=\\frac{1}{f}$.",
  lesson: {
    objectives: [
      "Distinguish convex and concave lenses and their effects on light",
      "Describe the image formed by a convex lens for different object positions",
      "State the lens formula $P=\\frac{1}{f}$ and the dioptre",
      "Describe applications such as the magnifying glass and lenses for eye defects",
    ],
    explanation: [
      "A convex (converging) lens is thicker in the middle and bends parallel rays so they meet at the principal focus on the other side. A concave (diverging) lens is thinner in the middle and makes parallel rays appear to come from a focal point on the same side as the object. The distance from the optical centre to the focus is the focal length $f$.",
      "For a convex lens, the image depends on where the object is placed. Object beyond $2f$: a real, inverted, diminished image between $f$ and $2f$ on the other side (used in cameras). Object between $f$ and $2f$: a real, inverted, magnified image beyond $2f$ (used in projectors). Object at $2f$: a real, inverted, same-size image at $2f$. Object inside $f$: a virtual, upright, magnified image on the same side as the object (the magnifying glass). A concave lens always forms a virtual, upright, diminished image.",
      "The power of a lens measures its ability to converge or diverge light: $P=\\frac{1}{f}$, where $f$ is in metres and $P$ is in dioptres (D). A short focal length means a high power and strong bending. Convex lenses have positive power and concave lenses negative power.",
      "Applications include the magnifying glass (convex lens, object inside $f$), the camera (convex lens forming a real image on a sensor), the projector and microscope, and spectacle lenses. Short-sightedness (myopia) is corrected with a concave lens; long-sightedness (hypermetropia) and presbyopia with a convex lens.",
    ],
    keyFacts: [
      {
        title: "Convex lens",
        statement:
          "Converging; forms real inverted images for objects outside $f$, and a virtual upright magnified image inside $f$.",
      },
      {
        title: "Concave lens",
        statement:
          "Diverging; always forms a virtual, upright, diminished image.",
      },
      {
        title: "Power",
        statement:
          "$P=\\frac{1}{f}$ with $f$ in metres; unit is the dioptre (D).",
      },
    ],
    workedExample: {
      problem: "A convex lens has a focal length of 0.2 m. Find its power.",
      steps: ["$P=\\frac{1}{f}=\\frac{1}{0.2}$.", "$P=5\\ \\text{D}$."],
      answer: "5 D",
    },
    commonMistakes: [
      "Confusing convex (converging) with concave (diverging) lenses",
      "Forgetting that the magnifying-glass image is virtual and on the same side as the object",
      "Using focal length in centimetres in $P=\\frac{1}{f}$ instead of metres",
      "Thinking a concave lens can form a real image",
    ],
    realLifeLink:
      "Opticians in Nairobi prescribe spectacle lenses measured in dioptres; a myopic patient needs a negative (concave) lens while a hypermetropic patient needs a positive (convex) lens.",
    diagrams: [
      table(
        ["Object position (convex lens)", "Image", "Use"],
        [
          ["Beyond 2f", "Real, inverted, diminished", "Camera"],
          ["Between f and 2f", "Real, inverted, magnified", "Projector"],
          ["At 2f", "Real, inverted, same size", "Copying"],
          ["Inside f", "Virtual, upright, magnified", "Magnifying glass"],
        ],
        "Images formed by a convex lens",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Power of a lens",
      statement: "$P=\\frac{1}{f}$, measured in dioptres.",
    },
    {
      kind: "principle",
      title: "Ray rules for a convex lens",
      statement:
        "A ray parallel to the axis passes through the focus; a ray through the optical centre is undeviated; a ray through the focus emerges parallel to the axis.",
    },
  ],
  questions: [
    q1(
      "phys10a-lens-01",
      "foundation",
      "What effect does a convex lens have on a parallel beam of light?",
      mcq(
        [
          "It converges the rays to a point called the principal focus",
          "It diverges the rays",
          "It reflects the rays",
          "It does not change the rays",
        ],
        0,
      ),
      "It converges the rays to a point called the principal focus",
      ["Convex lenses are converging lenses.", "Recall the effect on rays."],
    ),
    q1(
      "phys10a-lens-02",
      "foundation",
      "What is the name given to a concave lens?",
      mcq(
        [
          "A diverging lens",
          "A converging lens",
          "A reflecting lens",
          "A cylindrical lens",
        ],
        0,
      ),
      "A diverging lens",
      [
        "Concave lenses spread out parallel rays.",
        "Recall the alternative name.",
      ],
    ),
    q1(
      "phys10a-lens-03",
      "foundation",
      "A magnifying glass works when the object is placed:",
      mcq(
        [
          "Inside the focal length of a convex lens",
          "Beyond twice the focal length",
          "At the focal point of a concave lens",
          "Between two convex lenses",
        ],
        0,
      ),
      "Inside the focal length of a convex lens",
      [
        "The magnifying-glass image is virtual, upright and magnified.",
        "Recall the object position.",
      ],
    ),
    q1(
      "phys10a-lens-04",
      "standard",
      "An object is placed beyond $2f$ of a convex lens. Describe the image formed on a screen.",
      mcq(
        [
          "Real, inverted and diminished",
          "Real, inverted and magnified",
          "Virtual, upright and magnified",
          "Virtual, upright and diminished",
        ],
        0,
      ),
      "Real, inverted and diminished",
      [
        "Beyond $2f$ the image forms between $f$ and $2f$ on the other side.",
        "Recall the image table for a convex lens.",
      ],
    ),
    q1(
      "phys10a-lens-05",
      "standard",
      "An object is placed between $f$ and $2f$ of a convex lens. Where is the image formed?",
      mcq(
        [
          "Real, inverted and magnified, beyond $2f$",
          "Virtual, upright and magnified",
          "Real, inverted and diminished between $f$ and $2f$",
          "At the focal point",
        ],
        0,
      ),
      "Real, inverted and magnified, beyond $2f$",
      ["This is the projector arrangement.", "Recall the image position."],
    ),
    q1(
      "phys10a-lens-06",
      "foundation",
      "What is the formula for the power of a lens?",
      mcq(["$P=\\frac{1}{f}$", "$P=mf$", "$P=f-m$", "$P=\\frac{f}{m}$"], 0),
      "$P=\\frac{1}{f}$",
      ["Power is the reciprocal of focal length.", "Recall the formula."],
    ),
    bq({
      key: "phys10a-lens-07",
      difficulty: "standard",
      prompt:
        "A convex lens has a focal length of 0.5 m. Calculate its power in dioptres.",
      answer: num(2, "D"),
      finalAnswer: "2 D",
      steps: [
        [
          "$P=\\frac{1}{f}=\\frac{1}{0.5}$",
          "Apply $P=\\frac{1}{f}$ with $f$ in metres.",
          "M1",
        ],
        ["$P=2\\ \\text{D}$", "Evaluate with the unit dioptre.", "A1"],
      ],
    }),
    bq({
      key: "phys10a-lens-08",
      difficulty: "standard",
      prompt: "A lens has a power of 4 D. Find its focal length.",
      answer: num(0.25, "m"),
      finalAnswer: "0.25 m (25 cm)",
      steps: [
        ["$f=\\frac{1}{P}=\\frac{1}{4}$", "Rearrange $P=\\frac{1}{f}$.", "M1"],
        ["$f=0.25\\ \\text{m}$", "Evaluate with the unit.", "A1"],
      ],
    }),
    q1(
      "phys10a-lens-09",
      "foundation",
      "What is the SI unit of the power of a lens?",
      mcq(
        ["The dioptre (D)", "The metre (m)", "The newton (N)", "The watt (W)"],
        0,
      ),
      "The dioptre (D)",
      ["Power of a lens is measured in dioptres.", "Recall the unit."],
    ),
    q1(
      "phys10a-lens-10",
      "standard",
      "A person who is short-sighted (myopic) needs spectacles to see distant objects clearly. Which type of lens is used?",
      mcq(
        [
          "Concave (diverging)",
          "Convex (converging)",
          "Cylindrical",
          "No lens can help",
        ],
        0,
      ),
      "Concave (diverging)",
      [
        "A concave lens diverges the rays so the image moves onto the retina.",
        "Match the defect to the correction.",
      ],
    ),
    q1(
      "phys10a-lens-11",
      "standard",
      "A long-sighted (hypermetropic) person cannot focus on near objects clearly. Which lens corrects this defect?",
      mcq(
        [
          "Convex (converging)",
          "Concave (diverging)",
          "A plane mirror",
          "A prism",
        ],
        0,
      ),
      "Convex (converging)",
      [
        "A convex lens adds convergence so near objects focus on the retina.",
        "Match the defect to the correction.",
      ],
    ),
    q1(
      "phys10a-lens-12",
      "standard",
      "A camera forms a sharp image of a distant object on its sensor. Which type of lens does it use and what kind of image is formed?",
      mcq(
        [
          "Convex lens; real, inverted, diminished image",
          "Concave lens; virtual image",
          "Convex lens; virtual, upright image",
          "Concave lens; real image",
        ],
        0,
      ),
      "Convex lens; real, inverted, diminished image",
      [
        "The object is beyond $2f$, so the image is real and inverted on the sensor.",
        "Relate camera use to the image table.",
      ],
    ),
    q1(
      "phys10a-lens-13",
      "standard",
      "What type of image does a concave lens always form of a real object?",
      mcq(
        [
          "Virtual, upright and diminished",
          "Real, inverted and magnified",
          "Real, upright and same size",
          "Virtual, inverted and magnified",
        ],
        0,
      ),
      "Virtual, upright and diminished",
      [
        "A concave (diverging) lens always gives a virtual, upright, smaller image.",
        "Recall the concave lens rule.",
      ],
    ),
    q1(
      "phys10a-lens-14",
      "standard",
      "A ray of light passes through the optical centre of a thin lens. What happens to it?",
      mcq(
        [
          "It passes through undeviated",
          "It is reflected back",
          "It converges to the focus",
          "It is absorbed",
        ],
        0,
      ),
      "It passes through undeviated",
      [
        "Rays through the optical centre are not deviated.",
        "Recall the ray rule.",
      ],
    ),
    bq({
      key: "phys10a-lens-15",
      difficulty: "advanced",
      prompt:
        "A spectacle lens has a power of $-2.5\\ \\text{D}$. Find its focal length and state whether it is a convex or concave lens.",
      answer: num(-0.4, "m"),
      finalAnswer: "f = -0.4 m; concave (diverging) lens",
      steps: [
        [
          "$f=\\frac{1}{P}=\\frac{1}{-2.5}=-0.4\\ \\text{m}$",
          "Rearrange $P=\\frac{1}{f}$.",
          "M1",
        ],
        [
          "Negative power means a concave (diverging) lens",
          "Concave lenses have negative power.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-lens-16",
      "advanced",
      "Two convex lenses have focal lengths 0.1 m and 0.4 m. Which has the greater power?",
      mcq(
        [
          "The lens with $f=0.1\\ \\text{m}$",
          "The lens with $f=0.4\\ \\text{m}$",
          "Both have equal power",
          "Power cannot be compared",
        ],
        0,
      ),
      "The lens with $f=0.1\\ \\text{m}$",
      [
        "$P=\\frac{1}{f}$: smaller $f$ gives larger $P$; 10 D > 2.5 D.",
        "Compare the two powers.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Coulomb's law and electric field                                */
/* ------------------------------------------------------------------ */

const coulomb = makeConcept({
  slug: "coulombs-law-and-electric-field",
  title: "Coulomb's law and the electric field",
  summary:
    "State and apply Coulomb's law $F=\\frac{kq_1q_2}{r^2}$, and describe the electric field and its representation by field lines.",
  lesson: {
    objectives: [
      "State Coulomb's law and its equation",
      "Describe how the force between charges depends on charge and distance",
      "Define electric field strength $E=\\frac{F}{q}$",
      "Describe electric field lines and the uniform field between parallel plates",
    ],
    explanation: [
      "Coulomb's law gives the force between two point charges: $F=\\frac{kq_1q_2}{r^2}$, where $k=9\\times10^{9}\\ \\text{N m}^2\\text{C}^{-2}$, $q_1$ and $q_2$ are in coulombs and $r$ is the separation in metres. Like charges repel and unlike charges attract; the sign of the force follows the signs of the charges, but for magnitude calculations use the magnitudes. The force is inversely proportional to the square of the distance, so doubling the distance reduces the force to one quarter.",
      "The electric field strength $E$ at a point is defined as the force per unit charge: $E=\\frac{F}{q}$, with units $\\text{N C}^{-1}$ (equivalent to $\\text{V m}^{-1}$). The field due to a point charge is $E=\\frac{kq}{r^2}$. The field points in the direction of the force on a positive test charge: radially outward from a positive charge and radially inward towards a negative charge.",
      "Electric field lines show the direction of the force on a positive charge. They start on positive charges and end on negative charges, never cross, and are closer together where the field is stronger. Between two large parallel charged plates the field is uniform: the lines are parallel and equally spaced, and the field strength is $E=\\frac{V}{d}$.",
      "The electric force between charged particles is enormously stronger than the gravitational force between them, which is why charged balloons can lift bits of paper against gravity and why electrostatic effects dominate at small scales.",
    ],
    keyFacts: [
      {
        title: "Coulomb's law",
        statement:
          "$F=\\frac{kq_1q_2}{r^2}$ with $k=9\\times10^{9}\\ \\text{N m}^2\\text{C}^{-2}$.",
      },
      {
        title: "Inverse square",
        statement:
          "Doubling the separation reduces the force to $\\frac{1}{4}$; tripling it reduces the force to $\\frac{1}{9}$.",
      },
      {
        title: "Electric field",
        statement:
          "$E=\\frac{F}{q}=\\frac{kq}{r^2}$ for a point charge; unit $\\text{N C}^{-1}$.",
      },
    ],
    workedExample: {
      problem:
        "Two charges of $1\\times10^{-6}\\ \\text{C}$ and $2\\times10^{-6}\\ \\text{C}$ are 0.1 m apart. Calculate the force between them.",
      steps: [
        "$F=\\frac{9\\times10^{9}\\times1\\times10^{-6}\\times2\\times10^{-6}}{(0.1)^2}$.",
        "$F=\\frac{1.8\\times10^{-2}}{0.01}=1.8\\ \\text{N}$.",
      ],
      answer: "1.8 N",
    },
    commonMistakes: [
      "Using $r$ instead of $r^2$ in the denominator",
      "Adding charges when they should multiply in Coulomb's law",
      "Forgetting to square the separation when the distance changes",
      "Thinking field lines can cross or start on negative charges",
    ],
    realLifeLink:
      "A photocopier uses electrostatic attraction to move toner onto paper, and a Van de Graaff generator in a school physics lab shows how large charges produce strong electric fields.",
    diagrams: [
      table(
        ["Change", "Effect on force between two charges"],
        [
          ["One charge doubled", "Force doubles"],
          ["Both charges doubled", "Force becomes four times"],
          ["Distance doubled", "Force becomes one quarter"],
          ["Distance halved", "Force becomes four times"],
        ],
        "How F changes with q and r",
      ),
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Coulomb's law",
      statement: "$F=\\frac{kq_1q_2}{r^2}$.",
    },
    {
      kind: "definition",
      title: "Electric field strength",
      statement: "$E=\\frac{F}{q}$, the force per unit positive charge.",
    },
  ],
  questions: [
    q1(
      "phys10a-field-01",
      "foundation",
      "State Coulomb's law for the force between two point charges.",
      mcq(
        [
          "The force is proportional to the product of the charges and inversely proportional to the square of their separation",
          "The force is proportional to the sum of the charges",
          "The force is inversely proportional to the separation",
          "The force is independent of distance",
        ],
        0,
      ),
      "The force is proportional to the product of the charges and inversely proportional to the square of their separation",
      ["Coulomb's law is $F=\\frac{kq_1q_2}{r^2}$.", "Recall the statement."],
    ),
    q1(
      "phys10a-field-02",
      "foundation",
      "What is the value of the Coulomb constant $k$?",
      mcq(
        [
          "$9\\times10^{9}\\ \\text{N m}^2\\text{C}^{-2}$",
          "$9\\times10^{-9}\\ \\text{N m}^2\\text{C}^{-2}$",
          "$6.67\\times10^{-11}\\ \\text{N m}^2\\text{kg}^{-2}$",
          "$3\\times10^{8}\\ \\text{m/s}$",
        ],
        0,
      ),
      "$9\\times10^{9}\\ \\text{N m}^2\\text{C}^{-2}$",
      [
        "$k=9\\times10^{9}\\ \\text{N m}^2\\text{C}^{-2}$.",
        "Recall the constant.",
      ],
    ),
    bq({
      key: "phys10a-field-03",
      difficulty: "standard",
      prompt:
        "Two point charges of $1\\times10^{-6}\\ \\text{C}$ and $2\\times10^{-6}\\ \\text{C}$ are placed 0.1 m apart. Calculate the force between them. Take $k=9\\times10^{9}\\ \\text{N m}^2\\text{C}^{-2}$.",
      answer: num(1.8, "N"),
      finalAnswer: "1.8 N",
      steps: [
        [
          "$F=\\frac{9\\times10^{9}\\times(1\\times10^{-6})(2\\times10^{-6})}{(0.1)^2}$",
          "Substitute into Coulomb's law.",
          "M1",
        ],
        [
          "$F=\\frac{1.8\\times10^{-2}}{0.01}=1.8\\ \\text{N}$",
          "Evaluate with the unit.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-field-04",
      "standard",
      "The distance between two charges is doubled while the charges stay the same. What happens to the force between them?",
      mcq(
        [
          "It becomes one quarter",
          "It halves",
          "It stays the same",
          "It doubles",
        ],
        0,
      ),
      "It becomes one quarter",
      [
        "$F\\propto\\frac{1}{r^2}$: doubling $r$ gives $\\frac{1}{4}$ of the force.",
        "Apply the inverse square law.",
      ],
    ),
    q1(
      "phys10a-field-05",
      "standard",
      "The separation of two charges is reduced to one third of its original value. By what factor does the force change?",
      mcq(
        [
          "Nine times greater",
          "Three times greater",
          "Six times greater",
          "Unchanged",
        ],
        0,
      ),
      "Nine times greater",
      [
        "$F\\propto\\frac{1}{r^2}$: $\\frac{1}{(1/3)^2}=9$.",
        "Apply the inverse square law.",
      ],
    ),
    q1(
      "phys10a-field-06",
      "standard",
      "Both charges in a pair are doubled while their separation stays the same. What happens to the force?",
      mcq(
        [
          "It becomes four times greater",
          "It doubles",
          "It stays the same",
          "It becomes eight times greater",
        ],
        0,
      ),
      "It becomes four times greater",
      ["$F\\propto q_1q_2$: $(2\\times2)=4$ times.", "Apply Coulomb's law."],
    ),
    q1(
      "phys10a-field-07",
      "foundation",
      "How is the electric field strength $E$ at a point defined?",
      mcq(
        [
          "The force per unit positive charge placed at that point",
          "The total charge at that point",
          "The potential difference across the point",
          "The current flowing through the point",
        ],
        0,
      ),
      "The force per unit positive charge placed at that point",
      ["$E=\\frac{F}{q}$.", "Recall the definition."],
    ),
    bq({
      key: "phys10a-field-08",
      difficulty: "standard",
      prompt:
        "A charge of $0.02\\ \\text{C}$ experiences a force of 3 N in an electric field. Calculate the field strength at that point.",
      answer: num(150, "N/C"),
      finalAnswer: "150 N/C",
      steps: [
        ["$E=\\frac{F}{q}$", "Apply the field strength definition.", "M1"],
        [
          "$E=\\frac{3}{0.02}=150\\ \\text{N C}^{-1}$",
          "Substitute and evaluate.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-field-09",
      "foundation",
      "What is the SI unit of electric field strength?",
      mcq(
        [
          "$\\text{N C}^{-1}$ (or $\\text{V m}^{-1}$)",
          "$\\text{C m}^{-1}$",
          "$\\text{N C}$",
          "$\\text{V C}^{-1}$",
        ],
        0,
      ),
      "$\\text{N C}^{-1}$ (or $\\text{V m}^{-1}$)",
      ["$E=\\frac{F}{q}$, so unit is newton per coulomb.", "Recall the unit."],
    ),
    q1(
      "phys10a-field-10",
      "standard",
      "Describe the direction of the electric field around a positively charged sphere.",
      mcq(
        [
          "Radially outwards from the charge",
          "Radially inwards towards the charge",
          "Around the charge in circles",
          "Parallel to the surface",
        ],
        0,
      ),
      "Radially outwards from the charge",
      [
        "The field points in the direction of force on a positive test charge.",
        "Recall field direction.",
      ],
    ),
    q1(
      "phys10a-field-11",
      "foundation",
      "Which statement about electric field lines is correct?",
      mcq(
        [
          "They never cross and start on positive charges, ending on negative charges",
          "They can cross at the midpoint",
          "They always form closed loops like magnetic field lines",
          "They start on negative charges",
        ],
        0,
      ),
      "They never cross and start on positive charges, ending on negative charges",
      [
        "Field lines begin on positive and end on negative charges.",
        "Recall the rules of field lines.",
      ],
    ),
    q1(
      "phys10a-field-12",
      "standard",
      "What is the electric field like between two large parallel charged plates?",
      mcq(
        [
          "Uniform, with parallel equally spaced field lines",
          "Radial, like around a point charge",
          "Zero everywhere",
          "Random and changing",
        ],
        0,
      ),
      "Uniform, with parallel equally spaced field lines",
      [
        "Between large parallel plates the field is uniform.",
        "Recall the parallel-plate field.",
      ],
    ),
    q1(
      "phys10a-field-13",
      "standard",
      "Why is the electric force between two charged particles much stronger than the gravitational force between them?",
      mcq(
        [
          "The Coulomb constant $k$ is enormously larger than the gravitational constant $G$",
          "Electric charges are heavier than masses",
          "Gravity does not act on small particles",
          "The charges move faster than gravity",
        ],
        0,
      ),
      "The Coulomb constant $k$ is enormously larger than the gravitational constant $G$",
      [
        "Compare $k=9\\times10^{9}$ with $G=6.67\\times10^{-11}$.",
        "Compare the constants.",
      ],
    ),
    q1(
      "phys10a-field-14",
      "standard",
      "Two identical point charges are moved closer together. How does the electric field strength at a fixed point near them change?",
      mcq(
        [
          "It increases, since field strength also follows an inverse square law with distance",
          "It decreases",
          "It stays the same",
          "It becomes zero",
        ],
        0,
      ),
      "It increases, since field strength also follows an inverse square law with distance",
      [
        "$E=\\frac{kq}{r^2}$ for a point charge.",
        "Apply the inverse square relationship.",
      ],
    ),
    bq({
      key: "phys10a-field-15",
      difficulty: "advanced",
      prompt:
        "The force between two charges is 8 N when they are a distance $r$ apart. Find the force when the separation is halved and one of the charges is doubled.",
      answer: num(64, "N"),
      finalAnswer: "64 N",
      steps: [
        [
          "New separation $=\\frac{r}{2}$ gives a factor $\\frac{1}{(1/2)^2}=4$; doubling one charge gives another factor of 2",
          "Apply the inverse square and charge factors separately.",
          "M1",
        ],
        [
          "$F=8\\times4\\times2=64\\ \\text{N}$",
          "Multiply the factors with the original force.",
          "A1",
        ],
      ],
    }),
    q1(
      "phys10a-field-16",
      "advanced",
      "The field strength due to a point charge is measured at two distances, $r$ and $2r$. What is the ratio of the field strengths $E_r : E_{2r}$?",
      mcq(["4 : 1", "2 : 1", "1 : 1", "1 : 4"], 0),
      "4 : 1",
      [
        "$E\\propto\\frac{1}{r^2}$: halving the distance quadruples the field.",
        "Apply the inverse square law.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand export                                                       */
/* ------------------------------------------------------------------ */

export const physics10ExpandA: StrandSeed = {
  slug: "heat-fluids-optics-and-fields",
  title: "Heat, Fluids, Optics and Electric Fields",
  subStrands: [
    {
      slug: "heat-and-change-of-state",
      title: "Heat and Change of State",
      description:
        "Specific heat capacity, latent heat, and the heating and cooling curves of substances.",
      concepts: [specificHeat, latentHeat],
    },
    {
      slug: "gases-and-buoyancy",
      title: "Gases and Buoyancy",
      description:
        "Boyle's, Charles' and the pressure law for gases, and upthrust, Archimedes' principle and floating.",
      concepts: [gasLaws, upthrust],
    },
    {
      slug: "optics-and-electric-fields",
      title: "Optics and Electric Fields",
      description:
        "Convex and concave lenses, power of a lens, Coulomb's law and electric field strength.",
      concepts: [lenses, coulomb],
    },
  ],
};
