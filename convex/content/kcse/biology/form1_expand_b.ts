import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Biology — expansion B                                   */
/* Covers: transport in animals (blood, heart, circulation),           */
/* coordination and response (nervous, hormonal, plant responses),     */
/* excretion, support and movement, diseases and immunity,             */
/* population ecology and basic heredity.                              */
/* ------------------------------------------------------------------ */

const bloodComponents = makeConcept({
  slug: "components-of-blood",
  title: "Components of blood",
  summary:
    "Describe the composition of blood — plasma, red blood cells, white blood cells and platelets — and the function of each component.",
  lesson: {
    objectives: [
      "Name the components of blood and their proportions",
      "Describe the structure and function of each blood component",
      "Explain how blood transports substances around the body",
    ],
    explanation: [
      "Blood is a fluid connective tissue made of plasma (about 55%) and blood cells (about 45%). Plasma is a pale yellow liquid that transports dissolved substances: digested food (glucose, amino acids), hormones, urea, carbon dioxide and heat.",
      "Red blood cells (erythrocytes) are the most numerous blood cells. They are biconcave discs without a nucleus, packed with haemoglobin — the red pigment that binds oxygen in the lungs and releases it to tissues. White blood cells (leucocytes) defend the body: some engulf bacteria by phagocytosis, others produce antibodies. Platelets (thrombocytes) are tiny cell fragments that clot blood at wounds to stop bleeding.",
      "Blood also transports respiratory gases: haemoglobin carries oxygen, while carbon dioxide is carried mainly dissolved in plasma and as bicarbonate ions. Blood without platelets would fail to clot; without red cells it could not carry oxygen.",
    ],
    keyFacts: [
      {
        title: "Plasma",
        statement:
          "Pale yellow liquid (~55%) transporting food, hormones, urea, CO2 and heat.",
      },
      {
        title: "Red blood cells",
        statement: "Biconcave, no nucleus, contain haemoglobin — carry oxygen.",
      },
      {
        title: "White blood cells",
        statement:
          "Defend against infection — phagocytosis and antibody production.",
      },
      {
        title: "Platelets",
        statement: "Cell fragments that clot blood to stop bleeding.",
      },
      {
        title: "Haemoglobin",
        statement:
          "Iron-containing pigment in red cells that binds and transports oxygen.",
      },
    ],
    workedExample: {
      problem: "Why can red blood cells carry so much oxygen?",
      steps: [
        "Red blood cells contain haemoglobin, which has a high affinity for oxygen.",
        "They are biconcave with no nucleus, giving maximum surface area and space for haemoglobin.",
      ],
      answer:
        "Haemoglobin binds oxygen efficiently and the biconcave shape without a nucleus maximises oxygen-carrying capacity.",
    },
    commonMistakes: [
      "Thinking red blood cells have nuclei — mature ones do not",
      "Saying platelets are complete cells — they are cell fragments",
      "Confusing white blood cells with antibodies — WBCs produce antibodies",
      "Thinking plasma carries oxygen — haemoglobin in red cells does",
    ],
    realLifeLink:
      "Blood donors give plasma and red cells; sickle-cell anaemia shows what happens when haemoglobin is abnormal; malaria destroys red blood cells causing anaemia.",
  },
  principles: [
    {
      kind: "definition",
      title: "Blood",
      statement:
        "A fluid connective tissue consisting of plasma and blood cells (red cells, white cells and platelets).",
    },
    {
      kind: "property",
      title: "Haemoglobin",
      statement:
        "The iron-containing pigment in red blood cells that binds oxygen.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-blood-01",
      "foundation",
      "The liquid part of blood is called:",
      mcq(["Serum", "Plasma", "Lymph", "Tissue fluid"], 1),
      "Plasma",
      [
        "Plasma is the pale yellow liquid component.",
        "It transports dissolved substances.",
      ],
    ),
    q1(
      "kcbio-b-blood-02",
      "foundation",
      "Which blood component carries oxygen?",
      mcq(
        [
          "White blood cells",
          "Red blood cells",
          "Platelets",
          "Plasma proteins only",
        ],
        1,
      ),
      "Red blood cells",
      [
        "Haemoglobin in red cells binds oxygen.",
        "They are the most abundant blood cells.",
      ],
    ),
    q1(
      "kcbio-b-blood-03",
      "foundation",
      "The pigment that binds oxygen in red blood cells is:",
      mcq(["Melanin", "Haemoglobin", "Chlorophyll", "Keratin"], 1),
      "Haemoglobin",
      [
        "Haemoglobin is an iron-containing protein.",
        "It gives blood its red colour.",
      ],
    ),
    q1(
      "kcbio-b-blood-04",
      "foundation",
      "Blood clotting at a wound is the function of:",
      mcq(["Red blood cells", "White blood cells", "Platelets", "Plasma"], 2),
      "Platelets",
      [
        "Platelets are cell fragments that initiate clotting.",
        "Clots stop bleeding.",
      ],
    ),
    q1(
      "kcbio-b-blood-05",
      "foundation",
      "Which blood cells defend the body against infection?",
      mcq(
        [
          "Red blood cells",
          "White blood cells",
          "Platelets",
          "Plasma cells only",
        ],
        1,
      ),
      "White blood cells",
      [
        "Leucocytes engulf pathogens and produce antibodies.",
        "They are part of the immune system.",
      ],
    ),
    q1(
      "kcbio-b-blood-06",
      "standard",
      "Mature red blood cells lack a nucleus. What advantage does this give?",
      text([
        "more space for haemoglobin so the cell can carry more oxygen",
        "the cell is biconcave with no nucleus leaving maximum room for haemoglobin",
        "without a nucleus more haemoglobin fits in the cell",
      ]),
      "Without a nucleus the red blood cell has more internal space for haemoglobin, increasing its oxygen-carrying capacity; the biconcave shape also increases surface area.",
      [
        "Link structure to function.",
        "Mention haemoglobin space or surface area.",
      ],
    ),
    q1(
      "kcbio-b-blood-07",
      "standard",
      "Name two substances transported in plasma.",
      text([
        "digested food (glucose, amino acids), hormones, urea, carbon dioxide, heat",
        "glucose, amino acids, hormones, urea, carbon dioxide",
        "food substances, hormones, waste products like urea",
      ]),
      "Any two of: digested food (glucose, amino acids), hormones, urea, carbon dioxide, heat.",
      ["Plasma carries dissolved substances.", "List any two correctly."],
    ),
    q1(
      "kcbio-b-blood-08",
      "standard",
      "How do white blood cells defend the body? Give two ways.",
      text([
        "phagocytosis — engulfing bacteria; producing antibodies against specific pathogens",
        "some engulf pathogens, others produce antibodies",
        "phagocytosis and antibody production",
      ]),
      "Some white blood cells engulf and digest pathogens by phagocytosis, while others produce antibodies that specifically target particular pathogens.",
      ["Name phagocytosis.", "Name antibody production."],
    ),
    q1(
      "kcbio-b-blood-09",
      "standard",
      "What would happen if platelets were absent from the blood?",
      mcq(
        [
          "Oxygen could not be carried",
          "Blood would not clot and wounds would bleed continuously",
          "Infection could not be fought",
          "Food could not be digested",
        ],
        1,
      ),
      "Blood would not clot and wounds would bleed continuously",
      [
        "Platelets are essential for clotting.",
        "Without them haemorrhage occurs.",
      ],
    ),
    q1(
      "kcbio-b-blood-10",
      "standard",
      "Which sequence correctly lists blood components from most to least abundant?",
      mcq(
        [
          "White cells, red cells, platelets",
          "Red cells, plasma, white cells, platelets",
          "Plasma, red cells, platelets, white cells",
          "Platelets, white cells, plasma, red cells",
        ],
        2,
      ),
      "Plasma, red cells, platelets, white cells",
      [
        "Plasma makes up about 55% of blood volume — the largest fraction.",
        "Red cells are the most numerous cells; white cells are fewest.",
      ],
    ),
    q1(
      "kcbio-b-blood-11",
      "advanced",
      "Explain why red blood cells are described as 'bags of haemoglobin'.",
      text([
        "they contain almost no other structures — mainly cytoplasm packed with haemoglobin for oxygen transport",
        "their cytoplasm is filled with haemoglobin dedicated to carrying oxygen",
        "they have no nucleus or organelles, so space is devoted to haemoglobin",
      ]),
      "Mature red blood cells contain almost nothing except haemoglobin — no nucleus or organelles — so nearly all their volume is devoted to carrying oxygen.",
      ["Describe what red cells lack.", "Link to oxygen transport function."],
    ),
    q1(
      "kcbio-b-blood-12",
      "advanced",
      "A person with a low platelet count suffers prolonged bleeding from minor cuts. Explain the link.",
      text([
        "platelets are needed to clot blood; low platelets means slow or failed clotting so bleeding continues",
        "without enough platelets the blood cannot form a clot at the wound",
        "platelets initiate clotting — their deficiency prevents clot formation",
      ]),
      "Platelets initiate clot formation at wounds; with too few platelets the blood clots slowly or not at all, so even minor cuts bleed for a long time.",
      ["State platelet function.", "Link deficiency to symptom."],
    ),
    q1(
      "kcbio-b-blood-13",
      "advanced",
      "Carbon monoxide poisoning is dangerous because CO binds to haemoglobin. Explain why this reduces oxygen transport.",
      text([
        "carbon monoxide binds haemoglobin more strongly than oxygen so less oxygen can be carried to tissues",
        "CO occupies haemoglobin binding sites preventing oxygen carriage",
        "haemoglobin bound to CO cannot carry oxygen to the tissues",
      ]),
      "Carbon monoxide binds to haemoglobin more strongly than oxygen does, occupying the oxygen-binding sites and preventing oxygen from being carried to the tissues — causing oxygen deprivation.",
      [
        "Identify the competition at haemoglobin.",
        "State the consequence for tissues.",
      ],
    ),
    bq({
      key: "kcbio-b-blood-14",
      difficulty: "standard",
      prompt: "Describe the structure and function of red blood cells.",
      answer: text([
        "biconcave discs without a nucleus containing haemoglobin; they transport oxygen from lungs to tissues",
        "red cells are biconcave, nucleus-free and packed with haemoglobin which carries oxygen",
        "erythrocytes carry oxygen via haemoglobin; biconcave shape and no nucleus aid this",
      ]),
      finalAnswer:
        "Red blood cells are biconcave discs without a nucleus, packed with haemoglobin; they transport oxygen from the lungs to the body tissues and help carry some carbon dioxide back.",
      steps: [
        [
          "Describe structure.",
          "Biconcave, no nucleus, haemoglobin-filled.",
          "M1",
        ],
        ["State function.", "Carry oxygen from lungs to tissues.", "A1"],
      ],
    }),
  ],
});

const heartAndCirculation = makeConcept({
  slug: "the-heart-and-circulation",
  title: "The heart and circulation",
  summary:
    "Describe the structure of the human heart, explain the cardiac cycle and trace the path of blood through the double circulatory system.",
  lesson: {
    objectives: [
      "Name the chambers and valves of the heart",
      "Trace the path of blood through the double circulation",
      "Explain the cardiac cycle and the role of the coronary arteries",
    ],
    explanation: [
      "The heart is a muscular pump with four chambers: two atria (upper) and two ventricles (lower). The right side pumps blood to the lungs (pulmonary circulation); the left side pumps blood to the body (systemic circulation). Valves between chambers and at vessel exits prevent backflow of blood.",
      "In the cardiac cycle: blood enters the atria; the atria contract pushing blood into the ventricles; the ventricles contract strongly, forcing blood through the pulmonary artery (to lungs) and aorta (to body); then all chambers relax and the cycle repeats. The 'lub-dub' sounds are the valves closing.",
      "Humans have double circulation — blood passes through the heart twice on each complete circuit: once to the lungs for oxygenation and once to the body. The coronary arteries supply the heart muscle itself with oxygenated blood. The pulse felt at the wrist is the heartbeat; a normal resting rate is about 70 beats per minute.",
    ],
    keyFacts: [
      {
        title: "Four chambers",
        statement:
          "Right and left atria (upper) and right and left ventricles (lower).",
      },
      {
        title: "Valves",
        statement:
          "Prevent backflow of blood between chambers and into vessels.",
      },
      {
        title: "Pulmonary artery",
        statement:
          "Carries deoxygenated blood from right ventricle to lungs — the only artery carrying deoxygenated blood.",
      },
      {
        title: "Aorta",
        statement:
          "Largest artery; carries oxygenated blood from left ventricle to the body.",
      },
      {
        title: "Double circulation",
        statement:
          "Blood passes through the heart twice per circuit — once to lungs, once to body.",
      },
      {
        title: "Coronary arteries",
        statement: "Supply oxygenated blood to the heart muscle itself.",
      },
    ],
    workedExample: {
      problem:
        "Trace the path of a red blood cell from the right atrium to the aorta.",
      steps: [
        "Right atrium → right ventricle → pulmonary artery → lungs (oxygenation) → pulmonary vein → left atrium → left ventricle → aorta.",
      ],
      answer:
        "Right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta.",
    },
    commonMistakes: [
      "Thinking arteries always carry oxygenated blood — the pulmonary artery carries deoxygenated blood",
      "Forgetting the blood passes through the heart twice (double circulation)",
      "Thinking veins carry blood away from the heart — they carry it back",
      "Saying the heart pumps blood directly to cells — it pumps to arteries",
    ],
    realLifeLink:
      "Cardiologists check blood pressure because high pressure damages arteries; a blocked coronary artery causes a heart attack.",
  },
  principles: [
    {
      kind: "definition",
      title: "Double circulation",
      statement:
        "A circulatory system in which blood passes through the heart twice during each complete circuit — once to the lungs and once to the body.",
    },
    {
      kind: "law",
      title: "One-way flow",
      statement:
        "Heart valves ensure blood flows only forwards through the heart and vessels.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-heart-01",
      "foundation",
      "How many chambers does the human heart have?",
      num(4),
      "4",
      ["Two atria and two ventricles.", "Total = four chambers."],
    ),
    q1(
      "kcbio-b-heart-02",
      "foundation",
      "The upper chambers of the heart are called:",
      mcq(["Ventricles", "Atria", "Auricles only", "Sinuses"], 1),
      "Atria",
      [
        "Atria receive blood returning to the heart.",
        "They pump blood into the ventricles.",
      ],
    ),
    q1(
      "kcbio-b-heart-03",
      "foundation",
      "The largest artery in the body is the:",
      mcq(["Pulmonary artery", "Aorta", "Vena cava", "Coronary artery"], 1),
      "Aorta",
      [
        "The aorta carries blood from the left ventricle to the body.",
        "It is the biggest artery.",
      ],
    ),
    q1(
      "kcbio-b-heart-04",
      "foundation",
      "The vessel that carries deoxygenated blood from the heart to the lungs is the:",
      mcq(["Pulmonary vein", "Pulmonary artery", "Aorta", "Vena cava"], 1),
      "Pulmonary artery",
      [
        "Arteries carry blood away from the heart.",
        "The pulmonary artery goes to the lungs.",
      ],
    ),
    q1(
      "kcbio-b-heart-05",
      "foundation",
      "Valves in the heart function to:",
      mcq(
        [
          "Pump blood faster",
          "Prevent backflow of blood",
          "Filter the blood",
          "Produce red blood cells",
        ],
        1,
      ),
      "Prevent backflow of blood",
      ["Valves act as one-way gates.", "They ensure forward flow."],
    ),
    q1(
      "kcbio-b-heart-06",
      "standard",
      "Trace the path of blood from the right ventricle to the left atrium.",
      text([
        "right ventricle -> pulmonary artery -> lungs -> pulmonary vein -> left atrium",
        "pulmonary artery to lungs then pulmonary vein to left atrium",
        "right ventricle to lungs via pulmonary artery and back via pulmonary vein",
      ]),
      "Right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium.",
      ["Start at right ventricle.", "End at left atrium; pass through lungs."],
    ),
    q1(
      "kcbio-b-heart-07",
      "standard",
      "Why is the circulatory system of humans called 'double circulation'?",
      text([
        "blood passes through the heart twice in each complete circuit — once to the lungs and once to the body",
        "the heart pumps blood to lungs and body so blood passes through it twice per circuit",
        "blood goes through the heart twice: pulmonary and systemic circuits",
      ]),
      "Because blood passes through the heart twice during each complete circuit — once through the pulmonary circulation to the lungs and once through the systemic circulation to the body.",
      ["Identify the two circuits.", "Explain 'twice through the heart'."],
    ),
    q1(
      "kcbio-b-heart-08",
      "standard",
      "Which vessel carries oxygenated blood back to the heart from the lungs?",
      mcq(["Pulmonary artery", "Pulmonary vein", "Aorta", "Vena cava"], 1),
      "Pulmonary vein",
      [
        "Veins carry blood toward the heart.",
        "Pulmonary veins bring oxygenated blood from lungs.",
      ],
    ),
    q1(
      "kcbio-b-heart-09",
      "standard",
      "The coronary arteries supply blood to:",
      mcq(["The lungs", "The heart muscle", "The brain", "The kidneys"], 1),
      "The heart muscle",
      [
        "The heart must supply itself with oxygenated blood.",
        "Blockage causes a heart attack.",
      ],
    ),
    q1(
      "kcbio-b-heart-10",
      "standard",
      "During the cardiac cycle, when do the ventricles contract?",
      mcq(
        [
          "When the atria are filling",
          "After the atria contract, forcing blood into arteries",
          "When the heart is at rest",
          "Only during sleep",
        ],
        1,
      ),
      "After the atria contract, forcing blood into arteries",
      [
        "Sequence: atria fill → atria contract → ventricles contract → relaxation.",
        "Ventricular contraction pumps blood out.",
      ],
    ),
    q1(
      "kcbio-b-heart-11",
      "advanced",
      "Explain why the left ventricle wall is thicker than the right ventricle wall.",
      text([
        "the left ventricle pumps blood to the whole body against high pressure so it needs thicker muscle",
        "it pumps to all body tissues at high pressure requiring stronger muscle",
        "left ventricle generates higher pressure for systemic circulation so wall is thicker",
      ]),
      "The left ventricle pumps blood to the entire body against high resistance, so its wall is much thicker and more muscular than the right ventricle, which only pumps blood the short distance to the lungs.",
      [
        "Compare the two circuits' demands.",
        "Link wall thickness to pressure needed.",
      ],
    ),
    q1(
      "kcbio-b-heart-12",
      "advanced",
      "A 'heart murmur' is caused by faulty valves. Explain what effect this could have on circulation.",
      text([
        "faulty valves allow backflow of blood so less blood is pumped forward and the heart works harder",
        "leaking valves let blood flow backwards reducing pumping efficiency",
        "backflow through damaged valves decreases effective blood flow",
      ]),
      "If valves do not close properly, blood leaks backwards instead of flowing forwards, so the heart must work harder to pump the same volume and circulation becomes less efficient.",
      ["State what valves prevent.", "Explain consequence of leakage."],
    ),
    q1(
      "kcbio-b-heart-13",
      "advanced",
      "Why does blood pressure differ between arteries, veins and capillaries?",
      text([
        "pressure is highest in arteries near the heart, lower in veins and lowest in capillaries",
        "arteries have high pressure from ventricular contraction; veins have low pressure; capillaries are for exchange",
        "pressure decreases from arteries to veins to capillaries",
      ]),
      "Arteries carry blood directly from the ventricles at high pressure; pressure drops through arterioles and is lowest in capillaries where exchange occurs; veins have low pressure and rely on muscle action and valves to return blood to the heart.",
      [
        "Trace pressure from heart outward.",
        "Explain capillary and venous low pressure.",
      ],
    ),
    bq({
      key: "kcbio-b-heart-14",
      difficulty: "standard",
      prompt:
        "Describe the complete path of blood through the double circulatory system.",
      answer: text([
        "right atrium -> right ventricle -> pulmonary artery -> lungs -> pulmonary vein -> left atrium -> left ventricle -> aorta -> body -> vena cava -> right atrium",
        "body -> vena cava -> right atrium -> right ventricle -> pulmonary artery -> lungs -> pulmonary vein -> left atrium -> left ventricle -> aorta -> body",
        "vena cava to right atrium, through right ventricle and pulmonary circuit to lungs, back to left atrium and ventricle, out aorta to body",
      ]),
      finalAnswer:
        "Vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta → body tissues → vena cava → right atrium.",
      steps: [
        [
          "Trace the pulmonary circuit.",
          "Right side of heart to lungs and back to left side.",
          "M1",
        ],
        [
          "Trace the systemic circuit.",
          "Left ventricle via aorta to body and back via vena cava.",
          "A1",
        ],
      ],
    }),
  ],
});

const nervousCoordination = makeConcept({
  slug: "nervous-coordination",
  title: "Nervous coordination",
  summary:
    "Describe the organisation of the nervous system, the reflex arc and the roles of receptors, sensory and motor neurons and effectors.",
  lesson: {
    objectives: [
      "Describe the organisation of the nervous system",
      "Explain the reflex arc and its advantages",
      "Identify receptors, effectors and types of neurons",
    ],
    explanation: [
      "Coordination is the ability to detect changes in the environment and respond appropriately. In humans the nervous system consists of the brain, spinal cord and nerves. Sense organs (eyes, ears, skin, nose, tongue) contain receptors that detect stimuli and convert them into nerve impulses.",
      "The reflex arc is the pathway of a rapid automatic response: stimulus → receptor → sensory neuron → relay neuron (in spinal cord) → motor neuron → effector (muscle or gland) → response. Because the impulse reaches the spinal cord before the brain, reflexes are very fast — for example pulling your hand from a hot object before you feel pain.",
      "Voluntary actions are conscious responses controlled by the brain; reflex actions are involuntary and automatic. Sensory neurons carry impulses to the CNS, relay neurons connect sensory and motor neurons inside the CNS, and motor neurons carry impulses to effectors.",
    ],
    keyFacts: [
      {
        title: "Receptor",
        statement: "A cell or organ that detects a stimulus.",
      },
      {
        title: "Effector",
        statement: "A muscle or gland that carries out the response.",
      },
      {
        title: "Sensory neuron",
        statement: "Carries impulses from receptors to the CNS.",
      },
      {
        title: "Motor neuron",
        statement: "Carries impulses from the CNS to effectors.",
      },
      {
        title: "Reflex arc",
        statement:
          "Receptor → sensory neuron → relay neuron → motor neuron → effector; does not need the brain.",
      },
    ],
    workedExample: {
      problem:
        "You touch a thorn and immediately withdraw your hand. Describe the reflex pathway.",
      steps: [
        "Pain receptors in the skin detect the stimulus.",
        "Impulse travels: sensory neuron → spinal cord → motor neuron → arm muscle contracts (effector) → hand withdraws.",
      ],
      answer:
        "Stimulus → receptor → sensory neuron → relay neuron in spinal cord → motor neuron → muscle effector → response.",
    },
    commonMistakes: [
      "Thinking reflexes go through the brain first — they are coordinated by the spinal cord",
      "Confusing sensory and motor neurons — sensory carry TO the CNS, motor carry FROM it",
      "Thinking effectors are only muscles — glands are also effectors",
      "Saying all responses are reflexes — voluntary actions go through the brain",
    ],
    realLifeLink:
      "Doctors test reflexes with a hammer on the knee — the knee-jerk reflex tests the spinal cord pathway.",
  },
  principles: [
    {
      kind: "definition",
      title: "Reflex action",
      statement:
        "A rapid, automatic response to a stimulus that does not require conscious thought or the brain.",
    },
    {
      kind: "definition",
      title: "Receptor",
      statement:
        "A specialised cell or organ that detects stimuli and generates nerve impulses.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-nerv-01",
      "foundation",
      "A cell or organ that detects a stimulus is called a:",
      mcq(["Effector", "Receptor", "Neuron", "Synapse"], 1),
      "Receptor",
      [
        "Receptors detect changes in the environment.",
        "Sense organs contain receptors.",
      ],
    ),
    q1(
      "kcbio-b-nerv-02",
      "foundation",
      "A muscle or gland that carries out a response is called an:",
      mcq(["Receptor", "Effector", "Dendron", "Axon"], 1),
      "Effector",
      ["Effectors respond to impulses.", "Muscles and glands are effectors."],
    ),
    q1(
      "kcbio-b-nerv-03",
      "foundation",
      "A reflex action is:",
      mcq(
        [
          "A slow, deliberate response",
          "A rapid, automatic response that does not need the brain",
          "A response controlled only by hormones",
          "A response requiring conscious thought",
        ],
        1,
      ),
      "A rapid, automatic response that does not need the brain",
      [
        "Reflexes are fast and involuntary.",
        "They are coordinated through the spinal cord.",
      ],
    ),
    q1(
      "kcbio-b-nerv-04",
      "foundation",
      "The central nervous system consists of:",
      mcq(
        [
          "Brain only",
          "Spinal cord only",
          "Brain and spinal cord",
          "All the nerves",
        ],
        2,
      ),
      "Brain and spinal cord",
      [
        "The CNS is the brain and spinal cord.",
        "Nerves form the peripheral system.",
      ],
    ),
    q1(
      "kcbio-b-nerv-05",
      "foundation",
      "Sensory neurons carry impulses:",
      mcq(
        [
          "From the CNS to muscles",
          "From receptors to the CNS",
          "Between two muscles",
          "From the brain to the heart",
        ],
        1,
      ),
      "From receptors to the CNS",
      [
        "Sensory neurons bring information in.",
        "Motor neurons carry responses out.",
      ],
    ),
    q1(
      "kcbio-b-nerv-06",
      "standard",
      "Arrange the reflex arc in the correct order.",
      mcq(
        [
          "Effector, motor neuron, relay neuron, sensory neuron, receptor",
          "Stimulus, receptor, sensory neuron, relay neuron, motor neuron, effector, response",
          "Receptor, effector, sensory neuron, motor neuron, relay neuron",
          "Motor neuron, receptor, sensory neuron, effector, relay neuron",
        ],
        1,
      ),
      "Stimulus, receptor, sensory neuron, relay neuron, motor neuron, effector, response",
      [
        "The impulse goes receptor → sensory → relay → motor → effector.",
        "Response is the result.",
      ],
    ),
    q1(
      "kcbio-b-nerv-07",
      "standard",
      "What is the advantage of reflex actions being coordinated by the spinal cord rather than the brain?",
      text([
        "responses are faster because the impulse does not have to travel to the brain first",
        "reflexes are quicker since they bypass the brain",
        "the spinal cord gives a shorter pathway so responses are rapid",
      ]),
      "Because the impulse is processed in the spinal cord, the response is much faster — it does not have to travel to the brain first, which matters when quick protection is needed.",
      ["Compare pathway length.", "Link to speed."],
    ),
    q1(
      "kcbio-b-nerv-08",
      "standard",
      "Give two examples of reflex actions.",
      text([
        "blinking, coughing, sneezing, knee-jerk reflex, withdrawing hand from heat",
        "knee-jerk, blinking, withdrawal from pain",
        "any two of: blinking, coughing, sneezing, knee jerk, withdrawal reflex",
      ]),
      "Any two of: blinking, coughing, sneezing, the knee-jerk reflex, and withdrawing a hand from a hot object.",
      ["Reflexes are automatic and protective.", "Name any two correctly."],
    ),
    q1(
      "kcbio-b-nerv-09",
      "standard",
      "Distinguish between a voluntary action and a reflex action.",
      text([
        "voluntary actions are conscious and controlled by the brain; reflex actions are automatic and do not need the brain",
        "voluntary = deliberate, brain-controlled; reflex = automatic, spinal-cord-controlled",
        "voluntary actions are willed; reflexes are involuntary and rapid",
      ]),
      "Voluntary actions are conscious and deliberately controlled by the brain, while reflex actions are rapid, automatic responses coordinated by the spinal cord without conscious thought.",
      ["Compare awareness.", "Compare the coordinating centre."],
    ),
    q1(
      "kcbio-b-nerv-10",
      "standard",
      "What is the role of a relay neuron?",
      text([
        "it connects sensory and motor neurons inside the central nervous system",
        "relay neurons link sensory and motor neurons in the spinal cord",
        "they pass the impulse between sensory and motor neurons",
      ]),
      "A relay neuron (interneuron) inside the spinal cord connects the sensory neuron to the motor neuron, completing the reflex arc.",
      [
        "Relay neurons are found in the CNS.",
        "They bridge sensory and motor pathways.",
      ],
    ),
    q1(
      "kcbio-b-nerv-11",
      "advanced",
      "Explain why you pull your hand away from a hot object before you feel the pain.",
      text([
        "the reflex arc through the spinal cord is faster than the impulse reaching the brain where pain is felt",
        "the withdrawal reflex bypasses the brain so it happens before pain is perceived",
        "spinal reflex is quicker than the signal to the brain for conscious feeling",
      ]),
      "The withdrawal reflex travels through the spinal cord — a short pathway — so the hand is pulled away before the impulse reaches the brain where the sensation of pain is consciously perceived.",
      ["Compare reflex vs brain pathway.", "Explain the timing difference."],
    ),
    q1(
      "kcbio-b-nerv-12",
      "advanced",
      "A patient cannot feel pain but still withdraws from a sharp object. What does this suggest about the nervous system?",
      text([
        "the spinal cord reflex arc is intact but the pathway to the brain (for sensation) is damaged",
        "reflex arc works but sensory signals to the brain are blocked",
        "the spinal cord functions but the brain cannot perceive the stimulus",
      ]),
      "The intact withdrawal reflex shows the spinal cord pathway is working, but the absence of pain sensation suggests damage to the pathway carrying impulses to the brain.",
      [
        "Separate reflex (spinal) from sensation (brain).",
        "Infer which pathway is damaged.",
      ],
    ),
    q1(
      "kcbio-b-nerv-13",
      "advanced",
      "Describe the path of a nerve impulse from a heat receptor in the finger to the brain.",
      text([
        "receptor generates impulse, sensory neuron carries it to spinal cord, up the spinal cord to the brain",
        "receptor -> sensory neuron -> spinal cord -> brain",
        "impulse travels along sensory neuron to CNS then to brain",
      ]),
      "The heat receptor generates an impulse that travels along a sensory neuron to the spinal cord, and then upwards through the spinal cord to the brain where the sensation of heat is perceived.",
      ["Start at receptor.", "End at brain; pass through spinal cord."],
    ),
    bq({
      key: "kcbio-b-nerv-14",
      difficulty: "standard",
      prompt: "Label and describe the components of a reflex arc.",
      answer: text([
        "stimulus, receptor, sensory neuron, relay neuron, motor neuron, effector, response",
        "receptor detects stimulus; sensory neuron to spinal cord; relay neuron; motor neuron to effector; response",
        "the reflex arc: receptor -> sensory -> relay -> motor -> effector",
      ]),
      finalAnswer:
        "Stimulus → receptor (detects it) → sensory neuron (to spinal cord) → relay neuron (connects in cord) → motor neuron (to effector) → effector (muscle/gland) → response.",
      steps: [
        ["Name the receptor and its role.", "It detects the stimulus.", "M1"],
        [
          "Trace the neuron pathway.",
          "Sensory → relay → motor through the spinal cord.",
          "M1",
        ],
        [
          "Identify the effector and response.",
          "Muscle or gland carries out the response.",
          "A1",
        ],
      ],
    }),
  ],
});

const hormonalCoordination = makeConcept({
  slug: "hormonal-and-plant-coordination",
  title: "Hormonal coordination and plant responses",
  summary:
    "Describe the main hormones of the human body and their effects, and explain tropic responses of plants.",
  lesson: {
    objectives: [
      "Define a hormone and state how hormones coordinate the body",
      "Describe the action of adrenaline, insulin, thyroxine and growth hormone",
      "Explain phototropism, geotropism and other tropic responses in plants",
    ],
    explanation: [
      "Hormones are chemical messengers produced by endocrine glands and carried in the blood to target organs. They are slower than nerve impulses but their effects last longer. The pituitary gland is the 'master gland' controlling other endocrine glands; the thyroid makes thyroxine which controls metabolic rate; the pancreas makes insulin which lowers blood glucose; the adrenal glands make adrenaline which prepares the body for emergencies.",
      "Adrenaline is released in 'fight or flight' situations — it increases heart rate, breathing rate and blood sugar to supply energy quickly. Insulin lowers blood sugar by helping cells take up glucose; a lack of insulin causes diabetes. Thyroxine controls the rate of metabolism and growth; too little in children causes cretinism. Growth hormone controls growth in children.",
      "Plants coordinate responses through growth hormones such as auxins. Tropisms are directional growth responses: phototropism (towards light), geotropism (towards gravity — roots down, shoots up), hydrotropism (towards water) and thigmotropism (response to touch — tendrils coiling). Unequal distribution of auxin causes differential growth, making the plant bend.",
    ],
    keyFacts: [
      {
        title: "Hormone",
        statement:
          "A chemical messenger made by an endocrine gland and carried in the blood.",
      },
      {
        title: "Adrenaline",
        statement:
          "Prepares the body for emergencies — raises heart rate, breathing and blood sugar.",
      },
      {
        title: "Insulin",
        statement: "Lowers blood glucose by helping cells absorb glucose.",
      },
      {
        title: "Thyroxine",
        statement:
          "Controls metabolic rate and growth; made by the thyroid gland.",
      },
      {
        title: "Tropism",
        statement:
          "Directional growth response of a plant part — photo, geo, hydro, thigmo.",
      },
      {
        title: "Auxin",
        statement:
          "A plant growth hormone whose uneven distribution causes bending towards stimuli.",
      },
    ],
    workedExample: {
      problem:
        "A person hears alarming news and their heart starts racing. Which hormone is involved and what does it do?",
      steps: [
        "The adrenal glands release adrenaline in stressful situations.",
        "Adrenaline increases heart rate, breathing and blood sugar to prepare for action.",
      ],
      answer:
        "Adrenaline — it raises heart rate, breathing rate and blood sugar to prepare the body for 'fight or flight'.",
    },
    commonMistakes: [
      "Thinking hormones travel through nerves — they travel in the blood",
      "Confusing insulin and adrenaline — insulin lowers blood sugar, adrenaline raises it",
      "Saying geotropism is always towards gravity — roots go down (positive), shoots go up (negative)",
      "Thinking tropisms are rapid movements — they are slow growth responses",
    ],
    realLifeLink:
      "Diabetics inject insulin to control blood sugar; adrenaline is released during exams or danger; farmers know roots grow down and shoots up due to geotropism.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hormone",
      statement:
        "A chemical substance produced by an endocrine gland that coordinates body activities by acting on target organs.",
    },
    {
      kind: "definition",
      title: "Tropism",
      statement:
        "A directional growth response of a plant part towards or away from a stimulus.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-horm-01",
      "foundation",
      "Hormones are produced by:",
      mcq(["Nerve cells", "Endocrine glands", "Muscles", "Bones"], 1),
      "Endocrine glands",
      [
        "Endocrine glands secrete hormones into the blood.",
        "Examples: thyroid, pancreas, adrenal.",
      ],
    ),
    q1(
      "kcbio-b-horm-02",
      "foundation",
      "Which hormone lowers blood glucose levels?",
      mcq(["Adrenaline", "Insulin", "Thyroxine", "Growth hormone"], 1),
      "Insulin",
      [
        "Insulin helps cells absorb glucose from blood.",
        "It is made by the pancreas.",
      ],
    ),
    q1(
      "kcbio-b-horm-03",
      "foundation",
      "Adrenaline is released by the:",
      mcq(
        ["Thyroid gland", "Adrenal glands", "Pancreas", "Pituitary gland"],
        1,
      ),
      "Adrenal glands",
      [
        "The adrenals sit above the kidneys.",
        "Adrenaline prepares the body for emergencies.",
      ],
    ),
    q1(
      "kcbio-b-horm-04",
      "foundation",
      "Thyroxine controls the body's:",
      mcq(
        [
          "Blood pressure only",
          "Rate of metabolism",
          "Body temperature only",
          "Heart beat only",
        ],
        1,
      ),
      "Rate of metabolism",
      [
        "Thyroxine from the thyroid regulates metabolic rate.",
        "It also affects growth.",
      ],
    ),
    q1(
      "kcbio-b-horm-05",
      "foundation",
      "A tropism is:",
      mcq(
        [
          "A plant disease",
          "A directional growth response of a plant part to a stimulus",
          "A type of reproduction",
          "A mineral deficiency",
        ],
        1,
      ),
      "A directional growth response of a plant part to a stimulus",
      [
        "Tropisms include phototropism, geotropism, hydrotropism.",
        "They are growth responses, not movements.",
      ],
    ),
    q1(
      "kcbio-b-horm-06",
      "standard",
      "What happens to blood sugar and heart rate when adrenaline is released?",
      mcq(
        [
          "Blood sugar and heart rate both decrease",
          "Blood sugar and heart rate both increase",
          "Blood sugar decreases, heart rate increases",
          "Blood sugar increases, heart rate decreases",
        ],
        1,
      ),
      "Blood sugar and heart rate both increase",
      [
        "Adrenaline prepares the body for action.",
        "It mobilises glucose and speeds the heart.",
      ],
    ),
    q1(
      "kcbio-b-horm-07",
      "standard",
      "Explain why a diabetic person may need insulin injections.",
      text([
        "their body does not produce enough insulin so glucose builds up in the blood; injections help cells absorb it",
        "insulin deficiency means blood sugar stays high; injections lower it",
        "the pancreas fails to make insulin so it must be supplied artificially",
      ]),
      "A diabetic's pancreas produces little or no insulin, so glucose accumulates in the blood; insulin injections help cells take up glucose and keep blood sugar normal.",
      [
        "Link insulin to blood sugar control.",
        "Explain why it must be supplied.",
      ],
    ),
    q1(
      "kcbio-b-horm-08",
      "standard",
      "What is phototropism? Give an example.",
      text([
        "growth of a plant part towards light; e.g. shoots bending towards a window",
        "directional growth towards light — shoots grow towards light source",
        "phototropism is growth towards light, like a stem bending to light",
      ]),
      "Phototropism is the directional growth of a plant part towards light — for example a shoot bending towards a window or light source.",
      ["Define the term.", "Give the light example."],
    ),
    q1(
      "kcbio-b-horm-09",
      "standard",
      "State the direction of geotropic growth in roots and shoots.",
      mcq(
        [
          "Both grow upwards",
          "Roots grow downwards and shoots grow upwards",
          "Both grow downwards",
          "Roots grow upwards and shoots downwards",
        ],
        1,
      ),
      "Roots grow downwards and shoots grow upwards",
      [
        "Roots show positive geotropism (towards gravity).",
        "Shoots show negative geotropism (away from gravity).",
      ],
    ),
    q1(
      "kcbio-b-horm-10",
      "standard",
      "How do hormones differ from nerve impulses in speed and duration of action?",
      text([
        "hormones are slower but their effects last longer; nerve impulses are fast but brief",
        "nerve impulses are rapid and short-lived; hormones are slower with longer effects",
        "hormones act slowly and last longer compared to fast nerve impulses",
      ]),
      "Nerve impulses travel quickly and produce brief responses, while hormones travel in the blood more slowly but their effects last longer.",
      ["Compare speed.", "Compare duration."],
    ),
    q1(
      "kcbio-b-horm-11",
      "advanced",
      "Explain how auxin causes a shoot to bend towards light.",
      text([
        "auxin accumulates on the shaded side making those cells grow faster, so the shoot bends towards the light",
        "uneven auxin distribution causes faster growth on shaded side bending plant to light",
        "auxin builds up away from light causing differential growth and bending towards it",
      ]),
      "Auxin accumulates on the shaded side of the shoot; those cells elongate faster than the illuminated side, so the shoot bends towards the light — phototropism.",
      ["Identify auxin distribution.", "Explain differential growth."],
    ),
    q1(
      "kcbio-b-horm-12",
      "advanced",
      "A child with an underactive thyroid grows slowly and feels tired. Explain the hormonal cause.",
      text([
        "the thyroid makes too little thyroxine so metabolic rate and growth are reduced",
        "low thyroxine slows metabolism and growth causing these symptoms",
        "thyroid underactivity means insufficient thyroxine for normal growth and energy",
      ]),
      "The underactive thyroid produces too little thyroxine; since thyroxine controls metabolic rate and growth, its deficiency causes slow growth, tiredness and other symptoms.",
      ["Identify the hormone.", "Link deficiency to symptoms."],
    ),
    q1(
      "kcbio-b-horm-13",
      "advanced",
      "Why do roots grow towards water even when placed sideways in soil?",
      text([
        "roots show positive hydrotropism — they grow towards moisture to absorb water",
        "hydrotropism makes roots grow towards water sources",
        "roots bend towards water due to hydrotropic response",
      ]),
      "Roots exhibit positive hydrotropism — they grow towards areas of higher moisture to maximise water absorption, even against gravity.",
      ["Name the tropism.", "Explain the adaptive value."],
    ),
    bq({
      key: "kcbio-b-horm-14",
      difficulty: "standard",
      prompt:
        "Describe the effects of adrenaline on the body and when it is released.",
      answer: text([
        "adrenaline is released in emergencies/fear; it increases heart rate, breathing rate and blood sugar to prepare for action",
        "released during stress; raises heart rate, breathing and glucose for fight or flight",
        "adrenaline prepares the body for emergencies by speeding heart, breathing and releasing glucose",
      ]),
      finalAnswer:
        "Adrenaline is released by the adrenal glands during emergencies or stress ('fight or flight'); it increases heart rate, breathing rate and blood sugar to supply energy quickly.",
      steps: [
        ["State when it is released.", "Emergency or stress situations.", "M1"],
        [
          "List its effects.",
          "Raises heart rate, breathing and blood sugar.",
          "A1",
        ],
      ],
    }),
  ],
});

const excretion = makeConcept({
  slug: "excretion-in-humans",
  title: "Excretion in humans",
  summary:
    "Define excretion, describe the excretory organs and explain how the kidneys remove metabolic wastes such as urea.",
  lesson: {
    objectives: [
      "Define excretion and identify the excretory products",
      "Describe the structure of the kidney and nephron",
      "Explain urine formation and the role of dialysis",
    ],
    explanation: [
      "Excretion is the removal from the body of metabolic wastes — substances produced by the body's own chemical reactions. The main excretory products are carbon dioxide (from respiration, removed by lungs), urea (from the breakdown of excess amino acids/proteins in the liver, removed by kidneys) and excess water and salts (removed by kidneys, skin and lungs).",
      "The kidneys are bean-shaped organs that filter blood. Each kidney contains about a million nephrons — the functional units. Blood enters each nephron through a tuft of capillaries called the glomerulus inside Bowman's capsule. Useful substances (glucose, amino acids, water, salts) are reabsorbed back into the blood; wastes (urea, excess water and salts) remain and become urine.",
      "Urine passes from the kidneys through ureters to the bladder, and out through the urethra. If kidneys fail, waste builds up in the blood — dialysis is a treatment where blood is passed through a machine that removes wastes artificially. The skin excretes water and salts as sweat; the lungs excrete CO2 and water vapour.",
    ],
    keyFacts: [
      {
        title: "Excretion",
        statement:
          "Removal of metabolic wastes produced by the body's own reactions.",
      },
      {
        title: "Urea",
        statement:
          "Nitrogenous waste formed in the liver from excess amino acids; removed by kidneys.",
      },
      {
        title: "Nephron",
        statement:
          "Functional unit of the kidney; filters blood and forms urine.",
      },
      {
        title: "Glomerulus",
        statement:
          "Tuft of capillaries inside Bowman's capsule where filtration begins.",
      },
      {
        title: "Dialysis",
        statement: "Artificial removal of wastes from blood when kidneys fail.",
      },
    ],
    workedExample: {
      problem:
        "Why does urine contain urea but not glucose in a healthy person?",
      steps: [
        "The glomerulus filters blood, so glucose passes into the nephron.",
        "All useful glucose is reabsorbed back into the blood; urea is not reabsorbed and leaves as urine.",
      ],
      answer:
        "Glucose is fully reabsorbed because it is useful, while urea remains in the nephron and is excreted in urine.",
    },
    commonMistakes: [
      "Confusing excretion with egestion — egestion removes undigested food; excretion removes metabolic wastes",
      "Thinking only kidneys excrete — lungs remove CO2 and skin removes sweat",
      "Saying urine is formed in the bladder — it is formed in the kidneys; the bladder stores it",
      "Thinking all filtered substances leave in urine — useful ones are reabsorbed",
    ],
    realLifeLink:
      "People with kidney failure need regular dialysis; dehydration concentrates urine making it darker; kidneys also help regulate blood pressure.",
  },
  principles: [
    {
      kind: "definition",
      title: "Excretion",
      statement:
        "The removal from the body of metabolic wastes produced by chemical reactions in cells.",
    },
    {
      kind: "definition",
      title: "Nephron",
      statement:
        "The microscopic functional unit of the kidney that filters blood and produces urine.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-excr-01",
      "foundation",
      "Excretion is the removal of:",
      mcq(
        [
          "Undigested food",
          "Metabolic wastes produced by the body",
          "Foreign particles only",
          "Excess food eaten",
        ],
        1,
      ),
      "Metabolic wastes produced by the body",
      [
        "Excretion removes wastes made by the body's own reactions.",
        "Urea and CO2 are examples.",
      ],
    ),
    q1(
      "kcbio-b-excr-02",
      "foundation",
      "The organs that excrete urea are the:",
      mcq(["Lungs", "Skin", "Kidneys", "Liver"], 2),
      "Kidneys",
      [
        "Kidneys filter urea from blood into urine.",
        "The liver produces urea; kidneys remove it.",
      ],
    ),
    q1(
      "kcbio-b-excr-03",
      "foundation",
      "The functional unit of the kidney is the:",
      mcq(["Alveolus", "Nephron", "Neuron", "Villous"], 1),
      "Nephron",
      [
        "Each kidney has about a million nephrons.",
        "Nephrons filter blood and form urine.",
      ],
    ),
    q1(
      "kcbio-b-excr-04",
      "foundation",
      "Carbon dioxide is excreted mainly by the:",
      mcq(["Kidneys", "Lungs", "Skin", "Intestines"], 1),
      "Lungs",
      ["CO2 is exhaled by the lungs.", "It is a waste product of respiration."],
    ),
    q1(
      "kcbio-b-excr-05",
      "foundation",
      "Urine is stored in the:",
      mcq(["Kidney", "Ureter", "Bladder", "Urethra"], 2),
      "Bladder",
      [
        "Urine is made in kidneys, stored in bladder.",
        "It passes out through the urethra.",
      ],
    ),
    q1(
      "kcbio-b-excr-06",
      "standard",
      "Describe the role of the glomerulus in urine formation.",
      text([
        "the glomerulus is a tuft of capillaries that filters blood under pressure, allowing small molecules into Bowman's capsule",
        "it filters blood so water, salts, glucose and urea pass into the nephron",
        "glomerular filtration pushes small molecules from blood into Bowman's capsule",
      ]),
      "The glomerulus is a tuft of capillaries inside Bowman's capsule; blood under pressure is filtered so that water, salts, glucose, amino acids and urea pass into the nephron while cells and proteins stay in the blood.",
      ["Name the structure.", "Describe filtration."],
    ),
    q1(
      "kcbio-b-excr-07",
      "standard",
      "What happens to useful substances like glucose after they are filtered into the nephron?",
      mcq(
        [
          "They are excreted in urine",
          "They are reabsorbed back into the blood",
          "They are stored in the bladder",
          "They are converted to urea",
        ],
        1,
      ),
      "They are reabsorbed back into the blood",
      ["Useful substances are reclaimed.", "Only wastes remain in urine."],
    ),
    q1(
      "kcbio-b-excr-08",
      "standard",
      "Name the tube that carries urine from each kidney to the bladder.",
      mcq(["Urethra", "Ureter", "Nephron", "Renal artery"], 1),
      "Ureter",
      [
        "Ureters connect kidneys to bladder.",
        "Urethra carries urine out of the body.",
      ],
    ),
    q1(
      "kcbio-b-excr-09",
      "standard",
      "Why is urea produced in the liver before being removed by the kidneys?",
      text([
        "the liver deaminates excess amino acids to form urea which is then transported to the kidneys for excretion",
        "amino acids are broken down in the liver producing urea as a waste product",
        "the liver converts toxic ammonia from amino acid breakdown into urea",
      ]),
      "The liver deaminates excess amino acids, converting them into urea (a less toxic waste); the urea is carried in the blood to the kidneys where it is filtered out into urine.",
      ["Explain deamination.", "Link liver → kidneys."],
    ),
    q1(
      "kcbio-b-excr-10",
      "standard",
      "What is dialysis and when is it needed?",
      text([
        "dialysis is artificial filtering of blood by a machine; needed when kidneys fail",
        "a treatment that removes wastes from blood when kidneys cannot function",
        "dialysis replaces kidney function by filtering blood externally",
      ]),
      "Dialysis is a medical treatment in which blood is passed through a machine that removes wastes (like urea) and excess water — needed when the kidneys fail and can no longer excrete wastes.",
      ["Define dialysis.", "State when it is used."],
    ),
    q1(
      "kcbio-b-excr-11",
      "advanced",
      "Explain why urine contains urea but a healthy person has little or no glucose in urine.",
      text([
        "urea is a waste product not reabsorbed; glucose is useful and is fully reabsorbed back into the blood",
        "glucose is reabsorbed because it is needed; urea is left in the nephron and excreted",
        "useful substances like glucose are reclaimed while wastes like urea pass into urine",
      ]),
      "All glucose filtered into the nephron is reabsorbed back into the blood because it is useful, while urea is not reabsorbed and remains in the tubule to be excreted in urine.",
      ["Distinguish useful vs waste substances.", "Mention reabsorption."],
    ),
    q1(
      "kcbio-b-excr-12",
      "advanced",
      "Distinguish between excretion and egestion.",
      text([
        "excretion removes metabolic wastes produced by body reactions; egestion removes undigested food material",
        "excretion = metabolic wastes (urea, CO2); egestion = undigested food",
        "excretion is removal of substances made by metabolism; egestion is removal of food never absorbed",
      ]),
      "Excretion is the removal of metabolic wastes produced by the body's chemical reactions (urea, CO2, excess water/salts); egestion is the removal of undigested food material that was never absorbed — feces.",
      ["Define each.", "Give an example of each."],
    ),
    q1(
      "kcbio-b-excr-13",
      "advanced",
      "A person drinks very little water on a hot day. Predict the effect on urine and explain.",
      text([
        "less urine is produced and it is more concentrated because the kidneys conserve water",
        "urine volume decreases and becomes darker as kidneys reabsorb more water",
        "the kidneys conserve water so less, more concentrated urine is produced",
      ]),
      "With little water intake the kidneys reabsorb more water back into the blood, producing less urine that is more concentrated (darker).",
      [
        "Identify water conservation by kidneys.",
        "Relate to urine concentration.",
      ],
    ),
    bq({
      key: "kcbio-b-excr-14",
      difficulty: "standard",
      prompt:
        "Describe the pathway of urine from the kidney to the outside of the body.",
      answer: text([
        "kidney -> ureter -> bladder -> urethra",
        "urine passes from kidneys through ureters to the bladder then out through the urethra",
        "nephron to ureter to bladder to urethra",
      ]),
      finalAnswer:
        "Urine formed in the nephrons of the kidney passes through the ureter into the bladder for storage, then out of the body through the urethra.",
      steps: [
        [
          "State where urine is formed.",
          "In the nephrons of the kidney.",
          "M1",
        ],
        ["Trace the pathway.", "Ureter → bladder → urethra.", "A1"],
      ],
    }),
  ],
});

const supportAndMovement = makeConcept({
  slug: "support-and-movement",
  title: "Support and movement",
  summary:
    "Describe the skeletal system, the types of joints and how antagonistic muscles produce movement in humans.",
  lesson: {
    objectives: [
      "Describe the functions of the skeleton",
      "Identify the types of joints and give examples",
      "Explain how antagonistic muscles work together to move bones",
    ],
    explanation: [
      "The skeleton is the framework of the body made of bones and cartilage. Its functions are: support (giving the body shape), protection (skull protects brain, ribs protect heart and lungs), movement (bones act as levers for muscles), blood cell production (in bone marrow) and mineral storage (calcium and phosphorus).",
      "The human skeleton has 206 bones in adults. The backbone (vertebral column) supports the body and protects the spinal cord. Joints are where bones meet: ball-and-socket joints (shoulder, hip) allow movement in all directions; hinge joints (elbow, knee) allow movement in one plane; gliding joints (wrists) allow small sliding movements; pivot joints (neck) allow rotation.",
      "Muscles are attached to bones by tendons and work in antagonistic pairs. When one muscle contracts (shortens), its partner relaxes — this produces movement. For example, the biceps contracts and triceps relaxes to bend the elbow; the triceps contracts and biceps relaxes to straighten it. Bones act as levers.",
    ],
    keyFacts: [
      {
        title: "Skeleton functions",
        statement:
          "Support, protection, movement, blood cell production and mineral storage.",
      },
      {
        title: "Ball-and-socket",
        statement: "Allows movement in all directions — shoulder and hip.",
      },
      {
        title: "Hinge joint",
        statement: "Allows movement in one plane — elbow and knee.",
      },
      {
        title: "Antagonistic muscles",
        statement:
          "Muscle pairs that work against each other — one contracts while the other relaxes.",
      },
      {
        title: "Tendon",
        statement: "Tough cord attaching muscle to bone.",
      },
    ],
    workedExample: {
      problem:
        "What happens to the biceps and triceps when you bend your elbow?",
      steps: [
        "Bending requires the forearm to be pulled up.",
        "The biceps contracts (shortens) while the triceps relaxes, pulling the forearm bone.",
      ],
      answer:
        "The biceps contracts and the triceps relaxes, bending the elbow.",
    },
    commonMistakes: [
      "Thinking muscles push bones — they only pull by contracting",
      "Confusing tendons and ligaments — tendons join muscle to bone, ligaments join bone to bone",
      "Thinking all joints move the same way — hinge vs ball-and-socket differ",
      "Saying cartilage is bone — cartilage is flexible connective tissue",
    ],
    realLifeLink:
      "Calcium-rich diets and exercise build strong bones; athletes train antagonistic muscles; osteoporosis weakens bones due to calcium loss.",
  },
  principles: [
    {
      kind: "definition",
      title: "Antagonistic muscles",
      statement:
        "A pair of muscles attached to the same bone that work against each other — one contracts while the other relaxes to produce movement.",
    },
    {
      kind: "definition",
      title: "Joint",
      statement: "A point where two or more bones meet, allowing movement.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-supp-01",
      "foundation",
      "The framework of the body made of bones and cartilage is the:",
      mcq(
        [
          "Muscular system",
          "Skeletal system",
          "Nervous system",
          "Digestive system",
        ],
        1,
      ),
      "Skeletal system",
      [
        "The skeleton supports and protects the body.",
        "Bones and cartilage form it.",
      ],
    ),
    q1(
      "kcbio-b-supp-02",
      "foundation",
      "The hip joint is an example of a:",
      mcq(
        [
          "Hinge joint",
          "Ball-and-socket joint",
          "Pivot joint",
          "Gliding joint",
        ],
        1,
      ),
      "Ball-and-socket joint",
      [
        "Ball-and-socket allows movement in all directions.",
        "Shoulder and hip are examples.",
      ],
    ),
    q1(
      "kcbio-b-supp-03",
      "foundation",
      "The elbow joint allows movement in one plane only. It is a:",
      mcq(["Ball-and-socket", "Hinge joint", "Pivot joint", "Fixed joint"], 1),
      "Hinge joint",
      [
        "Hinge joints move like a door hinge.",
        "Elbow and knee are hinge joints.",
      ],
    ),
    q1(
      "kcbio-b-supp-04",
      "foundation",
      "Muscles are attached to bones by:",
      mcq(["Ligaments", "Tendons", "Cartilage", "Synovial fluid"], 1),
      "Tendons",
      [
        "Tendons are tough cords joining muscle to bone.",
        "Ligaments join bone to bone.",
      ],
    ),
    q1(
      "kcbio-b-supp-05",
      "foundation",
      "Which mineral is essential for strong bones?",
      mcq(["Iron", "Calcium", "Sodium", "Iodine"], 1),
      "Calcium",
      ["Calcium gives bones hardness.", "Vitamin D helps calcium absorption."],
    ),
    q1(
      "kcbio-b-supp-06",
      "standard",
      "Give two functions of the skeleton.",
      text([
        "support, protection, movement, blood cell production, mineral storage",
        "support and protection",
        "any two of: support, protection, movement, blood cell production, mineral storage",
      ]),
      "Any two of: support (body shape), protection (brain, heart, lungs), movement (lever action for muscles), production of blood cells in marrow, storage of calcium and phosphorus.",
      ["Name any two correctly.", "Link to structure or function."],
    ),
    q1(
      "kcbio-b-supp-07",
      "standard",
      "Explain how antagonistic muscles produce movement.",
      text([
        "one muscle contracts while its partner relaxes; alternating contraction and relaxation pulls the bone",
        "muscles work in pairs — one contracts and the other relaxes to move the bone",
        "antagonistic pairs contract and relax alternately causing movement",
      ]),
      "Muscles work in antagonistic pairs attached to the same bone: when one contracts (shortens) it pulls the bone, while its partner relaxes; alternating contraction and relaxation produces movement.",
      ["Describe the contraction-relaxation pair.", "Link to bone movement."],
    ),
    q1(
      "kcbio-b-supp-08",
      "standard",
      "What happens to the biceps and triceps when you straighten your elbow?",
      mcq(
        [
          "Biceps contracts, triceps relaxes",
          "Triceps contracts, biceps relaxes",
          "Both contract together",
          "Both relax",
        ],
        1,
      ),
      "Triceps contracts, biceps relaxes",
      [
        "Straightening is produced by the triceps.",
        "The biceps relaxes to allow extension.",
      ],
    ),
    q1(
      "kcbio-b-supp-09",
      "standard",
      "Why is the backbone important?",
      mcq(
        [
          "It produces red blood cells",
          "It supports the body and protects the spinal cord",
          "It stores minerals only",
          "It moves the limbs",
        ],
        1,
      ),
      "It supports the body and protects the spinal cord",
      [
        "The vertebral column is the main support.",
        "It houses and shields the spinal cord.",
      ],
    ),
    q1(
      "kcbio-b-supp-10",
      "standard",
      "Distinguish between a tendon and a ligament.",
      text([
        "tendons join muscle to bone; ligaments join bone to bone at joints",
        "tendon = muscle to bone; ligament = bone to bone",
        "tendons attach muscles; ligaments hold bones together",
      ]),
      "Tendons are tough cords that attach muscles to bones, while ligaments are tough bands that join bones to each other at joints, stabilising them.",
      ["Define tendon.", "Define ligament."],
    ),
    q1(
      "kcbio-b-supp-11",
      "advanced",
      "Explain why bones are described as levers in the skeletal system.",
      text([
        "bones act as rigid bars pivoted at joints while muscles provide the force to move them",
        "bones are rigid levers and muscles supply the effort",
        "bones pivot at joints and muscles pull them like levers",
      ]),
      "Bones are rigid structures that pivot at joints; muscles attached by tendons supply the force that moves them, so bones function as levers amplifying movement.",
      ["Identify bone as lever.", "Identify muscle as force."],
    ),
    q1(
      "kcbio-b-supp-12",
      "advanced",
      "A person with osteoporosis has weak, brittle bones. Explain the dietary link.",
      text([
        "calcium deficiency weakens bones; adequate calcium and vitamin D maintain bone density",
        "bones need calcium and vitamin D to stay strong; lack causes osteoporosis",
        "insufficient calcium makes bones brittle and prone to fracture",
      ]),
      "Bones need calcium (with vitamin D for absorption) to stay dense and strong; chronic calcium deficiency leads to osteoporosis, making bones brittle and easily fractured.",
      [
        "Link calcium to bone strength.",
        "Mention vitamin D or deficiency consequence.",
      ],
    ),
    q1(
      "kcbio-b-supp-13",
      "advanced",
      "Explain why muscles can only pull, never push, and how this affects movement.",
      text([
        "muscles contract by shortening so they can only pull; movement in opposite directions needs antagonistic pairs",
        "muscle contraction pulls bones; relaxation cannot push so pairs are needed for both directions",
        "since muscles only shorten they pull; antagonistic muscles provide the return movement",
      ]),
      "A muscle can only contract (shorten), which pulls on the bone it is attached to; it cannot push. Therefore muscles work in antagonistic pairs so that while one pulls in one direction, the other pulls in the opposite direction.",
      [
        "State the limitation — muscles only pull.",
        "Link to antagonistic pairs.",
      ],
    ),
    bq({
      key: "kcbio-b-supp-14",
      difficulty: "standard",
      prompt:
        "Name and describe three types of joints found in the human body with an example of each.",
      answer: text([
        "ball-and-socket (shoulder/hip), hinge (elbow/knee), pivot (neck)",
        "ball and socket - shoulder; hinge - elbow; pivot - neck",
        "hinge joint elbow, ball-and-socket shoulder, pivot joint neck",
      ]),
      finalAnswer:
        "Ball-and-socket (shoulder or hip — movement in all directions), hinge (elbow or knee — movement in one plane), pivot (neck — rotation).",
      steps: [
        [
          "Name the joint type.",
          "Ball-and-socket, hinge, pivot, gliding.",
          "M1",
        ],
        [
          "Give an example and movement.",
          "Shoulder/elbow/neck with correct movement description.",
          "A1",
        ],
      ],
      notes: ["Accept gliding joints (wrists) with examples."],
    }),
  ],
});

const diseasesAndPathogens = makeConcept({
  slug: "diseases-and-pathogens",
  title: "Diseases and pathogens",
  summary:
    "Describe the types of disease-causing organisms, how communicable diseases spread and common examples such as malaria, cholera and tuberculosis.",
  lesson: {
    objectives: [
      "Define a pathogen and name the types of pathogens",
      "Describe how communicable diseases are transmitted",
      "Give examples of common diseases and their prevention",
    ],
    explanation: [
      "A pathogen is an organism that causes disease. Pathogens include bacteria (e.g. Vibrio cholerae causing cholera, Mycobacterium tuberculosis causing TB), viruses (e.g. HIV causing AIDS, influenza virus), fungi and protozoa (e.g. Plasmodium causing malaria). Some diseases are caused by non-living agents such as toxins or nutritional deficiencies.",
      "Communicable diseases spread by contact, droplets (coughing/sneezing), contaminated food and water, vectors (mosquitoes, flies, tsetse flies) and body fluids. Malaria is spread by the female Anopheles mosquito carrying Plasmodium; cholera by contaminated water; tuberculosis by airborne droplets; typhoid by contaminated food/water (Salmonella typhi).",
      "Prevention depends on breaking transmission: boiling/drinking clean water prevents cholera and typhoid; sleeping under treated mosquito nets and draining stagnant water prevents malaria; vaccination and good ventilation prevent many diseases; personal hygiene and sanitation reduce spread. Antibiotics treat bacterial diseases but not viral ones.",
    ],
    keyFacts: [
      {
        title: "Pathogen",
        statement:
          "An organism that causes disease — bacterium, virus, fungus or protozoan.",
      },
      {
        title: "Malaria",
        statement:
          "Caused by Plasmodium, spread by female Anopheles mosquitoes.",
      },
      {
        title: "Cholera",
        statement: "Caused by Vibrio cholerae, spread by contaminated water.",
      },
      {
        title: "Tuberculosis",
        statement:
          "Caused by Mycobacterium tuberculosis, spread by airborne droplets.",
      },
      {
        title: "Vector",
        statement:
          "An organism that carries a pathogen between hosts, e.g. mosquito.",
      },
    ],
    workedExample: {
      problem:
        "A community has an outbreak of cholera. Suggest two ways to control it.",
      steps: [
        "Cholera spreads through contaminated water.",
        "Boil/drink treated water and improve sanitation to break transmission.",
      ],
      answer:
        "Provide clean boiled water, treat sewage properly and practise good hygiene to prevent faecal contamination of water.",
    },
    commonMistakes: [
      "Thinking antibiotics cure viral diseases — they only work on bacteria",
      "Confusing the malaria vector — only female Anopheles mosquitoes transmit it",
      "Thinking all diseases are infectious — some are nutritional or genetic",
      "Saying malaria is caused by a virus — it is a protozoan (Plasmodium)",
    ],
    realLifeLink:
      "Kenya's malaria control uses treated bed nets and indoor spraying; cholera outbreaks follow floods and poor sanitation; vaccination campaigns prevent diseases like measles and polio.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pathogen",
      statement: "An organism capable of causing disease in a host.",
    },
    {
      kind: "definition",
      title: "Communicable disease",
      statement:
        "A disease that can be transmitted from one person or animal to another.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-dis-01",
      "foundation",
      "An organism that causes disease is called a:",
      mcq(["Antibody", "Pathogen", "Antigen", "Vector only"], 1),
      "Pathogen",
      [
        "Pathogens include bacteria, viruses, fungi, protozoa.",
        "They cause infectious diseases.",
      ],
    ),
    q1(
      "kcbio-b-dis-02",
      "foundation",
      "Malaria is caused by which organism?",
      mcq(["A virus", "Bacterium", "Plasmodium", "Fungus"], 2),
      "Plasmodium",
      ["Plasmodium is a protozoan.", "It is transmitted by mosquitoes."],
    ),
    q1(
      "kcbio-b-dis-03",
      "foundation",
      "Malaria is transmitted to humans by:",
      mcq(
        [
          "Houseflies",
          "Female Anopheles mosquito",
          "Tsetse fly",
          "Contaminated water",
        ],
        1,
      ),
      "Female Anopheles mosquito",
      [
        "Only female Anopheles mosquitoes carry Plasmodium.",
        "They bite to feed on blood.",
      ],
    ),
    q1(
      "kcbio-b-dis-04",
      "foundation",
      "Cholera is caused by which bacterium?",
      mcq(
        [
          "Mycobacterium tuberculosis",
          "Vibrio cholerae",
          "Salmonella typhi",
          "Escherichia coli only",
        ],
        1,
      ),
      "Vibrio cholerae",
      ["V. cholerae causes cholera.", "It spreads through contaminated water."],
    ),
    q1(
      "kcbio-b-dis-05",
      "foundation",
      "Tuberculosis is caused by:",
      mcq(
        ["A virus", "Mycobacterium tuberculosis", "Plasmodium", "A fungus"],
        1,
      ),
      "Mycobacterium tuberculosis",
      ["TB is a bacterial disease.", "It spreads through airborne droplets."],
    ),
    q1(
      "kcbio-b-dis-06",
      "standard",
      "Name two ways in which communicable diseases can be transmitted.",
      text([
        "contact with infected person, contaminated food/water, airborne droplets, vectors such as mosquitoes",
        "droplet infection, contaminated water, vectors",
        "contact, food/water, droplets, vectors",
      ]),
      "Any two of: direct contact, contaminated food or water, airborne droplets (coughing/sneezing), vectors such as mosquitoes or flies, and body fluids.",
      [
        "Name any two correctly.",
        "Include water, contact, droplets or vectors.",
      ],
    ),
    q1(
      "kcbio-b-dis-07",
      "standard",
      "Why do antibiotics not work against diseases like influenza or common cold?",
      mcq(
        [
          "The viruses are too small to be killed",
          "Antibiotics only kill bacteria, not viruses",
          "Viruses are immune to all drugs",
          "Antibiotics only work on fungi",
        ],
        1,
      ),
      "Antibiotics only kill bacteria, not viruses",
      [
        "Antibiotics target bacterial structures.",
        "Viruses are not living cells and need different treatment.",
      ],
    ),
    q1(
      "kcbio-b-dis-08",
      "standard",
      "Suggest two ways of preventing malaria.",
      text([
        "sleep under treated mosquito nets and drain stagnant water where mosquitoes breed",
        "use insecticide-treated nets and eliminate breeding sites",
        "mosquito nets and removing stagnant water",
      ]),
      "Any two of: sleeping under insecticide-treated bed nets, draining stagnant water to stop mosquito breeding, spraying insecticides, and using mosquito repellents.",
      ["Target the vector or the parasite.", "Name two effective methods."],
    ),
    q1(
      "kcbio-b-dis-09",
      "standard",
      "How is typhoid fever transmitted and how can it be prevented?",
      text([
        "transmitted by contaminated food and water; prevented by clean water, proper sewage disposal and hygiene",
        "through contaminated food/water; prevented by sanitation and clean water",
        "faecal-oral route via contaminated food and water — prevent with clean water and hygiene",
      ]),
      "Typhoid is transmitted through contaminated food and water (faecal-oral route); it is prevented by drinking clean water, proper sewage disposal and good personal hygiene.",
      ["Name transmission route.", "Name prevention."],
    ),
    q1(
      "kcbio-b-dis-10",
      "standard",
      "What is a vector? Give one example.",
      text([
        "an organism that carries a pathogen from one host to another; e.g. mosquito for malaria",
        "an organism transmitting disease between hosts — mosquito",
        "a carrier of pathogens such as mosquitoes or tsetse flies",
      ]),
      "A vector is an organism that carries a pathogen from one host to another without itself getting sick — for example the female Anopheles mosquito carries the malaria parasite.",
      ["Define vector.", "Give an example."],
    ),
    q1(
      "kcbio-b-dis-11",
      "advanced",
      "Explain why cholera outbreaks often follow floods or poor sanitation.",
      text([
        "floods contaminate water supplies with sewage containing Vibrio cholerae; poor sanitation spreads the bacteria",
        "contaminated water from floods spreads cholera bacteria",
        "flooding mixes sewage with drinking water spreading the pathogen",
      ]),
      "Cholera bacteria (Vibrio cholerae) are spread through contaminated water; floods and poor sanitation mix sewage with drinking water, spreading the pathogen to many people.",
      ["Identify the transmission route.", "Link to flooding/sanitation."],
    ),
    q1(
      "kcbio-b-dis-12",
      "advanced",
      "A village has many cases of malaria. Explain two environmental measures that would reduce transmission.",
      text([
        "drain stagnant water to eliminate mosquito breeding sites and spray insecticides on adult mosquitoes",
        "remove breeding grounds and control adult mosquitoes",
        "drain swamps and use insecticide spraying",
      ]),
      "Drain stagnant water bodies where Anopheles mosquitoes breed to stop larvae developing, and spray insecticides to kill adult mosquitoes — both reduce transmission of malaria.",
      ["Target larvae/breeding sites.", "Target adult mosquitoes."],
    ),
    q1(
      "kcbio-b-dis-13",
      "advanced",
      "Distinguish between a communicable and a non-communicable disease, giving an example of each.",
      text([
        "communicable diseases spread between people (malaria, cholera); non-communicable do not spread (diabetes, cancer, hypertension)",
        "communicable = infectious and spread (TB); non-communicable = not spread (diabetes)",
        "communicable diseases are transmitted; non-communicable like cancer or diabetes are not",
      ]),
      "Communicable diseases can be transmitted from one person or animal to another (e.g. malaria, cholera, TB); non-communicable diseases cannot be transmitted (e.g. diabetes, cancer, hypertension, sickle-cell anaemia).",
      ["Define communicable.", "Give an example of each type."],
    ),
    bq({
      key: "kcbio-b-dis-14",
      difficulty: "standard",
      prompt:
        "Describe the causative agent and mode of transmission of malaria.",
      answer: text([
        "caused by Plasmodium (a protozoan) transmitted by the bite of a female Anopheles mosquito",
        "Plasmodium parasite spread by female Anopheles mosquito bites",
        "protozoan Plasmodium carried by female Anopheles mosquitoes",
      ]),
      finalAnswer:
        "Malaria is caused by the protozoan Plasmodium and is transmitted to humans through the bite of an infected female Anopheles mosquito.",
      steps: [
        ["Name the vector and route.", "Female Anopheles mosquito bite.", "A1"],
      ],
    }),
  ],
});

const immunity = makeConcept({
  slug: "immunity-and-vaccination",
  title: "Immunity and vaccination",
  summary:
    "Explain how the body defends itself against pathogens, describe active and passive immunity and the role of vaccination.",
  lesson: {
    objectives: [
      "Define immunity, antigen and antibody",
      "Describe how antibodies provide immunity",
      "Distinguish active and passive immunity and explain vaccination",
    ],
    explanation: [
      "Immunity is the ability of the body to resist infection or disease. When a pathogen enters the body it carries antigens — foreign proteins that the immune system recognises as 'non-self'. White blood cells (lymphocytes) respond by producing antibodies — specialised proteins that bind to specific antigens and neutralise the pathogen.",
      "Antibodies are highly specific: each type recognises one antigen. Once produced, some lymphocytes remain as memory cells that 'remember' the antigen. If the same pathogen attacks again, the immune system responds faster and produces antibodies more quickly — this is called immunity. Vaccination deliberately exposes the body to a weakened or killed pathogen (or its antigen) so that memory cells are produced without causing serious disease.",
      "Active immunity is developed by the body's own immune response — either through natural infection or vaccination; it is long-lasting because of memory cells. Passive immunity is acquired by receiving ready-made antibodies from another source — e.g. a baby receiving antibodies from its mother's blood through the placenta or breast milk; it is short-lived because no memory cells are produced.",
    ],
    keyFacts: [
      {
        title: "Antigen",
        statement:
          "A foreign protein on a pathogen recognised by the immune system.",
      },
      {
        title: "Antibody",
        statement:
          "A protein produced by lymphocytes that binds to a specific antigen and neutralises the pathogen.",
      },
      {
        title: "Active immunity",
        statement:
          "Developed by the body's own response — natural infection or vaccination; long-lasting.",
      },
      {
        title: "Passive immunity",
        statement:
          "Received ready-made antibodies (e.g. from mother); short-lived.",
      },
      {
        title: "Memory cells",
        statement:
          "Lymphocytes that remember antigens and enable a faster secondary response.",
      },
      {
        title: "Vaccination",
        statement:
          "Deliberate exposure to weakened/killed pathogen to produce immunity safely.",
      },
    ],
    workedExample: {
      problem: "Why does a person who has had measles rarely catch it again?",
      steps: [
        "The first infection produced antibodies and memory cells.",
        "On re-exposure the immune system responds faster and destroys the virus before disease develops.",
      ],
      answer:
        "Memory cells from the first infection enable a rapid secondary immune response that prevents disease.",
    },
    commonMistakes: [
      "Confusing antigen and antibody — antigen is foreign, antibody is made by the body",
      "Thinking antibodies kill pathogens directly — they mark them for destruction",
      "Confusing active and passive immunity — active is self-produced, passive is received",
      "Thinking vaccines contain live deadly pathogens — they use weakened/killed forms",
    ],
    realLifeLink:
      "Vaccination campaigns have nearly eradicated smallpox and control polio and measles; babies are born with temporary passive immunity from their mother.",
  },
  principles: [
    {
      kind: "definition",
      title: "Antibody",
      statement:
        "A protein produced by lymphocytes that binds specifically to an antigen and helps destroy the pathogen.",
    },
    {
      kind: "definition",
      title: "Vaccination",
      statement:
        "Deliberate introduction of a weakened or killed pathogen (or antigen) to stimulate antibody production and immunity.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-imm-01",
      "foundation",
      "An antigen is:",
      mcq(
        [
          "A protein made by the body",
          "A foreign protein on a pathogen recognised by the immune system",
          "A type of white blood cell",
          "A vaccine",
        ],
        1,
      ),
      "A foreign protein on a pathogen recognised by the immune system",
      ["Antigens trigger the immune response.", "They are 'non-self' markers."],
    ),
    q1(
      "kcbio-b-imm-02",
      "foundation",
      "Antibodies are produced by:",
      mcq(["Red blood cells", "Lymphocytes", "Platelets", "Plasma"], 1),
      "Lymphocytes",
      [
        "Lymphocytes are a type of white blood cell.",
        "They produce antibodies.",
      ],
    ),
    q1(
      "kcbio-b-imm-03",
      "foundation",
      "Vaccination is the deliberate introduction of:",
      mcq(
        [
          "A live deadly pathogen",
          "A weakened or killed pathogen or its antigen",
          "Antibiotics",
          "Antibodies",
        ],
        1,
      ),
      "A weakened or killed pathogen or its antigen",
      [
        "Vaccines stimulate immunity safely.",
        "They do not cause the full disease.",
      ],
    ),
    q1(
      "kcbio-b-imm-04",
      "foundation",
      "The ability of the body to resist infection is called:",
      mcq(["Allergy", "Immunity", "Infection", "Inflammation"], 1),
      "Immunity",
      ["Immunity is resistance to disease.", "It can be natural or acquired."],
    ),
    q1(
      "kcbio-b-imm-05",
      "foundation",
      "Antibodies work by:",
      mcq(
        [
          "Killing all cells in the body",
          "Binding to specific antigens and marking pathogens for destruction",
          "Producing red blood cells",
          "Digesting food",
        ],
        1,
      ),
      "Binding to specific antigens and marking pathogens for destruction",
      [
        "Antibodies are highly specific.",
        "They neutralise or tag pathogens for other cells to destroy.",
      ],
    ),
    q1(
      "kcbio-b-imm-06",
      "standard",
      "Distinguish between active and passive immunity.",
      text([
        "active immunity is produced by the body's own response (infection or vaccination) and is long-lasting; passive immunity is received ready-made antibodies (e.g. from mother) and is short-lived",
        "active = self-made antibodies with memory cells; passive = received antibodies without memory",
        "active immunity is developed by the body; passive is acquired from another source",
      ]),
      "Active immunity develops when the body's own immune system produces antibodies and memory cells (through infection or vaccination) — it is long-lasting. Passive immunity is acquired by receiving ready-made antibodies (e.g. from mother's blood or milk) — it is short-lived because no memory cells are formed.",
      ["Compare source of antibodies.", "Compare duration."],
    ),
    q1(
      "kcbio-b-imm-07",
      "standard",
      "How does vaccination protect a person against disease?",
      text([
        "the vaccine contains weakened/killed pathogen which stimulates antibody production and memory cells without causing serious disease",
        "vaccines trigger antibody production and memory cells giving immunity",
        "the immune system makes antibodies and memory cells against the vaccine antigen",
      ]),
      "A vaccine contains a weakened or killed pathogen (or its antigen) that stimulates the immune system to produce antibodies and memory cells — so if the real pathogen attacks later, the body responds rapidly and prevents disease.",
      ["Explain the immune response to vaccine.", "Mention memory cells."],
    ),
    q1(
      "kcbio-b-imm-08",
      "standard",
      "A baby is born with some immunity to diseases its mother has had. What type of immunity is this?",
      mcq(
        [
          "Active immunity",
          "Passive immunity",
          "Natural active immunity only",
          "Vaccination",
        ],
        1,
      ),
      "Passive immunity",
      [
        "Antibodies received from the mother are ready-made.",
        "It is temporary and does not produce memory cells.",
      ],
    ),
    q1(
      "kcbio-b-imm-09",
      "standard",
      "Why is a second infection by the same pathogen usually less severe?",
      text([
        "memory cells from the first infection respond faster and produce antibodies more quickly",
        "the immune system remembers the antigen and mounts a faster response",
        "memory cells enable a rapid secondary immune response",
      ]),
      "Memory lymphocytes produced during the first infection 'remember' the antigen; on re-exposure they trigger a faster, stronger antibody response that destroys the pathogen before disease develops.",
      ["Mention memory cells.", "Explain faster secondary response."],
    ),
    q1(
      "kcbio-b-imm-10",
      "standard",
      "Give two benefits of vaccination to a community.",
      text([
        "prevents disease spread and protects vulnerable people through herd immunity",
        "reduces disease incidence and protects those who cannot be vaccinated",
        "prevents outbreaks and creates community-wide protection",
      ]),
      "Vaccination prevents disease in individuals and, when enough people are vaccinated, creates herd immunity that protects the whole community including those who cannot be vaccinated.",
      ["Mention individual protection.", "Mention community/herd effect."],
    ),
    q1(
      "kcbio-b-imm-11",
      "advanced",
      "Explain why antibodies are described as 'specific'.",
      text([
        "each antibody recognises and binds to only one type of antigen, like a lock and key",
        "antibodies are shaped to fit a particular antigen only",
        "each antibody type matches a specific antigen",
      ]),
      "Each type of antibody has a unique shape that fits only one specific antigen — like a lock and key — so antibodies against one pathogen do not work against another.",
      ["Use the lock-and-key idea.", "Explain one-to-one matching."],
    ),
    q1(
      "kcbio-b-imm-12",
      "advanced",
      "Compare immunity gained from natural infection with immunity gained from vaccination.",
      text([
        "both produce active immunity with memory cells; natural infection risks serious disease while vaccination is safe",
        "infection gives active immunity but with risk of disease; vaccination gives active immunity safely",
        "both create memory cells but vaccination avoids the dangers of the real disease",
      ]),
      "Both natural infection and vaccination produce active immunity with memory cells, but natural infection risks severe illness or death while vaccination safely stimulates the same immune response.",
      ["Identify common result — active immunity.", "Contrast risk."],
    ),
    q1(
      "kcbio-b-imm-13",
      "advanced",
      "A person with HIV/AIDS is vulnerable to infections that a healthy person easily fights. Explain why.",
      text([
        "HIV destroys lymphocytes which produce antibodies, so the immune system cannot fight even minor pathogens",
        "HIV attacks white blood cells weakening immunity so opportunistic infections occur",
        "the virus destroys immune cells leaving the body defenceless against other infections",
      ]),
      "HIV attacks and destroys lymphocytes — the cells that produce antibodies and coordinate immunity. With the immune system weakened, even normally harmless pathogens cause serious infections (opportunistic infections).",
      [
        "Identify the target — lymphocytes.",
        "Explain consequence — weak immunity.",
      ],
    ),
    bq({
      key: "kcbio-b-imm-14",
      difficulty: "standard",
      prompt:
        "Describe how the immune system responds when a pathogen first enters the body.",
      answer: text([
        "antigens on the pathogen are recognised; lymphocytes produce specific antibodies that bind and mark the pathogen for destruction; memory cells are formed",
        "lymphocytes recognise antigens and produce antibodies; memory cells are also created",
        "antibodies are produced against the specific antigen and memory cells form",
      ]),
      finalAnswer:
        "When a pathogen enters, its antigens are recognised by lymphocytes, which produce specific antibodies that bind to and help destroy it; memory cells are also formed so future encounters are fought faster.",
      steps: [
        [
          "Recognition of antigen.",
          "Lymphocytes identify the foreign protein.",
          "M1",
        ],
        [
          "Antibody production and action.",
          "Specific antibodies bind and mark the pathogen.",
          "M1",
        ],
        [
          "Memory cell formation.",
          "Memory cells enable faster future response.",
          "A1",
        ],
      ],
    }),
  ],
});

const populationEcology = makeConcept({
  slug: "populations-and-sampling",
  title: "Populations and ecological sampling",
  summary:
    "Define population and community, describe factors affecting population size and explain how quadrats are used to sample organisms.",
  lesson: {
    objectives: [
      "Distinguish population, community and ecosystem",
      "Describe factors that affect population size",
      "Explain the use of quadrats in sampling",
    ],
    explanation: [
      "A population is a group of organisms of the same species living in a particular area at a particular time. A community is all the populations of different species living together in an area. Factors affecting population size include food availability, predation, disease, competition, reproduction rate, migration and environmental conditions such as drought or flooding.",
      "Population size changes over time: it increases when births and immigration exceed deaths and emigration, and decreases when deaths and emigration exceed births and immigration. If resources are plentiful a population may grow rapidly until a limit (carrying capacity) is reached, limited by food, space or other factors.",
      "Ecologists estimate population size by sampling. A quadrat is a square frame (e.g. 0.5 m × 0.5 m or 1 m × 1 m) placed randomly in the habitat; all organisms within it are counted. Repeating at several random positions gives an average, which is multiplied by the total area to estimate the whole population. Random placement avoids bias.",
    ],
    keyFacts: [
      {
        title: "Population",
        statement:
          "A group of organisms of the same species in an area at a given time.",
      },
      {
        title: "Community",
        statement: "All populations of different species living in an area.",
      },
      {
        title: "Carrying capacity",
        statement: "The maximum population size an environment can support.",
      },
      {
        title: "Quadrat",
        statement:
          "A square sampling frame used to estimate population size or species distribution.",
      },
      {
        title: "Factors affecting population",
        statement:
          "Food, predation, disease, competition, reproduction, migration, climate.",
      },
    ],
    workedExample: {
      problem:
        "In 10 random quadrats a student counts an average of 8 daisies per quadrat. Each quadrat is 0.25 m² and the field is 500 m². Estimate the daisies in the field.",
      steps: [
        "Density = 8 per 0.25 m² = 32 per m².",
        "Total estimate = 32 × 500 = 16 000 daisies.",
      ],
      answer: "About 16 000 daisies.",
    },
    commonMistakes: [
      "Confusing population and community — population is one species, community is all species",
      "Placing quadrats only in convenient spots — this biases the estimate",
      "Forgetting to convert quadrat density to total area",
      "Thinking population size only increases — it can decrease",
    ],
    realLifeLink:
      "Wildlife rangers use quadrats to count antelopes and game; farmers monitor pest populations to decide when to spray.",
  },
  principles: [
    {
      kind: "definition",
      title: "Population",
      statement:
        "A group of organisms of the same species occupying a particular area at a particular time.",
    },
    {
      kind: "law",
      title: "Population estimate",
      statement:
        "Estimated population = average count per quadrat ÷ quadrat area × total habitat area.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-pop-01",
      "foundation",
      "A population is:",
      mcq(
        [
          "All organisms in an area",
          "A group of organisms of the same species in an area at a given time",
          "All species living together",
          "The total number of ecosystems",
        ],
        1,
      ),
      "A group of organisms of the same species in an area at a given time",
      [
        "Population = one species, one area, one time.",
        "Community includes all species.",
      ],
    ),
    q1(
      "kcbio-b-pop-02",
      "foundation",
      "A community consists of:",
      mcq(
        [
          "One species only",
          "All populations of different species living in an area",
          "Only producers",
          "Non-living factors only",
        ],
        1,
      ),
      "All populations of different species living in an area",
      [
        "Community includes all species' populations.",
        "It lives within an ecosystem.",
      ],
    ),
    q1(
      "kcbio-b-pop-03",
      "foundation",
      "A quadrat is used to:",
      mcq(
        [
          "Measure temperature",
          "Estimate population size or species distribution",
          "Weigh organisms",
          "Count only animals",
        ],
        1,
      ),
      "Estimate population size or species distribution",
      ["Quadrats are square sampling frames.", "Random placement avoids bias."],
    ),
    q1(
      "kcbio-b-pop-04",
      "foundation",
      "Which factor does NOT directly affect population size?",
      mcq(
        [
          "Food availability",
          "Predation",
          "Soil pH of a distant country",
          "Disease",
        ],
        2,
      ),
      "Soil pH of a distant country",
      [
        "Only local factors affect a population.",
        "Food, predation and disease are direct factors.",
      ],
    ),
    q1(
      "kcbio-b-pop-05",
      "foundation",
      "The maximum population size an environment can sustain is called:",
      mcq(["Carrying capacity", "Population density", "Biomass", "Niche"], 0),
      "Carrying capacity",
      [
        "Carrying capacity is the limit set by resources.",
        "Beyond it the population cannot grow.",
      ],
    ),
    q1(
      "kcbio-b-pop-06",
      "standard",
      "Name three factors that can cause a population to decrease.",
      text([
        "disease, predation, drought, lack of food, increased competition, emigration",
        "predators, disease, famine, harsh weather",
        "disease, predation, lack of food or water",
      ]),
      "Any three of: disease outbreak, increased predation, drought or flooding, shortage of food, increased competition, or emigration.",
      ["Name any three correctly.", "Focus on limiting factors."],
    ),
    q1(
      "kcbio-b-pop-07",
      "standard",
      "Why are quadrats placed randomly when sampling a habitat?",
      mcq(
        [
          "To make the work easier",
          "To avoid bias and get a representative sample",
          "To count only rare species",
          "Because quadrats are small",
        ],
        1,
      ),
      "To avoid bias and get a representative sample",
      [
        "Random placement gives every part an equal chance.",
        "Biased placement skews results.",
      ],
    ),
    q1(
      "kcbio-b-pop-08",
      "standard",
      "A quadrat of 1 m² contains an average of 20 grass plants. What is the population density?",
      num(20, "plants per m²"),
      "20 plants/m²",
      [
        "Density = count ÷ area = 20 ÷ 1 = 20 per m².",
        "Divide count by quadrat area.",
      ],
    ),
    q1(
      "kcbio-b-pop-09",
      "standard",
      "Explain how a student can estimate the total number of daisies in a 100 m² field using quadrats.",
      text([
        "place several quadrats randomly, count daisies in each, find the average per quadrat, then multiply by the number of quadrats that fit in the field",
        "count daisies in random quadrats, average the count, scale up to the whole field",
        "random quadrat counts give density; multiply density by field area",
      ]),
      "Place several quadrats randomly in the field, count daisies in each, calculate the average number per quadrat (or density per m²), then scale up to estimate the total for the whole 100 m² field.",
      ["Mention random placement.", "Mention scaling up by area."],
    ),
    q1(
      "kcbio-b-pop-10",
      "standard",
      "Why might a deer population increase rapidly after all its predators are removed?",
      mcq(
        [
          "Because food automatically increases",
          "Because one limiting factor (predation) is removed",
          "Because deer reproduce faster without predators",
          "Because the carrying capacity increases",
        ],
        1,
      ),
      "Because one limiting factor (predation) is removed",
      [
        "Removing a limiting factor allows population growth.",
        "Other factors may still limit it eventually.",
      ],
    ),
    q1(
      "kcbio-b-pop-11",
      "advanced",
      "Explain the concept of carrying capacity using an example.",
      text([
        "carrying capacity is the maximum population an environment can support; e.g. a lake supports limited fish due to food and oxygen",
        "it is the population limit set by available resources like food and space",
        "carrying capacity is reached when resources limit further population growth",
      ]),
      "Carrying capacity is the maximum population size an environment can sustain given its resources; for example a lake can support only a limited number of fish because food and oxygen run out beyond that number.",
      ["Define carrying capacity.", "Give an example or explain the limit."],
    ),
    q1(
      "kcbio-b-pop-12",
      "advanced",
      "A student counts plants only along a footpath where they are convenient. Explain why this estimate may be wrong.",
      text([
        "sampling only convenient spots introduces bias because plant distribution may be uneven across the habitat",
        "biased placement gives an unrepresentative estimate",
        "convenience sampling is not random so the count may not reflect the whole area",
      ]),
      "Sampling only along the footpath is biased — plants may be more or less abundant there than elsewhere, so the estimate does not represent the whole habitat. Random sampling avoids this bias.",
      ["Identify the bias.", "Explain why it's unrepresentative."],
    ),
    bq({
      key: "kcbio-b-pop-13",
      difficulty: "standard",
      prompt:
        "Describe how to use quadrats to estimate the population of a grass species in a field.",
      answer: text([
        "place quadrats randomly, count grass plants in each, average the counts, and scale up to the field area",
        "random quadrats, count plants, average per quadrat, multiply by number of quadrats in field",
        "count plants in several randomly placed quadrats and extrapolate to the whole field",
      ]),
      finalAnswer:
        "Place several quadrats at random positions in the field, count the grass plants inside each, calculate the average count per quadrat, then scale this up by the number of quadrats covering the whole field to estimate the total population.",
      steps: [
        ["Place quadrats randomly.", "Random placement avoids bias.", "M1"],
        [
          "Count and average.",
          "Count plants in each quadrat and find the mean.",
          "M1",
        ],
        [
          "Scale up to whole field.",
          "Multiply average by number of quadrats covering the area.",
          "A1",
        ],
      ],
    }),
  ],
});

const heredityBasics = makeConcept({
  slug: "basic-heredity-and-inheritance",
  title: "Basic heredity and inheritance",
  summary:
    "Describe genes, chromosomes and DNA, distinguish dominant and recessive alleles and predict simple monohybrid inheritance outcomes.",
  lesson: {
    objectives: [
      "Define gene, chromosome, allele and genotype/phenotype",
      "Distinguish dominant and recessive alleles",
      "Predict offspring ratios in a simple monohybrid cross",
    ],
    explanation: [
      "Heredity is the passing of characteristics from parents to offspring. The instructions for inherited characteristics are carried by genes — segments of DNA found on chromosomes in the nucleus. Chromosomes come in pairs; humans have 46 (23 pairs). Each gene may have different forms called alleles — for example the allele for tongue rolling or attached earlobes.",
      "An allele that expresses its effect even when paired with a different allele is dominant (written with a capital letter, e.g. T); an allele that only expresses when both alleles are the same is recessive (written with a small letter, e.g. t). The genotype is the genetic makeup (e.g. TT, Tt, tt); the phenotype is the physical appearance or characteristic shown (e.g. can roll tongue).",
      "In a monohybrid cross between two heterozygotes (Tt × Tt), the expected offspring ratio is 1 TT : 2 Tt : 1 tt genotypes, giving a 3:1 phenotypic ratio (3 showing the dominant trait : 1 showing the recessive trait). Sex is determined by sex chromosomes: females have XX and males have XY.",
    ],
    keyFacts: [
      {
        title: "Gene",
        statement:
          "A segment of DNA on a chromosome that codes for a characteristic.",
      },
      {
        title: "Chromosome",
        statement:
          "Thread-like structure in the nucleus carrying genes; humans have 46.",
      },
      {
        title: "Allele",
        statement: "A different form of a gene, e.g. T or t.",
      },
      {
        title: "Dominant allele",
        statement:
          "Expresses even with another allele present; written with capital letter.",
      },
      {
        title: "Recessive allele",
        statement:
          "Expresses only when both alleles are the same; written with small letter.",
      },
      {
        title: "Monohybrid ratio",
        statement: "Tt × Tt gives 3 dominant : 1 recessive phenotype.",
      },
    ],
    workedExample: {
      problem:
        "A couple both carry the allele for attached earlobes as a recessive trait (ee). What earlobe type will their children have?",
      steps: [
        "Both parents are ee (homozygous recessive).",
        "All offspring receive e from each parent → all are ee → all have attached earlobes.",
      ],
      answer: "All children will have attached earlobes.",
    },
    commonMistakes: [
      "Confusing genotype and phenotype — genotype is genes, phenotype is appearance",
      "Thinking recessive traits never appear — they appear in homozygous recessive individuals",
      "Mixing up dominant/recessive notation — dominant capital, recessive small",
      "Forgetting each parent contributes one allele",
    ],
    realLifeLink:
      "Genetic counselling uses Punnett squares to predict the risk of inherited disorders like sickle-cell anaemia; blood group inheritance follows similar allele rules.",
  },
  principles: [
    {
      kind: "definition",
      title: "Gene",
      statement:
        "A segment of DNA on a chromosome that controls a particular inherited characteristic.",
    },
    {
      kind: "law",
      title: "Mendelian ratio",
      statement:
        "A monohybrid cross between two heterozygotes produces a 3:1 phenotypic ratio of dominant to recessive traits.",
    },
  ],
  questions: [
    q1(
      "kcbio-b-hered-01",
      "foundation",
      "The hereditary material found on chromosomes is:",
      mcq(["Protein", "DNA", "RNA only", "Enzyme"], 1),
      "DNA",
      ["Genes are segments of DNA.", "DNA carries the genetic instructions."],
    ),
    q1(
      "kcbio-b-hered-02",
      "foundation",
      "A gene is:",
      mcq(
        [
          "A whole chromosome",
          "A segment of DNA that codes for a characteristic",
          "A type of cell",
          "A protein",
        ],
        1,
      ),
      "A segment of DNA that codes for a characteristic",
      ["Genes are the units of heredity.", "They sit on chromosomes."],
    ),
    q1(
      "kcbio-b-hered-03",
      "foundation",
      "An allele is:",
      mcq(
        [
          "A whole chromosome",
          "A different form of a gene",
          "A type of gamete",
          "A cell division",
        ],
        1,
      ),
      "A different form of a gene",
      ["Alleles are variants of the same gene.", "e.g. T and t for a trait."],
    ),
    q1(
      "kcbio-b-hered-04",
      "foundation",
      "A dominant allele is written using:",
      mcq(
        ["A small letter", "A capital letter", "A number", "A Greek letter"],
        1,
      ),
      "A capital letter",
      [
        "Convention: dominant = capital (T), recessive = small (t).",
        "It expresses even with another allele.",
      ],
    ),
    q1(
      "kcbio-b-hered-05",
      "foundation",
      "The genotype is:",
      mcq(
        [
          "The physical appearance",
          "The genetic makeup of an organism",
          "The environment",
          "The number of chromosomes",
        ],
        1,
      ),
      "The genetic makeup of an organism",
      ["Genotype = alleles (e.g. Tt).", "Phenotype = appearance."],
    ),
    q1(
      "kcbio-b-hered-06",
      "standard",
      "How many chromosomes do human body cells normally have?",
      num(46),
      "46",
      ["Humans have 46 chromosomes in 23 pairs.", "Gametes have 23."],
    ),
    q1(
      "kcbio-b-hered-07",
      "standard",
      "Distinguish between a dominant and a recessive allele.",
      text([
        "a dominant allele expresses its effect even when paired with another allele; a recessive allele only expresses when both alleles are the same",
        "dominant shows even in heterozygotes; recessive needs two copies",
        "dominant allele masks the other; recessive only shows when homozygous",
      ]),
      "A dominant allele expresses its trait even when paired with a different allele (heterozygote shows it), while a recessive allele only expresses when both alleles are recessive (homozygous recessive).",
      ["Define each.", "Mention heterozygous vs homozygous expression."],
    ),
    q1(
      "kcbio-b-hered-08",
      "standard",
      "In humans, which sex chromosomes determine female and male?",
      mcq(
        ["Female XX, male XY", "Female XY, male XX", "Both XX", "Both XY"],
        0,
      ),
      "Female XX, male XY",
      ["Females have two X chromosomes.", "Males have one X and one Y."],
    ),
    q1(
      "kcbio-b-hered-09",
      "standard",
      "A monohybrid cross between two heterozygotes (Tt × Tt) is expected to produce offspring in what phenotypic ratio?",
      mcq(["1:1", "3:1", "1:2:1", "All dominant"], 1),
      "3:1",
      [
        "Genotypes: 1 TT : 2 Tt : 1 tt.",
        "Phenotypes: 3 dominant : 1 recessive.",
      ],
    ),
    q1(
      "kcbio-b-hered-10",
      "standard",
      "If both parents are homozygous recessive (tt × tt) for a trait, what can be said of the offspring?",
      mcq(
        [
          "All will show the dominant trait",
          "All will show the recessive trait",
          "Half dominant, half recessive",
          "Mixed phenotypes",
        ],
        1,
      ),
      "All will show the recessive trait",
      [
        "Each parent can only give t.",
        "All offspring are tt — recessive phenotype.",
      ],
    ),
    q1(
      "kcbio-b-hered-11",
      "advanced",
      "Explain why two parents with free earlobes can have a child with attached earlobes.",
      text([
        "both parents are heterozygous carriers of the recessive allele; the child can inherit two recessive alleles",
        "if both parents carry the recessive allele, a child may get two copies and show the trait",
        "free earlobes are dominant; both parents may be carriers passing on recessive alleles",
      ]),
      "Free earlobes is dominant, so both parents can be heterozygous carriers (Ff) who show free earlobes; if the child inherits the recessive allele f from both, it will have attached earlobes (ff).",
      [
        "Identify dominant/recessive.",
        "Explain carrier parents and recessive inheritance.",
      ],
    ),
    q1(
      "kcbio-b-hered-12",
      "advanced",
      "A couple has a son. What determines the child's sex and what is the probability of a daughter in the next pregnancy?",
      mcq(
        [
          "The mother determines sex; 100% daughter",
          "The father's sperm determines sex; 50% chance of a daughter",
          "The mother determines sex; 50% chance",
          "Sex is random; 25% chance",
        ],
        1,
      ),
      "The father's sperm determines sex; 50% chance of a daughter",
      [
        "Sperm carries either X or Y.",
        "Mother always contributes X. 50% X sperm → daughter.",
      ],
    ),
    bq({
      key: "kcbio-b-hered-13",
      difficulty: "advanced",
      prompt:
        "Using a Punnett square, show the expected offspring of a cross between two heterozygotes Tt × Tt for a dominant trait T.",
      answer: text([
        "genotypes 1 TT, 2 Tt, 1 tt; phenotypes 3 dominant : 1 recessive",
        "TT, Tt, Tt, tt — giving 3:1 phenotype ratio",
        "offspring genotypes TT, Tt, tt in ratio 1:2:1 and phenotype 3:1",
      ]),
      finalAnswer:
        "A Tt × Tt cross produces genotypes TT, Tt, Tt, tt (1:2:1 ratio) and phenotypes 3 showing the dominant trait to 1 showing the recessive trait.",
      steps: [
        [
          "Set up the cross.",
          "Each parent gives T or t; four combinations possible.",
          "M1",
        ],
        ["List genotypes.", "TT, Tt, Tt, tt — ratio 1:2:1.", "M1"],
        [
          "Determine phenotypes.",
          "TT and Tt show dominant; tt shows recessive — ratio 3:1.",
          "A1",
        ],
      ],
      notes: ["Accept a described Punnett square or the ratio alone."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand exports                                                       */
/* ------------------------------------------------------------------ */

export const kcseBioF1ExpandB: StrandSeed[] = [
  {
    slug: "transport-in-animals",
    title: "Transport in Animals",
    subStrands: [
      {
        slug: "blood-and-circulation",
        title: "Blood and circulation",
        description:
          "Components of blood, the structure of the heart and the double circulatory system.",
        concepts: [bloodComponents, heartAndCirculation],
      },
    ],
  },
  {
    slug: "coordination-and-response",
    title: "Coordination and Response",
    subStrands: [
      {
        slug: "nervous-system",
        title: "The nervous system",
        description:
          "Receptors, neurons, the reflex arc and voluntary versus involuntary responses.",
        concepts: [nervousCoordination],
      },
      {
        slug: "hormonal-and-plant-coordination",
        title: "Hormonal and plant coordination",
        description:
          "Human hormones, tropisms and how auxins control directional growth in plants.",
        concepts: [hormonalCoordination],
      },
    ],
  },
  {
    slug: "excretion-support-and-disease",
    title: "Excretion, Support and Disease",
    subStrands: [
      {
        slug: "excretion",
        title: "Excretion",
        description:
          "Metabolic wastes, the kidney and nephron, urine formation and dialysis.",
        concepts: [excretion],
      },
      {
        slug: "support-and-movement",
        title: "Support and movement",
        description:
          "The skeleton, types of joints and antagonistic muscle action.",
        concepts: [supportAndMovement],
      },
      {
        slug: "diseases-and-immunity",
        title: "Diseases and immunity",
        description:
          "Pathogens, disease transmission and prevention, antibodies and vaccination.",
        concepts: [diseasesAndPathogens, immunity],
      },
    ],
  },
  {
    slug: "ecology-and-inheritance",
    title: "Ecology and Inheritance",
    subStrands: [
      {
        slug: "populations",
        title: "Populations",
        description:
          "Population and community, factors affecting population size and quadrat sampling.",
        concepts: [populationEcology],
      },
      {
        slug: "basic-heredity",
        title: "Basic heredity",
        description:
          "Genes, chromosomes, alleles and simple monohybrid inheritance.",
        concepts: [heredityBasics],
      },
    ],
  },
];
