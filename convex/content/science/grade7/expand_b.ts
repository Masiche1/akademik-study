import type { StrandSeed } from "../../types.ts";
import {
  bq,
  img,
  IMG,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 7 Integrated Science, new strand: Earth, Space and Health.
 * Sub-strands: earth and space (day, night and seasons; the solar system);
 * natural resources and human health (resources and their conservation;
 * balanced diet and health). None of these topics appear in the existing
 * strands. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const dayNightCycle = ring(
  "The day and night cycle",
  [
    ["Sunrise", "The sun rises in the east. Morning begins."],
    ["Day", "The sun is high in the sky and gives light and warmth."],
    ["Sunset", "The sun sets in the west. Evening begins."],
    ["Night", "The side of the earth facing away from the sun is dark."],
  ],
  {
    centre: "24 hours",
    caption: "Earth spins on its axis once every 24 hours, giving day and night.",
  },
);

const seasonsTable = table(
  ["Season (Northern Hemisphere)", "Months", "Main feature"],
  [
    ["Spring", "March to May", "Warming; plants grow and flower"],
    ["Summer", "June to August", "Hottest; longest days"],
    ["Autumn", "September to November", "Cooling; leaves fall"],
    ["Winter", "December to February", "Coldest; shortest days"],
  ],
  "The four seasons",
  "Seasons are caused by the tilt of the earth's axis combined with its orbit around the sun.",
);

const planetsTable = table(
  ["Planet", "Order from the sun", "Special feature"],
  [
    ["Mercury", "1st", "Closest to the sun; very hot and cold"],
    ["Venus", "2nd", "Hottest planet; thick clouds"],
    ["Earth", "3rd", "Only known planet with life"],
    ["Mars", "4th", "Red planet"],
    ["Jupiter", "5th", "Largest planet; the Great Red Spot"],
    ["Saturn", "6th", "Famous rings"],
    ["Uranus", "7th", "Rolls on its side"],
    ["Neptune", "8th", "Farthest known planet; windy and cold"],
  ],
  "The planets of the solar system",
);

const moonPhases = ring(
  "The phases of the moon",
  [
    ["New moon", "The moon is between the earth and the sun; its dark side faces us."],
    ["Waxing crescent", "A thin crescent of light grows each night."],
    ["Full moon", "The whole face of the moon facing us is lit."],
    ["Waning crescent", "The lit part shrinks again until the next new moon."],
  ],
  {
    caption:
      "The moon takes about 29 and a half days to go through all its phases.",
  },
);

const resourcesTable = table(
  ["Resource", "Type", "Main uses"],
  [
    ["Sunlight", "Renewable", "Photosynthesis, warmth, solar power"],
    ["Air", "Renewable", "Breathing, burning, wind power"],
    ["Water", "Renewable", "Drinking, washing, farming, industry"],
    ["Soil", "Renewable (slow)", "Growing crops"],
    ["Forests", "Renewable (slow)", "Timber, fuel, medicine, habitats"],
    ["Minerals and fossil fuels", "Non-renewable", "Building, fuels, manufacturing"],
  ],
  "Earth's natural resources",
);

const dietTable = table(
  ["Food group", "What it gives the body", "Examples"],
  [
    ["Carbohydrates", "Main energy for work and play", "Ugali, rice, potatoes, bread"],
    ["Proteins", "Growth and repair of body tissues", "Meat, fish, beans, milk, eggs"],
    ["Fats and oils", "Stored energy and insulation", "Cooking oil, ghee, nuts, avocado"],
    ["Vitamins and minerals", "Protection from disease and strong bones", "Fruits, vegetables, milk, fish"],
    ["Roughage (fibre)", "Helps food move through the gut", "Vegetables, fruits, whole grains"],
    ["Water", "Carries substances and controls temperature", "Clean drinking water"],
  ],
  "The food groups in a balanced diet",
);

/* ================================================================== */
/* Sub-strand 1: Earth and Space                                      */
/* ================================================================== */

const dayNightSeasons = makeConcept({
  slug: "day-night-and-the-seasons",
  title: "Day, night and the seasons",
  summary:
    "Explain how the rotation and revolution of the earth, together with the tilt of its axis, produce day and night and the seasons.",
  lesson: {
    objectives: [
      "Distinguish the earth's rotation from its revolution",
      "Explain how rotation produces day and night",
      "Explain how the tilt of the axis causes the seasons",
    ],
    explanation: [
      "The earth spins on its axis, an imaginary line through its centre, once every 24 hours. This spinning is called rotation. Because one half of the earth faces the sun at any time, that half has day while the other half has night. As the earth spins, different places turn towards and away from the sun, so day and night follow each other all over the world. The sun always rises in the east and sets in the west.",
      "The earth also moves around the sun in a slightly oval path called an orbit. This movement is called revolution and takes about 365 and a quarter days, which we call one year. While revolving, the earth's axis stays tilted at about 23.5 degrees and keeps pointing in the same direction in space.",
      "The tilt of the axis is what causes the seasons. When the Northern Hemisphere tilts towards the sun it gets more direct sunlight and longer days: it is summer. Six months later it tilts away, gets less direct sunlight and shorter days: it is winter. Spring and autumn are the in-between times. Kenya lies almost on the equator, where the sun's rays strike almost directly all year, so Kenya has warm weather all year and does not experience four strong seasons like Europe or North America.",
    ],
    keyFacts: [
      {
        title: "Rotation",
        statement:
          "The earth spinning on its axis once every 24 hours; it causes day and night.",
      },
      {
        title: "Revolution",
        statement:
          "The earth moving around the sun in its orbit once every 365 and a quarter days; it causes the year.",
      },
      {
        title: "Axis tilt",
        statement:
          "The earth's axis is tilted about 23.5 degrees; this tilt causes the seasons.",
      },
      {
        title: "Kenya",
        statement:
          "Kenya lies near the equator, so it has warm weather all year and no strong seasons.",
      },
    ],
    workedExample: {
      problem: "What causes day and night on earth?",
      diagram: dayNightCycle,
      steps: [
        "The earth spins on its axis once every 24 hours.",
        "One side faces the sun (day) while the other faces away (night).",
        "The spinning swaps which side faces the sun.",
      ],
      answer: "The rotation of the earth on its axis.",
    },
    commonMistakes: [
      "Thinking the earth moves around the sun to cause day and night; revolution causes the year, rotation causes day and night",
      "Thinking the seasons are caused by the earth's distance from the sun; the tilt of the axis causes them",
      "Thinking Kenya has four seasons like Europe; Kenya is near the equator",
    ],
    realLifeLink:
      "In Kenya the sun rises at about 6 a.m. and sets at about 6 p.m. all year, so farmers plant according to the two rainy seasons rather than four seasons.",
    diagrams: [dayNightCycle, seasonsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Rotation",
      statement:
        "The spinning of the earth on its axis once every 24 hours; it produces day and night.",
    },
    {
      kind: "definition",
      title: "Revolution",
      statement:
        "The movement of the earth around the sun once every 365 and a quarter days; it produces the year.",
    },
    {
      kind: "law",
      title: "Cause of seasons",
      statement:
        "The tilt of the earth's axis, combined with its revolution, causes the seasons.",
    },
  ],
  questions: [
    q1(
      "is7b-dn-01",
      "foundation",
      "The earth spins on its axis once every",
      mcq(["24 hours", "7 days", "30 days", "365 days"], 0),
      "24 hours",
      ["One complete spin takes one day.", "This spin is called rotation."],
    ),
    q1(
      "is7b-dn-02",
      "foundation",
      "Day and night are caused by",
      mcq(
        [
          "the earth's movement around the sun",
          "the earth spinning on its axis",
          "the moon blocking the sun",
          "clouds covering the sky",
        ],
        1,
      ),
      "the earth spinning on its axis",
      ["Rotation brings each side of the earth into sunlight in turn.", "The side facing the sun has day."],
    ),
    q1(
      "is7b-dn-03",
      "foundation",
      "The movement of the earth around the sun is called",
      mcq(["rotation", "revolution", "orbiting backwards", "eclipsing"], 1),
      "revolution",
      ["Revolution takes about 365 and a quarter days.", "It produces the year."],
    ),
    q1(
      "is7b-dn-04",
      "foundation",
      "The earth's axis is tilted at about",
      num(23.5, "degrees", 1),
      "about 23.5 degrees",
      ["The tilt is roughly 23.5 degrees.", "This tilt causes the seasons."],
    ),
    q1(
      "is7b-dn-05",
      "foundation",
      "The sun rises in the",
      mcq(["west", "north", "east", "south"], 2),
      "east",
      ["The earth rotates from west to east.", "So the sun appears to rise in the east."],
    ),
    q1(
      "is7b-dn-06",
      "foundation",
      "Kenya lies near",
      mcq(["the North Pole", "the equator", "the South Pole", "the Tropic of Cancer"], 1),
      "the equator",
      ["Kenya is just south of the equator.", "That is why it is warm all year."],
    ),
    q1(
      "is7b-dn-07",
      "standard",
      "Near the equator, day and night are",
      mcq(
        [
          "very long in summer and very short in winter",
          "about 12 hours each all year round",
          "always 24 hours of daylight",
          "always dark",
        ],
        1,
      ),
      "about 12 hours each all year round",
      ["The equator gets direct sunlight all year.", "Day and night stay nearly equal."],
    ),
    q1(
      "is7b-dn-08",
      "foundation",
      "One complete day on earth lasts approximately",
      num(24, "hours"),
      "24 hours",
      ["One rotation of the earth takes 24 hours.", "This gives one day and one night."],
    ),
    q1(
      "is7b-dn-09",
      "standard",
      "The seasons are mainly caused by",
      mcq(
        [
          "the earth getting closer to the sun in summer",
          "the tilt of the earth's axis combined with its revolution",
          "the moon's phases",
          "clouds blocking sunlight",
        ],
        1,
      ),
      "the tilt of the earth's axis combined with its revolution",
      ["The tilt changes how directly sunlight strikes each hemisphere.", "Revolution carries us through the year."],
    ),
    bq({
      key: "is7b-dn-10",
      difficulty: "foundation",
      prompt: "The day and night diagram shows a cycle marked ?. Which stage comes right after night?",
      diagram: dayNightCycle,
      answer: mcq(["Day", "Sunset", "Sunrise", "Noon"], 2),
      finalAnswer: "Sunrise",
      steps: [
        ["Follow the ring: night leads into the next morning stage.", "Day follows sunrise, not night directly.", "M1"],
        ["After night comes sunrise, then day.", "The cycle repeats every 24 hours.", "A1"],
      ],
    }),
    q1(
      "is7b-dn-11",
      "standard",
      "Why does Kenya not have four strong seasons like Europe?",
      mcq(
        [
          "Kenya has no sun",
          "Kenya lies near the equator, where sunlight strikes almost directly all year",
          "Kenya's axis is not tilted",
          "Europe has no seasons either",
        ],
        1,
      ),
      "Kenya lies near the equator, where sunlight strikes almost directly all year",
      ["The equator receives direct sunlight throughout the year.", "Temperatures stay warm and day length barely changes."],
    ),
    q1(
      "is7b-dn-12",
      "standard",
      "Which statement correctly matches an earth movement to its effect?",
      mcq(
        [
          "Rotation causes the year; revolution causes day and night",
          "Rotation causes day and night; revolution causes the year",
          "Both movements cause only tides",
          "Neither movement affects daylight",
        ],
        1,
      ),
      "Rotation causes day and night; revolution causes the year",
      ["Spin on the axis gives day-night; orbit around the sun gives the year.", "They are different motions."],
    ),
    q1(
      "is7b-dn-13",
      "standard",
      "If the earth's axis were NOT tilted, what would happen to the seasons?",
      mcq(
        [
          "Seasons would become stronger",
          "There would be no seasons, because sunlight would strike each hemisphere equally all year",
          "Only winter would remain",
          "Nothing would change",
        ],
        1,
      ),
      "There would be no seasons",
      ["The tilt is what makes one hemisphere get more direct sunlight at a time.", "Without tilt, conditions would stay even."],
    ),
    q1(
      "is7b-dn-14",
      "standard",
      "The sun appears highest in the sky at",
      mcq(["sunrise", "noon", "sunset", "midnight"], 1),
      "noon",
      ["At noon the sun is at its highest point.", "That is when its rays are most direct and it feels hottest."],
    ),
    q1(
      "is7b-dn-15",
      "standard",
      "In the Northern Hemisphere, summer occurs when that hemisphere",
      mcq(
        [
          "tilts away from the sun",
          "tilts towards the sun and gets more direct, longer sunlight",
          "is farthest from the sun always",
          "has the longest nights",
        ],
        1,
      ),
      "tilts towards the sun and gets more direct, longer sunlight",
      ["Toward the sun means more direct rays and longer days.", "That combination makes summer."],
    ),
    q1(
      "is7b-dn-16",
      "advanced",
      "Why is midday hotter than early morning?",
      mcq(
        [
          "The sun is bigger at midday",
          "The sun's rays strike more directly and for longer at midday",
          "There are more clouds in the morning",
          "The earth spins faster at midday",
        ],
        1,
      ),
      "The sun's rays strike more directly and for longer at midday",
      ["A higher sun means more concentrated energy on the ground.", "This is why afternoons are hottest."],
    ),
    bq({
      key: "is7b-dn-17",
      difficulty: "standard",
      prompt: "Use the seasons table. Name the four seasons and the months of summer in the Northern Hemisphere.",
      diagram: seasonsTable,
      answer: text(["spring summer autumn winter", "march may june august september november december february"]),
      finalAnswer: "Spring (March to May), summer (June to August), autumn (September to November), winter (December to February)",
      steps: [
        ["Read the season names from the table.", "There are four seasons.", "B1"],
        ["Summer in the Northern Hemisphere runs June to August.", "Read the months column.", "A1"],
      ],
      notes: ["Award 1 mark for the four names and 1 mark for correct summer months."],
    }),
    q1(
      "is7b-dn-18",
      "standard",
      "The earth takes about",
      num(365, "days", 2),
      "about 365 days",
      ["One revolution around the sun takes about 365 and a quarter days.", "We call this one year."],
    ),
    q1(
      "is7b-dn-19",
      "advanced",
      "If the earth stopped rotating on its axis but kept revolving, what would happen to day and night?",
      mcq(
        [
          "Day and night would stay exactly as they are",
          "One side of the earth would have permanent day while the other had permanent night",
          "Day and night would switch every hour",
          "The sun would stop rising",
        ],
        1,
      ),
      "One side of the earth would have permanent day while the other had permanent night",
      ["Rotation is what moves each part of the earth through sunlight.", "Without it, one half always faces the sun."],
    ),
    q1(
      "is7b-dn-20",
      "advanced",
      "Why do places near the poles have very long days in summer and long nights in winter?",
      mcq(
        [
          "The poles are closer to the sun in summer",
          "The tilted axis points that hemisphere strongly towards or away from the sun for months",
          "Clouds cover the poles all winter",
          "The poles spin faster than the equator",
        ],
        1,
      ),
      "The tilted axis points that hemisphere strongly towards or away from the sun for months",
      ["Near the poles the tilt effect is strongest.", "That gives very long days or nights."],
    ),
    q1(
      "is7b-dn-21",
      "advanced",
      "Two students argue: Wanjiru says the seasons are caused by the earth moving closer to and further from the sun; Otieno says they are caused by the tilt of the axis. Who is correct?",
      mcq(
        [
          "Wanjiru, because distance changes the heat",
          "Otieno, because the tilt changes how directly sunlight strikes each hemisphere during revolution",
          "Both are equally correct",
          "Neither is correct",
        ],
        1,
      ),
      "Otieno, because the tilt changes how directly sunlight strikes each hemisphere",
      ["Earth's orbit is almost circular, so distance barely changes.", "The tilt is the accepted cause of seasons."],
    ),
  ],
});

const solarSystem = makeConcept({
  slug: "the-solar-system-and-the-moon",
  title: "The solar system and the moon",
  summary:
    "Describe the sun, the planets in order, the moon's phases and eclipses, and the tools used to study space.",
  lesson: {
    objectives: [
      "Name the sun and the planets of the solar system in order",
      "Explain the phases of the moon and what causes them",
      "Distinguish lunar and solar eclipses",
    ],
    explanation: [
      "The solar system consists of the sun at the centre and the bodies that move around it. The sun is a star: a huge ball of hot gases that gives out its own light and heat. It is by far the largest and most massive object in the solar system. The planets are large rocky or gaseous bodies that orbit the sun. There are eight planets in order from the sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Earth is the third planet and the only one known to have life. Mercury is closest to the sun; Neptune is farthest. Jupiter is the largest planet, and Saturn is famous for its rings.",
      "The moon is the earth's natural satellite; it orbits the earth once in about 27 and a third days. We see different amounts of its sunlit half as it moves around us, and these are called the phases of the moon: new moon, waxing crescent, first quarter, waxing gibbous, full moon, waning gibbous, last quarter and waning crescent. The whole cycle takes about 29 and a half days, roughly one month.",
      "An eclipse happens when one body passes into the shadow of another. In a lunar eclipse the earth comes between the sun and the moon, so the earth's shadow falls on the moon and the moon looks dark. In a solar eclipse the moon comes between the sun and the earth, so the moon blocks the sun and day turns briefly dark. Stars are distant suns that appear as points of light; they twinkle because their light passes through the moving air of our atmosphere. Telescopes and space probes help scientists study space objects in detail.",
    ],
    keyFacts: [
      {
        title: "The sun",
        statement:
          "A star at the centre of the solar system; gives light and heat to the planets.",
      },
      {
        title: "Eight planets",
        statement:
          "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
      },
      {
        title: "The moon",
        statement:
          "Earth's natural satellite; orbits the earth in about 27 and a third days.",
      },
      {
        title: "Lunar eclipse",
        statement:
          "Earth blocks sunlight from reaching the moon; the moon looks dark.",
      },
    ],
    workedExample: {
      problem: "Name the planet third from the sun and state why it is special.",
      diagram: planetsTable,
      steps: [
        "Count the planets from the sun: Mercury 1, Venus 2, Earth 3.",
        "Earth is the only planet known to have life.",
        "It also has liquid water and an atmosphere.",
      ],
      answer: "Earth; it is the only known planet with life.",
    },
    commonMistakes: [
      "Thinking the moon makes its own light; it only reflects sunlight",
      "Confusing lunar eclipse (earth's shadow on moon) with solar eclipse (moon blocks sun)",
      "Thinking there are nine planets; Pluto is now classified as a dwarf planet",
    ],
    realLifeLink:
      "Farmers and fishermen in Kenya have long used the phases of the moon and the position of the stars to plan planting and fishing times.",
    diagrams: [planetsTable, moonPhases, img(IMG.solarSystem, "The solar system showing the sun and planets", "The sun is at the centre with the planets orbiting it.")],
  },
  principles: [
    {
      kind: "definition",
      title: "Star",
      statement:
        "A huge ball of hot gases that gives out its own light and heat, like the sun.",
    },
    {
      kind: "definition",
      title: "Satellite",
      statement:
        "A body that moves around a planet; the moon is the earth's natural satellite.",
    },
    {
      kind: "law",
      title: "Order of the planets",
      statement:
        "The eight planets in order from the sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
    },
  ],
  questions: [
    q1(
      "is7b-ss-01",
      "foundation",
      "The sun is",
      mcq(
        ["a planet", "a star that gives out its own light and heat", "a moon", "a comet"],
        1,
      ),
      "a star that gives out its own light and heat",
      ["Stars make their own light; planets do not.", "The sun is at the centre of the solar system."],
    ),
    q1(
      "is7b-ss-02",
      "foundation",
      "How many planets are there in the solar system?",
      num(8),
      "8",
      ["There are eight planets.", "Pluto is now a dwarf planet."],
    ),
    q1(
      "is7b-ss-03",
      "foundation",
      "The planet third from the sun is",
      mcq(["Mars", "Venus", "Earth", "Mercury"], 2),
      "Earth",
      ["Order: Mercury, Venus, Earth.", "Earth is third."],
    ),
    q1(
      "is7b-ss-04",
      "foundation",
      "The moon is",
      mcq(
        ["a planet", "the earth's natural satellite", "a star", "a comet"],
        1,
      ),
      "the earth's natural satellite",
      ["A satellite moves around a planet.", "The moon orbits the earth."],
    ),
    q1(
      "is7b-ss-05",
      "foundation",
      "The largest planet in the solar system is",
      mcq(["Earth", "Saturn", "Jupiter", "Mercury"], 2),
      "Jupiter",
      ["Jupiter is the biggest planet.", "It is a gas giant."],
    ),
    q1(
      "is7b-ss-06",
      "foundation",
      "The planet famous for its rings is",
      mcq(["Mars", "Venus", "Uranus", "Saturn"], 3),
      "Saturn",
      ["Saturn has bright rings of ice and rock.", "They are easily seen through a telescope."],
    ),
    q1(
      "is7b-ss-07",
      "foundation",
      "The planet closest to the sun is",
      mcq(["Venus", "Mercury", "Mars", "Earth"], 1),
      "Mercury",
      ["Mercury is first in the order from the sun.", "It is small and rocky."],
    ),
    q1(
      "is7b-ss-08",
      "standard",
      "We see different shapes of the moon because",
      mcq(
        ["the moon changes shape",
          "we see different amounts of its sunlit half as it orbits the earth",
          "clouds cover parts of it",
          "the earth blocks part of the moon"],
        1,
      ),
      "we see different amounts of its sunlit half as it orbits the earth",
      ["The moon does not make its own light.", "Half of it is always lit by the sun."],
    ),
    q1(
      "is7b-ss-09",
      "foundation",
      "A lunar eclipse occurs when",
      mcq(
        [
          "the moon blocks the sun",
          "the earth comes between the sun and the moon and its shadow falls on the moon",
          "the moon is full",
          "the sun goes out",
        ],
        1,
      ),
      "the earth comes between the sun and the moon and its shadow falls on the moon",
      ["Earth's shadow darkens the moon.", "This can only happen at full moon."],
    ),
    bq({
      key: "is7b-ss-10",
      difficulty: "foundation",
      prompt: "Use the planets table. Which planet is SECOND from the sun, and what is special about it?",
      diagram: planetsTable,
      answer: mcq(["Earth; only planet with life", "Venus; hottest planet with thick clouds", "Mars; red planet", "Mercury; closest to sun"], 1),
      finalAnswer: "Venus; it is the hottest planet and is covered with thick clouds",
      steps: [
        ["Read the order column: Mercury 1, Venus 2.", "Find the second planet.", "M1"],
        ["Venus is the hottest planet with thick clouds.", "Check the special feature column.", "A1"],
      ],
    }),
    q1(
      "is7b-ss-11",
      "standard",
      "Which is the correct order of planets from the sun?",
      mcq(
        [
          "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune",
          "Venus, Mercury, Earth, Mars, Jupiter, Saturn, Uranus, Neptune",
          "Mercury, Earth, Venus, Mars, Jupiter, Saturn, Uranus, Neptune",
          "Mercury, Venus, Mars, Earth, Jupiter, Saturn, Uranus, Neptune",
        ],
        0,
      ),
      "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune",
      ["Count them in order from the sun.", "Earth is third."],
    ),
    q1(
      "is7b-ss-12",
      "standard",
      "The moon takes about how long to orbit the earth?",
      mcq(
        ["24 hours", "27 and a third days", "365 days", "29 seconds"],
        1,
      ),
      "27 and a third days",
      ["The moon circles the earth in about 27.3 days.", "Its phase cycle is about 29.5 days."],
    ),
    q1(
      "is7b-ss-13",
      "standard",
      "A solar eclipse occurs when",
      mcq(
        [
          "the earth blocks sunlight from the moon",
          "the moon comes between the sun and the earth and blocks the sun",
          "the moon is new",
          "two planets align",
        ],
        1,
      ),
      "the moon comes between the sun and the earth and blocks the sun",
      ["The moon's shadow falls on the earth.", "Daylight briefly becomes darkness."],
    ),
    q1(
      "is7b-ss-14",
      "advanced",
      "Stars appear to twinkle mainly because",
      mcq(
        [
          "they switch on and off",
          "their light passes through the moving air of our atmosphere",
          "they are very close to us",
          "they reflect moonlight",
        ],
        1,
      ),
      "their light passes through the moving air of our atmosphere",
      ["Moving air bends the starlight slightly.", "This makes them seem to flicker."],
    ),
    q1(
      "is7b-ss-15",
      "standard",
      "Which instrument helps scientists study distant space objects in detail?",
      mcq(["A thermometer", "A telescope", "A rain gauge", "A barometer"], 1),
      "A telescope",
      ["Telescopes collect and magnify light from far away.", "Space probes study planets directly."],
    ),
    q1(
      "is7b-ss-16",
      "standard",
      "Why does the moon shine at night?",
      mcq(
        [
          "It makes its own light like the sun",
          "It reflects sunlight from its sunlit half",
          "It burns gas",
          "It is on fire",
        ],
        1,
      ),
      "It reflects sunlight from its sunlit half",
      ["The moon is not a star.","Only half of it faces the sun at a time."],
    ),
    q1(
      "is7b-ss-17",
      "standard",
      "The red planet, fourth from the sun, is",
      mcq(["Venus", "Jupiter", "Mars", "Mercury"], 2),
      "Mars",
      ["Mars is fourth in order.", "Its soil contains iron oxide, giving it a red colour."],
    ),
    bq({
      key: "is7b-ss-18",
      difficulty: "standard",
      prompt: "Use the phases of the moon diagram. When do we see the FULL moon?",
      diagram: moonPhases,
      answer: mcq(
        ["When the moon is between the earth and the sun",
          "When the whole face of the moon facing us is lit by the sun",
          "When the moon is dark",
          "Only during a solar eclipse"],
        1,
      ),
      finalAnswer: "When the whole face of the moon facing us is lit by the sun",
      steps: [
        ["Look at the phase labelled full moon.", "It is when the earth is between the sun and moon.", "M1"],
        ["At full moon the entire face we see is sunlit.", "This is the opposite of new moon.", "A1"],
      ],
    }),
    q1(
      "is7b-ss-19",
      "advanced",
      "Why do stars appear to move slowly across the night sky from east to west?",
      mcq(
        [
          "The stars actually travel around the earth",
          "The earth rotates on its axis, so our view of the sky turns",
          "The moon pulls the stars",
          "Clouds push them",
        ],
        1,
      ),
      "The earth rotates on its axis, so our view of the sky turns",
      ["It is our rotation that makes the sky seem to turn.", "The stars are too far away to notice their own motion."],
    ),
    q1(
      "is7b-ss-20",
      "advanced",
      "Which statement about planets and stars is correct?",
      mcq(
        [
          "Planets make their own light; stars reflect light",
          "Stars make their own light; planets orbit stars and do not make their own light",
          "Both planets and stars orbit the moon",
          "There is no difference between them",
        ],
        1,
      ),
      "Stars make their own light; planets orbit stars and do not make their own light",
      ["This is the key difference between a star and a planet.", "The sun is a star; Earth is a planet."],
    ),
    q1(
      "is7b-ss-21",
      "advanced",
      "A student says the moon changes shape during its phases. What is the best correction?",
      mcq(
        [
          "The student is right; the moon's shape changes",
          "The moon's shape does not change; we only see different amounts of its sunlit half",
          "Clouds change the moon's shape",
          "The moon grows and shrinks",
        ],
        1,
      ),
      "The moon's shape does not change; we only see different amounts of its sunlit half",
      ["The moon is always roughly spherical.", "The phases are a viewing effect of sunlight."],
    ),
  ],
});

/* ------------------------------------------------------------------ */

const naturalResources = makeConcept({
  slug: "earths-natural-resources",
  title: "Earth's natural resources",
  summary:
    "Identify natural resources such as air, water, soil, minerals and forests; distinguish renewable from non-renewable resources and explain how to conserve them.",
  lesson: {
    objectives: [
      "Define a natural resource and name examples",
      "Distinguish renewable from non-renewable resources",
      "Explain ways of conserving natural resources",
    ],
    explanation: [
      "A natural resource is anything obtained from nature that people use. Important resources include air, which we breathe and which supports burning; water, used for drinking, washing, farming and industry; soil, in which crops grow; forests, which provide timber, fuel, medicines and homes for wildlife; sunlight, which drives photosynthesis and can generate solar power; and minerals and fossil fuels such as limestone, coal and oil, used for building and energy.",
      "Resources are divided into renewable and non-renewable. Renewable resources are replaced naturally within a human lifetime, such as sunlight, air, water, soil and forests if they are managed well. Non-renewable resources are used up faster than they form and cannot be replaced once gone, such as minerals, coal, oil and natural gas. Soil and forests renew slowly, so overuse can still destroy them.",
      "Conserving resources means using them wisely so they last. For water we can fix leaking pipes, harvest rainwater, and avoid pollution. For forests we plant trees and control cutting. For minerals and fuels we use them efficiently, recycle metals and use alternative energy such as solar power. The three R's help everywhere: reduce what we use, reuse what we can, and recycle materials like paper, plastic and metals. Pollution of air, water and soil also destroys resources, so proper waste disposal matters.",
    ],
    keyFacts: [
      {
        title: "Natural resource",
        statement:
          "Anything obtained from nature that people use, such as water, soil, forests and minerals.",
      },
      {
        title: "Renewable",
        statement:
          "Replaced naturally within a human lifetime: sunlight, air, water, soil, forests.",
      },
      {
        title: "Non-renewable",
        statement:
          "Used up faster than they form and cannot be replaced: minerals, coal, oil.",
      },
      {
        title: "Three R's",
        statement: "Reduce, reuse and recycle to conserve resources.",
      },
    ],
    workedExample: {
      problem: "Is coal a renewable or non-renewable resource, and why?",
      diagram: resourcesTable,
      steps: [
        "Coal is a fossil fuel formed over millions of years.",
        "It cannot be replaced once it is used up.",
        "Therefore it is non-renewable.",
      ],
      answer: "Non-renewable, because it cannot be replaced once used up.",
    },
    commonMistakes: [
      "Thinking all resources are endless; minerals and fossil fuels are limited",
      "Thinking forests are always renewable; they renew slowly and can be destroyed",
      "Confusing conservation (wise use) with stopping all use",
    ],
    realLifeLink:
      "In arid areas of Kenya such as Kitui, farmers harvest rainwater from rooftops into tanks because clean water is scarce and precious.",
    diagrams: [resourcesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Natural resource",
      statement:
        "Anything obtained from nature that is useful to people.",
    },
    {
      kind: "definition",
      title: "Non-renewable resource",
      statement:
        "A resource that is used up faster than it forms and cannot be replaced, such as minerals and fossil fuels.",
    },
    {
      kind: "law",
      title: "Sustainable use",
      statement:
        "Resources should be used wisely so that they last for present and future generations.",
    },
  ],
  questions: [
    q1(
      "is7b-nr-01",
      "foundation",
      "A natural resource is",
      mcq(
        [
          "anything bought in a shop",
          "anything obtained from nature that people use",
          "a type of machine",
          "money saved in a bank",
        ],
        1,
      ),
      "anything obtained from nature that people use",
      ["Water, soil, forests and minerals all come from nature.", "People use them for many purposes."],
    ),
    q1(
      "is7b-nr-02",
      "foundation",
      "Which of these is a NON-renewable resource?",
      mcq(
        ["Sunlight", "Water", "Coal", "Wind"],
        2,
      ),
      "Coal",
      ["Coal is a fossil fuel that cannot be replaced.", "Sunlight, water and wind renew naturally."],
    ),
    q1(
      "is7b-nr-03",
      "foundation",
      "Which of these is a renewable resource?",
      mcq(
        ["Petroleum", "Natural gas", "Forest", "Iron ore"],
        2,
      ),
      "Forest",
      ["Forests regrow if managed well.", "Fossil fuels and minerals cannot be replaced."],
    ),
    q1(
      "is7b-nr-04",
      "foundation",
      "The gas in air that we breathe to stay alive is",
      mcq(["carbon dioxide", "oxygen", "nitrogen", "hydrogen"], 1),
      "oxygen",
      ["We inhale oxygen and exhale carbon dioxide.", "Air is mostly nitrogen with about 21 percent oxygen."],
    ),
    q1(
      "is7b-nr-05",
      "standard",
      "Soil is important because it",
      mcq(
        ["holds water for swimming",
          "provides the medium in which crops grow",
          "makes the sun shine",
          "is used only for building houses"],
        1,
      ),
      "provides the medium in which crops grow",
      ["Roots anchor in soil and take up water and minerals.", "Without soil there would be no farming."],
    ),
    q1(
      "is7b-nr-06",
      "foundation",
      "Forests provide all of the following EXCEPT",
      mcq(
        ["timber", "habitats for wildlife", "medicine", "electricity directly"],
        3,
      ),
      "electricity directly",
      ["Forests give timber, habitats, medicines and fuel.", "Electricity must be generated separately."],
    ),
    q1(
      "is7b-nr-07",
      "foundation",
      "The three R's of conserving resources are",
      mcq(
        ["Read, write, remember",
          "Reduce, reuse, recycle",
          "Run, rest, relax",
          "Rain, rivers, rocks"],
        1,
      ),
      "Reduce, reuse, recycle",
      ["Reducing use, reusing items and recycling waste all save resources.", "They cut demand on nature."],
    ),
    q1(
      "is7b-nr-08",
      "foundation",
      "Which of these Kenyan resources is a mineral?",
      mcq(
        ["Maize", "Soda ash from Magadi", "Lake water", "Grass"],
        1,
      ),
      "Soda ash from Magadi",
      ["Soda ash is a mineral deposit found at Lake Magadi.", "Other minerals include limestone and fluorspar."],
    ),
    q1(
      "is7b-nr-09",
      "foundation",
      "Most of the water on earth is found in",
      mcq(
        ["rivers and lakes",
          "the oceans",
          "the air",
          "underground only"],
        1,
      ),
      "the oceans",
      ["About 97 percent of earth's water is salty ocean water.", "Only a small fraction is fresh water."],
    ),
    bq({
      key: "is7b-nr-10",
      difficulty: "foundation",
      prompt: "Use the resources table. Classify sunlight and iron ore as renewable or non-renewable.",
      diagram: resourcesTable,
      answer: text(["sunlight renewable", "iron ore non-renewable"]),
      finalAnswer: "Sunlight is renewable; iron ore is non-renewable",
      steps: [
        ["Check whether each resource is replaced naturally.", "Sunlight arrives daily; ore cannot be replaced.", "M1"],
        ["Sunlight is renewable; iron ore is non-renewable.", "Match each to the correct class.", "A1"],
      ],
      notes: ["Award 1 mark per correct classification."],
    }),
    q1(
      "is7b-nr-11",
      "advanced",
      "Why is fresh water considered precious even though water is renewable?",
      mcq(
        [
          "Because all water is salty",
          "Because only a small fraction of earth's water is fresh and clean enough to drink",
          "Because water cannot be reused",
          "Because rivers are drying up everywhere",
        ],
        1,
      ),
      "Because only a small fraction of earth's water is fresh and clean enough to drink",
      ["Most water is salty sea water.", "Fresh water must also be protected from pollution."],
    ),
    q1(
      "is7b-nr-12",
      "standard",
      "Deforestation affects soil resources because it",
      mcq(
        [
          "makes soil more fertile",
          "removes tree roots that hold soil, causing erosion and loss of topsoil",
          "creates new minerals",
          "has no effect on soil",
        ],
        1,
      ),
      "removes tree roots that hold soil, causing erosion and loss of topsoil",
      ["Tree roots bind soil and reduce erosion.", "Without them, rain washes soil away."],
    ),
    q1(
      "is7b-nr-13",
      "standard",
      "Which action best conserves water?",
      mcq(
        [
          "Leaving taps running",
          "Harvesting rainwater and fixing leaking pipes",
          "Pouring oil into rivers",
          "Washing cars daily with a hose",
        ],
        1,
      ),
      "Harvesting rainwater and fixing leaking pipes",
      ["Rainwater harvesting adds supply.", "Fixing leaks reduces waste."],
    ),
    q1(
      "is7b-nr-14",
      "standard",
      "Recycling paper helps conserve",
      mcq(
        ["minerals only",
          "forests, because fewer trees need to be cut",
          "the oceans",
          "sunlight",
        ],
        1,
      ),
      "forests, because fewer trees need to be cut",
        ["Paper comes from trees.", "Recycling reduces demand for new timber."],
    ),
    q1(
      "is7b-nr-15",
      "standard",
      "Which pair correctly matches a resource with its use?",
      mcq(
        [
          "Soil - generating electricity",
          "Sunlight - photosynthesis and solar power",
          "Coal - breathing",
          "Air - growing crops only",
        ],
        1,
      ),
      "Sunlight - photosynthesis and solar power",
      ["Plants use sunlight for photosynthesis.", "Solar panels convert sunlight to electricity."],
    ),
    q1(
      "is7b-nr-16",
      "standard",
      "Why should fossil fuels be used carefully?",
      mcq(
        [
          "They are too cheap",
          "They are non-renewable and their burning causes pollution",
          "They make the air clean",
          "They cannot be burned",
        ],
        1,
      ),
      "They are non-renewable and their burning causes pollution",
      ["Fossil fuels take millions of years to form.", "Burning them releases harmful gases."],
    ),
    bq({
      key: "is7b-nr-17",
      difficulty: "standard",
      prompt: "State two ways of conserving forests and explain how each helps.",
      answer: text([
        "plant trees - replace cut trees",
        "control cutting - reduce deforestation",
        "afforestation - new forest areas",
        "community conservation - protect habitats",
      ]),
      finalAnswer: "e.g. Planting trees replaces those cut; controlling timber cutting reduces deforestation",
      steps: [
        ["Think of actions that protect or replace forests.", "Examples: planting trees, controlled cutting.", "B1"],
        ["Match each action to its benefit.", "Award 1 mark per correct action-benefit pair, max 2.", "A1"],
      ],
      notes: ["Accept any two correct conservation measures for forests."],
    }),
    q1(
      "is7b-nr-18",
      "advanced",
      "Soil is described as a renewable resource that renews SLOWLY. What does this mean?",
      mcq(
        [
          "Soil never runs out",
          "Soil forms very slowly from broken rocks and dead matter, so it must not be wasted",
          "Soil is made by humans",
          "Soil renews every day",
        ],
        1,
      ),
      "Soil forms very slowly from broken rocks and dead matter, so it must not be wasted",
      ["It takes hundreds of years to form a centimetre of topsoil.", "Erosion can destroy it faster than it forms."],
    ),
    q1(
      "is7b-nr-19",
      "advanced",
      "A county plans to build a factory that will pollute the only river used by nearby farms. Which decision best protects resources for the future?",
      mcq(
        [
          "Allow it, because factories create jobs",
          "Require pollution control and waste treatment before allowing it",
          "Allow it and ban all farming",
          "Close all schools instead",
        ],
        1,
      ),
      "Require pollution control and waste treatment before allowing it",
      ["Sustainable use means development must not destroy resources.", "Clean water benefits both people and farming."],
    ),
    q1(
      "is7b-nr-20",
      "advanced",
      "Why is solar power called a renewable energy resource while coal is not?",
      mcq(
        [
          "Solar power is cheaper to buy",
          "Sunlight keeps arriving naturally every day, while coal is used up and cannot be replaced",
          "Coal is a liquid",
          "The sun never sets in Kenya",
        ],
        1,
      ),
      "Sunlight keeps arriving naturally every day, while coal is used up and cannot be replaced",
      ["Renewable means naturally replaced within a human lifetime.", "Coal forms over millions of years."],
    ),
    q1(
      "is7b-nr-21",
      "advanced",
      "A village uses firewood faster than trees can grow. What is the most sustainable solution?",
      mcq(
        [
          "Cut down the remaining forest quickly",
          "Plant fast-growing trees and use fuel-efficient stoves plus other energy sources",
          "Move to the city and leave the problem",
          "Burn more wood at night",
        ],
        1,
      ),
      "Plant fast-growing trees and use fuel-efficient stoves plus other energy sources",
      ["Reforestation plus efficient use balances supply and demand.", "Alternatives reduce pressure on forests."],
    ),
  ],
});

/* ------------------------------------------------------------------ */

const nutritionHealth = makeConcept({
  slug: "balanced-diet-and-health",
  title: "Balanced diet and health",
  summary:
    "Describe the food groups in a balanced diet, name deficiency diseases and their causes, and explain simple hygiene practices that keep people healthy.",
  lesson: {
    objectives: [
      "Name the food groups and their functions",
      "Identify deficiency diseases and their causes",
      "Explain hygiene practices that prevent disease",
    ],
    explanation: [
      "A balanced diet contains the right amounts of all the food groups the body needs. Carbohydrates such as ugali, rice and potatoes are the main source of energy for work and play. Proteins such as meat, fish, beans, milk and eggs are needed for growth and repair of body tissues, especially in children. Fats and oils provide stored energy and insulation. Vitamins and minerals, found in fruits, vegetables, milk and fish, protect the body from disease and keep bones strong. Roughage or fibre, such as vegetables and whole grains, helps food move through the gut. Water is essential for carrying substances and controlling body temperature. A balanced diet means eating enough of each group every day.",
      "A deficiency disease is caused by lack of a particular nutrient. Kwashiorkor is caused by lack of protein and mainly affects children, causing swollen bellies and stunted growth. Scurvy is caused by lack of vitamin C, found in citrus fruits and vegetables, causing bleeding gums. Rickets is caused by lack of vitamin D and calcium, causing soft weak bones. Anaemia is caused by lack of iron, causing tiredness and pale skin. Goitre is caused by lack of iodine, causing swelling of the thyroid gland. Eating a varied diet prevents these diseases.",
      "Hygiene means keeping clean to prevent disease. Washing hands with soap before eating and after using the toilet removes germs. Drinking clean, boiled or treated water prevents water-borne diseases such as cholera and typhoid. Cooking food thoroughly and covering it prevents contamination. Proper disposal of waste stops flies and rats spreading germs. Regular exercise, enough sleep and rest also keep the body healthy. Vaccination protects against many serious diseases.",
    ],
    keyFacts: [
      {
        title: "Balanced diet",
        statement:
          "A diet containing the right amounts of all food groups: carbohydrates, proteins, fats, vitamins, minerals, roughage and water.",
      },
      {
        title: "Kwashiorkor",
        statement:
          "A protein deficiency disease affecting children, causing swelling and stunted growth.",
      },
      {
        title: "Scurvy",
        statement:
          "Caused by lack of vitamin C; leads to bleeding gums and weakness.",
      },
      {
        title: "Hygiene",
        statement:
          "Keeping clean to prevent disease; includes handwashing and clean water.",
      },
    ],
    workedExample: {
      problem: "A child has swollen belly, hair turning reddish and stunted growth. What is the likely cause?",
      diagram: dietTable,
      steps: [
        "The symptoms match protein deficiency.",
        "Protein is needed for growth and repair.",
        "This disease is called kwashiorkor.",
      ],
      answer: "Kwashiorkor, caused by lack of protein.",
    },
    commonMistakes: [
      "Thinking only one food is needed; a balanced diet needs all food groups",
      "Confusing deficiency diseases with infectious diseases; deficiencies are caused by lack of nutrients",
      "Thinking hygiene is only about looking clean; it prevents germs and disease",
    ],
    realLifeLink:
      "Kenyan school feeding programmes provide ugali, beans, greens and fruit so that children get enough energy and protein for learning.",
    diagrams: [dietTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Balanced diet",
      statement:
        "A diet containing all food groups in the right amounts for good health.",
    },
    {
      kind: "definition",
      title: "Deficiency disease",
      statement:
        "A disease caused by lack of a particular nutrient, such as protein or a vitamin.",
    },
    {
      kind: "law",
      title: "Hygiene",
      statement:
        "Keeping clean and handling food and water safely prevents many diseases.",
    },
  ],
  questions: [
    q1(
      "is7b-nh-01",
      "foundation",
      "A balanced diet is one that",
      mcq(
        [
          "contains only one favourite food",
          "contains the right amounts of all food groups",
          "has no fat at all",
          "is eaten once a week",
        ],
        1,
      ),
      "contains the right amounts of all food groups",
      ["The body needs carbohydrates, proteins, fats, vitamins, minerals and water.", "No single food provides everything."],
    ),
    q1(
      "is7b-nh-02",
      "foundation",
      "The main source of energy in a balanced diet is",
      mcq(["vitamins", "carbohydrates", "roughage", "minerals"], 1),
      "carbohydrates",
      ["Carbohydrates such as ugali, rice and potatoes give energy.", "Energy fuels work, play and growth."],
    ),
    q1(
      "is7b-nh-03",
      "foundation",
      "Proteins are mainly needed for",
      mcq(
        ["providing energy only",
          "growth and repair of body tissues",
          "making bones soft",
          "giving colour to food"],
        1,
      ),
      "growth and repair of body tissues",
      ["Children need plenty of protein to grow.", "Sources include meat, fish, beans and milk."],
    ),
    q1(
      "is7b-nh-04",
      "standard",
      "Vitamins and minerals mainly help the body to",
      mcq(
        ["store fat",
          "protect against disease and keep bones strong",
          "produce energy",
          "digest roughage"],
        1,
      ),
      "protect against disease and keep bones strong",
      ["Fruits and vegetables are rich in vitamins.", "Milk and fish supply calcium for bones."],
    ),
    q1(
      "is7b-nh-05",
      "foundation",
      "Roughage or fibre helps by",
      mcq(
        ["adding energy",
          "helping food move through the gut",
          "strengthening teeth only",
          "replacing water"],
        1,
      ),
      "helping food move through the gut",
      ["Fibre prevents constipation.", "It is found in vegetables, fruits and whole grains."],
    ),
    q1(
      "is7b-nh-06",
      "foundation",
      "Kwashiorkor is caused by lack of",
      mcq(["vitamin C", "protein", "iodine", "iron"], 1),
      "protein",
      ["Kwashiorkor is a protein deficiency disease.", "It causes swollen bellies and poor growth."],
    ),
    q1(
      "is7b-nh-07",
      "foundation",
      "Scurvy, with bleeding gums, is caused by lack of",
      mcq(["protein", "vitamin C", "calcium", "fat"], 1),
      "vitamin C",
      ["Vitamin C is found in citrus fruits and vegetables.", "Its lack causes scurvy."],
    ),
    q1(
      "is7b-nh-08",
      "foundation",
      "Goitre, a swelling of the thyroid gland, is caused by lack of",
      mcq(["protein", "vitamin C", "iodine", "roughage"], 2),
      "iodine",
      ["Iodine is found in iodised salt and seafood.", "Its lack causes goitre."],
    ),
    q1(
      "is7b-nh-09",
      "foundation",
      "Washing hands with soap before eating helps to",
      mcq(
        ["make food taste better",
          "remove germs that cause disease",
          "increase hunger",
          "clean the plates"],
        1,
      ),
      "remove germs that cause disease",
      ["Hands carry germs from toilets, animals and dirty surfaces.", "Soap kills many of these germs."],
    ),
    bq({
      key: "is7b-nh-10",
      difficulty: "foundation",
      prompt: "Use the food groups table. Name the food group that gives the body its MAIN source of energy.",
      diagram: dietTable,
      answer: mcq(["Proteins", "Vitamins", "Carbohydrates", "Water"], 2),
      finalAnswer: "Carbohydrates",
      steps: [
        ["Look at the 'what it gives the body' column.", "Energy comes from carbohydrates.", "M1"],
        ["Carbohydrates are the main energy source.", "Examples: ugali, rice, potatoes.", "A1"],
      ],
    }),
    q1(
      "is7b-nh-11",
      "standard",
      "Rickets, causing soft weak bones in children, is caused by lack of",
      mcq(
        ["vitamin C and citrus",
          "vitamin D and calcium",
          "protein",
          "iodine"],
        1,
      ),
      "vitamin D and calcium",
      ["Bones need calcium and vitamin D to stay hard.", "Sunlight helps the body make vitamin D."],
    ),
    q1(
      "is7b-nh-12",
      "standard",
      "Anaemia, causing tiredness and pale skin, is caused by lack of",
      mcq(["protein", "iron", "vitamin C", "fat"], 1),
      "iron",
      ["Iron is needed to make healthy blood.", "Sources include meat, beans, green vegetables and fortified foods."],
    ),
    q1(
      "is7b-nh-13",
      "advanced",
      "Which meal is most likely to be BALANCED?",
      mcq(
        [
          "Ugali only",
          "Ugali, beans, sukuma wiki and a fruit",
          "Sweets and soda only",
          "Fried chips only",
        ],
        1,
      ),
      "Ugali, beans, sukuma wiki and a fruit",
      ["Ugali gives carbohydrates, beans give protein, greens give vitamins and fruit adds more.", "This covers several food groups."],
    ),
    q1(
      "is7b-nh-14",
      "standard",
      "Drinking untreated river water can cause diseases such as",
      mcq(
        ["kwashiorkor",
          "cholera and typhoid",
          "rickets",
          "scurvy"],
        1,
      ),
      "cholera and typhoid",
      ["Cholera and typhoid are water-borne diseases.", "Boiling or treating water kills the germs."],
    ),
    q1(
      "is7b-nh-15",
      "standard",
      "Why do children need MORE protein than adults?",
      mcq(
        [
          "Children do not need protein",
          "They are growing and need protein to build new body tissues",
          "Adults cannot digest protein",
          "Protein is only for energy",
        ],
        1,
      ),
      "They are growing and need protein to build new body tissues",
      ["Growth requires building new cells.", "Protein is the building material of the body."],
    ),
    q1(
      "is7b-nh-16",
      "standard",
      "Proper disposal of waste helps prevent disease by",
      mcq(
        [
          "feeding more animals",
          "stopping flies and rats from breeding and spreading germs",
          "making the air colder",
          "cleaning the rivers"],
        1,
      ),
      "stopping flies and rats from breeding and spreading germs",
      ["Flies and rats carry germs from waste to food.", "Clean surroundings reduce disease."],
    ),
    bq({
      key: "is7b-nh-17",
      difficulty: "standard",
      prompt: "Match each deficiency disease with its missing nutrient: scurvy, goitre, kwashiorkor.",
      answer: text([
        "scurvy - vitamin C",
        "goitre - iodine",
        "kwashiorkor - protein",
      ]),
      finalAnswer: "Scurvy - vitamin C; goitre - iodine; kwashiorkor - protein",
      steps: [
        ["Recall what each disease is caused by.", "Scurvy: bleeding gums; goitre: thyroid swelling; kwashiorkor: swollen belly.", "B1"],
        ["Link each to its nutrient.", "Award 1 mark per correct pair, max 3.", "A1"],
      ],
      notes: ["Award up to 3 marks for correct disease-nutrient pairs."],
    }),
    q1(
      "is7b-nh-18",
      "standard",
      "Which food is a good source of iodine?",
      mcq(
        ["White bread",
          "Iodised salt and seafood such as fish",
          "Sugar",
          "Soft drinks"],
        1,
      ),
      "Iodised salt and seafood such as fish",
      ["Iodine prevents goitre.", "Kenya recommends iodised salt for everyone."],
    ),
    q1(
      "is7b-nh-19",
      "advanced",
      "A child eats only ugali and sugar every day and has a swollen belly and poor growth. What is the diagnosis and the fix?",
      mcq(
        [
          "Scurvy; eat more citrus fruits",
          "Kwashiorkor; add protein-rich foods such as beans, milk, eggs or meat",
          "Goitre; use iodised salt",
          "Rickets; drink more water",
        ],
        1,
      ),
      "Kwashiorkor; add protein-rich foods",
      ["Swollen belly and poor growth signal protein deficiency.", "A varied diet with protein will help recovery."],
    ),
    q1(
      "is7b-nh-20",
      "advanced",
      "Why is it better to eat a VARIETY of foods rather than the same food every day?",
      mcq(
        [
          "Variety tastes better only",
          "Different foods supply different nutrients, so variety prevents deficiency diseases",
          "The body gets bored of one food",
          "There is no reason",
        ],
        1,
      ),
      "Different foods supply different nutrients, so variety prevents deficiency diseases",
      ["No single food has all nutrients.", "Eating widely covers all food groups."],
    ),
    q1(
      "is7b-nh-21",
      "advanced",
      "A class wants to reduce cholera cases in their area. Which set of measures is most effective?",
      mcq(
        [
          "Eat only fruit",
          "Boil drinking water, wash hands with soap, cook food well and dispose of waste properly",
          "Take more sweets",
          "Sleep longer",
        ],
        1,
      ),
      "Boil drinking water, wash hands with soap, cook food well and dispose of waste properly",
      ["Cholera spreads through contaminated water and food.", "These hygiene steps break the chain of infection."],
    ),
  ],
});

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

export const integratedScience7ExpandB: StrandSeed = {
  slug: "earth-space-and-health",
  title: "Earth, Space and Health",
  subStrands: [
    {
      slug: "earth-and-space",
      title: "Earth and Space",
      description:
        "Day, night and the seasons caused by the earth's movements, and the solar system including the sun, planets and moon.",
      concepts: [dayNightSeasons, solarSystem],
    },
    {
      slug: "resources-and-health",
      title: "Natural Resources and Human Health",
      description:
        "Earth's natural resources, renewable and non-renewable types, their conservation, and the balanced diet and hygiene that keep people healthy.",
      concepts: [naturalResources, nutritionHealth],
    },
  ],
};
