import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcsePhysF3ExpandA } from "./form3_expand_a.ts";
import { kcsePhysF3ExpandB } from "./form3_expand_b.ts";

/* KCSE Form 3 Physics — old 8-4-4 syllabus.
 * Covers: electricity (charge, current, voltage, resistance, circuits),
 * magnetism and electromagnetism, wave phenomena (reflection,
 * refraction, diffraction), lenses and image formation, and moments. */

/* ------------------------------------------------------------------ */
/* Electricity: charge, current and voltage                            */
/* ------------------------------------------------------------------ */

const electricCharge = makeConcept({
  slug: "electric-charge-and-current",
  title: "Electric charge, current and voltage",
  summary:
    "Distinguish conductors and insulators, define current, voltage and resistance, and describe how ammeters and voltmeters are connected.",
  lesson: {
    objectives: [
      "Distinguish conductors from insulators",
      "Define electric current, voltage and charge",
      "Describe correct connection of ammeters and voltmeters",
    ],
    explanation: [
      "Electric charge comes in two types: positive (protons) and negative (electrons). Like charges repel; unlike charges attract. Current is the flow of electric charge — conventionally the flow of positive charge from positive to negative terminal, though electrons actually move the other way.",
      "Current I is measured in amperes (A) and equals charge Q divided by time t: I = Q/t. Voltage (potential difference) V is the energy per unit charge that drives the current — measured in volts (V) with a voltmeter. Resistance R opposes current flow and is measured in ohms (Ω).",
      "An ammeter measures current and is connected in series (so all current passes through it) — it has very low resistance. A voltmeter measures voltage and is connected in parallel across the component — it has very high resistance so it draws minimal current.",
    ],
    keyFacts: [
      {
        title: "Current",
        statement:
          "I = Q/t; measured in amperes; flows positive → negative (conventional).",
      },
      {
        title: "Voltage",
        statement: "Energy per unit charge; measured in volts; drives current.",
      },
      {
        title: "Resistance",
        statement: "Opposition to current; measured in ohms (Ω).",
      },
      {
        title: "Ammeter",
        statement: "Series connection; low resistance.",
      },
      {
        title: "Voltmeter",
        statement: "Parallel connection; high resistance.",
      },
    ],
    workedExample: {
      problem:
        "A charge of 60 C flows through a wire in 30 s. Calculate the current.",
      steps: ["I = Q/t = 60/30 = 2 A."],
      answer: "I = 2 A.",
    },
    commonMistakes: [
      "Connecting an ammeter in parallel — it would short-circuit the component",
      "Connecting a voltmeter in series — it would break the circuit",
      "Thinking electrons flow from positive to negative — conventional current does",
    ],
    realLifeLink:
      "Your home's wiring uses these exact principles — ammeters in series, voltmeters across appliances, fuses as safety resistors.",
  },
  principles: [
    {
      kind: "formula",
      title: "Current",
      statement: "I = Q/t (current = charge ÷ time).",
    },
    {
      kind: "convention",
      title: "Meter connections",
      statement:
        "Ammeter in series (low resistance); voltmeter in parallel (high resistance).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-phys-elec-01",
      difficulty: "foundation",
      prompt: "What is electric current?",
      answer: {
        type: "text",
        accepted: [
          "the flow of electric charge",
          "rate of flow of charge",
          "flow of electrons through a conductor",
        ],
      },
      finalAnswer: "The flow (rate of flow) of electric charge.",
      steps: [s("Current is charge flow per unit time.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f3-phys-elec-02",
      difficulty: "foundation",
      prompt: "How is an ammeter connected in a circuit?",
      answer: {
        type: "mcq",
        options: ["In parallel", "In series", "Across the battery", "Anywhere"],
        correctIndex: 1,
      },
      finalAnswer: "In series.",
      steps: [
        s(
          "Series so all current passes through it; it has low resistance.",
          "Meter connection rule.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-phys-elec-03",
      difficulty: "standard",
      prompt:
        "A charge of 120 C passes through a wire in 60 s. Calculate the current.",
      answer: { type: "numeric", value: 2, unit: "A" },
      finalAnswer: "I = 2 A.",
      steps: [
        s("I = Q/t = 120/60.", "Apply current formula.", "M1"),
        s("I = 2 A.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-elec-04",
      difficulty: "standard",
      prompt: "Why does a voltmeter have very high resistance?",
      answer: {
        type: "text",
        accepted: [
          "so it draws minimal current and doesn't affect the circuit",
          "high resistance prevents current flowing through it",
          "to measure voltage without disturbing the circuit",
        ],
      },
      finalAnswer:
        "High resistance ensures it draws minimal current, leaving the circuit unaffected.",
      steps: [
        s(
          "It is connected across a component; high resistance keeps it from drawing significant current.",
          "Reason for high resistance.",
          "M1",
        ),
        s("This gives an accurate voltage reading.", "Purpose.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-elec-05",
      difficulty: "advanced",
      prompt:
        "Explain why electrons actually move from negative to positive terminal, yet conventional current is said to flow positive to negative.",
      answer: {
        type: "text",
        accepted: [
          "conventional current assumes positive charge flow for historical reasons; electrons are negative and move opposite to it",
          "conventional current direction was chosen before electron discovery; electrons flow negative → positive",
          "historical convention; electron flow is opposite",
        ],
      },
      finalAnswer:
        "Conventional current is a historical convention assuming positive charge flow; electrons actually move negative → positive.",
      steps: [
        s(
          "Before electrons were discovered, current was defined as positive charge flow.",
          "Historical reason.",
          "M1",
        ),
        s(
          "Electrons are negative, so they physically move from negative to positive terminal — opposite to conventional current.",
          "Actual electron flow.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Ohm's law and circuits                                               */
/* ------------------------------------------------------------------ */

const ohmsLaw = makeConcept({
  slug: "ohms-law-and-circuits",
  title: "Ohm's law and circuits",
  summary:
    "Apply Ohm's law, calculate resistance in series and parallel circuits, and analyse cells and potential difference.",
  lesson: {
    objectives: [
      "State and apply Ohm's law",
      "Calculate total resistance in series and parallel circuits",
      "Distinguish cells in series and parallel",
    ],
    explanation: [
      "Ohm's law states that current through a conductor is directly proportional to the potential difference across it, provided temperature is constant: V = IR. Resistance R = V/I — a resistor's resistance is constant if it obeys Ohm's law.",
      "In series circuits, current is the same everywhere; total resistance is the sum: R_total = R₁ + R₂ + ... In parallel circuits, voltage is the same across each branch; total resistance is found from 1/R_total = 1/R₁ + 1/R₂ + ... — parallel resistance is always less than the smallest individual resistance.",
      "Cells can be connected in series (voltages add — e.g. two 1.5 V cells give 3 V) or parallel (voltage stays the same but current capacity increases). A cell's e.m.f. is the total energy per unit charge it provides.",
    ],
    keyFacts: [
      {
        title: "Ohm's law",
        statement: "V = IR; R = V/I; current proportional to voltage.",
      },
      {
        title: "Series resistance",
        statement: "R_total = R₁ + R₂ + R₃ + ...",
      },
      {
        title: "Parallel resistance",
        statement: "1/R_total = 1/R₁ + 1/R₂ + ...",
      },
      {
        title: "Cells in series",
        statement: "Voltages add; same current.",
      },
      {
        title: "Cells in parallel",
        statement: "Voltage same; currents add.",
      },
    ],
    workedExample: {
      problem:
        "Two 4 Ω resistors are connected in parallel. Find the total resistance.",
      steps: [
        "1/R = 1/4 + 1/4 = 1/2 → R = 2 Ω.",
        "Parallel resistance is less than either resistor.",
      ],
      answer: "R_total = 2 Ω.",
    },
    commonMistakes: [
      "Adding resistances in parallel as if in series",
      "Thinking current splits in series — it is the same everywhere",
      "Forgetting that parallel resistance is always less than the smallest resistor",
    ],
    realLifeLink:
      "Household circuits are parallel — each appliance gets full voltage and operates independently.",
  },
  principles: [
    {
      kind: "law",
      title: "Ohm's law",
      statement:
        "Current is directly proportional to potential difference at constant temperature: V = IR.",
    },
    {
      kind: "formula",
      title: "Circuit rules",
      statement: "Series: R_total = ΣR. Parallel: 1/R_total = Σ(1/R).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-phys-ohm-01",
      difficulty: "foundation",
      prompt: "State Ohm's law.",
      answer: {
        type: "text",
        accepted: [
          "current is directly proportional to potential difference at constant temperature",
          "V = IR",
          "current ∝ voltage (constant temperature)",
        ],
      },
      finalAnswer:
        "Current is directly proportional to potential difference at constant temperature (V = IR).",
      steps: [s("V/I = constant = R.", "State the law.", "B1")],
    }),
    vq({
      key: "kcse-f3-phys-ohm-02",
      difficulty: "foundation",
      prompt: "A resistor has V = 12 V and I = 3 A. Find its resistance.",
      answer: { type: "numeric", value: 4, unit: "Ω" },
      finalAnswer: "R = 4 Ω.",
      steps: [
        s("R = V/I = 12/3 = 4 Ω.", "Apply Ohm's law.", "M1"),
        s("R = 4 Ω.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-ohm-03",
      difficulty: "standard",
      prompt:
        "Three 6 Ω resistors are connected in series. Find the total resistance.",
      answer: { type: "numeric", value: 18, unit: "Ω" },
      finalAnswer: "R_total = 18 Ω.",
      steps: [
        s("Series: R_total = 6 + 6 + 6 = 18 Ω.", "Sum resistances.", "M1"),
        s("R_total = 18 Ω.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-ohm-04",
      difficulty: "standard",
      prompt:
        "Two 12 Ω resistors are connected in parallel. Find the total resistance.",
      answer: { type: "numeric", value: 6, unit: "Ω" },
      finalAnswer: "R_total = 6 Ω.",
      steps: [
        s(
          "1/R = 1/12 + 1/12 = 2/12 = 1/6 → R = 6 Ω.",
          "Apply parallel formula.",
          "M1",
        ),
        s("R_total = 6 Ω.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-ohm-05",
      difficulty: "advanced",
      prompt:
        "Two cells of e.m.f. 1.5 V each are connected (a) in series and (b) in parallel. State the total voltage in each case.",
      answer: {
        type: "text",
        accepted: [
          "series: 3 V; parallel: 1.5 V",
          "series 3V, parallel 1.5V",
          "3 V in series, 1.5 V in parallel",
        ],
      },
      finalAnswer: "Series: 3 V; parallel: 1.5 V.",
      steps: [
        s("Series: voltages add → 1.5 + 1.5 = 3 V.", "Series cells.", "M1"),
        s(
          "Parallel: voltage stays the same → 1.5 V (currents add).",
          "Parallel cells.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Magnetism and electromagnetism                                       */
/* ------------------------------------------------------------------ */

const magnetism = makeConcept({
  slug: "magnetism-and-electromagnetism",
  title: "Magnetism and electromagnetism",
  summary:
    "Describe magnetic fields, the motor effect, electromagnets and electromagnetic induction.",
  lesson: {
    objectives: [
      "Describe the magnetic field around a bar magnet and current-carrying wire",
      "Explain the motor effect (force on a current in a magnetic field)",
      "Describe electromagnetic induction and its applications",
    ],
    explanation: [
      "A magnet has north and south poles; like poles repel, unlike attract. The magnetic field is strongest near the poles and is represented by field lines running from north to south outside the magnet. A current-carrying wire also produces a circular magnetic field around it — this is the basis of electromagnets.",
      "The motor effect: a current-carrying conductor in a magnetic field experiences a force. Fleming's left-hand rule predicts the direction — field (First finger), Current (Second finger), Motion/Force (Thumb). This is how electric motors work.",
      "Electromagnetic induction is the generation of an induced e.m.f. when a conductor cuts magnetic field lines — discovered by Faraday. It requires relative motion between the conductor and the field. Applications: generators (mechanical → electrical energy), transformers, and induction cookers.",
    ],
    keyFacts: [
      {
        title: "Magnetic poles",
        statement:
          "Like poles repel; unlike attract; field lines N → S outside magnet.",
      },
      {
        title: "Motor effect",
        statement: "Force on current-carrying conductor in a magnetic field.",
      },
      {
        title: "Fleming's left-hand rule",
        statement: "Field, Current, Motion — for force direction.",
      },
      {
        title: "Electromagnetic induction",
        statement:
          "Induced e.m.f. when conductor cuts field lines — needs relative motion.",
      },
      {
        title: "Applications",
        statement: "Motors, generators, transformers, induction cookers.",
      },
    ],
    workedExample: {
      problem: "What is required for electromagnetic induction to occur?",
      steps: [
        "A conductor must cut magnetic field lines.",
        "Relative motion between conductor and field is essential.",
      ],
      answer: "Relative motion between conductor and magnetic field.",
    },
    commonMistakes: [
      "Thinking induction works without motion — relative movement is required",
      "Confusing motor effect (electrical → mechanical) with induction (mechanical → electrical)",
      "Forgetting Fleming's left-hand rule uses conventional current direction",
    ],
    realLifeLink:
      "Generators in power stations use induction; your phone charger contains a transformer; induction cookers heat pots without flames.",
  },
  principles: [
    {
      kind: "law",
      title: "Faraday's law",
      statement:
        "An induced e.m.f. is produced when a conductor cuts magnetic field lines.",
    },
    {
      kind: "convention",
      title: "Fleming's left-hand rule",
      statement:
        "First finger = Field, Second finger = Current, Thumb = Motion (force direction).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-phys-mag-01",
      difficulty: "foundation",
      prompt:
        "What happens when two north poles of magnets are brought together?",
      answer: {
        type: "mcq",
        options: ["They attract", "They repel", "Nothing", "They cancel"],
        correctIndex: 1,
      },
      finalAnswer: "They repel.",
      steps: [s("Like poles repel.", "Pole rule.", "B1")],
    }),
    vq({
      key: "kcse-f3-phys-mag-02",
      difficulty: "foundation",
      prompt: "What is the motor effect?",
      answer: {
        type: "text",
        accepted: [
          "force experienced by a current-carrying conductor in a magnetic field",
          "a current in a magnetic field experiences a force",
          "force on conductor due to current and magnetic field",
        ],
      },
      finalAnswer:
        "The force on a current-carrying conductor placed in a magnetic field.",
      steps: [
        s("It requires both current and magnetic field.", "Definition.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-mag-03",
      difficulty: "standard",
      prompt:
        "State the condition necessary for electromagnetic induction to occur.",
      answer: {
        type: "text",
        accepted: [
          "relative motion between conductor and magnetic field lines",
          "conductor must cut magnetic field lines",
          "motion cutting through magnetic field",
        ],
      },
      finalAnswer:
        "Relative motion between the conductor and magnetic field lines.",
      steps: [
        s(
          "Faraday's law: e.m.f. induced only when field lines are cut.",
          "State the condition.",
          "M1",
        ),
        s("Motion must be relative to the field.", "Clarify.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-mag-04",
      difficulty: "standard",
      prompt: "Name one application of electromagnetic induction.",
      answer: {
        type: "text",
        accepted: [
          "generator",
          "dynamo",
          "transformer",
          "induction cooker",
          "electric motor",
        ],
      },
      finalAnswer: "Generator / transformer / induction cooker.",
      steps: [
        s(
          "Generators convert mechanical to electrical energy via induction.",
          "Application.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-phys-mag-05",
      difficulty: "advanced",
      prompt:
        "Using Fleming's left-hand rule, explain how to find the direction of force on a current-carrying wire in a magnetic field.",
      answer: {
        type: "text",
        accepted: [
          "First finger = Field direction, Second finger = Current direction, Thumb = Force/Motion direction",
          "point fingers: field first, current second; thumb gives force",
          "field, current, motion — thumb shows force",
        ],
      },
      finalAnswer:
        "First finger = field, second finger = current, thumb = force direction.",
      steps: [
        s(
          "Hold left hand: first finger points in field direction (N→S), second finger in current direction.",
          "Set the fingers.",
          "M1",
        ),
        s(
          "Thumb points in the direction of the force.",
          "Read the thumb.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Wave phenomena                                                       */
/* ------------------------------------------------------------------ */

const wavePhenomena = makeConcept({
  slug: "reflection-refraction-diffraction",
  title: "Reflection, refraction and diffraction",
  summary:
    "Describe how waves reflect, refract and diffract, and apply Snell's law to refraction problems.",
  lesson: {
    objectives: [
      "State the laws of reflection and refraction",
      "Explain diffraction and the factors affecting it",
      "Apply Snell's law to calculate angles of refraction",
    ],
    explanation: [
      "Reflection: waves bounce off a surface. The angle of incidence equals the angle of reflection, both measured from the normal. This applies to light, sound and all waves.",
      "Refraction: waves change speed and direction when crossing between media of different optical densities. Light slows down entering a denser medium (e.g. air → water) and bends toward the normal; it speeds up leaving and bends away. Snell's law: n₁ sin θ₁ = n₂ sin θ₂, where n is the refractive index.",
      "Diffraction is the spreading of waves as they pass through a gap or around an obstacle. The effect is greatest when the gap size is comparable to the wavelength. Sound diffracts easily (long wavelengths); light diffracts only through very small gaps.",
    ],
    keyFacts: [
      {
        title: "Laws of reflection",
        statement:
          "Angle of incidence = angle of reflection, measured from normal.",
      },
      {
        title: "Refraction",
        statement:
          "Bending due to speed change; toward normal entering denser medium.",
      },
      {
        title: "Snell's law",
        statement: "n₁ sin θ₁ = n₂ sin θ₂.",
      },
      {
        title: "Diffraction",
        statement: "Spreading through gaps; greatest when gap ≈ wavelength.",
      },
      {
        title: "Refractive index",
        statement: "n = speed in vacuum / speed in medium.",
      },
    ],
    workedExample: {
      problem:
        "Light passes from air (n=1) into glass (n=1.5) at 30° to the normal. Find the angle of refraction.",
      steps: [
        "1 × sin 30° = 1.5 × sin θ₂ → sin θ₂ = 0.5/1.5 = 1/3.",
        "θ₂ = sin⁻¹(1/3) ≈ 19.5°.",
      ],
      answer: "θ₂ ≈ 19.5° (bends toward normal).",
    },
    commonMistakes: [
      "Measuring angles from the surface instead of the normal",
      "Thinking light speeds up in denser media — it slows down",
      "Assuming diffraction depends on wave amplitude, not wavelength",
    ],
    realLifeLink:
      "Refraction explains why pools look shallower and why lenses work; diffraction is why you hear around corners but can't see around them.",
  },
  principles: [
    {
      kind: "law",
      title: "Laws of reflection",
      statement:
        "Angle of incidence equals angle of reflection, both from the normal.",
    },
    {
      kind: "formula",
      title: "Snell's law",
      statement: "n₁ sin θ₁ = n₂ sin θ₂.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-phys-wave-01",
      difficulty: "foundation",
      prompt: "State the laws of reflection.",
      answer: {
        type: "text",
        accepted: [
          "angle of incidence equals angle of reflection; both measured from the normal; incident ray, reflected ray and normal are coplanar",
          "i = r, measured from normal",
          "angle of incidence = angle of reflection",
        ],
      },
      finalAnswer:
        "Angle of incidence = angle of reflection, measured from the normal.",
      steps: [
        s("Both angles are measured from the normal.", "State the law.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-wave-02",
      difficulty: "foundation",
      prompt: "What is refraction?",
      answer: {
        type: "text",
        accepted: [
          "the bending of waves as they pass from one medium to another of different density",
          "bending of light/waves due to change in speed",
          "change in direction of waves crossing media",
        ],
      },
      finalAnswer:
        "The bending of waves as they pass between media of different optical densities.",
      steps: [
        s("It is caused by a change in wave speed.", "Definition.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-wave-03",
      difficulty: "standard",
      prompt:
        "Light enters glass (n = 1.5) from air at an angle of incidence of 30°. Calculate the angle of refraction (n₁ sin θ₁ = n₂ sin θ₂).",
      answer: { type: "numeric", value: 19.47, unit: "°", tolerance: 0.1 },
      finalAnswer: "θ₂ ≈ 19.5°.",
      steps: [
        s(
          "sin θ₂ = (1 × sin 30°)/1.5 = 0.5/1.5 = 0.333.",
          "Apply Snell's law.",
          "M1",
        ),
        s("θ₂ = sin⁻¹(0.333) ≈ 19.5°.", "Inverse sine.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-wave-04",
      difficulty: "standard",
      prompt:
        "Why does sound bend around corners but light does not (under normal conditions)?",
      answer: {
        type: "text",
        accepted: [
          "sound has much longer wavelength than light, so it diffracts significantly around obstacles; light's short wavelength makes diffraction negligible",
          "sound wavelength is comparable to obstacle size → strong diffraction; light wavelength too small",
          "diffraction depends on wavelength relative to obstacle size",
        ],
      },
      finalAnswer:
        "Sound's long wavelength diffracts around obstacles; light's short wavelength makes diffraction negligible.",
      steps: [
        s(
          "Diffraction is significant when wavelength ≈ obstacle/gap size.",
          "Diffraction condition.",
          "M1",
        ),
        s(
          "Sound wavelengths (cm–m) match everyday obstacles; light wavelengths (nm) are far too small.",
          "Compare wavelengths.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-phys-wave-05",
      difficulty: "advanced",
      prompt:
        "Explain why a fish in water appears closer to the surface than it really is.",
      answer: {
        type: "text",
        accepted: [
          "light from the fish refracts away from the normal as it exits water into air, making the fish appear shallower",
          "refraction at water-air boundary bends light, shifting the apparent position upward",
          "light rays bend away from normal exiting water → apparent depth less than real",
        ],
      },
      finalAnswer:
        "Light refracts away from the normal exiting the water, making the fish appear closer to the surface.",
      steps: [
        s(
          "Light travels faster in air than water; exiting rays bend away from the normal.",
          "Refraction direction.",
          "M1",
        ),
        s(
          "The brain traces rays straight back, placing the fish higher than it is.",
          "Apparent position.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Lenses and image formation                                           */
/* ------------------------------------------------------------------ */

const lenses = makeConcept({
  slug: "lenses-and-image-formation",
  title: "Lenses and image formation",
  summary:
    "Distinguish convex and concave lenses, describe image formation using ray diagrams, and apply the thin lens equation.",
  lesson: {
    objectives: [
      "Distinguish convex and concave lenses",
      "Describe image formation for objects at different positions",
      "Use the thin lens formula to calculate image position",
    ],
    explanation: [
      "Convex (converging) lenses are thicker at the centre and bend rays toward the principal axis — they form real, inverted images when the object is beyond the focal point, and magnified virtual images when the object is inside the focal length. Concave (diverging) lenses are thinner at the centre and always form virtual, upright, diminished images.",
      "Image position is found using the thin lens formula: 1/f = 1/u + 1/v, where f is focal length, u is object distance, v is image distance. Magnification m = image height/object height = v/u.",
      "For a convex lens: object beyond 2F → small real inverted image between F and 2F; object at 2F → same-size real image at 2F; object between F and 2F → magnified real image beyond 2F; object inside F → magnified virtual upright image on the same side.",
    ],
    keyFacts: [
      {
        title: "Convex lens",
        statement: "Converging; real inverted or virtual magnified images.",
      },
      {
        title: "Concave lens",
        statement: "Diverging; always virtual, upright, diminished.",
      },
      {
        title: "Thin lens formula",
        statement: "1/f = 1/u + 1/v.",
      },
      {
        title: "Magnification",
        statement: "m = v/u = image height/object height.",
      },
      {
        title: "Principal rays",
        statement:
          "Parallel → through F; through optical centre → undeviated; through F → parallel.",
      },
    ],
    workedExample: {
      problem:
        "A convex lens has f = 10 cm. An object is placed 30 cm away. Find the image distance.",
      steps: [
        "1/v = 1/f − 1/u = 1/10 − 1/30 = 3/30 − 1/30 = 2/30 = 1/15.",
        "v = 15 cm (real image, beyond F).",
      ],
      answer: "v = 15 cm.",
    },
    commonMistakes: [
      "Mixing up real (formed on opposite side) and virtual (same side) images",
      "Using u and v inconsistently (must follow sign convention)",
      "Thinking concave lenses can form real images — they cannot",
    ],
    realLifeLink:
      "Cameras, magnifying glasses, eyeglasses and telescopes all use lens principles.",
  },
  principles: [
    {
      kind: "formula",
      title: "Thin lens equation",
      statement: "1/f = 1/u + 1/v; magnification m = v/u.",
    },
    {
      kind: "property",
      title: "Convex vs concave",
      statement:
        "Convex converges (can form real images); concave diverges (always virtual).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-phys-lens-01",
      difficulty: "foundation",
      prompt: "Which type of lens is used in a magnifying glass?",
      answer: {
        type: "mcq",
        options: ["Concave", "Convex", "Cylindrical", "None"],
        correctIndex: 1,
      },
      finalAnswer: "Convex.",
      steps: [
        s(
          "Magnifying glass needs a magnified virtual upright image — produced by convex lens with object inside F.",
          "Lens application.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-phys-lens-02",
      difficulty: "foundation",
      prompt: "What type of image does a concave lens always form?",
      answer: {
        type: "text",
        accepted: [
          "virtual, upright and diminished",
          "virtual upright diminished",
          "upright virtual smaller",
        ],
      },
      finalAnswer: "Virtual, upright and diminished.",
      steps: [
        s(
          "Concave lenses always produce virtual upright diminished images.",
          "Lens property.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-phys-lens-03",
      difficulty: "standard",
      prompt:
        "A convex lens has f = 10 cm. An object is placed 30 cm from it. Use 1/f = 1/u + 1/v to find the image distance.",
      answer: { type: "numeric", value: 15, unit: "cm" },
      finalAnswer: "v = 15 cm.",
      steps: [
        s(
          "1/v = 1/10 − 1/30 = 2/30 = 1/15.",
          "Rearrange and substitute.",
          "M1",
        ),
        s("v = 15 cm.", "Solve for v.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-lens-04",
      difficulty: "standard",
      prompt:
        "An object is placed inside the focal length of a convex lens. Describe the image formed.",
      answer: {
        type: "text",
        accepted: [
          "magnified, virtual and upright image on the same side as the object",
          "virtual upright magnified",
          "magnified virtual upright on same side",
        ],
      },
      finalAnswer:
        "A magnified, virtual, upright image on the same side as the object.",
      steps: [
        s(
          "Object inside F → rays diverge after lens; traced back they form a virtual magnified upright image.",
          "Ray analysis.",
          "M1",
        ),
        s(
          "Same side as object; cannot be projected on a screen.",
          "Properties.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-phys-lens-05",
      difficulty: "advanced",
      prompt:
        "A convex lens forms an image with magnification m = −2 (inverted, twice size). If the object is 10 cm from the lens, find the image distance.",
      answer: { type: "numeric", value: -20, unit: "cm" },
      finalAnswer: "v = −20 cm (magnitude 20 cm, real inverted image).",
      steps: [
        s(
          "m = v/u → −2 = v/10 → v = −20 cm.",
          "Apply magnification formula.",
          "M1",
        ),
        s(
          "Negative sign (Cartesian convention) = real inverted image 20 cm on the opposite side.",
          "Interpret sign.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Moments                                                              */
/* ------------------------------------------------------------------ */

const moments = makeConcept({
  slug: "moments",
  title: "Moments",
  summary:
    "Define moment of a force, apply the principle of moments to balanced systems, and relate it to stability.",
  lesson: {
    objectives: [
      "Define moment of a force",
      "Apply the principle of moments to find unknown forces or distances",
      "Explain stability in terms of centre of gravity",
    ],
    explanation: [
      "The moment of a force is its turning effect: moment = force × perpendicular distance from the pivot (M = F × d), measured in newton-metres (N m). A larger force or greater distance gives a larger turning effect.",
      "The principle of moments states that for a body in equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments about any pivot. This principle underlies seesaws, levers, cranes and bridges.",
      "Stability depends on the centre of gravity: an object is stable when its centre of gravity is within its base. Lowering the centre of gravity (wider base) increases stability — this is why racing cars are low and wide, and why you shouldn't stand on a chair.",
    ],
    keyFacts: [
      {
        title: "Moment",
        statement: "M = F × d (force × perpendicular distance from pivot).",
      },
      {
        title: "Principle of moments",
        statement: "Clockwise moments = anticlockwise moments for equilibrium.",
      },
      {
        title: "Centre of gravity",
        statement: "Point where weight acts; stable when within the base.",
      },
      {
        title: "Units",
        statement: "Moment measured in newton-metres (N m).",
      },
    ],
    workedExample: {
      problem:
        "A seesaw: child A (300 N) sits 2 m from the pivot; child B (400 N) sits on the other side. How far from the pivot should B sit for balance?",
      steps: [
        "Clockwise moment = 300 × 2 = 600 N m.",
        "Anticlockwise: 400 × d = 600 → d = 1.5 m.",
      ],
      answer: "B must sit 1.5 m from the pivot.",
    },
    commonMistakes: [
      "Using distance along the beam instead of perpendicular distance",
      "Forgetting to convert cm to metres",
      "Thinking a heavier object is always more stable — base and centre of gravity matter more",
    ],
    realLifeLink:
      "Cranes, wheelbarrows, scissors and seesaws all work on moments; engineers calculate moments to prevent structures tipping.",
  },
  principles: [
    {
      kind: "formula",
      title: "Moment of a force",
      statement: "Moment = force × perpendicular distance from pivot (N m).",
    },
    {
      kind: "law",
      title: "Principle of moments",
      statement:
        "For equilibrium: sum of clockwise moments = sum of anticlockwise moments.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-phys-moment-01",
      difficulty: "foundation",
      prompt: "Define the moment of a force.",
      answer: {
        type: "text",
        accepted: [
          "the turning effect of a force",
          "force × perpendicular distance from pivot",
          "moment = F × d",
        ],
      },
      finalAnswer:
        "The turning effect of a force = force × perpendicular distance from the pivot.",
      steps: [s("Moment measures turning effect.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f3-phys-moment-02",
      difficulty: "foundation",
      prompt:
        "A force of 50 N acts at a perpendicular distance of 0.4 m from a pivot. Calculate the moment.",
      answer: { type: "numeric", value: 20, unit: "N m" },
      finalAnswer: "M = 20 N m.",
      steps: [
        s("M = F × d = 50 × 0.4 = 20 N m.", "Apply formula.", "M1"),
        s("M = 20 N m.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-moment-03",
      difficulty: "standard",
      prompt: "State the principle of moments for a body in equilibrium.",
      answer: {
        type: "text",
        accepted: [
          "sum of clockwise moments equals sum of anticlockwise moments",
          "clockwise moments = anticlockwise moments",
          "total clockwise moment = total anticlockwise moment",
        ],
      },
      finalAnswer:
        "Sum of clockwise moments equals sum of anticlockwise moments.",
      steps: [
        s("Equilibrium requires balanced moments.", "State principle.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-moment-04",
      difficulty: "standard",
      prompt:
        "A see-saw has a 200 N child sitting 1.5 m from the pivot. Where must a 300 N child sit on the other side for balance?",
      answer: { type: "numeric", value: 1, unit: "m" },
      finalAnswer: "d = 1 m.",
      steps: [
        s(
          "Clockwise: 200 × 1.5 = 300 N m. Anticlockwise: 300 × d = 300.",
          "Set moments equal.",
          "M1",
        ),
        s("d = 1 m.", "Solve.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-phys-moment-05",
      difficulty: "advanced",
      prompt: "Explain why lowering the centre of gravity increases stability.",
      answer: {
        type: "text",
        accepted: [
          "a lower centre of gravity means the object must tilt further before the centre of gravity passes outside the base, making it harder to topple",
          "lower CoG → more stable because it takes more displacement to shift CoG beyond the base edge",
          "lowering CoG increases the angle needed to tip the object",
        ],
      },
      finalAnswer:
        "A lower centre of gravity makes it harder for the object to topple because the CoG stays within the base longer.",
      steps: [
        s(
          "An object topples when its centre of gravity moves outside its base.",
          "Stability condition.",
          "M1",
        ),
        s(
          "Lower CoG means a greater tilt is needed to move it beyond the base edge → more stable.",
          "Explain the effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 3 Physics seed, kept separate from CBE grades. */
export const kcsePhysicsForm3: GradeSeed = {
  subject: "kcse-physics",
  grade: 3,
  strands: [
    {
      slug: "electricity",
      title: "Electricity",
      subStrands: [
        {
          slug: "electric-charge-current-voltage",
          title: "Electric charge, current and voltage",
          description: "Current, voltage, resistance, and meter connections.",
          concepts: [electricCharge],
        },
        {
          slug: "ohms-law-and-circuits",
          title: "Ohm's law and circuits",
          description: "Ohm's law, series/parallel resistance and cells.",
          concepts: [ohmsLaw],
        },
      ],
    },
    {
      slug: "magnetism",
      title: "Magnetism",
      subStrands: [
        {
          slug: "magnetism-and-electromagnetism",
          title: "Magnetism and electromagnetism",
          description:
            "Magnetic fields, motor effect and electromagnetic induction.",
          concepts: [magnetism],
        },
      ],
    },
    {
      slug: "waves",
      title: "Waves",
      subStrands: [
        {
          slug: "reflection-refraction-diffraction",
          title: "Reflection, refraction and diffraction",
          description: "Wave phenomena and Snell's law.",
          concepts: [wavePhenomena],
        },
      ],
    },
    {
      slug: "light",
      title: "Light",
      subStrands: [
        {
          slug: "lenses-and-image-formation",
          title: "Lenses and image formation",
          description:
            "Convex/concave lenses, ray diagrams and the thin lens equation.",
          concepts: [lenses],
        },
      ],
    },
    {
      slug: "mechanics",
      title: "Mechanics",
      subStrands: [
        {
          slug: "moments",
          title: "Moments",
          description: "Turning effect of forces and stability.",
          concepts: [moments],
        },
      ],
    },
    ...kcsePhysF3ExpandA,
    ...kcsePhysF3ExpandB,
  ],
};
