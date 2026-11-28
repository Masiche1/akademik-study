import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  IMG,
  img,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 6 Science and Technology, Strand: Human Body and Simple Machines.
 * Sub-strands: the human body (digestive system; skeletal and muscular
 * systems); simple machines (pulleys; wheels and axles). */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const digestivePath = flow(
  "Path of food through the digestive system",
  [
    [
      "Mouth",
      "Teeth grind food and saliva starts breaking it down chemically.",
      "hand",
    ],
    [
      "Oesophagus",
      "Muscles push the food down to the stomach in waves.",
      "human",
    ],
    [
      "Stomach",
      "Gastric juice mixes with food and breaks it into a thick liquid.",
      "box",
    ],
    [
      "Small intestine",
      "Most digestion ends here and digested food is absorbed into the blood.",
      "leaf",
    ],
    [
      "Large intestine",
      "Water is absorbed back and the waste moves on to be removed.",
      "recycle",
    ],
  ],
  {
    caption:
      "Food travels one way through the digestive system from mouth to anus.",
  },
);

const teethTable = table(
  ["Type of tooth", "Job", "Example food"],
  [
    ["Incisors", "Cut food", "Bite off a piece of bread"],
    ["Canines", "Tear food", "Tear meat or sugarcane"],
    ["Premolars", "Crush food", "Crush nuts"],
    ["Molars", "Grind food", "Grind ugali before swallowing"],
  ],
  "Types of teeth and their jobs",
);

const digestionTable = table(
  ["Organ", "What happens there"],
  [
    ["Mouth", "Teeth chew; saliva begins starch digestion"],
    ["Stomach", "Acid and enzymes turn food into a liquid"],
    ["Liver", "Makes bile that helps digest fats"],
    ["Small intestine", "Food is digested fully and absorbed"],
    ["Large intestine", "Water is absorbed; waste is formed"],
  ],
  "Where digestion and absorption happen",
);

const skeletalTable = table(
  ["Part", "Job"],
  [
    ["Skull", "Protects the brain"],
    ["Ribs", "Protect the heart and lungs"],
    ["Spine", "Supports the body and protects the spinal cord"],
    ["Pelvis", "Supports the body when sitting and standing"],
    ["Bones of arms and legs", "Allow movement with muscles"],
  ],
  "Main parts of the skeleton and what they protect",
);

const pulleyTable = table(
  ["Type of pulley", "How it is fixed", "What it does"],
  [
    ["Fixed pulley", "Wheel is fixed to a support", "Changes the direction of the force"],
    ["Movable pulley", "Wheel moves with the load", "Makes lifting easier, halves the effort"],
    ["Block and tackle", "Several pulleys joined together", "Gives the biggest mechanical advantage"],
  ],
  "Types of pulleys",
);

const wheelAxleTable = table(
  ["Machine part", "Role"],
  [
    ["Wheel", "Turns around the axle and rolls instead of sliding"],
    ["Axle", "The central rod the wheel turns on"],
    ["Force applied", "A small effort over a long distance lifts a heavy load"],
  ],
  "Wheel and axle",
);

const machinesTable = table(
  ["Machine", "How it works"],
  [
    ["Lever", "A bar turns on a fixed point called the fulcrum"],
    ["Inclined plane", "A sloping surface makes lifting easier"],
    ["Pulley", "A grooved wheel turns a rope to lift loads"],
    ["Wheel and axle", "A wheel turns on an axle to move or lift"],
  ],
  "Simple machines and how they work",
);

/* ------------------------------------------------------------------ */
/* 1. Digestive system                                                */
/* ------------------------------------------------------------------ */

const digestiveSystem = makeConcept({
  slug: "g6-digestive-system",
  title: "The digestive system",
  summary:
    "Describe the parts of the digestive system, explain mechanical and chemical digestion, and trace the path of food from mouth to anus.",
  lesson: {
    objectives: [
      "Name the main organs of the digestive system in order",
      "Explain mechanical and chemical digestion",
      "State the function of teeth, stomach, small and large intestine",
      "Describe where food is digested and where nutrients are absorbed",
    ],
    explanation: [
      "Digestion is the process of breaking down food into small pieces that the body can use. It happens in a long tube called the alimentary canal, which runs from the mouth to the anus. Food also passes through accessory organs such as the liver, which makes bile, and the pancreas, which makes digestive juices.",
      "Digestion is of two kinds. Mechanical digestion breaks food into smaller pieces without changing it chemically; teeth chewing and the muscles of the stomach do this. Chemical digestion uses enzymes and acids to change food into simpler substances that can be absorbed; saliva, gastric juice and intestinal juice do this.",
      "Teeth have different shapes for different jobs. Incisors at the front cut food, canines tear it, and premolars and molars at the back crush and grind it. Grinding food well makes chemical digestion faster.",
      "The small intestine is where most digestion is finished and where digested food is absorbed into the blood. The large intestine absorbs water back into the body, and the solid waste that remains passes out through the rectum and anus.",
    ],
    keyFacts: [
      {
        title: "Digestion",
        statement:
          "Breaking down food into small, absorbable substances; it happens in the alimentary canal.",
      },
      {
        title: "Mechanical digestion",
        statement: "Breaking food into smaller pieces by chewing and stomach muscles.",
      },
      {
        title: "Chemical digestion",
        statement: "Using enzymes and acids to change food into simpler substances.",
      },
      {
        title: "Absorption",
        statement:
          "Digested food passes into the blood mainly in the small intestine.",
      },
      {
        title: "Teeth",
        statement:
          "Incisors cut, canines tear, and premolars and molars crush and grind.",
      },
    ],
    workedExample: {
      problem:
        "Describe what happens to a piece of boiled maize as it travels through the digestive system.",
      diagram: digestivePath,
      steps: [
        "In the mouth, teeth grind the maize and saliva begins chemical digestion.",
        "The oesophagus pushes it to the stomach, where gastric juice turns it into a liquid.",
        "In the small intestine, enzymes finish digestion and nutrients are absorbed.",
        "In the large intestine, water is absorbed and the waste passes out through the anus.",
      ],
      answer:
        "The maize is chewed in the mouth, pushed to the stomach, digested in the small intestine, and the waste is removed after water is absorbed in the large intestine.",
    },
    commonMistakes: [
      "Saying food is absorbed in the stomach; absorption happens mainly in the small intestine",
      "Confusing mechanical digestion with chemical digestion",
      "Thinking food goes to the lungs or heart first",
      "Forgetting that water is absorbed in the large intestine",
    ],
    realLifeLink:
      "Eating slowly and chewing food well in the mouth makes digestion easier, which is why doctors advise chewing each mouthful properly.",
    diagrams: [digestivePath, teethTable, digestionTable, img(IMG.digestive, "Diagram of the human digestive system")],
  },
  principles: [
    {
      kind: "definition",
      title: "Digestion",
      statement:
        "Digestion is the breakdown of food into small substances that the body can absorb and use.",
    },
    {
      kind: "principle",
      title: "Two kinds of digestion",
      statement:
        "Mechanical digestion breaks food physically; chemical digestion changes it using enzymes and acids.",
    },
    {
      kind: "principle",
      title: "One-way canal",
      statement:
        "Food travels one way through the alimentary canal from mouth to anus.",
    },
  ],
  questions: [
    q1(
      "st6b-digest-01",
      "foundation",
      "What is digestion?",
      mcq(
        [
          "Breathing in oxygen",
          "Breaking down food into small absorbable substances",
          "Pumping blood around the body",
          "Growing taller",
        ],
        1,
      ),
      "Breaking down food into small absorbable substances",
      [
        "Digestion prepares food for absorption.",
        "It happens in the alimentary canal.",
      ],
    ),
    q1(
      "st6b-digest-02",
      "foundation",
      "Which organ is the first part of the digestive system that food enters?",
      mcq(["Stomach", "Small intestine", "Mouth", "Large intestine"], 2),
      "Mouth",
      ["Food enters through the mouth first.", "Teeth and saliva begin digestion there."],
    ),
    q1(
      "st6b-digest-03",
      "foundation",
      "Which organ pushes food down to the stomach?",
      mcq(["Oesophagus", "Rectum", "Liver", "Large intestine"], 0),
      "Oesophagus",
      ["The oesophagus is the tube between mouth and stomach.", "Its muscles push food down."],
    ),
    q1(
      "st6b-digest-05",
      "foundation",
      "Which fluid is made by the liver to help digest fats?",
      text(["bile", "bile juice", "bile from the liver"]),
      "Bile",
      ["The liver makes bile.", "Bile helps digest fats."],
    ),
    q1(
      "st6b-digest-06",
      "foundation",
      "What is the job of the large intestine?",
      mcq(
        [
          "Digest proteins completely",
          "Absorb water and form waste",
          "Store food for a long time",
          "Make bile",
        ],
        1,
      ),
      "Absorb water and form waste",
      ["The large intestine absorbs water back into the body.", "What remains is solid waste."],
    ),
    q1(
      "st6b-digest-08",
      "foundation",
      "Which teeth are used for grinding food?",
      mcq(["Incisors", "Canines", "Premolars and molars", "All teeth equally"], 2),
      "Premolars and molars",
      ["The back teeth have broad surfaces.", "They crush and grind food."],
    ),
    q1(
      "st6b-digest-09",
      "foundation",
      "Chewing food in the mouth is an example of:",
      mcq(
        [
          "Chemical digestion",
          "Mechanical digestion",
          "Absorption",
          "Excretion",
        ],
        1,
      ),
      "Mechanical digestion",
      ["Mechanical digestion breaks food into smaller pieces physically.", "Chewing does not change food chemically."],
    ),
    q1(
      "st6b-digest-11",
      "foundation",
      "What is the alimentary canal?",
      text([
        "the tube through which food passes",
        "a long tube from mouth to anus",
        "the digestive system tube",
      ]),
      "The tube through which food passes from mouth to anus",
      ["The alimentary canal carries food through digestion.", "It runs from mouth to anus."],
    ),
    q1(
      "st6b-digest-12",
      "foundation",
      "Use the digestive system diagram. Which organ comes right after the mouth?",
      mcq(["Stomach", "Small intestine", "Oesophagus", "Large intestine"], 2),
      "Oesophagus",
      ["Food passes from the mouth down the oesophagus.", "It then reaches the stomach."],
      digestivePath,
    ),
    bq({
      key: "st6b-digest-13",
      difficulty: "standard",
      prompt:
        "List the parts of the digestive system in the correct order from mouth to anus.",
      answer: text([
        "mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus",
        "mouth, oesophagus, stomach, small intestine, large intestine, anus",
      ]),
      finalAnswer:
        "Mouth > oesophagus > stomach > small intestine > large intestine > rectum > anus",
      steps: [
        ["Food starts at the mouth.", "Identify the first organ.", "B1"],
        ["The correct order is mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus.", "Award marks for a correct sequence.", "A1"],
      ],
      notes: ["Accept the order written as a list or with arrows."],
    }),
    q1(
      "st6b-digest-14",
      "standard",
      "Explain the difference between mechanical and chemical digestion.",
      mcq(
        [
          "They are the same thing",
          "Mechanical breaks food physically; chemical changes it with enzymes",
          "Chemical only happens in the mouth",
          "Mechanical uses acids",
        ],
        1,
      ),
      "Mechanical breaks food physically; chemical changes it with enzymes",
      ["Mechanical digestion only reduces size.", "Chemical digestion changes food chemically."],
    ),
    q1(
      "st6b-digest-15",
      "standard",
      "Why are the back teeth (molars) broad and flat?",
      mcq(
        [
          "To look nice",
          "To crush and grind food",
          "To cut food quickly",
          "To tear flesh",
        ],
        1,
      ),
      "To crush and grind food",
      ["Broad flat surfaces are good for grinding.", "This makes chemical digestion easier."],
    ),
    bq({
      key: "st6b-digest-16",
      difficulty: "standard",
      prompt:
        "Use the digestive system diagram. State what happens to food in the stomach and in the small intestine.",
      diagram: digestivePath,
      answer: text([
        "stomach mixes food with gastric juice; small intestine digests fully and absorbs nutrients",
        "in the stomach food becomes a liquid; in the small intestine nutrients are absorbed",
      ]),
      finalAnswer:
        "In the stomach gastric juice turns food into a liquid; in the small intestine food is digested fully and absorbed into the blood.",
      steps: [
        ["The stomach mixes food with acid and enzymes.", "This is mechanical and chemical digestion.", "M1"],
        ["The small intestine finishes digestion and absorbs nutrients.", "Absorption happens mainly here.", "A1"],
      ],
    }),
    q1(
      "st6b-digest-17",
      "standard",
      "What happens to water in the large intestine?",
      mcq(
        [
          "It is digested into sugar",
          "It is absorbed back into the body",
          "It becomes bile",
          "It passes straight out",
        ],
        1,
      ),
      "It is absorbed back into the body",
      ["The large intestine absorbs water.", "This makes the waste solid."],
    ),
    bq({
      key: "st6b-digest-18",
      difficulty: "standard",
      prompt:
        "Name two accessory organs that help digestion but are not part of the alimentary canal.",
      answer: text([
        "liver and pancreas",
        "liver, pancreas",
        "the liver and the pancreas",
      ]),
      finalAnswer: "Liver and pancreas",
      steps: [
        ["Accessory organs release juices into the canal.", "Identify organs beside the canal.", "B1"],
        ["The liver makes bile; the pancreas makes digestive juice.", "Any two correct organs earn the marks.", "A1"],
      ],
      notes: ["Accept liver and pancreas in any order."],
    }),
    q1(
      "st6b-digest-19",
      "standard",
      "Why is the small intestine folded into many villi?",
      mcq(
        [
          "To store waste",
          "To increase surface area for absorbing food",
          "To grind food",
          "To push food faster",
        ],
        1,
      ),
      "To increase surface area for absorbing food",
      ["More surface area means more absorption.", "Villi are tiny finger-like folds."],
    ),
    q1(
      "st6b-digest-20",
      "standard",
      "What is the role of saliva in digestion?",
      mcq(
        [
          "It kills all germs instantly",
          "It moistens food and begins starch digestion",
          "It absorbs nutrients",
          "It forms waste",
        ],
        1,
      ),
      "It moistens food and begins starch digestion",
      ["Saliva contains enzymes.", "It starts chemical digestion of starch."],
    ),
    bq({
      key: "st6b-digest-21",
      difficulty: "advanced",
      prompt:
        "A student says: \"Food is digested in the stomach and absorbed in the stomach.\" Correct the statement.",
      answer: text([
        "food is partly digested in the stomach but absorbed mainly in the small intestine",
        "digestion happens in the stomach but absorption happens in the small intestine",
      ]),
      finalAnswer:
        "Digestion begins in the mouth and continues in the stomach, but absorption happens mainly in the small intestine.",
      steps: [
        ["Digestion happens in the mouth, stomach and small intestine.", "The stomach only partly digests food.", "M1"],
        ["Absorption of nutrients happens mainly in the small intestine.", "Correct the absorption claim.", "A1"],
      ],
    }),
    q1(
      "st6b-digest-22",
      "standard",
      "Which sequence correctly shows the path of food?",
      mcq(
        [
          "Mouth > stomach > oesophagus > small intestine",
          "Mouth > oesophagus > stomach > small intestine",
          "Stomach > mouth > large intestine > oesophagus",
          "Oesophagus > mouth > stomach > large intestine",
        ],
        1,
      ),
      "Mouth > oesophagus > stomach > small intestine",
      ["The oesophagus connects mouth to stomach.", "Food then reaches the small intestine."],
    ),
    q1(
      "st6b-digest-23",
      "advanced",
      "Why does the body need both mechanical and chemical digestion?",
      mcq(
        [
          "Mechanical digestion is enough on its own",
          "Chewing increases surface area so enzymes can work faster",
          "Chemical digestion makes food bigger",
          "They are two names for the same process",
        ],
        1,
      ),
      "Chewing increases surface area so enzymes can work faster",
      ["Smaller pieces have more surface area.", "Enzymes can then digest the food quickly."],
    ),
    bq({
      key: "st6b-digest-24",
      difficulty: "advanced",
      prompt:
        "Explain why a person who does not chew food well may suffer from indigestion.",
      answer: text([
        "large pieces are harder to digest so enzymes cannot work well and the stomach struggles",
        "food is not broken down enough so digestion is slow and incomplete",
      ]),
      finalAnswer:
        "Large pieces of food are hard for enzymes and stomach acid to break down, so digestion is slow and the stomach may feel uncomfortable.",
      steps: [
        ["Chewing is mechanical digestion that breaks food into small pieces.", "Small pieces have more surface area.", "M1"],
        ["Without chewing, enzymes and acid cannot digest the food well.", "Digestion becomes slow and incomplete, causing indigestion.", "A1"],
      ],
    }),
    q1(
      "st6b-digest-25",
      "advanced",
      "Bile is produced by the liver but stored in the gall bladder. What is the main function of bile?",
      mcq(
        [
          "To digest proteins",
          "To help break fats into smaller droplets",
          "To kill all bacteria",
          "To absorb water",
        ],
        1,
      ),
      "To help break fats into smaller droplets",
      ["Bile emulsifies fats.", "This makes fat digestion by enzymes easier."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Skeletal and muscular systems                                  */
/* ------------------------------------------------------------------ */

const skeletalMuscular = makeConcept({
  slug: "g6-skeletal-muscular",
  title: "The skeletal and muscular systems",
  summary:
    "Describe the functions of the skeleton, identify bones and joints, and explain how muscles work in pairs to produce movement.",
  lesson: {
    objectives: [
      "State the functions of the skeleton",
      "Identify the main parts of the skeleton and what they protect",
      "Distinguish fixed, slightly movable and freely movable joints",
      "Explain how muscles work in pairs to move bones",
    ],
    explanation: [
      "The skeleton is made of bones joined together. It has four main jobs: it supports the body and gives it shape, it protects soft organs such as the brain, heart and lungs, it helps the body to move together with muscles, and the bone marrow inside bones makes blood cells.",
      "Bones meet at joints. Joints that do not move, such as the joints between the bones of the skull, are called fixed joints. Joints that allow only slight movement, such as those between the vertebrae of the spine, are slightly movable joints. Joints that allow free movement, such as the shoulder, elbow, hip and knee, are freely movable joints. Ligaments hold bones together at joints.",
      "Muscles are attached to bones by tough cords called tendons. Muscles can only pull, never push. They therefore work in pairs: when one muscle contracts and pulls a bone, the muscle on the opposite side relaxes and stretches. To move the bone back, the pair swaps roles. This is why bending and straightening the arm needs two muscles working together.",
      "Muscles are of two kinds. Voluntary muscles are under our control and move the skeleton, such as the muscles of the arm and leg. Involuntary muscles work automatically, such as the muscles that push food through the alimentary canal and the heart muscle.",
    ],
    keyFacts: [
      {
        title: "Skeleton functions",
        statement: "Support, protection, movement and blood cell production.",
      },
      {
        title: "Fixed joint",
        statement: "A joint that does not allow movement, like joints in the skull.",
      },
      {
        title: "Freely movable joint",
        statement:
          "A joint allowing free movement, such as the shoulder, elbow, hip and knee.",
      },
      {
        title: "Tendon",
        statement: "A tough cord that attaches a muscle to a bone.",
      },
      {
        title: "Muscles in pairs",
        statement:
          "Muscles only pull, so they work in pairs to move a bone back and forth.",
      },
    ],
    workedExample: {
      problem:
        "Explain how you straighten your bent arm using muscles.",
      steps: [
        "When the arm is bent, the biceps muscle is contracted and the triceps is relaxed.",
        "To straighten the arm, the triceps contracts and pulls the forearm bone.",
        "At the same time the biceps relaxes and stretches.",
        "The two muscles work as a pair to move the arm.",
      ],
      answer:
        "The triceps contracts to pull the forearm straight while the biceps relaxes; muscles work in pairs to produce movement.",
    },
    commonMistakes: [
      "Saying muscles push bones; muscles can only pull",
      "Thinking one muscle alone can move a limb both ways",
      "Confusing tendons with ligaments",
      "Forgetting that the skeleton also makes blood cells",
    ],
    realLifeLink:
      "Regular exercise and foods rich in calcium, such as milk and leafy vegetables, keep bones and muscles strong for everyday work and play.",
    diagrams: [skeletalTable, machinesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Skeleton",
      statement:
        "The skeleton is the framework of bones that supports the body, protects organs and works with muscles for movement.",
    },
    {
      kind: "principle",
      title: "Muscles pull only",
      statement:
        "Muscles can only contract and pull; they work in pairs so one relaxes while the other contracts.",
    },
    {
      kind: "principle",
      title: "Joints",
      statement:
        "Joints join bones and allow fixed, slight or free movement depending on their type.",
    },
  ],
  questions: [
    q1(
      "st6b-skel-01",
      "foundation",
      "What is the skeleton?",
      mcq(
        [
          "A covering of skin",
          "A framework of bones",
          "A system of nerves",
          "A set of muscles only",
        ],
        1,
      ),
      "A framework of bones",
      ["The skeleton is made of bones.", "It supports and protects the body."],
    ),
    q1(
      "st6b-skel-02",
      "foundation",
      "Which of these is NOT a function of the skeleton?",
      mcq(
        [
          "Protecting the heart",
          "Making blood cells",
          "Digesting food",
          "Supporting the body",
        ],
        2,
      ),
      "Digesting food",
      ["Digestion is the work of the digestive system.", "The skeleton supports, protects, moves and makes blood cells."],
    ),
    q1(
      "st6b-skel-03",
      "foundation",
      "Which part of the skeleton protects the brain?",
      mcq(["Ribs", "Pelvis", "Skull", "Spine"], 2),
      "Skull",
      ["The skull is the bony case around the brain.", "It protects the brain from injury."],
    ),
    q1(
      "st6b-skel-04",
      "foundation",
      "Which part of the skeleton protects the heart and lungs?",
      mcq(["Skull", "Ribs", "Pelvis", "Jaw"], 1),
      "Ribs",
      ["The ribs form a cage around the chest.", "They protect the heart and lungs."],
      skeletalTable,
    ),
    q1(
      "st6b-skel-05",
      "foundation",
      "What is a joint?",
      mcq(
        [
          "Where two muscles meet",
          "Where two bones meet",
          "A type of tendon",
          "A blood vessel",
        ],
        1,
      ),
      "Where two bones meet",
      ["Joints join bones together.", "They allow movement between bones."],
    ),
    q1(
      "st6b-skel-06",
      "foundation",
      "Which joint allows free movement?",
      mcq(["Joints in the skull", "Elbow", "Joints between vertebrae", "Joints in the ribs"], 1),
      "Elbow",
      ["The elbow is a freely movable joint.", "Shoulder, hip and knee are also freely movable."],
    ),
    q1(
      "st6b-skel-08",
      "foundation",
      "Muscles can only:",
      mcq(["Push", "Pull", "Twist", "Grow"], 1),
      "Pull",
      ["Muscles contract and pull bones.", "They cannot push."],
    ),
    q1(
      "st6b-skel-10",
      "foundation",
      "Which muscles work without our control?",
      mcq(
        ["Muscles of the arm", "Heart and gut muscles", "Muscles of the leg", "Muscles of the face only"],
        1,
      ),
      "Heart and gut muscles",
      ["These are involuntary muscles.", "They work automatically."],
    ),
    q1(
      "st6b-skel-12",
      "foundation",
      "Use the skeleton diagram. Which bones protect organs in the chest?",
      mcq(["Skull", "Ribs", "Pelvis", "Jaw"], 1),
      "Ribs",
      ["The rib cage surrounds the chest.", "It protects the heart and lungs."],
      skeletalTable,
    ),
    bq({
      key: "st6b-skel-13",
      difficulty: "standard",
      prompt:
        "State any three functions of the human skeleton.",
      answer: text([
        "support the body, protect organs, help in movement",
        "supports the body and protects organs and makes blood cells",
        "protection, support and movement",
      ]),
      finalAnswer: "e.g. Supporting the body, protecting organs and helping movement",
      steps: [
        ["The skeleton supports the body and gives it shape.", "Identify one function.", "B1"],
        ["Any two more: protects organs, helps movement, makes blood cells.", "Award 1 mark per correct function, max 3.", "A1"],
      ],
      notes: ["Accept any three correct functions."],
    }),
    q1(
      "st6b-skel-14",
      "standard",
      "Distinguish between a fixed joint and a freely movable joint.",
      mcq(
        [
          "Fixed joints move freely; freely movable joints do not move",
          "Fixed joints do not move; freely movable joints allow free movement",
          "Both allow the same movement",
          "Fixed joints are in the arm",
        ],
        1,
      ),
      "Fixed joints do not move; freely movable joints allow free movement",
      ["Skull joints are fixed.", "Elbow and knee joints are freely movable."],
    ),
    q1(
      "st6b-skel-15",
      "standard",
      "Why do muscles work in pairs?",
      mcq(
        [
          "To make the body heavier",
          "Because muscles can only pull, not push",
          "To keep bones warm",
          "To produce blood",
        ],
        1,
      ),
      "Because muscles can only pull, not push",
      ["One muscle pulls while the other relaxes.", "They swap roles to move back."],
    ),
    bq({
      key: "st6b-skel-16",
      difficulty: "standard",
      prompt:
        "Describe what happens in the arm muscles when you bend your elbow and then straighten it.",
      answer: text([
        "biceps contracts to bend, then triceps contracts to straighten while biceps relaxes",
        "one muscle contracts to bend and the opposite muscle contracts to straighten",
      ]),
      finalAnswer:
        "The biceps contracts to bend the arm; to straighten it, the triceps contracts and the biceps relaxes.",
      steps: [
        ["Bending uses the biceps contracting while the triceps relaxes.", "Muscles work in pairs.", "M1"],
        ["Straightening uses the triceps contracting while the biceps relaxes.", "The pair swaps roles.", "A1"],
      ],
    }),
    q1(
      "st6b-skel-17",
      "standard",
      "Which is a slightly movable joint?",
      mcq(["Shoulder", "Joints between vertebrae", "Elbow", "Wrist"], 1),
      "Joints between vertebrae",
      ["The spine allows slight movement between vertebrae.", "Shoulder, elbow and wrist are freely movable."],
    ),
    q1(
      "st6b-skel-18",
      "standard",
      "What is the role of ligaments?",
      mcq(
        [
          "Attach muscles to bones",
          "Hold bones together at joints",
          "Make blood cells",
          "Connect nerves to muscles",
        ],
        1,
      ),
      "Hold bones together at joints",
      ["Ligaments join bone to bone.", "They keep joints stable."],
    ),
    q1(
      "st6b-skel-19",
      "standard",
      "Name two voluntary muscles and two involuntary muscles.",
      text([
        "arm and leg muscles voluntary; heart and gut muscles involuntary",
        "voluntary: biceps, triceps; involuntary: heart, stomach wall",
      ]),
      "e.g. Arm muscles voluntary; heart muscle involuntary",
      ["Voluntary muscles are under our control.", "Involuntary muscles work automatically."],
    ),
    bq({
      key: "st6b-skel-20",
      difficulty: "advanced",
      prompt:
        "A person eats a diet with very little calcium. Explain two problems that could affect the skeleton.",
      answer: text([
        "bones become weak and soft and may bend or break easily; joints may hurt",
        "weak bones and poor growth of the skeleton",
      ]),
      finalAnswer:
        "Bones may become weak, soft and bend easily because calcium is needed to keep bones hard and strong.",
      steps: [
        ["Calcium is needed to build strong bones.", "Identify what calcium does.", "B1"],
        ["Lack of calcium weakens bones and can cause poor growth.", "State the effect on the skeleton.", "A1"],
      ],
    }),
    q1(
      "st6b-skel-21",
      "standard",
      "Why can you not move your arm using only the biceps muscle?",
      mcq(
        [
          "The biceps is too small",
          "Muscles only pull, so a second muscle is needed to pull back",
          "Bones are too heavy",
          "The joint is broken",
        ],
        1,
      ),
      "Muscles only pull, so a second muscle is needed to pull back",
      ["The triceps must contract to straighten the arm.", "One muscle cannot push the bone back."],
    ),
    q1(
      "st6b-skel-22",
      "standard",
      "Use the skeleton diagram. Which bones protect the spinal cord?",
      mcq(["Skull", "Ribs", "Vertebrae of the spine", "Pelvis"], 2),
      "Vertebrae of the spine",
      ["The vertebrae form a column around the spinal cord.", "They protect it from injury."],
      skeletalTable,
    ),
    q1(
      "st6b-skel-23",
      "advanced",
      "Explain why the skull joints are fixed but the shoulder joints are freely movable.",
      mcq(
        [
          "All joints are the same",
          "The skull needs protection so its joints do not move; the shoulder needs free movement",
          "Skull joints are weaker",
          "Shoulder joints protect organs",
        ],
        1,
      ),
      "The skull needs protection so its joints do not move; the shoulder needs free movement",
      ["Fixed joints give protection where needed.", "Freely movable joints allow the arm to move in many directions."],
    ),
    bq({
      key: "st6b-skel-24",
      difficulty: "advanced",
      prompt:
        "Explain how the skeleton and muscles work together to lift a heavy book.",
      answer: text([
        "muscles contract and pull on tendons which pull on bones; the skeleton provides the framework that moves",
        "the muscles pull the bones of the arm and the skeleton transmits the movement",
      ]),
      finalAnswer:
        "Muscles contract, pull on tendons attached to bones, and the bones of the skeleton move to lift the book.",
      steps: [
        ["Muscles contract and pull on the tendons.", "Tendons attach muscle to bone.", "M1"],
        ["The bones of the skeleton move as a framework.", "The skeleton and muscles work together.", "A1"],
      ],
    }),
    q1(
      "st6b-skel-25",
      "advanced",
      "If a tendon is torn, what is the most likely result?",
      mcq(
        [
          "The muscle works better",
          "The muscle cannot pull the bone properly and movement is weak or lost",
          "The bone breaks",
          "Nothing changes",
        ],
        1,
      ),
      "The muscle cannot pull the bone properly and movement is weak or lost",
      ["The tendon is the link between muscle and bone.", "A torn tendon breaks this link."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Pulleys                                                         */
/* ------------------------------------------------------------------ */

const pulleys = makeConcept({
  slug: "g6-pulleys",
  title: "Pulleys",
  summary:
    "Describe fixed and movable pulleys, explain how pulleys change the direction and effort of a force, and identify pulleys in everyday machines.",
  lesson: {
    objectives: [
      "Define a pulley and name its parts",
      "Distinguish fixed and movable pulleys",
      "Explain how a pulley changes the direction of a force",
      "Calculate the effort needed when a pulley system supports the load",
      "Identify pulleys in everyday machines",
    ],
    explanation: [
      "A pulley is a simple machine made of a wheel with a groove around its edge, over which a rope passes. The wheel turns on an axle fixed to a support. Pulleys are used to lift loads and to change the direction of a force.",
      "In a fixed pulley, the wheel is attached to a fixed support such as a beam or a flag pole. You pull down on the rope and the load is pulled up. The fixed pulley does not reduce the effort needed, but it makes the job easier by letting you pull in a convenient direction, using your body weight.",
      "In a movable pulley, the wheel moves together with the load. The load is supported by two parts of the rope, so the effort needed is only half the load. A block and tackle joins several pulleys together and gives an even bigger mechanical advantage.",
      "Everyday pulleys include the well pulley used to draw water, the pulley on a flag mast, the rope on a crane, a bucket lowered into a well, and a pulley system on a clothes line or in a lift.",
    ],
    keyFacts: [
      {
        title: "Pulley",
        statement:
          "A grooved wheel on an axle over which a rope passes, used to lift loads.",
      },
      {
        title: "Fixed pulley",
        statement: "Changes the direction of force but does not reduce effort.",
      },
      {
        title: "Movable pulley",
        statement: "Moves with the load and halves the effort needed.",
      },
      {
        title: "Block and tackle",
        statement: "Several pulleys joined together for a large mechanical advantage.",
      },
      {
        title: "Effort rule",
        statement:
          "The effort equals the load divided by the number of rope sections supporting the load.",
      },
    ],
    workedExample: {
      problem:
        "A movable pulley supports a load of 60 N. Calculate the effort needed to lift it, assuming the pulley and rope are weightless.",
      steps: [
        "A movable pulley is supported by two sections of rope.",
        "Effort = load divided by number of supporting ropes.",
        "Effort = 60 N divided by 2 = 30 N.",
      ],
      answer: "30 N",
    },
    commonMistakes: [
      "Thinking a fixed pulley reduces effort; it only changes direction",
      "Forgetting to count all rope sections supporting a movable pulley",
      "Confusing a pulley with a lever",
      "Saying a pulley can create energy; it only makes work easier",
    ],
    realLifeLink:
      "A flag is raised on a mast using a fixed pulley so that the person can pull down while the flag moves up; construction cranes use pulleys to lift heavy loads.",
    diagrams: [pulleyTable, machinesTable, img(IMG.machines, "Illustration of pulleys and simple machines")],
  },
  principles: [
    {
      kind: "definition",
      title: "Pulley",
      statement:
        "A pulley is a grooved wheel mounted on an axle, with a rope passing over the groove, used to lift loads or change the direction of a force.",
    },
    {
      kind: "principle",
      title: "Fixed pulley",
      statement:
        "A fixed pulley changes the direction of a force without reducing the effort.",
    },
    {
      kind: "principle",
      title: "Mechanical advantage",
      statement:
        "A movable pulley halves the effort because the load is shared by two sections of rope.",
    },
  ],
  questions: [
    q1(
      "st6b-pull-01",
      "foundation",
      "What is a pulley?",
      mcq(
        [
          "A type of lever",
          "A grooved wheel with a rope used to lift loads",
          "A sloping surface",
          "A magnet",
        ],
        1,
      ),
      "A grooved wheel with a rope used to lift loads",
      ["A pulley is a wheel with a groove.", "A rope passes over the groove."],
    ),
    q1(
      "st6b-pull-02",
      "foundation",
      "In which machine is a fixed pulley commonly used?",
      mcq(
        ["Drawing water from a well", "Cutting wood", "An inclined plane", "A wheelbarrow"],
        0,
      ),
      "Drawing water from a well",
      ["The well pulley is a classic fixed pulley.", "It changes the direction of the pull."],
    ),
    q1(
      "st6b-pull-03",
      "foundation",
      "A fixed pulley changes:",
      mcq(
        ["The size of the load",
          "The direction of the force",
          "The weight of the rope",
          "The colour of the load"],
        1,
      ),
      "The direction of the force",
      ["You pull down and the load goes up.", "A fixed pulley does not reduce effort."],
    ),
    q1(
      "st6b-pull-04",
      "foundation",
      "Which pulley moves together with the load?",
      mcq(["Fixed pulley", "Movable pulley", "Inclined plane", "Fulcrum"], 1),
      "Movable pulley",
      ["The movable pulley's wheel rises with the load.", "It shares the load between two rope sections."],
      pulleyTable,
    ),
    q1(
      "st6b-pull-05",
      "foundation",
      "A movable pulley makes lifting easier because:",
      mcq(
        [
          "It removes all friction",
          "The load is shared by two sections of rope",
          "It creates energy",
          "It makes the rope longer"],
        1,
      ),
      "The load is shared by two sections of rope",
      ["Two rope sections support the load.", "The effort is about half the load."],
    ),
    q1(
      "st6b-pull-06",
      "foundation",
      "What is a block and tackle?",
      mcq(
        [
          "A single fixed pulley",
          "Several pulleys joined together",
          "A type of lever",
          "A ramp for loads",
        ],
        1,
      ),
      "Several pulleys joined together",
      ["A block and tackle combines pulleys.", "It gives the greatest mechanical advantage."],
    ),
    q1(
      "st6b-pull-07",
      "foundation",
      "A crane uses pulleys mainly to:",
      mcq(
        [
          "Change the colour of the load",
          "Lift heavy loads with less effort",
          "Make the crane faster only",
          "Cool the engine",
        ],
        1,
      ),
      "Lift heavy loads with less effort",
      ["Pulleys give mechanical advantage.", "Cranes lift heavy loads this way."],
    ),
    q1(
      "st6b-pull-09",
      "foundation",
      "Name one everyday machine that uses a pulley.",
      text([
        "well pulley",
        "flag mast pulley",
        "crane",
        "clothes line pulley",
        "lift",
        "bucket in a well",
      ]),
      "e.g. Well pulley",
      ["Many machines use pulleys to lift or change direction.", "The well pulley is a common example."],
    ),
    q1(
      "st6b-pull-12",
      "foundation",
      "Use the machines diagram. Which simple machine uses a rope over a grooved wheel?",
      mcq(["Lever", "Pulley", "Inclined plane", "Wheel and axle"], 1),
      "Pulley",
      ["The pulley has a grooved wheel and a rope.", "It is used to lift loads."],
      machinesTable,
    ),
    bq({
      key: "st6b-pull-13",
      difficulty: "standard",
      prompt:
        "State two differences between a fixed pulley and a movable pulley.",
      answer: text([
        "fixed pulley stays in place and changes direction; movable pulley moves with the load and reduces effort",
        "fixed changes direction only; movable halves the effort",
      ]),
      finalAnswer:
        "A fixed pulley stays fixed and changes the direction of force; a movable pulley moves with the load and halves the effort.",
      steps: [
        ["In a fixed pulley the wheel is attached to a support.", "It only changes direction.", "B1"],
        ["In a movable pulley the wheel moves with the load.", "The load is shared by two ropes, halving effort.", "A1"],
      ],
      notes: ["Accept any two correct differences."],
    }),
    q1(
      "st6b-pull-14",
      "standard",
      "A load of 40 N is lifted using a movable pulley. What is the effort needed?",
      num(20, "N"),
      "20 N",
      ["A movable pulley is supported by two rope sections.", "Effort = 40 N divided by 2 = 20 N."],
    ),
    q1(
      "st6b-pull-15",
      "standard",
      "Does a fixed pulley reduce the effort needed? Explain.",
      mcq(
        [
          "Yes, it halves the effort",
          "No, it only changes the direction of the force",
          "Yes, it doubles the effort",
          "No, it increases the load",
        ],
        1,
      ),
      "No, it only changes the direction of the force",
      ["A fixed pulley changes direction but not effort.", "Pulling down raises the load."],
    ),
    bq({
      key: "st6b-pull-16",
      difficulty: "standard",
      prompt:
        "A bucket weighing 80 N is raised from a well using a fixed pulley. What effort is needed to lift it?",
      answer: num(80, "N"),
      finalAnswer: "80 N",
      steps: [
        ["A fixed pulley changes direction but does not reduce effort.", "The effort equals the load.", "M1"],
        ["Effort = 80 N.", "Apply the rule for a fixed pulley.", "A1"],
      ],
      notes: ["Accept 80 newtons."],
    }),
    q1(
      "st6b-pull-17",
      "standard",
      "Why is it easier to pull a flag rope down than to lift the flag directly?",
      mcq(
        [
          "Pulling down uses the weight of the body",
          "The flag becomes lighter",
          "The rope is stronger",
          "It is not easier",
        ],
        0,
      ),
      "Pulling down uses the weight of the body",
      ["The fixed pulley lets you pull downwards.", "Your body weight helps the pull."],
    ),
    bq({
      key: "st6b-pull-18",
      difficulty: "advanced",
      prompt:
        "Explain how a block and tackle makes lifting a very heavy load easier than a single pulley.",
      answer: text([
        "it has several pulleys so more rope sections share the load and the effort is smaller",
        "more pulleys mean more supporting ropes and less effort",
      ]),
      finalAnswer:
        "A block and tackle joins several pulleys, so many rope sections share the load and the effort needed is much smaller.",
      steps: [
        ["More pulleys mean more rope sections support the load.", "Each section shares part of the load.", "M1"],
        ["The effort is the load divided by the number of supporting ropes.", "More ropes mean less effort.", "A1"],
      ],
    }),
    q1(
      "st6b-pull-19",
      "standard",
      "What is the effort needed to lift a 100 N load with a movable pulley?",
      num(50, "N"),
      "50 N",
      ["A movable pulley halves the effort.", "100 N divided by 2 = 50 N."],
    ),
    q1(
      "st6b-pull-20",
      "standard",
      "Which statement about pulleys is correct?",
      mcq(
        [
          "A pulley can create energy",
          "A pulley only changes force or reduces effort; it cannot create energy",
          "A fixed pulley halves effort",
          "A movable pulley does not move",
        ],
        1,
      ),
      "A pulley only changes force or reduces effort; it cannot create energy",
      ["Machines make work easier but do not create energy.", "Pulleys change direction or share the load."],
    ),
    q1(
      "st6b-pull-21",
      "standard",
      "Name the parts of a simple pulley system.",
      text([
        "wheel, groove, rope, axle",
        "grooved wheel, rope, axle",
        "wheel, rope and axle",
      ]),
      "e.g. Grooved wheel, rope and axle",
      ["A pulley has a grooved wheel on an axle.", "A rope passes over the groove."],
    ),
    q1(
      "st6b-pull-22",
      "standard",
      "A lift in a building uses pulleys mainly to:",
      mcq(
        [
          "Decorate the lift",
          "Raise and lower the lift car with less effort",
          "Cool the building",
          "Light the lift",
        ],
        1,
      ),
      "Raise and lower the lift car with less effort",
      ["Pulleys give mechanical advantage.", "They make lifting the car easier."],
    ),
    q1(
      "st6b-pull-23",
      "advanced",
      "A load of 90 N is supported by a pulley system with three sections of rope. Calculate the effort needed.",
      num(30, "N"),
      "30 N",
      ["Effort = load divided by number of supporting ropes.", "90 N divided by 3 = 30 N."],
    ),
    bq({
      key: "st6b-pull-24",
      difficulty: "advanced",
      prompt:
        "A builder wants to lift a 200 N load with a pulley system. He uses a block and tackle where 4 sections of rope support the load. Calculate the effort needed and explain your answer.",
      answer: num(50, "N"),
      finalAnswer: "50 N",
      steps: [
        ["Count the rope sections supporting the load: 4.", "The load is shared equally by the ropes.", "M1"],
        ["Effort = 200 N divided by 4 = 50 N.", "Divide the load by the number of supporting ropes.", "A1"],
      ],
      notes: ["Accept 50 newtons."],
    }),
    q1(
      "st6b-pull-25",
      "advanced",
      "Why is a pulley said to provide mechanical advantage even when the effort equals the load?",
      mcq(
        [
          "It is not mechanical advantage",
          "It changes the direction of force, making the work easier to do",
          "It creates extra energy",
          "It makes the load lighter",
        ],
        1,
      ),
      "It changes the direction of force, making the work easier to do",
      ["Pulling down is easier than lifting up.", "Direction change is a form of mechanical advantage."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Wheels and axles                                               */
/* ------------------------------------------------------------------ */

const wheelsAxles = makeConcept({
  slug: "g6-wheels-and-axles",
  title: "Wheels and axles",
  summary:
    "Describe the wheel and axle as a simple machine, explain how it reduces friction and gives mechanical advantage, and identify it in everyday machines.",
  lesson: {
    objectives: [
      "Define a wheel and axle",
      "Explain how a wheel reduces friction",
      "Explain how a wheel and axle gives mechanical advantage",
      "Identify wheels and axles in everyday machines",
    ],
    explanation: [
      "A wheel and axle is a simple machine in which a wheel turns around a central rod called the axle. Examples include the wheel of a car or bicycle, the wheelbarrow wheel, the handle of a door, the tap handle, and the handle of a screwdriver.",
      "The wheel reduces friction. Instead of dragging a load across the ground, the wheel rolls over it. Rolling causes far less friction than sliding, so much less effort is needed to move heavy loads.",
      "A wheel and axle also gives mechanical advantage. A small effort applied to the wheel over a long distance makes the axle turn and lift or move a heavy load through a short distance. This is why a small force on a steering wheel can turn the wheels of a heavy vehicle, and why a wheelbarrow makes carrying heavy loads easier.",
      "The size of the wheel compared with the axle matters. The larger the wheel compared with the axle, the greater the mechanical advantage and the easier the work.",
    ],
    keyFacts: [
      {
        title: "Wheel and axle",
        statement:
          "A simple machine where a wheel turns on a central axle, such as a bicycle wheel or a door handle.",
      },
      {
        title: "Less friction",
        statement:
          "A wheel rolls instead of slides, so it reduces friction and makes moving easier.",
      },
      {
        title: "Mechanical advantage",
        statement:
          "A small effort on a large wheel moves a heavy load on the axle.",
      },
      {
        title: "Examples",
        statement: "Car and bicycle wheels, wheelbarrows, door handles, tap handles, screwdrivers.",
      },
    ],
    workedExample: {
      problem:
        "Explain why a wheelbarrow makes it easier to carry a heavy load of soil.",
      steps: [
        "The wheelbarrow wheel rolls instead of dragging the load.",
        "Rolling reduces friction compared with sliding.",
        "The wheel turns on the axle so a smaller effort moves the heavy load.",
      ],
      answer:
        "The wheel rolls and reduces friction while the wheel and axle gives mechanical advantage, so less effort is needed.",
    },
    commonMistakes: [
      "Thinking a wheel creates energy; it only makes work easier",
      "Confusing a wheel and axle with a pulley",
      "Saying wheels increase friction",
      "Forgetting that the axle is the central rod the wheel turns on",
    ],
    realLifeLink:
      "Early humans used logs under heavy stones to turn dragging into rolling; today every vehicle, wheelbarrow and door handle uses the wheel and axle principle.",
    diagrams: [wheelAxleTable, machinesTable, img(IMG.machines, "Examples of wheels and axles in machines")],
  },
  principles: [
    {
      kind: "definition",
      title: "Wheel and axle",
      statement:
        "A simple machine consisting of a wheel that turns on a central axle, used to move or lift loads.",
    },
    {
      kind: "principle",
      title: "Reduced friction",
      statement:
        "A wheel rolls rather than slides, so it reduces friction and makes movement easier.",
    },
    {
      kind: "principle",
      title: "Mechanical advantage",
      statement:
        "A small effort applied to a large wheel turns the axle and moves a heavy load.",
    },
  ],
  questions: [
    q1(
      "st6b-wheel-01",
      "foundation",
      "What is an axle?",
      mcq(
        [
          "The outer rim of a wheel",
          "The central rod a wheel turns on",
          "A type of rope",
          "A groove in a pulley",
        ],
        1,
      ),
      "The central rod a wheel turns on",
      ["The axle is the centre rod.", "The wheel rotates around the axle."],
    ),
    q1(
      "st6b-wheel-02",
      "foundation",
      "Which machine uses a wheel and axle?",
      mcq(
        ["A simple ramp", "A wheelbarrow", "A pulley alone", "An inclined plane alone"],
        1,
      ),
      "A wheelbarrow",
      ["The wheelbarrow has a wheel on an axle.", "It makes carrying loads easier."],
    ),
    q1(
      "st6b-wheel-03",
      "foundation",
      "A wheel reduces friction because it:",
      mcq(
        [
          "Slides smoothly",
          "Rolls instead of dragging",
          "Becomes heavier",
          "Is always made of metal",
        ],
        1,
      ),
      "Rolls instead of dragging",
      ["Rolling causes less friction than sliding.", "This makes moving easier."],
    ),
    q1(
      "st6b-wheel-04",
      "foundation",
      "Which of these is NOT an example of a wheel and axle?",
      mcq(
        ["Bicycle wheel", "Door handle", "Steering wheel", "A simple ramp"],
        3,
      ),
      "A simple ramp",
      ["A ramp is an inclined plane.", "The others all use wheel and axle."],
    ),
    q1(
      "st6b-wheel-05",
      "foundation",
      "What does a wheel and axle give to a machine?",
      mcq(
        [
          "More friction",
          "Mechanical advantage",
          "Extra weight",
          "A source of energy",
        ],
        1,
      ),
      "Mechanical advantage",
      ["It makes work easier.", "A small effort moves a heavy load."],
    ),
    q1(
      "st6b-wheel-07",
      "foundation",
      "Why is a bicycle easier to pull than a loaded sledge?",
      mcq(
        [
          "The bicycle is lighter only",
          "Its wheels roll and reduce friction",
          "The sledge has no wheels",
          "The bicycle has a motor",
        ],
        1,
      ),
      "Its wheels roll and reduce friction",
      ["Wheels roll instead of slide.", "This reduces the effort needed."],
    ),
    q1(
      "st6b-wheel-09",
      "foundation",
      "A wheel and axle is a simple machine because it:",
      mcq(
        [
          "Uses electricity",
          "Makes work easier with few parts",
          "Is always large",
          "Needs many people",
        ],
        1,
      ),
      "Makes work easier with few parts",
      ["Simple machines have few parts.", "They make work easier."],
    ),
    q1(
      "st6b-wheel-10",
      "foundation",
      "Which simple machine reduces friction by rolling?",
      mcq(["Lever", "Wheel and axle", "Pulley", "Ramp"], 1),
      "Wheel and axle",
      ["The wheel rolls over the ground.", "This reduces friction."],
    ),
    q1(
      "st6b-wheel-12",
      "foundation",
      "Use the machines diagram. Which machine uses a wheel turning on an axle?",
      mcq(["Inclined plane", "Wheel and axle", "Pulley", "Lever"], 1),
      "Wheel and axle",
      ["The wheel turns on a central axle.", "It reduces friction and gives advantage."],
      machinesTable,
    ),
    bq({
      key: "st6b-wheel-13",
      difficulty: "standard",
      prompt:
        "Name three everyday machines that use a wheel and axle.",
      answer: text([
        "bicycle, wheelbarrow, door handle",
        "car wheel, tap handle, screwdriver",
        "bicycle wheel, steering wheel, doorknob",
      ]),
      finalAnswer: "e.g. Bicycle wheel, wheelbarrow and door handle",
      steps: [
        ["A wheel and axle has a wheel turning on a central axle.", "Identify examples.", "B1"],
        ["Any three correct examples earn the marks.", "Award 1 mark per example, max 3.", "A1"],
      ],
      notes: ["Accept any three correct examples."],
    }),
    q1(
      "st6b-wheel-14",
      "standard",
      "Explain how a wheel reduces friction.",
      mcq(
        [
          "It makes the ground softer",
          "It rolls instead of sliding, so less friction acts",
          "It adds weight",
          "It creates energy",
        ],
        1,
      ),
      "It rolls instead of sliding, so less friction acts",
      ["Rolling has less friction than sliding.", "This makes moving easier."],
    ),
    q1(
      "st6b-wheel-15",
      "standard",
      "Why is a large wheel on a small axle an advantage?",
      mcq(
        [
          "It looks better",
          "It gives greater mechanical advantage so less effort is needed",
          "It is heavier",
          "It moves slower",
        ],
        1,
      ),
      "It gives greater mechanical advantage so less effort is needed",
      ["A bigger wheel turns a small axle easily.", "The effort is reduced."],
    ),
    bq({
      key: "st6b-wheel-16",
      difficulty: "standard",
      prompt:
        "Describe how a wheelbarrow uses the wheel and axle principle to make work easier.",
      answer: text([
        "the wheel rolls reducing friction and turns on the axle giving mechanical advantage",
        "the wheel reduces friction and the axle lets a small effort move the load",
      ]),
      finalAnswer:
        "The wheel rolls instead of sliding (less friction) and turns on the axle so a smaller effort moves the heavy load.",
      steps: [
        ["The wheel rolls rather than drags the load.", "Rolling reduces friction.", "M1"],
        ["The wheel turns on the axle giving mechanical advantage.", "A smaller effort moves the load.", "A1"],
      ],
    }),
    q1(
      "st6b-wheel-17",
      "standard",
      "Why is a screwdriver handle an example of a wheel and axle?",
      mcq(
        [
          "It is metal",
          "Turning the large handle on the axle gives more turning force",
          "It has a blade",
          "It is long",
        ],
        1,
      ),
      "Turning the large handle on the axle gives more turning force",
      ["The handle acts as a wheel.", "The shaft acts as the axle."],
    ),
    q1(
      "st6b-wheel-18",
      "standard",
      "A heavy stone is dragged on logs. Why is this easier than dragging it on the ground?",
      mcq(
        [
          "The logs are lighter",
          "The logs roll like wheels and reduce friction",
          "The stone becomes lighter",
          "It is not easier",
        ],
        1,
      ),
      "The logs roll like wheels and reduce friction",
      ["Logs act like wheels.", "Rolling reduces friction."],
    ),
    q1(
      "st6b-wheel-19",
      "standard",
      "Which part of a bicycle is the axle?",
      mcq(
        ["The handlebar", "The central rod the wheels turn on", "The seat", "The pedal only"],
        1,
      ),
      "The central rod the wheels turn on",
      ["The axle is the central rod.", "The wheels rotate on the axle."],
    ),
    bq({
      key: "st6b-wheel-20",
      difficulty: "standard",
      prompt:
        "Explain why vehicles use wheels instead of sliding on their base.",
      answer: text([
        "wheels roll which reduces friction so less fuel and effort are needed",
        "rolling wheels reduce friction compared with sliding",
      ]),
      finalAnswer:
        "Wheels roll instead of sliding, so friction is greatly reduced and much less effort or fuel is needed to move the vehicle.",
      steps: [
        ["Sliding creates a lot of friction.", "Rolling creates much less friction.", "M1"],
        ["Less friction means less effort and fuel are needed.", "This is why vehicles use wheels.", "A1"],
      ],
    }),
    q1(
      "st6b-wheel-21",
      "advanced",
      "Compare a wheel and axle with a pulley. What is the main difference?",
      mcq(
        [
          "They are the same",
          "A wheel and axle turns on an axle; a pulley uses a rope over a grooved wheel",
          "A pulley is always bigger",
          "A wheel and axle uses no force",
        ],
        1,
      ),
      "A wheel and axle turns on an axle; a pulley uses a rope over a grooved wheel",
      ["Both are simple machines but work differently.", "Wheel and axle rotates; pulley uses a rope."],
    ),
    q1(
      "st6b-wheel-22",
      "standard",
      "Use the machines diagram. Which machine reduces friction by rolling?",
      mcq(["Pulley", "Wheel and axle", "Lever", "Ramp"], 1),
      "Wheel and axle",
      ["The wheel rolls over the surface.", "This reduces friction."],
      machinesTable,
    ),
    q1(
      "st6b-wheel-23",
      "advanced",
      "A small force applied to a large steering wheel turns the wheels of a heavy lorry. Explain how this works.",
      mcq(
        [
          "The lorry becomes lighter",
          "The wheel and axle gives mechanical advantage so a small effort turns the axle",
          "The wheels have no friction",
          "It does not work",
        ],
        1,
      ),
      "The wheel and axle gives mechanical advantage so a small effort turns the axle",
      ["A small effort on the large wheel turns the axle.", "This steers the heavy vehicle."],
    ),
    bq({
      key: "st6b-wheel-24",
      difficulty: "advanced",
      prompt:
        "Explain why early humans placed logs under heavy stones to move them, using the wheel and axle idea.",
      answer: text([
        "the logs rolled instead of sliding so friction was reduced and the stones were easier to move",
        "logs acted like wheels reducing friction",
      ]),
      finalAnswer:
        "Logs rolled under the stones, acting like wheels that reduced friction so the heavy stones could be moved with less effort.",
      steps: [
        ["Sliding a heavy stone creates large friction.", "The stone is hard to drag.", "M1"],
        ["Logs roll like wheels and greatly reduce friction.", "This makes moving the stone easier, the same idea as the wheel and axle.", "A1"],
      ],
    }),
    q1(
      "st6b-wheel-25",
      "advanced",
      "If the axle of a wheel and axle is made thicker while the wheel stays the same size, what happens to the effort needed?",
      mcq(
        [
          "It decreases",
          "It increases because the mechanical advantage is reduced",
          "It stays the same",
          "It becomes zero",
        ],
        1,
      ),
      "It increases because the mechanical advantage is reduced",
      ["A larger axle compared with the wheel gives less advantage.", "More effort is needed to turn it."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const scitech6ExpandB: StrandSeed = {
  slug: "human-body-and-simple-machines",
  title: "Human Body and Simple Machines",
  subStrands: [
    {
      slug: "the-human-body",
      title: "The Human Body",
      description:
        "Study the digestive system and the skeletal and muscular systems of the human body.",
      concepts: [digestiveSystem, skeletalMuscular],
    },
    {
      slug: "simple-machines",
      title: "Simple Machines",
      description:
        "Study pulleys and wheels and axles as simple machines that make work easier.",
      concepts: [pulleys, wheelsAxles],
    },
  ],
};
