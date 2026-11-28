import type { StrandSeed, SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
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

/* Grade 10 Biology (KICD CBE), Strand: Anatomy and Physiology of Animals.
 * Sub-strands: nutrition, transport, gaseous exchange and respiration. */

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
/* Shared diagrams                                                     */
/* ------------------------------------------------------------------ */

const digestivePhoto = img(
  IMG.digestive,
  "The human digestive system",
  "The human alimentary canal and associated organs.",
);
const heartPhoto = img(
  IMG.heart,
  "Section through the human heart",
  "The human heart: four chambers, valves and the main blood vessels.",
);
const lungsPhoto = img(
  IMG.lungs,
  "The human breathing system",
  "Trachea, bronchi, lungs, ribs and diaphragm.",
);

/** Alimentary canal: what is digested or absorbed where. A label can be replaced by "?" for a question. */
const alimentaryNet = (
  labels: { mouth?: string; stomach?: string; colon?: string } = {},
): Diagram =>
  net(
    "Alimentary canal: what happens where",
    [
      [
        "mouth",
        labels.mouth ?? "Mouth: amylase on starch",
        0.2,
        0.1,
        "human",
        "store",
      ],
      [
        "stomach",
        labels.stomach ?? "Stomach: pepsin on protein",
        0.8,
        0.1,
        undefined,
        "store",
      ],
      ["duo", "Duodenum: bile, lipase", 0.8, 0.45, undefined, "store"],
      ["ileum", "Ileum: absorption", 0.2, 0.45, undefined, "store"],
      [
        "colon",
        labels.colon ?? "Colon: water absorbed",
        0.2,
        0.82,
        undefined,
        "store",
      ],
      ["anus", "Anus: faeces egested", 0.8, 0.82, undefined, "result"],
    ],
    [
      ["mouth", "stomach", "Bolus swallowed"],
      ["stomach", "duo", "Chyme"],
      ["duo", "ileum", "Digested food"],
      ["ileum", "colon", "Undigested waste"],
      ["colon", "anus", "Faeces"],
    ],
    [
      [
        "Mouth",
        "Teeth chew food into small pieces. Salivary amylase begins digesting starch into maltose.",
      ],
      [
        "Stomach",
        "Gastric juice contains hydrochloric acid and pepsin, which digests proteins into peptides at about pH 2.",
      ],
      [
        "Duodenum",
        "Bile from the liver emulsifies fats. Pancreatic juice supplies amylase, trypsin and lipase.",
      ],
      [
        "Ileum",
        "Digestion is completed and the soluble end products are absorbed through the villi into the blood and lymph.",
      ],
      [
        "Colon",
        "Water and mineral salts are absorbed, leaving semi-solid faeces.",
      ],
      ["Anus", "Faeces stored in the rectum are egested through the anus."],
    ],
    { aspect: 0.8 },
  );

/** Double circulation. One edge label may be replaced by "?" for a question. */
const circulationNet = (
  missingEdge?: "vena" | "pulmArtery" | "pulmVein" | "aorta",
): Diagram =>
  net(
    "Double circulation in humans",
    [
      ["body", "Body tissues", 0.5, 0.08, "human", "store"],
      ["ra", "Right atrium", 0.15, 0.36, "heart", "store"],
      ["rv", "Right ventricle", 0.15, 0.68, "heart", "store"],
      ["lungs", "Lungs", 0.5, 0.92, undefined, "store"],
      ["la", "Left atrium", 0.85, 0.68, "heart", "store"],
      ["lv", "Left ventricle", 0.85, 0.36, "heart", "store"],
    ],
    [
      ["body", "ra", missingEdge === "vena" ? "?" : "Vena cava"],
      ["ra", "rv"],
      ["rv", "lungs", missingEdge === "pulmArtery" ? "?" : "Pulmonary artery"],
      ["lungs", "la", missingEdge === "pulmVein" ? "?" : "Pulmonary vein"],
      ["la", "lv"],
      ["lv", "body", missingEdge === "aorta" ? "?" : "Aorta"],
    ],
    [
      [
        "Body to right atrium",
        "Deoxygenated blood from the body returns through the vena cava to the right atrium.",
      ],
      [
        "Right ventricle to lungs",
        "The right ventricle pumps the blood along the pulmonary artery to the lungs, where it loses carbon dioxide and gains oxygen.",
      ],
      [
        "Lungs to left atrium",
        "Oxygenated blood returns through the pulmonary vein to the left atrium.",
      ],
      [
        "Left ventricle to body",
        "The thick-walled left ventricle pumps blood into the aorta at high pressure to all body tissues.",
      ],
    ],
    { aspect: 0.8 },
  );

const cardiacRing = (firstLabel = "Atrial systole"): Diagram =>
  ring(
    "The cardiac cycle",
    [
      [
        firstLabel,
        "The atria contract and push blood through the open atrioventricular valves into the ventricles.",
        "heart",
      ],
      [
        "Ventricular systole",
        "The ventricles contract. The atrioventricular valves shut (the lub sound) and the semilunar valves open, forcing blood into the aorta and pulmonary artery.",
      ],
      [
        "Diastole",
        "All chambers relax. The semilunar valves shut (the dub sound) and blood flows from the veins into the atria.",
      ],
    ],
    { centre: "About 0.8 s per beat" },
  );

const breathingRing: Diagram = ring(
  "The breathing cycle",
  [
    [
      "Muscles contract",
      "External intercostal muscles contract and the diaphragm contracts and flattens.",
    ],
    [
      "Chest volume rises",
      "Ribs move up and out. The chest volume increases, so the pressure inside falls below atmospheric pressure.",
    ],
    ["Air enters", "Air moves into the lungs (inhalation)."],
    [
      "Muscles relax",
      "Intercostal muscles and the diaphragm relax. Ribs move down and in, and the diaphragm becomes dome-shaped.",
    ],
    [
      "Chest volume falls",
      "The chest volume decreases, so the pressure inside rises above atmospheric pressure.",
    ],
    ["Air leaves", "Air is forced out of the lungs (exhalation)."],
  ],
  { centre: "Breathing" },
);

const pulseGraph: Diagram = {
  type: "lineGraph",
  categories: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  values: [72, 72, 110, 140, 155, 160, 130, 100, 80, 72],
  xLabel: "Time (minutes)",
  yLabel: "Pulse rate (beats per minute)",
  yStep: 20,
  caption: "A student jogs from minute 2 to minute 5 and then rests.",
};

const pepsinSim = (value: number): Diagram =>
  sim(
    {
      kind: "enzyme",
      variable: "pH",
      value,
      optimum: 2,
      enzymeName: "Pepsin",
      hideResult: true,
    },
    { interactive: false },
  );

/* ================================================================== */
/* Sub-strand 1: Nutrition in animals                                  */
/* ================================================================== */

const dentitionTable = table(
  ["Animal", "Feeding type", "Dental formula"],
  [
    ["Cow", "Herbivore", "I 0/4  C 0/0  PM 3/3  M 3/3"],
    ["Dog", "Carnivore", "I 3/3  C 1/1  PM 4/4  M 2/3"],
    ["Human", "Omnivore", "I 2/2  C 1/1  PM 2/2  M 3/3"],
  ],
  "Adult dental formulae (one side of the jaw: upper/lower)",
  "Multiply the total of one side by 2 to get the number of teeth.",
);

const heterotrophism = makeConcept({
  slug: "heterotrophism-and-dentition",
  title: "Heterotrophism and dentition",
  summary:
    "Explain heterotrophic nutrition and relate the teeth of herbivores, carnivores and omnivores to their diets using dental formulae.",
  lesson: {
    objectives: [
      "Define heterotrophism and give examples of heterotrophic animals",
      "Name the four types of mammalian teeth and state their functions",
      "Write and interpret dental formulae for herbivores, carnivores and omnivores",
      "Relate the dentition of an animal to its diet",
    ],
    explanation: [
      "Heterotrophism is a mode of nutrition in which an organism feeds on ready-made organic food obtained from other organisms. All animals are heterotrophs. Most feed holozoically: they take in solid food, digest it inside the body, absorb the soluble products and egest the undigested waste. Some heterotrophs are parasites (tapeworms) or saprophytes (mushrooms).",
      "Mammals have four types of teeth. Incisors are chisel-shaped for cutting and biting. Canines are pointed for piercing and tearing flesh. Premolars and molars have broad, ridged surfaces for crushing and grinding food. A tooth has a crown above the gum, a neck, and a root fixed in the jawbone; inside is the pulp cavity with blood vessels and nerves, surrounded by dentine, with enamel covering the crown.",
      "The dental formula shows the number of each tooth type on one side of the jaw as upper/lower: I (incisors), C (canines), PM (premolars) and M (molars). Multiply the sum by 2 for the total. An adult human is I 2/2, C 1/1, PM 2/2, M 3/3, so one side has $2+1+2+3=8$ teeth in each jaw, and the total is $(8+8)\\times2=32$ teeth. A young child has no premolars and only two molars on each side, giving 20 milk teeth.",
      "Herbivores such as cows and goats have no upper incisors; they press grass against a hard dental pad. Their canines are absent or look like incisors, and a gap called the diastema separates the incisors from the premolars. Their molars are broad with ridges for grinding tough plant material. Carnivores such as dogs and lions have sharp incisors, large pointed canines, and carnassial teeth (the last upper premolar and first lower molar) that shear flesh like scissors. Omnivores such as humans have all four tooth types, moderately developed, for a mixed diet.",
    ],
    keyFacts: [
      {
        title: "Heterotrophism",
        statement:
          "Feeding on ready-made organic food from other organisms. All animals are heterotrophs.",
      },
      {
        title: "Dental formula",
        statement:
          "I, C, PM, M written as upper/lower for one side of the jaw. Total teeth = sum × 2.",
      },
      {
        title: "Diet and teeth",
        statement:
          "Herbivores: grinding molars and a diastema. Carnivores: large canines and carnassials. Omnivores: all types, unspecialised.",
      },
    ],
    workedExample: {
      problem:
        "A dog has the dental formula I 3/3, C 1/1, PM 4/4, M 2/3. How many teeth does it have, and why are its canines large?",
      diagram: dentitionTable,
      steps: [
        "Upper jaw, one side: $3+1+4+2=10$.",
        "Lower jaw, one side: $3+1+4+3=11$.",
        "One side total $=10+11=21$; both sides $=21\\times2=42$ teeth.",
        "The canines are large because a dog kills prey and tears flesh, so it needs long pointed teeth.",
      ],
      answer: "42 teeth; large canines pierce and tear flesh",
    },
    commonMistakes: [
      "Forgetting to multiply by 2 because the formula shows only one side of the jaw",
      "Saying herbivores have no teeth at the front: they have lower incisors but no upper incisors",
      "Confusing carnassials (shearing teeth of carnivores) with canines",
    ],
    realLifeLink:
      "A cow grazing on Napier grass in a Kiambu dairy farm presses the grass on its dental pad and grinds it with broad molars, while a guard dog tearing a bone uses its large canines and carnassials.",
    diagrams: [dentitionTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Heterotrophism",
      statement: "Nutrition on ready-made organic food from other organisms.",
    },
    {
      kind: "formula",
      title: "Total number of teeth",
      statement: "(Upper + lower teeth on one side) × 2.",
    },
  ],
  questions: [
    vq({
      key: "bio10-anut-1",
      difficulty: "foundation",
      prompt:
        "Study the table. What type of feeder is the dog (the cell marked ?)?",
      diagram: table(
        ["Animal", "Feeding type", "Main tooth feature"],
        [
          ["Cow", "Herbivore", "Broad grinding molars"],
          ["Dog", "?", "Large pointed canines"],
          ["Human", "Omnivore", "All four tooth types"],
        ],
      ),
      answer: mcq(["Herbivore", "Carnivore", "Omnivore", "Saprophyte"], 1),
      finalAnswer: "Carnivore",
      steps: [
        s("Large pointed canines tear flesh", "Teeth match the diet.", "B1"),
      ],
    }),
    vq({
      key: "bio10-anut-2",
      difficulty: "foundation",
      prompt:
        "Name the mode of nutrition in which an organism feeds on ready-made organic food from other organisms.",
      answer: text(
        "heterotrophism",
        "heterotrophic",
        "heterotrophic nutrition",
        "heterotrophy",
      ),
      finalAnswer: "Heterotrophism",
      steps: [
        s("Heterotrophism", "Definition of heterotrophic nutrition.", "B1"),
      ],
    }),
    vq({
      key: "bio10-anut-3",
      difficulty: "standard",
      prompt:
        "Use the table to find the total number of teeth in an adult dog.",
      diagram: dentitionTable,
      answer: num(42, "teeth"),
      finalAnswer: "42 teeth",
      steps: [
        s(
          "One side: $(3+1+4+2)+(3+1+4+3)=21$",
          "Add upper and lower teeth on one side.",
          "M1 A1",
        ),
        s("$21\\times2=42$", "Multiply by 2 for both sides.", "A1"),
      ],
    }),
    vq({
      key: "bio10-anut-4",
      difficulty: "standard",
      prompt:
        "Study the table of tooth functions. What is the function of canines (the cell marked ?)?",
      diagram: table(
        ["Tooth", "Shape", "Function"],
        [
          ["Incisor", "Chisel-shaped", "Cutting and biting"],
          ["Canine", "Long and pointed", "?"],
          ["Premolar and molar", "Broad with ridges", "Crushing and grinding"],
        ],
      ),
      answer: mcq(
        [
          "Grinding food",
          "Piercing and tearing flesh",
          "Cutting grass",
          "Storing food",
        ],
        1,
      ),
      finalAnswer: "Piercing and tearing flesh",
      steps: [
        s("Canines are pointed", "Shape suits tearing.", "B1"),
        s("Pierce and tear flesh", "Function.", "B1"),
      ],
    }),
    vq({
      key: "bio10-anut-5",
      difficulty: "standard",
      prompt:
        "A six-year-old child has the milk dental formula I 2/2, C 1/1, PM 0/0, M 2/2. How many teeth does the child have?",
      diagram: table(
        ["Tooth type", "Upper (one side)", "Lower (one side)"],
        [
          ["Incisors", "2", "2"],
          ["Canines", "1", "1"],
          ["Premolars", "0", "0"],
          ["Molars", "2", "2"],
        ],
        "Milk teeth of a child",
      ),
      answer: num(20, "teeth"),
      finalAnswer: "20 teeth",
      steps: [
        s(
          "One side: $(2+1+0+2)+(2+1+0+2)=10$",
          "Add upper and lower on one side.",
          "M1 A1",
        ),
        s("$10\\times2=20$", "Both sides of the jaw.", "A1"),
      ],
    }),
    vq({
      key: "bio10-anut-6",
      difficulty: "advanced",
      prompt:
        "The cow in the table has no upper incisors and lacks canines. Name the gap between its incisors and premolars.",
      diagram: dentitionTable,
      answer: text("diastema", "the diastema"),
      finalAnswer: "Diastema",
      steps: [
        s(
          "Cow: I 0/4, C 0/0",
          "No upper incisors or canines leaves a gap.",
          "B1",
        ),
        s(
          "The gap is the diastema",
          "It lets the tongue move cud and food around the mouth.",
          "B1",
        ),
      ],
    }),
  ],
});

const digestion = makeConcept({
  slug: "human-digestive-system",
  title: "The human digestive system",
  summary:
    "Describe the five stages of nutrition and state where each food class is digested along the alimentary canal.",
  lesson: {
    objectives: [
      "Define ingestion, digestion, absorption, assimilation and egestion",
      "Trace food through the parts of the alimentary canal",
      "State the enzymes, their sources and the foods they digest",
      "Explain the role of bile",
    ],
    explanation: [
      "Nutrition in humans has five stages. Ingestion is taking food into the mouth. Digestion is breaking large insoluble food molecules into small soluble ones, mechanically (chewing, churning) and chemically (enzymes). Absorption is the movement of soluble food into the blood and lymph. Assimilation is the use of absorbed nutrients to build tissues or release energy. Egestion is the removal of undigested food from the anus.",
      "Food passes through the mouth, oesophagus, stomach, small intestine (duodenum and ileum), large intestine (colon and rectum) and anus. Associated organs are the salivary glands, liver, gall bladder and pancreas, which pour juices into the canal. Muscles in the wall squeeze food along by peristalsis.",
      "In the mouth, salivary amylase digests starch to maltose. In the stomach, hydrochloric acid kills bacteria and gives pH 2 while pepsin digests proteins to peptides. In the duodenum, bile and pancreatic juice enter. Bile is made in the liver, stored in the gall bladder, and contains no enzymes: it emulsifies fats into tiny droplets and neutralises the acid so that enzymes work in an alkaline medium. Pancreatic amylase, trypsin and lipase digest starch, proteins and fats.",
      "In the ileum, enzymes from its wall complete digestion: maltase changes maltose to glucose, peptidases change peptides to amino acids, and lipase changes fats to fatty acids and glycerol. The products are absorbed here. In the colon, water and mineral salts are absorbed, and the remaining waste forms faeces for egestion.",
    ],
    keyFacts: [
      {
        title: "Five stages",
        statement:
          "Ingestion, digestion, absorption, assimilation and egestion.",
      },
      {
        title: "Bile",
        statement:
          "Made in the liver, stored in the gall bladder. It has no enzymes but emulsifies fats and neutralises stomach acid.",
      },
      {
        title: "Main digestion sites",
        statement:
          "Starch begins in the mouth, protein in the stomach, fats in the duodenum; absorption of food is mainly in the ileum.",
      },
    ],
    workedExample: {
      problem:
        "A learner eats ugali, beans and fried fish. State where digestion of the starch, protein and fat begins.",
      diagram: alimentaryNet(),
      steps: [
        "Ugali is rich in starch: salivary amylase begins its digestion in the mouth.",
        "Beans and fish contain protein: pepsin begins its digestion in the stomach.",
        "Fried fish contains fat: bile and lipase act in the duodenum.",
      ],
      answer: "Starch: mouth; protein: stomach; fat: duodenum",
    },
    commonMistakes: [
      "Saying bile is an enzyme: it only emulsifies fat and has no digestive enzymes",
      "Confusing absorption (into blood) with assimilation (use by cells)",
      "Thinking most food is absorbed in the stomach: it is absorbed in the ileum",
    ],
    realLifeLink:
      "A person whose gall bladder has been removed at Kenyatta National Hospital is advised to eat less fried food, because bile is no longer stored for a large fat meal.",
    diagrams: [
      digestivePhoto,
      alimentaryNet(),
      table(
        ["Enzyme", "Source", "Food digested", "End product"],
        [
          ["Salivary amylase", "Salivary glands", "Starch", "Maltose"],
          ["Pepsin", "Stomach wall", "Proteins", "Peptides"],
          ["Trypsin", "Pancreas", "Proteins", "Peptides"],
          [
            "Lipase",
            "Pancreas, ileum wall",
            "Fats",
            "Fatty acids and glycerol",
          ],
          ["Maltase", "Ileum wall", "Maltose", "Glucose"],
        ],
        "Digestive enzymes",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Digestion",
      statement:
        "Breakdown of large insoluble food molecules into small soluble ones.",
    },
    {
      kind: "property",
      title: "Bile",
      statement:
        "Emulsifies fats and neutralises acid; it contains no enzymes.",
    },
  ],
  questions: [
    vq({
      key: "bio10-anut-7",
      difficulty: "foundation",
      prompt:
        "What is the name for the process of taking food into the body through the mouth?",
      answer: mcq(["Ingestion", "Digestion", "Assimilation", "Egestion"], 0),
      finalAnswer: "Ingestion",
      steps: [s("Ingestion", "Taking food into the mouth.", "B1")],
    }),
    vq({
      key: "bio10-anut-8",
      difficulty: "foundation",
      prompt:
        "Study the flow chart. What is mainly absorbed in the colon (the part marked ?)?",
      diagram: alimentaryNet({ colon: "?" }),
      answer: text(
        "water",
        "water and mineral salts",
        "water and salts",
        "mineral salts",
      ),
      finalAnswer: "Water (and mineral salts)",
      steps: [
        s(
          "Colon absorbs water",
          "Undigested waste becomes semi-solid faeces.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-anut-9",
      difficulty: "standard",
      prompt:
        "In the flow chart, which digestive process occurs in the part of the canal marked ?",
      diagram: alimentaryNet({ stomach: "?" }),
      answer: mcq(
        [
          "Starch is digested by amylase",
          "Proteins are digested by pepsin",
          "Water is absorbed",
          "Bile is made",
        ],
        1,
      ),
      finalAnswer: "Proteins are digested by pepsin",
      steps: [
        s(
          "The part after the bolus is swallowed is the stomach",
          "Position in the flow chart.",
          "B1",
        ),
        s("Pepsin digests proteins", "Stomach enzyme.", "B1"),
      ],
    }),
    vq({
      key: "bio10-anut-10",
      difficulty: "standard",
      prompt:
        "Study the table of enzymes. Name the end product of the digestion of starch by salivary amylase (the cell marked ?).",
      diagram: table(
        ["Enzyme", "Food digested", "End product"],
        [
          ["Salivary amylase", "Starch", "?"],
          ["Pepsin", "Proteins", "Peptides"],
          ["Lipase", "Fats", "Fatty acids and glycerol"],
        ],
      ),
      answer: text("maltose"),
      finalAnswer: "Maltose",
      steps: [
        s(
          "Maltose",
          "Amylase breaks starch into maltose, which maltase later converts to glucose.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-anut-11",
      difficulty: "standard",
      prompt:
        "The table shows facts about bile. What is its function (the cell marked ?)?",
      diagram: table(
        ["Feature", "Bile"],
        [
          ["Made in", "Liver"],
          ["Stored in", "Gall bladder"],
          ["Enters at", "Duodenum"],
          ["Function", "?"],
        ],
      ),
      answer: mcq(
        [
          "Digests proteins",
          "Emulsifies fats and neutralises acid",
          "Digests starch",
          "Absorbs water",
        ],
        1,
      ),
      finalAnswer: "Emulsifies fats and neutralises acid",
      steps: [
        s(
          "Breaks fat into small droplets",
          "Gives a larger surface area for lipase.",
          "B1",
        ),
        s("Makes chyme alkaline", "Suits pancreatic enzymes.", "B1"),
      ],
    }),
    vq({
      key: "bio10-anut-12",
      difficulty: "advanced",
      prompt:
        "A meal of chapati (starch) and mutton (protein and fat) is eaten. According to the flow chart, where does the chemical digestion of starch, and then protein, begin?",
      diagram: alimentaryNet(),
      answer: mcq(
        [
          "Stomach, then mouth",
          "Mouth, then stomach",
          "Duodenum, then ileum",
          "Mouth, then duodenum",
        ],
        1,
      ),
      finalAnswer: "Mouth, then stomach",
      steps: [
        s(
          "Salivary amylase in the mouth acts on starch",
          "Starch digestion starts first.",
          "B1",
        ),
        s(
          "Pepsin in the stomach acts on protein",
          "Protein digestion begins next.",
          "B1",
        ),
      ],
    }),
  ],
});

const villusAndEnzymes = makeConcept({
  slug: "enzymes-absorption-and-villi",
  title: "Enzymes, absorption and villi",
  summary:
    "Explain how pH and temperature affect enzymes and how the villus is adapted for absorption.",
  lesson: {
    objectives: [
      "State the properties of enzymes and the effect of pH and temperature on them",
      "Describe the structure of a villus",
      "Explain how villi are adapted for absorption",
      "Trace the fate of absorbed nutrients to the cells",
    ],
    explanation: [
      "Enzymes are protein catalysts that speed up reactions without being used up. Each enzyme is specific to its substrate, works best at an optimum temperature and pH, and is destroyed (denatured) by high temperature. Human enzymes work best at about 37 degrees Celsius. At low temperatures they are slow, and above about 45 degrees Celsius they are denatured permanently.",
      "pH affects different enzymes differently. Pepsin works best in the acid conditions of the stomach, with an optimum of about pH 2. If it passes into the alkaline duodenum it stops working. Salivary amylase works best near pH 7, so it is stopped when it meets stomach acid. Enzymes of the ileum work best in slightly alkaline conditions.",
      "The inner wall of the ileum has finger-like projections called villi. Each villus has an epithelium one cell thick with microvilli, a network of blood capillaries and a central lymph vessel called a lacteal. Glucose and amino acids pass by diffusion and active transport into the capillaries. Fatty acids and glycerol enter the epithelial cells, recombine into fats and pass into the lacteal.",
      "Villi are adapted for absorption by a huge surface area (villi and microvilli), a thin wall that gives a short diffusion distance, a rich blood supply that carries away absorbed food to keep a steep concentration gradient, and a lacteal for fats. Blood from the capillaries goes to the liver through the hepatic portal vein. The liver regulates glucose, stores glycogen and makes proteins. Cells then assimilate the nutrients.",
    ],
    keyFacts: [
      {
        title: "Enzymes",
        statement:
          "Specific protein catalysts. Denatured by high temperature; each has an optimum pH.",
      },
      {
        title: "Pepsin",
        statement: "Optimum about pH 2; inactive in the alkaline duodenum.",
      },
      {
        title: "Villus adaptations",
        statement:
          "Large surface area, thin wall, capillary network and lacteal.",
      },
    ],
    workedExample: {
      problem: "Why does pepsin stop working when chyme enters the duodenum?",
      diagram: pepsinSim(2),
      steps: [
        "Pepsin has an optimum pH of about 2, found in the stomach.",
        "Bile and pancreatic juice neutralise the acid, so the duodenum is alkaline.",
        "In alkaline conditions pepsin changes shape and cannot bind to proteins.",
      ],
      answer:
        "The alkaline pH in the duodenum denatures pepsin, so it stops working",
    },
    commonMistakes: [
      "Saying enzymes are living things that are killed: they are proteins that are denatured",
      "Thinking all enzymes have the same optimum pH",
      "Saying fats are absorbed into the blood capillaries instead of the lacteal",
    ],
    realLifeLink:
      "Papaya contains a protein-digesting enzyme (papain) used as a meat tenderiser in Kenyan kitchens, but it is destroyed if the papaya is boiled.",
    diagrams: [
      sim(
        {
          kind: "enzyme",
          variable: "pH",
          value: 2,
          optimum: 2,
          enzymeName: "Pepsin",
        },
        { caption: "Move the pH slider and watch the activity of pepsin." },
      ),
      table(
        ["Adaptation of the villus", "How it helps absorption"],
        [
          ["Many villi and microvilli", "Large surface area"],
          ["Wall one cell thick", "Short distance for diffusion"],
          [
            "Network of capillaries",
            "Carries glucose and amino acids away, keeping a steep gradient",
          ],
          ["Lacteal", "Carries fatty acids and glycerol into the lymph"],
        ],
        "Adaptations of villi",
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Enzyme activity",
      statement:
        "Rate is highest at the optimum pH and temperature and falls away from them.",
    },
    {
      kind: "principle",
      title: "Surface area",
      statement: "A larger surface and thinner wall give faster absorption.",
    },
  ],
  questions: [
    vq({
      key: "bio10-anut-13",
      difficulty: "foundation",
      prompt:
        "The table shows adaptations of a villus. Which structure absorbs fatty acids and glycerol (the cell marked ?)?",
      diagram: table(
        ["Structure in a villus", "Absorbs"],
        [
          ["Blood capillaries", "Glucose and amino acids"],
          ["?", "Fatty acids and glycerol"],
        ],
      ),
      answer: mcq(["Lacteal", "Microvilli", "Bile duct", "Artery"], 0),
      finalAnswer: "Lacteal",
      steps: [
        s(
          "The lymph vessel in the centre of the villus",
          "It carries fats to the lymph.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-anut-14",
      difficulty: "foundation",
      prompt:
        "The simulation shows the activity of pepsin. What is its optimum pH?",
      diagram: pepsinSim(2),
      answer: num(2),
      finalAnswer: "pH 2",
      steps: [
        s(
          "Peak activity at pH 2",
          "Optimum pH of pepsin, matching the acid in the stomach.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-anut-15",
      difficulty: "standard",
      prompt:
        "Chyme from the stomach enters the duodenum, where the pH is about 7 (shown). What happens to pepsin there?",
      diagram: pepsinSim(7),
      answer: mcq(
        [
          "It works faster than in the stomach",
          "It has very little or no activity because it is denatured",
          "It changes into trypsin",
          "It digests fats",
        ],
        1,
      ),
      finalAnswer: "It has very little or no activity because it is denatured",
      steps: [
        s(
          "pH 7 is far above the optimum of 2",
          "Compare the pH with the optimum.",
          "B1",
        ),
        s("Pepsin is denatured and inactive", "Conclusion.", "B1"),
      ],
    }),
    vq({
      key: "bio10-anut-16",
      difficulty: "standard",
      prompt:
        "A learner measures the time taken for amylase to digest all the starch in a mixture (the iodine no longer turns blue). Study the results. How many times faster is digestion at 37 degrees Celsius than at 20 degrees Celsius?",
      diagram: table(
        ["Temperature (°C)", "Time for starch to disappear (min)"],
        [
          ["20", "12"],
          ["37", "3"],
          ["60", "Did not digest"],
        ],
      ),
      answer: num(4, "times"),
      finalAnswer: "4 times",
      steps: [
        s(
          "Rate is proportional to $\\frac{1}{\\text{time}}$",
          "Shorter time means faster rate.",
          "M1",
        ),
        s("$\\frac{12}{3}=4$", "Compare the times.", "A1"),
      ],
      notes: [
        "Accept a comment that at 60 degrees Celsius the enzyme is denatured.",
      ],
    }),
    vq({
      key: "bio10-anut-17",
      difficulty: "standard",
      prompt:
        "Name the blood vessel that carries blood rich in absorbed glucose from the small intestine to the liver.",
      diagram: digestivePhoto,
      answer: text(
        "hepatic portal vein",
        "the hepatic portal vein",
        "portal vein",
      ),
      finalAnswer: "Hepatic portal vein",
      steps: [
        s(
          "Hepatic portal vein",
          "It joins the intestine capillaries to the liver.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-anut-18",
      difficulty: "advanced",
      prompt:
        "The flow chart shows the fate of glucose after absorption. Name the process marked ? in which nutrients are used by cells to release energy or build new tissue.",
      diagram: flow("Fate of absorbed glucose", [
        [
          "Absorbed into villus capillaries",
          "Glucose passes through the epithelium into the blood.",
        ],
        ["Carried by the hepatic portal vein", "Blood goes to the liver."],
        [
          "Liver stores extra as glycogen",
          "The liver regulates the blood glucose level.",
        ],
        ["?"],
      ]),
      answer: text("assimilation"),
      finalAnswer: "Assimilation",
      steps: [
        s(
          "Nutrients reach the body cells in the blood",
          "End of the pathway.",
          "B1",
        ),
        s("Assimilation", "Use of nutrients for energy or growth.", "B1"),
      ],
    }),
  ],
});

const nutritionSubStrand: SubStrandSeed = {
  slug: "animal-nutrition",
  title: "Nutrition in Animals",
  description:
    "Heterotrophism, dentition, the human digestive system, enzymes and the villus.",
  concepts: [heterotrophism, digestion, villusAndEnzymes],
};

/* ================================================================== */
/* Sub-strand 2: Transport in animals                                  */
/* ================================================================== */

const circulationTypes = table(
  ["Feature", "Open circulation", "Closed circulation"],
  [
    [
      "Blood",
      "Flows in open spaces (haemocoel) and bathes the tissues",
      "Always inside blood vessels",
    ],
    ["Pressure", "Low", "High"],
    ["Examples", "Grasshopper, snail", "Earthworm, Tilapia, humans"],
  ],
  "Open and closed circulatory systems",
);

const singleDouble = table(
  ["Feature", "Single circulation", "Double circulation"],
  [
    ["Times blood passes through the heart per circuit", "Once", "Twice"],
    ["Heart chambers", "2 (fish)", "4 (mammals and birds)"],
    ["Example", "Tilapia", "Human"],
  ],
  "Single and double circulation",
);

const circulatoryTypes = makeConcept({
  slug: "circulatory-systems-and-the-heart",
  title: "Circulatory systems and the heart",
  summary:
    "Compare open and closed, and single and double circulation, and describe the structure of the human heart.",
  lesson: {
    objectives: [
      "Explain why animals need a transport system",
      "Distinguish open from closed, and single from double circulation",
      "Label the chambers, valves and vessels of the human heart",
      "Relate the structure of the heart to its function",
    ],
    explanation: [
      "Large animals have a small surface area compared with their volume, so diffusion alone cannot supply every cell. A circulatory system carries oxygen, digested food, hormones, carbon dioxide and urea, and distributes heat. Small animals such as Amoeba can rely on diffusion.",
      "In an open circulatory system, as in a grasshopper, the blood (haemolymph) leaves short vessels and fills a body cavity, the haemocoel, bathing tissues directly. It is at low pressure and moves slowly. In a closed system, blood stays in vessels, which gives higher pressure and faster flow. Earthworms, fish and humans have closed systems.",
      "In a fish such as Tilapia, the heart has two chambers (one atrium and one ventricle) and blood passes through it only once per circuit: this is single circulation. Mammals have double circulation: the blood passes through the heart twice, once on its way to the lungs (pulmonary circulation) and once on its way to the body (systemic circulation).",
      "The human heart is a muscular organ with four chambers. The two upper atria receive blood and the two lower ventricles pump it out. A septum separates the right side (deoxygenated blood) from the left side (oxygenated blood). Valves prevent backflow: the tricuspid valve between the right atrium and ventricle, the bicuspid valve between the left atrium and ventricle, and semilunar valves at the base of the aorta and pulmonary artery. The left ventricle has the thickest wall because it pumps blood around the whole body. The coronary arteries supply the heart muscle itself.",
    ],
    keyFacts: [
      {
        title: "Closed circulation",
        statement:
          "Blood stays in vessels. Found in earthworms, fish and humans.",
      },
      {
        title: "Single vs double",
        statement:
          "Fish: blood passes through the heart once per circuit. Mammals: twice.",
      },
      {
        title: "Left ventricle",
        statement:
          "Has the thickest muscular wall because it pumps blood to the whole body.",
      },
    ],
    workedExample: {
      problem:
        "State two advantages of double circulation over single circulation.",
      diagram: singleDouble,
      steps: [
        "In single circulation blood loses pressure as it passes through the gill capillaries, so it moves slowly to the body.",
        "In double circulation the blood returns to the heart after the lungs to be pumped again, so oxygenated blood reaches the body at high pressure.",
        "The septum keeps oxygenated and deoxygenated blood separate, so tissues get blood fully loaded with oxygen.",
      ],
      answer:
        "Blood reaches the body at higher pressure; oxygenated and deoxygenated blood do not mix",
    },
    commonMistakes: [
      "Thinking arteries always carry oxygenated blood: the pulmonary artery does not",
      "Drawing the left side of the heart on the left of the page: it is on the right as you look at the diagram",
      "Confusing the bicuspid valve (left) with the tricuspid valve (right)",
    ],
    realLifeLink:
      "Fish sold at Kisumu's Kibuye market, such as Tilapia, have a simple two-chambered heart, while the goat meat in the same market comes from a mammal with a four-chambered one.",
    diagrams: [heartPhoto, circulationTypes, singleDouble],
  },
  principles: [
    {
      kind: "definition",
      title: "Double circulation",
      statement:
        "Blood passes through the heart twice in one complete circuit of the body.",
    },
    {
      kind: "principle",
      title: "Structure and function",
      statement:
        "Muscle thickness of a chamber matches the pressure it must produce.",
    },
  ],
  questions: [
    vq({
      key: "bio10-atrans-1",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the circulatory system of a grasshopper (the cell marked ?)?",
      diagram: table(
        ["Animal", "Circulatory system"],
        [
          ["Grasshopper", "?"],
          ["Earthworm", "Closed"],
          ["Human", "Closed"],
        ],
      ),
      answer: mcq(["Open", "Closed with two chambers", "Double", "None"], 0),
      finalAnswer: "Open",
      steps: [
        s(
          "Insects have haemolymph in a haemocoel",
          "Blood is not confined in vessels.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-2",
      difficulty: "foundation",
      prompt: "How many chambers does the human heart shown have?",
      diagram: heartPhoto,
      answer: num(4, "chambers"),
      finalAnswer: "4",
      steps: [s("Two atria and two ventricles", "$2+2=4$ chambers.", "B1")],
    }),
    vq({
      key: "bio10-atrans-3",
      difficulty: "standard",
      prompt:
        "Name the valve between the left atrium and left ventricle of the heart shown.",
      diagram: heartPhoto,
      answer: text(
        "bicuspid",
        "bicuspid valve",
        "mitral",
        "mitral valve",
        "left atrioventricular valve",
      ),
      finalAnswer: "Bicuspid valve",
      steps: [
        s(
          "Bicuspid (mitral) valve",
          "It prevents blood flowing back into the left atrium.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-4",
      difficulty: "standard",
      prompt:
        "Why is the wall of the left ventricle thicker than that of the right ventricle?",
      diagram: heartPhoto,
      answer: mcq(
        [
          "It pumps blood only a short distance to the lungs",
          "It pumps blood at high pressure to the whole body",
          "It receives blood from the lungs",
          "It contains the semilunar valves",
        ],
        1,
      ),
      finalAnswer: "It pumps blood at high pressure to the whole body",
      steps: [
        s(
          "Left ventricle sends blood through the aorta to the whole body",
          "It must overcome a larger resistance.",
          "B1",
        ),
        s(
          "More muscle gives a stronger contraction",
          "Structure matches function.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-5",
      difficulty: "standard",
      prompt: "Name the valve between the right atrium and right ventricle.",
      diagram: heartPhoto,
      answer: text(
        "tricuspid",
        "tricuspid valve",
        "right atrioventricular valve",
      ),
      finalAnswer: "Tricuspid valve",
      steps: [
        s(
          "Tricuspid valve",
          "It has three flaps and prevents backflow into the right atrium.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-6",
      difficulty: "advanced",
      prompt:
        "Using the table, which statement explains an advantage of double circulation in mammals?",
      diagram: singleDouble,
      answer: mcq(
        [
          "Blood passes through the heart only once, saving energy",
          "Blood is returned to the heart after the lungs, so it reaches the body at high pressure",
          "The heart has only two chambers",
          "Blood never has to travel through capillaries",
        ],
        1,
      ),
      finalAnswer:
        "Blood is returned to the heart after the lungs, so it reaches the body at high pressure",
      steps: [
        s(
          "Blood loses pressure in lung capillaries",
          "Narrow vessels resist flow.",
          "B1",
        ),
        s(
          "The second pass through the heart restores pressure",
          "Faster delivery of oxygen.",
          "B1",
        ),
      ],
    }),
  ],
});

const bloodDiagramPie: Diagram = {
  type: "pieChart",
  slices: [
    { label: "Plasma", value: 55 },
    { label: "Red blood cells", value: 44 },
    { label: "White blood cells and platelets", value: 1 },
  ],
  showAngles: false,
  caption: "Composition of blood by volume (%).",
};

const vesselsTable = table(
  ["Feature", "Artery", "Vein", "Capillary"],
  [
    [
      "Direction of flow",
      "Away from the heart",
      "Towards the heart",
      "Between arteries and veins",
    ],
    ["Wall", "Thick, muscular and elastic", "Thin", "One cell thick"],
    ["Lumen", "Narrow", "Wide", "Very narrow"],
    ["Valves", "Absent (except at the heart)", "Present", "Absent"],
    ["Blood pressure", "High", "Low", "Falling"],
  ],
  "Blood vessels",
);

const bloodAndVessels = makeConcept({
  slug: "blood-and-blood-vessels",
  title: "Blood and blood vessels",
  summary:
    "Describe the composition and functions of blood and compare arteries, veins and capillaries.",
  lesson: {
    objectives: [
      "Name the components of blood and state their functions",
      "Relate the structure of red blood cells to their function",
      "Compare arteries, veins and capillaries",
      "Explain how blood changes with altitude",
    ],
    explanation: [
      "Blood is a liquid connective tissue. About 55 percent of its volume is plasma, a straw-coloured liquid that is 90 percent water and carries digested food, carbon dioxide, urea, hormones and heat. The remaining 45 percent is cells: red blood cells, white blood cells and platelets. An adult has about 5 litres of blood.",
      "Red blood cells (erythrocytes) carry oxygen. Each is a biconcave disc, which gives a large surface area, has no nucleus so there is more room for haemoglobin, and is flexible enough to squeeze through capillaries. Haemoglobin combines with oxygen to form oxyhaemoglobin in the lungs and releases it in the tissues. White blood cells (leucocytes) have a nucleus and protect the body: phagocytes engulf germs while lymphocytes make antibodies. Platelets are cell fragments that help blood to clot at wounds.",
      "Arteries carry blood away from the heart at high pressure. They have thick, muscular, elastic walls and a narrow lumen, and the pulse can be felt in them. Veins carry blood to the heart at low pressure. They have thin walls, a wide lumen and valves that prevent backflow. Capillaries are tiny vessels with walls one cell thick where exchange of substances between blood and tissues takes place.",
      "People who live or train at high altitudes, such as athletes in Iten, make more red blood cells because the air has less oxygen. More red cells carry more oxygen to the muscles, which is why runners camp there before races.",
    ],
    keyFacts: [
      {
        title: "Blood volume",
        statement:
          "About 55% plasma and 45% cells. An adult has about 5 litres.",
      },
      {
        title: "Red blood cells",
        statement:
          "Biconcave, no nucleus, contain haemoglobin to carry oxygen.",
      },
      {
        title: "Capillaries",
        statement:
          "Walls one cell thick: exchange of materials between blood and cells.",
      },
    ],
    workedExample: {
      problem:
        "An adult has 5 litres of blood. Calculate the volume of plasma if plasma is 55% of blood.",
      diagram: bloodDiagramPie,
      steps: ["Plasma volume $=\\frac{55}{100}\\times5$.", "$=2.75$ litres."],
      answer: "2.75 litres",
    },
    commonMistakes: [
      "Saying red blood cells have a nucleus: mature human red cells do not",
      "Saying veins have a thick wall like arteries: they have thin walls and valves",
      "Mixing up platelets (clotting) and white blood cells (defence)",
    ],
    realLifeLink:
      "Marathon runners from Iten at about 2,400 m above sea level have more red blood cells than people living in Mombasa, which helps them carry oxygen in races.",
    diagrams: [
      bloodDiagramPie,
      vesselsTable,
      table(
        ["Blood component", "Function"],
        [
          ["Plasma", "Transports food, hormones, urea and carbon dioxide"],
          ["Red blood cells", "Transport oxygen as oxyhaemoglobin"],
          [
            "White blood cells",
            "Defend against germs by phagocytosis and antibody production",
          ],
          ["Platelets", "Help blood to clot"],
        ],
        "Functions of blood components",
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Capillary walls",
      statement: "One cell thick to give a short diffusion path for exchange.",
    },
    {
      kind: "principle",
      title: "Valves",
      statement: "Veins have valves because the blood pressure in them is low.",
    },
  ],
  questions: [
    vq({
      key: "bio10-atrans-7",
      difficulty: "foundation",
      prompt:
        "Study the pie chart. Which component makes up the largest part of blood?",
      diagram: bloodDiagramPie,
      answer: mcq(
        ["Plasma", "Red blood cells", "Platelets", "White blood cells"],
        0,
      ),
      finalAnswer: "Plasma",
      steps: [s("Plasma is 55%", "It has the largest slice.", "B1")],
    }),
    vq({
      key: "bio10-atrans-8",
      difficulty: "foundation",
      prompt:
        "Study the table. Name the blood cells that carry oxygen (the cell marked ?).",
      diagram: table(
        ["Blood component", "Function"],
        [
          ["?", "Transport oxygen"],
          ["Platelets", "Help blood to clot"],
          ["White blood cells", "Defend against germs"],
        ],
      ),
      answer: text(
        "red blood cells",
        "red blood cell",
        "erythrocytes",
        "erythrocyte",
        "red cells",
      ),
      finalAnswer: "Red blood cells",
      steps: [
        s(
          "Red blood cells contain haemoglobin",
          "They carry oxygen as oxyhaemoglobin.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-9",
      difficulty: "standard",
      prompt: "Study the table. Do veins have valves (the cell marked ?)?",
      diagram: table(
        ["Vessel", "Wall", "Valves"],
        [
          ["Artery", "Thick and elastic", "Absent"],
          ["Vein", "Thin", "?"],
          ["Capillary", "One cell thick", "Absent"],
        ],
      ),
      answer: mcq(
        [
          "Present, to prevent backflow",
          "Absent, because pressure is high",
          "Present only in the heart",
          "Present to increase pressure",
        ],
        0,
      ),
      finalAnswer: "Present, to prevent backflow",
      steps: [
        s(
          "Blood in veins is at low pressure",
          "It could flow backwards.",
          "B1",
        ),
        s("Valves are present to prevent backflow", "Function.", "B1"),
      ],
    }),
    vq({
      key: "bio10-atrans-10",
      difficulty: "standard",
      prompt:
        "A farmer in Eldoret has 4.4 litres of blood. Use the pie chart to calculate the volume of plasma in litres.",
      diagram: bloodDiagramPie,
      answer: num(2.42, "litres", 0.01),
      finalAnswer: "2.42 litres",
      steps: [
        s("$\\frac{55}{100}\\times4.4$", "Plasma is 55% of the volume.", "M1"),
        s("$=2.42$ litres", "Compute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "bio10-atrans-11",
      difficulty: "standard",
      prompt:
        "Which feature of the capillary wall in the table makes it suitable for exchange of materials?",
      diagram: vesselsTable,
      answer: mcq(
        [
          "It is one cell thick",
          "It is thick and muscular",
          "It has valves",
          "It has a wide lumen",
        ],
        0,
      ),
      finalAnswer: "It is one cell thick",
      steps: [
        s("Wall is one cell thick", "Short distance for diffusion.", "B1"),
      ],
    }),
    vq({
      key: "bio10-atrans-12",
      difficulty: "advanced",
      prompt:
        "The bar chart shows typical red blood cell counts at three places. Which statement best explains the pattern?",
      diagram: {
        type: "barChart",
        categories: [
          "Mombasa (sea level)",
          "Nairobi (1,700 m)",
          "Iten (2,400 m)",
        ],
        values: [5.0, 5.4, 5.8],
        xLabel: "Place",
        yLabel: "Red blood cells (millions per mm3)",
        yStep: 1,
        caption: "Illustrative values for healthy adults.",
      },
      answer: mcq(
        [
          "Air at higher altitude has less oxygen, so the body makes more red blood cells",
          "People at higher altitude eat more iron",
          "Cold weather destroys white blood cells",
          "Air at higher altitude has more oxygen",
        ],
        0,
      ),
      finalAnswer:
        "Air at higher altitude has less oxygen, so the body makes more red blood cells",
      steps: [
        s("Counts rise with altitude", "Pattern from the chart.", "B1"),
        s(
          "Less oxygen in the air stimulates production of red cells",
          "Explanation.",
          "B1",
        ),
      ],
    }),
  ],
});

const heartHealth = makeConcept({
  slug: "double-circulation-and-heart-health",
  title: "Double circulation, the cardiac cycle and heart health",
  summary:
    "Trace blood through the double circulation, describe the cardiac cycle, interpret pulse data and relate lifestyle to heart disease.",
  lesson: {
    objectives: [
      "Trace the path of blood through the heart and body",
      "Describe the three stages of the cardiac cycle",
      "Interpret pulse rate data before, during and after exercise",
      "Describe lifestyle factors that cause heart disease",
    ],
    explanation: [
      "Blood from the body returns to the right atrium through the vena cava. It passes into the right ventricle, which pumps it through the pulmonary artery to the lungs. Oxygenated blood returns through the pulmonary vein to the left atrium, goes to the left ventricle, and is pumped into the aorta to all parts of the body. The pulmonary artery carries deoxygenated blood and the pulmonary vein carries oxygenated blood: the only exceptions to the rule that arteries carry oxygenated blood.",
      "One heartbeat is a cardiac cycle of about 0.8 seconds. In atrial systole the atria contract and push blood into the ventricles. In ventricular systole the ventricles contract, the atrioventricular valves shut (the lub sound) and blood is forced into the arteries. In diastole the heart relaxes, the semilunar valves shut (the dub sound), and the atria refill.",
      "The pulse is the wave of pressure caused by each heartbeat that can be felt in an artery at the wrist. The resting pulse of an adult is about 70 beats per minute. During exercise, muscles need more oxygen and glucose and produce more carbon dioxide, so the heart beats faster and harder. After exercise, the rate falls slowly to the resting value. Fit people have a lower resting pulse and recover faster. Cardiac output equals heart rate multiplied by stroke volume.",
      "Heart disease is often caused by blocked coronary arteries. Risk factors are a diet rich in saturated fats and salt, smoking, lack of exercise, obesity, stress and too much alcohol. Fat deposits narrow the arteries and raise blood pressure, and a clot in a coronary artery causes a heart attack. Regular exercise, a balanced diet with plenty of sukuma wiki and fruit, and avoiding smoking protect the heart.",
    ],
    keyFacts: [
      {
        title: "Pathway",
        statement:
          "Body, vena cava, right atrium, right ventricle, pulmonary artery, lungs, pulmonary vein, left atrium, left ventricle, aorta, body.",
      },
      {
        title: "Cardiac cycle",
        statement: "Atrial systole, ventricular systole, diastole.",
      },
      { title: "Cardiac output", statement: "Heart rate × stroke volume." },
    ],
    workedExample: {
      problem:
        "A student at rest has a pulse of 72 beats per minute and a stroke volume of 70 mL. Calculate the cardiac output in mL per minute.",
      diagram: pulseGraph,
      steps: [
        "Cardiac output = heart rate × stroke volume.",
        "$72\\times70=5040$ mL per minute.",
      ],
      answer: "5040 mL per minute (about 5 litres)",
    },
    commonMistakes: [
      "Saying all veins carry deoxygenated blood: the pulmonary vein carries oxygenated blood",
      "Thinking the heart rests only when the person sleeps: it rests briefly between each beat in diastole",
      "Reading the pulse graph without noting when exercise starts and stops",
    ],
    realLifeLink:
      "Doctors in Nairobi advise people to cut down on deep-fried foods, to walk or jog for 30 minutes a day, and not to smoke, to reduce the risk of heart disease.",
    diagrams: [circulationNet(), cardiacRing(), pulseGraph],
  },
  principles: [
    {
      kind: "formula",
      title: "Cardiac output",
      statement: "Heart rate × stroke volume.",
    },
    {
      kind: "principle",
      title: "Exercise response",
      statement:
        "Pulse rate rises with exercise to deliver more oxygen and glucose to muscles.",
    },
  ],
  questions: [
    vq({
      key: "bio10-atrans-13",
      difficulty: "foundation",
      prompt:
        "In the double circulation chart, name the vessel marked ?, which carries blood from the lungs to the left atrium.",
      diagram: circulationNet("pulmVein"),
      answer: text("pulmonary vein", "the pulmonary vein"),
      finalAnswer: "Pulmonary vein",
      steps: [
        s(
          "Pulmonary vein",
          "It returns oxygenated blood from the lungs.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-14",
      difficulty: "foundation",
      prompt:
        "Study the cardiac cycle. What is the first stage (marked ?), in which the atria contract?",
      diagram: cardiacRing("?"),
      answer: mcq(
        ["Atrial systole", "Ventricular systole", "Diastole", "Breathing"],
        0,
      ),
      finalAnswer: "Atrial systole",
      steps: [
        s(
          "Atria contract and send blood into the ventricles",
          "Name of the stage.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-15",
      difficulty: "standard",
      prompt:
        "The graph shows the pulse of a student who jogged from minute 2 to minute 5. Calculate the increase in pulse rate from rest to the highest value.",
      diagram: pulseGraph,
      answer: num(88, "beats per minute"),
      finalAnswer: "88 beats per minute",
      steps: [
        s("Resting pulse = 72; highest = 160", "Read from the graph.", "B1"),
        s("$160-72=88$", "Subtract.", "M1 A1"),
      ],
    }),
    vq({
      key: "bio10-atrans-16",
      difficulty: "standard",
      prompt:
        "A woman has a pulse of 75 beats per minute and a stroke volume of 80 mL. Calculate her cardiac output in mL per minute.",
      answer: num(6000, "mL per minute"),
      finalAnswer: "6000 mL per minute",
      steps: [
        s("Cardiac output = heart rate × stroke volume", "Formula.", "M1"),
        s("$75\\times80=6000$", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "bio10-atrans-17",
      difficulty: "standard",
      prompt: "Which of the following is NOT a risk factor for heart disease?",
      answer: mcq(
        [
          "Smoking",
          "A diet rich in saturated fat",
          "Regular exercise",
          "Stress",
        ],
        2,
      ),
      finalAnswer: "Regular exercise",
      steps: [
        s(
          "Regular exercise strengthens the heart and keeps arteries healthy",
          "It protects against heart disease.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-atrans-18",
      difficulty: "advanced",
      prompt:
        "Use the double circulation chart. Which pair of vessels both carry oxygenated blood?",
      diagram: circulationNet(),
      answer: mcq(
        [
          "Vena cava and pulmonary artery",
          "Pulmonary vein and aorta",
          "Aorta and pulmonary artery",
          "Vena cava and pulmonary vein",
        ],
        1,
      ),
      finalAnswer: "Pulmonary vein and aorta",
      steps: [
        s(
          "Pulmonary vein brings oxygenated blood from the lungs",
          "From the chart.",
          "B1",
        ),
        s(
          "Aorta carries oxygenated blood from the left ventricle",
          "From the chart.",
          "B1",
        ),
      ],
    }),
  ],
});

const transportSubStrand: SubStrandSeed = {
  slug: "animal-transport",
  title: "Transport in Animals",
  description:
    "Circulatory systems, the heart, blood and blood vessels, the cardiac cycle and heart health.",
  concepts: [circulatoryTypes, bloodAndVessels, heartHealth],
};

/* ================================================================== */
/* Sub-strand 3: Gaseous exchange and respiration                      */
/* ================================================================== */

const surfacesTable = table(
  ["Organism", "Respiratory surface", "Medium"],
  [
    ["Amoeba", "Cell surface", "Water"],
    ["Earthworm", "Moist skin", "Air"],
    ["Grasshopper", "Tracheae through spiracles", "Air"],
    ["Tilapia", "Gills", "Water"],
    ["Human", "Alveoli of the lungs", "Air"],
  ],
  "Respiratory surfaces in different animals",
);

const gasTable = table(
  ["Gas", "Inhaled air (%)", "Exhaled air (%)"],
  [
    ["Oxygen", "21", "16"],
    ["Carbon dioxide", "0.04", "4"],
    ["Nitrogen", "78", "78"],
    ["Water vapour", "Variable", "Saturated"],
  ],
  "Composition of inhaled and exhaled air",
);

const breathing = makeConcept({
  slug: "respiratory-surfaces-and-breathing",
  title: "Respiratory surfaces and breathing",
  summary:
    "State the features of a good respiratory surface and explain the mechanism of breathing in humans.",
  lesson: {
    objectives: [
      "Define gaseous exchange and respiration",
      "State the features of an efficient respiratory surface",
      "Describe the human breathing system",
      "Explain inhalation and exhalation in terms of volume and pressure",
    ],
    explanation: [
      "Gaseous exchange is the movement of oxygen into, and carbon dioxide out of, an organism by diffusion at the respiratory surface. It is not the same as respiration, which is the chemical release of energy from food inside cells. A good respiratory surface has a large surface area, is thin (often one cell thick), is moist so that gases dissolve, is richly supplied with blood capillaries, and is ventilated to maintain a steep concentration gradient.",
      "Different animals have different surfaces. Amoeba exchanges gases through its cell surface. An earthworm uses moist skin with capillaries below. Insects have air tubes called tracheae that open through spiracles and end in tracheoles close to the cells. Fish use gills, amphibians use skin and lungs, and mammals have lungs with millions of alveoli.",
      "In humans, air passes through the nostrils, pharynx, larynx, trachea (held open by C-shaped cartilage rings), two bronchi, many bronchioles and finally the alveoli. The lungs are inside the thoracic cavity, protected by the ribcage and separated from the abdomen by the diaphragm. A pleural membrane with fluid reduces friction.",
      "During inhalation, the external intercostal muscles contract to move the ribs upwards and outwards while the diaphragm contracts and flattens. The thoracic volume increases and the pressure inside falls below atmospheric pressure, so air flows in. During exhalation, the muscles relax, the ribs move down and in, and the diaphragm becomes dome-shaped. The volume decreases, the pressure rises above atmospheric pressure and air is forced out. Exhaled air has less oxygen and more carbon dioxide and water vapour than inhaled air.",
    ],
    keyFacts: [
      {
        title: "Respiratory surface",
        statement:
          "Large area, thin, moist, rich blood supply and well ventilated.",
      },
      {
        title: "Inhalation",
        statement:
          "Intercostals and diaphragm contract, volume increases, pressure decreases, air enters.",
      },
      {
        title: "Exhalation",
        statement:
          "Muscles relax, volume decreases, pressure increases, air leaves.",
      },
    ],
    workedExample: {
      problem:
        "From the table, calculate the percentage of oxygen taken up from the air in the lungs.",
      diagram: gasTable,
      steps: [
        "Oxygen in inhaled air = 21%.",
        "Oxygen in exhaled air = 16%.",
        "$21-16=5$ percent of the air is taken up.",
      ],
      answer: "5%",
    },
    commonMistakes: [
      "Using respiration and breathing as if they mean the same thing: breathing is ventilation, respiration is chemical",
      "Saying the diaphragm relaxes and moves upward during inhalation",
      "Saying exhaled air has no oxygen: it still has about 16%",
    ],
    realLifeLink:
      "Dust in a quarry in Mombasa or smoke from a jiko in a poorly ventilated kitchen can damage the delicate lining of the airways, which is why masks and ventilation are important.",
    diagrams: [lungsPhoto, breathingRing, surfacesTable, gasTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Breathing mechanism",
      statement:
        "Air flows from a region of high pressure to low pressure; changing the thorax volume changes the pressure.",
    },
    {
      kind: "property",
      title: "Gas exchange surface",
      statement: "Large, thin, moist, well supplied with blood and ventilated.",
    },
  ],
  questions: [
    vq({
      key: "bio10-aresp-1",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the respiratory surface of an earthworm (the cell marked ?)?",
      diagram: table(
        ["Organism", "Respiratory surface"],
        [
          ["Earthworm", "?"],
          ["Tilapia", "Gills"],
          ["Human", "Alveoli"],
        ],
      ),
      answer: mcq(["Moist skin", "Gills", "Tracheae", "Lungs"], 0),
      finalAnswer: "Moist skin",
      steps: [
        s(
          "Earthworms exchange gases through the moist skin",
          "Surface must be moist.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-aresp-2",
      difficulty: "foundation",
      prompt:
        "Name the sheet of muscle below the lungs that flattens during inhalation.",
      diagram: lungsPhoto,
      answer: text("diaphragm", "the diaphragm"),
      finalAnswer: "Diaphragm",
      steps: [
        s("Diaphragm", "It separates the thorax from the abdomen.", "B1"),
      ],
    }),
    vq({
      key: "bio10-aresp-3",
      difficulty: "standard",
      prompt:
        "In the breathing cycle, what happens to the pressure inside the chest when the muscles contract and the volume of the chest increases?",
      diagram: breathingRing,
      answer: mcq(
        [
          "It increases above atmospheric pressure",
          "It falls below atmospheric pressure",
          "It stays the same",
          "It becomes zero",
        ],
        1,
      ),
      finalAnswer: "It falls below atmospheric pressure",
      steps: [
        s("Volume increases", "Chest expands.", "B1"),
        s(
          "Pressure decreases below atmospheric, so air enters",
          "Inverse relationship.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-aresp-4",
      difficulty: "standard",
      prompt:
        "Study the incomplete breathing cycle. What happens to the ribs when the muscles contract (the stage marked ?)?",
      diagram: ring("Inhalation steps", [
        ["Muscles contract", "Intercostal muscles and the diaphragm contract."],
        ["?"],
        [
          "Pressure falls",
          "The pressure inside the chest is lower than outside.",
        ],
        ["Air enters", "Air flows into the lungs."],
      ]),
      answer: mcq(
        [
          "Ribs move down and in",
          "Ribs move up and out",
          "Ribs do not move",
          "Ribs break",
        ],
        1,
      ),
      finalAnswer: "Ribs move up and out",
      steps: [
        s("External intercostals contract", "Cause the ribcage to rise.", "B1"),
        s("Ribs move up and out", "Increase thorax volume.", "B1"),
      ],
    }),
    vq({
      key: "bio10-aresp-5",
      difficulty: "standard",
      prompt:
        "Use the table. By how many percentage points does the oxygen content of air fall between inhaled and exhaled air?",
      diagram: gasTable,
      answer: num(5, "percentage points"),
      finalAnswer: "5",
      steps: [
        s("$21-16$", "Subtract exhaled from inhaled oxygen.", "M1"),
        s("$=5$", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "bio10-aresp-6",
      difficulty: "advanced",
      prompt:
        "At rest a student breathes 16 times per minute, each breath moving 500 mL of air. During a netball match the student breathes 30 times per minute with 1200 mL per breath. Calculate the increase in the volume of air breathed per minute.",
      diagram: table(
        ["Condition", "Breaths per minute", "Volume per breath (mL)"],
        [
          ["Resting", "16", "500"],
          ["Playing netball", "30", "1200"],
        ],
      ),
      answer: num(28000, "mL"),
      finalAnswer: "28 000 mL per minute",
      steps: [
        s("Resting: $16\\times500=8000$ mL", "Rate × volume.", "M1 A1"),
        s("Netball: $30\\times1200=36000$ mL", "Rate × volume.", "A1"),
        s("$36000-8000=28000$ mL per minute", "Difference.", "A1"),
      ],
    }),
  ],
});

const fishVentilation = flow("Ventilation of Tilapia gills", [
  [
    "Mouth opens, floor lowers",
    "The floor of the buccal (mouth) cavity is lowered and the operculum is shut, so the volume increases and water is drawn in.",
    "fish",
  ],
  [
    "Mouth closes, floor rises",
    "The floor of the mouth cavity rises, increasing pressure in the cavity.",
  ],
  [
    "Water flows over the gills",
    "Water is forced across the gill filaments, where oxygen diffuses into the blood.",
  ],
  [
    "Operculum opens",
    "Water leaves through the gill slit under the operculum, carrying carbon dioxide out.",
  ],
]);

const alveoliTable = table(
  ["Adaptation of the alveolus", "How it helps gaseous exchange"],
  [
    ["Millions of alveoli", "Very large surface area"],
    ["Wall one cell thick", "Short distance for diffusion"],
    [
      "Network of capillaries",
      "Steep concentration gradient maintained as blood removes oxygen",
    ],
    ["Moist inner lining", "Gases dissolve before diffusing"],
    ["Ventilation", "Fresh air keeps oxygen concentration high"],
  ],
  "Adaptations of the alveolus",
);

const alveoliAndGills = makeConcept({
  slug: "gaseous-exchange-in-alveoli-and-gills",
  title: "Gaseous exchange in alveoli and gills",
  summary:
    "Explain how alveoli and fish gills are adapted for gaseous exchange.",
  lesson: {
    objectives: [
      "Describe the structure of the alveolus and how gases move across it",
      "Explain how the alveolus is adapted for gaseous exchange",
      "Describe how Tilapia ventilates its gills",
      "Explain the countercurrent system in fish gills",
    ],
    explanation: [
      "Each lung has about 300 million alveoli, tiny air sacs at the ends of bronchioles. They are surrounded by blood capillaries. Blood arriving from the body has a low oxygen and a high carbon dioxide concentration. Oxygen dissolves in the moisture lining the alveolus and diffuses into the blood, while carbon dioxide diffuses from the blood into the alveolus and is breathed out.",
      "Oxygen combines with haemoglobin in the red blood cells to form oxyhaemoglobin and is carried to tissues, where it is released. The alveolus is adapted by having a huge surface area, a wall one cell thick, a dense capillary network, a moist lining and continuous ventilation.",
      "A bony fish such as Tilapia from Lake Victoria has four pairs of gills protected by a flap called the operculum. Each gill has many filaments covered by thin plates called lamellae, rich in capillaries, giving a large surface area. Tilapia ventilates by lowering the floor of the mouth with the mouth open to draw water in, then closing the mouth and raising the floor to force water over the gills and out under the operculum.",
      "Water flows over the lamellae in the opposite direction to the blood in the capillaries. This countercurrent flow keeps the oxygen concentration in the water higher than in the blood along the whole length of the lamella, so oxygen diffuses all the way and about 80 percent of the oxygen in water is absorbed. Water holds far less oxygen than air, so fish need this efficient system. A fish out of water suffocates because the lamellae stick together, greatly reducing the surface area.",
    ],
    keyFacts: [
      {
        title: "Alveolus",
        statement:
          "Wall one cell thick, moist, richly supplied with capillaries: oxygen diffuses in, carbon dioxide out.",
      },
      {
        title: "Gills",
        statement:
          "Filaments and lamellae give a large surface; the operculum protects them.",
      },
      {
        title: "Countercurrent",
        statement:
          "Water and blood flow in opposite directions to maintain a diffusion gradient along the lamella.",
      },
    ],
    workedExample: {
      problem: "Explain why the walls of the alveoli are only one cell thick.",
      diagram: alveoliTable,
      steps: [
        "Gases move by diffusion, and the rate is faster over a shorter distance.",
        "A wall one cell thick gives the shortest possible diffusion distance between air and blood.",
      ],
      answer:
        "A thin wall gives a short diffusion distance, so gases exchange quickly",
    },
    commonMistakes: [
      "Saying oxygen is actively pumped into the blood: it moves by diffusion",
      "Confusing the operculum with the gills; the operculum only covers and protects them",
      "Saying water and blood flow in the same direction in the gills: they flow in opposite directions",
    ],
    realLifeLink:
      "When water hyacinth covers parts of Lake Victoria it lowers the dissolved oxygen, and Tilapia can be seen gulping at the surface.",
    diagrams: [lungsPhoto, alveoliTable, fishVentilation],
  },
  principles: [
    {
      kind: "principle",
      title: "Diffusion",
      statement:
        "Gases move from high to low concentration; rate is faster across a thin, large, steep surface.",
    },
    {
      kind: "property",
      title: "Countercurrent exchange",
      statement:
        "Opposite flows keep a concentration gradient along the whole gill lamella.",
    },
  ],
  questions: [
    vq({
      key: "bio10-aresp-7",
      difficulty: "foundation",
      prompt:
        "Name the process by which oxygen moves from the alveolus into the blood.",
      diagram: alveoliTable,
      answer: text("diffusion", "by diffusion"),
      finalAnswer: "Diffusion",
      steps: [s("Diffusion", "Movement from high to low concentration.", "B1")],
    }),
    vq({
      key: "bio10-aresp-8",
      difficulty: "foundation",
      prompt:
        "In the flow chart for Tilapia, one step is missing (marked ?). What is it?",
      diagram: flow("Ventilation of Tilapia gills", [
        ["Mouth opens, floor lowers", "Water is drawn into the mouth."],
        [
          "Mouth closes, floor rises",
          "Pressure in the mouth cavity increases.",
        ],
        ["?"],
        ["Operculum opens", "Water leaves."],
      ]),
      answer: mcq(
        [
          "Water is forced over the gills",
          "Air is breathed in",
          "Water is swallowed",
          "Blood stops flowing",
        ],
        0,
      ),
      finalAnswer: "Water is forced over the gills",
      steps: [
        s(
          "The raised floor pushes water across the gill filaments",
          "Gaseous exchange occurs here.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-aresp-9",
      difficulty: "standard",
      prompt:
        "Use the table to state why the thin wall of an alveolus helps gaseous exchange.",
      diagram: alveoliTable,
      answer: mcq(
        [
          "It provides a short diffusion distance",
          "It makes the alveolus rigid",
          "It stores oxygen",
          "It produces mucus",
        ],
        0,
      ),
      finalAnswer: "It provides a short diffusion distance",
      steps: [
        s("A wall one cell thick", "From the table.", "B1"),
        s("Short distance for diffusion", "Faster exchange.", "B1"),
      ],
    }),
    vq({
      key: "bio10-aresp-10",
      difficulty: "standard",
      prompt:
        "In the gills of Tilapia, water flows over the lamellae in the opposite direction to the blood. What is the advantage of this?",
      diagram: fishVentilation,
      answer: mcq(
        [
          "A diffusion gradient is maintained along the whole length of the lamella",
          "Water moves faster",
          "Carbon dioxide is stored",
          "The blood pressure is raised",
        ],
        0,
      ),
      finalAnswer:
        "A diffusion gradient is maintained along the whole length of the lamella",
      steps: [
        s(
          "Water always meets blood with less oxygen",
          "Opposite directions.",
          "B1",
        ),
        s(
          "So oxygen diffuses along the whole lamella",
          "More is absorbed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-aresp-11",
      difficulty: "standard",
      prompt:
        "The graph shows dissolved oxygen in a bay of Lake Victoria at different depths. Tilapia need at least 3 mg per litre. At what depth, in metres, does the oxygen fall to this value?",
      diagram: {
        type: "lineGraph",
        categories: ["0", "2", "4", "6", "8"],
        values: [8, 7.5, 6, 3, 1],
        xLabel: "Depth (m)",
        yLabel: "Dissolved oxygen (mg per litre)",
        yStep: 1,
        caption: "Illustrative data for a calm, warm bay.",
      },
      answer: num(6, "m"),
      finalAnswer: "6 m",
      steps: [
        s("Find 3 mg per litre on the vertical axis", "Read the graph.", "M1"),
        s("Depth = 6 m", "Read the matching depth.", "A1"),
      ],
    }),
    vq({
      key: "bio10-aresp-12",
      difficulty: "advanced",
      prompt:
        "A Tilapia taken out of water suffocates even though air contains much more oxygen than water. Why?",
      diagram: table(
        ["Feature", "Air", "Water"],
        [
          ["Oxygen content", "High", "Low"],
          ["Support for gill lamellae", "None", "Water keeps them apart"],
        ],
      ),
      answer: mcq(
        [
          "The lamellae stick together, so the surface area for gaseous exchange is greatly reduced",
          "Gills cannot absorb oxygen at all",
          "The air has no oxygen",
          "The operculum blocks air",
        ],
        0,
      ),
      finalAnswer:
        "The lamellae stick together, so the surface area for gaseous exchange is greatly reduced",
      steps: [
        s(
          "In air the gill lamellae collapse and stick together",
          "Water supported them before.",
          "B1",
        ),
        s(
          "The surface area falls, so too little oxygen diffuses in",
          "Fish suffocate.",
          "B1",
        ),
      ],
    }),
  ],
});

const aerobicNet = (oxygenLabel = "Oxygen"): Diagram =>
  net(
    "Inputs and outputs of aerobic respiration",
    [
      ["glucose", "Glucose", 0.12, 0.22, undefined, "store"],
      ["oxygen", oxygenLabel, 0.12, 0.78, undefined, "store"],
      ["resp", "Aerobic respiration", 0.5, 0.5, "cog", "process"],
      ["co2", "Carbon dioxide and water", 0.88, 0.22, undefined, "result"],
      ["energy", "Energy (ATP)", 0.88, 0.78, "zap", "result"],
    ],
    [
      ["glucose", "resp"],
      ["oxygen", "resp"],
      ["resp", "co2"],
      ["resp", "energy"],
    ],
    [
      [
        "Inputs",
        "Glucose from digested food and oxygen from the lungs reach every cell in the blood.",
      ],
      [
        "Process",
        "In the mitochondria glucose is completely oxidised to release energy.",
      ],
      [
        "Outputs",
        "Carbon dioxide and water are produced as wastes, and about 38 ATP are made per glucose molecule.",
      ],
    ],
    { aspect: 0.7 },
  );

const exerciseBar: Diagram = {
  type: "barChart",
  categories: ["Resting", "Walking", "Jogging", "Sprinting"],
  values: [16, 20, 32, 45],
  xLabel: "Activity",
  yLabel: "Breaths per minute",
  yStep: 10,
  caption: "Breathing rate of a student during different activities.",
};

const respirationTypes = makeConcept({
  slug: "aerobic-anaerobic-respiration-and-exercise",
  title: "Aerobic and anaerobic respiration, and exercise",
  summary:
    "Compare aerobic and anaerobic respiration in muscles, explain oxygen debt and describe the effects of exercise on breathing.",
  lesson: {
    objectives: [
      "Write word equations for aerobic and anaerobic respiration in muscle",
      "Compare the energy yield of the two types of respiration",
      "Explain the formation of lactic acid and oxygen debt",
      "Describe the effects of exercise on breathing and heart rate",
    ],
    explanation: [
      "Respiration is the chemical process in which food is oxidised in living cells to release energy in the form of ATP. Aerobic respiration needs oxygen: glucose + oxygen → carbon dioxide + water + energy. It occurs in the mitochondria and releases about 38 ATP per glucose molecule.",
      "During vigorous exercise, such as sprinting, muscles use oxygen faster than the blood can supply it. Muscle cells then respire anaerobically (without oxygen): glucose → lactic acid + a small amount of energy (2 ATP per glucose). Anaerobic respiration releases far less energy because glucose is only partly broken down, but it provides energy quickly.",
      "Lactic acid builds up in the muscles and blood and causes fatigue and cramps. After exercise, the extra oxygen needed to oxidise lactic acid (in the liver and muscles) is called the oxygen debt. This is why breathing and heart rate stay high for some time after stopping, until the debt is repaid and the lactic acid has been removed.",
      "During exercise the muscles need more energy, so the rate and depth of breathing and the heart rate increase. This brings in more oxygen and removes the extra carbon dioxide, and the blood carries these gases faster. Regular exercise strengthens the heart and breathing muscles and improves fitness.",
    ],
    keyFacts: [
      {
        title: "Aerobic respiration",
        statement:
          "Glucose + oxygen → carbon dioxide + water + energy (about 38 ATP).",
      },
      {
        title: "Anaerobic respiration in muscles",
        statement: "Glucose → lactic acid + energy (2 ATP).",
      },
      {
        title: "Oxygen debt",
        statement:
          "The extra oxygen needed after exercise to oxidise the lactic acid built up.",
      },
    ],
    workedExample: {
      problem:
        "Explain why a 100 m sprinter pants for several minutes after the race.",
      diagram: aerobicNet(),
      steps: [
        "During the sprint the muscles respired anaerobically and produced lactic acid.",
        "After the race, extra oxygen is needed to oxidise the lactic acid: the oxygen debt.",
        "Fast breathing and a fast heart rate supply this oxygen until the debt is repaid.",
      ],
      answer: "To repay the oxygen debt by oxidising lactic acid",
    },
    commonMistakes: [
      "Saying anaerobic respiration in muscles produces alcohol and carbon dioxide: that is in yeast",
      "Saying lactic acid is produced by aerobic respiration",
      "Thinking that breathing slows down immediately after exercise",
    ],
    realLifeLink:
      "A matatu tout who sprints to catch a departing matatu pants afterwards because his muscles built up lactic acid. Athletes in Eldoret jog slowly after a race to clear lactic acid.",
    diagrams: [
      aerobicNet(),
      table(
        ["Feature", "Aerobic respiration", "Anaerobic respiration (muscle)"],
        [
          ["Oxygen", "Needed", "Not needed"],
          ["Products", "Carbon dioxide and water", "Lactic acid"],
          ["Energy per glucose", "About 38 ATP", "2 ATP"],
          ["Site", "Cytoplasm and mitochondria", "Cytoplasm"],
        ],
        "Comparison of respiration types",
      ),
      exerciseBar,
      {
        type: "lineGraph",
        categories: ["0", "2", "4", "6", "8", "10", "12", "14", "16"],
        values: [1, 1, 5, 9, 6, 3, 1.5, 1, 1],
        xLabel: "Time (minutes)",
        yLabel: "Lactic acid in blood (units)",
        yStep: 2,
        caption: "A runner exercises from minute 2 to minute 6.",
      },
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Oxygen debt",
      statement:
        "The extra oxygen required after exercise to oxidise the lactic acid that has accumulated.",
    },
    {
      kind: "property",
      title: "Energy yield",
      statement:
        "Aerobic respiration yields about 19 times more ATP per glucose than anaerobic respiration in muscle.",
    },
  ],
  questions: [
    vq({
      key: "bio10-aresp-13",
      difficulty: "foundation",
      prompt:
        "Name the substance produced in muscles during anaerobic respiration that causes cramps.",
      answer: text("lactic acid", "lactate"),
      finalAnswer: "Lactic acid",
      steps: [
        s("Lactic acid", "Product of anaerobic respiration in muscle.", "B1"),
      ],
    }),
    vq({
      key: "bio10-aresp-14",
      difficulty: "foundation",
      prompt:
        "In the flow chart for aerobic respiration, which substance is missing (marked ?)?",
      diagram: aerobicNet("?"),
      answer: mcq(["Oxygen", "Lactic acid", "Carbon monoxide", "Nitrogen"], 0),
      finalAnswer: "Oxygen",
      steps: [
        s(
          "Aerobic respiration needs oxygen",
          "Glucose + oxygen is the input.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-aresp-15",
      difficulty: "standard",
      prompt:
        "The bar chart shows the breathing rate of a student. Calculate the increase in breathing rate from resting to sprinting.",
      diagram: exerciseBar,
      answer: num(29, "breaths per minute"),
      finalAnswer: "29 breaths per minute",
      steps: [
        s("Resting = 16; sprinting = 45", "Read the chart.", "B1"),
        s("$45-16=29$", "Subtract.", "M1 A1"),
      ],
    }),
    vq({
      key: "bio10-aresp-16",
      difficulty: "standard",
      prompt:
        "The bar chart shows oxygen consumption of a runner. Why does oxygen consumption stay above the resting value after exercise stops?",
      diagram: {
        type: "barChart",
        categories: [
          "Rest",
          "During exercise",
          "2 min after",
          "6 min after",
          "10 min after",
        ],
        values: [0.3, 3.0, 1.2, 0.6, 0.3],
        xLabel: "Time",
        yLabel: "Oxygen used (litres per minute)",
        yStep: 1,
      },
      answer: mcq(
        [
          "To repay the oxygen debt by oxidising lactic acid",
          "Because the muscles are making more glucose",
          "Because the lungs are damaged",
          "Because carbon dioxide is being made from nitrogen",
        ],
        0,
      ),
      finalAnswer: "To repay the oxygen debt by oxidising lactic acid",
      steps: [
        s(
          "Lactic acid built up during exercise",
          "Anaerobic respiration.",
          "B1",
        ),
        s(
          "Extra oxygen is needed to oxidise it: the oxygen debt",
          "Explanation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-aresp-17",
      difficulty: "standard",
      prompt:
        "Name the organ that converts much of the lactic acid back to glucose or oxidises it after exercise.",
      diagram: digestivePhoto,
      answer: text("liver", "the liver"),
      finalAnswer: "Liver",
      steps: [
        s("Liver", "Lactic acid is transported there in the blood.", "B1"),
      ],
    }),
    vq({
      key: "bio10-aresp-18",
      difficulty: "advanced",
      prompt:
        "Study the table. How many times more ATP does aerobic respiration release than anaerobic respiration per molecule of glucose?",
      diagram: table(
        ["Type of respiration", "ATP per glucose"],
        [
          ["Aerobic", "38"],
          ["Anaerobic (muscle)", "2"],
        ],
      ),
      answer: num(19, "times"),
      finalAnswer: "19 times",
      steps: [
        s("$\\frac{38}{2}$", "Compare the energy released.", "M1"),
        s("$=19$", "Calculation.", "A1"),
      ],
    }),
  ],
});

const respirationSubStrand: SubStrandSeed = {
  slug: "animal-gaseous-exchange-and-respiration",
  title: "Gaseous Exchange and Respiration in Animals",
  description:
    "Respiratory surfaces, breathing, the alveolus, fish gills, aerobic and anaerobic respiration and exercise.",
  concepts: [breathing, alveoliAndGills, respirationTypes],
};

export const animalPhysiology: StrandSeed = {
  slug: "anatomy-and-physiology-of-animals",
  title: "Anatomy and Physiology of Animals",
  subStrands: [nutritionSubStrand, transportSubStrand, respirationSubStrand],
};
