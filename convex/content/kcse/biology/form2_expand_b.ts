import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 2 Biology — expansion B                                   */
/* Covers: hormones and homeostasis, flower structure and fertilisation, */
/* pollination, seed dispersal and germination, asexual and sexual     */
/* reproduction, growth and development, communicable diseases and     */
/* immunity, ecology basics and the nervous system in detail.          */
/* ------------------------------------------------------------------ */

const hormonesAndHomeostasis = makeConcept({
  slug: "hormones-and-homeostasis",
  title: "Hormones and homeostasis",
  summary:
    "Describe the endocrine glands and the hormones they secrete, explain how hormones coordinate the body and introduce the concept of homeostasis.",
  lesson: {
    objectives: [
      "Identify the main endocrine glands and the hormones they produce",
      "Describe the functions of insulin, glucagon, adrenaline, thyroxine and growth hormone",
      "Explain how hormonal control differs from nervous control",
      "Introduce homeostasis and negative feedback",
    ],
    explanation: [
      "Hormones are chemical messengers secreted by endocrine (ductless) glands directly into the bloodstream. They travel to target organs and produce slower but longer-lasting effects than nerve impulses. Major glands include the pituitary (master gland — growth hormone), thyroid (thyroxine — controls metabolism), pancreas (insulin and glucagon — blood sugar control), adrenal glands (adrenaline — 'fight or flight') and ovaries/testes (sex hormones).",
      "Insulin lowers blood glucose by promoting its uptake into cells and conversion to glycogen; glucagon raises blood glucose by stimulating glycogen breakdown in the liver. Adrenaline prepares the body for emergencies by increasing heart rate, breathing rate and blood sugar. Thyroxine controls the rate of metabolism; growth hormone stimulates growth.",
      "Homeostasis is the maintenance of a constant internal environment — body temperature, blood glucose, water balance and pH. Hormones achieve this through negative feedback: when a level rises above normal, a hormone reduces it; when it falls below normal, another hormone raises it. For example, high blood sugar triggers insulin release, which lowers it back to normal.",
    ],
    keyFacts: [
      {
        title: "Hormone",
        statement:
          "A chemical messenger secreted by an endocrine gland into the blood.",
      },
      {
        title: "Insulin",
        statement:
          "Lowers blood glucose — secreted by the pancreas when sugar is high.",
      },
      {
        title: "Glucagon",
        statement: "Raises blood glucose — secreted when sugar is low.",
      },
      {
        title: "Adrenaline",
        statement:
          "Prepares the body for emergencies — increases heart and breathing rate.",
      },
      {
        title: "Homeostasis",
        statement:
          "Maintenance of a constant internal environment through negative feedback.",
      },
    ],
    workedExample: {
      problem:
        "After a meal blood glucose rises. Which hormone restores normal levels and how?",
      steps: [
        "High blood glucose triggers the pancreas to release insulin.",
        "Insulin promotes glucose uptake by cells and conversion to glycogen, lowering blood sugar.",
      ],
      answer:
        "Insulin lowers blood glucose by promoting its uptake into cells and storage as glycogen.",
    },
    commonMistakes: [
      "Confusing insulin and glucagon — insulin lowers sugar, glucagon raises it",
      "Thinking hormones act only on nearby cells — they travel in the blood to target organs",
      "Saying hormones are faster than nerves — nerves are faster, hormones last longer",
      "Forgetting negative feedback — the hormone action reverses the initial change",
    ],
    realLifeLink:
      "Diabetes results when insulin is deficient or ineffective; adrenaline explains why your heart races when you are frightened or in danger.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hormone",
      statement:
        "A chemical messenger secreted by an endocrine gland that acts on a target organ.",
    },
    {
      kind: "definition",
      title: "Homeostasis",
      statement: "The maintenance of a constant internal environment.",
    },
    {
      kind: "law",
      title: "Negative feedback",
      statement:
        "A change is detected and a response reverses it, restoring the normal level.",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-hor-01",
      "foundation",
      "Hormones are secreted by:",
      mcq(
        [
          "Exocrine glands",
          "Endocrine glands",
          "Only the heart",
          "Only muscles",
        ],
        1,
      ),
      "Endocrine glands",
      [
        "Endocrine glands are ductless.",
        "They secrete hormones directly into the blood.",
      ],
    ),
    q1(
      "kcbio2-b-hor-02",
      "foundation",
      "Which hormone lowers blood glucose levels?",
      mcq(["Glucagon", "Adrenaline", "Insulin", "Thyroxine"], 2),
      "Insulin",
      [
        "Insulin promotes glucose uptake into cells.",
        "It is secreted by the pancreas.",
      ],
    ),
    q1(
      "kcbio2-b-hor-03",
      "foundation",
      "The hormone adrenaline is produced by the:",
      mcq(["Thyroid", "Pancreas", "Adrenal glands", "Pituitary"], 2),
      "Adrenal glands",
      [
        "Adrenaline is the 'fight or flight' hormone.",
        "It is secreted in emergencies.",
      ],
    ),
    q1(
      "kcbio2-b-hor-04",
      "foundation",
      "The 'master gland' that controls other endocrine glands is the:",
      mcq(["Thyroid", "Pancreas", "Pituitary", "Adrenal"], 2),
      "Pituitary",
      [
        "The pituitary secretes growth hormone and controls other glands.",
        "It sits at the base of the brain.",
      ],
    ),
    q1(
      "kcbio2-b-hor-05",
      "foundation",
      "Homeostasis means:",
      mcq(
        [
          "Growth of the body",
          "Maintenance of a constant internal environment",
          "Production of hormones",
          "Movement of food",
        ],
        1,
      ),
      "Maintenance of a constant internal environment",
      [
        "Homeostasis keeps conditions like temperature and glucose constant.",
        "It uses negative feedback.",
      ],
    ),
    q1(
      "kcbio2-b-hor-06",
      "standard",
      "Which hormone raises blood glucose when levels fall too low?",
      mcq(["Insulin", "Glucagon", "Thyroxine", "Adrenaline"], 1),
      "Glucagon",
      [
        "Glucagon stimulates glycogen breakdown in the liver.",
        "It raises blood sugar.",
      ],
    ),
    q1(
      "kcbio2-b-hor-07",
      "standard",
      "Thyroxine, secreted by the thyroid gland, controls the rate of:",
      mcq(["Digestion", "Metabolism", "Circulation", "Breathing"], 1),
      "Metabolism",
      [
        "Thyroxine regulates how fast the body uses energy.",
        "Its deficiency causes goitre.",
      ],
    ),
    q1(
      "kcbio2-b-hor-08",
      "standard",
      "Insulin acts on body cells to:",
      mcq(
        [
          "Increase blood glucose",
          "Take up glucose and convert it to glycogen",
          "Produce adrenaline",
          "Digest proteins",
        ],
        1,
      ),
      "Take up glucose and convert it to glycogen",
      [
        "Insulin lowers blood sugar.",
        "Glucose is stored as glycogen in liver and muscles.",
      ],
    ),
    q1(
      "kcbio2-b-hor-09",
      "standard",
      "Adrenaline increases heart rate and breathing rate to:",
      mcq(
        [
          "Digest food faster",
          "Prepare the body for emergency action",
          "Store energy",
          "Lower body temperature",
        ],
        1,
      ),
      "Prepare the body for emergency action",
      [
        "Adrenaline triggers the 'fight or flight' response.",
        "It supplies more oxygen to muscles.",
      ],
    ),
    q1(
      "kcbio2-b-hor-10",
      "standard",
      "Hormonal control differs from nervous control in that hormones:",
      mcq(
        [
          "Are faster",
          "Travel in the blood and have longer-lasting effects",
          "Act only on muscles",
          "Do not need target organs",
        ],
        1,
      ),
      "Travel in the blood and have longer-lasting effects",
      [
        "Nerves are faster but brief; hormones are slower but sustained.",
        "Both use chemical messengers.",
      ],
    ),
    q1(
      "kcbio2-b-hor-11",
      "standard",
      "Negative feedback in homeostasis means that:",
      mcq(
        [
          "A change continues unchecked",
          "The body detects a change and reverses it to restore the normal level",
          "The body ignores changes",
          "Hormones stop working",
        ],
        1,
      ),
      "The body detects a change and reverses it to restore the normal level",
      [
        "High glucose -> insulin lowers it back to normal.",
        "This is a self-correcting mechanism.",
      ],
    ),
    q1(
      "kcbio2-b-hor-12",
      "advanced",
      "Explain how insulin and glucagon work together to maintain blood glucose at a constant level.",
      text([
        "when blood glucose rises insulin lowers it; when it falls glucagon raises it — together maintaining homeostasis",
        "insulin and glucagon have opposite effects that balance blood sugar",
        "insulin decreases glucose, glucagon increases it, keeping levels steady",
      ]),
      "Insulin and glucagon have antagonistic effects: when blood glucose rises after a meal, insulin is secreted to lower it; when blood glucose falls between meals, glucagon is secreted to raise it — together maintaining a constant blood glucose level through negative feedback.",
      ["State each hormone's action.", "Explain how they balance."],
    ),
    q1(
      "kcbio2-b-hor-13",
      "advanced",
      "A person is suddenly frightened and their heart rate increases. Name the hormone responsible and describe the changes it produces.",
      mcq(
        [
          "Insulin — lowers blood sugar",
          "Adrenaline — increases heart rate, breathing and blood sugar",
          "Thyroxine — increases metabolism",
          "Growth hormone — stimulates growth",
        ],
        1,
      ),
      "Adrenaline — increases heart rate, breathing and blood sugar",
      [
        "Adrenaline prepares the body for action.",
        "It is the emergency hormone.",
      ],
    ),
    q1(
      "kcbio2-b-hor-14",
      "advanced",
      "Diabetes mellitus results from a problem with insulin. Explain what goes wrong in the body.",
      text([
        "insulin is deficient or ineffective so glucose cannot be taken up by cells, causing high blood sugar",
        "without working insulin, blood glucose stays high and glucose appears in urine",
        "diabetes = insulin deficiency/failure leading to hyperglycaemia",
      ]),
      "In diabetes, insulin is either not produced in sufficient quantity or the body's cells do not respond to it properly; glucose cannot be taken up into cells efficiently, so blood glucose rises above normal (hyperglycaemia) and may appear in urine.",
      ["Identify insulin's role.", "Explain the consequence of its failure."],
    ),
    bq({
      key: "kcbio2-b-hor-15",
      difficulty: "standard",
      prompt:
        "State the gland that secretes each hormone: insulin, thyroxine, adrenaline, growth hormone.",
      answer: text([
        "insulin — pancreas; thyroxine — thyroid; adrenaline — adrenal glands; growth hormone — pituitary",
        "pancreas, thyroid, adrenal, pituitary respectively",
        "insulin=pancreas, thyroxine=thyroid, adrenaline=adrenal, growth hormone=pituitary",
      ]),
      finalAnswer:
        "Insulin — pancreas; thyroxine — thyroid gland; adrenaline — adrenal glands; growth hormone — pituitary gland.",
      steps: [
        [
          "Name each hormone's source gland.",
          "Match hormone to endocrine gland.",
          "M1",
        ],
        ["State all four correctly.", "One mark per correct match.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum four."],
    }),
    q1(
      "kcbio2-b-hor-16",
      "foundation",
      "The hormone that stimulates growth in children is:",
      mcq(["Insulin", "Adrenaline", "Growth hormone", "Thyroxine"], 2),
      "Growth hormone",
      [
        "Growth hormone is secreted by the pituitary.",
        "It promotes tissue growth.",
      ],
    ),
    q1(
      "kcbio2-b-hor-17",
      "standard",
      "Endocrine glands differ from exocrine glands because endocrine glands:",
      mcq(
        [
          "Have ducts",
          "Are ductless and secrete into the blood",
          "Secrete digestive enzymes",
          "Are found only in the skin",
        ],
        1,
      ),
      "Are ductless and secrete into the blood",
      ["Endocrine = ductless.", "Exocrine glands (e.g. salivary) have ducts."],
    ),
    q1(
      "kcbio2-b-hor-18",
      "advanced",
      "Explain why hormonal responses are slower but longer-lasting than nervous responses.",
      text([
        "hormones travel in the bloodstream to target organs which takes time, but their effects persist until the hormone is removed",
        "blood transport is slower than nerve impulses but hormone effects last longer",
        "hormones diffuse through blood (slow) but remain active longer than brief nerve signals",
      ]),
      "Hormones travel through the bloodstream to reach their target organs, which is slower than nerve impulses that travel along dedicated fibres; however, once they reach their target their effects last longer because the hormone remains in circulation until it is broken down.",
      ["Compare speed of delivery.", "Compare duration of effect."],
    ),
  ],
});

const flowerStructure = makeConcept({
  slug: "flower-structure-and-fertilisation",
  title: "Flower structure and fertilisation",
  summary:
    "Describe the parts of a flower, their functions, the processes of pollination and fertilisation, and the development of the seed and fruit.",
  lesson: {
    objectives: [
      "Identify the parts of a flower and their functions",
      "Distinguish between the male and female reproductive structures",
      "Describe pollination and fertilisation",
      "Explain the development of seeds and fruits",
    ],
    explanation: [
      "A typical flower has sepals (protect the bud), petals (attract pollinators), stamens (male parts — anther produces pollen, filament supports it) and carpels/pistil (female parts — stigma receives pollen, style is the tube, ovary contains ovules). The receptacle is the base; the pedicel is the stalk.",
      "Pollination is the transfer of pollen from anther to stigma. Self-pollination occurs within the same flower or plant; cross-pollination occurs between different plants and produces more variation. Agents include wind, insects, water, birds and bats.",
      "After pollination, a pollen tube grows down the style to the ovule. The male nucleus fuses with the female nucleus in double fertilisation to form a zygote, while another male nucleus fuses with polar nuclei to form endosperm (food store). The ovule develops into a seed; the ovary wall develops into the fruit wall (pericarp).",
    ],
    keyFacts: [
      {
        title: "Stamen",
        statement: "Male part — anther (produces pollen) + filament.",
      },
      {
        title: "Carpel",
        statement: "Female part — stigma, style and ovary containing ovules.",
      },
      {
        title: "Pollination",
        statement: "Transfer of pollen from anther to stigma.",
      },
      {
        title: "Fertilisation",
        statement:
          "Fusion of male and female gametes in the ovule to form a zygote.",
      },
      {
        title: "Fruit",
        statement: "Develops from the ovary wall; contains seeds from ovules.",
      },
    ],
    workedExample: {
      problem:
        "After fertilisation, which structures become the seed and the fruit?",
      steps: [
        "The ovule develops into the seed.",
        "The ovary wall develops into the fruit.",
      ],
      answer: "Ovule → seed; ovary → fruit (pericarp).",
    },
    commonMistakes: [
      "Confusing pollination (pollen transfer) with fertilisation (gamete fusion)",
      "Saying the ovary becomes the seed — the ovule becomes the seed, the ovary becomes the fruit",
      "Thinking all flowers have all parts — some are unisexual or incomplete",
      "Forgetting petals' role — they attract pollinators",
    ],
    realLifeLink:
      "Farmers rely on pollination — bees pollinate crops like beans, tomatoes and sunflowers; without them yields would drop drastically.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pollination",
      statement: "The transfer of pollen grains from the anther to the stigma.",
    },
    {
      kind: "definition",
      title: "Fertilisation",
      statement: "The fusion of male and female gametes to form a zygote.",
    },
    {
      kind: "law",
      title: "Double fertilisation",
      statement:
        "One male nucleus fuses with the egg (zygote) while another fuses with polar nuclei (endosperm).",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-flw-01",
      "foundation",
      "The male reproductive part of a flower is the:",
      mcq(["Carpel", "Stamen", "Sepal", "Petal"], 1),
      "Stamen",
      ["The stamen consists of anther and filament.", "It produces pollen."],
    ),
    q1(
      "kcbio2-b-flw-02",
      "foundation",
      "The part of the carpel that receives pollen during pollination is the:",
      mcq(["Ovary", "Style", "Stigma", "Ovule"], 2),
      "Stigma",
      [
        "The stigma is sticky to trap pollen.",
        "It sits at the top of the style.",
      ],
    ),
    q1(
      "kcbio2-b-flw-03",
      "foundation",
      "Pollen is produced in the:",
      mcq(["Stigma", "Ovary", "Anther", "Style"], 2),
      "Anther",
      [
        "The anther is the part of the stamen that produces pollen.",
        "The filament supports it.",
      ],
    ),
    q1(
      "kcbio2-b-flw-04",
      "foundation",
      "The female reproductive part of a flower is the:",
      mcq(["Stamen", "Petal", "Carpel (pistil)", "Sepal"], 2),
      "Carpel (pistil)",
      [
        "The carpel consists of stigma, style and ovary.",
        "It contains the ovules.",
      ],
    ),
    q1(
      "kcbio2-b-flw-05",
      "foundation",
      "After fertilisation, the ovule develops into the:",
      mcq(["Fruit", "Seed", "Petal", "Stem"], 1),
      "Seed",
      ["The ovule becomes the seed.", "The ovary becomes the fruit."],
    ),
    q1(
      "kcbio2-b-flw-06",
      "standard",
      "Pollination is defined as:",
      mcq(
        [
          "Fusion of gametes",
          "Transfer of pollen from anther to stigma",
          "Development of fruit",
          "Seed germination",
        ],
        1,
      ),
      "Transfer of pollen from anther to stigma",
      [
        "Pollination moves pollen to the female part.",
        "It precedes fertilisation.",
      ],
    ),
    q1(
      "kcbio2-b-flw-07",
      "standard",
      "The function of petals in a flower is to:",
      mcq(
        [
          "Produce pollen",
          "Protect the bud",
          "Attract pollinators",
          "Store food",
        ],
        2,
      ),
      "Attract pollinators",
      [
        "Brightly coloured petals attract insects.",
        "Scent also attracts them.",
      ],
    ),
    q1(
      "kcbio2-b-flw-08",
      "standard",
      "Self-pollination differs from cross-pollination in that self-pollination occurs:",
      mcq(
        [
          "Between different plants",
          "Within the same flower or plant",
          "Only by wind",
          "Only by insects",
        ],
        1,
      ),
      "Within the same flower or plant",
      [
        "Self = same flower/plant.",
        "Cross = different plants, more variation.",
      ],
    ),
    q1(
      "kcbio2-b-flw-09",
      "standard",
      "During fertilisation in flowering plants, the pollen tube grows down the:",
      mcq(["Anther", "Style", "Sepal", "Petal"], 1),
      "Style",
      [
        "The pollen tube carries male nuclei to the ovule.",
        "It grows through the style.",
      ],
    ),
    q1(
      "kcbio2-b-flw-10",
      "standard",
      "The ovary wall develops into the:",
      mcq(["Seed", "Fruit (pericarp)", "Petal", "Stamen"], 1),
      "Fruit (pericarp)",
      ["The ovary becomes the fruit.", "The ovules inside become seeds."],
    ),
    q1(
      "kcbio2-b-flw-11",
      "standard",
      "Which agent of pollination is most important for maize and grasses?",
      mcq(["Insects", "Wind", "Birds", "Water"], 1),
      "Wind",
      [
        "Grasses have light pollen adapted for wind dispersal.",
        "They lack showy petals.",
      ],
    ),
    q1(
      "kcbio2-b-flw-12",
      "advanced",
      "Distinguish between pollination and fertilisation.",
      text([
        "pollination is transfer of pollen to stigma; fertilisation is fusion of male and female gametes in the ovule",
        "pollination moves pollen; fertilisation fuses gametes",
        "pollination precedes fertilisation — one transfers pollen, the other fuses nuclei",
      ]),
      "Pollination is the transfer of pollen grains from the anther to the stigma; fertilisation is the subsequent fusion of the male and female gametes inside the ovule to form a zygote.",
      ["Define each process.", "Note the sequence."],
    ),
    q1(
      "kcbio2-b-flw-13",
      "advanced",
      "Explain double fertilisation in flowering plants.",
      text([
        "one male nucleus fuses with the egg cell to form the zygote; a second male nucleus fuses with polar nuclei to form the endosperm",
        "two fusions occur — zygote and endosperm",
        "male gamete + egg = zygote; male gamete + polar nuclei = endosperm",
      ]),
      "In double fertilisation, one male nucleus from the pollen tube fuses with the egg cell to form the zygote (which becomes the embryo), while a second male nucleus fuses with the polar nuclei to form the endosperm (the food store of the seed).",
      ["Name the two fusions.", "State what each forms."],
    ),
    q1(
      "kcbio2-b-flw-14",
      "advanced",
      "A flower has bright petals, scented nectar and sticky stigma. What type of pollination is it adapted for and why?",
      mcq(
        [
          "Wind pollination — light pollen",
          "Insect pollination — features attract insects",
          "Water pollination",
          "Self-pollination only",
        ],
        1,
      ),
      "Insect pollination — features attract insects",
      [
        "Bright colour, scent and nectar attract insects.",
        "Sticky stigma traps insect-borne pollen.",
      ],
    ),
    bq({
      key: "kcbio2-b-flw-15",
      difficulty: "standard",
      prompt:
        "Name the parts of a flower and state the function of each: sepals, petals, stamens, carpels.",
      answer: text([
        "sepals protect the bud; petals attract pollinators; stamens produce pollen; carpels receive pollen and contain ovules",
        "sepals=protection, petals=attraction, stamens=pollen, carpels=female parts",
        "protect, attract, male, female respectively",
      ]),
      finalAnswer:
        "Sepals — protect the developing bud; petals — attract pollinators; stamens — male parts producing pollen; carpels — female parts receiving pollen and containing ovules.",
      steps: [
        [
          "State function of sepals and petals.",
          "Protection and pollinator attraction.",
          "M1",
        ],
        [
          "State function of stamens and carpels.",
          "Pollen production and female reproduction.",
          "A1",
        ],
      ],
      notes: ["Award one mark per correct function, maximum four."],
    }),
    q1(
      "kcbio2-b-flw-16",
      "foundation",
      "Ovules are found inside the:",
      mcq(["Anther", "Stigma", "Ovary", "Style"], 2),
      "Ovary",
      ["The ovary contains the ovules.", "Each ovule can become a seed."],
    ),
    q1(
      "kcbio2-b-flw-17",
      "standard",
      "Why is cross-pollination genetically advantageous over self-pollination?",
      text([
        "it mixes genes from different plants producing more varied and often healthier offspring",
        "cross-pollination increases genetic variation in the offspring",
        "mixing pollen from different plants creates more diverse progeny",
      ]),
      "Cross-pollination transfers pollen between different plants, mixing genes and producing offspring with greater genetic variation, which usually makes them healthier and more adaptable than the uniform offspring of self-pollination.",
      ["Mention genetic mixing.", "Link variation to health."],
    ),
    q1(
      "kcbio2-b-flw-18",
      "advanced",
      "Trace the events from pollination to seed formation in a flowering plant.",
      text([
        "pollen lands on stigma -> pollen tube grows down style -> male nucleus reaches ovule -> fertilisation forms zygote -> ovule becomes seed",
        "pollination -> pollen tube -> fertilisation in ovule -> seed develops",
        "pollen on stigma, tube to ovule, gamete fusion, zygote to seed",
      ]),
      "Pollen lands on the stigma; a pollen tube grows down the style to the ovule; the male nucleus fuses with the female nucleus during fertilisation; the fertilised ovule then develops into a seed.",
      ["Sequence the events.", "Name fertilisation and seed development."],
    ),
  ],
});

const pollinationDispersalGermination = makeConcept({
  slug: "pollination-seed-dispersal-and-germination",
  title: "Pollination, seed dispersal and germination",
  summary:
    "Describe the agents of pollination and seed dispersal, the structures adapted for each and the conditions and process of seed germination.",
  lesson: {
    objectives: [
      "Name the agents of pollination and their adaptations",
      "Describe methods of seed dispersal and their adaptations",
      "State the conditions necessary for germination",
      "Describe the process of germination",
    ],
    explanation: [
      "Pollination agents include wind, insects, water, birds and bats. Wind-pollinated flowers are small, dull-coloured, produce light pollen in large quantities and have feathery stigmas (e.g. maize, grasses). Insect-pollinated flowers are bright, scented, produce nectar and have sticky stigmas (e.g. hibiscus, beans). Water-pollinated plants are aquatic (e.g. vallisneria); bird-pollinated flowers are large and tubular (e.g. bird of paradise).",
      "Seeds are dispersed away from the parent plant to avoid competition. Methods include wind (light seeds with wings/parachutes — dandelion, maize), water (coconut, water lily), animals (hooks that stick to fur — burdock; eaten and dispersed in droppings), and explosive mechanisms (pea pods burst). Dispersal reduces competition and spreads the species.",
      "Germination requires water (to activate enzymes and soften the seed coat), oxygen (for respiration to release energy) and a suitable temperature. Some seeds also need light. The process: water is absorbed, the seed coat ruptures, the radicle (embryonic root) emerges first, followed by the plumule (shoot). The seedling then establishes itself.",
    ],
    keyFacts: [
      {
        title: "Wind pollination",
        statement:
          "Small dull flowers, light pollen, feathery stigma — grasses, maize.",
      },
      {
        title: "Insect pollination",
        statement: "Bright, scented flowers with nectar and sticky stigma.",
      },
      {
        title: "Seed dispersal",
        statement:
          "Wind, water, animals and explosive mechanisms move seeds away from parents.",
      },
      {
        title: "Germination needs",
        statement: "Water, oxygen and suitable temperature (sometimes light).",
      },
      {
        title: "Radicle & plumule",
        statement:
          "Radicle = embryonic root (emerges first); plumule = embryonic shoot.",
      },
    ],
    workedExample: {
      problem: "Why do wind-pollinated flowers produce huge amounts of pollen?",
      steps: [
        "Wind is an unreliable pollinator — most pollen is lost.",
        "Producing many light grains increases the chance some reach a stigma.",
      ],
      answer:
        "Because wind dispersal is inefficient, large quantities of light pollen are produced to ensure some grains reach the stigma of another flower.",
    },
    commonMistakes: [
      "Confusing pollination (pollen transfer) with seed dispersal (seed movement)",
      "Thinking seeds germinate without water — water is essential",
      "Believing all seeds need light — many germinate in darkness",
      "Saying the plumule emerges first — the radicle (root) emerges first",
    ],
    realLifeLink:
      "Coconuts float across oceans to colonise beaches; dandelion seeds ride the wind; hooks on burdock seeds led to the invention of Velcro.",
  },
  principles: [
    {
      kind: "definition",
      title: "Germination",
      statement:
        "The process by which a seed grows into a seedling under favourable conditions.",
    },
    {
      kind: "law",
      title: "Seed dispersal advantage",
      statement:
        "Dispersal reduces competition between parent and offspring and spreads the species.",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-pol-01",
      "foundation",
      "Which agent of pollination is most reliable for plants with bright, scented flowers?",
      mcq(["Wind", "Insects", "Water", "Gravity"], 1),
      "Insects",
      [
        "Bright colours, scent and nectar attract insects.",
        "Insects transfer pollen between flowers.",
      ],
    ),
    q1(
      "kcbio2-b-pol-02",
      "foundation",
      "Wind-pollinated flowers typically produce pollen that is:",
      mcq(
        [
          "Sticky",
          "Light and produced in large quantities",
          "Heavy",
          "Coloured",
        ],
        1,
      ),
      "Light and produced in large quantities",
      [
        "Light pollen is easily carried by wind.",
        "Large quantities compensate for losses.",
      ],
    ),
    q1(
      "kcbio2-b-pol-03",
      "foundation",
      "Coconut seeds are dispersed mainly by:",
      mcq(["Wind", "Animals", "Water", "Explosion"], 2),
      "Water",
      [
        "Coconuts float and are carried by sea currents.",
        "They germinate on beaches.",
      ],
    ),
    q1(
      "kcbio2-b-pol-04",
      "foundation",
      "The three essential conditions for seed germination are:",
      mcq(
        [
          "Light, soil and fertiliser",
          "Water, oxygen and suitable temperature",
          "Sunlight, water and insects",
          "Soil, water and light",
        ],
        1,
      ),
      "Water, oxygen and suitable temperature",
      [
        "Water activates enzymes; oxygen for respiration; warmth for reactions.",
        "Light is needed by only some seeds.",
      ],
    ),
    q1(
      "kcbio2-b-pol-05",
      "foundation",
      "The embryonic root that emerges first during germination is the:",
      mcq(["Plumule", "Cotyledon", "Radicle", "Hypocotyl"], 2),
      "Radicle",
      [
        "The radicle grows downward as the root.",
        "The plumule (shoot) emerges later.",
      ],
    ),
    q1(
      "kcbio2-b-pol-06",
      "standard",
      "Seeds with hooks or spines (like burdock) are dispersed by:",
      mcq(["Wind", "Animals", "Water", "Insects only"], 1),
      "Animals",
      [
        "Hooks cling to animal fur or clothing.",
        "The seed is carried to a new location.",
      ],
    ),
    q1(
      "kcbio2-b-pol-07",
      "standard",
      "Dandelion seeds are dispersed by wind because they have:",
      mcq(
        [
          "Heavy seeds",
          "A parachute-like structure of fine hairs",
          "Hooks",
          "Oil-filled seeds",
        ],
        1,
      ),
      "A parachute-like structure of fine hairs",
      [
        "The feathery pappus acts like a parachute.",
        "It keeps the seed airborne.",
      ],
    ),
    q1(
      "kcbio2-b-pol-08",
      "standard",
      "What is the function of the seed coat during germination?",
      mcq(
        [
          "It produces food",
          "It protects the seed and ruptures to allow the embryo to emerge",
          "It attracts pollinators",
          "It stores water only",
        ],
        1,
      ),
      "It protects the seed and ruptures to allow the embryo to emerge",
      [
        "The coat protects the dormant embryo.",
        "It splits open when water is absorbed.",
      ],
    ),
    q1(
      "kcbio2-b-pol-09",
      "standard",
      "Water is necessary for germination because it:",
      mcq(
        [
          "Provides food",
          "Activates enzymes and softens the seed coat",
          "Attracts insects",
          "Produces oxygen",
        ],
        1,
      ),
      "Activates enzymes and softens the seed coat",
      [
        "Water triggers metabolic activity.",
        "It also swells and splits the coat.",
      ],
    ),
    q1(
      "kcbio2-b-pol-10",
      "standard",
      "Pea pods that burst open and scatter seeds demonstrate dispersal by:",
      mcq(["Wind", "Water", "Explosive mechanism", "Animals"], 2),
      "Explosive mechanism",
      [
        "The drying pod splits suddenly scattering seeds.",
        "This is self-dispersal.",
      ],
    ),
    q1(
      "kcbio2-b-pol-11",
      "standard",
      "Why is seed dispersal important for plants?",
      mcq(
        [
          "It makes seeds heavier",
          "It reduces competition with the parent and spreads the species to new areas",
          "It kills insects",
          "It increases seed size",
        ],
        1,
      ),
      "It reduces competition with the parent and spreads the species to new areas",
      [
        "Seeds falling near the parent compete for light, water, space.",
        "Dispersal colonises new habitats.",
      ],
    ),
    q1(
      "kcbio2-b-pol-12",
      "advanced",
      "Compare wind and insect pollination, giving two differences in flower structure.",
      text([
        "wind-pollinated flowers are small, dull, produce light pollen in large amounts; insect-pollinated are bright, scented, produce nectar and sticky stigma",
        "wind: small dull light pollen; insect: bright scented nectar sticky stigma",
        "wind flowers produce lots of light pollen; insect flowers attract with colour scent nectar",
      ]),
      "Wind-pollinated flowers are typically small, dull-coloured and produce large quantities of light pollen with feathery stigmas; insect-pollinated flowers are bright, scented and produce nectar to attract insects, with sticky stigmas to trap pollen.",
      ["Compare appearance.", "Compare pollen type and quantity."],
    ),
    q1(
      "kcbio2-b-pol-13",
      "advanced",
      "Explain why germination does not occur if a seed is kept completely dry or completely without air.",
      text([
        "water is needed to activate enzymes and soften the coat; oxygen is needed for respiration to release energy — without either, germination cannot start",
        "dry = no enzyme activation; no air = no respiration; both stop germination",
        "germination needs water and oxygen; lacking either prevents it",
      ]),
      "Germination requires water to activate enzymes and soften the seed coat, and oxygen for respiration to release energy; a completely dry seed cannot activate metabolism and a seed without air cannot respire, so neither condition allows germination.",
      ["State each requirement.", "Explain its absence."],
    ),
    q1(
      "kcbio2-b-pol-14",
      "advanced",
      "Maize cobs produce silk-like threads and release light pollen. Explain how this relates to its pollination method.",
      mcq(
        [
          "It is insect-pollinated — silk attracts bees",
          "It is wind-pollinated — light pollen carried by wind to silks",
          "It is water-pollinated",
          "It self-pollinates only",
        ],
        1,
      ),
      "It is wind-pollinated — light pollen carried by wind to silks",
      [
        "Maize has no showy petals — adapted for wind.",
        "The silks are feathery stigmas catching wind-borne pollen.",
      ],
    ),
    bq({
      key: "kcbio2-b-pol-15",
      difficulty: "standard",
      prompt:
        "Name three methods of seed dispersal and give an example of each.",
      answer: text([
        "wind (dandelion), water (coconut), animals (burdock hooks); also explosive (pea pod)",
        "wind, water, animals with examples",
        "wind-dandelion, water-coconut, animal-burdock",
      ]),
      finalAnswer:
        "Wind — dandelion seeds with parachute hairs; water — coconut floating in sea; animals — burdock seeds with hooks clinging to fur; (also explosive — pea pods).",
      steps: [
        [
          "Name each dispersal method.",
          "Wind, water, animals, explosive.",
          "M1",
        ],
        ["Give an example of each.", "Dandelion, coconut, burdock, pea.", "A1"],
      ],
      notes: ["Award one mark per method with example, maximum three."],
    }),
    q1(
      "kcbio2-b-pol-16",
      "foundation",
      "The plumule in a germinating seed develops into the:",
      mcq(["Root", "Shoot", "Seed coat", "Fruit"], 1),
      "Shoot",
      [
        "The plumule becomes the shoot system.",
        "The radicle becomes the root.",
      ],
    ),
    q1(
      "kcbio2-b-pol-17",
      "standard",
      "Some seeds do not germinate immediately even when conditions are favourable. This period is called:",
      mcq(["Pollination", "Dormancy", "Fertilisation", "Photosynthesis"], 1),
      "Dormancy",
      [
        "Dormancy is a resting period.",
        "Some seeds wait for specific cues like fire or seasons.",
      ],
    ),
    bq({
      key: "kcbio2-b-pol-18",
      difficulty: "advanced",
      prompt:
        "Design an experiment to test whether light is necessary for germination.",
      answer: text([
        "place identical seeds in two trays — one in light, one in darkness — with same water and temperature; compare germination rates",
        "two groups of seeds, one exposed to light one kept dark, same other conditions; count germination",
        "control experiment varying only light exposure and measuring germination",
      ]),
      finalAnswer:
        "Place two identical sets of seeds in trays with the same water and temperature, expose one to light and keep the other in darkness, and compare the percentage that germinate — this tests whether light is necessary while controlling other variables.",
      steps: [
        ["Identify the variable."],
        ["Describe controlled conditions."],
        ["State what is measured."],
      ],
    }),
  ],
});

const asexualAndSexualReproduction = makeConcept({
  slug: "asexual-and-sexual-reproduction",
  title: "Asexual and sexual reproduction",
  summary:
    "Describe asexual reproduction methods — binary fission, budding, spore formation and vegetative propagation — and contrast them with sexual reproduction involving gametes and fertilisation.",
  lesson: {
    objectives: [
      "Define asexual and sexual reproduction",
      "Describe methods of asexual reproduction with examples",
      "Describe sexual reproduction in plants and animals",
      "Compare advantages and disadvantages of each",
    ],
    explanation: [
      "Asexual reproduction involves only one parent and produces genetically identical offspring (clones). Methods include binary fission (bacteria, amoeba — cell splits in two), budding (yeast, hydra — outgrowth develops into new individual), spore formation (moulds, ferns — spores disperse and grow) and vegetative propagation (potato tubers, strawberry runners, bryophyllum leaves).",
      "Sexual reproduction involves two parents contributing gametes (sperm and egg) that fuse in fertilisation to form a zygote, producing genetically varied offspring. In flowering plants it occurs through pollination and fertilisation as described earlier; in animals it involves internal or external fertilisation.",
      "Asexual reproduction is fast and does not need a mate, but produces no variation so offspring may all be vulnerable to the same diseases or environmental changes. Sexual reproduction is slower and needs two parents, but produces variation that helps species adapt and survive changing conditions.",
    ],
    keyFacts: [
      {
        title: "Asexual reproduction",
        statement: "One parent, no gametes; offspring are clones.",
      },
      {
        title: "Binary fission",
        statement: "Cell divides into two identical cells — bacteria, amoeba.",
      },
      {
        title: "Budding",
        statement: "A small outgrowth (bud) forms and detaches — yeast, hydra.",
      },
      {
        title: "Vegetative propagation",
        statement:
          "New plants from vegetative parts — potato tubers, runners, bulbs.",
      },
      {
        title: "Sexual reproduction",
        statement: "Two parents, gametes fuse; offspring show variation.",
      },
    ],
    workedExample: {
      problem:
        "A gardener plants a potato tuber and a new plant grows. What type of reproduction is this?",
      steps: [
        "Only one parent (the tuber) is involved.",
        "No gametes or fertilisation occur — it is vegetative propagation, a form of asexual reproduction.",
      ],
      answer: "Asexual reproduction by vegetative propagation.",
    },
    commonMistakes: [
      "Thinking asexual reproduction involves two parents — it needs only one",
      "Confusing budding with binary fission — budding produces a bud that detaches; fission splits one cell into two",
      "Saying asexual offspring are all different — they are clones",
      "Believing sexual reproduction always requires water — many animals fertilise internally",
    ],
    realLifeLink:
      "Bananas and pineapples are propagated asexually so commercial crops are uniform; many weeds spread asexually, which is why they are hard to eradicate.",
  },
  principles: [
    {
      kind: "definition",
      title: "Asexual reproduction",
      statement:
        "Reproduction involving one parent producing genetically identical offspring.",
    },
    {
      kind: "definition",
      title: "Sexual reproduction",
      statement:
        "Reproduction involving two parents and fusion of gametes producing varied offspring.",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-rep-01",
      "foundation",
      "Asexual reproduction involves:",
      mcq(
        [
          "Two parents",
          "One parent and no gamete fusion",
          "Only plants",
          "Only animals",
        ],
        1,
      ),
      "One parent and no gamete fusion",
      [
        "Asexual needs only one parent.",
        "Offspring are genetically identical.",
      ],
    ),
    q1(
      "kcbio2-b-rep-02",
      "foundation",
      "Binary fission is a form of asexual reproduction seen in:",
      mcq(
        ["Humans", "Bacteria and amoeba", "Birds", "Flowering plants only"],
        1,
      ),
      "Bacteria and amoeba",
      [
        "The parent cell divides into two identical cells.",
        "It is common in unicellular organisms.",
      ],
    ),
    q1(
      "kcbio2-b-rep-03",
      "foundation",
      "Budding is a method of asexual reproduction used by:",
      mcq(["Bacteria", "Yeast and hydra", "Humans", "Pine trees"], 1),
      "Yeast and hydra",
      [
        "A bud grows out and detaches as a new individual.",
        "It is common in simple organisms.",
      ],
    ),
    q1(
      "kcbio2-b-rep-04",
      "foundation",
      "Growing a new plant from a potato tuber is called:",
      mcq(
        [
          "Sexual reproduction",
          "Vegetative propagation",
          "Pollination",
          "Fertilisation",
        ],
        1,
      ),
      "Vegetative propagation",
      ["A tuber is a vegetative part.", "It produces a clone of the parent."],
    ),
    q1(
      "kcbio2-b-rep-05",
      "foundation",
      "Sexual reproduction produces offspring that are:",
      mcq(
        [
          "Identical clones",
          "Genetically varied",
          "Always sterile",
          "Always single-celled",
        ],
        1,
      ),
      "Genetically varied",
      [
        "Fusion of gametes mixes genes.",
        "Variation arises from meiosis and fertilisation.",
      ],
    ),
    q1(
      "kcbio2-b-rep-06",
      "standard",
      "Which of the following is an advantage of asexual reproduction?",
      mcq(
        [
          "It produces variation",
          "It is fast and does not need a mate",
          "It requires two parents",
          "It always produces stronger offspring",
        ],
        1,
      ),
      "It is fast and does not need a mate",
      ["Asexual is rapid and reliable.", "The downside is lack of variation."],
    ),
    q1(
      "kcbio2-b-rep-07",
      "standard",
      "The main disadvantage of asexual reproduction is that:",
      mcq(
        [
          "It is too slow",
          "All offspring are identical and may all be vulnerable to the same threat",
          "It needs two parents",
          "It cannot produce offspring",
        ],
        1,
      ),
      "All offspring are identical and may all be vulnerable to the same threat",
      [
        "No variation means no adaptation.",
        "A disease affecting one affects all.",
      ],
    ),
    q1(
      "kcbio2-b-rep-08",
      "standard",
      "Spore formation is used for reproduction by:",
      mcq(["Mammals", "Moulds, ferns and some bacteria", "Humans", "Fish"], 1),
      "Moulds, ferns and some bacteria",
      [
        "Spores are tiny and dispersed widely.",
        "They grow into new organisms under favourable conditions.",
      ],
    ),
    q1(
      "kcbio2-b-rep-09",
      "standard",
      "Vegetative propagation in plants occurs through structures such as:",
      mcq(
        [
          "Flowers and seeds",
          "Tubers, runners, bulbs and leaves",
          "Pollen and stigma",
          "Roots only",
        ],
        1,
      ),
      "Tubers, runners, bulbs and leaves",
      [
        "These are vegetative (non-reproductive) parts.",
        "They produce clones.",
      ],
    ),
    q1(
      "kcbio2-b-rep-10",
      "standard",
      "In sexual reproduction, the fusion of male and female gametes is called:",
      mcq(["Pollination", "Fertilisation", "Germination", "Budding"], 1),
      "Fertilisation",
      [
        "Fertilisation forms the zygote.",
        "It combines genetic material from two parents.",
      ],
    ),
    q1(
      "kcbio2-b-rep-11",
      "standard",
      "Which organism reproduces by budding?",
      mcq(["Amoeba", "Yeast", "Earthworm", "Maize"], 1),
      "Yeast",
      ["Yeast produces small buds that break off.", "Hydra also buds."],
    ),
    q1(
      "kcbio2-b-rep-12",
      "advanced",
      "Compare asexual and sexual reproduction in terms of number of parents and genetic variation.",
      text([
        "asexual: one parent, no variation (clones); sexual: two parents, gametes fuse producing variation",
        "asexual = one parent, clones; sexual = two parents, varied offspring",
        "one parent identical vs two parents varied",
      ]),
      "Asexual reproduction involves one parent and produces genetically identical offspring (clones); sexual reproduction involves two parents whose gametes fuse, producing genetically varied offspring.",
      ["State number of parents for each.", "State variation outcome."],
    ),
    q1(
      "kcbio2-b-rep-13",
      "advanced",
      "Explain why sexual reproduction is advantageous for the survival of a species in a changing environment.",
      text([
        "sexual reproduction produces genetic variation so some offspring may have traits suited to new conditions, helping the species adapt",
        "variation from sexual reproduction allows natural selection to favour adapted individuals",
        "genetic diversity increases the chance some offspring survive environmental change",
      ]),
      "Sexual reproduction produces offspring with genetic variation; in a changing environment, some individuals will possess advantageous traits, increasing the chance that the species as a whole survives — unlike asexual clones which are all equally vulnerable.",
      ["Link variation to adaptation.", "Mention natural selection."],
    ),
    q1(
      "kcbio2-b-rep-14",
      "advanced",
      "A farmer wants to grow many identical plants quickly for sale. Which method of reproduction should be used and why?",
      mcq(
        [
          "Sexual reproduction — more variation",
          "Asexual/vegetative propagation — fast, uniform clones",
          "Spore formation only",
          "Cross-pollination",
        ],
        1,
      ),
      "Asexual/vegetative propagation — fast, uniform clones",
      [
        "Vegetative propagation produces identical plants rapidly.",
        "It guarantees uniformity for commercial crops.",
      ],
    ),
    bq({
      key: "kcbio2-b-rep-15",
      difficulty: "standard",
      prompt:
        "Name four methods of asexual reproduction and give an example of each.",
      answer: text([
        "binary fission (bacteria), budding (yeast/hydra), spore formation (moulds/ferns), vegetative propagation (potato)",
        "fission, budding, spores, vegetative with examples",
        "binary fission-amoeba, budding-hydra, spores-fungi, vegetative-potato",
      ]),
      finalAnswer:
        "Binary fission — bacteria/amoeba; budding — yeast/hydra; spore formation — moulds/ferns; vegetative propagation — potato tubers/strawberry runners.",
      steps: [
        ["Name each method.", "Fission, budding, spores, vegetative.", "M1"],
        ["Give an example of each.", "Bacteria, yeast, mould, potato.", "A1"],
      ],
      notes: ["Award one mark per method with example, maximum four."],
    }),
    q1(
      "kcbio2-b-rep-16",
      "foundation",
      "Offspring produced by asexual reproduction are called:",
      mcq(["Variants", "Clones", "Hybrids", "Mutants"], 1),
      "Clones",
      [
        "Clones are genetically identical to the parent.",
        "No variation occurs.",
      ],
    ),
    q1(
      "kcbio2-b-rep-17",
      "standard",
      "In humans, sexual reproduction involves the fusion of:",
      mcq(
        [
          "Two eggs",
          "A sperm and an egg (ovum)",
          "Two sperm",
          "A bud and a parent",
        ],
        1,
      ),
      "A sperm and an egg (ovum)",
      ["Fertilisation is sperm + ovum.", "The zygote develops into an embryo."],
    ),
  ],
});

const growthAndDevelopment = makeConcept({
  slug: "growth-and-development",
  title: "Growth and development",
  summary:
    "Define growth and development, describe the measurement of growth, explain metamorphosis in animals and outline the stages of human development.",
  lesson: {
    objectives: [
      "Define growth and distinguish it from development",
      "Describe how growth is measured",
      "Explain complete and incomplete metamorphosis",
      "Outline the stages of human growth and development",
    ],
    explanation: [
      "Growth is a permanent increase in size, mass and number of cells; development is the series of changes an organism undergoes from fertilisation to maturity, including differentiation and maturation. Growth can be measured by height, mass, length, circumference or number of cells — it is usually shown as a growth curve that rises steeply after birth, slows in childhood, rises again at puberty (adolescence) and levels off in adulthood.",
      "Many insects undergo metamorphosis — a dramatic change in form. Complete metamorphosis has four stages: egg → larva → pupa → adult (e.g. butterflies, mosquitoes, houseflies). The larva looks completely different from the adult. Incomplete metamorphosis has three stages: egg → nymph → adult (e.g. grasshoppers, cockroaches); the nymph resembles a small adult.",
      "In humans, development begins at fertilisation when the zygote divides to form an embryo, which implants in the uterus and develops into a fetus. After birth, growth is rapid in infancy, steady in childhood, accelerated in adolescence (puberty) and slows in adulthood. Puberty involves development of secondary sexual characteristics and reproductive maturity.",
    ],
    keyFacts: [
      {
        title: "Growth",
        statement: "Permanent increase in size, mass and number of cells.",
      },
      {
        title: "Development",
        statement: "Series of changes from fertilisation to maturity.",
      },
      {
        title: "Complete metamorphosis",
        statement: "Egg → larva → pupa → adult (butterfly, mosquito).",
      },
      {
        title: "Incomplete metamorphosis",
        statement: "Egg → nymph → adult (grasshopper, cockroach).",
      },
      {
        title: "Puberty",
        statement: "Adolescent stage of rapid growth and sexual maturation.",
      },
    ],
    workedExample: {
      problem:
        "A grasshopper hatches as a small wingless nymph that gradually develops wings and adult features. What type of development is this?",
      steps: [
        "The nymph resembles a small adult.",
        "There is no pupal stage — this is incomplete metamorphosis.",
      ],
      answer: "Incomplete metamorphosis (egg → nymph → adult).",
    },
    commonMistakes: [
      "Confusing growth (increase in size) with development (series of changes)",
      "Thinking all insects have a pupa — only complete metamorphosis does",
      "Saying growth stops at birth — it continues through life in stages",
      "Believing the larva and adult look the same in complete metamorphosis — they differ greatly",
    ],
    realLifeLink:
      "Understanding metamorphosis helps farmers control pests — targeting larvae at vulnerable stages; human growth charts track child development in clinics.",
  },
  principles: [
    {
      kind: "definition",
      title: "Growth",
      statement: "A permanent increase in size, mass and number of cells.",
    },
    {
      kind: "definition",
      title: "Metamorphosis",
      statement: "A marked change in form during an organism's development.",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-gro-01",
      "foundation",
      "Growth is best defined as:",
      mcq(
        [
          "A series of changes",
          "A permanent increase in size, mass and number of cells",
          "Movement",
          "Reproduction",
        ],
        1,
      ),
      "A permanent increase in size, mass and number of cells",
      [
        "Growth is irreversible increase in size.",
        "It involves cell division.",
      ],
    ),
    q1(
      "kcbio2-b-gro-02",
      "foundation",
      "Development differs from growth because development is:",
      mcq(
        [
          "Just getting bigger",
          "The series of changes an organism undergoes from fertilisation to maturity",
          "Only cell division",
          "Only weight gain",
        ],
        1,
      ),
      "The series of changes an organism undergoes from fertilisation to maturity",
      [
        "Development includes growth plus differentiation and maturation.",
        "Growth is just one aspect.",
      ],
    ),
    q1(
      "kcbio2-b-gro-03",
      "foundation",
      "Complete metamorphosis in insects has which stages?",
      mcq(
        [
          "Egg, nymph, adult",
          "Egg, larva, pupa, adult",
          "Egg, adult",
          "Larva, pupa, adult only",
        ],
        1,
      ),
      "Egg, larva, pupa, adult",
      [
        "Complete metamorphosis has four stages.",
        "The larva differs greatly from the adult.",
      ],
    ),
    q1(
      "kcbio2-b-gro-04",
      "foundation",
      "Incomplete metamorphosis has which stages?",
      mcq(
        [
          "Egg, larva, pupa, adult",
          "Egg, nymph, adult",
          "Egg, adult only",
          "Pupa, adult",
        ],
        1,
      ),
      "Egg, nymph, adult",
      [
        "Incomplete metamorphosis has three stages.",
        "The nymph resembles a small adult.",
      ],
    ),
    q1(
      "kcbio2-b-gro-05",
      "foundation",
      "A butterfly undergoes complete metamorphosis. Its stages are:",
      mcq(
        [
          "Egg, nymph, adult",
          "Egg, larva (caterpillar), pupa (chrysalis), adult",
          "Egg, adult",
          "Larva, adult",
        ],
        1,
      ),
      "Egg, larva (caterpillar), pupa (chrysalis), adult",
      ["The caterpillar is the larva.", "The chrysalis is the pupa."],
    ),
    q1(
      "kcbio2-b-gro-06",
      "standard",
      "Growth in humans is usually measured by:",
      mcq(
        [
          "Only weight",
          "Height, mass and other body measurements over time",
          "Only age",
          "Only food intake",
        ],
        1,
      ),
      "Height, mass and other body measurements over time",
      [
        "Growth curves plot measurements against age.",
        "Multiple parameters are used.",
      ],
    ),
    q1(
      "kcbio2-b-gro-07",
      "standard",
      "During puberty, humans experience:",
      mcq(
        [
          "No changes",
          "Rapid growth and development of secondary sexual characteristics",
          "Only weight loss",
          "Reproduction stops",
        ],
        1,
      ),
      "Rapid growth and development of secondary sexual characteristics",
      ["Puberty is adolescence.", "It leads to reproductive maturity."],
    ),
    q1(
      "kcbio2-b-gro-08",
      "standard",
      "A grasshopper's young stage that hatches from the egg and resembles a small adult is called a:",
      mcq(["Larva", "Pupa", "Nymph", "Chrysalis"], 2),
      "Nymph",
      [
        "Nymphs undergo incomplete metamorphosis.",
        "They gradually develop wings and adult features.",
      ],
    ),
    q1(
      "kcbio2-b-gro-09",
      "standard",
      "The stage in complete metamorphosis where the organism is enclosed in a protective case and undergoes dramatic change is the:",
      mcq(["Larva", "Pupa", "Nymph", "Egg"], 1),
      "Pupa",
      [
        "The pupa is the resting/transforming stage.",
        "Butterfly chrysalis is a pupa.",
      ],
    ),
    q1(
      "kcbio2-b-gro-10",
      "standard",
      "Which of the following undergoes incomplete metamorphosis?",
      mcq(["Butterfly", "Mosquito", "Grasshopper", "Housefly"], 2),
      "Grasshopper",
      [
        "Grasshoppers have egg-nymph-adult stages.",
        "Butterflies, mosquitoes, houseflies have complete metamorphosis.",
      ],
    ),
    q1(
      "kcbio2-b-gro-11",
      "standard",
      "After fertilisation in humans, the zygote develops into an:",
      mcq(["Adult", "Embryo", "Spore", "Gamete"], 1),
      "Embryo",
      ["The zygote divides to form an embryo.", "It implants in the uterus."],
    ),
    q1(
      "kcbio2-b-gro-12",
      "advanced",
      "Compare complete and incomplete metamorphosis.",
      text([
        "complete has four stages (egg-larva-pupa-adult) with a resting pupa; incomplete has three stages (egg-nymph-adult) with no pupa and nymph resembles adult",
        "complete: egg-larva-pupa-adult; incomplete: egg-nymph-adult, no pupal stage",
        "four stages with pupa vs three stages without pupa",
      ]),
      "Complete metamorphosis has four stages — egg, larva, pupa, adult — where the larva differs greatly from the adult and a pupa stage allows dramatic transformation; incomplete metamorphosis has three stages — egg, nymph, adult — where the nymph resembles a small adult and there is no pupa.",
      [
        "List stages for each.",
        "Compare number of stages and presence of pupa.",
      ],
    ),
    q1(
      "kcbio2-b-gro-13",
      "advanced",
      "Explain why growth curves in humans show a rapid rise during infancy and again during adolescence.",
      text([
        "rapid cell division and development occur in infancy and again at puberty due to hormonal changes",
        "growth is fastest in infancy and adolescence when development is most rapid",
        "two growth spurts — one in infancy, one in puberty",
      ]),
      "Growth is rapid during infancy because the body is developing rapidly after birth; it slows during childhood, then accelerates again during adolescence (puberty) when sex hormones trigger a growth spurt, before levelling off in adulthood.",
      ["Identify the two spurts.", "Link to developmental stages."],
    ),
    q1(
      "kcbio2-b-gro-14",
      "advanced",
      "A student claims 'growth and development are the same thing'. Correct this statement.",
      text([
        "growth is just increase in size/mass/cell number; development is the broader series of changes including differentiation and maturation",
        "growth = size increase; development = all changes from fertilisation to maturity",
        "development includes growth plus functional and structural maturation",
      ]),
      "The statement is incorrect because growth is only the permanent increase in size, mass and number of cells, while development is the broader series of changes an organism undergoes from fertilisation to maturity, including growth, differentiation of cells and functional maturation.",
      ["Define each term.", "Show development is broader."],
    ),
    bq({
      key: "kcbio2-b-gro-15",
      difficulty: "standard",
      prompt:
        "Name the stages of complete metamorphosis and give one example of an insect that undergoes it.",
      answer: text([
        "egg, larva, pupa, adult — e.g. butterfly, mosquito, housefly",
        "egg-larva-pupa-adult; butterfly",
        "four stages; example butterfly/mosquito",
      ]),
      finalAnswer:
        "Complete metamorphosis has four stages: egg → larva → pupa → adult. Examples include the butterfly, mosquito and housefly.",
      steps: [
        ["List the four stages.", "Egg, larva, pupa, adult.", "M1"],
        ["Give an example.", "Butterfly, mosquito or housefly.", "A1"],
      ],
    }),
    q1(
      "kcbio2-b-gro-16",
      "foundation",
      "The pupal stage in complete metamorphosis is when the organism:",
      mcq(
        [
          "Feeds actively",
          "Is enclosed in a case and undergoes transformation",
          "Lays eggs",
          "Flies",
        ],
        1,
      ),
      "Is enclosed in a case and undergoes transformation",
      ["The pupa is a resting stage.", "Major restructuring occurs inside."],
    ),
    q1(
      "kcbio2-b-gro-17",
      "standard",
      "Which of the following is measured to assess growth in children?",
      mcq(
        [
          "Only blood pressure",
          "Height and mass plotted on growth charts",
          "Only hair colour",
          "Only temperature",
        ],
        1,
      ),
      "Height and mass plotted on growth charts",
      [
        "Growth charts track height and weight vs age.",
        "They show if a child is growing normally.",
      ],
    ),
  ],
});

const communicableDiseases = makeConcept({
  slug: "communicable-diseases-and-immunity",
  title: "Communicable diseases and immunity",
  summary:
    "Describe pathogens and how diseases are transmitted, name common communicable diseases, their symptoms and prevention, and introduce the body's immune response including antibodies and vaccination.",
  lesson: {
    objectives: [
      "Define communicable diseases and identify pathogens",
      "Describe routes of disease transmission",
      "Name common communicable diseases and their prevention",
      "Describe the immune response and vaccination",
    ],
    explanation: [
      "Communicable (infectious) diseases are caused by pathogens — disease-causing microorganisms including bacteria, viruses, protozoa and fungi. They spread from person to person through air (droplets — flu, tuberculosis), contaminated food and water (typhoid, cholera), vectors such as mosquitoes (malaria), direct contact (STIs) and contaminated objects (fomites).",
      "Common diseases include malaria (Plasmodium protozoan via mosquito — fever, chills), typhoid (Salmonella bacteria — fever, stomach upset), cholera (Vibrio bacteria — severe diarrhoea), tuberculosis (bacteria — persistent cough), HIV/AIDS (virus), measles (virus — rash). Prevention includes vaccination, good hygiene, boiling water, using treated mosquito nets, safe food handling and avoiding contact with infected persons.",
      "The immune system defends the body: white blood cells engulf pathogens (phagocytosis) and produce antibodies — proteins that specifically bind to antigens on pathogens. Immunity can be natural (from infection) or artificial (from vaccination). Vaccines contain weakened or dead pathogens or their antigens; they stimulate antibody production without causing disease, giving active immunity that lasts years.",
    ],
    keyFacts: [
      {
        title: "Pathogen",
        statement:
          "Disease-causing microorganism — bacteria, virus, protozoan, fungus.",
      },
      {
        title: "Malaria",
        statement: "Protozoan (Plasmodium) spread by Anopheles mosquito.",
      },
      {
        title: "Typhoid",
        statement: "Bacterial disease spread by contaminated food and water.",
      },
      {
        title: "Antibody",
        statement:
          "Protein produced by white blood cells that binds to specific antigens.",
      },
      {
        title: "Vaccination",
        statement:
          "Artificial induction of immunity using weakened/dead pathogens.",
      },
    ],
    workedExample: {
      problem: "How does a vaccine protect against disease?",
      steps: [
        "The vaccine contains weakened/dead pathogens or antigens.",
        "The body produces antibodies against them without getting sick, giving future protection.",
      ],
      answer:
        "Vaccination stimulates antibody production against the pathogen's antigens, giving active immunity that protects against future infection.",
    },
    commonMistakes: [
      "Thinking all communicable diseases are viral — many are bacterial or protozoan",
      "Confusing immunity (protection) with vaccination (the method of inducing it)",
      "Believing antibiotics cure viral diseases — they only work on bacteria",
      "Saying malaria is spread by contaminated water — it is spread by mosquitoes",
    ],
    realLifeLink:
      "Kenya's Expanded Programme on Immunization vaccinates children against measles, polio and TB; malaria nets protect against the Anopheles mosquito.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pathogen",
      statement: "A disease-causing microorganism.",
    },
    {
      kind: "definition",
      title: "Antibody",
      statement:
        "A protein produced by white blood cells that specifically binds to an antigen.",
    },
    {
      kind: "law",
      title: "Active immunity",
      statement:
        "Immunity produced by the body's own antibody response after infection or vaccination.",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-dis-01",
      "foundation",
      "Pathogens that cause communicable diseases include:",
      mcq(
        [
          "Only bacteria",
          "Bacteria, viruses, protozoa and fungi",
          "Only viruses",
          "Only plants",
        ],
        1,
      ),
      "Bacteria, viruses, protozoa and fungi",
      [
        "All four types of microorganisms can cause disease.",
        "Pathogens spread from person to person.",
      ],
    ),
    q1(
      "kcbio2-b-dis-02",
      "foundation",
      "Malaria is caused by a:",
      mcq(["Virus", "Bacterium", "Protozoan (Plasmodium)", "Fungus"], 2),
      "Protozoan (Plasmodium)",
      [
        "Plasmodium is a protozoan parasite.",
        "It is transmitted by Anopheles mosquitoes.",
      ],
    ),
    q1(
      "kcbio2-b-dis-03",
      "foundation",
      "Malaria is transmitted to humans by:",
      mcq(
        [
          "Contaminated water",
          "Anopheles mosquito bite",
          "Air droplets",
          "Direct contact",
        ],
        1,
      ),
      "Anopheles mosquito bite",
      [
        "The mosquito carries Plasmodium.",
        "Sleeping under treated nets prevents bites.",
      ],
    ),
    q1(
      "kcbio2-b-dis-04",
      "foundation",
      "Typhoid fever is caused by which type of pathogen?",
      mcq(["Virus", "Bacterium", "Protozoan", "Fungus"], 1),
      "Bacterium",
      [
        "Typhoid is caused by Salmonella bacteria.",
        "It spreads through contaminated food and water.",
      ],
    ),
    q1(
      "kcbio2-b-dis-05",
      "foundation",
      "Antibodies are produced by:",
      mcq(["Red blood cells", "White blood cells", "Platelets", "Plasma"], 1),
      "White blood cells",
      [
        "Lymphocytes produce antibodies.",
        "Antibodies defend against pathogens.",
      ],
    ),
    q1(
      "kcbio2-b-dis-06",
      "standard",
      "Cholera is characterised by severe:",
      mcq(
        ["Fever and rash", "Diarrhoea and dehydration", "Cough", "Joint pain"],
        1,
      ),
      "Diarrhoea and dehydration",
      [
        "Cholera is caused by Vibrio bacteria in contaminated water.",
        "It causes profuse watery diarrhoea.",
      ],
    ),
    q1(
      "kcbio2-b-dis-07",
      "standard",
      "Tuberculosis (TB) mainly affects the:",
      mcq(["Liver", "Lungs", "Kidneys", "Skin"], 1),
      "Lungs",
      [
        "TB is a bacterial infection of the lungs.",
        "It causes persistent cough and weight loss.",
      ],
    ),
    q1(
      "kcbio2-b-dis-08",
      "standard",
      "Vaccination works by:",
      mcq(
        [
          "Killing all bacteria",
          "Stimulating the body to produce antibodies without causing the disease",
          "Replacing white blood cells",
          "Stopping all infections",
        ],
        1,
      ),
      "Stimulating the body to produce antibodies without causing the disease",
      [
        "Vaccines contain weakened/dead pathogens or antigens.",
        "They trigger antibody production.",
      ],
    ),
    q1(
      "kcbio2-b-dis-09",
      "standard",
      "Which is the best way to prevent malaria?",
      mcq(
        [
          "Boiling drinking water",
          "Sleeping under insecticide-treated mosquito nets",
          "Vaccination only",
          "Washing hands",
        ],
        1,
      ),
      "Sleeping under insecticide-treated mosquito nets",
      [
        "Nets prevent Anopheles mosquito bites.",
        "They are the main preventive measure in endemic areas.",
      ],
    ),
    q1(
      "kcbio2-b-dis-10",
      "standard",
      "Antigens are:",
      mcq(
        [
          "White blood cells",
          "Substances on pathogens that trigger antibody production",
          "Red blood cells",
          "Vitamins",
        ],
        1,
      ),
      "Substances on pathogens that trigger antibody production",
      [
        "Antigens are foreign molecules recognised by the immune system.",
        "Antibodies bind specifically to them.",
      ],
    ),
    q1(
      "kcbio2-b-dis-11",
      "standard",
      "Good personal hygiene helps prevent communicable diseases by:",
      mcq(
        [
          "Killing all pathogens instantly",
          "Removing pathogens from hands and body surfaces",
          "Producing antibodies",
          "Increasing white blood cells",
        ],
        1,
      ),
      "Removing pathogens from hands and body surfaces",
      [
        "Washing hands removes germs before they enter the body.",
        "It breaks the chain of transmission.",
      ],
    ),
    q1(
      "kcbio2-b-dis-12",
      "advanced",
      "Explain how antibodies provide immunity against a specific disease.",
      text([
        "antibodies bind specifically to antigens on a pathogen, marking it for destruction by white blood cells; on re-exposure antibodies are produced faster giving protection",
        "antibodies recognise and neutralise specific antigens preventing infection",
        "specific antibodies bind pathogens and trigger their destruction; memory gives faster response later",
      ]),
      "When a pathogen enters the body, white blood cells produce antibodies that bind specifically to the antigens on that pathogen's surface, marking it for destruction by phagocytes. On subsequent exposure to the same pathogen, antibodies are produced faster and in greater quantity, providing immunity.",
      [
        "Describe antibody-antigen binding.",
        "Mention faster secondary response.",
      ],
    ),
    q1(
      "kcbio2-b-dis-13",
      "advanced",
      "A child is vaccinated against measles. Explain the difference between the immunity this provides and natural immunity from having had measles.",
      text([
        "both produce antibodies and active immunity; vaccination uses weakened/dead pathogen without illness while natural immunity follows actual infection",
        "vaccination gives artificial active immunity; infection gives natural active immunity — both produce antibodies",
        "same result — antibody production — but vaccination avoids the disease itself",
      ]),
      "Both vaccination and natural infection stimulate the production of antibodies and confer active immunity; the difference is that vaccination uses a weakened or killed pathogen (or its antigens) to trigger this response without causing the disease, while natural immunity follows an actual infection.",
      ["Define active immunity.", "Compare artificial vs natural acquisition."],
    ),
    q1(
      "kcbio2-b-dis-14",
      "advanced",
      "Antibiotics are effective against bacterial infections but not viral ones. Explain why.",
      text([
        "antibiotics target bacterial structures/processes (cell walls, ribosomes) that viruses lack since viruses are not cells",
        "bacteria are living cells that antibiotics can attack; viruses are non-cellular and replicate inside host cells",
        "antibiotics work on bacterial cell machinery which viruses do not have",
      ]),
      "Antibiotics work by attacking structures and processes unique to bacteria (such as cell walls and bacterial ribosomes); viruses are not cells and have no such structures — they replicate inside host cells — so antibiotics have no target and are ineffective against them.",
      [
        "Identify what antibiotics target.",
        "Explain why viruses are unaffected.",
      ],
    ),
    bq({
      key: "kcbio2-b-dis-15",
      difficulty: "standard",
      prompt:
        "Name three communicable diseases, their causative pathogens and one prevention method for each.",
      answer: text([
        "malaria — Plasmodium protozoan — mosquito nets; typhoid — Salmonella bacteria — clean water; cholera — Vibrio bacteria — boiled water; TB — bacteria — vaccination",
        "malaria-mosquito, typhoid-contaminated water, cholera-contaminated water with pathogens",
        "disease, pathogen and prevention for any three",
      ]),
      finalAnswer:
        "Malaria — Plasmodium (protozoan) — treated mosquito nets; typhoid — Salmonella (bacterium) — clean/boiled water; cholera — Vibrio (bacterium) — safe drinking water; tuberculosis — bacteria — BCG vaccination.",
      steps: [
        [
          "Name three diseases with pathogens.",
          "Malaria, typhoid, cholera, TB.",
          "M1",
        ],
        [
          "Give a prevention method for each.",
          "Nets, clean water, vaccination, hygiene.",
          "A1",
        ],
      ],
      notes: [
        "Award one mark per disease-pathogen-prevention set, maximum three.",
      ],
    }),
    q1(
      "kcbio2-b-dis-16",
      "foundation",
      "HIV/AIDS is caused by a:",
      mcq(["Bacterium", "Virus", "Protozoan", "Fungus"], 1),
      "Virus",
      ["HIV is a retrovirus.", "It attacks the immune system."],
    ),
    q1(
      "kcbio2-b-dis-17",
      "standard",
      "Which of these is NOT a route of disease transmission?",
      mcq(
        [
          "Airborne droplets",
          "Contaminated water",
          "Vaccination",
          "Vector (mosquito) bite",
        ],
        2,
      ),
      "Vaccination",
      [
        "Vaccination prevents disease — it is not a transmission route.",
        "Transmission routes spread pathogens.",
      ],
    ),
    q1(
      "kcbio2-b-dis-18",
      "advanced",
      "Explain the role of phagocytosis in the immune response.",
      text([
        "white blood cells engulf and digest pathogens, destroying them — a non-specific first line of defence",
        "phagocytes engulf pathogens and break them down",
        "WBCs engulf and destroy invading microorganisms",
      ]),
      "Phagocytosis is the process by which certain white blood cells (phagocytes) engulf pathogens into their cytoplasm and digest them with enzymes, destroying the invaders — a non-specific defence that acts immediately against any foreign particle.",
      ["Define phagocytosis.", "Mention it is non-specific."],
    ),
  ],
});

const ecologyBasics = makeConcept({
  slug: "ecology-basics-habitats-and-food-chains",
  title: "Ecology basics: habitats, food chains and populations",
  summary:
    "Describe habitats and ecosystems, the flow of energy through food chains and webs, the roles of producers, consumers and decomposers, and the concept of populations.",
  lesson: {
    objectives: [
      "Define habitat, ecosystem and population",
      "Describe the components of an ecosystem",
      "Explain food chains, food webs and energy flow",
      "Distinguish producers, consumers and decomposers",
    ],
    explanation: [
      "A habitat is the natural home of an organism — the place where it lives and finds food, shelter and mates. An ecosystem is a community of organisms interacting with each other and their non-living environment (air, water, soil, light). A population is a group of organisms of the same species in a given area; a community is all populations in an area.",
      "Ecosystems have biotic components (producers, consumers, decomposers) and abiotic components (sunlight, water, air, soil, temperature). Producers (green plants) make food by photosynthesis. Consumers are herbivores (eat plants), carnivores (eat animals) and omnivores (eat both). Decomposers (bacteria, fungi) break down dead matter, returning nutrients to the soil.",
      "A food chain shows the linear flow of energy: grass → grasshopper → frog → snake → hawk. Each arrow points from food to feeder. Energy is lost at each trophic level (as heat and waste), so only about 10% passes to the next level — this is why food chains are usually only 3-5 levels long. A food web shows interconnected chains.",
    ],
    keyFacts: [
      {
        title: "Habitat",
        statement:
          "The natural home of an organism where it finds food, shelter and mates.",
      },
      {
        title: "Producer",
        statement: "Green plants that make food by photosynthesis.",
      },
      {
        title: "Consumer",
        statement:
          "Animals that eat other organisms — herbivore, carnivore, omnivore.",
      },
      {
        title: "Decomposer",
        statement:
          "Bacteria and fungi that break down dead matter, recycling nutrients.",
      },
      {
        title: "Energy transfer",
        statement:
          "Only ~10% of energy passes to the next trophic level; the rest is lost as heat.",
      },
    ],
    workedExample: {
      problem: "In the chain grass → rabbit → fox, what is the rabbit?",
      steps: [
        "The rabbit eats grass (a plant).",
        "An organism that eats plants is a herbivore — a primary consumer.",
      ],
      answer: "A primary consumer (herbivore).",
    },
    commonMistakes: [
      "Confusing habitat (place) with ecosystem (community + environment)",
      "Thinking decomposers are consumers — they break down dead matter",
      "Believing all energy passes up the chain — most is lost at each level",
      "Drawing food chain arrows pointing from feeder to food — arrows point from food to feeder",
    ],
    realLifeLink:
      "A Kenyan savannah food web links grass to zebra, zebra to lion and hyena, and decomposers recycle nutrients back to the soil for new grass growth.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ecosystem",
      statement:
        "A community of organisms interacting with each other and their physical environment.",
    },
    {
      kind: "law",
      title: "Energy transfer",
      statement:
        "Only about 10% of energy is transferred from one trophic level to the next.",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-eco-01",
      "foundation",
      "A habitat is best defined as:",
      mcq(
        [
          "A food chain",
          "The natural home of an organism",
          "A population",
          "An ecosystem",
        ],
        1,
      ),
      "The natural home of an organism",
      [
        "A habitat provides food, shelter and mates.",
        "It is where an organism lives.",
      ],
    ),
    q1(
      "kcbio2-b-eco-02",
      "foundation",
      "Organisms that produce their own food by photosynthesis are called:",
      mcq(["Consumers", "Producers", "Decomposers", "Predators"], 1),
      "Producers",
      ["Green plants are producers.", "They convert sunlight to food."],
    ),
    q1(
      "kcbio2-b-eco-03",
      "foundation",
      "Decomposers in an ecosystem are mainly:",
      mcq(["Lions", "Bacteria and fungi", "Grass", "Birds"], 1),
      "Bacteria and fungi",
      [
        "Decomposers break down dead organic matter.",
        "They recycle nutrients to the soil.",
      ],
    ),
    q1(
      "kcbio2-b-eco-04",
      "foundation",
      "A herbivore is an animal that eats:",
      mcq(["Other animals", "Plants", "Dead matter only", "Everything"], 1),
      "Plants",
      ["Herbivores are plant-eaters.", "They are primary consumers."],
    ),
    q1(
      "kcbio2-b-eco-05",
      "foundation",
      "In a food chain, the arrow points:",
      mcq(
        [
          "From predator to prey",
          "From food to the organism that eats it",
          "Both ways",
          "Randomly",
        ],
        1,
      ),
      "From food to the organism that eats it",
      [
        "Arrows show energy flow.",
        "grass -> rabbit means energy moves from grass to rabbit.",
      ],
    ),
    q1(
      "kcbio2-b-eco-06",
      "standard",
      "A food web differs from a food chain because a food web:",
      mcq(
        [
          "Has only one chain",
          "Shows many interconnected food chains",
          "Has no producers",
          "Is always longer",
        ],
        1,
      ),
      "Shows many interconnected food chains",
      [
        "Food webs show the complexity of feeding relationships.",
        "Organisms may eat many things.",
      ],
    ),
    q1(
      "kcbio2-b-eco-07",
      "standard",
      "Only about 10% of energy passes from one trophic level to the next because:",
      mcq(
        [
          "Plants make too little",
          "Most energy is lost as heat, waste and used for life processes",
          "Decomposers take it all",
          "Animals sleep",
        ],
        1,
      ),
      "Most energy is lost as heat, waste and used for life processes",
      [
        "Energy is lost at each level as heat.",
        "This is why food chains are short.",
      ],
    ),
    q1(
      "kcbio2-b-eco-08",
      "standard",
      "An ecosystem consists of:",
      mcq(
        [
          "Only animals",
          "Biotic (living) and abiotic (non-living) components",
          "Only plants",
          "Only soil",
        ],
        1,
      ),
      "Biotic (living) and abiotic (non-living) components",
      [
        "Biotic = organisms; abiotic = sunlight, water, soil, air.",
        "Both interact in an ecosystem.",
      ],
    ),
    q1(
      "kcbio2-b-eco-09",
      "standard",
      "A carnivore is an animal that eats:",
      mcq(["Plants", "Other animals", "Only dead matter", "Only fruits"], 1),
      "Other animals",
      [
        "Carnivores are meat-eaters.",
        "They are secondary or tertiary consumers.",
      ],
    ),
    q1(
      "kcbio2-b-eco-10",
      "standard",
      "In the chain grass -> grasshopper -> frog -> snake, the frog is a:",
      mcq(
        ["Producer", "Primary consumer", "Secondary consumer", "Decomposer"],
        2,
      ),
      "Secondary consumer",
      [
        "Grass=producer, grasshopper=primary, frog=secondary, snake=tertiary.",
        "Each level eats the one below.",
      ],
    ),
    q1(
      "kcbio2-b-eco-11",
      "standard",
      "The role of decomposers in an ecosystem is to:",
      mcq(
        [
          "Produce food",
          "Break down dead matter and return nutrients to the soil",
          "Eat plants",
          "Pollinate flowers",
        ],
        1,
      ),
      "Break down dead matter and return nutrients to the soil",
      [
        "Decomposers recycle nutrients.",
        "Without them nutrients would be locked in dead matter.",
      ],
    ),
    q1(
      "kcbio2-b-eco-12",
      "advanced",
      "Explain why food chains are usually only 3-5 trophic levels long.",
      text([
        "because only about 10% of energy passes to each level, after 3-5 levels too little energy remains to support more consumers",
        "energy loss at each level limits the chain length",
        "the 90% energy loss per level means few levels can be supported",
      ]),
      "Only about 10% of the energy from one trophic level is transferred to the next; the rest is lost as heat, waste and used in life processes. After 3-5 levels, too little energy remains to support a viable population of top consumers, so food chains cannot be longer.",
      ["State the 10% rule.", "Link energy loss to chain length."],
    ),
    q1(
      "kcbio2-b-eco-13",
      "advanced",
      "Describe the roles of producers, consumers and decomposers in maintaining an ecosystem.",
      text([
        "producers make food capturing energy; consumers transfer energy by eating; decomposers break down dead matter returning nutrients to producers",
        "producers capture energy, consumers pass it along, decomposers recycle nutrients",
        "producers=food, consumers=energy transfer, decomposers=nutrient recycling",
      ]),
      "Producers (green plants) capture solar energy through photosynthesis and form the base of the food chain; consumers (herbivores, carnivores, omnivores) transfer that energy by eating other organisms; decomposers (bacteria, fungi) break down dead matter and waste, returning essential nutrients to the soil for producers to use again — together cycling matter and flowing energy.",
      ["State each role.", "Explain how they interconnect."],
    ),
    q1(
      "kcbio2-b-eco-14",
      "advanced",
      "A farmer sprays a pesticide that kills grasshoppers in a grassland. Predict two effects on the food chain grass -> grasshopper -> frog -> snake.",
      text([
        "fewer grasshoppers means less food for frogs (frogs decline), then less food for snakes (snakes decline) — effects cascade up the chain",
        "removing grasshoppers reduces frog food causing frog decline, then snake decline",
        "pesticide kills grasshoppers -> frogs starve -> snakes starve (top-down effect)",
      ]),
      "If grasshoppers are killed, frogs lose their food source and their population declines; with fewer frogs, snakes also lose food and decline — the effect cascades up the food chain. This shows how removing one trophic level affects all higher levels.",
      ["Identify the direct effect.", "Trace the cascade upward."],
    ),
    bq({
      key: "kcbio2-b-eco-15",
      difficulty: "standard",
      prompt:
        "Construct a food chain with four trophic levels and label the producer, primary consumer, secondary consumer and tertiary consumer.",
      answer: text([
        "grass -> grasshopper -> frog -> snake; producer=grass, primary=grasshopper, secondary=frog, tertiary=snake",
        "any valid chain: plant -> herbivore -> carnivore -> top carnivore with labels",
        "e.g. maize -> maize stalk borer -> insect-eating bird -> hawk",
      ]),
      finalAnswer:
        "Example: grass (producer) → grasshopper (primary consumer) → frog (secondary consumer) → snake (tertiary consumer). Any valid four-level chain is acceptable.",
      steps: [
        [
          "Write a chain of four organisms.",
          "Producer → herbivore → carnivore → top carnivore.",
          "M1",
        ],
        [
          "Label each trophic level correctly.",
          "Producer, primary, secondary, tertiary consumer.",
          "A1",
        ],
      ],
      notes: [
        "Accept any ecologically valid chain; arrows must point from food to feeder.",
      ],
    }),
    q1(
      "kcbio2-b-eco-16",
      "foundation",
      "An omnivore is an animal that eats:",
      mcq(
        [
          "Only plants",
          "Only animals",
          "Both plants and animals",
          "Only dead matter",
        ],
        2,
      ),
      "Both plants and animals",
      [
        "Omnivores eat both plant and animal food.",
        "Humans and bears are omnivores.",
      ],
    ),
    q1(
      "kcbio2-b-eco-17",
      "standard",
      "The abiotic components of an ecosystem include:",
      mcq(
        [
          "Plants and animals",
          "Sunlight, water, air, soil and temperature",
          "Only soil",
          "Only water",
        ],
        1,
      ),
      "Sunlight, water, air, soil and temperature",
      ["Abiotic = non-living factors.", "They affect all organisms."],
    ),
    q1(
      "kcbio2-b-eco-18",
      "advanced",
      "Explain the difference between a population and a community in ecology.",
      text([
        "a population is a group of organisms of the same species in an area; a community is all the different populations interacting in that area",
        "population = one species group; community = all species together",
        "population is same-species; community is all populations",
      ]),
      "A population is a group of organisms belonging to the same species living in a particular area; a community is all the different populations of various species interacting together in that area.",
      ["Define each term.", "Note the species difference."],
    ),
  ],
});

const nervousSystemDetail = makeConcept({
  slug: "the-nervous-system-in-detail",
  title: "The nervous system in detail",
  summary:
    "Describe the structure of a neurone, the types of neurones, the synapse and reflex action, and the main parts of the brain and spinal cord.",
  lesson: {
    objectives: [
      "Describe the structure of a neurone",
      "Distinguish sensory, motor and relay neurones",
      "Explain the synapse and reflex action",
      "Identify the main parts of the brain and spinal cord",
    ],
    explanation: [
      "A neurone (nerve cell) has a cell body containing the nucleus, dendrites that receive impulses, and a long axon that conducts impulses away from the cell body. The axon is often covered by a myelin sheath that insulates it and speeds up impulse conduction. Nerve impulses are electrical signals travelling along the neurone.",
      "There are three types of neurones: sensory neurones carry impulses from receptors to the central nervous system (CNS); motor neurones carry impulses from the CNS to effectors (muscles/glands); relay (intermediate) neurones connect sensory and motor neurones within the CNS. The synapse is the gap between neurones where a chemical transmitter (neurotransmitter) carries the impulse.",
      "A reflex action is an automatic, rapid, involuntary response to a stimulus that does not involve the brain — it uses the spinal cord. The reflex arc is: receptor → sensory neurone → relay neurone → motor neurone → effector. The brain and spinal cord form the CNS; nerves form the peripheral nervous system (PNS). The brain has the cerebrum (thinking, voluntary actions), cerebellum (balance and coordination) and medulla oblongata (involuntary functions like breathing).",
    ],
    keyFacts: [
      {
        title: "Neurone parts",
        statement:
          "Cell body, dendrites (receive), axon (conduct), myelin sheath.",
      },
      {
        title: "Sensory neurone",
        statement: "Carries impulses from receptors to the CNS.",
      },
      {
        title: "Motor neurone",
        statement: "Carries impulses from the CNS to effectors.",
      },
      {
        title: "Synapse",
        statement:
          "Gap between neurones bridged by chemical neurotransmitters.",
      },
      {
        title: "Reflex arc",
        statement:
          "Receptor → sensory neurone → relay neurone → motor neurone → effector.",
      },
    ],
    workedExample: {
      problem:
        "You touch a hot plate and instantly pull your hand away. Describe the reflex arc involved.",
      steps: [
        "Heat receptors in the skin detect the stimulus.",
        "Impulse travels: sensory neurone → spinal cord relay neurone → motor neurone → muscles contract.",
      ],
      answer:
        "Receptor (skin) → sensory neurone → relay neurone (spinal cord) → motor neurone → effector (muscle pulls hand away).",
    },
    commonMistakes: [
      "Thinking reflexes involve the brain — they use the spinal cord only",
      "Confusing sensory (to CNS) and motor (from CNS) neurones",
      "Saying impulses travel through the synapse electrically — they cross via chemicals",
      "Forgetting the myelin sheath speeds conduction",
    ],
    realLifeLink:
      "The knee-jerk reflex tested by doctors uses the same spinal reflex arc; the myelin sheath explains why multiple sclerosis (demyelination) slows nerve signals.",
  },
  principles: [
    {
      kind: "definition",
      title: "Neurone",
      statement: "A nerve cell that conducts electrical impulses.",
    },
    {
      kind: "definition",
      title: "Synapse",
      statement:
        "The junction between two neurones where a chemical transmitter passes the impulse.",
    },
    {
      kind: "law",
      title: "Reflex action",
      statement:
        "An automatic, rapid, involuntary response to a stimulus mediated by the spinal cord.",
    },
  ],
  questions: [
    q1(
      "kcbio2-b-ner-01",
      "foundation",
      "The long fibre of a neurone that conducts impulses away from the cell body is the:",
      mcq(["Dendrite", "Axon", "Myelin", "Synapse"], 1),
      "Axon",
      [
        "The axon carries impulses away from the cell body.",
        "Dendrites receive impulses.",
      ],
    ),
    q1(
      "kcbio2-b-ner-02",
      "foundation",
      "The branching fibres that receive impulses and pass them to the cell body are:",
      mcq(["Axons", "Dendrites", "Synapses", "Myelin"], 1),
      "Dendrites",
      [
        "Dendrites receive impulses from other neurones.",
        "They pass them to the cell body.",
      ],
    ),
    q1(
      "kcbio2-b-ner-03",
      "foundation",
      "Sensory neurones carry impulses:",
      mcq(
        [
          "From CNS to muscles",
          "From receptors to the CNS",
          "Between muscles",
          "Only in the brain",
        ],
        1,
      ),
      "From receptors to the CNS",
      [
        "Sensory neurones detect stimuli and send to CNS.",
        "They are afferent.",
      ],
    ),
    q1(
      "kcbio2-b-ner-04",
      "foundation",
      "Motor neurones carry impulses:",
      mcq(
        [
          "From receptors to CNS",
          "From the CNS to effectors",
          "Between dendrites only",
          "Across synapses only",
        ],
        1,
      ),
      "From the CNS to effectors",
      [
        "Motor neurones carry commands to muscles and glands.",
        "They are efferent.",
      ],
    ),
    q1(
      "kcbio2-b-ner-05",
      "foundation",
      "The gap between two neurones is called the:",
      mcq(["Node", "Synapse", "Axon", "Dendrite"], 1),
      "Synapse",
      [
        "The synapse is the junction between neurones.",
        "A chemical transmitter crosses it.",
      ],
    ),
    q1(
      "kcbio2-b-ner-06",
      "standard",
      "The myelin sheath around an axon functions to:",
      mcq(
        [
          "Produce impulses",
          "Insulate the axon and speed up impulse conduction",
          "Store food",
          "Connect to muscles",
        ],
        1,
      ),
      "Insulate the axon and speed up impulse conduction",
      [
        "Myelin insulates the axon.",
        "Impulses jump between nodes of Ranvier speeding transmission.",
      ],
    ),
    q1(
      "kcbio2-b-ner-07",
      "standard",
      "Relay (intermediate) neurones are found in the:",
      mcq(["Muscles", "Central nervous system", "Skin", "Blood"], 1),
      "Central nervous system",
      [
        "Relay neurones connect sensory and motor neurones.",
        "They are in the brain and spinal cord.",
      ],
    ),
    q1(
      "kcbio2-b-ner-08",
      "standard",
      "A reflex action is characterised by being:",
      mcq(
        [
          "Slow and voluntary",
          "Rapid, automatic and involuntary",
          "Conscious",
          "Learned only",
        ],
        1,
      ),
      "Rapid, automatic and involuntary",
      [
        "Reflexes do not need conscious thought.",
        "They protect the body from harm.",
      ],
    ),
    q1(
      "kcbio2-b-ner-09",
      "standard",
      "The correct sequence of a reflex arc is:",
      mcq(
        [
          "Effector -> motor -> relay -> sensory -> receptor",
          "Receptor -> sensory -> relay -> motor -> effector",
          "Motor -> sensory -> receptor -> effector",
          "Receptor -> motor -> sensory -> effector",
        ],
        1,
      ),
      "Receptor -> sensory -> relay -> motor -> effector",
      [
        "Impulse goes from receptor to effector.",
        "Sensory carries to CNS, motor carries away.",
      ],
    ),
    q1(
      "kcbio2-b-ner-10",
      "standard",
      "At the synapse, the impulse is transmitted by:",
      mcq(
        [
          "Electricity only",
          "Chemical neurotransmitters",
          "Blood",
          "Muscle contraction",
        ],
        1,
      ),
      "Chemical neurotransmitters",
      [
        "Neurotransmitters diffuse across the synaptic gap.",
        "They trigger the next impulse.",
      ],
    ),
    q1(
      "kcbio2-b-ner-11",
      "standard",
      "The part of the brain responsible for balance and coordination is the:",
      mcq(["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"], 1),
      "Cerebellum",
      [
        "The cerebellum coordinates movement and balance.",
        "Damage causes unsteady walking.",
      ],
    ),
    q1(
      "kcbio2-b-ner-12",
      "advanced",
      "Explain why a reflex action is faster than a voluntary action.",
      text([
        "the reflex arc uses only the spinal cord with few neurones, bypassing the brain which would take longer",
        "reflexes travel a shorter pathway through the spinal cord without conscious processing",
        "fewer synapses and no brain involvement make reflexes quicker",
      ]),
      "A reflex action uses a short pathway through the spinal cord involving only sensory, relay and motor neurones, without conscious processing by the brain; a voluntary action must travel to the cerebrum for decision-making, making it slower.",
      ["Compare the pathways.", "Note brain involvement."],
    ),
    q1(
      "kcbio2-b-ner-13",
      "advanced",
      "Describe the structure of a typical motor neurone.",
      text([
        "cell body with nucleus, dendrites receiving impulses, long axon conducting impulses away, myelin sheath, axon terminals at effector",
        "cell body, dendrites, axon with myelin sheath, terminal branches",
        "soma with nucleus, dendritic tree, myelinated axon to effector",
      ]),
      "A motor neurone has a cell body containing the nucleus, dendrites that receive impulses from other neurones, and a long axon (often myelinated) that conducts the impulse away from the cell body to the axon terminals at the effector (muscle or gland).",
      ["Name the parts.", "State their functions."],
    ),
    q1(
      "kcbio2-b-ner-14",
      "advanced",
      "What is the role of neurotransmitters at the synapse?",
      text([
        "they diffuse across the synaptic gap and bind to receptors on the next neurone triggering a new impulse",
        "chemical messengers carry the signal across the gap between neurones",
        "neurotransmitters transmit the impulse chemically across the synapse",
      ]),
      "Neurotransmitters are chemical substances released from the axon terminals of one neurone that diffuse across the synaptic gap and bind to receptors on the next neurone, triggering a new nerve impulse — this is how signals pass between neurones.",
      ["Describe release and diffusion.", "State the effect on next neurone."],
    ),
    bq({
      key: "kcbio2-b-ner-15",
      difficulty: "standard",
      prompt:
        "Name the three types of neurones and state the direction in which each carries impulses.",
      answer: text([
        "sensory — receptors to CNS; motor — CNS to effectors; relay — within CNS connecting sensory and motor",
        "sensory to CNS, motor from CNS to effectors, relay connects them",
        "sensory, motor and relay with directions",
      ]),
      finalAnswer:
        "Sensory neurones carry impulses from receptors to the CNS; motor neurones carry impulses from the CNS to effectors; relay neurones connect sensory and motor neurones within the CNS.",
      steps: [
        ["Name the three types.", "Sensory, motor, relay.", "M1"],
        ["State direction of each.", "To CNS, from CNS, within CNS.", "A1"],
      ],
      notes: ["Award one mark per neurone type with direction, maximum three."],
    }),
    q1(
      "kcbio2-b-ner-16",
      "foundation",
      "The central nervous system consists of:",
      mcq(
        ["Only nerves", "Brain and spinal cord", "Only muscles", "Receptors"],
        1,
      ),
      "Brain and spinal cord",
      [
        "CNS = brain + spinal cord.",
        "Nerves form the peripheral nervous system.",
      ],
    ),
    q1(
      "kcbio2-b-ner-17",
      "standard",
      "The medulla oblongata in the brain controls:",
      mcq(
        [
          "Voluntary movements",
          "Involuntary functions such as breathing and heartbeat",
          "Memory",
          "Vision",
        ],
        1,
      ),
      "Involuntary functions such as breathing and heartbeat",
      [
        "The medulla controls automatic vital functions.",
        "It is in the brain stem.",
      ],
    ),
    q1(
      "kcbio2-b-ner-18",
      "advanced",
      "Explain why multiple sclerosis (demyelination) slows down nerve impulse transmission.",
      text([
        "myelin insulates the axon and speeds conduction by saltatory conduction; losing myelin forces impulses to travel the whole axon surface slowing transmission",
        "without myelin the impulse cannot jump between nodes so conduction is slower",
        "myelin loss removes insulation and saltatory conduction slowing signals",
      ]),
      "Myelin sheaths insulate axons and allow impulses to 'jump' rapidly between nodes of Ranvier (saltatory conduction). In multiple sclerosis the myelin is damaged, so impulses must travel along the entire axon surface instead of jumping, slowing nerve transmission and causing neurological symptoms.",
      ["Explain myelin's role.", "Describe the effect of its loss."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand exports                                                       */
/* ------------------------------------------------------------------ */

export const kcseBioF2ExpandB: StrandSeed[] = [
  {
    slug: "coordination-and-reproduction",
    title: "Coordination and Reproduction",
    subStrands: [
      {
        slug: "hormonal-coordination",
        title: "Hormonal coordination",
        description:
          "Endocrine glands, hormones and their functions, and the concept of homeostasis.",
        concepts: [hormonesAndHomeostasis],
      },
      {
        slug: "plant-reproduction",
        title: "Plant reproduction",
        description:
          "Flower structure, pollination, fertilisation, seed dispersal and germination.",
        concepts: [flowerStructure, pollinationDispersalGermination],
      },
      {
        slug: "reproduction-types",
        title: "Types of reproduction",
        description:
          "Asexual vs sexual reproduction, vegetative propagation and growth/development including metamorphosis.",
        concepts: [asexualAndSexualReproduction, growthAndDevelopment],
      },
    ],
  },
  {
    slug: "health-and-ecology",
    title: "Health and Ecology",
    subStrands: [
      {
        slug: "disease-and-immunity",
        title: "Disease and immunity",
        description:
          "Communicable diseases, pathogens, transmission and the immune response.",
        concepts: [communicableDiseases],
      },
      {
        slug: "ecology",
        title: "Ecology",
        description:
          "Habitats, ecosystems, food chains and webs, trophic levels and populations.",
        concepts: [ecologyBasics],
      },
      {
        slug: "nervous-system",
        title: "The nervous system",
        description:
          "Neurones, synapses, reflex actions and the brain in detail.",
        concepts: [nervousSystemDetail],
      },
    ],
  },
];
