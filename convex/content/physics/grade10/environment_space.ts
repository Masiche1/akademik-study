import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type {
  BarChartDiagram,
  LineGraphDiagram,
} from "../../../schema/diagram.ts";
import {
  IMG,
  img,
  makeConcept,
  net,
  ring,
  s,
  table,
  vq,
} from "../../science/_helpers.ts";

/* Grade 10 Physics, Strand: Environmental and Space Physics.
 * Sub-strands: greenhouse effect and climate change; introduction to space physics. */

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

/* ------------------------------------------------------------------ */
/* Greenhouse effect and climate change                                */
/* ------------------------------------------------------------------ */

const greenhousePhoto = img(
  IMG.greenhouse,
  "Sunlight entering the atmosphere and heat being trapped by greenhouse gases",
  "The greenhouse effect keeps the Earth warm.",
);

const greenhouseNet = (missing: boolean) =>
  net(
    "How the greenhouse effect works",
    [
      ["sun", "Sun", 0, 0, "sun", "process"],
      ["sw", "Short-wave radiation", 0.5, 0, "zap"],
      ["earth", "Earth's surface warms", 0.5, 0.5, "globe"],
      ["lw", missing ? "?" : "Long-wave infrared", 0, 0.55, "flame"],
      ["ghg", "Greenhouse gases trap heat", 0, 1, "cloud"],
      ["warm", "Lower atmosphere warms", 0.75, 1, "thermometer", "result"],
    ],
    [
      ["sun", "sw", "light and heat"],
      ["sw", "earth", "absorbed"],
      ["earth", "lw", "re-emitted"],
      ["lw", "ghg", "absorbed"],
      ["ghg", "warm", "re-radiated"],
      ["ghg", "earth", "back to ground", { bend: 0.25, dashed: true }],
    ],
    [
      [
        "Short-wave radiation arrives",
        "The Sun gives out light, ultraviolet and short-wave infrared radiation. Most of it passes through the atmosphere.",
        "sun",
      ],
      [
        "Earth's surface absorbs it",
        "Land, forests and the sea absorb the radiation and become warm.",
        "globe",
      ],
      [
        "Long-wave infrared is emitted",
        "The warm Earth gives out heat as long-wave infrared radiation, which has a longer wavelength than the radiation from the Sun.",
        "flame",
      ],
      [
        "Greenhouse gases trap heat",
        "Carbon dioxide, methane, water vapour and other gases absorb the long-wave infrared and send some of it back to the ground.",
        "cloud",
      ],
      [
        "The lower atmosphere warms",
        "Because heat is trapped, the average temperature of the Earth is about 15 degrees Celsius instead of about -18 degrees Celsius.",
        "thermometer",
      ],
    ],
    {
      aspect: 1.2,
      caption:
        "Short-wave radiation gets in. Long-wave radiation is partly trapped on the way out.",
    },
  );

const co2Graph: LineGraphDiagram = {
  type: "lineGraph",
  categories: ["1960", "1980", "2000", "2020"],
  values: [317, 339, 369, 413],
  xLabel: "Year",
  yLabel: "Carbon dioxide in air (ppm)",
  yStep: 50,
  caption:
    "Approximate yearly average carbon dioxide in the air (parts per million).",
};

const sourcesBar: BarChartDiagram = {
  type: "barChart",
  categories: ["Carbon dioxide", "Methane", "Nitrous oxide", "CFCs and others"],
  values: [76, 16, 6, 2],
  xLabel: "Greenhouse gas",
  yLabel: "Share of warming effect (%)",
  yStep: 20,
  caption: "Approximate share of human-caused greenhouse gas emissions.",
};

const greenhouseEffect = makeConcept({
  slug: "greenhouse-gases-and-the-greenhouse-effect",
  title: "Greenhouse gases and the greenhouse effect",
  summary:
    "Name the main greenhouse gases and their sources, and explain how they trap heat in the atmosphere.",
  lesson: {
    objectives: [
      "Name the main greenhouse gases and one source of each",
      "Explain the natural greenhouse effect in terms of short-wave and long-wave radiation",
      "Distinguish the natural greenhouse effect from the enhanced greenhouse effect",
    ],
    explanation: [
      "Greenhouse gases are gases in the atmosphere that absorb heat radiated from the Earth. The main ones are water vapour, carbon dioxide ($\\text{CO}_2$), methane ($\\text{CH}_4$), nitrous oxide ($\\text{N}_2\\text{O}$) and chlorofluorocarbons (CFCs). Carbon dioxide comes from burning fuels such as charcoal, wood and petrol and from deforestation. Methane comes from cattle, rice fields, swamps and rubbish dumps. Nitrous oxide comes from fertilisers. CFCs came from old fridges and aerosol sprays.",
      "The Sun is very hot, so it gives out short-wave radiation such as light. This passes through the atmosphere and warms the Earth's surface. The warm surface then emits long-wave infrared radiation. Greenhouse gases absorb much of this infrared and re-emit it in all directions, including back to the ground. In this way heat is trapped in the lower atmosphere, a bit like the glass of a greenhouse in which sukuma wiki seedlings are grown.",
      "The natural greenhouse effect is useful. Without it the average temperature of the Earth would be about $-18\\,^{\\circ}\\text{C}$ and water would be frozen, but with it the average is about $15\\,^{\\circ}\\text{C}$, which supports life. The problem begins when human activities add extra greenhouse gases. This is the enhanced greenhouse effect, which traps more heat than before.",
      "Since about 1750, the amount of carbon dioxide in the air has risen from about 280 ppm (parts per million) to over 410 ppm. The main causes are burning fossil fuels in vehicles, factories and power stations, cutting down forests that would have absorbed $\\text{CO}_2$ in photosynthesis, and farming practices that release methane and nitrous oxide.",
    ],
    keyFacts: [
      {
        title: "Main gases",
        statement:
          "Water vapour, carbon dioxide, methane, nitrous oxide and CFCs.",
      },
      {
        title: "Mechanism",
        statement:
          "Short-wave radiation gets in; long-wave infrared from the warm Earth is trapped by greenhouse gases.",
      },
      {
        title: "Enhanced effect",
        statement:
          "Human activities add extra greenhouse gases and cause extra warming.",
      },
    ],
    workedExample: {
      problem:
        "The carbon dioxide in the air rose from 317 ppm in 1960 to 413 ppm in 2020. Find the percentage increase, to the nearest whole number.",
      diagram: co2Graph,
      steps: [
        "Increase $=413-317=96$ ppm.",
        "Percentage increase $=\\frac{96}{317}\\times100$.",
        "$\\approx30\\%$.",
      ],
      answer: "About 30%",
    },
    commonMistakes: [
      "Saying the greenhouse effect is always harmful; the natural effect keeps the Earth warm enough for life",
      "Confusing the greenhouse effect with the hole in the ozone layer",
      "Saying that the Sun's radiation is trapped; it is the heat re-emitted from the Earth that is trapped",
    ],
    realLifeLink:
      "A farmer in Naivasha uses a greenhouse to grow roses and vegetables. Glass and plastic trap warm air, but in the atmosphere gases do the same job on a much larger scale.",
    diagrams: [
      greenhousePhoto,
      greenhouseNet(false),
      table(
        ["Gas", "Main sources"],
        [
          ["Carbon dioxide", "Burning fuels, deforestation, factories"],
          ["Methane", "Cattle, rice fields, landfills"],
          ["Nitrous oxide", "Fertilisers, burning biomass"],
          ["CFCs", "Old fridges, aerosol sprays"],
        ],
        "Greenhouse gases and their sources",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Greenhouse effect",
      statement:
        "Greenhouse gases absorb long-wave infrared emitted by the Earth and re-radiate it, warming the lower atmosphere.",
    },
    {
      kind: "property",
      title: "Radiation wavelengths",
      statement:
        "The Sun emits short-wave radiation; the warm Earth emits long-wave infrared.",
    },
  ],
  questions: [
    vq({
      key: "phy10-green-1",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the greenhouse gas released from cattle, rice fields and rubbish dumps (the cell marked ?).",
      diagram: table(
        ["Gas", "Main source"],
        [
          ["Carbon dioxide", "Burning fuels"],
          ["?", "Cattle, rice fields, landfills"],
          ["Nitrous oxide", "Fertilisers"],
        ],
      ),
      answer: text("methane", "ch4"),
      finalAnswer: "Methane",
      steps: [
        s(
          "Methane is produced by cattle, wet rice fields and rotting waste",
          "Recall of sources.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-green-2",
      difficulty: "foundation",
      prompt:
        "In the flow chart, what type of radiation is marked ?, the radiation that leaves the warm Earth?",
      diagram: greenhouseNet(true),
      answer: mcq(
        ["Long-wave infrared", "Ultraviolet", "Short-wave light", "Gamma rays"],
        0,
      ),
      finalAnswer: "Long-wave infrared",
      steps: [
        s(
          "The warm Earth emits heat as long-wave infrared radiation",
          "This is what greenhouse gases absorb.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-green-3",
      difficulty: "standard",
      prompt:
        "Study the graph. By how many ppm did the carbon dioxide in the air increase between 2000 and 2020?",
      diagram: co2Graph,
      answer: num(44, "ppm"),
      finalAnswer: "44 ppm",
      steps: [
        s(
          "Read 413 ppm (2020) and 369 ppm (2000)",
          "Values from the graph.",
          "B1",
        ),
        s("$413-369=44$ ppm", "Subtract with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-green-4",
      difficulty: "standard",
      prompt:
        "Use the bar chart. Which greenhouse gas contributes the largest share of human-caused warming?",
      diagram: sourcesBar,
      answer: mcq(
        ["Carbon dioxide", "Methane", "Nitrous oxide", "CFCs and others"],
        0,
      ),
      finalAnswer: "Carbon dioxide",
      steps: [
        s(
          "The tallest bar is carbon dioxide at 76%",
          "Compare the bars.",
          "B1",
        ),
        s("Carbon dioxide", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-green-5",
      difficulty: "standard",
      prompt:
        "Explain why the greenhouse effect makes the lower atmosphere warmer. Which type of radiation do greenhouse gases absorb?",
      diagram: greenhousePhoto,
      answer: text(
        "infrared",
        "long-wave infrared",
        "long wave infrared",
        "infrared radiation",
        "heat",
      ),
      finalAnswer: "Long-wave infrared radiation from the warm Earth",
      steps: [
        s(
          "Short-wave radiation from the Sun warms the Earth's surface",
          "Radiation passes through the atmosphere.",
          "B1",
        ),
        s(
          "Greenhouse gases absorb the long-wave infrared emitted by the Earth and re-radiate it back",
          "Heat is trapped.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-green-6",
      difficulty: "advanced",
      prompt:
        "The carbon dioxide in the air was 280 ppm before 1750 and is now 413 ppm. Find the percentage increase, correct to the nearest whole number.",
      diagram: co2Graph,
      answer: num(48, "%", 1),
      finalAnswer: "48%",
      steps: [
        s("Increase $=413-280=133$ ppm", "Find the change.", "B1"),
        s("$\\frac{133}{280}\\times100$", "Percentage of the original.", "M1"),
        s("$=47.5\\approx48\\%$", "Answer.", "A1"),
      ],
    }),
  ],
});

const climateChange = makeConcept({
  slug: "global-warming-and-climate-change-in-kenya",
  title: "Global warming and climate change in Kenya",
  summary:
    "Explain global warming, describe its effects in Kenya and suggest ways to reduce greenhouse gases.",
  lesson: {
    objectives: [
      "Define global warming and climate change",
      "Describe the effects of climate change in Kenya, including droughts and melting glaciers on Mount Kenya",
      "Suggest ways to reduce greenhouse gas emissions and adapt to climate change",
    ],
    explanation: [
      "Global warming is the gradual rise in the average temperature of the Earth's surface and atmosphere, mainly caused by the enhanced greenhouse effect. Climate change is the longer-term change in weather patterns that results, including changes in rainfall, wind and the number of extreme events such as floods and droughts.",
      "Effects in Kenya: rainfall has become less reliable, with longer and more frequent droughts in the north and east that kill livestock and cause crop failure and food shortages. At other times there are heavy floods that wash away crops, roads and homes. The glaciers on Mount Kenya, such as the Lewis Glacier, have shrunk greatly in the past century. This reduces the water that feeds rivers like the Tana and Ewaso Ng'iro. Warmer temperatures also allow mosquitoes that spread malaria to live at higher altitudes.",
      "Globally, warming melts ice caps and glaciers, and warm water expands, so sea level rises. Coastal areas such as Mombasa and Lamu face flooding, damage to coral reefs and salt water entering farmland. Heat waves and changing seasons also harm fishing, farming and tourism.",
      "Mitigation means reducing the amount of greenhouse gases. We can plant trees (afforestation) and stop cutting forests, use renewable energy such as geothermal at Olkaria, wind at Lake Turkana, and solar power, use clean cooking stoves and biogas instead of charcoal, use public transport, recycle and reduce waste, and stop burning plastics. Adaptation means getting ready for the changes: farmers can grow drought-resistant crops, harvest rainwater, and use early warning systems for floods.",
    ],
    keyFacts: [
      {
        title: "Global warming",
        statement:
          "A rise in the average temperature of the Earth, mainly due to extra greenhouse gases.",
      },
      {
        title: "Effects in Kenya",
        statement:
          "Droughts, floods, melting Mount Kenya glaciers, food shortages and more malaria in highlands.",
      },
      {
        title: "Mitigation",
        statement:
          "Plant trees, use renewable energy, clean cooking and reduce waste.",
      },
    ],
    workedExample: {
      problem:
        "A tree takes in about 22 kg of carbon dioxide each year. A school in Nyeri plants 150 trees. How much carbon dioxide will they take in per year, in kilograms?",
      steps: [
        "Carbon dioxide per tree per year $=22$ kg.",
        "Total $=150\\times22=3\\,300$ kg.",
      ],
      answer: "3 300 kg per year",
    },
    commonMistakes: [
      "Mixing up weather (day to day) with climate (long-term pattern)",
      "Saying global warming is caused by the ozone hole",
      "Forgetting that reducing emissions (mitigation) and preparing for change (adaptation) are different",
    ],
    realLifeLink:
      "In Turkana and Marsabit, droughts have forced pastoralists to travel further for water and pasture, while on Mount Kenya the shrinking ice is a visible sign of a warming planet.",
    diagrams: [
      greenhousePhoto,
      co2Graph,
      table(
        ["Effect", "Where in Kenya", "Result"],
        [
          ["Drought", "Turkana, Marsabit, Kitui", "Livestock deaths, hunger"],
          ["Glacier melt", "Mount Kenya", "Less river water"],
          ["Floods", "Kisumu, Tana River", "Lost homes and crops"],
          ["Sea level rise", "Mombasa, Lamu", "Coastal flooding"],
        ],
        "Effects of climate change in Kenya",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Global warming",
      statement:
        "The rise in the Earth's average temperature caused by extra greenhouse gases.",
    },
    {
      kind: "principle",
      title: "Mitigation",
      statement:
        "Reduce greenhouse gas emissions and increase the removal of carbon dioxide by plants.",
    },
  ],
  questions: [
    vq({
      key: "phy10-green-7",
      difficulty: "foundation",
      prompt:
        "Study the table. Which effect of climate change leads to a fall in the water feeding rivers from Mount Kenya (the cell marked ?)?",
      diagram: table(
        ["Effect", "Result"],
        [
          ["Drought", "Livestock deaths"],
          ["?", "Less river water"],
          ["Floods", "Lost homes"],
        ],
      ),
      answer: mcq(
        [
          "Melting of glaciers",
          "Volcanic eruption",
          "Earthquakes",
          "Ozone depletion",
        ],
        0,
      ),
      finalAnswer: "Melting of glaciers",
      steps: [
        s(
          "Glaciers on Mount Kenya feed rivers",
          "Smaller glaciers give less water.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-green-8",
      difficulty: "foundation",
      prompt:
        "Name the process of planting trees to take carbon dioxide out of the air.",
      diagram: greenhousePhoto,
      answer: text(
        "afforestation",
        "reforestation",
        "tree planting",
        "planting trees",
      ),
      finalAnswer: "Afforestation",
      steps: [
        s(
          "Trees absorb carbon dioxide in photosynthesis",
          "This reduces greenhouse gases.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-green-9",
      difficulty: "standard",
      prompt:
        "Which of the following is a way of reducing greenhouse gas emissions in a Kenyan home?",
      diagram: table(
        ["Choice", "Action"],
        [
          ["A", "Cooking with charcoal on a jiko"],
          ["B", "Cooking with biogas"],
          ["C", "Burning rubbish"],
          ["D", "Cutting more trees"],
        ],
      ),
      answer: mcq(["A", "B", "C", "D"], 1),
      finalAnswer: "B (cooking with biogas)",
      steps: [
        s(
          "Biogas burns cleanly and replaces charcoal",
          "Less carbon dioxide from wood.",
          "B1",
        ),
        s("B", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-green-10",
      difficulty: "standard",
      prompt:
        "A school in Nyeri plants 150 trees. Each tree takes in 22 kg of carbon dioxide a year. Find the carbon dioxide absorbed per year in kilograms.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Number of trees", "150"],
          ["Carbon dioxide per tree per year", "22 kg"],
          ["Total per year", "?"],
        ],
      ),
      answer: num(3300, "kg"),
      finalAnswer: "3 300 kg",
      steps: [
        s("$150\\times22$", "Multiply trees by absorption per tree.", "M1"),
        s("$=3\\,300$ kg", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-green-11",
      difficulty: "standard",
      prompt:
        "Study the graph. Find the average yearly rise in carbon dioxide from 1960 to 1980, in ppm per year.",
      diagram: co2Graph,
      answer: num(1.1, "ppm per year", 0.01),
      finalAnswer: "1.1 ppm per year",
      steps: [
        s("Rise $=339-317=22$ ppm", "Read from the graph.", "B1"),
        s("$\\frac{22}{20}=1.1$ ppm per year", "Divide by 20 years.", "M1 A1"),
      ],
    }),
    vq({
      key: "phy10-green-12",
      difficulty: "advanced",
      prompt:
        "Name TWO renewable energy sources in Kenya that can replace fossil fuels.",
      diagram: img(
        IMG.energySources,
        "Different energy sources used in Kenya",
        "Energy sources.",
      ),
      answer: mcq(
        [
          "Geothermal and wind",
          "Coal and petrol",
          "Charcoal and diesel",
          "Paraffin and firewood",
        ],
        0,
      ),
      finalAnswer:
        "Geothermal (Olkaria) and wind (Lake Turkana); solar is also correct",
      steps: [
        s(
          "Geothermal and wind do not release carbon dioxide from burning",
          "They are renewable.",
          "B1",
        ),
        s("Geothermal and wind", "Conclusion.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Introduction to space physics                                       */
/* ------------------------------------------------------------------ */

const solarPhoto = img(
  IMG.solarSystem,
  "The Sun and the eight planets of the solar system",
  "The solar system.",
);

const planetTable = table(
  ["Order from Sun", "Planet", "Type"],
  [
    ["1", "Mercury", "Rocky"],
    ["2", "Venus", "Rocky"],
    ["3", "Earth", "Rocky"],
    ["4", "Mars", "Rocky"],
    ["5", "Jupiter", "Gas giant"],
    ["6", "Saturn", "Gas giant"],
    ["7", "Uranus", "Ice giant"],
    ["8", "Neptune", "Ice giant"],
  ],
  "Planets of the solar system",
);

const solarSystem = makeConcept({
  slug: "solar-system-stars-and-galaxies",
  title: "Solar system, stars and galaxies",
  summary:
    "Describe the solar system, list the planets in order, and use the light-year to describe distances to stars and galaxies.",
  lesson: {
    objectives: [
      "List the planets in order from the Sun and describe the main parts of the solar system",
      "Distinguish a star, a planet, a moon, a galaxy and the universe",
      "Define a light-year and calculate distances and times using the speed of light",
    ],
    explanation: [
      "The solar system is made of the Sun, eight planets, their moons, dwarf planets, asteroids and comets. The planets in order from the Sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The first four are small and rocky; Jupiter and Saturn are huge gas giants, and Uranus and Neptune are ice giants. The planets orbit the Sun, and moons orbit planets.",
      "A star is a huge ball of hot gas, mainly hydrogen and helium, that produces its own light and heat by nuclear fusion in its core. The Sun is the star nearest to Earth. Planets do not make their own light; we see them because they reflect sunlight. A galaxy is an enormous group of billions of stars held together by gravity. The Sun is in the Milky Way galaxy. The universe is everything: all the galaxies, stars, planets and space.",
      "Distances in space are so large that we use the light-year. One light-year is the distance light travels in one year. With $c=3\\times10^{8}$ m/s and one year $\\approx3.15\\times10^{7}$ s, one light-year $\\approx9.5\\times10^{15}$ m. The nearest star after the Sun, Proxima Centauri, is about 4.2 light-years away, so we see it as it was 4.2 years ago.",
      "Light from the Sun takes about $\\frac{1.5\\times10^{11}}{3\\times10^{8}}=500$ s, or about 8.3 minutes, to reach the Earth. The distance from the Earth to the Sun is called an astronomical unit (AU). Telescopes, including the radio telescopes, collect light and other radiation from space to study stars and galaxies.",
    ],
    keyFacts: [
      {
        title: "Planet order",
        statement:
          "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
      },
      {
        title: "Light-year",
        statement:
          "The distance travelled by light in one year, about $9.5\\times10^{15}$ m.",
      },
      {
        title: "Star or planet",
        statement:
          "Stars make their own light; planets reflect light from the Sun.",
      },
    ],
    workedExample: {
      problem:
        "The Sun is $1.5\\times10^{11}$ m from the Earth. Light travels at $3\\times10^{8}$ m/s. Find the time light takes to reach Earth in minutes.",
      diagram: planetTable,
      steps: [
        "$t=\\frac{d}{v}=\\frac{1.5\\times10^{11}}{3\\times10^{8}}=500$ s.",
        "In minutes: $\\frac{500}{60}\\approx8.3$ minutes.",
      ],
      answer: "About 8.3 minutes",
    },
    commonMistakes: [
      "Thinking a light-year is a unit of time; it is a unit of distance",
      "Listing Mars before Earth or placing Uranus and Neptune the wrong way round",
      "Saying planets produce their own light",
    ],
    realLifeLink:
      "On a clear night in Maasai Mara or Turkana, with no street lights, you can see thousands of stars and even the band of the Milky Way across the sky.",
    diagrams: [solarPhoto, planetTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Light-year",
      statement: "The distance travelled by light in one year.",
    },
    {
      kind: "formula",
      title: "Distance travelled",
      statement: "$d=vt$, with $c=3\\times10^{8}$ m/s for light.",
    },
  ],
  questions: [
    vq({
      key: "phy10-space-1",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the planet marked ? that is third from the Sun.",
      diagram: table(
        ["Order from Sun", "Planet"],
        [
          ["2", "Venus"],
          ["3", "?"],
          ["4", "Mars"],
        ],
      ),
      answer: text("earth", "the earth"),
      finalAnswer: "Earth",
      steps: [s("Mercury, Venus, Earth, Mars", "Order of the planets.", "B1")],
    }),
    vq({
      key: "phy10-space-2",
      difficulty: "foundation",
      prompt: "What is a light-year?",
      diagram: solarPhoto,
      answer: mcq(
        [
          "A unit of time",
          "The distance light travels in one year",
          "The time light takes to reach the Sun",
          "The brightness of a star",
        ],
        1,
      ),
      finalAnswer: "The distance light travels in one year",
      steps: [s("A light-year is a unit of distance", "Definition.", "B1")],
    }),
    vq({
      key: "phy10-space-3",
      difficulty: "standard",
      prompt:
        "Light from the Sun takes 500 s to reach Earth. Taking the speed of light as $3\\times10^{8}$ m/s, find the distance from the Sun to the Earth in metres.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Time taken by light", "500 s"],
          ["Speed of light", "3 × 10^8 m/s"],
          ["Distance", "?"],
        ],
      ),
      answer: num(1.5e11, "m", 1e9),
      finalAnswer: "$1.5\\times10^{11}$ m",
      steps: [
        s("$d=vt$", "Distance = speed × time.", "M1"),
        s(
          "$d=3\\times10^{8}\\times500=1.5\\times10^{11}$ m",
          "Substitute with the unit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-space-4",
      difficulty: "standard",
      prompt:
        "Study the table. Which planet is a gas giant and the largest in the solar system?",
      diagram: planetTable,
      answer: mcq(["Mars", "Jupiter", "Neptune", "Venus"], 1),
      finalAnswer: "Jupiter",
      steps: [
        s(
          "Jupiter is the 5th planet and a gas giant",
          "Read from the table.",
          "B1",
        ),
        s("Jupiter", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-space-5",
      difficulty: "standard",
      prompt: "Name the galaxy that contains the Sun and the Earth.",
      diagram: solarPhoto,
      answer: text(
        "milky way",
        "the milky way",
        "milkyway",
        "milky way galaxy",
      ),
      finalAnswer: "The Milky Way",
      steps: [
        s(
          "The Sun is one of billions of stars in the Milky Way",
          "Recall.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-space-6",
      difficulty: "advanced",
      prompt:
        "A star is 8 light-years from the Earth. How many years does its light take to reach the Earth, and what does this tell us about the star we see tonight?",
      diagram: table(
        ["Star", "Distance"],
        [
          ["Sirius", "8 light-years"],
          ["Proxima Centauri", "4.2 light-years"],
        ],
      ),
      answer: num(8, "years"),
      finalAnswer: "8 years; we see the star as it was 8 years ago",
      steps: [
        s(
          "One light-year is the distance light travels in 1 year",
          "So 8 light-years takes 8 years.",
          "M1",
        ),
        s("8 years", "Answer with unit.", "A1"),
      ],
    }),
  ],
});

const moonPhases = (missing: boolean) =>
  ring(
    "Phases of the Moon",
    [
      [
        "New Moon",
        "The Moon is between the Earth and the Sun, so its lit side faces away from us and we cannot see it.",
        "globe",
      ],
      [
        "Waxing crescent",
        "A thin sliver of the lit side appears and grows a little each night.",
        "globe",
      ],
      [
        "First quarter",
        "Half of the face we see is lit, a week after new moon.",
        "globe",
      ],
      ["Waxing gibbous", "More than half is lit and growing.", "globe"],
      [
        missing ? "?" : "Full Moon",
        "The Earth is between the Sun and the Moon, so the whole face is lit. This is two weeks after new moon.",
        "globe",
      ],
      ["Waning gibbous", "More than half is lit but getting smaller.", "globe"],
      [
        "Last quarter",
        "Half of the face is lit again, three weeks after new moon.",
        "globe",
      ],
      [
        "Waning crescent",
        "A thin crescent remains before the next new moon.",
        "globe",
      ],
    ],
    {
      centre: "About 29.5 days",
      caption: "The cycle of phases repeats about every 29.5 days.",
    },
  );

const eclipseTable = table(
  ["Eclipse", "Order of bodies", "Moon phase"],
  [
    ["Solar", "Sun, Moon, Earth", "New Moon"],
    ["Lunar", "Sun, Earth, Moon", "Full Moon"],
  ],
  "Eclipses",
);

const earthMoon = makeConcept({
  slug: "day-night-seasons-moon-phases-and-eclipses",
  title: "Day and night, seasons, Moon phases and eclipses",
  summary:
    "Explain day and night, the seasons, the phases of the Moon and solar and lunar eclipses.",
  lesson: {
    objectives: [
      "Explain day and night as a result of the Earth's rotation",
      "Explain the seasons using the tilt of the Earth's axis and its orbit around the Sun",
      "Describe the phases of the Moon and the causes of solar and lunar eclipses",
    ],
    explanation: [
      "The Earth spins (rotates) on its axis once every 24 hours. The side facing the Sun has day and the side facing away has night. Because the Earth spins from west to east, the Sun appears to rise in the east and set in the west. The Earth also orbits the Sun once in about $365\\frac{1}{4}$ days, which is a year. Every four years, an extra day is added as a leap year.",
      "The Earth's axis is tilted at $23.5^{\\circ}$. As the Earth orbits the Sun, first one hemisphere and then the other is tilted towards the Sun. The hemisphere tilted towards the Sun receives more direct sunlight and longer days, so it has summer. The other has winter. Kenya lies on the equator, so day length hardly changes and we have rainy and dry seasons instead of strong hot and cold seasons.",
      "The Moon orbits the Earth once in about 27.3 days, and it only reflects sunlight. Half of the Moon is always lit by the Sun, but we see different amounts of the lit half as the Moon moves round the Earth. This gives phases: new moon, waxing crescent, first quarter, waxing gibbous, full moon, waning gibbous, last quarter and waning crescent. The cycle takes about 29.5 days.",
      "A solar eclipse happens when the Moon passes between the Sun and the Earth, so the Moon's shadow falls on part of the Earth, and the Sun is blocked out. A lunar eclipse happens when the Earth lies between the Sun and the Moon, so the Earth's shadow falls on the Moon. Eclipses do not occur every month because the Moon's orbit is tilted by about $5^{\\circ}$ to the Earth's orbit, so the three bodies are rarely in a straight line. A total solar eclipse should never be viewed with the naked eye, since it can permanently damage the eyes.",
    ],
    keyFacts: [
      {
        title: "Day and night",
        statement: "Caused by the Earth's rotation on its axis every 24 hours.",
      },
      {
        title: "Seasons",
        statement:
          "Caused by the tilt of the Earth's axis ($23.5^{\\circ}$) as it orbits the Sun.",
      },
      {
        title: "Eclipses",
        statement:
          "Solar: Moon between Sun and Earth. Lunar: Earth between Sun and Moon.",
      },
    ],
    workedExample: {
      problem:
        "How many days are there between one full moon and the next, if a cycle of phases takes 29.5 days? How long does it take from new moon to first quarter?",
      diagram: moonPhases(false),
      steps: [
        "The time from one full moon to the next is one cycle, which is 29.5 days.",
        "First quarter is a quarter of the way round the cycle.",
        "$\\frac{29.5}{4}\\approx7.4$ days.",
      ],
      answer: "29.5 days; about 7.4 days",
    },
    commonMistakes: [
      "Saying the seasons are caused by the Earth being closer to or further from the Sun",
      "Saying the phases of the Moon are caused by the Earth's shadow; that is a lunar eclipse",
      "Mixing up the order of Sun, Moon and Earth in solar and lunar eclipses",
    ],
    realLifeLink:
      "Many Kenyan communities, such as the Swahili on the coast, have used the phases of the Moon to plan fishing trips and festivals for centuries.",
    diagrams: [moonPhases(false), eclipseTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Seasons",
      statement:
        "The tilt of the Earth's axis, not its distance from the Sun, causes the seasons.",
    },
    {
      kind: "principle",
      title: "Eclipses",
      statement:
        "A solar eclipse needs the Moon between the Sun and Earth; a lunar eclipse needs the Earth between the Sun and Moon.",
    },
  ],
  questions: [
    vq({
      key: "phy10-space-7",
      difficulty: "foundation",
      prompt: "What causes day and night on the Earth?",
      diagram: solarPhoto,
      answer: mcq(
        [
          "The Earth's rotation on its axis",
          "The Earth's orbit around the Sun",
          "The Moon's orbit round the Earth",
          "Clouds blocking the Sun",
        ],
        0,
      ),
      finalAnswer: "The Earth's rotation on its axis",
      steps: [
        s(
          "The Earth spins once every 24 hours",
          "Rotation gives day and night.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-space-8",
      difficulty: "foundation",
      prompt:
        "Study the phases of the Moon. Name the phase marked ?, when the whole face of the Moon is lit.",
      diagram: moonPhases(true),
      answer: text("full moon", "full", "the full moon"),
      finalAnswer: "Full Moon",
      steps: [
        s(
          "The whole face lit means full moon",
          "It is opposite the new moon in the cycle.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-space-9",
      difficulty: "standard",
      prompt:
        "Study the table. Which eclipse occurs when the Earth lies between the Sun and the Moon?",
      diagram: eclipseTable,
      answer: mcq(
        ["Solar eclipse", "Lunar eclipse", "Both of them", "Neither of them"],
        1,
      ),
      finalAnswer: "Lunar eclipse",
      steps: [
        s(
          "Earth's shadow falls on the Moon",
          "The Earth is in the middle.",
          "B1",
        ),
        s("Lunar eclipse", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-space-10",
      difficulty: "standard",
      prompt: "What causes the seasons in countries far from the equator?",
      diagram: solarPhoto,
      answer: mcq(
        [
          "The tilt of the Earth's axis as it orbits the Sun",
          "The Earth being closer to the Sun in summer",
          "The Moon's gravity",
          "The phases of the Moon",
        ],
        0,
      ),
      finalAnswer: "The tilt of the Earth's axis as it orbits the Sun",
      steps: [
        s(
          "The tilted axis points one hemisphere towards the Sun at a time",
          "More direct sunlight gives summer.",
          "B1",
        ),
        s("Tilt of the axis", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "phy10-space-11",
      difficulty: "standard",
      prompt:
        "The cycle of the Moon's phases takes 29.5 days. Approximately how many days after a new moon is the full moon?",
      diagram: moonPhases(false),
      answer: num(14.75, "days", 0.5),
      finalAnswer: "About 14.75 days (two weeks)",
      steps: [
        s(
          "Full moon is halfway round the cycle",
          "New moon to full moon is half a cycle.",
          "M1",
        ),
        s("$\\frac{29.5}{2}=14.75$ days", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-space-12",
      difficulty: "advanced",
      prompt:
        "Explain why a solar eclipse does not happen at every new moon. Choose the correct reason.",
      diagram: eclipseTable,
      answer: mcq(
        [
          "The Moon's orbit is tilted to the Earth's orbit, so the three bodies are rarely in line",
          "The Moon is too small",
          "The Sun moves away every month",
          "The Earth stops rotating",
        ],
        0,
      ),
      finalAnswer:
        "The Moon's orbit is tilted by about 5 degrees to the Earth's orbit",
      steps: [
        s(
          "The Moon's shadow usually passes above or below the Earth",
          "Because of the tilt of the orbit.",
          "B1",
        ),
        s(
          "Sun, Moon and Earth are rarely in a straight line",
          "Conclusion.",
          "B1",
        ),
      ],
    }),
  ],
});

const satelliteNet = net(
  "Uses of satellites",
  [
    ["sat", "Satellite in orbit", 0.5, 0, "globe", "process"],
    ["com", "Communication", 0, 0.5, "plug"],
    ["obs", "Earth observation", 0.5, 1, "eye"],
    ["nav", "Navigation (GPS)", 1, 0.5, "search"],
  ],
  [
    ["sat", "com", "TV, phones"],
    ["sat", "obs", "farming, weather"],
    ["sat", "nav", "maps"],
  ],
  [
    [
      "Communication satellites",
      "Relay TV, radio, telephone and internet signals around the world.",
      "plug",
    ],
    [
      "Earth observation",
      "Take images used to monitor crops, forests, floods, droughts and the weather. Kenya's Taifa-1 is an example.",
      "eye",
    ],
    [
      "Navigation",
      "GPS satellites let phones and matatu trackers find their location.",
      "search",
    ],
  ],
  { aspect: 1.2, caption: "Satellites serve many uses." },
);

const satellites = makeConcept({
  slug: "satellites-and-space-exploration",
  title: "Satellites and space exploration",
  summary:
    "Describe artificial satellites, geostationary orbit, Kenya's Taifa-1 and the benefits and challenges of space exploration.",
  lesson: {
    objectives: [
      "Distinguish natural from artificial satellites and state their uses",
      "Describe a geostationary orbit and calculate the signal time to a satellite",
      "Outline Kenya's role in space science and the benefits of space exploration",
    ],
    explanation: [
      "A satellite is any object that orbits a larger body. The Moon is a natural satellite of the Earth. Artificial satellites are made by people and launched on rockets. The force that keeps a satellite in orbit is gravity, which constantly pulls it towards the Earth while it moves sideways at high speed, so it keeps falling around the planet rather than into it.",
      "Satellites have many uses: communication (TV, radio, phones and internet), weather forecasting, navigation (GPS), Earth observation for farming, forests and water resources, and scientific research such as the Hubble telescope. A geostationary satellite orbits about 36 000 km above the equator once every 24 hours, so it stays above the same point on the Earth. This is ideal for TV and communication satellites because dishes can point at a fixed spot in the sky. Low-orbit satellites, a few hundred kilometres up, travel faster and are used for imaging.",
      "Kenya's first operational Earth observation satellite is Taifa-1, a small cube satellite developed by Kenyan engineers and launched in 2023 by the Kenya Space Agency. It supplies images to help with farming, monitoring of the environment, and managing droughts and floods. Kenya also hosts a space launch and tracking site at Malindi, the Broglio Space Centre, which is close to the equator, where the Earth's spin gives rockets a helpful speed boost.",
      "Space exploration has brought many benefits, such as better weather forecasts, satellite communication, GPS, and new materials and medical technologies. Space probes have visited all the planets, rovers have explored Mars, and astronauts have walked on the Moon. The challenges include very high cost, danger to astronauts, and the growing amount of space debris (old satellites and rocket parts) orbiting the Earth. Radio signals travel at the speed of light, so a signal to a geostationary satellite 36 000 km away takes $\\frac{3.6\\times10^{7}}{3\\times10^{8}}=0.12$ s.",
    ],
    keyFacts: [
      {
        title: "Geostationary orbit",
        statement:
          "About 36 000 km above the equator, period 24 hours; satellite stays above the same point.",
      },
      {
        title: "Taifa-1",
        statement:
          "Kenya's first operational Earth observation satellite, launched in 2023.",
      },
      {
        title: "Orbit force",
        statement:
          "Gravity provides the force that keeps a satellite in orbit.",
      },
    ],
    workedExample: {
      problem:
        "A signal is sent from a dish in Nairobi to a geostationary satellite 36 000 km away and back to the Earth below it. The signal travels at $3\\times10^{8}$ m/s. Find the time taken for the signal to go up and down.",
      steps: [
        "One way distance $=36\\,000$ km $=3.6\\times10^{7}$ m.",
        "Total distance up and down $=2\\times3.6\\times10^{7}=7.2\\times10^{7}$ m.",
        "$t=\\frac{d}{v}=\\frac{7.2\\times10^{7}}{3\\times10^{8}}=0.24$ s.",
      ],
      answer: "0.24 s",
    },
    commonMistakes: [
      "Saying satellites stay up because there is no gravity in space",
      "Thinking the Moon is not a satellite",
      "Forgetting to double the distance when the signal goes up and back down",
    ],
    realLifeLink:
      "A DStv or Zuku dish on a roof in Eldoret points at a fixed spot in the sky because the satellite it uses is geostationary.",
    diagrams: [satelliteNet, solarPhoto],
  },
  principles: [
    {
      kind: "principle",
      title: "Orbit",
      statement:
        "Gravity provides the centripetal force that keeps a satellite in orbit.",
    },
    {
      kind: "formula",
      title: "Signal time",
      statement: "$t=\\frac{d}{c}$ with $c=3\\times10^{8}$ m/s.",
    },
  ],
  questions: [
    vq({
      key: "phy10-space-13",
      difficulty: "foundation",
      prompt: "Name Kenya's first operational Earth observation satellite.",
      diagram: satelliteNet,
      answer: text("taifa-1", "taifa 1", "taifa1", "taifa"),
      finalAnswer: "Taifa-1",
      steps: [s("Taifa-1, launched in 2023", "Recall.", "B1")],
    }),
    vq({
      key: "phy10-space-14",
      difficulty: "foundation",
      prompt:
        "Study the flow chart. Which use of satellites involves monitoring crops, floods and forests?",
      diagram: satelliteNet,
      answer: mcq(
        ["Communication", "Earth observation", "Navigation", "Cooking"],
        1,
      ),
      finalAnswer: "Earth observation",
      steps: [
        s(
          "Satellite images show the land from above",
          "Earth observation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-space-15",
      difficulty: "standard",
      prompt: "A geostationary satellite orbits once every how many hours?",
      diagram: table(
        ["Satellite type", "Height above Earth", "Period"],
        [
          ["Geostationary", "36 000 km", "?"],
          ["Low orbit", "500 km", "About 1.5 hours"],
        ],
      ),
      answer: num(24, "hours"),
      finalAnswer: "24 hours",
      steps: [
        s(
          "It must match the Earth's rotation to stay above one point",
          "Same period as the Earth.",
          "B1",
        ),
        s("24 hours", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "phy10-space-16",
      difficulty: "standard",
      prompt:
        "A radio signal travels at $3\\times10^{8}$ m/s from Nairobi to a geostationary satellite 36 000 km above. Find the time taken for the signal to reach the satellite, in seconds.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Distance", "36 000 km"],
          ["Speed of signal", "3 × 10^8 m/s"],
          ["Time", "?"],
        ],
      ),
      answer: num(0.12, "s", 0.005),
      finalAnswer: "0.12 s",
      steps: [
        s("$36\\,000$ km $=3.6\\times10^{7}$ m", "Change to metres.", "B1"),
        s(
          "$t=\\frac{3.6\\times10^{7}}{3\\times10^{8}}=0.12$ s",
          "Substitute with the unit.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "phy10-space-17",
      difficulty: "standard",
      prompt:
        "What force keeps an artificial satellite in orbit around the Earth?",
      diagram: solarPhoto,
      answer: mcq(["Friction", "Gravity", "Magnetism", "Air pressure"], 1),
      finalAnswer: "Gravity",
      steps: [
        s(
          "Gravity pulls the satellite towards the Earth",
          "This force keeps it in orbit.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-space-18",
      difficulty: "advanced",
      prompt:
        "A signal from a dish in Mombasa is sent to a geostationary satellite 36 000 km away and returns to a dish in Kisumu. Taking the path as 72 000 km in total, find the time taken in seconds.",
      diagram: satelliteNet,
      answer: num(0.24, "s", 0.005),
      finalAnswer: "0.24 s",
      steps: [
        s(
          "Total distance $=7.2\\times10^{7}$ m",
          "Convert 72 000 km to metres.",
          "B1",
        ),
        s(
          "$t=\\frac{d}{v}=\\frac{7.2\\times10^{7}}{3\\times10^{8}}$",
          "Substitute.",
          "M1",
        ),
        s("$t=0.24$ s", "Answer with unit.", "A1"),
      ],
    }),
  ],
});

export const environmentalAndSpace: StrandSeed = {
  slug: "environmental-and-space-physics",
  title: "Environmental and Space Physics",
  subStrands: [
    {
      slug: "greenhouse-effect-and-climate-change",
      title: "Greenhouse Effect and Climate Change",
      description:
        "Greenhouse gases, the greenhouse effect, global warming, its effects in Kenya and ways of reducing it.",
      concepts: [greenhouseEffect, climateChange],
    },
    {
      slug: "introduction-to-space-physics",
      title: "Introduction to Space Physics",
      description:
        "The solar system, stars and galaxies, day and night, seasons, Moon phases, eclipses, satellites and space exploration.",
      concepts: [solarSystem, earthMoon, satellites],
    },
  ],
};
