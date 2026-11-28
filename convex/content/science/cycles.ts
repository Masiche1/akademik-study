import { IMG, net, ring } from "./_helpers.ts";

/*
 * Shared structured flow charts for natural cycles and multi-input processes.
 * Network coordinates run from 0 (left/top) to 1 (right/bottom). Reused across grades and subjects.
 */

const waterImage = {
  url: IMG.waterCycle,
  alt: "Kenyan landscape from the ocean to the highlands showing evaporation, clouds, rain, rivers and groundwater",
};
const carbonImage = {
  url: IMG.carbonCycle,
  alt: "Trees, crops, cattle, a charcoal fire, vehicle exhaust, a factory and fossil fuels underground",
};
const nitrogenImage = {
  url: IMG.nitrogenCycle,
  alt: "Bean plants with root nodules, lightning over a farm, a cow and decaying matter in the soil",
};

/** The water (hydrological) cycle. */
export const waterCycle = net(
  "The water cycle (hydrological cycle)",
  [
    ["sun", "Heat from the Sun", 0, 0, "sun", "process"],
    ["clouds", "Clouds form by condensation", 0.5, 0, "cloud"],
    ["sea", "Oceans, lakes and rivers", 0, 1, "droplets"],
    ["plants", "Plants", 0.45, 0.52, "trees"],
    ["land", "Rain falls on land and hills", 1, 0.6, "mountain"],
    ["ground", "Groundwater", 0.58, 1, "layers"],
  ],
  [
    ["sun", "sea", undefined, { dashed: true }],
    ["sea", "clouds", "Evaporation"],
    ["plants", "clouds", "Transpiration"],
    ["clouds", "land", "Precipitation"],
    ["land", "sea", "Surface run-off"],
    ["land", "ground", "Infiltration"],
    ["ground", "sea", "Seepage"],
  ],
  [
    [
      "Evaporation",
      "Heat from the Sun turns water from the Indian Ocean, Lake Victoria and rivers into invisible water vapour, which rises with warm air.",
      "sun",
    ],
    [
      "Transpiration",
      "Plants take up water through their roots and lose water vapour through the stomata in their leaves. Forests such as the Mau and Kakamega add a lot of vapour to the air.",
      "trees",
    ],
    [
      "Condensation",
      "As the vapour rises it cools. It condenses into tiny water droplets around dust particles, and these droplets form clouds.",
      "cloud",
    ],
    [
      "Precipitation",
      "Droplets join and grow until they are too heavy to float, then fall as rain, or as hail or snow on high mountains such as Mount Kenya.",
      "rain",
    ],
    [
      "Run-off and infiltration",
      "Some rainwater flows over the ground into streams and rivers such as the Tana. Some soaks into the soil (infiltration) and becomes groundwater that feeds wells and springs.",
      "layers",
    ],
    [
      "Back to the sea",
      "Rivers and groundwater return the water to lakes and the ocean, and the cycle starts again. The total amount of water stays the same.",
      "droplets",
    ],
  ],
  {
    image: waterImage,
    aspect: 0.78,
    caption:
      "Water changes state as it moves around the cycle, but it is never used up.",
  },
);

/** Water cycle with one process hidden, for questions. */
export const waterCycleMissing = net(
  "The water cycle",
  [
    ["clouds", "Clouds", 0.55, 0, "cloud"],
    ["sea", "Oceans and lakes", 0.1, 1, "droplets"],
    ["land", "Hills and land", 0.95, 0.6, "mountain"],
  ],
  [
    ["sea", "clouds", "Evaporation"],
    ["clouds", "land", "?"],
    ["land", "sea", "Run-off in rivers", { bend: -0.12 }],
  ],
  [],
  { aspect: 0.6, caption: "Name the process marked ?." },
);

const carbonNodes = (decomposers: string): Parameters<typeof net>[1] => [
  ["air", "Carbon dioxide in the air", 0.5, 0, "cloud"],
  ["plants", "Green plants", 0, 0.42, "leaf"],
  ["animals", "Animals", 0.08, 1, "rabbit"],
  ["dead", decomposers, 0.7, 1, "bacteria"],
  ["fuels", "Fossil fuels and wood", 1, 0.5, "fuel"],
];

const carbonEdges = (decay: string): Parameters<typeof net>[2] => [
  ["air", "plants", "Photosynthesis", { bend: 0.22 }],
  ["plants", "air", "Respiration", { bend: 0.12 }],
  ["plants", "animals", "Feeding"],
  ["animals", "air", "Respiration"],
  ["plants", "dead", "Death"],
  ["animals", "dead", "Death, waste"],
  ["dead", "air", decay],
  ["dead", "fuels", "Millions of years", { dashed: true }],
  ["fuels", "air", "Combustion", { bend: 0.12 }],
];

/** The carbon cycle as stores of carbon joined by processes. */
export const carbonCycle = net(
  "The carbon cycle",
  carbonNodes("Decomposers feed on dead matter"),
  carbonEdges("Decomposers respire"),
  [
    [
      "Photosynthesis",
      "Green plants take in carbon dioxide from the air and use light energy to turn the carbon into glucose, starch and other compounds in their bodies.",
      "leaf",
    ],
    [
      "Feeding",
      "Animals eat plants, or other animals, so carbon compounds pass along food chains.",
      "rabbit",
    ],
    [
      "Respiration",
      "Plants, animals and decomposers all respire. They break down glucose for energy and release carbon dioxide back into the air.",
      "cloud",
    ],
    [
      "Death and decay",
      "Dead leaves, bodies, dung and urine are broken down by bacteria and fungi. These decomposers respire, releasing the carbon as carbon dioxide.",
      "bacteria",
    ],
    [
      "Fossil fuels",
      "Over millions of years some dead remains are buried and pressed into coal, crude oil and natural gas, which store carbon underground.",
      "layers",
    ],
    [
      "Combustion",
      "Burning wood, charcoal, petrol and diesel releases the stored carbon as carbon dioxide. Too much burning and cutting of forests raises carbon dioxide levels and adds to global warming.",
      "flame",
    ],
  ],
  {
    image: carbonImage,
    aspect: 0.9,
    caption:
      "Arrows show the direction carbon moves. The labels name the process.",
  },
);

/** Carbon cycle with the decomposers box hidden, for a question. */
export const carbonCycleMissing = net(
  "The carbon cycle",
  carbonNodes("?"),
  carbonEdges("Respiration"),
  [],
  { aspect: 0.9, caption: "Name the missing part of the cycle marked ?." },
);

/** The nitrogen cycle (basic form for Grade 9). */
export const nitrogenCycle = net(
  "The nitrogen cycle",
  [
    ["air", "Nitrogen gas in the air (78%)", 0.42, 0, "wind"],
    ["plants", "Proteins in plants", 0, 0.48, "bean"],
    ["soil", "Nitrates in the soil", 0.72, 0.5, "layers"],
    ["animals", "Proteins in animals", 0, 1, "rabbit"],
    ["dead", "Dead matter, dung and urine", 0.5, 1, "skull"],
    ["ammonium", "Ammonium compounds", 1, 1, "bacteria"],
  ],
  [
    ["air", "plants", "Fixing bacteria in root nodules"],
    ["air", "soil", "Lightning", { bend: 0.3 }],
    ["soil", "air", "Denitrifying bacteria", { bend: 0.3 }],
    ["soil", "plants", "Absorbed by roots"],
    ["plants", "animals", "Feeding"],
    ["plants", "dead", "Death"],
    ["animals", "dead", "Death"],
    ["dead", "ammonium", "Decay"],
    ["ammonium", "soil", "Nitrifying bacteria"],
  ],
  [
    [
      "Nitrogen fixation",
      "Plants cannot use nitrogen gas. Bacteria in the root nodules of legumes such as beans and peas, free-living soil bacteria and lightning change it into nitrogen compounds.",
      "bean",
    ],
    [
      "Absorption",
      "Plant roots absorb nitrates from the soil water and use them to make proteins for growth.",
      "sprout",
    ],
    [
      "Feeding",
      "Animals get the nitrogen they need for proteins by eating plants or other animals.",
      "rabbit",
    ],
    [
      "Decomposition",
      "Decomposers break down dead plants and animals, dung and urine, releasing ammonium compounds into the soil.",
      "bacteria",
    ],
    [
      "Nitrification",
      "Nitrifying bacteria change ammonium compounds into nitrates, which plants can absorb again.",
      "recycle",
    ],
    [
      "Denitrification",
      "In waterlogged soils with little oxygen, denitrifying bacteria change nitrates back into nitrogen gas, which returns to the air.",
      "wind",
    ],
  ],
  {
    image: nitrogenImage,
    aspect: 0.9,
    caption:
      "Farmers plant beans with maize because root nodules add nitrogen to the soil.",
  },
);

/** Inputs and outputs of photosynthesis around a leaf. */
export const photosynthesisNet = net(
  "Photosynthesis: what goes in and what comes out",
  [
    ["sun", "Light energy from the Sun", 0.5, 0, "sun", "process"],
    ["co2", "Carbon dioxide from the air", 0, 0.12, "wind"],
    ["water", "Water from the soil", 0, 1, "droplet"],
    ["leaf", "Chloroplasts in the leaf", 0.5, 0.56, "leaf"],
    ["o2", "Oxygen", 1, 0.12, "bubbles", "result"],
    ["glucose", "Glucose", 1, 1, "box", "result"],
  ],
  [
    ["sun", "leaf", "Trapped by chlorophyll"],
    ["co2", "leaf", "Through stomata"],
    ["water", "leaf", "Up the xylem"],
    ["leaf", "o2", "Out of stomata"],
    ["leaf", "glucose", "Used or stored"],
  ],
  [],
  {
    aspect: 0.85,
    caption:
      "Carbon dioxide + water gives glucose + oxygen, using light energy and chlorophyll.",
  },
);

/** Energy flow through a food chain with losses at each level. */
export const energyFlowNet = net(
  "Energy flow in a food chain",
  [
    ["sun", "Sun", 0.18, 0, "sun", "process"],
    ["grass", "Grass (producer)", 0.18, 0.34, "leaf"],
    ["zebra", "Zebra (primary consumer)", 0.18, 0.67, "paw"],
    ["lion", "Lion (secondary consumer)", 0.18, 1, "cat"],
    ["heat", "Heat lost to the surroundings", 0.9, 0.5, "flame", "result"],
    ["decomp", "Decomposers", 0.9, 1, "bacteria"],
  ],
  [
    ["sun", "grass", "About 1% of light trapped"],
    ["grass", "zebra", "About 10% passed on"],
    ["zebra", "lion", "About 10% passed on"],
    ["grass", "heat", "Respiration", { dashed: true }],
    ["zebra", "heat", "Respiration and movement", { dashed: true }],
    ["lion", "heat", "Respiration", { dashed: true }],
    ["lion", "decomp", "Dead remains and waste"],
  ],
  [
    [
      "Sun",
      "The Sun supplies energy to almost every ecosystem. Only a small part of the light falling on plants is trapped.",
      "sun",
    ],
    [
      "Producer",
      "Grass traps light energy by photosynthesis and stores it in food. It uses some of this energy in respiration, which is lost as heat.",
      "leaf",
    ],
    [
      "Primary consumer",
      "The zebra receives only about 10% of the energy in the grass. The rest is lost as heat, used for movement or left in dung and parts it does not eat.",
      "paw",
    ],
    [
      "Secondary consumer",
      "The lion receives about 10% of the zebra's energy, so far fewer lions than zebra can be supported.",
      "cat",
    ],
    [
      "Losses",
      "At every level most energy is lost as heat. Energy flows one way and is not recycled, so the Sun must keep supplying it. Food chains rarely have more than four or five links.",
      "flame",
    ],
  ],
  { aspect: 0.9 },
);
