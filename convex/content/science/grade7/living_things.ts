import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  ring,
  s,
  table,
  vq,
} from "../_helpers.ts";

/* KICD Grade 7 Integrated Science, Strand 3: Living Things and the Environment. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const maleTable = table(
  ["Part", "Function"],
  [
    ["Testes", "Make sperm cells and the male hormone testosterone"],
    [
      "Scrotum",
      "Holds the testes outside the body where it is slightly cooler",
    ],
    ["Sperm duct", "Carries sperm from the testis towards the urethra"],
    [
      "Prostate gland and seminal vesicles",
      "Add fluids that feed and carry the sperm",
    ],
    ["Urethra", "Carries semen (and urine) out through the penis"],
    ["Penis", "Passes semen into the female body during mating"],
  ],
  "Male reproductive system",
);

const femaleTable = table(
  ["Part", "Function"],
  [
    ["Ovaries", "Make egg cells and female hormones"],
    [
      "Oviduct (fallopian tube)",
      "Carries the egg to the uterus; fertilisation happens here",
    ],
    ["Uterus (womb)", "Holds and feeds the baby as it develops"],
    ["Cervix", "Ring of muscle at the lower end of the uterus"],
    ["Vagina", "Receives sperm; the birth canal"],
  ],
  "Female reproductive system",
);

const spermPath = flow(
  "Path of sperm in the male body",
  [
    [
      "Testis",
      "Sperm cells are made in the testes, which hang in the scrotum.",
    ],
    ["Sperm duct", "Sperm travel along a muscular tube called the sperm duct."],
    [
      "Glands add fluid",
      "The prostate gland and seminal vesicles add a fluid that feeds the sperm. Sperm and fluid together are called semen.",
    ],
    ["Urethra", "Semen passes into the urethra, the tube inside the penis."],
    [
      "Out through penis",
      "Semen leaves the body through the opening at the tip of the penis.",
    ],
  ],
  {
    caption:
      "The route taken by sperm from where they are made to the outside.",
  },
);

const spermPathMissing = flow("Path of sperm (one step missing)", [
  ["Testis", "Sperm cells are made here."],
  ["?"],
  ["Urethra", "Semen passes along the tube inside the penis."],
  ["Out through penis", "Semen leaves the body."],
]);

const eggPath = flow(
  "Path of an egg in the female body",
  [
    [
      "Ovary",
      "An egg cell is released from one of the two ovaries about once a month.",
    ],
    [
      "Oviduct",
      "The egg is swept into the oviduct. If sperm are present, fertilisation can happen here.",
    ],
    [
      "Uterus",
      "The egg, or fertilised egg, moves into the uterus. A fertilised egg attaches to the thick lining and grows.",
    ],
    [
      "Cervix and vagina",
      "If the egg is not fertilised it leaves the body through the cervix and vagina with the lining.",
    ],
  ],
  { caption: "The route taken by an egg after it is released." },
);

const eggPathMissing = flow("Path of an egg (one step missing)", [
  ["Ovary", "An egg cell is released."],
  ["?"],
  ["Uterus", "A fertilised egg settles in the thick lining and grows."],
]);

const pubertyTable = table(
  ["Changes in boys", "Changes in girls", "Changes in both"],
  [
    [
      "Voice breaks and deepens",
      "Breasts develop",
      "Pubic and underarm hair grows",
    ],
    ["Beard and chest hair grow", "Hips widen", "Growth spurt in height"],
    [
      "Testes begin to make sperm",
      "Menstruation begins",
      "Skin becomes oily; sweating increases",
    ],
    ["Shoulders broaden", "Ovaries begin to release eggs", "Emotions change"],
  ],
  "Changes during puberty",
);

const cycleFlow = ring(
  "The menstrual cycle (about 28 days)",
  [
    [
      "Menstruation",
      "Days 1 to 5: the broken-down uterus lining and a little blood leave through the vagina.",
      "droplet",
    ],
    [
      "Lining repairs",
      "Days 6 to 13: the uterus lining is repaired and an egg cell matures in an ovary.",
      "heart",
    ],
    [
      "Ovulation",
      "About day 14: a mature egg is released from the ovary into the oviduct.",
      "egg",
    ],
    [
      "Lining thickens",
      "Days 15 to 28: the lining becomes thick and rich in blood vessels, ready for a fertilised egg.",
      "layers",
    ],
    [
      "No fertilisation",
      "If the egg is not fertilised, the thick lining breaks down and a new cycle starts with menstruation.",
      "recycle",
    ],
  ],
  {
    centre: "About 28 days",
    caption:
      "The cycle repeats about every 28 days. Day 1 is the first day of bleeding.",
  },
);

const cycleFlowMissing = ring(
  "The menstrual cycle (one step missing)",
  [
    [
      "Menstruation",
      "Days 1 to 5: the lining breaks down and leaves the body.",
    ],
    ["Lining repairs", "Days 6 to 13: the lining is repaired."],
    ["?"],
    ["Lining thickens", "Days 15 to 28: the lining gets thick again."],
  ],
  { centre: "About 28 days" },
);

const cycleTable = table(
  ["Days", "What happens"],
  [
    ["1 to 5", "Menstruation (bleeding)"],
    ["6 to 13", "Lining of the uterus is repaired"],
    ["About 14", "?"],
    ["15 to 28", "Lining thickens"],
  ],
  "Events in a 28-day cycle",
);

const hygieneTable = table(
  ["Good menstrual hygiene", "Poor menstrual hygiene"],
  [
    ["Change pad every 4 to 6 hours", "Using one pad all day"],
    [
      "Wash the body with clean water and mild soap daily",
      "Not bathing during periods",
    ],
    ["Wash hands before and after changing a pad", "Not washing hands"],
    [
      "Dispose of used pads safely wrapped in paper",
      "Throwing pads in latrines or open places",
    ],
  ],
  "Menstrual hygiene practices",
);

const excretionTable = table(
  ["Excretory organ", "Excretory product"],
  [
    ["Kidneys", "Urine (water, urea and salts)"],
    ["Skin", "Sweat (water, salts and a little urea)"],
    ["Lungs", "?"],
    ["Liver", "Urea and bile pigments"],
  ],
  "Organs and products of excretion",
);

const exVsEgTable = table(
  ["Process", "What is removed", "Example"],
  [
    [
      "Excretion",
      "Waste made by the body's cells",
      "Urea in urine, carbon dioxide from lungs",
    ],
    [
      "Egestion",
      "Undigested food that never entered the cells",
      "Faeces from the anus",
    ],
  ],
  "Excretion and egestion",
);

const sweatFlow = flow(
  "How sweating cools the body",
  [
    ["Body heats up", "Exercise or a hot day raises the body temperature."],
    [
      "Sweat glands act",
      "Sweat glands in the skin release sweat onto the surface.",
    ],
    [
      "Sweat evaporates",
      "Liquid sweat changes to vapour and takes heat from the skin as it does.",
    ],
    [
      "Heat is lost",
      "The skin and blood cool, so body temperature returns to about 37 degrees Celsius.",
    ],
  ],
  { caption: "Sweating is both excretion and temperature control." },
);

const sweatFlowMissing = flow("Sweating to cool the body (one step missing)", [
  ["Body heats up", "Exercise raises the body temperature."],
  ["Sweat glands act", "Sweat is released onto the skin."],
  ["?"],
  ["Heat is lost", "The skin cools."],
]);

const urinePath = flow(
  "Path of blood and urine through the urinary system",
  [
    ["Renal artery", "Blood with waste such as urea is brought to the kidney."],
    [
      "Kidney filters blood",
      "The kidney removes urea, extra water and salts and makes urine.",
    ],
    ["Ureter", "Urine flows down the ureter, one from each kidney."],
    ["Bladder", "Urine is stored in the bladder, a stretchy muscular bag."],
    ["Urethra", "Urine leaves the body through the urethra."],
  ],
  { caption: "Cleaned blood leaves the kidney in the renal vein." },
);

const urinePathMissing = flow("Path of urine (one step missing)", [
  ["Kidney", "Urine is made here."],
  ["Ureter", "A tube takes urine away from the kidney."],
  ["?"],
  ["Urethra", "Urine leaves the body."],
]);

const urineFormation = flow(
  "How the kidney makes urine",
  [
    [
      "Filtration",
      "Blood is squeezed under pressure and water, glucose, salts and urea pass out of the blood into tiny kidney tubes. Blood cells and big proteins stay in the blood.",
    ],
    [
      "Reabsorption",
      "All the glucose, most of the water and the useful salts are taken back into the blood.",
    ],
    [
      "Urine collected",
      "What is left, water, urea and extra salts, is urine. It flows to the ureter.",
    ],
  ],
  { caption: "A simple view of what happens in each kidney." },
);

const urineFormationMissing = flow(
  "How the kidney makes urine (one step missing)",
  [
    ["Filtration", "Water, glucose, salts and urea leave the blood."],
    ["?"],
    ["Urine collected", "Water, urea and extra salts flow to the ureter."],
  ],
);

const dialysisFlow = flow(
  "How kidney dialysis works",
  [
    [
      "Blood leaves body",
      "Blood is taken from a vein in the patient's arm into a dialysis machine.",
    ],
    [
      "Machine filters waste",
      "Inside the machine, urea and extra salts pass across a thin membrane into a special fluid.",
    ],
    [
      "Cleaned blood returns",
      "The cleaned blood goes back into the patient's body.",
    ],
  ],
  {
    caption:
      "Dialysis does the work of failed kidneys and is usually done several times a week.",
  },
);

const disordersTable = table(
  ["Disorder", "Cause", "Care or treatment"],
  [
    [
      "Kidney stones",
      "Salts harden into small stones in the kidney",
      "Drink plenty of water; doctor may break or remove stones",
    ],
    [
      "Kidney failure",
      "Kidneys stop cleaning the blood",
      "Dialysis or a kidney transplant",
    ],
    [
      "Urinary tract infection",
      "Germs in the bladder or urethra",
      "See a clinic for medicine",
    ],
  ],
  "Disorders of the urinary system",
);

const excretoryImg = img(
  IMG.excretory,
  "A body outline showing the kidneys, ureters and bladder, with the skin and lungs also shown",
  "Excretory organs of the human body: kidneys, ureters, bladder, skin and lungs.",
);

/* ------------------------------------------------------------------ */
/* 1. Male and female reproductive systems                            */
/* ------------------------------------------------------------------ */

const repro = makeConcept({
  slug: "male-and-female-reproductive-systems",
  title: "Male and female reproductive systems",
  summary:
    "Name the parts of the male and female reproductive systems and describe their functions and the routes taken by sperm and egg.",
  lesson: {
    objectives: [
      "Name the parts of the male and female reproductive systems",
      "State the function of each part",
      "Describe the path of sperm and the path of an egg",
    ],
    explanation: [
      "Reproduction is how humans make new humans. The reproductive system is the group of organs that does this. The male and female systems are different, and each makes its own sex cells: sperm in males and egg cells in females.",
      "The male system has two testes, which make sperm and the hormone testosterone. They hang in a bag of skin called the scrotum, which keeps them slightly cooler than the rest of the body, the best temperature for making sperm. Sperm travel along the sperm duct. The prostate gland and seminal vesicles add fluid to make semen. Semen leaves the body through the urethra in the penis. In males the urethra also carries urine, but never both at the same time.",
      "The female system has two ovaries, which make egg cells and female hormones. About once a month an egg is released into an oviduct, also called a fallopian tube. The oviduct leads to the uterus, or womb, a muscular bag where a baby grows. The lower end of the uterus is the cervix, which leads to the vagina. The vagina receives sperm and is also the birth canal.",
      "Fertilisation is when a sperm joins an egg. It normally happens in the oviduct. The fertilised egg moves to the uterus, settles in its lining and grows into a baby.",
    ],
    keyFacts: [
      {
        title: "Sex cells",
        statement:
          "Males make sperm in the testes. Females make egg cells in the ovaries.",
      },
      {
        title: "Fertilisation",
        statement: "A sperm joins an egg, usually in the oviduct.",
      },
      {
        title: "Uterus",
        statement: "The uterus holds and feeds the developing baby.",
      },
    ],
    workedExample: {
      problem:
        "Trace the path taken by sperm from where they are made until they leave the male body.",
      diagram: spermPath,
      steps: [
        "Sperm are made in the testes.",
        "They move along the sperm duct.",
        "Prostate gland and seminal vesicles add fluid, making semen.",
        "Semen passes through the urethra and out of the penis.",
      ],
      answer: "Testis, sperm duct, urethra, out through the penis.",
    },
    commonMistakes: [
      "Saying the ovary is where the baby grows; the baby grows in the uterus",
      "Mixing up the oviduct and the sperm duct",
      "Thinking fertilisation happens in the uterus; it normally happens in the oviduct",
    ],
    realLifeLink:
      "Health talks at Kenyan schools and clinics use these names so that learners can talk about their bodies correctly and ask a nurse or teacher for help.",
    diagrams: [maleTable, spermPath, femaleTable, eggPath],
  },
  principles: [
    {
      kind: "definition",
      title: "Fertilisation",
      statement:
        "The joining of a sperm cell and an egg cell to form a fertilised egg.",
    },
    {
      kind: "property",
      title: "Scrotum",
      statement:
        "The scrotum holds the testes outside the body at a slightly lower temperature, which suits sperm production.",
    },
  ],
  questions: [
    vq({
      key: "sci7-repro-1",
      difficulty: "foundation",
      prompt: "Which part of the male reproductive system makes sperm?",
      answer: mcq(["Prostate gland", "Testes", "Urethra", "Sperm duct"], 1),
      finalAnswer: "Testes",
      steps: [s("The testes make sperm", "They also make testosterone.", "B1")],
    }),
    vq({
      key: "sci7-repro-2",
      difficulty: "foundation",
      prompt:
        "Name the part of the female reproductive system where a baby grows before birth.",
      answer: {
        type: "text",
        accepted: ["uterus", "womb", "the uterus", "the womb"],
      },
      finalAnswer: "Uterus (womb)",
      steps: [
        s(
          "The uterus",
          "Its thick lining holds and feeds the developing baby.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-repro-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows the path of sperm. Which part is missing at the step marked ?",
      diagram: spermPathMissing,
      answer: mcq(["Ovary", "Oviduct", "Sperm duct", "Uterus"], 2),
      finalAnswer: "Sperm duct",
      steps: [
        s(
          "Sperm leave the testis and must reach the urethra",
          "A tube joins them.",
          "M1",
        ),
        s(
          "This tube is the sperm duct",
          "It carries sperm from the testis.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-repro-4",
      difficulty: "standard",
      prompt:
        "In the flow chart for the path of an egg, name the structure marked ? between the ovary and the uterus.",
      diagram: eggPathMissing,
      answer: {
        type: "text",
        accepted: [
          "oviduct",
          "the oviduct",
          "fallopian tube",
          "the fallopian tube",
          "oviduct (fallopian tube)",
        ],
      },
      finalAnswer: "Oviduct (fallopian tube)",
      steps: [
        s("The egg is released from the ovary", "It enters a tube.", "M1"),
        s(
          "The tube is the oviduct, which leads to the uterus",
          "Fertilisation also happens here.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-repro-5",
      difficulty: "standard",
      prompt: "Why are the testes found in the scrotum outside the body?",
      answer: mcq(
        [
          "To store urine",
          "To keep them slightly cooler, which suits sperm production",
          "To protect the baby",
          "To make eggs",
        ],
        1,
      ),
      finalAnswer: "To keep them slightly cooler, which suits sperm production",
      steps: [
        s(
          "Sperm are made best at a temperature a little below body temperature",
          "The scrotum hangs outside the body.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-repro-6",
      difficulty: "advanced",
      prompt:
        "Use the table of the female system. Which part is both the birth canal and the part that receives sperm?",
      diagram: femaleTable,
      answer: mcq(["Cervix", "Vagina", "Oviduct", "Ovary"], 1),
      finalAnswer: "Vagina",
      steps: [
        s(
          "Sperm enter the female body through the vagina",
          "It leads to the cervix and uterus.",
          "M1",
        ),
        s(
          "At birth the baby leaves through the same passage",
          "So it is called the birth canal.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Puberty, menstrual cycle and responsible decisions              */
/* ------------------------------------------------------------------ */

const cycle = makeConcept({
  slug: "puberty-and-the-menstrual-cycle",
  title: "Puberty, the menstrual cycle and responsible decisions",
  summary:
    "Describe changes at puberty, the stages of the 28-day menstrual cycle, menstrual hygiene and how to make responsible decisions.",
  lesson: {
    objectives: [
      "State the physical and emotional changes at puberty",
      "Describe the events of the menstrual cycle",
      "Explain good menstrual hygiene and responsible decision making",
    ],
    explanation: [
      "Puberty, or adolescence, is the stage when a child's body changes into an adult body that can reproduce. It usually starts between about 9 and 15 years of age. It is controlled by hormones and happens at different ages in different people, so it is normal to start earlier or later than friends. Both boys and girls have a growth spurt, grow hair on the underarms and pubic area, sweat more and have oily skin. Boys' voices deepen and they begin to make sperm. Girls develop breasts, their hips widen and menstruation begins.",
      "The menstrual cycle lasts about 28 days, though a healthy cycle may be a little shorter or longer, especially in the first years. Day 1 is the first day of bleeding. Menstruation lasts about days 1 to 5, when the lining of the uterus breaks down and leaves the body through the vagina. The lining is then repaired. Around day 14, ovulation happens: a mature egg is released from an ovary. The lining becomes thick and full of blood vessels to receive a fertilised egg. If the egg is not fertilised, the lining breaks down and a new cycle starts. If it is fertilised, the lining stays, and the girl becomes pregnant, so periods stop.",
      "Menstrual hygiene keeps girls healthy and comfortable. Change pads every 4 to 6 hours, wash with clean water and mild soap, wash hands, wear clean underwear and wrap used pads before putting them in a bin. Menstruation is natural, not shameful, and girls should be able to attend school and play normally. Cramps and tiredness are common, and a nurse or parent can help if the pain is severe.",
      "Puberty also brings new feelings and pressure from friends. Responsible decision making means stopping to think, knowing the facts, considering the results, asking a trusted adult and saying no to risky behaviour such as early sexual activity, drugs or alcohol. Early pregnancy and infections can end dreams of school and career. Abstinence is the surest way to avoid them.",
    ],
    keyFacts: [
      {
        title: "Cycle length",
        statement:
          "The menstrual cycle is about 28 days. Menstruation is days 1 to 5 and ovulation is about day 14.",
      },
      {
        title: "If no fertilisation",
        statement:
          "The thick uterus lining breaks down and leaves the body as a period.",
      },
      {
        title: "Decisions",
        statement:
          "Think, gather facts, weigh results, ask a trusted adult and choose safely.",
      },
    ],
    workedExample: {
      problem:
        "A girl's period starts on day 1. About which day will an egg be released, and what happens to the uterus lining if the egg is not fertilised?",
      diagram: cycleTable,
      steps: [
        "Ovulation happens about halfway through a 28-day cycle, around day 14.",
        "After ovulation the lining thickens during days 15 to 28.",
        "With no fertilisation the lining is not needed, so it breaks down and leaves as menstruation.",
      ],
      answer:
        "About day 14; the lining breaks down and menstruation starts a new cycle.",
    },
    commonMistakes: [
      "Saying ovulation is day 1; day 1 is the first day of bleeding and ovulation is about day 14",
      "Thinking periods are dirty or harmful; they are a normal healthy process",
      "Saying the cycle always lasts exactly 28 days; it is about 28 days and varies between girls",
    ],
    realLifeLink:
      "In Kenya, the government and many organisations provide sanitary pads to schoolgirls so that no girl misses lessons because of her period.",
    diagrams: [pubertyTable, cycleFlow, cycleTable, hygieneTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Puberty",
      statement:
        "The stage when hormones change a child's body so that it can reproduce.",
    },
    {
      kind: "definition",
      title: "Ovulation",
      statement:
        "The release of a mature egg from an ovary, about day 14 of the cycle.",
    },
    {
      kind: "principle",
      title: "Menstruation",
      statement:
        "If the egg is not fertilised, the thick lining of the uterus breaks down and leaves the body.",
    },
  ],
  questions: [
    vq({
      key: "sci7-cycle-1",
      difficulty: "foundation",
      prompt:
        "Which of these changes happens in both boys and girls at puberty?",
      diagram: pubertyTable,
      answer: mcq(
        [
          "Growth of pubic hair",
          "Breasts develop",
          "Voice breaks",
          "Menstruation begins",
        ],
        0,
      ),
      finalAnswer: "Growth of pubic hair",
      steps: [
        s(
          "Pubic and underarm hair grow in both sexes",
          "The other changes occur in only one sex.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-cycle-2",
      difficulty: "foundation",
      prompt: "About how many days does the menstrual cycle usually last?",
      answer: { type: "numeric", value: 28, tolerance: 0, unit: "days" },
      finalAnswer: "28 days",
      steps: [
        s(
          "The cycle is about 28 days",
          "From day 1 of one period to day 1 of the next.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-cycle-3",
      difficulty: "standard",
      prompt:
        "The cycle chart is missing one event, marked ?. Which event happens around day 14?",
      diagram: cycleFlowMissing,
      answer: mcq(["Menstruation", "Ovulation", "Fertilisation", "Birth"], 1),
      finalAnswer: "Ovulation",
      steps: [
        s(
          "The step comes after the lining is repaired and before it thickens",
          "That is around the middle of the cycle.",
          "M1",
        ),
        s(
          "A mature egg is released from the ovary: ovulation",
          "About day 14.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-cycle-4",
      difficulty: "standard",
      prompt:
        "What happens to the thick lining of the uterus if the egg is not fertilised?",
      diagram: cycleFlow,
      answer: mcq(
        [
          "It grows thicker still",
          "It becomes an embryo",
          "It breaks down and leaves the body as a period",
          "It turns into an egg",
        ],
        2,
      ),
      finalAnswer: "It breaks down and leaves the body as a period",
      steps: [
        s(
          "With no fertilised egg to feed, the lining is not needed",
          "It breaks down and a new cycle starts.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-cycle-5",
      difficulty: "standard",
      prompt: "Which of these is good menstrual hygiene?",
      diagram: hygieneTable,
      answer: mcq(
        [
          "Using the same pad all day",
          "Avoiding baths during periods",
          "Changing pads every 4 to 6 hours and washing hands",
          "Throwing used pads in a latrine",
        ],
        2,
      ),
      finalAnswer: "Changing pads every 4 to 6 hours and washing hands",
      steps: [
        s(
          "Frequent changing and clean hands prevent smell and infection",
          "The other options are poor practice.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-cycle-6",
      difficulty: "advanced",
      prompt:
        "A friend pressures you to try something risky that you know is wrong. Which is the most responsible decision?",
      answer: mcq(
        [
          "Do it so you are not left out",
          "Say no politely, walk away and talk to a trusted adult",
          "Do it once to see",
          "Keep it a secret from everyone",
        ],
        1,
      ),
      finalAnswer: "Say no politely, walk away and talk to a trusted adult",
      steps: [
        s(
          "Think about the results and your goals",
          "Risky behaviour can harm health and future.",
          "M1",
        ),
        s(
          "Refuse firmly and get advice",
          "A parent, teacher or nurse can support you.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Excretion: organs and products                                  */
/* ------------------------------------------------------------------ */

const excr = makeConcept({
  slug: "excretion-organs-and-products",
  title: "Excretion: organs and products",
  summary:
    "Distinguish excretion from egestion, name the excretory organs and their products and explain how sweating controls temperature.",
  lesson: {
    objectives: [
      "Define excretion and distinguish it from egestion",
      "Name the excretory organs and their products",
      "Explain how sweating helps to control body temperature",
    ],
    explanation: [
      "Excretion is the removal from the body of waste products made by the body's own cells. If wastes such as urea and carbon dioxide were left to build up, they would poison us. Egestion is different: it is the removal of undigested food, as faeces, that never entered the body cells.",
      "Several organs excrete. The kidneys remove urea, extra water and salts as urine. The lungs remove carbon dioxide and water vapour when we breathe out. The skin removes sweat, which contains water, salts and a little urea. The liver does not excrete to the outside, but it breaks down extra amino acids to form urea, which the blood takes to the kidneys, and it makes bile pigments from old red blood cells, which leave in faeces.",
      "Sweating also controls body temperature. A healthy body stays near 37 degrees Celsius. When we are hot, sweat glands release sweat onto the skin. As the sweat evaporates it takes heat from the skin, which cools the body. Blood vessels near the skin also widen to lose heat. When we are cold we sweat less and the skin hairs and vessels help to keep heat in.",
      "The picture shows the main excretory organs. Kidneys, ureters and bladder form the urinary system, while the skin and lungs excrete through the body surface and breathing.",
    ],
    keyFacts: [
      {
        title: "Excretion",
        statement: "Removal of metabolic wastes made by the body's cells.",
      },
      {
        title: "Egestion",
        statement:
          "Removal of undigested food (faeces) from the body through the anus.",
      },
      {
        title: "Lungs",
        statement: "The lungs excrete carbon dioxide and water vapour.",
      },
    ],
    workedExample: {
      problem:
        "A footballer plays a match in Kisumu on a hot afternoon and sweats heavily. Explain how the sweat helps him.",
      diagram: sweatFlow,
      steps: [
        "Hard exercise and a hot day raise his body temperature.",
        "Sweat glands release sweat onto the skin.",
        "The sweat evaporates, taking heat energy from the skin.",
        "The skin and blood cool, so his temperature stays near 37 degrees Celsius.",
      ],
      answer:
        "Sweat evaporates and takes heat from the skin, cooling the body.",
    },
    commonMistakes: [
      "Saying faeces are excreted; they are egested because they are undigested food",
      "Forgetting that the lungs and skin are excretory organs",
      "Saying the liver makes urine; it forms urea, and the kidneys make urine",
    ],
    realLifeLink:
      "Athletes in Iten and Eldoret drink water during hard training because sweating loses water and salts that must be replaced.",
    diagrams: [excretoryImg, exVsEgTable, excretionTable, sweatFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Excretion",
      statement: "The removal of waste products of metabolism from the body.",
    },
    {
      kind: "definition",
      title: "Egestion",
      statement:
        "The removal of undigested food from the body through the anus.",
    },
    {
      kind: "principle",
      title: "Temperature control",
      statement:
        "Sweat evaporating from the skin removes heat and cools the body.",
    },
  ],
  questions: [
    vq({
      key: "sci7-excr-1",
      difficulty: "foundation",
      prompt: "Which organ excretes carbon dioxide and water vapour?",
      diagram: excretoryImg,
      answer: mcq(["Kidneys", "Lungs", "Skin", "Liver"], 1),
      finalAnswer: "Lungs",
      steps: [
        s(
          "We breathe out carbon dioxide and water vapour",
          "The lungs are the organs of breathing.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-excr-2",
      difficulty: "foundation",
      prompt:
        "Name the process that removes undigested food from the body as faeces.",
      answer: {
        type: "text",
        accepted: ["egestion", "defecation", "egestion."],
      },
      finalAnswer: "Egestion",
      steps: [
        s(
          "Undigested food never entered the body cells",
          "So its removal is egestion, not excretion.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-excr-3",
      difficulty: "standard",
      prompt:
        "In the flow chart on sweating, which process is missing at the step marked ?",
      diagram: sweatFlowMissing,
      answer: mcq(
        [
          "Sweat freezes on the skin",
          "Sweat evaporates and takes heat from the skin",
          "Sweat is absorbed back",
          "Sweat turns into urine",
        ],
        1,
      ),
      finalAnswer: "Sweat evaporates and takes heat from the skin",
      steps: [
        s(
          "Sweat is released and then heat is lost",
          "Something must link them.",
          "M1",
        ),
        s(
          "Evaporation of sweat removes heat from the skin",
          "This causes the cooling.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-excr-4",
      difficulty: "standard",
      prompt: "Use the table. What is the excretory product of the kidneys?",
      diagram: excretionTable,
      answer: mcq(["Sweat", "Urine", "Carbon dioxide", "Faeces"], 1),
      finalAnswer: "Urine",
      steps: [
        s(
          "The kidneys filter blood and make urine",
          "Urine carries urea, water and salts.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-excr-5",
      difficulty: "standard",
      prompt:
        "Use the excretion and egestion table. Which statement is correct?",
      diagram: exVsEgTable,
      answer: mcq(
        [
          "Faeces are an excretory product",
          "Urea is removed by egestion",
          "Urea is excreted and faeces are egested",
          "Both processes remove cell waste",
        ],
        2,
      ),
      finalAnswer: "Urea is excreted and faeces are egested",
      steps: [
        s(
          "Urea is made by cells, so removing it is excretion",
          "Table row 1.",
          "M1",
        ),
        s(
          "Faeces are undigested food, so removing them is egestion",
          "Table row 2.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-excr-6",
      difficulty: "advanced",
      prompt:
        "The liver forms urea from extra amino acids. Where does this urea go next to leave the body?",
      answer: mcq(
        [
          "It goes to the lungs and is breathed out",
          "It goes to the kidneys in the blood and leaves in urine",
          "It stays in the liver forever",
          "It is egested as faeces",
        ],
        1,
      ),
      finalAnswer: "To the kidneys in the blood, leaving in urine",
      steps: [
        s(
          "Urea dissolves in blood plasma",
          "The blood carries it away from the liver.",
          "M1",
        ),
        s(
          "The kidneys filter it out and it leaves in urine",
          "The liver itself does not excrete urea.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Urinary system and kidney care                                  */
/* ------------------------------------------------------------------ */

const kidney = makeConcept({
  slug: "urinary-system-and-kidney-care",
  title: "The urinary system, urine formation and kidney care",
  summary:
    "Name the parts of the urinary system, describe how urine is formed, and explain common kidney disorders and how to care for the kidneys.",
  lesson: {
    objectives: [
      "Name the parts of the urinary system and their functions",
      "Describe how urine is formed by filtration and reabsorption",
      "Describe kidney stones, kidney failure and dialysis, and how to care for the kidneys",
    ],
    explanation: [
      "The urinary system has two bean-shaped kidneys at the back of the abdomen. Each kidney receives blood through a renal artery and returns cleaned blood through a renal vein. Urine leaves each kidney by a tube called the ureter and is stored in the bladder. When the bladder is full, urine leaves through the urethra.",
      "Urine is made in two main steps. In filtration, blood is squeezed in the kidney and water, glucose, salts and urea pass into tiny kidney tubes while blood cells and large proteins stay in the blood. In reabsorption, all the glucose, most of the water and the useful salts are taken back into the blood. What remains is urine: water, urea and extra salts. If you drink little water, the urine is dark and small in amount. If you drink a lot, it is pale and plentiful.",
      "Kidney stones form when salts harden into small stones, which can cause severe pain when they block the ureter. Kidney failure happens when the kidneys can no longer clean the blood, so urea builds up. Such a patient may use dialysis. Blood is passed through a machine that removes urea and extra salts, and the cleaned blood is returned. A kidney transplant is another treatment.",
      "We can care for our kidneys by drinking enough clean water, avoiding too much salt, not holding urine for long, eating a balanced diet, treating infections early and going for medical check-ups. Taking medicine without a doctor's advice can also damage the kidneys.",
    ],
    keyFacts: [
      {
        title: "Path of urine",
        statement: "Kidney, ureter, bladder, urethra.",
      },
      {
        title: "Urine formation",
        statement:
          "Filtration removes water, glucose, salts and urea from the blood. Reabsorption takes back glucose, most water and useful salts.",
      },
      {
        title: "Dialysis",
        statement:
          "A machine that cleans the blood of a patient whose kidneys have failed.",
      },
    ],
    workedExample: {
      problem:
        "State the order in which urine passes through the parts of the urinary system after it is made.",
      diagram: urinePath,
      steps: [
        "Urine is made in the kidney.",
        "It flows down the ureter.",
        "It is stored in the bladder.",
        "It leaves the body through the urethra.",
      ],
      answer: "Kidney, ureter, bladder, urethra.",
    },
    commonMistakes: [
      "Mixing up the ureter (kidney to bladder) and the urethra (bladder to outside)",
      "Saying glucose is found in normal urine; it is reabsorbed into the blood",
      "Thinking the renal artery carries urine; it carries blood to the kidney",
    ],
    realLifeLink:
      "Kenyan hospitals such as Kenyatta National Hospital have dialysis units for patients with kidney failure. Drinking safe water every day helps to protect the kidneys.",
    diagrams: [urinePath, urineFormation, disordersTable, dialysisFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Filtration",
      statement:
        "Blood is squeezed in the kidney so that small molecules such as water, glucose, salts and urea leave the blood.",
    },
    {
      kind: "definition",
      title: "Reabsorption",
      statement:
        "The kidney takes all the glucose, most of the water and useful salts back into the blood.",
    },
    {
      kind: "principle",
      title: "Kidney care",
      statement:
        "Drink enough water and avoid too much salt to keep the kidneys healthy.",
    },
  ],
  questions: [
    vq({
      key: "sci7-kidney-1",
      difficulty: "foundation",
      prompt: "Which tube carries urine from the kidney to the bladder?",
      answer: mcq(["Urethra", "Ureter", "Renal artery", "Renal vein"], 1),
      finalAnswer: "Ureter",
      steps: [
        s(
          "The ureter joins each kidney to the bladder",
          "The urethra leads out of the bladder.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-kidney-2",
      difficulty: "foundation",
      prompt:
        "Name the organ that stores urine until it is passed out of the body.",
      answer: {
        type: "text",
        accepted: ["bladder", "the bladder", "urinary bladder"],
      },
      finalAnswer: "Bladder",
      steps: [
        s(
          "The bladder is a stretchy muscular bag",
          "It holds urine before it leaves through the urethra.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-kidney-3",
      difficulty: "standard",
      prompt:
        "In the flow chart of the path of urine, which organ is marked ? between the ureter and the urethra?",
      diagram: urinePathMissing,
      answer: mcq(["Bladder", "Renal vein", "Liver", "Skin"], 0),
      finalAnswer: "Bladder",
      steps: [
        s(
          "Urine flows from the ureter and is held before leaving",
          "Storage happens in one organ.",
          "M1",
        ),
        s("That organ is the bladder", "It empties into the urethra.", "A1"),
      ],
    }),
    vq({
      key: "sci7-kidney-4",
      difficulty: "standard",
      prompt:
        "Look at the flow chart on how urine is made. What process is missing at the step marked ?",
      diagram: urineFormationMissing,
      answer: mcq(["Digestion", "Reabsorption", "Respiration", "Ovulation"], 1),
      finalAnswer: "Reabsorption",
      steps: [
        s(
          "After filtration, useful substances such as glucose must be kept",
          "They are taken back into the blood.",
          "M1",
        ),
        s("This step is reabsorption", "What is left becomes urine.", "A1"),
      ],
    }),
    vq({
      key: "sci7-kidney-5",
      difficulty: "standard",
      prompt:
        "A patient's kidneys have failed. Which treatment cleans the blood using a machine?",
      diagram: dialysisFlow,
      answer: mcq(["Dialysis", "Vaccination", "Sweating", "Egestion"], 0),
      finalAnswer: "Dialysis",
      steps: [
        s(
          "Dialysis removes urea and extra salts from blood outside the body",
          "It does the work of the failed kidneys.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-kidney-6",
      difficulty: "advanced",
      prompt:
        "An adult passes about 1.5 litres of urine each day. How many litres is that in one week (7 days)?",
      answer: { type: "numeric", value: 10.5, tolerance: 0.01, unit: "litres" },
      finalAnswer: "10.5 litres",
      steps: [
        s(
          "Multiply the daily volume by the number of days",
          "$1.5 \\times 7$",
          "M1",
        ),
        s("$1.5 \\times 7 = 10.5$ litres", "Calculation.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

export const livingThings7: StrandSeed = {
  slug: "living-things-and-the-environment",
  title: "Living Things and the Environment",
  subStrands: [
    {
      slug: "human-reproductive-system",
      title: "Human Reproductive System",
      description:
        "Parts and functions of the male and female reproductive systems, puberty, the menstrual cycle and responsible decisions.",
      concepts: [repro, cycle],
    },
    {
      slug: "human-excretory-system",
      title: "Human Excretory System",
      description:
        "Excretion, excretory organs, the urinary system, urine formation, common disorders and kidney care.",
      concepts: [excr, kidney],
    },
  ],
};
