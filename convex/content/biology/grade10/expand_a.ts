import type { StrandSeed } from "../../types.ts";
import {
  bq,
  foodWeb,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* Strand: Coordination, Reproduction, Genetics and Ecology            */
/* KICD Grade 10 Biology topics not covered by the existing strands:   */
/* coordination and response, reproduction, genetics and heredity,     */
/* and ecology and evolution.                                          */
/* ------------------------------------------------------------------ */

/* ================================================================== */
/* Sub-strand 1: Coordination and Response                              */
/* ================================================================== */

const neuronTable = table(
  ["Neuron part", "Structure", "Function"],
  [
    [
      "Dendron",
      "Short, branching processes on the cell body",
      "Receives impulses from other neurons",
    ],
    [
      "Cell body (cyton)",
      "Contains the nucleus",
      "Controls the activities of the neuron",
    ],
    [
      "Axon",
      "Long fibre carrying impulses away",
      "Conducts the impulse to the next neuron",
    ],
    [
      "Myelin sheath",
      "Fatty covering around the axon",
      "Insulates the axon and speeds up conduction",
    ],
  ],
  "Parts of a typical neuron",
);

const reflexArc = flow(
  "The reflex arc",
  [
    [
      "Stimulus",
      "A change in the environment, e.g. touching a hot object.",
      "zap",
    ],
    [
      "Receptor",
      "Detects the stimulus, e.g. a heat receptor in the skin.",
      "eye",
    ],
    [
      "Sensory neuron",
      "Carries the impulse to the spinal cord.",
      "zap",
    ],
    [
      "Relay neuron",
      "Inside the spinal cord, connects sensory to motor neuron.",
      "cog",
    ],
    [
      "Motor neuron",
      "Carries the impulse from the spinal cord to the effector.",
      "zap",
    ],
    [
      "Effector",
      "Muscle or gland that responds, e.g. pulling the hand away.",
      "hand",
    ],
    [
      "Response",
      "The hand is pulled away from the hot object.",
      "check",
    ],
  ],
  { caption: "A reflex arc passes through the spinal cord, not the brain" },
);

const nervousCoordination = makeConcept({
  slug: "nervous-coordination-and-reflexes",
  title: "Nervous coordination and reflexes",
  summary:
    "Describe the structure of a neuron, the organisation of the nervous system and how the reflex arc produces a rapid response.",
  lesson: {
    objectives: [
      "Describe the structure of a typical neuron",
      "Distinguish the central and peripheral nervous systems",
      "Explain how a nerve impulse travels along a neuron and across a synapse",
      "Describe the reflex arc and give examples of reflex actions",
    ],
    explanation: [
      "Coordination is the way an organism detects changes in its environment and responds to them. Animals have a nervous system that detects stimuli through sense organs and sends messages as electrical impulses along nerve cells called neurons (nerve cells). A typical neuron has a cell body containing the nucleus, short branching dendrons that receive impulses, and a long axon that carries the impulse away. Many axons are covered by a fatty myelin sheath which insulates them and speeds up the impulse.",
      "The nervous system is divided into the central nervous system (CNS), made up of the brain and spinal cord, and the peripheral nervous system (PNS), made up of cranial nerves from the brain and spinal nerves from the spinal cord. The brain has three main parts: the cerebrum for thinking, memory and voluntary actions; the cerebellum for balance and posture; and the medulla oblongata which controls involuntary actions such as breathing, heartbeat and swallowing.",
      "A nerve impulse travels along a neuron as an electrical signal. Where two neurons meet, or where a neuron meets a muscle or gland, there is a small gap called a synapse. The impulse cannot cross the gap electrically, so the first neuron releases chemicals called neurotransmitters which diffuse across the synapse and trigger the impulse in the next neuron.",
      "A reflex action is a rapid, automatic response that does not need the brain. The pathway is called a reflex arc: stimulus, receptor, sensory neuron, relay (interneuron) in the spinal cord, motor neuron, effector, response. For example, touching a hot object makes the hand pull away before you even feel the pain. Other reflexes include blinking, coughing, the knee-jerk reflex and sneezing.",
    ],
    keyFacts: [
      {
        title: "Neuron",
        statement:
          "A nerve cell with a cell body, dendrons that receive impulses and an axon that carries them away.",
      },
      {
        title: "Central nervous system",
        statement:
          "The brain and spinal cord; it processes information and sends out responses.",
      },
      {
        title: "Synapse",
        statement:
          "The tiny gap between neurons across which neurotransmitters carry the impulse.",
      },
      {
        title: "Reflex arc",
        statement:
          "Receptor, sensory neuron, relay neuron, motor neuron, effector — a rapid automatic response.",
      },
    ],
    workedExample: {
      problem:
        "Kito touches a hot plate with his finger and immediately withdraws his hand. Name the parts of the reflex arc in the correct order.",
      diagram: reflexArc,
      steps: [
        "The stimulus is touching the hot plate, detected by heat receptors in the skin.",
        "A sensory neuron carries the impulse to the spinal cord.",
        "A relay neuron in the spinal cord passes the impulse to a motor neuron.",
        "The motor neuron carries the impulse to the muscles of the arm, which contract and pull the hand away.",
      ],
      answer:
        "Receptor, sensory neuron, relay neuron, motor neuron, effector (muscle), response.",
    },
    commonMistakes: [
      "Saying the reflex travels to the brain first — reflexes are coordinated in the spinal cord, which is why they are fast",
      "Confusing the dendron (receives the impulse) with the axon (carries it away)",
      "Naming the cerebellum as the part that controls breathing — that is the medulla oblongata in the hindbrain",
    ],
    realLifeLink:
      "When you step on a thorn or touch a hot jiko, your foot or hand moves away in a fraction of a second because the reflex arc in your spinal cord acts before the brain is even involved.",
    diagrams: [neuronTable, reflexArc],
  },
  principles: [
    {
      kind: "definition",
      title: "Neuron",
      statement:
        "The structural and functional unit of the nervous system, carrying impulses as electrical signals.",
    },
    {
      kind: "principle",
      title: "Reflexes are automatic",
      statement:
        "A reflex arc produces a fast response without conscious thought, protecting the body from harm.",
    },
    {
      kind: "definition",
      title: "Synapse",
      statement:
        "The junction between two neurons or between a neuron and an effector, bridged by neurotransmitters.",
    },
  ],
  questions: [
    q1(
      "bio10a-nerv-01",
      "foundation",
      "The nerve cell that carries impulses around the body is called a:",
      mcq(
        ["Leucocyte", "Neuron", "Erythrocyte", "Osteocyte"],
        1,
      ),
      "Neuron",
      ["Neurons are the specialised cells of the nervous system.", "Recall the definition of a neuron."],
    ),
    q1(
      "bio10a-nerv-02",
      "foundation",
      "Which part of a neuron receives impulses from other neurons?",
      mcq(
        ["Axon", "Myelin sheath", "Dendron", "Nucleus"],
        2,
      ),
      "Dendron",
      ["Dendrons are short branching fibres that receive impulses.", "They lead into the cell body."],
    ),
    q1(
      "bio10a-nerv-03",
      "foundation",
      "The central nervous system is made up of:",
      mcq(
        [
          "Brain only",
          "Spinal cord only",
          "Brain and spinal cord",
          "Cranial and spinal nerves",
        ],
        2,
      ),
      "Brain and spinal cord",
      ["The CNS is the brain and the spinal cord.", "Nerves belong to the peripheral nervous system."],
    ),
    q1(
      "bio10a-nerv-04",
      "foundation",
      "The peripheral nervous system consists of:",
      mcq(
        [
          "The brain and spinal cord",
          "Cranial nerves and spinal nerves",
          "Sensory and motor neurons only",
          "Receptors and effectors",
        ],
        1,
      ),
      "Cranial nerves and spinal nerves",
      ["The PNS connects the CNS to the rest of the body through nerves.", "Cranial nerves leave the brain; spinal nerves leave the spinal cord."],
    ),
    q1(
      "bio10a-nerv-05",
      "foundation",
      "The tiny gap between two neurons across which a nerve impulse passes is called a:",
      mcq(
        ["Synapse", "Axon", "Dendron", "Node of Ranvier"],
        0,
      ),
      "Synapse",
      ["The synapse is the junction between neurons.", "Neurotransmitters cross this gap."],
    ),
    q1(
      "bio10a-nerv-06",
      "foundation",
      "The part of the nervous system that detects a stimulus is called a:",
      mcq(
        ["Effector", "Receptor", "Relay neuron", "Synapse"],
        1,
      ),
      "Receptor",
      ["Receptors detect stimuli, e.g. heat receptors in the skin.", "Effectors carry out the response."],
    ),
    q1(
      "bio10a-nerv-07",
      "foundation",
      "A muscle or gland that carries out a response is called an:",
      mcq(
        ["Effector", "Receptor", "Neurotransmitter", "Interneuron"],
        0,
      ),
      "Effector",
      ["Effectors are muscles or glands that respond.", "A muscle contracting is an effector response."],
    ),
    q1(
      "bio10a-nerv-08",
      "foundation",
      "A reflex action can best be described as:",
      mcq(
        [
          "A slow, thought-out response",
          "A rapid, automatic response that does not need the brain",
          "A response controlled only by hormones",
          "A response that always involves voluntary muscles",
        ],
        1,
      ),
      "A rapid, automatic response that does not need the brain",
      ["Reflexes are automatic and fast.", "They are coordinated through the spinal cord."],
    ),
    q1(
      "bio10a-nerv-09",
      "foundation",
      "Which part of the brain controls balance, posture and coordinated movement?",
      mcq(
        ["Cerebrum", "Cerebellum", "Medulla oblongata", "Hypothalamus"],
        1,
      ),
      "Cerebellum",
      ["The cerebellum sits at the back of the brain.", "It coordinates balance and movement."],
    ),
    q1(
      "bio10a-nerv-10",
      "foundation",
      "Involuntary actions such as breathing and heartbeat are controlled by the:",
      mcq(
        ["Cerebrum", "Cerebellum", "Medulla oblongata", "Spinal nerves"],
        2,
      ),
      "Medulla oblongata",
      ["The medulla oblongata is in the hindbrain.", "It controls automatic functions like breathing."],
    ),
    bq({
      key: "bio10a-nerv-11",
      difficulty: "standard",
      prompt:
        "Aisha touches a hot cooking pot and withdraws her hand. List, in the correct order, the five parts of the reflex arc involved.",
      diagram: reflexArc,
      answer: text([
        "receptor, sensory neuron, relay neuron, motor neuron, effector",
        "receptor sensory neuron relay neuron motor neuron effector",
        "stimulus receptor sensory neuron relay neuron motor neuron effector response",
      ]),
      finalAnswer:
        "Receptor → sensory neuron → relay neuron → motor neuron → effector",
      steps: [
        ["The stimulus is detected by receptors in the skin.", "Identify the starting point of the reflex.", "B1"],
        ["Impulse passes: sensory neuron, relay neuron in the spinal cord, motor neuron.", "Sensory brings it in, motor takes it out.", "A1"],
        ["The effector (muscle) responds by contracting.", "The effector carries out the response.", "A1"],
      ],
      notes: ["Accept the response as the sixth stage if listed."],
    }),
    q1(
      "bio10a-nerv-12",
      "standard",
      "What is the function of the synapse?",
      mcq(
        [
          "It insulates the axon",
          "It transfers the impulse from one neuron to another using neurotransmitters",
          "It produces the myelin sheath",
          "It detects stimuli",
        ],
        1,
      ),
      "It transfers the impulse from one neuron to another using neurotransmitters",
      ["The synapse is a gap that chemicals cross.", "Neurotransmitters carry the signal across."],
    ),
    q1(
      "bio10a-nerv-13",
      "standard",
      "A sensory neuron differs from a motor neuron because a sensory neuron:",
      mcq(
        [
          "Carries impulses towards the central nervous system",
          "Carries impulses away from the central nervous system",
          "Only connects two other neurons",
          "Contains the nucleus of the brain",
        ],
        0,
      ),
      "Carries impulses towards the central nervous system",
      ["Sensory neurons carry impulses from receptors to the CNS.", "Motor neurons carry impulses from the CNS to effectors."],
    ),
    q1(
      "bio10a-nerv-14",
      "standard",
      "The myelin sheath around an axon:",
      mcq(
        [
          "Feeds the neuron",
          "Insulates the axon and speeds up conduction of the impulse",
          "Detects light",
          "Produces neurotransmitters",
        ],
        1,
      ),
      "Insulates the axon and speeds up conduction of the impulse",
      ["Myelin is a fatty covering.", "It lets the impulse jump quickly along the axon."],
    ),
    q1(
      "bio10a-nerv-15",
      "standard",
      "When the doctor taps just below the knee with a hammer, the lower leg kicks forward. This is an example of:",
      mcq(
        ["A voluntary action", "A reflex action", "A conditioned response only", "A hormone action"],
        1,
      ),
      "A reflex action",
      ["The knee-jerk is automatic and rapid.", "It does not need conscious thought."],
    ),
    q1(
      "bio10a-nerv-16",
      "standard",
      "Nervous coordination is faster than hormonal coordination mainly because nerve impulses are:",
      mcq(
        [
          "Slower but last longer",
          "Electrical signals that travel very quickly",
          "Carried only by blood",
          "Produced by glands",
        ],
        1,
      ),
      "Electrical signals that travel very quickly",
      ["Nerve impulses are electrical and rapid.", "Hormones travel in blood and act more slowly."],
    ),
    q1(
      "bio10a-nerv-17",
      "standard",
      "If the spinal cord is damaged in an accident, the most likely result is:",
      mcq(
        [
          "Loss of memory only",
          "Loss of sensation and movement below the injury",
          "Better balance",
          "No effect on reflexes",
        ],
        1,
      ),
      "Loss of sensation and movement below the injury",
      ["The spinal cord carries impulses to and from the brain.", "Damage below a level cuts off communication below it."],
    ),
    q1(
      "bio10a-nerv-18",
      "standard",
      "Thinking, memory and voluntary movements are controlled mainly by the:",
      mcq(
        ["Medulla oblongata", "Cerebellum", "Cerebrum", "Spinal cord"],
        2,
      ),
      "Cerebrum",
      ["The cerebrum is the largest part of the brain.", "It handles conscious thought and voluntary action."],
    ),
    bq({
      key: "bio10a-nerv-19",
      difficulty: "standard",
      prompt:
        "State two differences between the central nervous system and the peripheral nervous system.",
      answer: text([
        "CNS is brain and spinal cord; PNS is nerves",
        "CNS processes information; PNS carries impulses to and from effectors",
      ]),
      finalAnswer:
        "CNS = brain and spinal cord; PNS = cranial and spinal nerves.",
      steps: [
        ["CNS consists of the brain and spinal cord.", "This is the definition of the central nervous system.", "A1"],
        ["PNS consists of cranial and spinal nerves.", "These connect the CNS to receptors and effectors.", "A1"],
      ],
      notes: ["Any two valid differences accepted, e.g. processing vs carrying."],
    }),
    q1(
      "bio10a-nerv-20",
      "advanced",
      "The diagram shows a reflex arc. Which labelled part, marked ?, is the relay neuron?",
      mcq(
        ["Relay neuron", "Receptor", "Sensory neuron", "Effector"],
        0,
      ),
      "Relay neuron",
      ["The relay neuron sits in the spinal cord between sensory and motor neurons.", "Its function is to pass the impulse across."],
      flow(
        "Reflex arc",
        [
          ["Stimulus", "Hot object touched", "flame"],
          ["Receptor", "Heat receptor in skin", "eye"],
          ["Sensory neuron", "To spinal cord", "zap"],
          ["?", "Connects sensory to motor neuron", "cog"],
          ["Motor neuron", "To muscle", "zap"],
          ["Effector", "Muscle contracts", "hand"],
        ],
        { caption: "Identify the missing stage" },
      ),
    ),
    bq({
      key: "bio10a-nerv-21",
      difficulty: "advanced",
      prompt:
        "A nerve impulse travels along an axon at 120 metres per second. How long does it take to travel 0.9 metres?",
      answer: num(0.0075, "s", 0.001),
      finalAnswer: "0.0075 s",
      steps: [
        ["$t = \\frac{d}{v} = \\frac{0.9}{120}$", "Use time = distance ÷ speed.", "M1"],
        ["$t = 0.0075$ s", "Evaluate.", "A1"],
      ],
    }),
    q1(
      "bio10a-nerv-22",
      "advanced",
      "When you touch a hot jiko, which neuron carries the impulse from the skin receptors towards the spinal cord?",
      mcq(
        ["Motor neuron", "Sensory neuron", "Relay neuron only", "None — it goes to the brain first"],
        1,
      ),
      "Sensory neuron",
      ["Sensory neurons carry impulses from receptors to the CNS.", "The spinal cord is part of the CNS."],
    ),
    bq({
      key: "bio10a-nerv-23",
      difficulty: "advanced",
      prompt:
        "Compare nervous coordination and hormonal coordination, giving two differences.",
      answer: text([
        "nervous is fast electrical; hormonal is slow chemical through blood",
        "nervous short lasting; hormonal longer lasting",
      ]),
      finalAnswer:
        "Nervous: fast electrical impulses along neurons; hormonal: slower chemical messengers carried in blood.",
      steps: [
        ["Nervous impulses are electrical and travel along neurons very quickly.", "Nerve transmission is rapid.", "A1"],
        ["Hormones are chemicals carried in the blood and act more slowly but for longer.", "Endocrine glands secrete hormones into the bloodstream.", "A1"],
      ],
      notes: ["Also accept: nervous targets specific cells via synapses; hormones reach all cells via blood."],
    }),
    q1(
      "bio10a-nerv-24",
      "advanced",
      "Why does a reflex action usually happen faster than a voluntary action?",
      mcq(
        [
          "It uses bigger muscles",
          "The impulse is coordinated in the spinal cord without waiting for the brain",
          "It needs no receptors",
          "It is controlled by hormones",
        ],
        1,
      ),
      "The impulse is coordinated in the spinal cord without waiting for the brain",
      ["The reflex arc involves only the spinal cord.", "The brain may be informed afterwards, but is not needed for the response."],
    ),
  ],
});

/* ================================================================== */
/* Sub-strand 1, concept 2: Hormonal coordination, homeostasis,         */
/* excretion and responses in plants                                    */
/* ================================================================== */

const endocrineTable = table(
  ["Gland", "Hormone", "Main function"],
  [
    ["Pancreas", "Insulin and glucagon", "Control blood glucose level"],
    ["Adrenal gland", "Adrenaline", "Prepares body for emergency (fight or flight)"],
    ["Thyroid gland", "Thyroxine", "Controls metabolic rate"],
    ["Pituitary gland", "Growth hormone", "Controls growth of the body"],
    ["Ovary", "Oestrogen and progesterone", "Control the menstrual cycle"],
  ],
  "Some endocrine glands and their hormones",
);

const hormoneHomeostasis = makeConcept({
  slug: "hormonal-coordination-and-homeostasis",
  title: "Hormonal coordination, homeostasis and excretion",
  summary:
    "Explain how hormones coordinate responses, how the body maintains a constant internal environment and how the kidney produces urine.",
  lesson: {
    objectives: [
      "Define hormones and endocrine glands",
      "Describe the functions of insulin, adrenaline, thyroxine and growth hormone",
      "Explain homeostasis, negative feedback and thermoregulation",
      "Describe how the kidney forms urine",
    ],
    explanation: [
      "Hormones are chemical messengers produced by endocrine glands and released directly into the blood. Because blood reaches all parts of the body, hormones can act on many cells, but they only affect cells that have the right receptors. The pancreas releases insulin when blood glucose rises after a meal, and glucagon when it falls. Insulin lowers blood glucose by helping cells absorb glucose and the liver convert glucose to glycogen; glucagon raises it by stimulating the liver to release glucose. A lack of insulin causes diabetes mellitus.",
      "The adrenal glands release adrenaline in emergencies, raising heart rate, breathing rate and blood pressure so the body can respond quickly. The thyroid gland releases thyroxine which controls the metabolic rate, and the pituitary gland releases growth hormone. Hormonal responses are slower than nervous ones but can last longer because hormones remain in the blood for some time.",
      "Homeostasis is the maintenance of a constant internal environment, for example body temperature around 37 °C, blood glucose level, water balance and pH. The body uses negative feedback: when a level rises or falls beyond its set point, mechanisms bring it back. In hot weather sweat glands release sweat and blood vessels in the skin dilate to lose heat; in cold weather vessels constrict and muscles shiver. The kidneys remove excess water, salts and urea to form urine, keeping water balance and blood composition constant.",
      "The functional unit of the kidney is the nephron. Blood is filtered at the glomerulus to form a filtrate containing water, glucose, salts and urea. Useful substances such as all the glucose and some water and salts are reabsorbed back into the blood in the tubules. The remaining fluid, urine, passes to the ureter and bladder.",
    ],
    keyFacts: [
      {
        title: "Hormone",
        statement:
          "A chemical messenger made by an endocrine gland and carried in the blood to target cells.",
      },
      {
        title: "Insulin and glucagon",
        statement:
          "Insulin lowers blood glucose; glucagon raises it. Both are made in the pancreas.",
      },
      {
        title: "Homeostasis",
        statement:
          "Keeping the internal environment constant, e.g. temperature near 37 °C and steady blood glucose.",
      },
      {
        title: "Nephron",
        statement:
          "The filtering unit of the kidney; it forms urine by filtration and reabsorption.",
      },
    ],
    workedExample: {
      problem:
        "After eating a meal, blood glucose rises. Explain how the body brings it back to normal.",
      diagram: endocrineTable,
      steps: [
        "The pancreas detects the rise in blood glucose.",
        "It releases insulin into the blood.",
        "Insulin helps body cells absorb glucose and the liver convert glucose to glycogen, so blood glucose falls back to normal.",
      ],
      answer:
        "The pancreas releases insulin, which lowers blood glucose by increasing glucose uptake by cells and storage as glycogen in the liver.",
    },
    commonMistakes: [
      "Saying hormones travel through nerves — they travel in the blood",
      "Thinking insulin raises blood sugar — it lowers it; glucagon raises it",
      "Saying all the water in the filtrate becomes urine — most useful water and glucose are reabsorbed in the tubules",
    ],
    realLifeLink:
      "A diabetic patient in Nairobi who cannot make enough insulin must inject insulin after meals so their blood glucose stays at a safe level, just as a healthy pancreas would do.",
    diagrams: [endocrineTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Hormone",
      statement:
        "A chemical messenger secreted by an endocrine gland into the blood.",
    },
    {
      kind: "principle",
      title: "Negative feedback",
      statement:
        "When an internal level changes, the body releases responses that reverse the change and restore the set point.",
    },
    {
      kind: "principle",
      title: "Homeostasis",
      statement:
        "The body maintains constant internal conditions such as temperature, blood glucose and water balance.",
    },
  ],
  questions: [
    q1(
      "bio10a-horm-01",
      "foundation",
      "Hormones are best described as:",
      mcq(
        [
          "Electrical signals along nerves",
          "Chemical messengers carried in the blood",
          "Proteins that digest food",
          "Cells that fight infection",
        ],
        1,
      ),
      "Chemical messengers carried in the blood",
      ["Endocrine glands release hormones into the bloodstream.", "They act on target cells with the right receptors."],
    ),
    q1(
      "bio10a-horm-02",
      "foundation",
      "An endocrine gland differs from an exocrine gland because an endocrine gland:",
      mcq(
        [
          "Has no ducts and releases hormones into the blood",
          "Releases substances through ducts",
          "Only exists in plants",
          "Produces digestive enzymes",
        ],
        0,
      ),
      "Has no ducts and releases hormones into the blood",
      ["Endocrine glands are ductless.", "Exocrine glands, like sweat glands, use ducts."],
    ),
    q1(
      "bio10a-horm-03",
      "foundation",
      "Insulin, which controls blood glucose, is produced by the:",
      mcq(
        ["Thyroid gland", "Adrenal gland", "Pancreas", "Pituitary gland"],
        2,
      ),
      "Pancreas",
      ["The pancreas contains the islets of Langerhans.", "These release insulin and glucagon."],
    ),
    q1(
      "bio10a-horm-04",
      "foundation",
      "The main function of insulin is to:",
      mcq(
        [
          "Raise blood glucose",
          "Lower blood glucose",
          "Increase heart rate",
          "Stimulate growth",
        ],
        1,
      ),
      "Lower blood glucose",
      ["Insulin helps cells absorb glucose.", "The liver stores glucose as glycogen."],
    ),
    q1(
      "bio10a-horm-05",
      "foundation",
      "Adrenaline is released by the adrenal glands during emergencies. It:",
      mcq(
        [
          "Lowers heart rate",
          "Raises heart rate and prepares the body for action",
          "Controls blood sugar only",
          "Causes sleep",
        ],
        1,
      ),
      "Raises heart rate and prepares the body for action",
      ["Adrenaline is the fight-or-flight hormone.", "It increases breathing and blood pressure too."],
    ),
    q1(
      "bio10a-horm-06",
      "foundation",
      "Thyroxine, produced by the thyroid gland, controls the body's:",
      mcq(
        ["Blood pressure", "Metabolic rate", "Growth only", "Body temperature only"],
        1,
      ),
      "Metabolic rate",
      ["Thyroxine sets how fast chemical reactions run.", "Too little causes slow metabolism."],
    ),
    q1(
      "bio10a-horm-07",
      "foundation",
      "Homeostasis means:",
      mcq(
        [
          "Growing to full size",
          "Maintaining a constant internal environment",
          "Reproducing offspring",
          "Moving from place to place",
        ],
        1,
      ),
      "Maintaining a constant internal environment",
      ["Homeostasis keeps temperature, glucose and water balance steady.", "The body works to keep set points."],
    ),
    q1(
      "bio10a-horm-08",
      "foundation",
      "The organ that removes excess water, salts and urea from the blood to form urine is the:",
      mcq(
        ["Liver", "Lung", "Kidney", "Bladder"],
        2,
      ),
      "Kidney",
      ["Kidneys filter blood and produce urine.", "The bladder only stores urine."],
    ),
    q1(
      "bio10a-horm-09",
      "foundation",
      "The functional unit of the kidney that filters blood is the:",
      mcq(
        ["Neuron", "Alveolus", "Nephron", "Villus"],
        2,
      ),
      "Nephron",
      ["Each kidney contains about a million nephrons.", "Filtration happens at the glomerulus in each nephron."],
    ),
    q1(
      "bio10a-horm-10",
      "foundation",
      "On a hot day, the skin helps to cool the body by:",
      mcq(
        [
          "Reducing sweating",
          "Sweating and dilating blood vessels near the surface",
          "Shivering",
          "Constricting blood vessels",
        ],
        1,
      ),
      "Sweating and dilating blood vessels near the surface",
      ["Sweat evaporates and carries heat away.", "Dilated vessels bring more warm blood to the surface."],
    ),
    q1(
      "bio10a-horm-11",
      "standard",
      "Diabetes mellitus is caused by:",
      mcq(
        [
          "Too much insulin",
          "A lack of insulin or failure of cells to respond to insulin",
          "Too much thyroxine",
          "Kidney failure only",
        ],
        1,
      ),
      "A lack of insulin or failure of cells to respond to insulin",
      ["Without insulin, blood glucose stays high.", "Patients may need insulin injections."],
    ),
    q1(
      "bio10a-horm-12",
      "standard",
      "Negative feedback in homeostasis means that:",
      mcq(
        [
          "The body ignores changes",
          "A change triggers responses that reverse it and restore the set point",
          "Levels keep rising without control",
          "Only the brain controls temperature",
        ],
        1,
      ),
      "A change triggers responses that reverse it and restore the set point",
      ["Rising temperature causes sweating; falling causes shivering.", "The response opposes the change."],
    ),
    q1(
      "bio10a-horm-13",
      "standard",
      "On a cold day, the body keeps warm mainly by:",
      mcq(
        [
          "Dilating skin blood vessels and sweating",
          "Constricting skin blood vessels and shivering",
          "Releasing more insulin",
          "Increasing urine output",
        ],
        1,
      ),
      "Constricting skin blood vessels and shivering",
      ["Constricted vessels reduce heat loss.", "Shivering generates heat from muscle contraction."],
    ),
    q1(
      "bio10a-horm-14",
      "standard",
      "The hormone ADH (antidiuretic hormone) helps the body conserve water by:",
      mcq(
        [
          "Increasing urine volume",
          "Increasing reabsorption of water in the kidney tubules",
          "Lowering blood pressure only",
          "Stimulating sweat glands",
        ],
        1,
      ),
      "Increasing reabsorption of water in the kidney tubules",
      ["ADH makes tubules reabsorb more water.", "Less water is lost as urine when the body is short of water."],
    ),
    q1(
      "bio10a-horm-15",
      "standard",
      "In the nephron, the first step of urine formation is:",
      mcq(
        [
          "Reabsorption",
          "Ultrafiltration of blood at the glomerulus",
          "Storage in the bladder",
          "Excretion by the liver",
        ],
        1,
      ),
      "Ultrafiltration of blood at the glomerulus",
      ["Blood pressure forces small molecules out of the glomerulus.", "This filtrate then enters the tubule."],
    ),
    q1(
      "bio10a-horm-16",
      "standard",
      "Useful substances such as all the glucose and most of the water in the kidney filtrate are:",
      mcq(
        [
          "Passed out as urine",
          "Reabsorbed back into the blood in the tubules",
          "Stored in the bladder",
          "Destroyed by the liver",
        ],
        1,
      ),
      "Reabsorbed back into the blood in the tubules",
      ["Reabsorption returns useful molecules to the blood.", "Only waste and excess water remain as urine."],
    ),
    q1(
      "bio10a-horm-17",
      "standard",
      "A tropism is best described as:",
      mcq(
        [
          "A plant's movement towards a stimulus", //,",
          "A growth response of a plant part to a directional stimulus",
          "A type of reproduction",
          "A hormone in animals",
        ],
        1,
      ),
      "A growth response of a plant part to a directional stimulus",
      ["Tropisms are directional growth responses.", "They are slow and brought about by auxin."],
    ),
    q1(
      "bio10a-horm-18",
      "standard",
      "Phototropism in plant shoots is the growth response towards:",
      mcq(
        ["Water", "Light", "Gravity", "Touch"],
        1,
      ),
      "Light",
      ["Shoots grow towards light for photosynthesis.", "Roots show negative phototropism."],
    ),
    q1(
      "bio10a-horm-19",
      "standard",
      "The plant hormone that controls tropic responses such as phototropism and geotropism is:",
      mcq(
        ["Adrenaline", "Insulin", "Auxin", "Thyroxine"],
        2,
      ),
      "Auxin",
      ["Auxin redistributes to cause differential growth.", "It is produced at shoot tips."],
    ),
    q1(
      "bio10a-horm-20",
      "standard",
      "Geotropism (gravitropism) in roots is usually:",
      mcq(
        [
          "Growth away from gravity",
          "Growth towards gravity",
          "Growth towards light",
          "Random growth",
        ],
        1,
      ),
      "Growth towards gravity",
      ["Roots grow downwards towards gravity.", "Shoots grow away from gravity."],
    ),
    bq({
      key: "bio10a-horm-21",
      difficulty: "advanced",
      prompt:
        "Using the table of endocrine glands, name the gland and hormone responsible for each function: (a) controlling metabolic rate, (b) preparing the body for emergency.",
      diagram: endocrineTable,
      answer: text([
        "thyroid thyroxine; adrenal adrenaline",
        "thyroid gland thyroxine, adrenal gland adrenaline",
      ]),
      finalAnswer:
        "Thyroid gland — thyroxine; adrenal gland — adrenaline.",
      steps: [
        ["Metabolic rate is controlled by thyroxine from the thyroid gland.", "Match function to gland and hormone.", "A1"],
        ["Emergency response (fight or flight) is adrenaline from the adrenal gland.", "Match function to gland and hormone.", "A1"],
      ],
    }),
    bq({
      key: "bio10a-horm-22",
      difficulty: "advanced",
      prompt:
        "Describe the formation of urine in the kidney in three steps.",
      answer: text([
        "ultrafiltration at glomerulus, reabsorption in tubules, urine to ureter",
        "filtration, reabsorption, excretion",
      ]),
      finalAnswer:
        "Ultrafiltration at the glomerulus, selective reabsorption in the tubules, then urine passes to the ureter and bladder.",
      steps: [
        ["Blood is filtered at the glomerulus under pressure (ultrafiltration).", "Small molecules pass into the nephron.", "A1"],
        ["Useful substances are reabsorbed in the tubules back into the blood.", "Glucose, water and salts are reclaimed.", "A1"],
        ["The remaining fluid (urine) drains to the ureter and bladder.", "Waste and excess water are removed.", "A1"],
      ],
    }),
    q1(
      "bio10a-horm-23",
      "advanced",
      "A person is stranded without water on a hot day. Which of the following best describes how the kidney and hormones help the body conserve water?",
      mcq(
        [
          "It produces more urine and more sweat",
          "ADH increases water reabsorption in the tubules and less urine is produced",
          "The kidney stops filtering blood",
          "Insulin is released to store water",
        ],
        1,
      ),
      "ADH increases water reabsorption in the tubules and less urine is produced",
      ["Low water triggers ADH release.", "More water is reclaimed, so urine output falls."],
    ),
    bq({
      key: "bio10a-horm-24",
      difficulty: "advanced",
      prompt:
        "Amazia eats a large meal of ugali and beans. Explain, using negative feedback, how her body restores normal blood glucose.",
      answer: text([
        "pancreas releases insulin, cells absorb glucose, liver stores glycogen, glucose falls",
      ]),
      finalAnswer:
        "Blood glucose rises after the meal; the pancreas releases insulin; cells absorb glucose and the liver converts it to glycogen; blood glucose returns to normal.",
      steps: [
        ["Eating raises blood glucose above the set point.", "The change is detected by the pancreas.", "B1"],
        ["The pancreas releases insulin into the blood.", "Insulin is the hormone that lowers glucose.", "M1"],
        ["Cells absorb glucose and the liver stores it as glycogen, so glucose falls back to normal.", "This is the negative feedback response.", "A1"],
      ],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 2: Reproduction                                           */
/* ================================================================== */

const flowerTable = table(
  ["Flower part", "Structure", "Function"],
  [
    ["Sepals", "Green leaf-like parts at the base", "Protect the flower bud"],
    ["Petals", "Coloured parts", "Attract pollinating insects"],
    ["Stamen", "Anther on a filament", "Produces pollen (male gamete source)"],
    ["Pistil", "Stigma, style and ovary", "Receives pollen; ovules develop into seeds"],
  ],
  "Main parts of a flower",
);

const reproductionModes = makeConcept({
  slug: "asexual-and-sexual-reproduction",
  title: "Asexual and sexual reproduction",
  summary:
    "Compare asexual and sexual reproduction, describe vegetative propagation and explain pollination, fertilisation and seed formation in flowering plants.",
  lesson: {
    objectives: [
      "Define asexual and sexual reproduction and give examples of each",
      "Describe vegetative propagation in plants",
      "Explain pollination and its agents",
      "Describe fertilisation, seed and fruit formation",
    ],
    explanation: [
      "Reproduction is the process by which organisms produce offspring. In asexual reproduction only one parent is involved and there is no fusion of gametes. The offspring are genetically identical to the parent (clones). Methods include binary fission in bacteria and amoeba, budding in hydra and yeast, spore formation in fungi and mosses, and vegetative propagation in plants such as potatoes (tubers), bananas (suckers) and Bryophyllum (leaf buds).",
      "In sexual reproduction two parents contribute gametes — the male gamete (sperm or pollen nucleus) and the female gamete (ovum or ovule nucleus) — which fuse at fertilisation to form a zygote. The zygote develops into an embryo. Sexual reproduction produces offspring that are genetically different from the parents, so the species can adapt to changing environments. However it needs more energy and both parents must be available.",
      "In flowering plants, pollen grains from the anther of a stamen are transferred to the stigma of the pistil by wind, insects, birds, water or other animals — this is pollination. Self-pollination is pollen to the stigma of the same flower or another flower on the same plant; cross-pollination is pollen to a different plant. After pollination, the pollen tube grows down the style and the male nucleus fuses with the ovule nucleus in the ovary (fertilisation). The ovule becomes a seed and the ovary becomes a fruit.",
      "Seeds are dispersed by wind (e.g. maize, dandelion), water (e.g. coconut) or animals (e.g. berries eaten and passed out). Dispersal reduces competition between parent and offspring and spreads the species. Germination — the growth of a seedling from a seed — needs water, oxygen and a suitable temperature.",
    ],
    keyFacts: [
      {
        title: "Asexual reproduction",
        statement:
          "One parent, no gamete fusion, offspring are clones (fission, budding, spores, vegetative).",
      },
      {
        title: "Sexual reproduction",
        statement:
          "Two parents, gametes fuse at fertilisation to form a zygote; offspring are genetically varied.",
      },
      {
        title: "Pollination",
        statement:
          "Transfer of pollen from anther to stigma, by wind, insects, birds, water or animals.",
      },
      {
        title: "Seed and fruit",
        statement:
          "After fertilisation the ovule becomes a seed and the ovary becomes a fruit.",
      },
    ],
    workedExample: {
      problem:
        "A farmer wants many identical banana plants quickly. Explain how this can be done and why the plants will be identical.",
      diagram: flowerTable,
      steps: [
        "Bananas reproduce vegetatively using suckers (young shoots from the base).",
        "The farmer plants suckers from a good parent plant.",
        "Vegetative propagation is asexual, so all new plants are clones of the parent.",
      ],
      answer:
        "Use vegetative propagation with suckers; because it is asexual reproduction, the new plants are genetically identical to the parent.",
    },
    commonMistakes: [
      "Saying pollination and fertilisation are the same — pollination is pollen transfer, fertilisation is fusion of nuclei",
      "Thinking seeds are fertilised — it is the ovule (ovule nucleus) inside the ovary that is fertilised; the ovule becomes the seed",
      "Forgetting that asexual offspring are identical clones, not just 'similar'",
    ],
    realLifeLink:
      "In Kenya, cassava is planted from stem cuttings and potatoes from tubers — both are asexual vegetative propagation, giving farmers quick harvests of plants identical to the parent.",
    diagrams: [flowerTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Asexual reproduction",
      statement:
        "Production of offspring from one parent without gamete fusion; offspring are clones.",
    },
    {
      kind: "definition",
      title: "Sexual reproduction",
      statement:
        "Production of offspring by fusion of male and female gametes to form a zygote.",
    },
    {
      kind: "definition",
      title: "Pollination",
      statement:
        "Transfer of pollen grains from the anther to the stigma of a flower.",
    },
  ],
  questions: [
    q1(
      "bio10a-repro-01",
      "foundation",
      "Reproduction involving only one parent and no fusion of gametes is:",
      mcq(
        ["Sexual reproduction", "Asexual reproduction", "Pollination", "Fertilisation"],
        1,
      ),
      "Asexual reproduction",
      ["One parent and no gametes means asexual.", "Offspring are clones of the parent."],
    ),
    q1(
      "bio10a-repro-02",
      "foundation",
      "Binary fission is a method of asexual reproduction seen in:",
      mcq(
        ["Flowering plants", "Bacteria and amoeba", "Birds", "Humans"],
        1,
      ),
      "Bacteria and amoeba",
      ["In fission the parent splits into two identical daughter cells.", "Amoeba and bacteria reproduce this way."],
    ),
    q1(
      "bio10a-repro-03",
      "foundation",
      "Budding, where a small outgrowth forms on the parent and grows into a new individual, is seen in:",
      mcq(
        ["Hydra and yeast", "Mosses", "Ferns", "Insects"],
        0,
      ),
      "Hydra and yeast",
      ["Hydra and yeast reproduce by budding.", "The bud may stay attached or separate."],
    ),
    q1(
      "bio10a-repro-04",
      "foundation",
      "Spores are used in asexual reproduction by:",
      mcq(
        ["Mammals", "Fungi, mosses and ferns", "Birds", "Reptiles"],
        1,
      ),
      "Fungi, mosses and ferns",
      ["Spores are tiny reproductive cells that can grow into new plants.", "They are dispersed by wind or water."],
    ),
    q1(
      "bio10a-repro-05",
      "foundation",
      "Vegetative propagation is:",
      mcq(
        [
          "Reproduction using seeds",
          "Asexual reproduction using plant parts such as stems, tubers or leaves",
          "Sexual reproduction in animals",
          "Pollination by wind",
        ],
        1,
      ),
      "Asexual reproduction using plant parts such as stems, tubers or leaves",
      ["Potato tubers, banana suckers and Bryophyllum leaf buds are examples.", "No seeds or flowers are needed."],
    ),
    q1(
      "bio10a-repro-06",
      "foundation",
      "Sexual reproduction involves the fusion of:",
      mcq(
        [
          "Two identical cells",
          "Male and female gametes",
          "Only female cells",
          "Spores and seeds together",
        ],
        1,
      ),
      "Male and female gametes",
      ["Gametes fuse at fertilisation to form a zygote.", "The zygote has chromosomes from both parents."],
    ),
    q1(
      "bio10a-repro-07",
      "foundation",
      "A gamete is:",
      mcq(
        [
          "Any cell in the body",
          "A sex cell such as sperm or ovum",
          "A reproductive organ",
          "A type of spore",
        ],
        1,
      ),
      "A sex cell such as sperm or ovum",
      ["Gametes carry half the chromosomes.", "In plants the gametes are inside pollen and ovules."],
    ),
    q1(
      "bio10a-repro-08",
      "foundation",
      "Pollination is the transfer of pollen from the anther to the:",
      mcq(
        ["Ovary", "Stigma", "Petal", "Sepal"],
        1,
      ),
      "Stigma",
      ["The stigma is the sticky tip of the pistil.", "Pollen must reach the stigma for fertilisation."],
    ),
    q1(
      "bio10a-repro-09",
      "foundation",
      "Fertilisation in a flowering plant is the fusion of the male nucleus with the:",
      mcq(
        ["Stigma", "Ovule nucleus", "Petal", "Anther"],
        1,
      ),
      "Ovule nucleus",
      ["The pollen tube carries the male nucleus to the ovule.", "Fertilisation happens inside the ovary."],
    ),
    q1(
      "bio10a-repro-10",
      "foundation",
      "After fertilisation in a flower, the ovule develops into a:",
      mcq(
        ["Fruit", "Seed", "Petal", "Stamen"],
        1,
      ),
      "Seed",
      ["The ovule becomes the seed containing the embryo.", "The ovary wall becomes the fruit."],
    ),
    q1(
      "bio10a-repro-11",
      "standard",
      "The ovary of a flower develops into the:",
      mcq(
        ["Seed", "Fruit", "Stigma", "Pollen tube"],
        1,
      ),
      "Fruit",
      ["After fertilisation the ovary swells into a fruit.", "The ovules inside become seeds."],
    ),
    bq({
      key: "bio10a-repro-12",
      difficulty: "standard",
      prompt:
        "Give two differences between asexual and sexual reproduction.",
      answer: text([
        "asexual one parent clones; sexual two parents varied",
        "asexual no gametes; sexual gametes fuse",
      ]),
      finalAnswer:
        "Asexual: one parent, no gamete fusion, clones. Sexual: two parents, gametes fuse, varied offspring.",
      steps: [
        ["Asexual reproduction involves one parent and no fusion of gametes; offspring are identical clones.", "Compare the number of parents.", "A1"],
        ["Sexual reproduction involves two parents whose gametes fuse; offspring are genetically different.", "Compare variation in offspring.", "A1"],
      ],
      notes: ["Also accept speed/energy differences."],
    }),
    q1(
      "bio10a-repro-13",
      "standard",
      "Which of the following is an advantage of asexual reproduction?",
      mcq(
        [
          "It produces genetically varied offspring",
          "It is fast and does not need a mate",
          "It needs two parents",
          "It requires pollination",
        ],
        1,
      ),
      "It is fast and does not need a mate",
      ["One parent can reproduce quickly without a mate.", "Offspring are identical, which suits stable environments."],
    ),
    q1(
      "bio10a-repro-14",
      "standard",
      "Which is an advantage of sexual reproduction over asexual?",
      mcq(
        [
          "It is faster",
          "It produces genetically varied offspring that can adapt to change",
          "It needs no gametes",
          "It always produces clones",
        ],
        1,
      ),
      "It produces genetically varied offspring that can adapt to change",
      ["Genetic variation helps survival in changing environments.", "This is why most organisms reproduce sexually."],
    ),
    q1(
      "bio10a-repro-15",
      "standard",
      "Flowers that are pollinated by insects usually have:",
      mcq(
        [
          "Small, dull petals and no scent",
          "Brightly coloured petals, scent and nectar",
          "No petals at all",
          "Feathery stigmas",
        ],
        1,
      ),
      "Brightly coloured petals, scent and nectar",
      ["These features attract insects.", "Insects carry pollen between flowers."],
    ),
    q1(
      "bio10a-repro-16",
      "standard",
      "Wind-pollinated flowers typically have:",
      mcq(
        [
          "Bright petals and nectar",
          "Small, inconspicuous petals, feathery stigmas and lots of light pollen",
          "Large sticky stigmas only",
          "No anthers",
        ],
        1,
      ),
      "Small, inconspicuous petals, feathery stigmas and lots of light pollen",
      ["Wind pollination needs light pollen and large exposed stigmas.",
        "They do not need to attract animals."],
    ),
    q1(
      "bio10a-repro-17",
      "standard",
      "Maize and dandelion seeds are mainly dispersed by:",
      mcq(
        ["Animals eating them", "Wind", "Water only", "Explosive pods only"],
        1,
      ),
      "Wind",
      ["Maize cobs and dandelion 'clocks' are carried by wind.", "Dispersal reduces competition near the parent."],
    ),
    q1(
      "bio10a-repro-18",
      "standard",
      "Coconut seeds are dispersed mainly by:",
      mcq(
        ["Wind", "Water", "Insects", "Birds carrying them in beaks"],
        1,
      ),
      "Water",
      ["Coconuts float and are carried by sea currents.", "They can travel long distances in water."],
    ),
    q1(
      "bio10a-repro-19",
      "standard",
      "For a seed to germinate it needs:",
      mcq(
        [
          "Light only",
          "Water, oxygen and a suitable temperature",
          "Soil only",
          "Fertiliser only",
        ],
        1,
      ),
      "Water, oxygen and a suitable temperature",
      ["Water softens the seed coat and activates enzymes.", "Oxygen is needed for respiration; warmth speeds growth."],
    ),
    q1(
      "bio10a-repro-20",
      "standard",
      "Cassava is propagated by planting:",
      mcq(
        ["Seeds only", "Stem cuttings", "Spores", "Pollen"],
        1,
      ),
      "Stem cuttings",
      ["Cassava stem cuttings grow into new plants.", "This is vegetative propagation."],
    ),
    bq({
      key: "bio10a-repro-21",
      difficulty: "advanced",
      prompt:
        "Study the table of flower parts. Explain the roles of the stamen and the pistil in reproduction.",
      diagram: flowerTable,
      answer: text([
        "stamen makes pollen male; pistil receives pollen female ovules seeds",
      ]),
      finalAnswer:
        "The stamen (anther and filament) produces pollen containing the male gamete. The pistil (stigma, style, ovary) receives pollen, guides the pollen tube to the ovule, and its ovary develops into the fruit with seeds.",
      steps: [
        ["The stamen's anther produces pollen grains, the male gamete source.", "Pollen is transferred by pollination.", "A1"],
        ["The pistil's stigma receives pollen; the style guides the pollen tube to the ovary.", "This leads to fertilisation of the ovule.", "A1"],
        ["After fertilisation the ovule becomes a seed and the ovary becomes a fruit.", "State the final products.", "A1"],
      ],
    }),
    q1(
      "bio10a-repro-22",
      "advanced",
      "A gardener notices that beans planted too close together compete for light, water and nutrients. Which of the following best explains why seed dispersal benefits the species?",
      mcq(
        [
          "It makes seeds larger",
          "It spreads offspring away from the parent, reducing competition and colonising new areas",
          "It stops germination",
          "It produces more pollen",
        ],
        1,
      ),
      "It spreads offspring away from the parent, reducing competition and colonising new areas",
      ["Dispersal reduces overcrowding and competition.", "It also helps the species spread to new habitats."],
    ),
    bq({
      key: "bio10a-repro-23",
      difficulty: "advanced",
      prompt:
        "Hydra reproduces by budding. Describe what happens during budding and state one advantage of this method for hydra.",
      answer: text([
        "bud forms on parent grows into new hydra; fast no mate needed",
      ]),
      finalAnswer:
        "A small bud forms on the parent's body and grows into a new hydra, which may remain attached or separate. It is fast and needs only one parent.",
      steps: [
        ["A bud (outgrowth) forms on the hydra's body wall.", "The bud contains cells that will form the new individual.", "B1"],
        ["The bud grows, develops tentacles and mouth, then separates or stays attached.", "It becomes a genetically identical offspring.", "A1"],
        ["Advantage: rapid reproduction without needing a mate or gametes.", "State any valid advantage.", "A1"],
      ],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 2, concept 2: The human reproductive system                */
/* ================================================================== */

const humanReproTable = table(
  ["Structure", "Function"],
  [
    ["Testis", "Produces sperm and testosterone"],
    ["Ovary", "Produces ova (eggs) and oestrogen/progesterone"],
    ["Oviduct (Fallopian tube)", "Site of fertilisation; carries ovum to uterus"],
    ["Uterus", "Where the embryo/fetus develops during pregnancy"],
    ["Placenta", "Exchange of nutrients, gases and wastes between mother and fetus"],
    ["Cervix and vagina", "Birth canal; cervix dilates during labour"],
  ],
  "Main structures of the human reproductive system",
);

const humanReproduction = makeConcept({
  slug: "human-reproductive-system",
  title: "The human reproductive system",
  summary:
    "Describe the male and female reproductive systems, fertilisation, pregnancy, birth and contraception.",
  lesson: {
    objectives: [
      "Identify the structures of the male and female reproductive systems and their functions",
      "Explain fertilisation, implantation and pregnancy",
      "Describe the role of the placenta and umbilical cord",
      "Explain contraception and briefly state the importance of reproductive health",
    ],
    explanation: [
      "The male reproductive system produces and delivers sperm. The testes produce sperm and the hormone testosterone; sperm pass through the sperm ducts to the urethra, which also carries urine, and are ejaculated through the penis. The female reproductive system produces ova in the ovaries and provides a place for the fetus to develop. Each month an ovum is released from an ovary (ovulation) and travels along the oviduct (Fallopian tube) towards the uterus.",
      "Fertilisation occurs in the oviduct when a sperm nucleus fuses with the ovum nucleus, forming a zygote. The zygote divides repeatedly as it moves to the uterus and implants in the uterine lining. It develops into an embryo and then a fetus over about nine months (gestation). The fetus is nourished through the placenta, which is joined to the fetus by the umbilical cord — oxygen and nutrients pass from the mother's blood to the fetus and wastes pass back.",
      "Birth occurs when the cervix dilates and contractions of the uterus push the baby through the vagina. After birth, the baby feeds on milk produced by the breasts (lactation). The menstrual cycle is the monthly cycle of changes in the uterus preparing for pregnancy; it lasts about 28 days and ends with menstruation if no pregnancy occurs.",
      "Contraception prevents pregnancy and can be barrier methods (condoms, diaphragm), hormonal methods (pills, injections), intrauterine devices or surgical methods (tubal ligation, vasectomy). Responsible sexual behaviour and protection against sexually transmitted infections (STIs such as HIV/AIDS, syphilis and gonorrhoea) are important for reproductive health.",
    ],
    keyFacts: [
      {
        title: "Sperm",
        statement:
          "Male gamete produced in the testes; small, motile and carries half the chromosomes.",
      },
      {
        title: "Ovum",
        statement:
          "Female gamete produced in the ovaries; larger, non-motile and carries half the chromosomes.",
      },
      {
        title: "Fertilisation site",
        statement:
          "The oviduct (Fallopian tube), where sperm meets ovum to form a zygote.",
      },
      {
        title: "Placenta",
        statement:
          "Organ where mother's and fetus's blood exchange nutrients, gases and wastes without mixing.",
      },
    ],
    workedExample: {
      problem:
        "Trace the path of a sperm from production to ejaculation.",
      diagram: humanReproTable,
      steps: [
        "Sperm are produced in the testes.",
        "They pass through the sperm ducts to the urethra.",
        "They are ejaculated through the penis during sexual intercourse.",
      ],
      answer:
        "Testes → sperm ducts → urethra → penis (ejaculation).",
    },
    commonMistakes: [
      "Saying fertilisation happens in the uterus — it happens in the oviduct; the embryo then implants in the uterus",
      "Thinking the mother's and fetus's blood mix in the placenta — they do not; exchange happens across the placenta",
      "Confusing the ovary (produces ova) with the uterus (site of pregnancy)",
    ],
    realLifeLink:
      "Antenatal clinics in Kenya give expectant mothers iron supplements and check-ups so that the placenta can keep the growing baby healthy — the same organ that exchanges oxygen and nutrients described in this lesson.",
    diagrams: [humanReproTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Fertilisation",
      statement:
        "The fusion of a sperm nucleus and an ovum nucleus to form a zygote.",
    },
    {
      kind: "definition",
      title: "Placenta",
      statement:
        "The organ that allows exchange of substances between mother and fetus without mixing their blood.",
    },
    {
      kind: "convention",
      title: "Gestation",
      statement:
        "Human pregnancy lasts about nine months (roughly 40 weeks).",
    },
  ],
  questions: [
    q1(
      "bio10a-human-01",
      "foundation",
      "Sperm are produced in the:",
      mcq(
        ["Ovaries", "Testes", "Uterus", "Prostate only"],
        1,
      ),
      "Testes",
      ["The testes are the male gonads.", "They also produce testosterone."],
    ),
    q1(
      "bio10a-human-02",
      "foundation",
      "Ova (eggs) are produced in the:",
      mcq(
        ["Ovaries", "Uterus", "Oviducts", "Vagina"],
        0,
      ),
      "Ovaries",
      ["Each ovary releases one ovum per menstrual cycle.", "Ovulation releases the ovum."],
    ),
    q1(
      "bio10a-human-03",
      "foundation",
      "Fertilisation in humans normally occurs in the:",
      mcq(
        ["Uterus", "Oviduct (Fallopian tube)", "Vagina", "Ovary"],
        1,
      ),
      "Oviduct (Fallopian tube)",
      ["The oviduct is where sperm meets ovum.", "The zygote then moves to the uterus."],
    ),
    q1(
      "bio10a-human-04",
      "foundation",
      "The main function of the uterus is to:",
      mcq(
        [
          "Produce sperm",
          "Provide a place for the embryo/fetus to develop",
          "Store urine",
          "Produce eggs",
        ],
        1,
      ),
      "Provide a place for the embryo/fetus to develop",
      ["The uterus has a thick muscular wall.", "The fetus grows there during pregnancy."],
    ),
    q1(
      "bio10a-human-05",
      "foundation",
      "The placenta functions to:",
      mcq(
        [
          "Produce sperm",
          "Allow exchange of nutrients, gases and wastes between mother and fetus",
          "Digest food",
          "Produce milk",
        ],
        1,
      ),
      "Allow exchange of nutrients, gases and wastes between mother and fetus",
      ["The placenta connects mother and fetus.", "Blood does not mix; substances diffuse across it."],
    ),
    q1(
      "bio10a-human-06",
      "foundation",
      "The sequence from fertilisation to birth is:",
      mcq(
        [
          "Zygote → fetus → embryo",
          "Zygote → embryo → fetus → baby",
          "Embryo → zygote → baby",
          "Fetus → zygote → embryo",
        ],
        1,
      ),
      "Zygote → embryo → fetus → baby",
      ["The zygote divides to form an embryo.", "The embryo develops into a fetus over about nine months."],
    ),
    q1(
      "bio10a-human-07",
      "foundation",
      "Human gestation (pregnancy) lasts approximately:",
      mcq(
        ["1 month", "3 months", "9 months (about 40 weeks)", "2 years"],
        2,
      ),
      "9 months (about 40 weeks)",
      ["A full-term pregnancy is about nine months.", "The fetus is fully developed by then."],
    ),
    q1(
      "bio10a-human-08",
      "foundation",
      "Which statement correctly compares sperm and ovum?",
      mcq(
        [
          "Sperm is larger and non-motile",
          "Ovum is smaller and motile",
          "Sperm is small and motile; ovum is larger and non-motile",
          "Both are identical",
        ],
        2,
      ),
      "Sperm is small and motile; ovum is larger and non-motile",
      ["Sperm swim to reach the ovum.", "The ovum waits in the oviduct."],
    ),
    q1(
      "bio10a-human-09",
      "foundation",
      "The menstrual cycle in humans lasts about:",
      mcq(
        ["7 days", "14 days", "28 days", "90 days"],
        2,
      ),
      "28 days",
      ["Ovulation occurs around day 14 of a 28-day cycle.", "Menstruation marks the start of each cycle."],
    ),
    q1(
      "bio10a-human-10",
      "foundation",
      "Ovulation is the:",
      mcq(
        [
          "Release of an ovum from the ovary",
          "Implantation of the embryo",
          "Birth of the baby",
          "Production of sperm",
        ],
        0,
      ),
      "Release of an ovum from the ovary",
      ["An ovum is released each menstrual cycle.", "It then travels down the oviduct."],
    ),
    bq({
      key: "bio10a-human-11",
      difficulty: "standard",
      prompt:
        "Name two structures of the male reproductive system and state the function of each.",
      answer: text([
        "testis produces sperm; penis delivers sperm",
        "testes sperm penis urethra",
      ]),
      finalAnswer:
        "Testes — produce sperm (and testosterone); penis — delivers sperm during ejaculation.",
      steps: [
        ["Testes produce sperm and the hormone testosterone.", "Name one male structure and its role.", "A1"],
        ["Penis delivers sperm; sperm ducts and urethra carry sperm out.", "Name another structure and its role.", "A1"],
      ],
      notes: ["Accept scrotum, sperm duct or urethra."],
    }),
    bq({
      key: "bio10a-human-12",
      difficulty: "standard",
      prompt:
        "Name two structures of the female reproductive system and state the function of each.",
      answer: text([
        "ovary produces ova; uterus site of pregnancy",
        "ovaries ova uterus embryo",
      ]),
      finalAnswer:
        "Ovaries — produce ova and hormones; uterus — site where embryo/fetus develops.",
      steps: [
        ["Ovaries produce ova (eggs) and hormones such as oestrogen.", "Name one female structure and its role.", "A1"],
        ["Uterus is where the embryo/fetus develops; oviduct is site of fertilisation.", "Name another structure and its role.", "A1"],
      ],
      notes: ["Accept oviduct, cervix or vagina."],
    }),
    q1(
      "bio10a-human-13",
      "standard",
      "During the menstrual cycle, the hormones oestrogen and progesterone are produced mainly by the:",
      mcq(
        ["Testes", "Ovaries", "Pancreas", "Adrenal glands"],
        1,
      ),
      "Ovaries",
      ["The ovaries produce oestrogen and progesterone.", "These hormones prepare the uterus for pregnancy."],
    ),
    q1(
      "bio10a-human-14",
      "standard",
      "After fertilisation, the zygote implants in the:",
      mcq(
        ["Oviduct", "Ovary", "Uterine lining (endometrium)", "Vagina"],
        2,
      ),
      "Uterine lining (endometrium)",
      ["The zygote divides and implants in the uterus.", "It then develops into an embryo."],
    ),
    q1(
      "bio10a-human-15",
      "standard",
      "The umbilical cord connects the fetus to the:",
      mcq(
        ["Ovary", "Placenta", "Urethra", "Cervix"],
        1,
      ),
      "Placenta",
      ["Blood vessels in the cord carry blood between fetus and placenta.","The placenta attaches to the uterine wall."],
    ),
    q1(
      "bio10a-human-16",
      "standard",
      "Lactation is the:",
      mcq(
        [
          "Production of milk by the breasts for the baby",
          "Release of an ovum",
          "Implantation of the embryo",
          "Birth process itself",
        ],
        0,
      ),
      "Production of milk by the breasts for the baby",
      ["Breasts produce milk after childbirth.","It provides the baby's first food."],
    ),
    q1(
      "bio10a-human-17",
      "standard",
      "Which of the following is a barrier method of contraception?",
      mcq(
        [
          "Condom",
          "Birth control pill",
          "Injection",
          "Tubal ligation",
        ],
        0,
      ),
      "Condom",
      ["Condoms physically block sperm.","They also help prevent STIs."],
    ),
    q1(
      "bio10a-human-18",
      "standard",
      "Which is a sexually transmitted infection (STI)?",
      mcq(
        ["Malaria", "HIV/AIDS", "Typhoid", "Tuberculosis"],
        1,
      ),
      "HIV/AIDS",
      ["HIV/AIDS, syphilis and gonorrhoea are STIs.","They spread through sexual contact."],
    ),
    q1(
      "bio10a-human-19",
      "standard",
      "Internal fertilisation in humans is advantageous because:",
      mcq(
        [
          "It needs no gametes",
          "The developing embryo is protected inside the mother's body",
          "It is always faster than external",
          "It produces clones",
        ],
        1,
      ),
      "The developing embryo is protected inside the mother's body",
      ["Internal development protects the embryo from drying out and predators.","The placenta and uterus provide a safe environment."],
    ),
    q1(
      "bio10a-human-20",
      "standard",
      "The menstrual cycle prepares the uterus each month by:",
      mcq(
        [
          "Thickening the uterine lining in case of pregnancy",
          "Producing sperm",
          "Stopping ovulation permanently",
          "Killing all ova",
        ],
        0,
      ),
      "Thickening the uterine lining in case of pregnancy",
      ["Hormones build up the endometrium.","If no pregnancy occurs it is shed as menstruation."],
    ),
    bq({
      key: "bio10a-human-21",
      difficulty: "advanced",
      prompt:
        "A baby is born 38 weeks after conception. If the due date is calculated from the first day of the last menstrual period (about 2 weeks before conception), roughly how many weeks pregnant is the mother at birth?",
      answer: num(40, "weeks", 1),
      finalAnswer: "About 40 weeks",
      steps: [
        ["Conception is about 2 weeks after the first day of the last menstrual period.", "Pregnancy is counted from the last menstrual period.", "B1"],
        ["38 weeks after conception is about 38 + 2 = 40 weeks pregnant.", "Add the two weeks before conception.", "M1 A1"],
      ],
    }),
    bq({
      key: "bio10a-human-22",
      difficulty: "advanced",
      prompt:
        "Explain why the placenta is described as vital for the developing fetus, giving two reasons.",
      diagram: humanReproTable,
      answer: text([
        "provides oxygen nutrients removes wastes",
        "gas exchange nutrients wastes",
      ]),
      finalAnswer:
        "The placenta supplies oxygen and nutrients from the mother, removes carbon dioxide and wastes, and produces hormones — all without mixing the blood of mother and fetus.",
      steps: [
        ["The placenta brings oxygen and nutrients from the mother's blood to the fetus.", "The fetus cannot breathe or feed itself.", "A1"],
        ["It removes carbon dioxide and metabolic wastes from the fetus.", "These return to the mother's blood for removal.", "A1"],
      ],
      notes: ["Also accept: produces progesterone/oestrogen; blood does not mix."],
    }),
    bq({
      key: "bio10a-human-23",
      difficulty: "advanced",
      prompt:
        "A couple want to space their children but avoid surgery. Suggest two non-surgical methods of contraception and explain how each works.",
      answer: text([
        "condom barrier blocks sperm; pill hormones prevent ovulation",
        "IUCD diaphragm pill injection",
      ]),
      finalAnswer:
        "Barrier method e.g. condom blocks sperm; hormonal method e.g. pill prevents ovulation or thickens cervical mucus.",
      steps: [
        ["Barrier method (condom/diaphragm) physically prevents sperm reaching the ovum.", "Name a barrier method and how it works.", "A1"],
        ["Hormonal method (pill/injection) stops ovulation or changes the uterine lining.", "Name a hormonal method and how it works.", "A1"],
      ],
      notes: ["Accept IUD, natural methods or emergency contraception."],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 3: Genetics, Heredity and Evolution                       */
/* ================================================================== */

const chromosomeTable = table(
  ["Term", "Meaning"],
  [
    ["Chromosome", "Thread-like structure in the nucleus carrying genes"],
    ["Gene", "Unit of heredity on a chromosome; codes for a trait"],
    ["Allele", "Different form of a gene, e.g. T or t"],
    ["Dominant allele", "Expressed even when paired with a different allele (T)"],
    ["Recessive allele", "Only expressed when no dominant allele is present (t)"],
    ["Genotype", "The alleles an organism carries, e.g. Tt"],
    ["Phenotype", "The observable characteristic, e.g. tall plant"],
  ],
  "Basic genetic terms",
);

const genetics = makeConcept({
  slug: "heredity-and-genetic-inheritance",
  title: "Heredity and genetic inheritance",
  summary:
    "Describe chromosomes, genes and DNA, explain mitosis and meiosis, and use simple Mendelian crosses to predict inheritance.",
  lesson: {
    objectives: [
      "Define chromosome, gene, allele, genotype and phenotype",
      "State the chromosome number of human body cells and gametes",
      "Distinguish mitosis from meiosis",
      "Use a Punnett square to predict the outcome of a monohybrid cross",
    ],
    explanation: [
      "Heredity is the passing of characteristics from parents to offspring. The nucleus of every cell contains chromosomes — thread-like structures made of DNA. Humans have 46 chromosomes (23 pairs) in body cells. A gene is a section of DNA on a chromosome that codes for a particular characteristic; an allele is one of the different forms of a gene. Alleles can be dominant (shown even if only one copy is present) or recessive (shown only when two copies are present).",
      "The genotype is the combination of alleles an organism carries (e.g. TT, Tt or tt); the phenotype is what is seen (e.g. tall or short). Mitosis is cell division that produces two genetically identical daughter cells with the same chromosome number — it is used for growth and repair. Meiosis produces four gametes each with half the chromosome number (23 in humans), introducing variation through crossing over and independent assortment.",
      "In a monohybrid cross between two heterozygous parents (Tt × Tt), each parent produces gametes T and t. The Punnett square gives TT, Tt, Tt, tt — a genotype ratio of 1 TT : 2 Tt : 1 tt and, if T (tall) is dominant, a phenotype ratio of 3 tall : 1 short. A test cross with a recessive individual (tt) reveals whether a dominant-looking organism is TT or Tt.",
      "Variation is the difference between individuals. It arises from mutation (a change in DNA), crossing over during meiosis, random fertilisation and environmental factors. Some traits vary continuously (height, mass) while others vary discontinuously (blood group, tongue rolling). Codominance, where both alleles are expressed (e.g. blood group AB), and incomplete dominance are special cases of inheritance.",
    ],
    keyFacts: [
      {
        title: "Chromosome",
        statement:
          "A thread-like structure in the nucleus made of DNA; humans have 46 in body cells and 23 in gametes.",
      },
      {
        title: "Gene and allele",
        statement:
          "A gene codes for a trait; alleles are its different forms, dominant or recessive.",
      },
      {
        title: "Mitosis vs meiosis",
        statement:
          "Mitosis makes identical cells (growth/repair); meiosis makes varied gametes with half chromosomes.",
      },
      {
        title: "Monohybrid ratio",
        statement:
          "Tt × Tt gives a 3 : 1 phenotype ratio (3 dominant : 1 recessive).",
      },
    ],
    workedExample: {
      problem:
        "In pea plants, tall (T) is dominant to short (t). Two heterozygous tall plants (Tt) are crossed. What proportion of offspring will be short?",
      diagram: chromosomeTable,
      steps: [
        "Each parent produces gametes T and t.",
        "Punnett square: TT, Tt, Tt, tt.",
        "Only tt is short, so 1 out of 4 (25%) are short.",
      ],
      answer: "1/4 or 25% short",
    },
    commonMistakes: [
      "Writing Tt × Tt as 1 : 1 — the ratio is 1 TT : 2 Tt : 1 tt genotypes, 3 : 1 phenotypes",
      "Thinking gametes have 46 chromosomes — they have 23 (half)",
      "Confusing phenotype (what you see) with genotype (the alleles)",
    ],
    realLifeLink:
      "A maize farmer in Trans Nzoia selects cobs from the tallest, healthiest plants to use as seed next season — choosing desirable phenotypes is selective breeding, an application of heredity.",
    diagrams: [chromosomeTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Gene",
      statement:
        "A section of DNA on a chromosome that codes for a particular characteristic.",
    },
    {
      kind: "convention",
      title: "Dominant and recessive",
      statement:
        "Dominant alleles are written with a capital letter and expressed even in heterozygotes; recessive alleles need two copies.",
    },
    {
      kind: "principle",
      title: "Mendelian ratio",
      statement:
        "A monohybrid cross of two heterozygotes gives a 3 : 1 dominant-to-recessive phenotype ratio.",
    },
  ],
  questions: [
    q1(
      "bio10a-gene-01",
      "foundation",
      "Chromosomes are found in the:",
      mcq(
        ["Cytoplasm", "Nucleus", "Cell membrane", "Mitochondria only"],
        1,
      ),
      "Nucleus",
      ["Chromosomes are made of DNA inside the nucleus.","They carry the genes."],
    ),
    q1(
      "bio10a-gene-02",
      "foundation",
      "A normal human body cell contains how many chromosomes?",
      mcq(
        ["23", "44", "46", "92"],
        2,
      ),
      "46",
      ["Humans have 23 pairs = 46 chromosomes.","Gametes have half, i.e. 23."],
    ),
    q1(
      "bio10a-gene-03",
      "foundation",
      "A gene is:",
      mcq(
        [
          "A whole chromosome",
          "A section of DNA that codes for a particular characteristic",
          "A type of cell",
          "A reproductive organ",
        ],
        1,
      ),
      "A section of DNA that codes for a particular characteristic",
      ["Genes are units of heredity on chromosomes.","Each gene codes for a trait like eye colour."],
    ),
    q1(
      "bio10a-gene-04",
      "foundation",
      "An allele is:",
      mcq(
        [
          "A type of chromosome",
          "One of the different forms of a gene",
          "A gamete",
          "A protein",
        ],
        1,
      ),
      "One of the different forms of a gene",
      ["For example T and t are alleles of the height gene.","One may be dominant, the other recessive."],
    ),
    q1(
      "bio10a-gene-05",
      "foundation",
      "A dominant allele is one that:",
      mcq(
        [
          "Is always hidden",
          "Is expressed even when only one copy is present",
          "Never appears in offspring",
          "Only appears in gametes",
        ],
        1,
      ),
      "Is expressed even when only one copy is present",
      ["Dominant alleles mask recessive ones in heterozygotes.","Written with a capital letter, e.g. T."],
    ),
    q1(
      "bio10a-gene-06",
      "foundation",
      "An organism with two identical alleles for a gene, e.g. TT or tt, is said to be:",
      mcq(
        ["Heterozygous", "Homozygous", "Hybrid", "Haploid"],
        1,
      ),
      "Homozygous",
      ["Homozygous means two identical alleles.","Heterozygous means two different alleles."],
    ),
    q1(
      "bio10a-gene-07",
      "foundation",
      "The genotype of an organism refers to:",
      mcq(
        [
          "Its visible appearance",
          "The alleles it carries, e.g. Tt",
          "Its chromosome count only",
          "Its blood group only",
        ],
        1,
      ),
      "The alleles it carries, e.g. Tt",
      ["Genotype is the genetic makeup.","Phenotype is what is observed."],
    ),
    q1(
      "bio10a-gene-08",
      "foundation",
      "DNA stands for:",
      mcq(
        [
          "Deoxyribonucleic acid",
          "Dinucleic acid",
          "Deoxyribose nucleic atom",
          "Dual nucleic acid",
        ],
        0,
      ),
      "Deoxyribonucleic acid",
      ["DNA is the molecule of heredity.","It has a double-helix structure."],
    ),
    q1(
      "bio10a-gene-09",
      "foundation",
      "Mitosis produces daughter cells that are:",
      mcq(
        [
          "Genetically different with half chromosomes",
          "Genetically identical with the same chromosome number",
          "Gametes only",
          "Always sterile",
        ],
        1,
      ),
      "Genetically identical with the same chromosome number",
      ["Mitosis is for growth and repair.","It gives two identical diploid cells."],
    ),
    q1(
      "bio10a-gene-10",
      "foundation",
      "Human gametes (sperm and ova) contain how many chromosomes?",
      mcq(
        ["46", "44", "23", "92"],
        2,
      ),
      "23",
      ["Gametes are haploid — half the chromosome number.","Fertilisation restores 46."],
    ),
    q1(
      "bio10a-gene-11",
      "standard",
      "In pea plants, tall (T) is dominant to short (t). A Tt plant is crossed with a tt plant. What is the expected phenotype ratio?",
      mcq(
        ["3 tall : 1 short", "1 tall : 1 short", "All tall", "All short"],
        1,
      ),
      "1 tall : 1 short",
      ["Tt makes gametes T and t; tt makes only t.","Offspring: Tt (tall) and tt (short), so 1:1."],
    ),
    bq({
      key: "bio10a-gene-12",
      difficulty: "standard",
      prompt:
        "Using a Punnett square, show the result of crossing two heterozygous tall plants (Tt × Tt) where tall is dominant. Give the phenotype ratio.",
      answer: text([
        "3 tall : 1 short",
        "TT Tt Tt tt 3:1",
      ]),
      finalAnswer: "Genotypes TT, Tt, Tt, tt — phenotype ratio 3 tall : 1 short.",
      steps: [
        ["Each parent produces gametes T and t.", "Heterozygotes make two types of gamete.", "B1"],
        ["Punnett square gives TT, Tt, Tt, tt.", "Only tt is short; TT, Tt, Tt are tall.", "M1"],
        ["Phenotype ratio = 3 tall : 1 short.", "Apply dominance of T.", "A1"],
      ],
      notes: ["Accept genotype ratio 1:2:1 as an alternative answer."],
    }),
    q1(
      "bio10a-gene-13",
      "standard",
      "The purpose of a test cross is to:",
      mcq(
        [
          "Speed up reproduction",
          "Find out whether a dominant-looking organism is homozygous or heterozygous",
          "Produce more offspring",
          "Change the genotype",
        ],
        1,
      ),
      "Find out whether a dominant-looking organism is homozygous or heterozygous",
      ["Cross with a recessive (tt) individual.","If all offspring show the dominant trait, parent is TT."],
    ),
    q1(
      "bio10a-gene-14",
      "standard",
      "In humans, sex is determined by:",
      mcq(
        [
          "The mother's chromosomes only",
          "The father's sperm carrying either X or Y",
          "The number of chromosomes only",
          "Environmental temperature",
        ],
        1,
      ),
      "The father's sperm carrying either X or Y",
      ["Females are XX and produce only X eggs.","Males are XY and produce X or Y sperm."],
    ),
    q1(
      "bio10a-gene-15",
      "standard",
      "Meiosis differs from mitosis because meiosis:",
      mcq(
        [
          "Produces identical cells",
          "Produces four gametes with half the chromosomes and introduces variation",
          "Occurs only in bacteria",
          "Needs no nucleus",
        ],
        1,
      ),
      "Produces four gametes with half the chromosomes and introduces variation",
      ["Meiosis halves the chromosome number.","Crossing over and independent assortment create variety."],
    ),
    q1(
      "bio10a-gene-16",
      "standard",
      "Which of the following is a source of variation in offspring?",
      mcq(
        [
          "Identical twins only",
          "Mutation and crossing over during meiosis",
          "Mitosis alone",
          "Cloning",
        ],
        1,
      ),
      "Mutation and crossing over during meiosis",
      ["Crossing over shuffles alleles between homologous chromosomes.","Mutation changes the DNA itself."],
    ),
    q1(
      "bio10a-gene-17",
      "standard",
      "A mutation is:",
      mcq(
        [
          "A normal cell division",
          "A permanent change in the DNA sequence",
          "A type of gamete",
          "A sex cell",
        ],
        1,
      ),
      "A permanent change in the DNA sequence",
      ["Mutations can be harmful, neutral or beneficial.","They are a source of new alleles."],
    ),
    q1(
      "bio10a-gene-18",
      "standard",
      "In codominance, such as human blood group AB:",
      mcq(
        [
          "Only the dominant allele is shown",
          "Both alleles are expressed in the phenotype",
          "The recessive allele disappears",
          "No alleles are involved",
        ],
        1,
      ),
      "Both alleles are expressed in the phenotype",
      ["AB blood group shows both A and B antigens.","Codominance means neither allele is masked."],
    ),
    q1(
      "bio10a-gene-19",
      "standard",
      "Height and body mass in humans are examples of:",
      mcq(
        ["Discontinuous variation", "Continuous variation", "Mutation only", "Cloning"],
        1,
      ),
      "Continuous variation",
      ["Continuous traits show a range of values.","Blood group is discontinuous — clear separate categories."],
    ),
    q1(
      "bio10a-gene-20",
      "standard",
      "Offspring resemble their parents because they:",
      mcq(
        [
          "Copy the parents' environment exactly",
          "Inherit genes (alleles) from both parents",
          "Have identical chromosomes to siblings",
          "Are always clones",
        ],
        1,
      ),
      "Inherit genes (alleles) from both parents",
      ["Each parent contributes half the genes.","Resemblance depends on which alleles are inherited."],
    ),
    bq({
      key: "bio10a-gene-21",
      difficulty: "advanced",
      prompt:
        "Two carriers of a recessive disorder (both Aa) have a child. What is the probability the child is affected (aa)?",
      answer: num(0.25, "", 0.01),
      finalAnswer: "1/4 or 25%",
      steps: [
        ["Aa × Aa gives genotypes AA, Aa, Aa, aa.", "Each parent produces gametes A and a.", "B1"],
        ["Only aa is affected, so 1 in 4 outcomes.", "Probability = 1/4 = 25%.", "M1 A1"],
      ],
    }),
    bq({
      key: "bio10a-gene-22",
      difficulty: "advanced",
      prompt:
        "In humans, blood group is controlled by codominant alleles IA and IB and a recessive allele i. A parent with genotype IAi and another with IBi have a child. What is the probability the child has blood group AB?",
      answer: num(0.25, "", 0.01),
      finalAnswer: "1/4 or 25%",
      steps: [
        ["Parent 1 (IAi) makes gametes IA and i; parent 2 (IBi) makes IB and i.", "List gametes from each parent.", "B1"],
        ["Punnett square gives IAIB (AB), IAi (A), IBi (B), ii (O).", "Only IAIB gives group AB.", "M1"],
        ["Probability of AB = 1/4 = 25%.", "Count favourable outcomes over total.", "A1"],
      ],
      notes: ["Groups A, B and O are also each 25%."],
    }),
    bq({
      key: "bio10a-gene-23",
      difficulty: "advanced",
      prompt:
        "Explain how meiosis increases genetic variation in offspring, giving two mechanisms.",
      answer: text([
        "crossing over independent assortment random fertilisation",
        "crossing over and independent assortment",
      ]),
      finalAnswer:
        "Crossing over exchanges alleles between homologous chromosomes, and independent assortment shuffles chromosome pairs randomly; random fertilisation adds further variety.",
      steps: [
        ["During prophase I, homologous chromosomes swap segments (crossing over).", "This creates new allele combinations.", "A1"],
        ["Chromosome pairs line up randomly at metaphase I (independent assortment).", "This produces many different gamete combinations.", "A1"],
      ],
      notes: ["Random fertilisation is also accepted as a third mechanism."],
    }),
    bq({
      key: "bio10a-gene-24",
      difficulty: "advanced",
      prompt:
        "A plant with genotype Tt (tall) is crossed with a short plant (tt). What is the probability that an offspring is heterozygous?",
      answer: num(0.5, "", 0.01),
      finalAnswer: "1/2 or 50%",
      steps: [
        ["Tt × tt gives offspring Tt and tt only.", "Gametes: T and t from parent 1; t from parent 2.", "B1"],
        ["Tt is heterozygous — 2 of 4 outcomes, i.e. 50%.", "Probability = 1/2.", "M1 A1"],
      ],
    }),
  ],
});

/* ================================================================== */
/* Sub-strand 3, concept 2: Ecology and Evolution                       */
/* ================================================================== */

const savannaWeb = foodWeb(
  [
    ["grass", "Grass", 0, 0.15, "wheat"],
    ["shrub", "Shrub", 0, 0.5, "leaf"],
    ["tree", "Acacia tree", 0, 0.85, "tree"],
    ["grasshopper", "Grasshopper", 1, 0.2, "bug"],
    ["zebra", "Zebra", 1, 0.55, "rabbit"],
    ["giraffe", "Giraffe", 1, 0.85, "rabbit"],
    ["lizard", "Lizard", 2, 0.35, "turtle"],
    ["lion", "Lion", 3, 0.6, "cat"],
    ["eagle", "Eagle", 3, 0.9, "bird"],
  ],
  [
    "grass>grasshopper",
    "grass>zebra",
    "shrub>zebra",
    "shrub>giraffe",
    "tree>giraffe",
    "grasshopper>lizard",
    "zebra>lion",
    "giraffe>lion",
    "lizard>eagle",
    "zebra>eagle",
  ],
  "A simple savanna food web",
);

const ecologyEvolution = makeConcept({
  slug: "ecology-and-evolution",
  title: "Ecology and evolution",
  summary:
    "Describe ecosystems, food chains and nutrient cycles, and explain natural selection and evidence for evolution.",
  lesson: {
    objectives: [
      "Define habitat, ecosystem, population and community",
      "Describe food chains and food webs and the flow of energy",
      "Explain the carbon and nitrogen cycles",
      "Explain natural selection, adaptation and evidence for evolution",
    ],
    explanation: [
      "Ecology is the study of organisms and their environment. A habitat is the place where an organism lives; an ecosystem is a community of organisms plus their physical environment. Within a community, populations are groups of one species and the different populations form the community. Organisms are producers (green plants that make food by photosynthesis), consumers (herbivores, carnivores, omnivores) and decomposers (bacteria and fungi that break down dead matter).",
      "A food chain shows the feeding relationships and energy flow: producer → herbivore → carnivore. A food web is a network of many food chains and is more realistic because most organisms eat and are eaten by several species. Only about 10% of energy passes from one trophic level to the next; the rest is lost as heat, respiration and waste, so food chains rarely have more than four or five levels. Nutrients such as carbon and nitrogen are recycled through biogeochemical cycles — the carbon cycle involves photosynthesis, respiration and decomposition; the nitrogen cycle involves nitrogen fixation by bacteria.",
      "Evolution is the change in the inherited characteristics of a population over many generations. Natural selection, proposed by Charles Darwin, explains how it happens: individuals in a population vary; those better adapted to the environment survive and reproduce more, passing on their advantageous genes, while less adapted individuals decline. Over time the population becomes better adapted. Evidence for evolution includes fossils showing change over time, comparative anatomy (similar bones in different animals) and similarities in embryos and DNA.",
      "Adaptations are features that help an organism survive in its environment — a camel's hump stores fat for water and energy in the desert; a cactus has spines instead of leaves to reduce water loss; antibiotic-resistant bacteria survive antibiotics. Speciation is the formation of new species when populations become isolated and evolve differently. Human activities such as habitat destruction, pollution and overhunting can drive species to extinction.",
    ],
    keyFacts: [
      {
        title: "Ecosystem",
        statement:
          "A community of organisms interacting with each other and their physical environment.",
      },
      {
        title: "Food chain",
        statement:
          "A sequence showing feeding relationships and energy flow from producer to consumer.",
      },
      {
        title: "10% law",
        statement:
          "Only about 10% of energy is passed from one trophic level to the next; the rest is lost.",
      },
      {
        title: "Natural selection",
        statement:
          "Better-adapted individuals survive and reproduce more, so advantageous genes increase in the population.",
      },
    ],
    workedExample: {
      problem:
        "In a food chain grass → zebra → lion, 10 000 kJ of energy is in the grass. Estimate the energy available to the lion.",
      diagram: savannaWeb,
      steps: [
        "Grass → zebra is one transfer: 10% of 10 000 = 1 000 kJ to zebra.",
        "Zebra → lion is the next transfer: 10% of 1 000 = 100 kJ to lion.",
      ],
      answer: "About 100 kJ",
    },
    commonMistakes: [
      "Thinking energy is recycled like nutrients — energy flows one way and is lost as heat",
      "Saying organisms 'choose' to adapt — natural selection acts on existing variation",
      "Confusing a food chain (one path) with a food web (many linked chains)",
    ],
    realLifeLink:
      "The Maasai Mara ecosystem shows the food web above: drought or disease that removes grass affects grasshoppers, zebras, giraffes, lions and eagles, showing how linked an ecosystem is.",
    diagrams: [savannaWeb],
  },
  principles: [
    {
      kind: "definition",
      title: "Ecosystem",
      statement:
        "A community of living organisms plus their non-living physical environment.",
    },
    {
      kind: "principle",
      title: "Energy flow",
      statement:
        "Energy flows one way through food chains; only about 10% passes to the next trophic level.",
    },
    {
      kind: "principle",
      title: "Natural selection",
      statement:
        "Individuals best adapted to their environment leave more offspring, so advantageous traits become more common.",
    },
  ],
  questions: [
    q1(
      "bio10a-eco-01",
      "foundation",
      "A habitat is:",
      mcq(
        [
          "A type of organism",
          "The place where an organism lives",
          "A food chain",
          "A population",
        ],
        1,
      ),
      "The place where an organism lives",
      ["Habitat is the address of an organism.","A niche is its role in the habitat."],
    ),
    q1(
      "bio10a-eco-02",
      "foundation",
      "An ecosystem consists of:",
      mcq(
        [
          "Only animals",
          "A community of organisms plus their physical environment",
          "Only plants",
          "Only non-living things",
        ],
        1,
      ),
      "A community of organisms plus their physical environment",
      ["Biotic (living) + abiotic (non-living) parts.","They interact as one system."],
    ),
    q1(
      "bio10a-eco-03",
      "foundation",
      "Organisms that make their own food by photosynthesis are called:",
      mcq(
        ["Consumers", "Producers", "Decomposers", "Carnivores"],
        1,
      ),
      "Producers",
      ["Green plants are producers.","They form the base of every food chain."],
    ),
    q1(
      "bio10a-eco-04",
      "foundation",
      "Bacteria and fungi that break down dead organic matter are:",
      mcq(
        ["Producers", "Consumers", "Decomposers", "Herbivores"],
        2,
      ),
      "Decomposers",
      ["Decomposers recycle nutrients back to the soil.","They close nutrient cycles."],
    ),
    q1(
      "bio10a-eco-05",
      "foundation",
      "A food chain shows:",
      mcq(
        [
          "The age of organisms",
          "Feeding relationships and energy flow from producer to consumer",
          "The colour of plants",
          "Population size only",
        ],
        1,
      ),
      "Feeding relationships and energy flow from producer to consumer",
      ["Arrows point from food to feeder.","Energy flows along the chain."],
    ),
    q1(
      "bio10a-eco-06",
      "foundation",
      "Each level in a food chain is called a:",
      mcq(
        ["Habitat", "Trophic level", "Niche", "Population"],
        1,
      ),
      "Trophic level",
      ["Producers are the first trophic level.","Top predators are the last."],
    ),
    q1(
      "bio10a-eco-07",
      "foundation",
      "According to the 10% law, about how much energy passes from one trophic level to the next?",
      mcq(
        ["100%", "50%", "10%", "1%"],
        2,
      ),
      "10%",
      ["Most energy is lost as heat and waste.","This is why food chains are short."],
    ),
    q1(
      "bio10a-eco-08",
      "foundation",
      "Photosynthesis and respiration are key processes in the:",
      mcq(
        ["Nitrogen cycle", "Carbon cycle", "Water cycle only", "Rock cycle"],
        1,
      ),
      "Carbon cycle",
      ["Photosynthesis removes CO2; respiration releases it.","Decomposition also returns carbon."],
    ),
    q1(
      "bio10a-eco-09",
      "foundation",
      "Nitrogen in the atmosphere is made available to plants mainly by:",
      mcq(
        ["Photosynthesis", "Nitrogen-fixing bacteria", "Evaporation", "Predators"],
        1,
      ),
      "Nitrogen-fixing bacteria",
      ["These bacteria convert atmospheric nitrogen to nitrates.","Plants absorb nitrates for proteins."],
    ),
    q1(
      "bio10a-eco-10",
      "foundation",
      "Evolution is best defined as:",
      mcq(
        [
          "A sudden change in one organism",
          "Change in inherited characteristics of a population over generations",
          "Movement to a new habitat",
          "Extinction of a species",
        ],
        1,
      ),
      "Change in inherited characteristics of a population over generations",
      ["Evolution acts on populations, not individuals.","It happens over many generations."],
    ),
    q1(
      "bio10a-eco-11",
      "standard",
      "A food web differs from a food chain because a food web:",
      mcq(
        [
          "Has only one feeding path",
          "Shows many linked feeding relationships and is more realistic",
          "Has no producers",
          "Only includes carnivores",
        ],
        1,
      ),
      "Shows many linked feeding relationships and is more realistic",
      ["Most organisms eat and are eaten by several species.","Removing one species affects many chains."],
    ),
    q1(
      "bio10a-eco-12",
      "standard",
      "Only a small percentage of energy passes to the next trophic level mainly because:",
      mcq(
        [
          "Energy is recycled",
          "Most energy is lost as heat through respiration and as waste",
          "Plants absorb all energy",
          "Carnivores sleep all day",
        ],
        1,
      ),
      "Most energy is lost as heat through respiration and as waste",
      ["Organisms use energy for life processes.","Heat cannot be recycled into the chain."],
    ),
    q1(
      "bio10a-eco-13",
      "standard",
      "Nutrient cycles such as the carbon and nitrogen cycles are important because they:",
      mcq(
        [
          "Destroy nutrients",
          "Recycle nutrients so they can be reused by living things",
          "Create new elements",
          "Stop decomposition",
        ],
        1,
      ),
      "Recycle nutrients so they can be reused by living things",
      ["Atoms of carbon and nitrogen are reused repeatedly.","Decomposers return nutrients to soil and air."],
    ),
    q1(
      "bio10a-eco-14",
      "standard",
      "The size of a population in an ecosystem is mainly determined by:",
      mcq(
        [
          "Only birth rate",
          "Birth rate, death rate, immigration, emigration and availability of resources",
          "The colour of the habitat",
          "The number of decomposers only",
        ],
        1,
      ),
      "Birth rate, death rate, immigration, emigration and availability of resources",
      ["Population grows when births + immigration exceed deaths + emigration.","Limited food and space set a carrying capacity."],
    ),
    q1(
      "bio10a-eco-15",
      "standard",
      "The maximum population an environment can sustain is called the:",
      mcq(
        ["Niche", "Carrying capacity", "Trophic level", "Habitat"],
        1,
      ),
      "Carrying capacity",
      ["Carrying capacity is set by resources like food, water and space.","Population may overshoot then fall back."],
    ),
    q1(
      "bio10a-eco-16",
      "standard",
      "A relationship where both organisms benefit is called:",
      mcq(
        ["Parasitism", "Mutualism", "Commensalism", "Predation"],
        1,
      ),
      "Mutualism",
      ["Both partners gain, e.g. bees and flowers.","Parasitism harms one partner."],
    ),
    q1(
      "bio10a-eco-17",
      "standard",
      "Natural selection was proposed by:",
      mcq(
        ["Gregor Mendel", "Charles Darwin", "Louis Pasteur", "Alexander Fleming"],
        1,
      ),
      "Charles Darwin",
      ["Darwin explained evolution through natural selection.","Mendel studied heredity; Pasteur and Fleming worked on microbes."],
    ),
    q1(
      "bio10a-eco-18",
      "standard",
      "A camel's hump storing fat is an example of:",
      mcq(
        ["A learned behaviour", "An adaptation for surviving in the desert", "A mutation only", "A food chain"],
        1,
      ),
      "An adaptation for surviving in the desert",
      ["The fat provides energy and water when food is scarce.","Adaptations improve survival and reproduction."],
    ),
    q1(
      "bio10a-eco-19",
      "standard",
      "Fossils provide evidence for evolution because they:",
      mcq(
        [
          "Show organisms never change",
          "Show that organisms have changed over long periods of time",
          "Prove all species appeared at once",
          "Are only found in one place",
        ],
        1,
      ),
      "Show that organisms have changed over long periods of time",
      ["Fossil sequences show gradual change.","Older fossils differ from newer ones."],
    ),
    q1(
      "bio10a-eco-20",
      "standard",
      "The formation of a new species when populations become isolated is called:",
      mcq(
        ["Mutation", "Speciation", "Adaptation", "Extinction"],
        1,
      ),
      "Speciation",
      ["Isolation stops gene flow between populations.","Each group then evolves differently."],
    ),
    q1(
      "bio10a-eco-21",
      "advanced",
      "In the savanna food web shown, which organism is a producer?",
      mcq(
        ["Grasshopper", "Lion", "Acacia tree", "Lizard"],
        2,
      ),
      "Acacia tree",
      ["Producers are green plants that photosynthesise.","Grass, shrub and tree are all producers here."],
      savannaWeb,
    ),
    q1(
      "bio10a-eco-22",
      "advanced",
      "If a pesticide kills most of the grasshoppers in the savanna food web, which organism is most directly affected besides grasshoppers themselves?",
      mcq(
        ["Acacia tree", "Lizard", "Eagle", "Grass"],
        1,
      ),
      "Lizard",
      ["Lizards eat grasshoppers, so they lose a food source.","The effect then spreads to predators of lizards."],
      savannaWeb,
    ),
    bq({
      key: "bio10a-eco-23",
      difficulty: "advanced",
      prompt:
        "In a food chain producer → herbivore → carnivore, 20 000 kJ of energy is available to the producer. Calculate the energy reaching the carnivore.",
      diagram: savannaWeb,
      answer: num(200, "kJ", 5),
      finalAnswer: "200 kJ",
      steps: [
        ["Herbivore gets 10% of 20 000 = 2 000 kJ.", "First transfer: producer to herbivore.", "M1"],
        ["Carnivore gets 10% of 2 000 = 200 kJ.", "Second transfer: herbivore to carnivore.", "M1 A1"],
      ],
    }),
    bq({
      key: "bio10a-eco-24",
      difficulty: "advanced",
      prompt:
        "Explain, with an example, how natural selection can lead to antibiotic resistance in bacteria.",
      answer: text([
        "variation some survive antibiotics reproduce resistant strain increases",
        "bacteria vary antibiotics kill susceptible resistant survive multiply",
      ]),
      finalAnswer:
        "Bacteria vary; those already resistant to an antibiotic survive while susceptible ones die; the resistant survivors reproduce, so resistance becomes more common — an example of natural selection.",
      steps: [
        ["A population of bacteria shows variation in resistance.", "Variation is the raw material for selection.", "B1"],
        ["The antibiotic kills susceptible bacteria; resistant ones survive.", "Selection favours the resistant individuals.", "M1"],
        ["Resistant bacteria reproduce, passing on resistance, so the population becomes more resistant.", "This is evolution by natural selection.", "A1"],
      ],
    }),
  ],
});

/* ================================================================== */
/* Strand export                                                        */
/* ================================================================== */

export const biology10ExpandA: StrandSeed = {
  slug: "coordination-reproduction-genetics-ecology",
  title: "Coordination, Reproduction, Genetics and Ecology",
  subStrands: [
    {
      slug: "coordination-and-response",
      title: "Coordination and Response",
      description:
        "How animals and plants detect stimuli and respond through nervous, hormonal and plant coordination, and how the body maintains a constant internal environment.",
      concepts: [nervousCoordination, hormoneHomeostasis],
    },
    {
      slug: "reproduction",
      title: "Reproduction",
      description:
        "Modes of reproduction in plants and animals, flowering plant reproduction, and the human reproductive system.",
      concepts: [reproductionModes, humanReproduction],
    },
    {
      slug: "genetics-ecology-and-evolution",
      title: "Genetics, Ecology and Evolution",
      description:
        "Heredity and inheritance, ecosystems and nutrient cycles, and evolution by natural selection.",
      concepts: [genetics, ecologyEvolution],
    },
  ],
};
