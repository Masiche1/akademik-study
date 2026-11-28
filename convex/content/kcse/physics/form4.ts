import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 4 Physics — old 8-4-4 syllabus.
 * Covers: cells and internal resistance, Kirchhoff's laws, AC/DC and
 * transformers, radioactivity, optics instruments and circular
 * motion. */

/* ------------------------------------------------------------------ */
/* Cells and internal resistance                                       */
/* ------------------------------------------------------------------ */

const cellsInternalResistance = makeConcept({
  slug: "cells-and-internal-resistance",
  title: "Cells and internal resistance",
  summary:
    "Distinguish e.m.f. from terminal p.d., explain internal resistance, and apply E = I(R + r).",
  lesson: {
    objectives: [
      "Distinguish e.m.f. from potential difference",
      "Define internal resistance and lost volts",
      "Apply the equation E = I(R + r)",
    ],
    explanation: [
      "The electromotive force (e.m.f.) E of a cell is the total energy per unit charge it supplies — measured in volts. The terminal p.d. V is the energy per unit charge delivered to the external circuit. They differ because some energy is 'lost' inside the cell overcoming its internal resistance r.",
      "Internal resistance r is the opposition to current flow inside the cell itself. As current increases, more volts are lost inside: lost volts = Ir. The terminal p.d. is V = E − Ir, or equivalently E = I(R + r) where R is the external resistance.",
      "This explains why a cell's voltage drops under heavy load (low R, high I) and why measuring e.m.f. requires a high-resistance voltmeter (so I ≈ 0 and V ≈ E).",
    ],
    keyFacts: [
      {
        title: "e.m.f.",
        statement: "Total energy per unit charge supplied by the cell (V).",
      },
      {
        title: "Terminal p.d.",
        statement: "Energy per unit charge delivered to external circuit.",
      },
      {
        title: "Internal resistance",
        statement: "Resistance inside the cell; causes lost volts = Ir.",
      },
      {
        title: "Key equation",
        statement: "E = I(R + r); V = E − Ir = IR.",
      },
      {
        title: "Measuring e.m.f.",
        statement: "Use a voltmeter with very high resistance (I ≈ 0).",
      },
    ],
    workedExample: {
      problem:
        "A cell has e.m.f. 2 V and internal resistance 0.5 Ω. Find terminal p.d. when it delivers 2 A.",
      steps: ["Lost volts = Ir = 2 × 0.5 = 1 V.", "V = E − Ir = 2 − 1 = 1 V."],
      answer: "V = 1 V.",
    },
    commonMistakes: [
      "Thinking e.m.f. and terminal p.d. are always equal — they differ by Ir",
      "Forgetting that internal resistance increases with current",
      "Using E = IR instead of E = I(R + r)",
    ],
    realLifeLink:
      "Car batteries show voltage drop when starting the engine — high current causes lost volts.",
  },
  principles: [
    {
      kind: "formula",
      title: "Cell equation",
      statement: "E = I(R + r); terminal p.d. V = E − Ir = IR.",
    },
    {
      kind: "definition",
      title: "Internal resistance",
      statement:
        "The resistance inside a cell that causes energy loss (lost volts = Ir).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-phys-cell-01",
      difficulty: "foundation",
      prompt: "Define e.m.f. of a cell.",
      answer: {
        type: "text",
        accepted: [
          "total energy per unit charge supplied by the cell",
          "electromotive force — energy per coulomb",
          "total voltage produced by the cell",
        ],
      },
      finalAnswer: "The total energy per unit charge supplied by the cell.",
      steps: [s("e.m.f. is measured in volts.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-cell-02",
      difficulty: "foundation",
      prompt: "What is internal resistance?",
      answer: {
        type: "text",
        accepted: [
          "the resistance inside the cell that causes lost volts",
          "opposition to current flow inside the cell",
          "resistance of the cell's electrolyte",
        ],
      },
      finalAnswer:
        "The resistance inside the cell causing energy loss (lost volts = Ir).",
      steps: [s("It causes lost volts = Ir.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-cell-03",
      difficulty: "standard",
      prompt:
        "A cell has e.m.f. 3 V and internal resistance 0.5 Ω. Find terminal p.d. when current is 2 A.",
      answer: { type: "numeric", value: 2, unit: "V" },
      finalAnswer: "V = 2 V.",
      steps: [
        s(
          "Lost volts = Ir = 2 × 0.5 = 1 V; V = 3 − 1 = 2 V.",
          "Apply E = I(R+r).",
          "M1",
        ),
        s("V = 2 V.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-cell-04",
      difficulty: "standard",
      prompt:
        "Why does a cell's terminal p.d. decrease when the current drawn increases?",
      answer: {
        type: "text",
        accepted: [
          "higher current means more lost volts (Ir) inside the cell",
          "increased current increases internal resistance losses",
          "more Ir lost → less V delivered",
        ],
      },
      finalAnswer:
        "Higher current increases lost volts (Ir), reducing terminal p.d.",
      steps: [
        s("Lost volts = Ir increases with current.", "Mechanism.", "M1"),
        s("V = E − Ir decreases.", "Effect.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-cell-05",
      difficulty: "advanced",
      prompt:
        "A cell of e.m.f. 2.0 V and internal resistance 0.5 Ω is connected to a 4.5 Ω resistor. Calculate the current.",
      answer: { type: "numeric", value: 0.4, unit: "A" },
      finalAnswer: "I = 0.4 A.",
      steps: [
        s(
          "E = I(R + r) → 2.0 = I(4.5 + 0.5) = 5I → I = 0.4 A.",
          "Apply formula.",
          "M1",
        ),
        s("I = 0.4 A.", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kirchhoff's laws                                                     */
/* ------------------------------------------------------------------ */

const kirchhoffsLaws = makeConcept({
  slug: "kirchhoffs-laws",
  title: "Kirchhoff's laws",
  summary:
    "Apply Kirchhoff's current and voltage laws to analyse complex circuits.",
  lesson: {
    objectives: [
      "State Kirchhoff's current law (junction rule)",
      "State Kirchhoff's voltage law (loop rule)",
      "Apply the laws to solve circuit problems",
    ],
    explanation: [
      "Kirchhoff's current law (KCL): the sum of currents entering a junction equals the sum leaving — charge is conserved. This is why current is the same everywhere in a series circuit but splits at junctions in parallel circuits.",
      "Kirchhoff's voltage law (KVL): the sum of e.m.f.s equals the sum of potential drops around any closed loop — energy is conserved. This is essentially Ohm's law extended to multiple sources and components.",
      "For simple series-parallel circuits, you can solve them using equivalent resistance and Ohm's law without explicitly applying Kirchhoff's laws. Kirchhoff's laws are essential for circuits that can't be reduced to simple series-parallel combinations.",
    ],
    keyFacts: [
      {
        title: "KCL (junction)",
        statement: "ΣI_in = ΣI_out — charge conserved.",
      },
      {
        title: "KVL (loop)",
        statement: "Σemf = ΣIR around a closed loop — energy conserved.",
      },
      {
        title: "Series current",
        statement: "Same current everywhere; voltages add.",
      },
      {
        title: "Parallel voltage",
        statement: "Same voltage across branches; currents add.",
      },
      {
        title: "When needed",
        statement: "Complex circuits that can't be reduced to series-parallel.",
      },
    ],
    workedExample: {
      problem:
        "Two resistors 2 Ω and 3 Ω are in series across a 10 V supply. Find the current.",
      steps: ["R_total = 5 Ω; I = V/R = 10/5 = 2 A."],
      answer: "I = 2 A.",
    },
    commonMistakes: [
      "Forgetting that current splits at junctions in parallel circuits",
      "Adding voltages in parallel as if in series",
      "Using KVL incorrectly by not following a consistent direction around the loop",
    ],
    realLifeLink:
      "Household circuits, car electrical systems and circuit boards all obey Kirchhoff's laws.",
  },
  principles: [
    {
      kind: "law",
      title: "Kirchhoff's current law",
      statement:
        "Sum of currents into a junction equals sum out — charge conserved.",
    },
    {
      kind: "law",
      title: "Kirchhoff's voltage law",
      statement:
        "Sum of e.m.f.s equals sum of potential drops around a closed loop.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-phys-kirch-01",
      difficulty: "foundation",
      prompt: "State Kirchhoff's current law.",
      answer: {
        type: "text",
        accepted: [
          "the sum of currents entering a junction equals the sum leaving",
          "current in = current out at a junction",
          "charge is conserved at junctions",
        ],
      },
      finalAnswer: "Sum of currents entering a junction equals sum leaving.",
      steps: [s("Charge is conserved.", "State the law.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-kirch-02",
      difficulty: "foundation",
      prompt: "State Kirchhoff's voltage law.",
      answer: {
        type: "text",
        accepted: [
          "the sum of e.m.f.s equals the sum of potential drops around a closed loop",
          "energy is conserved around a loop",
          "Σemf = ΣIR",
        ],
      },
      finalAnswer:
        "Sum of e.m.f.s equals sum of potential drops around a closed loop.",
      steps: [s("Energy is conserved.", "State the law.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-kirch-03",
      difficulty: "standard",
      prompt:
        "Two resistors 4 Ω and 6 Ω are in series across a 20 V supply. Find the current.",
      answer: { type: "numeric", value: 2, unit: "A" },
      finalAnswer: "I = 2 A.",
      steps: [
        s("R_total = 10 Ω; I = 20/10 = 2 A.", "Series calculation.", "M1"),
        s("I = 2 A.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-kirch-04",
      difficulty: "standard",
      prompt:
        "Two resistors 6 Ω and 3 Ω are in parallel across a 12 V supply. Find the total current.",
      answer: { type: "numeric", value: 6, unit: "A" },
      finalAnswer: "I_total = 6 A.",
      steps: [
        s(
          "1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 → R = 2 Ω.",
          "Find equivalent resistance.",
          "M1",
        ),
        s("I = V/R = 12/2 = 6 A.", "Apply Ohm's law.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-kirch-05",
      difficulty: "advanced",
      prompt:
        "In a circuit, currents of 3 A and 5 A enter a junction from two branches. What is the current leaving through the third branch?",
      answer: { type: "numeric", value: 8, unit: "A" },
      finalAnswer: "I_out = 8 A.",
      steps: [
        s("KCL: I_in = I_out → 3 + 5 = 8 A.", "Apply junction rule.", "M1"),
        s("I_out = 8 A.", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* AC/DC and transformers                                               */
/* ------------------------------------------------------------------ */

const transformers = makeConcept({
  slug: "ac-dc-and-transformers",
  title: "AC/DC and transformers",
  summary:
    "Distinguish alternating and direct current, describe transformer operation, and calculate voltage/current ratios.",
  lesson: {
    objectives: [
      "Distinguish AC from DC",
      "Describe how a transformer works (electromagnetic induction)",
      "Apply the transformer equation Vs/Vp = Is/Ip = Ns/Np",
    ],
    explanation: [
      "Direct current (DC) flows in one direction (batteries, cells); alternating current (AC) reverses direction periodically (mains supply, ~50 Hz in Kenya). AC is used for power transmission because transformers can change voltage levels.",
      "A transformer consists of a primary coil, secondary coil, and laminated iron core. AC in the primary creates a changing magnetic field; electromagnetic induction induces an e.m.f. in the secondary. The turns ratio determines the voltage ratio: Vs/Vp = Ns/Np.",
      "For an ideal transformer, power is conserved: VpIp = VsIs, so Vs/Vp = Is/Ip. Step-up transformers (Ns > Np) increase voltage and decrease current — used for transmission. Step-down transformers (Ns < Np) decrease voltage and increase current — used in appliances.",
    ],
    keyFacts: [
      {
        title: "AC vs DC",
        statement: "AC reverses direction; DC flows one way.",
      },
      {
        title: "Transformer parts",
        statement: "Primary coil, secondary coil, iron core.",
      },
      {
        title: "Turns ratio",
        statement: "Vs/Vp = Ns/Np; Vs/Vp = Is/Ip.",
      },
      {
        title: "Step-up",
        statement: "Ns > Np → higher voltage, lower current.",
      },
      {
        title: "Step-down",
        statement: "Ns < Np → lower voltage, higher current.",
      },
    ],
    workedExample: {
      problem:
        "A transformer has 1000 primary turns and 100 secondary turns. If input voltage is 240 V, find output voltage.",
      steps: ["Vs/Vp = Ns/Np → Vs/240 = 100/1000 = 0.1 → Vs = 24 V."],
      answer: "Vs = 24 V.",
    },
    commonMistakes: [
      "Inverting the turns ratio — Vs/Vp = Ns/Np, not Np/Ns",
      "Thinking transformers work with DC — they need changing flux (AC)",
      "Forgetting that current and voltage ratios are inverse",
    ],
    realLifeLink:
      "Power stations step voltage up to 400 kV for transmission, then down for homes — transformers make it possible.",
  },
  principles: [
    {
      kind: "formula",
      title: "Transformer equation",
      statement: "Vs/Vp = Ns/Np = Ip/Is.",
    },
    {
      kind: "law",
      title: "Electromagnetic induction",
      statement: "Changing current in primary induces e.m.f. in secondary.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-phys-trans-01",
      difficulty: "foundation",
      prompt: "What is the difference between AC and DC?",
      answer: {
        type: "text",
        accepted: [
          "AC reverses direction periodically; DC flows in one direction",
          "AC = alternating; DC = direct/one-way",
          "AC changes direction; DC constant direction",
        ],
      },
      finalAnswer: "AC reverses direction; DC flows one way.",
      steps: [s("AC reverses; DC doesn't.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-trans-02",
      difficulty: "foundation",
      prompt: "What are the three main parts of a transformer?",
      answer: {
        type: "text",
        accepted: [
          "primary coil, secondary coil, iron core",
          "primary, secondary, core",
          "two coils and an iron core",
        ],
      },
      finalAnswer: "Primary coil, secondary coil and iron core.",
      steps: [s("Two coils around an iron core.", "Parts.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-trans-03",
      difficulty: "standard",
      prompt:
        "A transformer has 2000 primary turns and 100 secondary turns. If primary voltage is 240 V, find secondary voltage.",
      answer: { type: "numeric", value: 12, unit: "V" },
      finalAnswer: "Vs = 12 V.",
      steps: [
        s("Vs/240 = 100/2000 = 0.05 → Vs = 12 V.", "Apply turns ratio.", "M1"),
        s("Vs = 12 V.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-trans-04",
      difficulty: "standard",
      prompt: "Why can't a transformer work with DC?",
      answer: {
        type: "text",
        accepted: [
          "DC produces a constant magnetic field — no changing flux, so no induction",
          "transformers need changing magnetic flux; DC is constant",
          "no induction without changing current",
        ],
      },
      finalAnswer:
        "DC produces constant flux — electromagnetic induction requires changing flux.",
      steps: [
        s("Induction requires changing magnetic field.", "Requirement.", "M1"),
        s("DC current is constant → no changing flux.", "Why it fails.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-trans-05",
      difficulty: "advanced",
      prompt:
        "A step-down transformer reduces 240 V to 12 V. If primary current is 0.5 A, find secondary current (assuming 100% efficiency).",
      answer: { type: "numeric", value: 10, unit: "A" },
      finalAnswer: "Is = 10 A.",
      steps: [
        s(
          "Vs/Vp = Is/Ip → 12/240 = Is/0.5 → Is = 0.5 × 20 = 10 A.",
          "Apply inverse ratio.",
          "M1",
        ),
        s("Is = 10 A.", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Radioactivity                                                        */
/* ------------------------------------------------------------------ */

const radioactivity = makeConcept({
  slug: "radioactivity",
  title: "Radioactivity",
  summary:
    "Distinguish alpha, beta and gamma radiation, describe half-life, and outline uses and hazards.",
  lesson: {
    objectives: [
      "Distinguish alpha, beta and gamma radiation",
      "Define half-life and use it in calculations",
      "Describe uses and hazards of radioactivity",
    ],
    explanation: [
      "Radioactivity is the spontaneous emission of radiation from unstable nuclei. Alpha particles (α) are helium nuclei — heavy, highly ionising, stopped by paper. Beta particles (β) are fast electrons — moderate penetration, stopped by aluminium. Gamma rays (γ) are electromagnetic waves — least ionising, most penetrating, stopped by thick lead or concrete.",
      "Half-life is the time for half the nuclei in a sample to decay. After each half-life, activity halves: after n half-lives, fraction remaining = (1/2)^n. Half-lives range from microseconds (some isotopes) to billions of years (uranium-238).",
      "Uses: medical (radiotherapy, sterilisation, tracers), industrial (gauging thickness, detecting leaks), archaeological dating (carbon-14). Hazards: ionising radiation damages cells and DNA, causing burns, cancer and mutation. Protection: shielding (lead), distance, short exposure time.",
    ],
    keyFacts: [
      {
        title: "Alpha (α)",
        statement: "Helium nucleus; heavy; stopped by paper.",
      },
      {
        title: "Beta (β)",
        statement: "Fast electron; moderate; stopped by aluminium.",
      },
      {
        title: "Gamma (γ)",
        statement: "EM wave; least ionising; needs thick lead.",
      },
      {
        title: "Half-life",
        statement:
          "Time for half the nuclei to decay; activity halves each period.",
      },
      {
        title: "Uses",
        statement: "Medicine, industry, archaeology (C-14 dating).",
      },
      {
        title: "Protection",
        statement: "Shielding, distance, limited exposure time.",
      },
    ],
    workedExample: {
      problem:
        "A sample has a half-life of 5 days. What fraction remains after 15 days?",
      steps: ["15 days = 3 half-lives → (1/2)³ = 1/8."],
      answer: "1/8 remains.",
    },
    commonMistakes: [
      "Thinking alpha is most penetrating — gamma is",
      "Confusing half-life (time) with activity (rate)",
      "Forgetting that half-life is constant for a given isotope",
    ],
    realLifeLink:
      "Radiotherapy targets cancer cells; smoke detectors use americium-241; C-14 dating reveals ancient artefacts.",
  },
  principles: [
    {
      kind: "definition",
      title: "Radioactivity",
      statement: "Spontaneous emission of radiation from unstable nuclei.",
    },
    {
      kind: "law",
      title: "Half-life",
      statement:
        "Time for half the nuclei to decay; fraction remaining = (1/2)^n.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-phys-radio-01",
      difficulty: "foundation",
      prompt: "Which type of radiation is most penetrating?",
      answer: {
        type: "mcq",
        options: ["Alpha", "Beta", "Gamma", "All equal"],
        correctIndex: 2,
      },
      finalAnswer: "Gamma.",
      steps: [
        s(
          "Gamma rays are EM waves — most penetrating.",
          "Penetration order.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-phys-radio-02",
      difficulty: "foundation",
      prompt: "Define half-life.",
      answer: {
        type: "text",
        accepted: [
          "time for half the nuclei in a sample to decay",
          "time for activity to halve",
          "half the radioactive nuclei decay",
        ],
      },
      finalAnswer:
        "The time for half the nuclei in a radioactive sample to decay.",
      steps: [s("It is constant for each isotope.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-radio-03",
      difficulty: "standard",
      prompt:
        "A radioactive sample has half-life 10 days. What fraction remains after 30 days?",
      answer: { type: "text", accepted: ["1/8", "0.125", "one eighth"] },
      finalAnswer: "1/8 remains.",
      steps: [
        s("30 days = 3 half-lives → (1/2)³ = 1/8.", "Apply half-life.", "M1"),
        s("1/8 remains.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-radio-04",
      difficulty: "standard",
      prompt: "Which type of radiation is stopped by a sheet of paper?",
      answer: {
        type: "text",
        accepted: ["alpha", "α particles", "alpha particles"],
      },
      finalAnswer: "Alpha particles.",
      steps: [
        s(
          "Alpha is heavy and highly ionising — stopped by paper.",
          "Stopping power.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-phys-radio-05",
      difficulty: "advanced",
      prompt:
        "Explain why workers handling radioactive materials use tongs and lead screens.",
      answer: {
        type: "text",
        accepted: [
          "to increase distance from source and shield from radiation — both reduce exposure",
          "distance reduces intensity; lead absorbs radiation",
          "minimise exposure using distance and shielding",
        ],
      },
      finalAnswer:
        "Tongs increase distance; lead screens absorb radiation — both reduce exposure.",
      steps: [
        s(
          "Radiation intensity decreases with distance (inverse square law).",
          "Distance protection.",
          "M1",
        ),
        s(
          "Lead absorbs alpha, beta and most gamma — shielding protection.",
          "Shielding protection.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Optics: instruments and dispersion                                   */
/* ------------------------------------------------------------------ */

const opticsInstruments = makeConcept({
  slug: "optics-instruments",
  title: "Optics: instruments and dispersion",
  summary:
    "Describe the operation of telescopes and microscopes, and explain dispersion and spectra.",
  lesson: {
    objectives: [
      "Describe how telescopes and microscopes produce magnified images",
      "Explain dispersion of light through prisms",
      "Relate spectra to emission and absorption",
    ],
    explanation: [
      "A telescope uses two lenses (or mirrors): an objective lens forms a real image of a distant object at its focal plane, and an eyepiece magnifies that image. Astronomical telescopes produce inverted images; terrestrial telescopes add an erecting lens. Magnification = focal length of objective / focal length of eyepiece.",
      "A microscope uses two convex lenses: the objective forms a real, magnified, inverted image just beyond its focal point; the eyepiece acts as a magnifying glass to enlarge that image further. Total magnification = objective magnification × eyepiece magnification.",
      "Dispersion is the separation of white light into colours by a prism — different wavelengths refract by different amounts (violet bends most, red least). This produces the visible spectrum (ROYGBIV). Emission spectra (bright lines) identify elements; absorption spectra (dark lines) show which wavelengths are absorbed.",
    ],
    keyFacts: [
      {
        title: "Telescope",
        statement: "Objective + eyepiece; magnification = f_o/f_e.",
      },
      {
        title: "Microscope",
        statement: "Objective + eyepiece; total mag = objective × eyepiece.",
      },
      {
        title: "Dispersion",
        statement: "White light → spectrum; violet bends most.",
      },
      {
        title: "Emission spectrum",
        statement: "Bright lines — element emits specific wavelengths.",
      },
      {
        title: "Absorption spectrum",
        statement: "Dark lines — element absorbs specific wavelengths.",
      },
    ],
    workedExample: {
      problem:
        "A telescope has objective focal length 100 cm and eyepiece 5 cm. Find magnification.",
      steps: ["M = f_o/f_e = 100/5 = 20×."],
      answer: "Magnification = 20.",
    },
    commonMistakes: [
      "Thinking telescopes use mirrors only — refracting telescopes use lenses",
      "Confusing emission (bright lines) with absorption (dark lines) spectra",
      "Forgetting that microscope images are inverted",
    ],
    realLifeLink:
      "Hubble telescope observes distant galaxies; electron microscopes image cells; spectrometers identify chemical composition.",
  },
  principles: [
    {
      kind: "formula",
      title: "Magnification",
      statement: "Telescope: M = f_o/f_e. Microscope: M = M_o × M_e.",
    },
    {
      kind: "law",
      title: "Dispersion",
      statement:
        "Refractive index varies with wavelength — shorter wavelengths bend more.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-phys-optics-01",
      difficulty: "foundation",
      prompt: "What does a telescope use to magnify distant objects?",
      answer: {
        type: "text",
        accepted: [
          "objective lens/mirror and eyepiece",
          "two lenses (objective and eyepiece)",
          "objective and eyepiece",
        ],
      },
      finalAnswer: "An objective lens and an eyepiece.",
      steps: [
        s(
          "Objective forms real image; eyepiece magnifies it.",
          "Components.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-phys-optics-02",
      difficulty: "foundation",
      prompt: "What causes the dispersion of white light through a prism?",
      answer: {
        type: "text",
        accepted: [
          "different wavelengths refract by different amounts",
          "refractive index varies with wavelength",
          "violet light bends more than red",
        ],
      },
      finalAnswer:
        "Different wavelengths refract by different amounts — violet bends most.",
      steps: [s("Refractive index depends on wavelength.", "Cause.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-optics-03",
      difficulty: "standard",
      prompt:
        "A telescope has objective focal length 120 cm and eyepiece focal length 4 cm. Find the magnification.",
      answer: { type: "numeric", value: 30 },
      finalAnswer: "M = 30.",
      steps: [
        s("M = f_o/f_e = 120/4 = 30.", "Apply formula.", "M1"),
        s("M = 30.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-optics-04",
      difficulty: "standard",
      prompt:
        "What is the difference between an emission spectrum and an absorption spectrum?",
      answer: {
        type: "text",
        accepted: [
          "emission = bright lines on dark background; absorption = dark lines on bright background",
          "emission shows emitted wavelengths; absorption shows absorbed wavelengths",
          "bright lines vs dark lines",
        ],
      },
      finalAnswer:
        "Emission = bright lines (emitted light); absorption = dark lines (absorbed wavelengths).",
      steps: [
        s(
          "Emission: element emits specific wavelengths.",
          "Define emission.",
          "M1",
        ),
        s(
          "Absorption: element absorbs specific wavelengths from continuous spectrum.",
          "Define absorption.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-phys-optics-05",
      difficulty: "advanced",
      prompt:
        "A microscope has objective magnification 40× and eyepiece magnification 10×. Find total magnification.",
      answer: { type: "numeric", value: 400 },
      finalAnswer: "Total magnification = 400×.",
      steps: [
        s(
          "Total M = M_o × M_e = 40 × 10 = 400.",
          "Multiply magnifications.",
          "M1",
        ),
        s("M = 400×.", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Circular motion                                                      */
/* ------------------------------------------------------------------ */

const circularMotion = makeConcept({
  slug: "circular-motion",
  title: "Circular motion",
  summary:
    "Describe centripetal force and acceleration, apply the equations for uniform circular motion.",
  lesson: {
    objectives: [
      "Define centripetal force and acceleration",
      "Apply v = 2πr/T and a = v²/r",
      "Identify forces providing centripetal acceleration",
    ],
    explanation: [
      "An object in uniform circular motion has constant speed but changing direction — this requires a centripetal acceleration directed toward the centre. The centripetal force is the net force causing this acceleration: F = mv²/r = mrω².",
      "Speed v = 2πr/T where T is the period; angular velocity ω = 2π/T; centripetal acceleration a = v²/r = ω²r. The force is always perpendicular to velocity — it changes direction but not speed.",
      "Examples: a car cornering needs friction for centripetal force; the Moon orbits Earth due to gravitational attraction; a ball on a string needs tension. If the required centripetal force exceeds available force, the object moves in a straight line (e.g. skidding).",
    ],
    keyFacts: [
      {
        title: "Centripetal force",
        statement: "Net force toward centre: F = mv²/r.",
      },
      {
        title: "Centripetal acceleration",
        statement: "a = v²/r = ω²r toward centre.",
      },
      {
        title: "Speed in circle",
        statement: "v = 2πr/T = ωr.",
      },
      {
        title: "Direction",
        statement: "Always toward centre; perpendicular to velocity.",
      },
      {
        title: "Examples",
        statement:
          "Car cornering (friction), Moon orbit (gravity), string (tension).",
      },
    ],
    workedExample: {
      problem:
        "A 1000 kg car rounds a 50 m radius bend at 20 m/s. Find the centripetal force needed.",
      steps: ["F = mv²/r = 1000 × 400/50 = 8000 N."],
      answer: "F = 8000 N.",
    },
    commonMistakes: [
      "Thinking centripetal force is a separate force — it's the net force toward centre",
      "Using diameter instead of radius",
      "Thinking speed is constant — only magnitude is constant, direction changes",
    ],
    realLifeLink:
      "Banked curves, washing machine spin cycles and satellite orbits all involve centripetal force.",
  },
  principles: [
    {
      kind: "formula",
      title: "Centripetal force",
      statement: "F = mv²/r = mrω²; a = v²/r.",
    },
    {
      kind: "law",
      title: "Uniform circular motion",
      statement:
        "Constant speed, changing direction — requires centripetal acceleration.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-phys-circ-01",
      difficulty: "foundation",
      prompt: "What is centripetal force?",
      answer: {
        type: "text",
        accepted: [
          "the net force directed toward the centre of a circular path",
          "force causing circular motion",
          "force toward centre keeping object in circle",
        ],
      },
      finalAnswer:
        "The net force directed toward the centre of a circular path.",
      steps: [s("It causes centripetal acceleration.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-circ-02",
      difficulty: "foundation",
      prompt: "What is the formula for centripetal force?",
      answer: {
        type: "text",
        accepted: ["F = mv²/r", "mv²/r", "F = mrω²"],
      },
      finalAnswer: "F = mv²/r (= mrω²).",
      steps: [s("F = mv²/r.", "Formula.", "B1")],
    }),
    vq({
      key: "kcse-f4-phys-circ-03",
      difficulty: "standard",
      prompt:
        "A 500 kg car rounds a 40 m radius bend at 15 m/s. Find the centripetal force.",
      answer: { type: "numeric", value: 2812.5, unit: "N" },
      finalAnswer: "F ≈ 2812.5 N.",
      steps: [
        s("F = mv²/r = 500 × 225/40 = 2812.5 N.", "Apply formula.", "M1"),
        s("F ≈ 2812.5 N.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-phys-circ-04",
      difficulty: "standard",
      prompt: "What provides the centripetal force for a car rounding a bend?",
      answer: {
        type: "text",
        accepted: [
          "friction between tyres and road",
          "friction",
          "sideways friction",
        ],
      },
      finalAnswer: "Friction between tyres and road.",
      steps: [
        s(
          "Friction acts toward centre on turning wheels.",
          "Force source.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-phys-circ-05",
      difficulty: "advanced",
      prompt:
        "An object of mass 2 kg moves in a circle of radius 1 m with speed 4 m/s. Find the centripetal acceleration.",
      answer: { type: "numeric", value: 16, unit: "m/s²" },
      finalAnswer: "a = 16 m/s².",
      steps: [
        s("a = v²/r = 16/1 = 16 m/s².", "Apply formula.", "M1"),
        s("a = 16 m/s².", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 4 Physics seed, kept separate from CBE grades. */
export const kcsePhysicsForm4: GradeSeed = {
  subject: "kcse-physics",
  grade: 4,
  strands: [
    {
      slug: "electricity",
      title: "Electricity",
      subStrands: [
        {
          slug: "cells-and-internal-resistance",
          title: "Cells and internal resistance",
          description: "e.m.f., terminal p.d. and E = I(R + r).",
          concepts: [cellsInternalResistance],
        },
        {
          slug: "kirchhoffs-laws",
          title: "Kirchhoff's laws",
          description: "Current and voltage laws for complex circuits.",
          concepts: [kirchhoffsLaws],
        },
        {
          slug: "ac-dc-and-transformers",
          title: "AC/DC and transformers",
          description:
            "Alternating vs direct current, transformers and power transmission.",
          concepts: [transformers],
        },
      ],
    },
    {
      slug: "modern-physics",
      title: "Modern Physics",
      subStrands: [
        {
          slug: "radioactivity",
          title: "Radioactivity",
          description: "Alpha, beta, gamma, half-life and applications.",
          concepts: [radioactivity],
        },
      ],
    },
    {
      slug: "optics",
      title: "Optics",
      subStrands: [
        {
          slug: "optics-instruments",
          title: "Optics: instruments and dispersion",
          description: "Telescopes, microscopes, spectra and dispersion.",
          concepts: [opticsInstruments],
        },
      ],
    },
    {
      slug: "mechanics",
      title: "Mechanics",
      subStrands: [
        {
          slug: "circular-motion",
          title: "Circular motion",
          description: "Centripetal force and acceleration.",
          concepts: [circularMotion],
        },
      ],
    },
  ],
};
