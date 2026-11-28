import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 3 Biology — expansion B                                   */
/* Covers: kidney and dialysis, liver functions, temperature and       */
/* osmoregulation, the nervous system, hormones, reproduction,        */
/* pathogens, immunity and disease, and ecosystem dynamics.            */
/* ------------------------------------------------------------------ */

const kidneyNephronAndDialysis = makeConcept({
  slug: "kidney-nephron-and-dialysis",
  title: "The kidney, nephron and dialysis",
  summary:
    "Describe the structure of the nephron, the processes of ultrafiltration and selective reabsorption, and the role of dialysis.",
  lesson: {
    objectives: [
      "Describe the structure of the nephron",
      "Explain ultrafiltration in the Bowman's capsule",
      "Explain selective reabsorption in the renal tubule",
      "Describe how the kidney regulates water balance and how dialysis works",
    ],
    explanation: [
      "Each kidney contains about one million nephrons — the functional units of the kidney. A nephron consists of the Bowman's capsule (which surrounds a ball of capillaries called the glomerulus), the proximal convoluted tubule, the loop of Henle, the distal convoluted tubule and the collecting duct. Blood enters the glomerulus under high pressure.",
      "Ultrafiltration occurs in the Bowman's capsule: the high blood pressure forces small molecules (water, glucose, amino acids, urea, salts) out of the glomerulus into the capsule space, while blood cells and large proteins remain in the blood. Selective reabsorption then occurs in the proximal convoluted tubule: useful substances such as all glucose, most water, amino acids and some salts are reabsorbed back into the blood. The remaining fluid — urine — contains urea, excess water and salts and passes to the bladder.",
      "The kidney regulates water balance through the hormone ADH (antidiuretic hormone). When the body is dehydrated, ADH makes the collecting ducts more permeable to water so more water is reabsorbed and less urine is produced. When well hydrated, less ADH is released and more dilute urine is produced. Dialysis is an artificial process that uses a machine to remove waste products from the blood of patients whose kidneys have failed.",
    ],
    keyFacts: [
      {
        title: "Nephron",
        statement:
          "The functional unit of the kidney; about one million per kidney.",
      },
      {
        title: "Glomerulus",
        statement:
          "A ball of capillaries inside the Bowman's capsule where ultrafiltration occurs.",
      },
      {
        title: "Ultrafiltration",
        statement:
          "High blood pressure forces small molecules out of the glomerulus into the Bowman's capsule.",
      },
      {
        title: "Selective reabsorption",
        statement:
          "Useful substances (all glucose, most water, amino acids) are reabsorbed from the tubule back into the blood.",
      },
      {
        title: "ADH",
        statement:
          "Antidiuretic hormone from the pituitary; makes collecting ducts permeable to water to conserve water.",
      },
      {
        title: "Dialysis",
        statement:
          "Artificial filtration of blood to remove waste products when kidneys fail.",
      },
    ],
    workedExample: {
      problem:
        "A patient with kidney failure must have dialysis twice a week. Explain what dialysis does and why it is needed.",
      steps: [
        "Failed kidneys cannot filter blood or produce urine.",
        "Waste products such as urea accumulate in the blood.",
        "The dialysis machine filters the blood across a semi-permeable membrane, removing wastes and excess water.",
      ],
      answer:
        "Dialysis replaces kidney function by artificially removing waste products and excess water from the blood.",
    },
    commonMistakes: [
      "Thinking urine is produced in the bladder — it is produced in the nephrons and only stored in the bladder",
      "Saying glucose appears in urine normally — all glucose is reabsorbed in a healthy kidney",
      "Confusing ultrafiltration (in Bowman's capsule) with selective reabsorption (in the tubule)",
      "Thinking dialysis cures kidney failure — it only replaces the function temporarily",
    ],
    realLifeLink:
      "People who donate a kidney can live normally with one kidney because the remaining kidney compensates by filtering more blood; dialysis patients must limit fluid and potassium intake.",
  },
  principles: [
    {
      kind: "definition",
      title: "Nephron",
      statement:
        "The microscopic functional unit of the kidney that filters blood and produces urine.",
    },
    {
      kind: "definition",
      title: "Ultrafiltration",
      statement:
        "The process by which high blood pressure forces small molecules from the glomerulus into the Bowman's capsule.",
    },
    {
      kind: "law",
      title: "Selective reabsorption",
      statement:
        "Useful substances are reabsorbed from the renal tubule back into the blood; wastes remain in urine.",
    },
    {
      kind: "definition",
      title: "Dialysis",
      statement:
        "An artificial process that filters waste products and excess water from the blood when the kidneys fail.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-kid-01",
      "foundation",
      "The functional unit of the kidney is the:",
      mcq(["Alveolus", "Nephron", "Neuron", "Villous"], 1),
      "Nephron",
      [
        "Each kidney contains about one million nephrons.",
        "Each nephron filters blood and makes urine.",
      ],
    ),
    q1(
      "kcbio3-b-kid-02",
      "foundation",
      "Ultrafiltration occurs in the:",
      mcq(
        ["Renal tubule", "Bowman's capsule", "Collecting duct", "Bladder"],
        1,
      ),
      "Bowman's capsule",
      [
        "The glomerulus inside the Bowman's capsule filters blood.",
        "High pressure forces small molecules out.",
      ],
    ),
    q1(
      "kcbio3-b-kid-03",
      "foundation",
      "The ball of capillaries inside the Bowman's capsule is called the:",
      mcq(
        ["Renal tubule", "Glomerulus", "Loop of Henle", "Collecting duct"],
        1,
      ),
      "Glomerulus",
      [
        "The glomerulus is a tuft of capillaries.",
        "It is where ultrafiltration happens.",
      ],
    ),
    q1(
      "kcbio3-b-kid-04",
      "foundation",
      "Selectively reabsorbed substances include:",
      mcq(
        [
          "Urea and excess salts only",
          "All glucose, most water and amino acids",
          "Blood cells and proteins",
          "Only urea",
        ],
        1,
      ),
      "All glucose, most water and amino acids",
      [
        "Useful substances are reabsorbed back into the blood.",
        "Glucose does not normally appear in urine.",
      ],
    ),
    q1(
      "kcbio3-b-kid-05",
      "foundation",
      "Urine is produced in the:",
      mcq(["Bladder", "Kidneys (nephrons)", "Ureters", "Urethra"], 1),
      "Kidneys (nephrons)",
      [
        "Nephrons filter blood and produce urine.",
        "The bladder only stores urine.",
      ],
    ),
    q1(
      "kcbio3-b-kid-06",
      "standard",
      "Ultrafiltration is driven by:",
      mcq(
        [
          "Osmosis",
          "High blood pressure in the glomerulus",
          "Active transport",
          "Diffusion alone",
        ],
        1,
      ),
      "High blood pressure in the glomerulus",
      [
        "Blood enters the glomerulus under high pressure.",
        "This pressure forces small molecules through the filter.",
      ],
    ),
    q1(
      "kcbio3-b-kid-07",
      "standard",
      "Which substances remain in the filtrate to become urine?",
      mcq(
        [
          "Glucose and amino acids",
          "Urea, excess water and excess salts",
          "Blood cells",
          "Large proteins",
        ],
        1,
      ),
      "Urea, excess water and excess salts",
      [
        "Useful substances are reabsorbed.",
        "Wastes and excess substances remain in urine.",
      ],
    ),
    q1(
      "kcbio3-b-kid-08",
      "standard",
      "ADH is produced by the:",
      mcq(["Adrenal gland", "Pituitary gland", "Thyroid gland", "Pancreas"], 1),
      "Pituitary gland",
      [
        "ADH (antidiuretic hormone) comes from the posterior pituitary.",
        "It regulates water reabsorption in the kidneys.",
      ],
    ),
    q1(
      "kcbio3-b-kid-09",
      "standard",
      "When the body is dehydrated, ADH makes the collecting ducts:",
      mcq(
        [
          "Less permeable to water",
          "More permeable to water",
          "Impermeable to urea",
          "Stop working",
        ],
        1,
      ),
      "More permeable to water",
      [
        "More water is reabsorbed back into the blood.",
        "Less urine is produced — urine becomes concentrated.",
      ],
    ),
    q1(
      "kcbio3-b-kid-10",
      "standard",
      "Dialysis is needed when:",
      mcq(
        [
          "The liver fails",
          "The kidneys fail",
          "The heart fails",
          "The lungs fail",
        ],
        1,
      ),
      "The kidneys fail",
      [
        "Kidney failure means wastes cannot be filtered.",
        "Dialysis replaces the kidney's filtering function.",
      ],
    ),
    q1(
      "kcbio3-b-kid-11",
      "standard",
      "In the nephron, the loop of Henle is important for:",
      mcq(
        [
          "Producing bile",
          "Concentrating urine by reabsorbing water",
          "Filtering blood cells",
          "Making insulin",
        ],
        1,
      ),
      "Concentrating urine by reabsorbing water",
      [
        "The loop of Henle creates a salt gradient.",
        "Water is reabsorbed according to the body's needs.",
      ],
    ),
    bq({
      key: "kcbio3-b-kid-12",
      difficulty: "standard",
      prompt: "Describe the two main processes that occur in the nephron.",
      answer: text([
        "ultrafiltration in Bowman's capsule",
        "selective reabsorption in the renal tubule",
        "high pressure forces small molecules out; useful substances reabsorbed",
      ]),
      finalAnswer:
        "Ultrafiltration in the Bowman's capsule forces small molecules out of the blood under high pressure; selective reabsorption in the renal tubule returns useful substances (all glucose, most water, amino acids) to the blood, leaving urine.",
      steps: [
        [
          "Name the first process.",
          "Ultrafiltration occurs in the Bowman's capsule driven by high blood pressure.",
          "M1",
        ],
        [
          "Name the second process.",
          "Selective reabsorption occurs in the renal tubule.",
          "M1",
        ],
        [
          "Explain what each does.",
          "Ultrafiltration removes small molecules; reabsorption returns useful ones to blood.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-kid-13",
      "standard",
      "Which substance should NOT normally be found in urine?",
      mcq(["Urea", "Water", "Glucose", "Salts"], 2),
      "Glucose",
      [
        "All glucose is reabsorbed in a healthy kidney.",
        "Glucose in urine may indicate diabetes.",
      ],
    ),
    bq({
      key: "kcbio3-b-kid-14",
      difficulty: "advanced",
      prompt:
        "Explain the negative feedback control of ADH secretion when a person drinks a large amount of water.",
      answer: text([
        "blood water content rises osmoreceptors detect it",
        "ADH secretion decreases",
        "collecting ducts become less permeable more dilute urine produced",
      ]),
      finalAnswer:
        "Drinking water raises blood water content; osmoreceptors detect the change and signal the pituitary to reduce ADH secretion. With less ADH the collecting ducts become less permeable to water, so less water is reabsorbed and a larger volume of dilute urine is produced, restoring water balance.",
      steps: [
        ["Identify the stimulus and sensor."],
        ["Describe the hormonal response."],
        ["State the effect on urine."],
      ],
    }),
    q1(
      "kcbio3-b-kid-15",
      "advanced",
      "Distinguish between ultrafiltration and selective reabsorption.",
      text([
        "ultrafiltration is pressure-driven in Bowman's capsule",
        "selective reabsorption is in the tubule returning useful substances",
        "ultrafiltration is non-selective reabsorption is selective",
      ]),
      "Ultrafiltration occurs in the Bowman's capsule where high blood pressure forces small molecules (including useful ones) out of the blood — it is relatively non-selective. Selective reabsorption occurs in the renal tubule where specific useful substances such as all glucose, most water and amino acids are actively or passively reabsorbed back into the blood.",
      ["Define each process and its site.", "Compare selectivity."],
    ),
    bq({
      key: "kcbio3-b-kid-16",
      difficulty: "advanced",
      prompt:
        "A dialysis patient must follow a strict diet low in potassium and protein. Explain why.",
      answer: text([
        "dialysis cannot remove all wastes and excess substances",
        "high potassium can be dangerous to the heart",
        "protein breakdown produces urea which the failing kidneys cannot excrete",
      ]),
      finalAnswer:
        "Because the kidneys are failing and dialysis only partially replaces their function, excess potassium and urea can accumulate. High potassium levels can cause dangerous heart rhythms, and a high-protein diet produces more urea than the impaired kidneys (and dialysis) can remove, so intake must be restricted.",
      steps: [
        ["Explain incomplete waste removal."],
        ["Give the danger of potassium."],
        ["Link protein to urea."],
      ],
    }),
  ],
});

const liverFunctions = makeConcept({
  slug: "liver-functions",
  title: "Functions of the liver",
  summary:
    "Describe the roles of the liver in metabolism, detoxification, storage and the production of bile.",
  lesson: {
    objectives: [
      "List the functions of the liver",
      "Explain deamination and urea formation",
      "Describe the role of bile in digestion",
      "Explain how the liver stores and releases glucose and regulates blood composition",
    ],
    explanation: [
      "The liver is the largest gland and has many metabolic functions. It regulates blood glucose by converting excess glucose into glycogen (glycogenesis) and releasing glucose from glycogen when blood sugar falls (glycogenolysis). It stores glycogen, vitamins A, D and B12, and iron.",
      "The liver carries out deamination: excess amino acids are broken down, the amino group is removed and converted to urea (which is excreted by the kidneys), while the remaining keto acid is used for respiration or converted to fat or carbohydrate. The liver also detoxifies harmful substances such as alcohol and drugs by breaking them down into safer compounds.",
      "The liver produces bile, which is stored in the gall bladder and released into the small intestine. Bile emulsifies fats — breaking large fat droplets into smaller droplets — increasing the surface area for lipase action. Bile is alkaline and neutralises stomach acid. The liver also produces plasma proteins such as albumin and fibrinogen, and breaks down old red blood cells.",
    ],
    keyFacts: [
      {
        title: "Glycogenesis",
        statement:
          "Conversion of excess glucose into glycogen for storage in the liver.",
      },
      {
        title: "Glycogenolysis",
        statement:
          "Breakdown of stored glycogen into glucose when blood sugar falls.",
      },
      {
        title: "Deamination",
        statement:
          "Removal of the amino group from excess amino acids; the amino group becomes urea.",
      },
      {
        title: "Bile",
        statement:
          "Produced by the liver, stored in the gall bladder; emulsifies fats and neutralises acid.",
      },
      {
        title: "Detoxification",
        statement:
          "Breaking down harmful substances such as alcohol and drugs into safer compounds.",
      },
    ],
    workedExample: {
      problem:
        "After a meal rich in protein, why does the level of urea in the blood rise?",
      steps: [
        "Excess amino acids cannot be stored.",
        "The liver removes the amino groups by deamination.",
        "The amino groups are converted to urea, which is transported to the kidneys for excretion.",
      ],
      answer:
        "Deamination of excess amino acids produces urea, raising blood urea levels until the kidneys remove it.",
    },
    commonMistakes: [
      "Saying bile is produced by the gall bladder — it is produced by the liver and only stored in the gall bladder",
      "Thinking bile contains digestive enzymes — bile emulsifies fats but contains no enzymes",
      "Confusing glycogenesis (making glycogen) with glycogenolysis (breaking it down)",
      "Thinking the liver produces insulin — insulin is produced by the pancreas",
    ],
    realLifeLink:
      "Alcohol is detoxified by the liver at a fixed rate — this is why the body can only process about one unit of alcohol per hour, and why heavy drinking damages the liver.",
  },
  principles: [
    {
      kind: "definition",
      title: "Deamination",
      statement:
        "The removal of the amino group from an amino acid, producing urea and a keto acid.",
    },
    {
      kind: "definition",
      title: "Emulsification",
      statement:
        "The breaking of large fat droplets into smaller droplets by bile to increase surface area for enzyme action.",
    },
    {
      kind: "property",
      title: "Liver functions",
      statement:
        "The liver regulates blood glucose, stores glycogen and vitamins, produces bile and plasma proteins, detoxifies and deaminates amino acids.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-liv-01",
      "foundation",
      "The largest gland in the human body is the:",
      mcq(["Pancreas", "Liver", "Thyroid", "Pituitary"], 1),
      "Liver",
      [
        "The liver is the largest internal organ and gland.",
        "It has many metabolic functions.",
      ],
    ),
    q1(
      "kcbio3-b-liv-02",
      "foundation",
      "Bile is produced by the:",
      mcq(["Gall bladder", "Liver", "Pancreas", "Stomach"], 1),
      "Liver",
      [
        "The liver produces bile continuously.",
        "The gall bladder only stores and concentrates bile.",
      ],
    ),
    q1(
      "kcbio3-b-liv-03",
      "foundation",
      "Bile is stored in the:",
      mcq(["Liver", "Gall bladder", "Pancreas", "Duodenum"], 1),
      "Gall bladder",
      [
        "Bile is made in the liver but stored in the gall bladder.",
        "It is released into the small intestine when needed.",
      ],
    ),
    q1(
      "kcbio3-b-liv-04",
      "foundation",
      "Deamination is the process of:",
      mcq(
        [
          "Adding an amino group to a molecule",
          "Removing the amino group from an amino acid",
          "Breaking down glucose",
          "Making glycogen",
        ],
        1,
      ),
      "Removing the amino group from an amino acid",
      ["Deamination removes the -NH2 group.", "The amino group becomes urea."],
    ),
    q1(
      "kcbio3-b-liv-05",
      "foundation",
      "The main role of bile in digestion is to:",
      mcq(
        ["Digest proteins", "Emulsify fats", "Digest starch", "Kill bacteria"],
        1,
      ),
      "Emulsify fats",
      [
        "Bile breaks fat droplets into smaller droplets.",
        "This increases the surface area for lipase action.",
      ],
    ),
    q1(
      "kcbio3-b-liv-06",
      "standard",
      "The conversion of excess glucose into glycogen in the liver is called:",
      mcq(
        ["Glycogenolysis", "Glycogenesis", "Gluconeogenesis", "Deamination"],
        1,
      ),
      "Glycogenesis",
      [
        "Glycogenesis = making glycogen from glucose.",
        "It happens when blood sugar is high.",
      ],
    ),
    q1(
      "kcbio3-b-liv-07",
      "standard",
      "When blood sugar falls, the liver releases glucose by breaking down:",
      mcq(["Fat", "Glycogen", "Protein", "Bile"], 1),
      "Glycogen",
      [
        "Stored glycogen is broken down into glucose.",
        "This process is called glycogenolysis.",
      ],
    ),
    q1(
      "kcbio3-b-liv-08",
      "standard",
      "Urea is produced in the liver by:",
      mcq(
        [
          "Photosynthesis",
          "Deamination of amino acids",
          "Glycolysis",
          "Emulsification",
        ],
        1,
      ),
      "Deamination of amino acids",
      [
        "Excess amino acids are deaminated.",
        "The amino group is converted to urea.",
      ],
    ),
    q1(
      "kcbio3-b-liv-09",
      "standard",
      "Detoxification in the liver means:",
      mcq(
        [
          "Producing more bile",
          "Breaking down harmful substances into safer compounds",
          "Storing vitamins",
          "Making plasma proteins",
        ],
        1,
      ),
      "Breaking down harmful substances into safer compounds",
      [
        "Alcohol and drugs are detoxified by the liver.",
        "The products are excreted or used safely.",
      ],
    ),
    q1(
      "kcbio3-b-liv-10",
      "standard",
      "Bile is alkaline and helps digestion by:",
      mcq(
        [
          "Digesting proteins",
          "Neutralising stomach acid",
          "Breaking down starch",
          "Killing all bacteria",
        ],
        1,
      ),
      "Neutralising stomach acid",
      [
        "Bile is alkaline and neutralises acid from the stomach.",
        "It also emulsifies fats.",
      ],
    ),
    q1(
      "kcbio3-b-liv-11",
      "standard",
      "Plasma proteins such as albumin and fibrinogen are produced by the:",
      mcq(["Kidneys", "Liver", "Pancreas", "Spleen"], 1),
      "Liver",
      [
        "The liver synthesises most plasma proteins.",
        "Fibrinogen is needed for blood clotting.",
      ],
    ),
    bq({
      key: "kcbio3-b-liv-12",
      difficulty: "standard",
      prompt: "Describe the role of the liver in regulating blood glucose.",
      answer: text([
        "converts excess glucose to glycogen when blood sugar high",
        "breaks down glycogen to glucose when blood sugar low",
        "maintains a constant blood glucose level",
      ]),
      finalAnswer:
        "When blood glucose is high the liver converts excess glucose into glycogen (glycogenesis); when blood glucose falls it breaks down glycogen into glucose (glycogenolysis), keeping blood sugar constant.",
      steps: [
        [
          "Describe response to high blood sugar.",
          "Excess glucose is converted to glycogen and stored.",
          "M1",
        ],
        [
          "Describe response to low blood sugar.",
          "Glycogen is broken down into glucose released to blood.",
          "M1",
        ],
        [
          "State the overall role.",
          "The liver maintains a constant blood glucose level.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-liv-13",
      "standard",
      "The liver breaks down old red blood cells and:",
      mcq(
        [
          "Makes new white cells",
          "Stores iron from haemoglobin",
          "Produces bile only",
          "Makes platelets",
        ],
        1,
      ),
      "Stores iron from haemoglobin",
      [
        "Old RBCs are broken down in the liver.",
        "Iron is recovered and stored for reuse.",
      ],
    ),
    q1(
      "kcbio3-b-liv-14",
      "advanced",
      "Explain why a person with liver damage may bruise easily and bleed excessively.",
      text([
        "the liver produces fibrinogen needed for blood clotting",
        "damaged liver cannot make enough clotting factors",
        "blood does not clot properly leading to bleeding",
      ]),
      "The liver produces fibrinogen and other clotting factors. When the liver is damaged it cannot synthesise enough of these proteins, so blood clotting is impaired and the person bruises easily and bleeds excessively.",
      ["Identify the missing product.", "Link to clotting failure."],
    ),
    q1(
      "kcbio3-b-liv-15",
      "advanced",
      "Describe the fate of excess amino acids in the liver.",
      text([
        "amino group removed by deamination",
        "amino group converted to urea excreted by kidneys",
        "remaining keto acid used for respiration or converted to fat/carbohydrate",
      ]),
      "Excess amino acids are deaminated in the liver: the amino group is removed and converted into urea (excreted by the kidneys), while the remaining keto acid can be used directly in respiration or converted into fat or carbohydrate for storage.",
      [
        "Explain deamination.",
        "Describe the fate of the amino group and keto acid.",
      ],
    ),
    q1(
      "kcbio3-b-liv-16",
      "advanced",
      "Explain why bile does not digest fats itself but is essential for fat digestion.",
      text([
        "bile contains no digestive enzymes",
        "it emulsifies fats into smaller droplets",
        "increased surface area allows lipase to digest fats faster",
      ]),
      "Bile contains no digestive enzymes — it cannot chemically break down fats. Instead it emulsifies large fat droplets into many smaller droplets, greatly increasing the surface area available for the enzyme lipase to act on, so fat digestion proceeds much faster.",
      ["State bile's chemical nature.", "Explain the emulsification effect."],
    ),
  ],
});

const temperatureRegulation = makeConcept({
  slug: "temperature-regulation",
  title: "Temperature regulation",
  summary:
    "Explain how the body maintains a constant internal temperature through the hypothalamus, skin, sweating, shivering and behavioural responses.",
  lesson: {
    objectives: [
      "State the normal human body temperature and the concept of homeostasis",
      "Describe responses to overheating",
      "Describe responses to cold",
      "Explain the role of the hypothalamus in thermoregulation",
    ],
    explanation: [
      "The human body maintains an internal temperature of about 37°C, controlled by the hypothalamus in the brain. Temperature receptors in the skin and the hypothalamus detect changes and trigger responses that return the temperature to normal — a negative feedback system.",
      "When the body is too hot: blood vessels near the skin dilate (vasodilation) to increase blood flow and heat loss; sweat glands produce sweat which evaporates and cools the body; hairs lie flat; behavioural responses include moving to shade, removing clothing and drinking cool water. When the body is too cold: blood vessels constrict (vasoconstriction) to reduce heat loss; skeletal muscles shiver to generate heat; hairs stand up (piloerection) trapping an insulating air layer; behavioural responses include putting on clothes, exercising and seeking warmth.",
      "The hypothalamus acts as the body's thermostat: it compares the actual temperature with the set point and coordinates the responses through nerves and hormones (such as adrenaline). This keeps the internal temperature within narrow limits so enzymes function optimally.",
    ],
    keyFacts: [
      {
        title: "Normal body temperature",
        statement: "About 37°C (98.6°F), maintained by homeostasis.",
      },
      {
        title: "Thermoregulation centre",
        statement: "The hypothalamus in the brain acts as the thermostat.",
      },
      {
        title: "Vasodilation",
        statement:
          "Widening of skin blood vessels to increase heat loss when hot.",
      },
      {
        title: "Vasoconstriction",
        statement:
          "Narrowing of skin blood vessels to reduce heat loss when cold.",
      },
      {
        title: "Sweating",
        statement: "Evaporation of sweat cools the body surface.",
      },
      {
        title: "Shivering",
        statement:
          "Rapid involuntary muscle contractions that generate heat when cold.",
      },
    ],
    workedExample: {
      problem:
        "Explain what happens to the skin blood vessels and sweat glands when a person moves from a cold room into hot sunshine.",
      steps: [
        "Body temperature begins to rise.",
        "Hypothalamus triggers vasodilation and sweating.",
        "More blood flows to the skin surface and sweat evaporates, cooling the body.",
      ],
      answer:
        "Blood vessels dilate and sweat glands become active to increase heat loss.",
    },
    commonMistakes: [
      "Saying the hypothalamus is in the cerebrum — it is below the cerebrum, at the base of the brain",
      "Confusing vasodilation (hot) with vasoconstriction (cold)",
      "Thinking sweating cools by adding cold water — it cools by evaporation",
      "Saying fever is the same as normal thermoregulation — fever is a raised set-point",
    ],
    realLifeLink:
      "On a hot day you feel thirsty because sweating loses water; athletes drink fluids to replace sweat and avoid heat stroke, which occurs when thermoregulation fails.",
  },
  principles: [
    {
      kind: "definition",
      title: "Thermoregulation",
      statement:
        "The maintenance of a constant internal body temperature by physiological and behavioural responses.",
    },
    {
      kind: "definition",
      title: "Vasodilation",
      statement:
        "Widening of blood vessels near the skin surface to increase heat loss.",
    },
    {
      kind: "definition",
      title: "Vasoconstriction",
      statement:
        "Narrowing of blood vessels near the skin surface to reduce heat loss.",
    },
    {
      kind: "law",
      title: "Negative feedback in thermoregulation",
      statement:
        "Responses are activated when temperature deviates from the set point and switched off when it returns to normal.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-temp-01",
      "foundation",
      "The normal human body temperature is about:",
      mcq(["30°C", "37°C", "40°C", "45°C"], 1),
      "37°C",
      [
        "Normal body temperature is about 37°C.",
        "It is maintained by homeostasis.",
      ],
    ),
    q1(
      "kcbio3-b-temp-02",
      "foundation",
      "The part of the brain that acts as the body's thermostat is the:",
      mcq(["Cerebrum", "Cerebellum", "Hypothalamus", "Medulla"], 2),
      "Hypothalamus",
      [
        "The hypothalamus controls temperature, hunger and thirst.",
        "It sits at the base of the brain.",
      ],
    ),
    q1(
      "kcbio3-b-temp-03",
      "foundation",
      "When the body is too hot, blood vessels near the skin:",
      mcq(["Constrict", "Dilate", "Burst", "Stop working"], 1),
      "Dilate",
      [
        "Vasodilation increases blood flow to the skin.",
        "More heat is lost to the surroundings.",
      ],
    ),
    q1(
      "kcbio3-b-temp-04",
      "foundation",
      "When the body is too cold, blood vessels near the skin:",
      mcq(["Dilate", "Constrict", "Expand", "Pulsate"], 1),
      "Constrict",
      [
        "Vasoconstriction reduces blood flow to the skin.",
        "Less heat is lost to the surroundings.",
      ],
    ),
    q1(
      "kcbio3-b-temp-05",
      "foundation",
      "Sweat cools the body by:",
      mcq(
        [
          "Adding cold water to the skin",
          "Evaporation",
          "Blocking sunlight",
          "Insulating the body",
        ],
        1,
      ),
      "Evaporation",
      [
        "Evaporation of sweat takes heat from the skin.",
        "This lowers body temperature.",
      ],
    ),
    q1(
      "kcbio3-b-temp-06",
      "standard",
      "Shivering helps to warm the body because it:",
      mcq(
        [
          "Produces sweat",
          "Generates heat through muscle contraction",
          "Dilates blood vessels",
          "Traps air in fur",
        ],
        1,
      ),
      "Generates heat through muscle contraction",
      [
        "Rapid involuntary muscle contractions release heat.",
        "This is a response to cold.",
      ],
    ),
    q1(
      "kcbio3-b-temp-07",
      "standard",
      "When it is hot, hairs on the skin:",
      mcq(["Stand up", "Lie flat", "Fall out", "Change colour"], 1),
      "Lie flat",
      [
        "Flat hairs allow sweat to evaporate freely.",
        "Standing hairs trap air for insulation when cold.",
      ],
    ),
    q1(
      "kcbio3-b-temp-08",
      "standard",
      "Piloerection (hairs standing up) helps conserve heat by:",
      mcq(
        [
          "Increasing sweat",
          "Trapping an insulating layer of air",
          "Dilating blood vessels",
          "Shivering",
        ],
        1,
      ),
      "Trapping an insulating layer of air",
      [
        "The trapped air acts as an insulator.",
        "This reduces heat loss when cold.",
      ],
    ),
    q1(
      "kcbio3-b-temp-09",
      "standard",
      "A behavioural response to heat is to:",
      mcq(
        [
          "Put on more clothes",
          "Move to a shady, cool place",
          "Exercise vigorously",
          "Drink hot drinks",
        ],
        1,
      ),
      "Move to a shady, cool place",
      [
        "Behavioural responses help reduce heat gain.",
        "Other responses include removing clothes and drinking cool water.",
      ],
    ),
    q1(
      "kcbio3-b-temp-10",
      "standard",
      "Thermoregulation is an example of:",
      mcq(
        [
          "Positive feedback",
          "Negative feedback homeostasis",
          "Hormonal control only",
          "Reflex action",
        ],
        1,
      ),
      "Negative feedback homeostasis",
      [
        "Responses act to return temperature to the set point.",
        "Once normal, the responses are switched off.",
      ],
    ),
    q1(
      "kcbio3-b-temp-11",
      "standard",
      "Fever (a raised body temperature) is caused by:",
      mcq(
        [
          "The hypothalamus lowering its set point",
          "The hypothalamus raising its set point during infection",
          "Failure of sweat glands",
          "Excess exercise",
        ],
        1,
      ),
      "The hypothalamus raising its set point during infection",
      [
        "During infection the set point is raised deliberately.",
        "The body then generates heat to reach the new set point.",
      ],
    ),
    bq({
      key: "kcbio3-b-temp-12",
      difficulty: "standard",
      prompt: "Describe three physiological responses of the body to cold.",
      answer: text([
        "vasoconstriction",
        "shivering",
        "piloerection",
        "reduced sweating",
      ]),
      finalAnswer:
        "In the cold, blood vessels near the skin constrict to reduce heat loss, skeletal muscles shiver to generate heat, and hairs stand up (piloerection) to trap an insulating air layer.",
      steps: [
        [
          "Name a vascular response.",
          "Vasoconstriction reduces blood flow to the skin.",
          "M1",
        ],
        [
          "Name a heat-generating response.",
          "Shivering produces heat through muscle contraction.",
          "M1",
        ],
        [
          "Name an insulating response.",
          "Piloerection traps air for insulation.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-temp-13",
      "standard",
      "The advantage of maintaining a constant body temperature is that:",
      mcq(
        [
          "It saves energy",
          "Enzymes work at their optimum temperature",
          "It prevents sweating",
          "It increases appetite",
        ],
        1,
      ),
      "Enzymes work at their optimum temperature",
      [
        "Metabolic enzymes function best near 37°C.",
        "Constant temperature ensures efficient metabolism.",
      ],
    ),
    q1(
      "kcbio3-b-temp-14",
      "advanced",
      "Explain how vasodilation helps to cool the body.",
      text([
        "blood vessels near the skin widen",
        "more warm blood flows close to the skin surface",
        "heat is lost to the surroundings by radiation and convection",
      ]),
      "When hot, arterioles near the skin dilate, allowing more warm blood to flow close to the surface. Heat is then lost to the cooler surroundings by radiation, convection and conduction, lowering body temperature.",
      ["Describe the vascular change.", "Explain how heat is lost."],
    ),
    q1(
      "kcbio3-b-temp-15",
      "advanced",
      "Why is sweating less effective as a cooling mechanism in a hot, humid environment?",
      text([
        "the air is already saturated with water vapour",
        "sweat cannot evaporate quickly",
        "without evaporation little heat is lost",
      ]),
      "In hot, humid conditions the air is nearly saturated with water vapour, so sweat cannot evaporate easily. Since cooling depends on evaporation, the body cannot lose heat effectively and the risk of heat stroke increases.",
      ["Explain the evaporation problem.", "Link to reduced cooling."],
    ),
    q1(
      "kcbio3-b-temp-16",
      "advanced",
      "Describe the role of the hypothalamus in thermoregulation.",
      text([
        "it acts as a thermostat detecting temperature changes",
        "it compares actual temperature with the set point",
        "it triggers responses via nerves and hormones to correct deviations",
      ]),
      "The hypothalamus contains temperature receptors and acts as the body's thermostat. It compares the actual temperature with the set point (about 37°C) and, when a deviation is detected, sends signals through nerves and hormones (such as adrenaline) to activate the appropriate responses — sweating, vasodilation, shivering or vasoconstriction — until the temperature returns to normal.",
      ["Describe the sensing role.", "Describe the coordinating role."],
    ),
  ],
});

const osmoregulation = makeConcept({
  slug: "osmoregulation",
  title: "Osmoregulation",
  summary:
    "Explain how the kidney and ADH maintain the water balance of the blood and the consequences of osmoregulatory failure.",
  lesson: {
    objectives: [
      "Define osmoregulation and osmosis",
      "Describe the role of ADH in water balance",
      "Explain the negative feedback mechanism of osmoregulation",
      "Describe the consequences of failure of osmoregulation",
    ],
    explanation: [
      "Osmoregulation is the control of the water and salt concentration of body fluids. Osmosis is the movement of water from a region of high water concentration (dilute solution) to a region of low water concentration (concentrated solution) through a partially permeable membrane. The kidney is the main osmoregulatory organ.",
      "When the body loses water (through sweating, breathing or urine), the blood becomes more concentrated. Osmoreceptors in the hypothalamus detect this and signal the pituitary to release more ADH. ADH makes the collecting ducts of the nephrons more permeable to water, so more water is reabsorbed into the blood and less urine is produced — the urine is concentrated. When the body has excess water, less ADH is released, the collecting ducts become less permeable, more water is lost in urine and the urine is dilute.",
      "This is a negative feedback system that keeps blood water potential within narrow limits. If osmoregulation fails — for example in diabetes insipidus (no ADH) or kidney failure — the body loses too much water, becomes dehydrated, blood pressure falls and cells shrivel; or it retains too much water, causing swelling and dilution of blood.",
    ],
    keyFacts: [
      {
        title: "Osmoregulation",
        statement:
          "The control of water and salt concentration in body fluids.",
      },
      {
        title: "Osmosis",
        statement:
          "Movement of water from high to low water concentration through a partially permeable membrane.",
      },
      {
        title: "Osmoreceptors",
        statement:
          "Receptors in the hypothalamus that detect changes in blood water concentration.",
      },
      {
        title: "ADH",
        statement:
          "Antidiuretic hormone; makes collecting ducts permeable to water to conserve water.",
      },
      {
        title: "Diabetes insipidus",
        statement:
          "A condition where lack of ADH causes excessive production of dilute urine and dehydration.",
      },
    ],
    workedExample: {
      problem:
        "A person sweats heavily on a hot day. Describe the hormonal response that prevents dehydration.",
      steps: [
        "Sweating lowers blood water content.",
        "Osmoreceptors detect the concentrated blood and trigger ADH release.",
        "Collecting ducts reabsorb more water, producing less concentrated urine.",
      ],
      answer:
        "ADH is released to increase water reabsorption in the kidneys, conserving body water.",
    },
    commonMistakes: [
      "Thinking ADH is produced by the kidney — it is produced by the pituitary and acts on the kidney",
      "Confusing osmosis (water movement) with diffusion (any substance)",
      "Thinking more ADH produces more urine — it produces less, more concentrated urine",
      "Saying diabetes insipidus is the same as diabetes mellitus — they are different conditions",
    ],
    realLifeLink:
      "Desert animals such as kangaroo rats produce very concentrated urine and dry faeces to conserve water; athletes drink electrolyte solutions to replace both water and salts lost in sweat.",
  },
  principles: [
    {
      kind: "definition",
      title: "Osmoregulation",
      statement:
        "The maintenance of a constant water and salt concentration in body fluids.",
    },
    {
      kind: "definition",
      title: "Osmosis",
      statement:
        "The net movement of water molecules from a region of high water concentration to a region of low water concentration across a partially permeable membrane.",
    },
    {
      kind: "law",
      title: "ADH negative feedback",
      statement:
        "Low blood water triggers ADH release, increasing water reabsorption; high blood water suppresses ADH, increasing water loss.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-osmo-01",
      "foundation",
      "Osmoregulation is the control of:",
      mcq(
        [
          "Body temperature",
          "Water and salt concentration in body fluids",
          "Blood sugar level",
          "Breathing rate",
        ],
        1,
      ),
      "Water and salt concentration in body fluids",
      [
        "Osmoregulation maintains water balance.",
        "It is controlled by ADH and the kidney.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-02",
      "foundation",
      "Osmosis is the movement of:",
      mcq(
        [
          "Solutes only",
          "Water across a partially permeable membrane",
          "Proteins",
          "Cells",
        ],
        1,
      ),
      "Water across a partially permeable membrane",
      [
        "Water moves from high to low water concentration.",
        "It occurs across partially permeable membranes.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-03",
      "foundation",
      "ADH stands for:",
      text(["antidiuretic hormone", "anti-diuretic hormone"]),
      "Antidiuretic hormone",
      [
        "ADH is a hormone from the pituitary.",
        "It controls water reabsorption in the kidney.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-04",
      "foundation",
      "When blood water content decreases, the amount of ADH released:",
      mcq(["Decreases", "Increases", "Stays the same", "Stops completely"], 1),
      "Increases",
      [
        "Low water triggers more ADH.",
        "ADH conserves water by increasing reabsorption.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-05",
      "standard",
      "Osmoreceptors that detect blood water concentration are located in the:",
      mcq(["Kidney", "Hypothalamus", "Pituitary", "Adrenal gland"], 1),
      "Hypothalamus",
      [
        "Osmoreceptors are in the hypothalamus.",
        "They signal the pituitary to release or withhold ADH.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-06",
      "standard",
      "When ADH levels are high, the collecting ducts become:",
      mcq(
        [
          "Less permeable to water",
          "More permeable to water",
          "Blocked",
          "Wider",
        ],
        1,
      ),
      "More permeable to water",
      [
        "More water is reabsorbed back into the blood.",
        "Less urine is produced and it is concentrated.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-07",
      "standard",
      "When a person drinks a large volume of water, urine produced will be:",
      mcq(
        [
          "Small in volume and concentrated",
          "Large in volume and dilute",
          "Absent",
          "Green",
        ],
        1,
      ),
      "Large in volume and dilute",
      [
        "Excess water suppresses ADH.",
        "Collecting ducts reabsorb less water → dilute urine.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-08",
      "standard",
      "Diabetes insipidus is caused by:",
      mcq(
        ["Too much insulin", "Lack of ADH", "Too much ADH", "Kidney stones"],
        1,
      ),
      "Lack of ADH",
      [
        "Without ADH the collecting ducts cannot reabsorb water.",
        "The person produces large volumes of dilute urine.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-09",
      "standard",
      "The main organ responsible for osmoregulation is the:",
      mcq(["Liver", "Kidney", "Heart", "Lung"], 1),
      "Kidney",
      [
        "The kidney controls water and salt balance.",
        "The loop of Henle and collecting ducts are key.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-10",
      "standard",
      "When blood becomes concentrated, water moves by osmosis from:",
      mcq(
        [
          "Blood into cells",
          "Cells into blood",
          "Blood into urine",
          "Urine into blood",
        ],
        1,
      ),
      "Cells into blood",
      [
        "Water moves from high water concentration (cells) to low (concentrated blood).",
        "This helps dilute the blood.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-11",
      "standard",
      "Sweating causes blood to become:",
      mcq(["More dilute", "More concentrated", "Frozen", "Alkaline"], 1),
      "More concentrated",
      [
        "Water is lost in sweat.",
        "The remaining blood has less water — more concentrated.",
      ],
    ),
    bq({
      key: "kcbio3-b-osmo-12",
      difficulty: "standard",
      prompt:
        "Explain the negative feedback mechanism that controls ADH release when the body is dehydrated.",
      answer: text([
        "dehydration concentrates the blood",
        "osmoreceptors detect change and trigger ADH release",
        "collecting ducts reabsorb more water producing concentrated urine",
      ]),
      finalAnswer:
        "Dehydration concentrates the blood; osmoreceptors in the hypothalamus detect this and signal the pituitary to release ADH; ADH makes the collecting ducts permeable to water so more water is reabsorbed and concentrated urine is produced.",
      steps: [
        [
          "Identify the stimulus.",
          "Blood water content falls; blood becomes concentrated.",
          "M1",
        ],
        [
          "Identify the sensors and hormone.",
          "Osmoreceptors trigger ADH release from the pituitary.",
          "M1",
        ],
        [
          "Describe the effect.",
          "Collecting ducts reabsorb more water; urine volume decreases.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-osmo-13",
      "advanced",
      "Explain why urine becomes more concentrated when a person sweats a lot.",
      text([
        "sweating lowers blood water content",
        "ADH release increases",
        "more water is reabsorbed in the collecting ducts",
      ]),
      "Heavy sweating reduces blood water content; osmoreceptors detect the concentrated blood and trigger ADH release. ADH increases the permeability of the collecting ducts to water, so more water is reabsorbed into the blood and less water is lost in urine — producing small volumes of concentrated urine.",
      ["Trace the stimulus to the hormone.", "Explain the effect on urine."],
    ),
    q1(
      "kcbio3-b-osmo-14",
      "advanced",
      "Describe the consequences of osmoregulatory failure in a person with untreated kidney failure.",
      text([
        "excess water and salts accumulate in the blood",
        "blood becomes diluted swelling occurs",
        "wastes such as urea accumulate causing uraemia",
      ]),
      "If osmoregulation fails, excess water and salts are not excreted, diluting the blood and causing swelling (oedema). Wastes such as urea also accumulate, leading to uraemia, electrolyte imbalance and potentially fatal complications without dialysis.",
      ["Describe water/salt consequences.", "Describe waste accumulation."],
    ),
    q1(
      "kcbio3-b-osmo-15",
      "advanced",
      "Distinguish between the roles of osmosis and active transport in the kidney nephron.",
      text([
        "osmosis moves water down its water-potential gradient",
        "active transport moves salts and glucose against gradients using energy",
        "both occur in the nephron for different substances",
      ]),
      "Osmosis moves water passively across membranes from high to low water concentration — this occurs in the collecting ducts under ADH control. Active transport uses energy (ATP) to move substances such as salts and glucose against their concentration gradients — this occurs mainly in the proximal convoluted tubule during selective reabsorption.",
      [
        "Define osmosis in the kidney.",
        "Define active transport in the kidney.",
      ],
    ),
    q1(
      "kcbio3-b-osmo-16",
      "advanced",
      "Explain how the loop of Henle contributes to the production of concentrated urine.",
      text([
        "it creates a salt gradient in the medulla",
        "the ascending limb is impermeable to water but reabsorbs salts",
        "water is drawn out of the collecting duct by osmosis",
      ]),
      "The loop of Henle establishes a high salt concentration in the medulla of the kidney. The ascending limb actively pumps salts out but is impermeable to water. When urine passes through the collecting duct, water moves out by osmosis into the salty medulla (when ADH makes the duct permeable), concentrating the urine.",
      ["Describe the salt gradient.", "Explain the water movement."],
    ),
  ],
});

const nervousSystem = makeConcept({
  slug: "nervous-system-detail",
  title: "The nervous system",
  summary:
    "Describe the structure of neurones, the transmission of nerve impulses, the reflex arc and the organisation of the central and peripheral nervous systems.",
  lesson: {
    objectives: [
      "Describe the structure of a neurone",
      "Explain how nerve impulses are transmitted",
      "Describe the reflex arc",
      "Distinguish between the CNS and PNS and name parts of the brain",
    ],
    explanation: [
      "A neurone is a nerve cell specialised for transmitting impulses. It consists of the cell body (containing the nucleus), dendrites (which receive impulses and pass them to the cell body), the axon (which carries impulses away from the cell body) and axon terminals (which pass the impulse to the next neurone or effector). Many axons are surrounded by a myelin sheath that speeds up conduction.",
      "A nerve impulse is an electrical signal that travels along the axon. At a synapse — the junction between two neurones — the impulse causes the release of a chemical transmitter (neurotransmitter) such as acetylcholine, which diffuses across the synaptic cleft and triggers the next impulse. This ensures impulses travel in one direction.",
      "The reflex arc is a rapid, automatic response that does not involve the brain. It consists of a receptor → sensory neurone → relay neurone (in the spinal cord) → motor neurone → effector (muscle or gland). For example, touching a hot object causes immediate withdrawal of the hand.",
      "The nervous system is divided into the central nervous system (CNS: brain and spinal cord) which processes information, and the peripheral nervous system (PNS: cranial and spinal nerves) which carries impulses to and from the CNS. The brain has parts including the cerebrum (thinking, memory, voluntary actions), cerebellum (balance and coordination) and medulla oblongata (involuntary functions like breathing).",
    ],
    keyFacts: [
      {
        title: "Neurone",
        statement:
          "A nerve cell with cell body, dendrites, axon and axon terminals.",
      },
      {
        title: "Synapse",
        statement:
          "The junction between two neurones where neurotransmitters carry the impulse.",
      },
      {
        title: "Reflex arc",
        statement:
          "Receptor → sensory neurone → relay neurone → motor neurone → effector.",
      },
      {
        title: "CNS",
        statement:
          "Central nervous system: brain and spinal cord — processes information.",
      },
      {
        title: "PNS",
        statement:
          "Peripheral nervous system: cranial and spinal nerves — carries impulses.",
      },
      {
        title: "Myelin sheath",
        statement:
          "Fatty insulation around axons that speeds up nerve impulse conduction.",
      },
    ],
    workedExample: {
      problem:
        "A person touches a hot plate and immediately withdraws their hand. Name the structures involved in this reflex action in order.",
      steps: [
        "Heat is detected by receptors in the skin.",
        "Impulse travels via sensory neurone to the spinal cord.",
        "Relay neurone passes it to a motor neurone which signals the muscle to contract.",
      ],
      answer:
        "Receptor → sensory neurone → relay neurone → motor neurone → effector muscle.",
    },
    commonMistakes: [
      "Thinking the brain is always involved in reflexes — reflexes are spinal and automatic",
      "Confusing sensory and motor neurones — sensory carry impulses TO the CNS, motor carry them AWAY",
      "Saying impulses travel by chemicals along the axon — chemicals are only used at synapses",
      "Forgetting the relay neurone — it connects sensory and motor neurones in the spinal cord",
    ],
    realLifeLink:
      "When you touch a hot pan, the reflex makes you withdraw your hand before you even feel the pain — the brain processes the pain after the reflex has already protected you.",
  },
  principles: [
    {
      kind: "definition",
      title: "Neurone",
      statement:
        "A specialised cell that transmits nerve impulses; consists of cell body, dendrites, axon and axon terminals.",
    },
    {
      kind: "definition",
      title: "Synapse",
      statement:
        "The junction between two neurones where a chemical transmitter passes the impulse across a small gap.",
    },
    {
      kind: "definition",
      title: "Reflex arc",
      statement:
        "The pathway of a rapid automatic response: receptor → sensory neurone → relay neurone → motor neurone → effector.",
    },
    {
      kind: "property",
      title: "CNS and PNS",
      statement:
        "The CNS (brain and spinal cord) processes information; the PNS (nerves) carries impulses to and from the CNS.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-nerv-01",
      "foundation",
      "The basic structural and functional unit of the nervous system is the:",
      mcq(["Muscle cell", "Neurone", "Red blood cell", "Epithelial cell"], 1),
      "Neurone",
      [
        "Neurones transmit nerve impulses.",
        "They are specialised cells with long processes.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-02",
      "foundation",
      "The part of a neurone that receives impulses and passes them to the cell body is the:",
      mcq(["Axon", "Dendrite", "Axon terminal", "Myelin sheath"], 1),
      "Dendrite",
      [
        "Dendrites receive impulses from other neurones.",
        "The axon carries impulses away from the cell body.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-03",
      "foundation",
      "The long fibre that carries impulses away from the neurone cell body is the:",
      mcq(["Dendrite", "Axon", "Synapse", "Node of Ranvier"], 1),
      "Axon",
      [
        "The axon conducts impulses away from the cell body.",
        "It may be covered by a myelin sheath.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-04",
      "foundation",
      "The junction between two neurones is called the:",
      mcq(["Axon", "Synapse", "Dendrite", "Ganglion"], 1),
      "Synapse",
      [
        "At the synapse a chemical transmitter carries the impulse.",
        "This ensures one-way transmission.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-05",
      "foundation",
      "The central nervous system consists of the:",
      mcq(
        [
          "Brain only",
          "Spinal cord only",
          "Brain and spinal cord",
          "All nerves",
        ],
        2,
      ),
      "Brain and spinal cord",
      ["The CNS processes information.", "The PNS consists of the nerves."],
    ),
    q1(
      "kcbio3-b-nerv-06",
      "standard",
      "Neurotransmitters are released at the synapse from the:",
      mcq(["Cell body", "Axon terminals", "Dendrites", "Myelin sheath"], 1),
      "Axon terminals",
      [
        "Axon terminals release chemicals like acetylcholine.",
        "They diffuse across the synaptic cleft.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-07",
      "standard",
      "The myelin sheath speeds up nerve impulses by:",
      mcq(
        [
          "Producing more neurotransmitters",
          "Insulating the axon so impulses jump between nodes",
          "Making the axon longer",
          "Increasing the cell body size",
        ],
        1,
      ),
      "Insulating the axon so impulses jump between nodes",
      [
        "The myelin sheath allows saltatory conduction.",
        "Impulses jump from node to node.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-08",
      "standard",
      "In a reflex arc, the relay neurone is found in the:",
      mcq(["Brain", "Spinal cord", "Muscle", "Skin"], 1),
      "Spinal cord",
      [
        "The relay neurone connects sensory and motor neurones.",
        "It is located in the spinal cord grey matter.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-09",
      "standard",
      "The part of the brain responsible for balance and coordination is the:",
      mcq(["Cerebrum", "Cerebellum", "Medulla oblongata", "Hypothalamus"], 1),
      "Cerebellum",
      [
        "The cerebellum coordinates movement and balance.",
        "Damage causes uncoordinated movement.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-10",
      "standard",
      "The medulla oblongata controls:",
      mcq(
        [
          "Thinking and memory",
          "Involuntary functions like breathing and heart rate",
          "Vision",
          "Speech",
        ],
        1,
      ),
      "Involuntary functions like breathing and heart rate",
      [
        "The medulla is in the brainstem.",
        "It controls vital involuntary processes.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-11",
      "standard",
      "Sensory neurones carry impulses:",
      mcq(
        [
          "From the CNS to effectors",
          "From receptors to the CNS",
          "Between muscles",
          "From the brain to the skin only",
        ],
        1,
      ),
      "From receptors to the CNS",
      [
        "Sensory neurones carry impulses towards the CNS.",
        "Motor neurones carry impulses away to effectors.",
      ],
    ),
    bq({
      key: "kcbio3-b-nerv-12",
      difficulty: "standard",
      prompt:
        "Describe the pathway of a reflex action when a person touches a hot object.",
      answer: text([
        "receptor detects heat",
        "sensory neurone to spinal cord",
        "relay neurone to motor neurone",
        "motor neurone to muscle causing withdrawal",
      ]),
      finalAnswer:
        "Heat receptors in the skin detect the stimulus; a sensory neurone carries the impulse to the spinal cord; a relay neurone passes it to a motor neurone which signals the muscle to contract, withdrawing the hand — all without the brain.",
      steps: [
        [
          "Identify the receptor and first neurone.",
          "Receptors detect heat; sensory neurone carries impulse to spinal cord.",
          "M1",
        ],
        [
          "Identify the relay and motor neurones.",
          "Relay neurone in spinal cord connects to motor neurone.",
          "M1",
        ],
        [
          "Identify the effector and result.",
          "Motor neurone signals muscle to contract; hand withdraws.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-nerv-13",
      "standard",
      "The peripheral nervous system consists of:",
      mcq(
        [
          "Brain and spinal cord",
          "Cranial and spinal nerves",
          "Only spinal nerves",
          "Only cranial nerves",
        ],
        1,
      ),
      "Cranial and spinal nerves",
      [
        "The PNS carries impulses between body and CNS.",
        "It includes 12 pairs of cranial nerves and 31 pairs of spinal nerves.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-14",
      "advanced",
      "Explain why impulses at a synapse travel in only one direction.",
      text([
        "neurotransmitters are released only from axon terminals",
        "receptors for the transmitter are only on the next neurone",
        "the chemical diffuses across the cleft one way",
      ]),
      "Neurotransmitters are released only from the axon terminals of the presynaptic neurone and diffuse across the synaptic cleft to receptors on the postsynaptic neurone. Since receptors are only on one side, the impulse can only pass in one direction — from the axon terminal to the next cell body or dendrite.",
      [
        "Identify where transmitter is released.",
        "Identify where receptors are located.",
      ],
    ),
    q1(
      "kcbio3-b-nerv-15",
      "advanced",
      "Distinguish between a sensory neurone and a motor neurone.",
      text([
        "sensory carries impulses to the CNS",
        "motor carries impulses away from the CNS to effectors",
        "sensory has receptor endings motor has effector endings",
      ]),
      "Sensory neurones carry impulses from receptors towards the central nervous system; motor neurones carry impulses away from the CNS to effectors (muscles or glands). Sensory neurones have receptor endings while motor neurones have effector endings.",
      ["State direction of each.", "Relate to receptor/effector endings."],
    ),
    q1(
      "kcbio3-b-nerv-16",
      "advanced",
      "Explain why reflex actions are faster than voluntary actions.",
      text([
        "reflex arc does not go through the brain",
        "the pathway is shorter through the spinal cord",
        "fewer synapses are involved",
      ]),
      "Reflex actions use a spinal reflex arc that bypasses the brain, so the pathway is shorter and involves fewer synapses; impulses travel directly from receptor to effector via the spinal cord, making the response much faster than voluntary actions which must be processed by the cerebrum.",
      ["Identify the shorter pathway.", "Explain the speed advantage."],
    ),
  ],
});

const hormonesEndocrine = makeConcept({
  slug: "hormones-endocrine",
  title: "Hormones and the endocrine system",
  summary:
    "Describe the endocrine glands, the hormones they produce and how hormones regulate body functions through feedback mechanisms.",
  lesson: {
    objectives: [
      "Define hormones and endocrine glands",
      "Name the major endocrine glands and their hormones",
      "Explain how insulin and glucagon regulate blood sugar",
      "Describe negative feedback in hormonal control",
    ],
    explanation: [
      "Hormones are chemical messengers produced by endocrine glands and released directly into the blood. Unlike nerves, hormones travel throughout the body but only affect target cells that have specific receptors for them. Endocrine glands include the pituitary (master gland), thyroid, adrenal, pancreas (islets of Langerhans), ovaries and testes.",
      "The pituitary produces growth hormone, TSH, ACTH and ADH. The thyroid produces thyroxine which controls metabolic rate. The adrenal glands produce adrenaline (the 'fight or flight' hormone) and aldosterone. The pancreas produces insulin and glucagon which regulate blood sugar. The ovaries produce oestrogen and progesterone; the testes produce testosterone.",
      "Blood sugar regulation is a classic example of negative feedback. When blood glucose rises after a meal, the pancreas releases insulin, which makes cells take up glucose and the liver convert it to glycogen — lowering blood sugar. When blood glucose falls, the pancreas releases glucagon, which makes the liver break down glycogen into glucose — raising blood sugar. Hormonal control is slower than nervous control but longer-lasting.",
    ],
    keyFacts: [
      {
        title: "Hormone",
        statement:
          "A chemical messenger produced by an endocrine gland and carried in the blood to target cells.",
      },
      {
        title: "Insulin",
        statement:
          "Produced by the pancreas; lowers blood glucose by promoting glucose uptake and glycogen formation.",
      },
      {
        title: "Glucagon",
        statement:
          "Produced by the pancreas; raises blood glucose by stimulating glycogen breakdown in the liver.",
      },
      {
        title: "Adrenaline",
        statement:
          "Produced by the adrenal glands; prepares the body for fight or flight — increases heart rate, glucose release and alertness.",
      },
      {
        title: "Thyroxine",
        statement:
          "Produced by the thyroid gland; controls the rate of metabolism.",
      },
      {
        title: "Pituitary gland",
        statement: "The 'master gland' that controls other endocrine glands.",
      },
    ],
    workedExample: {
      problem:
        "After eating a sugary meal, blood glucose rises. Describe the hormonal response that restores normal levels.",
      steps: [
        "Pancreas detects high blood glucose.",
        "Insulin is released into the blood.",
        "Cells take up glucose and the liver converts glucose to glycogen, lowering blood sugar.",
      ],
      answer: "Insulin is released to lower blood glucose back to normal.",
    },
    commonMistakes: [
      "Thinking hormones act only on nearby cells — they travel in the blood to target cells anywhere in the body",
      "Confusing insulin (lowers sugar) with glucagon (raises sugar)",
      "Saying hormones are fast — they are slower but longer-lasting than nerve impulses",
      "Thinking the pituitary controls everything directly — it controls other glands which produce the hormones",
    ],
    realLifeLink:
      "Diabetics inject insulin because their pancreas cannot produce enough; athletes get an adrenaline rush before competition which increases heart rate and supplies extra glucose to muscles.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hormone",
      statement:
        "A chemical messenger produced by an endocrine gland, carried in the blood to target cells with specific receptors.",
    },
    {
      kind: "definition",
      title: "Endocrine gland",
      statement:
        "A ductless gland that releases hormones directly into the bloodstream.",
    },
    {
      kind: "law",
      title: "Negative feedback in hormonal control",
      statement:
        "When a hormone's effect is achieved, its secretion is reduced, preventing over-production.",
    },
    {
      kind: "property",
      title: "Hormones vs nerves",
      statement:
        "Hormones are slower but longer-lasting than nerve impulses and act on specific target cells.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-horm-01",
      "foundation",
      "Hormones are:",
      mcq(
        [
          "Nerve impulses",
          "Chemical messengers carried in the blood",
          "Digestive enzymes",
          "Blood cells",
        ],
        1,
      ),
      "Chemical messengers carried in the blood",
      [
        "Hormones are chemicals made by endocrine glands.",
        "They travel in the bloodstream to target cells.",
      ],
    ),
    q1(
      "kcbio3-b-horm-02",
      "foundation",
      "Endocrine glands release hormones directly into the:",
      mcq(["Ducts", "Bloodstream", "Stomach", "Skin"], 1),
      "Bloodstream",
      [
        "Endocrine glands are ductless.",
        "Exocrine glands release through ducts.",
      ],
    ),
    q1(
      "kcbio3-b-horm-03",
      "foundation",
      "Insulin is produced by the:",
      mcq(["Liver", "Pancreas", "Thyroid", "Adrenal gland"], 1),
      "Pancreas",
      [
        "Insulin comes from the islets of Langerhans in the pancreas.",
        "It lowers blood glucose.",
      ],
    ),
    q1(
      "kcbio3-b-horm-04",
      "foundation",
      "The hormone that raises blood glucose is:",
      mcq(["Insulin", "Glucagon", "Adrenaline", "Thyroxine"], 1),
      "Glucagon",
      [
        "Glucagon stimulates the liver to release glucose.",
        "It is produced by the pancreas.",
      ],
    ),
    q1(
      "kcbio3-b-horm-05",
      "foundation",
      "The 'fight or flight' hormone is:",
      mcq(["Insulin", "Adrenaline", "Thyroxine", "Oestrogen"], 1),
      "Adrenaline",
      [
        "Adrenaline prepares the body for emergency.",
        "It increases heart rate and blood glucose.",
      ],
    ),
    q1(
      "kcbio3-b-horm-06",
      "standard",
      "The gland known as the 'master gland' is the:",
      mcq(["Thyroid", "Pituitary", "Adrenal", "Pancreas"], 1),
      "Pituitary",
      [
        "The pituitary controls other endocrine glands.",
        "It produces growth hormone, TSH, ACTH and ADH.",
      ],
    ),
    q1(
      "kcbio3-b-horm-07",
      "standard",
      "Thyroxine, which controls metabolic rate, is produced by the:",
      mcq(["Thyroid gland", "Pituitary gland", "Adrenal gland", "Pancreas"], 0),
      "Thyroid gland",
      [
        "The thyroid produces thyroxine.",
        "Too little causes cretinism; too much causes hyperthyroidism.",
      ],
    ),
    q1(
      "kcbio3-b-horm-08",
      "standard",
      "When blood glucose rises after a meal, the pancreas releases:",
      mcq(["Glucagon", "Insulin", "Adrenaline", "Thyroxine"], 1),
      "Insulin",
      [
        "Insulin lowers blood glucose.",
        "It promotes glucose uptake by cells and glycogen formation in the liver.",
      ],
    ),
    q1(
      "kcbio3-b-horm-09",
      "standard",
      "When blood glucose falls between meals, the pancreas releases:",
      mcq(["Insulin", "Glucagon", "Adrenaline", "Oestrogen"], 1),
      "Glucagon",
      [
        "Glucagon raises blood glucose.",
        "It stimulates the liver to break down glycogen.",
      ],
    ),
    q1(
      "kcbio3-b-horm-10",
      "standard",
      "Hormones act only on cells that have:",
      mcq(
        [
          "Nuclei",
          "Specific receptors for that hormone",
          "Cell walls",
          "Mitochondria",
        ],
        1,
      ),
      "Specific receptors for that hormone",
      [
        "Only target cells respond to a hormone.",
        "This explains hormone specificity.",
      ],
    ),
    q1(
      "kcbio3-b-horm-11",
      "standard",
      "Compared with nerve impulses, hormonal responses are:",
      mcq(
        [
          "Faster but shorter",
          "Slower but longer-lasting",
          "Equally fast",
          "Instantaneous",
        ],
        1,
      ),
      "Slower but longer-lasting",
      [
        "Hormones travel in the blood — slower than nerves.",
        "Their effects last longer.",
      ],
    ),
    bq({
      key: "kcbio3-b-horm-12",
      difficulty: "standard",
      prompt:
        "Explain how insulin and glucagon work together to regulate blood glucose.",
      answer: text([
        "insulin lowers blood glucose when high",
        "glucagon raises blood glucose when low",
        "negative feedback keeps blood glucose constant",
      ]),
      finalAnswer:
        "When blood glucose rises, insulin is released to lower it by promoting glucose uptake and glycogen formation; when blood glucose falls, glucagon is released to raise it by stimulating glycogen breakdown — together they maintain a constant blood glucose level.",
      steps: [
        [
          "Describe insulin action.",
          "Insulin lowers blood glucose when levels are high.",
          "M1",
        ],
        [
          "Describe glucagon action.",
          "Glucagon raises blood glucose when levels are low.",
          "M1",
        ],
        [
          "State the overall result.",
          "Negative feedback keeps blood glucose constant.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-horm-13",
      "advanced",
      "Explain why hormonal responses are described as longer-lasting than nervous responses.",
      text([
        "hormones circulate in the blood affecting many cells over time",
        "a hormone is not destroyed until its effect is complete",
        "the target cells continue responding after the hormone is present",
      ]),
      "Hormones are carried in the bloodstream and can affect target cells throughout the body for an extended period; the hormone remains active until it is broken down or removed, so the response persists longer than a nerve impulse which is instantaneous and localized.",
      [
        "Explain the distribution and persistence of hormones.",
        "Contrast with nerve impulses.",
      ],
    ),
    q1(
      "kcbio3-b-horm-14",
      "advanced",
      "A person has excess thyroxine. Predict two effects on the body.",
      text([
        "increased metabolic rate",
        "weight loss and increased heart rate",
        "restlessness and sweating",
      ]),
      "Excess thyroxine (hyperthyroidism) increases metabolic rate, causing weight loss despite increased appetite, rapid heart rate, sweating, tremor and restlessness as the body burns energy faster than normal.",
      ["Identify the metabolic effect.", "Give two physical symptoms."],
    ),
    q1(
      "kcbio3-b-horm-15",
      "advanced",
      "Describe the role of adrenaline in the 'fight or flight' response.",
      text([
        "increases heart rate and blood pressure",
        "releases glucose from the liver for energy",
        "increases alertness and diverts blood to muscles",
      ]),
      "Adrenaline from the adrenal glands prepares the body for emergency: it increases heart rate and blood pressure to deliver more oxygen, stimulates the liver to release glucose for energy, dilates airways for more oxygen, and diverts blood to skeletal muscles while reducing digestion — the 'fight or flight' response.",
      [
        "List cardiovascular effects.",
        "List metabolic and behavioural effects.",
      ],
    ),
    q1(
      "kcbio3-b-horm-16",
      "advanced",
      "Explain the negative feedback mechanism that prevents excessive insulin secretion.",
      text([
        "insulin lowers blood glucose",
        "as glucose falls the stimulus for insulin release disappears",
        "insulin secretion decreases restoring balance",
      ]),
      "Insulin is secreted when blood glucose rises; as insulin lowers blood glucose the stimulus for its release decreases, so the pancreas reduces insulin secretion. This negative feedback prevents blood glucose from falling too low (hypoglycaemia) and keeps levels within the normal range.",
      ["Describe the stimulus-response.", "Explain the feedback shutdown."],
    ),
  ],
});

const reproductiveSystem = makeConcept({
  slug: "reproductive-system-detail",
  title: "The reproductive system",
  summary:
    "Describe gametogenesis, fertilisation, pregnancy, birth control and the menstrual cycle.",
  lesson: {
    objectives: [
      "Describe spermatogenesis and oogenesis",
      "Explain fertilisation and implantation",
      "Describe the role of the placenta during pregnancy",
      "Describe methods of birth control",
    ],
    explanation: [
      "Gametogenesis is the production of gametes. Spermatogenesis occurs in the testes: spermatogonia undergo meiosis to produce four haploid sperm cells, supported by Sertoli cells; testosterone from the interstitial cells stimulates the process. Oogenesis occurs in the ovaries: oogonia develop into primary oocytes which undergo meiosis; one mature ovum is produced per cycle along with polar bodies.",
      "Fertilisation occurs when a sperm fuses with an ovum in the oviduct, restoring the diploid chromosome number in the zygote. The zygote divides by mitosis as it travels to the uterus, becoming a blastocyst which implants in the endometrium. During pregnancy the placenta — a disc of tissue in the uterus — allows exchange of gases, nutrients and wastes between mother and foetus without mixing their blood; it also produces hormones such as oestrogen and progesterone that maintain pregnancy.",
      "The menstrual cycle is a ~28-day cycle controlled by hormones: FSH and LH from the pituitary stimulate the ovaries; oestrogen thickens the endometrium and triggers the LH surge that causes ovulation; progesterone maintains the endometrium; if no pregnancy occurs, hormone levels fall and menstruation occurs. Birth control methods include hormonal contraceptives (pills, injections, implants), barrier methods (condoms, diaphragm), IUDs, sterilisation and natural methods.",
    ],
    keyFacts: [
      {
        title: "Spermatogenesis",
        statement:
          "Production of sperm in the testes by meiosis; produces four haploid sperm per cell.",
      },
      {
        title: "Oogenesis",
        statement:
          "Production of ova in the ovaries; one mature ovum per cycle.",
      },
      {
        title: "Fertilisation",
        statement:
          "Fusion of sperm and ovum in the oviduct, forming a diploid zygote.",
      },
      {
        title: "Placenta",
        statement:
          "Organ in the uterus for exchange of gases, nutrients and wastes between mother and foetus.",
      },
      {
        title: "Menstrual cycle",
        statement:
          "~28-day cycle of endometrial changes controlled by FSH, LH, oestrogen and progesterone.",
      },
      {
        title: "Birth control",
        statement:
          "Methods to prevent pregnancy: hormonal, barrier, IUD, sterilisation, natural.",
      },
    ],
    workedExample: {
      problem:
        "Describe the journey of a sperm from production to fertilisation.",
      steps: [
        "Sperm are produced in the testes by spermatogenesis.",
        "They mature and are stored in the epididymis.",
        "They travel through the vas deferens and urethra during ejaculation into the vagina.",
        "They swim through the cervix and uterus into the oviduct where fertilisation may occur.",
      ],
      answer:
        "Sperm travel from testes → epididymis → vas deferens → urethra → vagina → uterus → oviduct for fertilisation.",
    },
    commonMistakes: [
      "Thinking fertilisation occurs in the uterus — it occurs in the oviduct (fallopian tube)",
      "Saying the placenta mixes mother and foetus blood — they never mix; exchange is by diffusion",
      "Confusing oogenesis (one ovum) with spermatogenesis (four sperm)",
      "Thinking hormonal contraceptives are barrier methods — they work by preventing ovulation",
    ],
    realLifeLink:
      "The placenta acts as a selective barrier — most drugs and some pathogens cannot cross it, which is why some medicines are safe in pregnancy but others are not.",
  },
  principles: [
    {
      kind: "definition",
      title: "Gametogenesis",
      statement:
        "The production of gametes by meiosis — spermatogenesis in testes, oogenesis in ovaries.",
    },
    {
      kind: "definition",
      title: "Fertilisation",
      statement:
        "The fusion of a sperm nucleus with an ovum nucleus in the oviduct to form a diploid zygote.",
    },
    {
      kind: "definition",
      title: "Placenta",
      statement:
        "A vascular organ in the uterus through which exchange of gases, nutrients and wastes occurs between mother and foetus.",
    },
    {
      kind: "law",
      title: "Hormonal control of reproduction",
      statement:
        "FSH, LH, oestrogen and progesterone regulate the menstrual cycle, ovulation and pregnancy.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-rep-01",
      "foundation",
      "Spermatogenesis occurs in the:",
      mcq(["Ovaries", "Testes", "Uterus", "Prostate gland"], 1),
      "Testes",
      ["Sperm are produced in the testes.", "They mature in the epididymis."],
    ),
    q1(
      "kcbio3-b-rep-02",
      "foundation",
      "Oogenesis occurs in the:",
      mcq(["Testes", "Ovaries", "Uterus", "Fallopian tubes"], 1),
      "Ovaries",
      [
        "Ova are produced in the ovaries.",
        "One ovum is released per menstrual cycle.",
      ],
    ),
    q1(
      "kcbio3-b-rep-03",
      "foundation",
      "Fertilisation normally occurs in the:",
      mcq(["Uterus", "Oviduct (fallopian tube)", "Vagina", "Cervix"], 1),
      "Oviduct (fallopian tube)",
      [
        "Sperm meet the ovum in the oviduct.",
        "The zygote then travels to the uterus to implant.",
      ],
    ),
    q1(
      "kcbio3-b-rep-04",
      "foundation",
      "The organ through which the foetus obtains nutrients and oxygen is the:",
      mcq(["Uterus", "Placenta", "Oviduct", "Amnion"], 1),
      "Placenta",
      [
        "The placenta connects mother and foetus.",
        "Exchange occurs by diffusion across its villi.",
      ],
    ),
    q1(
      "kcbio3-b-rep-05",
      "standard",
      "Spermatogenesis produces how many sperm cells from each spermatogonium?",
      num(4),
      "4",
      ["Meiosis produces four haploid cells.", "Each becomes a sperm cell."],
    ),
    q1(
      "kcbio3-b-rep-06",
      "standard",
      "The hormone that triggers ovulation is:",
      mcq(["FSH", "LH", "Oestrogen", "Progesterone"], 1),
      "LH",
      [
        "A surge of LH causes the ovary to release an ovum.",
        "This happens mid-cycle around day 14.",
      ],
    ),
    q1(
      "kcbio3-b-rep-07",
      "standard",
      "Progesterone maintains the:",
      mcq(
        ["Ovaries", "Endometrium (uterine lining)", "Vagina", "Placenta only"],
        1,
      ),
      "Endometrium (uterine lining)",
      [
        "Progesterone keeps the uterine lining thick.",
        "It is essential for maintaining pregnancy.",
      ],
    ),
    q1(
      "kcbio3-b-rep-08",
      "standard",
      "The average length of the human menstrual cycle is about:",
      num(28, "days"),
      "28 days",
      ["The cycle averages 28 days.", "It can vary from about 21 to 35 days."],
    ),
    q1(
      "kcbio3-b-rep-09",
      "standard",
      "Implantation is the process by which the:",
      mcq(
        [
          "Sperm enters the ovum",
          "Blastocyst embeds in the endometrium",
          "Placenta detaches",
          "Ovulation occurs",
        ],
        1,
      ),
      "Blastocyst embeds in the endometrium",
      [
        "After fertilisation the zygote divides to form a blastocyst.",
        "It implants in the uterine lining about 6-7 days after fertilisation.",
      ],
    ),
    q1(
      "kcbio3-b-rep-10",
      "standard",
      "Hormonal contraceptives prevent pregnancy mainly by:",
      mcq(
        [
          "Killing sperm",
          "Preventing ovulation",
          "Blocking the oviduct",
          "Killing the ovum",
        ],
        1,
      ),
      "Preventing ovulation",
      [
        "The pill contains hormones that stop the LH surge.",
        "Without ovulation no ovum is released.",
      ],
    ),
    q1(
      "kcbio3-b-rep-11",
      "standard",
      "Condoms are an example of which birth control method?",
      mcq(
        ["Hormonal method", "Barrier method", "IUD method", "Sterilisation"],
        1,
      ),
      "Barrier method",
      [
        "Condoms physically block sperm from reaching the ovum.",
        "They also reduce STI transmission.",
      ],
    ),
    bq({
      key: "kcbio3-b-rep-12",
      difficulty: "standard",
      prompt: "Describe the role of the placenta during pregnancy.",
      answer: text([
        "exchange of gases nutrients and wastes",
        "produces hormones maintaining pregnancy",
        "prevents mixing of mother and foetus blood",
      ]),
      finalAnswer:
        "The placenta is a vascular organ in the uterus through which oxygen and nutrients pass from mother to foetus and carbon dioxide and wastes pass from foetus to mother by diffusion; it also produces hormones (oestrogen, progesterone) that maintain pregnancy and forms the umbilical cord connection.",
      steps: [
        [
          "Describe the exchange function.",
          "O2 and nutrients go to foetus; CO2 and wastes go to mother.",
          "M1",
        ],
        [
          "Describe the hormonal function.",
          "Placenta produces oestrogen and progesterone.",
          "M1",
        ],
        [
          "Note the blood separation.",
          "Maternal and foetal blood never mix — exchange is by diffusion.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-rep-13",
      "advanced",
      "Explain why the umbilical cord is essential during pregnancy.",
      text([
        "it contains blood vessels connecting foetus to placenta",
        "it transports oxygen and nutrients to the foetus",
        "it carries away carbon dioxide and wastes",
      ]),
      "The umbilical cord contains two arteries and one vein connecting the foetus to the placenta. It transports oxygenated, nutrient-rich blood from the placenta to the foetus and returns deoxygenated blood carrying wastes to the placenta for exchange — essential for foetal survival and growth.",
      ["Describe its structure.", "Describe its transport function."],
    ),
    q1(
      "kcbio3-b-rep-14",
      "advanced",
      "Describe the sequence of events from fertilisation to implantation.",
      text([
        "sperm fuses with ovum in oviduct forming zygote",
        "zygote divides by mitosis forming a ball of cells",
        "blastocyst reaches uterus and implants in endometrium",
      ]),
      "Fertilisation occurs in the oviduct when a sperm fuses with the ovum to form a diploid zygote. The zygote undergoes mitotic divisions as it travels to the uterus, becoming a hollow ball of cells called a blastocyst. The blastocyst embeds in the endometrium (implantation) about 6-7 days after fertilisation.",
      ["Describe fertilisation.", "Describe development to implantation."],
    ),
    q1(
      "kcbio3-b-rep-15",
      "advanced",
      "Compare the advantages of hormonal and barrier methods of contraception.",
      text([
        "hormonal is highly effective and convenient",
        "barrier methods protect against STIs",
        "hormonal may have side effects barrier has no hormones",
      ]),
      "Hormonal methods (pill, injection, implant) are highly effective, convenient and do not interrupt sex, but may cause side effects and do not protect against STIs. Barrier methods (condoms, diaphragm) are less effective against pregnancy but protect against sexually transmitted infections and have no hormonal side effects.",
      ["Give advantages of each.", "Note the STI protection difference."],
    ),
    q1(
      "kcbio3-b-rep-16",
      "advanced",
      "Explain the role of FSH and LH in the menstrual cycle.",
      text([
        "FSH stimulates follicle development in the ovary",
        "LH surge triggers ovulation",
        "both are produced by the pituitary gland",
      ]),
      "FSH (follicle-stimulating hormone) from the pituitary stimulates the development of ovarian follicles and oestrogen production. The rising oestrogen triggers a surge of LH (luteinising hormone) which causes ovulation — the release of the mature ovum from the follicle. LH then stimulates the corpus luteum to produce progesterone.",
      ["Describe FSH role.", "Describe LH role."],
    ),
  ],
});

const pathogensImmunityAndDisease = makeConcept({
  slug: "pathogens-immunity-and-disease",
  title: "Pathogens, immunity and disease",
  summary:
    "Describe disease-causing organisms, modes of transmission, the immune response, vaccination and the treatment of infections.",
  lesson: {
    objectives: [
      "Define pathogens and name the main types",
      "Describe modes of disease transmission",
      "Explain active and passive immunity",
      "Describe vaccination and the treatment of bacterial and viral diseases",
    ],
    explanation: [
      "Pathogens are disease-causing microorganisms: bacteria (e.g. those causing cholera, typhoid, TB), viruses (e.g. HIV, influenza, measles), fungi and protozoa (e.g. Plasmodium causing malaria). Pathogens cause disease by damaging host cells directly or by producing toxins.",
      "Transmission modes include droplet infection (coughing, sneezing — influenza, TB), contaminated food and water (cholera, typhoid), vectors such as mosquitoes (malaria via Anopheles, dengue), sexual contact (HIV, gonorrhoea), blood contact and direct contact.",
      "The immune system produces antibodies — proteins that bind to specific antigens on pathogens. There are two types of immunity: active immunity (the body produces its own antibodies after infection or vaccination — long-lasting) and passive immunity (ready-made antibodies received from another source, e.g. mother's milk or antiserum — short-lasting). Vaccination introduces a weakened or dead pathogen or its antigens to stimulate active immunity without causing disease.",
      "Bacterial diseases are treated with antibiotics such as penicillin, which kill or inhibit bacteria. Viral diseases cannot be treated with antibiotics; they are prevented by vaccination and treated with antiviral drugs or supportive care. Antiseptics and disinfectants prevent infection by killing pathogens on surfaces and skin.",
    ],
    keyFacts: [
      {
        title: "Pathogen",
        statement:
          "A disease-causing microorganism — bacterium, virus, fungus or protozoan.",
      },
      {
        title: "Antibody",
        statement:
          "A protein produced by white blood cells that binds specifically to an antigen.",
      },
      {
        title: "Antigen",
        statement:
          "A foreign molecule (often on a pathogen) that triggers an immune response.",
      },
      {
        title: "Active immunity",
        statement:
          "Immunity produced by the body's own antibody response after infection or vaccination.",
      },
      {
        title: "Passive immunity",
        statement:
          "Temporary immunity from ready-made antibodies received from another source.",
      },
      {
        title: "Antibiotic",
        statement:
          "A drug that kills or inhibits bacteria; ineffective against viruses.",
      },
      {
        title: "Vector",
        statement:
          "An organism that transmits pathogens, e.g. mosquito for malaria.",
      },
    ],
    workedExample: {
      problem:
        "Explain how a measles vaccination protects a child against measles.",
      steps: [
        "The vaccine contains weakened measles virus antigens.",
        "The immune system produces antibodies against measles.",
        "Memory cells remain; if exposed to real measles, antibodies are produced quickly to destroy it.",
      ],
      answer:
        "Vaccination stimulates active immunity — the body produces antibodies and memory cells that protect against future measles infection.",
    },
    commonMistakes: [
      "Thinking antibiotics cure viral diseases — they only work against bacteria",
      "Confusing active and passive immunity — active is produced by the body, passive is received",
      "Saying vaccines contain live deadly pathogens — they contain weakened/dead pathogens or antigens",
      "Thinking all pathogens are bacteria — viruses, fungi and protozoa also cause disease",
    ],
    realLifeLink:
      "The WHO's Expanded Programme on Immunization has nearly eliminated diseases like smallpox (eradicated) and dramatically reduced polio and measles through vaccination campaigns.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pathogen",
      statement: "A microorganism that causes disease in its host.",
    },
    {
      kind: "definition",
      title: "Antibody",
      statement:
        "A protein produced by lymphocytes that binds specifically to an antigen to neutralise or destroy it.",
    },
    {
      kind: "definition",
      title: "Vaccination",
      statement:
        "The introduction of a weakened or dead pathogen or its antigens to stimulate active immunity.",
    },
    {
      kind: "law",
      title: "Specific immunity",
      statement:
        "Each antibody is specific to one antigen; memory cells provide faster response on re-exposure.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-path-01",
      "foundation",
      "A pathogen is:",
      mcq(
        [
          "A beneficial microorganism",
          "A disease-causing microorganism",
          "A white blood cell",
          "An antibody",
        ],
        1,
      ),
      "A disease-causing microorganism",
      [
        "Pathogens cause disease.",
        "Examples: bacteria, viruses, fungi, protozoa.",
      ],
    ),
    q1(
      "kcbio3-b-path-02",
      "foundation",
      "Malaria is caused by the protozoan:",
      mcq(["Trypanosoma", "Plasmodium", "Entamoeba", "Vibrio"], 1),
      "Plasmodium",
      [
        "Plasmodium is transmitted by Anopheles mosquitoes.",
        "It infects red blood cells causing fever cycles.",
      ],
    ),
    q1(
      "kcbio3-b-path-03",
      "foundation",
      "Tuberculosis (TB) is caused by a:",
      mcq(["Virus", "Bacterium", "Fungus", "Protozoan"], 1),
      "Bacterium",
      [
        "TB is caused by Mycobacterium tuberculosis.",
        "It mainly affects the lungs.",
      ],
    ),
    q1(
      "kcbio3-b-path-04",
      "foundation",
      "Droplet infection spreads diseases such as influenza through:",
      mcq(
        [
          "Contaminated water",
          "Coughing and sneezing",
          "Mosquito bites",
          "Sexual contact",
        ],
        1,
      ),
      "Coughing and sneezing",
      [
        "Droplets carry pathogens through the air.",
        "Influenza, TB and common cold spread this way.",
      ],
    ),
    q1(
      "kcbio3-b-path-05",
      "foundation",
      "Antibodies are produced by:",
      mcq(
        [
          "Red blood cells",
          "White blood cells (lymphocytes)",
          "Platelets",
          "Plasma",
        ],
        1,
      ),
      "White blood cells (lymphocytes)",
      [
        "Lymphocytes produce antibodies.",
        "Antibodies bind to specific antigens.",
      ],
    ),
    q1(
      "kcbio3-b-path-06",
      "standard",
      "Active immunity is produced when:",
      mcq(
        [
          "Ready-made antibodies are injected",
          "The body produces its own antibodies after infection or vaccination",
          "Antibodies pass from mother to baby",
          "Antiserum is given",
        ],
        1,
      ),
      "The body produces its own antibodies after infection or vaccination",
      ["Active immunity is long-lasting.", "It involves memory cells."],
    ),
    q1(
      "kcbio3-b-path-07",
      "standard",
      "Passive immunity is acquired when:",
      mcq(
        [
          "You get vaccinated",
          "Ready-made antibodies are received from another source",
          "You recover from disease",
          "You make your own antibodies",
        ],
        1,
      ),
      "Ready-made antibodies are received from another source",
      [
        "Passive immunity is temporary.",
        "Examples: mother's milk, antiserum injection.",
      ],
    ),
    q1(
      "kcbio3-b-path-08",
      "standard",
      "A vaccine contains:",
      mcq(
        [
          "Live deadly pathogens",
          "Weakened or dead pathogens or their antigens",
          "Antibiotics",
          "Toxins only",
        ],
        1,
      ),
      "Weakened or dead pathogens or their antigens",
      [
        "Vaccines stimulate immunity without causing disease.",
        "They may contain attenuated or killed pathogens.",
      ],
    ),
    q1(
      "kcbio3-b-path-09",
      "standard",
      "Antibiotics are effective against:",
      mcq(["Bacteria only", "Viruses only", "All pathogens", "Fungi only"], 0),
      "Bacteria only",
      [
        "Antibiotics kill or inhibit bacteria.",
        "They are useless against viruses.",
      ],
    ),
    q1(
      "kcbio3-b-path-10",
      "standard",
      "A vector for malaria is:",
      mcq(["Housefly", "Anopheles mosquito", "Tsetse fly", "Rat flea"], 1),
      "Anopheles mosquito",
      [
        "Anopheles mosquitoes transmit Plasmodium.",
        "Only female mosquitoes bite.",
      ],
    ),
    q1(
      "kcbio3-b-path-11",
      "standard",
      "HIV is transmitted mainly through:",
      mcq(
        [
          "Air",
          "Unprotected sexual contact and contaminated blood",
          "Mosquito bites",
          "Contaminated food",
        ],
        1,
      ),
      "Unprotected sexual contact and contaminated blood",
      [
        "HIV spreads through bodily fluids.",
        "It attacks helper T-cells weakening immunity.",
      ],
    ),
    bq({
      key: "kcbio3-b-path-12",
      difficulty: "standard",
      prompt: "Explain how vaccination provides immunity against a disease.",
      answer: text([
        "vaccine contains weakened or dead pathogen antigens",
        "body produces antibodies and memory cells",
        "on exposure to real pathogen memory cells trigger rapid antibody production",
      ]),
      finalAnswer:
        "A vaccine introduces weakened or dead pathogens or their antigens, stimulating the immune system to produce antibodies and memory cells (active immunity). If the person is later exposed to the real pathogen, memory cells trigger a rapid, strong antibody response that destroys it before disease develops.",
      steps: [
        [
          "Describe the vaccine content.",
          "Weakened/dead pathogen or antigens are introduced.",
          "M1",
        ],
        [
          "Describe the immune response.",
          "Antibodies and memory cells are produced.",
          "M1",
        ],
        [
          "Describe protection on re-exposure.",
          "Memory cells enable rapid antibody production against the real pathogen.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-path-13",
      "standard",
      "A person receives antiserum containing antibodies against tetanus. This is an example of:",
      mcq(
        [
          "Active immunity",
          "Passive immunity",
          "Natural immunity",
          "Herd immunity",
        ],
        1,
      ),
      "Passive immunity",
      [
        "Ready-made antibodies are received.",
        "It provides immediate but temporary protection.",
      ],
    ),
    q1(
      "kcbio3-b-path-14",
      "advanced",
      "Explain why antibiotics are not prescribed for viral infections such as influenza.",
      text([
        "antibiotics only kill or inhibit bacteria",
        "viruses are not affected by antibiotics",
        "viruses must be treated with antivirals or prevented by vaccination",
      ]),
      "Antibiotics are chemicals that specifically target bacterial structures and processes such as cell wall synthesis; viruses lack these structures and replicate inside host cells, so antibiotics have no effect on them. Viral infections are prevented by vaccination or treated with antiviral drugs and supportive care.",
      [
        "Explain antibiotic specificity.",
        "Explain why viruses are unaffected.",
      ],
    ),
    q1(
      "kcbio3-b-path-15",
      "advanced",
      "Describe two ways in which the body defends itself against pathogens before antibodies are involved.",
      text([
        "skin and mucous membranes act as barriers",
        "stomach acid and enzymes kill pathogens",
        "phagocytes engulf and destroy pathogens",
      ]),
      "The body has non-specific defences: the skin and mucous membranes form physical barriers; stomach acid and lysozyme in tears/saliva kill many pathogens; phagocytes (white blood cells) engulf and digest pathogens by phagocytosis; and inflammation isolates infected areas. Antibodies provide the specific immune response on top of these.",
      ["Give barrier defences.", "Give cellular defences."],
    ),
    q1(
      "kcbio3-b-path-16",
      "advanced",
      "Explain the concept of herd immunity.",
      text([
        "when most of a population is vaccinated or immune",
        "pathogens cannot spread easily",
        "protects even unvaccinated individuals",
      ]),
      "Herd immunity occurs when a high proportion of a population is immune (through vaccination or prior infection), so the pathogen cannot find enough susceptible hosts to spread. This protects vulnerable individuals who cannot be vaccinated and can help eliminate the disease from the population.",
      ["Define the concept.", "Explain how it protects the community."],
    ),
  ],
});

const ecosystemsDynamics = makeConcept({
  slug: "ecosystem-dynamics",
  title: "Ecosystem dynamics, conservation and food production",
  summary:
    "Describe energy flow, ecological pyramids, succession, conservation of endangered species and methods of improving food production.",
  lesson: {
    objectives: [
      "Describe energy flow through an ecosystem",
      "Explain ecological pyramids of numbers, biomass and energy",
      "Describe ecological succession",
      "Describe conservation methods and ways of improving food production",
    ],
    explanation: [
      "Energy enters an ecosystem through producers (plants) that photosynthesise sunlight. Energy flows through food chains and food webs to consumers — herbivores, carnivores and omnivores — and finally to decomposers. At each trophic level only about 10% of energy is transferred to the next; the rest is lost as heat, used in respiration or excreted. This is why food chains are usually only 3-5 links long.",
      "Ecological pyramids show the numbers, biomass or energy at each trophic level. Pyramids of numbers may vary (e.g. one tree supports many insects), but pyramids of biomass and energy are always upright because energy decreases at each level. Decomposers break down dead matter, releasing nutrients back into the soil for reuse — nutrient cycling complements energy flow.",
      "Ecological succession is the gradual change in the species composition of a community over time. Primary succession starts on bare rock or new volcanic lava (lichens and mosses first, then grasses, shrubs, trees). Secondary succession occurs after a disturbance such as fire where soil remains. The climax community is the stable final stage. Conservation methods include national parks, captive breeding, seed banks and legislation protecting endangered species.",
      "Food production can be improved by using improved varieties (hybrid crops, high-yielding breeds), fertilisers and manure, pest and disease control, irrigation, mechanisation, and better animal husbandry such as selective breeding, feeding and housing. These increase yield but must be balanced against environmental sustainability.",
    ],
    keyFacts: [
      {
        title: "Trophic level",
        statement:
          "A feeding level in a food chain: producers, primary consumers, secondary consumers, etc.",
      },
      {
        title: "10% rule",
        statement:
          "Only about 10% of energy is transferred from one trophic level to the next.",
      },
      {
        title: "Pyramid of energy",
        statement:
          "Always upright because energy decreases at each trophic level.",
      },
      {
        title: "Primary succession",
        statement:
          "Succession starting on bare rock or new substrate with no soil.",
      },
      {
        title: "Secondary succession",
        statement: "Succession after disturbance where soil already exists.",
      },
      {
        title: "Conservation",
        statement:
          "Protection of species and habitats through national parks, captive breeding and legislation.",
      },
    ],
    workedExample: {
      problem:
        "A grassland ecosystem has 10,000 kJ of energy in grass. How much energy would be available to a lion feeding on gazelles that eat the grass?",
      steps: [
        "Grass → gazelle: 10% of 10,000 = 1,000 kJ.",
        "Gazelle → lion: 10% of 1,000 = 100 kJ.",
      ],
      answer: "About 100 kJ for the lion.",
    },
    commonMistakes: [
      "Thinking 100% of energy passes up the food chain — only ~10% does",
      "Saying pyramids of numbers are always upright — they can be inverted",
      "Confusing primary and secondary succession",
      "Thinking decomposers are at the top of the food chain — they recycle nutrients",
    ],
    realLifeLink:
      "Kenya's national parks such as Amboseli and Maasai Mara conserve wildlife while supporting tourism — a sustainable use of ecosystems that funds conservation.",
  },
  principles: [
    {
      kind: "definition",
      title: "Trophic level",
      statement:
        "A feeding level in an ecosystem food chain, from producers to top consumers.",
    },
    {
      kind: "law",
      title: "Ten per cent law",
      statement:
        "Only about 10% of the energy at one trophic level is transferred to the next level.",
    },
    {
      kind: "definition",
      title: "Ecological succession",
      statement:
        "The gradual and predictable change in species composition of a community over time.",
    },
    {
      kind: "property",
      title: "Energy pyramid",
      statement:
        "Pyramids of biomass and energy are always upright because energy decreases at each trophic level.",
    },
  ],
  questions: [
    q1(
      "kcbio3-b-eco-01",
      "foundation",
      "The source of energy for most ecosystems is:",
      mcq(["Soil", "Sunlight", "Rain", "Wind"], 1),
      "Sunlight",
      [
        "Producers capture solar energy by photosynthesis.",
        "This energy flows through the food chain.",
      ],
    ),
    q1(
      "kcbio3-b-eco-02",
      "foundation",
      "Producers in an ecosystem are:",
      mcq(["Herbivores", "Green plants", "Carnivores", "Decomposers"], 1),
      "Green plants",
      [
        "Plants photosynthesise to make food.",
        "They form the base of the food chain.",
      ],
    ),
    q1(
      "kcbio3-b-eco-03",
      "foundation",
      "Decomposers break down dead matter and release:",
      mcq(
        [
          "Energy only",
          "Nutrients back into the soil",
          "Oxygen",
          "Carbon dioxide only",
        ],
        1,
      ),
      "Nutrients back into the soil",
      [
        "Bacteria and fungi decompose dead organisms.",
        "They recycle nutrients for producers.",
      ],
    ),
    q1(
      "kcbio3-b-eco-04",
      "standard",
      "Approximately what percentage of energy is transferred from one trophic level to the next?",
      num(10, "%"),
      "about 10%",
      [
        "Only ~10% of energy passes to the next level.",
        "The rest is lost as heat, used in respiration or excreted.",
      ],
    ),
    q1(
      "kcbio3-b-eco-05",
      "standard",
      "Which type of ecological pyramid can sometimes be inverted (wider at the top)?",
      mcq(
        [
          "Pyramid of numbers",
          "Pyramid of biomass",
          "Pyramid of energy",
          "All of the above",
        ],
        0,
      ),
      "Pyramid of numbers",
      [
        "Pyramids of biomass and energy are always upright.",
        "Pyramids of numbers can be inverted, e.g. one tree supporting many insects.",
      ],
    ),
    q1(
      "kcbio3-b-eco-06",
      "standard",
      "Primary succession begins on:",
      mcq(
        [
          "Soil with plants",
          "Bare rock or new lava with no soil",
          "A burnt forest",
          "A ploughed field",
        ],
        1,
      ),
      "Bare rock or new lava with no soil",
      [
        "Primary succession starts where there is no soil.",
        "Lichens and mosses are the pioneer species.",
      ],
    ),
    q1(
      "kcbio3-b-eco-07",
      "standard",
      "Secondary succession occurs after:",
      mcq(
        [
          "A volcano erupts",
          "A disturbance where soil remains",
          "A new island forms",
          "Glaciation ends",
        ],
        1,
      ),
      "A disturbance where soil remains",
      [
        "Fire or clearing leaves soil intact.",
        "Succession is faster than primary succession.",
      ],
    ),
    q1(
      "kcbio3-b-eco-08",
      "standard",
      "The final stable stage of ecological succession is called the:",
      mcq(
        ["Pioneer stage", "Climax community", "Seral stage", "Primary stage"],
        1,
      ),
      "Climax community",
      [
        "The climax community is stable and self-perpetuating.",
        "It represents the endpoint of succession.",
      ],
    ),
    q1(
      "kcbio3-b-eco-09",
      "standard",
      "Captive breeding is a conservation method used to:",
      mcq(
        [
          "Increase hunting",
          "Breed endangered species in protected environments",
          "Sell animals",
          "Destroy habitats",
        ],
        1,
      ),
      "Breed endangered species in protected environments",
      [
        "Captive breeding increases population numbers.",
        "It protects species from extinction in the wild.",
      ],
    ),
    q1(
      "kcbio3-b-eco-10",
      "standard",
      "A national park is an example of:",
      mcq(
        [
          "Exploitation",
          "In-situ conservation",
          "Captive breeding",
          "Poaching",
        ],
        1,
      ),
      "In-situ conservation",
      [
        "National parks conserve species in their natural habitat.",
        "This is in-situ (on-site) conservation.",
      ],
    ),
    q1(
      "kcbio3-b-eco-11",
      "standard",
      "Improving food production in animals can be achieved by:",
      mcq(
        [
          "Overcrowding",
          "Selective breeding, good feeding and disease control",
          "Ignoring hygiene",
          "Random mating only",
        ],
        1,
      ),
      "Selective breeding, good feeding and disease control",
      [
        "Animal husbandry improves yield and quality.",
        "These methods increase productivity.",
      ],
    ),
    bq({
      key: "kcbio3-b-eco-12",
      difficulty: "standard",
      prompt:
        "Explain why food chains rarely have more than four or five trophic levels.",
      answer: text([
        "only 10% energy transferred at each level",
        "energy is lost as heat and used in respiration",
        "not enough energy remains to support more levels",
      ]),
      finalAnswer:
        "Only about 10% of energy is transferred from one trophic level to the next; the rest is lost as heat through respiration or excreted. After four or five levels too little energy remains to support another feeding level, so food chains are short.",
      steps: [
        [
          "State the energy transfer rule.",
          "Only ~10% of energy passes to the next level.",
          "M1",
        ],
        [
          "Explain where energy is lost.",
          "Heat from respiration, excretion and unused energy are lost.",
          "M1",
        ],
        [
          "Explain the consequence.",
          "Too little energy remains for additional levels.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbio3-b-eco-13",
      "advanced",
      "Distinguish between a food chain and a food web.",
      text([
        "food chain is a single linear feeding sequence",
        "food web shows interconnected feeding relationships",
        "webs are more realistic showing multiple food sources",
      ]),
      "A food chain shows a single linear sequence of feeding relationships (grass → gazelle → lion). A food web shows all the interconnected food chains in an ecosystem, with organisms having multiple food sources and predators — it is a more realistic representation of feeding relationships.",
      ["Define each.", "Explain why webs are more realistic."],
    ),
    q1(
      "kcbio3-b-eco-14",
      "advanced",
      "Explain the role of decomposers in nutrient cycling.",
      text([
        "decomposers break down dead organic matter",
        "they release nutrients such as nitrates and phosphates",
        "nutrients are recycled for use by producers",
      ]),
      "Decomposers (bacteria and fungi) break down dead organisms and waste products, releasing nutrients such as nitrogen compounds, phosphates and minerals back into the soil. These nutrients are then available for absorption by plants, completing the nutrient cycle and sustaining the ecosystem.",
      ["Describe decomposition.", "Link to nutrient recycling."],
    ),
    q1(
      "kcbio3-b-eco-15",
      "advanced",
      "A grassland has 50,000 kJ of energy in producers. Calculate the energy available to a secondary consumer two trophic levels up.",
      num(500, "kJ"),
      "500 kJ",
      [
        "First level: 10% of 50,000 = 5,000 kJ to primary consumer.",
        "Second level: 10% of 5,000 = 500 kJ to secondary consumer.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand exports                                                       */
/* ------------------------------------------------------------------ */

export const kcseBioF3ExpandB: StrandSeed[] = [
  {
    slug: "human-physiology-advanced",
    title: "Human Physiology — Advanced",
    subStrands: [
      {
        slug: "excretion-and-liver",
        title: "Excretion and the liver",
        description:
          "The structure and function of the nephron, dialysis, and the metabolic roles of the liver.",
        concepts: [kidneyNephronAndDialysis, liverFunctions],
      },
      {
        slug: "homeostasis-detail",
        title: "Homeostasis in detail",
        description:
          "Thermoregulation and osmoregulation — the mechanisms that keep body temperature and water balance constant.",
        concepts: [temperatureRegulation, osmoregulation],
      },
    ],
  },
  {
    slug: "coordination-and-reproduction",
    title: "Coordination and Reproduction",
    subStrands: [
      {
        slug: "nervous-and-hormonal",
        title: "Nervous and hormonal control",
        description:
          "Neurones, synapses, reflex arcs and the endocrine system.",
        concepts: [nervousSystem, hormonesEndocrine],
      },
      {
        slug: "human-reproduction",
        title: "Human reproduction",
        description:
          "Gametogenesis, fertilisation, pregnancy, the menstrual cycle and birth control.",
        concepts: [reproductiveSystem],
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
          "Pathogens, modes of transmission, the immune response, vaccination and treatment.",
        concepts: [pathogensImmunityAndDisease],
      },
      {
        slug: "ecosystems",
        title: "Ecosystems",
        description:
          "Energy flow, ecological pyramids, succession, conservation and food production.",
        concepts: [ecosystemsDynamics],
      },
    ],
  },
];
