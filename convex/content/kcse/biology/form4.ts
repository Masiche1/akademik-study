import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 4 Biology — old 8-4-4 syllabus.
 * Covers: growth and development, support in plants/animals,
 * locomotion and movement, coordination and response, and
 * the environment and conservation. */

/* ------------------------------------------------------------------ */
/* Growth and development                                               */
/* ------------------------------------------------------------------ */

const growthDevelopment = makeConcept({
  slug: "growth-and-development",
  title: "Growth and development",
  summary:
    "Distinguish growth, development and differentiation; describe metamorphosis and hormonal control.",
  lesson: {
    objectives: [
      "Distinguish growth from development",
      "Describe incomplete and complete metamorphosis",
      "Explain hormonal control of development",
    ],
    explanation: [
      "Growth is a permanent increase in size (number or mass of cells); development is the progressive changes from fertilisation to maturity — including growth, differentiation and morphogenesis. Differentiation is the specialisation of cells into tissues with specific functions.",
      "Metamorphosis is a dramatic change in body form. Complete metamorphosis (butterfly, housefly): egg → larva → pupa → adult — larva looks completely different from adult. Incomplete metamorphosis (cockroach, locust): egg → nymph → adult — nymph resembles adult but lacks fully developed wings and reproductive organs.",
      "Hormonal control: in humans, growth hormone (GH) from the pituitary stimulates growth; thyroxine from the thyroid regulates metabolism; insulin and glucagon control blood glucose; oestrogen and testosterone drive puberty. In insects, ecdysone triggers moulting and juvenile hormone maintains larval stages.",
    ],
    keyFacts: [
      {
        title: "Growth",
        statement: "Permanent increase in size — measurable.",
      },
      {
        title: "Development",
        statement:
          "Progressive changes to maturity — growth + differentiation.",
      },
      {
        title: "Complete metamorphosis",
        statement: "Egg → larva → pupa → adult (butterfly).",
      },
      {
        title: "Incomplete metamorphosis",
        statement: "Egg → nymph → adult (cockroach).",
      },
      {
        title: "Growth hormone",
        statement: "GH from pituitary stimulates growth.",
      },
    ],
    workedExample: {
      problem: "Distinguish growth from development.",
      steps: [
        "Growth = increase in size only.",
        "Development = all changes leading to maturity, including differentiation.",
      ],
      answer:
        "Growth is increase in size; development includes growth plus differentiation and functional maturation.",
    },
    commonMistakes: [
      "Thinking growth and development are the same",
      "Confusing larva (complete metamorphosis) with nymph (incomplete)",
      "Thinking metamorphosis only occurs in insects — amphibians also undergo it",
    ],
    realLifeLink:
      "Understanding metamorphosis helps pest control — target the vulnerable larval stage.",
  },
  principles: [
    {
      kind: "definition",
      title: "Development",
      statement:
        "Progressive changes from fertilisation to maturity — includes growth and differentiation.",
    },
    {
      kind: "convention",
      title: "Metamorphosis types",
      statement: "Complete: egg-larva-pupa-adult. Incomplete: egg-nymph-adult.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bio-grow-01",
      difficulty: "foundation",
      prompt: "Distinguish between growth and development.",
      answer: {
        type: "text",
        accepted: [
          "growth = permanent increase in size; development = all progressive changes to maturity",
          "growth is size increase; development includes differentiation",
          "growth measurable; development includes functional maturation",
        ],
      },
      finalAnswer:
        "Growth is increase in size; development is all progressive changes to maturity.",
      steps: [
        s("Growth = size increase only.", "Define growth.", "M1"),
        s(
          "Development = growth + differentiation + maturation.",
          "Define development.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bio-grow-02",
      difficulty: "foundation",
      prompt: "Name the four stages of complete metamorphosis in a butterfly.",
      answer: {
        type: "text",
        accepted: [
          "egg, larva, pupa, adult",
          "egg → larva → pupa → adult",
          "egg-larva-pupa-adult",
        ],
      },
      finalAnswer: "Egg → larva → pupa → adult.",
      steps: [s("Four distinct stages.", "Stages.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-grow-03",
      difficulty: "standard",
      prompt:
        "How does incomplete metamorphosis differ from complete metamorphosis?",
      answer: {
        type: "text",
        accepted: [
          "incomplete has egg→nymph→adult (no pupa, nymph resembles adult); complete has egg→larva→pupa→adult",
          "incomplete skips pupa stage; nymph looks like small adult",
          "complete has pupa; incomplete has nymph instead",
        ],
      },
      finalAnswer:
        "Incomplete: egg-nymph-adult (no pupa). Complete: egg-larva-pupa-adult.",
      steps: [
        s(
          "Incomplete has three stages — nymph resembles adult.",
          "Define incomplete.",
          "M1",
        ),
        s(
          "Complete has four stages — larva is totally different from adult.",
          "Define complete.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bio-grow-04",
      difficulty: "standard",
      prompt: "What hormone controls human growth, and where is it produced?",
      answer: {
        type: "text",
        accepted: [
          "growth hormone (GH) from the pituitary gland",
          "GH from pituitary",
          "somatotrophin from anterior pituitary",
        ],
      },
      finalAnswer: "Growth hormone (GH) from the pituitary gland.",
      steps: [
        s("GH stimulates growth of bones and tissues.", "Hormone.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-grow-05",
      difficulty: "advanced",
      prompt: "Explain why insects must moult during growth.",
      answer: {
        type: "text",
        accepted: [
          "the exoskeleton cannot stretch — insects shed it and secrete a new larger one",
          "exoskeleton is rigid and non-elastic; moulting allows growth",
          "they shed the old exoskeleton to grow",
        ],
      },
      finalAnswer:
        "The rigid exoskeleton cannot expand — insects moult to grow.",
      steps: [
        s("Exoskeleton is rigid chitin — cannot stretch.", "Why moult.", "M1"),
        s(
          "Old exoskeleton splits; new larger one hardens underneath.",
          "Moulting process.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Support in plants and animals                                        */
/* ------------------------------------------------------------------ */

const support = makeConcept({
  slug: "support-in-plants-and-animals",
  title: "Support in plants and animals",
  summary:
    "Compare hydrostatic and turgor pressure in plants with endoskeletons and exoskeletons in animals.",
  lesson: {
    objectives: [
      "Describe hydrostatic and turgor pressure in plants",
      "Compare endoskeletons and exoskeletons",
      "Relate support systems to movement and protection",
    ],
    explanation: [
      "Plants use two support systems: hydrostatic pressure — water in vacuoles pushes cell walls outward (like a water balloon); and turgor pressure — the pressure of cell contents against the cell wall that keeps plants firm. Wilting occurs when turgor pressure drops (water loss).",
      "Animals have endoskeletons (internal skeleton — bones/cartilage, e.g. humans, vertebrates) or exoskeletons (external hard covering — chitin in insects, calcium carbonate in crustaceans). Endoskeletons grow with the animal; exoskeletons must be shed (moulted) for growth.",
      "Support systems also enable movement: muscles attach to bones (endoskeleton) or to the inner surface of the exoskeleton (arthropods). Both protect internal organs and provide attachment points for muscles.",
    ],
    keyFacts: [
      {
        title: "Hydrostatic pressure",
        statement: "Water in vacuoles pushes cell walls outward.",
      },
      {
        title: "Turgor pressure",
        statement: "Cell contents press against wall — keeps plant firm.",
      },
      {
        title: "Endoskeleton",
        statement: "Internal bones/cartilage — vertebrates.",
      },
      {
        title: "Exoskeleton",
        statement: "External hard covering — insects, crustaceans.",
      },
      {
        title: "Wilting",
        statement: "Loss of turgor pressure when water is scarce.",
      },
    ],
    workedExample: {
      problem: "Why does a plant wilt when not watered?",
      steps: [
        "Water loss → reduced turgor pressure.",
        "Cell walls lose outward pressure → plant droops.",
      ],
      answer: "Wilting is loss of turgor pressure from water loss.",
    },
    commonMistakes: [
      "Thinking plants have skeletons — they use pressure systems",
      "Confusing turgor (cell wall pressure) with osmotic pressure (membrane)",
      "Thinking exoskeletons grow — they must be shed",
    ],
    realLifeLink:
      "Wilting plants signal drought; turgor pressure explains why cut flowers need water.",
  },
  principles: [
    {
      kind: "definition",
      title: "Turgor pressure",
      statement:
        "The pressure of cell contents against the cell wall that maintains plant rigidity.",
    },
    {
      kind: "property",
      title: "Endoskeleton vs exoskeleton",
      statement:
        "Endoskeleton: internal, grows with animal. Exoskeleton: external, must be shed.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bio-support-01",
      difficulty: "foundation",
      prompt: "What is turgor pressure?",
      answer: {
        type: "text",
        accepted: [
          "pressure of cell contents against the cell wall",
          "pressure that keeps plant cells firm",
          "osmotic pressure on cell wall",
        ],
      },
      finalAnswer:
        "The pressure of cell contents against the cell wall that keeps plants firm.",
      steps: [s("It maintains plant rigidity.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-support-02",
      difficulty: "foundation",
      prompt: "Distinguish between endoskeleton and exoskeleton.",
      answer: {
        type: "text",
        accepted: [
          "endoskeleton is internal (bones); exoskeleton is external (chitin shell)",
          "internal skeleton vs external covering",
          "bones inside vs hard shell outside",
        ],
      },
      finalAnswer:
        "Endoskeleton = internal bones; exoskeleton = external hard covering.",
      steps: [s("Endoskeleton inside; exoskeleton outside.", "Compare.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-support-03",
      difficulty: "standard",
      prompt: "Why does a plant wilt when it loses water?",
      answer: {
        type: "text",
        accepted: [
          "loss of turgor pressure — cells no longer press against walls",
          "turgor drops → cells shrink → plant droops",
          "water loss reduces cell turgor",
        ],
      },
      finalAnswer:
        "Water loss reduces turgor pressure, so cells no longer press firmly against walls.",
      steps: [
        s("Turgor pressure depends on water in vacuoles.", "Cause.", "M1"),
        s("Less water → less turgor → wilting.", "Effect.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-support-04",
      difficulty: "standard",
      prompt: "Why must arthropods moult to grow?",
      answer: {
        type: "text",
        accepted: [
          "exoskeleton is rigid and cannot stretch — must shed and secrete new larger one",
          "rigid exoskeleton prevents growth; moulting allows it",
          "exoskeleton doesn't expand — shed for growth",
        ],
      },
      finalAnswer:
        "The rigid exoskeleton cannot expand — arthropods shed it to grow.",
      steps: [
        s("Exoskeleton is rigid chitin.", "Limitation.", "M1"),
        s("Moulting allows new larger exoskeleton to form.", "Solution.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-support-05",
      difficulty: "advanced",
      prompt: "Compare how plants and animals achieve support and movement.",
      answer: {
        type: "text",
        accepted: [
          "plants use turgor/hydrostatic pressure (no muscles); animals use skeletons + muscles",
          "plants: pressure; animals: skeleton-muscle system",
          "plants rely on cell pressure; animals on bones and muscles",
        ],
      },
      finalAnswer:
        "Plants use cell pressure for support (no true movement); animals use skeletons and muscles.",
      steps: [
        s(
          "Plants: hydrostatic/turgor pressure in cells.",
          "Plant support.",
          "M1",
        ),
        s(
          "Animals: endo/exoskeleton + muscles for support and movement.",
          "Animal support.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Locomotion and movement                                              */
/* ------------------------------------------------------------------ */

const locomotion = makeConcept({
  slug: "locomotion-and-movement",
  title: "Locomotion and movement",
  summary:
    "Describe modes of locomotion in animals and the mechanism of muscle contraction.",
  lesson: {
    objectives: [
      "Describe modes of locomotion in different animals",
      "Explain the sliding filament mechanism of muscle contraction",
      "Relate locomotion to habitat and survival",
    ],
    explanation: [
      "Locomotion is movement from one place to another. Modes include: walking/running (limbs), swimming (fins/limbs — fish, amphibians), flying (wings — insects, birds, bats), slithering (snakes — friction against ground), and peristalsis (earthworms — muscular waves). Each is adapted to the organism's habitat.",
      "Muscle contraction uses the sliding filament mechanism: muscle fibres contain actin (thin) and myosin (thick) filaments. When a nerve impulse arrives, calcium ions are released, myosin heads bind to actin, pull the filaments past each other (power stroke), and ATP is hydrolysed to detach and reset. This shortens the sarcomere and contracts the muscle.",
      "Locomotion serves survival: finding food, escaping predators, migrating to favourable conditions, and reproduction. It requires energy (ATP), coordinated nervous control, and a skeleton or hydrostatic skeleton to push against.",
    ],
    keyFacts: [
      {
        title: "Locomotion modes",
        statement: "Walking, swimming, flying, slithering, peristalsis.",
      },
      {
        title: "Sliding filament",
        statement: "Myosin pulls actin filaments — sarcomere shortens.",
      },
      {
        title: "Muscle proteins",
        statement: "Actin (thin) and myosin (thick) filaments.",
      },
      {
        title: "Energy source",
        statement: "ATP powers cross-bridge cycling.",
      },
      {
        title: "Nervous control",
        statement: "Motor neurons trigger calcium release.",
      },
    ],
    workedExample: {
      problem: "What happens during muscle contraction at the molecular level?",
      steps: [
        "Nerve impulse → Ca²⁺ release.",
        "Myosin heads bind actin → pull → sarcomere shortens.",
      ],
      answer:
        "Actin and myosin filaments slide past each other, shortening the sarcomere.",
    },
    commonMistakes: [
      "Thinking muscles push — they only pull (contract)",
      "Confusing actin (thin) with myosin (thick)",
      "Forgetting ATP is required for both contraction and relaxation",
    ],
    realLifeLink:
      "Athletes train muscle efficiency; astronauts lose muscle mass in microgravity — both illustrate the use-it-or-lose-it principle.",
  },
  principles: [
    {
      kind: "law",
      title: "Sliding filament mechanism",
      statement:
        "Myosin heads bind actin and pull filaments — sarcomere shortens.",
    },
    {
      kind: "definition",
      title: "Locomotion",
      statement: "Movement of an organism from one place to another.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bio-loco-01",
      difficulty: "foundation",
      prompt: "Define locomotion.",
      answer: {
        type: "text",
        accepted: [
          "movement of an organism from one place to another",
          "self-movement",
          "movement for survival",
        ],
      },
      finalAnswer: "Movement of an organism from one place to another.",
      steps: [s("It involves whole-body movement.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-loco-02",
      difficulty: "foundation",
      prompt: "Name the two protein filaments involved in muscle contraction.",
      answer: {
        type: "text",
        accepted: ["actin and myosin", "actin, myosin"],
      },
      finalAnswer: "Actin and myosin.",
      steps: [s("Thin = actin; thick = myosin.", "Filaments.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-loco-03",
      difficulty: "standard",
      prompt: "Describe the sliding filament mechanism of muscle contraction.",
      answer: {
        type: "text",
        accepted: [
          "myosin heads bind to actin and pull filaments past each other — sarcomere shortens",
          "myosin pulls actin filaments inward using ATP",
          "cross-bridge cycling shortens sarcomeres",
        ],
      },
      finalAnswer:
        "Myosin heads bind actin and pull filaments past each other, shortening the sarcomere.",
      steps: [
        s("Calcium triggers myosin-actin binding.", "Trigger.", "M1"),
        s("Myosin pulls actin — sarcomere shortens.", "Mechanism.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-loco-04",
      difficulty: "standard",
      prompt:
        "Give three different modes of locomotion and an example animal for each.",
      answer: {
        type: "text",
        accepted: [
          "walking (human), swimming (fish), flying (bird)",
          "running, swimming, flying — any three with examples",
          "slithering (snake), swimming (fish), flying (bat)",
        ],
      },
      finalAnswer:
        "Any three: walking/running, swimming, flying, slithering, peristalsis.",
      steps: [
        s("Modes vary by habitat.", "Recognise modes.", "M1"),
        s("Examples show adaptation.", "Match animals.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-loco-05",
      difficulty: "advanced",
      prompt:
        "Why do muscles only pull and not push? How do antagonistic muscles work?",
      answer: {
        type: "text",
        accepted: [
          "muscles contract (shorten) only — antagonistic pairs work oppositely (biceps flexes, triceps extends)",
          "muscles can only contract; antagonistic pairs provide opposing movements",
          "biceps pulls forearm up; triceps pulls it down",
        ],
      },
      finalAnswer:
        "Muscles only contract; antagonistic pairs provide opposing movements (biceps/triceps).",
      steps: [
        s("Muscle fibres only shorten.", "Limitation.", "M1"),
        s(
          "Antagonistic pairs work oppositely — one contracts while other relaxes.",
          "Mechanism.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Coordination and response                                             */
/* ------------------------------------------------------------------ */

const coordination = makeConcept({
  slug: "coordination-and-response",
  title: "Coordination and response",
  summary:
    "Describe the nervous and hormonal coordination systems and compare their speed and duration.",
  lesson: {
    objectives: [
      "Compare nervous and hormonal coordination",
      "Describe the reflex arc",
      "Explain how the endocrine system regulates body functions",
    ],
    explanation: [
      "Coordination and response allow organisms to react to stimuli. Nervous coordination uses neurons — fast (milliseconds), short-lived, specific to target cells. Hormonal coordination uses endocrine glands secreting hormones into the blood — slow (seconds to hours), widespread, longer-lasting effects.",
      "The reflex arc is the simplest nervous pathway: receptor → sensory neuron → relay neuron (spinal cord) → motor neuron → effector. It produces rapid, automatic responses without conscious thought — e.g. pulling your hand from a hot object.",
      "Key endocrine glands: pituitary (master gland — GH, TSH, ACTH), thyroid (thyroxine — metabolism), pancreas (insulin/glucagon — blood glucose), adrenal (adrenaline — fight or flight), ovaries/testes (sex hormones). Hormones bind to target cells with specific receptors.",
    ],
    keyFacts: [
      {
        title: "Nervous system",
        statement: "Fast, specific, short-lived — neurons.",
      },
      {
        title: "Hormonal system",
        statement: "Slow, widespread, longer-lasting — glands.",
      },
      {
        title: "Reflex arc",
        statement: "Receptor → sensory → relay → motor → effector.",
      },
      {
        title: "Pituitary",
        statement: "Master gland — controls other endocrine glands.",
      },
      {
        title: "Insulin/glucagon",
        statement: "Pancreas regulates blood glucose — antagonistic pair.",
      },
    ],
    workedExample: {
      problem: "Describe the reflex arc pathway.",
      steps: [
        "Stimulus → receptor → sensory neuron → spinal cord → motor neuron → effector → response.",
      ],
      answer:
        "Receptor → sensory neuron → relay neuron → motor neuron → effector.",
    },
    commonMistakes: [
      "Thinking hormones act faster than nerves — nerves are much faster",
      "Forgetting the relay neuron in the spinal cord",
      "Confusing endocrine (ductless) with exocrine (ducted) glands",
    ],
    realLifeLink:
      "Adrenaline gives the fight-or-flight response; insulin treats diabetes; reflexes protect us from harm.",
  },
  principles: [
    {
      kind: "definition",
      title: "Coordination and response",
      statement:
        "The ability of organisms to detect stimuli and react appropriately.",
    },
    {
      kind: "convention",
      title: "Reflex arc",
      statement:
        "Receptor → sensory neuron → relay neuron → motor neuron → effector.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bio-coord-01",
      difficulty: "foundation",
      prompt: "Compare nervous and hormonal coordination.",
      answer: {
        type: "text",
        accepted: [
          "nervous: fast, specific, short-lived; hormonal: slow, widespread, long-lasting",
          "nerves fast; hormones slow but longer-lasting",
          "neurons vs glands — speed and duration differ",
        ],
      },
      finalAnswer:
        "Nervous is fast and specific; hormonal is slower but longer-lasting and widespread.",
      steps: [
        s("Nervous: fast, targeted.", "Nervous.", "M1"),
        s("Hormonal: slow, widespread, sustained.", "Hormonal.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-coord-02",
      difficulty: "foundation",
      prompt: "Name the components of a reflex arc in order.",
      answer: {
        type: "text",
        accepted: [
          "receptor, sensory neuron, relay neuron, motor neuron, effector",
          "receptor → sensory → relay → motor → effector",
          "stimulus-receptor-neuron-neuron-effector-response",
        ],
      },
      finalAnswer:
        "Receptor → sensory neuron → relay neuron → motor neuron → effector.",
      steps: [s("Five components in sequence.", "Order.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-coord-03",
      difficulty: "standard",
      prompt:
        "What is the role of insulin and glucagon in blood glucose regulation?",
      answer: {
        type: "text",
        accepted: [
          "insulin lowers blood glucose; glucagon raises it — antagonistic pair",
          "insulin decreases glucose; glucagon increases it",
          "antagonistic hormones regulating blood sugar",
        ],
      },
      finalAnswer:
        "Insulin lowers blood glucose; glucagon raises it — antagonistic pair.",
      steps: [
        s("Insulin: glucose → glycogen (lowers).", "Insulin.", "M1"),
        s("Glucagon: glycogen → glucose (raises).", "Glucagon.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-coord-04",
      difficulty: "standard",
      prompt: "Why are reflex actions faster than voluntary actions?",
      answer: {
        type: "text",
        accepted: [
          "reflex arc bypasses the brain — response generated in spinal cord",
          "reflexes don't reach conscious brain — faster pathway",
          "spinal cord processes reflex without brain involvement",
        ],
      },
      finalAnswer:
        "Reflexes bypass the brain — the spinal cord generates the response directly.",
      steps: [
        s("Reflex arc stays in spinal cord.", "Pathway.", "M1"),
        s("No conscious processing needed.", "Speed advantage.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-coord-05",
      difficulty: "advanced",
      prompt:
        "Explain how negative feedback maintains homeostasis using blood glucose as an example.",
      answer: {
        type: "text",
        accepted: [
          "high glucose → insulin → glucose stored → glucose falls → insulin stops; low glucose → glucagon → glucose released → glucose rises",
          "insulin/glucagon antagonistic pair maintains glucose within range",
          "feedback loop: detect deviation → hormone response → restore balance",
        ],
      },
      finalAnswer:
        "Antagonistic hormones (insulin/glucagon) maintain blood glucose within a narrow range via negative feedback.",
      steps: [
        s("High glucose → insulin lowers it.", "Negative feedback high.", "M1"),
        s("Low glucose → glucagon raises it.", "Negative feedback low.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Environment and conservation                                         */
/* ------------------------------------------------------------------ */

const environment = makeConcept({
  slug: "environment-and-conservation",
  title: "Environment and conservation",
  summary:
    "Describe human impact on the environment, pollution types, and conservation strategies.",
  lesson: {
    objectives: [
      "Identify types of environmental pollution",
      "Explain the greenhouse effect and global warming",
      "Describe conservation strategies",
    ],
    explanation: [
      "Human activities pollute air (vehicle emissions, industrial smoke), water (sewage, industrial effluent, agrochemicals), and land (solid waste, deforestation). Air pollution causes respiratory diseases and acid rain; water pollution kills aquatic life; deforestation reduces biodiversity and increases CO₂.",
      "The greenhouse effect: greenhouse gases (CO₂, methane, water vapour) trap heat in the atmosphere. Enhanced greenhouse effect from burning fossil fuels causes global warming — rising temperatures, melting ice caps, sea level rise, extreme weather.",
      "Conservation strategies: reduce/reuse/recycle waste; plant trees (carbon sinks); use renewable energy; protect endangered species (national parks, CITES); sustainable agriculture; environmental laws and education. The 3Rs (reduce, reuse, recycle) are fundamental.",
    ],
    keyFacts: [
      {
        title: "Air pollution",
        statement: "CO₂, SO₂, particulates — respiratory disease, acid rain.",
      },
      {
        title: "Water pollution",
        statement: "Sewage, effluent, agrochemicals — kills aquatic life.",
      },
      {
        title: "Greenhouse effect",
        statement: "GHGs trap heat — enhanced by fossil fuels → warming.",
      },
      {
        title: "Conservation",
        statement: "3Rs, reforestation, renewable energy, protected areas.",
      },
      {
        title: "Biodiversity",
        statement: "Variety of life — threatened by habitat loss.",
      },
    ],
    workedExample: {
      problem: "What is the greenhouse effect?",
      steps: [
        "GHGs absorb outgoing IR radiation → trap heat → warm atmosphere.",
      ],
      answer:
        "Greenhouse gases trap heat from the sun, warming the atmosphere.",
    },
    commonMistakes: [
      "Confusing the natural greenhouse effect (essential) with enhanced (harmful)",
      "Thinking pollution only affects distant places — it's local too",
      "Forgetting that deforestation both reduces CO₂ absorption AND releases stored carbon",
    ],
    realLifeLink:
      "Kenya's Vision 2030 includes environmental conservation; community tree planting combats climate change.",
  },
  principles: [
    {
      kind: "definition",
      title: "Greenhouse effect",
      statement:
        "Greenhouse gases trap outgoing infrared radiation, warming the atmosphere.",
    },
    {
      kind: "principle",
      title: "Conservation",
      statement:
        "Reduce, reuse, recycle; protect habitats; use sustainable practices.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bio-env-01",
      difficulty: "foundation",
      prompt: "What is the greenhouse effect?",
      answer: {
        type: "text",
        accepted: [
          "greenhouse gases trap heat from the sun, warming the atmosphere",
          "GHGs absorb outgoing IR radiation → warming",
          "heat trapped by atmospheric gases",
        ],
      },
      finalAnswer:
        "Greenhouse gases trap outgoing heat radiation, warming the atmosphere.",
      steps: [s("Natural process — essential for life.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-env-02",
      difficulty: "foundation",
      prompt: "Name three types of environmental pollution.",
      answer: {
        type: "text",
        accepted: [
          "air, water and land pollution",
          "air pollution, water pollution, soil pollution",
          "atmospheric, aquatic and terrestrial pollution",
        ],
      },
      finalAnswer: "Air, water and land (soil) pollution.",
      steps: [s("Three main categories.", "Types.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-env-03",
      difficulty: "standard",
      prompt: "Explain how deforestation contributes to global warming.",
      answer: {
        type: "text",
        accepted: [
          "trees absorb CO₂ — cutting them reduces absorption AND releases stored carbon when burned",
          "less CO₂ absorption + released carbon from burning → more CO₂ in atmosphere",
          "deforestation reduces carbon sinks and releases CO₂",
        ],
      },
      finalAnswer:
        "Deforestation reduces CO₂ absorption and releases stored carbon, increasing atmospheric CO₂.",
      steps: [
        s("Trees are carbon sinks.", "Sink loss.", "M1"),
        s("Burning releases stored carbon.", "Source addition.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-bio-env-04",
      difficulty: "standard",
      prompt: "What are the 3Rs of waste management?",
      answer: {
        type: "text",
        accepted: [
          "reduce, reuse, recycle",
          "reduce reuse recycle",
          "the three Rs",
        ],
      },
      finalAnswer: "Reduce, reuse, recycle.",
      steps: [s("Three principles in order.", "3Rs.", "B1")],
    }),
    vq({
      key: "kcse-f4-bio-env-05",
      difficulty: "advanced",
      prompt:
        "Describe two conservation strategies for protecting biodiversity.",
      answer: {
        type: "text",
        accepted: [
          "establish protected areas (national parks); enforce wildlife laws (CITES); restore habitats",
          "protected areas and anti-poaching laws",
          "habitat protection and species conservation programmes",
        ],
      },
      finalAnswer:
        "Protected areas (national parks) and enforcement of wildlife protection laws.",
      steps: [
        s("Protected areas preserve habitats.", "Strategy one.", "M1"),
        s("Laws like CITES prevent over-exploitation.", "Strategy two.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 4 Biology seed, kept separate from CBE grades. */
export const kcseBiologyForm4: GradeSeed = {
  subject: "kcse-biology",
  grade: 4,
  strands: [
    {
      slug: "reproduction-and-heredity",
      title: "Reproduction and Heredity",
      subStrands: [
        {
          slug: "growth-and-development",
          title: "Growth and development",
          description:
            "Growth vs development, metamorphosis and hormonal control.",
          concepts: [growthDevelopment],
        },
      ],
    },
    {
      slug: "support-and-movement",
      title: "Support and Movement",
      subStrands: [
        {
          slug: "support-in-plants-and-animals",
          title: "Support in plants and animals",
          description: "Hydrostatic/turgor pressure vs endo/exoskeletons.",
          concepts: [support],
        },
        {
          slug: "locomotion-and-movement",
          title: "Locomotion and movement",
          description: "Modes of locomotion and muscle contraction mechanism.",
          concepts: [locomotion],
        },
      ],
    },
    {
      slug: "coordination-and-response",
      title: "Coordination and Response",
      subStrands: [
        {
          slug: "coordination-and-response",
          title: "Coordination and response",
          description:
            "Nervous vs hormonal systems, reflex arc and homeostasis.",
          concepts: [coordination],
        },
      ],
    },
    {
      slug: "ecology-and-conservation",
      title: "Ecology and Conservation",
      subStrands: [
        {
          slug: "environment-and-conservation",
          title: "Environment and conservation",
          description:
            "Pollution, greenhouse effect and conservation strategies.",
          concepts: [environment],
        },
      ],
    },
  ],
};
